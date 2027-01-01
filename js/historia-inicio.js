/* The start of historia-mapa.html: people of the day, the story to go on with, and all the stories with their covers.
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
        $('heroLabel').textContent = last ? 'Sigue donde lo dejaste' : 'Empieza por el principio';
        $('heroTitle').textContent = s[1];
        $('heroMap').textContent = last ? 'Mapa ' + (at + 1) + ' de ' + s[2] : s[2] + ' mapas';
        $('heroBar').style.width = count(s[0]) / s[2] * 100 + '%';
    }
    function card(s) {
        var a = el('a', 'cover card'), img = el('img'), text = el('span', 'cover-text'), n = count(s[0]);
        a.href = '#' + s[0] + '-1';
        img.src = cover(s[0]);
        img.alt = '';
        img.loading = 'lazy';
        img.width = 560;
        img.height = 400;
        a.appendChild(img);
        text.appendChild(el('strong', '', s[1]));
        text.appendChild(el('span', 'small', n >= s[2] ? 'Vista entera' : n ? n + ' de ' + s[2] + ' mapas' : s[2] + ' mapas'));
        if (n) { var bar = el('span', 'bar'), done = el('i'); done.style.width = n / s[2] * 100 + '%'; bar.appendChild(done); text.appendChild(bar); }
        a.appendChild(text);
        return a;
    }
    function list() {
        $('stories').textContent = '';
        GROUPS.filter(function (g) { return !picked || g[0] === picked; }).forEach(function (g) {
            var box = el('div', 'covers');
            $('stories').appendChild(el('h2', 'label', g[0]));
            g[1].forEach(function (s) { box.appendChild(card(s)); });
            $('stories').appendChild(box);
        });
    }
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

    // Twelve people, others each day, of different stories.
    window.HistoriaGente.ready.then(function () {
        var all = window.HistoriaGente.all, now = new Date(), day = Math.floor((now - now.getTimezoneOffset() * 6e4) / 864e5), looked = App.store('gente') || {};
        if (looked.day !== day) looked = { day: day, names: [] };
        for (var i = 0; i < 12 && all.length; i++) (function (p) {
            var b = el('button', 'ring');
            b.type = 'button';
            if (looked.names.indexOf(p.name) >= 0) b.classList.add('seen');
            b.appendChild(window.HistoriaGente.disc(p));
            b.appendChild(el('span', '', p.name));
            b.addEventListener('click', function () {
                b.classList.add('seen');
                looked.names.push(p.name);
                App.store('gente', looked);
                window.HistoriaGente.open(p);
            });
            $('rings').appendChild(b);
        })(all[(day * 67 + i * 29) % all.length]);
    });

    // The cities in 3D: all of them here, and under each map the ones that belong to it.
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
        $('cityStrip').appendChild(a);
    });
    function cityLinks(map) {
        $('cityLinks').textContent = '';
        window.CIUDADES_EN(story.id, map).forEach(function (c) {
            var a = el('a', 'row city-row'), img = el('img'), t = el('span', 'row-text');
            a.href = 'historia-ciudades.html#' + c.id;
            img.src = 'images/historia/ciudades/' + c.id + '.jpg';
            img.alt = '';
            a.appendChild(img);
            t.appendChild(el('strong', '', c.nombre));
            t.appendChild(el('span', 'small', 'Entra en la ciudad en 3D · ' + c.epocas + ' épocas'));
            a.appendChild(t);
            a.appendChild(App.icon('next'));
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
    window.portada = function (s) { return card(s); };
    $('howMany').textContent = 'El mundo en ' + STORIES.length + ' historias';
})();
