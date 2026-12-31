/* Checks js/historia-hitos*.js against data/historia.json: node .github/historia/check.js */
'use strict';
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../..');
global.window = {};
fs.readdirSync(path.join(root, 'js')).filter(f => /^historia-hitos.*\.js$/.test(f)).sort((a, b) => a.length - b.length)
    .forEach(f => require(path.join(root, 'js', f)));
const { kinds, list, links, threads, sources } = window.HITOS;
const data = JSON.parse(fs.readFileSync(path.join(root, 'data/historia.json')));
const nameId = new Map(data.names.map((n, i) => [n[1], i]));
const problems = [], ids = new Map(), linked = new Set(), pairs = new Set();
const bad = text => problems.push(text);
for (const m of list) {
    const [id, kind, from, to, lon, lat, title, text, polities, wiki] = m;
    if (ids.has(id)) bad(id + ': repeated');
    ids.set(id, m);
    if (!kinds[kind]) bad(id + ': kind ' + kind);
    if (!(from <= to && from >= -3400 && to <= 2024 && from && to)) bad(id + ': years');
    if (!(Math.abs(lon) <= 180 && Math.abs(lat) <= 90)) bad(id + ': place');
    if (!title || !text || !wiki) bad(id + ': empty text');
    const slack = to < 0 ? 100 : 1;
    for (const p of polities) {
        const n = nameId.get(p), rows = data.records.concat(data.unions).filter(r => r[0] === n);
        if (n === undefined) bad(id + ': no polity ' + p);
        // The map is sampled, so an empire may start or end a little later or earlier on it.
        else if (!rows.some(r => r[1] <= to + slack && from <= r[2] + slack)) {
            bad(id + ': ' + p + ' is on the map ' + Math.min(...rows.map(r => r[1])) + ' to ' + Math.max(...rows.map(r => r[2])));
        }
    }
}
for (const [a, b, text] of links) {
    for (const id of [a, b]) if (!ids.has(id)) bad('link to unknown ' + id);
    if (a === b || !text) bad('link ' + a + ' ' + b);
    const pair = [a, b].sort().join();
    if (pairs.has(pair)) bad('repeated link ' + pair);
    pairs.add(pair);
    linked.add(a).add(b);
}
for (const id of ids.keys()) if (!linked.has(id)) bad(id + ': no links');
for (const [title, , steps] of threads) {
    steps.forEach(id => { if (!ids.has(id)) bad(title + ': unknown ' + id); });
}
for (const id of Object.keys(sources)) {
    if (!ids.has(id)) bad('source for unknown ' + id);
    if (!sources[id].length || !sources[id].every(s => /^[wem]:./.test(s))) bad(id + ': source');
}
console.log(Object.keys(sources).length, 'milestones with sources');
console.log(list.length, 'milestones,', links.length, 'links,', threads.length, 'threads');
problems.forEach(p => console.log('PROBLEM', p));
process.exitCode = problems.length ? 1 : 0;
