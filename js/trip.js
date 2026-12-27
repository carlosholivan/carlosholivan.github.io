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
        var photos = Array.from(box.querySelectorAll('img'));
        if (!photos.length) { box.hidden = true; return; }

        var track = document.createElement('div');
        track.className = 'photo-track';
        photos.forEach(function (photo, i) {
            if (i > 1) photo.loading = 'lazy';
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
        var playing = !calm.matches, timer;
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
}());
