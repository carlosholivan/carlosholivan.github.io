/* The cities in 3D of historia-ciudades.html: loads a city (js/historia-ciudad-<id>.js, format explained in -angkor.js),
   builds it once with js/historia-ciudad-formas.js and moves it through the years. Nothing is drawn while nothing changes. */
import * as T from './historia-three.js';
import { Pluma, FORMAS as FORMAS1, PIEZAS as PIEZAS1, muralla, AGUA } from './historia-ciudad-formas.js';
import { FORMAS2, PIEZAS2 } from './historia-ciudad-formas2.js';
const FORMAS = { ...FORMAS1, ...FORMAS2 }, PIEZAS = { ...PIEZAS1, ...PIEZAS2 };

const App = window.HistoriaApp, el = App.el, $ = id => document.getElementById(id), LISTA = window.CIUDADES_INDICE;
const CERT = [['Seguro', 'El edificio existe o se ha excavado, y su sitio y su tamaño se conocen.'], ['Probable', 'Se sabe que existió. Parte del sitio, de la altura o de la forma es una deducción.'], ['Hipótesis', 'Colocado para dar una idea. Así pudo ser, pero no hay prueba de este detalle.']];
const CERT_COLOR = ['#3f8f6b', '#d9a13b', '#8f7fc0'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = t => t * t * (3 - 2 * t);
const yearText = y => { y = Math.round(y); return y <= 0 ? (1 - y) + ' a. C.' : y < 1000 ? y + ' d. C.' : String(y); };
window.añoCiudad = yearText;
const url = f => new URL('../' + f, import.meta.url).href;

/* ---------- The shader: height by year, patterns on the walls, colours of certainty ---------- */
const uni = { uYear: { value: 0 }, uCert: { value: 0 }, uWarm: { value: 0 } };
const LIFE = `
uniform float uYear;
float hash2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float alive(vec4 l, vec2 at){
    float up = l.y > l.x ? smoothstep(l.x, l.y, uYear) : step(l.x, uYear);
    float down = smoothstep(l.z, l.z + 12.0, uYear);
    float left = l.w * (0.55 + 0.75 * hash2(floor(at / 7.0)));
    return up * mix(1.0, min(left, 1.0), down);
}`;
function vivo(mat, { inst = false, depth = false } = {}) {
    mat.onBeforeCompile = s => {
        Object.assign(s.uniforms, uni);
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
${LIFE}
attribute vec4 aLife; ${inst ? '' : 'attribute vec2 aBase;'} ${depth ? '' : 'attribute vec4 aUv; varying vec4 vPat; varying float vCert; varying float vFall;'}`)
            .replace('#include <begin_vertex>', `#include <begin_vertex>
${inst ? 'vec2 spot = vec2(instanceMatrix[3].x, instanceMatrix[3].z); float g = alive(aLife, spot); transformed.y *= g; if (g < .004) transformed *= 0.;'
        : 'float g = alive(aLife, position.xz); transformed.y = aBase.x + (transformed.y - aBase.x) * g; if (g < .004) transformed = vec3(0., -90000., 0.);'}
${depth ? '' : `vPat = aUv; vFall = smoothstep(aLife.z, aLife.z + 12.0, uYear); vCert = ${inst ? '2.' : 'aBase.y'};
${inst ? 'if (aUv.z > 8.5) { vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vPat = vec4((abs(normal.x) > .5 ? position.z * sc.z : position.x * sc.x) + 50., position.y * sc.y, 1., 3.4); }' : ''}`}`);
        if (!depth) s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform float uCert, uYear; varying vec4 vPat; varying float vCert; varying float vFall;
float hash1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 pared(vec3 c){
    float k = vPat.z, cell = max(vPat.w, .5), x = vPat.x, y = vPat.y;
    float fw = fwidth(x) + fwidth(y), near = 1. - smoothstep(cell * .25, cell * .7, fw);
    if (k < .5 || k > 6.5 && k < 7.5) return c;
    float u = fract(x / cell) - .5; float d = 0.;
    if (k < 1.5) { float v = fract(y / 3.3); d = step(abs(u), .16) * step(.35, v) * step(v, .78) * step(.6, y); return mix(c, c * .42, d * near + (1. - near) * .1); }
    if (k < 2.5) { float H = cell * 1.25, v = mod(y, H) / cell; if (y < 0.) return c; float r = .31; float in1 = step(abs(u), r) * step(v, .55) + step(length(vec2(u, v - .55)), r) * step(.55, v); return mix(c, c * .36, min(in1, 1.) * near + (1. - near) * .3); }
    if (k < 3.5) { float a = abs(u); float col = smoothstep(.3, .24, a); float round = .78 + .3 * sqrt(max(0., 1. - a * a * 11.)); vec3 hueco = c * .34; return mix(c * .66, mix(hueco, c * round, col), near); }
    if (k < 4.5) { float s = smoothstep(.2, .26, abs(u)); return c * mix(.93, mix(.84, 1.03, s), near); }
    if (k < 5.5) { float v = fract(y / 1.1), w = fract(x / 2.4 + floor(y / 1.1) * .5); float j = max(step(v, .07), step(w, .035)); float n2 = 1. - smoothstep(.15, .6, fw); return c * (.95 + .1 * hash1(floor(vec2(x / 2.4 + floor(y / 1.1) * .5, y / 1.1)))) * (1. - j * .22 * n2); }
    if (k < 8.5) { float v = fract(y / 4.2); float gold = step(abs(v - .06), .03) + step(length(vec2(u, v - .55) * vec2(1., 1.25)), .2); return mix(mix(c, vec3(.55, .48, .25), .08), mix(c * (.93 + .12 * hash1(floor(vec2(x, y) * 2.))), vec3(.78, .58, .22), min(gold, 1.)), near); }
    return c;
}`).replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb = pared(diffuseColor.rgb);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.35, .5, .15))) * vec3(1.1, 1., .82), .72) * .86, vFall);
if (uCert > .01 && !(vPat.z > 6.5 && vPat.z < 7.5)) { vec3 k = vCert < .5 ? vec3(.05, .27, .15) : vCert < 1.5 ? vec3(.69, .36, .045) : vec3(.27, .21, .53); diffuseColor.rgb = mix(diffuseColor.rgb, k * (.55 + dot(diffuseColor.rgb, vec3(.5))), uCert * .85); }`);
    };
    mat.customProgramCacheKey = () => 'vivo' + inst + depth;
    return mat;
}

/* ---------- The scene, shared by all the cities ---------- */
let R, scene, cam, ctl, sun, city = null, dirty = true, flying = null, shadowAt = null, running = false, lastError = '';
const SKY = '#dfe3dc';
function setup() {
    const canvas = $('cityCanvas');
    R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false;
    cam = new T.PerspectiveCamera(38, 1, 5, 60000);
    ctl = new OrbitLimits(cam, canvas);
    ctl.addEventListener('change', () => { dirty = true; });
    ctl.addEventListener('start', () => { flying = null; });
    new ResizeObserver(size).observe($('cityStage'));
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); message('El 3D se ha parado. Recarga la página.'); });
    tap(canvas);
}
class OrbitLimits extends T.OrbitControls {
    constructor(c, d) { super(c, d); this.enableDamping = !calm; this.dampingFactor = .09; this.maxPolarAngle = 1.53; this.screenSpacePanning = false; this.zoomToCursor = true; this.rotateSpeed = .7; }
}
function size() {
    const c = $('cityCanvas'), w = c.clientWidth, h = c.clientHeight;
    if (!w || !h || !R) return;
    R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 46 : 38; cam.updateProjectionMatrix(); dirty = true;
}
const world = (x, n, z = 0) => new T.Vector3(x, z, -n);

/* ---------- Build a city ---------- */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pairs = l => { const o = []; for (let i = 0; i < l.length; i += 2) o.push([l[i], l[i + 1]]); return o; };
function inside(p, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function toSeg(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); }
const boxOf = poly => poly.reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
const LL = d => (lon, lat) => [(lon - d.centro[0]) * d.escala[0], (lat - d.centro[1]) * d.escala[1]];

function ground(C, D) {
    // Height of the ground at a place. Under each monument the ground is made flat, so that it stands level.
    const r = D.relieve, [w, s, e, n] = r ? r.caja : C.caja, nx = r ? r.nx : 150, ny = r ? r.ny : Math.round(150 * (n - s) / (e - w)), H = new Float32Array(nx * ny);
    if (r) r.dm.forEach((v, i) => { H[i] = v / 10; });
    const X = i => w + (e - w) * i / (nx - 1), Y = j => n - (n - s) * j / (ny - 1);
    const at = (x, y) => { const a = clamp((x - w) / (e - w), 0, 1) * (nx - 1), b = clamp((n - y) / (n - s), 0, 1) * (ny - 1), i = Math.min(nx - 2, Math.floor(a)), j = Math.min(ny - 2, Math.floor(b)), u = a - i, v = b - j; return (H[j * nx + i] * (1 - u) + H[j * nx + i + 1] * u) * (1 - v) + (H[(j + 1) * nx + i] * (1 - u) + H[(j + 1) * nx + i + 1] * u) * v; };
    return { w, s, e, n, nx, ny, H, X, Y, at };
}
async function build(id) {
    const [mod, D] = await Promise.all([import(`./historia-ciudad-${id}.js`), fetch(url(`data/ciudad-${id}.json`)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })]);
    const C = mod.default, geo = LL(D), ll = C.puntos === 'metros' ? (x, y) => [x, y] : geo, G = ground(C, D), rnd = mulberry(C.semilla || 7), pen = new Pluma(), water = new Pluma(), solids = [];
    await new Promise(r => setTimeout(r, 20));
    const place = m => m.ll ? geo(...m.ll) : m.en;
    const forma = n => (D.formas[n] || []).map(rings => rings.map(pairs));
    const linea = v => typeof v === 'string' ? (D.lineas[v] || []).map(pairs) : [v.map(p => Math.abs(p[0]) < 180 && Math.abs(p[1]) < 90 && C.puntos !== 'metros' ? ll(...p) : p)];
    // Rivers go down into the ground.
    const aguas = (C.agua || []).map(a => ({ ...a, polys: a.forma ? forma(a.forma) : a.linea ? linea(a.linea).map(l => [ribbon(l, a.ancho)]) : [[a.poli, ...a.huecos || []].map(l => l.map(p => ll(...p)))] }));
    aguas.forEach(a => { a.boxes = a.polys.map(p => boxOf(p[0])); });
    const islands = (C.islas || []).flatMap(n => forma(n).map(p => p[0]));
    const wet = (x, y, pad = 0, year) => aguas.some(a => (year === undefined || year >= (a.de ?? -1e5) && year < (a.a ?? 1e5)) && a.polys.some((p, i) => { const b = a.boxes[i]; return x > b[0] - pad && x < b[2] + pad && y > b[1] - pad && y < b[3] + pad && (inside([x, y], p[0]) && !p.slice(1).some(h => inside([x, y], h)) || pad && p[0].some((q, k) => toSeg([x, y], q, p[0][(k + 1) % p[0].length]) < pad)); })) && !islands.some(p => inside([x, y], p));
    if (D.relieve) for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const x = G.X(i), y = G.Y(j); if (wet(x, y, 12)) G.H[j * G.nx + i] = C.rio - 7; else if (G.H[j * G.nx + i] < C.rio + 3) G.H[j * G.nx + i] = C.rio + 3; }
    const M = C.monumentos.map(m => {
        const at = place(m), [fw, fd] = m.planta || [30, 30], r = Math.hypot(fw, fd) / 2;
        let base = m.z !== undefined ? m.z : D.relieve ? G.at(...at) : 0;
        if (D.relieve && m.sube) base = Math.max(base, m.sube);
        if (D.relieve && !m.sinllano && m.planta) {
            const c = Math.cos(-(m.ang || 0) * Math.PI / 180), s = Math.sin(-(m.ang || 0) * Math.PI / 180), cw = (G.e - G.w) / (G.nx - 1);
            for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const dx = G.X(i) - at[0], dy = G.Y(j) - at[1]; if (Math.abs(dx) > r + 90 || Math.abs(dy) > r + 90) continue; const lx = Math.abs(dx * c - dy * s) - fw / 2, ly = Math.abs(dx * s + dy * c) - fd / 2, d = Math.hypot(Math.max(0, lx), Math.max(0, ly)), k = clamp(1 - (d - cw * .9) / (cw * 1.1), 0, 1), q = j * G.nx + i; if (k > 0 && G.H[q] > C.rio - 2) G.H[q] = mix(G.H[q], base - .3, k); }
        }
        return { ...m, at, r, base, life: [m.de, m.fin ?? m.de + 4, m.a ?? 1e5, m.ruina ?? .25], alto: m.alto || 20 };
    });
    for (const m of M) {
        if (m.tipo) {
            const args = { ...(m.con || {}) };
            if (args.pts) { const P = linea(args.pts); args.pts = null; for (const pts of P) { pen.start(0, 0, 0, m.z ?? 0, m.life, m.cert ?? 0); (m.tipo === 'muralla' ? muralla : FORMAS[m.tipo])(pen, { ...args, pts, suelo: (x, y) => pen.base = G.at(x, y) }); } }
            else { pen.start(m.at[0], m.at[1], m.ang || 0, m.base, m.life, m.cert ?? 0); if (!FORMAS[m.tipo]) throw new Error('no shape ' + m.tipo); FORMAS[m.tipo](pen, { ...args, suelo: (x, y) => 0 }); }
        }
        if (m.planta) solids.push(m);
    }
    // Streets
    const roads = [];
    (C.calles || []).forEach(k => linea(k.linea).forEach(l => {
        for (let i = 0; i < l.length - 1; i++) roads.push({ a: l[i], b: l[i + 1], w: k.ancho || 8, k });
        pen.start(0, 0, 0, 0, [k.de ?? C.desde, (k.de ?? C.desde) + 5, k.a ?? 1e5, 0], k.cert ?? 1);
        for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = D.relieve ? Math.ceil(L / 25) : 1, nx = -(b[1] - a[1]) / L * (k.ancho || 8) / 2, ny = (b[0] - a[0]) / L * (k.ancho || 8) / 2; for (let j = 0; j < n; j++) { const p = f => [mix(a[0], b[0], f), mix(a[1], b[1], f)], p0 = p(j / n), p1 = p((j + 1) / n); if (wet(...p0) || wet(...p1)) continue; const h = (x, y) => G.at(x, y) + (D.relieve ? .7 : .22); pen.face([[p0[0] - nx, p0[1] - ny, h(p0[0] - nx, p0[1] - ny)], [p1[0] - nx, p1[1] - ny, h(p1[0] - nx, p1[1] - ny)], [p1[0] + nx, p1[1] + ny, h(p1[0] + nx, p1[1] + ny)], [p0[0] + nx, p0[1] + ny, h(p0[0] + nx, p0[1] + ny)]], k.color || '#d3c19c'); } }
    }));
    aguas.forEach(a => a.polys.forEach(p => { water.start(0, 0, 0, (a.z ?? (D.relieve ? C.rio : .3)) - 4, [a.de ?? -1e5, (a.de ?? -1e5) + 5, a.a ?? 1e5, 0], a.cert ?? 0); water.lid(p[0], 4, a.color || '#6d98a0', AGUA, p.slice(1)); }));
    await new Promise(r => setTimeout(r, 10));

    const group = new T.Scene(), disposables = [];
    group.background = new T.Color(SKY); group.fog = new T.Fog(SKY, 1, 2);
    const mat = vivo(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })), dep = vivo(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }), { depth: true });
    const add = (geo, cast) => { const m = new T.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; m.customDepthMaterial = dep; m.frustumCulled = false; group.add(m); disposables.push(geo); return m; };
    let tris = pen.i.length / 3;
    add(pen.geometry(), true); if (water.i.length) add(water.geometry(), false);

    /* Ground */
    const gm = groundMesh(C, G, D, wet); gm.receiveShadow = true; group.add(gm); disposables.push(gm.geometry, gm.material);

    /* Houses and trees */
    const made = houses(C, G, D, { ll, linea, roads, solids, wet, rnd, aguas });
    const imat = vivo(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), { inst: true }), idep = vivo(new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide }), { inst: true, depth: true });
    disposables.push(mat, dep, imat, idep);
    const m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), col = new T.Color();
    for (const [kind, list] of Object.entries(made.sets)) {
        if (!list.length) continue;
        const geo = PIEZAS[kind](), mesh = new T.InstancedMesh(geo, imat, list.length), life = new Float32Array(list.length * 4);
        list.forEach((h, i) => { m4.compose(new T.Vector3(h.x, h.z, -h.y), q.setFromAxisAngle(up, h.ang), new T.Vector3(h.w, h.h, h.d)); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.set(h.c)); life.set([h.de, h.de + 6, h.a, h.ruina || 0], i * 4); });
        geo.setAttribute('aLife', new T.InstancedBufferAttribute(life, 4));
        mesh.castShadow = mesh.receiveShadow = true; mesh.customDepthMaterial = idep; mesh.frustumCulled = false; group.add(mesh); disposables.push(geo); tris += geo.index.count / 3 * list.length;
    }
    group.add(new T.HemisphereLight('#f4f1e6', '#a99a78', 1.75));
    const light = new T.DirectionalLight('#fff0d2', 2.6); light.castShadow = true; light.shadow.mapSize.set(2048, 2048); light.shadow.bias = -.0012; light.shadow.normalBias = .6; group.add(light, light.target);
    return { id, C, D, G, M, group, light, gm, tris, count: made.n, dispose() { disposables.forEach(d => d.dispose()); light.dispose(); group.children.forEach(c => c.isInstancedMesh && c.dispose()); } };
}
function ribbon(l, w) { const L = [], Rr = []; l.forEach((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2; L.push([p[0] + nx, p[1] + ny]); Rr.unshift([p[0] - nx, p[1] - ny]); }); return L.concat(Rr); }

// How full of houses a place is in a year, from 0 to 1.
function density(b, y) { const t = b.llena; if (y < t[0][0]) return 0; for (let i = 0; i < t.length - 1; i++) if (y < t[i + 1][0]) return mix(t[i][1], t[i + 1][1], (y - t[i][0]) / (t[i + 1][0] - t[i][0])); return t[t.length - 1][1]; }
function groundMesh(C, G, D, wet) {
    const g = new T.BufferGeometry(), N = G.nx * G.ny, P = new Float32Array(N * 3), K = new Float32Array(N * 3), F = new Float32Array(N), idx = [], big = Math.max(G.e - G.w, G.n - G.s);
    for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const q = j * G.nx + i; P.set([G.X(i), G.H[q] + (D.relieve ? 0 : 0), -G.Y(j)], q * 3); if (i && j) { const a = q - G.nx - 1, b = q - G.nx, c = q - 1; idx.push(a, c, b, b, c, q); } }
    // A wide skirt so that the plain goes on to the horizon.
    const S = [], k0 = N, far = big * 2.2, cx = (G.w + G.e) / 2, cy = (G.n + G.s) / 2, edge = []; for (let i = 0; i < G.nx; i++) edge.push(i); for (let j = 1; j < G.ny; j++) edge.push(j * G.nx + G.nx - 1); for (let i = G.nx - 2; i >= 0; i--) edge.push((G.ny - 1) * G.nx + i); for (let j = G.ny - 2; j > 0; j--) edge.push(j * G.nx);
    edge.forEach(q => { const x = P[q * 3] - cx, z = P[q * 3 + 2] + cy, l = Math.max(Math.abs(x), Math.abs(z)); S.push(cx + x / l * far, D.relieve ? C.borde ?? C.rio + 12 : 0, -cy + z / l * far); });
    const all = new Float32Array(N * 3 + S.length); all.set(P); all.set(S, N * 3); edge.forEach((q, i) => { const j = (i + 1) % edge.length; idx.push(q, edge[j], k0 + i, edge[j], k0 + j, k0 + i); });
    const colors = new Float32Array(all.length), field = new Float32Array(all.length / 3).fill(1);
    g.setAttribute('position', new T.BufferAttribute(all, 3)); g.setAttribute('color', new T.BufferAttribute(colors, 3)); g.setAttribute('aField', new T.BufferAttribute(field, 1)); g.setIndex(idx); g.computeVertexNormals();
    const nor = g.attributes.normal; for (let i = 0; i < nor.count; i++) if (nor.getY(i) < 0) nor.setXYZ(i, -nor.getX(i), -nor.getY(i), -nor.getZ(i));
    const campo = C.campo || {}, mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, polygonOffset: !D.relieve, polygonOffsetFactor: 1, polygonOffsetUnits: 60 });
    mat.onBeforeCompile = s => {
        s.uniforms.uCell = { value: new T.Vector2(...(campo.celda || [90, 55])) }; s.uniforms.uA = { value: new T.Color(campo.a || '#a9ad68') }; s.uniforms.uB = { value: new T.Color(campo.b || '#c2b878') }; s.uniforms.uAmt = { value: campo.fuerza ?? 1 };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aField; varying float vField; varying vec2 vXZ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvField = aField; vXZ = position.xz;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform vec2 uCell; uniform vec3 uA, uB; uniform float uAmt; varying float vField; varying vec2 vXZ;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace('#include <color_fragment>', `#include <color_fragment>
float row = floor(vXZ.y / uCell.y); vec2 q = vec2(vXZ.x / uCell.x + h2(vec2(row, 3.)) * 7., vXZ.y / uCell.y); vec2 c = floor(q), f = fract(q);
float fw = fwidth(q.x) + fwidth(q.y), near = 1. - smoothstep(.25, .9, fw); float r = h2(c);
vec3 plot = mix(uA, uB, r) * (.94 + .12 * h2(c + 9.)); vec2 e = min(f, 1. - f) * uCell; float line = 1. - step(1.6, min(e.x, e.y));
plot = mix(mix(uA, uB, .5), plot * (1. - .22 * line), near);
diffuseColor.rgb = mix(diffuseColor.rgb, plot, vField * uAmt); diffuseColor.rgb *= .97 + .06 * h2(floor(vXZ / 3.));`);
    };
    const mesh = new T.Mesh(g, mat); mesh.frustumCulled = false;
    const zones = (C.barrios || []).map(b => ({ b, poly: C.puntos === 'metros' ? b.zona : b.zona.map(p => LL(D)(...p)) })).map(z => ({ ...z, box: boxOf(z.poly) })), near = zones.map(z => { const l = []; for (let q = 0; q < N; q++) { const x = P[q * 3], y = -P[q * 3 + 2]; if (x > z.box[0] && x < z.box[2] && y > z.box[1] && y < z.box[3] && inside([x, y], z.poly)) l.push(q); } return l; });
    const tone = new T.Color(C.suelo || '#cdb98d'), hill = new T.Color(C.monte || '#a9a46c');
    // Desert: a share from 0 to 1 by place, height and year, with darker rock on the steep slopes.
    const dry = C.desierto && new Float32Array(all.length / 3), rock = new Float32Array(all.length / 3);
    mesh.paint = year => {
        if (dry) for (let q = 0; q < dry.length; q++) { dry[q] = clamp(C.desierto(all[q * 3], -all[q * 3 + 2], all[q * 3 + 1], year), 0, 1); rock[q] = D.relieve ? dry[q] * clamp((.985 - nor.getY(q)) / .2, 0, 1) : 0; }
        const town = new Float32Array(N); near.forEach((l, i) => { const d = Math.min(1, density(zones[i].b, year) * 1.6) * (zones[i].b.suelo ?? 1); if (d > 0) l.forEach(q => { town[q] = Math.max(town[q], d); }); });
        for (let q = 0; q < colors.length / 3; q++) { const t = Math.max(q < N ? town[q] : 0, dry ? dry[q] : 0); colors[q * 3] = mix(hill.r, tone.r, t); colors[q * 3 + 1] = mix(hill.g, tone.g, t); colors[q * 3 + 2] = mix(hill.b, tone.b, t); field[q] = 1 - t; if (rock[q]) { colors[q * 3] *= 1 - .24 * rock[q]; colors[q * 3 + 1] *= 1 - .32 * rock[q]; colors[q * 3 + 2] *= 1 - .4 * rock[q]; } }
        g.attributes.color.needsUpdate = g.attributes.aField.needsUpdate = true;
    };
    return mesh;
}

/* Houses follow the nearest street, or a grid; they give way to the monuments and to the water. */
function houses(C, G, D, { ll, linea, roads, solids, wet, rnd, aguas }) {
    const sets = {}, small = innerWidth < 800 || navigator.hardwareConcurrency < 5, share = small ? .7 : 1; let n = 0;
    const sol = solids.filter(m => m.planta).map(m => ({ m, c: Math.cos((m.ang || 0) * Math.PI / 180), s: Math.sin((m.ang || 0) * Math.PI / 180) }));
    function lives(b, x, y, pad) {
        // The stretches of years in which a house stands here: a town can be emptied and built again.
        const u = rnd(), t = b.llena, out = []; let de = null;
        for (let i = 0; i < t.length; i++) { const v = t[i][1], p = i ? t[i - 1] : [t[0][0] - 1, 0]; if (de === null && v > u) de = p[1] === v ? p[0] : mix(p[0], t[i][0], clamp((u - p[1]) / (v - p[1]), 0, 1)); else if (de !== null && v <= u) { out.push([de, mix(p[0], t[i][0], clamp((p[1] - u) / (p[1] - v || 1), 0, 1))]); de = null; } }
        if (de !== null) out.push([de, 1e5]);
        const near = out.length ? sol.filter(({ m, c, s }) => { const dx = x - m.at[0], dy = y - m.at[1]; if (Math.abs(dx) > m.r + pad || Math.abs(dy) > m.r + pad || m.dentro && b.dentro === m.id) return false; const lx = Math.abs(dx * c + dy * s), ly = Math.abs(-dx * s + dy * c); return lx < m.planta[0] / 2 + pad && ly < m.planta[1] / 2 + pad && !(m.hueco && lx < m.hueco[0] / 2 - pad && ly < m.hueco[1] / 2 - pad); }) : [];
        return out.map(([d, a]) => {
            for (const { m } of near) { if (m.de > d + 1) a = Math.min(a, m.de); else if ((m.a ?? 1e5) > 9e4 || !m.libera) return null; else if (m.a < a) d = Math.max(d, m.a + 20); else return null; }
            return a - d > 5 && !wet(x, y, pad, d + 1) && !wet(x, y, pad, Math.min(a - 1, 2027)) ? [d, a] : null;
        }).filter(Boolean);
    }
    const put = (kind, h) => { (sets[kind] = sets[kind] || []).push(h); n++; };
    (C.barrios || []).filter(b => b.pieza).forEach(b => {
        const Z = b.zona.map(p => ll(...p)), [x0, y0, x1, y1] = boxOf(Z), sep = b.paso, [w, d, h] = b.casa, colors = b.colores || ['#e6d3ae', '#dcc39a', '#e9dcc0', '#d2b68c'];
        const lane = b.manzana || [5, 2], alley = b.calleja ?? sep * .45;
        const try1 = (x, y, ang) => { if (!inside([x, y], Z) || rnd() > share) return; for (const l of lives(b, x, y, sep * .42)) { const k = .82 + rnd() * .36; put(b.pieza, { x, y, z: G.at(x, y), ang: ang + (rnd() < .5 ? Math.PI / 2 : 0) * (Math.abs(w - d) < 2), w: w * (.85 + rnd() * .25), d: d * (.85 + rnd() * .25), h: h * (b.varia ? .55 + rnd() * b.varia : k), de: l[0], a: l[1], ruina: b.ruina, c: colors[Math.floor(rnd() * colors.length)] }); } };
        if (b.modo === 'calles') {
            const near = roads.filter(r => toSeg([(x0 + x1) / 2, (y0 + y1) / 2], r.a, r.b) < Math.hypot(x1 - x0, y1 - y0) / 2 + 400), reach = b.alcance || 260;
            near.forEach(r => {
                const L = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]), ux = (r.b[0] - r.a[0]) / L, uy = (r.b[1] - r.a[1]) / L, rows = Math.floor(reach / sep);
                for (const side of [-1, 1]) for (let j = 0; j < rows; j++) { const off = r.w / 2 + sep * (j + .55) + Math.floor(j / lane[1]) * alley; for (let i = 0; ; i++) { const t = sep * (i + .5) + Math.floor(i / lane[0]) * alley; if (t > L) break; const x = r.a[0] + ux * t - uy * off * side, y = r.a[1] + uy * t + ux * off * side; if (x < x0 || x > x1 || y < y0 || y > y1) continue; let ok = true; for (const o of near) if (o !== r) { const q = toSeg([x, y], o.a, o.b); if (q < off - .5 || q < o.w / 2 + sep * .5) { ok = false; break; } } if (ok) try1(x, y, Math.atan2(uy, ux)); } }
            });
        } else {
            const a = (b.ang || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, Rr = Math.hypot(x1 - x0, y1 - y0) / 2, j0 = b.modo === 'suelto' ? sep * .45 : 0;
            const N = Math.ceil(Rr / sep); for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { const u = i * sep + Math.floor(i / lane[0]) * alley + (rnd() - .5) * 2 * j0, v = j * sep + Math.floor(j / lane[1]) * alley + (rnd() - .5) * 2 * j0; try1(cx + u * c - v * s, cy + u * s + v * c, a + (j0 ? rnd() * 6 : 0)); }
        }
    });
    (C.arboles || []).forEach(t => {
        const Z = t.zona.map(p => ll(...p)), [x0, y0, x1, y1] = boxOf(Z), N = Math.round(t.n * share), lle = { llena: t.llena || [[-1e5, 1]], dentro: t.dentro };
        for (let i = 0, k = 0; i < N * 6 && k < N; i++) { const x = mix(x0, x1, rnd()), y = mix(y0, y1, rnd()); if (!inside([x, y], Z) || roads.some(r => toSeg([x, y], r.a, r.b) < r.w / 2 + 3)) continue; k++; const l = lives(lle, x, y, 6)[0]; if (!l) continue; const H = t.alto * (.7 + rnd() * .6), W = H * (t.ancho || .9); put(t.pieza, { x, y, z: G.at(x, y), ang: rnd() * 6, w: W, d: W, h: H, de: l[0], a: l[1], c: ['#ffffff', '#eef2dc', '#dfe8cf'][k % 3] }); }
    });
    return { sets, n };
}

/* ---------- Camera ---------- */
function pose(v) {
    const at = v.ll ? LL(city.D)(...v.ll) : v.en, az = v.az * Math.PI / 180, e = v.el * Math.PI / 180, narrow = cam.aspect < 1 ? Math.min(1.5, .55 / cam.aspect + .5) : 1, d = v.dist * (v.fijo ? 1 : narrow);
    const g = city.G.at(...at) + (v.z || 0), t = world(at[0], at[1], g);
    return { t, p: new T.Vector3(t.x + d * Math.cos(e) * Math.sin(az), t.y + d * Math.sin(e), t.z + d * Math.cos(e) * Math.cos(az)) };   // az 0: looking north, from the south
}
function fly(v, sec = 1.8) {
    const q = pose(v); if (calm || sec <= 0) { ctl.target.copy(q.t); cam.position.copy(q.p); flying = null; dirty = true; ctl.update(); return; }
    flying = { from: { t: ctl.target.clone(), p: cam.position.clone() }, to: q, at: performance.now(), ms: sec * 1000 };
}
function lens() {
    const d = cam.position.distanceTo(ctl.target); cam.near = clamp(d * .012, .6, 200); cam.far = Math.max(22000, d * 6); cam.updateProjectionMatrix();
    city.group.fog.near = Math.max(1600, d * 1.9); city.group.fog.far = Math.max(city.C.niebla || 9000, d * 5.2);
    const g = city.G.at(cam.position.x, -cam.position.z) + 1.7; if (cam.position.y < g) cam.position.y = g;
}
function shade() {
    const t = ctl.target, d = cam.position.distanceTo(t), r = clamp(d * .85, 90, 5200), key = [Math.round(t.x / r * 6), Math.round(t.z / r * 6), Math.round(Math.log2(r) * 3), Math.round(uni.uYear.value * 2)].join();
    if (key === shadowAt) return; shadowAt = key;
    const l = city.light, c = l.shadow.camera, dir = new T.Vector3(-.62, .78, .5).normalize();
    l.target.position.copy(t); l.position.copy(t).addScaledVector(dir, r * 2.4); l.target.updateMatrixWorld(); l.updateMatrixWorld();
    c.left = c.bottom = -r; c.right = c.top = r; c.near = r * .2; c.far = r * 4.6; c.updateProjectionMatrix(); l.shadow.normalBias = r * .0011; R.shadowMap.needsUpdate = true;
}

/* ---------- Years and phases ---------- */
let pos = 0, playing = null, phase = -1, speed = 1, certOn = false, labels = [], picked = null;
function yearAt(p) { const F = city.C.fases, i = clamp(Math.floor(p), 0, F.length - 2); return mix(F[i].año, F[i + 1].año, clamp(p - i, 0, 1)); }
function setPos(p, move) {
    const F = city.C.fases; pos = clamp(p, 0, F.length - 1); const y = yearAt(pos); uni.uYear.value = y; dirty = true;
    $('cityYear').textContent = yearText(y); $('cityScrub').value = pos / (F.length - 1) * 1000; $('cityScrub').style.setProperty('--done', pos / (F.length - 1) * 100 + '%'); $('cityScrub').setAttribute('aria-valuetext', yearText(y));
    const near = Math.round(pos); if (near !== phase) openPhase(near, move);
    document.querySelectorAll('#citySegments i').forEach((n, i) => { n.style.width = clamp(pos - i + 1, 0, 1) * 100 + '%'; });
}
function openPhase(i, move) {
    phase = i; const f = city.C.fases[i], list = $('cityPhases'); city.gm.paint(f.año); shadowAt = null;
    $('cityPhaseTitle').textContent = f.titulo; $('cityCaption').textContent = f.texto; $('cityStep').textContent = i + 1 + ' de ' + city.C.fases.length;
    Array.from(list.children).forEach((li, k) => { const b = li.firstChild; if (k === i) { b.setAttribute('aria-current', 'true'); list.scrollTo({ left: li.offsetLeft - list.clientWidth / 2 + li.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } else b.removeAttribute('aria-current'); });
    const read = $('cityRead'); read.textContent = ''; if (f.gente) { const p = el('p', 'people-line'); p.appendChild(el('strong', '', 'Habitantes: ')); p.appendChild(document.createTextNode(f.gente)); read.appendChild(p); } f.lee.split('\n').forEach(t => read.appendChild(el('p', '', t)));
    monumentRows(); if (move !== false && f.vista) fly(f.vista, 2.4);
    history.replaceState(null, '', '#' + city.id + '-' + (i + 1));
    document.title = city.C.nombre + ', ' + yearText(f.año) + ' | Ciudades en 3D';
}
function play(on) {
    if (!on) { playing = null; $('cityPlay').classList.remove('on'); $('cityPlay').setAttribute('aria-label', 'Reproducir'); return; }
    const last = city.C.fases.length - 1; if (on && pos >= last - .001) { setPos(0); }
    playing = { from: pos, at: performance.now(), hold: 0 }; $('cityPlay').classList.add('on'); $('cityPlay').setAttribute('aria-label', 'Pausa');
}
function goPhase(i, move = true) { play(false); i = clamp(i, 0, city.C.fases.length - 1); phase = -1; animTo(i, move); }
let anim = null;
function animTo(i, move) { if (calm || Math.abs(i - pos) < .01) { setPos(i, move); return; } openPhase(i, move); anim = { from: pos, to: i, at: performance.now() }; }

function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    if (!city || document.hidden) return;
    if (anim) { const t = clamp((now - anim.at) / 1800, 0, 1), p = mix(anim.from, anim.to, smooth(t)), keep = phase; phase = Math.round(p); setPos(p, false); phase = keep; if (t === 1) anim = null; }
    else if (playing) { const run = 7500 / speed, rest = 5200 / speed, t = now - playing.at; const i = Math.floor(playing.from + 1e-6), start = playing.from; if (playing.hold) { if (now > playing.hold) { if (pos >= city.C.fases.length - 1) play(false); else playing = { from: pos, at: now, hold: 0 }; } } else { const to = Math.min(i + 1, city.C.fases.length - 1), p = mix(start, to, clamp(t / (run * (to - start) || 1), 0, 1)); setPos(p); if (p >= to) playing.hold = now + rest; } }
    if (flying) { const t = clamp((now - flying.at) / flying.ms, 0, 1), k = smooth(t); ctl.target.lerpVectors(flying.from.t, flying.to.t, k); const a = flying.from.p.clone().sub(flying.from.t), b = flying.to.p.clone().sub(flying.to.t), r = Math.exp(mix(Math.log(a.length()), Math.log(b.length()), k)); const s = new T.Vector3().lerpVectors(a.normalize(), b.normalize(), k).normalize().multiplyScalar(r); cam.position.copy(ctl.target).add(s); cam.lookAt(ctl.target); dirty = true; if (t === 1) flying = null; }
    else if (ctl.update()) dirty = true;
    const c = certOn ? 1 : 0; if (Math.abs(uni.uCert.value - c) > .004) { uni.uCert.value = calm ? c : mix(uni.uCert.value, c, .16); dirty = true; }
    if (dirty) { dirty = false; lens(); shade(); R.render(city.group, cam); tags(); }
}

/* ---------- Names over the monuments, and touching them ---------- */
const alive = (m, y) => y >= m.de && y < (m.a ?? 1e5);
function tags() {
    const y = uni.uYear.value, w = $('cityCanvas').clientWidth, h = $('cityCanvas').clientHeight, used = [], v = new T.Vector3(), top = 96, show = !$('cityNames').hidden;
    const order = labels.map(l => { const m = l.m; v.set(m.at[0], m.base + m.alto, -m.at[1]); const d = v.distanceTo(cam.position); v.project(cam); return { ...l, x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, ok: show && v.z < 1 && (alive(m, y) || m.ruina > 0 && y > m.de && !m.calla), d, score: (m.peso || 1) * 1000 + m.r * 900 / d * 4 - (m === picked ? 1e6 : 0) * -1 }; }).sort((a, b) => b.score - a.score);
    let n = 0; const max = w < 600 ? 7 : 13;
    for (const l of order) {
        const s = l.w; let ok = l.ok && n < max && l.x > s / 2 && l.x < w - s / 2 && l.y > top && l.y < h - 60 && (l.m.r / l.d > .006 || l.m.peso >= 3 || l.m === picked);
        if (ok) for (const u of used) if (Math.abs(u.x - l.x) < (u.w + s) / 2 + 6 && Math.abs(u.y - l.y) < 30) { ok = false; break; }
        l.node.style.display = ok ? '' : 'none'; if (ok) { n++; used.push(l); l.node.style.transform = `translate(${l.x - s / 2}px, ${l.y - 30}px)`; }
    }
}
function makeTags() {
    const box = $('cityNames'); box.textContent = '';
    labels = city.M.filter(m => m.nombre && !m.mudo).map(m => { const b = el('button', 'tag', m.corto || m.nombre); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => openCard(m)); box.appendChild(b); return { m, node: b, w: b.offsetWidth || 90 }; });
}
function tap(canvas) {
    let down = null; canvas.addEventListener('pointerdown', e => { down = e.isPrimary ? [e.clientX, e.clientY, performance.now()] : null; });
    canvas.addEventListener('pointerup', e => {
        if (!down || !city || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 500) return;
        const r = canvas.getBoundingClientRect(), ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
        const y = uni.uYear.value; let best = null, at = 1e9; const hit = new T.Vector3();
        for (const m of city.M) { if (!m.nombre || !m.planta || !(alive(m, y) || y > m.de && m.ruina > 0)) continue; const a = (m.ang || 0) * Math.PI / 180, o = ray.ray.clone(); o.origin.sub(world(m.at[0], m.at[1], m.base)).applyAxisAngle(new T.Vector3(0, 1, 0), -a); o.direction.applyAxisAngle(new T.Vector3(0, 1, 0), -a); const b = new T.Box3(new T.Vector3(-m.planta[0] / 2, -3, -m.planta[1] / 2), new T.Vector3(m.planta[0] / 2, m.alto, m.planta[1] / 2)); if (o.intersectBox(b, hit)) { const d = hit.distanceTo(o.origin) + m.r * .8; if (d < at) { at = d; best = m; } } }
        if (best) openCard(best);
    });
}
const era = m => { const a = m.fecha; if (a) return a; const f = m.fin ?? m.de; return yearText(m.de) + (f > m.de + 4 ? ' a ' + yearText(f) : ''); };
function openCard(m) {
    picked = m; play(false);
    const see = m.vista || { en: m.at, dist: Math.max(70, m.r * 3.1 + m.alto), az: (m.ang || 0) * -1 + 28, el: 24, z: m.alto * .3 };
    App.sheet(box => {
        const top = el('div', 'who'), names = el('div'), h = el('h2', '', m.nombre); h.tabIndex = -1; names.appendChild(h); names.appendChild(el('p', 'small', era(m))); top.appendChild(names); box.appendChild(top);
        const t = el('div', 'fact'); m.texto.split('\n').forEach(x => t.appendChild(el('p', '', x))); box.appendChild(t);
        const c = el('div', 'fact left'), k = el('h3', 'sure-' + (m.cert ?? 0), CERT[m.cert ?? 0][0]); c.appendChild(k); c.appendChild(el('p', '', m.seguro || CERT[m.cert ?? 0][1])); box.appendChild(c);
        if (m.medidas) { const q = el('div', 'fact left'); q.appendChild(el('h3', '', 'Medidas')); q.appendChild(el('p', '', m.medidas)); box.appendChild(q); }
        const b = el('button', 'btn wide', 'Acercarse'); b.type = 'button'; b.addEventListener('click', () => { App.shut(); if (!alive(m, uni.uYear.value)) { const F = city.C.fases, i = F.findIndex(f => f.año >= (m.fin ?? m.de) && f.año < (m.a ?? 1e5)); if (i >= 0) { phase = -1; animTo(i, false); } } fly(see, 2); $('cityStage').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }); box.appendChild(b);
        if (m.calle) { const s = el('button', 'btn soft wide', 'Verlo desde el suelo'); s.type = 'button'; s.addEventListener('click', () => { App.shut(); fly({ ...m.calle, fijo: true }, 2.4); $('cityStage').scrollIntoView({ block: 'start' }); }); box.appendChild(s); }
        if (m.fuentes) { const p = el('p', 'small from', 'Fuentes: '); m.fuentes.forEach((f, i) => { if (i) p.appendChild(document.createTextNode(' · ')); p.appendChild(source(f)); }); box.appendChild(p); }
    });
}
function source(f) { const a = el('a', '', Array.isArray(f) ? f[0] : f); a.href = Array.isArray(f) ? f[1] : 'https://en.wikipedia.org/wiki/' + encodeURIComponent(f.replace(/ /g, '_')); a.target = '_blank'; a.rel = 'noopener'; return a; }
function monumentRows() {
    const box = $('cityList'), y = city.C.fases[phase].año; box.textContent = '';
    const groups = [['En pie en ' + yearText(y), m => alive(m, y)], ['En ruinas o desaparecidos', m => y >= (m.a ?? 1e5)], ['Todavía no existen', m => y < m.de]];
    groups.forEach(([t, f]) => { const l = city.M.filter(m => m.nombre && f(m)); if (!l.length) return; box.appendChild(el('h3', 'rows-title', t)); const rows = el('div', 'rows'); l.sort((a, b) => a.de - b.de).forEach(m => { const b = el('button', 'row'), x = el('span', 'row-text'), d = el('span', 'sure-dot sure-' + (m.cert ?? 0)); d.title = CERT[m.cert ?? 0][0]; b.type = 'button'; b.appendChild(d); x.appendChild(el('strong', '', m.nombre)); x.appendChild(el('span', 'small', era(m) + ' · ' + CERT[m.cert ?? 0][0].toLowerCase())); b.appendChild(x); b.appendChild(App.icon('next')); b.addEventListener('click', () => openCard(m)); rows.appendChild(b); }); box.appendChild(rows); });
}
function docs() {
    const box = $('cityDocs'), C = city.C; box.textContent = '';
    const key = el('ul', 'key'); CERT.forEach((c, i) => { const li = el('li'), t = el('span'); li.appendChild(el('span', 'sure-dot sure-' + i)); t.appendChild(el('strong', '', c[0] + '. ')); t.appendChild(document.createTextNode(c[1])); li.appendChild(t); key.appendChild(li); }); box.appendChild(key);
    C.documento.forEach(([h, t]) => { box.appendChild(el('h3', '', h)); t.split('\n').forEach(x => box.appendChild(el('p', '', x))); });
    box.appendChild(el('h3', '', 'Fuentes')); const ul = el('ul', 'sources'); C.fuentes.forEach(f => { const li = el('li'); li.appendChild(source(f)); if (f[2] && Array.isArray(f)) li.appendChild(document.createTextNode('. ' + f[2])); ul.appendChild(li); }); box.appendChild(ul);
    const p = el('p', 'small'); p.append('Contornos de ríos, fosos y murallas: © colaboradores de ', source(['OpenStreetMap', 'https://www.openstreetmap.org/copyright']), ', a través de ', source(['Overture Maps', 'https://overturemaps.org']), ', licencia ', source(['ODbL', 'https://opendatacommons.org/licenses/odbl/']), C.relieve ? '. Relieve: ' : '.'); if (C.relieve) p.append(source(['Terrain Tiles', 'https://registry.opendata.aws/terrain-tiles/']), ', actual.'); box.appendChild(p);
}
function message(t) { $('cityMessage').textContent = t || ''; $('cityMessage').hidden = !t; }

/* ---------- Open, close ---------- */
let wanted = null;
async function open(id, i) {
    const e = LISTA.find(c => c.id === id); wanted = id; $('cityTitle').textContent = e.nombre;
    if (city && city.id === id) { if (i !== phase && i !== undefined) goPhase(i); start(); return; }
    play(false); anim = flying = null; message('Construyendo la ciudad…'); $('cityStage').classList.add('loading');
    try {
        if (!R) setup();
        if (city) { city.dispose(); city = null; }
        const c = await build(id); if (wanted !== id) { c.dispose(); return; }
        city = c; phase = -1; picked = null; shadowAt = null;
    } catch (err) { lastError = String(err && err.stack || err); console.error(err); message(R ? 'No se ha podido cargar la ciudad. Comprueba la conexión y vuelve a intentarlo.' : 'Este navegador no puede mostrar 3D.'); return; }
    const C = city.C, seg = $('citySegments'), list = $('cityPhases'); seg.textContent = list.textContent = '';
    C.fases.forEach((f, k) => { const s = el('li'); s.appendChild(el('i')); seg.appendChild(s); const li = el('li'), b = el('button', 'chip', f.corto); b.type = 'button'; b.addEventListener('click', () => goPhase(k)); li.appendChild(b); list.appendChild(li); });
    makeTags(); docs(); size(); const at = clamp(i ?? C.empieza ?? 0, 0, C.fases.length - 1); setPos(at, false); fly(C.fases[at].vista, 0); ctl.minDistance = 12; ctl.maxDistance = C.lejos || 14000;
    message(''); $('cityStage').classList.remove('loading'); App.store('ciudad', [id, at]); start();
}
function start() { if (!running) { running = true; dirty = true; requestAnimationFrame(frame); } }
function stop() { running = false; if (city) play(false); wanted = null; }

$('cityScrub').addEventListener('input', function () { play(false); anim = null; setPos(this.value / 1000 * (city.C.fases.length - 1)); });
$('cityPlay').addEventListener('click', () => city && play(!playing));
$('cityPrev').addEventListener('click', () => city && goPhase(Math.ceil(pos - .001) - 1)); $('cityNext').addEventListener('click', () => city && goPhase(Math.floor(pos + .001) + 1));
$('citySpeed').addEventListener('click', function () { speed = speed === 1 ? 2 : speed === 2 ? .5 : 1; this.textContent = (speed === .5 ? '½' : speed) + '×'; this.setAttribute('aria-label', 'Velocidad: ' + (speed === 1 ? 'normal' : speed === 2 ? 'doble' : 'mitad')); });
$('citySure').addEventListener('click', function () { certOn = !certOn; this.setAttribute('aria-pressed', String(certOn)); $('cityKey').hidden = !certOn; dirty = true; });
$('cityTags').addEventListener('click', function () { const off = !$('cityNames').hidden; $('cityNames').hidden = off; this.setAttribute('aria-pressed', String(!off)); dirty = true; });
$('cityFull').addEventListener('click', function () { const on = document.body.classList.toggle('city-full'); this.setAttribute('aria-pressed', String(on)); this.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa'); size(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('city-full')) $('cityFull').click(); });
App.tabs($('cityTabs'));
window.Ciudad3D = { open, stop, state: () => ({ id: city && city.id, tris: city && city.tris, count: city && city.count, year: uni.uYear.value, calls: R && R.info.render.calls, error: lastError, busy: !!(flying || anim) }), view: v => fly({ fijo: true, ...v }, 0), year: y => { const F = city.C.fases; let i = F.findIndex(f => f.año >= y); i = Math.max(1, i); setPos(i - 1 + (y - F[i - 1].año) / (F[i].año - F[i - 1].año), false); } };
