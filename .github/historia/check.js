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
require(path.join(root, 'js/historia-relaciones.js'));
const exact = new Set(links.map(l => l[0] + '>' + l[1])), sourced = Object.keys(window.HITOS.linkSources);
for (const pair of sourced) if (!exact.has(pair)) bad('source for unknown link ' + pair);
for (const id of ids.keys()) if (!linked.has(id)) bad(id + ': no links');
for (const [title, , steps] of threads) {
    steps.forEach(id => { if (!ids.has(id)) bad(title + ': unknown ' + id); });
}
for (const id of Object.keys(sources)) {
    if (!ids.has(id)) bad('source for unknown ' + id);
    if (!sources[id].length || !sources[id].every(s => /^[wem]:./.test(s))) bad(id + ': source');
}
// js/historia-paises.js
require(path.join(root, 'js/historia-paises.js'));
fs.readdirSync(path.join(root, 'js')).filter(f => /^historia-paises-.*\.js$/.test(f)).forEach(f => require(path.join(root, 'js', f)));
require(path.join(root, 'js/world-map-data.js'));
const { changes, list: countries } = window.PAISES, uses = {}, known = new Set();
const cited = (where, codes) => { if (!codes || !codes.length || !codes.every(s => /^[wem]:./.test(s))) bad(where + ': source'); };
for (const id of Object.keys(changes)) { if (changes[id].length !== 4) bad('change ' + id); cited(id, changes[id][3]); }
for (const c of countries) {
    if (known.has(c.id)) bad('country ' + c.id + ': repeated id');
    known.add(c.id);
    if (!c.name || !c.today || !c.debate || !window.WORLD_MAP.countries[c.code]) bad(c.id + ': incomplete');
    cited(c.id, c.sources);
    if (c.polity && !nameId.has(c.polity)) bad(c.id + ': no polity ' + c.polity);
    for (const step of c.steps) {
        const [when, change, title, why, did, left, hitos, from] = step, year = [].concat(when)[0], where = c.id + ' ' + year;
        if (step.length !== 8 || !title || !why || !did || !left) bad(where + ': incomplete');
        if (!(year >= -3400 && year <= 2024 && year)) bad(where + ': year');
        if (change && !changes[change]) bad(where + ': change ' + change);
        if (change) (uses[change] = uses[change] || new Set()).add(c.id);
        hitos.forEach(id => { if (!ids.has(id)) bad(where + ': milestone ' + id); });
        cited(where, from);
    }
}
for (const id of Object.keys(changes)) if (!uses[id] || uses[id].size < 2) bad('change ' + id + ': fewer than two countries');
console.log(countries.length, 'countries,', countries.reduce((n, c) => n + c.steps.length, 0), 'steps,', Object.keys(changes).length, 'shared changes');
console.log(Object.keys(sources).length, 'milestones with sources');
console.log(list.length, 'milestones,', links.length, 'links (' + sourced.length + ' with sources),', threads.length, 'threads');
problems.forEach(p => console.log('PROBLEM', p));
process.exitCode = problems.length ? 1 : 0;
