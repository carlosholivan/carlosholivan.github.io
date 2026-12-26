/* Photos at the top of each trip page.

   Put the photos in images/trips/<trip>/ and list them, in order, in the page:

     <div class="photos">
         <img src="../images/trips/<trip>/01.jpg" alt="What the photo shows">
         <img src="../images/trips/<trip>/02.jpg" alt="...">
     </div>

   This script adds the arrows, the counter, swiping and the left and right keys.
   While the list is empty the page shows no photo area. */
(function () {
    'use strict';

    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    function arrow(name, label, path, onClick) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'photo-arrow ' + name;
        button.setAttribute('aria-label', label);
        button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
        button.addEventListener('click', onClick);
        return button;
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

        function write() { count.textContent = (current + 1) + ' / ' + photos.length; }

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
        }

        var settle;
        track.addEventListener('scroll', function () {
            clearTimeout(settle);
            settle = setTimeout(function () {
                current = Math.round(track.scrollLeft / track.clientWidth);
                write();
            }, 120);
        });
        window.addEventListener('resize', function () { show(current, true); });
        document.addEventListener('keydown', function (event) {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
            if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
        });

        box.appendChild(arrow('previous', 'Foto anterior', 'M15 4 7 12l8 8', function () { show(current - 1); }));
        box.appendChild(arrow('next', 'Foto siguiente', 'M9 4l8 8-8 8', function () { show(current + 1); }));
        box.appendChild(count);
        write();
    }

    document.querySelectorAll('.photos').forEach(setUp);
}());
