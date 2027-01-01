/* The shell of the history pages: icons, bottom bar, light and dark, the views of a page and the sheet from the bottom.
   A view is an element with data-view; the hash of the address opens it. Used by historia-mapa.html, historia-ciudades.html and historia.html. */
window.HistoriaApp = (function () {
    'use strict';
    var ICONS = {
        home: 'M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19zM10 20v-6h4v6',
        map: 'M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7zM9 4v13M15 7v13',
        people: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.4-3.6 3-5.5 6.5-5.5s6.1 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.9c2 .7 3.2 2.4 3.5 5.1',
        city: 'M3 20.5h18M5 20.5v-9M9.7 20.5v-9M14.3 20.5v-9M19 20.5v-9M3.5 11.5h17L12 4.5z',
        walk: 'M12.5 3.2a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2zM12 9l-3.5 2.2V15M12 9l1 5-3.5 7M13 14l3.5 7M12 9l2.5 3 3 .8',
        flag: 'M5 21V4M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0',
        globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 2.7 4 5.7 4 9s-1 6.3-4 9c-3-2.7-4-5.7-4-9s1-6.3 4-9',
        search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.2 16.2 21 21',
        religion: 'M12 3c3 3.400 5 5.600 5 9a5 5 0 0 1-10 0c0-2 1-3.300 2.400-4.600.300 1.600 1 2.400 1.800 2.800C11 8 11.200 5.500 12 3zM7 20.500h10',
        filosofia: 'M12 3.500V7M12 7 6 20M12 7l6 13M8.500 15h7',
        literatura: 'M12 6.500C9 4.500 6 4.500 3.500 5.500v13c2.500-1 5.500-1 8.500 1 3-2 6-2 8.500-1v-13C18 4.500 15 4.500 12 6.500zM12 6.500v13',
        lengua: 'M5 19 12 4l7 15M7.700 13.500h8.600',
        guerra: 'M4 4l12 12.500M20 4 8 16.500M13.500 19l5-5M5.500 14l5 5M16.500 17l3 3M7.500 17l-3 3',
        politica: 'M4 20h16M6 20v-8M12 20v-8M18 20v-8M4 12h16l-8-7z',
        exploracion: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM15.500 8.500l-2 5-5 2 2-5z',
        moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
        back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', close: 'M6 6l12 12M18 6 6 18'
    };
    var TABS = [
        ['inicio', 'Inicio', 'home', 'historia-mapa.html', '#inicio'], ['mapa', 'Mapas', 'map', 'historia-mapa.html', '#mapa'],
        ['ciudades', 'Ciudades', 'city', 'historia-ciudades.html', '#ciudades'],
        ['personajes', 'Personajes', 'people', 'historia-mapa.html', '#personajes'],
        ['paises', 'Países', 'flag', 'historia.html', '#paises'], ['globo', 'Globo', 'globe', 'historia.html', '#globo']
    ];
    var here = document.body.dataset.page, open = null, scrolls = {};

    function icon(name) {
        var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        s.setAttribute('class', 'i');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('aria-hidden', 'true');
        p.setAttribute('d', ICONS[name]);
        s.appendChild(p);
        return s;
    }
    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text !== undefined) n.textContent = text;
        return n;
    }
    function store(key, value) {
        try {
            if (value === undefined) return JSON.parse(localStorage.getItem('historia-' + key));
            localStorage.setItem('historia-' + key, JSON.stringify(value));
        } catch (e) { return null; }
    }

    document.querySelectorAll('[data-icon]').forEach(function (n) { n.insertBefore(icon(n.dataset.icon), n.firstChild); });
    var nav = el('nav', 'nav');
    nav.setAttribute('aria-label', 'Secciones');
    TABS.forEach(function (t) {
        var a = el('a'), disc = el('span');
        a.href = (t[3] === here ? '' : t[3]) + t[4];
        a.dataset.tab = t[0];
        disc.appendChild(icon(t[2]));
        a.appendChild(disc);
        a.appendChild(document.createTextNode(t[1]));
        // The tab that is already open goes to its top.
        a.addEventListener('click', function (e) { if (open === t[0]) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); } });
        nav.appendChild(a);
    });
    document.body.appendChild(nav);

    // Each view keeps its place, as the tabs of an app do.
    function show(view, top) {
        if (open !== view) {
            if (open) scrolls[open] = window.scrollY;
            open = view;
            document.body.dataset.open = view;
            document.querySelectorAll('[data-view]').forEach(function (n) { n.hidden = n.dataset.view !== view; });
            nav.querySelectorAll('a').forEach(function (a) { if (a.dataset.tab === (view === 'tema' ? 'inicio' : view === 'ciudad' ? 'ciudades' : view)) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
            if (!top) window.scrollTo(0, scrolls[view] || 0);
        }
        if (top) window.scrollTo(0, 0);
    }

    function paint() {
        var dark = document.documentElement.getAttribute('data-theme') === 'dark', meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = dark ? '#10323f' : '#17475a';
    }
    document.querySelectorAll('[data-dark]').forEach(function (b) {
        b.addEventListener('click', function () {
            var to = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', to);
            try { localStorage.setItem('theme', to); } catch (e) { /* private window */ }
            paint();
        });
    });
    paint();

    // A row of tabs: [button id, panel id] pairs.
    function tabs(box) {
        var all = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
        function pick(b) {
            all.forEach(function (x) {
                x.setAttribute('aria-selected', String(x === b));
                x.tabIndex = x === b ? 0 : -1;
                document.getElementById(x.getAttribute('aria-controls')).hidden = x !== b;
            });
        }
        all.forEach(function (b, i) {
            b.addEventListener('click', function () { pick(b); });
            b.addEventListener('keydown', function (e) {
                var by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
                if (by) { var to = all[(i + by + all.length) % all.length]; pick(to); to.focus(); }
            });
        });
        pick(all[0]);
        return function (id) { pick(document.getElementById(id)); };
    }

    // The sheet: closes with its handle, by dragging it down, outside it or with Escape.
    function sheet(fill) {
        var box = document.getElementById('sheet');
        if (!box) {
            box = el('dialog', 'sheet');
            box.id = 'sheet';
            var grip = el('button', 'grip'), from = null;
            grip.type = 'button';
            grip.setAttribute('aria-label', 'Cerrar');
            grip.addEventListener('pointerdown', function (e) { from = e.clientY; grip.setPointerCapture(e.pointerId); });
            grip.addEventListener('pointermove', function (e) { if (from !== null) box.style.transform = 'translateY(' + Math.max(0, e.clientY - from) + 'px)'; });
            grip.addEventListener('pointerup', function (e) { if (e.clientY - from > 90) box.close(); from = null; box.style.transform = ''; });
            grip.addEventListener('pointercancel', function () { from = null; box.style.transform = ''; });
            grip.addEventListener('click', function () { box.close(); });
            box.appendChild(grip);
            box.appendChild(el('div', 'inside'));
            box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
            document.body.appendChild(box);
        }
        var inside = box.querySelector('.inside');
        inside.textContent = '';
        fill(inside);
        if (!box.open) box.showModal();
        inside.scrollTop = 0;
        return box;
    }
    function shut() { var box = document.getElementById('sheet'); if (box && box.open) box.close(); }

    // The scale of time of the whole app: the last centuries have more room. [year, share of the width]
    var SCALE = [[-3500, 0], [-1000, 0.2], [0, 0.38], [1000, 0.6], [1500, 0.76], [2027, 1]];
    function pos(y) {
        if (y <= SCALE[0][0]) return 0;
        for (var i = 1; i < SCALE.length; i++) if (y <= SCALE[i][0]) { var a = SCALE[i - 1], b = SCALE[i]; return a[1] + (b[1] - a[1]) * (y - a[0]) / (b[0] - a[0]); }
        return 1;
    }
    function year(y) { y = Math.round(y); return y < 1 ? Math.max(1, -y) + ' a. C.' : String(y); }
    function axis() {
        var n = el('div', 'axis'), box = el('div');
        n.setAttribute('aria-hidden', 'true');
        [[-3500, '3500 a. C.'], [0, 'año 1'], [1000, '1000'], [1500, '1500'], [2027, 'hoy']].forEach(function (t) { var s = el('span', '', t[1]); s.style.left = pos(t[0]) * 100 + '%'; box.appendChild(s); });
        n.appendChild(box);
        return n;
    }
    // Years as a bar: parts are [from, to, seen]; marks are single years.
    function span(parts, marks) {
        var n = el('span', 'span');
        parts.forEach(function (p) { var i = el('i', p[2] ? 'seen' : ''), a = pos(p[0]), b = Math.max(a + 0.008, pos(p[1])); i.style.left = Math.min(a, 0.992) * 100 + '%'; i.style.width = (b - a) * 100 + '%'; n.appendChild(i); });
        (marks || []).forEach(function (y) { var b = el('b'); b.style.left = pos(y) * 100 + '%'; n.appendChild(b); });
        return n;
    }
    
    return { icon: icon, paths: ICONS, el: el, store: store, show: show, tabs: tabs, sheet: sheet, shut: shut, axis: axis, span: span, year: year, view: function () { return open; } };
})();
