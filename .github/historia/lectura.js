// Checks js/historia-texto-*.js against the map stories: node .github/historia/lectura.js
const fs = require('fs'), path = require('path');
process.chdir(path.join(__dirname, '../..'));
const window = { RELATOS: {}, TEXTOS: {} }, wrong = [];
const load = f => new Function('window', fs.readFileSync(f, 'utf8'))(window);
load('js/historia-mapa-indice.js');
const ids = window.RELATOS_INDICE.flatMap(g => g[1].map(s => s[0])), people = new Map();
for (const id of ids) {
    load(`js/historia-mapa-${id}.js`);
    if (fs.existsSync(`js/historia-texto-${id}.js`)) load(`js/historia-texto-${id}.js`); else wrong.push(`${id}: no text`);
}
for (const id of ids) for (const p of (window.TEXTOS[id] || { gente: [] }).gente) {
    if (people.has(p[0])) wrong.push(`${p[0]}: in ${people.get(p[0])} and ${id}`);
    people.set(p[0], id);
}
let words = 0;
for (const id of ids) {
    const t = window.TEXTOS[id], scenes = window.RELATOS[id].scenes;
    if (!t) continue;
    if (t.lee.length !== scenes.length) wrong.push(`${id}: ${t.lee.length} texts for ${scenes.length} maps`);
    t.lee.forEach(x => words += x.split(/\s+/).length);
    const at = (name, map, year) => {
        const s = scenes[map - 1];
        if (!s) return wrong.push(`${id}, ${name}: no map ${map}`);
        if (year < s.beats[0].from - 1 || year > s.beats[s.beats.length - 1].to + 1) wrong.push(`${id}, ${name}: ${year} is outside map ${map} (${s.beats[0].from} to ${s.beats[s.beats.length - 1].to})`);
    };
    for (const p of t.gente) {
        if (p.length < 9 || p.length > 10 || !Array.isArray(p[8]) || !'gflrvc'.includes(p[1])) { wrong.push(`${id}, ${p[0]}: badly written`); continue; }
        at(p[0], p[3], p[4]);
        for (const n of p[8]) if (!people.has(n)) wrong.push(`${id}, ${p[0]}: ${n} does not exist`);
    }
    for (const o of t.otros || []) { if (!people.has(o[0])) wrong.push(`${id}: ${o[0]} does not exist`); at(...o); }
}
// The cards of the subjects.
window.SABER = {};
let cards = 0;
for (const [id, , groups] of window.RELATOS_TEMAS) {
    for (const g of groups) if (!window.RELATOS_INDICE.some(x => x[0] === g)) wrong.push(`${id}: no group ${g}`);
    load(`js/historia-saber-${id}.js`);
    for (const g of window.SABER[id].grupos) for (const f of g[1]) {
        cards++;
        if (f.length !== 6 || !f[3].every(x => x[0] && x[1])) { wrong.push(`${id}, ${f[1]}: badly written`); continue; }
        f[3].forEach(x => words += x[1].split(/\s+/).length);
        if (!f[4]) continue;
        const s = window.RELATOS[f[4][0]] && window.RELATOS[f[4][0]].scenes[f[4][1] - 1];
        if (!s) wrong.push(`${id}, ${f[1]}: no map ${f[4]}`);
        else if (f[4][2] < s.beats[0].from || f[4][2] > s.beats[s.beats.length - 1].to) wrong.push(`${id}, ${f[1]}: ${f[4][2]} is outside ${f[4][0]} ${f[4][1]} (${s.beats[0].from} to ${s.beats[s.beats.length - 1].to})`);
    }
}
for (const id of ids) if (!fs.existsSync(`images/historia/portadas/${id}.jpg`)) wrong.push(`${id}: no cover`);
console.log(`${cards} cards of subjects`);
console.log(`${people.size} people, ${words} words to read`);
wrong.forEach(w => console.log(w));
process.exit(wrong.length ? 1 : 0);
