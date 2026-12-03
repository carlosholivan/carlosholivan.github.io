"""Step 1 of the word pictures: every word of every app with an English meaning, grouped by that meaning, and the
language model decides which ones a single simple picture can show (objects, food, animals, places, people's roles,
simple actions) and writes a short visual description.  → concepts.json [{key, es: [keys], prompt}]"""
import json, os, re, sys
from common import HERE, ROOT, llm
from wordkey import key
APPS = ['chino', 'nihongo']
C = {}
for app in APPS:
    import glob
    for f in glob.glob(f'{ROOT}/{app}-app/data/*/vocab.json'):
        for v in json.load(open(f, encoding='utf8')):
            m = v.get('m') or {}
            en = v['word'] if app == 'english' else m.get('en')
            es = v['word'] if app == 'espanol' else m.get('es')
            ke, ks = key(en), key(es)
            if not ke: continue
            c = C.setdefault(ke, {'key': ke, 'es': set(), 'n': 0, 'apps': set()})
            if ks: c['es'].add(ks)
            c['n'] += 1; c['apps'].add(app)
# meanings shared by at least two apps: the same picture serves every language
shard, nsh = (int(sys.argv[1]), int(sys.argv[2])) if len(sys.argv) > 2 else (0, 1)
cands = [c for k, c in enumerate(sorted((c for c in C.values() if len(c['apps']) >= 2), key=lambda c: (-c['n'], c['key']))) if k % nsh == shard]
print(len(cands), 'meanings', flush=True)
base = f'{HERE}/concepts.json'
old = {c['key']: c for c in json.load(open(base))} if os.path.exists(base) else {}
out_p = f'{HERE}/concepts-{shard}.json'
todo = [c for c in cands if c['key'] not in old]
old = {}
M = llm() if todo else None
SYS = ('You choose words for a picture dictionary for language learners. For each English word or phrase decide if ONE simple, '
       'unambiguous illustration can show its meaning to a learner: concrete objects, food, animals, plants, places, buildings, '
       'vehicles, body parts, clothes, weather, family members and jobs, and very visual actions (eat, run, sleep) or colours. '
       'Say no for abstract ideas, grammar words, numbers, time words, feelings that need context, brands, real people, '
       'religious figures, weapons, violence or anything unsuitable for children. Answer only with JSON.')
res = dict(old)
for i in range(0, len(todo), 40):
    batch = [c['key'] for c in todo[i:i + 40]]
    msg = ('For each word give [word, true/false, visual description]. The description (max 12 English words) says what to '
           'draw so the meaning is clear, e.g. ["umbrella", true, "an open red umbrella"], ["freedom", false, ""].\n' + json.dumps(batch))
    try:
        r = M.create_chat_completion(messages=[{'role': 'system', 'content': SYS}, {'role': 'user', 'content': msg}], temperature=0.1, max_tokens=4000)
        arr = json.loads(re.sub(r'^```(json)?|```$', '', r['choices'][0]['message']['content'].strip()).strip())
    except Exception as e:
        print('batch failed', e, flush=True); continue
    for row in arr:
        if isinstance(row, list) and len(row) == 3 and row[0] in C:
            c = C[row[0]]
            res[row[0]] = {'key': row[0], 'es': sorted(c['es']), 'ok': bool(row[1]), 'prompt': str(row[2])[:120]}
    json.dump(list(res.values()), open(out_p, 'w'), ensure_ascii=False, indent=0)
    print(i + 40, '/', len(todo), sum(1 for x in res.values() if x.get('ok')), 'drawable', flush=True)
json.dump(list(res.values()), open(out_p, 'w'), ensure_ascii=False, indent=0)
