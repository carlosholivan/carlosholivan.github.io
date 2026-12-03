// Lesson exercises (every app): tap a word of the sentence to see what it means, and the sentence's translation
// stays hidden behind a small button until you ask for it (unless "show translations" is switched on).
// One delegated listener per lesson screen, so it works whatever each app's exercise markup looks like.

const SEL = '#exercise-area .card > .zh, #exercise-area .card > .es, #exercise-area .card > .fill-ar, #exercise-area #feedback';
const LBL = { es: '👁 Ver traducción', en: '👁 Show translation', ja: '👁 訳を見る', zh: '👁 查看翻译', ko: '👁 번역 보기', fr: '👁 Voir la traduction', de: '👁 Übersetzung zeigen' };

let dict = null, loading = null;
async function dictionary(load) {
  if (dict) return dict;
  if (!loading) loading = load().then(lists => {
    const d = new Map();
    for (const v of lists.flat()) if (v && v.word) { const k = v.word.trim(); if (!d.has(k)) d.set(k, v); const lo = k.toLowerCase(); if (!d.has(lo)) d.set(lo, v); }
    dict = d; return d;
  });
  return loading;
}

// plain text of the element without readings (<rt>), and the position the finger landed on
function textAndIndex(el, node, off) {
  let txt = '', at = -1;
  const walk = n => {
    if (n.nodeType === 3) { if (n === node) at = txt.length + off; txt += n.nodeValue; return; }
    if (n.nodeType !== 1 || /^(RT|RP|BUTTON|INPUT)$/.test(n.tagName) || n.classList.contains('gl-pop')) return;
    for (const c of n.childNodes) walk(c);
  };
  walk(el);
  return [txt, at];
}
const caret = (x, y) => {
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); return p && [p.offsetNode, p.offset]; }
  if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); return r && [r.startContainer, r.startOffset]; }
  return null;
};

function find(d, txt, i, cjk) {
  if (i < 0 || i > txt.length) return null;
  if (cjk) {   // the longest dictionary word that covers the tapped character
    let best = null;
    for (let len = Math.min(8, txt.length); len >= 1 && !best; len--)
      for (let s = Math.max(0, i - len + 1); s <= i && s + len <= txt.length; s++) { const w = txt.slice(s, s + len); if (d.has(w)) { best = d.get(w); break; } }
    return best;
  }
  const isL = c => /[\p{L}\p{M}'’-]/u.test(c || '');
  let s = i, e = i;
  while (s > 0 && isL(txt[s - 1])) s--;
  while (e < txt.length && isL(txt[e])) e++;
  const w = txt.slice(s, e).replace(/^['’-]+|['’-]+$/g, '');
  if (!w) return null;
  const lo = w.toLowerCase();
  if (d.has(w) || d.has(lo)) return d.get(w) || d.get(lo);
  // two-word entries (phrasal verbs, compounds), then simple endings
  const next = txt.slice(e).match(/^\s+([\p{L}\p{M}'’-]+)/u), prev = txt.slice(0, s).match(/([\p{L}\p{M}'’-]+)\s+$/u);
  for (const two of [next && `${lo} ${next[1].toLowerCase()}`, prev && `${prev[1].toLowerCase()} ${lo}`]) if (two && d.has(two)) return d.get(two);
  for (const cut of ['s', 'es', 'ed', 'd', 'ing', 'en', 'n', 'e', 'er', 'est']) if (lo.endsWith(cut) && d.has(lo.slice(0, -cut.length))) return d.get(lo.slice(0, -cut.length));
  return { word: w, miss: true };
}

export function installLessonHelpers(root, o) {
  if (root.__glossOn) return; root.__glossOn = 1;
  const lang = o.lang || 'es';
  const L = m => (m && typeof m === 'object' ? (m[lang] || m.es || m.en || Object.values(m)[0]) : m) || '';
  document.documentElement.style.setProperty('--trl', `"${LBL[lang] || LBL.en}"`);
  style();
  dictionary(o.vocab);
  const close = () => root.querySelectorAll('.gl-pop').forEach(p => p.remove());
  root.addEventListener('click', async ev => {
    const tr = ev.target.closest && ev.target.closest('.ex-tr');
    if (tr && document.body.classList.contains('notr')) { tr.classList.toggle('show'); return; }
    if (ev.target.closest('.gl-pop')) { if (ev.target.closest('.gl-say')) o.speak && o.speak(ev.target.closest('.gl-say').dataset.w); return; }
    close();
    const box = ev.target.closest && ev.target.closest(SEL);
    if (!box || ev.target.closest('button,input,.blank')) return;
    const c = caret(ev.clientX, ev.clientY); if (!c) return;
    const [txt, i] = textAndIndex(box, c[0], c[1]);
    const d = await dictionary(o.vocab);
    const v = find(d, txt, Math.min(i, txt.length - 1), o.cjk);
    if (!v || v.miss) return;
    const r = (v.r || v.p || v.rom || '');
    const pop = document.createElement('div'); pop.className = 'gl-pop';
    pop.innerHTML = `<b lang="${o.LG || ''}">${esc(v.word)}</b>${r && r !== v.word ? ` <span class="gl-r">${esc(r)}</span>` : ''}<div>${esc(L(v.m))}</div>${o.speak ? `<button class="gl-say" data-w="${esc(v.word)}">🔊</button>` : ''}`;
    const host = box.closest('.card') || box; host.style.position = host.style.position || 'relative';
    const hb = host.getBoundingClientRect();
    pop.style.left = `${Math.max(4, Math.min(hb.width - 230, ev.clientX - hb.left - 100))}px`; pop.style.top = `${ev.clientY - hb.top + 18}px`;
    host.appendChild(pop);
    o.speak && o.speak(v.word);
  });
}
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function style() {
  if (document.getElementById('gl-css')) return;
  const s = document.createElement('style'); s.id = 'gl-css';
  s.textContent = `
#exercise-area .card > .zh, #exercise-area .card > .es, #exercise-area .card > .fill-ar { cursor: pointer }
.gl-pop{position:absolute;z-index:30;width:220px;background:#fff;color:#1d2433;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.2);padding:10px 12px;font-size:15px;line-height:1.45;text-align:left;animation:glIn .15s ease-out}
.gl-pop b{font-size:20px}.gl-r{opacity:.65;font-size:14px}.gl-say{position:absolute;right:8px;top:8px;font-size:18px;background:none;border:0;cursor:pointer}
@keyframes glIn{from{transform:translateY(-4px);opacity:0}to{transform:none;opacity:1}}
body.notr .ex-tr{display:block!important;cursor:pointer;font-size:0!important}
body.notr .ex-tr::before{content:var(--trl);font-size:13px;display:inline-block;padding:3px 10px;border-radius:999px;border:1px solid var(--line,#d8dbe4);color:var(--muted,#667)}
body.notr .ex-tr.show{font-size:14px!important}body.notr .ex-tr.show::before{display:none}
`;
  document.head.appendChild(s);
}
