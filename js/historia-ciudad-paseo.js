/* Walking through a city in 3D: a traveller seen from behind, who climbs walls and steps, with a stick for the thumb, keys and drag to look. */
import * as T from './historia-three.js';
import { Pluma } from './historia-ciudad-formas.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const ALTO = 1.25, RADIO = .42, ANDAR = 3.4, CORRER = 8.5, TREPAR = 2.9; // The step that one can go up, and metres a second.

/* The triangles of the monuments in squares of 8 m, to know where there is ground and where there is a wall. */
class Solidos {
    constructor(city, year) { this.city = city; this.Q = 8; this.hacer(year); }
    hacer(year) {
        this.year = year; const g = this.city.malla, P = g.attributes.position.array, I = g.index.array, L = g.attributes.aLife.array, B = g.attributes.aBase.array, Q = this.Q, [w, s, e, n] = this.city.caja, nx = this.nx = Math.ceil((e - w) / Q), ny = this.ny = Math.ceil((n - s) / Q), count = new Uint32Array(nx * ny + 1);
        this.w = w; this.s = s; const frac = v => v - Math.floor(v), k = this.k = new Float32Array(P.length / 3);
        for (let v = 0; v < k.length; v++) { const l = v * 4, a = L[l], b = L[l + 1], c = L[l + 2], r = L[l + 3], up = year >= b ? 1 : year > a ? (t => t * t * (3 - 2 * t))((year - a) / (b - a || 1)) : 0; k[v] = year <= c ? up : up * Math.min(1, r * (.55 + .75 * frac(Math.sin(Math.floor(P[v * 3] / 7) * 12.9898 + Math.floor(P[v * 3 + 2] / 7) * 78.233) * 43758.5453))); }
        this.Y = new Float32Array(k.length); for (let v = 0; v < k.length; v++) this.Y[v] = B[v * 2] + (P[v * 3 + 1] - B[v * 2]) * k[v];
        const cells = (t, f) => { const a = I[t], b = I[t + 1], c = I[t + 2]; if (k[a] < .01 || k[b] < .01) return; const x0 = Math.min(P[a * 3], P[b * 3], P[c * 3]), x1 = Math.max(P[a * 3], P[b * 3], P[c * 3]), z0 = Math.min(P[a * 3 + 2], P[b * 3 + 2], P[c * 3 + 2]), z1 = Math.max(P[a * 3 + 2], P[b * 3 + 2], P[c * 3 + 2]), i0 = Math.max(0, Math.floor((x0 - w) / Q)), i1 = Math.min(nx - 1, Math.floor((x1 - w) / Q)), j0 = Math.max(0, Math.floor((-z1 - s) / Q)), j1 = Math.min(ny - 1, Math.floor((-z0 - s) / Q)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * nx + i); };
        for (let t = 0; t < I.length; t += 3) cells(t, q => { count[q + 1]++; }); for (let i = 1; i < count.length; i++) count[i] += count[i - 1];
        const at = count.slice(), list = new Uint32Array(count[count.length - 1]); for (let t = 0; t < I.length; t += 3) cells(t, q => { list[at[q]++] = t; }); this.first = count; this.list = list; this.P = P; this.I = I;
    }
    cell(x, y, f) { const i = Math.floor((x - this.w) / this.Q), j = Math.floor((y - this.s) / this.Q); if (i < 0 || j < 0 || i >= this.nx || j >= this.ny) return; const q = j * this.nx + i; for (let n = this.first[q]; n < this.first[q + 1]; n++) f(this.list[n]); }
    // The highest ground at a place that is not above `top`. Houses count as their box.
    suelo(x, y, top) {
        const { P, I, Y, city } = this; let z = city.G.at(x, y); const pz = -y;
        this.cell(x, y, t => { const a = I[t], b = I[t + 1], c = I[t + 2], ax = P[a * 3], az = P[a * 3 + 2], bx = P[b * 3], bz = P[b * 3 + 2], cx = P[c * 3], cz = P[c * 3 + 2], d = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz); if (Math.abs(d) < 1e-4) return; const u = ((bz - cz) * (x - cx) + (cx - bx) * (pz - cz)) / d, v = ((cz - az) * (x - cx) + (ax - cx) * (pz - cz)) / d; if (u < -.001 || v < -.001 || u + v > 1.001) return; const h = Y[a] * u + Y[b] * v + Y[c] * (1 - u - v); if (h > z && h <= top) z = h; });
        const h = this.techo(x, y); if (h !== null && h <= top && h > z) z = h; return z;
    }
    techo(x, y) { const h = this.city.ocupa.casa(x, y, this.year); return h && !h.tree ? h.z + h.h * (h.kind === 'insula' || h.kind === 'adobe' || h.kind === 'casaj' || h.kind === 'cupulas' ? 1 : .86) : null; }
    // The first wall on a level line from (x, y) at height z: [distance, normal x, normal y], or null.
    muro(x, y, z, dx, dy, far) {
        const { P, I, Y, city } = this; let best = far, nx = 0, ny = 0; const ox = x, oz = -y, ex = dx, ez = -dy, seen = [];
        const test = t => {
            const a = I[t], b = I[t + 1], c = I[t + 2], ya = Y[a] - z, yb = Y[b] - z, yc = Y[c] - z; if (ya > 0 === yb > 0 && yb > 0 === yc > 0) return;
            const S = [], cut = (p, q, yp, yq) => { if (yp > 0 !== yq > 0) { const k = yp / (yp - yq); S.push(mix(P[p * 3], P[q * 3], k), mix(P[p * 3 + 2], P[q * 3 + 2], k)); } }; cut(a, b, ya, yb); cut(b, c, yb, yc); cut(c, a, yc, ya); if (S.length < 4) return;
            const sx = S[2] - S[0], sz = S[3] - S[1], d = ex * sz - ez * sx; if (Math.abs(d) < 1e-7) return; const k = ((S[0] - ox) * sz - (S[1] - oz) * sx) / d, u = ((S[0] - ox) * ez - (S[1] - oz) * ex) / d; if (k < 0 || k > best || u < -.01 || u > 1.01) return; best = k; const L = Math.hypot(sx, sz) || 1; nx = sz / L; ny = sx / L; if (nx * dx + ny * dy > 0) { nx = -nx; ny = -ny; }
        };
        const n = Math.ceil(far / 4) + 1; for (let i = 0; i <= n; i++) { const qx = x + dx * far * i / n, qy = y + dy * far * i / n, k = Math.floor((qx - this.w) / this.Q) * 9999 + Math.floor((qy - this.s) / this.Q); if (!seen.includes(k)) { seen.push(k); this.cell(qx, qy, test); } }
        const inHouse = city.ocupa.casa(x, y, this.year); for (let i = 1; i <= Math.ceil(far / .2); i++) { const k = Math.min(far, i * .2); if (k >= best) break; const h = city.ocupa.casa(x + dx * k, y + dy * k, this.year); if (!h || h === inHouse) continue; if (h.tree) { best = k; nx = -dx; ny = -dy; break; } if (this.techo(x + dx * k, y + dy * k) < z) continue; const lx = (x + dx * k - h.x) * h.cos + (y + dy * k - h.y) * h.sin, ly = -(x + dx * k - h.x) * h.sin + (y + dy * k - h.y) * h.cos, side = h.w / 2 - Math.abs(lx) < h.d / 2 - Math.abs(ly); const ux = side ? Math.sign(lx) : 0, uy = side ? 0 : Math.sign(ly); nx = ux * h.cos - uy * h.sin; ny = ux * h.sin + uy * h.cos; best = Math.max(0, k - .1); break; }
        return best < far ? [best, nx, ny] : null;
    }
}

/* The traveller: tunic, cloak with a hood, bag and staff. */
function viajero() {
    const part = draw => { const p = new Pluma(); p.start(0, 0, 0, 0, [0, 0, 0, 0], 0); draw(p); const g = p.geometry(); g.deleteAttribute('aLife'); g.deleteAttribute('aBase'); return new T.Mesh(g, null); };
    const PIEL = '#b98058', LINO = '#ece2cb', CAPA = '#6e3b2e', CUERO = '#5d3f2a', B = { cap: false };
    const root = new T.Group(), torso = part(p => { p.cyl(0, 0, .26, .17, .5, .48, 14, LINO, { ...B, ry: .8 }); p.cyl(0, 0, .17, .215, .98, .4, 14, LINO, { ...B, ry: .7 }); p.cyl(0, 0, .215, .08, 1.38, .1, 14, LINO, { ry: .7 }); p.cyl(0, 0, .185, .185, .95, .07, 14, CUERO, { ...B, ry: .78 }); p.box(.2, -.02, .1, .2, .78, .2, CUERO); p.face([[-.19, -.155, 1.4], [-.13, -.16, 1.42], [.2, -.16, .98], [.14, -.155, .96]], CUERO); });
    const head = part(p => { p.cyl(0, 0, .055, .055, -.1, .12, 9, PIEL, B); p.cyl(0, -.01, .07, .105, 0, .1, 12, PIEL, B); p.dome(0, -.01, .105, .1, .13, PIEL, 12, 4); p.box(0, -.115, .03, .04, .07, .05, PIEL); p.dome(0, .025, .145, .05, .24, CAPA, 14, 5); p.cyl(0, .03, .2, .145, -.12, .17, 14, CAPA, B); p.face([[-.09, -.105, .02], [.09, -.105, .02], [.075, -.125, .15], [-.075, -.125, .15]], PIEL); for (const s of [-1, 1]) p.box(s * .035, -.127, .022, .01, .1, .014, '#2a2019'); });
    const capa = part(p => { const n = 9, W = [[.16, 1.42, .1], [.26, 1.2, .17], [.3, .9, .21], [.34, .55, .27]]; for (let j = 0; j < 3; j++) for (let i = 0; i < n; i++) { const P = (a, k) => { const u = (k / n - .5) * 2.7, [r, z, o] = W[a]; return [r * Math.sin(u), r * .72 * Math.cos(u) + o * .25 + .012 * Math.cos(k * 3.1) * a, z]; }; p.face([P(j + 1, i), P(j, i), P(j, i + 1), P(j + 1, i + 1)], i % 2 ? CAPA : '#79443a'); } });
    const limb = (x, z, draw) => { const m = part(draw); m.position.set(x, z, 0); return m; };
    const leg = s => limb(s * .1, .88, p => { p.cyl(0, 0, .07, .09, -.45, .45, 9, PIEL, B); }), shin = () => limb(0, -.43, p => { p.cyl(0, 0, .05, .07, -.37, .4, 9, PIEL, B); p.cyl(0, 0, .06, .065, -.38, .12, 9, CUERO, B); p.box(0, -.05, .1, .27, -.44, .08, CUERO); });
    const arm = s => limb(s * .24, 1.4, p => { p.cyl(0, 0, .062, .075, -.3, .32, 9, LINO, B); }), fore = () => limb(0, -.28, p => { p.cyl(0, 0, .04, .05, -.24, .27, 8, PIEL, B); p.cyl(0, 0, .046, .052, -.22, .12, 8, CUERO, B); p.box(0, -.01, .07, .09, -.34, .12, PIEL); });
    const L = [-1, 1].map(s => { const a = leg(s), b = shin(); a.add(b); root.add(a); return [a, b]; }), A = [-1, 1].map(s => { const a = arm(s), b = fore(); a.add(b); root.add(a); return [a, b]; });
    capa.geometry.translate(0, -1.42, 0); head.position.set(0, 1.53, 0); root.rotation.order = 'YXZ'; root.add(torso, head, capa); return { root, torso, head, capa, L, A, meshes: [torso, head, capa, ...L.flat(), ...A.flat()] };
}

export class Paseo {
    constructor({ stage, canvas, cam, calm }) {
        Object.assign(this, { stage, canvas, cam, calm, on: false, keys: new Set(), stick: null, look: null, vx: 0, vy: 0, yaw: 0, pitch: .16, face: 0, step: 0, climb: 0, push: 0, fall: 0, back: 4.6 });
        this.pos = new T.Vector3(); this.cuerpo = null; const pad = this.pad = document.createElement('div'); pad.className = 'stick'; pad.hidden = true; pad.appendChild(document.createElement('i')); stage.appendChild(pad);
        const code = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ShiftLeft: 'run', ShiftRight: 'run' };
        addEventListener('keydown', e => { if (this.on && code[e.code] && !e.metaKey && !e.ctrlKey) { this.keys.add(code[e.code]); e.preventDefault(); } }); addEventListener('keyup', e => this.keys.delete(code[e.code])); addEventListener('blur', () => this.keys.clear());
        canvas.addEventListener('pointerdown', e => {
            if (!this.on) return; const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
            if (e.pointerType !== 'mouse' && x < r.width * .5 && !this.stick && y > r.height * .3) { this.stick = { id: e.pointerId, x, y, dx: 0, dy: 0 }; pad.style.left = x + 'px'; pad.style.top = y + 'px'; pad.hidden = false; pad.firstChild.style.transform = ''; } else if (!this.look) this.look = { id: e.pointerId, x, y };
            canvas.setPointerCapture(e.pointerId);
        });
        canvas.addEventListener('pointermove', e => {
            if (!this.on) return; const r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, s = this.stick, l = this.look;
            if (s && s.id === e.pointerId) { const d = Math.hypot(x - s.x, y - s.y), k = Math.min(1, 52 / (d || 1)); s.dx = (x - s.x) * k / 52; s.dy = (y - s.y) * k / 52; pad.firstChild.style.transform = `translate(${s.dx * 52}px, ${s.dy * 52}px)`; }
            else if (l && l.id === e.pointerId) { this.yaw -= (x - l.x) * .0062; this.pitch = clamp(this.pitch + (y - l.y) * .0045, -.95, 1.15); l.x = x; l.y = y; }
        });
        const up = e => { if (this.stick && this.stick.id === e.pointerId) { this.stick = null; pad.hidden = true; } if (this.look && this.look.id === e.pointerId) this.look = null; }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
        canvas.addEventListener('wheel', e => { if (this.on) { e.preventDefault(); this.back = clamp(this.back * (1 + e.deltaY * .001), 0, 14); if (this.back < 1) this.back = e.deltaY > 0 ? 1.4 : .01; } }, { passive: false });
    }
    // Starts at the free place nearest to (x, y), looking to (lx, ly).
    start(city, year, mat, dep, x, y, lx, ly, encima) {
        if (!this.sol || this.sol.city !== city) this.sol = new Solidos(city, year); else if (Math.abs(this.sol.year - year) > .5) this.sol.hacer(year);
        if (!this.cuerpo) this.cuerpo = viajero(); this.cuerpo.meshes.forEach(m => { m.material = mat; m.customDepthMaterial = dep; m.castShadow = m.receiveShadow = true; }); city.group.add(this.cuerpo.root); this.city = city;
        let best = [x, y], ok = !!encima; for (let r = 0; r < 320 && !ok; r += 3) for (let i = 0; i < 12 && !ok; i++) { const a = i / 12 * 6.283 + r, X = x + r * Math.cos(a), Y = y + r * Math.sin(a), z = city.G.at(X, Y); if (!city.ocupa.casa(X, Y, year, 1.6) && !city.wet(X, Y, 1.5, year) && this.sol.suelo(X, Y, z + 90) < z + 2.4 && ![0, 1.57, 3.14, 4.71].some(q => this.sol.muro(X, Y, z + 1.2, Math.cos(q), Math.sin(q), 2.2))) { best = [X, Y]; ok = true; } }
        this.pos.set(best[0], this.sol.suelo(best[0], best[1], city.G.at(...best) + (encima ? 60 : 2.5)), -best[1]); this.yaw = Math.atan2(-(lx - best[0]), ly - best[1]); this.face = this.yaw; this.pitch = .1; this.on = true; this.fall = this.push = this.climb = this.vx = this.vy = 0; this.back = Math.min(5, Math.max(3.6, this.back)); this.d = this.back; this.camera(1);
    }
    stop() { this.on = false; this.keys.clear(); this.stick = this.look = null; this.pad.hidden = true; if (this.cuerpo) this.cuerpo.root.removeFromParent(); }
    año(y) { if (this.on && this.sol && Math.abs(this.sol.year - y) > 1) { this.sol.hacer(y); const z = this.sol.suelo(this.pos.x, -this.pos.z, this.pos.y + 3); if (z > this.pos.y) this.pos.y = z; } }
    get x() { return this.pos.x; } get y() { return -this.pos.z; }
    frame(dt) {
        const K = this.keys; let sx = (K.has('r') ? 1 : 0) - (K.has('l') ? 1 : 0), sy = (K.has('u') ? 1 : 0) - (K.has('d') ? 1 : 0), run = K.has('run'); if (this.stick) { sx = this.stick.dx; sy = -this.stick.dy; run = Math.hypot(sx, sy) > .93; }
        const m = Math.hypot(sx, sy), c = Math.cos(this.yaw), s = Math.sin(this.yaw); let wx = 0, wy = 0; if (m > .12) { const v = (run ? CORRER : ANDAR) * Math.min(1, m) / m; wx = (sx * c - sy * s) * v; wy = (sx * s + sy * c) * v; }
        const q = 1 - Math.exp(-dt * 9); this.vx = mix(this.vx, wx, q); this.vy = mix(this.vy, wy, q); let v = Math.hypot(this.vx, this.vy); const moving = v > .15, P = this.pos; this.climbing = false;
        if (moving) {
            let dx = this.vx * dt, dy = this.vy * dt; const ux = this.vx / v, uy = this.vy / v; let blocked = false;
            for (let i = 0; i < 2; i++) { const L = Math.hypot(dx, dy); if (L < 1e-5) break; const h = this.sol.muro(P.x, -P.z, P.y + ALTO + .05, dx / L, dy / L, L + RADIO); if (!h) break; blocked = true; const k = dx * h[1] + dy * h[2]; if (!i) this.hit = [h[1], h[2], -(ux * h[1] + uy * h[2])]; dx -= h[1] * k; dy -= h[2] * k; if (i) dx = dy = 0; }
            const [w, so, e, n] = this.city.caja, nx = clamp(P.x + dx, w + 4, e - 4), ny = clamp(-P.z + dy, so + 4, n - 4); if (!this.city.wet(nx, ny, 0, this.sol.year) || this.sol.suelo(nx, ny, P.y + ALTO) > this.city.G.at(nx, ny) + (this.city.C.tierra ? .15 : 1)) { P.x = nx; P.z = -ny; }
            if (blocked && this.hit[2] > .55 && m > .5) { this.push += dt; if (this.push > .22) { this.climbing = true; P.y += TREPAR * dt * (run ? 1.5 : 1); this.fall = 0; this.face = Math.atan2(this.hit[0], -this.hit[1]); } } else this.push = Math.max(0, this.push - dt * 3);
            if (!this.climbing) { let t = Math.atan2(-this.vx, this.vy) - this.face; t = Math.atan2(Math.sin(t), Math.cos(t)); this.face += t * (1 - Math.exp(-dt * 11)); }
        } else this.push = 0;
        const z = this.sol.suelo(P.x, -P.z, P.y + ALTO); if (z >= P.y - .02) { if (!this.climbing || z > P.y) P.y = Math.min(z, P.y + Math.max(4.5, v * 1.1) * dt); this.fall = 0; } else if (!this.climbing) { if (P.y - z < .45 && !this.fall) P.y = Math.max(z, P.y - 7 * dt); else { this.fall += 15 * dt; P.y = Math.max(z, P.y - this.fall * dt); if (P.y === z) this.fall = 0; } }
        this.pose(dt, v); this.camera(1 - Math.exp(-dt * 10)); return moving || this.fall || this.look;
    }
    pose(dt, v) {
        const b = this.cuerpo; b.root.position.copy(this.pos); b.root.rotation.y = this.face + Math.PI; const run = clamp((v - ANDAR) / (CORRER - ANDAR), 0, 1); this.step += this.climbing ? dt * 6 : v * dt * mix(2.15, 1.25, run); const a = Math.sin(this.step), air = this.fall > 3, k = Math.min(1, v / 1.5), A = mix(.5, .95, run) * k;
        // The pen looks to -y, which is +z here.
        if (this.climbing) { [0, 1].forEach(i => { const s = i ? 1 : -1; b.A[i][0].rotation.x = -2.7 + s * a * .35; b.A[i][1].rotation.x = -.35 - Math.max(0, s * a) * .5; b.L[i][0].rotation.x = -.7 - s * a * .5; b.L[i][1].rotation.x = 1.1 + s * a * .4; }); b.root.rotation.x = 0; b.capa.position.y = 1.42; b.capa.rotation.x = .05; return; }
        [0, 1].forEach(i => { const s = i ? 1 : -1, f = s * a; b.L[i][0].rotation.x = air ? -.5 * (i ? 1 : .2) : -f * A; b.L[i][1].rotation.x = air ? .7 : Math.max(0, Math.cos(this.step) * s) * A * 1.25 + run * .25 * k; b.A[i][0].rotation.x = air ? -.8 : f * A * .8; b.A[i][1].rotation.x = -.15 - run * 1.05 * k; b.A[i][0].rotation.z = s * (air ? .9 : .09); });
        b.root.position.y += Math.abs(Math.cos(this.step)) * .045 * k; b.root.rotation.x = run * .13 * k; b.capa.rotation.x = (.06 + run * .32) * k + Math.sin(this.step * 2) * .03 * k; b.capa.position.set(0, 1.42, 0);
    }
    camera(q) {
        const c = this.cam, h = this.pos.y + 1.68, cp = Math.cos(this.pitch), dx = Math.sin(this.yaw) * cp, dy = -Math.cos(this.yaw) * cp, dz = Math.sin(this.pitch); let D = this.back * (c.aspect < 1 ? 1.25 : 1);
        if (D > .5) { const w = this.sol.muro(this.pos.x, -this.pos.z, h, dx / cp, dy / cp, D + .4); if (w) D = Math.max(.7, (w[0] - .35) / cp); } this.d = D < this.d ? D : mix(this.d, D, q * .5); D = this.d;
        const side = D > 1.5 ? .42 : 0, x = this.pos.x + dx * D + Math.cos(this.yaw) * side, y = -this.pos.z + dy * D + Math.sin(this.yaw) * side; let z = h + dz * D; const g = this.city.G.at(x, y) + .35; if (z < g) z = g;
        c.position.set(x, z, -y); const far = 12; c.lookAt(x - dx * far, z - dz * far, -(y - dy * far)); this.cuerpo.root.visible = D > .9;
    }
}
