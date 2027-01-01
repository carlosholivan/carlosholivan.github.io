/* Under the text of a period of a city: the maps that tell those years, the people who lived then and the other cities that stood at the same time.
   Uses js/historia-tiempo.js and loads js/historia-texto-<story>.js only for the stories of the city. */
(function () {
    'use strict';
    var App = window.HistoriaApp, el = App.el, NAMES = {}, loading = {}, now = '';
    window.TEXTOS = window.TEXTOS || {};
    window.RELATOS_INDICE.forEach(function (g) { g[1].forEach(function (s) { NAMES[s[0]] = s[1]; }); });
    var PAIS = { camboya: 'Camboya', italia: 'Italia', irak: 'Irak', israel: 'Israel', palestina: 'Palestina', grecia: 'Grecia', egipto: 'Egipto', china: 'China', mexico: 'México', guatemala: 'Guatemala', turquia: 'Turquía', iran: 'Irán', peru: 'Perú', tunez: 'Túnez', jordania: 'Jordania', espana: 'España', zimbabue: 'Zimbabue', pakistan: 'Pakistán', japon: 'Japón', mali: 'Malí' };
    function text(id) {
        return loading[id] = loading[id] || new Promise(function (done) { var s = document.createElement('script'); s.src = 'js/historia-texto-' + id + '.js'; s.onload = s.onerror = done; document.head.appendChild(s); });
    }
    function row(href, when, name, line) {
        var a = el(href ? 'a' : 'button', 'row'), t = el('span', 'row-text');
        if (href) a.href = href; else a.type = 'button';
        a.appendChild(el('span', 'when', when));
        t.appendChild(el('strong', '', name));
        t.appendChild(el('span', 'small', line));
        a.appendChild(t);
        return a;
    }
    function person(p, story) {
        App.sheet(function (box) {
            var top = el('div', 'who'), h = el('h2', '', p[0]), b = el('a', 'btn wide', 'Ver en el mapa');
            h.tabIndex = -1;
            top.appendChild(h);
            top.appendChild(el('p', 'small', p[2]));
            box.appendChild(top);
            [['Quién fue', p[5]], ['Qué cambió', p[6]], ['Qué queda hoy', p[7]]].forEach(function (x, i) { var q = el('div', i === 2 ? 'fact left' : 'fact'); q.appendChild(el('h3', '', x[0])); q.appendChild(el('p', '', x[1])); box.appendChild(q); });
            b.href = 'historia-mapa.html#' + story + '-' + p[3];
            box.appendChild(b);
        });
    }
    function years(m) { return App.year(m[1]) + ' a ' + App.year(m[2]); }

    window.epocaDeCiudad = function (id, i) {
        var box = document.getElementById('worldThen'), c = window.CIUDADES_INDICE.filter(function (x) { return x.id === id; })[0], F = window.TIEMPO.ciudades[id], y = F[i][0], key = now = id + i;
        var stories = c.relatos.map(function (r) { return r[0]; }).filter(function (s, n, all) { return all.indexOf(s) === n; }), maps = [], today = y > 1950;
        // The map of each story that contains the year; the narrowest first.
        stories.forEach(function (s) {
            var best = null;
            window.TIEMPO.relatos[s].forEach(function (m, n) { if (m[1] <= y && y <= m[2] + (today ? 10 : 0) && (!best || m[2] - m[1] < best.m[2] - best.m[1])) best = { s: s, n: n, m: m }; });
            if (best) maps.push(best);
        });
        box.textContent = '';
        box.appendChild(el('h3', '', today ? 'La historia completa' : 'Mientras tanto, en el mundo'));
        function part(title, rows) { if (!rows.length) return null; var h = el('h4', '', title), d = el('div', 'rows'); rows.forEach(function (r) { d.appendChild(r); }); box.appendChild(h); box.appendChild(d); return d; }
        if (!maps.length) maps = c.relatos.slice(0, 3).map(function (r) { return { s: r[0], n: r[1], m: window.TIEMPO.relatos[r[0]][r[1]] }; });
        part('En los mapas', maps.slice(0, 4).map(function (x) { return row('historia-mapa.html#' + x.s + '-' + (x.n + 1), x.m[1] < -9000 ? 'prehistoria' : App.year(x.m[1]), x.m[0], NAMES[x.s] + ', ' + years(x.m)); }));
        var folk = el('div');
        box.appendChild(folk);
        if (!today) part('En otras ciudades', window.CIUDADES_INDICE.filter(function (o) { return o.id !== id; }).map(function (o) {
            var f = window.TIEMPO.ciudades[o.id], near = 0;
            f.forEach(function (p, n) { if (Math.abs(p[0] - y) < Math.abs(f[near][0] - y)) near = n; });
            return { o: o, n: near, f: f[near], d: Math.abs(f[near][0] - y) };
        }).filter(function (x) { return x.d <= (y < -1000 ? 300 : 90); }).sort(function (a, b) { return a.d - b.d; }).slice(0, 4).map(function (x) { return row('#' + x.o.id + '-' + (x.n + 1), App.year(x.f[0] < 1 ? x.f[0] - 1 : x.f[0]), x.o.nombre, x.f[2]); }));
        if (today) { part('En el país de hoy', c.pais.map(function (p) { return row('historia.html#pais-' + p, 'hoy', PAIS[p], 'Por qué es como es, paso a paso'); })); return; }
        Promise.all(stories.map(text)).then(function () {
            if (now !== key) return;
            var list = [];
            stories.forEach(function (s) { ((window.TEXTOS[s] || {}).gente || []).forEach(function (p) { var d = Math.abs(p[4] - y); if (d <= (y < -1000 ? 200 : 70)) list.push([d, p, s]); }); });
            list = list.sort(function (a, b) { return a[0] - b[0]; }).slice(0, 5).sort(function (a, b) { return a[1][4] - b[1][4]; });
            if (!list.length) return;
            folk.appendChild(el('h4', '', 'Gente de esos años'));
            list.forEach(function (x) { var b = row('', App.year(x[1][4]), x[1][0], x[1][5].split('. ')[0].replace(/\.?$/, '.')); b.addEventListener('click', function () { person(x[1], x[2]); }); folk.appendChild(b); });
        });
    };
})();
