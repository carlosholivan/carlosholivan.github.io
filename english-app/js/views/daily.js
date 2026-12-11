// Daily challenge (shared game: /idiomas/daily.js) on the last lessons finished.
import { CFG } from '../app-config.js?v=202612110452';
import { S, isUnitDone } from '../state.js?v=202612110452';
import { register, go } from '../router.js?v=202612110452';
import { LEVELS } from '../levels.js?v=202612110452';
import { loadUnits, loadVocab } from '../data.js?v=202612110452';
import { unitVocab } from '../engine/exercises.js?v=202612110452';
import { speak, hasAudio, audioReady } from '../audio.js?v=202612110452';
import { addGems } from '../rewards.js?v=202612110452';
import { runDaily, dailyDone, dailyState } from '../../../idiomas/daily.js?v=202612110452';

const LG = { chino: 'zh', nihongo: 'ja', korean: 'ko', arabe: 'ar', arabic: 'ar' }[CFG.id] || '';
const FONT = { zh: "'Songti SC','STSong','Noto Serif SC',serif", ja: "'Hiragino Mincho ProN','Yu Mincho','Noto Serif JP',serif", ko: "'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',sans-serif", ar: "'Noto Naskh Arabic','Geeza Pro',serif" }[LG] || 'serif';
const W = {
  card: { es: 'Reto diario', en: 'Daily challenge', ja: 'デイリーチャレンジ', ko: '오늘의 도전', zh: '每日挑战' },
  sub: { es: 'Dictado · mapa de palabras · escritura', en: 'Dictation · word map · writing', ja: 'ディクテーション・単語マップ・書き', ko: '받아쓰기 · 단어 지도 · 쓰기', zh: '听写 · 词语地图 · 书写' },
  done: { es: 'hecho hoy', en: 'done today', ja: '今日は完了', ko: '오늘 완료', zh: '今天已完成' },
};
const tw = k => (W[k] || {})[S.lang] || (W[k] || {}).en;

async function material() {
  const i = Math.max(0, LEVELS.indexOf(S.level));
  const levels = LEVELS.slice(Math.max(0, i - 1), i + 1).reverse();
  const words = [], sentences = [];
  for (const lv of levels) {
    const [units, vocab] = await Promise.all([loadUnits(lv).catch(() => []), loadVocab(lv).catch(() => [])]);
    const done = units.filter((u, k) => isUnitDone(lv, k + 1) || isUnitDone(lv, u.id)).slice(-3);
    for (const u of done) {
      words.push(...unitVocab(u, vocab).filter(w => w.word && w.m));
      for (const e of u.exercises || []) if (e.type === 'order' && e.words && e.answer) sentences.push({ t: e.answer, words: e.words, tr: e.prompt });
    }
    if (words.length >= 12) break;
  }
  await audioReady();
  const rec = sentences.filter(s => hasAudio(s.t));
  return { words, sentences: rec.length >= 3 ? rec : sentences };
}

register('daily', async el => {
  const m = await material();
  runDaily(el, { app: CFG.id, lang: S.lang, cjk: LG === 'zh' || LG === 'ja', script: LG, font: FONT, words: m.words, sentences: m.sentences, speak,
    onReward: n => { try { addGems(n); } catch (e) {} }, onLeave: () => go(S.mode === 'story' ? 'story' : 'study-pick') });
});

export function dailyCard() {
  const d = dailyDone(CFG.id), st = dailyState(CFG.id);
  return `<button class="card study-opt ${d ? '' : 'review-opt'}" onclick="window.__go('daily')">
    <span class="kbadge sm">🎯</span>
    <div class="grow" style="text-align:left"><div class="study-es">${tw('card')}${d ? ` · <b style="color:var(--ok,#4d7d5e)">✓ ${tw('done')}</b>` : ''}</div>
    <div class="muted small">${tw('sub')}${st.streak ? ` · 🔥 ${st.streak}` : ''}</div></div><span class="muted">›</span></button>`;
}
export const dailyChip = () => `<button class="chip" onclick="window.__go('daily')">🎯${dailyDone(CFG.id) ? ' ✓' : ''}</button>`;
