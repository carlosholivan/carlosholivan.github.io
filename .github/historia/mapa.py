"""Makes data/mapa-<id>.json for the stories of historia-mapa.html: land, rivers and the borders of the polities they show.

usage: python3 mapa.py <folder with ne_10m_land.shp, ne_10m_lakes.shp, ne_10m_rivers_*.shp and .dbf from Natural Earth> [ids]
What each story needs is read from js/historia-mapa-<id>.js with node. Borders come from data/historia.json (Cliopatria).
Nothing is redrawn: only polities, years and shapes in view are kept, with the corrections that a story asks for (rename)
and two in Spain that are explained below (León and Castile, and the civil war)."""
import glob, json, math, os, re, struct, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
WORLD = (-180, -58, 180, 74)

# Polities, years and relief maps of a story, as its script gives them.
READ = """
global.window = {};
require(process.argv[1] + '/js/historia-mapa-indice.js');
require(process.argv[1] + '/js/historia-mapa-' + process.argv[2] + '.js');
var s = window.RELATOS[process.argv[2]];
console.log(JSON.stringify({ maps: s.maps.map(function (m) { return window.RELATOS_MAPAS[m]; }), rivers: s.rivers || [], rank: s.rank || 4, rename: s.rename || [], scenes: s.scenes.map(function (c) {
    var years = [].concat.apply([], c.beats.map(function (b) { return [b.from, b.to]; }));
    return { world: !!c.world, polities: Object.keys(c.polities || {}), from: Math.min.apply(null, years), to: Math.max.apply(null, years) };
}) }));
"""


def shapes(path):
    with open(path, 'rb') as f:
        b = f.read()
    i = 100
    while i < len(b):
        n = struct.unpack('>i', b[i + 4:i + 8])[0] * 2
        r = b[i + 8:i + 8 + n]
        i += 8 + n
        if struct.unpack('<i', r[:4])[0] not in (3, 5):
            yield []
            continue
        parts, count = struct.unpack('<2i', r[36:44])
        start = list(struct.unpack('<%di' % parts, r[44:44 + 4 * parts])) + [count]
        flat = struct.unpack('<%dd' % (count * 2), r[44 + 4 * parts:44 + 4 * parts + 16 * count])
        points = list(zip(flat[::2], flat[1::2]))
        yield [points[start[k]:start[k + 1]] for k in range(parts)]


def rows(path):
    with open(path, 'rb') as f:
        b = f.read()
    total, head, size = struct.unpack('<iHH', b[4:12])
    fields, i, at = [], 32, 1
    while b[i] != 13:
        fields.append((b[i:i + 11].split(b'\0')[0].decode().lower(), at, b[i + 16]))
        at += b[i + 16]
        i += 32
    for k in range(total):
        r = b[head + k * size:head + (k + 1) * size]
        yield {n: r[a:a + w].decode('utf-8', 'replace').strip(' \0') for n, a, w in fields}


def simplify(points, tolerance):
    keep, stack = {0, len(points) - 1}, [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        (x1, y1), (x2, y2) = points[a], points[b]
        length, best, far = (x2 - x1) ** 2 + (y2 - y1) ** 2, 0, None
        for i in range(a + 1, b):
            x, y = points[i]
            t = max(0, min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / length)) if length else 0
            d = (x - x1 - t * (x2 - x1)) ** 2 + (y - y1 - t * (y2 - y1)) ** 2
            if d > best:
                best, far = d, i
        if far is not None and best > tolerance ** 2:
            keep.add(far)
            stack += [(a, far), (far, b)]
    return [points[i] for i in sorted(keep)]


def meets(points, box):
    xs, ys = [p[0] for p in points], [p[1] for p in points]
    return max(xs) >= box[0] and min(xs) <= box[2] and max(ys) >= box[1] and min(ys) <= box[3]


def cut(points, box):
    """Clips a polygon to a box, one side at a time."""
    for axis, limit, sign in ((0, box[0], 1), (0, box[2], -1), (1, box[1], 1), (1, box[3], -1)):
        out = []
        for i, q in enumerate(points):
            p = points[i - 1]
            a, b = (p[axis] - limit) * sign >= 0, (q[axis] - limit) * sign >= 0
            if a != b:
                t = (limit - p[axis]) / (q[axis] - p[axis])
                out.append((p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])))
            if b:
                out.append(q)
        points = out
    return points


def pack(points, k):
    """Whole numbers of 1/k degrees, each as the step from the one before."""
    out, x, y = [], 0, 0
    for lon, lat in points:
        a, b = round(lon * k), round(lat * k)
        if out and a == x and b == y:
            continue
        out += [a - x, b - y]
        x, y = a, b
    return out


def centre(ring):
    """The point of a ring that is farthest from its edges, on a coarse grid: where its name fits best."""
    xs, ys = [p[0] for p in ring], [p[1] for p in ring]
    best = (-1, xs[0], ys[0])
    sides = [(ring[i - 1], ring[i]) for i in range(len(ring))]
    for i in range(1, 16):
        for j in range(1, 16):
            x, y = min(xs) + (max(xs) - min(xs)) * i / 16, min(ys) + (max(ys) - min(ys)) * j / 16
            if sum((a[1] > y) != (b[1] > y) and x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0] for a, b in sides) % 2 == 0:
                continue
            near = 1e9
            for a, b in sides:
                dx, dy = b[0] - a[0], b[1] - a[1]
                t = max(0, min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy))) if dx or dy else 0
                near = min(near, ((x - a[0] - t * dx) * 0.6) ** 2 + (y - a[1] - t * dy) ** 2)
            if near > best[0]:
                best = (near, x, y)
    return [round(best[1], 2), round(best[2], 2)]


def area(ring):
    return abs(sum(ring[i - 1][0] * ring[i][1] - ring[i][0] * ring[i - 1][1] for i in range(len(ring))))


def write(name, out):
    path = os.path.join(ROOT, 'data', 'mapa-%s.json' % name)
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(name, os.path.getsize(path) // 1024, 'KB', {k: len(v) for k, v in out.items()})


def main(folder, wanted):
    land = [r for s in shapes(os.path.join(folder, 'ne_10m_land.shp')) for r in s]
    world = []
    for ring in land:
        line = simplify(ring, 0.08)
        if len(line) > 4 and (max(p[0] for p in line) - min(p[0] for p in line)) > 0.25:
            world.append(pack(line, 100))
    write('mundo', {'world': world})
    streams = []
    for name in ('ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe'):
        for parts, row in zip(shapes(os.path.join(folder, name + '.shp')), rows(os.path.join(folder, name + '.dbf'))):
            streams.append((parts, {row.get('name', ''), row.get('name_en', ''), row.get('name_es', '')}, float(row.get('scalerank') or 9) if 'europe' not in name else 99))

    d = json.load(open(os.path.join(ROOT, 'data', 'historia.json'), encoding='utf-8'))
    arcs = []
    for steps in d['arcs']:
        x = y = 0
        arc = []
        for i in range(0, len(steps), 2):
            x, y = x + steps[i], y + steps[i + 1]
            arc.append((x * d['scale'][0] + d['translate'][0], y * d['scale'][1] + d['translate'][1]))
        arcs.append(arc)
    known = {n[1] for n in d['names']}

    def rings(record):
        for steps in record[7]:
            k, out = 0, []
            for i, step in enumerate(steps):
                k = step if i == 0 else k + step
                out += (arcs[k] if k >= 0 else arcs[~k][::-1])[1 if i else 0:]
            yield out

    def split(records):
        """Gives some years of a polity to another one where the story asks for it (rename: [[name, from, to, other name]])."""
        index = {n[1]: i for i, n in enumerate(d['names'])}
        for r in records:
            for name, first, last, other in story['rename']:
                if d['names'][r[0]][1] == name and r[1] <= last and r[2] >= first:
                    if r[1] < first:
                        yield [r[0], r[1], first - 1] + r[3:]
                    yield [index[other], max(first, r[1]), min(last, r[2])] + r[3:]
                    if r[2] > last:
                        yield [r[0], last + 1, r[2]] + r[3:]
                    break
            else:
                yield r

    def borders(scenes, box, k, small):
        out = []
        for r in split(d['records']):
            spanish, name = d['names'][r[0]][:2]
            if not any(name in s['polities'] and r[1] <= math.floor(s['to']) and r[2] >= math.floor(s['from']) for s in scenes):
                continue
            found, big = [], []
            for ring in rings(r):
                if not meets(ring, box):
                    continue
                part = cut(ring, box)
                if len(part) > 3 and max(p[0] for p in part) - min(p[0] for p in part) > small:
                    line = simplify(part + part[:1], small / 3)
                    if len(line) > 3:
                        found.append(pack(line, k))
                        if not big or area(line) > area(big):
                            big = line
            if found:
                out.append([name, r[1], r[2], found, centre(big), spanish])
        return out

    def civil_war(found):
        """The data give the Moroccan protectorate to the Republic, but the army there rose first. The last map also serves for early 1939."""
        moved = {}
        for b in found:
            if b[0] == 'Second Spanish Republic':
                south = [r for r in b[3] if r[1] < 35.99 * 200]
                b[3] = [r for r in b[3] if r not in south]
                moved[b[1]] = south
        for b in found:
            if b[0] == 'Spanish Nationalists':
                b[3] += moved.get(b[1], [])
            if b[0] in ('Second Spanish Republic', 'Spanish Nationalists') and b[1] == 1938:
                b[2] = 1939

    for name in wanted or sorted(re.sub(r'.*historia-mapa-|\.js$', '', p) for p in glob.glob(os.path.join(ROOT, 'js', 'historia-mapa-*.js'))):
        if name == 'indice':
            continue
        story = json.loads(subprocess.run(['node', '-e', READ, os.path.abspath(ROOT), name], check=True, capture_output=True, text=True).stdout)
        box, spain = story['maps'][0], name == 'espana'
        wide = box[2] - box[0]
        fine = 0.004 if spain else wide / 5000
        out = {'west': [], 'rivers': []}
        for ring in land:
            if meets(ring, box):
                near = cut(ring, box)
                if len(near) > 3 and max(p[0] for p in near) - min(p[0] for p in near) > wide / 700:
                    line = simplify(near + near[:1], fine)
                    if len(line) > 4:
                        out['west'].append(pack(line, 1000))
        for parts, names, rank in streams:
            if (names & set(story['rivers'])) if story['rivers'] else rank <= story['rank']:
                out['rivers'] += [pack(simplify(p, fine), 1000) for p in parts if meets(p, box)]
        near, far = [s for s in story['scenes'] if not s['world']], [s for s in story['scenes'] if s['world']]
        out['borders'] = borders(near, box, 200, max(0.03, wide / 900))
        out['empire'] = borders(far, WORLD, 50, 0.3)
        for s in story['scenes']:
            for p in s['polities']:
                if p not in known and p != 'León and Castile':
                    print('   not in the data:', p)
        if spain:
            civil_war(out['borders'])
            for b in out['borders']:        # León and Castile had one king in some years, and the data call both Castile.
                if b[0] == 'Kingdom of Castile' and any(b[1] >= a and b[2] <= z for a, z in ((1046, 1065), (1072, 1125), (1139, 1168))):
                    b[0] = 'León and Castile'
        write(name, out)


main(sys.argv[1], sys.argv[2:])
