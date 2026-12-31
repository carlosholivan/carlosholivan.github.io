/* Builds data/historia.json for historia.html from the Cliopatria dataset (CC BY 4.0).

     git clone --depth 1 https://github.com/Seshat-Global-History-Databank/cliopatria
     unzip cliopatria/cliopatria.geojson.zip
     npm install --no-save topojson-server
     node --max-old-space-size=8000 .github/historia/build.js cliopatria.geojson data/historia.json

   Changes to the data: coordinates rounded to about 0.01°, borders shared by several shapes stored once,
   alliances and vassalages (Type RELATION) left out, names translated by names_es.py. */
'use strict';
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { topology } = require(require.resolve('topojson-server', { paths: [process.cwd(), __dirname] }));

const COLORS = 16;     // as many as PALETTE in js/historia.js
const source = JSON.parse(fs.readFileSync(process.argv[2])).features.filter(f => f.properties.Type === 'POLITY');

// Names in brackets are unions such as (British Empire). Their members cover them, so only members are drawn.
const bare = name => name.replace(/^\((.*)\)$/, '$1');
const isUnion = f => f.properties.Name.startsWith('(');
const unions = source.filter(isUnion), leaves = source.filter(f => !isUnion(f));
const unionsByName = new Map();
unions.forEach(f => {
    const n = f.properties.Name;
    unionsByName.set(n, (unionsByName.get(n) || []).concat(f));
});

// The outermost union that a shape belongs to in its first year, or null.
function unionOf(properties) {
    let best = null;
    properties.MemberOf.split(';').filter(Boolean).forEach(name => {
        const u = (unionsByName.get(name) || []).find(f =>
            f.properties.FromYear <= properties.FromYear && properties.FromYear <= f.properties.ToYear);
        if (u && (!best || u.properties.Area > best.properties.Area)) best = u;
    });
    return best && best.properties.Name;
}

const names = [...new Set(source.map(f => bare(f.properties.Name)))].sort();
const run = spawnSync('python3', ['-I', path.join(__dirname, 'names_es.py')], { input: JSON.stringify(names), encoding: 'utf8' });
if (run.status) throw new Error(run.stderr);
const spanish = JSON.parse(run.stdout);
const idOf = new Map(names.map((name, i) => [name, i]));

const topo = topology({ p: { type: 'FeatureCollection', features: leaves } }, 36001);
const { scale, translate } = topo.transform;
const lonLat = topo.arcs.map(arc => {
    let x = 0, y = 0;
    return arc.map(([dx, dy]) => [(x += dx) * scale[0] + translate[0], (y += dy) * scale[1] + translate[1]]);
});

// ---------- A point well inside the largest outline, for the label ----------

function ringPoints(ring) {
    return ring.flatMap(i => (i < 0 ? lonLat[~i].slice().reverse() : lonLat[i]).slice(0, -1));
}
function ringArea(p) {
    let sum = 0;
    p.forEach((a, i) => { const b = p[(i + 1) % p.length]; sum += (a[0] * b[1] - b[0] * a[1]) * Math.cos((a[1] + b[1]) * Math.PI / 360); });
    return Math.abs(sum) / 2;
}
// Distance to the outline, negative outside.
function depth(x, y, p, k) {
    let near = Infinity, inside = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const ax = p[i][0], ay = p[i][1], bx = p[j][0], by = p[j][1];
        if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
        const dx = (bx - ax) * k, dy = by - ay, px = (x - ax) * k, py = y - ay;
        const t = Math.max(0, Math.min(1, (px * dx + py * dy) / (dx * dx + dy * dy || 1)));
        near = Math.min(near, (px - t * dx) ** 2 + (py - t * dy) ** 2);
    }
    return inside ? Math.sqrt(near) : -Math.sqrt(near);
}
function labelPoint(polygons) {
    let best = null, size = -1;
    polygons.forEach(polygon => {
        const p = ringPoints(polygon[0]), a = ringArea(p);
        if (a > size) { size = a; best = p; }
    });
    const xs = best.map(q => q[0]), ys = best.map(q => q[1]);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.cos((y0 + y1) / 2 * Math.PI / 180), N = 14;
    let at = [(x0 + x1) / 2, (y0 + y1) / 2], score = -Infinity;
    for (let pass = 0; pass < 3; pass++) {
        const w = (x1 - x0) / N, h = (y1 - y0) / N;
        for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
            const x = x0 + i * w, y = y0 + j * h, d = depth(x, y, best, k);
            if (d > score) { score = d; at = [x, y]; }
        }
        x0 = at[0] - w; x1 = at[0] + w; y0 = at[1] - h; y1 = at[1] + h;
    }
    return at.map(v => Math.round(v * 10) / 10);
}

// ---------- Records ----------

const wiki = [], wikiId = new Map();
function wikiOf(title) {
    if (!wikiId.has(title)) { wikiId.set(title, wiki.length); wiki.push(title); }
    return wikiId.get(title);
}
const row = (p, group, at, shape) =>
    [idOf.get(bare(p.Name)), p.FromYear, p.ToYear, Math.round(p.Area), group, wikiOf(p.Wikipedia), at, shape];

const records = topo.objects.p.geometries.map(g => {
    const polygons = g.type === 'Polygon' ? [g.arcs] : g.arcs;
    const union = unionOf(g.properties);
    return row(g.properties, union ? idOf.get(bare(union)) : -1, labelPoint(polygons), polygons.flat());
});
// Neighbouring arcs mostly have neighbouring numbers, so the file stores the differences.
const differences = ring => ring.map((a, i) => (i ? a - ring[i - 1] : a));
// The unions keep their area and article, without a shape.
const unionRows = unions.filter(f => !unionOf(f.properties)).map(f => row(f.properties, -1, null, 0));

// ---------- Colours: empires that ever share a border differ if possible ----------

const users = new Map();
records.forEach((r, i) => new Set(r[7].flat().map(a => (a < 0 ? ~a : a))).forEach(a => {
    if (!users.has(a)) users.set(a, []);
    users.get(a).push(i);
}));
const owner = r => (r[4] < 0 ? r[0] : r[4]);
const conflicts = names.map(() => new Map()), weight = names.map(() => 0);
records.forEach(r => { weight[owner(r)] += r[3] * (r[2] - r[1] + 1); });
users.forEach(list => {
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const a = records[list[i]], b = records[list[j]], x = owner(a), y = owner(b);
        const years = Math.min(a[2], b[2]) - Math.max(a[1], b[1]) + 1;
        if (x === y || years <= 0) continue;
        conflicts[x].set(y, (conflicts[x].get(y) || 0) + years);
        conflicts[y].set(x, (conflicts[y].get(x) || 0) + years);
    }
});
const color = names.map(() => -1), used = Array(COLORS).fill(0);
names.map((_, i) => i).sort((a, b) => weight[b] - weight[a]).forEach(i => {
    const cost = Array(COLORS).fill(0);
    conflicts[i].forEach((years, j) => { if (color[j] >= 0) cost[color[j]] += years; });
    let best = 0;
    for (let c = 1; c < COLORS; c++) if (cost[c] < cost[best] || (cost[c] === cost[best] && used[c] < used[best])) best = c;
    color[i] = best;
    used[best]++;
});

const out = {
    scale, translate,
    arcs: topo.arcs.map(arc => arc.flat()),
    names: names.map((name, i) => [spanish[i], name, color[i]]),
    wiki, records: records.map(r => r.with(7, r[7].map(differences))), unions: unionRows
};
fs.mkdirSync(path.dirname(process.argv[3]), { recursive: true });
fs.writeFileSync(process.argv[3], JSON.stringify(out));
console.log(records.length, 'shapes,', names.length, 'names,', fs.statSync(process.argv[3]).size, 'bytes');
