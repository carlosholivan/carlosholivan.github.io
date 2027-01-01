/* The main religion of each part of the world from 600 BC to now. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var TIERRA = [-168, -54, 178, 70], VIEJO = [-18, -8, 146, 60], ATLANTICO = [-125, -45, 60, 62];
// Places that share the same history: g(history, [points]).
var places = [];
function g(line, points) { points.forEach(function (p) { places.push([p[0], p[1], line]); }); }
// Europe
g([[-600, 'loc'], [370, 'cat']], [[12.5, 42], [15, 37.8], [9, 45.3], [2, 47], [-1, 44.5], [5, 44], [16.5, 41]]);
g([[-600, 'loc'], [370, 'cat'], [800, 'sun'], [1240, 'cat']], [[-4.5, 37.8], [-1, 38.8], [-8.3, 38.5]]);
g([[-600, 'loc'], [380, 'cat']], [[-7.5, 42.8], [-3.5, 42.8], [2, 42]]);
g([[-600, 'loc'], [480, 'cat']], [[-8, 53.3], [5, 50.3]]);
g([[-600, 'loc'], [690, 'cat'], [1560, 'pro']], [[-1.5, 52.5], [-4, 56.8], [-3, 54.5]]);
g([[-600, 'loc'], [780, 'cat'], [1550, 'pro'], [1990, 'nad']], [[10, 53], [12, 52], [5.5, 52.7]]);
g([[-600, 'loc'], [740, 'cat']], [[11.5, 48.3], [14.5, 47]]);
g([[-600, 'loc'], [1010, 'cat'], [1550, 'pro']], [[9.5, 56], [9, 60.5], [14, 64], [-19, 64.8], [15.5, 58.5]]);
g([[-600, 'loc'], [1170, 'cat'], [1560, 'pro']], [[25, 62.5], [25.5, 58.8]]);
g([[-600, 'loc'], [1700, 'pro']], [[25, 68.5]]);
g([[-600, 'loc'], [1000, 'cat']], [[19.5, 52], [19, 47]]);
g([[-600, 'loc'], [950, 'cat'], [1960, 'nad']], [[15, 49.8]]);
g([[-600, 'loc'], [1390, 'cat']], [[24, 55.3]]);
g([[-600, 'loc'], [350, 'ort']], [[22.5, 39], [24, 41.5], [34, 35]]);
g([[-600, 'loc'], [350, 'ort'], [620, 'loc'], [870, 'ort']], [[21, 43.8], [25.5, 43], [26, 46]]);
g([[-600, 'loc'], [350, 'ort'], [620, 'loc'], [870, 'ort'], [1620, 'sun']], [[20, 41.2], [18, 44.2]]);
g([[-600, 'loc'], [1000, 'ort']], [[30.5, 50.4], [36, 50], [31, 54], [39, 56], [31, 58.5], [40, 52.5], [42, 58.5]]);
g([[-600, 'loc'], [1000, 'sun'], [1800, 'ort']], [[47, 48.5]]);
g([[-600, 'loc'], [940, 'sun']], [[50, 55]]);
g([[-600, 'loc'], [1350, 'sun'], [1830, 'ort']], [[35, 46.3]]);
g([[-600, 'loc'], [1500, 'ort']], [[45, 63], [55, 60.5]]);
// Near East and Iran
g([[-600, 'loc'], [330, 'ort'], [1180, 'sun']], [[30, 39.5], [34.5, 38.8], [28, 38], [38, 38.6]]);
g([[-600, 'loc'], [330, 'ort']], [[44.5, 40.3], [43.5, 42]]);
g([[-600, 'loc'], [360, 'ort'], [900, 'sun']], [[37, 35], [36.2, 31.5]]);
g([[-600, 'jud'], [300, 'ort'], [930, 'sun'], [1955, 'jud']], [[35, 31.7]]);
g([[-600, 'loc'], [370, 'ort'], [960, 'sun']], [[31, 30.4], [32, 26]]);
g([[-600, 'loc'], [380, 'ort'], [820, 'sun']], [[22, 32]]);
g([[-600, 'loc'], [630, 'sun']], [[40, 22.5], [43, 25.5], [49, 21], [57, 22.5], [45.5, 30.5]].slice(0, 4));
g([[-600, 'loc'], [450, 'ort'], [830, 'sun'], [1850, 'chi']], [[45, 32.3]]);
g([[-600, 'loc'], [400, 'jud'], [630, 'sun']], [[45, 15.5]]);
g([[-600, 'zor'], [870, 'sun'], [1560, 'chi']], [[52, 32.5], [50, 35.5], [57, 30], [59, 35.5], [48, 38.5]]);
g([[-600, 'loc'], [1000, 'sun']], [[57, 45], [66, 47.5], [73, 49.5]].slice(0, 1));
g([[-600, 'zor'], [850, 'sun']], [[62, 37.5], [65, 39.5], [60.5, 42]]);
g([[-600, 'zor'], [50, 'bud'], [920, 'sun']], [[67, 35.5], [69.5, 34]]);
g([[-600, 'loc'], [1300, 'sun']], [[66, 47.5], [74, 44]]);
// North and west Africa
g([[-600, 'loc'], [350, 'cat'], [800, 'sun']], [[9.7, 36], [3, 35.8]]);
g([[-600, 'loc'], [780, 'sun']], [[-6.5, 33], [1, 31]]);
g([[-600, 'loc'], [1000, 'sun']], [[6, 24], [18, 26], [-8, 24], [13, 19]]);
g([[-600, 'loc'], [1080, 'sun']], [[-14, 15.5], [-4, 16], [3, 16]]);
g([[-600, 'loc'], [1820, 'sun']], [[-10, 11.5], [-4.5, 12.8], [7, 12.3], [13, 12.5]]);
g([[-600, 'loc'], [1930, 'cat']], [[-3, 6.5], [6, 6], [11.5, 4], [-9, 6.5]]);
g([[-600, 'loc'], [560, 'ort'], [1450, 'sun']], [[32, 18], [32.5, 14.5]]);
g([[-600, 'loc'], [350, 'ort']], [[38.8, 13], [38, 10]]);
g([[-600, 'loc'], [1050, 'sun']], [[45, 9], [46, 4], [41.5, 8]]);
g([[-600, 'loc'], [1150, 'sun']], [[40, -4], [39.6, -9.5]]);
g([[-600, 'loc'], [1960, 'cat']], [[30, 7.5], [22, 5]]);
g([[-600, 'loc'], [1930, 'cat']], [[16, -3], [24, -4], [30, -2.5], [18, -12], [25, 1.5], [33, -6], [29, -14]]);
g([[-600, 'loc'], [1930, 'pro']], [[36.5, 0], [34, -13], [30, -19], [17, -22], [23, -24]]);
g([[-600, 'loc'], [1900, 'pro']], [[28, -27], [20, -32], [29, -31]]);
g([[-600, 'loc'], [1920, 'pro']], [[47, -19], [45.5, -23.5]]);
// South Asia
g([[-600, 'hin'], [-150, 'bud'], [600, 'hin']], [[85, 25.3], [78, 21]]);
g([[-600, 'hin']], [[79, 27.5], [73, 26.5], [76, 23.5], [72, 22.5], [75, 19], [77, 15], [78, 11], [82, 17.5], [84.5, 20.5], [82, 27.7]]);
g([[-600, 'hin'], [-50, 'bud'], [950, 'hin'], [1400, 'sun']], [[72.5, 33.5]]);
g([[-600, 'hin'], [-50, 'bud'], [800, 'sun']], [[68.5, 26]]);
g([[-600, 'hin'], [1350, 'sun']], [[71, 30], [66, 28.5]]);
g([[-600, 'hin'], [1780, 'sij']], [[75.5, 31]]);
g([[-600, 'loc'], [200, 'bud'], [1400, 'sun']], [[75, 34.3]]);
g([[-600, 'loc'], [300, 'bud'], [1130, 'hin'], [1500, 'sun']], [[90.3, 24], [89, 25.8]]);
g([[-600, 'loc'], [-220, 'bud']], [[80.7, 7.5]]);
g([[-600, 'loc'], [850, 'hin']], [[92.5, 26.3]]);
g([[-600, 'loc'], [780, 'bud']], [[91, 29.5], [85, 31.5], [97, 32], [90.5, 27.4]]);
// Central and East Asia
g([[-600, 'loc'], [150, 'bud'], [1450, 'sun']], [[87, 42.5]]);
g([[-600, 'loc'], [100, 'bud'], [1000, 'sun']], [[78, 38.5]]);
g([[-600, 'loc'], [1590, 'bud']], [[105, 47], [113, 46], [97, 49], [110, 52.5]]);
g([[-600, 'chn']], [[113.5, 34.5], [109, 34.5], [117, 36], [115, 39], [112.5, 29], [118.5, 31], [104, 30.5]]);
g([[-600, 'loc'], [-50, 'chn']], [[113.5, 23.5], [118, 26], [108, 23.5], [106, 27]]);
g([[-600, 'loc'], [900, 'bud']], [[101, 24.5]]);
g([[-600, 'loc'], [1700, 'chn']], [[121, 24], [125, 44], [124, 48]]);
g([[-600, 'loc'], [450, 'bud'], [1450, 'chn']], [[127.5, 37], [127, 39.5]]);
g([[-600, 'loc'], [700, 'jap']], [[135.5, 34.8], [139.5, 36], [131, 33], [140.5, 39]]);
g([[-600, 'loc'], [1880, 'jap']], [[143, 43.4]]);
g([[-600, 'loc'], [1000, 'chn']], [[105.8, 21], [107.5, 16]]);
g([[-600, 'loc'], [500, 'hin'], [1500, 'chn']], [[108.5, 13]]);
g([[-600, 'loc'], [300, 'bud']], [[96, 21], [95.5, 17.5], [100.5, 15]]);
g([[-600, 'loc'], [450, 'hin'], [1270, 'bud']], [[104.5, 12.8], [103, 17]]);
g([[-600, 'loc'], [1290, 'bud']], [[99.5, 19]]);
g([[-600, 'loc'], [600, 'bud'], [1350, 'sun']], [[103.5, -2], [102, 4]]);
g([[-600, 'loc'], [500, 'hin'], [1520, 'sun']], [[107.5, -6.8], [111.5, -7.5]]);
g([[-600, 'loc'], [700, 'hin']], [[115.2, -8.4]]);
g([[-600, 'loc'], [1560, 'sun']], [[114.5, -2.5], [120, -4.5], [124.5, 7.2], [127.5, 0.5]]);
g([[-600, 'loc'], [1640, 'cat']], [[121, 15.5], [123, 11], [124, -9]]);
g([[-600, 'loc'], [1950, 'pro']], [[141, -5], [146, -6.5], [116, 2.5]]);
// Siberia and Oceania
g([[-600, 'loc'], [1780, 'ort']], [[63, 56], [75, 56], [88, 56], [105, 56.5], [70, 64], [130, 62], [100, 65], [135, 50], [158, 56], [82, 63], [115, 62], [145, 64], [117, 55], [165, 66], [96, 60], [142, 57]]);
g([[-600, 'loc'], [1860, 'pro'], [2016, 'nad']], [[150, -33], [145, -37.5], [151, -26], [117, -32], [138, -34.5]]);
g([[-600, 'loc'], [1910, 'pro'], [2016, 'nad']], [[133, -24], [122, -21], [134, -14], [143, -18]]);
g([[-600, 'loc'], [1860, 'pro'], [2013, 'nad']], [[175, -39], [170, -45]]);
// Americas
g([[-600, 'loc'], [1580, 'cat']], [[-99, 19.5], [-96.5, 17], [-90, 15], [-103, 21], [-85, 12], [-72.5, -13.5], [-77, -11], [-78.5, -1], [-67.5, -17.5], [-74, 5], [-67, 9.5], [-77, 21.5], [-70.5, 18.9]]);
g([[-600, 'loc'], [1650, 'cat']], [[-89.5, 20], [-106, 27], [-71, -32], [-64.5, -29], [-58, -33.5], [-57, -25]]);
g([[-600, 'loc'], [1640, 'cat']], [[-39, -12], [-36, -8.5], [-43.5, -21.5], [-50, -24]]);
g([[-600, 'loc'], [1820, 'cat']], [[-52, -14], [-47, -5], [-52, -30.5], [-66, -39]]);
g([[-600, 'loc'], [1900, 'cat']], [[-60, -3], [-68, -7], [-57, -9], [-66, 3], [-70, -49]]);
g([[-600, 'loc'], [1690, 'cat']], [[-72, 47.5]]);
g([[-600, 'loc'], [1690, 'pro']], [[-72, 42.5], [-77, 38.5], [-79, 35]]);
g([[-600, 'loc'], [1810, 'pro']], [[-85, 39], [-85, 33.5], [-81, 44], [-90, 35.5]]);
g([[-600, 'loc'], [1880, 'pro']], [[-97, 40], [-97, 32.5], [-105, 41], [-98, 47.5], [-120, 46], [-113, 41], [-105, 52], [-114, 53]]);
g([[-600, 'loc'], [1780, 'cat'], [1880, 'pro']], [[-120, 37], [-109, 34]]);
g([[-600, 'loc'], [1910, 'pro']], [[-152, 63], [-125, 62], [-95, 58], [-75, 58], [-50, 66]]);

var TODOS = {
loc: ['religiones locales', '#8d8468', [[20, -2, -600, 1900], [-100, 42, -600, 1800], [-60, -10, -600, 1560], [134, -24, -600, 1860], [95, 60, -600, 1740], [12, 52, -600, 700]]],
hin: ['hinduismo', '#e08a1e', [[78, 20.5]]],
bud: ['budismo', '#d9b310', [[82, 24, -140, 500], [91, 32, 800, 2100], [101, 17.5, 1300, 2100], [106, 46.5, 1620, 2100]]],
chn: ['tradiciones\nchinas', '#c2452d', [[112, 31.5]]],
jap: ['sinto y budismo', '#d9748f', [[137, 37.5]]],
zor: ['zoroastrismo', '#b8652a', [[56, 33]]],
jud: ['judaísmo', '#3d55a5', []],
cat: ['católicos', '#4a86c5', [[3, 45, 400, 2100], [-63, -18, 1600, 2100], [-103, 23, 1620, 2100], [22, -5, 1945, 2100]]],
ort: ['ortodoxos\ny de Oriente', '#7a5bb0', [[34, 39, 380, 1100], [37, 54, 1040, 2100], [95, 60, 1800, 2100]]],
pro: ['protestantes', '#4fb0c6', [[14, 61, 1570, 2100], [-97, 40, 1890, 2100], [134, -24, 1915, 2005], [24, -27, 1935, 2100]]],
sun: ['suníes', '#2f8f5b', [[42, 24, 650, 2100], [5, 23, 1010, 2100], [110, -3, 1580, 2100], [66, 44, 1320, 2100]]],
chi: ['chiíes', '#1c5f4a', [[54, 32.5, 1580, 2100]]],
sij: ['sijes', '#f0603a', []],
nad: ['sin religión', '#a9b2ba', [[134, -25, 2018, 2100]]]
};
(window.RELATOS = window.RELATOS || {})['religiones'] = {
title: 'Las religiones del mundo', maps: ['mundo'], rank: 1, places: places,
lead: 'Qué religión era la principal en cada lugar, desde los dioses locales de hace 2.600 años hasta hoy. Seis mapas.',
fields: { todas: { span: 60, box: [-169, -55, 179, 71], reach: 13, wide: 400, kinds: TODOS, places: places } },
towns: [
[82.99, 25.38, [[-600, 'Sarnath', 2], [1200, '', 0]], 'sarnath'], [35.23, 31.78, [[-600, 'Jerusalén', 4]], 'jeru'], [22.5, 38.48, [[-600, 'Delfos', 2], [390, '', 0]], 'delfos'], [117, 35.6, [[-551, 'Qufu', 2], [100, '', 0]], 'qufu'], [52.9, 29.9, [[-515, 'Persépolis', 3], [-330, '', 0]], 'persepolis'], [-92.95, 18.1, [[-900, 'La Venta', 2], [-400, '', 0]], 'venta'], [32.65, 25.7, [[-600, 'Karnak', 3], [300, '', 0]], 'karnak'],
[39.83, 21.42, [[570, 'La Meca', 4]], 'meca'], [12.48, 41.9, [[-500, 'Roma', 5]], 'roma'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [85, 24.7, [[-500, 'Bodh Gaya', 2]], 'gaya'], [85.44, 25.14, [[450, 'Nalanda', 3], [1200, '', 0]], 'nalanda'], [108.9, 34.3, [[-200, "Chang'an", 4], [1370, "Xi'an", 4]], 'changan'], [135.8, 34.7, [[710, 'Nara', 3]], 'nara'], [110.2, -7.6, [[800, 'Borobudur', 2], [1000, '', 0]], 'boro'], [103.87, 13.4, [[900, 'Angkor', 4], [1431, '', 0]], 'angkor'], [38.72, 14.13, [[300, 'Aksum', 3], [950, '', 0]], 'aksum'], [39.04, 12.03, [[1200, 'Lalibela', 2]], 'lalibela'],
[30.52, 50.45, [[900, 'Kiev', 4]], 'kiev'], [-3, 16.77, [[1100, 'Tombuctú', 3]], 'tombuctu'], [91.1, 29.65, [[640, 'Lhasa', 3]], 'lhasa'], [12.65, 51.87, [[1500, 'Wittenberg', 3]], 'witt'], [-99.13, 19.43, [[1325, 'Tenochtitlan', 4], [1522, 'México', 5]], 'mexico'], [-71.97, -13.52, [[1200, 'Cuzco', 4]], 'cuzco'], [73.9, 15.5, [[1510, 'Goa', 3]], 'goa'], [74.88, 31.62, [[1577, 'Amritsar', 3]], 'amritsar'], [-71.06, 42.36, [[1630, 'Boston', 4]], 'boston'], [4.27, 7.49, [[1000, 'Ife', 3]], 'ife'], [-38.5, -12.97, [[1549, 'Salvador', 4]], 'salvador'], [37.62, 55.75, [[1450, 'Moscú', 5]], 'moscu'], [50.88, 34.64, [[1500, 'Qom', 3]], 'qom'], [-118.24, 34.05, [[1850, 'Los Ángeles', 4]], 'la'], [126.98, 37.57, [[1400, 'Seúl', 4]], 'seul']
],
scenes: [
{ short: 'Mil dioses', title: 'Cada lugar tenía los suyos', field: 'todas', towns: ['sarnath', 'jeru', 'delfos', 'qufu', 'persepolis', 'venta', 'karnak'],
names: [[-8, 7, 'dioses del cielo y antepasados', -600, -300], [68, 26, 'los Vedas', -600, -420], [128, 31, 'culto a los antepasados', -600, -300]],
events: [{ year: -540, at: [56, 36.5], text: 'Zoroastro: el bien contra el mal', kind: 'lugar', until: -430, pulse: 20 }, { year: -515, at: [35.23, 31.78], text: 'Israel: un solo Dios', kind: 'lugar', until: -400, pulse: 20 }, { year: -440, at: [82.99, 25.38], text: 'Buda enseña', kind: 'lugar', until: -260, pulse: 20 }, { year: -490, at: [117, 35.6], text: 'Confucio enseña', kind: 'lugar', until: -260, pulse: 20 }],
key: [['area', '#8d8468', 'religiones locales, miles de ellas'], ['area', '#e08a1e', 'religión védica, raíz del hinduismo'], ['area', '#b8652a', 'zoroastrismo'], ['area', '#c2452d', 'tradiciones chinas']],
sure: 'El mapa pinta la religión principal de cada zona, no la única. Casi ningún pueblo de entonces dejó escrito en qué creía. «Religiones locales» junta miles de creencias distintas. Las fechas de Buda y sobre todo las de Zoroastro se discuten: él pudo vivir antes del 1000 a. C.',
sources: ['Axial Age', 'Animism', 'Historical Vedic religion', 'Zoroastrianism', 'Ancestor veneration in China'],
beats: [
{ from: -595, to: -400, seconds: 13, box: TIERRA, text: 'Durante casi toda la historia, los dioses eran de un sitio: un río, una ciudad, una familia. Nadie pensaba en convertir al vecino. Viajar era saludar a dioses nuevos.' },
{ from: -395, to: -230, seconds: 12, box: VIEJO, text: 'En pocos siglos aparecen en Persia, la India, China, Israel y Grecia maestros que preguntan otra cosa: cómo debe vivir cualquier persona, sea de donde sea. De esas preguntas salen casi todas las religiones de hoy.' }
] },
{ short: 'Dos que viajan', title: 'Budismo y cristianismo salen de casa', field: 'todas', towns: ['gaya', 'jeru', 'roma', 'const', 'changan', 'aksum', 'persepolis', 'nalanda'],
moves: [
{ path: [[85, 25, -250], [80, 29, -200], [72.5, 34, -100], [75, 39, 30], [90, 41, 90], [108, 34.5, 150]], label: 'budismo', color: '#8a6a00', icon: 'gente', width: 6, until: 420 },
{ path: [[84, 23, -245], [81, 13, -240], [80.6, 8.5, -235]], label: '', color: '#8a6a00', icon: 'barco', width: 5, until: 100 },
{ path: [[35.2, 31.8, 35], [34, 36.5, 48], [24, 38, 55], [13, 41.5, 62]], label: 'cristianismo', color: '#254f8a', icon: 'gente', width: 6, until: 420 },
{ path: [[35, 31.6, 50], [32, 30, 100], [34, 22, 280], [38.6, 14.3, 335]], label: '', color: '#254f8a', icon: 'gente', width: 4, until: 480 }
],
events: [{ year: -258, at: [85.1, 25.6], text: 'Ashoka envía misioneros', kind: 'lugar', until: -60, pulse: 20 }, { year: 313, at: [9.2, 45.5], text: 'Roma permite el cristianismo, 313', kind: 'lugar', until: 440, pulse: 15 }, { year: 301, at: [44.5, 40.3], text: 'Armenia, primer reino cristiano', kind: 'lugar', until: 430, pulse: 15 }],
key: [['area', '#d9b310', 'budismo'], ['area', '#4a86c5', 'cristianismo latino'], ['area', '#7a5bb0', 'cristianismo de Oriente'], ['line', '#8a6a00', 'camino del budismo'], ['line', '#254f8a', 'camino del cristianismo']],
sure: 'Las rutas generales están documentadas. Hacia el año 300 los cristianos eran una minoría, quizá un 10 % del Imperio romano. El budismo convivía en los mismos lugares con los cultos védicos, así que el color amarillo de la India indica peso, no mayoría segura.',
sources: ['Silk Road transmission of Buddhism', 'Ashoka', 'Christianity in the 1st century', 'Edict of Milan', 'Christianization of the Roman Empire'],
beats: [
{ from: -270, to: 120, seconds: 14, box: VIEJO, text: 'El budismo es la primera religión que envía misioneros a otros pueblos. No pide dejar a tus dioses: ofrece una manera de sufrir menos. Con los mercaderes llega a Sri Lanka, a Asia central y a China.' },
{ from: 130, to: 480, seconds: 14, text: 'El cristianismo nace dentro del judaísmo y admite a cualquiera: esclavos, mujeres, extranjeros. Tras tres siglos de persecuciones a ratos, los emperadores romanos lo adoptan. Por primera vez un imperio dice que solo hay un Dios permitido.' }
] },
{ short: 'El islam', title: 'De La Meca a Córdoba y al Indo en un siglo', field: 'todas', towns: ['meca', 'jeru', 'const', 'roma', 'nalanda', 'changan', 'nara', 'boro', 'angkor', 'lhasa', 'kiev', 'tombuctu', 'aksum'],
moves: [
{ path: [[39.8, 21.6, 632], [37, 31.5, 637], [31, 30, 641], [14, 32.5, 670], [-5.5, 35.5, 710], [-4.5, 38, 713]], label: 'islam', color: VERDE, icon: 'ejercito', width: 6, until: 900 },
{ path: [[40, 21.8, 632], [45, 31, 637], [53, 34, 645], [63, 38, 700], [68, 26.5, 712]], label: '', color: VERDE, icon: 'ejercito', width: 6, until: 900 },
{ path: [[108, 34.5, 380], [118, 38, 400], [127, 37, 520], [135.5, 34.7, 560]], label: 'budismo', color: '#8a6a00', icon: 'gente', width: 5, until: 760 },
{ path: [[85, 25.3, 640], [86, 28, 700], [91, 29.6, 770]], label: '', color: '#8a6a00', icon: 'gente', width: 5, until: 980 },
{ path: [[29, 41.2, 985], [31, 46, 987], [30.5, 50.2, 988.5]], label: 'bautismo de Kiev, 988', color: MORADO, icon: 'barco', width: 5 }
],
events: [{ year: 622, at: [39.6, 24.5], text: 'Hégira, 622', kind: 'lugar', until: 760, pulse: 12 }],
key: [['area', '#2f8f5b', 'islam suní'], ['area', '#1c5f4a', 'islam chií'], ['area', '#d9b310', 'budismo'], ['line', VERDE, 'conquistas árabes']],
sure: 'Las conquistas fueron rápidas, pero la gente se convirtió despacio, en dos o tres siglos. Por eso el color verde llega después que los ejércitos. Los años de cada zona son estimaciones del paso a la mayoría.',
sources: ['Spread of Islam', 'Early Muslim conquests', 'Buddhism in Japan', 'Tibetan Buddhism', "Christianization of Kievan Rus'"],
beats: [
{ from: 560, to: 760, seconds: 13, box: VIEJO, text: 'Mahoma predica un Dios único, el de Abraham, sin sacerdotes ni imágenes. Un siglo después de su muerte, los ejércitos árabes gobiernan de Hispania al Indo.' },
{ from: 770, to: 1060, seconds: 14, text: 'Convertirse da ventajas y un sitio en una red enorme. El zoroastrismo casi desaparece de Persia. El budismo se pierde en la ruta de la seda, pero ya ha echado raíces en Tíbet, Corea y Japón.' }
] },
{ short: 'Rupturas', title: 'Cada gran religión se parte en dos', field: 'todas', towns: ['meca', 'jeru', 'const', 'roma', 'kiev', 'moscu', 'tombuctu', 'lalibela', 'lhasa', 'angkor', 'nalanda', 'witt', 'qom', 'amritsar', 'mexico', 'cuzco', 'ife'],
moves: [
{ path: [[72, 22, 1200], [80, 6, 1250], [95, 5.5, 1290], [103, 0, 1380], [111, -7, 1480]], label: 'mercaderes musulmanes', color: VERDE, icon: 'barco', width: 5 },
{ path: [[-8, 31, 1050], [-6, 23, 1060], [-3, 17, 1080]], label: 'caravanas', color: VERDE, icon: 'gente', width: 5, until: 1330 }
],
events: [{ year: 1054, at: [28.97, 41.01], text: 'católicos y ortodoxos se separan, 1054', kind: 'lugar', until: 1240, pulse: 15 }, { year: 1193, at: [85.44, 25.14], text: 'arde Nalanda', kind: 'batalla', until: 1330, pulse: 15 }, { year: 1501, at: [48, 38.2], text: 'Persia se hace chií, 1501', kind: 'lugar', until: 1620, pulse: 10 }, { year: 1517, at: [12.65, 51.87], text: 'Lutero, 1517', kind: 'lugar', until: 1620, pulse: 10 }],
key: [['area', '#4a86c5', 'católicos'], ['area', '#7a5bb0', 'ortodoxos y de Oriente'], ['area', '#4fb0c6', 'protestantes'], ['area', '#2f8f5b', 'suníes'], ['area', '#1c5f4a', 'chiíes']],
sure: 'Las separaciones fueron procesos largos, no un solo día: 1054 es una fecha simbólica. Las de Irán y el norte de Europa sí las decidieron reyes en pocos años. El color de Indonesia es el de las zonas costeras, que cambiaron antes.',
sources: ['East–West Schism', 'Decline of Buddhism in the Indian subcontinent', 'Spread of Islam in Indonesia', 'Safavid conversion of Iran to Shia Islam', 'Reformation'],
beats: [
{ from: 1040, to: 1330, seconds: 14, box: VIEJO, text: 'Roma y Constantinopla se excomulgan. En la India el budismo se apaga: pierde a los reyes que lo pagaban, el hinduismo ya ha hecho suyo a Buda y los ejércitos turcos queman los monasterios.' },
{ from: 1335, to: 1600, seconds: 14, text: 'El islam llega a Indonesia sin ejércitos, con mercaderes y poetas místicos. En Europa, Lutero rompe la Iglesia y la imprenta reparte sus ideas. En Persia, un rey de catorce años impone el chiismo.' }
] },
{ short: 'Misiones', title: 'La cruz viaja con los imperios', field: 'todas', towns: ['roma', 'mexico', 'cuzco', 'goa', 'boston', 'salvador', 'ife', 'moscu', 'meca', 'amritsar', 'tombuctu'],
moves: [
{ path: [[-6, 36.5, 1519], [-25, 28, 1521], [-70, 20, 1523], [-97, 19.5, 1524]], label: 'frailes', color: AZUL, icon: 'barco', width: 5, until: 1700 },
{ path: [[-9, 38.5, 1541], [-18, 5, 1541.4], [17, -36, 1541.8], [45, -12, 1542], [73.5, 15.5, 1542.4], [103, 1.5, 1545], [130.5, 31.6, 1549]], label: 'Francisco Javier', color: AZUL, icon: 'barco', width: 4, until: 1640 },
{ path: [[-2, 51, 1620], [-35, 47, 1625], [-70, 42.3, 1630]], label: 'puritanos', color: '#12697d', icon: 'barco', width: 4, until: 1760 },
{ path: [[3, 6, 1720], [-15, -3, 1740], [-38, -12.8, 1760]], label: 'los orishas', color: ROJO, icon: 'barco', width: 5, until: 1870 },
{ path: [[40, 56, 1640], [65, 57, 1680], [105, 57, 1720], [135, 60, 1760]], label: 'ortodoxos rusos', color: MORADO, icon: 'gente', width: 4, until: 1880 },
{ path: [[0, 50, 1840], [-16, 12, 1845], [5, -20, 1850], [22, -30, 1855], [29, -18, 1870]], label: 'misioneros', color: '#12697d', icon: 'barco', width: 4 }
],
events: [{ year: 1699, at: [76.5, 31.23], text: 'los sijes fundan la Jalsa, 1699', kind: 'lugar', until: 1800, pulse: 12 }],
key: [['area', '#4a86c5', 'católicos'], ['area', '#4fb0c6', 'protestantes'], ['line', AZUL, 'misioneros católicos'], ['line', '#12697d', 'protestantes'], ['line', ROJO, 'religiones africanas, con los esclavos']],
sure: 'Las misiones están bien documentadas. La conversión fue muy desigual: muchas veces forzada, y casi siempre mezclada con las creencias de antes. El color tapa esa mezcla, que sigue viva en México, los Andes, Cuba o Brasil.',
sources: ['Spanish missions in the Americas', 'Francis Xavier', 'Puritans', 'Candomblé', 'Christian mission', 'Khalsa'],
beats: [
{ from: 1515, to: 1700, seconds: 14, box: ATLANTICO, text: 'Con los conquistadores van los frailes. Derriban templos y construyen iglesias encima. Los pueblos responden mezclando: la Virgen de Guadalupe aparece en el cerro de una diosa azteca.' },
{ from: 1705, to: 1900, seconds: 14, box: TIERRA, text: 'Los esclavos yorubas esconden a sus orishas detrás de los santos católicos, y así los salvan. Nacen el candomblé, la santería y el vudú. Los misioneros protestantes cruzan África con escuelas y hospitales, y también abren paso a los colonos.' }
] },
{ short: 'Hoy', title: 'Quién cree en qué', field: 'todas', towns: ['roma', 'meca', 'jeru', 'const', 'moscu', 'mexico', 'salvador', 'la', 'seul', 'lhasa', 'amritsar', 'qom', 'gaya'],
moves: [
{ path: [[-118, 34, 1906], [-90, 20, 1912], [-60, -10, 1925], [-46.6, -23.5, 1935]], label: 'pentecostales', color: '#12697d', icon: 'gente', width: 4, until: 2000 },
{ path: [[91, 29.5, 1959], [85, 29.5, 1959.5], [76.3, 32.2, 1960]], label: 'huye el dalái lama', color: '#8a6a00', icon: 'gente', width: 4, until: 1990 }
],
events: [{ year: 1917.8, at: [37.62, 55.75], text: 'la URSS combate la religión', kind: 'batalla', until: 1989, pulse: 6 }, { year: 1947.6, at: [74, 31], text: 'India y Pakistán se separan por la fe', kind: 'batalla', until: 1985, pulse: 5 }, { year: 1979.2, at: [51.4, 35.7], text: 'revolución islámica, 1979', kind: 'lugar', until: 2015, pulse: 5 }],
key: [['area', '#4a86c5', 'católicos'], ['area', '#4fb0c6', 'protestantes y evangélicos'], ['area', '#7a5bb0', 'ortodoxos y de Oriente'], ['area', '#2f8f5b', 'suníes'], ['area', '#1c5f4a', 'chiíes'], ['area', '#e08a1e', 'hindúes'], ['area', '#d9b310', 'budistas'], ['area', '#c2452d', 'tradiciones chinas'], ['area', '#f0603a', 'sijes'], ['area', '#3d55a5', 'judíos'], ['area', '#a9b2ba', 'sin religión']],
sure: 'Las cifras son las del Pew Research Center para 2020. El color indica el grupo más numeroso o de más tradición. En China la mayoría dice no tener religión, aunque muchos siguen honrando a los antepasados. En muchos países de Europa pintados de cristianos, media población ya no practica.',
sources: ['Major religious groups', 'Religion by country', 'Azusa Street Revival', 'Persecution of Christians in the Soviet Union', 'Irreligion'],
beats: [
{ from: 1905, to: 1975, seconds: 13, box: TIERRA, text: 'El siglo XX anunció el fin de la religión. Los Estados comunistas cerraron templos y mezquitas. Y a la vez, África pasó de tener pocos cristianos a ser uno de sus grandes centros.' },
{ from: 1976, to: 2024, seconds: 15, text: 'Hoy, de cada cien personas, 29 son cristianas, 26 musulmanas, 24 no tienen religión, 15 son hindúes y 4 budistas. Los judíos son dos de cada mil. El resto sigue religiones locales, sijes, jainas, bahaíes y muchas más.' }
] }
] };
})();
