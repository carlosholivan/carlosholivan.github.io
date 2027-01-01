/* Plays the stories told with maps on historia-mapa.html. The list is in js/historia-mapa-indice.js and each story
   in js/historia-mapa-<id>.js: scenes made of beats, drawn on relief maps (images/historia, made by
   .github/historia/relieve.py) with the borders of each year from data/mapa-<id>.json (made by .github/historia/mapa.py).

   A story: { title, lead, maps: names of the relief maps, the widest first, towns, field or fields, scenes }.
   What a scene can have is explained at the top of js/historia-mapa-espana.js, and also:
   polities: { name in the border data: '#colour' }: the label and its place come from the data;
   areas: [{ label, color, names: [[lon, lat]], at: [[lon, lat, radius in km, from, to]], grow: years }]: places where a
       people, crop or belief is known to have been, as spots that grow and join. For what never had drawn borders. With sea: true on the scene the spots also cover the sea. */
(function () {
    'use strict';

    var STORIES = window.RELATOS = window.RELATOS || {}, LIST = window.RELATOS_INDICE, STORY = null, SCENES = [];
    var RAD = Math.PI / 180, FADE = 500;
    // Base images: file, west, south, east, north. Each one goes on top of the wider ones before it.
    var MAPS = window.RELATOS_MAPAS, BASES = [];
    var FONT = '"Helvetica Neue", Helvetica, Arial, sans-serif', SERIF = 'Georgia, "Times New Roman", serif';

    function $(id) { return document.getElementById(id); }
    function el(tag, className, text) {
        var node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }
    var canvas = $('mapCanvas'), ctx = canvas.getContext('2d');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var W = 0, H = 0, K = 1;

    // ---------- Projection: Web Mercator, x and y in degrees at the equator ----------

    function my(lat) { return Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD; }
    var cam = { x: 0, y: 0, k: 1 };         // centre and pixels per degree
    function sx(lon) { return W / 2 + (lon - cam.x) * cam.k; }
    function sy(lat) { return H / 2 - (my(lat) - cam.y) * cam.k; }
    function fit(box) {
        var y0 = my(box[1]), y1 = my(box[3]);
        return { x: (box[0] + box[2]) / 2, y: (y0 + y1) / 2, k: Math.min(W / (box[2] - box[0]), H / (y1 - y0)) };
    }
    // Keeps the view inside the pictures.
    function inside(c, base) {
        var y0 = my(base[2]), y1 = my(base[4]), whole = base[0] === 'mundo';
        c.k = Math.max(c.k, H / (y1 - y0), whole ? 0 : W / (base[3] - base[1]));
        c.y = Math.max(y0 + H / 2 / c.k, Math.min(y1 - H / 2 / c.k, c.y));
        if (!whole) c.x = Math.max(base[1] + W / 2 / c.k, Math.min(base[3] - W / 2 / c.k, c.x));
        return c;
    }

    // ---------- Data ----------

    var pictures = {}, shapes = null;
    function picture(name) {
        if (!pictures[name]) {
            var image = pictures[name] = new Image();
            image.onload = function () { dirty = true; };
            image.src = 'images/historia/' + name + '.jpg';
        }
        return pictures[name];
    }
    // Rings of steps to a path in degrees (longitude, Mercator latitude).
    function toPath(rings, k, open) {
        var path = new Path2D();
        rings.forEach(function (steps) {
            var x = 0, y = 0;
            for (var i = 0; i < steps.length; i += 2) {
                x += steps[i]; y += steps[i + 1];
                path[i ? 'lineTo' : 'moveTo'](x / k, my(y / k));
            }
            if (!open) path.closePath();
        });
        return path;
    }
    function borders(list, k) {
        return (list || []).map(function (b) { return { name: b[0], from: b[1], to: b[2], path: toPath(b[3], k), at: b[4], label: b[5] }; });
    }
    var worldLand = null;
    function prepare(data) {
        shapes = {
            west: toPath(data.west, 1000), world: worldLand, rivers: toPath(data.rivers, 1000, true),
            borders: borders(data.borders, 200), empire: borders(data.empire, 50)
        };
    }

    // ---------- The areas of languages: known places, and the space between them filled in ----------

    var field = null;
    // A scene uses the story's only field (field: true) or one of several (field: 'name' in fields).
    function fieldOf(scene) { return scene.field === true ? STORY.field : STORY.fields[scene.field]; }
    function buildField(f) {
        var box = f.box, w = f.wide || 210, west = box[0], east = box[2], south = my(box[1]), north = my(box[3]), reach = f.reach || 1.5;
        var h = Math.round(w * (north - south) / (east - west)), cells = w * h, near = Math.min(7, f.places.length);
        field = f.built = { w: w, h: h, west: west, east: east, south: south, north: north, key: '', near: near,
            who: new Uint16Array(cells * near), share: new Float32Array(cells * near), known: new Float32Array(cells), picture: document.createElement('canvas') };
        field.picture.width = w;
        field.picture.height = h;
        var px = f.places.map(function (p) { return [p[0], my(p[1])]; }), soft = 0.02 * Math.pow(reach / 1.5, 2);
        for (var c = 0; c < cells; c++) {
            var x = west + (c % w + 0.5) / w * (east - west), y = north - (Math.floor(c / w) + 0.5) / h * (north - south);
            var best = [];
            for (var i = 0; i < px.length; i++) {
                var d = (px[i][0] - x) * (px[i][0] - x) + (px[i][1] - y) * (px[i][1] - y), at = best.length;
                if (at === near && d >= best[near - 1][0]) continue;
                while (at && best[at - 1][0] > d) at--;
                best.splice(at, 0, [d, i]);
                if (best.length > near) best.pop();
            }
            // Nothing is painted far from every place.
            field.known[c] = f.skip && f.skip(x, y, my) ? 0 : Math.max(0, Math.min(1, (reach - Math.sqrt(best[0][0])) / reach * 2.1));
            // It fades towards the sides of its box.
            if (f.fade) field.known[c] *= Math.min(1, Math.min(x - west, east - x, y - south, north - y) / f.fade);
            var sum = 0;
            best.forEach(function (b) { sum += b[2] = 1 / Math.pow(b[0] + soft, 2.2); });
            best.forEach(function (b, n) { field.who[c * near + n] = b[1]; field.share[c * near + n] = b[2] / sum; });
        }
    }
    // The language of a place at a time: [the one before, the new one, how far the change has gone].
    function spoken(place, y, span) {
        var line = place[2];
        for (var i = line.length - 1; i > 0; i--) {
            if (y >= line[i][0] - span) return [line[i - 1][1], line[i][1], Math.min(1, (y - line[i][0] + span) / (2 * span))];
        }
        return [line[0][1], line[0][1], 1];
    }
    function paintField(f, y) {
        var step = Math.round(y / (f.span / 11)), ids = Object.keys(f.kinds);
        if (f.built) field = f.built; else buildField(f);
        if (field.key === step) return;
        field.key = step;
        var colors = ids.map(function (id) { var c = f.kinds[id][1]; return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); });
        var now = f.places.map(function (p) { var s = spoken(p, y, f.span); return [ids.indexOf(s[0]), ids.indexOf(s[1]), s[2]]; });
        var g = field.picture.getContext('2d'), image = g.createImageData(field.w, field.h), n = field.near, sums = new Float32Array(ids.length);
        for (var c = 0; c < field.w * field.h; c++) {
            sums.fill(0);
            for (var i = c * n; i < c * n + n; i++) {
                var p = now[field.who[i]], s = field.share[i];
                sums[p[0]] += s * (1 - p[2]);
                sums[p[1]] += s * p[2];
            }
            var a = 0, b = -1;
            for (var j = 1; j < sums.length; j++) {
                if (sums[j] > sums[a]) { b = a; a = j; } else if (b < 0 || sums[j] > sums[b]) b = j;
            }
            var col = colors[a], sure = Math.min(1, (sums[a] - sums[b]) * 2.6);
            image.data[c * 4] = col[0]; image.data[c * 4 + 1] = col[1]; image.data[c * 4 + 2] = col[2];
            image.data[c * 4 + 3] = (45 + 135 * sure) * field.known[c];        // paler where two languages meet
        }
        g.putImageData(image, 0, 0);
    }

    // ---------- Drawing ----------

    function mapSpace(g, shift) { g.setTransform(K * cam.k, 0, 0, -K * cam.k, K * (W / 2 - (cam.x - (shift || 0)) * cam.k), K * (H / 2 + cam.y * cam.k)); }
    function screenSpace(g) { g.setTransform(K, 0, 0, K, 0, 0); }

    function drawBase(scene) {
        var last = scene.world ? 1 : BASES.length;
        for (var i = scene.world ? 0 : 1; i < last; i++) {
            var b = BASES[i], image = picture(b[0]);
            if (!image.complete || !image.naturalWidth) continue;
            (scene.world ? [-360, 0, 360] : [0]).forEach(function (shift) {
                var x = sx(b[1] + shift), w = (b[3] - b[1]) * cam.k;
                if (x < W && x + w > 0) ctx.drawImage(image, x, sy(b[4]), w + 0.5, sy(b[2]) - sy(b[4]));
            });
        }
    }

    var sheet = document.createElement('canvas'), old = document.createElement('canvas'), sheetKey = '', changed = -1e9;
    // Borders of the year. When they change, the new ones fade in over the old ones.
    function drawBorders(scene, y, now) {
        var kinds = scene.polities, year = Math.floor(y);
        var alive = shapes[scene.world ? 'empire' : 'borders'].filter(function (b) { return b.from <= year && year <= b.to && kinds[b.name] && y >= (kinds[b.name][3] || -Infinity) && y < (kinds[b.name][4] || Infinity); });
        var key = index + '|' + alive.map(function (b) { return b.name + b.from; }).join() + '|' + [cam.x.toFixed(3), cam.y.toFixed(3), cam.k.toFixed(2), W].join();
        if (key !== sheetKey) {
            var same = sheetKey.split('|')[2] === key.split('|')[2] && sheetKey.split('|')[0] === key.split('|')[0];
            var t = sheet; sheet = old; old = t;
            changed = same ? now : -1e9;
            sheetKey = key;
            sheet.width = canvas.width; sheet.height = canvas.height;
            var g = sheet.getContext('2d');
            (scene.world ? [-360, 0, 360] : [0]).forEach(function (shift) {
                g.save();
                mapSpace(g, shift);
                g.clip(shapes[scene.world ? 'world' : 'west'], 'evenodd');
                g.lineJoin = 'round';
                alive.forEach(function (b) {
                    g.fillStyle = g.strokeStyle = kinds[b.name][1];
                    g.globalAlpha = 0.5;
                    g.fill(b.path, 'evenodd');
                });
                alive.forEach(function (b) {
                    // The band along the inside of the border, as in a school atlas.
                    g.save();
                    g.clip(b.path, 'evenodd');
                    g.globalAlpha = 0.75;
                    g.lineWidth = 7 / cam.k;
                    g.strokeStyle = kinds[b.name][1];
                    g.stroke(b.path);
                    g.globalAlpha = 0.9;
                    g.lineWidth = 1.6 / cam.k;
                    g.strokeStyle = '#3a2a1c';
                    g.stroke(b.path);
                    g.restore();
                });
                g.restore();
            });
        }
        var mix = Math.min(1, (now - changed) / FADE);
        screenSpace(ctx);
        if (mix < 1) { ctx.globalAlpha = 1 - mix; ctx.drawImage(old, 0, 0, W, H); dirty = true; }
        ctx.globalAlpha = mix;
        ctx.drawImage(sheet, 0, 0, W, H);
        ctx.globalAlpha = 1;
        return alive;
    }

    function drawField(f, y) {
        paintField(f, y);
        ctx.save();
        mapSpace(ctx);
        ctx.clip(shapes.west, 'evenodd');
        screenSpace(ctx);
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(field.picture, sx(field.west), H / 2 - (field.north - cam.y) * cam.k, (field.east - field.west) * cam.k, (field.north - field.south) * cam.k);
        ctx.restore();
    }

    // Spots that grow from their year and join. They are drawn small and enlarged, which leaves a soft edge.
    var spots = document.createElement('canvas'), landed = document.createElement('canvas');
    function drawAreas(scene, y) {
        var shrink = 7, w = Math.ceil(W / shrink), h = Math.ceil(H / shrink), shifts = scene.world ? [-360, 0, 360] : [0];
        landed.width = canvas.width; landed.height = canvas.height;
        var g = landed.getContext('2d');
        scene.areas.forEach(function (a) {
            spots.width = w; spots.height = h;
            var s = spots.getContext('2d'), some = false, grow = a.grow || 100;
            a.at.forEach(function (p) {
                var until = p[4] === undefined ? Infinity : p[4];
                if (y < p[3] || y > until + grow) return;
                var size = Math.min(1, (y - p[3]) / grow + 0.02) * (y > until ? 1 - (y - until) / grow : 1), r = p[2] / 111.3 / Math.cos(p[1] * RAD) * cam.k * Math.sqrt(size) / shrink;
                shifts.forEach(function (shift) {
                    var x = sx(p[0] + shift) / shrink, yy = sy(p[1]) / shrink;
                    if (x < -r || x > w + r || yy < -r || yy > h + r) return;
                    some = true;
                    var glow = s.createRadialGradient(x, yy, 0, x, yy, r * 1.15);
                    glow.addColorStop(0, a.color);
                    glow.addColorStop(0.62, a.color);
                    glow.addColorStop(1, a.color + '00');
                    s.fillStyle = glow;
                    s.beginPath();
                    s.arc(x, yy, r * 1.15, 0, 7);
                    s.fill();
                });
            });
            if (!some) return;
            screenSpace(g);
            g.globalAlpha = 0.62;
            g.imageSmoothingQuality = 'high';
            g.drawImage(spots, 0, 0, w * shrink, h * shrink);
        });
        screenSpace(ctx);
        if (scene.sea) { ctx.drawImage(landed, 0, 0, W, H); return; }
        shifts.forEach(function (shift) {
            ctx.save();
            mapSpace(ctx, shift);
            ctx.clip(shapes[scene.world ? 'world' : 'west'], 'evenodd');
            screenSpace(ctx);
            ctx.drawImage(landed, 0, 0, W, H);
            ctx.restore();
        });
    }
    function areaNames(scene, y, small) {
        scene.areas.forEach(function (a) {
            var grow = a.grow || 100;
            (a.names || []).forEach(function (n) {
                var from = n[2] === undefined ? a.at[0][3] + grow * 0.4 : n[2];
                if (y >= from && y <= (n[3] === undefined ? Infinity : n[3])) write(n[4] || a.label, sx(n[0]), sy(n[1]), { size: small ? 12 : 16, serif: true, style: 'italic', weight: 700, fixed: true });
            });
        });
    }

    function drawRivers() {
        ctx.save();
        mapSpace(ctx);
        ctx.lineCap = ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(66, 104, 130, 0.8)';
        ctx.lineWidth = 1.3 / cam.k;
        ctx.stroke(shapes.rivers);
        ctx.restore();
    }

    // A smooth line through dated places: points [x, y, year] on the map, about 14 between two places.
    function route(move) {
        if (move.line) return move.line;
        var p = move.path.map(function (q) { return [q[0], my(q[1]), q[2]]; }), out = [];
        for (var i = 0; i < p.length - 1; i++) {
            var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], d = p[i + 2] || c;
            for (var s = 0; s < 14; s++) {
                var t = s / 14, t2 = t * t, t3 = t2 * t, at = [0, 1].map(function (k) {
                    return b[k] + 0.35 * (t3 - 2 * t2 + t) * (c[k] - a[k]) + 0.35 * (t3 - t2) * (d[k] - b[k]) + (3 * t2 - 2 * t3) * (c[k] - b[k]);
                });
                out.push([at[0], at[1], b[2] + (c[2] - b[2]) * t]);
            }
        }
        out.push(p[p.length - 1]);
        return move.line = out;
    }
    function px(p) { return [W / 2 + (p[0] - cam.x) * cam.k, H / 2 - (p[1] - cam.y) * cam.k]; }

    function strokeRoute(points, color, width, dash, alpha) {
        ctx.beginPath();
        points.forEach(function (p, i) { var q = px(p); ctx[i ? 'lineTo' : 'moveTo'](q[0], q[1]); });
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.setLineDash(dash || []);
        ctx.globalAlpha = alpha * 0.85;
        ctx.lineWidth = width + 3;
        ctx.strokeStyle = '#fff8e8';
        ctx.stroke();
        ctx.globalAlpha = alpha;
        ctx.lineWidth = width;
        ctx.strokeStyle = color;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
    }

    // Small drawings, 24 units wide, in white on a disc.
    var ICONS = {
        barco: 'M3 15h18l-3 5H6zM11 3v11H4zM13 5v9h7z',
        ejercito: 'M12 2l8 3v6c0 5-3.4 9-8 11-4.600-2-8-6-8-11V5zM11 5.500L7 7v4c0 3 1.500 5.600 4 7.300z',
        gente: 'M8 4a2.600 2.600 0 110 5.200A2.600 2.600 0 018 4zM16 4a2.600 2.600 0 110 5.200A2.600 2.600 0 0116 4zM3 19c0-5 2-8.500 5-8.500s4 2 4 4c0-2 1-4 4-4s5 3.500 5 8.500z',
        plata: 'M12 3a9 9 0 110 18 9 9 0 010-18zM12 6.500a5.500 5.500 0 100 11 5.500 5.500 0 000-11z'
    }, iconPaths = {};
    function disc(x, y, icon, color, size) {
        ctx.beginPath();
        ctx.arc(x, y, size, 0, 7);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fff8e8';
        ctx.stroke();
        var path = iconPaths[icon] || (iconPaths[icon] = new Path2D(ICONS[icon]));
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(size / 17, size / 17);
        ctx.translate(-12, -12);
        ctx.fillStyle = '#fff8e8';
        ctx.fill(path, 'evenodd');
        ctx.restore();
    }

    var labels = [];        // boxes already used on this frame
    function write(text, x, y, o) {
        var size = o.size || 13, lines = String(text).split('\n');
        ctx.font = (o.style ? o.style + ' ' : '') + (o.weight || 600) + ' ' + size + 'px ' + (o.serif ? SERIF : FONT);
        var w = Math.max.apply(null, lines.map(function (l) { return ctx.measureText(l).width; })), h = size * 1.15 * lines.length;
        var d = o.gap || 10, places = o.fixed ? [[-w / 2, -h / 2], [-w / 2, -h / 2 - 13], [-w / 2, -h / 2 + 13], [-w / 2 - 22, -h / 2], [-w / 2 + 22, -h / 2]] : [[d, -h / 2], [-w - d, -h / 2], [-w / 2, -h - d + 1], [-w / 2, d - 1], [d - 1, 6], [d - 1, -h - 5], [-w - d, 6], [-w - d, -h - 5]], box = null;
        places.some(function (p) {
            var b = [x + p[0] - 2, y + p[1] - 1, x + p[0] + w + 2, y + p[1] + h + 1];
            if (b[0] < 3 || b[2] > W - 3 || b[1] < 3 || b[3] > H - 3) return false;
            if (labels.some(function (c) { return b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]; })) return false;
            return box = b;
        });
        if (!box) return false;
        labels.push(box);
        ctx.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineJoin = 'round';
        lines.forEach(function (l, i) {
            var cx = (box[0] + box[2]) / 2, cy = box[1] + 1 + size * 1.15 * (i + 0.5);
            ctx.lineWidth = o.halo || 3.5;
            ctx.strokeStyle = o.back || 'rgba(255, 250, 236, 0.92)';
            ctx.strokeText(l, cx, cy);
            ctx.fillStyle = o.color || '#2a1d12';
            ctx.fillText(l, cx, cy);
        });
        ctx.globalAlpha = 1;
        return true;
    }

    function drawMoves(scene, y, now) {
        var heads = [];
        scene.moves.forEach(function (m) {
            var line = route(m), from = line[0][2], to = line[line.length - 1][2], until = m.until || Infinity;
            if (y < from || y > until) return;
            var alpha = y > to ? Math.max(0.55, 1 - (y - to) / 40) : 1, seen = line.filter(function (p) { return p[2] <= y; });
            var next = line[seen.length], head = seen[seen.length - 1];
            if (next) {
                var t = (y - head[2]) / (next[2] - head[2]);
                head = [head[0] + (next[0] - head[0]) * t, head[1] + (next[1] - head[1]) * t];
                seen.push(head);
            }
            var width = (m.width || 3) * (W < 520 ? 0.8 : 1);
            if (seen.length > 1) strokeRoute(seen, m.color, width, m.rough ? [width * 2.4, width * 2] : null, alpha);
            // People and goods that keep going along the way: dots that run on it.
            if (m.flow && seen.length > 2) {
                for (var i = 0; i < 6; i++) {
                    var at = ((calm.matches ? 0 : now / 3200) + i / 6) % 1 * (seen.length - 1), n = Math.floor(at), a = seen[n], b = seen[Math.min(n + 1, seen.length - 1)];
                    var q = px([a[0] + (b[0] - a[0]) * (at - n), a[1] + (b[1] - a[1]) * (at - n)]);
                    ctx.beginPath();
                    ctx.arc(q[0], q[1], width * 0.75 + 0.8, 0, 7);
                    ctx.fillStyle = '#fff8e8';
                    ctx.fill();
                }
                if (!calm.matches) dirty = true;
            }
            heads.push([m, px(head), alpha]);
        });
        return heads;
    }

    function townAt(town, y) {
        var found = null;
        town[2].forEach(function (t) { if (t[0] <= y) found = t; });
        return found && found[2] ? found : null;
    }
    function drawTown(x, y, size) {
        ctx.beginPath();
        ctx.arc(x, y, size + 1.6, 0, 7);
        ctx.fillStyle = size > 4 ? '#8c2f1b' : '#4a3524';
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#fff8e8';
        ctx.fill();
        ctx.stroke();
        if (size > 4) { ctx.beginPath(); ctx.arc(x, y, 2, 0, 7); ctx.fillStyle = '#fff8e8'; ctx.fill(); }
    }

    function drawEvent(e, y) {
        var x = sx(e.at[0]), yy = sy(e.at[1]), age = y - e.year, big = Math.max(0, 1 - age / (e.pulse || 1));
        if (big > 0 && !calm.matches) {
            ctx.beginPath();
            ctx.arc(x, yy, 9 + 26 * (1 - big), 0, 7);
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(178, 34, 20, ' + big.toFixed(2) + ')';
            ctx.stroke();
        }
        if (e.kind === 'batalla') {
            ctx.lineCap = 'round';
            [['#fff8e8', 6], ['#b22214', 3]].forEach(function (c) {
                ctx.strokeStyle = c[0]; ctx.lineWidth = c[1];
                ctx.beginPath();
                ctx.moveTo(x - 6, yy - 6); ctx.lineTo(x + 6, yy + 6); ctx.moveTo(x + 6, yy - 6); ctx.lineTo(x - 6, yy + 6);
                ctx.stroke();
            });
        } else {
            ctx.save();
            ctx.translate(x, yy);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = '#1f5f73';
            ctx.strokeStyle = '#fff8e8';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.rect(-5, -5, 10, 10);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        labels.push([x - 7, yy - 7, x + 7, yy + 7]);
        return function () { write(e.text, x, yy, { size: 13, weight: 700, color: e.kind === 'batalla' ? '#8e1a0f' : '#123f4e' }); };
    }

    // The door to a city in 3D, under its place on the map.
    var pins = [];
    function placePins() {
        pins.forEach(function (p, n) {
            var x = sx(p[1][0]), y = sy(p[1][1]), w = p[0].offsetWidth || 62, out = x < 4 || x > W - 4 || y < 50 || y > H - 20;
            x = Math.max(6, Math.min(W - w - 6, x - w / 2));
            y = y + 13 > H - 90 ? y - 49 : y + 13;
            // Two cities very near one another: the second goes above.
            pins.slice(0, n).forEach(function (q) { if (!q[2] && Math.abs(q[3] - x) < w && Math.abs(q[4] - y) < 38) y = q[4] - 62; });
            p[2] = out;
            p[3] = x;
            p[4] = y;
            p[0].hidden = out;
            p[0].style.transform = 'translate(' + x + 'px,' + y + 'px)';
        });
    }
    function draw(now) {
        var scene = SCENES[index], y = yearAt(clock), small = W < 520;
        moveCamera(scene);
        screenSpace(ctx);
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = '#5a7f94';
        ctx.fillRect(0, 0, W, H);
        ctx.imageSmoothingQuality = 'high';
        drawBase(scene);
        labels = [];
        placePins();
        if (!shapes) return;
        if (scene.field) drawField(fieldOf(scene), y);
        if (scene.areas) drawAreas(scene, y);
        var alive = scene.polities ? drawBorders(scene, y, now) : [];
        if (!scene.world) drawRivers();
        (scene.roads || []).forEach(function (r) { strokeRoute(cutAt(route(r), y), r.color || '#7a3b16', small ? 1.6 : 2.2, r.rough ? [7, 4] : null, 0.95); });
        var heads = drawMoves(scene, y, now);
        heads.forEach(function (h) { disc(h[1][0], h[1][1], h[0].icon, h[0].color, small ? 10 : 13); labels.push([h[1][0] - 14, h[1][1] - 14, h[1][0] + 14, h[1][1] + 14]); });
        var writes = scene.events.filter(function (e) { return e.year <= y && y <= (e.until || Infinity); }).map(function (e) { return drawEvent(e, y); });

        // Names must not cover the towns.
        var towns = STORY.towns.map(function (t) { return [t, townAt(t, y)]; })
            .filter(function (t) { return t[1] && (!scene.towns || scene.towns.indexOf(t[0][3]) >= 0); })
            .sort(function (a, b) { return b[1][2] - a[1][2]; });
        towns.forEach(function (t) { var x = sx(t[0][0]), yy = sy(t[0][1]), r = 2 + t[1][2]; labels.push([x - r, yy - r, x + r, yy + r]); });
        writes.reverse().forEach(function (w) { w(); });
        heads.slice().reverse().forEach(function (h) { if (h[0].label) write(h[0].label, h[1][0], h[1][1], { gap: small ? 17 : 19, size: small ? 12 : 14, weight: 700, color: h[0].color, alpha: Math.max(0.8, h[2]) }); });

        if (scene.field) {
            var f = fieldOf(scene);
            Object.keys(f.kinds).forEach(function (id) {
                var k = f.kinds[id];
                (k[2] || []).some(function (at) {
                    if (at[2] !== undefined && (y < at[2] || y > at[3])) return false;
                    return kindAt(f, at[0], at[1]) === id && write(k[0], sx(at[0]), sy(at[1]), { size: small ? 12 : 16, serif: true, style: 'italic', weight: 700, fixed: true, color: k[3] || '#2a1d12' });
                });
            });
        }
        var named = {};
        alive.forEach(function (b) {
            var k = scene.polities[b.name], own = k[2] && k[2].length ? k[2] : b.at ? [b.at] : [];
            if (!k[0] || named[k[0]]) return;
            own.some(function (at) {
                if (at[2] !== undefined && (y < at[2] || y >= at[3])) return false;
                mapSpace(ctx, 0);
                var hit = ctx.isPointInPath(b.path, K * sx(at[0]), K * sy(at[1]), 'evenodd');
                screenSpace(ctx);
                return hit && (named[k[0]] = write(k[0], sx(at[0]), sy(at[1]), { size: small ? 12 : 16, serif: true, weight: 700, fixed: true }));
            });
        });
        if (scene.areas) areaNames(scene, y, small);
        (scene.names || []).forEach(function (n) {
            if (y < n[3] || y > n[4]) return;
            write(n[2], sx(n[0]), sy(n[1]), { size: small ? 11 : 14, serif: true, style: 'italic', weight: 600, fixed: true });
        });
        // Towns, the largest first.
        towns.forEach(function (t) {
                var x = sx(t[0][0]), yy = sy(t[0][1]), size = t[1][2];
                if (x < -9 || x > W + 9 || yy < -9 || yy > H + 9) return;
                drawTown(x, yy, 1 + size * 1.15);
                write(t[1][1], x, yy, { size: (small ? 10 : 11) + size * 0.8, weight: size > 3 ? 700 : 600 });
            });
        (scene.dots || []).forEach(function (d) {
            if (y < d.from) return;
            d.at.forEach(function (p) {
                var x = sx(p[0]), yy = sy(p[1]);
                ctx.beginPath();
                ctx.arc(x, yy, small ? 3.2 : 4.5, 0, 7);
                ctx.fillStyle = d.color;
                ctx.strokeStyle = '#fff8e8';
                ctx.lineWidth = 1.4;
                ctx.fill();
                ctx.stroke();
                write(p[2], x, yy, { size: small ? 10 : 12, color: d.color });
            });
        });
    }
    function cutAt(line, y) { return line.filter(function (p) { return p[2] <= y; }); }
    function kindAt(f, lon, lat) {
        if (lon < field.west || lon > field.east || my(lat) < field.south || my(lat) > field.north) return null;
        var c = Math.floor((lon - field.west) / (field.east - field.west) * field.w), r = Math.floor((field.north - my(lat)) / (field.north - field.south) * field.h);
        var sums = {}, y = yearAt(clock), best = null, i = (r * field.w + c) * field.near;
        for (var n = 0; n < field.near; n++) {
            var s = spoken(f.places[field.who[i + n]], y, f.span);
            sums[s[0]] = (sums[s[0]] || 0) + field.share[i + n] * (1 - s[2]);
            sums[s[1]] = (sums[s[1]] || 0) + field.share[i + n] * s[2];
        }
        Object.keys(sums).forEach(function (id) { if (!best || sums[id] > sums[best]) best = id; });
        return best;
    }

    // ---------- Time: a scene is a list of beats { from, to, seconds, text, box } ----------

    var index = 0, clock = 0, playing = false, rate = 1, dirty = true, before = 0, spoke = -1;
    function beatAt(t) {
        var beats = SCENES[index].beats, i = beats.length - 1;
        while (i > 0 && beats[i].at > t + 1e-6) i--;
        return i;
    }
    // The year moves during the first part of a beat and then waits, so that there is time to read.
    function yearAt(t) {
        var b = SCENES[index].beats[beatAt(t)], u = Math.min(1, (t - b.at) / (b.seconds * 0.78));
        return b.from + (b.to - b.from) * u;
    }
    var bars = [];          // one bar for each map of the story, at the top of the map
    var MAIN = null;        // the widest map of the story
    function moveCamera(scene) {
        var i = beatAt(clock), beats = scene.beats, box = null, last = null, base = scene.world ? BASES[0] : MAIN;
        for (var j = i; j >= 0 && !box; j--) box = beats[j].box && (j === i) ? beats[j].box : j < i && beats[j].box ? beats[j].box : null;
        for (j = i - 1; j >= 0 && !last; j--) last = beats[j].box || null;
        var to = inside(fit(box), base);
        if (beats[i].box && last && !calm.matches) {
            var u = Math.min(1, (clock - beats[i].at) / 1.8), a = inside(fit(last), base);
            u = u * u * (3 - 2 * u);
            to = inside({ x: a.x + (to.x - a.x) * u, y: a.y + (to.y - a.y) * u, k: a.k * Math.pow(to.k / a.k, u) }, base);
        }
        cam = to;
    }
    var MONTHS = 'ene feb mar abr may jun jul ago sep oct nov dic'.split(' ');
    function yearText(y) {
        var b = SCENES[index].beats[beatAt(clock)];
        if (y > 1400 && b.to - b.from <= 1) return MONTHS[Math.floor((y - Math.floor(y)) * 12)] + '\u00a0' + Math.floor(y);
        y = Math.floor(y);
        if (y === 0) y = 1;
        if (y < -9999) return 'hace ' + String(Math.round((2000 - y) / 1000)) + '.000 años';
        return (y < 0 ? -y + ' a. C.' : y < 1000 ? y + ' d. C.' : String(y)).replace(/ /g, '\u00a0');
    }

    function tellBeat() {
        var i = beatAt(clock), s = SCENES[index];
        $('year').textContent = yearText(yearAt(clock));
        $('scrub').value = clock / s.seconds * 1000;
        $('scrub').style.setProperty('--done', clock / s.seconds * 100 + '%');
        if (bars[index]) bars[index].style.width = clock / s.seconds * 100 + '%';
        $('scrub').setAttribute('aria-valuetext', yearText(yearAt(clock)));
        if (spoke === index * 100 + i) return;
        spoke = index * 100 + i;
        $('caption').textContent = s.beats[i].text;
        $('step').textContent = (i + 1) + ' de ' + s.beats.length;
    }
    function frame(now) {
        requestAnimationFrame(frame);
        var dt = Math.min(0.1, (now - before) / 1000);
        before = now;
        if (playing && shapes) {
            clock += dt * rate;
            dirty = true;
            if (clock >= SCENES[index].seconds) {
                clock = SCENES[index].seconds - 1e-3;
                if (index < SCENES.length - 1) { openScene(index + 1); } else play(false);
            }
            tellBeat();
        }
        if (dirty && W && STORY) { dirty = false; draw(now); }
    }
    function play(on) {
        playing = on;
        $('playBtn').classList.toggle('on', on);
        $('playBtn').setAttribute('aria-label', on ? 'Pausar' : 'Reproducir');
    }
    function seek(t) { clock = Math.max(0, Math.min(SCENES[index].seconds - 1e-3, t)); dirty = true; tellBeat(); }
    // Stops at the end of a beat, where everything it tells is already drawn.
    function step(by) {
        play(false);
        var i = beatAt(clock) + by, s = SCENES[index];
        if (i >= s.beats.length) { if (index < SCENES.length - 1) { openScene(index + 1); seek(SCENES[index].beats[0].seconds * 0.8); } return; }
        if (i < 0) { if (index) { openScene(index - 1); seek(1e9); } return; }
        seek(s.beats[i].at + s.beats[i].seconds * 0.8);
    }
    function openScene(i, quiet) {
        index = i;
        clock = 0;
        spoke = -1;
        var s = SCENES[i];
        $('sceneTitle').textContent = s.title;
        document.querySelectorAll('#scenes button').forEach(function (b, n) {
            b.setAttribute('aria-pressed', String(n === i));
            if (n === i) b.parentNode.parentNode.scrollTo({ left: b.offsetLeft - 60, behavior: calm.matches ? 'auto' : 'smooth' });
        });
        bars.forEach(function (b, n) { b.style.width = n < i ? '100%' : '0%'; });
        var key = $('key');
        key.textContent = '';
        s.key.forEach(function (k) {
            var item = el('li'), mark = el('span', 'mark ' + k[0]);
            if (k[1]) mark.style.setProperty('--ink', k[1]);
            item.appendChild(mark);
            item.appendChild(document.createTextNode(k[2]));
            key.appendChild(item);
        });
        $('sure').textContent = s.sure;
        var cited = $('cited');
        cited.textContent = 'Fuentes (en inglés): ';
        s.sources.forEach(function (page, n) {
            var a = el('a', '', page);
            a.href = 'https://en.wikipedia.org/wiki/' + encodeURIComponent(page.replace(/ /g, '_'));
            a.target = '_blank';
            a.rel = 'noopener';
            if (n) cited.appendChild(document.createTextNode(' · '));
            cited.appendChild(a);
        });
        (s.world ? ['mundo'] : STORY.maps).forEach(picture);
        if (SCENES[i + 1] && SCENES[i + 1].world) picture('mundo');
        pins = window.CIUDADES_EN(STORY.id, i).map(function (c) {
            var a = el('a', '', '3D');
            a.href = 'historia-ciudades.html#' + c.id;
            a.insertBefore(window.HistoriaApp.icon('city'), a.firstChild);
            a.setAttribute('aria-label', 'Entrar en ' + c.nombre + ' en 3D');
            return [a, c.ll];
        });
        $('cityPins').textContent = '';
        pins.forEach(function (p) { $('cityPins').appendChild(p[0]); });
        if (!quiet) history.replaceState(null, '', '#' + STORY.id + '-' + (i + 1));
        dirty = true;
        tellBeat();
        tell('escena', i);
    }
    // js/historia-lectura.js writes the text and the people under the map and listens to these.
    function tell(what, detail) { document.dispatchEvent(new CustomEvent(what, { detail: detail })); }
    // Shows a moment of a story, paused: { id, scene, year }.
    function show(at) {
        function there() {
            openScene(at.scene);
            play(false);
            var beats = SCENES[at.scene].beats, b = beats.filter(function (b) { return at.year <= b.to; })[0] || beats[beats.length - 1];
            var u = Math.max(0, Math.min(1, (at.year - b.from) / (b.to - b.from)));
            seek(b.at + Math.max(0.05, u) * b.seconds * 0.78);
        }
        if (STORY && STORY.id === at.id && shapes) there(); else openStory(at.id, at.scene, false).then(there);
        if (window.HistoriaApp.view() !== 'mapa') history.pushState(null, '', '#' + at.id + '-' + (at.scene + 1));
        window.HistoriaApp.show('mapa', true);
    }
    window.mostrarEnMapa = show;

    function resize() {
        var r = canvas.getBoundingClientRect();
        W = r.width; H = r.height; K = Math.min(2, window.devicePixelRatio || 1);
        canvas.width = Math.round(W * K); canvas.height = Math.round(H * K);
        sheetKey = '';
        dirty = true;
    }

    // ---------- Stories ----------

    // A colour alone takes the label and its place from the data.
    function ready(story) {
        if (story.ready) return;
        story.ready = true;
        story.scenes.forEach(function (s) {
            var at = 0;
            s.moves = s.moves || [];
            s.events = s.events || [];
            s.beats.forEach(function (b) { b.at = at; at += b.seconds; });
            s.seconds = at;
        });
    }
    function named(story) {
        story.scenes.forEach(function (s) {
            Object.keys(s.polities || {}).forEach(function (name) {
                if (typeof s.polities[name] !== 'string') return;
                var found = shapes[s.world ? 'empire' : 'borders'].filter(function (b) { return b.name === name; })[0];
                s.polities[name] = [found ? found.label : '', s.polities[name], []];
            });
        });
    }
    function script(src) {
        return new Promise(function (done, fail) {
            var node = document.createElement('script');
            node.src = src;
            node.onload = done;
            node.onerror = fail;
            document.head.appendChild(node);
        });
    }
    function json(url) { return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
    var loaded = {}, asked = '';
    function openStory(id, scene, start) {
        asked = id;
        play(false);
        shapes = null;
        $('mapMessage').hidden = false;
        $('mapMessage').textContent = 'Cargando el mapa…';
        return (STORIES[id] ? Promise.resolve() : script('js/historia-mapa-' + id + '.js')).then(function () {
            if (asked !== id) return;
            var story = STORIES[id], world = story.scenes.some(function (s) { return s.world; });
            ready(story);
            story.id = id;
            STORY = story;
            SCENES = story.scenes;
            field = null;
            sheetKey = '';
            BASES = [['mundo'].concat(MAPS.mundo)].concat(story.maps.map(function (m) { return [m].concat(MAPS[m]); }));
            MAIN = BASES[1];
            document.title = story.title + ' | C. Hernandez-Olivan';
            $('storyTitle').textContent = story.title;
            $('scenes').textContent = $('segments').textContent = '';
            bars = [];
            SCENES.forEach(function (s, i) {
                var b = el('button', 'chip', (i + 1) + '. ' + s.short), item = el('li'), part = el('li'), bar = el('i');
                b.type = 'button';
                b.addEventListener('click', function () { goScene(i); });
                item.appendChild(b);
                $('scenes').appendChild(item);
                part.appendChild(bar);
                $('segments').appendChild(part);
                bars.push(bar);
            });
            tell('relato', story);
            openScene(SCENES[scene] ? scene : 0, !start);
            return Promise.all([
                loaded[id] || json('data/mapa-' + id + '.json').then(function (d) { return loaded[id] = d; }),
                world && !worldLand ? json('data/mapa-mundo.json').then(function (d) { worldLand = toPath(d.world, 100); }) : null
            ]).then(function (got) {
                if (asked !== id) return;
                prepare(got[0]);
                named(story);
                $('mapMessage').hidden = true;
                dirty = true;
                if (calm.matches) seek(SCENES[index].beats[0].seconds * 0.8); else if (start) play(true);
            });
        }).catch(function () { if (asked === id) $('mapMessage').textContent = 'No se ha podido cargar el mapa. Prueba a recargar la página.'; });
    }

    // ---------- Start ----------

    $('playBtn').addEventListener('click', function () {
        if (!playing && index === SCENES.length - 1 && clock > SCENES[index].seconds - 0.1) openScene(0);
        play(!playing);
    });
    $('prevBtn').addEventListener('click', function () { step(-1); });
    $('nextBtn').addEventListener('click', function () { step(1); });
    var RATES = [[1, '1×', 'normal'], [1.7, '1,7×', 'rápida'], [0.6, '0,6×', 'lenta']], pace = 0;
    $('speed').addEventListener('click', function () {
        pace = (pace + 1) % RATES.length;
        rate = RATES[pace][0];
        this.textContent = RATES[pace][1];
        this.setAttribute('aria-label', 'Velocidad: ' + RATES[pace][2]);
    });
    // On the map: a touch plays or stops, a swipe goes to the map before or after.
    var touch = null;
    canvas.addEventListener('pointerdown', function (e) { touch = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointercancel', function () { touch = null; });
    canvas.addEventListener('pointerup', function (e) {
        if (!touch || !shapes) return;
        var dx = e.clientX - touch[0], dy = e.clientY - touch[1];
        touch = null;
        if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) goScene(index + (dx < 0 ? 1 : -1));
        else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) $('playBtn').click();
    });
    function goScene(i) { if (SCENES[i]) { openScene(i); play(!calm.matches); if (calm.matches) seek(SCENES[i].beats[0].seconds * 0.8); } }
    document.addEventListener('mapa', function (e) { goScene(e.detail); });
    $('scrub').addEventListener('input', function () { play(false); seek(this.value / 1000 * SCENES[index].seconds); });
    function fromHash() {
        var m = /^#([a-z-]+?)(?:-(\d+))?$/.exec(location.hash), all = [].concat.apply([], LIST.map(function (g) { return g[1]; }));
        var known = m && all.some(function (s) { return s[0] === m[1]; });
        return known ? [m[1], Number(m[2] || 1) - 1] : null;
    }
    // The address: '#china-2' is a map; '#inicio', '#personajes' and '#mapa' (the last one seen) are the tabs.
    function openHash() {
        var h = fromHash(), tab = location.hash.slice(1);
        window.HistoriaApp.shut();
        if (tab === 'mapa' && !STORY) h = window.HistoriaApp.store('ultimo') || [LIST[0][1][0][0], 0];
        if (tab.indexOf('tema-') === 0 && window.abrirTema(tab.slice(5))) {
            play(false);
            window.HistoriaApp.show('tema', true);
            return;
        }
        if (h || tab === 'mapa') {
            window.HistoriaApp.show('mapa', !!fromHash());
            if (h && !(STORY && STORY.id === h[0] && index === h[1])) openStory(h[0], h[1], !!fromHash());
        } else {
            play(false);
            window.HistoriaApp.show(tab === 'personajes' ? tab : 'inicio');
        }
    }
    window.addEventListener('hashchange', openHash);
    new ResizeObserver(resize).observe(canvas);
    resize();
    openHash();
    requestAnimationFrame(frame);
})();
