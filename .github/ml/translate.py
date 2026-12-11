"""Translates the texts of an app into a new language, shard by shard.
Usage: python translate.py <app> <shard> <n>  →  out/<app>-<shard>.json {source text: translation}"""
import json, os, re, sys, time
from common import HERE, JOBS, NAMES, TEACHES, llm, strings, app_of
app, shard, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
tgt, src = JOBS[app]
todo = [s for k, s in enumerate(strings(app)) if k % n == shard]
out = f'{HERE}/out/{app}-{shard}.json'; os.makedirs(f'{HERE}/out', exist_ok=True)
done = json.load(open(out)) if os.path.exists(out) else {}
todo = [s for s in todo if s not in done]
print(len(todo), 'texts to translate', flush=True)
if not todo: sys.exit()
M = llm()
T, S_ = NAMES[tgt], NAMES.get(src, src)
SYS = (f'You are a professional translator for a language-learning app that teaches {TEACHES[app_of(app)]}. '
       f'Translate {S_} into natural, concise {T}, as a good textbook for {T} speakers would. '
       f'Rules: 1) every {S_} word must become {T}; never answer in {S_} and never answer in {TEACHES[app_of(app)]} instead of {T}. '
       f'2) Example words or sentences written in {TEACHES[app_of(app)]} inside the text are copied exactly, character by character (they are what the learner studies). '
       f'3) Keep HTML tags, placeholders such as {{n}} or {{w}}, emoji, numbers and the separators · ¦ / — « » exactly. '
       f'4) Answer only with the JSON requested.')
SHOTS = {
  ('ja', 'en'): ('["hello (polite)", "to go · 가요 · 갔어요", "<p>Without a final consonant it contracts: 가 + 아요 → <b>가요</b>.</p>", "I\'m María. I study Korean in Seoul."]',
                 '["こんにちは（丁寧）", "行く · 가요 · 갔어요", "<p>パッチムがないと縮約します：가 + 아요 → <b>가요</b>。</p>", "私はマリアです。ソウルで韓国語を勉強しています。"]'),
  ('ja', 'es'): ('["la manzana", "¿Cómo te llamas?", "<p>El verbo <b>to be</b> tiene tres formas: am, is, are.</p>", "Correcto, pero revisa la ortografía:"]',
                 '["りんご", "お名前は何ですか。", "<p>動詞 <b>to be</b> には3つの形があります：am, is, are。</p>", "正解ですが、つづりを確認してください："]'),
  ('ko', 'en'): ('["to eat · 食べる", "rice ball", "<p>Use <b>は</b> to mark the topic: 私<b>は</b>学生です。</p>", "I\'m Ken. I live in Osaka."]',
                 '["먹다 · 食べる", "주먹밥", "<p>주제를 나타낼 때는 <b>は</b>를 써요: 私<b>は</b>学生です。</p>", "저는 켄이에요. 오사카에 살아요."]'),
  ('id', 'en'): ('["hello (polite)", "to go · 行く · 行きました", "<p>Verbs ending in <b>る</b> drop it before <b>ます</b>: 食べる → 食べます.</p>", "I\'m Maria. I study Japanese in Tokyo."]',
                 '["halo (sopan)", "pergi · 行く · 行きました", "<p>Kata kerja berakhiran <b>る</b> menghilangkan <b>る</b> sebelum <b>ます</b>: 食べる → 食べます.</p>", "Saya Maria. Saya belajar bahasa Jepang di Tokyo."]'),
  ('id', 'es'): ('["la manzana", "¿Cómo te llamas?", "<p>El verbo <b>to be</b> tiene tres formas: am, is, are.</p>", "Correcto, pero revisa la ortografía:"]',
                 '["apel", "Siapa namamu?", "<p>Kata kerja <b>to be</b> memiliki tiga bentuk: am, is, are.</p>", "Benar, tetapi periksa ejaannya:"]'),
  ('it', 'es'): ('["la manzana", "¿Cómo te llamas?", "<p>El verbo <b>to be</b> tiene tres formas: am, is, are.</p>", "Correcto, pero revisa la ortografía:"]',
                 '["la mela", "Come ti chiami?", "<p>Il verbo <b>to be</b> ha tre forme: am, is, are.</p>", "Corretto, ma controlla l\'ortografia:"]'),
  ('fr', 'es'): ('["la manzana", "¿Cómo te llamas?", "<p>El verbo <b>to be</b> tiene tres formas: am, is, are.</p>", "Correcto, pero revisa la ortografía:"]',
                 '["la pomme", "Comment tu t\'appelles ?", "<p>Le verbe <b>to be</b> a trois formes : am, is, are.</p>", "Correct, mais vérifie l\'orthographe :"]'),
  ('it', 'en'): ('["hello (polite)", "to go · 가요 · 갔어요", "<p>Without a final consonant it contracts: 가 + 아요 → <b>가요</b>.</p>", "I\'m María. I study Korean in Seoul."]',
                 '["ciao (formale)", "andare · 가요 · 갔어요", "<p>Senza consonante finale si contrae: 가 + 아요 → <b>가요</b>.</p>", "Sono María. Studio coreano a Seul."]'),
  ('fr', 'en'): ('["hello (polite)", "to go · 가요 · 갔어요", "<p>Without a final consonant it contracts: 가 + 아요 → <b>가요</b>.</p>", "I\'m María. I study Korean in Seoul."]',
                 '["bonjour (poli)", "aller · 가요 · 갔어요", "<p>Sans consonne finale, cela se contracte : 가 + 아요 → <b>가요</b>.</p>", "Je suis María. J\'étudie le coréen à Séoul."]'),
}
RX = {'ja': r'[\u3040-\u30ff\u4e00-\u9fff]', 'ko': r'[\uac00-\ud7a3]', 'id': None, 'it': None, 'fr': None}
FOREIGN = {'ja': r'[\uac00-\ud7a3]', 'ko': r'[\u3040-\u30ff]', 'id': r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7a3]',
           'it': r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7a3\u0600-\u06ff]', 'fr': r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7a3\u0600-\u06ff]'}
def good(src_t, out_t):
    """The answer is in the target language and adds no text in the language being taught."""
    if tgt in ('id', 'it', 'fr') and out_t.strip() == src_t.strip() and len(src_t) > 15: return False      # left untranslated
    if RX[tgt] and not re.search(RX[tgt], out_t) and re.search(r'[^\W\d_]{3,}', re.sub(r'<[^>]+>', '', src_t)): return False
    if len(re.findall(FOREIGN[tgt], out_t)) > len(re.findall(FOREIGN[tgt], src_t)) + 1: return False
    return True

def ask(items):
    ex_in, ex_out = SHOTS[(tgt, src)]
    msg = 'Translate each string of this JSON array. Answer with a JSON array of the same length, in the same order:\n'
    r = M.create_chat_completion(messages=[{'role': 'system', 'content': SYS},
                                           {'role': 'user', 'content': msg + ex_in}, {'role': 'assistant', 'content': ex_out},
                                           {'role': 'user', 'content': msg + json.dumps(items, ensure_ascii=False)}],
                                 temperature=0.2, max_tokens=min(6000, 200 + sum(len(x) for x in items) * 3))
    txt = r['choices'][0]['message']['content'].strip()
    txt = re.sub(r'^```(json)?|```$', '', txt).strip()
    arr = json.loads(txt)
    if not isinstance(arr, list) or len(arr) != len(items) or not all(isinstance(a, str) for a in arr): raise ValueError('shape')
    return [a if good(s, a) else None for s, a in zip(items, arr)]

# short texts in batches, long ones (HTML explanations) alone
batches, cur, size = [], [], 0
for s in todo:
    if len(s) > 400: batches.append([s]); continue
    if cur and (len(cur) >= 12 or size + len(s) > 900): batches.append(cur); cur, size = [], 0
    cur.append(s); size += len(s)
if cur: batches.append(cur)
t0 = time.time()
for b, items in enumerate(batches):
    try: res = ask(items)
    except Exception: res = [None] * len(items)
    for k, s in enumerate(items):            # one by one when the batch answer is malformed or in the wrong language
        if res[k] is None:
            try: res[k] = ask([s])[0]
            except Exception: pass
    for s, r in zip(items, res):
        if r: done[s] = r
    if b % 10 == 0 or b == len(batches) - 1:
        json.dump(done, open(out, 'w'), ensure_ascii=False)
        print(f'{b + 1}/{len(batches)} batches · {len(done)} done · {int(time.time() - t0)} s', flush=True)
    if time.time() - t0 > 5.4 * 3600: print('time limit: stopping (the rest goes in the next run)'); break
json.dump(done, open(out, 'w'), ensure_ascii=False)
