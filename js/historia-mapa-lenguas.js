/* The main language family of each part of the world from 3000 BC to now. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var TIERRA = [-168, -54, 178, 70], VIEJO = [-18, -8, 146, 60];
// Places that share the same history: g(history, [points]).
var places = [];
function g(line, points) { points.forEach(function (p) { places.push([p[0], p[1], line]); }); }
// Europe
g([[-3000, 'per'], [-1900, 'ie']], [[2, 47], [5, 44], [12.5, 42.5], [-3.5, 41], [22.5, 39], [-8, 53.3], [-1.5, 52.5], [-4, 56.8]]);
g([[-3000, 'per'], [-150, 'ie'], [750, 'ie']], [[-1, 38.8], [-4.5, 37.8], [-8.3, 38.5], [-7.5, 42.8]]);
g([[-3000, 'vas']], [[-1.8, 43]]);
g([[-3000, 'per'], [-700, 'afr'], [-150, 'ie']], [[9, 40]]);
g([[-3000, 'per'], [-2700, 'ie']], [[10, 53], [12, 50], [15, 49.8], [19.5, 52], [14.5, 47], [9.5, 56], [15.5, 58.5], [24, 55.3], [9, 60.5], [21, 43.8], [25.5, 43], [26, 46]]);
g([[-3000, 'ie'], [500, 'ura'], [1300, 'ie']].slice(0, 1), [[30.5, 50.4], [36, 50]]);
g([[-3000, 'per'], [-2500, 'ie'], [450, 'tur'], [900, 'ura']], [[19.5, 47.2]]);
g([[-3000, 'ura'], [900, 'ie']], [[31, 58.5], [40, 57], [42, 60.5], [36, 55.5]]);
g([[-3000, 'per'], [-1500, 'ura']], [[25, 62.5], [25.5, 58.8], [25, 68.5]]);
g([[-3000, 'ura'], [1550, 'ie']], [[50, 57.5], [55, 60.5]]);
g([[-3000, 'ie'], [450, 'tur'], [1780, 'ie']], [[35, 46.3], [41, 48], [47, 49]]);
g([[-3000, 'ura'], [750, 'tur']], [[51, 54.8]]);
g([[-3000, 'ura']], [[60, 66], [70, 66], [82, 69]]);
// Near East and Iran
g([[-3000, 'per'], [-2000, 'ie'], [1250, 'tur']], [[30, 39.5], [34.5, 38.8], [28, 38]]);
g([[-3000, 'per'], [-900, 'ie']], [[42.5, 38], [44.5, 40.2]]);
g([[-3000, 'cau']], [[43.5, 42.3], [45.5, 43]]);
g([[-3000, 'ie'], [1000, 'tur']], [[48, 40.5]]);
g([[-3000, 'afr']], [[36.5, 34.5], [36.2, 31.5], [43, 34], [31, 30.4], [32, 26], [43, 25.5], [40, 22.5], [49, 21], [45, 15.5], [55, 22]]);
g([[-3000, 'per'], [-2000, 'afr']], [[45.8, 31.3]]);
g([[-3000, 'per'], [-900, 'ie']], [[49, 32.3], [52, 32.5], [50, 35.5], [57, 30], [59, 35.5]]);
g([[-3000, 'ie'], [900, 'tur']], [[59, 39.5], [60.5, 42.5], [66, 41], [57, 46], [66, 47.5]]);
g([[-3000, 'per'], [-1700, 'ie']], [[67, 35.5], [69.5, 34], [64, 31], [70.5, 38.5]]);
g([[-3000, 'per'], [-1000, 'dra'], [1, 'dra']], [[66, 28.8]]);
// Africa
g([[-3000, 'afr']], [[9.7, 35], [3, 35.5], [-6.5, 32.5], [1, 31], [22, 31], [14, 29], [6, 24], [-8, 24], [9, 12.3], [38.8, 13], [38, 9], [45, 8.5], [46, 4.5], [41.5, 8], [36.5, 6.5]]);
g([[-3000, 'ns'], [650, 'ns'], [1350, 'afr']], [[32, 18], [32.5, 14.5], [26, 14]]);
g([[-3000, 'ns']], [[18, 20], [20, 13], [3, 16.2], [-1, 17], [32, 7.5], [35.5, 2.8], [30, 9]]);
g([[-3000, 'nc']], [[-14, 14.5], [-10, 11], [-4.5, 12], [-9, 7], [-3, 7], [4, 7.3], [7, 6], [11, 5], [19, 6], [-1, 10]]);
g([[-3000, 'khoi'], [-1100, 'nc']], [[11, 0], [16, -2]]);
g([[-3000, 'khoi'], [-500, 'nc']], [[24, -1], [22, -5], [30, -2.5], [25, 2.5], [33, -4]]);
g([[-3000, 'khoi'], [200, 'nc']], [[38, -6], [39.5, -10], [34, -13], [29, -13], [18, -11], [24, -12], [30, -19], [34, -19], [37, -1.5]]);
g([[-3000, 'khoi'], [550, 'nc']], [[29.5, -26], [30.5, -30], [26, -25], [16.5, -17.5]]);
g([[-3000, 'khoi']], [[21, -23.5], [17.5, -24]]);
g([[-3000, 'khoi'], [1800, 'ie']], [[20, -32], [24, -32]]);
g([[-3000, 'nad'], [600, 'an']], [[47, -19], [45.5, -23], [48.8, -15]]);
// South Asia
g([[-3000, 'dra'], [-1600, 'ie']], [[71, 30], [68.5, 26], [72.5, 33.5]]);
g([[-3000, 'dra'], [-1000, 'ie']], [[75.5, 31], [79, 27.5], [73, 26.5], [85, 25.8]]);
g([[-3000, 'dra'], [-400, 'ie']], [[72, 22.5], [76, 23.5], [75, 19.5], [80.7, 7.8]]);
g([[-3000, 'dra']], [[77, 15], [78, 11], [80.5, 17], [76.3, 12.5]]);
g([[-3000, 'aus'], [200, 'ie']], [[84.5, 20.8], [90.3, 24], [89, 25.5], [92.5, 26.4]]);
g([[-3000, 'aus']], [[85.5, 23.2]]);
g([[-3000, 'st']], [[91, 29.5], [85, 31.5], [97, 32], [94, 28], [99, 27.5]]);
// Central, North and East Asia
g([[-3000, 'ie'], [800, 'tur']], [[87, 42.5], [78, 38.5], [74, 42]]);
g([[-3000, 'ie'], [-300, 'tur']], [[75, 49], [85, 49]]);
g([[-3000, 'sib'], [-500, 'tur'], [950, 'mon']], [[105, 47], [97, 49]]);
g([[-3000, 'mon']], [[113, 45.5], [110, 52], [118, 48]]);
g([[-3000, 'mon'], [1750, 'st']], [[111, 41]]);
g([[-3000, 'st']], [[113.5, 34.5], [109, 35], [117, 36], [115, 39], [103, 35.5]]);
g([[-3000, 'aus'], [-800, 'st']], [[112.5, 30], [118.5, 31.5], [104, 30.5]]);
g([[-3000, 'td'], [300, 'st']], [[118, 26], [113.5, 23.8], [115, 27.5]]);
g([[-3000, 'td']], [[107.5, 23.8], [107, 26.5]]);
g([[-3000, 'aus'], [-100, 'st']], [[101, 24.5]]);
g([[-3000, 'tun'], [1830, 'st']], [[125, 44], [126, 47.5]]);
g([[-3000, 'tun']], [[120, 57], [135, 56], [110, 61]]);
g([[-3000, 'tun'], [1870, 'ie']], [[135, 48.5]]);
g([[-3000, 'kor']], [[127.5, 37], [127, 39.8]]);
g([[-3000, 'sib'], [-600, 'jap']], [[131, 33], [135.5, 34.8]]);
g([[-3000, 'sib'], [200, 'jap']], [[139.5, 36]]);
g([[-3000, 'sib'], [750, 'jap']], [[140.7, 39.3]]);
g([[-3000, 'sib'], [1880, 'jap']], [[143, 43.4]]);
g([[-3000, 'an'], [1700, 'st']], [[120.7, 23.8]]);
g([[-3000, 'sib'], [1300, 'tur']], [[125, 63], [132, 65]]);
g([[-3000, 'sib'], [1740, 'ie']], [[88, 56], [105, 56], [96, 58]]);
g([[-3000, 'ura'], [1700, 'ie']], [[63, 56.5], [75, 57]]);
g([[-3000, 'sib']], [[158, 58], [165, 66.5], [175, 66]]);
// South-East Asia and the Pacific
g([[-3000, 'aus']], [[105.8, 20.5], [107, 16.5], [104.8, 12.7]]);
g([[-3000, 'aus'], [-500, 'an'], [1550, 'aus']], [[108.5, 13], [106.5, 10.8]]);
g([[-3000, 'aus'], [950, 'st']], [[96, 21], [95.5, 17.5]]);
g([[-3000, 'aus'], [1200, 'td']], [[100.5, 15], [99.5, 18.8], [103, 17], [102.5, 20]]);
g([[-3000, 'aus'], [-600, 'an']], [[102.5, 4], [102, 0]]);
g([[-3000, 'per'], [-2000, 'an']], [[121, 15.5], [123, 11], [124.5, 7.5]]);
g([[-3000, 'per'], [-1400, 'an']], [[114, 1], [114.5, -2.5], [120, -4], [107.5, -6.8], [111.5, -7.5], [116.5, -8.5], [124, -9]]);
g([[-3000, 'pap']], [[141, -5], [145, -6], [138, -4.5], [143, -8]]);
g([[-3000, 'pap'], [-1100, 'an']], [[151.5, -5], [160, -9.5]]);
g([[-3000, 'nad'], [-1000, 'an']], [[167, -16], [165.5, -21.5], [178, -17.7]]);
g([[-3000, 'nad'], [1280, 'an'], [1865, 'ie']], [[175, -39], [170, -45]]);
g([[-3000, 'nad'], [1100, 'an'], [1900, 'ie']], [[-156, 20]]);
g([[-3000, 'aut'], [1850, 'ie']], [[150, -33], [145, -37.5], [151, -26], [117, -32], [138, -34.5]]);
g([[-3000, 'aut'], [1920, 'ie']], [[122, -25], [143, -21]]);
g([[-3000, 'aut']], [[133, -23], [134, -13.5], [126, -17]]);
// Americas
g([[-3000, 'ame'], [1850, 'ie']], [[-99, 19.5], [-103, 21], [-85, 12], [-74, 5], [-71, -32], [-64.5, -29], [-79.5, -2]]);
g([[-3000, 'ame'], [1750, 'ie']], [[-106, 27], [-67, 9.5], [-58, -33.5], [-77, -8]]);
g([[-3000, 'ame'], [1560, 'ie']], [[-77, 21.5], [-70.5, 18.9]]);
g([[-3000, 'ame']], [[-96.5, 17], [-89.5, 20], [-90.5, 15.3], [-72.5, -14], [-67.5, -17.5], [-57, -24.5], [-68, -3], [-64, 3], [-56, -4]]);
g([[-3000, 'ame'], [1750, 'ie']], [[-39, -12], [-36, -8.5], [-43.5, -21.5], [-50, -25]]);
g([[-3000, 'ame'], [1880, 'ie']], [[-52, -14], [-47, -5], [-52, -30.5], [-66, -39], [-62, -10], [-70, -49]]);
g([[-3000, 'ame'], [1720, 'ie']], [[-72, 46.5], [-72, 42.5], [-77, 38.5], [-79, 35]]);
g([[-3000, 'ame'], [1820, 'ie']], [[-85, 39], [-85, 33.5], [-81, 44], [-90, 35.5]]);
g([[-3000, 'ame'], [1880, 'ie']], [[-97, 40], [-97, 32.5], [-105, 41], [-98, 47.5], [-120, 46], [-113, 41], [-105, 51.5], [-114, 53], [-120, 37], [-152, 62.5]]);
g([[-3000, 'ame'], [1950, 'ie']], [[-110, 35.5], [-125, 60]]);
g([[-3000, 'ame']], [[-95, 56], [-78, 53], [-112, 62]]);
g([[-3000, 'esk']], [[-162, 66], [-95, 65], [-75, 60], [-72, 69]]);
g([[-3000, 'nad'], [1150, 'esk']], [[-50, 67]]);

var TODAS = {
ie: ['indoeuropeas', '#4a86c5', [[24, 52, -2400, 2100], [56, 33, -800, 2100], [77, 25, -900, 2100], [-98, 41, 1890, 2100], [-52, -16, 1890, 2100], [90, 58, 1760, 2100], [140, -32, 1870, 2100]]],
afr: ['afroasiáticas', '#2f8f5b', [[16, 27]]],
nc: ['Níger-Congo', '#e08a1e', [[0, 9, -3000, -500], [24, -8, 250, 2100]]],
ns: ['nilosaharianas', '#b8652a', [[26, 11]]],
khoi: ['lenguas de clics\ny otras', '#c9b04a', [[24, -14, -3000, 100]]],
st: ['sinotibetanas', '#c2452d', [[103, 33]]],
tur: ['túrquicas', '#35a3a3', [[67, 46, 900, 2100]]],
mon: ['mongólicas', '#8fa83a', [[106, 46, 1000, 2100]]],
tun: ['tungús', '#6f8f6a', [[126, 56]]],
ura: ['urálicas', '#8a6fc0', [[46, 62, -3000, 1400]]],
dra: ['dravídicas', '#7d3f8c', [[77, 24, -3000, -1700], [78, 13.5, -300, 2100]]],
aus: ['austroasiáticas', '#d9b310', [[105, 17]]],
an: ['austronesias', '#d9748f', [[115, -3, -1000, 2100]]],
td: ['tai-kadai', '#e46fb0', [[101, 16, 1300, 2100], [113, 25, -3000, 100]]],
jap: ['japonés', '#f0603a', [[138, 36, 300, 2100]]],
kor: ['coreano', '#3d55a5', [[127, 38.5]]],
cau: ['lenguas del\nCáucaso', '#5a4a3a', []],
vas: ['euskera', '#1c3f2a', []],
pap: ['papúes', '#7a8a2a', [[142, -6]]],
aut: ['australianas', '#a5793f', [[134, -24]]],
ame: ['cientos de familias\namericanas', '#9a6a5a', [[-100, 42, -3000, 1820], [-60, -12, -3000, 1800], [-62, 0, 1880, 2100]]],
esk: ['esquimo-aleutianas', '#7fb0c9', [[-88, 66]]],
sib: ['pueblos siberianos\ny ainus', '#8d99a8', [[108, 60, -3000, 1200]]],
per: ['lenguas perdidas', '#8d8468', [[8, 47, -3000, -2650], [52, 34, -3000, -1100]]]
};
(window.RELATOS = window.RELATOS || {})['lenguas'] = {
title: 'Las lenguas del mundo', maps: ['mundo'], rank: 1,
lead: 'Qué familia de lenguas se hablaba en cada lugar, desde hace 5.000 años hasta hoy. Cinco mapas.',
fields: { todas: { span: 120, box: [-169, -55, 179, 71], reach: 12, wide: 400, kinds: TODAS, places: places } },
towns: [
[45.64, 31.32, [[-3000, 'Uruk', 4], [-300, '', 0]], 'uruk'], [31.2, 29.9, [[-3000, 'Menfis', 4], [0, '', 0]], 'menfis'], [68.1, 27.3, [[-2600, 'Mohenjo-Daro', 4], [-1800, '', 0]], 'mohenjo'], [34.6, 40, [[-1600, 'Hattusa', 3], [-1180, '', 0]], 'hattusa'],
[12.48, 41.9, [[-500, 'Roma', 5]], 'roma'], [23.73, 37.98, [[-700, 'Atenas', 3]], 'atenas'], [39.83, 21.42, [[500, 'La Meca', 4]], 'meca'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [108.9, 34.3, [[-200, "Chang'an", 4], [1370, "Xi'an", 3]], 'changan'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [47.5, -18.9, [[1610, 'Antananarivo', 3]], 'tana'],
[-3.7, 40.4, [[1561, 'Madrid', 4]], 'madrid'], [-0.12, 51.5, [[100, 'Londres', 5]], 'londres'], [-99.13, 19.43, [[1325, 'Tenochtitlan', 4], [1522, 'México', 5]], 'mexico'], [-71.97, -13.52, [[1200, 'Cuzco', 4]], 'cuzco'], [-46.6, -23.5, [[1554, 'São Paulo', 4]], 'sp'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [3.4, 6.5, [[1900, 'Lagos', 5]], 'lagos'], [77.2, 28.6, [[1200, 'Delhi', 5]], 'delhi'], [37.62, 55.75, [[1450, 'Moscú', 5]], 'moscu'], [151.2, -33.9, [[1788, 'Sídney', 4]], 'sidney'], [106.8, -6.2, [[1619, 'Yakarta', 5]], 'yakarta']
],
scenes: [
{ short: 'Hace 5.000 años', title: 'Un mundo con muchas más lenguas', field: 'todas', towns: ['uruk', 'menfis', 'mohenjo', 'hattusa'],
moves: [
{ path: [[40, 48, -3000], [25, 50, -2800], [10, 52, -2600], [-2, 52, -2300]], label: 'los de las estepas', color: AZUL, icon: 'gente', rough: true, width: 6, until: -1750 },
{ path: [[50, 51, -2300], [62, 50, -2000], [66, 40, -1800], [70, 33, -1600], [76, 30, -1400]], label: '', color: AZUL, icon: 'gente', rough: true, width: 6 }
],
key: [['area', '#4a86c5', 'indoeuropeas'], ['area', '#8d8468', 'lenguas que se perdieron'], ['area', '#2f8f5b', 'afroasiáticas'], ['area', '#7d3f8c', 'dravídicas'], ['area', '#9a6a5a', 'americanas, cientos de familias']],
sure: 'Casi todo este mapa es deducción. Solo Mesopotamia y Egipto escribían. Lo demás sale de comparar lenguas de hoy y de la genética de huesos antiguos. La lengua del Indo no se ha descifrado: que fuera dravídica es la hipótesis más repetida, no un hecho.',
sources: ['Language family', 'Proto-Indo-European homeland', 'Indo-European migrations', 'Dravidian languages', 'Afroasiatic languages'],
beats: [
{ from: -2995, to: -2000, seconds: 14, box: VIEJO, text: 'Las lenguas forman familias, como las personas: una lengua madre se reparte y sus hijas dejan de entenderse. Hace 5.000 años, unos pastores del norte del mar Negro hablan la abuela del español, el ruso, el persa y el hindi.' },
{ from: -1990, to: -1350, seconds: 12, text: 'Con carros y caballos, sus descendientes llegan de Irlanda a la India. Las lenguas que había antes desaparecen casi todas. En Europa solo queda una, el euskera, que nadie ha podido emparentar con ninguna otra.' }
] },
{ short: 'Campesinos y navegantes', title: 'Dos viajes enormes', field: 'todas', towns: ['roma', 'atenas', 'changan', 'menfis'],
moves: [
{ path: [[9, 5, -1200], [13, 0, -900], [25, -3, -500], [33, -5, -100], [33, -17, 250], [29, -27, 480]], label: 'bantúes', color: OCRE, icon: 'gente', rough: true, width: 7 },
{ path: [[121, 23.5, -1300], [121, 14, -1290], [125, 2, -1280], [145, -4, -1200], [160, -10, -1080], [177, -17.5, -900]], label: 'austronesios', color: '#a8385f', icon: 'barco', rough: true, width: 6, until: 100 },
{ path: [[114, -3, 420], [95, -4, 450], [70, -8, 480], [49, -16, 510]], label: 'hasta Madagascar', color: '#a8385f', icon: 'barco', rough: true, width: 6 }
],
key: [['area', '#e08a1e', 'Níger-Congo, con las bantúes'], ['area', '#d9748f', 'austronesias'], ['area', '#c9b04a', 'lenguas de clics y otras'], ['line', OCRE, 'expansión bantú'], ['line', '#a8385f', 'expansión austronesia']],
sure: 'Las dos expansiones están bien probadas por la lengua, la arqueología y la genética. Las fechas de cada tramo se mueven unos siglos. «Lenguas de clics y otras» junta a pueblos cazadores de África del este y del sur cuyas lenguas no forman una sola familia.',
sources: ['Bantu expansion', 'Austronesian peoples', 'Khoisan languages', 'Malagasy language', 'Niger–Congo languages'],
beats: [
{ from: -1300, to: -100, seconds: 13, box: [-18, -38, 178, 45], text: 'Quien tiene agricultura tiene más hijos, y su lengua crece con ellos. Los bantúes salen de Camerún con ñame, aceite de palma y luego hierro. Hoy unas quinientas lenguas de media África son hermanas.' },
{ from: -90, to: 540, seconds: 13, text: 'Desde Taiwán, unos navegantes reparten su lengua por el mar. En Madagascar, frente a África, se habla una lengua cuya pariente más cercana está en Borneo, a más de 7.000 kilómetros.' }
] },
{ short: 'Imperios y fe', title: 'Latín, árabe, chino y turco', field: 'todas', towns: ['roma', 'const', 'meca', 'bagdad', 'changan', 'londres', 'mexico', 'cuzco', 'delhi'],
moves: [
{ path: [[40, 22, 640], [37, 31, 645], [31, 30, 650], [10, 35, 700], [-6, 34, 715]], label: 'árabe', color: VERDE, icon: 'gente', width: 6, until: 1180 },
{ path: [[95, 48, 600], [75, 44, 750], [60, 40, 1000], [45, 38, 1060], [33, 39, 1100]], label: 'turcos', color: '#0f6b6b', icon: 'ejercito', width: 6 },
{ path: [[114, 33, 610], [114, 28, 700], [114, 24, 850]], label: 'chino hacia el sur', color: ROJO, icon: 'gente', width: 5, until: 1250 },
{ path: [[107, 24, 950], [102, 20, 1100], [100.5, 15, 1250]], label: 'tais', color: '#a02f74', icon: 'gente', rough: true, width: 5 }
],
key: [['area', '#2f8f5b', 'afroasiáticas: árabe, hebreo, amárico, bereber'], ['area', '#35a3a3', 'túrquicas'], ['area', '#c2452d', 'sinotibetanas'], ['area', '#e46fb0', 'tai-kadai']],
sure: 'Rutas y siglos bien conocidos en general. En el norte de África ya se hablaban lenguas afroasiáticas antes del árabe, las bereberes, y por eso el color no cambia. El paso de una lengua a otra duró siglos, con mucha gente bilingüe.',
sources: ['Arabization', 'Turkification', 'Turkic migration', 'Sinicization', 'Kra–Dai languages', 'Vulgar Latin'],
beats: [
{ from: 560, to: 1000, seconds: 13, box: VIEJO, text: 'Un imperio solo cambia la lengua de la gente si dura mucho o si trae algo más. El latín trajo leyes y calles. El árabe trajo un libro que había que recitar tal cual. El griego y el persa resistieron; el copto de los egipcios, casi no.' },
{ from: 1010, to: 1450, seconds: 13, text: 'Los turcos bajan de Mongolia al Mediterráneo y su lengua gana Anatolia, aunque los que la hablan son en su mayoría nietos de griegos y armenios. Lengua y sangre no van juntas: cambiar de lengua es más fácil que cambiar de gente.' }
] },
{ short: 'Por el océano', title: 'Cinco lenguas de Europa dan la vuelta al mundo', field: 'todas', towns: ['madrid', 'londres', 'mexico', 'cuzco', 'sp', 'ny', 'moscu', 'sidney', 'tana', 'yakarta', 'pekin', 'delhi'],
moves: [
{ path: [[-6, 36.5, 1500], [-30, 25, 1515], [-72, 19, 1525], [-98, 19.5, 1540]], label: 'español', color: ROJO, icon: 'barco', width: 6, until: 1860 },
{ path: [[-9, 38.5, 1510], [-22, 8, 1530], [-38, -12, 1549], [-46, -23, 1560]], label: 'portugués', color: VERDE, icon: 'barco', width: 5, until: 1860 },
{ path: [[-3, 51, 1607], [-40, 47, 1615], [-74, 40, 1660], [-90, 38, 1810], [-120, 40, 1860]], label: 'inglés', color: AZUL, icon: 'barco', width: 6 },
{ path: [[40, 56, 1590], [65, 57, 1620], [105, 57, 1690], [135, 58, 1740]], label: 'ruso', color: MORADO, icon: 'gente', width: 5 },
{ path: [[-2, 50, 1788], [-20, 0, 1789], [20, -38, 1790], [115, -40, 1791], [151, -34, 1792]], label: '', color: AZUL, icon: 'barco', width: 5 },
{ path: [[2, 6, 1650], [-20, 0, 1680], [-45, 10, 1700], [-72, 18.5, 1720]], label: 'esclavos: nacen los criollos', color: OCRE, icon: 'barco', width: 5, until: 1900 }
],
events: [{ year: 1492.8, at: [-75, 23], text: 'primeras palabras taínas: canoa, hamaca', kind: 'lugar', until: 1640, pulse: 20 }],
key: [['area', '#4a86c5', 'indoeuropeas'], ['area', '#9a6a5a', 'americanas'], ['area', '#a5793f', 'australianas'], ['area', '#8d99a8', 'siberianas y ainu']],
sure: 'Bien documentado. En América, el español solo fue lengua de la mayoría después de las independencias: hacia 1810 casi dos de cada tres mexicanos hablaban una lengua indígena. El color marca la mayoría de cada zona, con décadas de margen.',
sources: ['Spanish language in the Americas', 'History of Portuguese', 'English-speaking world', 'Creole language', 'Indigenous languages of the Americas'],
beats: [
{ from: 1485, to: 1700, seconds: 14, box: TIERRA, text: 'América tiene entonces más familias de lenguas que todo el Viejo Mundo junto. Las epidemias matan a la mayoría de quienes las hablan. Los frailes aprenden náhuatl y quechua para predicar, y escriben sus gramáticas antes que la del inglés.' },
{ from: 1710, to: 1910, seconds: 14, text: 'Esclavos de pueblos distintos, mezclados a propósito para que no se entendieran, inventan lenguas nuevas en los barcos y las plantaciones: el criollo de Haití, el papiamento, el de Jamaica. La escuela obligatoria hará el resto: una sola lengua por país.' }
] },
{ short: 'Hoy', title: 'Siete mil lenguas, y casi la mitad en peligro', field: 'todas', towns: ['madrid', 'londres', 'mexico', 'cuzco', 'sp', 'ny', 'moscu', 'sidney', 'yakarta', 'pekin', 'delhi', 'lagos', 'bagdad', 'const', 'tana'],
events: [{ year: 1948.5, at: [35, 31.7], text: 'el hebreo vuelve a ser lengua de un país', kind: 'lugar', until: 1985, pulse: 6 }, { year: 1987, at: [175, -39], text: 'maorí oficial, 1987', kind: 'lugar', until: 2020, pulse: 5 }, { year: 2008, at: [-145, 60.5], text: 'muere la última hablante de eyak', kind: 'batalla', pulse: 4 }],
names: [[141, 3, 'Nueva Guinea: más de 1.000 lenguas', 1960, 2024], [6, 2, 'Nigeria: unas 500', 1960, 2024]],
key: [['area', '#4a86c5', 'indoeuropeas, casi la mitad del mundo'], ['area', '#c2452d', 'sinotibetanas, 1 de cada 5 personas'], ['area', '#e08a1e', 'Níger-Congo'], ['area', '#2f8f5b', 'afroasiáticas'], ['area', '#d9748f', 'austronesias'], ['area', '#7d3f8c', 'dravídicas'], ['area', '#35a3a3', 'túrquicas']],
sure: 'Contar lenguas es difícil, porque la frontera con un dialecto es a veces política. El catálogo Ethnologue cuenta unas 7.100, y calcula que más de cuatro de cada diez están en peligro. Las familias pintadas son las más aceptadas.',
sources: ['List of language families', 'Endangered language', 'Languages of Papua New Guinea', 'Revival of the Hebrew language', 'Māori language revival', 'Eyak language'],
beats: [
{ from: 1915, to: 1975, seconds: 13, box: TIERRA, text: 'Radio, escuela y televisión extienden unas pocas lenguas. A niños galeses, samis, navajos y bretones los castigan por hablar la suya. Muchos padres deciden no enseñársela a sus hijos para que no sufran.' },
{ from: 1976, to: 2024, seconds: 15, text: 'Hoy, media humanidad tiene como lengua materna una de apenas 25. Y a la vez se abren guarderías en maorí, en hawaiano y en euskera. Una lengua no muere porque sea difícil: muere cuando los abuelos dejan de hablarla con los nietos.' }
] }
] };
})();
