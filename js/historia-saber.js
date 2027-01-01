/* The subjects (religions, languages, philosophy, literature): their map stories and their cards, in the view '#tema-<id>'
   of historia-mapa.html. The cards are in js/historia-saber-<id>.js; TEMAS says which groups of stories belong to each subject. */
(function () {
    'use strict';
    var $ = function (id) { return document.getElementById(id); }, App = window.HistoriaApp, el = App.el, SABER = window.SABER || {};
    var TEMAS = window.RELATOS_TEMAS.filter(function (t) { return SABER[t[0]]; });

    function open(f) {
        App.sheet(function (box) {
            var top = el('div', 'who'), title = el('h2', '', f[1]), names = el('div'), sign = el('span', 'disc sign', f[0]);
            title.tabIndex = -1;
            sign.setAttribute('aria-hidden', 'true');
            names.appendChild(title);
            names.appendChild(el('p', 'small', f[2]));
            top.appendChild(sign);
            top.appendChild(names);
            box.appendChild(top);
            f[3].forEach(function (x) {
                var q = el('div', x[2] ? 'fact quote' : 'fact');
                q.appendChild(el('h3', '', x[0]));
                x[1].split('\n').forEach(function (p) { q.appendChild(el('p', '', p)); });
                box.appendChild(q);
            });
            if (f[4]) {
                var b = el('button', 'btn wide', 'Ver en el mapa');
                b.type = 'button';
                b.addEventListener('click', function () { App.shut(); window.mostrarEnMapa({ id: f[4][0], scene: f[4][1] - 1, year: f[4][2] }); });
                box.appendChild(b);
            }
            var from = el('p', 'small from'), a = el('a', '', 'Fuente: Wikipedia (en inglés)');
            a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(f[5].replace(/ /g, '_'));
            a.target = '_blank';
            a.rel = 'noopener';
            from.appendChild(a);
            box.appendChild(from);
        });
    }
    function row(f) {
        var b = el('button', 'row'), text = el('span', 'row-text'), sign = el('span', 'disc sign', f[0]);
        b.type = 'button';
        sign.setAttribute('aria-hidden', 'true');
        b.appendChild(sign);
        text.appendChild(el('strong', '', f[1]));
        text.appendChild(el('span', 'small', f[2]));
        b.appendChild(text);
        b.appendChild(App.icon('next'));
        b.addEventListener('click', function () { open(f); });
        return b;
    }
    window.abrirTema = function (id) {
        var t = TEMAS.filter(function (x) { return x[0] === id; })[0];
        if (!t) return false;
        var s = SABER[id], box = $('themeBox');
        $('themeTitle').textContent = s.name;
        $('themeLine').textContent = s.line;
        box.textContent = '';
        box.appendChild(el('h2', 'label', 'En mapas'));
        var covers = el('div', 'covers');
        window.RELATOS_INDICE.filter(function (g) { return t[2].indexOf(g[0]) >= 0; }).forEach(function (g) {
            g[1].forEach(function (x) { covers.appendChild(window.portada(x)); });
        });
        box.appendChild(covers);
        s.grupos.forEach(function (g) {
            var rows = el('div', 'rows');
            box.appendChild(el('h2', 'label', g[0]));
            g[1].forEach(function (f) { rows.appendChild(row(f)); });
            box.appendChild(rows);
        });
        document.title = s.name + ' | C. Hernandez-Olivan';
        return true;
    };
    // The tiles of the start.
    TEMAS.forEach(function (t) {
        var a = el('a', 'tile'), sign = el('span', 'tile-sign', t[1]);
        sign.setAttribute('aria-hidden', 'true');
        a.href = '#tema-' + t[0];
        a.appendChild(sign);
        a.appendChild(el('strong', '', SABER[t[0]].name));
        a.appendChild(el('span', 'small', SABER[t[0]].grupos.reduce(function (n, g) { return n + g[1].length; }, 0) + ' fichas'));
        $('tiles').appendChild(a);
    });
})();
