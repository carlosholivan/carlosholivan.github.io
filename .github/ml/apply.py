"""Writes the translations (out/<app>-*.json, plus the kept tr/<app>.json) into the app's data and i18n tables.
Usage: python apply.py <app>"""
import glob, json, os, sys
from common import HERE, JOBS, EXT, data_files, i18n_files, i18n_rows, walk, app_of
app = sys.argv[1]; tgt, src = JOBS[app]
os.makedirs(f'{HERE}/tr', exist_ok=True)
kp = f'{HERE}/tr/{app}.json'
T = json.load(open(kp)) if os.path.exists(kp) else {}
for f in glob.glob(f'{HERE}/out/{app}-*.json'): T.update(json.load(open(f)))
json.dump(T, open(kp, 'w'), ensure_ascii=False, separators=(',', ':'))     # kept, so later runs only do what is new
if EXT(app): print(app, 'kept', len(T), 'translations (applied where the app lives)'); sys.exit()
n = [0, 0]
def put(d):
    if tgt in d: return
    s = d.get(src) if src in d else d.get('es')
    if isinstance(s, list):
        if all(isinstance(x, str) and x in T for x in s): d[tgt] = [T[x] for x in s]; n[0] += 1
        else: n[1] += 1
    elif isinstance(s, str):
        if s in T: d[tgt] = T[s]; n[0] += 1
        else: n[1] += 1
for f in data_files(app):
    try: x = json.load(open(f, encoding='utf8'))
    except Exception: continue
    before = n[0]; walk(x, put)
    if n[0] != before:
        compact = os.path.getsize(f) < 50 or '\n' not in open(f, encoding='utf8').read(2000)
        json.dump(x, open(f, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':') if compact else None, indent=None if compact else 0)
for f in i18n_files(app):
    lines = open(f, encoding='utf8').read().split('\n'); ch = False
    for i, pre, d, suf in i18n_rows(f):
        if tgt in d: continue
        s = d.get(src) if src in d else d.get('es')
        if s in T: d[tgt] = T[s]; lines[i] = pre + json.dumps(d, ensure_ascii=False) + suf; ch = True; n[0] += 1
    if ch: open(f, 'w', encoding='utf8').write('\n'.join(lines))
print(app, 'translated', n[0], 'missing', n[1])

# switch the new language on in the app (settings list, accepted languages, the hub's translation picker)
import re
LABEL = {'ja': '日本語', 'ko': '한국어', 'id': 'Bahasa Indonesia', 'it': 'Italiano', 'fr': 'Français'}
ROOT_ = os.path.abspath(os.path.join(HERE, '../..'))
job, app = app, app_of(app)
def edit(path, fn):
    s = open(path, encoding='utf8').read(); n2 = fn(s)
    if n2 != s: open(path, 'w', encoding='utf8').write(n2)
if n[0]:
    edit(f'{ROOT_}/{app}-app/js/state.js', lambda s: re.sub(r"export const UI_LANGS = \[([^\]]*)\];", lambda m: m.group(0) if f"'{tgt}'" in m.group(1) else f"export const UI_LANGS = [{m.group(1)}, '{tgt}'];", s)
                                                    .replace("if (['es'].includes(v))", f"if (['es', '{tgt}'].includes(v))") if f"'{tgt}'].includes(v)" not in s else s)
    edit(f'{ROOT_}/{app}-app/js/views/settings.js', lambda s: s if f"id: '{tgt}'" in s else re.sub(r"(  const langs = \[\n(?:.*\n)*?)(  \];)", lambda m: m.group(1) + f"    {{ id: '{tgt}', label: '{LABEL[tgt]}' }},   // machine translation (.github/ml)\n" + m.group(2), s, count=1))
    edit(f'{ROOT_}/idiomas/index.html', lambda s: re.sub(rf"(\{{ id: '{app}',[^\n]*tr: \[)([^\]]*)\]", lambda m: m.group(0) if f"'{tgt}'" in m.group(2) else f"{m.group(1)}{m.group(2)},'{tgt}']", s, count=1))
    # new file versions, so phones load the changed scripts
    import time, glob as g2
    V = time.strftime('%Y%m%d%H%M')
    for f in g2.glob(f'{ROOT_}/{app}-app/js/**/*.js', recursive=True) + [f'{ROOT_}/{app}-app/index.html']:
        edit(f, lambda s: re.sub(r'\?v=2026\d{8}', f'?v={V}', s))
