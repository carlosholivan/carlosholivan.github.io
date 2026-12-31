/* The text to read, the people of each map story and the search (historia-mapa.html).
   One file per story, js/historia-texto-<id>.js:
     window.TEXTOS['<id>'] = {
         lee: [text of map 1, text of map 2, ...]        paragraphs separated by a line break
         gente: [[name, kind, dates, map from 1, year, who, what changed, what is left, [names of related people], English Wikipedia article (if not the name)]]
         otros: [[name of a person told in another story, map, year]]
     }
   node .github/historia/lectura.js checks all of it. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); }, App = window.HistoriaApp, el = App.el;
    var KINDS = { g: 'Gobernantes y militares', f: 'Filósofos y científicos', l: 'Escritores y artistas', r: 'Religión', v: 'Viajeros', c: 'Rebeldes y reformadores' };
    var ONE = { g: 'poder', f: 'pensamiento', l: 'letras y arte', r: 'religión', v: 'viajes', c: 'rebeldía y reforma' };
    var PAGE = 40;
    var IDS = [], NAMES = {}, BY = {}, ALL = [], story = null, map = 0, shown = PAGE, kind = '';
    window.TEXTOS = {};
    window.RELATOS_INDICE.forEach(function (g) { g[1].forEach(function (s) { IDS.push(s[0]); NAMES[s[0]] = s[1]; }); });

    function plain(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function wiki(page, text) {
        var a = el('a', '', text);
        a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(page.replace(/ /g, '_'));
        a.target = '_blank';
        a.rel = 'noopener';
        return a;
    }
    function button(text, act, cls) {
        var b = el('button', cls, text);
        b.type = 'button';
        b.addEventListener('click', act);
        return b;
    }

    var ready = Promise.all(IDS.map(function (id) {
        return new Promise(function (done) {
            var s = document.createElement('script');
            s.src = 'js/historia-texto-' + id + '.js';
            s.onload = s.onerror = done;
            document.head.appendChild(s);
        });
    })).then(function () {
        IDS.forEach(function (id) {
            ((window.TEXTOS[id] || {}).gente || []).forEach(function (p) {
                var one = { name: p[0], kind: p[1], dates: p[2], id: id, map: p[3] - 1, year: p[4], who: p[5], changed: p[6], left: p[7], links: p[8], page: p[9] || p[0] };
                one.text = plain([one.name, KINDS[one.kind], one.dates, one.who, one.changed, one.left, NAMES[id]].join(' '));
                BY[one.name] = one;
                ALL.push(one);
            });
        });
    });

    // The people of the open story, with the map and the year where they appear in it.
    function cast() {
        var t = window.TEXTOS[story.id];
        if (!t) return [];
        return t.gente.map(function (p) { return { one: BY[p[0]], id: story.id, map: p[3] - 1, year: p[4] }; })
            .concat((t.otros || []).map(function (o) { return { one: BY[o[0]], id: story.id, map: o[1] - 1, year: o[2] }; }))
            .filter(function (c) { return c.one; }).sort(function (a, b) { return a.map - b.map || a.year - b.year; });
    }

    // A disc with the initials: 'Gengis Kan' is GK, 'Alejandro Magno' is AM.
    function disc(p) {
        var words = p.name.split(/[ -]+/).filter(function (w) { return /^[A-ZÁÉÍÓÚÑ]/.test(w) && !/^[IVX]+$/.test(w); });
        var d = el('span', 'disc kind-' + p.kind, words.slice(0, 2).map(function (w) { return w[0]; }).join(''));
        d.setAttribute('aria-hidden', 'true');
        return d;
    }
    function row(c, where) {
        var b = button('', function () { open(c); }, 'row'), text = el('span', 'row-text');
        b.appendChild(disc(c.one));
        text.appendChild(el('strong', '', c.one.name));
        text.appendChild(el('span', 'small', c.one.dates + ' · ' + (where ? NAMES[c.one.id] : ONE[c.one.kind])));
        b.appendChild(text);
        b.appendChild(App.icon('next'));
        return b;
    }
    // The sheet of a person. `c` also says where to find them: their own story or the open one.
    function open(c) {
        var p = c.one;
        App.sheet(function (box) {
            var top = el('div', 'who'), title = el('h2', '', p.name), names = el('div');
            title.tabIndex = -1;
            names.appendChild(title);
            names.appendChild(el('p', 'small', p.dates + ' · ' + ONE[p.kind] + ' · ' + NAMES[p.id]));
            top.appendChild(disc(p));
            top.appendChild(names);
            box.appendChild(top);
            [['Quién fue', p.who], ['Qué cambió', p.changed], ['Qué queda hoy', p.left]].forEach(function (x, i) {
                var q = el('div', 'fact' + (i === 2 ? ' left' : ''));
                q.appendChild(el('h3', '', x[0]));
                q.appendChild(el('p', '', x[1]));
                box.appendChild(q);
            });
            if (p.links.length) {
                box.appendChild(el('h3', 'fact-title', 'Relacionado con'));
                var links = el('div', 'chips');
                p.links.forEach(function (name) { links.appendChild(button(name, function () { open(own(BY[name])); }, 'chip')); });
                box.appendChild(links);
            }
            box.appendChild(button('Ver en el mapa', function () { App.shut(); window.mostrarEnMapa({ id: c.id, scene: c.map, year: c.year }); }, 'btn wide'));
            var from = el('p', 'small from');
            from.appendChild(wiki(p.page, 'Fuente: Wikipedia (en inglés)'));
            box.appendChild(from);
        });
    }
    function own(p) { return { one: p, id: p.id, map: p.map, year: p.year }; }

    function search() {
        var words = plain($('findName').value).split(/\s+/).filter(Boolean);
        var list = ALL.filter(function (p) { return (!kind || p.kind === kind) && words.every(function (w) { return p.text.indexOf(w) >= 0; }); });
        // A match in the name goes first.
        if (words.length) {
            var rank = function (p) { var n = plain(p.name); return words.every(function (w) { return n.indexOf(w) >= 0; }) ? 0 : 1; };
            list = list.map(function (p, i) { return [rank(p), i, p]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
        }
        var box = $('cards');
        box.textContent = '';
        list.slice(0, shown).forEach(function (p) { box.appendChild(row(own(p), true)); });
        $('found').textContent = !list.length ? 'No hay nadie con esas palabras.' : list.length === 1 ? '1 personaje' : list.length + ' personajes';
        $('moreCards').hidden = list.length <= shown;
    }

    // The tabs under the map: the text of this map and the people of the story, first those of this map.
    function read() {
        var t = window.TEXTOS[story.id], s = story.scenes[map], box = $('readText'), after = story.scenes[map + 1];
        box.textContent = '';
        if (t) t.lee[map].split('\n').forEach(function (p) { box.appendChild(el('p', '', p)); });
        var from = el('p', 'small', 'Fuentes (en inglés): ');
        s.sources.slice(0, 5).forEach(function (page, n) { if (n) from.appendChild(document.createTextNode(' · ')); from.appendChild(wiki(page, page)); });
        box.appendChild(from);
        $('nextMap').hidden = !after;
        if (after) $('nextMap').textContent = 'Siguiente mapa: ' + after.short;
        var people = $('cast'), all = cast(), here = all.filter(function (c) { return c.map === map; }), rest = all.filter(function (c) { return c.map !== map; });
        people.textContent = '';
        [[here, 'En este mapa'], [rest, 'En el resto de la historia']].forEach(function (part) {
            if (!part[0].length) return;
            people.appendChild(el('h3', 'rows-title', part[1]));
            part[0].forEach(function (c) { people.appendChild(row(c)); });
        });
        $('tabCast').textContent = 'Personajes' + (here.length ? ' · ' + here.length : '');
    }
    App.tabs($('tabs'));
    $('nextMap').addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        document.dispatchEvent(new CustomEvent('mapa', { detail: map + 1 }));
    });

    [['', 'Todos']].concat(Object.keys(KINDS).map(function (k) { return [k, KINDS[k]]; })).forEach(function (k) {
        var b = button(k[1], function () {
            kind = k[0];
            shown = PAGE;
            document.querySelectorAll('#findKind button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            search();
        }, 'chip');
        b.setAttribute('aria-pressed', String(!k[0]));
        $('findKind').appendChild(b);
    });
    $('findName').addEventListener('input', function () { shown = PAGE; search(); });
    $('moreCards').addEventListener('click', function () { shown += PAGE; search(); });
    ready.then(search);
    document.addEventListener('relato', function (e) { story = e.detail; map = 0; });
    document.addEventListener('escena', function (e) { map = e.detail; ready.then(function () { if (story) read(); }); });
    window.HistoriaGente = { ready: ready, all: ALL, open: function (p) { open(own(p)); }, disc: disc };
})();
