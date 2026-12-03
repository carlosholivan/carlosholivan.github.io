"""Writes the vocabulary meanings of vocab.py into <app>-app/data/*/vocab.json (they replace the first-pass ones).
Usage: python vocab_apply.py <app>"""
import glob, json, os, sys
from common import HERE, JOBS, ROOT
app = sys.argv[1]; tgt, src = JOBS[app]; SEP = '␟'
kp = f'{HERE}/tr/{app}-vocab.json'
T = json.load(open(kp)) if os.path.exists(kp) else {}
for f in glob.glob(f'{HERE}/out/{app}-vocab-*.json'): T.update(json.load(open(f)))
os.makedirs(f'{HERE}/tr', exist_ok=True); json.dump(T, open(kp, 'w'), ensure_ascii=False, separators=(',', ':'))
n = 0
for f in glob.glob(f'{ROOT}/{app}-app/data/*/vocab.json'):
    raw = open(f, encoding='utf8').read(); vs = json.loads(raw); ch = False
    for v in vs:
        m = v.get('m') or {}; g = m.get(src) or m.get('es')
        k = v['word'] + SEP + str(g)
        if k in T and m.get(tgt) != T[k]: m[tgt] = T[k]; ch = True; n += 1
    if ch:
        if '\n' in raw[:2000]: json.dump(vs, open(f, 'w', encoding='utf8'), ensure_ascii=False, indent=0)
        else: json.dump(vs, open(f, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
print(app, n, 'meanings updated')
