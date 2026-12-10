import { planBox } from '../plan.js?v=202612100437';
import { needsTour, startTour } from '../tour.js?v=202612100437';
import { S, update } from '../state.js?v=202612100437';
import { register, go } from '../router.js?v=202612100437';
import { t } from '../i18n.js?v=202612100437';
import { speak } from '../audio.js?v=202612100437';
import { deckStats } from '../engine/anki.js?v=202612100437';
import { failedWords } from '../engine/srs.js?v=202612100437';
import { allVocab } from './review.js?v=202612100437';
import { loadUnits } from '../data.js?v=202612100437';
import { isUnitDone, hasHistory, touchActive, daysAway } from '../state.js?v=202612100437';
import { textsWithRecommendation } from './texts.js?v=202612100437';
import { ruby, pyReady } from '../es.js?v=202612100437';
import { abcCard, abcReady, abcFirst } from './abc.js?v=202612100437';
import { dailyCard } from './daily.js?v=202612100437';
import { examCard } from './exam.js?v=202612100437';
import { LEVELS, levelLabel, LEVEL_NAME } from '../levels.js?v=202612100437';
import { mascot } from '../ui/mascot.js?v=202612100437';

const zh = (s) => ruby(s);

const WELCOME_MS = 3600;
let welcomeTimer = null;

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Entry point once the user is past the auth screen.
export function enterApp() {
  touchActive();
  if (!S.name) go('name');
  else if (needsLevel()) go('level-pick');
  else go('welcome');
}

// Only brand-new learners pick a starting level; existing users keep theirs.
function needsLevel() {
  if (S.levelChosen) return false;
  if (hasHistory()) { update({ levelChosen: true }); return false; }
  return true;
}

const LEVEL_ICONS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const STUDY_BADGE = { '📖': 'G', '🗂️': 'V', '✍️': 'P', '📚': 'V', '🎧': 'O' };

register('level-pick', async (el) => {
  await pyReady;
  el.innerHTML = `<div class="fade study-pick">
    <div class="h1 mb-8">${zh("What's your level of English?")}</div>
    <div class="muted mb-16">${t('whatLevel')}</div>
    ${LEVELS.map((id, i) => `<button class="card study-opt" style="animation-delay:${i * 0.07}s" onclick="window.__pickLevel('${id}')">
      <span class="kbadge sm">${LEVEL_ICONS[i]}</span>
      <div class="grow" style="text-align:left"><div class="study-es">${t(LEVEL_NAME[id])} <span class="study-level" style="margin-left:6px">${levelLabel(id)}</span></div><div class="muted small">${t('lvDesc' + (i + 1))}</div></div>
      <span class="muted">›</span>
    </button>`).join('')}
    <div class="muted small mt-8">${t('levelChangeLater')}</div>
  </div>`;
  speak("What's your level of English?");
});

// How to learn: study mode or story mode, chosen once at the start (and changeable at any time; same progress).
const MODES = {
  es: { h: '¿Cómo quieres aprender?', sub: 'Puedes cambiar entre los dos modos cuando quieras: <b>el progreso es el mismo en ambos</b>.',
    study: ['Modo estudio', 'Lecciones con gramática, vocabulario, ejercicios, dictados y lecturas.', 'Recomendado si quieres preparar un examen oficial de nivel o estudiar de forma constante.'],
    story: ['Modo historia', 'Las mismas lecciones vividas como una aventura, con personajes, un mapa del país, juegos y cultura.', 'Recomendado para un estudio más relajado y ameno, sin compromiso.'] },
  en: { h: 'How do you want to learn?', sub: 'You can switch between both modes at any time: <b>your progress is shared</b>.',
    study: ['Study mode', 'Lessons with grammar, vocabulary, exercises, dictations and readings.', 'Recommended if you are preparing an official level exam or want steady study.'],
    story: ['Story mode', 'The same lessons lived as an adventure, with characters, a map of the country, games and culture.', 'Recommended for a more relaxed and fun way to learn, with no pressure.'] },
};
register('mode-pick', async (el) => {
  const M = MODES[S.lang === 'es' ? 'es' : 'en'];
  const card = (id, ic, [t1, d, rec]) => `<button class="card mp-card ${id}" onclick="window.__pickMode('${id}')"><span class="mp-ic">${ic}</span>
    <div class="grow" style="text-align:left"><b>${t1}</b><div class="small" style="margin:4px 0">${d}</div><div class="small mp-rec">⭐ ${rec}</div></div></button>`;
  el.innerHTML = `<div class="fade" style="padding-top:28px"><div class="h1 mb-8">${M.h}</div>
    ${card('study', '📖', M.study)}${card('story', '🗺️', M.story)}
    <div class="muted small mt-12" style="text-align:center">🔄 ${M.sub}</div></div>
    <style>.mp-card{display:flex;gap:14px;align-items:flex-start;width:100%;padding:18px;margin-top:14px;border:2px solid var(--line);border-radius:20px;text-align:left;cursor:pointer}
    .mp-card b{font-size:19px}.mp-ic{font-size:34px}.mp-rec{color:var(--accent);font-weight:700}.mp-card.story{background:linear-gradient(135deg,#0f1d42,#2b4fa0);color:#fff;border-color:#2b4fa0}.mp-card.story .mp-rec{color:#ffd36b}</style>`;
});
window.__pickMode = m => { update({ mode: m, modeChosen: true }); go(m === 'story' ? 'story' : 'study-pick'); };

window.__pickLevel = (level) => {
  if (LEVELS.indexOf(level) > 0 && !hasHistory()) return go('placement', { level });   // prove the levels below
  update({ level, unit: 1, levelChosen: true });
  go('welcome');
};

function continueToApp() {
  clearTimeout(welcomeTimer);
  if (!S.modeChosen) return go('mode-pick');           // first time: choose how to learn
  go(S.mode === 'story' ? 'story' : 'study-pick');
}

register('name', async (el) => {
  await pyReady;
  el.innerHTML = `<div class="fade welcome-name">
    <div class="welcome-wave">${mascot('cheer', 110)}</div>
    <div class="h1 mb-8">${zh("What's your name?")}</div>
    <div class="muted mb-16">${t('whatsYourName')}</div>
    <input id="name-input" type="text" maxlength="30" autocomplete="given-name" placeholder="${t('namePlaceholder')}" style="margin-bottom:8px">
    <div id="name-error" class="small mb-12" style="color:var(--no);min-height:18px"></div>
    <button class="btn" onclick="window.__saveName()">${t('continue')}</button>
  </div>`;
  const input = document.getElementById('name-input');
  input.focus();
  input.addEventListener('keydown', e => { if (e.key === 'Enter') window.__saveName(); });
});

window.__saveName = () => {
  const name = document.getElementById('name-input').value.trim();
  if (!name) {
    document.getElementById('name-error').textContent = t('nameRequired');
    return;
  }
  update({ name });
  if (needsLevel()) go('level-pick');
  else go('welcome');
};

register('welcome', async (el) => {
  if (needsTour()) return startTour();   // first visit: the guided tour, which ends back here
  await pyReady;
  const returning = !!S.welcomed;
  const nm = String(S.name || '').replace(/[<>&"']/g, '');
  const hello = nm ? `Hello, ${nm}!` : 'Hello!';
  const away = returning ? awayLine() : null;
  const lineZh = away ? away.es : returning ? 'Great to see you again!' : 'Nice to meet you!';
  const line = zh(lineZh);
  const letters = [...hello].map((c, i) =>
    `<span class="wl" style="animation-delay:${0.35 + i * 0.05}s">${c === ' ' ? '&nbsp;' : esc(c)}</span>`).join('');
  const lineDelay = 0.35 + hello.length * 0.05 + 0.2;

  // same look as the start-up screen (navy sky, Mochi, the three dots), with the greeting
  el.innerHTML = `<style>.welcome.wl-splash{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;
      background:radial-gradient(120% 80% at 50% 0%,#2b4fa0,#0b1638 70%);color:#fff}
    .wl-splash .wl-mochi{width:112px;height:112px;margin-bottom:14px;animation:spB 1.1s ease-in-out infinite;filter:drop-shadow(0 10px 18px rgba(0,0,0,.35))}
    .wl-splash .welcome-hello{color:#fff}.wl-splash .welcome-line{color:#ffd36b}.wl-splash .welcome-tr{color:#dfe6ff !important;opacity:.95}.wl-splash .welcome-tap{color:#a9b6dc !important;margin-top:10px}
    .wl-splash .wl-dots i{display:inline-block;width:8px;height:8px;margin:18px 4px 0;border-radius:50%;background:#ffd36b;animation:spD 1s infinite}.wl-splash .wl-dots i:nth-child(2){animation-delay:.15s}.wl-splash .wl-dots i:nth-child(3){animation-delay:.3s}
    @keyframes spB{50%{transform:translateY(-10px) scale(1.04,.97)}}@keyframes spD{50%{opacity:.25;transform:translateY(-4px)}}</style>
  <div class="welcome wl-splash" onclick="window.__welcomeContinue()">
    <img class="wl-mochi" src="../idiomas/assets/mochi.webp" alt="">
    <div class="welcome-hello" style="white-space:nowrap;font-size:${Math.min(36, Math.floor(340 / Math.max(6, [...hello].length)))}px">${letters}</div>
    <div class="welcome-line" style="animation-delay:${lineDelay}s">${line}</div>
    <div class="welcome-tr muted" style="animation-delay:${lineDelay + 0.3}s">${esc(away ? away.tr : t(returning ? 'welcomeBackTr' : 'niceToMeetTr').replace('{n}', S.name))}</div>
    <div class="wl-dots"><i></i><i></i><i></i></div>
    <div class="welcome-tap muted small">${t('tapToContinue')}</div>
  </div>`;

  if (!returning) update({ welcomed: true });
  speak(lineZh);
  clearTimeout(welcomeTimer);
  welcomeTimer = setTimeout(continueToApp, WELCOME_MS);
});

window.__welcomeContinue = continueToApp;

// Study mode (this screen) or story mode (the same lessons lived as a story).
window.__setMode = m => { update({ mode: m }); if (m === 'story') go('story'); };
if (!document.getElementById('mode-css')) {
  const st = document.createElement('style'); st.id = 'mode-css';
  st.textContent = `.mode-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px}
  .mode-card{display:flex;align-items:center;gap:8px;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--bg2);color:var(--ink);font:inherit;cursor:pointer;position:relative}
  .mode-card span{font-size:22px}.mc-sub{display:block;font-style:normal;font-weight:500;font-size:11.5px;color:var(--ink2);margin-top:2px;text-align:left}.mode-card.on{border:2px solid var(--accent);background:var(--soft)}
  .mode-card small{position:absolute;top:-8px;right:8px;background:#e8574a;color:#fff;border-radius:999px;padding:1px 8px;font-size:11px;font-weight:800}`;
  document.head.appendChild(st);
}

// Message about the time since the last visit (null when it was today/yesterday).
function awayLine() {
  const d = daysAway;
  if (d < 2) return null;
  if (d >= 30) return { es: "Long time no see! We've missed you.", tr: t('awayLong') };
  return { es: `You haven't studied for ${d} days.`, tr: t('awayDays').replace('{d}', d) };
}

function awayInfo() {
  const d = daysAway;
  if (d < 0) return '';
  if (d === 0) return `☀️ ${t('awayToday')}`;
  if (d === 1) return `📅 ${t('awayYesterday')}`;
  return `⏰ ${d >= 30 ? t('awayLong') : t('awayDays').replace('{d}', d)} ${t('awaySuggestReview')}`;
}

// "What do you want to study today?" — jumps to the current unit of the current level.
register('study-pick', async (el) => {
  await abcReady();
  const units = await loadUnits(S.level);
  let idx = units.findIndex((_, i) => !isUnitDone(S.level, i + 1));
  if (idx < 0) idx = units.length - 1;
  const unit = units[idx];
  const num = idx + 1;
  const title = unit ? esc(unit.title[S.lang] || unit.title.es) : '';
  await pyReady;
  const opts = [
    ['grammar', '📖', zh('Grammar'), t('stepGrammar')],
    ['vocab', '🗂️', zh('Vocabulary'), t('stepVocab')],
    ['practice', '✍️', zh('Practice'), t('stepPractice')],
  ];
  const deck = deckStats();
  let nFailed = 0;
  try { nFailed = failedWords(new Set((await allVocab()).keys()), 999).length; } catch (e) {}
  const history = hasHistory();
  const away = daysAway >= 2;
  const info = history ? awayInfo() : '';
  const { rec } = await textsWithRecommendation(S.level);

  el.innerHTML = `<div class="fade study-pick">
    <div class="h1 mb-8">${zh('What do you want to learn today?')}</div>
    <div class="muted mb-16">${t('whatStudyToday')}</div>
    <div class="mode-pick">
      <button class="mode-card on" onclick="window.__setMode('study')"><span>📖</span><b>${S.lang === 'es' ? 'Modo estudio' : 'Study mode'}<em class="mc-sub">${S.lang === 'es' ? 'Para preparar exámenes de nivel' : 'To prepare level exams'}</em></b></button>
      <button class="mode-card" onclick="window.__setMode('story')"><span>🗺️</span><b>${S.lang === 'es' ? 'Modo historia' : 'Story mode'}<em class="mc-sub">${S.lang === 'es' ? 'Más relajado y ameno' : 'Relaxed and fun'}</em></b><small>${S.lang === 'es' ? 'Nuevo' : 'New'}</small></button>
    </div>
    ${planBox(num, rec)}
    ${abcCard()}
    ${hasHistory() ? dailyCard() : ''}
    ${info ? `<div class="away-info ${away ? 'warn' : ''} mb-12">${esc(info)}</div>` : ''}
    ${history ? `<button class="card study-opt review-opt ${away ? 'hot' : ''}" onclick="window.__startReview()">
      <span class="kbadge sm">R</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Review')}</div><div class="muted small">${t('reviewLessonTr')}</div></div>
      <span class="muted">›</span>
    </button>` : ''}
    <div class="study-unit card mb-16">
      <span class="study-level">${levelLabel(S.level)}</span>
      <div class="grow"><div class="muted small">${t('unit')} ${num}</div><div style="font-weight:700">${title}</div></div>
    </div>
    ${opts.map(([id, ic, es, tr], i) => `<button class="card study-opt" style="animation-delay:${i * 0.08}s" onclick="window.__studyPick('${id}', ${num})">
      <span class="kbadge sm">${STUDY_BADGE[ic] || ic}</span>
      <div class="grow" style="text-align:left"><div class="study-es">${es}</div><div class="muted small">${tr}</div></div>
      <span class="muted">›</span>
    </button>`).join('')}
    ${rec ? `<button class="card study-opt" style="animation-delay:.24s" onclick="window.__openText('${rec.id}')">
      <span class="kbadge sm">L</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Reading')}</div><div class="muted small">${t('texts')} · <span lang="en">${esc(rec.title.en || '')}</span> · ${esc(rec.title[S.lang] || '')}</div></div>
      <span class="muted">›</span>
    </button>` : ''}
    <button class="card study-opt" style="animation-delay:.28s" onclick="window.__nav('drills')">
      <span class="kbadge sm">G</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Grammar practice')}</div><div class="muted small">${t('grammarPractice')}</div></div>
      <span class="muted">›</span>
    </button>
    <button class="card study-opt" style="animation-delay:.32s" onclick="window.__go('review',{deck:'v'})">
      <span class="kbadge sm">T</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Vocabulary cards')}</div><div class="muted small">${t('vocabReviewTr')}${deck.pending ? ` · <b style="color:var(--accent)">${deck.pending} ${t('cardsPending')}</b>` : ''}${deck.forgotten ? ` · <span style="color:var(--no)">${deck.forgotten} ${t('cardForgotten').toLowerCase()}</span>` : ''}</div></div>
      <span class="muted">›</span>
    </button>
    ${nFailed ? `<button class="card study-opt" style="animation-delay:.36s" onclick="window.__go('review', {mode:'failed'})">
      <span class="kbadge sm">✗</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Mistakes review')}</div><div class="muted small">${t('failedReview')} · ${t('failedReviewTr')} · <b style="color:var(--no)">${nFailed}</b></div></div>
      <span class="muted">›</span>
    </button>` : ''}
    <button class="card study-opt" style="animation-delay:.4s" onclick="window.__nav('vocab-list')">
      <span class="kbadge sm">V</span>
      <div class="grow" style="text-align:left"><div class="study-es">${zh('Vocabulary list')}</div><div class="muted small">${t('vocabListHint')}</div></div>
      <span class="muted">›</span>
    </button>
    ${examCard()}
    <button class="btn-link muted small mt-16" onclick="window.__nav('home')">${t('goToMap')}</button>
  </div>`;
  speak('What do you want to learn today?');
});

window.__studyPick = (start, unit) => { if (abcFirst(S.level, () => go('lesson', { level: S.level, unit, start }))) return; go('lesson', { level: S.level, unit, start }); };

window.__startReview = () => go('lesson', { review: 1 });
