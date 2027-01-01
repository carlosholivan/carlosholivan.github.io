/* The shell of the history pages: icons, bottom bar, light and dark, the views of a page and the sheet from the bottom.
   A view is an element with data-view; the hash of the address opens it. Used by historia-mapa.html, historia-ciudades.html and historia.html. */
window.HistoriaApp = (function () {
    'use strict';
    var ICONS = {
        home: 'M4 11 12 4l8 7v8a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19zM10 20v-6h4v6',
        map: 'M9 4 3 6.5v13L9 17l6 3 6-2.5v-13L15 7zM9 4v13M15 7v13',
        people: 'M9 11.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.4-3.6 3-5.5 6.5-5.5s6.1 1.9 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 14.9c2 .7 3.2 2.4 3.5 5.1',
        city: 'M3 20.5h18M5 20.5v-9M9.7 20.5v-9M14.3 20.5v-9M19 20.5v-9M3.5 11.5h17L12 4.5z',
        flag: 'M5 21V4M5 4.5c4-2 7 2 14 0v9c-7 2-10-2-14 0',
        globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 2.7 4 5.7 4 9s-1 6.3-4 9c-3-2.7-4-5.7-4-9s1-6.3 4-9',
        search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.2 16.2 21 21',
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
        if (meta) meta.content = dark ? '#16140f' : '#faf8f5';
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

    requestAnimationFrame(function () { document.body.classList.add('ready'); });
    return { icon: icon, el: el, store: store, show: show, tabs: tabs, sheet: sheet, shut: shut, view: function () { return open; } };
})();
