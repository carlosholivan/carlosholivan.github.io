"""Makes data/mapa-espana.json for historia-mapa.html: land, rivers and the borders of the polities of the story.

usage: python3 mapa.py <folder with ne_10m_land.shp, ne_10m_rivers_*.shp and .dbf from Natural Earth>
Borders come from data/historia.json (Cliopatria). Nothing is redrawn: only polities, years and shapes in view
are kept, with two corrections that are explained below (León and Castile, and the civil war)."""
import json, os, struct, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..', '..')
WEST = (-14, 29.5, 20, 52.5)
IBERIA = (-10.6, 34.6, 5.2, 44.6)
WEST_NAMES = """Carthage;Roman Republic;Roman Empire;Western Roman Empire;Vandals;Alans;Kingdom of the Suebi;Visigothic Kingdom;Eastern Roman Empire;
Umayyad Caliphate;Kingdom of Asturias;Emirate of Córdoba;Caliphate of Córdoba;Kingdom of the Franks;West Franks;Kingdom of Pamplona;County of Ribagorza;
County of Barcelona;County of Urgell;Kingdom of León;Kingdom of Castile;Kingdom of Aragon;Kingdom of Navarre;Crown of Aragon;Crown of Castile;Kingdom of Portugal;
Almoravid Dynasty;Almohad Caliphate;Emirate of Granada;Taifa of Badajoz;Taifa of Toledo;Taifa of Valencia;Taifa of Granada;Taifa of Zaragoza;Taifa of Seville;
Taifa of Murcia;Second Spanish Republic;Spanish Nationalists""".replace('\n', '').split(';')
WORLD_NAMES = ['Crown of Castile', 'Kingdom of Spain', 'Spanish Empire', 'Iberian Union', 'First Spanish Republic']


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


def main(folder):
    land = list(shapes(os.path.join(folder, 'ne_10m_land.shp')))
    west, world = [], []
    for ring in (r for s in land for r in s):
        if meets(ring, WEST):
            near = cut(ring, WEST)
            if len(near) > 3:
                line = simplify(near + near[:1], 0.004 if meets(ring, IBERIA) and len(ring) < 2000 else 0.008)
                if len(line) > 4:
                    west.append(pack(line, 1000))
        line = simplify(ring, 0.08)
        if len(line) > 4 and (max(p[0] for p in line) - min(p[0] for p in line)) > 0.25:
            world.append(pack(line, 100))

    rivers = []
    wanted = {'Ebro', 'Duero', 'Douro', 'Tagus', 'Tajo', 'Tejo', 'Guadiana', 'Guadalquivir', 'Segura', 'Júcar', 'Miño', 'Minho', 'Segre', 'Genil', 'Garonne', 'Rhône', 'Pisuerga', 'Rhine', 'Loire', 'Po', 'Seine', 'Sil', 'Jalón', 'Turia', 'Esla', 'Tormes'}
    for name in ('ne_10m_rivers_lake_centerlines', 'ne_10m_rivers_europe'):
        table = rows(os.path.join(folder, name + '.dbf'))
        for parts, row in zip(shapes(os.path.join(folder, name + '.shp')), table):
            if not {row.get('name', ''), row.get('name_en', ''), row.get('name_es', '')} & wanted:
                continue
            for p in parts:
                if meets(p, WEST):
                    rivers.append(pack(simplify(p, 0.004), 1000))

    d = json.load(open(os.path.join(ROOT, 'data', 'historia.json'), encoding='utf-8'))
    arcs = []
    for steps in d['arcs']:
        x = y = 0
        arc = []
        for i in range(0, len(steps), 2):
            x, y = x + steps[i], y + steps[i + 1]
            arc.append((x * d['scale'][0] + d['translate'][0], y * d['scale'][1] + d['translate'][1]))
        arcs.append(arc)

    def rings(record):
        for steps in record[7]:
            k, out = 0, []
            for i, step in enumerate(steps):
                k = step if i == 0 else k + step
                out += (arcs[k] if k >= 0 else arcs[~k][::-1])[1 if i else 0:]
            yield out

    def borders(names, box, first, last, k, small):
        out = []
        for r in d['records']:
            name = d['names'][r[0]][1]
            if name not in names or r[2] < first or r[1] > last:
                continue
            found = []
            for ring in rings(r):
                if not meets(ring, box):
                    continue
                part = cut(ring, box)
                if len(part) > 3 and max(p[0] for p in part) - min(p[0] for p in part) > small:
                    found.append(pack(part, k))
            if found:
                out.append([name, r[1], r[2], found])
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
        return found

    out = {
        'west': west, 'world': world, 'rivers': rivers,
        'borders': borders(WEST_NAMES, WEST, -240, 624, 200, 0.03) + borders(WEST_NAMES, WEST, 625, 1511, 200, 0.03)
        + civil_war(borders(['Second Spanish Republic', 'Spanish Nationalists', 'Francoist Spain'], WEST, 1936, 1939, 200, 0.03)),
        'empire': borders(WORLD_NAMES, (-180, -58, 180, 74), 1492, 1899, 50, 0.3)
    }
    seen, unique = set(), []
    for b in out['borders']:
        if (b[0], b[1]) not in seen:
            seen.add((b[0], b[1]))
            unique.append(b)
    out['borders'] = unique
    for b in unique:        # León and Castile had one king in some years, and the data call both Castile.
        if b[0] == 'Kingdom of Castile' and any(b[1] >= a and b[2] <= z for a, z in ((1046, 1065), (1072, 1125), (1139, 1168))):
            b[0] = 'León and Castile'
    path = os.path.join(ROOT, 'data', 'mapa-espana.json')
    with open(path, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(os.path.getsize(path) // 1024, 'KB', {k: len(v) for k, v in out.items()})


main(sys.argv[1])
