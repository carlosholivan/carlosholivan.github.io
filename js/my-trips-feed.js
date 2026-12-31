// The Local trips and Blog lists of my-trips.html. The data is in js/my-trips-data.js.
(function () {
    'use strict';

    var data = window.MY_TRIPS;
    var feed = document.getElementById('feed');
    var MONTHS = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text) node.textContent = text;
        return node;
    }

    function start(entry) { return [].concat(entry.when)[0]; }
    function end(entry) { return [].concat(entry.when).pop(); }

    function month(when) {
        var parts = when.split('-');
        return parts[1] ? MONTHS[parts[1] - 1] + ' de ' + parts[0] : parts[0];
    }

    // Newest first. A trip with only a year goes after those of the same year that have a month.
    function newestFirst(a, b) { return start(a) < start(b) ? 1 : start(a) > start(b) ? -1 : 0; }

    function card(entry) {
        var link = el(entry.page ? 'a' : 'div', 'feed-card');
        if (entry.page) link.href = entry.page;
        if (entry.image) {
            var image = el('img');
            image.src = entry.image;
            image.alt = '';
            image.loading = 'lazy';
            link.appendChild(image);
        } else {
            link.appendChild(el('div', 'feed-blank', 'Foto próximamente'));
        }
        var body = el('div', 'feed-body');
        var line = el('p', 'feed-line');
        if (entry.kind) line.appendChild(el('span', 'feed-kind ' + entry.kind[0], entry.kind[1]));
        line.appendChild(el('span', '', month(start(entry))));
        body.appendChild(line);
        body.appendChild(el('h3', '', entry.title));
        if (entry.text) body.appendChild(el('p', '', entry.text));
        link.appendChild(body);
        return link;
    }

    function names(trip) {
        var list = trip.countries.map(function (code) { return data.numbered(trip, code, data.countries[code].es); });
        var last = list.pop();
        return list.length ? list.join(', ') + (/^h?i/i.test(last) ? ' e ' : ' y ') + last : last;
    }

    function trips() {
        return data.trips.filter(function (t) { return !t.living; }).map(function (t) {
            var own = data.blog[t.page] || {}, folder = 'images/trips/' + t.page + '/';
            return {
                when: t.when,
                kind: ['trip', 'Viaje'],
                title: own.title || names(t),
                text: own.text || Object.keys(t.places || {}).map(function (c) { return t.places[c]; }).join(', '),
                image: folder + (own.image || 'mapa-ruta.jpg'),
                page: 'trips/' + t.page + '.html'
            };
        });
    }

    function tagged(list, kind) {
        return list.map(function (entry) { return Object.assign({}, entry, { kind: kind }); });
    }

    function showBlog() {
        var year = null;
        trips().concat(tagged(data.living, ['living', 'Vida fuera']), tagged(data.local, ['local', 'Excursión']), tagged(data.news, ['news', 'Noticias']))
            .sort(newestFirst).forEach(function (entry) {
                var y = start(entry).slice(0, 4);
                if (y !== year) feed.appendChild(el('h3', 'feed-year', year = y));
                feed.appendChild(card(entry));
            });
    }

    // One block for each place I have lived in, newest first, with the outings from there.
    function showLocal() {
        data.lived.slice().reverse().forEach(function (stay) {
            var until = end(stay), outings = data.local.filter(function (o) {
                return start(o) >= start(stay) && (until === 'now' || start(o) <= until);
            });
            if (!outings.length && until !== 'now') return;
            feed.appendChild(el('h3', 'feed-year', stay.city + ', ' + data.countries[stay.country].es));
            feed.appendChild(el('p', 'feed-when', until === 'now' ? 'Desde ' + month(start(stay)).toLowerCase() : month(start(stay)) + ' - ' + month(until).toLowerCase()));
            // The page about the country goes once, under the place where I live now
            var about = until === 'now' ? data.living.filter(function (p) { return p.country === stay.country; }) : [];
            about.forEach(function (p) { feed.appendChild(card(p)); });
            if (!outings.length && !about.length) feed.appendChild(el('p', '', 'Próximamente.'));
            outings.sort(newestFirst).forEach(function (o) { feed.appendChild(card(o)); });
        });
    }

    // Draws one of the lists and returns the text that goes above it.
    window.showFeed = function (which) {
        feed.textContent = '';
        if (which === 'blog') showBlog(); else showLocal();
        return which === 'blog'
            ? 'Trips, outings and personal news, newest first.'
            : 'Outings in the country where I am living.';
    };
})();
