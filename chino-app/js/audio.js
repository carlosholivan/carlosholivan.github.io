import { S } from './state.js?v=202612112313';
import { gemini, playBlob } from './gemini-tts.js?v=202612112313';

// Optional Gemini voice with the user's own key (gemini-tts.js) for everything but the isolated tone
// syllables of the pronunciation drills (speakAsync), which keep the recordings. Falls back to them.
export const G = gemini('zh', 'cmn-CN');
export const SAMPLE = '你好！我们一起学习中文吧。';

// Pre-generated MP3s (tools/generate_audio.py); browser TTS is only a fallback and
// only with a Mandarin voice, so text is never read with a foreign accent.
let index = null;
const ready = fetch('data/audio/index.json')
  .then(r => (r.ok ? r.json() : {}))
  .catch(() => ({}))
  .then(d => { index = d; });
// is there a recording of this text? (exams pick recorded sentences for listening)
export const audioReady = () => ready;
export const hasAudio = t => !!(index && index[String(t || '').trim()]);

let player = null;

// Playback speed chosen in Settings (or with the speed chip in the reader): 0.25× … 2×.
export const SPEEDS = [0.25, 0.5, 1, 1.5, 2];
export const speed = () => { const r = +(S.settings?.rate); return SPEEDS.includes(r) ? r : 1; };

export function stop() {
  gtoken++;
  if (player) { player.pause(); player = null; }
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

// Story mode: each character's own voice (data/audio/story.json, keyed "<who>|<text>"), else the usual voice.
let storyIdx = null;
const storyReady = fetch('data/audio/story.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(d => { storyIdx = d; });
// does this character have their own recording of this text? (story friends only say what they can say in their voice)
export const voicesReady = () => storyReady;
export const hasVoice = (who, text) => !!(storyIdx && storyIdx[`${who}|${String(text || '').trim()}`]);
// A character's own pitch for words they have no recording of (kids higher, men and elders lower).
let tone = 1;
// Story mode speaks slower at the first levels (story.js sets the factor; a new screen resets it).
let slow = 1;
export const setStorySlow = k => { slow = k || 1; };
addEventListener('mochigo:view', () => { slow = 1; });
export function speakAs(who, text, k = 1) {
  if (!text || S.settings?.sound === false) return;
  const go = () => {
    const f = storyIdx && storyIdx[`${who}|${String(text).trim()}`];
    if (!f || G.active) { tone = k; return speak(text); }
    stop();
    player = new Audio(`data/audio/story/${f}`);
    player.playbackRate = speed() * slow;
    player.play().catch(() => speak(text));
  };
  storyIdx ? go() : storyReady.then(go);
}

export function speak(text) {
  if (!text || S.settings?.sound === false) return;
  const key = String(text).trim();
  stop();
  if (G.active) {
    const my = ++gtoken;
    G.clip(key).then(b => { if (my === gtoken) player = playBlob(b, speed()); })
      .catch(() => { if (my === gtoken) (index ? playRecorded(key) : ready.then(() => playRecorded(key))); });
    return;
  }
  // a word or line the story narrator recorded is read in that voice everywhere (study and story mode)
  const narr = () => {
    const f = storyIdx && storyIdx[`narr|${key}`];
    if (!f) return false;
    tone = 1; player = new Audio(`data/audio/story/${f}`); player.playbackRate = speed() * slow;
    player.play().catch(() => playRecorded(key)); return true;
  };
  const play = () => narr() || playRecorded(key);
  if (index && storyIdx) play(); else Promise.all([ready, storyReady]).then(play);
}
let gtoken = 0;

function playRecorded(key) {
  {
    const file = index[key];
    if (file) {
      player = new Audio(`data/audio/${file}`);
      player.playbackRate = speed() * slow;
      if (tone !== 1) { player.preservesPitch = false; player.playbackRate = speed() * slow * tone; }
      tone = 1;
      player.play().catch(() => {});
    } else {
      speakWithBrowser(key);
    }
  }
}

function speakWithBrowser(text) {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices().filter(v => /^(zh|cmn)([-_]|$)/i.test(v.lang));
  const voice = voices.find(v => /(zh|cmn)[-_](CN|Hans)/i.test(v.lang)) || voices[0];
  if (!voice) return;
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.8 * speed() * slow;
  window.speechSynthesis.speak(u);
}

// Plays a text and resolves when it ends (used to chain the four tones of a syllable).
export function speakAsync(text) {
  return new Promise(resolve => {
    const key = String(text).trim();
    const go = () => {
      const file = index[key];
      if (!file) { speakWithBrowser(key); return setTimeout(resolve, 900); }
      stop();
      player = new Audio(`data/audio/${file}`);
      player.playbackRate = speed();
      player.onended = () => setTimeout(resolve, 150);
      player.onerror = resolve;
      player.play().catch(resolve);
    };
    if (index) go(); else ready.then(go);
  });
}
