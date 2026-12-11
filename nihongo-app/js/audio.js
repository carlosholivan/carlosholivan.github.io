import { S } from './state.js?v=202612111804';
import { gemini, playBlob } from './gemini-tts.js?v=202612111804';

// Two engines:
//  · device — the Japanese voice of the browser / OS. The best one available is picked automatically
//    (neural "Natural/Online" voices, then enhanced/premium ones…) unless the user chooses one in Settings.
//  · gemini — natural AI voice with the user's own key (gemini-tts.js). Any failure falls back to the device voice.
// Playback speed chosen in Settings or in the reader: 0.25× … 2×.
export const SPEEDS = [0.25, 0.5, 1, 1.5, 2];
export const speed = () => { const r = +(S.settings?.rate); return SPEEDS.includes(r) ? r : 1; };

const LS = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { return null; } };
export const G = gemini('ja', 'ja-JP');
export const SAMPLE = 'こんにちは。日本語の勉強、がんばりましょう。';
export const deviceVoiceName = () => LS('nh_device_voice') || '';
export const setDeviceVoice = (v) => LS('nh_device_voice', v || null);

let audio = null;
export function stop() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (audio) { audio.pause(); audio = null; }
}

// ---------- device voice ----------
export function langVoices() {
  if (!('speechSynthesis' in window)) return [];
  const score = v => (/Natural|Online|Neural/i.test(v.name) ? 0 : /Premium|Enhanced|mejorada|Siri/i.test(v.name) ? 1
    : /Google/i.test(v.name) ? 2 : /Nanami|Keita|Kyoko|Otoya|Haruka|Ayumi|Ichiro|Sayaka/i.test(v.name) ? 3 : 4);
  return window.speechSynthesis.getVoices().filter(v => /^ja([-_]|$)/i.test(v.lang)).sort((a, b) => score(a) - score(b));
}
function voice() {
  const vs = langVoices();
  return vs.find(v => v.name === deviceVoiceName()) || vs[0] || null;
}
function deviceSpeak(text, onend) {
  if (!('speechSynthesis' in window)) return onend && onend();
  const u = new SpeechSynthesisUtterance(text);
  const v = voice();
  if (v) u.voice = v;
  u.lang = 'ja-JP';
  u.rate = 0.85 * speed() * slow;
  if (onend) {
    let fired = false; const end = () => { if (!fired) { fired = true; clearInterval(iv); onend(); } };
    u.onend = u.onerror = end;
    // Some browsers never fire onend: poll as a safety net.
    const iv = setInterval(() => { if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) end(); }, 300);
  }
  window.speechSynthesis.speak(u);
}
// The device voice often misreads a lone kanji word (方, 今日…): read the dictionary kana instead.
const deviceText = (text) => (/[\u4e00-\u9fff々]/.test(text) && text.length <= 8 && window.__jaReading?.(text)) || text;

// ---------- public ----------
const clean = text => String(text).replace(/^[^：\n]{1,8}：/gm, '');
let token = 0;
function play(text, onend) {
  text = clean(text);
  const my = ++token;
  if (G.active) {
    G.clip(text)
      .then(b => { if (my === token) audio = playBlob(b, speed(), onend); })
      .catch(() => { if (my === token) recordedOrDevice(text, onend, my); });
  } else recordedOrDevice(text, onend, my);
}

// Pre-generated MP3s (tools/generate_audio.py, edge-tts) unless the user picked a device voice in Settings.
let index = null;
const ready = fetch('data/audio/index.json').then(r => (r.ok ? r.json() : {})).catch(() => ({})).then(d => { index = d; });
// is there a recording of this text? (exams pick recorded sentences for listening)
export const audioReady = () => ready;
export const hasAudio = t => !!(index && index[String(t || '').trim()]);
export const hasRecorded = () => ready.then(() => Object.keys(index || {}).length > 0);
function recordedOrDevice(text, onend, my) {
  const go = () => {
    if (my !== token) return;
    // a word or line the story narrator recorded is read in that voice everywhere (study and story mode)
    const nf = !deviceVoiceName() && storyIdx && storyIdx[`narr|${text.trim()}`];
    if (nf) {
      tone = 1; audio = new Audio(`data/audio/story/${nf}`); audio.playbackRate = speed() * slow;
      if (onend) audio.onended = audio.onerror = onend;
      return audio.play().catch(() => deviceSpeak(deviceText(text), onend));
    }
    const file = !deviceVoiceName() && index && index[text.trim()];
    if (!file) return deviceSpeak(deviceText(text), onend);
    audio = new Audio(`data/audio/${file}`);
    audio.playbackRate = speed() * slow;
    if (tone !== 1) { audio.preservesPitch = false; audio.playbackRate = speed() * slow * tone; }
    tone = 1;
    if (onend) audio.onended = audio.onerror = onend;
    audio.play().catch(() => deviceSpeak(deviceText(text), onend));
  };
  index && storyIdx ? go() : Promise.all([ready, storyReady]).then(go);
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
    audio = new Audio(`data/audio/story/${f}`);
    audio.playbackRate = speed() * slow;
    audio.play().catch(() => speak(text));
  };
  storyIdx ? go() : storyReady.then(go);
}

export function speak(text) {
  if (!text || S.settings?.sound === false) return;
  stop();
  play(text);
}

export function speakAsync(text) {
  return new Promise(resolve => {
    if (!text || S.settings?.sound === false) return resolve();
    stop();
    let done = false;
    const end = () => { if (!done) { done = true; resolve(); } };
    play(text, end);
    setTimeout(end, 60000);
  });
}
