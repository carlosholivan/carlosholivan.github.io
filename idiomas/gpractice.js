// Grammar practice by lesson («Consulta» → a lesson's grammar): sets of 10 exercises built from the lesson itself,
// shared by every language app.
//  · the lesson's own grammar exercises (fill in the blank, choose, put in order)
//  · new fill-in-the-blank items: every sentence of the lesson and of the example sentences of its words that contains
//    one of the lesson's grammar answers (the blanks of its fill exercises) is turned into a new item, with the
//    distractors the lesson's author chose for that same blank
//  · new put-in-order items from the example sentences (words, or chunks for Chinese/Japanese)
// Best score per set: localStorage idiomas_gp_<app> = { "<level>-<unit>-<set>": percent }.
import { cheer, boo, sfx, burst } from './juice.js?v=202612030930';

const TX = {
  title: { es: 'Práctica de gramática', en: 'Grammar practice', ja: '文法練習', ko: '문법 연습', zh: '语法练习' },
  sub: { es: 'Tandas de 10 ejercicios con la gramática de esta lección.', en: 'Sets of 10 exercises on this lesson’s grammar.', ja: 'この課の文法を使った10問セット。', ko: '이 과의 문법으로 만든 10문제 세트.', zh: '用本课语法组成的10题练习。' },
  set: { es: 'Tanda {n}', en: 'Set {n}', ja: 'セット{n}', ko: '세트 {n}', zh: '第{n}组' },
  fill: { es: 'Completa la frase', en: 'Complete the sentence', ja: '文を完成させよう', ko: '문장을 완성하세요', zh: '完成句子' },
  order: { es: 'Ordena la frase', en: 'Put the sentence in order', ja: '文を並べ替えよう', ko: '문장을 순서대로 놓으세요', zh: '把句子排好顺序' },
  choose: { es: 'Elige la respuesta', en: 'Choose the answer', ja: '答えを選ぼう', ko: '답을 고르세요', zh: '选择答案' },
  check: { es: 'Comprobar', en: 'Check', ja: 'チェック', ko: '확인', zh: '检查' },
  undo: { es: 'Borrar', en: 'Undo', ja: '戻す', ko: '지우기', zh: '撤销' },
  next: { es: 'Siguiente', en: 'Next', ja: '次へ', ko: '다음', zh: '下一题' },
  ok: { es: '¡Correcto!', en: 'Correct!', ja: '正解！', ko: '정답!', zh: '正确！' },
  no: { es: 'La respuesta era:', en: 'The answer was:', ja: '正解：', ko: '정답:', zh: '答案：' },
  done: { es: 'Tanda terminada', en: 'Set complete', ja: 'セット完了', ko: '세트 완료', zh: '本组完成' },
  again: { es: 'Repetir', en: 'Again', ja: 'もう一度', ko: '다시', zh: '再做一次' },
  back: { es: 'Volver', en: 'Back', ja: '戻る', ko: '돌아가기', zh: '返回' },
  nextSet: { es: 'Siguiente tanda', en: 'Next set', ja: '次のセット', ko: '다음 세트', zh: '下一组' },
  why: { es: 'Explícamelo', en: 'Explain it', ja: '説明して', ko: '설명해 줘', zh: '给我讲讲' },
};
let LANG = 'es';
const tx = (k, v = {}) => { let s = (TX[k] || {})[LANG] || (TX[k] || {}).en || k; for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; };
const L = o => (o && typeof o === 'object' && !Array.isArray(o) ? (o[LANG] || (LANG === 'es' ? o.es : o.en) || o.es || o.en || '') : (o || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// seeded order, so "Set 3" stays the same set every time
const seeded = (a, seed) => { a = [...a]; let s = seed || 1; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plainText = x => Array.isArray(x) ? x.map(t => (Array.isArray(t) ? t[0] : t)).join('') : String(x || '');
const CJK = /[぀-ヿ㐀-鿿]/;

// where the blank token can stand in a sentence: anywhere for CJK, as a whole word for the others
function findTok(s, tok) {
  if (!tok || !s) return -1;
  if (CJK.test(tok) || /[가-힣]/.test(tok)) return s.indexOf(tok);
  const re = new RegExp(`(^|[^\\p{L}\\p{M}'])(${tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?=$|[^\\p{L}\\p{M}'])`, 'u');
  const m = re.exec(s); return m ? m.index + m[1].length : -1;
}

export function buildItems(unit, examples) {
  const ex = unit.exercises || [];
  const items = [], seen = new Set();
  const add = it => { const k = it.type + '|' + (it.sentence || it.answer || L(it.prompt)); if (!seen.has(k)) { seen.add(k); items.push(it); } };
  // 1) the lesson's own grammar exercises
  for (const e of ex) {
    if (e.type === 'fill' && e.sentence && e.blank) add({ type: 'fill', sentence: e.sentence, blank: e.blank, options: e.options, tr: e.tr, py: e.py });
    else if (e.type === 'order' && e.words && e.answer) add({ type: 'order', words: e.words, answer: e.answer, prompt: e.prompt, py: e.py });
    else if (e.type === 'choose' && e.options && (e.correct !== undefined)) add({ type: 'choose', prompt: e.prompt, options: e.options, correct: e.correct, tr: e.tr });
  }
  // 2) new blanks: sentences with one of the lesson's grammar answers, distractors chosen by the author for that answer
  const blanks = {};
  for (const e of ex) if (e.type === 'fill' && e.blank && e.options) (blanks[e.blank] = blanks[e.blank] || new Set(e.options.filter(o => o !== e.blank)));
  const sentences = [];
  for (const e of ex) {
    if (e.type === 'fill' && e.sentence) sentences.push([e.sentence.replace('___', e.blank), e.tr]);
    if ((e.type === 'order' || e.type === 'translate') && e.answer) sentences.push([e.answer, e.prompt]);
  }
  const words = (unit.newVocab || unit.vocab || []).map(w => (typeof w === 'string' ? w : w.word));
  for (const w of words) for (const [s, tr] of (examples[w] || []).slice(0, 4)) sentences.push([plainText(s), tr]);
  for (const [s, tr] of sentences) {
    for (const [b, opts] of Object.entries(blanks)) {
      const i = findTok(s, b);
      if (i < 0 || opts.size < 2) continue;
      const others = [...opts].filter(o => findTok(s, o) !== i);
      add({ type: 'fill', sentence: s.slice(0, i) + '___' + s.slice(i + b.length), blank: b, options: shuffle([b, ...shuffle(others).slice(0, 3)]), tr });
    }
  }
  // 3) new order items from the example sentences
  for (const w of words) for (const [s, tr] of (examples[w] || []).slice(0, 2)) {
    let parts;
    if (Array.isArray(s)) {                                             // Japanese examples come in tokens: group them in 3–6 chunks
      const raw = s.map(t => (Array.isArray(t) ? t[0] : t)).filter(t => !/^[。、！？!?.,「」『』（）()]$/.test(t)).map(t => t.replace(/[「」『』]/g, '')).filter(Boolean);
      // keep a word whole: kana endings stay on their kanji (届 + きます), particles stay separate
      const PART = /^(は|が|を|に|で|と|も|の|へ|から|まで|より|か|ね|よ|や)$/;
      const toks = [];
      for (const t of raw) { const prev = toks[toks.length - 1]; if (prev && /[\u3400-\u9fff々]$/.test(prev) && /^[\u3041-\u309f]/.test(t) && !PART.test(t)) toks[toks.length - 1] = prev + t; else toks.push(t); }
      const n = Math.min(6, Math.max(3, Math.ceil(toks.length / 2)));
      parts = []; const per = Math.ceil(toks.length / n);
      for (let k = 0; k < toks.length; k += per) parts.push(toks.slice(k, k + per).join(''));
    } else if (/\s/.test(s.trim())) parts = s.replace(/[.!?¿¡,;:。]+$/u, '').split(/\s+/);
    else continue;                                                      // Chinese without tokens: skip
    if (parts.length < 3 || parts.length > 9) continue;
    add({ type: 'order', words: parts, answer: plainText(s), prompt: tr, joiner: Array.isArray(s) ? '' : ' ' });
  }
  return items;
}

export function setsOf(items, seed) { const all = seeded(items, seed), out = []; for (let i = 0; i + 4 <= all.length || (i < all.length && !out.length); i += 10) out.push(all.slice(i, i + 10)); return out; }

function css() {
  if (document.getElementById('gp-css')) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="gp-css">
.gp-box{margin-top:18px}.gp-sets{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:8px}
.gp-set{border:1px solid var(--line,#e8e2d9);background:var(--bg2,#fff);border-radius:14px;padding:12px;text-align:left;font:inherit;color:inherit;cursor:pointer}
.gp-set b{display:block}.gp-set span{font-size:12px;color:var(--ink2,#6b6358)}.gp-set.ok{border-color:var(--ok,#4d7d5e)}
.gp-q{font-size:22px;line-height:1.7;margin:6px 0}.gp-gap{display:inline-block;min-width:56px;border-bottom:2px solid var(--accent,#9c7842);text-align:center;color:var(--accent,#9c7842)}
.gp-opts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}.gp-opt{padding:12px;border-radius:14px;border:2px solid var(--line,#e8e2d9);background:var(--bg2,#fff);font:inherit;font-size:18px;color:inherit;cursor:pointer}
.gp-opt.ok{border-color:var(--ok,#4d7d5e)}.gp-opt.bad{border-color:var(--no,#b5654f)}
.gp-tiles{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.gp-tile{padding:9px 12px;border-radius:12px;border:1px solid var(--line,#e8e2d9);background:var(--bg2,#fff);font:inherit;font-size:18px;color:inherit;cursor:pointer}
.gp-ans{min-height:52px;border-bottom:2px dashed var(--line,#e8e2d9);display:flex;flex-wrap:wrap;gap:6px;padding:6px 0;font-size:20px}
.gp-fb{margin-top:12px;font-weight:600}.gp-fb.ok{color:var(--ok,#4d7d5e)}.gp-fb.no{color:var(--no,#b5654f)}
</style>`);
}
const KEY = app => `idiomas_gp_${app}`;
const scores = app => { try { return JSON.parse(localStorage.getItem(KEY(app))) || {}; } catch (e) { return {}; } };

// Adds the sets under a lesson's grammar page. o = { app, lang, level, unit, show(text) → html, speak, explain(task, right, wrong), onBack }
export async function mountGrammarPractice(host, o) {
  LANG = o.lang || 'es'; css();
  let examples = {};
  try { examples = await fetch(`data/${o.level}/examples.json`).then(r => (r.ok ? r.json() : {})); } catch (e) {}
  const items = buildItems(o.unit, examples);
  if (!items.length) return;
  const sets = setsOf(items, Number(o.unit.id) * 97 + 13);
  const sc = scores(o.app), id = k => `${o.level}-${o.unit.id}-${k}`;
  const box = document.createElement('div'); box.className = 'gp-box';
  box.innerHTML = `<div class="h3">✍️ ${tx('title')}</div><div class="muted small">${tx('sub')} · ${items.length}</div>
    <div class="gp-sets">${sets.map((s, k) => `<button class="gp-set ${sc[id(k)] >= 80 ? 'ok' : ''}" data-k="${k}"><b>${tx('set', { n: k + 1 })}</b>
      <span>${s.length} · ${sc[id(k)] != null ? `${sc[id(k)]} %${sc[id(k)] >= 80 ? ' ✓' : ''}` : '—'}</span></button>`).join('')}</div>`;
  host.appendChild(box);
  box.querySelectorAll('[data-k]').forEach(b => b.onclick = () => run(+b.dataset.k));

  const root = host.closest('#app') || host.parentElement;
  const show = s => (o.show ? o.show(s) : esc(s));
  function run(k) {
    const list = sets[k]; let i = 0, right = 0;
    const ask = () => {
      if (i >= list.length) return finish();
      const it = list[i];
      const head = `<div class="flex items-center gap-12 mb-12" style="display:flex;align-items:center;gap:12px"><button class="btn btn-soft btn-small" data-x>✕</button>
        <div style="flex:1;height:8px;border-radius:6px;background:var(--soft,#eee);overflow:hidden"><i style="display:block;height:100%;width:${i / list.length * 100}%;background:var(--accent)"></i></div><span class="muted small">${i + 1}/${list.length}</span></div>`;
      let body = '';
      if (it.type === 'fill') {
        const [a, b] = it.sentence.split('___');
        body = `<div class="muted small">${tx('fill')}</div><div class="card" style="padding:16px"><div class="gp-q">${show(a)}<span class="gp-gap">＿</span>${show(b || '')}</div>
          ${it.tr ? `<div class="muted small ex-tr">${esc(L(it.tr))}</div>` : ''}</div>
          <div class="gp-opts">${it.options.map((x, j) => `<button class="gp-opt" data-o="${j}">${show(x)}</button>`).join('')}</div>`;
      } else if (it.type === 'choose') {
        body = `<div class="muted small">${tx('choose')}</div><div class="card" style="padding:16px"><div class="gp-q" style="font-size:18px">${esc(L(it.prompt))}</div></div>
          <div class="gp-opts" style="grid-template-columns:1fr">${it.options.map((x, j) => `<button class="gp-opt" data-o="${j}">${show(L(x))}</button>`).join('')}</div>`;
      } else {
        body = `<div class="muted small">${tx('order')}</div><div class="card" style="padding:16px"><div class="gp-q" style="font-size:18px">${esc(L(it.prompt))}</div>
          <div class="gp-ans"></div></div><div class="gp-tiles">${shuffle(it.words.map((w, j) => j)).map(j => `<button class="gp-tile" data-t="${j}">${show(it.words[j])}</button>`).join('')}</div>
          <div style="display:flex;gap:8px;margin-top:12px"><button class="btn btn-soft" data-u>${tx('undo')}</button><button class="btn" data-c>${tx('check')}</button></div>`;
      }
      root.innerHTML = `<div class="fade">${head}${body}<div class="gp-fb"></div><div class="gp-after"></div></div>`;
      root.querySelector('[data-x]').onclick = () => o.onBack && o.onBack();
      const fb = root.querySelector('.gp-fb'), after = root.querySelector('.gp-after');
      const full = it.type === 'fill' ? it.sentence.replace('___', it.blank) : it.type === 'order' ? it.answer : '';
      const verdict = (ok, el, right_, mine) => {
        if (ok) { right++; cheer(el); fb.className = 'gp-fb ok'; fb.textContent = tx('ok'); }
        else { boo(el); fb.className = 'gp-fb no'; fb.innerHTML = `${tx('no')} ${show(right_)}`; }
        if (full && o.speak) o.speak(full);
        after.innerHTML = `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">${o.explain ? `<button class="btn btn-soft btn-small" data-w>✨ ${tx('why')}</button>` : ''}<button class="btn" data-n>${tx('next')} →</button></div>`;
        after.querySelector('[data-w]')?.addEventListener('click', () => o.explain(it.type === 'fill' ? it.sentence : L(it.prompt), right_, ok ? '' : mine));
        after.querySelector('[data-n]').onclick = () => { i++; ask(); };
      };
      if (it.type !== 'order') {
        root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const j = +b.dataset.o, pick = it.options[j];
          const good = it.type === 'fill' ? pick === it.blank : (typeof it.correct === 'number' ? j === it.correct : L(pick) === L(it.correct));
          const rightTxt = it.type === 'fill' ? it.blank : L(typeof it.correct === 'number' ? it.options[it.correct] : it.correct);
          root.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; const v = it.options[+x.dataset.o]; if ((it.type === 'fill' ? v === it.blank : L(v) === rightTxt)) x.classList.add('ok'); });
          if (!good) b.classList.add('bad');
          if (it.type === 'fill' && good) root.querySelector('.gp-gap').innerHTML = show(it.blank);
          verdict(good, b, rightTxt, L(pick));
        });
      } else {
        const ans = root.querySelector('.gp-ans'), picked = [];
        const draw = () => { ans.innerHTML = picked.map(j => `<span>${show(it.words[j])}</span>`).join(''); root.querySelectorAll('[data-t]').forEach(b => b.style.visibility = picked.includes(+b.dataset.t) ? 'hidden' : ''); };
        root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { picked.push(+b.dataset.t); draw(); });
        root.querySelector('[data-u]').onclick = () => { picked.pop(); draw(); };
        root.querySelector('[data-c]').onclick = e => {
          const j = it.joiner ?? '';
          const norm = s => String(s).replace(/[\s。．.!?！？,，、「」『』¿¡"«»]/g, '').toLowerCase();
          const mine = picked.map(x => it.words[x]).join(j);
          e.target.disabled = true; root.querySelector('[data-u]').disabled = true;
          verdict(norm(mine) === norm(it.answer), e.target, it.answer, mine);
        };
      }
    };
    const finish = () => {
      const pct = Math.round(right / list.length * 100), s = scores(o.app);
      s[id(k)] = Math.max(s[id(k)] || 0, pct); try { localStorage.setItem(KEY(o.app), JSON.stringify(s)); } catch (e) {}
      sfx('win'); if (pct >= 80) setTimeout(() => burst(null, 50, 1.4), 100);
      root.innerHTML = `<div class="fade card" style="padding:24px;text-align:center;margin-top:24px"><div style="font-size:48px">${pct >= 80 ? '🏆' : '💪'}</div>
        <div class="h2">${tx('done')}</div><div class="h1">${pct} %</div><div class="muted">${right}/${list.length}</div>
        <div style="display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="btn btn-soft" data-a>${tx('again')}</button>
        ${sets[k + 1] ? `<button class="btn" data-ns>${tx('nextSet')} →</button>` : ''}<button class="btn btn-ghost" data-b>${tx('back')}</button></div></div>`;
      root.querySelector('[data-a]').onclick = () => run(k);
      root.querySelector('[data-ns]')?.addEventListener('click', () => run(k + 1));
      root.querySelector('[data-b]').onclick = () => o.onBack && o.onBack();
    };
    ask();
  }
}
