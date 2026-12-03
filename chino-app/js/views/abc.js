// The alphabet course (kana, hangul, Arabic letters) before the first lessons. The course itself is shared:
// /idiomas/abc.js; the letters live in data/abc.json (apps without one simply have no alphabet course).
import { CFG } from '../app-config.js?v=202612030149';
import { S } from '../state.js?v=202612030149';
import { register, go } from '../router.js?v=202612030149';
import { LEVELS } from '../levels.js?v=202612030149';
import { speak } from '../audio.js?v=202612030149';
import { openAbc, abcDone, abcStats, abcGate } from '../../../idiomas/abc.js?v=202612030149';

let DATA = null;
const ready = (['nihongo', 'korean', 'arabe', 'arabic'].includes(CFG.id) ? fetch('data/abc.json') : Promise.reject()).then(r => (r.ok ? r.json() : null)).catch(() => null).then(d => { DATA = d; return d; });
export const abcReady = () => ready;

const W = {
  card: { es: 'Alfabeto', en: 'Alphabet', ja: '文字', ko: '문자', zh: '字母' },
  start: { es: 'Empieza aquí', en: 'Start here', ja: 'ここから', ko: '여기서 시작', zh: '从这里开始' },
};
const tw = k => (W[k] || {})[S.lang] || (W[k] || {}).en;

register('abc', async el => {
  const d = await ready;
  if (!d) return go('study-pick');
  openAbc(el, { app: CFG.id, lang: S.lang, data: d, speak, onLeave: () => go(S.mode === 'story' ? 'story' : 'study-pick') });
});

// a card for the study screen, with the progress through the letters
export function abcCard() {
  if (!DATA) return '';
  const st = abcStats(CFG.id, DATA), all = st.done >= st.total;
  const sample = (DATA.sets || []).map(s => s.groups[0] && s.groups[0].letters[0].c).filter(Boolean).join('');
  const fresh = !st.started && !st.skipped;
  return `<button class="card study-opt ${fresh ? 'review-opt hot' : ''}" onclick="window.__go('abc')">
    <span class="kbadge sm" style="font-family:${DATA.font || 'serif'}">${sample.slice(0, 2)}</span>
    <div class="grow" style="text-align:left"><div class="study-es">${tw('card')}${fresh ? ` · <b style="color:var(--accent)">${tw('start')}</b>` : ''}</div>
    <div class="muted small">${(DATA.title && (DATA.title[S.lang] || DATA.title.en)) || ''} · ${all ? '✓' : `${st.done}/${st.total}`}</div></div>
    <span class="muted">›</span></button>`;
}

// before the first lessons of the first level: learn the alphabet first? (asked once; "I know it" is remembered)
export function abcFirst(level, cont) {
  if (!DATA || level !== LEVELS[0] || abcDone(CFG.id, DATA)) return false;
  abcGate({ app: CFG.id, lang: S.lang, data: DATA, onLearn: () => go('abc'), onSkip: cont });
  return true;
}
