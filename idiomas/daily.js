// Daily challenge, shared by every language app: three short games on the words and sentences learned lately.
//   1. Dictation — hear a recorded sentence and rebuild it from its pieces (3 sentences)
//   2. Word map  — a drawn island with pins; each pin shows what a recent word means (its picture, else its meaning);
//                  put every word on its pin
//   3. Write     — draw a recent character from memory (Chinese/Japanese/Korean/Arabic), or spell a word you hear
// Done once a day: localStorage idiomas_daily_<app> = { last: 'YYYY-MM-DD', streak, best }.
import { cheer, boo, sfx, burst } from './juice.js?v=202612030930';
import { tracePad } from './abc.js?v=202612030930';
import { picUrl, picsReady } from './wordimg.js?v=202612030930';

const TX = {
  title: { es: 'Reto diario', en: 'Daily challenge', ja: 'デイリーチャレンジ', ko: '오늘의 도전', zh: '每日挑战' },
  sub: { es: 'Tres juegos con lo que has aprendido estos días', en: 'Three games with what you learned lately', ja: '最近覚えたことで3つのゲーム', ko: '최근에 배운 것으로 하는 게임 3개', zh: '用最近学的内容玩三个游戏' },
  done: { es: '¡Reto de hoy completado!', en: 'Today’s challenge done!', ja: '今日のチャレンジ達成！', ko: '오늘의 도전 완료!', zh: '今天的挑战完成了！' },
  doneSub: { es: 'Vuelve mañana para el siguiente.', en: 'Come back tomorrow for the next one.', ja: 'また明日挑戦しよう。', ko: '내일 다음 도전을 하러 오세요.', zh: '明天再来挑战下一个。' },
  streak: { es: 'días seguidos', en: 'days in a row', ja: '日連続', ko: '일 연속', zh: '天连续' },
  start: { es: 'Empezar', en: 'Start', ja: 'スタート', ko: '시작', zh: '开始' },
  dict: { es: 'Dictado', en: 'Dictation', ja: 'ディクテーション', ko: '받아쓰기', zh: '听写' },
  dictQ: { es: 'Escucha y ordena lo que oyes', en: 'Listen and put what you hear in order', ja: '聞こえた順に並べよう', ko: '들은 대로 순서대로 놓으세요', zh: '听一听，按顺序排好' },
  map: { es: 'Mapa de palabras', en: 'Word map', ja: '単語マップ', ko: '단어 지도', zh: '词语地图' },
  mapQ: { es: 'Toca una palabra y luego su sitio en el mapa', en: 'Tap a word, then its place on the map', ja: '単語をタップして、地図の場所をタップ', ko: '단어를 누르고 지도에서 그 자리를 누르세요', zh: '先点一个词，再点地图上它的位置' },
  write: { es: 'Escribe de memoria', en: 'Write from memory', ja: '覚えて書こう', ko: '기억해서 쓰기', zh: '凭记忆写' },
  spell: { es: 'Escucha y escribe la palabra', en: 'Listen and write the word', ja: '聞いて単語を書こう', ko: '듣고 단어를 쓰세요', zh: '听写这个词' },
  hint: { es: 'Pista', en: 'Hint', ja: 'ヒント', ko: '힌트', zh: '提示' },
  check: { es: 'Comprobar', en: 'Check', ja: 'チェック', ko: '확인', zh: '检查' },
  undo: { es: 'Borrar', en: 'Undo', ja: '戻す', ko: '지우기', zh: '撤销' },
  again: { es: 'Otra vez', en: 'Again', ja: 'もう一度', ko: '다시 듣기', zh: '再听' },
  next: { es: 'Siguiente', en: 'Next', ja: '次へ', ko: '다음', zh: '下一个' },
  ok: { es: '¡Correcto!', en: 'Correct!', ja: '正解！', ko: '정답!', zh: '正确！' },
  no: { es: 'Era:', en: 'It was:', ja: '正解：', ko: '정답:', zh: '答案：' },
  good: { es: '¡Bien escrito!', en: 'Well written!', ja: 'よく書けた！', ko: '잘 썼어요!', zh: '写得好！' },
  bad: { es: 'Casi… así se escribe:', en: 'Almost… this is how it’s written:', ja: 'おしい…正しくはこう：', ko: '아쉬워요… 이렇게 써요:', zh: '差一点……应该这样写：' },
  back: { es: 'Volver', en: 'Back', ja: '戻る', ko: '돌아가기', zh: '返回' },
  gems: { es: '+{n} 💎', en: '+{n} 💎', ja: '+{n} 💎', ko: '+{n} 💎', zh: '+{n} 💎' },
  need: { es: 'Termina al menos una lección para desbloquear los retos diarios.', en: 'Finish at least one lesson to unlock daily challenges.', ja: 'レッスンを1つ終えるとデイリーチャレンジが解放されます。', ko: '레슨을 하나 이상 끝내면 오늘의 도전이 열려요.', zh: '至少完成一课就能解锁每日挑战。' },
};
let LANG = 'es';
const tx = (k, v = {}) => { let s = (TX[k] || {})[LANG] || (TX[k] || {}).en || k; for (const [a, b] of Object.entries(v)) s = s.replace(`{${a}}`, b); return s; };
const L = o => (o && typeof o === 'object' ? (o[LANG] || (LANG === 'es' ? o.es : o.en) || o.es || o.en || '') : (o || ''));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const KEY = app => `idiomas_daily_${app}`;
export const dailyState = app => { try { return JSON.parse(localStorage.getItem(KEY(app))) || {}; } catch (e) { return {}; } };
export const dailyDone = app => dailyState(app).last === today();
const firstLine = s => String(s || '').split(/[;；]/)[0].replace(/\([^)]*\)/g, '').trim();

function css() {
  if (document.getElementById('dy-css')) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="dy-css">
.dy{max-width:520px;margin:0 auto;padding:12px 0 40px}
.dy-top{display:flex;align-items:center;gap:10px;margin-bottom:10px}.dy-top .grow{flex:1}
.dy-steps{display:flex;gap:6px;margin-bottom:12px}.dy-steps span{flex:1;height:6px;border-radius:4px;background:var(--soft,#eee)}.dy-steps span.on{background:var(--accent,#9c7842)}
.dy-card{background:var(--bg2,#fff);border:1px solid var(--line,#e8e2d9);border-radius:20px;padding:18px;box-shadow:var(--shadow)}
.dy-ans{min-height:56px;border-bottom:2px dashed var(--line,#e8e2d9);display:flex;flex-wrap:wrap;gap:6px;padding:6px 0;font-size:20px}
.dy-tiles{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.dy-tile{padding:9px 12px;border-radius:12px;border:1px solid var(--line,#e8e2d9);background:var(--bg2,#fff);font:inherit;font-size:19px;color:inherit;cursor:pointer}
.dy-tile.sel{border:2px solid var(--accent,#9c7842);background:color-mix(in srgb,var(--accent,#9c7842) 12%,var(--bg2,#fff))}
.dy-tile.used{opacity:.25;pointer-events:none}
.dy-msg{min-height:24px;margin-top:10px;font-weight:600}.dy-msg.ok{color:var(--ok,#4d7d5e)}.dy-msg.no{color:var(--no,#b5654f)}
.dy-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.dy-map{position:relative;width:100%;aspect-ratio:1/1;border-radius:20px;overflow:hidden;background:#9fd3e8}
.dy-map svg{position:absolute;inset:0;width:100%;height:100%}
.dy-pin{position:absolute;transform:translate(-50%,-50%);width:min(30%,92px);min-height:64px;border-radius:14px;background:#fffdf7;border:2px solid #b9894a;box-shadow:0 6px 14px rgba(0,0,0,.25);
  display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;cursor:pointer;font-size:11px;line-height:1.2;color:#3b2f22;text-align:center}
.dy-pin img{width:38px;height:38px;object-fit:contain}
.dy-pin b{display:block;font-size:16px;margin-top:2px;color:#1d4f7a}
.dy-pin.ok{border-color:#3e9a5f;background:#eaf8ee}.dy-pin.bad{border-color:#c0583f;background:#fdecea}
.dy-big{font-size:28px;text-align:center;margin:6px 0}
.dy-pad{position:relative;width:min(280px,80vw);aspect-ratio:1;margin:10px auto;border-radius:18px;background:var(--bg2,#fff);border:1px solid var(--line,#e8e2d9);touch-action:none;overflow:hidden;
  background-image:linear-gradient(var(--line,#e8e2d9) 1px,transparent 1px),linear-gradient(90deg,var(--line,#e8e2d9) 1px,transparent 1px);background-size:50% 50%;background-position:center}
.dy-pad canvas{position:absolute;inset:0;width:100%;height:100%}
.dy-in{width:100%;font:inherit;font-size:22px;padding:12px;border-radius:14px;border:2px solid var(--line,#e8e2d9);background:var(--bg2,#fff);color:inherit;text-align:center}
</style>`);
}

// the island: hand-drawn shapes (sea, beach, river, hills, trees), the same every day; pins are placed on it
const ISLAND = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
  <defs><pattern id="dyw" width="8" height="4" patternUnits="userSpaceOnUse"><path d="M0 2 Q2 0 4 2 T8 2" stroke="#bfe6f3" stroke-width=".5" fill="none"/></pattern></defs>
  <rect width="100" height="100" fill="url(#dyw)"/>
  <path d="M14 30 C18 12 44 6 60 10 C80 14 92 30 88 50 C86 70 90 84 70 90 C50 96 28 92 18 78 C8 64 10 44 14 30Z" fill="#f1dfae" stroke="#d9bf82" stroke-width="1"/>
  <path d="M20 34 C24 20 44 14 58 17 C76 20 84 32 81 50 C79 66 82 78 66 83 C50 88 32 85 24 74 C16 62 17 46 20 34Z" fill="#a9d18e"/>
  <path d="M52 17 C50 30 58 38 52 50 C46 62 56 70 50 86" stroke="#7cc3e0" stroke-width="2.6" fill="none" stroke-linecap="round"/>
  <path d="M28 40 l6 -9 l6 9z M36 44 l5 -7 l5 7z" fill="#7f9c64"/>
  <path d="M64 62 l7 -11 l7 11z" fill="#8aa970"/>
  <g fill="#5e8a4a"><circle cx="70" cy="30" r="3"/><circle cx="74" cy="33" r="2.6"/><circle cx="30" cy="66" r="3"/><circle cx="35" cy="70" r="2.4"/><circle cx="62" cy="76" r="2.6"/></g>
  <path d="M10 92 l4 -4 M88 12 l3 -3" stroke="#6fb2cc" stroke-width=".8"/>
  <text x="87" y="94" font-size="6" fill="#4d7f99">N↑</text>
</svg>`;
const PINS = [[21, 18], [79, 18], [17, 52], [83, 50], [33, 84], [70, 85]];

// o = { app, lang, cjk, words: [{word, p, m}], sentences: [{t, words, tr}], speak, script: 'zh'|'ja'|'ko'|'ar'|'', font,
//       hanzi: (word) → [{c, strokes?}] chars to draw, onReward(gems), onLeave }
export async function runDaily(root, o) {
  LANG = o.lang || 'es'; css();
  const say = t => { try { o.speak && o.speak(t); } catch (e) {} };
  const st = dailyState(o.app);
  if (!o.words || o.words.length < 4) {
    root.innerHTML = `<div class="dy fade"><div class="dy-card" style="text-align:center"><div style="font-size:44px">🎯</div><p>${tx('need')}</p>
      <button class="btn" data-b>${tx('back')}</button></div></div>`;
    root.querySelector('[data-b]').onclick = () => o.onLeave && o.onLeave(); return;
  }
  await picsReady().catch(() => {});
  let score = 0, total = 0;
  const stages = ['dict', 'map', 'write'];
  const top = k => `<div class="dy-top"><button class="btn btn-soft btn-small" data-x>✕</button><div class="grow"><b>🎯 ${tx('title')}</b> · <span class="muted small">${tx(stages[k])}</span></div></div>
    <div class="dy-steps">${stages.map((s, i) => `<span class="${i <= k ? 'on' : ''}"></span>`).join('')}</div>`;
  const wireX = () => { const x = root.querySelector('[data-x]'); if (x) x.onclick = () => o.onLeave && o.onLeave(); };

  // ---------- 1. dictation ----------
  const dict = () => new Promise(done => {
    const list = shuffle(o.sentences.filter(s => s.words && s.words.length >= 2 && s.words.length <= 8)).slice(0, 3);
    if (!list.length) return done();
    let i = 0;
    const one = () => {
      if (i >= list.length) return done();
      const s = list[i], decoys = shuffle(o.sentences.filter(x => x !== s).flatMap(x => x.words).filter(w => !s.words.includes(w))).slice(0, 2);
      const tiles = shuffle([...s.words.map((w, j) => ({ w, j })), ...decoys.map(w => ({ w, j: -1 }))]);
      root.innerHTML = `<div class="dy fade">${top(0)}<div class="dy-card"><div class="muted small">${tx('dictQ')} · ${i + 1}/${list.length}</div>
        <div class="dy-row" style="justify-content:center"><button class="btn btn-soft" data-p style="font-size:26px;padding:14px 22px">🔊</button><button class="btn btn-soft" data-s>🐢</button></div>
        <div class="dy-ans" lang="${o.script || ''}"></div></div>
        <div class="dy-tiles">${tiles.map((t, k) => `<button class="dy-tile" data-t="${k}">${esc(t.w)}</button>`).join('')}</div>
        <div class="dy-row"><button class="btn btn-soft" data-u>${tx('undo')}</button><button class="btn" data-c>${tx('check')}</button></div>
        <div class="dy-msg"></div><div class="dy-after"></div></div>`;
      wireX();
      const picked = [], ans = root.querySelector('.dy-ans'), msg = root.querySelector('.dy-msg');
      const draw = () => { ans.innerHTML = picked.map(k => `<span>${esc(tiles[k].w)}</span>`).join(o.cjk ? '' : ' '); root.querySelectorAll('[data-t]').forEach(b => b.classList.toggle('used', picked.includes(+b.dataset.t))); };
      setTimeout(() => say(s.t), 300);
      root.querySelector('[data-p]').onclick = () => say(s.t);
      root.querySelector('[data-s]').onclick = () => { if (o.speakSlow) o.speakSlow(s.t); else say(s.t); };
      root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { picked.push(+b.dataset.t); draw(); });
      root.querySelector('[data-u]').onclick = () => { picked.pop(); draw(); };
      root.querySelector('[data-c]').onclick = e => {
        const norm = x => String(x).replace(/[\s。．.!?！？,，、「」¿¡]/g, '').toLowerCase();
        const ok = norm(picked.map(k => tiles[k].w).join('')) === norm(s.words.join(''));
        total++; if (ok) score++;
        e.target.disabled = true;
        if (ok) { cheer(e.target); msg.className = 'dy-msg ok'; msg.textContent = tx('ok'); }
        else { boo(e.target); msg.className = 'dy-msg no'; msg.innerHTML = `${tx('no')} <span lang="${o.script || ''}">${esc(s.t)}</span>`; }
        if (s.tr) msg.insertAdjacentHTML('beforeend', `<div class="muted small" style="font-weight:400">${esc(L(s.tr))}</div>`);
        root.querySelector('.dy-after').innerHTML = `<div class="dy-row"><button class="btn" data-n>${tx('next')} →</button></div>`;
        root.querySelector('[data-n]').onclick = () => { i++; one(); };
      };
    };
    one();
  });

  // ---------- 2. word map ----------
  const map = () => new Promise(done => {
    const pool = shuffle(o.words).sort((a, b) => !!picUrl(b, o.app) - !!picUrl(a, o.app));
    const seenM = new Set(), uniq = pool.filter(w => { const k = firstLine(L(w.m)).toLowerCase(); if (!k || seenM.has(k)) return false; seenM.add(k); return true; });   // no two pins that mean the same
    const ws = uniq.slice(0, Math.min(6, uniq.length)), pins = shuffle(PINS).slice(0, ws.length);
    const placed = {}; let sel = null;
    root.innerHTML = `<div class="dy fade">${top(1)}<div class="muted small" style="margin-bottom:8px">${tx('mapQ')}</div>
      <div class="dy-map">${ISLAND}${ws.map((w, k) => { const u = picUrl(w, o.app); return `<button class="dy-pin" data-pin="${k}" style="left:${pins[k][0]}%;top:${pins[k][1]}%">
        ${u ? `<img src="${u}" alt="">` : ''}<span>${esc(firstLine(L(w.m)))}</span><b lang="${o.script || ''}"></b></button>`; }).join('')}</div>
      <div class="dy-tiles">${shuffle(ws.map((w, k) => k)).map(k => `<button class="dy-tile" data-w="${k}" lang="${o.script || ''}">${esc(ws[k].word)}</button>`).join('')}</div>
      <div class="dy-row"><button class="btn" data-c disabled>${tx('check')}</button></div><div class="dy-msg"></div><div class="dy-after"></div></div>`;
    wireX();
    const refresh = () => {
      root.querySelectorAll('[data-w]').forEach(b => { const k = +b.dataset.w; b.classList.toggle('sel', sel === k); b.classList.toggle('used', Object.values(placed).includes(k)); });
      root.querySelectorAll('[data-pin]').forEach(p => { const w = placed[p.dataset.pin]; p.querySelector('b').textContent = w != null ? ws[w].word : ''; });
      root.querySelector('[data-c]').disabled = Object.keys(placed).length < ws.length;
    };
    root.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { sel = +b.dataset.w; say(ws[sel].word); refresh(); });
    root.querySelectorAll('[data-pin]').forEach(p => p.onclick = () => {
      const k = p.dataset.pin;
      if (sel == null) { if (placed[k] != null) { delete placed[k]; refresh(); } return; }
      for (const q of Object.keys(placed)) if (placed[q] === sel) delete placed[q];
      placed[k] = sel; sel = null; sfx('step', 3); refresh();
    });
    root.querySelector('[data-c]').onclick = e => {
      let right = 0;
      root.querySelectorAll('[data-pin]').forEach(p => { const k = +p.dataset.pin, ok = placed[k] === k; if (ok) right++; p.classList.add(ok ? 'ok' : 'bad'); if (!ok) p.querySelector('b').textContent = ws[k].word; });
      total += ws.length; score += right;
      e.target.disabled = true;
      const msg = root.querySelector('.dy-msg');
      if (right === ws.length) { cheer(e.target); msg.className = 'dy-msg ok'; msg.textContent = tx('ok'); } else { sfx('bad'); msg.className = 'dy-msg no'; msg.textContent = `${right}/${ws.length}`; }
      root.querySelector('.dy-after').innerHTML = `<div class="dy-row"><button class="btn" data-n>${tx('next')} →</button></div>`;
      root.querySelector('[data-n]').onclick = done;
    };
  });

  // ---------- 3. write from memory (or spell) ----------
  const write = () => new Promise(done => {
    const drawn = ['zh', 'ja', 'ko', 'ar'].includes(o.script);
    const cands = shuffle(o.words).filter(w => drawn ? [...w.word].length <= 3 : w.word.length >= 3 && w.word.length <= 12);
    const list = cands.slice(0, 2);
    if (!list.length) return done();
    let i = 0;
    const one = () => {
      if (i >= list.length) return done();
      const w = list[i];
      if (drawn) {
        // a single character (Chinese/Japanese: one of the word's kanji, else the whole short word)
        const ch = o.script === 'zh' || o.script === 'ja' ? ([...w.word].find(c => /[㐀-鿿]/.test(c)) || w.word) : w.word;
        root.innerHTML = `<div class="dy fade">${top(2)}<div class="dy-card"><div class="muted small">${tx('write')} · ${i + 1}/${list.length}</div>
          <div class="dy-big">${esc(firstLine(L(w.m)))}</div><div class="muted" style="text-align:center">${esc(w.p || '')}</div>
          <div class="dy-pad"></div>
          <div class="dy-row" style="justify-content:center"><button class="btn btn-soft btn-small" data-cl>🧽 ${tx('undo')}</button><button class="btn btn-soft btn-small" data-h>💡 ${tx('hint')}</button><button class="btn btn-small" data-c>✓ ${tx('check')}</button></div>
          <div class="dy-msg" style="text-align:center"></div><div class="dy-after"></div></div></div>`;
        wireX();
        const P = tracePad(root.querySelector('.dy-pad'), { c: ch, rtl: o.script === 'ar' }, o.font || 'serif', false);
        say(w.word);
        root.querySelector('[data-cl]').onclick = () => P.clear();
        root.querySelector('[data-h]').onclick = () => { P.guide(true); setTimeout(() => P.guide(false), 1200); };
        root.querySelector('[data-c]').onclick = e => {
          const s = P.score(), ok = s.p >= .6 && s.r >= .45;
          total++; if (ok) score++;
          e.target.disabled = true;
          const msg = root.querySelector('.dy-msg');
          if (ok) { cheer(e.target); msg.className = 'dy-msg ok'; msg.textContent = tx('good'); }
          else { boo(e.target); msg.className = 'dy-msg no'; msg.innerHTML = `${tx('bad')} <span style="font-size:40px;font-family:${o.font || 'serif'}">${esc(ch)}</span>`; P.guide(true); }
          root.querySelector('.dy-after').innerHTML = `<div class="dy-row" style="justify-content:center"><button class="btn" data-n>${tx('next')} →</button></div>`;
          root.querySelector('[data-n]').onclick = () => { i++; one(); };
        };
      } else {
        root.innerHTML = `<div class="dy fade">${top(2)}<div class="dy-card"><div class="muted small">${tx('spell')} · ${i + 1}/${list.length}</div>
          <div class="dy-row" style="justify-content:center"><button class="btn btn-soft" data-p style="font-size:26px;padding:14px 22px">🔊</button></div>
          <div class="dy-big" style="font-size:16px" class="muted">${esc(firstLine(L(w.m)))}</div>
          <input class="dy-in" autocomplete="off" autocapitalize="off" spellcheck="false" lang="${o.script || ''}">
          <div class="dy-row" style="justify-content:center"><button class="btn" data-c>✓ ${tx('check')}</button></div>
          <div class="dy-msg" style="text-align:center"></div><div class="dy-after"></div></div></div>`;
        wireX();
        say(w.word);
        root.querySelector('[data-p]').onclick = () => say(w.word);
        const inp = root.querySelector('.dy-in'); inp.focus();
        const check = () => {
          const fold = x => String(x).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
          const exact = inp.value.trim().toLowerCase() === w.word.toLowerCase(), close = fold(inp.value) === fold(w.word);
          total++; if (exact || close) score++;
          root.querySelector('[data-c]').disabled = true; inp.disabled = true;
          const msg = root.querySelector('.dy-msg');
          if (exact || close) { cheer(inp); msg.className = 'dy-msg ok'; msg.textContent = exact ? tx('ok') : `${tx('ok')} → ${w.word}`; }
          else { boo(inp); msg.className = 'dy-msg no'; msg.textContent = `${tx('no')} ${w.word}`; }
          root.querySelector('.dy-after').innerHTML = `<div class="dy-row" style="justify-content:center"><button class="btn" data-n>${tx('next')} →</button></div>`;
          root.querySelector('[data-n]').onclick = () => { i++; one(); };
        };
        root.querySelector('[data-c]').onclick = check;
        inp.onkeydown = e => { if (e.key === 'Enter') check(); };
      }
    };
    one();
  });

  await dict(); await map(); await write();
  // reward: a day of the streak, and gems by score
  const s = dailyState(o.app), t = today();
  const y = new Date(); y.setDate(y.getDate() - 1);
  const yd = `${y.getFullYear()}-${String(y.getMonth() + 1).padStart(2, '0')}-${String(y.getDate()).padStart(2, '0')}`;
  const first = s.last !== t;
  if (first) { s.streak = s.last === yd ? (s.streak || 0) + 1 : 1; s.last = t; s.best = Math.max(s.best || 0, s.streak); try { localStorage.setItem(KEY(o.app), JSON.stringify(s)); } catch (e) {} }
  const gems = first ? 10 + Math.round(10 * score / Math.max(1, total)) : 0;
  if (gems && o.onReward) o.onReward(gems);
  sfx('win'); setTimeout(() => burst(null, 70, 1.6), 100);
  root.innerHTML = `<div class="dy fade"><div class="dy-card" style="text-align:center;margin-top:24px"><div style="font-size:56px">🏅</div>
    <div class="h2">${tx('done')}</div><div class="h1">${score}/${total}</div>
    ${gems ? `<div style="font-size:22px;font-weight:800;color:var(--accent)">${tx('gems', { n: gems })}</div>` : ''}
    <div class="muted">🔥 ${s.streak || 1} ${tx('streak')} · ${tx('doneSub')}</div>
    <div class="dy-row" style="justify-content:center"><button class="btn" data-b>${tx('back')}</button></div></div></div>`;
  root.querySelector('[data-b]').onclick = () => o.onLeave && o.onLeave();
}
