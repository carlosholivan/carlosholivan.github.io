/* The shapes of the cities in 3D: a pen that writes triangles into one mesh, and the buildings drawn with it.
   Metres. In a building, x goes to its right, y to its back (the front looks to -y) and z up; `ang` turns it anticlockwise.
   Each building carries the years in which it is begun, finished and lost; the shader of historia-ciudad.js raises it and brings it down. */
import { ShapeUtils, Vector2, BufferGeometry, BufferAttribute, Color } from './historia-three.js';

export const MURO = 0, VENTANAS = 1, ARCOS = 2, COLUMNAS = 3, NICHOS = 4, SILLARES = 5, AGUA = 7, AZUL = 8;
const TAU = Math.PI * 2, rad = a => a * Math.PI / 180, cache = new Map();
function rgb(c) { if (!cache.has(c)) { const k = new Color(c); cache.set(c, [k.r, k.g, k.b]); } return cache.get(c); }
// Straw is pale yellow; every other roof is of tiles.
function tejaDe(c) { const [r, g, b] = rgb(c); return g / r > .62 && g / r < .8 && b / r < .38 && b / r > .15 && r > .22 && r < .56 ? 21 : 20; }

export class Pluma {
    constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.l = []; this.b = []; this.i = []; this.stack = []; this.o = { x: 0, y: 0, c: 1, s: 0, z: 0 }; }
    // life: [begun, finished, lost, share of the height left as a ruin]; base: height of the ground; cert: 0 sure, 1 likely, 2 hypothesis.
    start(x, y, ang, base, life, cert) {
        this.o = { x, y, c: Math.cos(rad(ang)), s: Math.sin(rad(ang)), z: base };
        this.life = life; this.base = base; this.cert = cert; this.stack = [];
    }
    push(x, y, ang = 0, z = 0) {
        const o = this.o, c = Math.cos(rad(ang)), s = Math.sin(rad(ang));
        this.stack.push(o);
        this.o = { x: o.x + x * o.c - y * o.s, y: o.y + x * o.s + y * o.c, c: o.c * c - o.s * s, s: o.s * c + o.c * s, z: o.z + z };
        return this;
    }
    pop() { this.o = this.stack.pop(); return this; }
    at(x, y, z) { const o = this.o; return [o.x + x * o.c - y * o.s, o.z + z, -(o.y + x * o.s + y * o.c)]; }
    // A flat face with any number of corners, anticlockwise seen from outside. uv in metres for the patterns of the shader.
    face(pts, color, pat = 0, cell = 4, uv, nor) {
        const q = pts.map(p => this.at(p[0], p[1], p[2]));
        if (this.muros && pat > 0 && pat < 5 && uv && q.length === 4) this.muros.push({ q, x: [uv[0][0], uv[1][0]], h: uv[2][1], pat, cell, k: rgb(color), life: this.life, base: this.base });
        const a = q[0], b = q[1], k = rgb(color), first = this.p.length / 3;
        let c = q[2], i = 2;
        const cross = () => { const x1 = b[0] - a[0], y1 = b[1] - a[1], z1 = b[2] - a[2], x2 = c[0] - a[0], y2 = c[1] - a[1], z2 = c[2] - a[2]; return [y1 * z2 - z1 * y2, z1 * x2 - x1 * z2, x1 * y2 - y1 * x2]; };
        let n = cross(), m = Math.hypot(...n);
        while (m < 1e-6 && ++i < q.length) { c = q[i]; n = cross(); m = Math.hypot(...n); }
        if (m < 1e-6) return;
        n = n.map(v => v / m);
        q.forEach((v, j) => {
            this.p.push(v[0], v[1], v[2]); if (nor) { const o = this.o, [x, y, z] = nor[j], l = Math.hypot(x, y, z) || 1; this.n.push((x * o.c - y * o.s) / l, z / l, -(x * o.s + y * o.c) / l); } else this.n.push(n[0], n[1], n[2]); this.c.push(k[0], k[1], k[2]);
            this.u.push(uv ? uv[j][0] : 0, uv ? uv[j][1] : 0, pat, cell); this.l.push(...this.life); this.b.push(this.base, this.cert);
        });
        for (let j = 1; j < q.length - 1; j++) this.i.push(first, first + j, first + j + 1);
    }
    wall(a, b, z0, h, color, pat, cell, h2 = h) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        this.face([[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z0 + h2], [a[0], a[1], z0 + h]], color, pat, cell, [[-L / 2, 0], [L / 2, 0], [L / 2, h2], [-L / 2, h]]);
    }
    // A solid on a plan with any number of corners (anticlockwise), narrower at the top by `in`.
    prism(pts, z0, h, color, { pat = 0, cell = 4, top = color, cap = true } = {}) {
        if (ShapeUtils.area(pts.map(p => new Vector2(p[0], p[1]))) < 0) pts = pts.slice().reverse();
        pts.forEach((a, i) => this.wall(a, pts[(i + 1) % pts.length], z0, h, color, pat, cell));
        if (cap) this.lid(pts, z0 + h, top);
    }
    lid(pts, z, color, pat = 0, holes = []) {
        const V = l => l.map(p => new Vector2(p[0], p[1])), all = pts.concat(...holes);
        for (const t of ShapeUtils.triangulateShape(V(pts), holes.map(V))) {
            let [a, b, c] = t.map(j => all[j]);
            if ((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0) [b, c] = [c, b];
            this.face([a, b, c].map(p => [p[0], p[1], z]), color, pat, 1, [a, b, c]);
        }
    }
    box(x, y, w, d, z0, h, color, o = {}) {
        const a = w / 2, b = d / 2, t = o.in || 0, pat = o.pat || 0, cell = o.cell || 4;
        const B = [[x - a, y - b], [x + a, y - b], [x + a, y + b], [x - a, y + b]], T = [[x - a + t, y - b + t], [x + a - t, y - b + t], [x + a - t, y + b - t], [x - a + t, y + b - t]];
        for (let i = 0; i < 4; i++) {
            const j = (i + 1) % 4, L = i % 2 ? d : w;
            this.face([[...B[i], z0], [...B[j], z0], [...T[j], z0 + h], [...T[i], z0 + h]], color, pat, cell, [[-L / 2, 0], [L / 2, 0], [L / 2 - t, h], [-L / 2 + t, h]]);
        }
        if (o.cap !== false) this.face(T.map(p => [...p, z0 + h]), o.top || color);
    }
    // Roof with its ridge along x. `hip` shortens the ridge at both ends.
    // The shader draws tiles or straw on it, by its colour; the uv is in metres, along the eaves and up the slope.
    gable(x, y, w, d, z0, h, color, hip = 0, end = color, pat = tejaDe(color)) {
        const a = w / 2, b = d / 2, r = a - hip, S = Math.hypot(b, h), E = Math.hypot(hip, h), up = [[0, 0], [w, 0], [w - hip, S], [hip, S]], side = [[0, 0], [d, 0], [b, hip ? E : h]];
        this.face([[x - a, y - b, z0], [x + a, y - b, z0], [x + r, y, z0 + h], [x - r, y, z0 + h]], color, pat, 1, up);
        this.face([[x + a, y + b, z0], [x - a, y + b, z0], [x - r, y, z0 + h], [x + r, y, z0 + h]], color, pat, 1, up);
        this.face([[x + a, y - b, z0], [x + a, y + b, z0], [x + r, y, z0 + h]], hip ? color : end, hip ? pat : 0, 1, side);
        this.face([[x - a, y + b, z0], [x - a, y - b, z0], [x - r, y, z0 + h]], hip ? color : end, hip ? pat : 0, 1, side);
    }
    gableY(x, y, w, d, z0, h, color, hip = 0, end = color) { this.push(x, y, 90); this.gable(0, 0, d, w, z0, h, color, hip, end); this.pop(); }
    // Round things are lit as round from seven sides up. s0, s1: how much the light turns up at the foot and at the top.
    cyl(x, y, r0, r1, z0, h, n, color, o = {}) {
        const k = o.ry || 1, P = (r, i) => [x + r * Math.cos(i / n * TAU), y + r * k * Math.sin(i / n * TAU)], L = TAU * r0 / n, e = (r0 - r1) / (h || 1), a = o.s0 ?? e, b = o.s1 ?? e, N = (i, t) => [Math.cos(i / n * TAU), Math.sin(i / n * TAU) / k, t], round = n > 6 && Math.abs(e) < 4 || o.s0 !== undefined;
        for (let i = 0; i < n; i++) this.face([[...P(r0, i), z0], [...P(r0, i + 1), z0], [...P(r1, i + 1), z0 + h], [...P(r1, i), z0 + h]], color, o.pat || 0, o.cell || 4, [[i * L, 0], [i * L + L, 0], [i * L + L, h], [i * L, h]], round && [N(i, a), N(i + 1, a), N(i + 1, b), N(i, b)]);
        if (r1 > .05 && o.cap !== false) this.face(Array.from({ length: n }, (_, i) => [...P(r1, i), z0 + h]), o.top || color);
    }
    dome(x, y, r, z0, h, color, n = 20, rings = 5, from = 0) {
        const s0 = Math.sqrt(1 - from * from), R = a => r * Math.sqrt(Math.max(0, 1 - a * a)) / s0, up = a => Math.min(30, a / Math.sqrt(Math.max(1e-4, 1 - a * a)) * r / s0 / (h / (1 - from)));
        for (let j = 0; j < rings; j++) {
            const q = k => from + (1 - from) * Math.sin(k / rings * TAU / 4), a = q(j), b = q(j + 1);
            this.cyl(x, y, R(a), R(b), z0 + h * (a - from) / (1 - from), h * (b - a) / (1 - from), n, color, { cap: false, s0: up(a), s1: up(b) });
        }
    }
    // Four wings around a court: outer size w x d, thickness t.
    ring(x, y, w, d, t, z0, h, color, o = {}) {
        const roof = o.roof, e = o.eave || 0;
        for (const [cx, cy, L, W, turn] of [[0, -(d - t) / 2, w, t, 0], [0, (d - t) / 2, w, t, 180], [(w - t) / 2, 0, d - 2 * t, t, 90], [-(w - t) / 2, 0, d - 2 * t, t, 270]]) {
            this.push(x + cx, y + cy, turn);
            this.box(0, 0, L, W, z0, h, color, { pat: o.pat, cell: o.cell, cap: !roof, top: o.top });
            if (roof) this.gable(0, 0, turn % 180 ? L + t * .9 : L + e, W + e, z0 + h, o.rise || W * .35, roof, o.hip ? W / 2 : 0);
            this.pop();
        }
    }
    column(x, y, r, z0, h, color, n = 7) { this.cyl(x, y, r, r * .86, z0, h * .9, n, color, { cap: false }); this.box(x, y, r * 2.5, r * 2.5, z0 + h * .9, h * .1, color); }
    geometry() {
        const g = new BufferGeometry(), F = (a, n) => new BufferAttribute(new Float32Array(a), n);
        g.setAttribute('position', F(this.p, 3)); g.setAttribute('normal', F(this.n, 3)); g.setAttribute('color', F(this.c, 3));
        g.setAttribute('aUv', F(this.u, 4)); g.setAttribute('aLife', F(this.l, 4)); g.setAttribute('aBase', F(this.b, 2));
        g.setIndex(new BufferAttribute(new Uint32Array(this.i), 1));
        this.p = this.n = this.c = this.u = this.l = this.b = this.i = null;
        return g;
    }
}

/* ---------- Angkor ---------- */
const PIEDRA = '#b3a48b', PIEDRA2 = '#9f9079', LATERITA = '#a56a48', TEJA = '#a5623f', MADERA = '#8a5a38', ORO = '#d8a93c', LADRILLO = '#b06a4a';
// A Khmer tower: a square room with its porches and a roof of ever smaller storeys that closes like a bud.
function prasat(p, x, y, w, h, color = PIEDRA, { porch = .34, z = 0, faces = false } = {}) {
    p.push(x, y, 0, z);
    const body = h * .27, t = 6;
    p.box(0, 0, w * 1.12, w * 1.12, 0, h * .04, color);
    p.box(0, 0, w, w, h * .04, body, color, { pat: SILLARES });
    p.box(0, 0, w * .72, w * 1.14, h * .04, body, color); p.box(0, 0, w * 1.14, w * .72, h * .04, body, color);
    if (porch) for (let i = 0; i < 4; i++) {
        p.push(0, 0, i * 90);
        p.box(0, -w * (.5 + porch / 2), w * .42, w * porch, 0, body * .7, color); p.gableY(0, -w * (.5 + porch / 2), w * .48, w * porch, body * .7, body * .3, color);
        p.face([[-w * .1, -w * (.51 + porch), 0], [w * .1, -w * (.51 + porch), 0], [w * .1, -w * (.51 + porch), body * .5], [-w * .1, -w * (.51 + porch), body * .5]], '#3a3128');
        p.pop();
    }
    let z0 = h * .04 + body;
    for (let i = 0; i < t; i++) {
        const s = [1, .95, .86, .73, .55, .33][i], H = h * [.13, .125, .12, .105, .09, .06][i];
        p.box(0, 0, w * s, w * s, z0, H, i % 2 ? PIEDRA2 : color, { in: w * s * .05 });
        p.box(0, 0, w * s * .7, w * s * 1.1, z0, H * .85, color, { in: w * s * .06 }); p.box(0, 0, w * s * 1.1, w * s * .7, z0, H * .85, color, { in: w * s * .06 });
        z0 += H;
    }
    p.cyl(0, 0, w * .13, 0, z0, h * .05, 6, color);
    if (faces) for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); cara(p, -w * .5, h * .34, w * .74, h * .34, color); p.pop(); }
    p.pop();
}
// A smiling face of the Bayon, on the side that looks to -y.
function cara(p, y, z, w, h, color) {
    const claro = '#c3b59b', sombra = '#7d705d';
    p.box(0, y, w, w * .34, z, h * .86, claro, { in: w * .07 });
    p.box(0, y - .02 * w, w * 1.04, w * .36, z + h * .8, h * .16, color, { in: w * .06 });
    const f = y - w * .17;
    p.box(0, f, w * .17, w * .18, z + h * .32, h * .3, claro, { in: w * .03 });
    p.box(0, f, w * .5, w * .13, z + h * .16, h * .08, '#ad9c82', { in: w * .015 });
    p.box(0, f, w * .36, w * .15, z + h * .135, h * .04, sombra);
    for (const s of [-1, 1]) { p.box(s * w * .24, f, w * .23, w * .11, z + h * .5, h * .045, sombra); p.box(s * w * .24, f, w * .28, w * .15, z + h * .6, h * .05, claro); p.box(s * w * .53, y + w * .05, w * .08, w * .2, z + h * .18, h * .5, color); }
}
function galeria(p, w, d, t, z0, h, color = PIEDRA, roof = PIEDRA2, x = 0, y = 0) { p.ring(x, y, w, d, t, z0, h, color, { roof, rise: t * .42, pat: COLUMNAS, cell: Math.max(2.6, t * .5) }); }
export function escalera(p, y, w, d, z0, h, color) { const n = Math.max(4, Math.min(12, Math.round(h / 1.2))); for (let i = 0; i < n; i++) p.box(0, y + d * i / n / 2, w, d * (1 - i / n), z0 + h * i / n, h / n, color); }
function gopura(p, x, y, ang, w, h, color = PIEDRA) {
    p.push(x, y, ang); prasat(p, 0, 0, w, h, color, { porch: .5 });
    for (const s of [-1, 1]) { p.box(s * w * 1.1, 0, w * 1.3, w * .6, 0, h * .24, color, { pat: COLUMNAS, cell: 3 }); p.gable(s * w * 1.1, 0, w * 1.4, w * .7, h * .24, h * .09, PIEDRA2); }
    p.pop();
}
// A temple that is a mountain: tiers [width, depth, height], stairs on four sides and towers on top.
function montana(p, { pisos, torres, torre = [8, 14], sep = 15, color = PIEDRA, suelo = color, central, capillas = 0, muro, gal }) {
    let z = 0;
    if (muro) { p.ring(0, 0, muro[0], muro[1], 1.5, 0, 3, LATERITA); for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); gopura(p, 0, -(i % 2 ? muro[0] : muro[1]) / 2, 0, 7, 11); p.pop(); } }
    pisos.forEach(([w, d, h], i) => {
        p.box(0, 0, w, d, z - (i ? 0 : 4), h + (i ? 0 : 4), i % 2 ? suelo : color, { in: h * .16, pat: SILLARES });
        for (let k = 0; k < 4; k++) { p.push(0, 0, k * 90); const D = (k % 2 ? w : d) / 2; escalera(p, -D - h * .1, Math.max(4, w * .09), h * .9, z, h, PIEDRA2); p.pop(); }
        const c = capillas && capillas[i];
        if (c) for (let k = 0; k < 4; k++) { p.push(0, 0, k * 90); const D = (k % 2 ? w : d) / 2 - 3, W = (k % 2 ? d : w) / 2 - 3; for (let j = 0; j < c; j++) { const X = -W + 2 * W * j / c; if (Math.abs(X) > w * .07) prasat(p, X, -D, 3.2, 7, LADRILLO, { porch: 0, z: z + h }); } p.pop(); }
        z += h;
    });
    if (gal) galeria(p, gal[0], gal[1], gal[2], z, gal[3]);
    if (torres === 5) for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) prasat(p, a * sep, b * sep, torre[0], torre[1], central && central[2] || color, { z });
    const c = central || torre;
    if (torres) prasat(p, 0, 0, c[0], c[1], c[2] || color, { z });
}
function recinto(p, w, d, { h = 4, t = 1.6, color = LATERITA, puertas = [0, 1, 2, 3], torre = [8, 15], caras = false } = {}) {
    for (let i = 0; i < 4; i++) {
        const L = i % 2 ? d : w, D = (i % 2 ? w : d) / 2; p.push(0, 0, i * 90);
        const gap = puertas.includes(i) ? torre[0] : 0;
        for (const s of [-1, 1]) p.box(s * (L / 4 + gap / 4), -D, L / 2 - gap / 2, t, -2, h + 2, color, { pat: SILLARES });
        if (gap) { p.push(0, -D); prasat(p, 0, 0, torre[0], torre[1], PIEDRA, { porch: .5, faces: caras }); p.pop(); }
        p.pop();
    }
}
const KHMER = {
    montana,
    prasats(p, { lista, color = LADRILLO, muro }) { if (muro) recinto(p, muro[0], muro[1], { puertas: [1, 3], torre: [5, 9], h: 2.6 }); p.box(0, 0, Math.max(...lista.map(t => Math.abs(t[0]))) * 2 + 14, Math.max(...lista.map(t => Math.abs(t[1]))) * 2 + 14, -3, 4, LATERITA); lista.forEach(t => prasat(p, t[0], t[1], t[2], t[3], color, { z: 1, porch: .12 })); },
    angkorwat(p) {
        // Front to the west (-y). Outer wall 1024 x 802 m; galleries 215 x 187, 115 x 100 and 60 m; central tower 65 m.
        recinto(p, 802, 1024, { h: 4.5, t: 2, puertas: [1, 2, 3], torre: [11, 20] });
        p.box(0, -512, 235, 9, 0, 7, PIEDRA, { pat: COLUMNAS, cell: 3.4 }); p.gable(0, -512, 237, 11, 7, 3.4, PIEDRA2);
        for (const x of [-32, 0, 32]) gopura(p, x, -512, 0, 13, x ? 21 : 25);
        p.box(0, -612, 12, 200, -3, 4.4, PIEDRA, { pat: SILLARES });                             // causeway over the moat
        p.box(0, -318, 9.5, 382, -1, 2.5, PIEDRA); for (const s of [-1, 1]) p.box(s * 4.6, -318, .6, 382, 1.5, 1, PIEDRA2);
        for (const s of [-1, 1]) { p.push(s * 48, -330); p.box(0, 0, 14, 40, 0, 3, PIEDRA); p.box(0, 0, 9, 32, 3, 5.5, PIEDRA, { pat: COLUMNAS, cell: 3 }); p.gableY(0, 0, 10, 34, 8.5, 3.4, PIEDRA2); p.pop(); }
        p.push(0, 33);
        p.box(0, 0, 258, 332, -1, 2, '#bdaf94');                                                   // terrace
        p.push(0, 0, 0, 1); p.box(0, -2, 196, 224, 0, 3.2, PIEDRA, { in: 1.5, pat: SILLARES }); galeria(p, 187, 215, 9, 3.2, 6);
        for (const x of [-1, 1]) for (const y of [-1, 1]) prasat(p, x * 88, y * 102, 11, 17, PIEDRA, { z: 3.2 });
        for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); gopura(p, 0, -(i % 2 ? 91 : 105), 0, 12, 20); p.pop(); }
        for (const x of [-24, 0, 24]) { p.box(x, -78, 7, 44, 3.2, 6, PIEDRA, { pat: COLUMNAS, cell: 3 }); p.gableY(x, -78, 8.5, 46, 9.2, 3, PIEDRA2); }
        p.box(0, -78, 56, 8, 3.2, 6, PIEDRA, { pat: COLUMNAS, cell: 3 }); p.gable(0, -78, 58, 9.5, 9.2, 3, PIEDRA2);
        p.push(0, 8); p.box(0, 0, 112, 126, 3.2, 6.8, PIEDRA, { in: 2, pat: SILLARES }); galeria(p, 100, 115, 7.5, 10, 6);
        for (const x of [-1, 1]) for (const y of [-1, 1]) prasat(p, x * 46, y * 53, 11, 23, PIEDRA, { z: 10 });
        p.box(0, 2, 72, 72, 10, 12, PIEDRA2, { in: 6, pat: SILLARES });
        for (let i = 0; i < 4; i++) { p.push(0, 2, i * 90); for (const x of [-26, 0, 26]) { p.push(x, 0); escalera(p, -35, 6, 7, 10, 12, PIEDRA); p.pop(); } p.pop(); }
        galeria(p, 60, 60, 5, 22, 5, PIEDRA, PIEDRA2, 0, 2);
        for (const a of [0, 90]) { p.push(0, 2, a); p.box(0, 0, 54, 6, 22, 5.5, PIEDRA, { pat: COLUMNAS, cell: 2.6 }); p.gable(0, 0, 54, 7.5, 27.5, 2.6, PIEDRA2); p.pop(); }
        for (const x of [-1, 1]) for (const y of [-1, 1]) prasat(p, x * 27, 2 + y * 27, 12, 29, PIEDRA, { z: 22 });
        prasat(p, 0, 2, 16, 42, PIEDRA, { z: 22 }); p.pop(); p.pop(); p.pop();
    },
    bayon(p) {
        // Front to the east (+90). Galleries of about 156 x 141 and 80 x 70 m, central tower 43 m.
        p.box(0, 0, 166, 151, -2, 3.5, PIEDRA2); galeria(p, 156, 141, 8, 1.5, 5.5);
        for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); gopura(p, 0, -(i % 2 ? 78 : 70.5), 0, 10, 15); p.pop(); }
        p.box(0, -95, 22, 50, -1, 3, PIEDRA);
        p.box(0, 0, 88, 78, 1.5, 4, PIEDRA); galeria(p, 80, 70, 7, 5.5, 5);
        p.cyl(0, 0, 31, 28, 5.5, 8, 16, PIEDRA2, { pat: SILLARES });
        const T = (x, y, w, h, z) => prasat(p, x, y, w, h, PIEDRA, { z, porch: 0, faces: true });
        for (const x of [-38, -19, 0, 19, 38]) for (const y of [-33, 33]) T(x, y, 7.5, 18, 5.5);
        for (const y of [-16, 0, 16]) for (const x of [-38, 38]) T(x, y, 7.5, 18, 5.5);
        for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * TAU; p.push(23 * Math.cos(a), 23 * Math.sin(a), i * 30 + 105); T(0, 0, 7.5, 18, 13.5); p.pop(); }
        for (const [x, y] of [[-27, -23], [27, -23], [27, 23], [-27, 23]]) T(x, y, 7.5, 18, 5.5);
        p.cyl(0, 0, 13, 11, 13.5, 8, 16, PIEDRA); p.push(0, 0, 0, 20); prasat(p, 0, 0, 15, 25, ORO, { porch: 0, faces: true }); p.pop();
    },
    baphuon(p) {
        montana(p, { pisos: [[120, 100, 9], [88, 72, 8], [64, 52, 7.5]], torres: 1, central: [15, 24, '#b98652'], gal: [44, 36, 5, 4] });
        galeria(p, 116, 96, 5, 9, 4); galeria(p, 84, 68, 5, 17, 4);
        for (let i = 0; i < 24; i++) for (const s of [-1, 1]) p.column(s * 3.4, -56 - i * 8, .5, 0, 2.2, PIEDRA2, 5);
        p.box(0, -150, 8, 196, 2.1, .7, PIEDRA); gopura(p, 0, -250, 0, 10, 17);
    },
    // A temple on the ground: concentric galleries joined by many towers. rec: walled precinct.
    plano(p, { rec, gal = [[200, 175], [85, 76], [55, 48]], torres = 24, color = PIEDRA, caras = false }) {
        recinto(p, rec[0], rec[1], { torre: [9, 17], caras });
        p.box(0, 0, gal[0][0] + 14, gal[0][1] + 14, -2, 3, LATERITA);
        gal.forEach(([w, d], i) => { galeria(p, w, d, 6 - i * .6, 1, 4.2 + i * .5, color); for (let k = 0; k < 4; k++) { p.push(0, 0, k * 90); gopura(p, 0, -(k % 2 ? w : d) / 2, 0, 7.5 - i, 12 + i * 1.5, color); p.pop(); } for (const a of [-1, 1]) for (const b of [-1, 1]) prasat(p, a * w / 2, b * d / 2, 6, 11 + i, color, { z: 1, porch: 0 }); });
        for (const a of [0, 90]) { p.push(0, 0, a); const L = a ? gal[0][1] : gal[0][0]; p.box(0, 0, L, 5, 1, 4.4, color, { pat: COLUMNAS, cell: 2.6 }); p.gable(0, 0, L, 6.4, 5.4, 2.2, PIEDRA2); p.pop(); }
        for (let i = 0; i < torres; i++) { const a = i * 2.4, r = Math.sqrt((i + 1) / torres) * .44; prasat(p, Math.round(Math.cos(a) * r * 6) / 6 * gal[0][0], Math.round(Math.sin(a) * r * 6) / 6 * gal[0][1], 5, 10, color, { z: 1, porch: 0 }); }
        prasat(p, 0, 0, 9, 19, color, { z: 1 });
    },
    ciudadela(p) {
        // Angkor Thom: walls of 3 km, five gates of 23 m with faces, and causeways with gods and demons.
        const L = 3030, half = L / 2, V = 497;
        for (let i = 0; i < 4; i++) {
            p.push(0, 0, i * 90); const g = i === 1 ? [0, V] : [0], e = [-half, ...g.flatMap(x => [x - 8, x + 8]), half];
            for (let k = 0; k < e.length; k += 2) { const w = e[k + 1] - e[k], c = (e[k] + e[k + 1]) / 2; p.box(c, -half, w, 3, -2, 10, LATERITA, { pat: SILLARES, cell: 6 }); p.box(c, -half + 9, w, 16, -2, 8, '#8c8a5a', { in: 4 }); }
            for (const x of g) {
                p.push(x, -half); p.box(0, 0, 17, 12, -1, 9, PIEDRA, { pat: SILLARES }); p.face([[-1.8, -6.1, 0], [1.8, -6.1, 0], [1.4, -6.1, 7], [-1.4, -6.1, 7]], '#2c251e');
                for (const s of [-1, 1]) prasat(p, s * 5.8, 0, 5.5, 13, PIEDRA, { z: 7, porch: 0 }); prasat(p, 0, 0, 7.5, 18, PIEDRA, { z: 5, porch: 0, faces: true });
                p.box(0, -62, 16, 112, -3, 4, PIEDRA, { pat: SILLARES });
                for (const s of [-1, 1]) { for (let j = 0; j < 27; j++) { p.box(s * 7, -12 - j * 3.9, 1.5, 1.5, 1, 1.5, s < 0 ? PIEDRA : LATERITA); p.cyl(s * 7, -12 - j * 3.9, .55, .4, 2.5, 1.1, 5, PIEDRA); } p.box(s * 7.8, -62, .7, 106, 1.9, .7, PIEDRA2); p.box(s * 7.4, -118, 1.4, 2, 1, 4.4, PIEDRA, { in: .4 }); }
                p.pop();
            }
            prasat(p, half - 14, -half + 14, 9, 15, PIEDRA, { z: 6 }); p.pop();
        }
    },
    palaciojemer(p, { w = 585, d = 246 }) {
        recinto(p, w, d, { h: 5, puertas: [1, 0, 2], torre: [9, 16] });
        for (const [x, y, a, b, h] of [[170, 0, 70, 26, 9], [170, 50, 60, 16, 7], [170, -50, 60, 16, 7], [80, 60, 50, 18, 7], [-60, 50, 60, 18, 7], [-60, -50, 60, 18, 7], [-150, 45, 46, 16, 6], [-150, -45, 46, 16, 6], [-220, 0, 40, 60, 6], [75, -70, 46, 16, 6]]) {
            p.box(x, y, a + 6, b + 6, 0, 1.6, PIEDRA2); p.box(x, y, a, b, 1.6, h * .5, MADERA, { pat: COLUMNAS, cell: 3.2 });
            const g = a > b ? 'gable' : 'gableY'; p[g](x, y, a + 5, b + 5, 1.6 + h * .5, h * .55, TEJA); p[g](x, y, a * .7, b * .62, 1.6 + h * .82, h * .6, TEJA);
        }
    },
    terraza(p, { w, d, h = 3.2, kiosko = true }) {
        p.box(0, 0, w, d, -1, h + 1, PIEDRA, { pat: NICHOS, cell: 5 });
        for (const x of [-w * .42, -w * .2, 0, w * .2, w * .42]) { p.push(x, 0); escalera(p, -d / 2 - 5, 9, 9, 0, h, PIEDRA2); p.pop(); }
        if (kiosko) for (const x of [-w * .32, 0, w * .32]) { p.box(x, 1, 26, 9, h, 4, MADERA, { pat: COLUMNAS, cell: 3 }); p.gable(x, 1, 30, 12, h + 4, 4, TEJA); }
    },
    khleang(p, { w = 62 }) { p.box(0, 0, w, 15, -1, 3, PIEDRA2); p.box(0, 0, w, 9, 2, 8, PIEDRA, { pat: VENTANAS, cell: 3 }); p.gable(0, 0, w + 2, 12, 10, 5, TEJA); prasat(p, 0, 0, 10, 20, PIEDRA, { z: 1 }); },
    fila(p, { n = 6, paso = 42, w = 8, h = 17 }) { for (let i = 0; i < n; i++) prasat(p, (i - (n - 1) / 2) * paso, 0, w, h, LATERITA, { porch: .2 }); },
    // A reservoir held by earth dykes, and dry when it is lost.
    baray(p, { w, d, h = 7, seco }) { for (const [x, y, a, b] of [[0, -d / 2, w + 60, 50], [0, d / 2, w + 60, 50], [-w / 2, 0, 50, d - 50], [w / 2, 0, 50, d - 50]]) p.box(x, y, a, b, -1, h + 1, '#8f8a55', { in: 14, top: '#a79a68' }); },
    neakpean(p) { const A = '#7f9a9a'; p.box(0, 0, 350, 350, -2, 4.5, LATERITA, { in: 4, top: '#87905a' }); p.face([[-35, -35, 2.7], [35, -35, 2.7], [35, 35, 2.7], [-35, 35, 2.7]], A, AGUA); for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); p.face([[-13, -65, 2.7], [13, -65, 2.7], [13, -39, 2.7], [-13, -39, 2.7]], A, AGUA); p.box(0, -37, 8, 5, 2.5, 5, PIEDRA); p.pop(); } p.cyl(0, 0, 14, 10, 2.5, 2, 18, PIEDRA); prasat(p, 0, 0, 6, 13, PIEDRA, { z: 4.5 }); },
    monte(p, { rx, ry, h }) { const c = '#7c8a4c'; let r = 1; for (let i = 0; i < 6; i++) { const n = [1, .84, .68, .54, .42, .34, .3][i + 1]; p.cyl(0, 0, rx * r, rx * n, h * i / 6, h / 6, 28, c, { ry: ry / rx, cap: i === 5 }); if (i < 5) for (let j = 0; j < 46; j++) { const a = j * 2.4 + i, f = r + (n - r) * ((j * .37) % 1), z = h * (i + (j * .37) % 1) / 6, H = 9 + (j % 5) * 2; if (rx > 200) { p.cyl(Math.cos(a) * rx * f, Math.sin(a) * ry * f, 4, 6, z + H * .2, H * .35, 6, '#5d7a3c', { cap: false }); p.cyl(Math.cos(a) * rx * f, Math.sin(a) * ry * f, 6, 1, z + H * .55, H * .45, 6, '#6d8c46'); } } r = n; } }
};

/* ---------- Rome ---------- */
const MARMOL = '#ece4d3', TRAVERTINO = '#dccdb0', TOBA = '#b39a72', LADR = '#c08a66', TEJAS = '#b5694a', BRONCE = '#b99a5c', ESTUCO = '#e2d2b4', SUELO = '#d9ccb2', VERDE = '#7f9358';
function templo(p, { w = 20, d = 34, h = 14, podio = 3, cols = 6, cella = .62, peri = true, color = MARMOL, techo = TEJAS, lat }) {
    p.box(0, 0, w + 2, d + 2, -6, podio + 6, color); escalera(p, -d / 2 - podio * .7, w * .8, podio * 1.4, 0, podio, color);
    const r = Math.min(1.1, w / cols * .24), n = lat || Math.round(d / (w / (cols - 1))), H = h;
    for (let i = 0; i < cols; i++) { const x = -w / 2 + r + (w - 2 * r) * i / (cols - 1); p.column(x, -d / 2 + r, r, podio, H, color); if (peri === true) p.column(x, d / 2 - r, r, podio, H, color, 5); }
    for (let j = 1; j < n; j++) { const y = -d / 2 + r + (d - 2 * r) * j / n; if (peri === true || y < d * (.5 - cella) - 2) for (const s of [-1, 1]) p.column(s * (w / 2 - r), y, r, podio, H, color, 5); }
    const cw = peri === true ? w * .66 : w * .94, cd = d * cella;
    p.box(0, d / 2 - cd / 2 - (peri === true ? d * .1 : .5), cw, cd, podio, H, color, { pat: SILLARES }); p.face([[-cw * .14, d / 2 - cd - (peri === true ? d * .1 : .5) - .1, podio], [cw * .14, d / 2 - cd - (peri === true ? d * .1 : .5) - .1, podio], [cw * .14, d / 2 - cd - (peri === true ? d * .1 : .5) - .1, podio + H * .72], [-cw * .14, d / 2 - cd - (peri === true ? d * .1 : .5) - .1, podio + H * .72]], '#4a3a2a');
    p.box(0, 0, w + .6, d + .6, podio + H, H * .17, color); p.gableY(0, 0, w + 2, d + 2, podio + H * 1.17, w * .2, techo, 0, color);
}
function arco(p, { w = 25, d = 7, h = 21, vanos = 3, color = MARMOL }) {
    const e = vanos === 3 ? [[-.5, -.38], [-.24, -.15], [.15, .24], [.38, .5]] : [[-.5, -.2], [.2, .5]], ab = vanos === 3 ? [[-.38, -.24, .36], [-.15, .15, .56], [.24, .38, .36]] : [[-.2, .2, .58]];
    e.forEach(([a, b]) => p.box((a + b) / 2 * w, 0, (b - a) * w, d, -2, h * .74 + 2, color));
    ab.forEach(([a, b, k]) => { const c = (a + b) / 2 * w, W = (b - a) * w, N = 8, R = W / 2, z = h * k; for (const s of [-1, 1]) { const pts = [[c - R, z]]; for (let i = 1; i <= N; i++) pts.push([c - R * Math.cos(Math.PI * i / N), z + R * Math.sin(Math.PI * i / N)]); for (let i = 0; i < N; i++) { const [x0, z0] = pts[i], [x1, z1] = pts[i + 1], T = h * .74, q = [[x0, s * d / 2, z0], [x1, s * d / 2, z1], [x1, s * d / 2, T], [x0, s * d / 2, T]]; p.face(s < 0 ? q : q.reverse(), color); if (s < 0) p.face([[x0, d / 2, z0], [x1, d / 2, z1], [x1, -d / 2, z1], [x0, -d / 2, z0]], TRAVERTINO); } } });
    p.box(0, 0, w + 1, d + 1, h * .74, h * .05, color); p.box(0, 0, w * .97, d * .95, h * .79, h * .21, color, { pat: SILLARES });
    for (const s of [-1, 1]) for (const x of [-.46, -.19, .19, .46]) p.column(x * w, s * (d / 2 + .7), .6, 0, h * .74, TRAVERTINO, 6);
}
function gradas(p, { n = 48, a, b, ia, ib, h, h0 = 2, from = 0, to = 1, color, patio, filas = 5 }) {
    // Seats around an ellipse: outside wall with arches and steps down to the arena.
    const P = (k, t) => { const A = (from + (to - from) * t) * TAU, rx = ia + (a - ia) * k, ry = ib + (b - ib) * k; return [rx * Math.cos(A), ry * Math.sin(A)]; }, full = to - from >= 1;
    for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n, o0 = P(1, t0), o1 = P(1, t1), L = Math.hypot(o1[0] - o0[0], o1[1] - o0[1]);
        const niv = Math.max(1, Math.round(h / 13)), c = L / Math.max(1, Math.round(L / 6.6));
        for (let k = 0; k < niv; k++) p.face([[...o0, k ? h * k / niv : -6], [...o1, k ? h * k / niv : -6], [...o1, h * (k + 1) / niv], [...o0, h * (k + 1) / niv]], color, h > 40 && k === niv - 1 ? VENTANAS : ARCOS, c, [[i * L, k ? 0 : -6], [i * L + L, k ? 0 : -6], [i * L + L, h / niv], [i * L, h / niv]]);
        for (let j = 0; j < filas; j++) {
            const k0 = j / filas, k1 = (j + 1) / filas * (j === filas - 1 ? .96 : 1), z0 = h0 + (h - h0 - 2) * j / (filas - 1 || 1), a0 = P(k0, t0), a1 = P(k0, t1), b0 = P(k1, t0), b1 = P(k1, t1), zp = j ? h0 + (h - h0 - 2) * (j - 1) / (filas - 1) : 0;
            p.face([[...a0, z0], [...b0, z0], [...b1, z0], [...a1, z0]], j % 2 ? '#d6c7a8' : '#e4d8be'); p.face([[...a1, zp], [...a0, zp], [...a0, z0], [...a1, z0]], '#c0ae8c');
        }
        const r0 = P(.96, t0), r1 = P(.96, t1); p.face([[...o0, h], [...o1, h], [...r1, h], [...r0, h]], color); p.face([[...r1, h - 2], [...r0, h - 2], [...r0, h], [...r1, h]], color);
    }
    if (!full) for (const t of [0, 1]) { const q = [[...P(0, t), 0], [...P(1, t), 0], [...P(1, t), h], [...P(0, t), h0]]; p.face(t ? q.reverse() : q, color, ARCOS, 6, t ? [[a - ia, 0], [0, 0], [0, h0], [a - ia, h]].reverse() : [[0, 0], [a - ia, 0], [a - ia, h], [0, h0]]); }
    if (patio && full) p.face(Array.from({ length: n }, (_, i) => [...P(0, i / n), .3]), patio);
}
export function teatro(p, { r = 65, h = 32, escena = 90, color = TRAVERTINO, temploArriba }) {
    gradas(p, { n: 26, a: r, b: r, ia: r * .3, ib: r * .3, h, from: 0, to: .5, color, filas: 7 });
    p.face(Array.from({ length: 13 }, (_, i) => [r * .3 * Math.cos(Math.PI * i / 12), r * .3 * Math.sin(Math.PI * i / 12), .3]), SUELO);
    p.box(0, -r * .1, escena * .8, 9, 0, 2, '#9a7a55'); p.box(0, -r * .1 - 10, escena, 9, -3, h * .82 + 3, color, { pat: COLUMNAS, cell: 5 }); p.gable(0, -r * .1 - 10, escena, 12, h * .82, 4, TEJAS);
    if (temploArriba) { p.push(0, r - 8, 0, h - 3); templo(p, { w: 16, d: 26, h: 9, podio: 2, cols: 6, peri: false }); p.pop(); }
}
function circo(p, { L = 600, w = 140, arena = 80, h = 26, espina = true, color = TRAVERTINO, madera }) {
    // The long axis is x; the curved end is at +x and the starting gates at -x.
    const t = (w - arena) / 2, S = L - w / 2, c = madera ? '#a98355' : color, pat = madera ? COLUMNAS : ARCOS, F = madera ? 3 : 5;
    for (const s of [-1, 1]) { p.push(-w / 4, s * (arena / 2 + t / 2), s < 0 ? 0 : 180); p.wall([-S / 2, -t / 2], [S / 2, -t / 2], -5, h + 5, c, pat, 6.5); for (let j = 0; j < F; j++) { const y1 = t / 2 - t * j / F, z = 2 + (h - 3) * j / (F - 1), zp = j ? 2 + (h - 3) * (j - 1) / (F - 1) : 0; p.face([[-S / 2, y1 - t / F, z], [S / 2, y1 - t / F, z], [S / 2, y1, z], [-S / 2, y1, z]], j % 2 ? '#d6c7a8' : '#e4d8be'); p.face([[S / 2, y1, zp], [-S / 2, y1, zp], [-S / 2, y1, z], [S / 2, y1, z]], '#c0ae8c'); } p.box(0, -t / 2 + .6, S, 1.2, h - 1, 1.6, c); p.pop(); }
    p.push(L / 2 - w / 2, 0, -90); gradas(p, { n: 20, a: w / 2, b: w / 2, ia: arena / 2, ib: arena / 2, h, from: 0, to: .5, color: c, filas: F }); p.pop();
    p.box(-w / 4, 0, S, arena, -3, 3.2, '#dcc79b'); p.face(Array.from({ length: 13 }, (_, i) => [L / 2 - w / 2 + arena / 2 * Math.sin(Math.PI * i / 12), -arena / 2 * Math.cos(Math.PI * i / 12), .2]), '#dcc79b');
    p.box(-L / 2, 0, 9, w, -3, h * .45 + 3, c, { pat: ARCOS, cell: 6.5 });
    if (espina) { p.box(0, 0, L * .56, 8, 0, 1.6, MARMOL); for (const s of [-1, 1]) for (const k of [-1, 0, 1]) p.cyl(s * L * .28 + 4 * s, k * 2.4, 1, .2, 1.5, 5, 7, BRONCE); if (!madera) { p.box(0, 0, 3, 3, 1.6, 2, '#b06b55'); p.box(0, 0, 2.3, 2.3, 3.6, 22, '#c47a62', { in: .6 }); } }
}
export function basilica(p, { w = 100, d = 60, h = 24, color = MARMOL, techo = TEJAS, nave = .42 }) {
    p.box(0, 0, w, d, -5, h * .55 + 5, color, { pat: ARCOS, cell: w / Math.round(w / 7), top: techo }); p.box(0, 0, w * .9, d * nave, h * .55, h * .3, color, { pat: VENTANAS, cell: 5 }); p.gable(0, 0, w * .94, d * nave + 2, h * .85, h * .22, techo, 0, color);
}
function iglesia(p, { L = 110, w = 60, h = 30, atrio = true, color = LADR }) {
    // Church of five naves: the apse is at +y.
    p.box(0, 0, w, L, -3, h * .42 + 3, color, { pat: VENTANAS, cell: 6, cap: false }); p.gableY(0, 0, w + 2, L, h * .42, h * .2, TEJAS); p.box(0, 0, w * .42, L, 0, h * .8, color, { pat: VENTANAS, cell: 6 }); p.gableY(0, 0, w * .46, L + 2, h * .8, h * .2, TEJAS, 0, color);
    p.box(0, L * .38, w * 1.35, 17, 0, h * .6, color, { pat: VENTANAS, cell: 6 }); p.gable(0, L * .38, w * 1.37, 19, h * .6, h * .16, TEJAS, 0, color); p.cyl(0, L / 2, 9, 9, 0, h * .55, 14, color); p.cyl(0, L / 2, 9.5, 0, h * .55, 5, 14, TEJAS);
    if (atrio) { p.push(0, -L / 2 - w * .42); p.ring(0, 0, w, w * .84, 8, -2, 8, color, { roof: TEJAS, pat: ARCOS, cell: 5 }); p.pop(); }
}
function termas(p, { w = 214, d = 110, h = 32, rec = [337, 328], caldarium = true }) {
    const c = LADR; p.ring(0, 0, rec[0], rec[1], 16, -6, 14, c, { top: TEJAS, pat: ARCOS, cell: 6 });
    p.face([[-rec[0] / 2 + 16, -rec[1] / 2 + 16, .2], [rec[0] / 2 - 16, -rec[1] / 2 + 16, .2], [rec[0] / 2 - 16, rec[1] / 2 - 16, .2], [-rec[0] / 2 + 16, rec[1] / 2 - 16, .2]], VERDE);
    p.push(0, -rec[1] * .1); p.box(0, 0, w, d, -3, h * .52 + 3, c, { pat: VENTANAS, cell: 7, top: '#cbb18c' });
    for (const x of [-20, 0, 20]) { p.gableY(x, 0, 20, d * .3, h * .86, 7, TEJAS, 0, c); } p.box(0, 0, 60, d * .3, h * .5, h * .36, c, { pat: ARCOS, cell: 20, cap: false });
    for (const s of [-1, 1]) { p.ring(s * w * .36, 0, w * .2, d * .62, 7, h * .2, h * .36, c, { top: TEJAS }); p.box(s * w * .36, 0, w * .2 - 14, d * .62 - 14, 0, h * .53, '#d8c8a6'); }
    if (caldarium) { p.cyl(0, d / 2, 19, 19, 0, h * .8, 20, c, { pat: VENTANAS, cell: 8 }); p.dome(0, d / 2, 19, h * .8, h * .42, '#cbb18c'); } p.box(0, -d / 2 + 13, 52, 20, h * .53, .3, '#7fa5ab'); p.pop();
}
function foro(p, { w = 110, d = 120, t = 12, h = 13, templo: T, abierto }) {
    p.box(0, 0, w, d, -8, 8.2, MARMOL); p.ring(0, 0, w, d, t, 0, h, MARMOL, { roof: TEJAS, pat: COLUMNAS, cell: 4, rise: 3 });
    if (T) { p.push(0, d / 2 - T.d / 2 - 3); templo(p, T); p.pop(); }
}
function acueducto(p, { pts, h = 22, t = 3.2, suelo }) {
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = Math.max(1, Math.round(L / 160)); for (let k = 0; k < n; k++) { const f = (k + .5) / n, x = a[0] + (b[0] - a[0]) * f, y = a[1] + (b[1] - a[1]) * f, g = suelo ? suelo(x, y) : 0, top = Math.max(h, g + 6); p.push(x, y, ang); p.box(0, 0, L / n + 1, t, g - 2, top - g, TOBA, { pat: ARCOS, cell: 9 }); p.box(0, 0, L / n + 1, t + .8, top - 2, 2, LADR); p.pop(); } }
}
// A wall along a line, following the ground, with square towers.
export function muralla(p, { pts, h = 8, t = 3.5, paso = 30, torre = [6, 8, 4], color = LADR, suelo = () => 0, pat = SILLARES, cerrada, almenas = true, torreColor = color, fuera = 0 }) {
    const P = cerrada ? pts.concat([pts[0]]) : pts; let rest = paso / 2;
    for (let i = 0; i < P.length - 1; i++) {
        const a = P[i], b = P[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, n = Math.max(1, Math.ceil(L / 45));
        if (L < .5) continue;
        for (let k = 0; k < n; k++) {
            const f0 = k / n, f1 = (k + 1) / n, q = f => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], m = q((f0 + f1) / 2), z0 = suelo(...q(f0)), z1 = suelo(...q(f1)), l = L / n / 2 + .8;
            p.push(m[0], m[1], ang);
            for (const s of [-1, 1]) { const u = [[-l, s * t / 2, z0 - 3], [l, s * t / 2, z1 - 3], [l, s * t / 2, z1 + h], [-l, s * t / 2, z0 + h]], v = [[-l, -3], [l, -3], [l, h], [-l, h]]; p.face(s < 0 ? u : u.reverse(), color, pat, 5, s < 0 ? v : v.reverse()); }
            p.face([[-l, -t / 2, z0 + h], [l, -t / 2, z1 + h], [l, t / 2, z1 + h], [-l, t / 2, z0 + h]], almenas ? '#cbb391' : color); p.pop();
        }
        for (; rest < L; rest += paso) { const x = a[0] + (b[0] - a[0]) * rest / L, y = a[1] + (b[1] - a[1]) * rest / L; p.push(x, y, ang); p.box(0, fuera, torre[0], torre[1], suelo(x, y) - 3, h + torre[2] + 3, torreColor, { pat }); p.pop(); }
        rest -= L;
    }
}
const ROMA = {
    templo, arco, teatro, circo, basilica, iglesia, termas, foro, acueducto, muralla,
    coliseo(p) { gradas(p, { n: 80, a: 94, b: 78, ia: 41.5, ib: 24, h: 48, h0: 4, color: TRAVERTINO, patio: '#dcc79b', filas: 9 }); },
    anfiteatro(p, o) { gradas(p, { n: 44, color: LADR, patio: '#dcc79b', ...o }); },
    panteon(p) {
        // The porch looks north, so it is turned 180. Dome of 43 m with an opening of 9 m.
        p.push(0, 16); p.cyl(0, 0, 27.5, 27.5, -3, 33, 36, LADR, { pat: ARCOS, cell: 9, top: '#cbb18c' }); p.cyl(0, 0, 25.5, 24.5, 30, 2, 36, '#c9b48e', { cap: false }); p.cyl(0, 0, 24, 23, 31, 2, 36, '#c9b48e', { cap: false }); p.dome(0, 0, 22.8, 32.5, 11.6, BRONCE, 36, 7); p.cyl(0, 0, 4.55, 4.55, 43.6, .8, 20, '#2c2a2a'); p.pop();
        p.box(0, -15, 34, 10, -2, 30, LADR); p.box(0, -28, 34, 18, -4, 5.3, MARMOL);
        for (let i = 0; i < 8; i++) p.column(-15 + i * 30 / 7, -35.5, .85, 1.3, 12.4, '#b9b3ab', 9); for (const x of [-15, -6.4, 6.4, 15]) for (const y of [-30, -24.5]) p.column(x, y, .85, 1.3, 12.4, '#c78f80', 9);
        p.box(0, -28, 34.5, 17.5, 13.7, 2.6, MARMOL); p.gableY(0, -28, 36, 19, 16.3, 7.6, BRONCE, 0, MARMOL);
    },
    capitolino(p, { w = 53, d = 62, h = 17, color = '#c98f5e', techo = TEJAS }) { templo(p, { w, d, h, podio: 4, cols: 6, color, techo, cella: .58 }); p.box(0, 0, 12, 4, 4 + h * 1.17 + w * .17, 5, BRONCE, { in: 1 }); },
    mausoleo(p, { r = 45, h = 42, cip = true, base }) {
        if (base) p.box(0, 0, base, base, -3, 13, MARMOL, { pat: NICHOS, cell: 6 }); p.cyl(0, 0, r, r, -3, h * .32 + 3 + (base ? 6 : 0), 32, MARMOL, { pat: NICHOS, cell: 6, top: VERDE });
        const z = h * .32 + (base ? 6 : 0); p.cyl(0, 0, r * .8, r * .5, z, h * .18, 28, VERDE); p.cyl(0, 0, r * .42, r * .42, z + h * .1, h * .3, 24, MARMOL, { pat: COLUMNAS, cell: 4 }); p.cyl(0, 0, r * .42, r * .08, z + h * .4, h * .14, 24, VERDE); p.box(0, 0, 4, 4, h * .9, h * .14, BRONCE, { in: 1 });
        if (cip) for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; p.cyl(r * .88 * Math.cos(a), r * .88 * Math.sin(a), 1.6, .2, z, 9, 6, '#4f6a3e'); }
    },
    piramide(p, { w = 30, h = 36 }) { p.box(0, 0, w, w, -2, 2.6, TRAVERTINO); const a = w / 2; for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); p.face([[-a, -a, .6], [a, -a, .6], [0, 0, h]], MARMOL); p.pop(); } },
    columna(p, { h = 38 }) { p.box(0, 0, 6.5, 6.5, -2, 7.5, MARMOL); for (let i = 0; i < 9; i++) p.cyl(0, 0, 1.9, 1.85, 5.5 + (h - 9) * i / 9, (h - 9) / 9, 14, i % 2 ? MARMOL : '#dccfb8', { cap: false }); p.box(0, 0, 5, 5, h - 3.5, 1.5, MARMOL); p.cyl(0, 0, 1, .7, h - 2, 4.6, 8, BRONCE); },
    trajano(p) {
        // Forum of Trajan: from the entrance (-y) to the two libraries and the column.
        p.box(0, 20, 185, 300, -8, 8.2, MARMOL); for (const s of [-1, 1]) { p.box(s * 62, -55, 14, 118, 0, 14, MARMOL, { pat: COLUMNAS, cell: 4 }); p.gableY(s * 62, -55, 16, 120, 14, 3, TEJAS); p.push(s * 69, -50, s < 0 ? 90 : -90); gradas(p, { n: 12, a: 24, b: 24, ia: 18, ib: 18, h: 16, h0: 12, from: 0, to: .5, color: MARMOL, filas: 1 }); p.pop(); }
        p.box(0, -115, 126, 6, 0, 15, MARMOL, { pat: COLUMNAS, cell: 4 }); p.push(0, -118); arco(p, { w: 22, d: 7, h: 20 }); p.pop(); p.box(0, -55, 4, 7, 0, 5, MARMOL); p.box(0, -55, 2, 6, 5, 6, BRONCE, { in: .6 });
        p.push(0, 38); basilica(p, { w: 168, d: 60, h: 36, techo: BRONCE }); p.pop(); for (const s of [-1, 1]) { p.box(s * 26, 84, 20, 28, 0, 17, LADR, { pat: VENTANAS, cell: 5 }); p.gableY(s * 26, 84, 22, 30, 17, 4, TEJAS); }
        p.push(0, 84); ROMA.columna(p, {}); p.pop();
    },
    mercados(p) { const c = LADR; gradas(p, { n: 16, a: 48, b: 48, ia: 38, ib: 38, h: 22, h0: 11, from: 0, to: .5, color: c, filas: 2 }); for (const [x, y, w, d, h] of [[0, 62, 90, 18, 27], [-38, 54, 26, 30, 22], [40, 56, 30, 30, 30], [0, 82, 70, 16, 33]]) { p.box(x, y, w, d, -6, h + 6, c, { pat: VENTANAS, cell: 4.6 }); p.gable(x, y, w, d, h, 4, TEJAS); } },
    palatino(p, { etapa = 2 }) {
        // Palace of the emperors: blocks around courts, with its stadium.
        const c = '#d9bd94'; for (const [x, y, w, d, t, h] of etapa > 1 ? [[-62, 10, 92, 150, 24, 26], [30, 5, 84, 140, 20, 22], [30, -50, 84, 30, 14, 30]] : [[0, 0, 120, 110, 22, 17]]) { p.ring(x, y, w, d, t, -10, h + 10, c, { roof: TEJAS, pat: VENTANAS, cell: 5, rise: 5 }); p.face([[x - w / 2 + t, y - d / 2 + t, 1], [x + w / 2 - t, y - d / 2 + t, 1], [x + w / 2 - t, y + d / 2 - t, 1], [x - w / 2 + t, y + d / 2 - t, 1]], VERDE); }
        if (etapa > 1) { p.ring(106, 0, 50, 160, 7, -10, 20, c, { pat: ARCOS, cell: 5, top: TEJAS }); p.box(106, 0, 36, 146, -9, 9.2, '#b9a870'); p.box(-62, -78, 46, 36, 0, 32, c, { pat: NICHOS }); p.gableY(-62, -78, 48, 38, 32, 8, TEJAS, 0, c); }
    },
    domusaurea(p) { const c = '#e0c48c'; p.box(0, 0, 220, 44, -6, 16, c, { pat: COLUMNAS, cell: 5 }); p.gable(0, 0, 222, 46, 10, 5, TEJAS); p.cyl(40, -6, 15, 15, 0, 14, 8, c); p.dome(40, -6, 14, 14, 8, ORO, 16, 4); for (const x of [-80, -10, 90]) { p.box(x, -30, 24, 26, -6, 14, c, { pat: COLUMNAS, cell: 4 }); p.gableY(x, -30, 26, 28, 8, 4, TEJAS); } },
    lago(p, { rx, ry }) { const P = k => Array.from({ length: 30 }, (_, i) => [rx * k * Math.cos(i / 30 * TAU), ry * k * Math.sin(i / 30 * TAU)]); p.lid(P(1.12), .3, '#c9bb8c'); p.lid(P(1), .6, '#6f9aa3', AGUA); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; p.box(rx * 1.25 * Math.cos(a), ry * 1.25 * Math.sin(a), 16, 9, 0, 7, ESTUCO, { pat: COLUMNAS, cell: 4 }); } },
    almacen(p, { w = 120, d = 90, n = 3 }) { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * w / n; p.ring(x, 0, w / n - 4, d, 11, -4, 13, LADR, { roof: TEJAS, pat: ARCOS, cell: 5 }); } },
    naves(p, { w = 480, d = 60, n = 14, h = 11 }) { for (let i = 0; i < n; i++) p.gableY((i - (n - 1) / 2) * w / n, 0, w / n, d, h, 4, '#c9a27c', 0, TOBA); p.box(0, 0, w, d, -4, h + 4, TOBA, { pat: ARCOS, cell: w / n / 2, cap: false }); },
    cuartel(p, { w = 440, d = 380 }) { const h = w / 2, k = d / 2; muralla(p, { pts: [[-h, -k], [h, -k], [h, k], [-h, k]], cerrada: true, h: 5, t: 2.5, paso: 60 }); for (let i = -3; i <= 3; i++) if (i) for (const s of [-1, 1]) { p.box(i * w / 8, s * d * .24, 18, d * .36, 0, 7, ESTUCO, { pat: VENTANAS }); p.gableY(i * w / 8, s * d * .24, 20, d * .37, 7, 3, TEJAS); } p.box(0, 0, 40, 30, 0, 10, MARMOL, { pat: COLUMNAS }); p.gable(0, 0, 42, 32, 10, 4, TEJAS); },
    puente(p, { L = 130, w = 10, h = 11, color = TRAVERTINO, ang: _ }) { const n = Math.max(2, Math.round(L / 24)); p.box(0, 0, L, w, h - 2, 2.2, color); p.box(0, 0, L, w * .96, h - 9, 7, color, { pat: ARCOS, cell: L / n, cap: false }); for (let i = 1; i < n; i++) p.box(-L / 2 + L * i / n, 0, 5, w * 1.15, h - 20, 15, color); for (const s of [-1, 1]) p.box(0, s * w / 2, L, .6, h, 1.1, color); },
    portico(p, { w = 118, d = 135, t = 12, h = 11, dentro }) { p.box(0, 0, w, d, -5, 5.2, SUELO); p.ring(0, 0, w, d, t, 0, h, TRAVERTINO, { roof: TEJAS, pat: COLUMNAS, cell: 4 }); if (dentro === 'jardin') p.face([[-w / 2 + t, -d / 2 + t, .4], [w / 2 - t, -d / 2 + t, .4], [w / 2 - t, d / 2 - t, .4], [-w / 2 + t, d / 2 - t, .4]], VERDE); if (dentro === 'templos') for (const s of [-1, 1]) { p.push(s * w * .18, d * .1); templo(p, { w: 20, d: 38, h: 11, podio: 2.5 }); p.pop(); } },
    sagrada(p) { [[-40, 22, 35, 9], [14, 20, 20, 9], [-12, 17, 30, 9], [40, 15, 27, 8.5]].forEach(([x, w, d, h], i) => { p.push(x, 0); if (i === 1) { p.cyl(0, 0, 9.5, 9.5, -2, 3.8, 20, TOBA); for (let k = 0; k < 16; k++) p.column(8.6 * Math.cos(k / 16 * TAU), 8.6 * Math.sin(k / 16 * TAU), .5, 1.8, h, TRAVERTINO, 5); p.cyl(0, 0, 6, 6, 1.8, h, 16, TOBA); p.cyl(0, 0, 10, 0, 1.8 + h, 4, 20, TEJAS); } else templo(p, { w, d, h, podio: 2.5, color: TRAVERTINO }); p.pop(); }); },
    vesta(p) { p.cyl(0, 0, 8, 8, -2, 4, 18, MARMOL); for (let k = 0; k < 14; k++) p.column(6.8 * Math.cos(k / 14 * TAU), 6.8 * Math.sin(k / 14 * TAU), .45, 2, 8, MARMOL, 6); p.cyl(0, 0, 4.6, 4.6, 2, 8, 14, MARMOL); p.cyl(0, 0, 8, 1.2, 10, 3.6, 18, BRONCE); },
    aula(p, { w = 24, d = 30, h = 24, color = LADR }) { p.box(0, 0, w, d, -3, h + 3, color, { pat: VENTANAS, cell: 7 }); p.gableY(0, 0, w + 1.5, d + 1.5, h, 5, TEJAS, 0, color); },
    majencio(p) { const c = LADR; p.box(0, 0, 100, 65, -5, 6, c); for (const s of [-1, 1]) for (const x of [-27, 0, 27]) { p.box(x, s * 24, 25, 16, 1, 19, c, { pat: ARCOS, cell: 25 }); p.gableY(x, s * 24, 25, 16, 20, 5.5, '#cbb18c', 0, c); } p.box(0, 0, 82, 28, 1, 30, c, { pat: ARCOS, cell: 27, cap: false }); for (const x of [-27, 0, 27]) p.gable(x, 0, 27, 29, 31, 8, BRONCE, 0, c); p.cyl(-44, 0, 10, 10, 1, 18, 16, c); p.box(0, 30, 14, 14, 1, 14, MARMOL, { pat: COLUMNAS }); },
    venusroma(p) { p.box(0, 0, 100, 145, -12, 13, TRAVERTINO); templo(p, { w: 53, d: 110, h: 18, podio: 3, cols: 10, lat: 19, techo: BRONCE }); for (const s of [-1, 1]) { p.box(s * 46, 0, 7, 140, 1, 11, MARMOL, { pat: COLUMNAS, cell: 4.5 }); p.gableY(s * 46, 0, 9, 141, 12, 2.5, TEJAS); } },
    plataforma(p, { w = 200, d = 180, h = 14, templo: T }) { p.box(0, 0, w, d, -12, 12 + h * .2, TRAVERTINO, { pat: ARCOS, cell: 9, top: VERDE }); p.push(0, 0, 0, h * .2); templo(p, T); p.pop(); },
    isla(p) { p.push(20, -40); templo(p, { w: 16, d: 26, h: 9, podio: 2 }); p.pop(); p.ring(-20, 40, 34, 60, 9, -2, 10, ESTUCO, { roof: TEJAS, pat: COLUMNAS }); }
};

/* ---------- Babylon ---------- */
const ADOBE = '#cba777', ADOBE2 = '#b98f5f', COCIDO = '#b9794f', GLASE = '#2f5f9e', GLASE2 = '#3f78b8', ASFALTO = '#8b7355';
export function patio(p, x, y, w, d, t, h, color = ADOBE, pat = NICHOS) { p.ring(x, y, w, d, t, -2, h + 2, color, { pat, cell: 4.5, top: '#d9bd92' }); p.face([[x - w / 2 + t, y - d / 2 + t, .3], [x + w / 2 - t, y - d / 2 + t, .3], [x + w / 2 - t, y + d / 2 - t, .3], [x - w / 2 + t, y + d / 2 - t, .3]], '#dcc59c'); }
export function portada(p, x, y, w, h, ang, color, azul) { p.push(x, y, ang); for (const s of [-1, 1]) { p.box(s * w * .36, 0, w * .28, w * .3, -2, h + 2, color, { pat: azul ? AZUL : NICHOS, cell: 3 }); almenas(p, s * w * .36, 0, w * .28, w * .3, h, azul ? GLASE2 : color); } p.box(0, w * .04, w * .46, w * .18, h * .62, h * .3, color, { pat: azul ? AZUL : 0, cell: 3 }); p.face([[-w * .22, -w * .02, 0], [w * .22, -w * .02, 0], [w * .22, -w * .02, h * .62], [-w * .22, -w * .02, h * .62]], '#3b2a1c'); p.pop(); }
export function almenas(p, x, y, w, d, z, color) { const nx = Math.max(2, Math.round(w / 3)), ny = Math.max(2, Math.round(d / 3)); for (let i = 0; i < nx; i++) for (const s of [-1, 1]) p.box(x - w / 2 + w * (i + .5) / nx, y + s * (d / 2 - .5), w / nx * .6, 1, z, 1.8, color); for (let i = 1; i < ny - 1; i++) for (const s of [-1, 1]) p.box(x + s * (w / 2 - .5), y - d / 2 + d * (i + .5) / ny, 1, d / ny * .6, z, 1.8, color); }
function templobab(p, { w = 50, d = 45, h = 11, color = '#ddc9a2', t = 13 }) { patio(p, 0, 0, w, d, t, h, color); portada(p, 0, -d / 2, w * .3, h * 1.35, 0, color); p.box(0, d / 2 - t / 2, w * .42, t, h, h * .28, color, { pat: NICHOS }); }
const BABEL = {
    templobab, muralla,
    zigurat(p, { base = 91.5, pisos = [33, 18, 6, 6, 6, 6], templo: T = 15, altura }) {
        // Base 91.5 m and seven storeys as in the tablet of Esagila: 33, 18, 6, 6, 6, 6 and 15 m, 90 in all.
        const C = [COCIDO, ADOBE2, COCIDO, ADOBE2, COCIDO, ADOBE2]; let z = 0, w = base; const W = [base, 78, 60, 51, 42, 33];
        pisos.forEach((h, i) => { w = W[i]; p.box(0, 0, w, w, z - (i ? 0 : 3), h + (i ? 0 : 3), C[i], { in: h * .05, pat: NICHOS, cell: 5 }); z += h; });
        if (T) { p.box(0, 0, 24, 22, z, T, GLASE, { pat: AZUL, cell: 4, top: '#2a4f86' }); almenas(p, 0, 0, 24, 22, z + T, GLASE2); }
        if (pisos[0] > 20) { const H = pisos[0], D = 60, n = 22; for (let i = 0; i < n; i++) p.box(0, -base / 2 - D + D * (i + .5) / n + D * (1 - i / n) * 0, 9, D / n, -1, 1 + H * (i + 1) / n, COCIDO); for (const s of [-1, 1]) for (let i = 0; i < n; i++) p.box(s * (base / 2 - base / 2 * .86 * i / n - 3), -base / 2 - 4, base / 2 * .86 / n + .3, 8, -1, 1 + H * (i + 1) / n, COCIDO); escalera(p, -W[1] / 2 - 4, 8, 12, H, pisos[1], COCIDO); }
    },
    precinto(p, { w = 400, d = 400 }) { p.ring(0, 0, w, d, 14, -2, 11, ADOBE, { pat: NICHOS, cell: 6, top: '#d9bd92' }); for (const [x, y, a] of [[w / 2 - 7, 40, 90], [0, -d / 2 + 7, 0], [w / 2 - 7, -110, 90], [0, d / 2 - 7, 180]]) portada(p, x, y, 24, 14, a, ADOBE); for (const s of [-1, 1]) patio(p, w / 2 - 46, s * 110 - 20, 60, 90, 14, 8); },
    esagila(p) { patio(p, 0, 0, 79, 86, 20, 19, '#dcc79c'); for (let i = 0; i < 4; i++) { p.push(0, 0, i * 90); portada(p, 0, -(i % 2 ? 39.5 : 43), 20, 25, 0, '#dcc79c'); p.pop(); } p.box(-28, 0, 22, 44, 19, 6, ORO, { pat: NICHOS }); patio(p, 92, -6, 104, 90, 14, 11); portada(p, 144, -6, 20, 16, 90, ADOBE); },
    istar(p) {
        // Double gate, blue, across the two walls; the front (-y) looks north, so it is turned 180.
        for (const s of [-1, 1]) { p.box(s * 9.5, 0, 9.6, 12, -3, 21, GLASE, { pat: AZUL, cell: 3.2 }); almenas(p, s * 9.5, 0, 9.6, 12, 18, GLASE2); p.box(s * 11, -23, 8, 9, -3, 17.5, GLASE, { pat: AZUL, cell: 3.2 }); almenas(p, s * 11, -23, 8, 9, 14.5, GLASE2); p.box(s * 13, -12, 5, 14, -3, 14, GLASE, { pat: AZUL, cell: 3.2 }); p.box(s * 12, 20, 9, 26, -3, 21, GLASE, { pat: AZUL, cell: 3.2 }); almenas(p, s * 12, 20, 9, 26, 18, GLASE2); }
        for (const [y, h, d] of [[0, 15, 8], [-23, 11, 5], [30, 15, 6]]) { p.box(0, y, 10, d, h * .72, h * .36, GLASE, { pat: AZUL, cell: 3.2 }); almenas(p, 0, y, 10, d, h * 1.08, GLASE2); }
    },
    via(p, { L = 180 }) { for (const s of [-1, 1]) { p.box(s * 13.5, 0, 7, L, -3, 15, GLASE, { pat: AZUL, cell: 3.2, top: ADOBE }); for (let i = 0; i < 7; i++) p.box(s * 15, -L / 2 + L * (i + .5) / 7, 9, 11, -3, 18, ADOBE, { pat: NICHOS }); } p.box(0, 0, 20, L, -1, 1.4, '#d8cdb6'); },
    palacio(p) {
        // South Palace: 300 m, five courts from east (+x) to west; the throne room is south of the third.
        const t = 14, h = 16; for (const [x, w, d, y] of [[112, 76, 120, 30], [48, 52, 120, 30], [-22, 86, 150, 15], [-88, 46, 126, 28], [-130, 38, 126, 28]]) patio(p, x, y, w, d, t, h, '#d3b283');
        p.box(-22, -47, 60, 22, 0, 21, GLASE, { pat: AZUL, cell: 4, top: ADOBE }); for (const [x, w] of [[112, 20], [74, 16], [22, 16]]) portada(p, x === 112 ? 149 : x, 30, w, 21, x === 112 ? 90 : 90, '#d3b283');
        for (const [x, y, w, d] of [[112, 40, 74, 18], [48, 55, 50, 16], [-22, 70, 84, 18]]) p.box(x, y + 18, w, d, h, 5, '#d3b283', { pat: VENTANAS });
    },
    palacionorte(p, { w = 170, d = 120, h = 15 }) { p.box(0, 0, w + 20, d + 20, -3, 8, COCIDO, { in: 2, pat: NICHOS, cell: 8 }); p.push(0, 0, 0, 5); for (const s of [-1, 1]) patio(p, s * w / 4, 0, w / 2, d, 15, h, '#d3b283'); portada(p, w / 2, 0, 20, h + 5, 90, '#d3b283'); p.pop(); },
    babil(p) { p.box(0, 0, 200, 200, -3, 21, COCIDO, { in: 5, pat: NICHOS, cell: 9 }); p.push(0, 0, 0, 18); for (const s of [-1, 1]) patio(p, s * 46, 0, 90, 180, 24, 13, '#d3b283'); p.pop(); },
    puentebab(p, { L = 123, n = 8 }) { for (let i = 0; i < n; i++) { const x = -L / 2 + L * (i + .5) / n; p.box(x, 0, 9, 17, -7, 13, COCIDO); p.face([[x - 4.5, -8.5, 6], [x + 4.5, -8.5, 6], [x, -15, 6]], COCIDO); } p.box(0, 0, L + 10, 9, 6, 1.2, '#8a6743'); },
    teatrogriego(p) { teatro(p, { r: 38, h: 15, escena: 60, color: ADOBE2 }); p.push(0, -62); patio(p, 0, 0, 70, 66, 8, 7, ADOBE2, COLUMNAS); p.pop(); },
    monticulo(p, { rx = 120, ry = 90, h = 12, color = '#b79a6c' }) { KHMER.monte.call(0, { cyl: (x, y, r0, r1, z, H, n, c, o) => p.cyl(x, y, r0, r1, z, H, n, color, o) }, { rx, ry, h }); },
    zanja(p, { w = 110, prof = 1 }) { p.face([[-w / 2, -w / 2, .4], [w / 2, -w / 2, .4], [w / 2, w / 2, .4], [-w / 2, w / 2, .4]], '#6b8a6a', AGUA); p.box(0, 0, w * .62, w * .62, 0, 2, '#a5895f'); },
    jardines(p, { w = 110, d = 90 }) { for (let i = 0; i < 5; i++) { const k = 1 - i * .17; p.box(0, d * (1 - k) / 2, w * k, d * k, i * 6 - 2, 8, COCIDO, { pat: ARCOS, cell: 6, top: '#7d934f' }); } },
    puertabab(p, { w = 30, h = 17, color = ADOBE }) { portada(p, 0, 0, w, h, 0, color); portada(p, 0, 20, w * .9, h * 1.1, 0, color); }
};
export const FORMAS = { ...KHMER, ...ROMA, ...BABEL };

/* ---------- Houses and trees, drawn once and repeated. Base of 1 x 1 and height 1; the last argument of each part is its pattern. ---------- */
export function pieza(draw) { const p = new Pluma(); p.start(0, 0, 0, 0, [0, 0, 0, 0], 2); draw(p); const g = p.geometry(); g.deleteAttribute('aLife'); g.deleteAttribute('aBase'); return g; }
export const PIEZAS = {
    jemer: () => pieza(p => { p.box(0, 0, .8, .8, .3, .28, '#a77b50'); for (const x of [-.36, .36]) for (const y of [-.36, .36]) p.box(x, y, .06, .06, 0, .3, '#6e4c31', { cap: false }); p.gable(0, 0, 1, 1, .55, .45, '#b39455'); }),
    choza: () => pieza(p => { p.cyl(0, 0, .42, .42, 0, .45, 9, '#b58e62', { cap: false }); p.cyl(0, 0, .52, .04, .42, .58, 9, '#a98a4f'); }),
    insula: () => pieza(p => { p.box(0, 0, 1, 1, -.25, 1.1, '#ffffff', { pat: 9, cap: false }); p.ring(0, 0, 1.04, 1.04, .36, .85, .001, '#b5694a', { roof: '#b5694a', rise: .13 }); p.box(0, 0, .34, .34, .1, .76, '#8b7a60'); }),
    domus: () => pieza(p => { p.box(0, 0, 1, 1, -.4, 1.05, '#ffffff', { pat: 9, cap: false }); p.ring(0, 0, 1.03, 1.03, .38, .65, .001, '#b8714f', { roof: '#b8714f', rise: .35 }); p.box(0, 0, .28, .28, 0, .7, '#7f9a72'); }),
    adobe: () => pieza(p => { p.ring(0, 0, 1, 1, .33, 0, 1, '#ffffff', { pat: 9, top: '#e3c89b' }); p.box(0, 0, .34, .34, 0, .05, '#c9ab7b'); p.box(-.3, -.3, .34, .34, 1, .3, '#ffffff', { top: '#e3c89b' }); }),
    arbol: () => pieza(p => { p.cyl(0, 0, .05, .04, 0, .4, 5, '#6b5238', { cap: false }); p.cyl(0, 0, .3, .46, .3, .25, 7, '#5d7a3c', { cap: false }); p.cyl(0, 0, .46, .12, .55, .45, 7, '#6d8c46'); }),
    cipres: () => pieza(p => { p.cyl(0, 0, .2, .3, 0, .35, 6, '#44603a', { cap: false }); p.cyl(0, 0, .3, 0, .35, .65, 6, '#4d6b40'); }),
    palma: () => pieza(p => { p.cyl(0, 0, .05, .035, 0, .8, 5, '#8a6e4c', { cap: false }); for (let i = 0; i < 7; i++) { p.push(0, 0, i * 51.4); p.face([[0, -.03, .8], [.3, -.12, .95], [.3, .12, .95]], '#6c8a44'); p.face([[.3, -.12, .95], [.55, 0, .68], [.3, .12, .95]], '#5d7a3c'); p.pop(); } })
};
