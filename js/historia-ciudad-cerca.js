/* What surrounds the camera in a city in 3D: changes the far houses for detailed ones, puts columns and windows in relief on the
   monuments, and fills the streets with people, stalls and grass. Everything follows from the place and the year, so that it stays put. */
import * as T from './historia-three.js';
import { CASAS, ARBOLES, RELIEVES, COSAS, TRAJES, piezaCerca, persona, ave } from './historia-ciudad-detalle.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), hash = (a, b, c = 0) => { let h = Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(c | 0, 2147483647) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); h = Math.imul(h ^ h >>> 15, 2246822519); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export const conDetalle = k => !!(CASAS[k] || ARBOLES[k]), esArbol = k => !!ARBOLES[k] || k === 'selva';
const GENTE = { roma: 'roma', atenas: 'roma', jerusalen: 'oriente', babilonia: 'oriente', ur: 'oriente', tebas: 'egipto', guiza: 'egipto', pekin: 'china', angkor: 'jemer', teotihuacan: 'america', tenochtitlan: 'america', tikal: 'america' };
const KINDS = ['columna', 'ventana', 'arco', 'pilastra', 'cornisa'], S = 16;

// Every column, window, arch and cornice of the monuments, in one long table.
export function relieves(muros) {
    const out = [], put = (k, x, y, z, ang, sx, sy, sz, w, c) => out.push(x, y, z, ang, sx, sy, sz, w.life[0], w.life[1], w.life[2], w.life[3], w.base, c[0], c[1], c[2], k);
    for (const w of muros) {
        const [a, b, c, d] = w.q, L = Math.hypot(b[0] - a[0], b[2] - a[2]), h = w.h; if (L < .8 || h < 2.2 || Math.abs(c[1] - d[1]) > .5) continue;
        const ang = Math.atan2(-(b[2] - a[2]), b[0] - a[0]), ux = (b[0] - a[0]) / L, uz = (b[2] - a[2]) / L, [x0, x1] = w.x, y0 = a[1], C = w.cell, k = w.k.map(v => Math.min(1, v * 1.06)), at = (f, u, y, sx, sy, sz) => put(f, a[0] + ux * u, y, a[2] + uz * u, ang, sx, sy, sz, w, k);
        for (let n = Math.floor(x0 / C) - 1; n * C < x1 + C; n++) {
            const u = (n + .5) * C - x0;
            if (w.pat === 3) { if (u > -.01 && u < L + .01) at(0, u, y0, C, h, C); }
            else if (w.pat === 1) { const W = C * .32; if (u > W * .6 && u < L - W * .6) for (let y = 1.155; y + 1.6 < h; y += 3.3) at(1, u, y0 + y, W, 1.42, 1); }
            else if (w.pat === 2) { const H = C * 1.25; if (u > C * .3 && u < L - C * .25) for (let y = 0; y + H < h + .3; y += H) at(2, u, y0 + y, C, C, C); }
            else if (w.pat === 4) { const v = u + C / 2; if (v > C * .2 && v < L - C * .2) at(3, u, y0, C, h, Math.min(1.1, C * .2)); }
        }
        if (L > 3 && h > 3.4) at(4, L / 2, y0 + h, L, 1, 1);
    }
    return new Float32Array(out);
}

// Which places are taken: houses and trees in squares of 32 m, monuments by their plan.
export function ocupacion(city) {
    const Q = 32, map = new Map(), key = (i, j) => i * 100003 + j;
    for (const [kind, l] of Object.entries(city.sets)) { const tree = esArbol(kind); if (kind === 'chinampa') continue; for (const h of l) { h.kind = kind; h.tree = tree; h.r = tree ? .5 : Math.hypot(h.w, h.d) / 2; h.cos = Math.cos(h.ang); h.sin = Math.sin(h.ang); for (let i = Math.floor((h.x - h.r) / Q); i <= Math.floor((h.x + h.r) / Q); i++) for (let j = Math.floor((h.y - h.r) / Q); j <= Math.floor((h.y + h.r) / Q); j++) { const k = key(i, j), a = map.get(k); a ? a.push(h) : map.set(k, [h]); } } }
    const casasEn = (x, y) => map.get(key(Math.floor(x / Q), Math.floor(y / Q))) || [];
    const M = city.M.filter(m => m.planta && m.tipo !== 'muralla').map(m => ({ m, c: Math.cos((m.ang || 0) * Math.PI / 180), s: Math.sin((m.ang || 0) * Math.PI / 180) }));
    const casa = (x, y, year, pad = 0) => { for (const h of casasEn(x, y)) { if (h.de > year || h.a < year) continue; const dx = x - h.x, dy = y - h.y; if (h.tree) { if (Math.hypot(dx, dy) < .5 + pad) return h; continue; } if (Math.abs(dx * h.cos + dy * h.sin) < h.w / 2 + pad && Math.abs(-dx * h.sin + dy * h.cos) < h.d / 2 + pad) return h; } return null; };
    const monumento = (x, y, year, pad = 0) => { for (const { m, c, s } of M) { if (m.de > year) continue; const dx = x - m.at[0], dy = y - m.at[1]; if (Math.abs(dx) > m.r + pad || Math.abs(dy) > m.r + pad) continue; const lx = Math.abs(dx * c + dy * s), ly = Math.abs(-dx * s + dy * c); if (lx < m.planta[0] / 2 + pad && ly < m.planta[1] / 2 + pad && !(m.hueco && lx < m.hueco[0] / 2 - pad && ly < m.hueco[1] / 2 - pad)) return m; } return null; };
    const libre = (x, y, year, pad = .6) => !casa(x, y, year, pad) && !monumento(x, y, year, pad) && !city.wet(x, y, 1.5, year);
    return { casasEn, casa, monumento, libre };
}

export class Cerca {
    constructor(city, group, mats, uni, small) {
        Object.assign(this, { city, group, mats, uni, small, meshes: new Map(), at: null, rutas: new Map() });
        this.casas = []; this.arboles = [];
        for (const [kind, l] of Object.entries(city.sets)) if (conDetalle(kind)) for (const h of l) (ARBOLES[kind] ? this.arboles : this.casas).push(h);
        this.estilo = TRAJES[city.C.gente || GENTE[city.id] || 'oriente'];
        this.m4 = new T.Matrix4(); this.q = new T.Quaternion(); this.up = new T.Vector3(0, 1, 0); this.v = new T.Vector3(); this.s = new T.Vector3(); this.c = new T.Color();
    }
    mesh(key, make, cap, mat = this.mats.cerca, dep = this.mats.cercaDep, cast = true) {
        let m = this.meshes.get(key); if (m && m.cap >= cap) return m;
        const geo = m ? m.geometry : make(); if (!geo) return null; if (m) this.group.remove(m);
        m = new T.InstancedMesh(geo, mat, cap); m.cap = cap; m.instanceMatrix.setUsage(T.DynamicDrawUsage); geo.setAttribute('aLife', new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4)); geo.setAttribute('aSuelo', new T.InstancedBufferAttribute(new Float32Array(cap), 1));
        m.setColorAt(0, this.c.set('#fff')); m.customDepthMaterial = dep; m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; this.group.add(m); this.meshes.set(key, m); return m;
    }
    set(m, i, x, y, z, ang, sx, sy, sz, life, base, c) {
        this.m4.compose(this.v.set(x, y, z), this.q.setFromAxisAngle(this.up, ang), this.s.set(sx, sy, sz)); m.setMatrixAt(i, this.m4); m.setColorAt(i, c.isColor ? c : this.c.set(c));
        const g = m.geometry.attributes; g.aLife.setXYZW(i, ...life); g.aSuelo.setX(i, base);
    }
    done(m, n) { m.count = n; m.visible = n > 0; m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = m.geometry.attributes.aLife.needsUpdate = m.geometry.attributes.aSuelo.needsUpdate = true; }
    // The nearest `cap` of a list, and the distance at which they end.
    nearest(l, x, y, R, cap, year) { const a = []; for (const h of l) { if (h.de > year + 1 || h.a < year - 14) continue; const d = Math.hypot(h.x - x, h.y - y); if (d < R) a.push([d, h]); } if (a.length > cap) { a.sort((p, q) => p[0] - q[0]); const r = a[cap][0]; return [a.slice(0, cap).filter(p => p[0] < r), r]; } return [a, R]; }
    pieces(l, name) {
        const by = new Map(); for (const [, h] of l) { const C = h.casa, v = Math.floor(hash(h.x * 3, h.y * 3) * 3), k = h.kind + C.join() + v; if (!by.has(k)) by.set(k, { h, v, l: [] }); by.get(k).l.push(h); }
        for (const [k, m] of this.meshes) if (k.startsWith(name) && !by.has(k.slice(name.length))) { m.count = 0; m.visible = false; }
        for (const [k, b] of by) { const m = this.mesh(name + k, () => piezaCerca(b.h.kind, b.h.casa, b.v), Math.max(24, Math.ceil(b.l.length * 1.5))); if (!m) continue; b.l.forEach((h, i) => this.set(m, i, h.x, h.z, -h.y, h.ang, h.w, h.h, h.d, [h.de, h.de + 6, h.a, h.ruina || 0], h.z, h.c)); this.done(m, b.l.length); }
    }
    // x, y: the place looked at; R: how far the detail goes; life: people, stalls and grass too.
    update(x, y, R, year, life, force) {
        const step = Math.max(4, R * .1); if (!force && this.at && Math.hypot(x - this.at[0], y - this.at[1]) < step && Math.abs(R - this.at[2]) < R * .2 && Math.abs(year - this.at[3]) < 1 && life === this.at[4]) return false; this.at = [x, y, R, year, life];
        const k = this.small ? .55 : 1, [a, ra] = this.nearest(this.casas, x, y, R, Math.round(300 * k), year), [b, rb] = this.nearest(this.arboles, x, y, R, Math.round(150 * k), year);
        this.uni.uCerca.value.set(x, -y, ra); this.uni.uCercaA.value.set(x, -y, rb); this.pieces(a, 'c:'); this.pieces(b, 'a:'); this.relief(x, y, R * 1.15, year, Math.round(3200 * k)); if (life) this.life(x, y, year, k); else for (const [n, m] of this.meshes) if (n[0] === 'v') { m.visible = false; } return true;
    }
    relief(x, y, R, year, cap) {
        const D = this.city.relieve, near = []; for (let i = 0; i < D.length; i += S) { const dx = D[i] - x, dz = D[i + 2] + y, d = dx * dx + dz * dz; if (d < R * R && D[i + 7] <= year && D[i + 9] > year - 12) near.push([d, i]); }
        if (near.length > cap) { near.sort((p, q) => p[0] - q[0]); near.length = cap; }
        const n = KINDS.map(() => 0), M = KINDS.map((_, k) => { const c = near.reduce((s, p) => s + (D[p[1] + 15] === k), 0); return c ? this.mesh('r:' + KINDS[k], RELIEVES[KINDS[k]], Math.max(64, Math.ceil(c * 1.4))) : this.meshes.get('r:' + KINDS[k]); }), col = new T.Color();
        for (const [, i] of near) { const k = D[i + 15]; this.set(M[k], n[k]++, D[i], D[i + 1], D[i + 2], D[i + 3], D[i + 4], D[i + 5], D[i + 6], [D[i + 7], D[i + 8], D[i + 9], D[i + 10]], D[i + 11], col.setRGB(D[i + 12], D[i + 13], D[i + 14])); }
        M.forEach((m, k) => m && this.done(m, n[k]));
    }
    // A stretch to walk up and down, free of houses: [x, y, dx, dy, length].
    ruta(i, j, n, Q, year) {
        const key = [i, j, n, Math.round(year)].join(); if (this.rutas.has(key)) return this.rutas.get(key); if (this.rutas.size > 9000) this.rutas.clear();
        const O = this.city.ocupa, S = this.city.sol, W = this.city.wet, h = s => hash(i * 7 + n, j * 13 - n, s), x = (i + h(1)) * Q, y = (j + h(2)) * Q; let best = null;
        if (S) { // On foot the real walls are known, so the courts of the temples fill up too.
            const z = this.city.suelo(x, y), a0 = h(3) * 3.14; if (!O.casa(x, y, year, .5) && !W(x, y, 1, year) && S.suelo(x, y, z + 60) < z + .2) { const go = (c, s) => { const m = S.muro(x, y, z + 1, c, s, 15), L = m ? m[0] - .5 : 15; let p = 0, e = z; while (p + 2.5 <= L) { const X = x + c * (p + 2.5), Y = y + s * (p + 2.5), f = this.city.suelo(X, Y); if (Math.abs(f - e) > .8 || W(X, Y, .5, year)) break; e = f; p += 2.5; } return p; }; for (let k = 0; k < 4; k++) { const a = a0 + k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a), p = go(c, s), q = go(-c, -s); if (!best || p + q > best[4]) best = [x - c * q, y - s * q, c * (p + q), s * (p + q), p + q]; } if (h(4) < .3 || best[4] < 4) best = [x, y, 0, 0, 0]; }
        } else if (O.libre(x, y, year, .5)) { const a0 = h(3) * 6.28; for (let k = 0; k < 6; k++) { const a = a0 + k * Math.PI / 6, c = Math.cos(a), s = Math.sin(a); let p = 0, q = 0; while (p < 15 && O.libre(x + c * (p + 1.5), y + s * (p + 1.5), year, .45)) p += 1.5; while (q < 15 && O.libre(x - c * (q + 1.5), y - s * (q + 1.5), year, .45)) q += 1.5; if (!best || p + q > best[4]) best = [x - c * q, y - s * q, c * (p + q), s * (p + q), p + q]; } if (h(4) < .3 || best[4] < 4) best = [x, y, 0, 0, 0]; }
        this.rutas.set(key, best); return best;
    }
    life(x, y, year, k) {
        const C = this.city, S = C.sol, E = this.estilo, Q = 12, R = this.small ? 95 : 130, cells = [], dens = (a, b) => C.pueblo(a, b, year);
        for (let i = Math.floor((x - R) / Q); i <= (x + R) / Q; i++) for (let j = Math.floor((y - R) / Q); j <= (y + R) / Q; j++) { const d = Math.hypot((i + .5) * Q - x, (j + .5) * Q - y); if (d < R) cells.push([d, i, j]); } cells.sort((p, q) => p[0] - q[0]);
        const P = new Map(), cap = Math.round(230 * k); let n = 0;
        for (const [, i, j] of cells) { if (n >= cap) break; const cx = (i + .5) * Q, cy = (j + .5) * Q, t = dens(cx, cy), via = C.calleCerca(cx, cy, 16, year), m = Math.min(4, (t > .04 ? .7 + t * 1.6 : S && C.ocupa.monumento(cx, cy, year) ? .8 : .05) + (via ? 1.5 * Math.min(1, t * 2 + .15) : 0)) * (C.vivo(year)), e = Math.floor(m + hash(i, j, 77)); for (let s = 0; s < e; s++) { const r = this.ruta(i, j, s, Q, year); if (!r) continue; const g = Math.floor(hash(i, j, s + 20) * 3), hat = E.gorro && hash(i, j, s + 30) < .4, key = 'v:p' + E.tipos[g] + (hat ? 'g' : ''); if (!P.has(key)) P.set(key, []); P.get(key).push([r, i, j, s]); n++; } }
        for (const t of [0, 1, 2]) for (const hat of ['', 'g']) {
            const key = 'v:p' + t + hat, l = P.get(key), old = this.meshes.get(key); if (!l) { if (old) old.visible = false; continue; }
            const m = this.mesh(key, () => persona(t, hat ? E.gorro : null), Math.max(40, Math.ceil(l.length * 1.4)), this.mats.gente, this.mats.genteDep), g = m.geometry; if (!g.attributes.aRuta || g.attributes.aRuta.count < m.cap) { for (const [a, s] of [['aSitio', 3], ['aRuta', 4], ['aPaso', 4], ['aPiel', 3]]) g.setAttribute(a, new T.InstancedBufferAttribute(new Float32Array(m.cap * s), s)); }
            const G = C.G, A = g.attributes; l.forEach(([r, i, j, s], q) => { const h = u => hash(i + s * 31, j - s * 17, u), z0 = C.suelo(r[0], r[1]), z1 = r[4] ? C.suelo(r[0] + r[2], r[1] + r[3]) : z0; A.aSitio.setXYZ(q, r[0], z0, -r[1]); A.aRuta.setXYZW(q, r[2], z1 - z0, -r[3], r[4]); A.aPaso.setXYZW(q, h(5) * 40, .9 + h(6) * .6, .93 + h(7) * .16, h(8)); this.c.set(E.piel[Math.floor(h(9) * E.piel.length)]); A.aPiel.setXYZ(q, this.c.r, this.c.g, this.c.b); m.setColorAt(q, this.c.set(E.telas[Math.floor(h(10) * E.telas.length)])); });
            for (const a of ['aSitio', 'aRuta', 'aPaso', 'aPiel']) A[a].needsUpdate = true; m.instanceColor.needsUpdate = true; m.count = l.length; m.visible = true;
        }
        // Stalls and carts at the sides of the streets; grass and stones in the fields.
        const things = { puesto0: [], puesto1: [], puesto2: [], carro: [] }, O = C.ocupa;
        for (const [, i, j] of cells) { const cx = (i + .5) * Q, cy = (j + .5) * Q, u = hash(i, j, 91); if (u > .34 || dens(cx, cy) < .1 || !C.vivo(year)) continue; const v = C.calleCerca(cx, cy, 14, year); let X, Y, a; if (v) { const sd = v.d > 0 ? 1 : -1, o = v.w / 2 - 1; if (v.w < 5) continue; X = v.x - v.uy * o * sd; Y = v.y + v.ux * o * sd; a = Math.atan2(v.uy, v.ux) + (sd > 0 ? 0 : Math.PI); } else { if (u > .08) continue; X = cx; Y = cy; a = hash(i, j, 5) * 6.28; } if (!O.libre(X, Y, year, 1.5)) continue; things[u < .05 && C.C.carros !== false && this.estilo !== TRAJES.america ? 'carro' : 'puesto' + Math.floor(u * 97) % 3].push([X, Y, a]); }
        for (const [k0, l] of Object.entries(things)) { const m = this.mesh('v:' + k0, () => COSAS[k0.replace(/\d/, '')](+k0.slice(-1) || 0), 40); l.length = Math.min(40, l.length); l.forEach(([X, Y, a], i) => this.set(m, i, X, C.suelo(X, Y), -Y, a, 1, 1, 1, [-1e5, -1e5, 1e5, 0], 0, '#ffffff')); this.done(m, l.length); }
        const g = this.small ? 26 : 38, q = 1.5, tufts = [], stones = [], ca = new T.Color(C.C.campo?.a || '#a9ad68'), cb = new T.Color(C.C.campo?.b || '#c2b878'), w = new T.Color();
        for (let i = Math.floor((x - g) / q); i <= (x + g) / q; i++) for (let j = Math.floor((y - g) / q); j <= (y + g) / q; j++) { const X = (i + hash(i, j, 1)) * q, Y = (j + hash(i, j, 2)) * q; if (Math.hypot(X - x, Y - y) > g) continue; const t = Math.max(dens(X, Y) * 1.6, C.C.desierto ? C.C.desierto(X, Y, C.G.at(X, Y), year) : 0), u = hash(i, j, 3); if (u < t * 1.02 - .03) { if (u < .035) stones.push([X, Y, u * 30]); continue; } if (C.calleCerca(X, Y, 1.2, year) || O.casa(X, Y, year, .3) || O.monumento(X, Y, year, .5) || C.wet(X, Y, 1, year)) continue; tufts.push([X, Y, u, hash(i, j, 4)]); }
        const mt = this.mesh('v:mata', () => COSAS.mata(0), 2600, this.mats.cerca, this.mats.cercaDep, false), ms = this.mesh('v:piedra', () => COSAS.piedra(1), 120); tufts.length = Math.min(tufts.length, mt.cap); stones.length = Math.min(stones.length, ms.cap);
        tufts.forEach(([X, Y, u, v], i) => this.set(mt, i, X, C.G.at(X, Y) - .03, -Y, u * 6, .8 + v * .8, .6 + v * .9, .8 + v * .8, [-1e5, -1e5, 1e5, 0], 0, w.lerpColors(ca, cb, u).multiplyScalar(.95))); this.done(mt, tufts.length);
        stones.forEach(([X, Y, u], i) => this.set(ms, i, X, C.G.at(X, Y) - .05, -Y, u * 9, .4 + u * .5, .3 + u * .3, .4 + u * .4, [-1e5, -1e5, 1e5, 0], 0, '#a89a80')); this.done(ms, stones.length);
    }
    // Boats on the rivers and lakes of the city.
    barcas(polys, n, z) {
        const l = [[], []]; for (let t = 0, k = 0; t < n * 40 && k < n; t++) { const p = polys[Math.floor(hash(t, 1) * polys.length)]; if (!p) break; const b = p.box, x = b[0] + (b[2] - b[0]) * hash(t, 2), y = b[1] + (b[3] - b[1]) * hash(t, 3); if (!this.city.wet(x, y, 0) || this.city.wet(x, y, 0) && [[9, 0], [-9, 0], [0, 9], [0, -9]].some(([a, c]) => !this.city.wet(x + a, y + c, 0)) || this.city.M.some(m => /puente|calzada|dique/.test(m.tipo || '') && Math.hypot(m.at[0] - x, m.at[1] - y) < m.r)) continue; l[hash(t, 4) < (this.city.C.velas ?? .45) ? 1 : 0].push([x, y, hash(t, 5) * 6.28]); k++; }
        l.forEach((q, i) => { if (!q.length) return; const m = this.mesh('b:' + i, () => COSAS[this.city.C.barca || 'barca'](i), q.length, this.mats.barca, this.mats.cercaDep); q.forEach(([x, y, a], j) => this.set(m, j, x, z, -y, a, 1, 1, 1, [this.city.C.fases[0].año - 50, this.city.C.fases[0].año, this.city.C.barcasFin ?? 1930, 0], z, '#ffffff')); this.done(m, q.length); });
    }
    aves(mat) { const g = ave(), m = new T.InstancedMesh(g, mat, 16), a = new Float32Array(64); for (let i = 0; i < 16; i++) a.set([hash(i, 1) * 6.28, 30 + hash(i, 2) * 45, 26 + hash(i, 3) * 22, .6 + hash(i, 4) * .5], i * 4); g.setAttribute('aVuelo', new T.InstancedBufferAttribute(a, 4)); m.frustumCulled = false; this.group.add(m); return m; }
    dispose() { for (const m of this.meshes.values()) { m.geometry.dispose(); m.dispose(); } }
}
