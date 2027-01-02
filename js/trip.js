/* Photos at the top of each trip page.

   Put the photos in images/trips/<trip>/ and list them, in order, in the page:

     <div class="photos">
         <img src="../images/trips/<trip>/01.jpg" alt="What the photo shows">
         <img src="../images/trips/<trip>/02.jpg" alt="...">
     </div>

   List them in the order in which they appear in the text, with the route map first.
   This script adds the arrows, the counter, swiping, the left and right keys, and moves on to
   the next photo every 3 seconds, with a button to stop it. It starts stopped for visitors
   whose device asks for less motion.
   While the list is empty the page shows no photo area.

   For a photo that is still to come, put its place in the list: <div class="photo-soon">Atenas</div>.
   A set with any of these starts stopped.

   A page can have more sets, inside the text: <div class="photos inline">. The left and right
   keys move the set nearest to the middle of the window. */
(function () {
    'use strict';

    var SECONDS = 3;
    var PAUSE = 'M8 5v14M16 5v14', PLAY = 'M8 5l11 7-11 7z';
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    function control(name, label, path, onClick) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'photo-control ' + name;
        button.setAttribute('aria-label', label);
        button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
        button.addEventListener('click', onClick);
        return button;
    }

    function nearest() {
        function distance(box) {
            var place = box.getBoundingClientRect();
            return Math.abs((place.top + place.bottom) / 2 - window.innerHeight / 2);
        }
        return Array.from(document.querySelectorAll('.photos')).sort(function (a, b) { return distance(a) - distance(b); })[0];
    }

    function setUp(box) {
        var photos = Array.from(box.querySelectorAll('img, .photo-soon'));
        if (!photos.length) { box.hidden = true; return; }

        var track = document.createElement('div');
        track.className = 'photo-track';
        photos.forEach(function (photo, i) {
            if (i > 1) photo.loading = 'lazy';
            if (photo.className === 'photo-soon') { photo.setAttribute('role', 'img'); photo.setAttribute('aria-label', 'Foto pendiente: ' + photo.textContent); }
            track.appendChild(photo);
        });
        box.appendChild(track);
        if (photos.length === 1) return;

        var current = 0;
        var count = document.createElement('div');
        count.className = 'photo-count';

        function write() {
            count.textContent = (current + 1) + ' / ' + photos.length;
            photos[(current + 1) % photos.length].loading = 'eager';
        }

        function show(index, jump) {
            var next = (index + photos.length) % photos.length;
            // From the last photo to the first (or back) there is no slide across all of them
            var far = Math.abs(next - current) > 1;
            current = next;
            track.scrollTo({
                left: current * track.clientWidth,
                behavior: jump || far || calm.matches ? 'instant' : 'smooth'
            });
            write();
            wait();
        }

        // Every change of photo, by hand too, starts the wait again.
        var playing = !calm.matches && !box.querySelector('.photo-soon'), timer;
        function wait() {
            clearTimeout(timer);
            if (playing && !document.hidden) timer = setTimeout(function () { show(current + 1); }, SECONDS * 1000);
        }
        document.addEventListener('visibilitychange', wait);
        track.addEventListener('pointerdown', function () { clearTimeout(timer); });
        track.addEventListener('pointerup', wait);
        track.addEventListener('pointercancel', wait);

        var toggle = control('toggle', '', '', function () { playing = !playing; writeToggle(); wait(); });
        function writeToggle() {
            var label = playing ? 'Parar el pase de fotos' : 'Reanudar el pase de fotos';
            toggle.setAttribute('aria-label', label);
            toggle.title = label;
            toggle.querySelector('path').setAttribute('d', playing ? PAUSE : PLAY);
        }

        var settle;
        track.addEventListener('scroll', function () {
            clearTimeout(settle);
            settle = setTimeout(function () {
                current = Math.round(track.scrollLeft / track.clientWidth);
                write();
                wait();
            }, 120);
        });
        window.addEventListener('resize', function () { show(current, true); });
        document.addEventListener('keydown', function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (nearest() !== box) return;
            if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
            if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
        });

        box.appendChild(control('previous', 'Foto anterior', 'M15 4 7 12l8 8', function () { show(current - 1); }));
        box.appendChild(control('next', 'Foto siguiente', 'M9 4l8 8-8 8', function () { show(current + 1); }));
        box.appendChild(toggle);
        box.appendChild(count);
        writeToggle();
        write();
        wait();
    }

    document.querySelectorAll('.photos').forEach(setUp);

    // ---------- Short clips without sound (<video class="clip">): they play like a GIF while in view, a tap stops them ----------
    if ('IntersectionObserver' in window) {
        var clips = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                var clip = entry.target;
                if (!entry.isIntersecting) clip.pause();
                else if (!clip.stopped) clip.play().catch(function () {});
            });
        }, { threshold: 0.25 });
        document.querySelectorAll('video.clip').forEach(function (clip) {
            clip.muted = true;
            clip.stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
            clip.addEventListener('click', function () {
                clip.stopped = !clip.paused;
                if (clip.stopped) clip.pause(); else clip.play().catch(function () {});
            });
            clips.observe(clip);
        });
    }

    // ---------- Links to the trip before and after, at the top and at the bottom ----------

    var MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

    function start(trip) { return [].concat(trip.when)[0]; }
    // As in the list of trips by year, one without a month goes at the end of its year.
    function order(trip) { return start(trip).length === 4 ? start(trip) + '-99' : start(trip); }

    function tripLink(trip, text, side) {
        var link = document.createElement('a'), detail = document.createElement('span');
        var countries = window.MY_TRIPS.countries, date = start(trip);
        link.className = side;
        link.href = trip.page + '.html';
        link.rel = side === 'before' ? 'prev' : 'next';
        link.textContent = text;
        detail.textContent = (trip.note === 'Cruise' ? 'Crucero' : trip.countries.map(function (code) {
            return window.MY_TRIPS.numbered(trip, code, countries[code].es);
        }).join(', ')) + ' · ' + (date.length > 4 ? MONTHS[date.slice(5) - 1] + ' ' : '') + date.slice(0, 4);
        link.appendChild(detail);
        return link;
    }

    function tripLinks(label) {
        var page = location.pathname.split('/').pop().replace('.html', '');
        // The times living abroad are not trips: they are skipped, but their pages have the links too.
        var trips = window.MY_TRIPS.trips.filter(function (t) { return !t.living || t.page === page; })
            .sort(function (a, b) { return order(a) < order(b) ? -1 : order(a) > order(b) ? 1 : 0; });
        var at = trips.findIndex(function (t) { return t.page === page; });
        if (at < 0) return null;
        var nav = document.createElement('nav');
        nav.className = 'trip-nav';
        nav.setAttribute('aria-label', label);
        if (trips[at - 1]) nav.appendChild(tripLink(trips[at - 1], '← Viaje anterior', 'before'));
        if (trips[at + 1]) nav.appendChild(tripLink(trips[at + 1], 'Viaje siguiente →', 'after'));
        return nav;
    }

    var section = document.querySelector('.trip');
    if (section && window.MY_TRIPS) {
        var top = tripLinks('Otros viajes, arriba'), bottom = tripLinks('Otros viajes, abajo');
        if (top) section.insertBefore(top, section.firstChild);
        if (bottom) section.insertBefore(bottom, section.querySelector('.back'));
    }

    // ---------- Scores: <ul class="ratings"><li data-score="9" data-note="...">Comida</li></ul>, out of 10; the note is optional.
    // Without data-score the row shows only its note and stays out of the mean ----------

    function spanish(number) { return String(Math.round(number * 10) / 10).replace('.', ','); }

    document.querySelectorAll('.ratings').forEach(function (list) {
        var rows = Array.from(list.children), sum = 0, scored = 0;
        rows.forEach(function (row) {
            if (!row.hasAttribute('data-score')) {
                row.innerHTML = '<span>' + row.textContent + '</span><span class="note">' + (row.dataset.note || 'Sin valorar') + '</span>';
                return;
            }
            var score = Number(row.dataset.score);
            sum += score;
            scored++;
            row.innerHTML = '<span>' + row.textContent + '</span><span class="bar" aria-hidden="true"><i style="width:' +
                score * 10 + '%"></i></span><span class="score">' + spanish(score) + '</span>' +
                (row.dataset.note ? '<span class="note">' + row.dataset.note + '</span>' : '');
        });
        if (!scored) return;
        var mean = document.createElement('p');
        mean.className = 'rating-mean';
        mean.innerHTML = '<strong>' + spanish(sum / scored) + '</strong><span>de 10, nota media</span>';
        list.before(mean);
    });

    // ---------- Comments: giscus, kept in the Discussions of the repository ----------

    // The "Blog comments" category, from https://giscus.app. Empty: no comments are loaded.
    var CATEGORY_ID = 'DIC_kwDOHAAyos4DA8SI';

    function comments(box) {
        function theme() { return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'; }
        var script = document.createElement('script'), settings = {
            repo: 'carlosholivan/carlosholivan.github.io', repoId: 'R_kgDOHAAyog',
            category: 'Blog comments', categoryId: CATEGORY_ID,
            mapping: 'pathname', strict: '1', reactionsEnabled: '1', emitMetadata: '0',
            inputPosition: 'top', theme: theme(), lang: 'es', loading: 'lazy'
        };
        Object.keys(settings).forEach(function (key) { script.dataset[key] = settings[key]; });
        script.src = 'https://giscus.app/client.js';
        script.crossOrigin = 'anonymous';
        script.async = true;
        box.after(script);
        new MutationObserver(function () {   // the page's own dark mode button
            var frame = document.querySelector('iframe.giscus-frame');
            if (frame) frame.contentWindow.postMessage({ giscus: { setConfig: { theme: theme() } } }, 'https://giscus.app');
        }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    var commentBox = document.querySelector('.giscus');
    if (commentBox && CATEGORY_ID) comments(commentBox);

    // ---------- Vertical index: the sections of the page and the one on screen ----------

    // "Lunes 21 de Diciembre - Hanói" is too long for the index: "21 dic · Hanói"
    function short(title) {
        var day = title.match(/^(?:\S+ )?(\d+)(?: a \S+ (\d+))? de (\S+)(?: - (.*))?$/);
        if (!day) return title;
        return day[1] + (day[2] ? '-' + day[2] : '') + ' ' + day[3].slice(0, 3).toLowerCase() + (day[4] ? ' · ' + day[4].replace(/ \(.*?\)/g, '') : '');
    }

    function index() {
        var titles = Array.from(section.querySelectorAll('h3'));
        if (titles.length < 3) return;

        var box = document.createElement('nav'), list = document.createElement('ol'), now = -2;
        box.className = 'trip-index';
        box.setAttribute('aria-label', 'Índice del viaje');
        box.style.setProperty('--rows', titles.length);
        var links = titles.map(function (title, i) {
            var item = document.createElement('li'), link = document.createElement('a');
            title.id = title.id || 'parte-' + (i + 1);
            link.href = '#' + title.id;
            link.textContent = short(title.textContent.trim());
            link.title = title.textContent.trim();
            item.appendChild(link);
            list.appendChild(item);
            return link;
        });
        box.appendChild(list);

        // A mouse opens it by passing over; a finger with a first tap, and the second one chooses
        var wasOpen = true, finger = false;
        function open(yes) { box.classList.toggle('open', yes); }
        box.addEventListener('pointerenter', function (event) { if (event.pointerType === 'mouse') open(true); });
        box.addEventListener('pointerleave', function (event) { if (event.pointerType === 'mouse') open(false); });
        box.addEventListener('pointerdown', function (event) {
            finger = event.pointerType !== 'mouse';
            wasOpen = box.classList.contains('open');
        });
        box.addEventListener('click', function (event) {
            if (!wasOpen) { event.preventDefault(); open(true); }
            else if (finger && event.target.closest('a')) open(false);
            wasOpen = true;
        });
        box.addEventListener('focusin', function (event) { if (event.target.matches(':focus-visible')) open(true); });
        box.addEventListener('focusout', function (event) { if (event.relatedTarget && !box.contains(event.relatedTarget)) open(false); });
        document.addEventListener('pointerdown', function (event) { if (!box.contains(event.target)) open(false); });
        document.addEventListener('keydown', function (event) { if (event.key === 'Escape') open(false); });

        function update() {
            var line = window.innerHeight * 0.35, at = -1, room = document.documentElement.scrollHeight - window.innerHeight;
            titles.forEach(function (title, i) { if (title.getBoundingClientRect().top <= line) at = i; });
            if (window.scrollY >= room - 2) at = titles.length - 1;
            if (at === now) return;
            now = at;
            box.style.setProperty('--at', Math.max(at, 0) / (titles.length - 1) * 100 + '%');
            links.forEach(function (link, i) {
                link.parentNode.classList.toggle('done', i <= at);
                if (i === at) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
            });
        }
        var waiting = false;
        function later() {
            if (waiting) return;
            waiting = true;
            requestAnimationFrame(function () { waiting = false; update(); });
        }
        window.addEventListener('scroll', later, { passive: true });
        window.addEventListener('resize', later);

        document.body.appendChild(box);
        update();
    }

    if (section) index();

    // The search of the whole site, here so that every trip page has it.
    var search = document.createElement('script');
    search.src = '../js/search.js';
    document.body.appendChild(search);
}());
