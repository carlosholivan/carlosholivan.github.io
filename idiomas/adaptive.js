// Adaptive practice, shared by every app's lessons:
//  · each new round (tanda) of a lesson brings back what you got wrong before: the words you missed (SRS data,
//    last two weeks) and the exercises you failed in earlier rounds of the same lesson;
//  · after two mistakes in a row the next exercise is an easy one (a word you know well), so it never gets frustrating.
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tr = (m, lang) => !m ? '' : typeof m === 'string' ? m : (m[lang] || m.es || m.en || '');
const KEY = app => 'idiomas_exmiss_' + app;

function distract(correct, pool, n = 4) {
  const out = [correct];
  for (const c of shuffle([...new Set(pool)])) { if (out.length >= n) break; if (c && c !== correct) out.push(c); }
  return shuffle(out);
}
const chooseMeaning = (w, pool, lang, easy) => ({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'whatMeans', promptArg: w.word, speak: w.word,
  correct: tr(w.m, lang), options: distract(tr(w.m, lang), pool.map(x => tr(x.m, lang))), adaptive: easy ? 'easy' : 'again' });
const chooseWord = (w, pool, lang) => ({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'howSay', promptArg: tr(w.m, lang),
  correct: w.word, options: distract(w.word, pool.map(x => x.word)), adaptive: 'again' });
const listenWord = (w, pool) => ({ type: 'listen', vocab: w.word, py: w.p, text: w.word, correct: w.word, options: distract(w.word, pool.map(x => x.word)), adaptive: 'again' });

// words you have missed lately (most missed first), among the lesson's and the level's words
export function weakWords(vocabState, candidates, limit = 4) {
  const now = Date.now(), out = [];
  for (const w of candidates) {
    const s = vocabState && vocabState[w.word];
    if (!s || !s.lastMiss || now - s.lastMiss > 14 * 864e5) continue;
    const acc = s.seen ? (s.correct || 0) / s.seen : 0;
    if (acc < .8) out.push([w, (s.miss || 1) - acc]);
  }
  return out.sort((a, b) => b[1] - a[1]).slice(0, limit).map(x => x[0]);
}
// words you know well (for the easy exercise after two mistakes)
export function easyWords(vocabState, candidates) {
  return candidates.filter(w => { const s = vocabState && vocabState[w.word]; return s && s.seen >= 2 && (s.correct || 0) / s.seen >= .8; });
}

// exercises failed in earlier rounds of this lesson (kept on this device)
export function rememberMiss(app, unitKey, ex) {
  if (!ex || ex.dict || ex.adaptive) return;
  try {
    const all = JSON.parse(localStorage.getItem(KEY(app)) || '{}'), list = all[unitKey] || [];
    const sig = JSON.stringify([ex.type, ex.sentence || ex.text || ex.promptArg || ex.answer || ex.correct]);
    if (!list.some(e => e.sig === sig)) list.push({ sig, ex: { ...ex, retry: false } });
    all[unitKey] = list.slice(-8); localStorage.setItem(KEY(app), JSON.stringify(all));
  } catch (e) {}
}
export function forgetMiss(app, unitKey, ex) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY(app)) || '{}'); if (!all[unitKey]) return;
    const sig = JSON.stringify([ex.type, ex.sentence || ex.text || ex.promptArg || ex.answer || ex.correct]);
    all[unitKey] = all[unitKey].filter(e => e.sig !== sig); localStorage.setItem(KEY(app), JSON.stringify(all));
  } catch (e) {}
}
const pastMisses = (app, unitKey) => { try { return (JSON.parse(localStorage.getItem(KEY(app)) || '{}')[unitKey] || []).map(e => e.ex); } catch (e) { return []; } };

// Adds the "again" exercises to a new round: up to 3 exercises failed before in this lesson and 1–2 per weak word.
export function adapt(queue, { app, unitKey, vocabState, words, pool, lang, reshuffle }) {
  const extra = [];
  for (const ex of shuffle(pastMisses(app, unitKey)).slice(0, 3)) extra.push({ ...(reshuffle ? reshuffle(ex) : ex), adaptive: 'again' });
  const weak = weakWords(vocabState, [...words, ...pool.filter(p => !words.some(w => w.word === p.word))]);
  const all = pool.length >= 4 ? pool : [...words, ...pool];
  weak.forEach((w, k) => { extra.push(k % 2 ? chooseWord(w, all, lang) : listenWord(w, all)); if (k < 2) extra.push(chooseMeaning(w, all, lang)); });
  if (!extra.length) return queue;
  // spread them through the round, never first (the round starts with something new)
  const q = [...queue];
  extra.forEach((e, k) => q.splice(Math.min(q.length, 1 + Math.round((k + 1) * q.length / (extra.length + 1))), 0, e));
  return q;
}
// One easy exercise to put next after two mistakes in a row (null when there is no word to use).
export function easyOne({ vocabState, words, pool, lang, done }) {
  const cands = shuffle(easyWords(vocabState, [...words, ...pool]).filter(w => !done.has(w.word)));
  const w = cands[0] || shuffle([...words])[0];
  if (!w) return null;
  return chooseMeaning(w, pool.length >= 4 ? pool : [...words, ...pool], lang, true);
}
