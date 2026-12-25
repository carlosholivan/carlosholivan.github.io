/* Draws the globe on my-trips.html from js/world-map-data.js and js/my-trips-data.js.
   Two layers: a WebGL canvas with the earth, and on top a 2D canvas with the markers and the
   outline of the active country. Without WebGL the 2D canvas draws a flat globe instead. */
(function () {
    'use strict';

    var RAD = Math.PI / 180;
    var SPIN = 7;               // degrees per second
    var COLORS = { visited: [246, 156, 18], lived: [236, 64, 122] };
    var MIN_ZOOM = 1, MAX_ZOOM = 8;

    var data = window.MY_TRIPS;
    // The countries, codes and dots on show; setMode fills them for 'visited' or 'lived'.
    var mode, countries = {}, codes = [], dots = [];
    var globe = document.getElementById('globe');
    var canvas = document.getElementById('globeCanvas');
    var ctx = canvas.getContext('2d');
    var tip = document.getElementById('tripTip');
    var panel = document.getElementById('tripPanel');
    var spinBtn = document.getElementById('spinBtn');
    var narrow = window.matchMedia('(max-width: 600px)');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---------- Trips ----------

    function span(trip) { return [].concat(trip.when); }
    function month(date) { return date.replace('-', '/'); }
    function when(trip) { return span(trip).map(month).join(' – '); }
    function about(trip, code) {
        var who = trip.who && typeof trip.who === 'object' ? trip.who[code] : trip.who;
        return [trip.note, who].filter(Boolean).join(' · ');
    }

    Object.keys(data.countries).forEach(function (code) {
        data.countries[code].trips = data.trips
            .filter(function (t) { return t.countries.indexOf(code) >= 0; })
            .sort(function (a, b) { return span(a)[0] < span(b)[0] ? -1 : 1; });
        data.countries[code].stays = data.lived.filter(function (s) { return s.country === code; });
    });

    function dotColor() { return 'rgb(' + COLORS[mode].join(',') + ')'; }

    // One trip: its month. Several: the years.
    function dates(code) {
        var trips = countries[code].trips;
        if (!trips.length) return countries[code].home;
        if (trips.length === 1) return when(trips[0]);
        var years = [];
        trips.forEach(function (t) {
            span(t).forEach(function (d) {
                if (years.indexOf(d.slice(0, 4)) < 0) years.push(d.slice(0, 4));
            });
        });
        return years.join(', ');
    }

    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    // ---------- Outlines ----------

    function unit(lon, lat) {
        var c = Math.cos(lat * RAD);
        return [c * Math.cos(lon * RAD), c * Math.sin(lon * RAD), Math.sin(lat * RAD)];
    }

    // The map data is cut along the 180° meridian and at the south pole; those edges are not borders.
    function isCut(a, b) {
        return (Math.abs(a[0]) > 179.9 && Math.abs(b[0]) > 179.9) || (a[1] < -89 && b[1] < -89);
    }

    function decode(steps) {
        var scale = window.WORLD_MAP.scale, x = 0, y = 0, flat = [], i;
        for (i = 0; i < steps.length; i += 2) {
            x += steps[i]; y += steps[i + 1];
            flat.push([x / scale, y / scale]);
        }
        var xyz = [], cut = [];
        flat.forEach(function (a, k) {
            var b = flat[(k + 1) % flat.length];
            var n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / 3));
            for (var s = 0; s < n; s++) {
                var p = unit(a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n);
                xyz.push(p[0], p[1], p[2]);
                cut.push(isCut(a, b));
            }
        });
        return { flat: flat, xyz: new Float32Array(xyz), cut: cut };
    }

    var shapes = Object.keys(window.WORLD_MAP.countries).map(function (code) {
        return { code: code, rings: window.WORLD_MAP.countries[code].map(decode) };
    });
    // ---------- View ----------

    var view = { lon: 95, lat: 25, zoom: 1 };
    var W = 0, H = 0, R = 0, m = null;
    var selected = null, target = null, hovered = null, flight = null, drag = null;
    var spinning = !calm.matches, inside = false, dirty = true, last = 0;

    function setView() {
        view.lat = Math.max(-80, Math.min(80, view.lat));
        view.lon = ((view.lon + 540) % 360 + 360) % 360 - 180;
        R = Math.min(W, H) * 0.47 * view.zoom;
        m = {
            sl: Math.sin(view.lon * RAD), cl: Math.cos(view.lon * RAD),
            sp: Math.sin(view.lat * RAD), cp: Math.cos(view.lat * RAD)
        };
    }

    // Returns [x, y, z] with z > 0 on the visible side.
    function rotate(X, Y, Z) {
        var c = m.cl * X + m.sl * Y;
        return [m.cl * Y - m.sl * X, m.cp * Z - m.sp * c, m.sp * Z + m.cp * c];
    }

    function toScreen(at) {
        var u = unit(at[0], at[1]), p = rotate(u[0], u[1], u[2]);
        return { x: W / 2 + R * p[0], y: H / 2 - R * p[1], z: p[2] };
    }

    function toLonLat(px, py) {
        var x = (px - W / 2) / R, y = (H / 2 - py) / R, r2 = x * x + y * y;
        if (r2 >= 1) return null;
        var z = Math.sqrt(1 - r2), c = m.cp * z - m.sp * y;
        return [
            Math.atan2(m.sl * c + m.cl * x, m.cl * c - m.sl * x) / RAD,
            Math.asin(m.cp * y + m.sp * z) / RAD
        ];
    }

    // ---------- Drawing ----------

    // Adds a ring to the fill path. Points on the far side slide to the globe's edge,
    // and the path follows the edge between them.
    function addRing(ring) {
        var xyz = ring.xyz, n = xyz.length / 3, pts = new Array(n), front = false, i, p, d;
        for (i = 0; i < n; i++) {
            p = rotate(xyz[3 * i], xyz[3 * i + 1], xyz[3 * i + 2]);
            if (p[2] >= 0) front = true;
            else { d = Math.hypot(p[0], p[1]) || 1; p[0] /= d; p[1] /= d; }
            pts[i] = p;
        }
        ring.pts = front ? pts : null;
        if (!front) return;
        ctx.moveTo(W / 2 + R * pts[0][0], H / 2 - R * pts[0][1]);
        for (i = 1; i <= n; i++) {
            p = pts[i % n];
            var q = pts[i - 1];
            if (p[2] < 0 && q[2] < 0) {
                var a = Math.atan2(-q[1], q[0]), b = Math.atan2(-p[1], p[0]);
                var turn = Math.atan2(Math.sin(b - a), Math.cos(b - a));
                if (Math.abs(turn) > 0.05) { ctx.arc(W / 2, H / 2, R, a, a + turn, turn < 0); continue; }
            }
            ctx.lineTo(W / 2 + R * p[0], H / 2 - R * p[1]);
        }
    }

    function strokeRing(ring) {
        var pts = ring.pts, n = pts ? pts.length : 0, down = false;
        for (var i = 0; i < n; i++) {
            var p = pts[i], q = pts[(i + 1) % n];
            if (p[2] < 0 || q[2] < 0 || ring.cut[i]) { down = false; continue; }
            if (!down) ctx.moveTo(W / 2 + R * p[0], H / 2 - R * p[1]);
            ctx.lineTo(W / 2 + R * q[0], H / 2 - R * q[1]);
            down = true;
        }
    }

    function draw() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        ctx.lineJoin = 'round';
        var textured = earth && earth.draw(dpr);

        if (!textured) {
            ctx.beginPath();
            ctx.arc(W / 2, H / 2, R, 0, 2 * Math.PI);
            ctx.fillStyle = '#1459a6';
            ctx.fill();
        }
        shapes.forEach(function (shape) {
            var visited = shape.code in countries;
            var active = visited && (shape.code === hovered || shape.code === selected);
            if (textured && !active) return;
            ctx.beginPath();
            shape.rings.forEach(addRing);
            if (!textured) {
                ctx.fillStyle = visited ? dotColor() : '#a9a27c';
                ctx.fill('evenodd');
            }
            ctx.beginPath();
            shape.rings.forEach(strokeRing);
            ctx.strokeStyle = active ? '#ffffff' : 'rgba(60, 50, 30, 0.5)';
            ctx.lineWidth = active ? 1.8 : 0.5;
            ctx.stroke();
        });

        dots.forEach(function (dot) {
            var p = toScreen(dot.at);
            if (p.z < 0.05) return;
            var active = dot.code === hovered || dot.code === selected;
            ctx.beginPath();
            ctx.arc(p.x, p.y, active ? 6 : 4, 0, 2 * Math.PI);
            ctx.fillStyle = dotColor();
            ctx.fill();
            ctx.lineWidth = active ? 2 : 1.2;
            ctx.strokeStyle = '#ffffff';
            ctx.stroke();
        });
    }

    // ---------- Earth (WebGL) ----------

    var VERTEX = '#version 300 es\nin vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }';

    // Each pixel is traced back to its longitude and latitude, coloured from the textures
    // and lit from the upper left. The slopes in the relief texture tilt the surface.
    var FRAGMENT = [
        '#version 300 es',
        'precision highp float;',
        'uniform vec2 centre;',
        'uniform float radius;',
        'uniform vec4 turn;',   // sin and cos of the longitude, sin and cos of the latitude
        'uniform vec3 tint;',
        'uniform sampler2D colorMap, reliefMap, tripMap;',
        'out vec4 result;',
        'const float PI = 3.14159265;',
        'const vec3 LIGHT = vec3(-0.42, 0.48, 0.77);',
        'void main() {',
        '    vec2 p = (gl_FragCoord.xy - centre) / radius;',
        '    float r = length(p), edge = clamp((1.0 - r) * radius, 0.0, 1.0);',
        '    if (edge <= 0.0) { result = vec4(0.0); return; }',
        '    vec3 up = vec3(p, sqrt(max(0.0, 1.0 - r * r)));',
        '    float c = turn.w * up.z - turn.z * up.y;',
        '    float lon = atan(turn.x * c + turn.y * up.x, turn.y * c - turn.x * up.x);',
        '    float lat = asin(clamp(turn.w * up.y + turn.z * up.z, -1.0, 1.0));',
        '    vec2 at = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);',
        '    float lod = log2(4096.0 / (2.0 * PI * radius) / max(up.z, 0.12));',
        '    vec3 color = textureLod(colorMap, at, lod).rgb;',
        '    vec2 slope = textureLod(reliefMap, at, lod - 1.0).rg * 2.0 - 1.0;',
        '    vec2 trip = textureLod(tripMap, at, lod).rg;',
        '    float water = smoothstep(0.12, 0.3, color.b - color.r);',
        '    float visited = smoothstep(0.35, 0.65, trip.r) * (1.0 - water);',
        '    color = mix(color, color * 0.62, trip.g * 0.6 * (1.0 - water));',
        '    color = mix(color, tint * mix(1.0, 0.5, trip.g), visited);',
        '    vec3 east = normalize(cross(vec3(0.0, turn.w, turn.z), up) + vec3(1e-6, 0.0, 0.0));',
        '    vec3 north = cross(up, east);',
        '    vec3 normal = normalize(up - (slope.x * east + slope.y * north) * 1.5 * (1.0 - water));',
        '    vec3 light = normalize(LIGHT);',
        '    float base = 0.62 + 0.48 * max(dot(up, light), 0.0);',
        '    float relief = (dot(normal, light) - dot(up, light)) * 1.15;',
        '    color *= max(base + relief, 0.12);',
        '    float shine = pow(max(dot(up, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 14.0);',
        '    color += vec3(0.62, 0.62, 0.72) * shine * mix(0.06, 0.45, water);',
        '    result = vec4(min(color, 1.0) * edge, edge);',
        '}'
    ].join('\n');

    // Red: the countries on show. Green: borders. The countries on show are drawn a little too wide,
    // and the others go on top, so that the colour reaches the coast of the earth texture.
    function tripMap() {
        var map = document.createElement('canvas'), g = map.getContext('2d');
        map.width = 4096;
        map.height = 2048;
        g.fillStyle = '#000';
        g.fillRect(0, 0, 4096, 2048);
        g.lineJoin = 'round';
        function trace(shape) {
            g.beginPath();
            shape.rings.forEach(function (ring) {
                ring.flat.forEach(function (at, i) {
                    g[i ? 'lineTo' : 'moveTo']((at[0] + 180) / 360 * 4096, (90 - at[1]) / 180 * 2048);
                });
                g.closePath();
            });
        }
        var visited = shapes.filter(function (s) { return s.code in countries; });
        var rest = shapes.filter(function (s) { return !(s.code in countries); });
        g.fillStyle = g.strokeStyle = '#f00';
        g.lineWidth = 9;
        visited.forEach(function (shape) { trace(shape); g.fill('evenodd'); g.stroke(); });
        g.fillStyle = '#000';
        rest.forEach(function (shape) { trace(shape); g.fill('evenodd'); });
        g.globalCompositeOperation = 'lighter';
        g.strokeStyle = '#0f0';
        g.lineWidth = 1.2;
        shapes.forEach(function (shape) { trace(shape); g.stroke(); });
        return map;
    }

    function makeEarth(surface) {
        var gl = surface.getContext('webgl2', { premultipliedAlpha: true });
        if (!gl) return null;
        var program = gl.createProgram(), lost = false, waiting = 2;
        [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(function (part) {
            var shader = gl.createShader(part[0]);
            gl.shaderSource(shader, part[1]);
            gl.compileShader(shader);
            gl.attachShader(program, shader);
        });
        gl.bindAttribLocation(program, 0, 'corner');
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            console.warn('Globe shader failed', gl.getProgramInfoLog(program));
            return null;
        }
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        var uniform = function (name) { return gl.getUniformLocation(program, name); };
        var tint = uniform('tint'), centre = uniform('centre'), radius = uniform('radius'), turn = uniform('turn');

        function texture(unit, name, image) {
            gl.activeTexture(gl.TEXTURE0 + unit);
            gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
            gl.generateMipmap(gl.TEXTURE_2D);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
            gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
            gl.uniform1i(uniform(name), unit);
        }
        function load(unit, name, src) {
            var image = new Image();
            image.onload = function () {
                if (lost) return;
                try { texture(unit, name, image); } catch (error) { return; }
                waiting--;
                dirty = true;
            };
            image.src = src;
        }
        load(0, 'colorMap', 'images/earth-color.jpg');
        load(1, 'reliefMap', 'images/earth-relief.jpg');
        surface.addEventListener('webglcontextlost', function () { lost = true; dirty = true; });

        var painted = null;
        return {
            // Returns false while the textures load, so that the flat globe is drawn instead.
            draw: function (dpr) {
                if (lost || waiting) return false;
                if (painted !== mode) {
                    if (painted) {
                        gl.activeTexture(gl.TEXTURE2);
                        gl.deleteTexture(gl.getParameter(gl.TEXTURE_BINDING_2D));
                    }
                    texture(2, 'tripMap', tripMap());
                    gl.uniform3fv(tint, COLORS[mode].map(function (c) { return c / 255; }));
                    painted = mode;
                }
                gl.viewport(0, 0, surface.width, surface.height);
                gl.uniform2f(centre, surface.width / 2, surface.height / 2);
                gl.uniform1f(radius, R * dpr);
                gl.uniform4f(turn, m.sl, m.cl, m.sp, m.cp);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                return true;
            }
        };
    }

    // ---------- Picking ----------

    function contains(ring, at) {
        var pts = ring.flat, hit = false;
        for (var i = 0, j = pts.length - 1; i < pts.length; j = i++) {
            var a = pts[i], b = pts[j];
            if ((a[1] > at[1]) !== (b[1] > at[1]) &&
                at[0] < (b[0] - a[0]) * (at[1] - a[1]) / (b[1] - a[1]) + a[0]) hit = !hit;
        }
        return hit;
    }

    function countryAt(x, y, reach) {
        var best = null, near = reach;
        dots.forEach(function (dot) {
            var p = toScreen(dot.at), d = Math.hypot(p.x - x, p.y - y);
            if (p.z > 0 && d < near) { near = d; best = dot.code; }
        });
        if (best) return best;
        var at = toLonLat(x, y);
        if (!at) return null;
        for (var i = shapes.length - 1; i >= 0 && shapes[i].code in countries; i--) {
            var inside = shapes[i].rings.reduce(function (odd, ring) { return odd !== contains(ring, at); }, false);
            if (inside) return shapes[i].code;
        }
        return null;
    }

    // ---------- Tooltip and panel ----------

    function showTip(code, x, y) {
        if (hovered !== code) { hovered = code; dirty = true; }
        canvas.classList.toggle('over', !!code);
        tip.hidden = !code || code === selected;
        if (tip.hidden) return;
        tip.textContent = '';
        tip.appendChild(el('strong', '', countries[code].name));
        var lines = mode === 'lived'
            ? countries[code].stays.map(function (s) { return [when(s), s.city]; })
            : countries[code].trips.map(function (t) { return [when(t), about(t, code)]; });
        if (mode === 'visited' && countries[code].home) lines.unshift([countries[code].home]);
        lines.forEach(function (line) {
            tip.appendChild(el('span', '', line.filter(Boolean).join(' · ')));
        });
        var left = Math.min(x + 14, W - tip.offsetWidth), top = Math.min(y + 14, H - tip.offsetHeight);
        tip.style.transform = 'translate(' + Math.max(0, left) + 'px,' + Math.max(0, top) + 'px)';
    }

    function tripRow(code, trip, index) {
        var row = el('li'), id = 'trip-text-' + index;
        var button = el('button', '', when(trip) + ' ');
        button.type = 'button';
        if (about(trip, code)) button.appendChild(el('span', '', '· ' + about(trip, code)));
        if (trip.places && trip.places[code]) button.appendChild(el('span', 'places', trip.places[code]));
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-controls', id);

        var text = el('div', 'trip-text');
        text.id = id;
        text.hidden = true;
        text.appendChild(el('p', '', trip.description || data.placeholder));
        var others = trip.countries.filter(function (c) { return c !== code; });
        if (others.length) {
            text.appendChild(el('p', 'also', 'Same trip: ' + others.map(function (c) {
                return countries[c].name;
            }).join(', ')));
        }
        button.addEventListener('click', function () {
            text.hidden = !text.hidden;
            button.setAttribute('aria-expanded', String(!text.hidden));
            placePanel();
        });
        row.appendChild(button);
        row.appendChild(text);
        return row;
    }

    function flyTo(lon, lat, zoom) {
        flight = {
            start: performance.now(), time: calm.matches ? 1 : 900,
            from: { lon: view.lon, lat: view.lat, zoom: view.zoom },
            to: { lon: lon, lat: lat, zoom: zoom }
        };
    }

    // Small countries get closer, judging by the height and width of their largest outline.
    function zoomFor(code) {
        var size = 0;
        shapes.forEach(function (shape) {
            if (shape.code !== code) return;
            shape.rings.forEach(function (ring) {
                var lon = ring.flat.map(function (at) { return at[0]; });
                var lat = ring.flat.map(function (at) { return at[1]; });
                var top = Math.max.apply(null, lat), bottom = Math.min.apply(null, lat);
                var wide = (Math.max.apply(null, lon) - Math.min.apply(null, lon)) * Math.cos((top + bottom) / 2 * RAD);
                size = Math.max(size, wide, top - bottom);
            });
        });
        return Math.max(1.6, Math.min(4, 30 / size));
    }

    function close() {
        select(null);
        flyTo(view.lon, view.lat, MIN_ZOOM);
    }

    function stayRow(stay) {
        var row = el('li', 'stay', when(stay));
        if (stay.city) row.appendChild(el('span', '', ' · ' + stay.city));
        return row;
    }

    // `at` is where the globe stops, when that is not the middle of the country.
    function select(code, focus, at) {
        selected = code;
        target = code && (at || countries[code].at);
        tip.hidden = true;
        dirty = true;
        panel.hidden = !code;
        if (!code) return;
        var c = countries[code];
        panel.textContent = '';
        var title = el('h3', '', c.name);
        title.tabIndex = -1;
        panel.appendChild(title);
        var closeBtn = el('button', 'trip-close', '×');
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Close');
        closeBtn.addEventListener('click', close);
        panel.appendChild(closeBtn);
        var list = el('ul', 'trip-list');
        if (mode === 'lived') {
            c.stays.forEach(function (s) { list.appendChild(stayRow(s)); });
        } else {
            if (c.home) list.appendChild(el('li', 'stay', c.home));
            c.trips.forEach(function (t, i) { list.appendChild(tripRow(code, t, i)); });
        }
        panel.appendChild(list);

        var turn = ((target[0] - view.lon + 540) % 360 + 360) % 360 - 180;
        flyTo(view.lon + turn, target[1], c.small ? 5 : zoomFor(code));
        placePanel();
        if (focus) {
            globe.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
            title.focus({ preventScroll: true });
        }
    }

    // Beside the country on wide screens; below the globe on phones (see the CSS).
    function placePanel() {
        if (!selected || narrow.matches) { panel.style.left = panel.style.top = ''; return; }
        var p = toScreen(target);
        panel.style.left = Math.max(0, Math.min(W - panel.offsetWidth, p.x + 45)) + 'px';
        panel.style.top = Math.max(0, Math.min(H - panel.offsetHeight, p.y - 40)) + 'px';
    }

    // ---------- Input ----------

    function local(e) {
        var box = canvas.getBoundingClientRect();
        return [e.clientX - box.left, e.clientY - box.top];
    }

    canvas.addEventListener('pointerdown', function (e) {
        if (e.button) return;
        var p = local(e);
        drag = { x: p[0], y: p[1], lon: view.lon, lat: view.lat, moved: false };
        flight = null;
        canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
        var p = local(e);
        inside = e.pointerType === 'mouse';
        if (!drag) {
            if (inside) showTip(countryAt(p[0], p[1], 9), p[0], p[1]);
            return;
        }
        var dx = p[0] - drag.x, dy = p[1] - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 5) return;
        drag.moved = true;
        canvas.classList.add('dragging');
        tip.hidden = true;
        view.lon = drag.lon - dx / R / RAD;
        view.lat = drag.lat + dy / R / RAD;
        dirty = true;
    });
    canvas.addEventListener('pointerup', function (e) {
        if (drag && !drag.moved) {
            var p = local(e);
            var code = countryAt(p[0], p[1], e.pointerType === 'mouse' ? 9 : 18);
            if (code) select(code);
            else if (selected) close();
        }
        endDrag();
    });
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', function () { inside = false; showTip(null); });

    function endDrag() {
        drag = null;
        canvas.classList.remove('dragging');
    }

    function zoomBy(factor) {
        flight = null;
        view.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, view.zoom * factor));
        dirty = true;
    }
    document.getElementById('zoomIn').addEventListener('click', function () { zoomBy(1.5); });
    document.getElementById('zoomOut').addEventListener('click', function () { zoomBy(1 / 1.5); });

    function showSpin() { spinBtn.textContent = spinning ? 'Pause' : 'Spin'; }
    spinBtn.addEventListener('click', function () {
        spinning = !spinning;
        if (spinning && selected) close();
        showSpin();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && selected) close();
    });

    // ---------- Visited / Lived in ----------

    var index = document.getElementById('countryIndex');

    function indexRow(name, text, onClick) {
        var item = el('li'), button = el('button');
        button.type = 'button';
        button.appendChild(el('span', 'name', name));
        button.appendChild(el('span', 'dates', text));
        button.addEventListener('click', onClick);
        item.appendChild(button);
        index.appendChild(item);
    }

    function setMode(next) {
        if (mode === next) return;
        if (selected) close();
        mode = next;
        hovered = null;
        countries = {};
        Object.keys(data.countries).forEach(function (code) {
            if (mode === 'visited' || data.countries[code].stays.length) countries[code] = data.countries[code];
        });
        codes = Object.keys(countries);
        dots = mode === 'visited'
            ? codes.filter(function (code) { return countries[code].small; })
                .map(function (code) { return { code: code, at: countries[code].at }; })
            : data.lived.filter(function (s) { return s.at; })
                .map(function (s) { return { code: s.country, at: s.at }; });
        // The countries on show go last so that their outlines stay on top.
        shapes.sort(function (a, b) { return (a.code in countries) - (b.code in countries); });

        index.textContent = '';
        index.classList.toggle('timeline', mode === 'lived');
        if (mode === 'lived') {
            data.lived.forEach(function (s) {
                var name = countries[s.country].name;
                indexRow(s.city ? s.city + ', ' + name : name, when(s), function () { select(s.country, true, s.at); });
            });
        } else {
            codes.slice().sort(function (a, b) {
                return countries[a].name.localeCompare(countries[b].name);
            }).forEach(function (code) {
                indexRow(countries[code].name, dates(code), function () { select(code, true); });
            });
        }
        document.getElementById('indexTitle').textContent = mode === 'lived' ? 'Timeline' : 'Countries';
        document.getElementById('globeText').textContent = mode === 'lived'
            ? 'The countries I have lived in are in pink. Click one to see when. Drag to turn the globe.'
            : codes.length + ' countries and territories, ' + data.trips.length + ' trips. ' +
              'The places I have visited are in orange. Click one to see its trips, and a trip to read about it. ' +
              'Drag to turn the globe.';
        modeButtons.forEach(function (button) {
            button.setAttribute('aria-pressed', String(button.value === mode));
        });
        dirty = true;
    }

    var modeButtons = [].slice.call(document.querySelectorAll('.globe-modes button'));
    modeButtons.forEach(function (button) {
        button.addEventListener('click', function () { setMode(button.value); });
    });

    // ---------- Loop ----------

    function resize() {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = canvas.clientWidth;
        H = canvas.clientHeight;
        [canvas, surface].forEach(function (layer) {
            layer.width = Math.round(W * dpr);
            layer.height = Math.round(H * dpr);
        });
        dirty = true;
    }

    function frame(now) {
        var dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (flight) {
            var t = Math.min(1, Math.max(0, (now - flight.start) / flight.time)), k = t * t * (3 - 2 * t);
            ['lon', 'lat', 'zoom'].forEach(function (key) {
                view[key] = flight.from[key] + (flight.to[key] - flight.from[key]) * k;
            });
            if (t === 1) flight = null;
            dirty = true;
        } else if (spinning && !selected && !drag && !inside) {
            view.lon -= SPIN * dt / view.zoom;
            dirty = true;
        }
        if (dirty) {
            dirty = false;
            setView();
            draw();
            placePanel();
        }
        requestAnimationFrame(frame);
    }

    var surface = document.getElementById('earthCanvas');
    var earth = makeEarth(surface);
    new ResizeObserver(resize).observe(canvas);
    resize();
    setView();
    setMode('visited');
    showSpin();
    requestAnimationFrame(frame);
})();
