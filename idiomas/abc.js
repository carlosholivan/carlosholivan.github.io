// Alphabet course, shared by the apps whose writing system has to be learned before the first lesson
// (Japanese kana, Korean hangul, Arabic letters). The letters, their sounds, example words and stroke paths live in
// each app (data/abc.json); this module only draws the course:
//   · groups of ~5 letters, each one in three steps: learn (card, sound, stroke order, example word) →
//     write (trace the letter with a finger; the drawing is scored against the letter's shape) → quiz
//   · a review of every letter learned, one card at a time, Anki style (again / I know it)
// Progress: localStorage idiomas_abc_<app> = { done: { groupId: 1 }, box: { letter: 0..5 }, skip: 1 }.
import { cheer, boo, sfx, burst } from './juice.js?v=202612030930';

const TX = {
  title: { es: 'Alfabeto', en: 'Alphabet', ja: '文字', ko: '문자', zh: '字母' },
  sub: { es: 'Aprende a leer y escribir cada letra antes de las lecciones.', en: 'Learn to read and write every letter before the lessons.', ja: 'レッスンの前に、文字の読み書きを覚えよう。', ko: '레슨 전에 글자를 읽고 쓰는 법을 배워요.', zh: '在上课之前，先学会读写每个字母。' },
  start: { es: 'Empieza aquí', en: 'Start here', ja: 'ここから始めよう', ko: '여기서 시작', zh: '从这里开始' },
  learn: { es: 'Aprender', en: 'Learn', ja: '覚える', ko: '배우기', zh: '学习' },
  write: { es: 'Escribir', en: 'Write', ja: '書く', ko: '쓰기', zh: '书写' },
  quiz: { es: 'Practicar', en: 'Practise', ja: '練習', ko: '연습', zh: '练习' },
  review: { es: 'Repasar letras', en: 'Review letters', ja: '文字の復習', ko: '글자 복습', zh: '复习字母' },
  next: { es: 'Siguiente', en: 'Next', ja: '次へ', ko: '다음', zh: '下一个' },
  back: { es: 'Volver', en: 'Back', ja: '戻る', ko: '돌아가기', zh: '返回' },
  strokes: { es: 'Ver los trazos', en: 'Show the strokes', ja: '書き順を見る', ko: '획순 보기', zh: '看笔顺' },
  nStrokes: { es: '{n} trazos', en: '{n} strokes', ja: '{n}画', ko: '{n}획', zh: '{n}画' },
  example: { es: 'Ejemplo', en: 'Example', ja: '例', ko: '예', zh: '例子' },
  forms: { es: 'Formas: aislada · inicial · media · final', en: 'Forms: isolated · initial · medial · final', ja: '形：独立・語頭・語中・語末', ko: '형태: 독립 · 어두 · 어중 · 어말', zh: '形式：独立·词首·词中·词尾' },
  trace: { es: 'Repasa la letra con el dedo', en: 'Trace the letter with your finger', ja: '指で文字をなぞろう', ko: '손가락으로 글자를 따라 쓰세요', zh: '用手指描写这个字母' },
  free: { es: 'Ahora escríbela sin guía', en: 'Now write it without the guide', ja: '今度はお手本なしで書こう', ko: '이제 안내 없이 써 보세요', zh: '现在不看提示写一遍' },
  clear: { es: 'Borrar', en: 'Clear', ja: '消す', ko: '지우기', zh: '清除' },
  check: { es: 'Comprobar', en: 'Check', ja: 'チェック', ko: '확인', zh: '检查' },
  good: { es: '¡Muy bien escrita!', en: 'Nicely written!', ja: 'じょうずに書けた！', ko: '잘 썼어요!', zh: '写得很好！' },
  tryAgain: { es: 'Casi. Sigue la forma gris e inténtalo otra vez.', en: 'Almost. Follow the grey shape and try again.', ja: 'おしい！灰色の形をなぞってもう一度。', ko: '거의요. 회색 모양을 따라 다시 해 보세요.', zh: '差一点。沿着灰色的字形再试一次。' },
  strokeCount: { es: 'Tiene {n} trazos y has hecho {m}.', en: 'It has {n} strokes and you drew {m}.', ja: '{n}画ですが、{m}画書きました。', ko: '{n}획인데 {m}획을 그렸어요.', zh: '它有{n}画，你写了{m}画。' },
  skipW: { es: 'Saltar', en: 'Skip', ja: 'スキップ', ko: '건너뛰기', zh: '跳过' },
  qSound: { es: '¿Cómo suena?', en: 'How does it sound?', ja: 'どう読む？', ko: '어떻게 읽어요?', zh: '怎么读？' },
  qLetter: { es: '¿Qué letra es «{r}»?', en: 'Which letter is “{r}”?', ja: '「{r}」はどれ？', ko: '"{r}"는 어느 글자예요?', zh: '“{r}”是哪个字母？' },
  qListen: { es: 'Escucha: ¿qué letra es?', en: 'Listen: which letter is it?', ja: '聞いて：どの文字？', ko: '듣고 고르세요', zh: '听一听：是哪个字母？' },
  qWord: { es: '¿Cómo se lee esta palabra?', en: 'How is this word read?', ja: 'この言葉の読み方は？', ko: '이 단어는 어떻게 읽어요?', zh: '这个词怎么读？' },
  ok: { es: '¡Correcto!', en: 'Correct!', ja: '正解！', ko: '정답!', zh: '正确！' },
  no: { es: 'Era:', en: 'It was:', ja: '正解：', ko: '정답:', zh: '答案：' },
  groupDone: { es: '¡Grupo completado!', en: 'Group complete!', ja: 'グループクリア！', ko: '그룹 완료!', zh: '本组完成！' },
  allDone: { es: '¡Ya conoces todo el alfabeto! Ahora las lecciones serán mucho más fáciles.', en: 'You know the whole alphabet! The lessons will be much easier now.', ja: '文字を全部覚えた！これでレッスンがずっと楽になるよ。', ko: '글자를 모두 알아요! 이제 레슨이 훨씬 쉬워질 거예요.', zh: '你已经认识所有字母了！上课会容易得多。' },
  toLessons: { es: 'Ir a las lecciones', en: 'Go to the lessons', ja: 'レッスンへ', ko: '레슨으로', zh: '去上课' },
  cont: { es: 'Continuar', en: 'Continue', ja: '続ける', ko: '계속', zh: '继续' },
  again: { es: 'Otra vez', en: 'Again', ja: 'もう一度', ko: '다시', zh: '再来' },
  know: { es: 'La sé', en: 'I know it', ja: 'わかる', ko: '알아요', zh: '会了' },
  tapFlip: { es: 'Toca para ver la respuesta', en: 'Tap to see the answer', ja: 'タップして答えを見る', ko: '눌러서 답 보기', zh: '点击查看答案' },
  rvDone: { es: 'Repaso terminado', en: 'Review done', ja: '復習完了', ko: '복습 완료', zh: '复习完成' },
  nothing: { es: 'Completa un grupo para poder repasarlo.', en: 'Finish a group to review it.', ja: 'グループを終えると復習できます。', ko: '그룹을 끝내면 복습할 수 있어요.', zh: '完成一组后就可以复习。' },
  gate: { es: 'Antes de empezar: ¿conoces ya el alfabeto? Si no, aprende primero las letras: solo son unos minutos por grupo y todo lo demás será mucho más fácil.', en: 'Before you start: do you already know the alphabet? If not, learn the letters first: a few minutes per group and everything else becomes much easier.', ja: '始める前に：もう文字を知っていますか？まだなら、先に文字を覚えましょう。1グループ数分で、あとがずっと楽になります。', ko: '시작하기 전에: 글자를 이미 알고 있나요? 아직이라면 먼저 글자를 배우세요. 그룹당 몇 분이면 나머지가 훨씬 쉬워져요.', zh: '开始之前：你已经会这些字母了吗？如果还不会，先学字母吧：每组只要几分钟，后面会容易很多。' },
  gateYes: { es: 'Aprender el alfabeto', en: 'Learn the alphabet', ja: '文字を覚える', ko: '글자 배우기', zh: '学习字母' },
  gateNo: { es: 'Ya lo conozco', en: 'I already know it', ja: 'もう知っている', ko: '이미 알아요', zh: '我已经会了' },
};
let LANG = 'es';
const tx = (k, v = {}) => { const o = TX[k] || {}; let s = o[LANG] || o.en || o.es || k; for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; };
const L = o => (o && typeof o === 'object' ? (o[LANG] || (LANG === 'es' ? o.es : o.en) || o.es || o.en || '') : (o || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- progress ----------
const KEY = app => `idiomas_abc_${app}`;
export const abcProgress = app => { try { return JSON.parse(localStorage.getItem(KEY(app))) || { done: {}, box: {} }; } catch (e) { return { done: {}, box: {} }; } };
const save = (app, p) => { try { localStorage.setItem(KEY(app), JSON.stringify(p)); } catch (e) {} };
const groupsOf = data => (data.sets || []).flatMap(s => s.groups.map(g => ({ ...g, set: s })));
// is the alphabet finished (or skipped)? Before that, the apps suggest it in front of the first lesson.
export function abcDone(app, data) {
  const p = abcProgress(app);
  if (p.skip) return true;
  return data ? groupsOf(data).every(g => p.done[g.id]) : false;
}
export const abcSkip = app => { const p = abcProgress(app); p.skip = 1; save(app, p); };
export function abcStats(app, data) {
  const gs = groupsOf(data), p = abcProgress(app);
  return { done: gs.filter(g => p.done[g.id]).length, total: gs.length, started: Object.keys(p.done).length > 0, skipped: !!p.skip };
}

// ---------- styles ----------
function css() {
  if (document.getElementById('abc-css')) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="abc-css">
.abc{max-width:520px;margin:0 auto;padding:12px 0 40px}
.abc-top{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.abc-top .grow{flex:1}
.abc-bar{height:8px;border-radius:6px;background:var(--soft,#eee);overflow:hidden}.abc-bar i{display:block;height:100%;background:var(--accent,#9c7842);border-radius:6px;transition:width .4s}
.abc-set{margin:18px 0 8px;font-weight:700;font-size:15px}
.abc-set small{display:block;font-weight:400;color:var(--ink2,#6b6358);font-size:13px;margin-top:2px}
.abc-groups{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.abc-g{border:1px solid var(--line,#e8e2d9);background:var(--bg2,#fff);border-radius:16px;padding:12px;text-align:left;cursor:pointer;color:inherit;font:inherit;position:relative}
.abc-g b{display:block;font-size:22px;letter-spacing:.06em;font-family:var(--abc-font);font-weight:500;line-height:1.3}
.abc-g span{font-size:12px;color:var(--ink2,#6b6358)}
.abc-g.done{border-color:var(--ok,#4d7d5e);background:color-mix(in srgb,var(--ok,#4d7d5e) 8%,var(--bg2,#fff))}
.abc-g.done:after{content:'✓';position:absolute;top:8px;right:10px;color:var(--ok,#4d7d5e);font-weight:800}
.abc-g.cur{border:2px solid var(--accent,#9c7842);box-shadow:0 6px 18px color-mix(in srgb,var(--accent,#9c7842) 25%,transparent)}
.abc-card{background:var(--bg2,#fff);border:1px solid var(--line,#e8e2d9);border-radius:22px;padding:20px;text-align:center;box-shadow:var(--shadow)}
.abc-big{font-family:var(--abc-font);font-size:120px;line-height:1.15;color:var(--ink,#2b2722)}
.abc-r{font-size:26px;font-weight:800;color:var(--accent,#9c7842);margin-top:2px}
.abc-name{font-size:14px;color:var(--ink2,#6b6358);margin-top:2px}
.abc-tip{font-size:14px;color:var(--ink2,#6b6358);margin:10px auto 0;max-width:380px;line-height:1.45}
.abc-ex{margin-top:14px;padding-top:12px;border-top:1px dashed var(--line,#e8e2d9);display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap}
.abc-ex .w{font-family:var(--abc-font);font-size:30px}.abc-ex .m{color:var(--ink2,#6b6358);font-size:14px}
.abc-forms{display:flex;justify-content:center;gap:14px;font-family:var(--abc-font);font-size:44px;margin-top:6px;direction:ltr}
.abc-forms span{min-width:52px;padding:2px 6px;border-radius:10px;background:var(--soft,#f3ede4)}
.abc-svg{width:170px;height:170px;margin:6px auto 0;display:block;background:var(--soft,#f3ede4);border-radius:16px}
.abc-svg path{fill:none;stroke-linecap:round;stroke-linejoin:round}
.abc-svg .bg{stroke:color-mix(in srgb,var(--ink,#2b2722) 14%,transparent);stroke-width:5}
.abc-svg .fg{stroke:var(--ink,#2b2722);stroke-width:5}
.abc-svg text{font:700 7px system-ui;fill:var(--no,#b5654f)}
.abc-pad{position:relative;width:min(300px,82vw);aspect-ratio:1;margin:8px auto;border-radius:18px;background:var(--bg2,#fff);border:1px solid var(--line,#e8e2d9);touch-action:none;overflow:hidden;
  background-image:linear-gradient(var(--line,#e8e2d9) 1px,transparent 1px),linear-gradient(90deg,var(--line,#e8e2d9) 1px,transparent 1px);background-size:50% 50%;background-position:center}
.abc-pad canvas{position:absolute;inset:0;width:100%;height:100%}
.abc-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}
.abc-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.abc-opt{padding:14px 8px;border-radius:16px;border:2px solid var(--line,#e8e2d9);background:var(--bg2,#fff);font:inherit;font-size:22px;color:inherit;cursor:pointer}
.abc-opt.L{font-family:var(--abc-font);font-size:38px;line-height:1.2}
.abc-opt.ok{border-color:var(--ok,#4d7d5e);background:color-mix(in srgb,var(--ok,#4d7d5e) 14%,var(--bg2,#fff))}
.abc-opt.bad{border-color:var(--no,#b5654f);background:color-mix(in srgb,var(--no,#b5654f) 12%,var(--bg2,#fff))}
.abc-steps{display:flex;gap:6px;justify-content:center;margin:6px 0 12px;font-size:12px;color:var(--ink2,#6b6358)}
.abc-steps span{padding:3px 10px;border-radius:999px;background:var(--soft,#f3ede4)}.abc-steps span.on{background:var(--accent,#9c7842);color:#fff}
.abc-msg{min-height:22px;margin-top:8px;font-weight:600}
.abc-msg.ok{color:var(--ok,#4d7d5e)}.abc-msg.no{color:var(--no,#b5654f)}
.abc-flip{cursor:pointer;min-height:300px;display:flex;flex-direction:column;justify-content:center}
</style>`);
}

// ---------- stroke order (SVG paths on a 109×109 grid, KanjiVG style) ----------
function strokeSvg(strokes, anim = true) {
  const starts = strokes.map(d => { const m = /M\s*([\d.]+)[ ,]([\d.]+)/.exec(d); return m ? [+m[1], +m[2]] : [0, 0]; });
  return `<svg class="abc-svg" viewBox="0 0 109 109" aria-hidden="true">
    ${strokes.map(d => `<path class="bg" d="${d}"/>`).join('')}
    ${strokes.map((d, k) => `<path class="fg" d="${d}" style="${anim ? 'opacity:0' : ''}" data-k="${k}"/>`).join('')}
    ${strokes.map((d, k) => `<text x="${Math.max(2, starts[k][0] - 7)}" y="${Math.max(8, starts[k][1] - 2)}">${k + 1}</text>`).join('')}
  </svg>`;
}
function animate(svg) {
  if (!svg) return;
  const ps = [...svg.querySelectorAll('path.fg')];
  ps.forEach(p => { p.getAnimations().forEach(a => a.cancel()); p.style.opacity = 0; });
  let t = 0;
  ps.forEach(p => {
    const len = p.getTotalLength();
    p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
    const dur = 250 + len * 9;
    setTimeout(() => { p.style.opacity = 1; p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: dur, fill: 'forwards', easing: 'ease-in-out' }); }, t);
    t += dur + 180;
  });
}

// ---------- tracing pad: the drawing is compared with the letter's shape ----------
export function tracePad(box, letter, font, guide = true) { return pad(box, letter, font, guide); }
function pad(box, letter, font, guide = true) {
  const W = 300, cv = document.createElement('canvas'), g = document.createElement('canvas');
  cv.width = cv.height = g.width = g.height = W;
  box.append(g, cv);
  const gx = g.getContext('2d'), x = cv.getContext('2d');
  const sc = W / 109;
  // the letter as a shape on a W×W canvas (stroke paths when known, else the font's glyph), with a given thickness
  const shape = (ctx, width, color) => {
    ctx.save(); ctx.clearRect(0, 0, W, W); ctx.strokeStyle = ctx.fillStyle = color;
    if (letter.strokes && letter.strokes.length) {
      ctx.scale(sc, sc); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = width / sc;
      for (const d of letter.strokes) ctx.stroke(new Path2D(d));
    } else {
      ctx.font = `${Math.round(W * .62 / Math.max(1, [...letter.c].filter(ch => !/[\u064b-\u0652]/.test(ch)).length * .7))}px ${font}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.direction = letter.rtl ? 'rtl' : 'ltr';
      ctx.fillText(letter.c, W / 2, W * .53);
      if (width) { ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.strokeText(letter.c, W / 2, W * .53); }
    }
    ctx.restore();
  };
  const drawGuide = () => { gx.clearRect(0, 0, W, W); if (guide) shape(gx, letter.strokes ? 16 : 0, 'rgba(120,110,100,.22)'); };
  drawGuide();
  const lines = []; let cur = null;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * W / r.height]; };
  const ink = getComputedStyle(document.body).getPropertyValue('--ink').trim() || '#2b2722';
  const redraw = () => {
    x.clearRect(0, 0, W, W); x.lineCap = x.lineJoin = 'round'; x.lineWidth = 13; x.strokeStyle = ink;
    for (const l of lines) { x.beginPath(); l.forEach(([a, b], k) => k ? x.lineTo(a, b) : x.moveTo(a, b)); if (l.length === 1) x.lineTo(l[0][0] + .1, l[0][1]); x.stroke(); }
  };
  cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); cur = [pt(e)]; lines.push(cur); redraw(); };
  cv.onpointermove = e => { if (!cur) return; cur.push(pt(e)); redraw(); };
  cv.onpointerup = cv.onpointercancel = () => { cur = null; };
  return {
    clear() { lines.length = 0; redraw(); },
    strokes: () => lines.length,
    // precision: how much of the ink lies on (a wide version of) the letter; recall: how much of the letter the ink covers
    score() {
      if (!lines.length) return { p: 0, r: 0 };
      const A = document.createElement('canvas'), B = document.createElement('canvas'), C = document.createElement('canvas');
      A.width = A.height = B.width = B.height = C.width = C.height = W;
      const a = A.getContext('2d', { willReadFrequently: true }), b = B.getContext('2d', { willReadFrequently: true }), c = C.getContext('2d', { willReadFrequently: true });
      shape(a, letter.strokes ? 34 : 22, '#000');                 // the letter, widened: where ink is allowed
      shape(b, letter.strokes ? 8 : 0, '#000');                   // the letter itself
      c.lineCap = c.lineJoin = 'round'; c.lineWidth = 34; c.strokeStyle = '#000';
      for (const l of lines) { c.beginPath(); l.forEach(([p, q], k) => k ? c.lineTo(p, q) : c.moveTo(p, q)); c.stroke(); }
      const da = a.getImageData(0, 0, W, W).data, db = b.getImageData(0, 0, W, W).data, dc = c.getImageData(0, 0, W, W).data, dx = x.getImageData(0, 0, W, W).data;
      let ink = 0, inside = 0, body = 0, covered = 0;
      for (let i = 3; i < da.length; i += 16) {                 // every 4th pixel is plenty
        if (dx[i] > 60) { ink++; if (da[i] > 60) inside++; }
        if (db[i] > 60) { body++; if (dc[i] > 60) covered++; }
      }
      return { p: ink ? inside / ink : 0, r: body ? covered / body : 0 };
    },
    guide(on) { guide = on; drawGuide(); },
  };
}

// ---------- the course ----------
export function openAbc(root, o) {
  // o = { app, lang, data, speak, onLeave }
  LANG = o.lang || 'es';
  css();
  const data = o.data, app = o.app, font = data.font || 'serif';
  root.style.setProperty('--abc-font', font);
  const say = t => { try { o.speak && o.speak(t); } catch (e) {} };
  const groups = groupsOf(data);
  const sound = l => l.say || l.c;

  function home() {
    const p = abcProgress(app), st = abcStats(app, data);
    const cur = groups.find(g => !p.done[g.id]);
    root.innerHTML = `<div class="abc fade">
      <div class="abc-top"><button class="btn btn-soft btn-small" data-leave>← ${tx('back')}</button>
        <div class="grow"><div class="h2" style="margin:0">${esc(L(data.title) || tx('title'))}</div></div></div>
      <p class="muted small" style="margin:0 0 8px">${tx('sub')}</p>
      <div class="abc-bar"><i style="width:${Math.round(st.done / st.total * 100)}%"></i></div>
      <div class="muted small" style="margin-top:4px">${st.done}/${st.total}</div>
      ${data.note ? `<p class="abc-tip" style="text-align:left;margin:10px 0 0">${esc(L(data.note))}</p>` : ''}
      ${(data.sets || []).map(s => `<div class="abc-set">${esc(L(s.title))}${s.intro ? `<small>${esc(L(s.intro))}</small>` : ''}</div>
        <div class="abc-groups">${s.groups.map(g => `<button class="abc-g ${p.done[g.id] ? 'done' : ''} ${cur && cur.id === g.id ? 'cur' : ''}" data-g="${esc(g.id)}">
          <b>${esc(g.letters.map(l => l.c).join(' '))}</b><span>${esc(L(g.title) || g.letters.map(l => l.r).join(' · '))}</span></button>`).join('')}</div>`).join('')}
      <div class="abc-row" style="margin-top:20px"><button class="btn" data-rv>🔁 ${tx('review')}</button>
        ${cur ? `<button class="btn btn-soft" data-g="${esc(cur.id)}">▶ ${tx('cont')}</button>` : ''}</div>
    </div>`;
    root.querySelector('[data-leave]').onclick = () => o.onLeave && o.onLeave();
    root.querySelectorAll('[data-g]').forEach(b => b.onclick = () => group(groups.find(g => g.id === b.dataset.g)));
    root.querySelector('[data-rv]').onclick = review;
  }

  const steps = k => `<div class="abc-steps">${['learn', 'write', 'quiz'].map((s, i) => `<span class="${i === k ? 'on' : ''}">${i + 1}. ${tx(s)}</span>`).join('')}</div>`;
  const top = (g, k, n, of) => `<div class="abc-top"><button class="btn btn-soft btn-small" data-home>✕</button>
    <div class="grow"><div class="abc-bar"><i style="width:${Math.round(n / of * 100)}%"></i></div></div><span class="muted small">${esc(g.letters.map(l => l.c).join(''))}</span></div>${steps(k)}`;
  const wire = () => { const h = root.querySelector('[data-home]'); if (h) h.onclick = home; };

  function card(l, extra = '') {
    const forms = l.forms ? `<div class="abc-name">${tx('forms')}</div><div class="abc-forms"><span>${l.c}</span><span>${l.c}‍</span><span>‍${l.c}‍</span><span>‍${l.c}</span></div>` : '';
    return `<div class="abc-card">
      <div class="abc-big" ${l.rtl ? 'dir="rtl"' : ''}>${esc(l.c)}</div>
      <div class="abc-r">${esc(l.r)}</div>
      ${l.name ? `<div class="abc-name">${esc(L(l.name))}</div>` : ''}
      ${forms}
      ${l.tip ? `<p class="abc-tip">${esc(L(l.tip))}</p>` : ''}
      ${l.strokes && l.strokes.length ? `${strokeSvg(l.strokes)}<div class="muted small" style="margin-top:4px">${tx('nStrokes', { n: l.strokes.length })}</div>` : ''}
      ${l.ex ? `<div class="abc-ex"><span class="muted small">${tx('example')}</span><span class="w" ${l.rtl ? 'dir="rtl"' : ''}>${esc(l.ex.w)}</span><span class="m">${esc(l.ex.r || '')} · ${esc(L(l.ex.m))}</span>
        <button class="btn btn-soft btn-small" data-sayw>🔊</button></div>` : ''}
      ${extra}
    </div>`;
  }

  function group(g) {
    if (!g) return home();
    let i = 0;
    const learn = () => {
      const l = g.letters[i];
      root.innerHTML = `<div class="abc fade">${top(g, 0, i, g.letters.length * 3)}${card(l)}
        <div class="abc-row"><button class="btn btn-soft" data-say>🔊</button>
          ${l.strokes && l.strokes.length ? `<button class="btn btn-soft" data-anim>✍️ ${tx('strokes')}</button>` : ''}
          <button class="btn" data-next>${tx('next')} →</button></div></div>`;
      wire();
      const svg = root.querySelector('.abc-svg');
      say(sound(l)); if (svg) setTimeout(() => animate(svg), 300);
      root.querySelector('[data-say]').onclick = () => say(sound(l));
      root.querySelector('[data-anim]')?.addEventListener('click', () => animate(svg));
      root.querySelector('[data-sayw]')?.addEventListener('click', () => say(l.ex.say || l.ex.w));
      root.querySelector('[data-next]').onclick = () => { i++; i < g.letters.length ? learn() : (i = 0, write()); };
    };
    // write: trace over the grey letter, then (once) without the guide
    let free = false, tries = 0;
    const write = () => {
      const l = g.letters[i];
      root.innerHTML = `<div class="abc fade">${top(g, 1, g.letters.length + i, g.letters.length * 3)}
        <div class="abc-card" style="padding:14px">
          <div class="flex items-center justify-between" style="display:flex;justify-content:space-between;align-items:center">
            <span class="abc-r" style="font-size:20px">${esc(l.c)} · ${esc(l.r)}</span>
            <span class="muted small">${free ? tx('free') : tx('trace')}</span></div>
          ${l.strokes && l.strokes.length && !free ? `<div style="display:flex;justify-content:center">${strokeSvg(l.strokes).replace('class="abc-svg"', 'class="abc-svg" style="width:110px;height:110px"')}</div>` : ''}
          <div class="abc-pad"></div>
          <div class="abc-msg"></div>
          <div class="abc-row"><button class="btn btn-soft btn-small" data-clear>🧽 ${tx('clear')}</button>
            ${l.strokes && l.strokes.length ? `<button class="btn btn-soft btn-small" data-anim>✍️ ${tx('strokes')}</button>` : ''}
            <button class="btn btn-small" data-check>✓ ${tx('check')}</button>
            <button class="btn btn-ghost btn-small" data-skip>${tx('skipW')}</button></div>
        </div></div>`;
      wire();
      const P = pad(root.querySelector('.abc-pad'), l, font, !free), svg = root.querySelector('.abc-svg'), msg = root.querySelector('.abc-msg');
      if (svg) setTimeout(() => animate(svg), 250);
      root.querySelector('[data-anim]')?.addEventListener('click', () => svg ? animate(svg) : P.guide(true));
      root.querySelector('[data-clear]').onclick = () => { P.clear(); msg.textContent = ''; };
      const advance = () => {
        tries = 0;
        if (!free && l.strokes && l.strokes.length) { free = true; return write(); }   // letters with known strokes: once more from memory
        free = false; i++;
        i < g.letters.length ? write() : (i = 0, quiz());
      };
      root.querySelector('[data-skip]').onclick = () => { free = true; advance(); };
      root.querySelector('[data-check]').onclick = () => {
        const s = P.score(), n = (l.strokes || []).length, m = P.strokes();
        const okShape = s.p >= (free ? .62 : .7) && s.r >= (free ? .5 : .62);
        const okCount = !n || m === n;
        tries++;
        if (okShape && okCount) { msg.className = 'abc-msg ok'; msg.textContent = '✓ ' + tx('good'); sfx('ok', 1); burst(msg, 18); say(sound(l)); setTimeout(advance, 900); }
        else {
          msg.className = 'abc-msg no';
          msg.textContent = okShape && !okCount ? tx('strokeCount', { n, m }) : tx('tryAgain');
          sfx('bad'); if (svg) animate(svg); else P.guide(true);
          if (tries >= 3) setTimeout(advance, 1400);   // never stuck on one letter
          else setTimeout(() => P.clear(), 900);
        }
      };
    };
    // quiz: every letter at least once, in three kinds of question
    const quiz = () => {
      const pool = groups.filter(x => x.set === g.set).flatMap(x => x.letters);   // distractors from the same script
      const qs = shuffle([...g.letters.map(l => ['sound', l]), ...g.letters.map(l => ['letter', l]), ...shuffle(g.letters).slice(0, 3).map(l => ['listen', l])]);
      let k = 0, right = 0;
      const ask = () => {
        if (k >= qs.length) return finish(right / qs.length);
        const [kind, l] = qs[k];
        const others = shuffle(pool.filter(x => x.c !== l.c && x.r !== l.r)).slice(0, 3);
        const opts = shuffle([l, ...others]);
        const letterOpts = kind !== 'sound';
        const prompt = kind === 'sound' ? `<div class="abc-big" style="font-size:96px">${esc(l.c)}</div><div class="muted">${tx('qSound')}</div>`
          : kind === 'letter' ? `<div class="h2" style="margin:20px 0">${esc(tx('qLetter', { r: l.r }))}</div>`
          : `<button class="btn btn-soft" data-play style="font-size:28px;padding:18px 26px">🔊</button><div class="muted" style="margin-top:10px">${tx('qListen')}</div>`;
        root.innerHTML = `<div class="abc fade">${top(g, 2, g.letters.length * 2 + k / qs.length * g.letters.length, g.letters.length * 3)}
          <div class="abc-card">${prompt}</div>
          <div class="abc-opts">${opts.map((x, j) => `<button class="abc-opt ${letterOpts ? 'L' : ''}" data-o="${j}">${esc(letterOpts ? x.c : x.r)}</button>`).join('')}</div>
          <div class="abc-msg" style="text-align:center"></div></div>`;
        wire();
        if (kind === 'listen') { say(sound(l)); root.querySelector('[data-play]').onclick = () => say(sound(l)); }
        root.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
          const pick = opts[+b.dataset.o], ok = pick.c === l.c;
          root.querySelectorAll('[data-o]').forEach(x => { x.disabled = true; if (opts[+x.dataset.o].c === l.c) x.classList.add('ok'); });
          const msg = root.querySelector('.abc-msg');
          if (ok) { right++; b.classList.add('ok'); cheer(b); msg.className = 'abc-msg ok'; msg.textContent = tx('ok'); }
          else { b.classList.add('bad'); boo(b); msg.className = 'abc-msg no'; msg.textContent = `${tx('no')} ${l.c} = ${l.r}`; }
          if (kind !== 'listen') say(sound(l));
          setTimeout(() => { k++; ask(); }, ok ? 800 : 1700);
        });
      };
      ask();
    };
    const finish = score => {
      const p = abcProgress(app);
      p.done[g.id] = 1; g.letters.forEach(l => { p.box[l.c] = Math.max(p.box[l.c] || 0, score >= .8 ? 1 : 0); });
      save(app, p);
      const next = groups.find(x => !p.done[x.id]);
      sfx('win'); setTimeout(() => burst(null, 60, 1.5), 100);
      root.innerHTML = `<div class="abc fade"><div class="abc-card" style="margin-top:30px">
        <div style="font-size:56px">🎉</div><div class="h2">${tx('groupDone')}</div>
        <div class="abc-big" style="font-size:54px">${esc(g.letters.map(l => l.c).join(' '))}</div>
        <div class="muted">${Math.round(score * 100)} %</div>
        ${next ? '' : `<p class="abc-tip">${tx('allDone')}</p>`}
        <div class="abc-row">${next ? `<button class="btn" data-n>${tx('cont')} →</button>` : `<button class="btn" data-l>${tx('toLessons')} →</button>`}
          <button class="btn btn-soft" data-home>${tx('back')}</button></div></div></div>`;
      wire();
      root.querySelector('[data-n]')?.addEventListener('click', () => group(next));
      root.querySelector('[data-l]')?.addEventListener('click', () => o.onLeave && o.onLeave(true));
    };
    learn();
  }

  // review: the letters of finished groups, weakest first, one card at a time
  function review() {
    const p = abcProgress(app);
    const all = groups.filter(g => p.done[g.id]).flatMap(g => g.letters);
    if (!all.length) { root.querySelector('.abc-row').insertAdjacentHTML('afterend', `<p class="abc-tip">${tx('nothing')}</p>`); return; }
    const deck = shuffle(all).sort((a, b) => (p.box[a.c] || 0) - (p.box[b.c] || 0)).slice(0, 20);
    let k = 0;
    const show = (flipped = false) => {
      if (k >= deck.length) { save(app, p); sfx('win'); return home(); }
      const l = deck[k];
      root.innerHTML = `<div class="abc fade"><div class="abc-top"><button class="btn btn-soft btn-small" data-home>✕</button>
          <div class="grow"><div class="abc-bar"><i style="width:${Math.round(k / deck.length * 100)}%"></i></div></div><span class="muted small">${k + 1}/${deck.length}</span></div>
        ${flipped ? card(l) : `<div class="abc-card abc-flip" data-flip><div class="abc-big">${esc(l.c)}</div><div class="muted small">${tx('tapFlip')}</div></div>`}
        ${flipped ? `<div class="abc-row"><button class="btn btn-soft" data-a>↺ ${tx('again')}</button><button class="btn" data-k>✓ ${tx('know')}</button></div>` : ''}</div>`;
      wire();
      if (!flipped) return root.querySelector('[data-flip]').onclick = () => { say(sound(l)); show(true); };
      const svg = root.querySelector('.abc-svg'); if (svg) setTimeout(() => animate(svg), 200);
      root.querySelector('[data-sayw]')?.addEventListener('click', () => say(l.ex.say || l.ex.w));
      root.querySelector('[data-a]').onclick = () => { p.box[l.c] = 0; deck.push(l); k++; show(); };
      root.querySelector('[data-k]').onclick = () => { p.box[l.c] = Math.min(5, (p.box[l.c] || 0) + 1); k++; show(); };
    };
    show();
  }

  home();
}

// The question in front of the first lesson (study or story mode) while the alphabet is not done: learn it, or skip.
export function abcGate({ app, lang, data, onLearn, onSkip }) {
  LANG = lang || 'es';
  css();
  const d = document.createElement('div');
  d.className = 'sheet-backdrop fade';
  d.style.zIndex = 300;
  const sample = (data.sets || []).flatMap(s => s.groups[0] ? s.groups[0].letters.slice(0, 3) : []).map(l => l.c).join(' ');
  d.innerHTML = `<div class="sheet slideup" style="text-align:center;color:var(--ink,#2b2722)">
    <div style="font-size:44px;font-family:${data.font || 'serif'};letter-spacing:.08em">${esc(sample)}</div>
    <div class="h3" style="margin:8px 0">${esc(L(data.title) || tx('title'))}</div>
    <p class="muted" style="line-height:1.5">${tx('gate')}</p>
    <button class="btn" data-y style="width:100%;margin-top:8px">✍️ ${tx('gateYes')}</button>
    <button class="btn btn-ghost" data-n style="width:100%;margin-top:8px">${tx('gateNo')}</button></div>`;
  document.body.appendChild(d);
  d.querySelector('[data-y]').onclick = () => { d.remove(); onLearn && onLearn(); };
  d.querySelector('[data-n]').onclick = () => { d.remove(); abcSkip(app); onSkip && onSkip(); };
}
