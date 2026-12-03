"""Step 3: copies the new pictures to idiomas/img/words/ and writes index.json {meaning key (English and Spanish): file}."""
import glob, hashlib, json, os, shutil
from common import HERE, ROOT, load_concepts
d = f'{ROOT}/idiomas/img/words'; os.makedirs(d, exist_ok=True)
for f in glob.glob(f'{HERE}/out/*.webp'): shutil.copy(f, d)
have = set(os.listdir(d)); idx = {}
CC = load_concepts()
for c in CC:
    f = hashlib.sha1(c['key'].encode()).hexdigest()[:12] + '.webp'
    if c.get('ok') and f in have:
        idx[c['key']] = f
        for k in c.get('es', []): idx.setdefault('es:' + k, f)
json.dump(idx, open(f'{d}/index.json', 'w'), ensure_ascii=False, separators=(',', ':'))
json.dump(load_concepts(), open(f'{HERE}/concepts.json', 'w'), ensure_ascii=False, indent=0)
for f in glob.glob(f'{HERE}/concepts-*.json'): os.remove(f)
print(len(idx), 'keys,', len(have) - 1, 'pictures')
