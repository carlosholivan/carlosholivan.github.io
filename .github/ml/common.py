"""Shared helpers of the machine-learning jobs (translation and word pictures), run on free GitHub CPU runners.
The language model is Qwen3-4B-Instruct-2507 (Apache-2.0) in 4-bit GGUF through llama.cpp."""
import glob, json, os, re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))
HERE = os.path.dirname(os.path.abspath(__file__))
NAMES = {'ja': 'Japanese', 'ko': 'Korean', 'es': 'Spanish', 'en': 'English', 'fr': 'French', 'zh': 'Simplified Chinese', 'id': 'Indonesian', 'it': 'Italian'}
# job → (target language to add, source key to translate from); a job is an app, or <app>-<language> when an app
# gets several new languages
JOBS = {'nihongo': ('ko', 'en'), 'chino-ja': ('ja', 'en'), 'chino-ko': ('ko', 'en'),
        'nihongo-id': ('id', 'en'), 'english-id': ('id', 'es'),
        'nihongo-it': ('it', 'es'), 'chino-it': ('it', 'es'), 'english-it': ('it', 'es'),
        'nihongo-fr': ('fr', 'es'), 'chino-fr': ('fr', 'es'), 'english-fr': ('fr', 'es')}
# Jobs for apps kept outside this repository ("ext-<app>-<lang>"): only their texts come here, in src/<job>.json
# {"tgt", "src", "teaches", "strings": [...]}, and only the translations (tr/<job>.json) go back.
EXT = lambda job: job.startswith('ext-')
def _ext(job):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src', job + '.json')
    return json.load(open(p, encoding='utf8'))
class _Jobs(dict):
    def __getitem__(self, k):
        if EXT(k): d = _ext(k); return (d['tgt'], d['src'])
        return dict.__getitem__(self, k)
JOBS = _Jobs(JOBS)
# what each app teaches (to tell the model which words to leave untranslated)
TEACHES = {'nihongo': 'Japanese', 'chino': 'Chinese', 'english': 'English'}
class _Teach(dict):
    def __getitem__(self, k):
        return dict.get(self, k) or k
TEACHES = _Teach(TEACHES)
def app_of(job):
    if EXT(job): return _ext(job)['teaches']
    return job.split('-')[0]


def data_files(app):
    app = app_of(app)
    fs = [f for f in glob.glob(f'{ROOT}/{app}-app/data/**/*.json', recursive=True) if '/audio/' not in f]
    return sorted(fs, key=lambda f: ('/story/' not in f, f))      # the story first: its scenes are what learners see first


def walk(x, fn):
    """Calls fn(d) for every dict that holds translations (an 'es' key with text or a list of texts)."""
    if isinstance(x, dict):
        if isinstance(x.get('es'), (str, list)): fn(x)
        for v in list(x.values()): walk(v, fn)
    elif isinstance(x, list):
        for v in x: walk(v, fn)


I18N = re.compile(r'^(\s*[\w$]+\s*:\s*)(\{.*\})(,?\s*)$')


def i18n_files(app):
    return [f for f in glob.glob(f'{ROOT}/{app_of(app)}-app/js/i18n*.js')]


def i18n_rows(path):
    """Lines of an i18n table written as  key: {"es": "…", "en": "…"},  → (index, prefix, dict, suffix)."""
    out = []
    for i, line in enumerate(open(path, encoding='utf8').read().split('\n')):
        m = I18N.match(line)
        if not m: continue
        try: d = json.loads(m.group(2))          # only tables written as JSON (the app's own i18n-es.js)
        except Exception: continue
        if isinstance(d, dict) and isinstance(d.get('es'), str): out.append((i, m.group(1), d, m.group(3)))
    return out


def strings(app):
    """Every distinct source text of the app that still lacks the target language."""
    if EXT(app): return list(dict.fromkeys(_ext(app)['strings']))
    tgt, src = JOBS[app]
    seen = {}
    def add(d):
        if tgt in d: return
        s = d.get(src) if src in d else d.get('es')
        for t in (s if isinstance(s, list) else [s]):
            if isinstance(t, str) and t.strip() and re.search(r'[^\W\d_]', t): seen.setdefault(t, None)
    for f in data_files(app):
        try: walk(json.load(open(f, encoding='utf8')), add)
        except Exception: pass
    for f in i18n_files(app):
        for _, _, d, _ in i18n_rows(f):
            if tgt not in d: add(d)
    return list(seen)


def llm():
    from huggingface_hub import hf_hub_download
    from llama_cpp import Llama
    p = hf_hub_download('unsloth/Qwen3-4B-Instruct-2507-GGUF', 'Qwen3-4B-Instruct-2507-Q4_K_M.gguf')
    return Llama(model_path=p, n_ctx=8192, n_threads=os.cpu_count(), verbose=False)


def load_concepts():
    """concepts.json (kept in the repo) plus the new concepts-<shard>.json of this run."""
    out = {}
    for f in [f'{HERE}/concepts.json'] + sorted(glob.glob(f'{HERE}/concepts-*.json')):
        if os.path.exists(f):
            for c in json.load(open(f, encoding='utf8')): out[c['key']] = c
    return list(out.values())
