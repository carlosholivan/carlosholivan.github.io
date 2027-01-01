// Writes js/historia-tiempo.js: the years of every map and of every period of a city, so that the pages can join them without loading the stories.
// node .github/historia/tiempo.js          (--check only says if the file is up to date)
const fs = require('fs'), path = require('path');
process.chdir(path.join(__dirname, '../..'));
const window = { RELATOS: {} }, load = f => new Function('window', fs.readFileSync(f, 'utf8'))(window);
(async () => {
    load('js/historia-mapa-indice.js'); load('js/historia-ciudades-indice.js');
    const relatos = {}, ciudades = {};
    for (const [id] of window.RELATOS_INDICE.flatMap(g => g[1])) { load(`js/historia-mapa-${id}.js`); relatos[id] = window.RELATOS[id].scenes.map(s => [s.title, s.beats[0].from, s.beats[s.beats.length - 1].to]); }
    for (const c of window.CIUDADES_INDICE) ciudades[c.id] = (await import(path.resolve(`js/historia-ciudad-${c.id}.js`))).default.fases.map(f => [Math.floor(f.año), f.corto, f.titulo]);
    const rows = o => Object.entries(o).map(([k, v]) => `    '${k}': ${JSON.stringify(v)}`).join(',\n');
    const text = `/* Written by .github/historia/tiempo.js. Do not edit.\n   relatos: [title, first year, last year] of each map. ciudades: [year, short name, title] of each period; -45 is 46 BC there. */\nwindow.TIEMPO = {\nrelatos: {\n${rows(relatos)}\n},\nciudades: {\n${rows(ciudades)}\n}\n};\n`;
    const file = 'js/historia-tiempo.js', same = fs.existsSync(file) && fs.readFileSync(file, 'utf8') === text;
    if (process.argv.includes('--check')) { console.log(same ? 'OK' : file + ' is old: run node .github/historia/tiempo.js'); process.exitCode = same ? 0 : 1; } else { fs.writeFileSync(file, text); console.log(text.length); }
})();
