// Study mode's final exam of a level, and the placement test at sign-up (the final exam of the level below the one
// chosen). The exam itself is shared by every app: /idiomas/exam.js.
import { CFG } from '../app-config.js?v=202612110452';
import { S, update } from '../state.js?v=202612110452';
import { register, go } from '../router.js?v=202612110452';
import { LEVELS, levelLabel } from '../levels.js?v=202612110452';
import { loadUnits, loadVocab, loadTexts } from '../data.js?v=202612110452';
import { speak, stop, hasAudio, audioReady } from '../audio.js?v=202612110452';
import { runExam, hasMedal, giveMedal } from '../../../idiomas/exam.js?v=202612110452';

const LG = { chino: 'zh', nihongo: 'ja', arabic: 'ar', arabe: 'ar', espanol: 'es', english: 'en', francais: 'fr', deutsch: 'de', korean: 'ko' }[CFG.id] || 'en';
const W = {
  title: { es: 'Examen final de {l}', en: '{l} final exam', ja: '{l} 修了試験', zh: '{l} 结业考试', ko: '{l} 최종 시험' },
  sub: { es: 'Vocabulario, escritura, dictado, comprensión auditiva y lectura', en: 'Vocabulary, writing, dictation, listening and reading', ja: '語彙・書き・ディクテーション・聴解・読解', zh: '词汇、书写、听写、听力、阅读', ko: '어휘·쓰기·받아쓰기·듣기·읽기' },
  got: { es: 'Aprobado ({s} %)', en: 'Passed ({s}%)', ja: '合格（{s}%）', zh: '已通过（{s}%）', ko: '합격 ({s}%)' },
  place: { es: 'Prueba de nivel', en: 'Placement test', ja: 'レベルチェック', zh: '水平测试', ko: '레벨 테스트' },
  placeQ: { es: 'Para empezar en {l} haz el examen final de {p}. Si lo apruebas, empiezas directamente en {l}.', en: 'To start at {l}, take the {p} final exam. Pass it and you start straight at {l}.', ja: '{l}から始めるには{p}の修了試験を受けましょう。合格すれば{l}からスタートです。', zh: '要从{l}开始，请参加{p}结业考试。通过后直接从{l}开始。', ko: '{l}부터 시작하려면 {p} 최종 시험을 보세요. 합격하면 바로 {l}부터 시작해요.' },
  take: { es: 'Hacer la prueba', en: 'Take the test', ja: 'テストを受ける', zh: '参加测试', ko: '테스트 보기' },
  skip: { es: 'Empezar en {l} sin prueba', en: 'Start at {l} without the test', ja: 'テストなしで{l}から始める', zh: '不测试，从{l}开始', ko: '테스트 없이 {l}부터 시작' },
  lower: { es: 'Empezar en {p}', en: 'Start at {p}', ja: '{p}から始める', zh: '从{p}开始', ko: '{p}부터 시작' },
  failed: { es: 'No has llegado al 70 %. Te recomendamos empezar en {p}.', en: "You didn't reach 70%. We recommend starting at {p}.", ja: '70%に届きませんでした。{p}から始めるのがおすすめです。', zh: '未达到70%。建议从{p}开始。', ko: '70%에 못 미쳤어요. {p}부터 시작하는 걸 추천해요.' },
};
const tw = (k, r = {}) => { let s = (W[k] || {})[S.lang] || (W[k] || {}).en || ''; for (const [a, b] of Object.entries(r)) s = s.replace(`{${a}}`, b); return s; };

// a card for the study screen: the current level's final exam (with its medal once passed)
export function examCard(level = S.level) {
  let m = null; try { m = JSON.parse(localStorage.getItem(`idiomas_medals_${CFG.id}`) || '{}')[level]; } catch (e) {}
  return `<button class="card study-opt" onclick="window.__go('level-exam',{level:'${level}'})">
    <span class="kbadge sm">${m ? '🎓' : '📝'}</span>
    <div class="grow" style="text-align:left"><div class="study-es">${tw('title', { l: levelLabel(level) })}</div>
    <div class="muted small">${m ? `<b style="color:var(--ok,#2fb36a)">${tw('got', { s: m.score })}</b> · ` : ''}${tw('sub')}</div></div>
    <span class="muted">›</span></button>`;
}

async function exam(el, level, mode, onDone) {
  stop();
  const [vocab, units, texts] = await Promise.all([loadVocab(level).catch(() => []), loadUnits(level).catch(() => []), loadTexts(level).catch(() => [])]);
  await audioReady();
  runExam(el, {
    app: CFG.id, level, levelLabel: levelLabel(level), mode, lang: S.lang || 'es', LG, showReading: LG === 'zh' || LG === 'ja',
    vocab, units, texts, speak, stop, hasAudio, onLeave: () => onDone(null), onDone,
  });
}

register('level-exam', async (el, params) => {
  const level = params.level || S.level;
  exam(el, level, 'exam', () => go('study-pick'));
});

// sign-up: choosing a level above the first offers the final exam of the level below it
register('placement', async (el, params) => {
  const level = params.level, i = LEVELS.indexOf(level), prev = LEVELS[i - 1];
  const start = lv => { update({ level: lv, unit: 1, levelChosen: true }); go('welcome'); };
  window.__plStart = start;
  if (!prev) return start(level);
  const ask = (msg) => {
    el.innerHTML = `<div class="fade" style="max-width:520px;margin:0 auto;padding:24px 16px;text-align:center;display:flex;flex-direction:column;gap:12px">
      <div style="font-size:56px">📝</div><div class="h1">${tw('place')}</div>
      <p class="muted">${msg || tw('placeQ', { l: levelLabel(level), p: levelLabel(prev) })}</p>
      <button class="btn" onclick="window.__plTake()">${tw('take')} ▶</button>
      ${msg ? `<button class="btn" onclick="window.__plStart('${prev}')">${tw('lower', { p: levelLabel(prev) })}</button>` : ''}
      <button class="btn btn-ghost" onclick="window.__plStart('${level}')">${tw('skip', { l: levelLabel(level) })}</button></div>`;
  };
  window.__plTake = () => exam(el, prev, 'placement', r => {
    if (!r) return ask();
    if (r.passed) { for (const lv of LEVELS.slice(0, i)) giveMedal(CFG.id, lv, r.score); return start(level); }
    ask(tw('failed', { p: levelLabel(prev) }));
  });
  ask();
});

export { hasMedal };
