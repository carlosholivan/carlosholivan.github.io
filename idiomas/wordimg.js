// Word pictures shared by every language app (idiomas/img/words, made by .github/ml). A word gets a picture when
// its English (or Spanish) meaning is in index.json. wordPic(v) writes a placeholder that is filled as soon as the
// index has loaded; Settings can switch the pictures off (localStorage idiomas_wimg = '0').
const BASE = new URL('./img/words/', import.meta.url).href;
let IDX = null;
const ready = fetch(BASE + 'index.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(d => { IDX = d; fill(); });
export const picsOn = () => { try { return localStorage.getItem('idiomas_wimg') !== '0'; } catch (e) { return true; } };
export const togglePics = () => { try { localStorage.setItem('idiomas_wimg', picsOn() ? '0' : '1'); } catch (e) {} };

// same rule as .github/ml/wordkey.py
export function key(s) {
  if (typeof s !== 'string' || !s.trim()) return '';
  s = s.split(' · ')[0].replace(/\([^)]*\)|\[[^\]]*\]/g, '');
  s = s.split(/[;,/]/)[0].trim().toLowerCase().replace(/^(to |the |a |an |el |la |los |las |un |una |unos |unas |lo )/, '').trim();
  s = s.replace(/[¡!¿?.:"“”«»]/g, '').trim();
  return s.length > 0 && s.length <= 30 ? s : '';
}
function fileFor(keys) {
  if (!IDX) return null;
  for (const [k, es] of keys) { const f = k && (es ? IDX['es:' + k] : IDX[k]); if (f) return f; }
  return null;
}
// v: a vocabulary entry {word, m: {en, es}}; app: CFG.id (in the English and Spanish apps the word itself is the meaning)
export function wordPic(v, app = '') {
  if (!v || !picsOn()) return '';
  const m = v.m || {};
  const keys = [[key(app === 'english' ? v.word : m.en), false], [key(app === 'espanol' ? v.word : m.es), true]];
  const f = fileFor(keys);
  if (f) return `<img class="wpic" src="${BASE + f}" alt="" loading="lazy" onerror="this.remove()">`;
  if (IDX) return '';
  return `<span class="wpic-wait" data-k="${encodeURIComponent(JSON.stringify(keys))}"></span>`;
}
function fill() {
  document.querySelectorAll('.wpic-wait').forEach(el => {
    let keys = []; try { keys = JSON.parse(decodeURIComponent(el.dataset.k)); } catch (e) {}
    const f = fileFor(keys);
    if (f) el.outerHTML = `<img class="wpic" src="${BASE + f}" alt="" loading="lazy" onerror="this.remove()">`; else el.remove();
  });
}
new MutationObserver(() => { if (IDX && document.querySelector('.wpic-wait')) fill(); }).observe(document.documentElement, { childList: true, subtree: true });
if (!document.getElementById('wpic-css')) document.head.insertAdjacentHTML('beforeend', `<style id="wpic-css">
.wpic{display:block;width:132px;height:132px;margin:4px auto 8px;border-radius:22px;object-fit:cover;background:#fff;box-shadow:0 6px 18px rgba(0,0,0,.12);animation:wpicIn .35s ease-out}
.anki-back .wpic{width:112px;height:112px;margin:10px auto 4px}
@keyframes wpicIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:none}}
</style>`);
export { ready };

// the picture's URL for a word (once the index has loaded), or '' — for screens that draw it themselves
export const picsReady = () => ready;
export function picUrl(v, app = '') {
  if (!v) return '';
  const m = v.m || {};
  const f = fileFor([[key(app === 'english' ? v.word : m.en), false], [key(app === 'espanol' ? v.word : m.es), true]]);
  return f ? BASE + f : '';
}
