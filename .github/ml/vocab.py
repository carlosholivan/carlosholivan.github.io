"""Second pass for the vocabulary lists: each meaning is translated knowing the word it explains (a short gloss
alone is ambiguous: "to meet", "pen", "there"). Usage: python vocab.py <app> <shard> <n>
→ out/<app>-vocab-<shard>.json {word ␟ source gloss: translation}"""
import glob, json, os, re, sys, time
from common import HERE, JOBS, NAMES, ROOT, TEACHES, llm
app, shard, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
tgt, src = JOBS[app]
SEP = '␟'
items = {}
for f in sorted(glob.glob(f'{ROOT}/{app}-app/data/*/vocab.json')):
    for v in json.load(open(f, encoding='utf8')):
        m = v.get('m') or {}
        g = m.get(src) or m.get('es')
        if isinstance(g, str) and g.strip(): items.setdefault(v['word'] + SEP + g, (v['word'], g))
todo = [x for k, x in enumerate(items.items()) if k % n == shard]
print(len(todo), 'words', flush=True)
out = f'{HERE}/out/{app}-vocab-{shard}.json'; os.makedirs(f'{HERE}/out', exist_ok=True)
done = {}
M = llm()
T, S_, L = NAMES[tgt], NAMES.get(src, src), TEACHES[app]
SYS = (f'You write the {T} meanings of a {L} vocabulary list for {T}-speaking learners. For each item you get the {L} word '
       f'and its meaning in {S_}. Give the meaning in {T}: the usual dictionary equivalent of the {L} word, as short as the {S_} '
       f'one and with the same senses in the same order. Keep the separators ; , and the parts after " · " as they are, translating only '
       f'grammar labels in them (masc. / fem. / pl.) and leaving {L} forms unchanged. Answer only with a JSON array of strings.')
def ask(batch):
    msg = json.dumps([[w, g] for w, g in batch], ensure_ascii=False)
    r = M.create_chat_completion(messages=[{'role': 'system', 'content': SYS}, {'role': 'user', 'content': msg}], temperature=0.1, max_tokens=3000)
    arr = json.loads(re.sub(r'^```(json)?|```$', '', r['choices'][0]['message']['content'].strip()).strip())
    if not isinstance(arr, list) or len(arr) != len(batch): raise ValueError('shape')
    return arr
t0 = time.time()
for i in range(0, len(todo), 15):
    chunk = todo[i:i + 15]
    try: res = ask([x[1] for x in chunk])
    except Exception:
        res = []
        for x in chunk:
            try: res.append(ask([x[1]])[0])
            except Exception: res.append(None)
    for (k, _), r in zip(chunk, res):
        if isinstance(r, str) and r.strip(): done[k] = r.strip()
    if i % 150 == 0: json.dump(done, open(out, 'w'), ensure_ascii=False); print(i, '/', len(todo), int(time.time() - t0), 's', flush=True)
json.dump(done, open(out, 'w'), ensure_ascii=False)
