/* How writing was invented and how the scripts spread. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var TIERRA = [-120, -40, 150, 66], VIEJO = [-12, 0, 146, 58];
// Places that share the same history: g(history, [points]).
var places = [];
function g(line, points) { points.forEach(function (p) { places.push([p[0], p[1], line]); }); }
g([[-400, 'no'], [-100, 'lat']], [[12.5, 42], [9, 45], [2, 47], [-1, 44.5], [-4, 40], [-8, 39], [-1.5, 52], [5, 50.5], [-4, 37.5]]);
g([[-400, 'no'], [400, 'lat']], [[-8, 53.3], [11, 49], [14, 47]]);
g([[-400, 'no'], [950, 'lat']], [[10, 53], [15, 50], [19.5, 52], [19, 47], [9.5, 56], [9, 61], [15, 59], [-4, 57], [-19, 65], [25, 62], [25, 58.8], [24, 55.3], [16, 45], [20, 67]]);
g([[-400, 'gri']], [[22.5, 39], [24, 37.5]]);
g([[-400, 'gri'], [900, 'cir']], [[25, 42.5], [21, 43.8]]);
g([[-400, 'no'], [900, 'cir'], [1860, 'lat']], [[26, 46]]);
g([[-400, 'gri'], [1350, 'ara'], [1928, 'lat']], [[30, 39.5], [34.5, 38.8], [40, 39]]);
g([[-400, 'no'], [1000, 'cir']], [[30.5, 50.4], [36, 50], [31, 54], [39, 56], [31, 58.5], [42, 60]]);
g([[-400, 'no'], [1000, 'ara'], [1700, 'cir']], [[50, 55], [47, 48.5], [37, 46]]);
g([[-400, 'no'], [1750, 'cir']], [[60, 58], [75, 58], [90, 57], [105, 57], [130, 62], [135, 50], [158, 57], [115, 63], [95, 66], [70, 66]]);
g([[-400, 'no'], [420, 'cau']], [[44.5, 40.3], [43.5, 42]]);
g([[-400, 'sem'], [650, 'ara']], [[37, 35], [36.2, 32], [44, 33], [40, 22.5], [44, 25.5], [52, 32.5], [50, 35.5], [57, 30], [59, 35.5]]);
g([[-400, 'sem'], [650, 'ara'], [1948, 'sem']], [[35, 31.5]]);
g([[-400, 'egi'], [200, 'gri'], [800, 'ara']], [[31, 30], [32, 26]]);
g([[-400, 'egi'], [800, 'gri'], [1400, 'ara']], [[32, 18], [32.5, 14]]);
g([[-400, 'sem'], [650, 'ara']], [[45, 15.5], [55, 21]]);
g([[-400, 'no'], [330, 'eti']], [[38.8, 13], [38, 9]]);
g([[-400, 'sem'], [-50, 'lat'], [720, 'ara']], [[9.7, 36], [3, 35.8], [-6.5, 33], [14, 32], [22, 32]]);
g([[-400, 'no'], [1100, 'ara']], [[-8, 24], [6, 24], [18, 26]]);
g([[-400, 'no'], [1200, 'ara'], [1920, 'lat']], [[-4, 16], [-14, 14.5], [8, 12.5], [39.5, -6], [3, 15], [45, 5]]);
g([[-400, 'no'], [1910, 'lat']], [[-3, 7], [6, 6.5], [11, 4], [16, -3], [24, -4], [30, -2], [37, 0], [18, -12], [30, -14], [34, -18], [24, -22], [22, 6]]);
g([[-400, 'no'], [1750, 'lat']], [[22, -32], [29, -28]]);
g([[-400, 'no'], [1860, 'lat']], [[47, -19]]);
g([[-400, 'sem'], [750, 'ara'], [1935, 'cir'], [1995, 'lat']], [[60, 39], [65, 40.5]]);
g([[-400, 'sem'], [750, 'ara'], [1935, 'cir']], [[69, 38.5], [74, 42], [68, 47], [78, 49]]);
g([[-400, 'sem'], [750, 'ara']], [[67, 35], [64, 31], [71, 30], [68.5, 26.5]]);
g([[-400, 'no'], [-260, 'ind']], [[79, 27.5], [73, 26.5], [85, 25.3], [76, 23.5], [72, 22.5], [75, 19], [77, 15], [78, 11], [80.5, 17], [84.5, 20.5], [80.7, 7.5], [90.3, 24], [92.5, 26.4]]);
g([[-400, 'no'], [650, 'ind']], [[91, 29.5], [85, 31.5], [97, 32]]);
g([[-400, 'no'], [500, 'ind']], [[96, 21], [95.5, 17.5], [100.5, 15], [104.8, 12.7], [103, 17], [99.5, 19]]);
g([[-400, 'no'], [450, 'ind'], [1450, 'ara'], [1910, 'lat']], [[102, 3], [103, -2], [107.5, -6.8], [111.5, -7.5], [114, -1], [120, -4]]);
g([[-400, 'no'], [1620, 'lat']], [[121, 15.5], [123, 10.5], [125, 7]]);
g([[-400, 'chi']], [[113.5, 34.5], [109, 34.5], [117, 36], [115, 39], [112.5, 29.5], [118.5, 31], [104, 30.5]]);
g([[-400, 'no'], [-100, 'chi']], [[113.5, 23.5], [118, 26], [108, 24.5], [101, 25]]);
g([[-400, 'no'], [1700, 'chi']], [[121, 24], [125, 44], [126, 48]]);
g([[-400, 'no'], [-50, 'chi'], [1920, 'lat']], [[105.8, 21], [107.5, 16.5], [106.5, 11]]);
g([[-400, 'no'], [300, 'chi'], [1900, 'han']], [[127.5, 37], [127, 39.8]]);
g([[-400, 'no'], [600, 'chi'], [1000, 'kan']], [[131, 33], [135.5, 34.8], [139.5, 36], [140.7, 39.5]]);
g([[-400, 'no'], [1880, 'kan']], [[143, 43.4]]);
g([[-400, 'no'], [550, 'sem'], [1000, 'ara']], [[87, 43], [78, 38.5]]);
g([[-400, 'no'], [1210, 'mon'], [1945, 'cir']], [[105, 47], [97, 48]]);
g([[-400, 'no'], [1210, 'mon']], [[113, 43]]);
g([[-400, 'may'], [1560, 'lat']], [[-96.5, 17], [-90, 16.5], [-89.5, 20], [-99, 19.5]]);
g([[-400, 'no'], [1580, 'lat']], [[-103, 22], [-85, 12], [-72.5, -13.5], [-77, -10], [-78.5, -1], [-74, 5], [-67, 9.5], [-77, 21.5], [-67, -18], [-70.5, 19]]);
g([[-400, 'no'], [1700, 'lat']], [[-71, -32], [-64.5, -29], [-58, -34], [-39, -12], [-44, -21], [-36, -8], [-72, 46.5], [-73, 42], [-79, 36], [-106, 28]]);
g([[-400, 'no'], [1860, 'lat']], [[-85, 39], [-85, 33], [-97, 40], [-97, 32], [-108, 42], [-120, 45], [-120, 37], [-100, 50], [-114, 53], [-52, -14], [-60, -4], [-66, -40], [-50, -27], [-152, 63], [-120, 62], [-78, 54]]);
g([[-400, 'no'], [1860, 'lat']], [[150, -33], [145, -37], [151, -25], [117, -32], [138, -34], [133, -23], [175, -39], [141, -5]]);
var TODAS = {
no: ['sin escritura', '#a9a48f', []],
lat: ['alfabeto latino', '#4a86c5', [[4, 46, -50, 2100], [-60, -10, 1700, 2100], [-98, 40, 1880, 2100], [22, -8, 1930, 2100]]],
gri: ['griego', '#8a6fc0', [[24, 39.5]]],
cir: ['cirílico', '#6d4f9f', [[37, 54, 1050, 2100], [95, 60, 1770, 2100]]],
cau: ['armenio y georgiano', '#3f4f8a', []],
sem: ['arameo y otras\nsemíticas', '#c9a24a', [[46, 32, -400, 620]]],
ara: ['árabe', '#2f8f5b', [[43, 27], [3, 29, 1000, 2100]]],
egi: ['jeroglíficos', '#d9b310', [[31.5, 27]]],
eti: ['etíope', '#b8652a', []],
ind: ['hijas del brahmi', '#e08a1e', [[78, 21], [100, 17, 700, 2100]]],
chi: ['caracteres chinos', '#c2452d', [[112, 31.5]]],
kan: ['kanji y kana', '#d9748f', [[137, 37.5]]],
han: ['hangul', '#f0603a', []],
mon: ['mongol', '#8fa83a', [[107, 46, 1230, 1940]]],
may: ['maya y zapoteca', '#8a3f5a', [[-93, 18.5]]]
};
(window.RELATOS = window.RELATOS || {})['escrituras'] = {
title: 'La escritura', maps: ['mundo', 'asia', 'oriente', 'japon'], rank: 1,
lead: 'Inventada tres o cuatro veces en toda la historia, y copiada en todas las demás. Seis mapas.',
fields: { todas: { span: 60, box: [-169, -55, 179, 71], reach: 12, wide: 400, kinds: TODAS, places: places } },
towns: [
[45.64, 31.32, [[-3300, 'Uruk', 4], [-300, '', 0]], 'uruk'], [31.91, 26.17, [[-3300, 'Abidos', 2], [300, '', 0]], 'abidos'], [68.1, 27.3, [[-2600, 'Mohenjo-Daro', 3], [-1850, '', 0]], 'mohenjo'], [25.16, 35.3, [[-1900, 'Cnosos', 3], [-1100, '', 0]], 'cnosos'], [114.35, 36.12, [[-1300, 'Anyang', 3], [-1040, '', 0]], 'anyang'], [-96.77, 17.04, [[-600, 'Monte Albán', 3], [900, '', 0]], 'alban'],
[33.46, 29.04, [[-1850, 'Serabit el-Jadim', 2], [-1000, '', 0]], 'serabit'], [35.65, 34.12, [[-1800, 'Biblos', 3]], 'biblos'], [35.78, 35.6, [[-1400, 'Ugarit', 3], [-1190, '', 0]], 'ugarit'], [23.73, 37.98, [[-800, 'Atenas', 4]], 'atenas'], [12.48, 41.9, [[-700, 'Roma', 4]], 'roma'], [13.95, 40.75, [[-770, 'Pitecusas', 2], [-300, '', 0]], 'pite'], [10.32, 36.85, [[-800, 'Cartago', 3], [690, '', 0]], 'cartago'], [35.2, 33.27, [[-1200, 'Tiro', 3]], 'tiro'], [52.89, 29.93, [[-515, 'Persépolis', 3], [-330, '', 0]], 'perse'],
[85.14, 25.6, [[-500, 'Pataliputra', 4], [600, '', 0]], 'patali'], [108.94, 34.34, [[-220, "Chang'an", 4], [1370, "Xi'an", 4]], 'changan'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [39.83, 21.42, [[500, 'La Meca', 3]], 'meca'], [23.3, 42.9, [[886, 'Preslav', 2], [1000, '', 0]], 'preslav'], [44.3, 40.18, [[405, 'Armenia', 2], [1500, '', 0]], 'armenia'], [91.1, 29.65, [[640, 'Lhasa', 3]], 'lhasa'],
[126.98, 37.57, [[1394, 'Seúl', 5]], 'seul'], [135.77, 35.01, [[794, 'Kioto', 4]], 'kioto'], [8.27, 50, [[1440, 'Maguncia', 3]], 'maguncia'], [-84.3, 35.5, [[1815, 'Tuskegee', 2], [1838, '', 0]], 'tuske'], [32.86, 39.93, [[1923, 'Ankara', 4]], 'ankara'], [105.85, 21.03, [[1010, 'Hanói', 4]], 'hanoi'], [-9.3, 10.39, [[1949, 'Kankan', 2]], 'kankan'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [139.69, 35.69, [[1868, 'Tokio', 5]], 'tokio'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [-89.6, 20.1, [[1562, 'Maní', 2], [1700, '', 0]], 'mani']
],
scenes: [
{ short: 'Los inventos', title: 'Tres o cuatro veces desde cero', world: true, towns: ['uruk', 'abidos', 'mohenjo', 'cnosos', 'anyang', 'alban'],
areas: [
{ label: 'cuneiforme', color: '#b8652a', grow: 120, names: [[47, 36.5, -3100]], at: [[45, 32, 420, -3300]] },
{ label: 'jeroglíficos', color: '#d9b310', grow: 100, names: [[26, 22.5, -3100]], at: [[31.5, 28.5, 320, -3250], [32.3, 25, 300, -3250]] },
{ label: 'signos del Indo', color: '#7d3f8c', grow: 100, names: [[72, 21.5, -2500, -1900]], at: [[69.5, 28, 480, -2600, -1850]] },
{ label: 'escrituras de Creta', color: '#8a6fc0', grow: 80, names: [[18, 39.5, -1800, -1150]], at: [[24.5, 36.5, 260, -1900, -1150]] },
{ label: 'caracteres chinos', color: '#c2452d', grow: 80, names: [[112, 40.5, -1200]], at: [[113, 35, 520, -1290]] },
{ label: 'Mesoamérica', color: '#8a3f5a', grow: 80, names: [[-97, 22.5, -700]], at: [[-95.5, 17.3, 430, -850]] }],
key: [['area', '#b8652a', 'cuneiforme'], ['area', '#d9b310', 'jeroglíficos egipcios'], ['area', '#c2452d', 'escritura china'], ['area', '#8a3f5a', 'olmecas, zapotecas y mayas'], ['area', '#7d3f8c', 'Indo, sin descifrar']],
sure: 'Mesopotamia, China y Mesoamérica la inventaron seguro por su cuenta. Egipto, quizá también, o quizá conocía la idea. Nadie ha leído los signos del Indo ni el lineal A de Creta, y se discute si los del Indo son escritura.',
sources: ['History of writing', 'Cuneiform', 'Egyptian hieroglyphs', 'Oracle bone script', 'Mesoamerican writing systems', 'Indus script', 'Linear A'],
beats: [
{ from: -3320, to: -1900, seconds: 14, box: [-10, 8, 125, 48], text: 'No empezó un poeta, empezó un contable. En Uruk apuntan en barro cuánta cebada y cuánta cerveza. El paso genial es usar un dibujo por su sonido, como si con un sol y un dado escribiéramos «soldado».' },
{ from: -1880, to: -400, seconds: 14, box: TIERRA, text: 'En China, los reyes preguntan a sus muertos sobre huesos. En México, otros pueblos llegan solos a la misma idea. El resto del mundo la copiará: inventar la escritura desde cero es rarísimo.' }
] },
{ short: 'El alfabeto', title: 'Veintidós signos para todo', towns: ['serabit', 'biblos', 'ugarit', 'tiro', 'atenas', 'roma', 'pite', 'cartago', 'cnosos', 'abidos', 'perse'],
areas: [{ label: 'fenicio', color: '#a3314f', grow: 60, names: [[38.3, 34.6, -1050, -560]], at: [[35.6, 33.8, 110, -1100], [33, 35, 90, -850], [10.3, 36.3, 200, -800], [13, 37.7, 90, -750], [8.7, 39.3, 110, -750], [-5.2, 36.6, 130, -750]] }, { label: 'griego', color: '#8a6fc0', grow: 60, names: [[23.5, 41, -700]], at: [[22.5, 38.3, 240, -780], [27, 38.3, 140, -760], [15.5, 38, 150, -700], [17.5, 40.2, 110, -680]] }, { label: 'etrusco y latín', color: '#4a86c5', grow: 50, names: [[10.3, 44.2, -620]], at: [[11.7, 42.5, 140, -680]] }, { label: 'arameo', color: '#c9a24a', grow: 80, names: [[44, 30.2, -600]], at: [[37.5, 35.3, 210, -950], [43.5, 34, 330, -750], [36, 32, 140, -650], [51, 32, 420, -520]] }],
moves: [
{ path: [[33.5, 29.2, -1800], [34.6, 31.3, -1500], [35.5, 34, -1100]], label: 'nace el alfabeto', color: OCRE, icon: 'gente', rough: true, width: 5, until: -850 },
{ path: [[35.3, 33.5, -900], [30, 35.4, -850], [24, 37.6, -800]], label: 'a Grecia', color: AZUL, icon: 'barco', width: 6, until: -500 },
{ path: [[23.5, 37.7, -780], [18, 38, -770], [13.9, 40.6, -760], [12.2, 42, -680]], label: 'a Italia', color: AZUL, icon: 'barco', width: 6 }
],
key: [['area', '#a3314f', 'fenicio'], ['area', '#8a6fc0', 'griego'], ['area', '#4a86c5', 'etrusco y latino'], ['area', '#c9a24a', 'arameo']],
sure: 'Las inscripciones del Sinaí son de hacia 1850 a. C. y se leen solo a medias. Cuándo pasó el alfabeto a Grecia se discute: lo normal es entre 850 y 775 a. C. La copa de Pitecusas, de hacia 730, tiene unos de los versos griegos más antiguos.',
sources: ['Proto-Sinaitic script', 'Phoenician alphabet', 'History of the Greek alphabet', 'Aramaic alphabet', 'Old Italic scripts', "Nestor's Cup (Pithekoussai)"],
beats: [
{ from: -1850, to: -900, seconds: 13, box: [22, 25, 50, 39], text: 'Unos trabajadores cananeos ven los jeroglíficos en las minas del Sinaí y no saben leerlos. Toman el dibujo de un buey, alef, y lo usan solo para su primer sonido. Pon ese buey cabeza abajo: es nuestra A.' },
{ from: -890, to: -420, seconds: 14, box: [-7, 27, 54, 46], text: 'Los fenicios escriben solo consonantes. A los griegos les sobran unas cuantas y las convierten en vocales. Ya se puede escribir cualquier cosa tal como suena. De ahí sale el latino, y del arameo, el hebreo y el árabe.' }
] },
{ short: 'La familia de la India', title: 'Del brahmi a Bali', field: 'todas', towns: ['patali', 'changan', 'roma', 'perse', 'atenas', 'lhasa', 'armenia', 'alban'],
moves: [
{ path: [[85, 25, -240], [80, 20, -220], [78, 11, -150], [80.5, 7.8, -100]], label: 'brahmi', color: OCRE, icon: 'gente', width: 6, until: 300 },
{ path: [[80.5, 13, 300], [90, 9, 350], [102, 9, 420], [105, 12.5, 480]], label: 'al sudeste', color: OCRE, icon: 'barco', width: 6 },
{ path: [[81, 12, 330], [95, 3, 400], [107.5, -6.3, 440]], label: '', color: OCRE, icon: 'barco', width: 5 },
{ path: [[85, 26, 620], [87, 28, 630], [91, 29.6, 645]], label: 'al Tíbet', color: OCRE, icon: 'gente', width: 5 }
],
events: [{ year: -258, at: [77, 29.5], text: 'edictos de Ashoka', kind: 'lugar', until: -30, pulse: 20 }, { year: 405, at: [44.3, 40.2], text: 'Mesrop crea el alfabeto armenio, 405', kind: 'lugar', until: 690, pulse: 15 }],
key: [['area', '#e08a1e', 'escrituras hijas del brahmi'], ['area', '#c2452d', 'caracteres chinos'], ['area', '#c9a24a', 'arameo y parientes'], ['area', '#4a86c5', 'latino'], ['area', '#a9a48f', 'sin escritura propia']],
sure: 'El brahmi se conoce desde los edictos de Ashoka, hacia 260 a. C. De dónde salió se discute: muchos ven influencia aramea, otros una invención india. «Sin escritura» quiere decir que no se han hallado textos, no que no hubiera literatura oral.',
sources: ['Brahmi script', 'Brahmic scripts', 'Edicts of Ashoka', 'Pallava script', 'Tibetan script', 'Mesrop Mashtots'],
beats: [
{ from: -290, to: 250, seconds: 12, box: VIEJO, text: 'El emperador Ashoka manda grabar en rocas y columnas que se arrepiente de la guerra. Lo hace en brahmi. Cada letra lleva ya su vocal, y los signos se ordenan por el sitio de la boca donde se pronuncian. Es ciencia de hace 2.300 años.' },
{ from: 260, to: 740, seconds: 14, text: 'Monjes y mercaderes la llevan en barco. De la misma madre salen el devanagari del hindi, el tamil, el tibetano, el tailandés, el birmano, el jemer y el javanés. Las curvas vienen de las hojas de palma, que se rompían con las líneas rectas.' }
] },
{ short: 'La escritura china', title: 'Un mismo texto, muchas lenguas', towns: ['changan', 'anyang', 'seul', 'kioto', 'hanoi', 'pekin'],
polities: { 'Qin Dynasty': ['Qin', '#5a5a66', []], 'Han Dynasty': ['China', '#c2452d', []], 'Tang Dynasty': ['China', '#c2452d', []], 'Joseon': ['Corea', '#f0603a', []], 'Ming Dynasty': ['China', '#c2452d', []], 'Nara Japan': ['Japón', '#d9748f', []], 'Heian Japan': ['Japón', '#d9748f', []], 'Ashikaga Shogunate': ['Japón', '#d9748f', []], 'Kamakura Shogunate': ['Japón', '#d9748f', []] },
moves: [
{ path: [[110, 34.5, -100], [118, 38, -50], [126, 38.5, 200], [128, 36, 380], [135.5, 34.8, 500]], label: 'caracteres', color: ROJO, icon: 'gente', width: 6, until: 900 },
{ path: [[111, 30, -110], [109, 24, -60], [106, 21.2, 50]], label: '', color: ROJO, icon: 'gente', width: 5, until: 900 }
],
events: [{ year: -215, at: [108.94, 34.34], text: 'Qin unifica los signos', kind: 'lugar', until: -60, pulse: 15 }, { year: 905, at: [135.77, 35.01], text: 'las damas escriben en kana', kind: 'lugar', until: 1150, pulse: 20 }, { year: 1446, at: [126.98, 37.57], text: 'Sejong publica el hangul, 1446', kind: 'lugar', pulse: 15 }],
key: [['line', ROJO, 'camino de los caracteres']],
sure: 'Bien documentado. Saber cuánta gente leía en cada época es mucho más difícil. El hangul se creó hacia 1443 y se publicó en 1446; el libro que lo explica se encontró en 1940.',
sources: ['Chinese characters', 'Chinese family of scripts', 'Kana', 'Hangul', 'Hunminjeongeum', 'Chữ Nôm'],
beats: [
{ from: -230, to: 650, seconds: 13, box: [97, 15, 146, 46], text: 'El primer emperador obliga a escribir igual en todas partes. Un cantonés y un pequinés no se entienden hablando, pero leen la misma carta. Corea, Japón y Vietnam toman los signos para lenguas que no se parecen en nada al chino.' },
{ from: 700, to: 1500, seconds: 15, text: 'En Japón, las mujeres de la corte simplifican unos cuantos signos y los usan por su sonido: es el kana. En Corea, el rey Sejong inventa un alfabeto donde la letra dibuja la forma de la lengua en la boca. Los letrados protestan: así leería cualquiera.' }
] },
{ short: 'Libros sagrados', title: 'La fe elige la letra', field: 'todas', towns: ['meca', 'bagdad', 'const', 'preslav', 'roma', 'lhasa', 'maguncia', 'mani', 'kioto', 'seul', 'changan'],
moves: [
{ path: [[40, 22, 640], [45, 33, 660], [60, 37, 720], [68, 39, 760]], label: 'árabe', color: VERDE, icon: 'gente', width: 6, until: 1100 },
{ path: [[36, 30.5, 650], [20, 32, 700], [0, 34, 730], [-5, 16, 1050], [8, 12.5, 1200]], label: '', color: VERDE, icon: 'gente', width: 5, until: 1400 },
{ path: [[28.5, 41.5, 863], [24, 43, 890], [30.5, 50, 990], [38, 56, 1050]], label: 'cirílico', color: MORADO, icon: 'gente', width: 6, until: 1400 },
{ path: [[88, 43, 1180], [105, 47.5, 1206]], label: 'mongol', color: '#5f7a1a', icon: 'gente', width: 5, until: 1450 },
{ path: [[-6, 36.5, 1495], [-40, 22, 1510], [-75, 20, 1525], [-98, 19.5, 1545]], label: 'latino', color: AZUL, icon: 'barco', width: 5 }
],
events: [{ year: 1453, at: [8.27, 50], text: 'imprenta de Gutenberg', kind: 'lugar', until: 1650, pulse: 20 }, { year: 1562, at: [-89.6, 20.1], text: 'queman los libros mayas, 1562', kind: 'batalla', pulse: 15 }],
key: [['area', '#2f8f5b', 'árabe'], ['area', '#6d4f9f', 'cirílico'], ['area', '#4a86c5', 'latino'], ['area', '#8fa83a', 'mongol'], ['area', '#8a3f5a', 'maya']],
sure: 'Las fechas de los grandes cambios son conocidas. El color indica la escritura principal de quien sabía escribir, que era poca gente. De los libros mayas solo se salvaron cuatro.',
sources: ['Spread of the Latin script', 'Arabic script', 'Early Cyrillic alphabet', 'Glagolitic script', 'Mongolian script', 'Maya codices', 'Movable type'],
beats: [
{ from: 620, to: 1150, seconds: 14, box: VIEJO, text: 'Mira un mapa de alfabetos y verás uno de religiones. Donde llega el Corán, letra árabe, también para el persa o el turco. Donde bautiza Roma, letra latina; donde bautiza Constantinopla, cirílica. Serbios y croatas hablan casi igual y escriben distinto.' },
{ from: 1160, to: 1690, seconds: 14, box: [-115, -36, 145, 62], text: 'Gengis Kan, que no sabía leer, encarga una escritura para los mongoles. Un fraile, Diego de Landa, quema los libros mayas en Yucatán, y sus propios apuntes ayudarán, cuatro siglos después, a descifrarlos.' }
] },
{ short: 'Hoy', title: 'Cambiar de letra es cambiar de bando', field: 'todas', towns: ['tuske', 'ankara', 'hanoi', 'kankan', 'pekin', 'tokio', 'seul', 'const'],
moves: [
{ path: [[38, 56, 1936], [52, 51, 1937], [66, 44, 1938], [70, 40, 1940]], label: 'cirílico por orden de Stalin', color: MORADO, icon: 'gente', width: 5, until: 1985 }
],
events: [{ year: 1821, at: [-84.3, 35.5], text: 'Sequoyah: silabario cheroqui', kind: 'lugar', until: 1900, pulse: 8 }, { year: 1928.9, at: [32.86, 39.93], text: 'Atatürk cambia el alfabeto, 1928', kind: 'lugar', until: 1975, pulse: 6 }, { year: 1949, at: [-9.3, 10.39], text: 'Kanté inventa el n’ko', kind: 'lugar', until: 2015, pulse: 6 }, { year: 1956, at: [116.4, 39.9], text: 'caracteres simplificados', kind: 'lugar', until: 2005, pulse: 6 }],
key: [['area', '#4a86c5', 'latino'], ['area', '#6d4f9f', 'cirílico'], ['area', '#2f8f5b', 'árabe'], ['area', '#e08a1e', 'hijas del brahmi'], ['area', '#c2452d', 'caracteres chinos'], ['area', '#d9748f', 'kanji y kana'], ['area', '#f0603a', 'hangul'], ['area', '#b8652a', 'etíope'], ['area', '#8d8468', 'sin pintar: hielo y desierto']].slice(0, 8),
sure: 'Fechas oficiales conocidas. En muchos lugares conviven varias escrituras: la India usa más de diez, y Mongolia está recuperando la suya junto al cirílico.',
sources: ['Cherokee syllabary', 'Turkish alphabet reform', 'Cyrillization in the Soviet Union', "N'Ko script", 'Vietnamese alphabet', 'Simplified Chinese characters', 'Literacy'],
beats: [
{ from: 1805, to: 1945, seconds: 14, box: TIERRA, text: 'Sequoyah no sabe leer inglés, pero ve que los blancos hablan con hojas. En doce años inventa 85 signos para el cheroqui, y su pueblo aprende en meses. Atatürk quita las letras árabes a los turcos en un otoño: los nietos ya no leen las cartas de los abuelos.' },
{ from: 1946, to: 2024, seconds: 14, text: 'En 1820 sabía leer una de cada diez personas. Hoy, casi nueve de cada diez adultos. Y medio mundo ha vuelto a los dibujos: el emoji nació en Japón, donde nunca se dejó del todo de escribir con imágenes.' }
] }
] };
})();
