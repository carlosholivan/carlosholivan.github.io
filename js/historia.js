/* Draws historia.html: the empires and countries of data/historia.json (made by .github/historia/build.js)
   on a globe, for the year of the time bar. Like js/my-trips.js, a WebGL canvas has the earth and a 2D
   canvas on top has the outline of the active empire and the names. */
(function () {
    'use strict';

    var RAD = Math.PI / 180;
    var FIRST = -3400, LAST = 2024;
    var PALETTE = [
        '#e6394b', '#3f7ff0', '#ffcf33', '#2fa866', '#a259e6', '#ff8a2b', '#33c7c0', '#f078b8',
        '#9bcf3a', '#5b45d6', '#8fb8ff', '#b3204d', '#e8c39a', '#1f6f7a', '#d9a3ff', '#6e2a66'
    ];
    var STYLES = {
        satellite: { cover: 0.78, text: '#ffffff', halo: 'rgba(0, 0, 0, 0.75)' },
        light: { sea: '#dde4ee', land: '#c3c8d2', cover: 0.88, text: '#1e1e1e', halo: 'rgba(255, 255, 255, 0.85)' }
    };
    // The bar gives more room to the centuries with more changes: [year, position].
    var SCALE = [[FIRST, 0], [-1000, 150], [1, 350], [1000, 540], [1500, 700], [LAST, 1000]];
    var TICKS = [-3400, -1000, -500, 1, 500, 1000, 1250, 1500, 1750, 2024];
    var MINOR = [-1000, -500, 500, 1250, 1750];     // ticks that a narrow screen leaves out
    var MOMENTS = [
        [-2500, 'Primeras civilizaciones', 45, 28], [-1300, 'Egipto y los hititas', 34, 30],
        [-500, 'Imperio persa', 52, 32], [-323, 'Muerte de Alejandro Magno', 45, 33],
        [117, 'Apogeo de Roma', 20, 40], [740, 'Califato omeya', 40, 30], [800, 'Carlomagno', 10, 46],
        [1279, 'Imperio mongol', 85, 45], [1492, 'Colón llega a América', -70, 10],
        [1790, 'Imperios coloniales', -65, 10], [1914, 'Primera Guerra Mundial', 15, 45],
        [1942, 'Segunda Guerra Mundial', 15, 45], [2024, 'Hoy', 10, 25]
    ];
    var SPIN = 7;                   // degrees per second
    var PLAY = 1000 / 75;           // bar positions per second: 75 s from end to end
    var MIN_ZOOM = 1, MAX_ZOOM = 8;
    var SPAIN = 506000;             // km²
    var LISTED = 24;

    function $(id) { return document.getElementById(id); }
    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    var canvas = $('globeCanvas'), surface = $('earthCanvas'), ctx = canvas.getContext('2d');
    var tip = $('tip'), card = $('card'), bar = $('yearBar'), message = $('globeMessage');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---------- Years ----------

    function clampYear(y) { y = Math.max(FIRST, Math.min(LAST, Math.round(y))); return y === 0 ? 1 : y; }
    function yearText(y) { return (y < 0 ? -y + ' a. C.' : y < 1000 ? y + ' d. C.' : String(y)).replace(/ /g, '\u00a0'); }

    // Reads '323 a. C.', '-323', '117 d.C.' or '1492'; null if it is not a year of the map.
    function readYear(text) {
        var m = /^\s*([-−]?)\s*(\d{1,4})\s*(a|d)?[\s.]*(c|e\.?\s*c)?\.?\s*$/i.exec(text);
        if (!m) return null;
        var y = Number(m[2]) * (m[1] || /a/i.test(m[3] || '') ? -1 : 1);
        return y && y >= FIRST && y <= LAST ? y : null;
    }

    function between(from, to, value) {
        for (var i = 1; i < SCALE.length - 1 && value > SCALE[i][from]; i++);
        var a = SCALE[i - 1], b = SCALE[i];
        return a[to] + (b[to] - a[to]) * (value - a[from]) / (b[from] - a[from]);
    }
    function toBar(y) { return between(0, 1, y); }
    function toYear(position) { return clampYear(between(1, 0, position)); }

    // ---------- Data ----------

    var arcs, names, wiki, records, unions, changes;
    var life = [];      // per name: { from, to, best (year of the largest area), area }

    function prepare(data) {
        arcs = data.arcs.map(function (steps) {
            var x = 0, y = 0, out = new Float32Array(steps.length);
            for (var i = 0; i < steps.length; i += 2) {
                x += steps[i]; y += steps[i + 1];
                out[i] = x * data.scale[0] + data.translate[0];
                out[i + 1] = y * data.scale[1] + data.translate[1];
            }
            return out;
        });
        names = data.names;
        wiki = data.wiki;
        var record = function (r) {
            return { id: r[0], from: r[1], to: r[2], area: r[3], group: r[4], owner: r[4] < 0 ? r[0] : r[4], wiki: r[5], at: r[6], rings: r[7] };
        };
        records = data.records.map(record);
        unions = data.unions.map(record);
        records.forEach(function (r) {
            r.rings.forEach(function (ring) { for (var i = 1; i < ring.length; i++) ring[i] += ring[i - 1]; });
        });
        var years = {};
        records.forEach(function (r) { years[clampYear(r.from)] = true; if (r.to < LAST) years[clampYear(r.to + 1)] = true; });
        changes = Object.keys(years).map(Number).sort(function (a, b) { return a - b; });

        var note = function (r) {
            var l = life[r.owner] || (life[r.owner] = { from: r.from, to: r.to, area: 0, best: r.from });
            l.from = Math.min(l.from, r.from);
            l.to = Math.max(l.to, r.to);
        };
        records.forEach(note);
        // The largest area adds up all the shapes that an owner has at one time.
        var byOwner = {};
        records.forEach(function (r) { (byOwner[r.owner] = byOwner[r.owner] || []).push(r); });
        Object.keys(byOwner).forEach(function (owner) {
            byOwner[owner].forEach(function (r) {
                var y = r.from, sum = areaOf(Number(owner), y, byOwner[owner]);
                if (sum > life[owner].area) { life[owner].area = sum; life[owner].best = clampYear(y); }
            });
        });
    }

    function alive(y) { return function (r) { return r.from <= y && y <= r.to; }; }

    function areaOf(owner, y, own) {
        var union = unions.filter(function (u) { return u.id === owner && u.from <= y && y <= u.to; })[0];
        if (union) return union.area;
        return own.filter(alive(y)).reduce(function (sum, r) { return sum + r.area; }, 0);
    }

    // ---------- State ----------

    var year = 117, position = toBar(117);
    var shown = [], shownKey = '', owners = [];     // shapes of the year, largest first; and their owners
    var style = 'satellite', withNames = true, withToday = false;
    var view = { lon: 20, lat: 40, zoom: 1 };
    var W = 0, H = 0, R = 0, m = null;
    var selected = null, picked = null, hovered = null, flight = null, drag = null;
    var spinning = false, playing = false, inside = false, busy = false;
    var dirty = true, last = 0, painted = '', settleAt = 0;

    function setYear(y, keepPosition) {
        year = clampYear(y);
        if (!keepPosition) position = toBar(year);
        bar.value = position;
        bar.setAttribute('aria-valuetext', yearText(year));
        $('yearNow').textContent = yearText(year);
        if (!records) return;
        var now = records.filter(alive(year));
        now.sort(function (a, b) { return b.area - a.area; });
        var key = now.map(function (r) { return r.from + ':' + r.id + ':' + r.area; }).join();
        if (key !== shownKey) {
            shownKey = key;
            shown = now;
            var byOwner = {};
            owners = [];
            now.forEach(function (r) {
                var o = byOwner[r.owner];
                if (!o) owners.push(o = byOwner[r.owner] = { id: r.owner, at: r.at, parts: [] });
                o.parts.push(r);
            });
            owners.forEach(function (o) { o.area = areaOf(o.id, year, o.parts); });
            owners.sort(function (a, b) { return b.area - a.area; });
            hovered = null;
            tip.hidden = true;
        }
        settleAt = performance.now() + 250;
        dirty = true;
    }

    // What waits until the year stops changing: the sharp map, the list and the card.
    function settle() {
        settleAt = 0;
        dirty = true;
        writeList();
        if (selected !== null) writeCard();
        history.replaceState(null, '', '#' + year);
    }

    // ---------- Flat map of the empires ----------

    // Calls point(lon, lat, first) along a ring.
    function walk(ring, point) {
        var first = true;
        for (var k = 0; k < ring.length; k++) {
            var back = ring[k] < 0, arc = arcs[back ? ~ring[k] : ring[k]], n = arc.length;
            for (var i = first ? 0 : 2; i < n; i += 2) {
                var j = back ? n - 2 - i : i;
                point(arc[j], arc[j + 1], first);
                first = false;
            }
        }
    }

    function trace(g, r) {
        g.beginPath();
        r.rings.forEach(function (ring) {
            walk(ring, function (lon, lat, first) { g[first ? 'moveTo' : 'lineTo'](lon, lat); });
            g.closePath();
        });
    }

    // Borders, without the cut along the 180° meridian.
    function traceBorder(g, r) {
        g.beginPath();
        r.rings.forEach(function (ring) {
            var before = 0;
            walk(ring, function (lon, lat, first) {
                g[first || (Math.abs(lon) > 179.8 && Math.abs(before) > 179.8) ? 'moveTo' : 'lineTo'](lon, lat);
                before = lon;
            });
        });
    }

    var today = null;
    function traceToday(g) {
        if (!today) {
            today = new Path2D();
            Object.keys(window.WORLD_MAP.countries).forEach(function (code) {
                window.WORLD_MAP.countries[code].forEach(function (steps) {
                    var x = 0, y = 0, k = window.WORLD_MAP.scale, before = 0;
                    for (var i = 0; i < steps.length; i += 2) {
                        x += steps[i]; y += steps[i + 1];
                        var cut = Math.abs(x / k) > 179.8 && Math.abs(before) > 179.8;
                        today[i && !cut ? 'lineTo' : 'moveTo'](x / k, y / k);
                        before = x / k;
                    }
                });
            });
        }
        g.stroke(today);
    }

    var flat = document.createElement('canvas');
    function paintFlat(width) {
        var g = flat.getContext('2d'), px = 360 / width, fine = Math.max(px, 360 / 4096);
        flat.width = width;
        flat.height = width / 2;
        g.setTransform(1 / px, 0, 0, -1 / px, width / 2, width / 4);
        g.lineJoin = 'round';
        // A little too wide first, so that the colour reaches the coast of the earth image.
        g.lineWidth = 0.4;
        shown.forEach(function (r) {
            g.strokeStyle = PALETTE[names[r.owner][2]];
            traceBorder(g, r);
            g.stroke();
        });
        shown.forEach(function (r) {
            g.fillStyle = PALETTE[names[r.owner][2]];
            trace(g, r);
            g.fill('evenodd');
            g.lineWidth = fine * (r.group < 0 ? 1.6 : 1);
            g.strokeStyle = r.group < 0 ? 'rgba(20, 14, 8, 0.75)' : 'rgba(20, 14, 8, 0.4)';
            traceBorder(g, r);
            g.stroke();
        });
        if (withToday) {
            g.lineWidth = fine * 1.2;
            g.strokeStyle = style === 'light' ? 'rgba(0, 0, 0, 0.5)' : 'rgba(255, 255, 255, 0.65)';
            traceToday(g);
        }
        return flat;
    }

    // ---------- View ----------

    function setView() {
        view.lat = Math.max(-80, Math.min(80, view.lat));
        view.lon = ((view.lon + 540) % 360 + 360) % 360 - 180;
        R = Math.min(W, H) * 0.47 * view.zoom;
        m = {
            sl: Math.sin(view.lon * RAD), cl: Math.cos(view.lon * RAD),
            sp: Math.sin(view.lat * RAD), cp: Math.cos(view.lat * RAD)
        };
    }

    // z > 0 on the visible side.
    function toScreen(lon, lat) {
        var c0 = Math.cos(lat * RAD), X = c0 * Math.cos(lon * RAD), Y = c0 * Math.sin(lon * RAD), Z = Math.sin(lat * RAD);
        var c = m.cl * X + m.sl * Y;
        return { x: W / 2 + R * (m.cl * Y - m.sl * X), y: H / 2 - R * (m.cp * Z - m.sp * c), z: m.sp * Z + m.cp * c };
    }

    function toLonLat(px, py) {
        var x = (px - W / 2) / R, y = (H / 2 - py) / R, r2 = x * x + y * y;
        if (r2 >= 1) return null;
        var z = Math.sqrt(1 - r2), c = m.cp * z - m.sp * y;
        return [Math.atan2(m.sl * c + m.cl * x, m.cl * c - m.sl * x) / RAD, Math.asin(m.cp * y + m.sp * z) / RAD];
    }

    // ---------- Outline and names ----------

    function outline(r) {
        r.rings.forEach(function (ring) {
            var down = false, pLon = 0, pLat = 0;
            walk(ring, function (lon, lat, first) {
                var cut = first || (Math.abs(lon) > 179.8 && Math.abs(pLon) > 179.8);
                // Long borders follow the map, not a straight line through the globe.
                var n = cut ? 1 : Math.max(1, Math.ceil(Math.max(Math.abs(lon - pLon), Math.abs(lat - pLat)) / 3));
                for (var s = 1; s <= n; s++) {
                    var p = toScreen(cut ? lon : pLon + (lon - pLon) * s / n, cut ? lat : pLat + (lat - pLat) * s / n);
                    if (p.z < 0) { down = false; continue; }
                    ctx[down && !cut ? 'lineTo' : 'moveTo'](p.x, p.y);
                    down = true;
                }
                pLon = lon; pLat = lat;
            });
        });
    }

    // Writes the names of the largest empires that fit. `place` turns a longitude and latitude into a point.
    function writeNames(g, width, place, scale, most) {
        var boxes = [], look = STYLES[style];
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.lineJoin = 'round';
        for (var i = 0; i < owners.length && boxes.length < most; i++) {
            var o = owners[i], p = place(o.at[0], o.at[1]);
            if (!p || p.z < 0.3) continue;
            // The width that the empire has on the map, more or less, sets the size of its name.
            var size = Math.max(10, Math.min(17, 7 + Math.sqrt(o.area) / 6371 * scale * 0.075));
            var text = names[o.id][0], bold = o.id === selected || o.id === hovered;
            g.font = (bold ? '700 ' : '600 ') + size.toFixed(1) + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
            var w = g.measureText(text).width / 2 + 4, h = size * 0.7;
            if (w * 2 > Math.sqrt(o.area) / 6371 * scale * 3 + 30) continue;
            var box = [p.x - w, p.y - h, p.x + w, p.y + h];
            if (box[0] < 0 || box[2] > width) continue;
            if (boxes.some(function (b) { return box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1]; })) continue;
            boxes.push(box);
            g.lineWidth = 3;
            g.strokeStyle = look.halo;
            g.strokeText(text, p.x, p.y);
            g.fillStyle = look.text;
            g.fillText(text, p.x, p.y);
        }
    }

    function draw(quick) {
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        if (!earth || !earth.draw(dpr, quick) || !records) return;
        message.hidden = true;
        [selected, hovered].forEach(function (id) {
            if (id === null) return;
            ctx.beginPath();
            shown.forEach(function (r) { if (r.owner === id) outline(r); });
            ctx.lineJoin = 'round';
            ctx.lineWidth = 3.4;
            ctx.strokeStyle = STYLES[style].halo;
            ctx.stroke();
            ctx.lineWidth = 1.6;
            ctx.strokeStyle = STYLES[style].text;
            ctx.stroke();
        });
        if (withNames) writeNames(ctx, W, toScreen, R, W < 500 ? 12 : 24);
    }

    // ---------- Earth (WebGL) ----------

    var VERTEX = '#version 300 es\nin vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }';

    // Each pixel is traced back to its longitude and latitude, coloured from the textures
    // and lit from the upper left. The empires cover the land only.
    var FRAGMENT = [
        '#version 300 es',
        'precision highp float;',
        'uniform vec2 centre;',
        'uniform float radius;',
        'uniform vec4 turn;',   // sin and cos of the longitude, sin and cos of the latitude
        'uniform vec3 sea, land;',
        'uniform float plain, cover;',
        'uniform sampler2D colorMap, reliefMap, empireMap;',
        'out vec4 result;',
        'const float PI = 3.14159265;',
        'void main() {',
        '    vec2 p = (gl_FragCoord.xy - centre) / radius;',
        '    float r = length(p), edge = clamp((1.0 - r) * radius, 0.0, 1.0);',
        '    if (edge <= 0.0) { result = vec4(0.0); return; }',
        '    vec3 up = vec3(p, sqrt(max(0.0, 1.0 - r * r)));',
        '    float c = turn.w * up.z - turn.z * up.y;',
        '    float lon = atan(turn.x * c + turn.y * up.x, turn.y * c - turn.x * up.x);',
        '    float lat = asin(clamp(turn.w * up.y + turn.z * up.z, -1.0, 1.0));',
        '    vec2 at = vec2(lon / (2.0 * PI) + 0.5, 0.5 - lat / PI);',
        '    float texel = 1.0 / (2.0 * PI * radius) / max(up.z, 0.12);',
        '    vec3 color = textureLod(colorMap, at, log2(4096.0 * texel)).rgb;',
        '    vec2 slope = textureLod(reliefMap, at, log2(4096.0 * texel) - 1.0).rg * 2.0 - 1.0;',
        '    vec4 empire = textureLod(empireMap, at, log2(float(textureSize(empireMap, 0).x) * texel));',
        '    float water = smoothstep(0.12, 0.3, color.b - color.r);',
        '    color = mix(color, mix(land, sea, water), plain);',
        '    float over = cover * (1.0 - water);',
        '    color = color * (1.0 - empire.a * over) + empire.rgb * over;',
        '    vec3 east = normalize(cross(vec3(0.0, turn.w, turn.z), up) + vec3(1e-6, 0.0, 0.0));',
        '    vec3 north = cross(up, east);',
        '    vec3 normal = normalize(up - (slope.x * east + slope.y * north) * 1.2 * (1.0 - water));',
        '    vec3 light = normalize(vec3(-0.42, 0.48, 0.77));',
        '    float base = 0.8 + 0.26 * max(dot(up, light), 0.0);',
        '    color *= max(base + (dot(normal, light) - dot(up, light)) * 1.1, 0.12);',
        '    float shine = pow(max(dot(up, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0), 14.0);',
        '    color += vec3(0.62, 0.62, 0.72) * shine * mix(0.03, 0.3, water) * mix(1.0, 0.3, plain);',
        '    result = vec4(min(color, 1.0) * edge, edge);',
        '}'
    ].join('\n');

    var images = {};
    function loadImage(name, src, done) {
        var image = images[name] = new Image();
        image.onload = done;
        image.onerror = function () { message.textContent = 'No se han podido cargar las imágenes de la Tierra. Recarga la página.'; };
        image.src = src;
    }

    function rgb(hex) {
        var n = parseInt(hex.slice(1), 16);
        return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    }

    function makeEarth() {
        var gl = surface.getContext('webgl2', { premultipliedAlpha: true });
        if (!gl) return null;
        var program, at, textures, waiting = 2, lost = false;

        function texture(unit, name, image) {
            gl.activeTexture(gl.TEXTURE0 + unit);
            if (!textures[unit]) {
                textures[unit] = gl.createTexture();
                gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
                gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
                gl.uniform1i(at(name), unit);
            }
            gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 2);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
            gl.generateMipmap(gl.TEXTURE_2D);
        }

        function start() {
            program = gl.createProgram();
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
                return false;
            }
            gl.useProgram(program);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            gl.enableVertexAttribArray(0);
            gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
            var places = {};
            at = function (name) { return places[name] || (places[name] = gl.getUniformLocation(program, name)); };
            textures = [];
            painted = '';
            return true;
        }
        if (!start()) return null;

        function ready() { if (!--waiting) { upload(); dirty = true; } }
        function upload() {
            texture(0, 'colorMap', images.color);
            texture(1, 'reliefMap', images.relief);
        }
        loadImage('color', 'images/earth-color.jpg', ready);
        loadImage('relief', 'images/earth-relief.jpg', ready);
        surface.addEventListener('webglcontextlost', function (e) { e.preventDefault(); lost = true; });
        surface.addEventListener('webglcontextrestored', function () {
            lost = !start();
            if (!lost && !waiting) upload();
            dirty = true;
        });
        var widest = Math.min(4096, gl.getParameter(gl.MAX_TEXTURE_SIZE));

        return {
            // `quick` uses a smaller map of the empires, while the year is changing.
            draw: function (dpr, quick) {
                if (lost || waiting) return false;
                var look = STYLES[style], width = quick ? 2048 : widest;
                var want = [shownKey, style, withToday].join('|');
                if (painted !== want + '|4096' && painted !== want + '|' + width) {
                    texture(2, 'empireMap', paintFlat(width));
                    painted = want + '|' + (quick ? 2048 : 4096);
                }
                gl.uniform3fv(at('sea'), rgb(look.sea || '#000000'));
                gl.uniform3fv(at('land'), rgb(look.land || '#000000'));
                gl.uniform1f(at('plain'), look.sea ? 1 : 0);
                gl.uniform1f(at('cover'), look.cover);
                gl.viewport(0, 0, surface.width, surface.height);
                gl.uniform2f(at('centre'), surface.width / 2, surface.height / 2);
                gl.uniform1f(at('radius'), R * dpr);
                gl.uniform4f(at('turn'), m.sl, m.cl, m.sp, m.cp);
                gl.drawArrays(gl.TRIANGLES, 0, 3);
                return true;
            }
        };
    }

    // ---------- Picking ----------

    function contains(r, lon, lat) {
        var hit = false;
        r.rings.forEach(function (ring) {
            var pLon = 0, pLat = 0;
            walk(ring, function (x, y, first) {
                if (!first && (y > lat) !== (pLat > lat) && lon < (pLon - x) * (lat - y) / (pLat - y) + x) hit = !hit;
                pLon = x; pLat = y;
            });
        });
        return hit;
    }

    // The smallest shape at a point, because it is drawn on top.
    function shapeAt(x, y) {
        var at = toLonLat(x, y);
        if (!at) return null;
        for (var i = shown.length - 1; i >= 0; i--) if (contains(shown[i], at[0], at[1])) return shown[i];
        return null;
    }

    // ---------- Tooltip, card and list ----------

    function areaText(km2) {
        var rounded = km2 >= 1e5 ? Math.round(km2 / 1e4) * 1e4 : km2 >= 1000 ? Math.round(km2 / 100) * 100 : Math.round(km2);
        return rounded.toLocaleString('es-ES') + ' km²';
    }
    function spains(km2) {
        var n = km2 / SPAIN;
        return n >= 1.5 ? ' (unas ' + (n < 10 ? n.toLocaleString('es-ES', { maximumFractionDigits: 1 }) : Math.round(n)) + ' veces España)' : '';
    }

    function showTip(r, x, y) {
        var id = r ? r.owner : null;
        if (hovered !== id) { hovered = id; dirty = true; }
        canvas.classList.toggle('over', !!r);
        tip.hidden = !r;
        if (!r) return;
        tip.textContent = '';
        tip.appendChild(el('strong', '', names[r.owner][0]));
        if (r.id !== r.owner) tip.appendChild(el('span', '', names[r.id][0]));
        var left = Math.min(x + 14, W - tip.offsetWidth), top = Math.min(y + 14, H - tip.offsetHeight);
        tip.style.transform = 'translate(' + Math.max(0, left) + 'px,' + Math.max(0, top) + 'px)';
    }

    // The start of the Spanish article, or of the English one if there is none in Spanish.
    var summaries = {};
    function api(language, query) {
        return fetch('https://' + language + '.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&action=query&redirects=1&' + query)
            .then(function (answer) {
                if (!answer.ok) throw new Error(answer.status);
                return answer.json();
            })
            .then(function (answer) { return answer.query.pages[0]; });
    }
    function summary(title) {
        if (!summaries[title]) {
            summaries[title] = api('en', 'prop=langlinks&lllang=es&titles=' + encodeURIComponent(title)).then(function (page) {
                var link = page.langlinks && page.langlinks[0];
                var language = link ? 'es' : 'en', name = link ? link.title : page.title;
                return api(language, 'prop=extracts%7Cpageimages&exintro=1&explaintext=1&exsentences=3&piprop=thumbnail&pithumbsize=200&titles=' +
                    encodeURIComponent(name)).then(function (found) {
                    return { language: language, title: found.title, text: found.extract || '', image: found.thumbnail && found.thumbnail.source };
                });
            });
            summaries[title].catch(function () { delete summaries[title]; });
        }
        return summaries[title];
    }
    function wikiLink(language, title) {
        return 'https://' + language + '.wikipedia.org/wiki/' + encodeURIComponent(title.replace(/ /g, '_'));
    }

    var cardText = null, cardTitle = null;
    function writeCard() {
        var l = life[selected], now = owners.filter(function (o) { return o.id === selected; })[0];
        card.textContent = '';
        var title = el('h3', '', names[selected][0]);
        title.tabIndex = -1;
        card.appendChild(title);
        if (names[selected][1] !== names[selected][0]) card.appendChild(el('p', 'original', 'En inglés: ' + names[selected][1]));
        var closeBtn = el('button', 'trip-close', '×');
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Cerrar');
        closeBtn.addEventListener('click', function () { select(null); });
        card.appendChild(closeBtn);

        var facts = el('dl');
        var fact = function (name, text) { facts.appendChild(el('dt', '', name)); facts.appendChild(el('dd', '', text)); };
        fact('En el mapa', yearText(clampYear(l.from)) + ' – ' + (l.to >= LAST ? 'hoy' : yearText(clampYear(l.to))));
        fact(yearText(year), now ? areaText(now.area) + spains(now.area) : 'No está en el mapa');
        fact('Máximo', areaText(l.area) + ', en ' + yearText(l.best));
        if (now && picked !== null && picked !== selected && now.parts.some(function (r) { return r.id === picked; })) {
            fact('Aquí', names[picked][0]);
        }
        if (now && (now.parts.length > 1 || now.parts[0].id !== selected)) {
            var parts = now.parts.filter(function (r) { return r.id !== selected; }).map(function (r) { return names[r.id][0]; });
            if (parts.length) fact('Incluye', parts.slice(0, 5).join(', ') + (parts.length > 5 ? ' y ' + (parts.length - 5) + ' más' : ''));
        }
        card.appendChild(facts);

        var jumps = el('div', 'jumps');
        [['Inicio', l.from], ['Apogeo', l.best], ['Final', l.to]].forEach(function (jump) {
            var y = clampYear(jump[1]), button = el('button', 'jump', jump[0]);
            if (jump[0] === 'Final' && l.to >= LAST) return;
            button.type = 'button';
            button.title = yearText(y);
            button.addEventListener('click', function () { stop(); setYear(y); lookAt(selected); });
            jumps.appendChild(button);
        });
        card.appendChild(jumps);

        // Its article changes with the years for some empires; the one of the current year is used.
        var all = unions.concat(records).filter(function (r) { return r.id === selected; });
        var source = all.filter(alive(year))[0] || all[0] || (now && now.parts[0]);
        if (source && wiki[source.wiki] !== cardTitle) {
            cardTitle = wiki[source.wiki];
            cardText = el('div');
            fillSummary(cardText, cardTitle);
        }
        if (cardText) card.appendChild(cardText);
    }

    function fillSummary(box, title) {
        box.appendChild(el('p', '', 'Cargando el resumen…'));
        summary(title).then(function (found) {
            box.textContent = '';
            if (found.image) {
                var image = el('img');
                image.src = found.image;
                image.alt = '';
                box.appendChild(image);
            }
            var text = el('p', '', found.text);
            text.lang = found.language;
            box.appendChild(text);
            box.appendChild(link(found.language, found.title, found.language === 'es' ? 'Leer más en Wikipedia' : 'Leer más en Wikipedia (en inglés)'));
        }).catch(function () {
            box.textContent = '';
            box.appendChild(el('p', '', 'No se ha podido cargar el resumen.'));
            box.appendChild(link('en', title, 'Ver el artículo en Wikipedia (en inglés)'));
        });
    }
    function link(language, title, text) {
        var a = el('a', '', text);
        a.href = wikiLink(language, title);
        a.target = '_blank';
        a.rel = 'noopener';
        return a;
    }

    function select(id, part, focus) {
        selected = id;
        picked = part === undefined ? null : part;
        cardTitle = cardText = null;
        card.hidden = id === null;
        tip.hidden = true;
        dirty = true;
        if (id === null) return;
        writeCard();
        card.scrollTop = 0;
        if (focus) card.querySelector('h3').focus({ preventScroll: true });
    }

    function flyTo(lon, lat, zoom) {
        var turn = ((lon - view.lon + 540) % 360 + 360) % 360 - 180;
        flight = {
            start: performance.now(), time: calm.matches ? 1 : 900,
            from: { lon: view.lon, lat: view.lat, zoom: view.zoom }, to: { lon: view.lon + turn, lat: lat, zoom: zoom }
        };
    }
    // Small empires get closer.
    function lookAt(id) {
        var o = owners.filter(function (x) { return x.id === id; })[0];
        if (o) flyTo(o.at[0], o.at[1], Math.max(1, Math.min(5, 1400 / Math.sqrt(o.area))));
    }

    var all = false;
    function writeList() {
        var list = $('empireList');
        list.textContent = '';
        $('listTitle').textContent = 'En el mapa en ' + yearText(year) + ': ' + owners.length;
        owners.slice(0, all ? owners.length : LISTED).forEach(function (o) {
            var item = el('li'), button = el('button'), dot = el('span', 'swatch');
            button.type = 'button';
            dot.style.background = PALETTE[names[o.id][2]];
            button.appendChild(dot);
            button.appendChild(el('span', 'name', names[o.id][0]));
            button.appendChild(el('span', 'dates', areaText(o.area)));
            button.addEventListener('click', function () {
                stop();
                select(o.id, null, true);
                lookAt(o.id);
                $('globe').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'nearest' });
            });
            item.appendChild(button);
            list.appendChild(item);
        });
        var more = $('moreBtn');
        more.hidden = owners.length <= LISTED;
        more.textContent = all ? 'Ver solo los más extensos' : 'Ver los ' + owners.length;
    }

    // ---------- Controls ----------

    function play() {
        if (position >= 1000) { position = 0; setYear(FIRST, true); }
        playing = true;
        $('playBtn').textContent = '❚❚ Pausa';
    }
    function stop() {
        playing = false;
        $('playBtn').textContent = '▶ Animar';
    }
    $('playBtn').addEventListener('click', function () { if (playing) stop(); else play(); });
    bar.addEventListener('input', function () { stop(); position = Number(bar.value); setYear(toYear(position), true); });
    $('prevBtn').addEventListener('click', function () {
        stop();
        setYear((changes || []).filter(function (y) { return y < year; }).pop() || FIRST);
    });
    $('nextBtn').addEventListener('click', function () {
        stop();
        setYear((changes || []).filter(function (y) { return y > year; })[0] || LAST);
    });
    $('goForm').addEventListener('submit', function (e) {
        e.preventDefault();
        var y = readYear($('goYear').value);
        $('goYear').setCustomValidity(y === null ? 'Escribe un año entre 3400 a. C. y 2024' : '');
        if (y === null) { $('goYear').reportValidity(); return; }
        stop();
        setYear(y);
    });
    $('goYear').addEventListener('input', function () { this.setCustomValidity(''); });

    TICKS.forEach(function (y) {
        var tick = el('span', MINOR.indexOf(y) < 0 ? '' : 'minor', yearText(y));
        tick.style.left = toBar(y) / 10 + '%';
        $('ticks').appendChild(tick);
    });
    MOMENTS.forEach(function (moment) {
        var button = el('button', '', yearText(moment[0]) + ' · ' + moment[1]);
        button.type = 'button';
        button.addEventListener('click', function () {
            stop();
            select(null);
            setYear(moment[0]);
            flyTo(moment[2], moment[3], 1);
        });
        $('moments').appendChild(button);
    });

    $('spinBtn').addEventListener('click', function () {
        spinning = !spinning;
        this.setAttribute('aria-pressed', String(spinning));
        this.textContent = spinning ? 'Parar' : 'Girar';
    });
    function zoomBy(factor) {
        flight = null;
        view.zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, view.zoom * factor));
        dirty = true;
    }
    $('zoomIn').addEventListener('click', function () { zoomBy(1.5); });
    $('zoomOut').addEventListener('click', function () { zoomBy(1 / 1.5); });
    $('moreBtn').addEventListener('click', function () { all = !all; writeList(); });
    $('showNames').addEventListener('change', function () { withNames = this.checked; dirty = true; });
    $('showToday').addEventListener('change', function () { withToday = this.checked; dirty = true; });
    document.querySelectorAll('#styles button').forEach(function (button) {
        button.addEventListener('click', function () {
            style = button.value;
            document.querySelectorAll('#styles button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === button)); });
            dirty = true;
        });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && selected !== null) select(null); });

    function local(e) {
        var box = canvas.getBoundingClientRect();
        return [e.clientX - box.left, e.clientY - box.top];
    }
    canvas.addEventListener('pointerdown', function (e) {
        if (e.button || busy) return;
        var p = local(e);
        drag = { x: p[0], y: p[1], lon: view.lon, lat: view.lat, moved: false };
        flight = null;
        canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', function (e) {
        if (busy || !m) return;
        var p = local(e);
        inside = e.pointerType === 'mouse';
        if (!drag) {
            if (inside) showTip(shapeAt(p[0], p[1]), p[0], p[1]);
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
            var p = local(e), r = shapeAt(p[0], p[1]);
            select(r ? r.owner : null, r ? r.id : null);
        }
        endDrag();
    });
    canvas.addEventListener('pointercancel', endDrag);
    canvas.addEventListener('pointerleave', function () { inside = false; showTip(null); });
    function endDrag() { drag = null; canvas.classList.remove('dragging'); }

    // ---------- GIF ----------

    var FPS = 8, FLAT_TOP = 84, FLAT_BOTTOM = -57;

    // The flat earth of the GIF in the chosen style, and where it has land.
    function flatEarth(width) {
        var whole = document.createElement('canvas'), g = whole.getContext('2d', { willReadFrequently: true });
        whole.width = width;
        whole.height = width / 2;
        g.drawImage(images.color, 0, 0, width, width / 2);
        var picture = g.getImageData(0, 0, width, width / 2), d = picture.data, look = STYLES[style];
        var land = document.createElement('canvas'), mask = g.createImageData(width, width / 2);
        for (var i = 0; i < d.length; i += 4) {
            var t = Math.max(0, Math.min(1, ((d[i + 2] - d[i]) / 255 - 0.12) / 0.18)), water = t * t * (3 - 2 * t);
            mask.data[i + 3] = 255 * (1 - water);
            if (look.sea) {
                var a = rgb(look.land), b = rgb(look.sea);
                for (var k = 0; k < 3; k++) d[i + k] = 255 * (a[k] * (1 - water) + b[k] * water);
            }
        }
        g.putImageData(picture, 0, 0);
        land.width = width;
        land.height = width / 2;
        land.getContext('2d').putImageData(mask, 0, 0);
        return { picture: whole, land: land };
    }

    function gifFrame(g, kind, size, base) {
        g.globalAlpha = 1;
        if (kind === 'flat') {
            var full = size.width / 2, shift = -(90 - FLAT_TOP) / 180 * full;
            var layer = base.layer.getContext('2d');
            layer.globalCompositeOperation = 'copy';
            layer.drawImage(paintFlat(2048), 0, 0, size.width, full);
            layer.globalCompositeOperation = 'destination-in';
            layer.drawImage(base.land, 0, 0);
            g.drawImage(base.picture, 0, shift);
            g.globalAlpha = STYLES[style].cover;
            g.drawImage(base.layer, 0, shift);
            g.globalAlpha = 1;
            if (withNames) {
                writeNames(g, size.width, function (lon, lat) {
                    return { x: (lon + 180) / 360 * size.width, y: (90 - lat) / 180 * full + shift, z: 1 };
                }, size.width / 2 / Math.PI, 22);
            }
        } else {
            setView();
            draw(true);
            var dpr = surface.width / W, side = Math.min(W, H) * dpr;
            g.fillStyle = '#10141f';
            g.fillRect(0, 0, size.width, size.height);
            [surface, canvas].forEach(function (from) {
                g.drawImage(from, (surface.width - side) / 2, (surface.height - side) / 2, side, side, 0, 0, size.width, size.width);
            });
        }
        g.textAlign = 'left';
        g.textBaseline = 'alphabetic';
        g.lineJoin = 'round';
        g.fillStyle = '#ffffff';
        g.strokeStyle = 'rgba(0, 0, 0, 0.8)';
        [['700 28px', yearText(year), 26], ['11px', 'Datos: Cliopatria (Seshat), CC BY 4.0', 9]].forEach(function (line) {
            g.font = line[0] + ' "Helvetica Neue", Helvetica, Arial, sans-serif';
            g.lineWidth = 4;
            g.strokeText(line[1], 12, size.height - line[2]);
            g.fillText(line[1], 12, size.height - line[2]);
        });
        return g.getImageData(0, 0, size.width, size.height).data;
    }

    function pause() { return new Promise(function (done) { setTimeout(done, 0); }); }

    // Pixels that do not change from one frame to the next are left transparent, which makes the file much smaller.
    async function makeGif(options, progress) {
        var lib = await import('./vendor/gifenc.esm.js');
        var frames = Math.max(2, Math.round(options.seconds * FPS));
        var size = options.view === 'flat'
            ? { width: 800, height: Math.round(400 * (FLAT_TOP - FLAT_BOTTOM) / 180) } : { width: 480, height: 480 };
        var picture = document.createElement('canvas');
        picture.width = size.width;
        picture.height = size.height;
        var g = picture.getContext('2d', { willReadFrequently: true }), base = null;
        if (options.view === 'flat') {
            base = flatEarth(size.width);
            base.layer = document.createElement('canvas');
            base.layer.width = size.width;
            base.layer.height = size.width / 2;
        }
        var from = toBar(options.from), to = toBar(options.to), lon = view.lon;
        var frame = function (i) {
            setYear(toYear(from + (to - from) * i / (frames - 1)));
            settleAt = 0;
            if (options.view === 'spin') view.lon = lon - 360 * 2 * i / frames;
            return gifFrame(g, options.view, size, base);
        };
        // One palette for all, from a few frames along the way.
        var samples = [0, 0.3, 0.6, 0.8, 1].map(function (t) { return frame(Math.round(t * (frames - 1))).slice(); });
        var joined = new Uint8ClampedArray(samples.length * samples[0].length);
        samples.forEach(function (s, i) { joined.set(s, i * s.length); });
        var palette = lib.quantize(joined, 255);
        while (palette.length < 255) palette.push([0, 0, 0]);
        palette.push([0, 0, 0]);
        var gif = lib.GIFEncoder(), before = null;
        for (var i = 0; i < frames; i++) {
            var index = lib.applyPalette(frame(i), palette.slice(0, 255)), out = index;
            if (before) {
                out = new Uint8Array(index.length);
                for (var k = 0; k < index.length; k++) out[k] = index[k] === before[k] ? 255 : index[k];
            }
            gif.writeFrame(out, size.width, size.height, {
                palette: i ? undefined : palette, transparent: !!before, transparentIndex: 255, dispose: 1,
                delay: i === frames - 1 ? 2500 : 1000 / FPS
            });
            before = index;
            progress((i + 1) / frames);
            await pause();
        }
        gif.finish();
        return new Blob([gif.bytes()], { type: 'image/gif' });
    }

    var gifUrl = null;
    $('gifForm').addEventListener('submit', function (e) {
        e.preventDefault();
        if (busy) return;
        var status = $('gifStatus'), result = $('gifResult');
        var from = readYear($('gifFrom').value), to = readYear($('gifTo').value);
        if (from === null || to === null || from >= to) {
            status.textContent = 'Escribe dos años entre 3400 a. C. y 2024, primero el más antiguo.';
            return;
        }
        if (!records || !images.color || !images.color.naturalWidth || (!earth && $('gifView').value !== 'flat')) {
            status.textContent = 'El mapa todavía no está listo.';
            return;
        }
        stop();
        select(null);
        flight = null;
        busy = true;
        $('gifBtn').disabled = true;
        result.textContent = '';
        var kept = { year: year, lon: view.lon };
        makeGif({ view: $('gifView').value, from: from, to: to, seconds: Number($('gifTime').value) }, function (part) {
            status.textContent = 'Creando el GIF: ' + Math.round(part * 100) + ' %';
        }).then(function (blob) {
            if (gifUrl) URL.revokeObjectURL(gifUrl);
            gifUrl = URL.createObjectURL(blob);
            var image = el('img'), save = el('a', '', 'Descargar el GIF');
            image.src = save.href = gifUrl;
            image.alt = 'Evolución de los imperios de ' + yearText(from) + ' a ' + yearText(to);
            save.download = ('historia-' + yearText(from) + '-' + yearText(to)).replace(/[\s.]+/g, '') + '.gif';
            result.appendChild(image);
            result.appendChild(save);
            status.textContent = 'Listo: ' + (blob.size / 1e6).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' MB.';
        }).catch(function (error) {
            console.error(error);
            status.textContent = 'No se ha podido crear el GIF. Prueba con una duración menor.';
        }).then(function () {
            busy = false;
            $('gifBtn').disabled = false;
            view.lon = kept.lon;
            setYear(kept.year);
        });
    });

    // ---------- Loop ----------

    function resize() {
        if (busy) return;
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
        requestAnimationFrame(frame);
        var dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        if (busy) return;
        if (playing && records) {
            position = Math.min(1000, position + PLAY * Number($('speed').value) * dt);
            var y = toYear(position);
            if (y !== year) setYear(y, true);
            if (position >= 1000) stop();
        }
        if (flight) {
            var t = Math.min(1, Math.max(0, (now - flight.start) / flight.time)), k = t * t * (3 - 2 * t);
            ['lon', 'lat', 'zoom'].forEach(function (key) {
                view[key] = flight.from[key] + (flight.to[key] - flight.from[key]) * k;
            });
            if (t === 1) flight = null;
            dirty = true;
        } else if (spinning && selected === null && !drag && !inside) {
            view.lon -= SPIN * dt / view.zoom;
            dirty = true;
        }
        if (settleAt && !playing && now > settleAt && records) settle();
        if (dirty && W) {
            dirty = false;
            setView();
            draw(playing || settleAt > 0);
        }
    }

    var earth = makeEarth();
    if (!earth) {
        message.textContent = 'Tu navegador no puede dibujar el globo 3D (necesita WebGL 2). La lista y el GIF del mapa plano sí funcionan.';
        loadImage('color', 'images/earth-color.jpg', function () {});
    }
    var asked = readYear(decodeURIComponent(location.hash.slice(1)));
    setYear(asked === null ? year : asked);
    new ResizeObserver(resize).observe(canvas);
    resize();
    requestAnimationFrame(frame);
    fetch('data/historia.json').then(function (answer) {
        if (!answer.ok) throw new Error(answer.status);
        return answer.json();
    }).then(function (data) {
        prepare(data);
        setYear(year);
    }).catch(function (error) {
        console.error(error);
        message.hidden = false;
        message.textContent = 'No se han podido cargar los datos. Recarga la página.';
    });
})();
