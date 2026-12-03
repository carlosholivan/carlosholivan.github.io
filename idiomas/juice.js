// "Juice": the bright, bouncy feedback that makes a right answer feel good (confetti bursts, combo counters,
// floating gems, short synthesized sounds). Shared by every language app. No assets: shapes are DOM elements
// animated with the Web Animations API, and sounds are generated with Web Audio. Respects reduced motion and the
// sound switch (localStorage idiomas_sfx = '0' turns sounds off).

import { autoIcons } from './icons.js?v=202611291728';
autoIcons();   // gems and lives drawn in the app's style, not as system emoji

const CANDY = ['#ff4d6d', '#ffb703', '#3ddc97', '#4cc9f0', '#b388ff', '#ff8fab', '#ffd60a', '#06d6a0'];
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
let ctx = null;
const ac = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume(); return ctx; } catch (e) { return null; } };

function tone(freq, t0, dur, type = 'sine', vol = .18) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, c.currentTime + t0);
  g.gain.setValueAtTime(0, c.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + t0 + .012);
  g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + t0 + dur);
  o.connect(g).connect(c.destination); o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + .05);
}

// kind: 'ok' (rises with the combo), 'bad', 'gem', 'win', 'life'
export function sfx(kind, combo = 1) {
  if (localStorage.idiomas_sfx === '0') return;
  const base = 523.25 * Math.pow(2, Math.min(combo - 1, 7) / 12);
  if (kind === 'ok') { tone(base, 0, .16, 'triangle'); tone(base * 1.26, .07, .18, 'triangle'); tone(base * 1.5, .14, .26, 'triangle', .14); }
  else if (kind === 'bad') { tone(220, 0, .18, 'sine', .14); tone(185, .09, .22, 'sine', .12); }
  else if (kind === 'gem') { [1568, 2093, 2637].forEach((f, k) => tone(f, k * .05, .14, 'sine', .08)); }
  else if (kind === 'life') { tone(392, 0, .12, 'square', .05); tone(330, .1, .2, 'square', .05); }
  else if (kind === 'step') { tone(300 + combo * 40, 0, .07, 'sine', .07); }
  else if (kind === 'win') { [523, 659, 784, 1047].forEach((f, k) => tone(f, k * .11, .3, 'triangle', .15)); tone(1047, .48, .6, 'triangle', .12); }
}

const centre = el => { if (!el) return [innerWidth / 2, innerHeight / 2]; const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };

// A burst of confetti from an element (or the middle of the screen).
export function burst(el, n = 26, spread = 1) {
  if (calm()) return;
  const [x, y] = centre(el);
  for (let k = 0; k < n; k++) {
    const p = document.createElement('i'), s = 6 + Math.random() * 7, round = Math.random() < .4;
    p.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${s}px;height:${round ? s : s * .55}px;border-radius:${round ? '50%' : '2px'};background:${CANDY[k % CANDY.length]};z-index:9999;pointer-events:none;box-shadow:0 0 6px ${CANDY[k % CANDY.length]}88`;
    document.body.appendChild(p);
    const a = Math.random() * Math.PI * 2, v = (60 + Math.random() * 120) * spread;
    const dx = Math.cos(a) * v, dy = Math.sin(a) * v - 60 * spread;
    p.animate([{ transform: 'translate(-50%,-50%) rotate(0) scale(1)', opacity: 1 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${Math.random() * 540}deg) scale(1)`, opacity: 1, offset: .55 },
      { transform: `translate(calc(-50% + ${dx * 1.2}px), calc(-50% + ${dy + 160}px)) rotate(${Math.random() * 720}deg) scale(.6)`, opacity: 0 }],
      { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => p.remove();
  }
}

// Big rainbow text that pops in the middle of the screen ("Combo x4!", "Perfect!").
export function shout(text, el) {
  const [x, y] = el ? centre(el) : [innerWidth / 2, innerHeight * .38];
  const d = document.createElement('div');
  d.textContent = text;
  d.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:9999;pointer-events:none;font:900 30px/1 system-ui,sans-serif;white-space:nowrap;
    background:linear-gradient(90deg,#ff4d6d,#ffb703,#3ddc97,#4cc9f0,#b388ff);-webkit-background-clip:text;background-clip:text;color:transparent;
    filter:drop-shadow(0 3px 0 #fff) drop-shadow(0 6px 14px rgba(0,0,0,.35))`;
  document.body.appendChild(d);
  d.animate(calm() ? [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }] : [
    { transform: 'translate(-50%,-50%) scale(.2) rotate(-8deg)', opacity: 0 },
    { transform: 'translate(-50%,-50%) scale(1.25) rotate(3deg)', opacity: 1, offset: .25 },
    { transform: 'translate(-50%,-50%) scale(1) rotate(0)', opacity: 1, offset: .6 },
    { transform: 'translate(-50%,-90%) scale(.9)', opacity: 0 }], { duration: 1300, easing: 'ease-out' }).onfinish = () => d.remove();
}

// "+3 💎" floating up from an element.
export function floatUp(text, el, color = '#ffd36b') {
  const [x, y] = centre(el);
  const d = document.createElement('div');
  d.textContent = text;
  d.style.cssText = `position:fixed;left:${x}px;top:${y}px;z-index:9999;pointer-events:none;font:900 20px system-ui;color:${color};text-shadow:0 2px 0 rgba(0,0,0,.35),0 0 12px ${color}`;
  document.body.appendChild(d);
  d.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-120%) scale(1.15)', opacity: 1, offset: .3 }, { transform: 'translate(-50%,-260%) scale(1)', opacity: 0 }],
    { duration: 1200, easing: 'ease-out' }).onfinish = () => d.remove();
}

// A quick squash-and-stretch on an element; 'shake' for a wrong answer.
export function pop(el, kind = 'pop') {
  if (!el || calm()) return;
  el.animate(kind === 'shake'
    ? [{ transform: 'translateX(0)' }, { transform: 'translateX(-9px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(0)' }]
    : [{ transform: 'scale(1)' }, { transform: 'scale(1.12,.9)' }, { transform: 'scale(.95,1.08)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' });
}

// Right answers in a row. good() returns the new streak; bad() resets it.
let run = 0;
export const combo = { good() { return ++run; }, bad() { run = 0; nightOff(); }, get n() { return run; } };


// Every 5 in a row: Mochi jumps on screen with one of several celebrations and a short success tune (under 2 s).
const MOCHI = new URL('./assets/mochi.webp', import.meta.url).href;
const TUNES = [
  [[523, 0], [659, .1], [784, .2], [1047, .32], [1319, .5]],
  [[392, 0], [523, .12], [659, .24], [784, .36], [659, .48], [1047, .6]],
  [[659, 0], [784, .09], [988, .18], [1319, .3], [1175, .45], [1319, .6]],
  [[523, 0], [523, .1], [784, .2], [1047, .35], [988, .5], [1047, .65]],
];
function tune(k) {
  if (localStorage.idiomas_sfx === '0') return;
  TUNES[k % TUNES.length].forEach(([f, t]) => { tone(f, t, .28, 'triangle', .14); tone(f / 2, t, .22, 'sine', .06); });
}
const MOVES = [
  // jump and spin
  [{ transform: 'translate(-50%,40%) scale(.3) rotate(0)', opacity: 0 }, { transform: 'translate(-50%,-60%) scale(1.15) rotate(360deg)', opacity: 1, offset: .45 },
   { transform: 'translate(-50%,-50%) scale(1) rotate(360deg)', opacity: 1, offset: .75 }, { transform: 'translate(-50%,-80%) scale(.8) rotate(360deg)', opacity: 0 }],
  // squash-and-stretch bounces
  [{ transform: 'translate(-50%,-50%) scale(0)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.3,.75)', opacity: 1, offset: .2 },
   { transform: 'translate(-50%,-75%) scale(.85,1.2)', offset: .4 }, { transform: 'translate(-50%,-50%) scale(1.2,.85)', offset: .6 },
   { transform: 'translate(-50%,-62%) scale(1)', opacity: 1, offset: .8 }, { transform: 'translate(-50%,-50%) scale(.6)', opacity: 0 }],
  // little dance
  [{ transform: 'translate(-50%,-50%) scale(.4) rotate(-20deg)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.05) rotate(15deg)', opacity: 1, offset: .2 },
   { transform: 'translate(-50%,-50%) scale(1.05) rotate(-15deg)', offset: .4 }, { transform: 'translate(-50%,-50%) scale(1.05) rotate(15deg)', offset: .6 },
   { transform: 'translate(-50%,-50%) scale(1.05) rotate(0)', opacity: 1, offset: .8 }, { transform: 'translate(-50%,-50%) scale(1.4)', opacity: 0 }],
  // zoom in from far away with a glow
  [{ transform: 'translate(-50%,-50%) scale(.05)', opacity: 0, filter: 'brightness(2)' }, { transform: 'translate(-50%,-50%) scale(1.25)', opacity: 1, filter: 'brightness(1.4)', offset: .35 },
   { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, filter: 'brightness(1)', offset: .75 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 }],
];
// Each multiple of 5 is bigger than the one before, like a game's combo meter:
//   x5  Mochi jumps and spins, golden rays, confetti
//   x10 white flash, shockwave rings, Mochi bounces, a lot more confetti
//   x15 fireworks all over the screen, the page shakes, confetti cannons from both corners, Mochi dances
//   x20 night mode: the background turns dark blue with twinkling stars and shooting stars, and Mochi does
//       backflips; it stays night until the streak breaks (every later x5 adds more flips and fireworks)
function css() {
  if (document.getElementById('mp-rays-css')) return;
  document.head.insertAdjacentHTML('beforeend', `<style id="mp-rays-css">
@keyframes mpRays{from{transform:rotate(0);opacity:0}20%{opacity:1}to{transform:rotate(120deg);opacity:0}}
@keyframes mpTw{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}
body.combo-night{--bg:#0b1433;--bg2:#13204a;--soft:#18295c;--line:#22346e;--ink:#eef2ff;--ink2:#a8b6e8;--card:#13204a;--text:#eef2ff;--muted:#a8b6e8;--border:#22346e;
  --accent:#ffd36b;--accent2:#ffe08f;transition:background-color .8s}
body.combo-night,body.combo-night html{background:#0b1433}
body.combo-night .btn:not(.btn-ghost):not(.btn-soft){color:#14204a}
#combo-sky{position:fixed;inset:0;z-index:0;pointer-events:none;background:radial-gradient(ellipse at 50% 120%,#24407f 0,#0b1433 60%);opacity:0;transition:opacity .8s}
body.combo-night #combo-sky{opacity:1}
body.combo-night #app{position:relative;z-index:1}
#combo-sky i{position:absolute;border-radius:50%;background:#fff;box-shadow:0 0 6px #fff;animation:mpTw 2.4s ease-in-out infinite}
</style>`);
}
const layer = () => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden'; document.body.appendChild(d); return d; };
function flash(color = '#fff') {
  const d = layer(); d.style.background = color;
  d.animate([{ opacity: .85 }, { opacity: 0 }], { duration: 450, easing: 'ease-out' }).onfinish = () => d.remove();
}
function rings(n = 2) {
  for (let k = 0; k < n; k++) setTimeout(() => {
    const r = document.createElement('div');
    r.style.cssText = 'position:fixed;left:50%;top:42%;width:40px;height:40px;border-radius:50%;border:6px solid #ffd36b;z-index:9999;pointer-events:none;box-shadow:0 0 24px #ffd36b';
    document.body.appendChild(r);
    r.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(14)', opacity: 0, borderWidth: '1px' }], { duration: 900, easing: 'cubic-bezier(.2,.8,.3,1)' }).onfinish = () => r.remove();
  }, k * 160);
}
function at(x, y) { const e = document.createElement('i'); e.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:1px;height:1px`; document.body.appendChild(e); setTimeout(() => e.remove(), 50); return e; }
function fireworks(n = 5) {
  for (let k = 0; k < n; k++) setTimeout(() => {
    const x = innerWidth * (.15 + Math.random() * .7), y = innerHeight * (.12 + Math.random() * .4);
    // a rocket trail, then the bang
    const t = document.createElement('i');
    t.style.cssText = `position:fixed;left:${x}px;top:${innerHeight}px;width:4px;height:14px;border-radius:2px;background:#fff;box-shadow:0 0 10px #ffd36b;z-index:9999;pointer-events:none`;
    document.body.appendChild(t);
    t.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${y - innerHeight}px)` }], { duration: 380, easing: 'ease-out' }).onfinish = () => { t.remove(); burst(at(x, y), 34, 1.3); boom(); };
  }, k * 230);
}
function cannons() {
  const L = at(10, innerHeight - 10), R = at(innerWidth - 10, innerHeight - 10);
  burst(L, 40, 2.2); burst(R, 40, 2.2);
}
function shake() {
  const a = document.getElementById('app'); if (!a) return;
  a.animate([0, -10, 9, -7, 6, -3, 0].map((x, k) => ({ transform: `translate(${x}px,${k % 2 ? 3 : -3}px)` })), { duration: 520, easing: 'ease-out' });
}
function boom() {
  if (localStorage.idiomas_sfx === '0') return;
  const c = ac(); if (!c) return;
  const len = c.sampleRate * .35, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = c.createBufferSource(), g = c.createGain(); g.gain.value = .12;
  src.buffer = buf; src.connect(g).connect(c.destination); src.start();
}
function stars() {
  let sky = document.getElementById('combo-sky');
  if (sky) return sky;
  sky = document.createElement('div'); sky.id = 'combo-sky';
  sky.innerHTML = Array.from({ length: 60 }, () => { const s = 1 + Math.random() * 2.5; return `<i style="left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-delay:${(Math.random() * 2.4).toFixed(2)}s"></i>`; }).join('');
  document.body.prepend(sky);
  return sky;
}
function shootingStar() {
  const s = document.createElement('i');
  const y = innerHeight * Math.random() * .4;
  s.style.cssText = `position:fixed;left:-120px;top:${y}px;width:120px;height:2px;background:linear-gradient(90deg,transparent,#fff);z-index:1;pointer-events:none;border-radius:2px`;
  document.body.appendChild(s);
  s.animate([{ transform: 'translate(0,0) rotate(18deg)', opacity: 1 }, { transform: `translate(${innerWidth + 240}px,${(innerWidth + 240) * .32}px) rotate(18deg)`, opacity: 0 }], { duration: 1100, easing: 'ease-in' }).onfinish = () => s.remove();
}
let nightTimer = null;
export function nightOn() {
  css(); stars();
  if (!document.body.classList.contains('combo-night')) document.body.classList.add('combo-night');
  clearInterval(nightTimer); nightTimer = setInterval(() => { if (!calm()) shootingStar(); }, 2600);
  shootingStar(); setTimeout(shootingStar, 500);
}
export function nightOff() {
  clearInterval(nightTimer); nightTimer = null;
  document.body.classList.remove('combo-night');
}
// a new screen ends the night (the streak itself carries on)
let lastView = null;
addEventListener('mochigo:view', e => { const v = e.detail; if (v !== lastView) { lastView = v; nightOff(); } });

// flips: n backflips along a little arc
const flips = n => [
  { transform: 'translate(-50%,60%) scale(.4) rotate(0)', opacity: 0 },
  { transform: 'translate(-50%,-90%) scale(1.1) rotate(-' + (180 * n) + 'deg)', opacity: 1, offset: .4 },
  { transform: 'translate(-50%,-50%) scale(1.15,.85) rotate(-' + (360 * n) + 'deg)', opacity: 1, offset: .65 },
  { transform: 'translate(-50%,-62%) scale(1) rotate(-' + (360 * n) + 'deg)', opacity: 1, offset: .82 },
  { transform: 'translate(-50%,-110%) scale(.8) rotate(-' + (360 * n) + 'deg)', opacity: 0 }];
const LABEL = { 1: '', 2: '⚡⚡', 3: '🔥🔥🔥', 4: '🌙✨🌟' };

let fxN = 0;
export function mochiParty(n) {
  const k = fxN++, tier = Math.min(4, Math.floor(n / 5)), extra = Math.max(0, Math.floor(n / 5) - 4);
  tune(tier - 1 + extra);
  if (tier >= 3) setTimeout(() => tune(tier + extra), 650);
  if (calm()) { if (tier >= 4) nightOn(); return shout(`🔥 x${n}!`); }
  css();
  const size = 150 + tier * 25;
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;left:50%;top:42%;z-index:10000;pointer-events:none;width:${size}px;height:${size}px;transform:translate(-50%,-50%)`;
  const word = LABEL[tier] || '';
  box.innerHTML = `<div style="position:absolute;inset:-${40 + tier * 20}px;border-radius:50%;background:repeating-conic-gradient(from 0deg,${tier >= 4 ? 'rgba(160,190,255,.55)' : 'rgba(255,211,107,.55)'} 0 12deg,transparent 12deg 30deg);animation:mpRays ${1.6 + tier * .2}s linear;mask:radial-gradient(circle,#000 30%,transparent 70%);-webkit-mask:radial-gradient(circle,#000 30%,transparent 70%)"></div>
    <img src="${MOCHI}" alt="" style="position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 10px 20px rgba(0,0,0,.35))">
    <div style="position:absolute;left:50%;top:100%;transform:translateX(-50%);text-align:center;white-space:nowrap;font:900 ${28 + tier * 4}px/1.1 system-ui;background:linear-gradient(90deg,#ff4d6d,#ffb703,#3ddc97,#4cc9f0,#b388ff);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 3px 0 #fff)">x${n}!${word ? `<div style="font-size:.62em">${word}</div>` : ''}</div>`;
  document.body.appendChild(box);
  let move, dur = 1800;
  if (tier === 1) { move = MOVES[0]; burst(null, 50, 1.5); }
  else if (tier === 2) { flash(); rings(2); move = MOVES[1]; burst(null, 80, 1.8); setTimeout(() => burst(null, 40, 2.4), 250); }
  else if (tier === 3) { flash('#ffe9a8'); shake(); cannons(); fireworks(5); move = MOVES[2]; dur = 2200; burst(null, 70, 2); }
  else { nightOn(); flash('#3554b5'); rings(3); shake(); cannons(); fireworks(6 + extra * 2); move = flips(2 + Math.min(extra, 3)); dur = 2400; burst(null, 90, 2.2); }
  box.animate(move.map(f => ({ easing: 'ease-out', ...f })), { duration: dur, easing: 'linear' }).onfinish = () => box.remove();
  return k;
}
// the combo message: a shout from 3 in a row, Mochi's party at every multiple of 5
export function comboFx(n) {
  if (n >= 5 && n % 5 === 0) { setTimeout(() => mochiParty(n), 120); return true; }
  if (n >= 3) setTimeout(() => shout(n >= 10 ? `🔥 x${n}!` : `Combo x${n}!`), 120);
  return false;
}

// One call for a right answer: sound, confetti from the tapped button, a combo shout from 3 in a row.
export function cheer(el) {
  const n = combo.good();
  if (!(n >= 5 && n % 5 === 0)) sfx('ok', n);
  pop(el); burst(el, n >= 5 ? 40 : 22, n >= 5 ? 1.4 : 1);
  comboFx(n);
  return n;
}
// One call for a wrong answer.
export function boo(el) { combo.bad(); sfx('bad'); pop(el, 'shake'); }

// The lives of each language app: a local food.
export const lifeOf = app => ({ nihongo: '🍙', chino: '🥟', arabe: '🧆', arabic: '🧆', espanol: '🥘', english: '🫖', francais: '🥐', deutsch: '🥨', korean: '🍥' }[app] || '❤️');

// A life earned back by reviewing: celebrate it wherever the learner is.

// A life lost: Mochi pops up in the corner and eats it (about 1.3 s; just the sound with reduced motion).
export function mochiEat(app) {
  if (calm()) return;
  const icon = lifeOf(app || (location.pathname.match(/\/(\w+)-app\//) || [])[1]);
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;right:14px;bottom:96px;z-index:10000;pointer-events:none;width:92px;height:92px';
  box.innerHTML = `<img src="${MOCHI}" alt="" style="position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 6px 12px rgba(0,0,0,.3))">
    <span class="me-food" style="position:absolute;left:-46px;top:6px;font-size:34px;line-height:1">${icon}</span>`;
  document.body.appendChild(box);
  const img = box.querySelector('img'), food = box.querySelector('.me-food');
  box.animate([{ transform: 'translateY(130px) scale(.6)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1, offset: .18 },
    { transform: 'translateY(0) scale(1)', opacity: 1, offset: .82 }, { transform: 'translateY(130px) scale(.6)', opacity: 0 }], { duration: 1350, easing: 'ease-in-out' }).onfinish = () => box.remove();
  // the food flies into Mochi, Mochi chomps twice and it shrinks bite by bite
  food.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(0,0) scale(1)', offset: .2 },
    { transform: 'translate(70px,30px) scale(.8)', offset: .42 }, { transform: 'translate(78px,34px) scale(.5)', offset: .56 },
    { transform: 'translate(82px,36px) scale(.15)', opacity: .6, offset: .7 }, { transform: 'translate(82px,36px) scale(0)', opacity: 0 }], { duration: 1350, fill: 'forwards' });
  img.animate([{ transform: 'scale(1)' }, { transform: 'scale(1)', offset: .42 }, { transform: 'scale(1.12,.86)', offset: .5 }, { transform: 'scale(.95,1.06)', offset: .56 },
    { transform: 'scale(1.12,.86)', offset: .63 }, { transform: 'scale(1)', offset: .7 }, { transform: 'scale(1)' }], { duration: 1350 });
  setTimeout(() => { if (localStorage.idiomas_sfx !== '0') { tone(180, 0, .06, 'square', .05); tone(150, .09, .06, 'square', .05); } burst(img, 10, .5); }, 620);
}

// Out of lives in the middle of a lesson or a scene: Mochi has eaten them all. Shows what went wrong (the right
// answers), then starts again with the exercises in a new order — understanding first, not memorising the sequence.
export function outOfLives({ app, lang, missed = [], onRestart, onLeave }) {
  const icon = lifeOf(app), name = lifeName(app, lang);
  const T = {
    es: { h: `¡Mochi se ha comido tus ${name}!`, p: 'Repasa lo que se te ha escapado. Después la lección vuelve a empezar, con los ejercicios en otro orden.', r: 'Volver a empezar', l: 'Salir', m: 'Tus fallos' },
    en: { h: `Mochi ate all your ${name}!`, p: 'Look over what you missed. Then the lesson starts again, with the exercises in a new order.', r: 'Start again', l: 'Leave', m: 'Your mistakes' },
    ja: { h: `モチが${name}を全部食べちゃった！`, p: 'まちがえたところを見直しましょう。そのあと、問題の順番を変えてレッスンをやり直します。', r: 'やり直す', l: '終わる', m: 'まちがえた問題' },
    ko: { h: `모찌가 ${name}을 다 먹어 버렸어요!`, p: '틀린 부분을 다시 봐요. 그다음 문제 순서를 바꿔서 레슨을 다시 시작해요.', r: '다시 시작', l: '나가기', m: '틀린 문제' },
    zh: { h: `Mochi 把你的${name}都吃光了！`, p: '先看看错在哪里，然后换个题目顺序重新开始本课。', r: '重新开始', l: '离开', m: '你的错误' },
  }[lang] || null;
  const t = T || { h: `¡Mochi se ha comido tus ${name}!`, p: 'Repasa lo que se te ha escapado. Después la lección vuelve a empezar, con los ejercicios en otro orden.', r: 'Volver a empezar', l: 'Salir', m: 'Tus fallos' };
  const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ov = document.createElement('div');
  ov.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(10,14,30,.62);display:flex;align-items:flex-end;justify-content:center';
  ov.innerHTML = `<div style="background:var(--card,#fff);color:var(--ink,#222);width:min(520px,100%);max-height:86vh;overflow:auto;border-radius:22px 22px 0 0;padding:20px 20px 26px;text-align:center;box-shadow:0 -10px 40px rgba(0,0,0,.3)">
    <img src="${MOCHI}" alt="" style="width:84px;height:84px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.3))">
    <div style="font-size:30px;letter-spacing:4px;opacity:.35;margin:2px 0 6px">${icon.repeat(5)}</div>
    <h2 style="margin:4px 0 8px;font-size:21px">${e(t.h)}</h2><p style="margin:0 0 12px;opacity:.8">${e(t.p)}</p>
    ${missed.length ? `<div style="text-align:left;background:rgba(127,127,127,.08);border-radius:14px;padding:10px 14px;margin-bottom:14px"><b>${e(t.m)}</b>
      <ul style="margin:6px 0 0;padding-left:18px">${missed.slice(-6).map(m => `<li style="margin:6px 0">${m.q ? `<span style="opacity:.75">${e(m.q)}</span><br>` : ''}✅ <b>${e(m.a)}</b></li>`).join('')}</ul></div>` : ''}
    <button class="btn" style="width:100%" data-r>${e(t.r)}</button>
    <button class="btn secondary mt-8" style="width:100%;margin-top:8px" data-l>${e(t.l)}</button></div>`;
  document.body.appendChild(ov);
  const close = () => ov.remove();
  ov.querySelector('[data-r]').onclick = () => { close(); onRestart && onRestart(); };
  ov.querySelector('[data-l]').onclick = () => { close(); onLeave && onLeave(); };
}

addEventListener('lifeearned', () => {
  const app = (location.pathname.match(/\/(\w+)-app\//) || [])[1];
  sfx('gem'); shout(`+1 ${lifeOf(app)}`);
});
export const lifeName = (app, lang) => ((({ nihongo: ['onigiris', 'onigiri'], chino: ['jiaozi', 'dumplings'], arabe: ['falafels', 'falafels'], arabic: ['falafels', 'falafels'],
  espanol: ['paellas', 'paellas'], english: ['teteras', 'teapots'], francais: ['cruasanes', 'croissants'], deutsch: ['pretzels', 'pretzels'], korean: ['kimbaps', 'kimbaps'] })[app]) || ['vidas', 'lives'])[lang === 'en' ? 1 : 0];
