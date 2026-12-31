/* The text to read and the people under each map story (historia-mapa.html).
   One file per story, js/historia-texto-<id>.js:
     window.TEXTOS['<id>'] = {
         lee: [text of map 1, text of map 2, ...]        paragraphs separated by a line break
         gente: [[name, kind, dates, map from 1, year, who, what changed, what is left, [names of related people], English Wikipedia article (if not the name)]]
         otros: [[name of a person told in another story, map, year]]
     }
   node .github/historia/lectura.js checks all of it. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); };
    var KINDS = { g: 'Gobernantes y militares', f: 'Filósofos y científicos', l: 'Escritores y artistas', r: 'Religión', v: 'Viajeros', c: 'Rebeldes y reformadores' };
    var ONE = { g: 'poder', f: 'pensamiento', l: 'letras y arte', r: 'religión', v: 'viajes', c: 'rebeldía y reforma' };
    var PAGE = 24;
    var IDS = [], NAMES = {}, BY = {}, ALL = [], story = null, map = 0, shown = PAGE;
    window.TEXTOS = {};
    window.RELATOS_INDICE.forEach(function (g) { g[1].forEach(function (s) { IDS.push(s[0]); NAMES[s[0]] = s[1]; }); });

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined) n.textContent = text;
        return n;
    }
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
    function goTo(name) {
        var mine = cast().some(function (c) { return c.one.name === name; });
        $('findKind').value = '';
        $('findAll').checked = !mine;
        $('findName').value = mine ? '' : name;
        shown = mine ? 1e3 : PAGE;
        cards();
        var card = Array.prototype.filter.call(document.querySelectorAll('#cards article'), function (n) { return n.dataset.name === name; })[0];
        if (!card) return;
        card.scrollIntoView({ block: 'center' });
        card.querySelector('h3').focus({ preventScroll: true });
    }
    function card(c) {
        var p = c.one, n = el('article'), h = el('h3', '', p.name), links = el('p', 'links');
        n.dataset.name = p.name;
        h.tabIndex = -1;
        n.appendChild(h);
        n.appendChild(el('p', 'cited', p.dates + ' · ' + ONE[p.kind] + ($('findAll').checked ? ' · ' + NAMES[p.id] : '')));
        [['Quién fue', p.who], ['Qué cambió', p.changed], ['Qué queda hoy', p.left]].forEach(function (x) {
            var q = el('p');
            q.appendChild(el('b', '', x[0] + '. '));
            q.appendChild(document.createTextNode(x[1]));
            n.appendChild(q);
        });
        if (p.links.length) {
            links.appendChild(document.createTextNode('Relacionado con: '));
            p.links.forEach(function (name) { links.appendChild(button(name, function () { goTo(name); }, 'chip')); });
            n.appendChild(links);
        }
        var foot = el('p', 'foot');
        foot.appendChild(button('Ver en el mapa', function () { window.mostrarEnMapa({ id: c.id, scene: c.map, year: c.year }); }));
        foot.appendChild(wiki(p.page, 'Fuente: Wikipedia (en inglés)'));
        n.appendChild(foot);
        return n;
    }
    function cards() {
        var all = $('findAll').checked, kind = $('findKind').value, words = plain($('findName').value).split(/\s+/).filter(Boolean);
        var list = (all ? ALL.map(function (p) { return { one: p, id: p.id, map: p.map, year: p.year }; }) : cast()).filter(function (c) {
            return (!kind || c.one.kind === kind) && words.every(function (w) { return c.one.text.indexOf(w) >= 0; });
        });
        // A match in the name goes first.
        if (words.length) {
            var rank = function (c) { var n = plain(c.one.name); return words.every(function (w) { return n.indexOf(w) >= 0; }) ? 0 : 1; };
            list = list.map(function (c, i) { return [rank(c), i, c]; }).sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }).map(function (x) { return x[2]; });
        }
        var box = $('cards');
        box.textContent = '';
        list.slice(0, shown).forEach(function (c) { box.appendChild(card(c)); });
        $('found').textContent = !list.length ? (all ? 'No hay nadie con esas palabras.' : 'No hay nadie con esas palabras en esta historia. Marca «De todas las historias» para buscar en el resto.')
            : list.length === 1 ? '1 personaje' : list.length + ' personajes';
        $('moreCards').hidden = list.length <= shown;
    }
    function here() {
        var box = $('here'), list = story ? cast().filter(function (c) { return c.map === map; }) : [];
        box.textContent = '';
        box.hidden = !list.length;
        if (list.length) box.appendChild(document.createTextNode('En este mapa: '));
        list.forEach(function (c) { box.appendChild(button(c.one.name, function () { goTo(c.one.name); }, 'chip')); });
    }
    function read() {
        var t = window.TEXTOS[story.id], box = $('readText');
        $('reading').hidden = !t;
        $('people').hidden = !ALL.length;
        box.textContent = '';
        if (!t) return;
        $('readTitle').textContent = 'Para leer: ' + story.title;
        t.lee.forEach(function (text, i) {
            var s = story.scenes[i], one = el('section');
            one.appendChild(el('h3', '', (i + 1) + '. ' + s.title));
            text.split('\n').forEach(function (p) { one.appendChild(el('p', '', p)); });
            var foot = el('p', 'foot');
            foot.appendChild(button('Ver este mapa', function () { window.mostrarEnMapa({ id: story.id, scene: i, year: s.beats[0].to }); }));
            var from = el('span', 'cited', 'Fuentes (en inglés): ');
            s.sources.slice(0, 5).forEach(function (page, n) { if (n) from.appendChild(document.createTextNode(' · ')); from.appendChild(wiki(page, page)); });
            foot.appendChild(from);
            one.appendChild(foot);
            box.appendChild(one);
        });
    }

    var kinds = $('findKind');
    kinds.appendChild(new Option('Todos', ''));
    Object.keys(KINDS).forEach(function (k) { kinds.appendChild(new Option(KINDS[k], k)); });
    ['findName', 'findKind', 'findAll'].forEach(function (id) { $(id).addEventListener(id === 'findName' ? 'input' : 'change', function () { shown = PAGE; cards(); }); });
    $('moreCards').addEventListener('click', function () { shown += PAGE; cards(); });
    document.addEventListener('relato', function (e) {
        story = e.detail;
        ready.then(function () {
            if (story !== e.detail) return;
            $('findName').value = '';
            $('findAll').checked = false;
            kinds.value = '';
            shown = PAGE;
            read();
            cards();
            here();
        });
    });
    document.addEventListener('escena', function (e) { map = e.detail; ready.then(here); });
})();
