/* What is seen from close by in the cities in 3D: houses with doors, windows and roofs, the columns and arches that stand out
   from the walls of the monuments, people, stalls, grass and sky. js/historia-ciudad.js shows these only round the camera. */
import * as T from './historia-three.js';
import { Pluma, pieza } from './historia-ciudad-formas.js';

/* Surfaces that the shader draws (the codes under 10 are in historia-ciudad-formas.js) */
export const TEJA = 20, PAJA = 21, MADERA = 22, REVOCO = 23, LADRILLO = 24, TELA = 25, HOJA = 26, LOSAS = 27, PIEDRA = 28;

/* ---------- A tile of noise: fine grain, stains, streaks and pebbles ---------- */
export function ruido() {
    const N = 256, D = new Uint8Array(N * N * 4); let s = 7; const r = () => { s = Math.imul(s ^ s >>> 15, 2246822519) + 0x6D2B79F5 | 0; let t = s ^ s >>> 13; t = Math.imul(t, 3266489917); return ((t ^ t >>> 16) >>> 0) / 4294967296; };
    const layer = (nx, ny) => { const g = Float32Array.from({ length: nx * ny }, r); return (x, y) => { const a = x / N * nx, b = y / N * ny, i = Math.floor(a), j = Math.floor(b), f = t => t * t * (3 - 2 * t), u = f(a - i), v = f(b - j), q = (p, k) => g[k % ny * nx + p % nx]; return (q(i, j) * (1 - u) + q(i + 1, j) * u) * (1 - v) + (q(i, j + 1) * (1 - u) + q(i + 1, j + 1) * u) * v; }; };
    const a = [layer(128, 128), layer(64, 64), layer(32, 32)], b = [layer(4, 4), layer(9, 9), layer(20, 20), layer(44, 44)], c = [layer(70, 5), layer(150, 12)], P = Array.from({ length: 24 * 24 }, () => [r(), r(), r()]);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const q = (y * N + x) * 4, gx = x / N * 24, gy = y / N * 24, i = Math.floor(gx), j = Math.floor(gy); let d = 9, e = 9;
        for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const k = P[(j + m + 24) % 24 * 24 + (i + n + 24) % 24], h = Math.hypot(i + n + k[0] - gx, j + m + k[1] - gy); if (h < d) { e = d; d = h; } else if (h < e) e = h; }
        D[q] = 255 * (a[0](x, y) * .5 + a[1](x, y) * .3 + a[2](x, y) * .2); D[q + 1] = 255 * (b[0](x, y) * .42 + b[1](x, y) * .28 + b[2](x, y) * .18 + b[3](x, y) * .12); D[q + 2] = 255 * (c[0](x, y) * .6 + c[1](x, y) * .4); D[q + 3] = 255 * Math.min(1, (e - d) * 1.6);
    }
    const t = new T.DataTexture(D, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t;
}

/* ---------- Sky ---------- */
export const HORAS = [
    { id: 'dia', nombre: 'Día', sol: [-.62, .78, .5], luz: '#fff0d6', fuerza: 3.3, cielo: '#dbe4e8', tierra: '#c4a878', relleno: 1.7, alto: '#4f8fcb', bajo: '#dfe5e0', noche: 0 },
    { id: 'tarde', nombre: 'Atardecer', sol: [-.86, .25, .42], luz: '#ffb36b', fuerza: 3.5, cielo: '#b9b7d6', tierra: '#a27c58', relleno: 1.05, alto: '#5a78ad', bajo: '#f1c79a', noche: .35 },
    { id: 'noche', nombre: 'Noche', sol: [.5, .68, .52], luz: '#b4c8f2', fuerza: 1.5, cielo: '#7f9ad0', tierra: '#4a4338', relleno: 1.15, alto: '#0b1530', bajo: '#2a3a58', noche: 1 }
];
export function cielo(uni) {
    const m = new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, depthTest: false, fog: false, uniforms: { uAlto: uni.uAlto, uBajo: uni.uBajo, uSol: uni.uSol, uLuz: uni.uLuz, uTime: uni.uTime, uNoche: uni.uNoche, tNoise: uni.tNoise },
        vertexShader: 'varying vec3 v; void main(){ v = position; vec4 p = projectionMatrix * vec4(mat3(modelViewMatrix) * position, 1.); gl_Position = p.xyww; }',
        fragmentShader: `varying vec3 v; uniform vec3 uAlto, uBajo, uSol, uLuz; uniform float uTime, uNoche; uniform sampler2D tNoise;
void main(){ vec3 d = normalize(v); float h = max(d.y, 0.); vec3 c = mix(uBajo, uAlto, pow(smoothstep(0., .75, h), .62));
 float s = max(dot(d, uSol), 0.); c += uLuz * (pow(s, 900.) * 3. + pow(s, 12.) * .16) * (1. - uNoche * .5);
 vec2 q = d.xz / (h + .16); float f = texture2D(tNoise, q * .09 + uTime * .0006).g * .62 + texture2D(tNoise, q * .31 - uTime * .0009).g * .38;
 float k = smoothstep(.52, .74, f) * smoothstep(.02, .3, h); c = mix(c, mix(uLuz * 1.02, uBajo, .35) * mix(1., .25, uNoche), k * .72);
 if (uNoche > .6) { vec2 g = floor(d.xz / (h + .3) * 130.); float r = fract(sin(dot(g, vec2(12.9898, 78.233))) * 43758.5453); c += step(.9965, r) * (1. - k) * h * .8; }
 gl_FragColor = vec4(c, 1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` });
    const s = new T.Mesh(new T.SphereGeometry(10, 32, 16), m); s.frustumCulled = false; s.renderOrder = -10; return s;
}

/* ---------- Parts of a house ---------- */
const OSCURO = '#2e2721', MAD = '#7a5636', MAD2 = '#5f432b', BARRO = '#b06f48', TELAS = ['#b8492f', '#d9a441', '#3f6c86', '#e9dcc0', '#7a8f4a', '#8d4a5e'];
const pick = (a, k) => a[((k % a.length) + a.length) % a.length];
const q = (a, b, c, d) => [a, b, c, d], uvBox = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];
// A wall panel that looks to -y.
function panel(p, x, y, z, w, h, color, pat = 0) { p.face(q([x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y, z + h], [x - w / 2, y, z + h]), color, pat, 1, uvBox(w, h)); }
function caja(p, x, y, w, d, z, h, color, pat = 0, o = {}) { p.box(x, y, w, d, z, h, color, { pat, cell: 1, ...o }); }
function puerta(p, x, y, w, h, { hoja = MAD, marco = '#cbb791', z = 0, abierta } = {}) {
    panel(p, x, y - .02, z, w, h, OSCURO); for (const s of [-1, 1]) caja(p, x + s * (w / 2 + .1), y - .05, .2, .22, z, h, marco, PIEDRA); caja(p, x, y - .05, w + .5, .26, z + h, .24, marco, PIEDRA); caja(p, x, y - .2, w + .4, .4, z - .3, .42, marco, PIEDRA);
    if (abierta) { p.push(x - w / 2, y - .04, -70); caja(p, w * .25, 0, w * .5, .06, z + .05, h - .1, hoja, MADERA); p.pop(); } else { caja(p, x, y - .02, w, .08, z + .12, h - .12, hoja, MADERA); caja(p, x, y - .07, .05, .05, z + .12, h - .12, MAD2); }
}
function ventana(p, x, y, z, w, h, { postigo, marco = '#cbb791', reja, alfeizar = true } = {}) {
    panel(p, x, y - .015, z, w, h, OSCURO, 29); caja(p, x, y - .04, w + .28, .16, z + h, .14, marco, PIEDRA); if (alfeizar) caja(p, x, y - .08, w + .3, .26, z - .12, .12, marco, PIEDRA);
    for (const s of [-1, 1]) { caja(p, x + s * (w / 2 + .05), y - .03, .1, .12, z, h, marco); if (postigo) { p.push(x + s * (w / 2 + .06), y - .06, s * 18); caja(p, s * w * .24, 0, w * .48, .05, z, h, postigo, MADERA); p.pop(); } }
    if (reja) for (let i = 1; i < 4; i++) caja(p, x - w / 2 + w * i / 4, y - .04, .05, .05, z, h, MAD2, 0, { cap: false });
}
function toldo(p, x, y, z, w, d, color, palos = true) { const n = 4; for (let i = 0; i < n; i++) { const a = x - w / 2 + w * i / n, b = a + w / n, c = i % 2 ? color : '#efe4cb', m = z - .35, e = z - .7; p.face(q([a, y - d, e], [b, y - d, e], [b, y, z], [a, y, z]), c, TELA, 1, uvBox(w / n, d)); p.face(q([a, y - d, e - .28], [b, y - d, e - .28], [b, y - d, e], [a, y - d, e]), c, TELA, 1, uvBox(w / n, .3)); } if (palos) for (const s of [-1, 1]) p.cyl(x + s * (w / 2 - .08), y - d + .05, .045, .045, -.3, z - .35, 5, MAD2, { cap: false }); }
function tinaja(p, x, y, h = .8, c = BARRO, z = 0) { const r = h * .36; p.cyl(x, y, r * .5, r, z, h * .5, 8, c, { cap: false }); p.cyl(x, y, r, r * .45, z + h * .5, h * .35, 8, c, { cap: false }); p.cyl(x, y, r * .45, r * .6, z + h * .85, h * .15, 8, c, { top: OSCURO }); }
function cesta(p, x, y, c = '#b48a4e', f = '#c9702f') { p.cyl(x, y, .24, .34, 0, .34, 8, c, { pat: PAJA, top: f }); p.dome(x, y, .28, .32, .16, f, 7, 2); }
function banco(p, x, y, w) { caja(p, x, y, w, .45, .38, .1, MAD, MADERA); for (const s of [-1, 1]) caja(p, x + s * w * .42, y, .12, .4, -.2, .6, MAD2, 0, { cap: false }); }
function escalerilla(p, x, y, h, inc = .9) { for (const s of [-1, 1]) p.face(q([x + s * .28 - .04, y - inc, 0], [x + s * .28 + .04, y - inc, 0], [x + s * .28 + .04, y, h], [x + s * .28 - .04, y, h]), MAD, MADERA, 1, uvBox(.1, h)); for (let i = 1; i < h / .42; i++) { const k = i * .42 / h; caja(p, x, y - inc * (1 - k), .6, .06, h * k, .05, MAD2); } }
function vigas(p, w, y, z, paso = .9) { for (let x = -w / 2 + .5; x < w / 2 - .3; x += paso) p.box(x, y - .18, .16, .4, z, .16, MAD2); }
function ropa(p, x0, y0, x1, y1, z, k) { const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI; p.push((x0 + x1) / 2, (y0 + y1) / 2, a); caja(p, 0, 0, L, .03, z, .03, MAD2); for (let i = 0; i < 4; i++) panel(p, -L * .36 + i * L * .24, 0, z - .9 - (i % 2) * .25, L * .17, .9 + (i % 2) * .25, pick(TELAS, k + i), TELA); p.pop(); }
function brasero(p, x, y, z = 0) { p.cyl(x, y, .12, .28, z, .7, 7, '#5a4a3c', { top: '#e07a2a' }); }
function planta(p, x, y, h = .8, maceta = true) { if (maceta) { p.cyl(x, y, .2, .28, 0, .38, 7, BARRO); } for (let i = 0; i < 6; i++) { p.push(x, y, i * 60); p.face([[0, -.07, .3], [h * .32, -.14, h * .9], [h * .5, 0, h * .78], [h * .32, .14, h * .95]], i % 2 ? '#6f8f45' : '#5a7a3a', HOJA); p.pop(); } }
function pretil(p, w, d, z, h, color, t = .3) { p.ring(0, 0, w, d, t, z, h, color, { pat: REVOCO, cell: 1 }); }
// The same thing on the four sides: f(width of the side, number of the side), drawn with the wall at y = 0.
function lados(p, w, d, f, cuales = [0, 1, 2, 3]) { for (const i of cuales) { p.push(0, 0, i * 90); const L = i % 2 ? d : w, D = i % 2 ? w : d; p.push(0, -D / 2); f(L, i); p.pop(); p.pop(); } }
const reparte = (L, paso, f, m = 1.2) => { const n = Math.max(1, Math.round((L - m * 2) / paso)); for (let i = 0; i < n; i++) f(n === 1 ? 0 : -L / 2 + m + (L - 2 * m) * (i + .5) / n, i, n); };
// A roof over a wing or a whole house, with its ridge, its eaves and the ends of the rafters.
function tejado(p, x, y, w, d, z, h, color, { hip = 0, pat = TEJA, alero = .55, cumbre = '#9a5c40', fin } = {}) {
    const k = h / (d / 2); p.gable(x, y, w + alero * 2, d + alero * 2, z - k * alero, h + k * alero, color, hip, fin || color, pat);
    p.gable(x, y, w + alero * 2 - .1, d + alero * 2 - .1, z - k * alero - .12, h + k * alero, MAD2, hip, MAD2, MADERA); if (pat === TEJA) caja(p, x, y, w + alero * 2 - hip * 2, .36, z + h - .06, .2, cumbre);
}
function alas(p, w, d, t, z, h, color, o = {}) { for (const s of [-1, 1]) { tejado(p, 0, s * (d - t) / 2, w, t, z, h, color, o); p.push(s * (w - t) / 2, 0, 90); tejado(p, 0, 0, d - t, t, z, h, color, o); p.pop(); } }

/* ---------- Houses by culture, in metres for the size w x d x h. `k` is the number of the variant. ---------- */
export const CASAS = {
    insula(p, w, d, h, k) {
        const P = 3.6, n = Math.max(2, Math.round((h - 1) / 3.2)), e = (h - P) / (n - 1), muro = '#ffffff', t = w * .34, c = k % 2 ? LADRILLO : REVOCO;
        p.ring(0, 0, w, d, t, -3, P + 3, k === 1 ? '#d99a78' : '#f3dccb', { pat: k === 1 ? LADRILLO : REVOCO, cell: 1, top: muro }); p.ring(0, 0, w, d, t, P, h - P, muro, { pat: c, cell: 1 });
        lados(p, w, d, (L, s) => {
            caja(p, 0, -.1, L + .3, .5, P - .1, .28, '#d8c7a4', PIEDRA);
            reparte(L, 4.1, (x, i, m) => {
                const tienda = (i + s + k) % 3 !== 2;
                if (tienda) { panel(p, x, -.03, -.1, 2.7, 2.8, OSCURO, 29); for (const u of [-1, 1]) caja(p, x + u * 1.45, -.05, .25, .3, -.3, 3.1, '#c9b083', PIEDRA); caja(p, x, -.05, 3.2, .32, 2.75, .3, MAD, MADERA); caja(p, x - .55, -.35, 1.5, .6, -.2, 1.1, '#cdb48a', PIEDRA, { top: '#8d7a5b' }); if ((i * 3 + s + k) % 4 < 2) toldo(p, x, -.1, 3, 3, 1.7, pick(TELAS, i + s + k)); if (i % 2) { tinaja(p, x + 1, -.5, .75); tinaja(p, x + .9, -1.05, .5); } else cesta(p, x + .7, -.6); }
                else { puerta(p, x, 0, 1.3, 2.4, { abierta: i % 2, z: 0 }); ventana(p, x + 1.5, 0, 1.6, .6, .7, { reja: true }); if (k) banco(p, x - 1.5, -.5, 1.4); }
            });
            for (let f = 1; f < n; f++) { const z = P + (f - 1) * e; if (f > 1) caja(p, 0, -.04, L + .1, .16, z - .08, .14, '#d8c7a4'); reparte(L, 3, (x, i) => { const bal = f < 3 && (i + f * 2 + s + k) % 4 === 0; if (bal) { caja(p, x, -.5, 2.2, 1, z + .25, .14, MAD, MADERA); for (let u = 0; u < 7; u++) caja(p, x - 1.02 + u * .34, -.95, .05, .05, z + .38, .9, MAD2, 0, { cap: false }); caja(p, x, -.95, 2.2, .08, z + 1.25, .08, MAD); puerta(p, x, 0, .95, 2, { z: z + .38 }); } else ventana(p, x, 0, z + .95, .95, 1.35, { postigo: (i + f + k) % 3 ? pick(['#7a5636', '#6c7b52', '#8a4f3a', '#5f7480'], k + s) : null }); }); }
        });
        alas(p, w, d, t, h, 1.5, '#b5694a', { alero: .7 }); p.push(0, 0, 0); ropa(p, -w * .15, 0, w * .15, 0, P + 1.2, k); tinaja(p, 1.4, 1.2); p.pop();
    },
    domus(p, w, d, h, k) {
        const H = h * .62, t = w * .33; p.ring(0, 0, w, d, t, -2, H + 2, '#ffffff', { pat: REVOCO, cell: 1 }); p.ring(0, 0, w + .04, d + .04, t, -2, 3.1, pick(['#b4553c', '#c98f4d', '#a8746a'], k), { pat: REVOCO, cell: 1 });
        lados(p, w, d, (L, s) => { if (s === 0) { puerta(p, 0, 0, 1.7, 2.9); for (const u of [-1, 1]) { p.column(u * 1.5, -.6, .2, -.2, 3.3, '#efe6d2', 10); } caja(p, 0, -.5, 4, 1.3, 3.1, .3, '#efe6d2', PIEDRA); tejado(p, 0, -.4, 3.6, 1.5, 3.4, .7, '#b8714f', { alero: .15 }); } reparte(L, 4.4, (x, i) => { if (s === 0 && Math.abs(x) < 2.6) return; if ((i + s + k) % 3 === 0 && !(s % 2)) { panel(p, x, -.03, 0, 2.4, 2.6, OSCURO, 29); toldo(p, x, -.05, 2.9, 2.8, 1.5, pick(TELAS, k + i)); tinaja(p, x - .7, -.6); } else ventana(p, x, 0, 2, .7, .8, { reja: true }); }); caja(p, 0, -.05, L, .14, 3.05, .14, '#e6d7b8'); });
        alas(p, w, d, t, H, h * .3, '#b8714f', { alero: .6 }); p.lid([[-w * .17, -d * .17], [w * .17, -d * .17], [w * .17, d * .17], [-w * .17, d * .17]], .1, '#d9cbac', LOSAS); p.box(0, 0, 2.6, 2.6, .05, .3, '#e9e0cc'); for (const [x, y] of [[-3, -3], [3, -3], [3, 3], [-3, 3]]) planta(p, x, y, 1.3);
    },
    griega(p, w, d, h, k) {
        const H = h * .78, t = w * .34; p.ring(0, 0, w, d, t, -3, H + 3, '#ffffff', { pat: REVOCO, cell: 1 }); p.ring(0, 0, w + .1, d + .1, .3, -3, 3.7, '#cdbb97', { pat: PIEDRA, cell: 1 });
        lados(p, w, d, (L, s) => { const x0 = (k - 1) * L * .18; if (s === 0 || s === 2 && k === 1) { puerta(p, x0, 0, 1.25, 2.25, { hoja: pick(['#4d6a70', MAD, '#7d4736'], k), abierta: k === 2 }); banco(p, x0 + 2, -.45, 1.5); tinaja(p, x0 - 1.3, -.45, .8); } reparte(L, 3.6, (x, i) => { if (s === 0 && Math.abs(x - x0) < 1.5) return; ventana(p, x, 0, H - 1.5, .6, .7, { postigo: i % 2 ? MAD : null }); }); });
        alas(p, w, d, t, H, h * .28, '#b8714f', { alero: .45 }); p.lid([[-w * .16, -d * .16], [w * .16, -d * .16], [w * .16, d * .16], [-w * .16, d * .16]], .08, '#cdb98d', LOSAS); for (const x of [-1, 1]) p.column(x * 1.6, d * .13, .16, 0, H, '#e8dfca', 8); planta(p, 0, 0, 2.2);
    },
    veneciana(p, w, d, h, k) { // Brick under plaster, white stone round the windows, a row of arched windows in the middle and chimneys like bells.
        const n = Math.max(2, Math.round(h / 3.5)), e = h / n, B = '#ebe5d6'; p.box(0, 0, w, d, -.4, h + .4, '#ffffff', { pat: k === 1 ? LADRILLO : REVOCO, cell: 1, cap: false }); p.box(0, 0, w + .12, d + .12, -.4, 1, B, { pat: PIEDRA, cell: 1, cap: false });
        lados(p, w, d, (L, s) => {
            const frente = s === 0 || s === 2; if (frente) { puerta(p, (k - 1) * L * .12, 0, 1.4, 2.4, { hoja: pick(['#4d5a3c', MAD, '#5c3a2c'], k), marco: B, abierta: false }); reparte(L, 3.1, (x, i) => { if (Math.abs(x - (k - 1) * L * .12) > 1.7) ventana(p, x, 0, 1.2, .8, 1.1, { marco: B, reja: true }); }); }
            for (let f = 1; f < n; f++) { const z = f * e, tri = frente && f < 3 && L > 7.5; if (f === 1) caja(p, 0, -.05, L + .1, .14, z - .05, .16, B);
                if (tri) { const m = L > 12 ? 5 : 3, a = 1.15; for (let i = 0; i < m; i++) { const x = (i - (m - 1) / 2) * a; panel(p, x, -.02, z + .5, a * .74, 1.6, OSCURO, 29); p.face([[x - a * .37, -.02, z + 2.1], [x + a * .37, -.02, z + 2.1], [x, -.02, z + 2.75]], OSCURO); } for (let i = 0; i <= m; i++) p.cyl((i - m / 2) * a, -.1, .08, .08, z + .5, 1.7, 6, B, { cap: false }); caja(p, 0, -.35, m * a + .5, .7, z + .3, .16, B, PIEDRA); for (let i = 0; i <= m * 2; i++) p.box((i / 2 - m / 2) * a, -.62, .08, .08, z + .46, .7, B, { cap: false }); caja(p, 0, -.62, m * a + .4, .12, z + 1.16, .1, B); }
                reparte(L, 2.7, (x, i) => { if (tri && Math.abs(x) < (L > 12 ? 3.5 : 2.4)) return; ventana(p, x, 0, z + .75, .85, 1.45, { marco: B, postigo: (i + f + k) % 3 ? pick(['#4f6648', '#5f7050', '#6e4a34'], k) : null }); }); }
        });
        caja(p, 0, 0, w + .3, d + .3, h - .15, .2, B); tejado(p, 0, 0, w, d, h, Math.min(w, d) * .2, '#b4674a', { hip: Math.min(w, d) * .45, alero: .45 });
        for (const [x, y] of k ? [[-w * .36, d * .3], [w * .33, -d * .28]] : [[w * .36, d * .28]]) { caja(p, x, y, .7, .7, h - 1, 2.9, '#ffffff', REVOCO); p.cyl(x, y, .4, .85, h + 1.9, .9, 8, '#d9b9a0', { top: OSCURO }); } if (k === 2) { const z = h + 1.9; for (const u of [-1.6, 1.6]) for (const v of [-1.3, 1.3]) p.box(u, v, .14, .14, h, 1.9, MAD2, { cap: false }); caja(p, 0, 0, 3.8, 3.2, z, .12, MAD, MADERA); ropa(p, -1.8, 0, 1.8, 0, z + 1.5, k); }
    },
    sahel(p, w, d, h, k) { // Timbuktu: mud, with flat pillars on the front, a door full of nails and a small lattice window above it.
        const t = Math.min(w, d) * .32, C = '#ffffff', T1 = '#d3bb92', g = '#a98c64'; p.ring(0, 0, w, d, t, -1, h + 1, C, { pat: REVOCO, cell: 1, top: T1 }); pretil(p, w, d, h, .8, C, .35); if (k) { caja(p, w * .22, d * .26, w * .42, d * .34, h, 2.6, C, REVOCO, { top: T1 }); p.push(w * .22, d * .26 - d * .17); puerta(p, 0, 0, .9, 1.8, { z: h, marco: g }); p.pop(); }
        lados(p, w, d, (L, s) => { vigas(p, L, 0, h - .5, 1.3); if (s === 0) { puerta(p, 0, 0, 1.25, 2.15, { hoja: pick(['#6d4a30', '#4f6a5c', '#7a5636'], k), marco: g, abierta: k === 2 }); for (let i = 0; i < 12; i++) p.cyl(-.42 + (i % 4) * .28, -.08, .04, .04, .5 + Math.floor(i / 4) * .55, .09, 5, '#cfc6b0'); for (const x of [-1.35, 1.35, -2.9, 2.9]) if (Math.abs(x) < L / 2) caja(p, x, -.14, .42, .32, -.6, h + 1.7, C, REVOCO, { in: .03 }); caja(p, 0, -.1, 2.7, .25, h - 1.1, .2, C, REVOCO); panel(p, 0, -.03, h - 2.1 > 2.5 ? h - 2.1 : 2.6, .8, .7, MAD2, 29); banco(p, L * .36, -.4, 1.5); if (k === 1) tinaja(p, -L * .36, -.4, .8); } else reparte(L, 4.6, (x, i) => { if ((i + s + k) % 2) ventana(p, x, 0, h - 1.7, .55, .6, { marco: g, reja: true, alfeizar: false }); }); if (s === 2) for (const x of [-.3, .2]) caja(p, L * x, -.3, .3, .8, h - .7, .2, MAD2); });
        p.lid([[-w * .18, -d * .18], [w * .18, -d * .18], [w * .18, d * .18], [-w * .18, d * .18]], .05, '#d9c49c', PIEDRA); brasero(p, 1, 0); tinaja(p, -1, .6, .7); if (k === 2) { p.dome(-w * .5 - 1, d * .3, .9, 0, 1.2, '#c7a877', 9, 4); panel(p, -w * .5 - 1, d * .3 - .88, 0, .5, .5, OSCURO); } ropa(p, -w * .4, -d * .36, w * .1, -d * .36, h + 1.9, k);
    },
    adobe(p, w, d, h, k) {
        const t = w * .32, c = '#ffffff'; p.ring(0, 0, w, d, t, -1.5, h + 1.5, c, { pat: REVOCO, cell: 1, top: '#e3c89b' }); pretil(p, w, d, h, .7, c, .35);
        caja(p, -w * .33, -d * .33, w * .3, d * .3, h, 2.7, c, REVOCO, { top: '#e3c89b' }); p.push(-w * .33, -d * .33 - d * .15); puerta(p, .6, 0, .9, 1.9, { z: h + .05 }); p.pop();
        lados(p, w, d, (L, s) => { vigas(p, L, 0, h - .55, 1.1); if (s === 0 || w > 18 && s === 2) { const x = (k - 1) * L * .2; puerta(p, x, 0, 1.3, 2.2, { marco: '#b98a5d', abierta: k === 1 }); toldo(p, x, -.05, 2.9, 3.2, 1.8, pick(['#c9b07c', '#a5533b', '#d8c394'], k)); tinaja(p, x + 1.9, -.5, .95); tinaja(p, x + 2.5, -.4, .7); banco(p, x - 2.3, -.45, 1.7); } reparte(L, 4.2, (x, i) => { if ((i + s + k) % 3) ventana(p, x, 0, h - 1.75, .6, .55, { marco: '#a8794e', reja: true, alfeizar: false }); }); if (s === 1 && k !== 2) escalerilla(p, L * .25, -.05, h + .6); if (s === 3) { cesta(p, 1, -.6); cesta(p, 1.8, -.5, '#a8804a', '#8ea04a'); } });
        p.lid([[-w * .18, -d * .18], [w * .18, -d * .18], [w * .18, d * .18], [-w * .18, d * .18]], .05, '#c9ab7b', PIEDRA); planta(p, 1, 1, 2.4, false); brasero(p, -1.2, -1); for (const s of [-1, 1]) { p.cyl(s * w * .15, -d * .16, .11, .09, 0, h * .7, 6, '#8a6e4c'); } caja(p, 0, -d * .13, w * .36, d * .08, h * .7, .14, '#b39a62', PAJA);
        ropa(p, w * .1, d * .36, w * .42, d * .36, h + 2, k); if (k) { tinaja(p, w * .36, -d * .36, .8, BARRO, h); caja(p, w * .36, d * .05, 2.2, 3, h, .35, '#c2a35c', PAJA); }
    },
    casaj(p, w, d, h, k) {
        const c = '#ffffff', r = '#eadcb8'; caja(p, 0, 0, w, d, -3, h + 3, c, PIEDRA, { top: r }); pretil(p, w, d, h, .9, c);
        const W = w * .5, D = d * .55, H = h * .5; caja(p, -w * .23, d * .2, W, D, h, H, c, PIEDRA, { top: r }); p.push(-w * .23, d * .2, 0, h); pretil(p, W, D, H, .6, c, .25); p.push(0, -D / 2); puerta(p, -.8, 0, .9, 1.95); ventana(p, 1.1, 0, 1, .6, .9, { reja: true }); p.pop(); if (k === 1) { p.dome(0, 0, Math.min(W, D) * .38, H, 1.3, '#f2e8cf', 12, 4); } p.pop();
        lados(p, w, d, (L, s) => { const x0 = (k - 1) * L * .22; if (s === 0 || s === 2) { puerta(p, x0, 0, 1.2, 2.2, { hoja: pick([MAD, '#4f6f78', '#6d4a33'], k) }); if (k !== 1) { toldo(p, x0, -.05, 2.9, 2.6, 1.4, pick(TELAS, k + s)); cesta(p, x0 + 1.1, -.7); } tinaja(p, x0 - 1.2, -.45, .75); } reparte(L, 3.1, (x, i) => { if (Math.abs(x - x0) < 1.4 && !(s % 2)) return; ventana(p, x, 0, h - 1.7, .65, 1, { reja: i % 2 === 0, postigo: i % 2 ? MAD : null }); if (h > 5.8 && (i + s) % 2) ventana(p, x, 0, 1.5, .5, .6, { reja: true }); }); if (s === 1) for (let i = 0; i < 12; i++) caja(p, -L * .3 + i * .42, -.5, .44, 1, -.5, .5 + (i + 1) * h / 12, c, PIEDRA); });
        ropa(p, w * .08, -d * .3, w * .44, -d * .3, h + 2.1, k); planta(p, w * .38, d * .38, 1);
        p.stack.length;
    },
    cupulas(p, w, d, h, k) { CASAS.casaj(p, w, d, h, k === 1 ? 0 : k); for (const [x, y, r] of [[w * .26, d * .02, w * .17], [w * .1, -d * .36, w * .1]]) { p.cyl(x, y, r * 1.06, r, h, .5, 12, '#efe3c6'); p.dome(x, y, r, h + .5, r * .72, '#f4ead2', 14, 5); } for (const s of [-1, 1]) caja(p, s * 1.1, -d / 2 - .1, .3, .3, 2.1, .9, '#dccba2', PIEDRA); },
    siheyuan(p, w, d, h, k) {
        const H = h * .5, t = 6.2, G = '#a9a7a0', ROJO = '#8e3b2c', T1 = '#868b8b', L0 = '#ffffff'; p.ring(0, 0, w, d, .6, -1, 3.6, G, { pat: LADRILLO, cell: 1 }); p.ring(0, 0, w + .5, d + .5, 1.1, 2.6, .25, T1);
        const nave = (x, y, L, W, a, z) => { p.push(x, y, a); caja(p, 0, 0, L + .8, W + 1.6, -1, 1.5, '#c6c0b0', PIEDRA); p.push(0, 0, 0, .5); caja(p, 0, W * .1, L, W * .8, 0, z, G, LADRILLO, { cap: false }); panel(p, 0, -W * .3 - .03, 0, L - .5, z, '#a54a34', MADERA); const n = Math.round(L / 3.2); for (let i = 0; i <= n; i++) { const c = -L / 2 + .25 + (L - .5) * i / n; p.cyl(c, -W / 2 + .3, .16, .16, 0, z, 8, ROJO, { cap: false }); if (i < n) { const m = c + (L - .5) / n / 2; if (i === (n - 1) / 2 || i === n >> 1) puerta(p, m, -W * .3 - .04, 1.5, 2.3, { hoja: ROJO, marco: '#5c2f22' }); else { panel(p, m, -W * .3 - .06, .9, 2.2, 1.5, '#efe2c0', 29); for (let u = 0; u < 6; u++) caja(p, m - 1 + u * .4, -W * .3 - .1, .05, .05, .9, 1.5, '#5c2f22', 0, { cap: false }); for (let u = 1; u < 4; u++) caja(p, m, -W * .3 - .1, 2.2, .05, .9 + u * .38, .05, '#5c2f22'); } } } caja(p, 0, -W / 2 + .3, L, .2, z - .4, .4, '#3f6f63'); tejado(p, 0, 0, L, W, z, W * .34, T1, { alero: .9, cumbre: '#6c7070', fin: G }); for (const s of [-1, 1]) caja(p, s * (L / 2 + .7), 0, .3, .5, z + W * .34, .6, '#6c7070'); p.pop(); p.pop(); };
        nave(0, d / 2 - t / 2 - .8, w * .62, t + 1, 0, H + .5); nave(0, -d * .1, w * .3, 3, 0, H * .8); nave(-w / 2 + t / 2 + .6, d * .08, d * .42, t - 1, 90, H - .2); nave(w / 2 - t / 2 - .6, d * .08, d * .42, t - 1, 270, H - .2); nave(0, -d / 2 + 2.9, w * .9, 4.4, 180, H - .4);
        p.push(w * .33, -d / 2); puerta(p, 0, -.1, 2, 2.6, { hoja: '#9a2f22', marco: '#6c2d20' }); for (const s of [-1, 1]) { caja(p, s * 1.9, -.6, .6, .6, -.2, .9, '#b9b3a4', PIEDRA); p.dome(s * 1.9, -.6, .3, .7, .4, '#b9b3a4', 8, 3); p.cyl(s * 1.5, -.5, .18, .18, 2, .5, 8, '#c03a25'); } tejado(p, 0, .3, 4.4, 3, 3.3, 1.2, T1, { alero: .4, cumbre: '#6c7070' }); p.pop();
        ARBOLES.arbol(p, 6, 7, k, 0, d * .12); for (const s of [-1, 1]) { planta(p, s * 4, d * .2, 1.2); p.cyl(s * 6, 2, .7, .8, 0, .8, 10, '#7f8a86', { top: '#4f6f6a' }); }
    },
    jemer(p, w, d, h, k) {
        const Z = h * .24, H = h * .32, c = '#a77b50'; for (const x of [-.4, -.14, .14, .4]) for (const y of [-.38, 0, .38]) p.cyl(x * w, y * d, .14, .12, -.6, Z + .6, 6, MAD2, { cap: false });
        caja(p, 0, 0, w * .92, d * .9, Z - .2, .2, MAD, MADERA); caja(p, 0, d * .04, w * .78, d * .68, Z, H, k === 1 ? '#b99660' : c, k === 1 ? PAJA : MADERA, { cap: false }); p.push(0, d * .04, 0, Z); lados(p, w * .78, d * .68, (L, s) => { if (s === 0) puerta(p, 0, 0, 1, 1.85, { marco: MAD2, abierta: true }); reparte(L, 2.7, (x, i) => { if (s || Math.abs(x) > 1.2) ventana(p, x, 0, .8, .8, .85, { marco: MAD2, postigo: MAD }); }); }); p.pop();
        for (let i = 0; i < 7; i++) caja(p, 0, -d * .45 - 1.6 + i * .26, 1.1, .24, Z * (i + .6) / 7 - .1, .1, MAD); for (let i = 0; i < 8; i++) if (Math.abs(i - 3.5) > 1) caja(p, -w * .42 + i * w * .12, -d * .43, .06, .06, Z, .8, MAD2, 0, { cap: false }); caja(p, -w * .28, -d * .43, w * .34, .07, Z + .8, .07, MAD2); caja(p, w * .28, -d * .43, w * .34, .07, Z + .8, .07, MAD2);
        tejado(p, 0, 0, w * .84, d * .84, Z + H, h * .42, k === 2 ? '#9f8a5c' : '#b39455', { pat: PAJA, alero: .7, fin: '#a5844c' }); tinaja(p, w * .3, -d * .5, 1, '#8a5a3c'); tinaja(p, w * .38, -d * .44, .7); cesta(p, -w * .2, -d * .05); caja(p, w * .2, d * .15, 2.2, 1.4, .35, .1, MAD, MADERA); ropa(p, -w * .3, d * .3, w * .1, d * .3, 1.8, k); planta(p, -w * .46, -d * .46, 2, false); planta(p, w * .48, d * .4, 2.4, false);
    },
    choza(p, w, d, h, k) { const r = w * .4; p.cyl(0, 0, r, r, -.4, h * .42 + .4, 16, '#b58e62', { cap: false, pat: REVOCO, cell: 1 }); p.cyl(0, 0, r * 1.3, .15, h * .36, h * .64, 16, '#a98a4f', { pat: PAJA, cell: 1 }); p.push(0, -r + .05); puerta(p, 0, 0, 1, 1.75, { marco: MAD2, abierta: true }); p.pop(); tinaja(p, r * .9, -r * .9, .7); brasero(p, -r * 1.1, -r); cesta(p, r * .5, -r * 1.25); for (let i = 0; i < 9; i++) caja(p, -r * 1.3 + i * .35, r * 1.35, .1, .1, -.2, 1.2, MAD2); if (k) caja(p, r * 1.2, 0, 1, 1.6, 0, .7, '#8a6a44', MADERA); },
    dagaz(p, w, d, h, k) { // Round house of earth on a pole frame, with its low wall and its jars.
        const r = w * .36, c = pick(['#c39a6c', '#b98d60', '#cda67a'], k); p.cyl(0, 0, r + .6, r + .6, -1.2, 1.4, 20, '#b18a5f', { pat: REVOCO, cell: 1 }); p.cyl(0, 0, r, r, .2, h * .46, 20, c, { cap: false, pat: REVOCO, cell: 1 }); for (let i = 0; i < 20; i++) { const a = i / 20 * 6.283; p.cyl((r * 1.16) * Math.cos(a), (r * 1.16) * Math.sin(a), .07, .06, 0, h * .46, 5, MAD2, { cap: false }); } p.cyl(0, 0, r, r, .2, .55, 20, '#8f5f42', { cap: false }); p.cyl(0, 0, r * 1.42, .12, h * .44, h * .56, 20, '#a98a4f', { pat: PAJA, cell: 1 }); p.cyl(0, 0, .3, .05, h * .98, .7, 7, '#8f7440'); p.push(0, -r + .02); puerta(p, 0, 0, 1, 1.7, { marco: MAD2, abierta: true }); p.pop();
        tinaja(p, r * 1.1, -r * 1.1, .8, '#7a4a34'); tinaja(p, r * 1.4, -r * .8, .55, '#8a5a3c'); brasero(p, -r * .9, -r * 1.5); cesta(p, r * .4, -r * 1.5, '#b48a4e', '#d8c27a'); if (k) { p.push(-r * 1.5, r * .8); for (const x of [-.6, .6]) for (const y of [-.6, .6]) p.cyl(x, y, .08, .07, 0, .8, 5, MAD2, { cap: false }); p.cyl(0, 0, 1, 1.05, .8, 1.3, 12, c, { pat: REVOCO, cell: 1 }); p.cyl(0, 0, 1.4, .08, 2, 1, 12, '#a98a4f', { pat: PAJA, cell: 1 }); p.pop(); }
    },
    conjunto(p, w, d, h, k) {
        const H = h, t = w * .2, B = '#ffffff', R = '#b65b43'; p.ring(0, 0, w, d, 1.4, -2, H + 1.2, B, { pat: REVOCO, cell: 1, top: '#e0cba2' }); p.ring(0, 0, w + .1, d + .1, 1.5, -2, 3.4, R, { pat: REVOCO, cell: 1 });
        for (const [x, y] of [[-.27, -.27], [.27, -.27], [-.27, .27], [.27, .27]]) { p.push(x * w, y * d); const a = w * .4, q0 = a * .32; for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); p.box(0, a * .34, a * .62, a * .3, 0, 1.1, B, { in: .25, top: '#d6c39a', pat: REVOCO, cell: 1 }); caja(p, 0, a * .17, a * .5, .25, .3, .22, R); for (let s = 0; s < 4; s++) caja(p, 0, a * .17 - .6 + s * .2, 3, .5, 0, .27 * (s + 1), B, REVOCO); p.push(0, a * .36, 0, 1.1); caja(p, 0, 0, a * .58, a * .2, 0, 3.6, B, REVOCO, { top: '#e0cba2' }); p.push(0, -a * .1); panel(p, 0, -.03, 0, a * .42, 2.7, OSCURO, 29); for (const s of [-1, 0, 1]) caja(p, s * a * .14, -.15, .5, .5, 0, 2.8, R, REVOCO); caja(p, 0, -.1, a * .6, .4, 2.7, .9, R, REVOCO); for (let u = 0; u < 7; u++) caja(p, -a * .26 + u * a * .087, 0, .5, .4, 3.6, .7, B); p.pop(); p.pop(); p.pop(); } p.lid([[-q0, -q0], [q0, -q0], [q0, q0], [-q0, q0]], .08, '#dccdaa', LOSAS); p.box(0, 0, 2.2, 2.2, 0, 1, B, { in: .3, pat: REVOCO, cell: 1 }); tinaja(p, 2.2, 1.5); planta(p, -2.4, 2, 1.3); p.pop(); }
        lados(p, w, d, (L, s) => { if (s === 0 || s === 2) puerta(p, 0, 0, 1.8, 2.5, { marco: R }); }); caja(p, 0, d * .4, w * .24, d * .16, 0, H * 1.35, R, REVOCO, { top: '#e0cba2' });
    },
    azteca(p, w, d, h, k) {
        const B = '#ffffff', R = pick(['#b4553c', '#c98a4a', '#9c4f45'], k); caja(p, 0, 0, w, d, -1, 1.9, '#b4a68d', PIEDRA, { top: '#cfbd97' });
        const casa = (x, y, W, D, H, a) => { p.push(x, y, a, .9); caja(p, 0, 0, W, D, 0, H, B, REVOCO, { top: '#e0cba2' }); pretil(p, W, D, H, .5, B, .3); caja(p, 0, 0, W + .06, D + .06, 0, .9, R, REVOCO, { cap: false }); p.push(0, -D / 2); puerta(p, 0, 0, 1.4, 2.1, { marco: MAD2, abierta: true }); reparte(W, 3.4, x => { if (Math.abs(x) > 1.4) ventana(p, x, 0, 1.6, .7, .6, { marco: MAD }); }); vigas(p, W, 0, H - .5, 1.2); toldo(p, 0, 0, 2.7, 2.8, 1.5, pick(['#d8c69c', '#3f7f86', '#b8492f'], k + a)); p.pop(); p.pop(); };
        casa(-w * .25, 0, d * .84, w * .36, h * .72, 90); casa(w * .22, d * .28, w * .44, d * .34, h * .62, 0); casa(w * .24, -d * .32, w * .36, d * .24, h * .5, 180); for (let i = 0; i < 4; i++) caja(p, 0, -d / 2 - .6 + i * .25, 2.4, .6, -.5, .5 + .35 * (i + 1) - .1, '#c2b28e'); tinaja(p, w * .02, 0, .9); cesta(p, w * .1, -1); cesta(p, w * .14, .2, '#a8804a', '#c9a53a'); planta(p, -w * .02, d * .36, 1.6); brasero(p, w * .36, 0, .9);
    },
    maya(p, w, d, h, k) {
        caja(p, 0, 0, w, d, -1.5, 1.5 + h * .18, '#cdbf9f', PIEDRA, { in: .4 }); const Z = h * .18;
        for (const [x, y, a] of [[0, .28, 0], [-.3, -.1, 90], [.3, -.1, 270]].slice(0, k === 2 ? 2 : 3)) { p.push(x * w, y * d, a, Z); const L = w * .46, W = d * .24, H = h * .36; caja(p, 0, 0, L, W, 0, H, k === 1 ? '#c9a878' : '#ffffff', REVOCO, { cap: false }); for (const s of [-1, 1]) p.cyl(s * L / 2, 0, W / 2, W / 2, 0, H, 10, k === 1 ? '#c9a878' : '#ffffff', { cap: false, pat: REVOCO, cell: 1 }); p.push(0, -W / 2); puerta(p, 0, 0, 1.1, 1.9, { marco: MAD2, abierta: true }); p.pop(); tejado(p, 0, 0, L + W * .8, W, H, h * .5, '#b39a5e', { pat: PAJA, alero: .7, hip: 1.6 }); p.pop(); }
        for (let i = 0; i < 3; i++) caja(p, 0, -d / 2 - .1 + i * .3, 3, .5, -.5, .5 + Z * (i + 1) / 3, '#cdbf9f', PIEDRA); p.push(0, 0, 0, Z); tinaja(p, 1.5, -d * .2, .8); cesta(p, -1, -d * .24, '#b48a4e', '#d8b23c'); brasero(p, 0, -d * .1); caja(p, .8, -d * .33, .9, .5, 0, .35, '#8d8272', PIEDRA); p.pop(); planta(p, -w * .5, d * .46, 2.6, false); planta(p, w * .52, -d * .4, 2.2, false);
    },
    chinampa(p, w, d, h, k) { caja(p, 0, 0, w, d, 0, h * .55, '#6d5a3c', 0, { in: .2, top: '#6a5636' }); for (let i = 0; i < 5; i++) for (let j = 0; j < 11; j++) { const x = -w * .4 + i * w * .2, y = -d * .45 + j * d * .09, a = (i + k) % 3; if (a === 0) { p.push(x, y, j * 50, h * .5); for (let s = 0; s < 3; s++) { p.push(0, 0, s * 120); p.face([[0, -.05, 0], [.5, -.2, 1.5], [.75, 0, 1.2], [.5, .2, 1.5]], '#7f9c3c', HOJA); p.pop(); } p.pop(); } else p.dome(x, y, .5, h * .5, .5 + .3 * a, a === 1 ? '#7c9a45' : '#98ab58', 6, 2); } for (let i = 0; i < 6; i++) p.cyl(-w * .48, -d * .45 + i * d * .18, .1, .08, -.5, 2.6, 5, '#7a6240'); },
    // Later towns: timber houses, brick houses of the north, patios of Andalusia and the Maghreb, Inca walls.
    entramado(p, w, d, h, k) {
        const C = '#ffffff', P = h * .36, c2 = MAD2; caja(p, 0, 0, w, d, -2, P + 2, k === 1 ? '#c9b694' : C, k === 1 ? PIEDRA : REVOCO, { cap: false }); caja(p, 0, -.2, w, d + .9, P, h * .36, C, REVOCO); const H = h * .72;
        lados(p, w, d, (L, s) => { if (s % 2) { for (const z of [P, H - .15]) caja(p, 0, -.03, L, .12, z, .2, c2, MADERA); reparte(L, 3.4, x => { ventana(p, x, 0, P + 1, .8, 1.1, { marco: c2 }); caja(p, x + 1.3, -.03, .2, .1, P, h * .36, c2, MADERA); }); return; } for (const z of [P - .05, H - .2]) caja(p, 0, z < H - 1 ? -.45 : -.65, L, .3, z, .25, c2, MADERA); reparte(L, 2.4, (x, i, n) => { ventana(p, x, -.62, P + .9, .9, 1.2, { marco: c2, postigo: i % 2 ? '#7a8f6a' : null }); caja(p, x + 1.15, -.66, .18, .1, P, h * .36, c2, MADERA); if (i === (k % n)) puerta(p, x, 0, 1.1, 2.1, { marco: c2 }); else { panel(p, x, -.03, .7, 1.5, 1.5, OSCURO, 29); caja(p, x, -.35, 1.8, .6, .55, .12, MAD, MADERA); } }); });
        p.push(0, 0, 90); tejado(p, 0, 0, d + .6, w, H, h * .42, k === 2 ? '#9b8b62' : '#9a5a42', { alero: .4, pat: k === 2 ? PAJA : TEJA, fin: C }); p.pop(); caja(p, w * .28, d * .1, 1, 1, H, h * .48, '#a8674e', LADRILLO); tinaja(p, w * .4, -d / 2 - .7, .8, '#8a6a44');
    },
    riad(p, w, d, h, k) {
        const t = w * .3, C = '#ffffff', H = h * .84; p.ring(0, 0, w, d, t, -2, H + 2, C, { pat: REVOCO, cell: 1, top: '#dcc8a0' }); if (k === 2) pretil(p, w, d, H, .8, C);
        lados(p, w, d, (L, s) => { if (s === 0 || s === 2 && k) { puerta(p, k - 1, 0, 1.6, 2.6, { hoja: pick(['#3f6c68', MAD, '#7c3f2c'], k), marco: '#d8a86a' }); p.push(k - 1, 0); for (let i = 0; i < 8; i++) { const a = Math.PI * (i + .5) / 8; caja(p, Math.cos(a) * 1.1, -.08, .42, .25, 2.6 + Math.sin(a) * .9, .28, i % 2 ? '#b8563c' : '#f0e4c8'); } p.pop(); } reparte(L, 4, (x, i) => { if ((i + s + k) % 2) { caja(p, x, -.35, 1.3, .7, H - 2.1, 1.6, MAD, MADERA); panel(p, x, -.72, H - 1.8, 1, 1.1, '#3a2c20', 29); } else ventana(p, x, 0, H - 1.6, .55, .75, { reja: true }); }); });
        if (k !== 2) alas(p, w, d, t, H, h * .2, '#b06a48', { alero: .4 }); p.lid([[-w * .2, -d * .2], [w * .2, -d * .2], [w * .2, d * .2], [-w * .2, d * .2]], .08, '#d9c9a6', LOSAS); p.cyl(0, 0, 1, 1.1, 0, .6, 8, '#6fa3a0', { top: '#77a9b4' }); for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { p.cyl(x * w * .17, y * d * .17, .14, .12, 0, H * .7, 8, '#efe6d2', { cap: false }); planta(p, x * w * .1, y * d * .1, 1.5); }
    },
    inca(p, w, d, h, k) {
        p.ring(0, 0, w, d, .7, -1.5, 3.9, '#b0a48e', { pat: PIEDRA, cell: 1 }); const c = (x, y, L, W, a) => { p.push(x, y, a); caja(p, 0, 0, L, W, -1, h * .46 + 1, '#ffffff', PIEDRA, { cap: false }); p.push(0, -W / 2); for (const u of L > 9 ? [-L * .25, L * .25] : [0]) { p.face([[u - .65, -.03, 0], [u + .65, -.03, 0], [u + .48, -.03, 2], [u - .48, -.03, 2]], OSCURO, 29); caja(p, u, -.06, 1.5, .25, 2, .26, '#a89b84', PIEDRA); } p.pop(); tejado(p, 0, 0, L, W, h * .46, h * .54, k === 1 ? '#a58d58' : '#b39a5e', { pat: PAJA, alero: .6, fin: '#a8946a' }); p.pop(); };
        c(0, d * .3, w * .7, d * .26, 0); c(-w * .32, -d * .1, d * .44, w * .22, 90); c(w * .32, -d * .1, d * .44, w * .22, 270); p.push(0, -d / 2); puerta(p, 0, 0, 1.5, 2.2, { marco: '#a89b84' }); p.pop(); tinaja(p, 1, 0, 1, '#a8603c'); cesta(p, -1, 1, '#b48a4e', '#e0c04a');
    },
    casanegra(p, w, d, h, k) { // Mud houses of the Sahel, with their buttresses and the poles to climb for plastering.
        const C = '#ffffff'; p.ring(0, 0, w, d, w * .3, -1, h + 1, C, { pat: REVOCO, cell: 1, top: '#c9a878', in: .2 }); pretil(p, w, d, h, .7, C); lados(p, w, d, (L, s) => { reparte(L, 3, (x, i, n) => { p.box(x + 1.5, -.1, .7, .7, -1, h + 2, C, { in: .2, pat: REVOCO, cell: 1 }); p.cyl(x + 1.5, -.1, .2, .02, h + 1, .6, 6, C); for (const z of [.5, .75]) p.box(x + .6, -.3, .12, .7, h * z, .12, MAD2); if (s === 0 && i === (n >> 1)) puerta(p, x, 0, 1.2, 2.1, { marco: '#a8794e' }); else ventana(p, x, 0, h - 1.8, .5, .8, { reja: true, marco: '#a8794e' }); }); }); tinaja(p, 1, 0, 1); brasero(p, -1, 0);
    },
    japonesa(p, w, d, h, k) { const H = h * .5; p.ring(0, 0, w, d, .3, -.5, 2.4, '#d8cdb4', { pat: REVOCO, cell: 1 }); p.ring(0, 0, w + .2, d + .2, .7, 1.9, .2, '#6f6a5e', { pat: MADERA }); const n = (x, y, L, W, a) => { p.push(x, y, a); caja(p, 0, 0, L + 1.4, W + 1.4, .45, .12, MAD, MADERA); caja(p, 0, 0, L, W, .5, H, '#ffffff', REVOCO, { cap: false }); lados(p, L, W, (l, s) => reparte(l, 2, (u, i) => { panel(p, u, -.03, .6, 1.7, 1.9, '#f0e8d4', 29); for (const v of [-.85, 0, .85]) caja(p, u + v, -.06, .08, .08, .5, H, MAD2, 0, { cap: false }); caja(p, u, -.06, 1.9, .06, 1.5, .06, MAD2); }, .3)); tejado(p, 0, 0, L, W, H + .5, W * .34, k === 1 ? '#8a7350' : '#6c5d48', { pat: PAJA, alero: 1.1, hip: W * .2 }); p.pop(); }; n(0, d * .2, w * .68, d * .34, 0); n(-w * .24, -d * .22, d * .3, w * .28, 90); ARBOLES.arbol(p, 4, 5, k, w * .25, -d * .2); p.push(0, -d / 2); puerta(p, w * .15, 0, 1.8, 2.2, { marco: MAD2 }); p.pop(); }
};

/* ---------- Trees ---------- */
const bola = (p, x, y, z, r, c, s) => { const n = 7; for (let j = 0; j < 3; j++) { const a = -Math.PI / 2 + Math.PI * j / 3, b = a + Math.PI / 3; for (let i = 0; i < n; i++) { const P = (e, k) => { const u = k / n * 6.2832 , f = r * (1 + .16 * Math.sin(k * 2.7 + e * 5 + s)); return [x + f * Math.cos(e) * Math.cos(u), y + f * Math.cos(e) * Math.sin(u), z + f * .78 * Math.sin(e)]; }; const N = (e, k) => { const u = k / n * 6.2832; return [Math.cos(e) * Math.cos(u), Math.cos(e) * Math.sin(u), Math.sin(e) + .25]; }; p.face([P(a, i), P(a, i + 1), P(b, i + 1), P(b, i)], c, HOJA, 1, [[0, 0], [1, 0], [1, 1], [0, 1]], [N(a, i), N(a, i + 1), N(b, i + 1), N(b, i)]); } } };
export const ARBOLES = {
    arbol(p, w, h, k, x0 = 0, y0 = 0) { p.cyl(x0, y0, h * .035, h * .022, -.5, h * .5 + .5, 7, '#6b5238', { cap: false, pat: MADERA, cell: 1 }); for (let i = 0; i < 3; i++) { p.push(x0, y0, i * 120 + k * 40); p.face([[0, -.08, h * .34], [w * .22, 0, h * .56], [w * .22, 0, h * .6], [0, .08, h * .42]], '#6b5238'); p.pop(); } const C = ['#5f7f3c', '#6f8f46', '#54733a', '#7a9a4c']; for (let i = 0; i < 7; i++) { const a = i * 2.4 + k, r = i ? w * .27 : 0; bola(p, x0 + r * Math.cos(a), y0 + r * Math.sin(a), h * (i ? .56 + .1 * (i % 3) : .82), w * (.21 + .03 * (i % 2)), pick(C, i + k), i + k); } },
    cipres(p, w, h, k) { p.cyl(0, 0, .16, .1, -.4, h * .2, 6, '#6b5238', { cap: false }); const r = [.06, .2, .26, .25, .2, .12, .01]; for (let j = 0; j < 6; j++) for (let i = 0; i < 9; i++) { const f = (a, m) => { const u = a / 9 * 6.283 + m * .35, q = w * r[m] * (1 + .15 * Math.sin(a * 3 + m * 2 + k)); return [q * Math.cos(u), q * Math.sin(u), h * (.08 + m * .153)]; }; p.face([f(i, j), f(i + 1, j), f(i + 1, j + 1), f(i, j + 1)], j % 2 ? '#46633a' : '#3f5a35', HOJA, 1, [[0, 0], [1, 0], [1, 1], [0, 1]]); } },
    palma(p, w, h, k) { let x = 0, z = -.3; for (let i = 0; i < 8; i++) { const n = Math.sin(i * .2 + k) * .12 * i * .3; p.cyl(n, 0, .2 - i * .012, .18 - i * .012, z, h * .105, 7, i % 2 ? '#8a6e4c' : '#7c6142', { cap: false }); z += h * .1; x = n; } for (let i = 0; i < 14; i++) { p.push(x, 0, i * 25.7 + k * 9, z + .2); const s = i % 2 ? .9 : .45, L = w * .5; let a = [0, 0]; for (let j = 1; j <= 4; j++) { const u = j / 4, b = [L * u, L * (s * u - (s + .55) * u * u)], t = .34 * Math.sin(Math.PI * Math.min(1, .15 + u * .9)) + .03, t0 = .34 * Math.sin(Math.PI * Math.min(1, .15 + (j - 1) / 4 * .9)) + .03; for (const e of [-1, 1]) p.face([[a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], e * t, b[1] - t * .5], [a[0], e * t0, a[1] - t0 * .5]], i % 3 ? '#6c8a44' : '#7c9a4c', HOJA, 1, [[0, 0], [1, 0], [1, 1], [0, 1]]); a = b; } p.pop(); } for (let i = 0; i < 4; i++) p.cyl(x + .25 * Math.cos(i * 1.6), .25 * Math.sin(i * 1.6), .1, .05, z - .5, .5, 5, '#b5702f'); },
    selva(p, w, h, k) { for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90 + k * 20); p.face([[0, -.1, 0], [h * .07, 0, -.5], [0, 0, h * .18]], '#7a6a52'); p.pop(); } p.cyl(0, 0, h * .03, h * .018, -.5, h * .66, 7, '#85765c', { cap: false }); const C = ['#3f6236', '#4d7540', '#588244', '#38572f']; for (let i = 0; i < 8; i++) { const a = i * 2.4 + k, r = i ? w * .3 : 0; bola(p, r * Math.cos(a), r * Math.sin(a), h * (.66 + .08 * (i % 3)), w * .2, pick(C, i + k), i + k); } for (let i = 0; i < 5; i++) { p.push(w * .2 * Math.cos(i * 1.3), w * .2 * Math.sin(i * 1.3), i * 50); panel(p, 0, 0, h * .28, .08, h * .36, '#5f7a44'); p.pop(); } },
    pino(p, w, h, k) { p.cyl(0, 0, h * .028, h * .018, -.5, h * .74, 7, '#7d5a40', { cap: false, pat: MADERA, cell: 1 }); for (let i = 0; i < 7; i++) { const a = i * 2.4 + k, r = i ? w * .3 : 0; bola(p, r * Math.cos(a), r * Math.sin(a), h * (.8 + .05 * (i % 2)), w * .2, pick(['#4f6f3a', '#5b7b40'], i), i); } }
};
ARBOLES.chopo = ARBOLES.cipres;

// A detailed piece drawn for the size w x d x h and then brought to a unit, as the far pieces are.
export function piezaCerca(kind, [w, d, h], k) {
    const tree = ARBOLES[kind], f = tree ? p => tree(p, w, h, k) : CASAS[kind] && (p => CASAS[kind](p, w, d, h, k)); if (!f) return null;
    const g = pieza(f); g.scale(1 / w, 1 / h, 1 / d); g.computeVertexNormals ; const n = g.attributes.normal, v = new T.Vector3(); for (let i = 0; i < n.count; i++) { v.set(n.getX(i) / w, n.getY(i) / h, n.getZ(i) / d).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g;
}

/* ---------- Relief for the walls of the monuments: what the far patterns only paint ---------- */
const BL = '#ffffff', BL2 = '#e9e6e0';
export const RELIEVES = {
    // Scaled by: cell, height, cell.
    columna: () => pieza(p => { caja(p, 0, 0, .62, .62, 0, .018, BL2); p.cyl(0, 0, .3, .26, .018, .022, 12, BL2, { cap: false }); p.cyl(0, 0, .245, .255, .04, .3, 14, BL, { cap: false }); p.cyl(0, 0, .255, .21, .34, .56, 14, BL, { cap: false }); p.cyl(0, 0, .21, .31, .9, .05, 12, BL2, { cap: false }); caja(p, 0, 0, .66, .66, .95, .025, BL2); caja(p, 0, .02, 1, .6, .975, .025, BL); }),
    // Width of the window, its height, metres.
    ventana: () => pieza(p => { for (const s of [-1, 1]) caja(p, s * .58, -.06, .16, .2, -.03, 1.06, BL); caja(p, 0, -.1, 1.5, .3, 1, .11, BL2); caja(p, 0, -.14, 1.5, .38, -.1, .1, BL2); caja(p, 0, -.03, .07, .06, 0, 1, '#7a5f48'); caja(p, 0, -.03, 1, .06, .5, .035, '#7a5f48'); }),
    // All by the cell.
    arco: () => pieza(p => { const R = .31, n = 11, z = .55; for (let i = 0; i < n; i++) { const a = Math.PI * i / n, b = Math.PI * (i + 1) / n, P = (r, t, y) => [r * Math.cos(t), y, z + r * Math.sin(t)], r1 = R + .075; p.face([P(R, b, -.05), P(R, a, -.05), P(r1, a, -.05), P(r1, b, -.05)], i % 2 ? BL : BL2); p.face([P(r1, a, -.05), P(r1, a, 0), P(r1, b, 0), P(r1, b, -.05)], BL2); p.face([P(R, a, .0), P(R, a, -.05), P(R, b, -.05), P(R, b, 0)], BL2); } caja(p, 0, -.05, .07, .1, z + R - .01, .11, BL); for (const s of [-1, 1]) { caja(p, s * .36, -.03, .12, .07, z - .05, .05, BL); } p.cyl(.5, 0, .075, .065, .03, 1.02, 9, BL, { cap: false }); caja(p, .5, -.02, .2, .2, 0, .05, BL2); caja(p, .5, -.02, .21, .2, 1.03, .05, BL2); caja(p, 0, -.03, 1, .12, 1.09, .06, BL); caja(p, 0, -.05, 1, .18, 1.15, .035, BL2); }),
    pilastra: () => pieza(p => { caja(p, .5, 0, .48, .5, 0, .985, BL, REVOCO); caja(p, .5, 0, .2, .7, 0, .96, BL2, REVOCO); }),
    // Length, metres, metres.
    cornisa: () => pieza(p => { caja(p, 0, -.05, 1, .4, -.34, .16, BL2); caja(p, 0, -.12, 1, .6, -.18, .18, BL); })
};

/* ---------- Stalls, boats, carts ---------- */
export const COSAS = {
    puesto: k => pieza(p => { const c = pick(TELAS, k), W = 3.2; for (const x of [-1, 1]) for (const y of [-1, 1]) p.cyl(x * W * .46, y * .95, .05, .05, 0, y < 0 ? 2.5 : 3.05, 5, MAD2, { cap: false }); toldo(p, 0, .98, 3.2, W, 2.2, c, false); caja(p, 0, -.35, W * .9, 1, .5, .35, MAD, MADERA); for (let i = 0; i < 5; i++) { const x = -1.2 + i * .6; if ((i + k) % 2) cestaAlta(p, x, -.35, .85, pick(['#c9702f', '#8ea04a', '#d8b23c', '#a83f35', '#e0d2a8'], i + k)); else tinaja(p, x, -.3, .5, BARRO, .85); } tinaja(p, -1.9, .2, .9); cesta(p, 1.9, -.3, '#a8804a', '#8ea04a'); p.box(1, .6, .8, .6, 0, .6, MAD, { pat: MADERA }); }),
    carro: () => pieza(p => { caja(p, 0, 0, 1.5, 2.6, .75, .12, MAD, MADERA); for (const s of [-1, 1]) { caja(p, s * .75, 0, .06, 2.6, .85, .5, MAD, MADERA); p.push(s * .88, .1, 90); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832, b = a + .5236, P = (r, t) => [r * Math.cos(t), 0, .7 + r * Math.sin(t)]; p.face([P(.55, a), P(.7, a), P(.7, b), P(.55, b)], MAD2); if (i % 2) p.face([P(0, a), P(.6, a - .05), P(.6, a + .05)], MAD); } p.pop(); caja(p, s * .35, -2.3, .08, 2.2, .75, .08, MAD2); } for (let i = 0; i < 4; i++) p.dome((i % 2 - .5) * .7, (i >> 1) * .9 - .4, .42, .86, .55, '#c9b184', 7, 3); }),
    gondola: k => k ? COSAS.barca(1) : pieza(p => { const S = [[-1, .02, 1.5], [-.86, .3, .7], [-.4, .8, .34], [.15, .8, .32], [.7, .5, .5], [.95, .06, 1.1]], L = 10.8, B = .8, N = '#22201f'; for (let i = 0; i < 5; i++) { const [a, b, c] = S[i], [e, f, g] = S[i + 1]; for (const s of [-1, 1]) p.face([[a * L / 2, 0, -.3], [e * L / 2, 0, -.3], [e * L / 2, s * f * B, g], [a * L / 2, s * b * B, c]], N); p.face([[a * L / 2, -b * B * .9, c - .22], [e * L / 2, -f * B * .9, g - .22], [e * L / 2, f * B * .9, g - .22], [a * L / 2, b * B * .9, c - .22]], '#3a2f2a', MADERA); } caja(p, .4, 0, 1.1, 1, .2, .3, '#8c2f2a'); caja(p, -.25, 0, .15, 1, .2, .75, '#8c2f2a'); caja(p, 5.15, 0, .08, .1, .9, .9, '#c9ccd0'); p.cyl(-3.9, .1, .16, .2, .45, .8, 7, '#2a2c38'); p.cyl(-3.9, .1, .22, .17, 1.2, .62, 7, '#e8e4da'); p.dome(-3.9, .1, .13, 1.85, .22, '#c89a78', 7, 3); p.cyl(-3.9, .1, .26, .26, 2, .04, 8, '#d8c184'); p.face([[-3.9, .3, 1.5], [-3.84, .3, 1.5], [-2.3, 1.6, -.2], [-2.36, 1.6, -.2]], MAD); }),
    barca: k => pieza(p => { const L = 8.5, B = 1.25, S = [[-1, .02, 1.3], [-.8, .55, .85], [-.35, .95, .62], [.2, 1, .6], [.7, .7, .75], [1, .05, 1.2]]; for (let i = 0; i < 5; i++) { const [a, b, c] = S[i], [e, f, g] = S[i + 1]; for (const s of [-1, 1]) { p.face([[a * L / 2, 0, -.35], [e * L / 2, 0, -.35], [e * L / 2, s * f * B, g], [a * L / 2, s * b * B, c]], '#7b5836', MADERA, 1, [[0, 0], [1.6, 0], [1.6, 1], [0, 1]]); } p.face([[a * L / 2, -b * B * .9, .2], [e * L / 2, -f * B * .9, .2], [e * L / 2, f * B * .9, .2], [a * L / 2, b * B * .9, .2]], '#93704a', MADERA); } caja(p, -.8, 0, .3, 2, .55, .08, MAD); caja(p, 1.4, 0, .3, 1.8, .55, .08, MAD); if (k) { p.cyl(.3, 0, .09, .05, .1, 6.2, 6, MAD2); p.face([[.35, -2, 1.6], [.55, 2, 1.6], [.55, 1.7, 5.6], [.35, -1.7, 5.6]], '#eadfc4', TELA, 1, uvBox(4, 4)); caja(p, .35, 0, .1, 4, 5.55, .1, MAD2); } else tinaja(p, 0, 0, .8, BARRO, .2); }),
    mata: k => pieza(p => { for (let i = 0; i < 6; i++) { const a = i * 60 + k * 17, r = .12 + .05 * i; p.push(r * Math.cos(i * 2.4), r * Math.sin(i * 2.4), a); const h = .32 + .07 * (i % 3); p.face([[-.035, 0, 0], [.035, 0, 0], [.1, .07, h]], i % 2 ? '#ffffff' : '#dfe6c4', HOJA); p.face([[-.03, 0, 0], [.03, 0, 0], [-.08, -.07, h * .85]], '#eef0d8', HOJA); p.pop(); } }),
    piedra: k => pieza(p => bola(p, 0, 0, .05, .3, '#ffffff', k * 3))
};
function cestaAlta(p, x, y, z, f) { p.cyl(x, y, .2, .27, z, .24, 7, '#b48a4e', { top: f }); p.dome(x, y, .24, z + .22, .14, f, 7, 2); }

/* ---------- People. aLimb: what moves (1, -1 legs; 2, -2 arms) and what takes the colour of the clothes (1) or of the skin (2). ---------- */
export const TRAJES = {
    // `tipo`: 0 tunic to the knee, 1 long dress or robe, 2 bare chest and skirt.
    roma: { tipos: [0, 0, 1], telas: ['#efe7d3', '#e2d3b2', '#a8482f', '#c98f4d', '#6e7f8c', '#8a6a4c'], piel: ['#c98f66', '#b87d55', '#d9a67e', '#8a5a3c'], pelo: '#3a2a1e' },
    egipto: { tipos: [2, 2, 1], telas: ['#f4efe0', '#ece3cb', '#e8dcc0', '#d8c69c'], piel: ['#9a6440', '#85522f', '#aa7550', '#6f4428'], pelo: '#1c1613' },
    oriente: { tipos: [1, 1, 0], telas: ['#d9c39a', '#b56a45', '#8c4b3a', '#4f6a7c', '#c9a24a', '#e8dcc4'], piel: ['#b07a52', '#9c6842', '#c08c62'], pelo: '#231a15', gorro: '#efe4cc' },
    china: { tipos: [1, 1, 0], telas: ['#4a6078', '#7c8a92', '#3e4f5c', '#8a5a4a', '#b9a888', '#566b50'], piel: ['#d3a27a', '#c8946a', '#dcb08a'], pelo: '#191513', gorro: '#2b2b2e' },
    jemer: { tipos: [2, 2, 2], telas: ['#a8482f', '#d8a93c', '#7a3f5a', '#e9dfc6', '#4f6c5a'], piel: ['#9c6a44', '#865636', '#ab7a52'], pelo: '#15110f' },
    america: { tipos: [2, 2, 1], telas: ['#efe6d2', '#b8492f', '#3f7f86', '#d9a441', '#e2d6bb'], piel: ['#a8704a', '#96603c', '#b57e58'], pelo: '#14100e' },
    europa: { tipos: [0, 1, 0], telas: ['#7a5a3c', '#4f5f4a', '#8c3f35', '#3f5068', '#b39a6c', '#5d4a5c'], piel: ['#dcae8a', '#cf9d78', '#e6bd9c'], pelo: '#5a3f28' },
    africa: { tipos: [1, 0, 2], telas: ['#e9dfc6', '#3f5f8c', '#c98f2f', '#a8482f', '#f2ead6'], piel: ['#5f3c28', '#4e3020', '#714a32'], pelo: '#120e0c' }
};
export function persona(tipo = 0, gorro) {
    const p = new Pluma(), L = []; p.start(0, 0, 0, 0, [0, 0, 0, 0], 0); let mark = 0; const tag = (m, c) => { const n = p.p.length / 3; while (mark < n) { L.push(m, c); mark++; } };
    for (const s of [-1, 1]) { p.cyl(s * .1, 0, .055, .085, .06, .8, 7, '#ffffff', { cap: false }); tag(s, 2); p.box(s * .1, -.05, .1, .26, 0, .08, '#6b4a30'); tag(s, 0); }
    if (tipo === 1) { p.cyl(0, 0, .3, .19, .1, .9, 10, '#ffffff', { cap: false, ry: .8 }); p.cyl(0, 0, .19, .21, 1, .4, 10, '#ffffff', { cap: false, ry: .7 }); } else if (tipo === 2) { p.cyl(0, 0, .23, .17, .46, .5, 10, '#ffffff', { cap: false, ry: .8 }); } else { p.cyl(0, 0, .25, .18, .42, .58, 10, '#ffffff', { cap: false, ry: .8 }); p.cyl(0, 0, .18, .21, 1, .4, 10, '#ffffff', { cap: false, ry: .7 }); }
    tag(0, 1); if (tipo === 2) { p.cyl(0, 0, .15, .2, .95, .45, 10, '#ffffff', { cap: false, ry: .66 }); p.cyl(0, 0, .2, .07, 1.4, .1, 10, '#ffffff', { ry: .66 }); tag(0, 2); } else { p.cyl(0, 0, .21, .07, 1.4, .09, 10, '#ffffff', { ry: .7 }); tag(0, 1); }
    p.cyl(0, 0, .19, .19, .98, .06, 10, '#6b4a30', { cap: false, ry: .78 }); tag(0, 0);
    for (const s of [-1, 1]) { p.cyl(s * .25, 0, .045, .055, .84, .28, 6, '#ffffff', { cap: false }); p.box(s * .25, -.01, .07, .09, .74, .12, '#ffffff'); tag(s * 2, 2); p.cyl(s * .24, 0, .062, .07, 1.1, .32, 6, '#ffffff', { cap: false }); tag(s * 2, tipo === 2 ? 2 : 1); }
    p.cyl(0, 0, .055, .055, 1.45, .12, 7, '#ffffff', { cap: false }); p.dome(0, -.01, .105, 1.63, .13, '#ffffff', 9, 3); p.cyl(0, -.01, .07, .105, 1.52, .11, 9, '#ffffff', { cap: false }); p.box(0, -.11, .03, .04, 1.6, .05, '#ffffff'); tag(0, 2);
    if (gorro) { p.cyl(0, .01, .125, .12, 1.66, .07, 9, gorro, { cap: false }); p.dome(0, .01, .12, 1.73, .07, gorro, 9, 2); tag(0, 0); } else { p.dome(0, .018, .122, 1.64, .145, '#ffffff', 10, 3); p.cyl(0, .035, .085, .114, 1.53, .12, 10, '#ffffff', { cap: false }); tag(0, 3); }
    const g = p.geometry(); g.deleteAttribute('aLife'); g.deleteAttribute('aBase'); g.setAttribute('aLimb', new T.BufferAttribute(new Float32Array(L), 2)); return g;
}
export const ave = () => pieza(p => { p.face([[-.5, 0, 0], [.5, -.06, 0], [.5, .06, 0]], '#3a3835'); for (const s of [-1, 1]) p.face([[-.1, 0, 0], [.25, 0, 0], [0, s * .9, .25]], '#4a4844'); });
