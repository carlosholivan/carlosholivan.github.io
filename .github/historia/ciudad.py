"""Makes data/ciudad-<id>.json for the cities in 3D: outlines of water and walls, and the relief, in metres from the centre of the city.

usage: pip install pyarrow shapely numpy pillow scipy; python3 ciudad.py [angkor roma babilonia]   from the root of the repository
Outlines: Overture Maps (release below), which takes them from OpenStreetMap, so these files are under the ODbL licence.
Heights: Terrain Tiles (Mapzen, AWS open data). The cities of the plains have none: there the satellite
heights show trees and modern hills more than the ground."""
import io, json, math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np, pyarrow.compute as pc, pyarrow.dataset as ds, pyarrow.fs as fs, shapely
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
}
RELIEF = {'roma': (170, 146, 14, 4), 'atenas': (150, 140, 14, 3), 'tebas': (180, 130, 13, 2), 'jerusalen': (160, 140, 14, 3),
          'guiza': (160, 125, 14, 2), 'teotihuacan': (170, 160, 13, 2), 'tikal': (150, 120, 14, 3)}   # points east and north, zoom, smoothing
TYPES = ['water', 'land', 'infrastructure']

def table(box, kind):
    s3 = fs.S3FileSystem(anonymous=True, region='us-west-2', proxy_options=os.environ.get('HTTPS_PROXY'), tls_ca_file_path=os.environ.get('SSL_CERT_FILE', ''))
    f = (pc.field('bbox', 'xmin') < box[2]) & (pc.field('bbox', 'xmax') > box[0]) & (pc.field('bbox', 'ymin') < box[3]) & (pc.field('bbox', 'ymax') > box[1])
    return ds.dataset(RELEASE + f'theme=base/type={kind}/', filesystem=s3, format='parquet').to_table(columns=['id', 'geometry', 'class', 'names'], filter=f).to_pylist()

def heights(box, z, nx, ny, smooth):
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
    A = gaussian_filter(percentile_filter(A[::2, ::2], 12, 17), smooth).repeat(2, 0).repeat(2, 1)   # the heights see the roofs of today: keep the streets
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
    if name in RELIEF:
        if name == 'roma': out['formas'].setdefault('rio', []).extend(out['formas'].pop('tiber', []))
        nx, ny, z, smooth = RELIEF[name]
        h = heights(box, z, nx, ny, smooth)
        out['relieve'] = {'caja': [round(v) for v in frame.bounds], 'nx': nx, 'ny': ny, 'dm': [int(v) for v in np.round(h * 10).ravel()]}
    os.makedirs('data', exist_ok=True)
    with open(f'data/ciudad-{name}.json', 'w') as f: json.dump(out, f, separators=(',', ':'))
    print(name, {k: len(v) for k, v in {**out['formas'], **out['lineas']}.items()}, os.path.getsize(f'data/ciudad-{name}.json') // 1024, 'KB')

for n in sys.argv[1:] or CITIES: make(n)
