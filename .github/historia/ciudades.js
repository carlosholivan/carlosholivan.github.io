/* Checks the cities in 3D: every city is complete, its years go in order, its shapes exist and its sources and links are well formed.
   usage: node .github/historia/ciudades.js [--titulos]   (--titulos prints the Wikipedia titles that are used) */
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..', '..');
(async () => {
    const load = f => import('file://' + path.join(root, 'js', f));
    globalThis.window = {}; require(path.join(root, 'js', 'historia-mapa-indice.js')); require(path.join(root, 'js', 'historia-ciudades-indice.js')); const CIUDADES = window.CIUDADES_INDICE;
    const code = ['historia-ciudad-formas.js', 'historia-ciudad-formas2.js', 'historia-ciudad-formas3.js', 'historia-ciudad-formas4.js', 'historia-ciudad-formas5.js', 'historia-ciudad-formas6.js', 'historia-ciudad-formas7.js'].map(f => fs.readFileSync(path.join(root, 'js', f), 'utf8')).join('\n');
    const bad = [], titles = {}; let places = 0, phases = 0;
    const say = (c, t) => bad.push(c + ': ' + t);
    // Two files of shapes must not use the same name: the later one would silently replace the earlier one.
    for (const key of ['FORMAS', 'PIEZAS']) { const seen = new Set(); for (const n of ['', '2', '3', '4', '5', '6', '7']) for (const k of Object.keys((await load(`historia-ciudad-formas${n}.js`))[key + n])) { if (seen.has(k)) say('formas' + n, 'repeated name ' + k); seen.add(k); } }
    for (const i of CIUDADES) {
        const C = (await load(`historia-ciudad-${i.id}.js`)).default, D = JSON.parse(fs.readFileSync(path.join(root, 'data', `ciudad-${i.id}.json`))), ids = new Set();
        if (!fs.existsSync(path.join(root, 'images/historia/ciudades', i.id + '.jpg'))) say(i.id, 'no cover');
        for (const [st, n] of i.relatos) { const r = window.RELATOS_INDICE.flatMap(g => g[1]).find(x => x[0] === st); if (!r || n >= r[2]) say(i.id, `no map ${st} ${n}`); }
        if (C.fases.length !== i.epocas) say(i.id, `index says ${i.epocas} phases, there are ${C.fases.length}`);
        C.fases.forEach((f, k) => { phases++; for (const key of ['corto', 'titulo', 'texto', 'gente', 'lee', 'vista']) if (!f[key]) say(i.id, `phase ${f.año} without ${key}`); if (k && f.año <= C.fases[k - 1].año) say(i.id, 'phases out of order at ' + f.año); });
        if (!(C.empieza >= 0 && C.empieza < C.fases.length)) say(i.id, 'bad first phase');
        for (const a of C.agua || []) if (a.forma && !D.formas[a.forma]) say(i.id, 'no outline ' + a.forma);
        for (const m of C.monumentos) {
            if (ids.has(m.id)) say(i.id, 'repeated id ' + m.id); ids.add(m.id);
            if (m.fin !== undefined && m.fin < m.de) say(i.id, m.id + ' ends before it begins');
            if (m.a !== undefined && m.a < (m.fin ?? m.de)) say(i.id, m.id + ' is lost before it is finished');
            if (m.tipo && !new RegExp(`(^|[\\s{,])${m.tipo}(\\s*[(:,}])`, 'm').test(code)) say(i.id, 'no shape ' + m.tipo);
            if (!m.nombre) continue;
            places++; if (!m.texto) say(i.id, m.id + ' without text'); if (!m.fuentes || !m.fuentes.length) say(i.id, m.id + ' without sources');
            for (const t of m.fuentes || []) if (typeof t === 'string') (titles[t] ??= new Set()).add(i.id); else if (!/^https:\/\//.test(t[1])) say(i.id, 'bad link ' + t);
        }
        for (const t of C.fuentes) { if (!/^https:\/\//.test(t[1])) say(i.id, 'bad link ' + t); if (/en\.wikipedia/.test(t[1])) (titles[decodeURIComponent(t[1].split('/wiki/')[1]).replace(/_/g, ' ')] ??= new Set()).add(i.id); }
        if (!C.documento || !C.documento.length) say(i.id, 'nothing in documento');
    }
    // The joins of cities, maps and countries: the years file is up to date, every country exists and every city has maps to show.
    const tiempo = require('child_process').spawnSync('node', [require('path').join(__dirname, 'tiempo.js'), '--check'], { encoding: 'utf8' }); if (tiempo.status) bad.push(tiempo.stdout);
    const paises = fs.readdirSync('js').filter(f => /^historia-paises/.test(f)).map(f => fs.readFileSync('js/' + f, 'utf8')).join('');
    for (const c of CIUDADES) { if (!c.pais?.length || !c.pais.every(p => paises.includes(`id: '${p}'`))) say(c.id, 'country'); if (!c.relatos.length) say(c.id, 'no story'); }
    if (process.argv.includes('--titulos')) for (const [t, s] of Object.entries(titles).sort()) console.log(t + ' | ' + [...s].join(' '));
    console.log(`${CIUDADES.length} cities, ${phases} phases, ${places} places, ${Object.keys(titles).length} Wikipedia pages`);
    if (bad.length) { console.log(bad.join('\n')); process.exit(1); }
    console.log('OK');
})();
