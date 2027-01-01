"""Makes data/ciudad-<id>.json for the cities in 3D: outlines of water and walls, and the relief, in metres from the centre of the city.

usage: pip install pyarrow shapely numpy pillow scipy; python3 ciudad.py [angkor roma babilonia]   from the root of the repository
Outlines: Overture Maps (release below), which takes them from OpenStreetMap, so these files are under the ODbL licence.
Heights: Terrain Tiles (Mapzen, AWS open data). The cities of the plains have none: there the satellite
heights show trees and modern hills more than the ground."""
import io, json, math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as fs, shapely, shapely.ops
from PIL import Image
from scipy.ndimage import gaussian_filter, percentile_filter
from shapely.affinity import affine_transform
RELEASE = 'overturemaps-us-west-2/release/2026-12-16.0/'
# centre, box (west, south, east, north), and for each name the first letters of the ids of its outlines
CITIES = {
    'angkor': ((103.86, 13.43), (103.73, 13.31, 104.01, 13.50), {
        'foso-wat': ['fbaae390', '0ce0c06b'], 'foso-thom': ['21a40a88', 'c3a792be', 'ba200e4a', 'e6db8fe9', '777af816'],
        'foso-preah-khan': ['86d57cb0', '19f52f17', '10011013', '591010cd'], 'foso-banteay-kdei': ['341d0e13', '55159c16'],
        'foso-ta-som': ['18c9e10f', 'c6086f07'], 'foso-ta-keo': ['99ceab80', '2bbb6a7b', '0f2dafec'], 'foso-bakong': ['5636d80f', '74c4ea75', 'fd050248', '4f07a34b'],
        'srah-srang': ['d40d0708'], 'baray-oeste': ['eb0ebdb6'], 'baray-norte': ['b164a88f'], 'estanques-wat': ['64fd6c27', 'abe61dde'],
        'estanques-palacio': ['1aef1573', '4b5cb401', '5500991e', 'a5a45404', 'dc530b78', '7d1fe473'], 'foso-palacio': ['30aad343', 'c1090d7a']}),
    'roma': ((12.4853, 41.8925), (12.438, 41.862, 12.532, 41.922), {'tiber': ['cee34c87'], 'isla': ['3a63a406']}),
    'babilonia': ((44.4215, 32.5385), (44.37, 32.50, 44.47, 32.59), {}),
    'atenas': ((23.7262, 37.9715), (23.695, 37.952, 23.757, 37.992), {}),
    'tebas': ((32.64, 25.72), (32.57, 25.68, 32.70, 25.76), {}),
    'jerusalen': ((35.2345, 31.7767), (35.205, 31.757, 35.258, 31.797), {}),
    'guiza': ((31.1325, 29.9765), (31.105, 29.955, 31.165, 29.995), {}),
    'ur': ((46.1031, 30.9625), (46.075, 30.935, 46.13, 30.985), {}),
    'pekin': ((116.3910, 39.9165), (116.325, 39.855, 116.452, 39.985), {
        'lagos': ['3e3c170e', 'f009b940', 'b0c5abc4', 'ac285192', '1e231004'], 'nanhai': ['bbe1e20a'], 'foso': ['f6fe0926'], 'jinshui': ['e325b64a', '1d991e2d', '96df211b', 'd4dfbced', '6bb70340', '926d6a00', 'f2815b39', 'c8e645ee', '671fb631']}),
    'teotihuacan': ((-98.8440, 19.6925), (-98.875, 19.665, -98.815, 19.72), {}),
    'tenochtitlan': ((-99.1318, 19.4350), (-99.20, 19.37, -99.06, 19.50), {}),
    'tikal': ((-89.6236, 17.2220), (-89.645, 17.205, -89.60, 17.238), {}),
    'constantinopla': ((28.9760, 41.0085), (28.896, 40.978, 29.012, 41.056), {'mar': ['5885c435', 'f55fe20d', '094736ce']}),
    'pompeya': ((14.4870, 40.7500), (14.3945, 40.723, 14.5345, 40.8445), {'mar': ['80d8341a', 'd9f2afc3'], 'sarno': ['ec8f3232', '7c2ac034']}),
    'persepolis': ((52.8905, 29.9355), (52.865, 29.91, 52.925, 29.965), {}),
    'machupicchu': ((-72.5450, -13.1631), (-72.562, -13.180, -72.528, -13.146), {}),
    'cartago': ((10.3260, 36.8525), (10.290, 36.830, 10.352, 36.876), {'mar': ['8e18010b', '706f8683'], 'lago': ['156682c8']}),
    'petra': ((35.4440, 30.3290), (35.4265, 30.3150, 35.4655, 30.3410), {}),
    'changan': ((108.9425, 34.2600), (108.862, 34.190, 109.008, 34.315), {'qujiang': ['9990b786', '2b2ad83b'], 'xingqing': ['e7cf7b0a']}),
    'cordoba': ((-4.7794, 37.8790), (-4.806, 37.862, -4.753, 37.898), {}),
    'alejandria': ((29.9050, 31.1980), (29.857, 31.172, 29.945, 31.224), {'mar': ['da1e1349']}),
    'bagdad': ((44.3500, 33.3450), (44.300, 33.312, 44.415, 33.388), {}),
    'chichen': ((-88.5686, 20.6830), (-88.585, 20.667, -88.552, 20.698), {}),
    'zimbabue': ((30.9335, -20.2700), (30.913, -20.290, 30.954, -20.250), {}),
    'cuzco': ((-71.9785, -13.5165), (-71.9983, -13.5330, -71.9590, -13.4965), {}),
    'mohenjodaro': ((68.1360, 27.3265), (68.106, 27.302, 68.166, 27.349), {}),
    'cnosos': ((25.1631, 35.2980), (25.147, 35.285, 25.180, 35.313), {}),
    'kioto': ((135.7480, 35.0030), (135.7020, 34.9690, 135.8000, 35.0450), {'foso': ['80508a80'], 'foso2': ['d1723882'], 'kamo': ['a48852da', '85c6ed9d', '596e01d9', '8a489d22', '861e8478', 'd235e749', '303e0ae6', '67fa2680', '9f6f9585', '85a7f11c', 'c04eaf42', 'cfdb6a81', '2530c69a', '5f8ae839', '3fc57309', '81f34774', 'e3fcb2b0', '426136ce', 'a81f692b', 'cc479880']}),
    'tombuctu': ((-3.0074, 16.7735), (-3.030, 16.750, -2.985, 16.795), {}),
    'venecia': ((12.3345, 45.4360), (12.302, 45.420, 12.372, 45.450), {}),
    'ninive': ((43.1560, 36.3600), (43.118, 36.320, 43.200, 36.398), {}),
}
# Coasts that have moved: what was sea then and is land now, drawn by us in metres from the centre (approximate).
OLD_SEA = {
    'constantinopla': [(-4700, -2230), (-4560, -2160), (-4250, -1960), (-3990, -1730), (-3780, -1440), (-3650, -1040), (-3430, -915), (-3150, -810), (-2700, -740), (-2450, -660), (-1650, -660), (-1300, -655), (-1050, -655), (-700, -685), (-319, -710), (31, -695), (310, -640), (580, -490), (790, -270), (1500, -400), (2000, -1500), (1000, -2800), (-4700, -2800)],
    'pompeya': [(-3900, 250), (-3000, 180), (-2100, 60), (-1500, -120), (-1180, -420), (-1000, -800), (-1120, -1300), (-1350, -2000), (-1500, -3000), (-7800, -3000), (-7800, 0)],
}
# The harbours of Carthage, silted up today: land given back, then the two basins and their channel (round one 300 m across, with its island).
HARBOUR = {'cartago': ([(-260, -640), (190, -700), (230, -900), (210, -1300), (150, -1640), (-100, -1760), (-260, -1700)], (-45, -840, 150, 62),
                       [[(-165, -1030), (15, -1030), (15, -1450), (-165, -1450)], [(-62, -975), (-34, -975), (-34, -1040), (-62, -1040)], [(-62, -1440), (-34, -1440), (-20, -1900), (-50, -1900)]])}
# Lines taken whole: name, theme/type, classes, and the box (metres) they must be in.
LINES = {
    'pompeya': [('calles', 'transportation/type=segment', ['pedestrian'], (-520, -210, 800, 480)), ('paredes', 'base/type=infrastructure', ['wall'], (-520, -215, 800, 460)), ('muralla', 'base/type=infrastructure', ['city_wall'], (-520, -300, 800, 480))],
    'machupicchu': [('andenes', 'base/type=infrastructure', ['retaining_wall', 'wall'], (-130, -240, 240, 170)), ('escaleras', 'transportation/type=segment', ['steps', 'footway', 'path'], (-330, -420, 420, 420))],
    'zimbabue': [('muros', 'base/type=infrastructure', ['wall'], (-250, -450, 300, 200)), ('recinto', 'buildings/type=building', ['wall', None], (30, -420, 190, -270))],
    'cuzco': [('muros', 'base/type=infrastructure', ['wall', 'retaining_wall', None], (-620, 580, -130, 1080))],
    'cnosos': [('muros', 'base/type=infrastructure', ['wall', 'retaining_wall'], (-95, -66, 75, 60))],
    'petra': [('uadis', 'base/type=water', ['stream'], (-1500, -1400, 2050, 1300))],
    'cordoba': [('calles', 'transportation/type=segment', ['pedestrian', 'residential', 'living_street', 'unclassified'], (-460, -380, 1120, 1420))],
}
RELIEF = {'roma': (170, 146, 14, 4), 'atenas': (150, 140, 14, 3), 'tebas': (180, 130, 13, 2), 'jerusalen': (160, 140, 14, 3),
          'guiza': (160, 125, 14, 2), 'teotihuacan': (170, 160, 13, 2), 'tikal': (150, 120, 14, 3),
          'constantinopla': (215, 190, 13, 2), 'pompeya': (240, 270, 13, 1), 'persepolis': (260, 270, 14, 2), 'machupicchu': (230, 235, 14, 1),
          'cartago': (175, 165, 14, 3), 'petra': (270, 210, 14, 1), 'changan': (150, 155, 13, 3), 'cordoba': (150, 130, 14, 3), 'zimbabue': (230, 235, 14, 1), 'chichen': (230, 230, 14, 12),
          'cuzco': (240, 222, 14, 3), 'cnosos': (200, 207, 14, 2), 'kioto': (190, 180, 13, 2)}   # points east and north, zoom, smoothing
BASE = {'persepolis': 1600, 'machupicchu': 1900, 'petra': 850, 'changan': 360, 'cordoba': 80, 'zimbabue': 1000, 'cuzco': 3300}   # metres above the sea taken away, so that the numbers stay small
RAW = ['machupicchu', 'pompeya', 'petra', 'zimbabue', 'cuzco', 'cnosos']                    # no roofs of today to take away: the low filter would shave the ridge
# Cities of the plain that stood on platforms of brick: centre, half width and half depth, height, width of the slope (metres, drawn by us from the satellite picture).
MOUNDS = {'mohenjodaro': [(-325, -95, 105, 75, 11, 32), (-335, -290, 80, 130, 8.5, 34), (70, -90, 150, 250, 4.5, 70), (30, -500, 170, 170, 5, 60), (360, -200, 220, 330, 3, 90)],
          'ninive': [(-330, -20, 225, 300, 20, 60), (-420, -180, 160, 200, 20, 60), (-190, 170, 110, 120, 20, 60), (490, -1185, 120, 105, 15, 70)]}
# Cities whose houses are the outlines of today, each cut into rectangles: [x, y, width, depth, angle] in metres. The polygon is the part that is old.
HOUSES = {'tombuctu': [(-420, -330), (-300, -400), (120, -330), (330, -180), (420, 60), (380, 360), (250, 470), (20, 480), (-160, 380), (-360, 240), (-440, 0)], 'venecia': None}
# Venice: the land is what is not water. What was filled in after 1850 (station, port, Tronchetto, Sant'Elena, Sacca Fisola) is kept apart, by our own line on the map.
NEW_LAND = {'venecia': [[(-3000, -900), (-1900, -900), (-1830, -380), (-1480, -300), (-1440, 330), (-1130, 620), (-1160, 1100), (-3000, 2200)], [(1950, -450), (2250, -380), (3200, -300), (3200, -2000), (1900, -2000), (1880, -800)], [(-2400, -900), (-1420, -860), (-1440, -1400), (-2400, -1400)]]}
TYPES = ['water', 'land', 'infrastructure']

def table(box, kind, theme=None):
    s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY'), tls_ca_file_path=os.environ.get('SSL_CERT_FILE', ''))
    f = (pc.field('bbox', 'xmin') < box[2]) & (pc.field('bbox', 'xmax') > box[0]) & (pc.field('bbox', 'ymin') < box[3]) & (pc.field('bbox', 'ymax') > box[1])
    return ds.dataset(RELEASE + f'theme={theme or "base/type=" + kind}/', filesystem=s3, format='parquet').to_table(columns=['id', 'geometry', 'class', 'names'], filter=f).to_pylist()

def rectangles(g, depth=0):
    # A house with wings becomes several rectangles: cut in two halves while it fills its box badly or is very long.
    r = g.minimum_rotated_rectangle
    if r.geom_type != 'Polygon' or g.area < 14: return []
    c = list(r.exterior.coords); a, b = np.subtract(c[1], c[0]), np.subtract(c[2], c[1]); w, d = np.hypot(*a), np.hypot(*b)
    if depth < 5 and (g.area / r.area < .78 and g.area > 70 or max(w, d) > 30 or max(w, d) / min(w, d) > 2.6):
        u, v, l = (a, b, 0) if w >= d else (b, a, 1); o = np.array(c[l]); m = o + u / 2
        half = shapely.Polygon([o - v * 3 - u, m - v * 3, m + v * 3, o + v * 3 - u])
        return [x for k in (g.intersection(half), g.difference(half)) for q in getattr(k, 'geoms', [k]) if q.geom_type == 'Polygon' for x in rectangles(q, depth + 1)]
    f = (g.area / r.area) ** .5; x, y = r.centroid.coords[0]
    return [[round(x, 1), round(y, 1), round(w * f, 1), round(d * f, 1), round(math.degrees(math.atan2(a[1], a[0])) % 180)]]

def venice(out, box, local, frame):
    water = shapely.union_all([local(shapely.from_wkb(r['geometry'])) for r in table(box, 'water') if 'Polygon' in shapely.from_wkb(r['geometry']).geom_type and r['class'] not in ('fountain', 'swimming_pool')])
    land = frame.difference(water.buffer(0)); new = shapely.union_all([shapely.Polygon(p) for p in NEW_LAND['venecia']]); flat = lambda g: [[[round(v, 1) for p in r.coords[:-1] for v in p] for r in [q.exterior, *q.interiors]] for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > 60]
    out['formas'] = {'tierra': flat(land.difference(new).simplify(.6)), 'nueva': flat(land.intersection(new).simplify(.8))}
    s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY'), tls_ca_file_path=os.environ.get('SSL_CERT_FILE', '')); f = (pc.field('bbox', 'xmin') < box[2]) & (pc.field('bbox', 'xmax') > box[0]) & (pc.field('bbox', 'ymin') < box[3]) & (pc.field('bbox', 'ymax') > box[1])
    parts = []
    for r in ds.dataset(RELEASE + 'theme=transportation/type=segment/', filesystem=s3, format='parquet').to_table(columns=['geometry', 'class', 'road_flags'], filter=f).to_pylist():
        for k in r['road_flags'] or []:
            if 'is_bridge' in k['values'] and r['class'] in ('pedestrian', 'footway', 'steps', 'path'): a, b = k['between'] or (0, 1); parts.append(shapely.ops.substring(local(shapely.from_wkb(r['geometry'])), a, b, normalized=True))
    for g in shapely.union_all([p.buffer(.8) for p in parts]).geoms:   # the steps and the deck of one bridge touch each other: keep the line between its two far ends
        c = [q for p in parts if p.intersects(g) for q in (p.coords[0], p.coords[-1])]; a, b = max(((p, q) for p in c for q in c), key=lambda k: math.dist(*k)); l = shapely.LineString([a, b]) if a != b else None
        far = lambda x, y: l.centroid.distance(shapely.Point(x, y)) > 40   # the four bridges of the Grand Canal: Rialto is a monument, the others are modern
        if l and far(111, 236) and 4 < l.length < 62 and not land.contains(l): out['lineas'].setdefault('puentes' if far(-434, -484) and far(-912, 560) and far(-1177, 316) else 'nuevos', []).append([round(v, 1) for p in l.coords for v in p])

def houses(name, out, box, local):
    zone = HOUSES[name] and shapely.Polygon(HOUSES[name]); out['casas'] = []; out['iglesias'] = []
    for r in table(box, '', 'buildings/type=building'):
        g = local(shapely.from_wkb(r['geometry'])).buffer(0)
        if zone and not zone.contains(g.centroid) or r['class'] in ('hut', 'shed', 'kiosk', 'roof', 'industrial'): continue
        big = [q for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon']
        if r['class'] == 'church' and g.area > 200: q = list(g.minimum_rotated_rectangle.exterior.coords); a, b = np.subtract(q[1], q[0]), np.subtract(q[2], q[1]); a, b = (a, b) if np.hypot(*a) < np.hypot(*b) else (b, a); c = g.minimum_rotated_rectangle.centroid; out['iglesias'].append([round(c.x), round(c.y), round(np.hypot(*a)), round(np.hypot(*b)), round(math.degrees(math.atan2(a[1], a[0])) % 360), (r['names'] or {}).get('primary') or ''])
        else: out['casas'] += [v for q in big for v in rectangles(q)]
    if not out['iglesias']: del out['iglesias']
    out['casas'] = [v for h in out['casas'] for v in h]

def heights(box, z, nx, ny, smooth, raw):
    w, s, e, n = box
    fx = lambda l: (l + 180) / 360 * 2 ** z
    fy = lambda l: (1 - math.asinh(math.tan(math.radians(l))) / math.pi) / 2 * 2 ** z
    x0, x1, y0, y1 = int(fx(w)), int(fx(e)), int(fy(n)), int(fy(s))
    def tile(t):
        for k in range(4):
            try:
                b = urllib.request.urlopen(f'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{t[0]}/{t[1]}.png', timeout=30).read()
                a = np.asarray(Image.open(io.BytesIO(b)).convert('RGB')).astype(float)
                return t, a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
            except Exception:
                if k == 3: raise
    A = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256))
    with ThreadPoolExecutor(12) as p:
        for (x, y), a in p.map(tile, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]): A[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a
    A = gaussian_filter(A, smooth) if raw else gaussian_filter(percentile_filter(A[::2, ::2], 12, 17), smooth).repeat(2, 0).repeat(2, 1)   # the heights see the roofs of today: keep the streets
    X = ((fx(np.linspace(w, e, nx)) - x0) * 256).astype(int)
    Y = np.array([int((fy(l) - y0) * 256) for l in np.linspace(n, s, ny)])
    return A[np.ix_(Y, X)]

def make(name):
    (lon, lat), box, wanted = CITIES[name]
    kx, ky = 111320 * math.cos(math.radians(lat)), 110574 + 1110 * math.sin(math.radians(lat)) ** 2
    local = lambda g: affine_transform(g, [kx, 0, 0, ky, -lon * kx, -lat * ky])
    frame = local(shapely.box(*box))
    out = {'centro': [lon, lat], 'escala': [round(kx, 1), round(ky, 1)], 'formas': {}, 'lineas': {}}
    def rings(g, tol):
        g = local(g).intersection(frame).simplify(tol)
        return [[[round(v) for p in r.coords[:-1] for v in p] for r in [q.exterior, *q.interiors]] for q in getattr(g, 'geoms', [g]) if q.geom_type == 'Polygon' and q.area > 60]
    for kind in TYPES:
        for r in table(box, kind):
            g, title = shapely.from_wkb(r['geometry']), (r['names'] or {}).get('primary') or ''
            for k, ids in wanted.items():
                if r['id'][:8] in ids: out['formas'].setdefault(k, []).extend(rings(g, 2))
            if kind == 'water' and r['class'] == 'river' and name != 'angkor' and 'Polygon' in g.geom_type and not any(r['id'][:8] in ids for ids in wanted.values()): out['formas'].setdefault('rio', []).extend(rings(g, 4))
            if kind == 'infrastructure' and title == 'Mura Aureliane' and g.geom_type == 'LineString':
                out['lineas'].setdefault('aureliana', []).append([round(v) for p in local(g).simplify(4).coords for v in p])
            if name == 'angkor' and kind == 'water' and r['id'][:8] in ('c4c1fbaa', 'bc70475a'):
                q = local(g).intersection(frame).simplify(8)
                for l in getattr(q, 'geoms', [q]): out['lineas'].setdefault('rio', []).append([round(v) for p in l.coords for v in p])
    if name in OLD_SEA:
        g = shapely.union_all([shapely.Polygon([(r[i], r[i + 1]) for i in range(0, len(r), 2)]).buffer(0) for p in out['formas']['mar'] for r in p[:1]] + [shapely.Polygon(OLD_SEA[name]).intersection(frame)]).simplify(4)
        out['formas']['mar'] = [[[round(v) for p in r.coords[:-1] for v in p] for r in [q.exterior, *q.interiors]] for q in getattr(g, 'geoms', [g]) if q.area > 400]
    if name in HARBOUR:
        land, (x, y, r, r0), basins = HARBOUR[name]
        g = shapely.union_all([shapely.Polygon([(p[0][i], p[0][i + 1]) for i in range(0, len(p[0]), 2)], [[(h[i], h[i + 1]) for i in range(0, len(h), 2)] for h in p[1:]]).buffer(0) for p in out['formas']['mar']]).difference(shapely.Polygon(land))
        g = shapely.union_all([g, shapely.Point(x, y).buffer(r, 12).difference(shapely.Point(x, y).buffer(r0, 8)), *map(shapely.Polygon, basins)]).simplify(1.5)
        out['formas']['mar'] = [[[round(v) for p in r.coords[:-1] for v in p] for r in [q.exterior, *q.interiors]] for q in getattr(g, 'geoms', [g]) if q.area > 400]
    for key, theme, classes, lim in LINES.get(name, []):
        keep = shapely.box(*lim)
        for r in table(box, '', theme):
            g = local(shapely.from_wkb(r['geometry']))
            if r['class'] not in classes or not keep.contains(g.centroid): continue
            g = g.simplify(.3)
            for l in getattr(g, 'geoms', [g]):
                l = l.exterior if l.geom_type == 'Polygon' else l
                if l.length > 2: out['lineas'].setdefault(key, []).append([round(v, 1) for p in l.coords for v in p])
    if name in RELIEF:
        if name == 'roma': out['formas'].setdefault('rio', []).extend(out['formas'].pop('tiber', []))
        nx, ny, z, smooth = RELIEF[name]
        h = heights(box, z, nx, ny, smooth, name in RAW) - BASE.get(name, 0)
        out['relieve'] = {'caja': [round(v) for v in frame.bounds], 'nx': nx, 'ny': ny, 'dm': [int(v) for v in np.round(h * 10).ravel()]}
    if name in MOUNDS:
        w, s, e, n = (round(v) for v in frame.bounds); nx, ny = 250, 220; X, Y = np.meshgrid(np.linspace(w, e, nx), np.linspace(n, s, ny)); H = np.full(X.shape, 4.)
        for x, y, a, b, h, t in MOUNDS[name]:
            k = np.clip(1 - np.hypot(np.maximum(np.abs(X - x) - a, 0), np.maximum(np.abs(Y - y) - b, 0)) / t, 0, 1); H = np.maximum(H, 4 + h * k * k * (3 - 2 * k))
        out['relieve'] = {'caja': [w, s, e, n], 'nx': nx, 'ny': ny, 'dm': [int(v) for v in np.round(H * 10).ravel()]}
    if name == 'venecia': venice(out, box, local, frame)
    if name in HOUSES: houses(name, out, box, local)
    os.makedirs('data', exist_ok=True)
    with open(f'data/ciudad-{name}.json', 'w') as f: json.dump(out, f, separators=(',', ':'))
    print(name, {k: len(v) for k, v in {**out['formas'], **out['lineas']}.items()}, os.path.getsize(f'data/ciudad-{name}.json') // 1024, 'KB')

for n in sys.argv[1:] or CITIES: make(n)
