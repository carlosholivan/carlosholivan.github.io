/* The list of cities of historia-ciudades.html and its addresses: #ciudades, #<id> and #<id>-<period>. The 3D is loaded only when a city is opened. */
(function () {
    'use strict';
    var App = window.HistoriaApp, el = App.el, LIST = window.CIUDADES_INDICE, box = document.getElementById('cityCovers');
    LIST.forEach(function (c) {
        var a = el('a', 'cover card'), img = el('img'), t = el('span', 'cover-text');
        a.href = '#' + c.id;
        img.src = 'images/historia/ciudades/' + c.id + '.jpg';
        img.alt = '';
        img.loading = 'lazy';
        img.width = 560;
        img.height = 400;
        a.appendChild(img);
        t.appendChild(el('strong', '', c.nombre));
        t.appendChild(el('span', 'small', c.años + ' · ' + c.epocas + ' épocas'));
        a.appendChild(t);
        box.appendChild(a);
    });
    function go() {
        var m = /^#([a-z]+(?:-[a-z]+)*?)(?:-(\d+))?$/.exec(location.hash), c = m && LIST.filter(function (x) { return x.id === m[1]; })[0];
        App.shut();
        if (!c) {
            document.body.classList.remove('city-full');
            if (window.Ciudad3D) window.Ciudad3D.stop();
            document.title = 'Ciudades antiguas en 3D | C. Hernandez-Olivan';
            App.show('ciudades');
            return;
        }
        App.show('ciudad', true);
        import('./historia-ciudad.js').then(function () { window.Ciudad3D.open(c.id, m[2] ? +m[2] - 1 : undefined); }, function () {
            var p = document.getElementById('cityMessage');
            p.textContent = 'No se ha podido cargar el 3D. Comprueba la conexión y recarga la página.';
            p.hidden = false;
        });
    }
    window.addEventListener('hashchange', go);
    go();
})();
