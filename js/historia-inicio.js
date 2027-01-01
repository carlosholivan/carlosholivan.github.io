/* The start of historia-mapa.html: the story to go on with, a person a day, the cities and all the stories on one scale of time.
   What has been seen is kept in this browser only. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); }, App = window.HistoriaApp, el = App.el, GROUPS = window.RELATOS_INDICE;
    var seen = App.store('vistos') || {}, story = null, picked = '';
    var STORIES = [].concat.apply([], GROUPS.map(function (g) { return g[1]; }));
    function cover(id) { return 'images/historia/portadas/' + id + '.jpg'; }
    function count(id) { return (seen[id] || []).length; }

    function hero() {
        var last = App.store('ultimo'), s = STORIES.filter(function (x) { return last && x[0] === last[0]; })[0] || STORIES[0], at = last && s[0] === last[0] ? last[1] : 0;
        $('hero').href = '#' + s[0] + '-' + (at + 1);
        $('heroCover').src = cover(s[0]);
        $('heroLabel').textContent = last ? 'Sigue por el mapa ' + (at + 1) + ' de ' + s[2] : 'Empieza por el principio';
        $('heroTitle').textContent = s[1];
        $('heroMap').textContent = window.TIEMPO.relatos[s[0]][at][0];
        $('heroBar').style.width = count(s[0]) / s[2] * 100 + '%';
    }
    // A story is a line of the atlas: its name and its years. What has been seen is in red.
    function line(s) {
        var a = el('a', 'line'), top = el('span', 'line-top'), n = count(s[0]), maps = window.TIEMPO.relatos[s[0]], from = maps[0][1], to = maps[maps.length - 1][2];
        a.href = '#' + s[0] + '-1';
        top.appendChild(el('strong', '', s[1]));
        top.appendChild(el('span', 'small', n ? n + ' de ' + s[2] : s[2] + ' mapas'));
        a.appendChild(top);
        a.appendChild(App.span(maps.map(function (m, i) { return [m[1], m[2], (seen[s[0]] || []).indexOf(i) >= 0]; })));
        a.title = (from < -9000 ? 'Desde la prehistoria' : App.year(from)) + ' a ' + App.year(to);
        return a;
    }
    function list() {
        $('stories').textContent = '';
        GROUPS.filter(function (g) { return !picked || g[0] === picked; }).forEach(function (g) {
            $('stories').appendChild(el('h3', 'group', g[0]));
            g[1].forEach(function (s) { $('stories').appendChild(line(s)); });
        });
    }
    $('axis').appendChild(App.axis());
    [''].concat(GROUPS.map(function (g) { return g[0]; })).forEach(function (name) {
        var b = el('button', 'chip', name || 'Todo');
        b.type = 'button';
        b.setAttribute('aria-pressed', String(!name));
        b.addEventListener('click', function () {
            picked = name;
            document.querySelectorAll('#groups button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            list();
        });
        $('groups').appendChild(b);
    });

    // One person a day, told in full, and the names of eleven more.
    window.HistoriaGente.ready.then(function () {
        var all = window.HistoriaGente.all, now = new Date(), day = Math.floor((now - now.getTimezoneOffset() * 6e4) / 864e5), box = $('person'), more = el('p', 'names');
        if (!all.length) return;
        function pick(i) { return all[(day * 67 + i * 29) % all.length]; }
        function link(p, cls, text) { var b = el('button', cls, text || p.name); b.type = 'button'; b.addEventListener('click', function () { window.HistoriaGente.open(p); }); return b; }
        var p = pick(0);
        box.appendChild(link(p, 'person-name'));
        box.appendChild(el('p', 'small', p.dates));
        box.appendChild(el('p', 'person-text', p.who));
        box.appendChild(link(p, 'more', 'Qué cambió y qué queda hoy'));
        for (var i = 1; i < 12; i++) { var n = pick(i); more.appendChild(link(n, 'name')); if (i < 11) more.appendChild(document.createTextNode(', ')); }
        box.appendChild(more);
    });

    // The cities in 3D: all of them here, and under each map the ones that stood at that time.
    window.CIUDADES_INDICE.forEach(function (c) {
        var a = el('a', 'city-card'), img = el('img');
        a.href = 'historia-ciudades.html#' + c.id;
        img.src = 'images/historia/ciudades/' + c.id + '.jpg';
        img.alt = '';
        img.loading = 'lazy';
        img.width = 560;
        img.height = 400;
        a.appendChild(img);
        a.appendChild(el('strong', '', c.nombre));
        a.appendChild(el('span', 'small', c.años));
        $('cityStrip').appendChild(a);
    });
    function cityLinks(map) {
        $('cityLinks').textContent = '';
        window.CIUDADES_EN(story.id, map).forEach(function (c) {
            var a = el('a', 'line photo'), img = el('img'), t = el('span'), f = window.TIEMPO.ciudades[c.id][c.fase];
            a.href = 'historia-ciudades.html#' + c.id + '-' + (c.fase + 1);
            img.src = 'images/historia/ciudades/' + c.id + '.jpg';
            img.alt = '';
            a.appendChild(img);
            t.appendChild(el('span', 'small', 'Entra en la ciudad, ' + f[1].charAt(0).toLowerCase() + f[1].slice(1)));
            t.appendChild(el('strong', '', c.nombre));
            t.appendChild(el('span', 'small', f[2]));
            a.appendChild(t);
            $('cityLinks').appendChild(a);
        });
    }

    document.addEventListener('relato', function (e) { story = e.detail; });
    document.addEventListener('escena', function (e) {
        var maps = seen[story.id] = seen[story.id] || [];
        if (maps.indexOf(e.detail) < 0) maps.push(e.detail);
        App.store('vistos', seen);
        App.store('ultimo', [story.id, e.detail]);
        hero();
        list();
        cityLinks(e.detail);
    });
    hero();
    list();
    window.portada = line;
    $('howMany').textContent = 'El mundo en ' + STORIES.length + ' relatos y ' + window.CIUDADES_INDICE.length + ' ciudades';
})();
