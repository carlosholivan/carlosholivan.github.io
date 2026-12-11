import { S } from '../state.js?v=202612110452';
import { fold, tidy } from '../es.js?v=202612110452';

export function tr(obj, lang = S.lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.es || obj.en || '';
}

// The unit's new words as { word, p, m } (newVocab holds the words of the level list).
export function unitVocab(unit, levelVocab = []) {
  const byWord = new Map(levelVocab.map(v => [v.word, v]));
  const list = (unit.newVocab && unit.newVocab.length ? unit.newVocab : (unit.vocab || []).slice(0, 12))
    .map(w => byWord.get(typeof w === 'string' ? w : w.word)).filter(Boolean);
  return list.map(v => ({ word: v.word, p: v.p, m: v.m }));
}

export function generateExercises(unit, words = [], pool = []) {
  const lang = S.lang;
  const authored = (unit.exercises || []).map(ex => buildExercise(ex, lang));
  const generated = vocabExercises(words, pool, lang);
  // Progression: recognise words → grammar practice → produce words.
  const half = Math.ceil(authored.length / 2);
  return [...generated.intro, ...authored.slice(0, half), ...generated.middle, ...authored.slice(half), ...generated.production];
}

function vocabExercises(words, pool, lang) {
  const out = { intro: [], middle: [], production: [] };
  const items = words.filter(w => w.word && tr(w.m, lang));
  if (items.length < 2) return out;
  const all = uniqueBy([...shuffle([...items]), ...shuffle(pool.filter(p => p.word && tr(p.m, lang)))], w => w.word);
  const picks = shuffle([...items]);
  const take = (n) => picks.splice(0, Math.min(n, picks.length));
  const refill = () => { if (!picks.length) picks.push(...shuffle([...items])); };

  // Every word of the lesson appears in at least one matching board (groups of 5; the last one is topped up).
  if (items.length >= 3) {
    const order = shuffle([...items]);
    for (let i = 0; i < order.length; i += 5) {
      let g = order.slice(i, i + 5);
      if (g.length < 3) g = [...g, ...order.slice(0, i).slice(-(3 - g.length))];
      const board = { type: 'match', pairs: g.map(w => ({ left: w.word, right: tr(w.m, lang), py: w.p })) };
      (i / 5) % 2 ? out.middle.push(board) : out.intro.push(board);
    }
  }
  for (const w of take(3)) {
    const correct = tr(w.m, lang);
    out.intro.push({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'whatMeans', promptArg: w.word, speak: w.word,
      correct, options: withDistractors(correct, all.map(x => tr(x.m, lang))) });
  }
  refill();
  for (const w of take(2)) {
    out.middle.push({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'howSay', promptArg: tr(w.m, lang),
      correct: w.word, options: withDistractors(w.word, all.map(x => x.word)) });
  }
  refill();
  for (const w of take(2)) {
    out.middle.push({ type: 'listen', vocab: w.word, py: w.p, text: w.word, correct: w.word,
      options: withDistractors(w.word, all.map(x => x.word)) });
  }
  refill();
  for (const w of take(2)) {
    out.production.push({ type: 'translate', vocab: w.word, promptKey: 'writeThis', promptArg: tr(w.m, lang),
      answer: w.word, py: w.p, accept: [w.word] });
  }
  // ...and is asked about on its own at least once: the words no exercise above asked about get one question each
  // (what does it mean / how do you say it / listen and choose, in turn).
  const asked = new Set([...out.intro, ...out.middle, ...out.production].filter(e => e.type !== 'match').map(e => e.vocab));
  items.filter(w => !asked.has(w.word)).forEach((w, k) => {
    if (k % 3 === 0) {
      const correct = tr(w.m, lang);
      out.intro.push({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'whatMeans', promptArg: w.word, speak: w.word,
        correct, options: withDistractors(correct, all.map(x => tr(x.m, lang))) });
    } else if (k % 3 === 1) {
      out.middle.push({ type: 'choose', vocab: w.word, py: w.p, promptKey: 'howSay', promptArg: tr(w.m, lang),
        correct: w.word, options: withDistractors(w.word, all.map(x => x.word)) });
    } else {
      out.middle.push({ type: 'listen', vocab: w.word, py: w.p, text: w.word, correct: w.word,
        options: withDistractors(w.word, all.map(x => x.word)) });
    }
  });
  return out;
}

function withDistractors(correct, candidates, n = 4) {
  const others = uniqueBy(shuffle(candidates.filter(c => c && c !== correct)), c => c).slice(0, n - 1);
  return shuffle([correct, ...others]);
}

function buildExercise(ex, lang) {
  const hint = ex.hint ? tr(ex.hint, lang) : null;
  switch (ex.type) {
    case 'choose':
      return { type: 'choose', prompt: tr(ex.prompt, lang), correct: ex.correct, options: shuffle([...ex.options]), hint };
    case 'translate':
      return { type: 'translate', prompt: tr(ex.prompt, lang), answer: ex.answer, py: ex.py, accept: [ex.answer, ...(ex.accept || [])], hint };
    case 'fill':
      return { type: 'fill', sentence: ex.sentence, blank: ex.blank, py: ex.py, options: shuffle([...ex.options]), hint, trans: tr(ex.tr, lang) };
    case 'order':
      return { type: 'order', prompt: tr(ex.prompt, lang), words: shuffle([...ex.words]), answer: ex.answer, py: ex.py, hint };
    case 'match':
      return { type: 'match', pairs: ex.pairs.map(p => ({ left: p[0], right: tr(p[1], lang) })) };
    case 'listen':
      return { type: 'listen', text: ex.text, correct: ex.correct, options: shuffle([...ex.options]) };
    default:
      return ex;
  }
}

// Answer check for typed answers: case, punctuation and spacing are ignored; a missing or wrong accent
// (or ñ/n) still counts as right, with a note. Returns { ok, note } where note = 'tones' for accents.
export function checkTyped(input, ex) {
  const user = String(input).trim();
  if (!user) return { ok: false };
  const accepted = ex.accept && ex.accept.length ? ex.accept : [ex.answer];
  if (accepted.some(a => tidy(a) === tidy(user))) return { ok: true };
  if (accepted.some(a => fold(a) === fold(user))) return { ok: true, note: 'tones' };
  return { ok: false };
}

export function reshuffle(ex) {
  const copy = { ...ex, retry: true };
  if (copy.options) copy.options = shuffle([...copy.options]);
  if (copy.words) copy.words = shuffle([...copy.words]);
  return copy;
}

function uniqueBy(arr, key) {
  const seen = new Set();
  return arr.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; });
}

export function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
