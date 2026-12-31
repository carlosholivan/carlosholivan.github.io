/* Spain told with maps, for js/historia-mapa.js.

field.places: [longitude, latitude, [[year, language], ...]]: the main language of a place from that year on.
    The years are the middle of a slow change and an estimate, not a record. The map fills in what is between places.
towns: [longitude, latitude, [[year, name, size 1 to 5 (0: gone)], ...], id].
Scenes: polities are { name in the border data: [label, colour, [[longitude, latitude, from, to], ...]] };
    moves are paths of [longitude, latitude, year] (`rough`: only the ends or the general way are known);
    beats are { from, to, seconds, text, box: [west, south, east, north] }. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#2f7d4a', MORADO = '#6d3f94', OCRE = '#b5651d', NEGRO = '#3b3330', TURQUESA = '#0f7480';
var TODA = [-10.2, 35.2, 4.6, 44.3], ANCHO = [-11, 32, 18, 48];

var field = {
span: 45, box: [-10.2, 35.3, 4.6, 45.6], reach: 1.5,
skip: function (x, y, my) { return y < my(36) + (x + 5.6) * 0.16 && x > -5.9; },     // Africa
kinds: {
ibe: ['ibérico', '#d9822b', [[-1.3, 38.6], [1.2, 41.6]]],
cib: ['celtíbero', '#8f9c2f', [[-2.4, 41.3]]],
cel: ['otras lenguas celtas', '#4f8f5b', [[-7.8, 42.6], [-5.2, 41.6]]],
lus: ['lusitano', '#6f7fc0', [[-7.2, 39.9]]],
tar: ['tartesio\ny turdetano', '#c9a227', [[-6.2, 38.1]]],
vas: ['vasco\ny aquitano', '#b0305c', [[-0.6, 43.55, -999, 300]]],
eus: ['euskera', '#b0305c', [[-1.2, 43.1]]],
lat: ['latín', '#c23b2e', [[-3.5, 39.15], [-0.9, 41.4]]],
rom: ['romance andalusí', '#cf8a5b', [[-4.6, 38.6], [-1.2, 39.4]]],
ara: ['árabe', '#2f8f6b', [[-3.6, 38.6, 700, 1200], [-4.0, 36.95]]],
gal: ['gallego\ny portugués', '#4a7fc1', [[-8.0, 41.6]]],
ast: ['asturleonés', '#8a6bbf', [[-6.1, 41.95, 800, 1500], [-6.1, 43.05, 1501, 2100]]],
cas: ['castellano', '#d8a013', [[-3.7, 42.75, 800, 1080], [-3.4, 39.4]]],
nav: ['navarroaragonés', '#a85a3a', [[-0.8, 42.05, 800, 1500]]],
cat: ['catalán', '#d1543f', [[1.5, 41.75]]],
occ: ['occitano', '#7d8b99', [[1.4, 43.6]]],
fra: ['francés', '#7f93b8', [[1.6, 43.6]]]
},
places: [
// Noroeste
[-8.4, 43.3, [[-600, 'cel'], [250, 'lat'], [850, 'gal']]], [-7.55, 43.0, [[-600, 'cel'], [180, 'lat'], [850, 'gal']]],
[-8.6, 42.3, [[-600, 'cel'], [200, 'lat'], [850, 'gal']]], [-7.9, 42.3, [[-600, 'cel'], [250, 'lat'], [850, 'gal']]],
[-8.4, 41.55, [[-600, 'cel'], [130, 'lat'], [850, 'gal']]], [-7.0, 41.8, [[-600, 'cel'], [200, 'lat'], [850, 'gal']]],
[-8.2, 40.6, [[-600, 'lus'], [80, 'lat'], [800, 'rom'], [1080, 'gal']]], [-7.3, 40.5, [[-600, 'lus'], [130, 'lat'], [800, 'rom'], [1110, 'gal']]],
[-7.5, 39.8, [[-600, 'lus'], [120, 'lat'], [800, 'rom'], [1200, 'gal']]], [-9.1, 38.75, [[-600, 'tar'], [20, 'lat'], [800, 'rom'], [990, 'ara'], [1200, 'gal']]],
[-7.9, 38.55, [[-600, 'tar'], [30, 'lat'], [800, 'rom'], [980, 'ara'], [1230, 'gal']]], [-8.4, 37.2, [[-600, 'tar'], [0, 'lat'], [800, 'rom'], [960, 'ara'], [1290, 'gal']]],
// Asturias y León
[-6.6, 43.4, [[-600, 'cel'], [300, 'lat'], [900, 'ast']]], [-5.8, 43.35, [[-600, 'cel'], [300, 'lat'], [900, 'ast'], [1900, 'cas']]],
[-5.6, 42.6, [[-600, 'cel'], [180, 'lat'], [900, 'ast'], [1500, 'cas']]], [-6.3, 42.5, [[-600, 'cel'], [180, 'lat'], [900, 'ast'], [1820, 'cas']]],
[-5.75, 41.5, [[-600, 'cel'], [130, 'lat'], [900, 'ast'], [1450, 'cas']]], [-5.7, 40.95, [[-600, 'cel'], [130, 'lat'], [800, 'rom'], [1110, 'ast'], [1400, 'cas']]],
[-6.3, 39.6, [[-600, 'lus'], [60, 'lat'], [800, 'rom'], [1000, 'ara'], [1240, 'ast'], [1390, 'cas']]],
// Castilla vieja y Cantabria
[-4.0, 43.3, [[-600, 'cel'], [300, 'lat'], [880, 'cas']]], [-3.7, 42.4, [[-600, 'cel'], [180, 'lat'], [880, 'cas']]],
[-4.5, 42.1, [[-600, 'cel'], [150, 'lat'], [900, 'ast'], [1080, 'cas']]], [-4.7, 41.6, [[-600, 'cel'], [130, 'lat'], [900, 'ast'], [1090, 'cas']]],
[-4.1, 40.9, [[-600, 'cel'], [120, 'lat'], [800, 'rom'], [1100, 'cas']]], [-2.5, 41.75, [[-600, 'cib'], [90, 'lat'], [800, 'rom'], [1120, 'cas']]],
[-2.45, 42.45, [[-600, 'cib'], [120, 'lat'], [950, 'nav'], [1180, 'cas']]],
// Vascos, Navarra, Aragón
[-2.9, 43.25, [[-600, 'vas'], [320, 'eus']]], [-2.0, 43.25, [[-600, 'vas'], [320, 'eus']]], [-2.67, 42.85, [[-600, 'vas'], [320, 'eus'], [1780, 'cas']]],
[-1.65, 43.05, [[-600, 'vas'], [320, 'eus']]], [-1.65, 42.75, [[-600, 'vas'], [320, 'eus'], [1840, 'cas']]], [-2.0, 42.6, [[-600, 'vas'], [320, 'eus'], [1700, 'cas']]],
[-1.6, 42.1, [[-600, 'cib'], [80, 'lat'], [950, 'nav'], [1450, 'cas']]], [-0.6, 42.65, [[-600, 'vas'], [320, 'eus'], [950, 'nav']]],
[0.4, 42.6, [[-600, 'vas'], [320, 'eus'], [950, 'nav']]], [-0.4, 42.1, [[-600, 'ibe'], [60, 'lat'], [900, 'nav'], [1650, 'cas']]],
[-0.9, 41.65, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [990, 'ara'], [1150, 'nav'], [1480, 'cas']]], [-0.1, 41.2, [[-600, 'ibe'], [10, 'lat'], [800, 'rom'], [1000, 'ara'], [1160, 'nav'], [1500, 'cas']]],
[-1.6, 41.35, [[-600, 'cib'], [70, 'lat'], [800, 'rom'], [1000, 'ara'], [1150, 'nav'], [1480, 'cas']]], [-1.1, 40.35, [[-600, 'cib'], [70, 'lat'], [800, 'rom'], [1010, 'ara'], [1190, 'nav'], [1450, 'cas']]],
// Cataluña y sur de Francia
[2.15, 41.4, [[-600, 'ibe'], [-20, 'lat'], [900, 'cat']]], [1.25, 41.12, [[-600, 'ibe'], [-60, 'lat'], [800, 'rom'], [1120, 'cat']]], [2.8, 42.0, [[-600, 'ibe'], [-20, 'lat'], [850, 'cat']]],
[1.45, 42.35, [[-600, 'vas'], [120, 'lat'], [850, 'cat']]], [0.6, 41.6, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [1000, 'ara'], [1150, 'cat']]], [0.5, 40.8, [[-600, 'ibe'], [-20, 'lat'], [800, 'rom'], [980, 'ara'], [1150, 'cat']]],
[2.9, 42.7, [[-600, 'ibe'], [-20, 'lat'], [850, 'cat'], [1900, 'fra']]], [0.75, 42.8, [[-600, 'vas'], [250, 'lat'], [900, 'occ']]], [1.44, 43.6, [[-600, 'cel'], [50, 'lat'], [850, 'occ'], [1900, 'fra']]],
[-0.4, 43.7, [[-600, 'vas'], [250, 'lat'], [850, 'occ'], [1900, 'fra']]], [3.2, 43.4, [[-600, 'ibe'], [-10, 'lat'], [850, 'occ'], [1900, 'fra']]], [-1.2, 43.3, [[-600, 'vas'], [320, 'eus']]], [-1.2, 44.0, [[-600, 'vas'], [250, 'lat'], [850, 'occ'], [1900, 'fra']]], [-0.8, 43.6, [[-600, 'vas'], [250, 'lat'], [850, 'occ'], [1900, 'fra']]], [-0.6, 44.6, [[-600, 'vas'], [100, 'lat'], [850, 'occ'], [1900, 'fra']]],
// Levante y Baleares
[-0.35, 39.5, [[-600, 'ibe'], [-40, 'lat'], [800, 'rom'], [960, 'ara'], [1290, 'cat']]], [-0.05, 40.0, [[-600, 'ibe'], [-20, 'lat'], [800, 'rom'], [980, 'ara'], [1270, 'cat']]], [-0.1, 38.75, [[-600, 'ibe'], [-20, 'lat'], [800, 'rom'], [960, 'ara'], [1390, 'cat']]],
[-0.6, 38.35, [[-600, 'ibe'], [-40, 'lat'], [800, 'rom'], [960, 'ara'], [1320, 'cat']]], [-0.8, 39.1, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [980, 'ara'], [1609, 'cas']]], [-1.1, 39.5, [[-600, 'ibe'], [30, 'lat'], [800, 'rom'], [990, 'ara'], [1280, 'cas']]],
[2.75, 39.65, [[-600, 'ibe'], [-60, 'lat'], [800, 'rom'], [970, 'ara'], [1270, 'cat']]], [4.1, 39.95, [[-600, 'ibe'], [-40, 'lat'], [800, 'rom'], [970, 'ara'], [1310, 'cat']]], [1.4, 38.95, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [970, 'ara'], [1270, 'cat']]],
[-1.13, 38.0, [[-600, 'ibe'], [-40, 'lat'], [800, 'rom'], [950, 'ara'], [1290, 'cas']]], [-1.0, 37.65, [[-600, 'ibe'], [-90, 'lat'], [800, 'rom'], [950, 'ara'], [1280, 'cas']]], [-1.8, 38.9, [[-600, 'ibe'], [40, 'lat'], [800, 'rom'], [980, 'ara'], [1250, 'cas']]],
// Meseta sur
[-4.0, 39.86, [[-600, 'cib'], [40, 'lat'], [800, 'rom'], [990, 'ara'], [1190, 'cas']]], [-3.7, 40.4, [[-600, 'cib'], [70, 'lat'], [800, 'rom'], [1000, 'ara'], [1150, 'cas']]], [-3.1, 40.7, [[-600, 'cib'], [80, 'lat'], [800, 'rom'], [1000, 'ara'], [1130, 'cas']]],
[-2.1, 40.05, [[-600, 'cib'], [70, 'lat'], [800, 'rom'], [1000, 'ara'], [1210, 'cas']]], [-3.7, 38.9, [[-600, 'ibe'], [30, 'lat'], [800, 'rom'], [980, 'ara'], [1220, 'cas']]], [-5.0, 39.4, [[-600, 'lus'], [60, 'lat'], [800, 'rom'], [1000, 'ara'], [1200, 'cas']]],
[-6.9, 38.85, [[-600, 'tar'], [10, 'lat'], [800, 'rom'], [970, 'ara'], [1260, 'cas']]], [-6.35, 38.9, [[-600, 'tar'], [0, 'lat'], [800, 'rom'], [960, 'ara'], [1250, 'cas']]],
// Andalucía
[-4.78, 37.88, [[-600, 'tar'], [-80, 'lat'], [780, 'rom'], [920, 'ara'], [1255, 'cas']]], [-5.98, 37.39, [[-600, 'tar'], [-80, 'lat'], [780, 'rom'], [920, 'ara'], [1265, 'cas']]], [-6.9, 37.3, [[-600, 'tar'], [-40, 'lat'], [800, 'rom'], [940, 'ara'], [1275, 'cas']]],
[-6.2, 36.55, [[-600, 'tar'], [-60, 'lat'], [800, 'rom'], [930, 'ara'], [1280, 'cas']]], [-5.4, 36.2, [[-600, 'tar'], [-30, 'lat'], [780, 'rom'], [920, 'ara'], [1370, 'cas']]], [-3.8, 37.8, [[-600, 'ibe'], [-40, 'lat'], [800, 'rom'], [930, 'ara'], [1260, 'cas']]],
[-4.42, 36.75, [[-600, 'tar'], [-50, 'lat'], [800, 'rom'], [930, 'ara'], [1520, 'cas']]], [-3.6, 37.17, [[-600, 'ibe'], [-20, 'lat'], [800, 'rom'], [930, 'ara'], [1560, 'cas']]], [-3.2, 36.95, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [940, 'ara'], [1570, 'cas']]], [-2.46, 36.9, [[-600, 'ibe'], [-30, 'lat'], [800, 'rom'], [930, 'ara'], [1560, 'cas']]],
[-2.4, 37.7, [[-600, 'ibe'], [0, 'lat'], [800, 'rom'], [940, 'ara'], [1530, 'cas']]], [-5.1, 36.8, [[-600, 'tar'], [-30, 'lat'], [800, 'rom'], [930, 'ara'], [1510, 'cas']]]
]
};

var towns = [
[-6.29, 36.53, [[-796, 'Gadir', 3], [-206, 'Gades', 3], [500, '', 0], [900, 'Qādis', 1], [1262, 'Cádiz', 2], [1700, 'Cádiz', 3]], 'cadiz'],
[3.12, 42.13, [[-575, 'Emporion', 2], [-150, 'Emporiae', 2], [280, '', 0]], 'emporion'],
[-0.98, 37.6, [[-227, 'Qart Hadasht', 4], [-209, 'Carthago Nova', 4], [450, 'Carthago', 2], [711, 'Qarṭāǧanna', 1], [1245, 'Cartagena', 2]], 'cartagena'],
[-0.28, 39.68, [[-500, 'Arse (Sagunto)', 2], [-219, 'Saguntum', 2], [450, '', 0]], 'sagunto'],
[-2.44, 41.81, [[-300, 'Numancia', 2], [-133, '', 0]], 'numancia'],
[-4.78, 37.88, [[-169, 'Corduba', 4], [711, 'Qurṭuba', 4], [756, 'Qurṭuba', 5], [1031, 'Qurṭuba', 4], [1236, 'Córdoba', 3]], 'cordoba'],
[-5.99, 37.39, [[-600, 'Spal', 2], [-206, 'Hispalis', 3], [712, 'Išbīliya', 3], [1031, 'Išbīliya', 4], [1248, 'Sevilla', 4], [1503, 'Sevilla', 5], [1700, 'Sevilla', 4]], 'sevilla'],
[1.25, 41.12, [[-218, 'Tarraco', 4], [470, 'Tarraco', 2], [714, 'Ṭarrakūna', 1], [1120, 'Tarragona', 2]], 'tarragona'],
[2.17, 41.38, [[-10, 'Barcino', 2], [470, 'Barcinona', 2], [718, 'Baršilūna', 2], [801, 'Barcelona', 2], [1140, 'Barcelona', 4], [1850, 'Barcelona', 5]], 'barcelona'],
[-0.88, 41.65, [[-14, 'Caesaraugusta', 3], [714, 'Saraqusṭa', 4], [1118, 'Zaragoza', 3], [1950, 'Zaragoza', 4]], 'zaragoza'],
[-6.35, 38.92, [[-25, 'Emerita Augusta', 4], [470, 'Emerita', 3], [713, 'Mārida', 2], [900, 'Mārida', 1], [1230, 'Mérida', 1]], 'merida'],
[-4.02, 39.86, [[-190, 'Toletum', 2], [542, 'Toletum', 4], [711, 'Ṭulayṭula', 4], [1085, 'Toledo', 4], [1561, 'Toledo', 3], [1800, 'Toledo', 2]], 'toledo'],
[-0.38, 39.47, [[-138, 'Valentia', 2], [714, 'Balansiya', 2], [1010, 'Balansiya', 4], [1238, 'Valencia', 4]], 'valencia'],
[-7.56, 43.01, [[-15, 'Lucus Augusti', 2], [500, 'Lucus', 1], [1100, 'Lugo', 1]], 'lugo'],
[-8.42, 41.55, [[-16, 'Bracara Augusta', 3], [411, 'Bracara', 3], [600, 'Bracara', 2], [1070, 'Braga', 2]], 'braga'],
[-6.05, 42.46, [[-14, 'Asturica', 2], [500, '', 0]], 'astorga'],
[-5.57, 42.6, [[74, 'Legio', 2], [500, '', 0], [856, 'León', 2], [914, 'León', 3], [1300, 'León', 2]], 'leon'],
[-1.64, 42.82, [[-74, 'Pompaelo', 1], [824, 'Pamplona', 2]], 'pamplona'],
[-9.14, 38.71, [[-138, 'Olisipo', 3], [714, 'al-Ušbūna', 3], [1147, 'Lisboa', 4], [1500, 'Lisboa', 5]], 'lisboa'],
[-8.61, 41.15, [[868, 'Oporto', 2], [1850, 'Oporto', 4]], 'oporto'],
[-5.85, 43.36, [[791, 'Oviedo', 2]], 'oviedo'],
[-8.54, 42.88, [[830, 'Santiago', 2], [1075, 'Santiago', 3], [1500, 'Santiago', 2]], 'santiago'],
[-3.7, 42.34, [[884, 'Burgos', 1], [1040, 'Burgos', 3], [1600, 'Burgos', 2]], 'burgos'],
[-3.6, 37.18, [[1013, 'Ġarnāṭa', 3], [1238, 'Ġarnāṭa', 4], [1492, 'Granada', 4]], 'granada'],
[-1.13, 37.99, [[825, 'Mursiya', 2], [1140, 'Mursiya', 4], [1243, 'Murcia', 3]], 'murcia'],
[-2.46, 36.84, [[955, 'al-Mariyya', 4], [1489, 'Almería', 2]], 'almeria'],
[-4.42, 36.72, [[-700, 'Malaka', 2], [-200, 'Malaca', 2], [743, 'Mālaqa', 3], [1487, 'Málaga', 3], [1950, 'Málaga', 4]], 'malaga'],
[2.65, 39.57, [[-123, 'Palma', 2], [500, '', 0], [903, 'Mayūrqa', 3], [1229, 'Palma', 3]], 'palma'],
[-3.7, 40.42, [[860, 'Maǧrīṭ', 1], [1085, 'Madrid', 1], [1561, 'Madrid', 4], [1850, 'Madrid', 5]], 'madrid'],
[-2.94, 43.26, [[1300, 'Bilbao', 1], [1880, 'Bilbao', 4]], 'bilbao'],
[10.32, 36.85, [[-800, 'Cartago', 5], [-146, '', 0], [-44, 'Carthago', 4], [698, '', 0]], 'cartago'],
[12.49, 41.9, [[-700, 'Roma', 3], [-264, 'Roma', 5], [450, 'Roma', 4], [600, 'Roma', 3]], 'roma'],
[5.37, 43.3, [[-600, 'Massalia', 3], [-49, 'Massilia', 3], [500, 'Marsella', 2]], 'marsella'],
[1.44, 43.6, [[418, 'Tolosa', 3], [700, 'Toulouse', 2]], 'toulouse'],
[10.1, 35.68, [[670, 'Kairuán', 4]], 'kairuan'],
[-5.8, 35.78, [[-400, 'Tingis', 2], [702, 'Tánger', 2]], 'tanger'],
[-5.0, 34.06, [[789, 'Fez', 3]], 'fez'],
[-8.0, 31.63, [[1070, 'Marrakech', 4]], 'marrakech'],
[-0.64, 35.7, [[902, 'Orán', 2]], 'oran'],
[3.06, 36.77, [[950, 'Argel', 2], [1516, 'Argel', 4]], 'argel'],
[10.18, 36.8, [[698, 'Túnez', 3]], 'tunez'],
// El mundo, para la escena del imperio
[-6.9, 37.2, [[1492, 'Palos', 2], [1500, '', 0]], 'w-palos'],
[-69.9, 18.48, [[1496, 'Santo Domingo', 2]], 'w-sd'],
[-82.36, 23.13, [[1519, 'La Habana', 3]], 'w-habana'],
[-99.13, 19.43, [[1400, 'Tenochtitlan', 5], [1521, 'México', 5]], 'w-mexico'],
[-99.9, 16.85, [[1550, 'Acapulco', 2]], 'w-acapulco'],
[-71.97, -13.53, [[1400, 'Cuzco', 4], [1800, '', 0]], 'w-cuzco'],
[-77.04, -12.05, [[1535, 'Lima', 4]], 'w-lima'],
[-65.75, -19.59, [[1545, 'Potosí', 4]], 'w-potosi'],
[-75.5, 10.4, [[1533, 'Cartagena de Indias', 3]], 'w-cartagena'],
[-239.02, 14.6, [[1571, 'Manila', 4]], 'w-manila'],
[-58.4, -34.6, [[1580, 'Buenos Aires', 2], [1776, 'Buenos Aires', 3]], 'w-ba'],
[-5.99, 37.39, [[1400, 'Sevilla', 4]], 'w-sevilla']
];
var HISPANIA = ['cadiz', 'emporion', 'cartagena', 'sagunto', 'numancia', 'cordoba', 'sevilla', 'tarragona', 'barcelona', 'zaragoza', 'merida', 'toledo', 'valencia', 'lugo', 'braga', 'astorga', 'leon', 'pamplona', 'lisboa', 'malaga', 'palma', 'cartago', 'roma', 'marsella'];
var MODERNAS = ['sevilla', 'cadiz', 'barcelona', 'zaragoza', 'valencia', 'pamplona', 'lisboa', 'oviedo', 'santiago', 'granada', 'murcia', 'malaga', 'palma', 'madrid', 'bilbao', 'toledo', 'cordoba', 'cartagena'];
var MUNDO = towns.filter(function (t) { return t[3].indexOf('w-') === 0; }).map(function (t) { return t[3]; });

var CORAN = '#2f8a5b', LEON = '#8a62a8', CASTILLA = '#d3a021', ARAGON = '#d06a2c', NAVARRA = '#a43a4e', PORTUGAL = '#4c80bd', BARCELONA = '#c4553a';
var medieval = {
'Visigothic Kingdom': ['Reino visigodo', '#8a7a4c', [[-3.5, 40.4], [-5.5, 42.8]]],
'Umayyad Caliphate': ['Califato omeya', CORAN, [[-3.6, 39.2], [2, 34]]],
'Emirate of Córdoba': ['Al-Ándalus: emirato de Córdoba', CORAN, [[-4.1, 38.8]]],
'Caliphate of Córdoba': ['Al-Ándalus: califato de Córdoba', CORAN, [[-4.1, 38.8]]],
'Kingdom of Asturias': ['Reino de Asturias', LEON, [[-6.2, 42.9]]],
'Kingdom of León': ['Reino de León', LEON, [[-5.9, 42.1], [-6.0, 41.6]]],
'León and Castile': ['León y Castilla', CASTILLA, [[-4.6, 41.9]]],
'Kingdom of Castile': ['Castilla', CASTILLA, [[-3.6, 41.5], [-3.9, 40.6], [-3.6, 42.3]]],
'Crown of Castile': ['Corona de Castilla', CASTILLA, [[-4.2, 40.6]]],
'Kingdom of Aragon': ['Aragón', ARAGON, [[-0.6, 41.9], [-0.4, 42.5]]],
'Crown of Aragon': ['Corona de Aragón', ARAGON, [[-0.1, 41.3]]],
'County of Ribagorza': ['Pamplona y sus condados', NAVARRA, [[-1.4, 42.6]]],
'Kingdom of Pamplona': ['Pamplona', NAVARRA, [[-1.6, 42.75]]],
'Kingdom of Navarre': ['Navarra', NAVARRA, [[-1.7, 42.65]]],
'County of Barcelona': ['Condado de Barcelona', BARCELONA, [[1.9, 41.85]]],
'County of Urgell': ['Urgel', BARCELONA, [[1.2, 41.9]]],
'Kingdom of Portugal': ['Portugal', PORTUGAL, [[-8.1, 39.8], [-8.2, 41.3]]],
'Kingdom of the Franks': ['Reino de los francos', '#5b7088', [[2, 45], [2, 42.5]]],
'West Franks': ['Francia', '#5b7088', [[2, 45], [2.2, 42.4]]],
'Almoravid Dynasty': ['Almorávides', '#1f6f4a', [[-5.2, 38], [-6, 33]]],
'Almohad Caliphate': ['Almohades', '#1f6f4a', [[-4.8, 37.7], [-6, 33]]],
'Emirate of Granada': ['Granada nazarí', CORAN, [[-3.7, 36.98]]],
'Taifa of Badajoz': ['Badajoz', '#5fa777', [[-7.4, 39.2]]], 'Taifa of Toledo': ['Toledo', '#3f8f8a', [[-3.3, 39.6]]],
'Taifa of Valencia': ['Valencia', '#86b04f', [[-0.9, 39.5]]], 'Taifa of Granada': ['Granada', '#4d9b5c', [[-3.4, 37.4]]],
'Taifa of Zaragoza': ['Zaragoza', '#6aa38f', [[-0.7, 41.4]]], 'Taifa of Seville': ['Sevilla', '#2f8a5b', [[-6.2, 37.7]]], 'Taifa of Murcia': ['Murcia', '#86b04f', [[-1.5, 38.4]]]
};

(window.RELATOS = window.RELATOS || {}).espana = {
maps: ['oeste', 'iberia'],
rivers: ['Ebro', 'Duero', 'Douro', 'Tagus', 'Tajo', 'Tejo', 'Guadiana', 'Guadalquivir', 'Segura', 'Júcar', 'Miño', 'Minho', 'Segre', 'Genil', 'Garonne', 'Rhône', 'Pisuerga', 'Rhine', 'Loire', 'Po', 'Seine', 'Sil', 'Jalón', 'Turia', 'Esla', 'Tormes'],
title: 'España, contada con mapas',
lead: 'Once mapas que se mueven, de los fenicios a hoy. Mira de dónde vino cada pueblo, por dónde avanzó cada lengua y qué dejó en el país.',
field: field, towns: towns,
scenes: [
{ short: 'Antes de Roma', title: 'Muchos pueblos, muchas lenguas', field: true, towns: HISPANIA,
moves: [
{ path: [[19.5, 34.2, -815], [14.5, 35.6, -812], [11.2, 37.6, -809], [5, 37.7, -805], [-1, 36.4, -801], [-5.2, 35.95, -798], [-6.4, 36.5, -795]], label: 'Fenicios', color: MORADO, icon: 'barco', rough: true, until: -560 },
{ path: [[19.5, 38.3, -607], [15.7, 37.9, -603], [12, 39.6, -601], [8.6, 42.6, -599], [5.4, 43.25, -597], [5.38, 43.2, -580], [4.3, 42.9, -577], [3.2, 42.15, -575]], label: 'Griegos de Focea', color: AZUL, icon: 'barco', rough: true, until: -400 },
{ path: [[10.4, 36.95, -245], [6, 37.4, -242], [0, 36.5, -239], [-6.1, 36.45, -237], [-5.2, 37.3, -234], [-3.8, 37.8, -231], [-1.1, 37.65, -227]], label: 'Cartagineses', color: ROJO, icon: 'ejercito', until: -219 }
],
events: [{ year: -795, at: [-6.29, 36.53], text: 'Gadir, hacia el s. IX a. C.', kind: 'lugar', until: -700, pulse: 30 }, { year: -575, at: [3.12, 42.13], text: 'fundada en 575 a. C.', kind: 'lugar', until: -470, pulse: 30 }],
key: [['flow', MORADO, 'ruta por mar (aproximada)'], ['area', '#d9822b', 'zona de una lengua; más pálida donde se mezclan'], ['town', '', 'ciudad, con su nombre de entonces']],
sure: 'Las ciudades y las fechas de llegada vienen de las excavaciones y de los autores antiguos. Las zonas de lenguas son una reconstrucción nuestra a partir de dónde han aparecido inscripciones: nadie sabe el límite exacto. Las rutas por mar son orientativas.',
sources: ['Paleohispanic languages', 'Cádiz', 'Empúries', 'Second Punic War'],
beats: [
{ from: -850, to: -816, seconds: 7, box: TODA, text: 'Hace 2.800 años no existía España. En la costa se hablaba ibérico; en el interior y el norte, lenguas celtas; y junto a los Pirineos, la antepasada del euskera.' },
{ from: -815, to: -760, seconds: 9, box: [-10, 31, 19.9, 45], text: 'Los fenicios llegan por mar en busca de plata y fundan Gadir, la actual Cádiz. Traen el alfabeto, el vino y el torno de alfarero.' },
{ from: -608, to: -540, seconds: 9, box: [-6, 35.5, 19.5, 46], text: 'Los griegos entran por el norte. Emporion significa «mercado», y de ahí viene el nombre de Ampurias.' },
{ from: -246, to: -222, seconds: 9, box: [-10.5, 33.5, 13, 45], text: 'Cartago pierde una guerra con Roma y busca aquí minas y soldados para la siguiente. Funda Qart Hadasht, «ciudad nueva»: Cartagena.' }
] },

{ short: 'Aníbal y Roma', title: 'Doscientos años para conquistar una península', towns: HISPANIA,
polities: { 'Carthage': ['Cartago', '#9a4a9c', [[-3.6, 37.7], [9.3, 35.6]]], 'Roman Republic': ['Roma', '#b8372a', [[-1.2, 40.2, -170, 0], [-4.8, 38.4, -160, 0], [12.8, 43]]], 'Roman Empire': ['Roma', '#b8372a', [[-3.8, 40.3], [12.8, 43]]] },
moves: [
{ path: [[-1, 37.6, -217.9], [-0.35, 39.4, -217.8], [0.5, 40.8, -217.72], [2.3, 42.35, -217.62], [3.1, 43.2, -217.54], [4.7, 44.1, -217.45], [5.8, 45.3, -217.36], [6.9, 45.15, -217.28], [7.7, 45.05, -217.22], [9.6, 45.05, -217.05], [11.3, 43.8, -216.6], [12.1, 43.2, -216.5], [14.5, 41.6, -216.1], [16.13, 41.3, -215.5]], label: 'Aníbal', color: MORADO, icon: 'ejercito', width: 4, until: -207 },
{ path: [[9, 44.2, -217.6], [5.3, 43.15, -217.5], [3.15, 42.1, -217.4], [1.25, 41.1, -217.2], [0.6, 40.75, -216.5], [-0.3, 39.6, -211.5], [-0.98, 37.62, -208.7], [-3.5, 38.0, -207.5], [-5.9, 37.5, -205.7], [-6.25, 36.6, -205.2]], label: 'Los Escipiones', color: ROJO, icon: 'ejercito', width: 4, until: -190 },
{ path: [[-0.4, 41.4, -153], [-1.6, 41.4, -152.5], [-2.4, 41.75, -152], [-2.44, 41.81, -133]], label: 'Legiones', color: ROJO, icon: 'ejercito', until: -120 },
{ path: [[-3.7, 41.8, -26], [-4.1, 42.7, -25.4], [-5.4, 42.8, -24.8], [-6.4, 42.6, -23], [-5.6, 43.3, -19]], label: 'Augusto', color: ROJO, icon: 'ejercito' }
],
events: [
{ year: -218.9, at: [-0.28, 39.68], text: 'asedio, 219 a. C.', kind: 'batalla', until: -209, pulse: 0.5 }, { year: -215.6, at: [16.13, 41.3], text: 'Cannas, 216 a. C.', kind: 'batalla', until: -209, pulse: 1 },
{ year: -208.7, at: [-0.98, 37.6], text: 'Roma la toma, 209 a. C.', kind: 'batalla', until: -200, pulse: 1 }, { year: -205.7, at: [-5.95, 37.5], text: 'Ilipa, 206 a. C.', kind: 'batalla', until: -180, pulse: 1 },
{ year: -133, at: [-2.44, 41.81], text: 'Numancia cae, 133 a. C.', kind: 'batalla', until: -80, pulse: 8 }, { year: -19, at: [-5, 43.1], text: 'fin de las guerras cántabras, 19 a. C.', kind: 'batalla', pulse: 4 }
],
names: [[-2.6, 41.3, 'celtíberos', -200, -130], [-7.4, 40.3, 'lusitanos', -200, -130], [-4.6, 43.1, 'cántabros', -200, -24], [-6.0, 43.2, 'astures', -200, -24], [-7.9, 42.7, 'galaicos', -200, -30]],
key: [['area', '#b8372a', 'territorio de Roma cada año'], ['area', '#9a4a9c', 'territorio de Cartago'], ['line', MORADO, 'marcha de un ejército'], ['battle', '', 'batalla o asedio']],
sure: 'Las fronteras de cada año salen de un atlas histórico de datos abiertos (Cliopatria) y son aproximadas en el interior. Los lugares y años de las batallas están documentados. El camino entre ellos está simplificado, y el paso exacto de los Alpes se discute.',
sources: ['Second Punic War', 'Celtiberian Wars', 'Hispania', 'Romanization of Hispania'],
beats: [
{ from: -219, to: -218, seconds: 7, box: [-10, 35.3, 4.6, 44.3], text: 'Aníbal asedia ocho meses Sagunto, ciudad amiga de Roma. Es la excusa para la guerra.' },
{ from: -218, to: -215.4, seconds: 13, box: [-10, 34, 18.5, 47], text: 'Sale de Cartagena con elefantes, cruza los Pirineos y los Alpes y derrota a Roma en su propia casa. Roma responde cortándole el camino de vuelta: desembarca en Ampurias.' },
{ from: -215, to: -204, seconds: 9, box: TODA, text: 'Escipión toma Cartagena y vence en Ilipa. Roma vino a echar a Cartago, y al ver las minas de plata se quedó.' },
{ from: -200, to: -130, seconds: 11, text: 'El interior resiste. Numancia, una ciudad celtíbera pequeña, aguanta años de ataques hasta que la rinden por hambre en el 133 a. C.' },
{ from: -60, to: -14, seconds: 9, text: 'Las montañas del norte son lo último. Augusto viene en persona, y la guerra termina en el 19 a. C.: dos siglos después de empezar.' }
] },

{ short: 'Hablar latín', title: 'Cómo se dejó de hablar ibérico', field: true, towns: HISPANIA,
roads: [
{ path: [[3.0, 42.45, -10], [2.17, 41.4, -9], [1.25, 41.12, -8], [-0.28, 39.68, -6], [-0.4, 39.45, -5], [-1.9, 38.75, -4], [-3.4, 38.1, -3], [-4.78, 37.88, -2], [-5.9, 37.4, -1], [-6.29, 36.55, 1]] },
{ path: [[-6.35, 38.92, 5], [-6.3, 39.9, 8], [-5.7, 40.95, 12], [-5.75, 41.8, 16], [-6.05, 42.46, 20]] },
{ path: [[1.25, 41.12, 5], [0.6, 41.6, 8], [-0.88, 41.65, 12], [-2.4, 42.4, 18], [-3.7, 42.4, 24], [-5.57, 42.6, 30], [-6.05, 42.46, 32], [-7.56, 43.01, 40]] },
{ path: [[-6.35, 38.92, 15], [-5.0, 39.7, 20], [-4.02, 39.86, 25], [-2.9, 40.9, 32], [-1.6, 41.4, 36], [-0.88, 41.65, 40]] },
{ path: [[-9.14, 38.71, 20], [-8.4, 40.2, 28], [-8.42, 41.55, 36], [-6.05, 42.46, 50]] }
],
moves: [{ path: [[-6.75, 42.45, 70], [-6.1, 41.5, 74], [-6.35, 38.95, 80], [-6.0, 37.4, 85], [-6.4, 36.5, 88], [-5.3, 35.95, 92], [0, 37.3, 98], [6, 38.6, 104], [12.2, 41.7, 110]], label: 'Oro de Las Médulas', color: '#7d5600', icon: 'plata', flow: true, rough: true, until: 200 }],
events: [{ year: -25, at: [-6.35, 38.92], text: 'Mérida, para soldados retirados', kind: 'lugar', until: 30, pulse: 8 }, { year: 60, at: [-6.76, 42.46], text: 'Las Médulas', kind: 'lugar', until: 230, pulse: 15 }, { year: 98, at: [-6.05, 37.44], text: 'Itálica: aquí nació Trajano', kind: 'lugar', until: 190, pulse: 12 }],
key: [['area', '#c23b2e', 'zona donde ya se habla latín'], ['line', '#7a3b16', 'calzada romana principal'], ['flow', '#7d5600', 'camino del oro (aproximado)']],
sure: 'Las últimas inscripciones ibéricas y celtíberas son de hacia el cambio de era, y eso ordena el mapa: primero la costa y el sur, después el interior y al final el noroeste. Las fechas de cada lugar son estimaciones nuestras. Las calzadas unen las ciudades por las que pasaban, sin cada curva.',
sources: ['Romanization of Hispania', 'Paleohispanic languages', 'Hispania', 'Basque language'],
beats: [
{ from: -180, to: -40, seconds: 11, box: TODA, text: 'Nadie obliga a hablar latín. Lo aprende quien quiere vender, pleitear o hacer carrera, y empieza por los puertos y el valle del Guadalquivir.' },
{ from: -40, to: 60, seconds: 11, text: 'Llegan soldados retirados con tierras, y calzadas que unen las ciudades. Por ellas viajan el latín, las leyes y las tabernas.' },
{ from: 60, to: 180, seconds: 10, box: [-10, 34.5, 14, 46], text: 'Del noroeste sale oro hacia Roma. Los ricos de aquí ya son romanos del todo: Trajano y Adriano, emperadores, vienen de familias de Itálica.' },
{ from: 180, to: 400, seconds: 10, box: TODA, text: 'Todas las lenguas anteriores desaparecen menos una. En los montes del Pirineo occidental, el euskera sobrevive hasta hoy.' }
] },

{ short: 'Los visigodos', title: 'Se rompe el Imperio', towns: HISPANIA.concat(['toulouse']),
polities: {
'Western Roman Empire': ['Imperio romano de Occidente', '#b8372a', [[-3.8, 40.3], [0.4, 41.6], [12.5, 43]]], 'Vandals': ['Vándalos', '#5d7a3a', [[-4.6, 37.6], [-5.6, 41.6]]], 'Alans': ['Alanos', '#8a6d3b', [[-6.3, 39.6]]],
'Kingdom of the Suebi': ['Suevos', '#3f7f93', [[-7.9, 41.8], [-6, 39.5]]], 'Visigothic Kingdom': ['Reino visigodo', '#8a7a4c', [[-3.6, 40.3], [0.6, 44.2]]], 'Eastern Roman Empire': ['Bizancio', '#7b4fa0', [[-3.2, 37.2], [13, 42.6]]],
'Kingdom of the Franks': ['Francos', '#5b7088', [[2, 47]]]
},
moves: [
{ path: [[8.3, 50.0, 406.9], [4.5, 49.2, 407.4], [2, 47, 408], [0, 44.5, 408.8], [-1.3, 43.1, 409.7], [-3.7, 42.2, 410.2], [-7.6, 42.2, 411.2]], label: 'Suevos', color: '#1d5264', icon: 'gente', rough: true, until: 440 },
{ path: [[8.7, 49.7, 406.9], [5, 48.6, 407.4], [2.8, 46.4, 408], [0.6, 44, 408.8], [-1.1, 42.9, 409.7], [-3.5, 40.6, 410.6], [-5.6, 37.5, 413], [-5.6, 36.1, 429], [-3, 35.2, 430], [3, 36.4, 433], [10.1, 36.8, 439]], label: 'Vándalos y alanos', color: '#38541b', icon: 'gente', rough: true, until: 470 },
{ path: [[12.5, 41.9, 410.6], [16, 39.4, 411], [11.2, 43.8, 411.7], [7, 44, 412.3], [3.6, 43.4, 413.5], [2.2, 41.45, 415.5], [1.44, 43.6, 418.5], [1.3, 43.3, 455], [-2.5, 42.4, 456], [-6, 42.4, 456.8]], label: 'Visigodos', color: '#5a3f08', icon: 'gente', until: 500 },
{ path: [[0.34, 46.5, 507.3], [1.4, 43.7, 508], [2.9, 42.6, 510], [2.1, 41.4, 512], [-0.9, 41.6, 530], [-4.02, 39.86, 545]], label: 'Visigodos', color: '#5a3f08', icon: 'gente', width: 4, until: 580 },
{ path: [[14, 36, 551], [6, 38.2, 551.6], [-0.9, 37.5, 552.4]], label: 'Tropas de Bizancio', color: MORADO, icon: 'barco', rough: true, until: 580 },
{ path: [[-4.0, 39.9, 583], [-5.6, 41.2, 584], [-8.3, 41.6, 585]], label: 'Leovigildo', color: '#5a3f08', icon: 'ejercito', until: 600 }
],
events: [{ year: 410.6, at: [12.49, 41.9], text: 'saqueada en 410', kind: 'batalla', until: 420, pulse: 3 }, { year: 507.2, at: [0.34, 46.5], text: 'Vouillé, 507', kind: 'batalla', until: 530, pulse: 5 }, { year: 589, at: [-4.02, 39.86], text: 'concilio de 589', kind: 'lugar', pulse: 8 }],
key: [['line', '#5a3f08', 'pueblo o ejército en marcha'], ['flow', '#1d5264', 'camino poco conocido'], ['area', '#8a7a4c', 'quién gobierna cada zona, año a año']],
sure: 'Se sabe quién llegó, el año y dónde acabó. Del camino por la Galia hay pocas noticias, y por eso va con línea discontinua. En los datos de fronteras, las del siglo V son las más inseguras de este relato.',
sources: ['Hispania', 'Visigothic Kingdom', 'Vandals', 'Kingdom of the Suebi'],
beats: [
{ from: 406, to: 415, seconds: 12, box: [-10.5, 35, 14, 51], text: 'A finales de 406, suevos, vándalos y alanos cruzan el Rin. En 409 entran en Hispania y se reparten las provincias. Un año después, los visigodos saquean Roma.' },
{ from: 415, to: 460, seconds: 11, box: [-10.5, 34, 13, 47], text: 'Roma contrata a los visigodos para echarlos y les da tierras en torno a Toulouse. Los vándalos pasan a África. Los suevos se quedan en Galicia.' },
{ from: 505, to: 556, seconds: 11, box: [-10.5, 35, 9, 48.5], text: 'Los francos los derrotan en 507. Los visigodos cambian Toulouse por Toledo, y Bizancio aprovecha para quedarse la costa sur.' },
{ from: 580, to: 640, seconds: 11, box: TODA, text: 'Toledo acaba dominando casi toda la península. En 589 el rey se hace católico como su pueblo. Los godos eran pocos y acabaron hablando latín.' }
] },

{ short: '711', title: 'La llegada del islam', polities: medieval, towns: ['cadiz', 'cartagena', 'cordoba', 'sevilla', 'tarragona', 'barcelona', 'zaragoza', 'merida', 'toledo', 'valencia', 'lugo', 'leon', 'pamplona', 'lisboa', 'oviedo', 'santiago', 'murcia', 'almeria', 'palma', 'kairuan', 'tanger', 'fez', 'toulouse', 'madrid', 'burgos'],
moves: [
{ path: [[-5.8, 35.78, 711.2], [-5.36, 36.13, 711.35], [-5.95, 36.6, 711.55], [-5.1, 37.4, 711.65], [-4.78, 37.88, 711.75], [-3.8, 38.6, 711.85], [-4.02, 39.86, 711.95], [-4.8, 39.96, 713.4], [-0.88, 41.65, 714.2], [-4.5, 42.3, 714.6], [-5.8, 43.2, 714.8]], label: 'Tariq', color: NEGRO, icon: 'ejercito', width: 4, until: 730 },
{ path: [[10.1, 35.7, 711.4], [3, 35.8, 711.8], [-5.3, 35.85, 712.4], [-5.99, 37.39, 712.6], [-6.35, 38.92, 713.4], [-4.8, 39.96, 713.6]], label: 'Musa', color: '#7a4a10', icon: 'ejercito', width: 4, until: 730 },
{ path: [[-5.99, 37.39, 713], [-3.6, 37.2, 713.2], [-1.13, 37.95, 713.4]], label: 'Abd al-Aziz', color: '#8a3f22', icon: 'ejercito', until: 725 },
{ path: [[0.6, 41.6, 717], [2.17, 41.38, 718.5], [3, 43.18, 720], [1.44, 43.6, 721.4]], label: 'hacia el norte', color: NEGRO, icon: 'ejercito', until: 740 },
{ path: [[19.5, 32.4, 752], [10.5, 35.2, 753], [0, 35.4, 754.5], [-3.2, 35.2, 755.3], [-3.4, 36.75, 755.7], [-4.78, 37.88, 756.4]], label: 'Abderramán, de Damasco', color: MORADO, icon: 'gente', rough: true, until: 790 }
],
events: [{ year: 711.5, at: [-5.95, 36.6], text: 'Guadalete, 711', kind: 'batalla', until: 722, pulse: 0.6 }, { year: 722, at: [-5.06, 43.31], text: 'Covadonga, 718 o 722', kind: 'batalla', until: 775, pulse: 4 }, { year: 801, at: [2.17, 41.38], text: 'los francos toman Barcelona, 801', kind: 'batalla', until: 850, pulse: 8 }, { year: 929, at: [-4.78, 37.88], text: 'califato propio, 929', kind: 'lugar', until: 990, pulse: 10 }],
key: [['area', CORAN, 'gobierno musulmán'], ['area', LEON, 'reinos cristianos del norte'], ['line', NEGRO, 'marcha de un ejército'], ['battle', '', 'batalla o asedio']],
sure: 'Guadalete, Sevilla, Mérida y el pacto de Murcia tienen fecha. El orden de otras ciudades y el número de soldados se discuten: las crónicas se escribieron mucho después. El norte montañoso aparece con una frontera más clara de lo que fue.',
sources: ['Umayyad conquest of Hispania', 'Al-Andalus', 'Reconquista'],
beats: [
{ from: 710.8, to: 712, seconds: 11, box: [-10, 34.4, 5, 44.3], text: 'Los visigodos se pelean por el trono. Tariq cruza el Estrecho con unos miles de hombres, casi todos bereberes, vence al rey Rodrigo y llega a Toledo.' },
{ from: 712, to: 721.5, seconds: 12, box: [-10.5, 33.5, 11.5, 45], text: 'Muchas ciudades pactan: conservan casas, iglesias y jueces a cambio de un impuesto. En pocos años cae casi todo el reino.' },
{ from: 722, to: 800, seconds: 11, box: [-10.5, 32, 12, 45], text: 'En Damasco matan a la familia del califa. Un superviviente, Abderramán, huye hasta Córdoba y funda su propio Estado. En las montañas del norte nacen reinos cristianos.' },
{ from: 800, to: 1005, seconds: 12, box: TODA, text: 'Córdoba llega a ser la mayor ciudad de Europa occidental. Hacia el año 1000, la mayoría de la población es musulmana, casi toda descendiente de gente de aquí que se convirtió.' }
] },

{ short: 'La frontera baja', title: 'Cuatro siglos de frontera en movimiento', polities: medieval, towns: ['cordoba', 'sevilla', 'tarragona', 'barcelona', 'zaragoza', 'toledo', 'valencia', 'leon', 'pamplona', 'lisboa', 'santiago', 'burgos', 'granada', 'murcia', 'almeria', 'malaga', 'palma', 'marrakech', 'oporto', 'cadiz', 'madrid', 'merida'],
roads: [{ path: [[0.8, 44.3, 1040], [-1.2, 43.1, 1045], [-1.64, 42.82, 1047], [-2.45, 42.46, 1050], [-3.7, 42.34, 1054], [-5.57, 42.6, 1060], [-6.6, 42.55, 1064], [-8.54, 42.88, 1070]], color: '#c27a00' }],
moves: [
{ path: [[-8, 31.7, 1085.6], [-5.6, 33.9, 1086.2], [-5.4, 36.1, 1086.5], [-5.99, 37.4, 1086.6], [-6.97, 38.9, 1086.8]], label: 'Almorávides', color: '#17573a', icon: 'ejercito', width: 4, until: 1115 },
{ path: [[-8, 31.7, 1146], [-5.8, 35.6, 1146.6], [-5.99, 37.39, 1147.5]], label: 'Almohades', color: '#17573a', icon: 'ejercito', width: 4, until: 1175 },
{ path: [[-4.02, 39.86, 1212.45], [-3.8, 38.9, 1212.5], [-3.55, 38.3, 1212.55]], label: 'Castilla, Aragón y Navarra', color: '#6b4700', icon: 'ejercito', width: 4, until: 1225 },
{ path: [[1.1, 41.05, 1229.6], [2.5, 39.55, 1229.75]], label: 'Jaime I', color: '#a8481a', icon: 'barco', until: 1236 },
{ path: [[-0.1, 40.8, 1232], [-0.3, 40, 1236], [-0.38, 39.47, 1238.7]], label: 'Jaime I', color: '#a8481a', icon: 'ejercito', until: 1246 },
{ path: [[-3.6, 38.3, 1235.5], [-4.78, 37.88, 1236.4], [-3.8, 37.77, 1246.2], [-5.99, 37.39, 1248.8]], label: 'Fernando III', color: '#6b4700', icon: 'ejercito', until: 1262 }
],
events: [
{ year: 1085.4, at: [-4.02, 39.86], text: 'conquista, 1085', kind: 'batalla', until: 1112, pulse: 5 }, { year: 1118, at: [-0.88, 41.65], text: 'conquista, 1118', kind: 'batalla', until: 1140, pulse: 5 }, { year: 1147.8, at: [-9.14, 38.71], text: 'conquista, 1147', kind: 'batalla', until: 1180, pulse: 5 },
{ year: 1212.5, at: [-3.55, 38.3], text: 'Las Navas de Tolosa, 1212', kind: 'batalla', until: 1233, pulse: 4 }, { year: 1236.4, at: [-4.78, 37.88], text: 'conquista, 1236', kind: 'batalla', until: 1290, pulse: 4 }, { year: 1238.7, at: [-0.38, 39.47], text: 'conquista, 1238', kind: 'batalla', until: 1290, pulse: 4 },
{ year: 1248.8, at: [-5.99, 37.39], text: 'conquista, 1248', kind: 'batalla', until: 1290, pulse: 4 }, { year: 1492, at: [-3.6, 37.18], text: 'se rinde el 2 de enero de 1492', kind: 'batalla', pulse: 6 }
],
key: [['area', CORAN, 'gobierno musulmán'], ['area', CASTILLA, 'Castilla'], ['area', ARAGON, 'Aragón'], ['area', PORTUGAL, 'Portugal'], ['line', '#c27a00', 'Camino de Santiago'], ['battle', '', 'conquista o batalla']],
sure: 'Las fechas de cada conquista están documentadas. Las fronteras son las de Cliopatria: entre un reino y otro había anchas tierras de nadie, no una línea. Quienes lo vivieron no lo llamaron «Reconquista»; la palabra se hizo común mucho después y se discute.',
sources: ['Reconquista', 'Taifa', 'Battle of Las Navas de Tolosa', 'Camino de Santiago'],
beats: [
{ from: 1005, to: 1080, seconds: 11, box: TODA, text: 'El califato se rompe en pequeños reinos, las taifas, que pagan a los cristianos para que no ataquen. Por el Camino de Santiago entran gente, dinero e ideas de Europa.' },
{ from: 1080, to: 1115, seconds: 10, box: [-10.6, 31, 5, 44.3], text: 'Castilla toma Toledo. Las taifas, asustadas, llaman a los almorávides del Sáhara, que se quedan con ellas.' },
{ from: 1115, to: 1205, seconds: 10, text: 'Nacen Portugal y la Corona de Aragón. De Marruecos llega otra dinastía, los almohades, más dura con judíos y cristianos.' },
{ from: 1210, to: 1262, seconds: 14, box: TODA, text: 'Tras Las Navas todo se acelera. En menos de cuarenta años caen Córdoba, Valencia y Sevilla. Los campos se reparten entre los conquistadores.' },
{ from: 1262, to: 1493, seconds: 12, text: 'Granada resiste dos siglos y medio más y levanta la Alhambra. Cae en 1492.' }
] },

{ short: 'Lenguas hacia el sur', title: 'Por qué se habla lo que se habla', field: true, towns: ['cordoba', 'sevilla', 'barcelona', 'zaragoza', 'toledo', 'valencia', 'leon', 'pamplona', 'lisboa', 'santiago', 'burgos', 'granada', 'murcia', 'palma', 'oviedo', 'bilbao', 'madrid'],
names: [[-0.1, 42.45, 'aragonés', 1500, 2100]],
moves: [
{ path: [[-8.4, 42.2, 1060], [-8.3, 40.6, 1110], [-8.8, 39.0, 1170], [-8.2, 37.4, 1255]], label: '', color: '#2c5f9e', icon: 'gente', rough: true, until: 1330 },
{ path: [[-5.7, 42.5, 1070], [-5.8, 41.2, 1120], [-6.2, 39.7, 1235]], label: '', color: '#6a4aa3', icon: 'gente', rough: true, until: 1330 },
{ path: [[-3.6, 42.3, 1060], [-3.9, 40.7, 1095], [-3.8, 39.4, 1160], [-4.2, 38.1, 1240], [-5.6, 37.3, 1255]], label: '', color: '#6b4700', icon: 'gente', width: 4, rough: true, until: 1330 },
{ path: [[-0.6, 42.5, 1080], [-0.8, 41.7, 1125], [-1.1, 40.5, 1180]], label: '', color: '#8a3f22', icon: 'gente', rough: true, until: 1330 },
{ path: [[2.0, 42.1, 1080], [1.3, 41.2, 1130], [0.4, 40.6, 1170], [-0.35, 39.5, 1245], [-0.5, 38.5, 1300]], label: '', color: '#a83322', icon: 'gente', rough: true, until: 1330 }
],
key: [['area', '#d8a013', 'zona de una lengua; más pálida donde se mezclan'], ['flow', '#6b4700', 'colonos que bajan del norte']],
sure: 'Que las lenguas del norte bajaron en franjas con los colonos es lo aceptado. Los límites de cada año son una reconstrucción nuestra a partir de unos 85 lugares con una fecha estimada para cada cambio. En muchas ciudades convivieron varias lenguas durante generaciones.',
sources: ['History of the Spanish language', 'Al-Andalus', 'Basque language', 'Languages of Spain'],
beats: [
{ from: 760, to: 1030, seconds: 12, box: TODA, text: 'El latín ya es distinto en cada valle. En el sur, el árabe pasa de lengua del gobierno a lengua de casi todos, también de muchos cristianos y judíos.' },
{ from: 1040, to: 1320, seconds: 16, text: 'Con cada conquista bajan colonos del norte y llevan su forma de hablar. Por eso el mapa queda a franjas verticales: gallego, leonés, castellano, aragonés y catalán.' },
{ from: 1320, to: 1660, seconds: 12, text: 'El castellano, lengua de la corte y del reino más poblado, se come a sus vecinos leonés y aragonés. El árabe desaparece con los moriscos.' },
{ from: 1660, to: 2020, seconds: 10, text: 'El euskera retrocede hacia el norte. El mapa de hoy conserva las franjas de la Edad Media: gallego al oeste, catalán y valenciano al este.' }
] },

{ short: 'Las expulsiones', title: 'Los que tuvieron que irse', towns: ['cordoba', 'sevilla', 'barcelona', 'zaragoza', 'toledo', 'valencia', 'lisboa', 'granada', 'murcia', 'burgos', 'oran', 'fez', 'tunez', 'argel', 'tanger', 'marsella', 'roma', 'cadiz'],
polities: { 'Crown of Castile': ['Castilla', CASTILLA, [[-4.2, 40.6]]], 'Crown of Aragon': ['Aragón', ARAGON, [[-0.3, 41.3]]], 'Kingdom of Portugal': ['Portugal', PORTUGAL, [[-8.1, 39.8]]] },
moves: [
{ path: [[-4.6, 40.8, 1492.3], [-6.4, 40.6, 1492.45], [-8.4, 39.6, 1492.6]], label: 'a Portugal', color: AZUL, icon: 'gente', width: 5, flow: true, until: 1530 },
{ path: [[-5.2, 37.2, 1492.3], [-5.7, 36.2, 1492.45], [-5.0, 34.1, 1492.65]], label: 'a Fez', color: AZUL, icon: 'gente', width: 4, flow: true, until: 1530 },
{ path: [[-0.4, 39.6, 1492.3], [6, 39.2, 1492.5], [12, 37.4, 1492.7], [19.4, 36.0, 1492.95]], label: 'al Imperio otomano', color: AZUL, icon: 'barco', width: 4, flow: true, until: 1530 },
{ path: [[1, 41.2, 1492.3], [6, 41.4, 1492.5], [12.2, 41.6, 1492.7]], label: 'a Italia', color: AZUL, icon: 'barco', width: 3, flow: true, until: 1530 },
{ path: [[-3.3, 36.95, 1570.5], [-3.6, 37.9, 1570.7], [-4, 39.4, 1570.9]], label: 'moriscos de Granada, a Castilla', color: '#1c6b43', icon: 'gente', width: 4, flow: true, until: 1600 },
{ path: [[-0.3, 39, 1609.7], [0.1, 38.6, 1609.75], [-0.5, 35.8, 1609.95]], label: '116.000 de Valencia', color: '#1c6b43', icon: 'barco', width: 7, flow: true },
{ path: [[-0.8, 41.5, 1610.3], [0.65, 40.6, 1610.45], [5.5, 38.5, 1610.7], [10.2, 37.0, 1610.95]], label: '42.000 de Aragón, por mar', color: '#1c6b43', icon: 'barco', width: 5, flow: true },
{ path: [[-0.7, 42, 1610.3], [-0.6, 42.9, 1610.5], [1.4, 43.4, 1610.8]], label: '13.000 a Francia', color: '#1c6b43', icon: 'gente', width: 3, flow: true },
{ path: [[-4.9, 37.4, 1610.2], [-5.3, 36.2, 1610.5], [-5.4, 35.5, 1610.8]], label: '32.000 de Andalucía', color: '#1c6b43', icon: 'barco', width: 5, flow: true }
],
events: [],
key: [['flow', AZUL, 'judíos, 1492'], ['flow', '#1c6b43', 'moriscos, 1570 y 1609 a 1614'], ['line', NEGRO, 'más ancho: más gente']],
sure: 'Las cifras de los moriscos salen de los registros de embarque y son bastante firmes. Las de los judíos se discuten: de 40.000 a 100.000 expulsados, y más de 200.000 convertidos. Las flechas unen la región de salida con la de llegada; no son rutas exactas.',
sources: ['Alhambra Decree', 'Expulsion of the Moriscos'],
beats: [
{ from: 1492, to: 1494, seconds: 13, box: [-10.6, 33, 19.6, 46], text: 'Los Reyes Católicos dan cuatro meses a los judíos para bautizarse o marcharse. Muchos se van a Portugal, Marruecos y el Imperio otomano, donde sus nietos seguirán hablando castellano.' },
{ from: 1570, to: 1572, seconds: 10, box: TODA, text: 'A los musulmanes se los bautiza a la fuerza: son los moriscos. Tras una rebelión en Granada, reparten a decenas de miles por Castilla.' },
{ from: 1609, to: 1612, seconds: 14, box: [-10.6, 33.4, 13, 45], text: 'Desde 1609 se expulsa a casi todos, unos 300.000. Valencia pierde quizá un tercio de su población, y pueblos enteros quedan vacíos.' },
{ from: 1612, to: 1614, seconds: 8, text: 'España pasa a definirse por una sola religión, y mucha gente vive con miedo a que le busquen un abuelo judío o moro.' }
] },

{ short: 'El imperio', title: 'Un imperio al otro lado del mar', world: true, towns: MUNDO,
polities: { 'Crown of Castile': ['', CASTILLA, []], 'Kingdom of Spain': ['', '#d3932a', []], 'Iberian Union': ['', '#d3932a', []], 'First Spanish Republic': ['', '#d3932a', []], 'Spanish Empire': ['Imperio español', '#d3932a', [[-109, 31, 1600, 1821], [-73, -4, 1540, 1821]]] },
moves: [
{ path: [[-6.9, 37.1, 1492.6], [-15.5, 28, 1492.68], [-45, 26.5, 1492.74], [-74.5, 24, 1492.78], [-76, 21, 1492.85], [-70, 19.8, 1492.97], [-40, 34, 1493.1], [-9.3, 38.7, 1493.2]], label: 'Colón', color: ROJO, icon: 'barco', until: 1512 },
{ path: [[-6.4, 36.7, 1519.7], [-21, 14, 1519.78], [-28, 0, 1519.84], [-33.5, -9, 1519.89], [-37.5, -19, 1519.93], [-42.5, -23.8, 1519.96], [-48, -30, 1520.0], [-56, -37, 1520.08], [-64, -44, 1520.18], [-67, -49.3, 1520.3], [-70, -53, 1520.85], [-85, -35, 1520.95], [-140, -12, 1521.08], [-215, 13.4, 1521.18], [-236, 10.3, 1521.3]], label: 'Magallanes', color: MORADO, icon: 'barco', until: 1545 },
{ path: [[20.5, -36.5, 1522.38], [8, -26, 1522.44], [-12, 0, 1522.5], [-23, 14.5, 1522.53], [-27, 32, 1522.62], [-9.5, 36.6, 1522.67], [-6.4, 36.7, 1522.69]], label: 'Elcano vuelve con 18 hombres', color: MORADO, icon: 'barco', until: 1545 },
{ path: [[-75.8, 20, 1519.1], [-87, 20.5, 1519.2], [-96, 19.3, 1519.35], [-99.1, 19.4, 1519.85]], label: 'Cortés', color: ROJO, icon: 'ejercito', until: 1540 },
{ path: [[-79.5, 8.9, 1531], [-80.5, 0, 1531.6], [-80.6, -4, 1532.4], [-78.5, -7.16, 1532.9], [-72, -13.5, 1533.9]], label: 'Pizarro', color: ROJO, icon: 'ejercito', until: 1552 },
{ path: [[-65.75, -19.6, 1573], [-70.3, -18.5, 1574], [-77.2, -12.1, 1576], [-81.5, -3, 1578], [-79.5, 8.9, 1580], [-79.6, 9.7, 1581], [-75.6, 10.5, 1583], [-82.4, 23.2, 1586], [-76, 29, 1588], [-45, 37, 1591], [-9, 36.8, 1594], [-6.1, 37.2, 1595]], label: 'Plata', color: '#4c5059', icon: 'plata', width: 5, flow: true, until: 1790 },
{ path: [[-99.9, 16.8, 1583], [-130, 12, 1585], [-180, 12.5, 1588], [-215, 13.4, 1590], [-238.8, 14.3, 1592]], label: 'Galeón de Manila', color: TURQUESA, icon: 'barco', width: 4, flow: true, until: 1810 },
{ path: [[-238.8, 14.5, 1594], [-222, 33, 1596], [-180, 38, 1598], [-135, 37, 1600], [-112, 24, 1601], [-99.9, 16.8, 1602]], label: 'Seda y porcelana', color: '#a8487a', icon: 'barco', width: 3, flow: true, until: 1810 }
],
events: [
{ year: 1492.78, at: [-74.5, 24], text: '12 de octubre de 1492', kind: 'lugar', until: 1512, pulse: 0.4 }, { year: 1521.6, at: [-99.13, 19.43], text: 'cae en 1521', kind: 'batalla', until: 1545, pulse: 3 },
{ year: 1545, at: [-65.75, -19.59], text: 'plata en Potosí, 1545', kind: 'lugar', until: 1600, pulse: 8 },
{ year: 1819, at: [-73.4, 5.45], text: 'Boyacá, 1819', kind: 'batalla', until: 1845, pulse: 4 }, { year: 1821, at: [-99.13, 19.43], text: 'independiente, 1821', kind: 'lugar', until: 1845, pulse: 4 }, { year: 1824.9, at: [-74.1, -13.05], text: 'Ayacucho, 1824', kind: 'batalla', until: 1845, pulse: 4 },
{ year: 1898, at: [-82.36, 23.13], text: 'Cuba se pierde, 1898', kind: 'batalla', pulse: 4 }, { year: 1898, at: [-239.02, 14.6], text: 'Filipinas también', kind: 'batalla', pulse: 4 }
],
key: [['area', '#d3932a', 'territorio que España controlaba o reclamaba'], ['line', ROJO, 'viaje o conquista'], ['flow', '#4c5059', 'ruta de la plata'], ['flow', TURQUESA, 'ruta de Manila']],
sure: 'Las fechas y los puertos están documentados. Las rutas por mar siguen los vientos conocidos, sin el rumbo de cada barco. En América, el color cubre también tierras donde mandaban pueblos indígenas aunque España las reclamara.',
sources: ['Voyages of Christopher Columbus', 'Magellan expedition', 'Spanish treasure fleet', 'Potosí', 'Spanish American wars of independence'],
beats: [
{ from: 1492.5, to: 1493.22, seconds: 9, box: [-100, 0, 12, 50], text: 'Colón busca Asia y tropieza con América. Vuelve en marzo de 1493 con la noticia.' },
{ from: 1519, to: 1534, seconds: 13, box: [-242, -56, 22, 55], text: 'En quince años, una expedición empieza la primera vuelta al mundo y Cortés y Pizarro derriban dos imperios, con miles de aliados indígenas y con la viruela por delante.' },
{ from: 1545, to: 1640, seconds: 14, box: [-242, -45, 12, 52], text: 'La plata de Potosí cruza el Atlántico cada año. Otra parte va a Manila a comprar seda china: por primera vez, el comercio da la vuelta al mundo.' },
{ from: 1640, to: 1806, seconds: 9, box: [-130, -56, 15, 56], text: 'En España la plata paga guerras y sube los precios, y no deja muchas fábricas. En América nacen ciudades, universidades y una sociedad ordenada por el color de la piel.' },
{ from: 1808, to: 1830, seconds: 10, text: 'Napoleón invade España, y las colonias aprovechan. En quince años casi todo el imperio es independiente.' },
{ from: 1880, to: 1899, seconds: 9, box: [-242, -30, 12, 52], text: 'En 1898 se pierden Cuba y Filipinas. El golpe hace que España se pregunte qué ha salido mal. Hoy hablan español cerca de 500 millones de personas.' }
] },

{ short: 'La Guerra Civil', title: 'Un país partido en dos', towns: ['sevilla', 'barcelona', 'zaragoza', 'valencia', 'pamplona', 'lisboa', 'madrid', 'bilbao', 'toledo', 'burgos', 'granada', 'oviedo', 'malaga', 'tanger', 'argel', 'toulouse', 'santiago', 'murcia'],
polities: { 'Second Spanish Republic': ['República', '#7a4fa0', [[-2.6, 39.4], [1.4, 41.7]], 0, 1939.24], 'Spanish Nationalists': ['Sublevados', '#b8372a', [[-5.2, 41.9], [-6.2, 38.6]], 0, 1939.24], 'Francoist Spain': ['Dictadura de Franco', '#b8372a', [[-4.6, 39.3]], 1939.24] },
moves: [
{ path: [[-5.35, 35.6, 1936.55], [-5.6, 36.3, 1936.57], [-5.99, 37.39, 1936.59], [-6.97, 38.88, 1936.62], [-5.2, 39.8, 1936.68], [-4.02, 39.86, 1936.74], [-3.75, 40.4, 1936.85]], label: 'Ejército de África', color: ROJO, icon: 'ejercito', width: 4, until: 1938.2 },
{ path: [[-1.64, 42.82, 1937.3], [-2.4, 43.1, 1937.4], [-2.94, 43.26, 1937.47], [-3.8, 43.4, 1937.65], [-5.7, 43.5, 1937.8]], label: 'campaña del norte', color: ROJO, icon: 'ejercito', width: 4, until: 1938.6 },
{ path: [[-0.9, 41.5, 1938.2], [0.1, 40.9, 1938.27], [0.47, 40.45, 1938.3]], label: 'hasta el mar', color: ROJO, icon: 'ejercito', width: 4, until: 1939.2 },
{ path: [[0.7, 41.5, 1938.98], [2.1, 41.4, 1939.07], [2.9, 42.1, 1939.09], [2.87, 42.5, 1939.11], [2.2, 43.3, 1939.2]], label: 'casi 500.000 refugiados', color: MORADO, icon: 'gente', width: 7, flow: true }
],
events: [
{ year: 1936.63, at: [-6.97, 38.88], text: 'Badajoz, ago. 1936', kind: 'batalla', until: 1937.2, pulse: 0.12 }, { year: 1936.86, at: [-3.72, 40.42], text: 'Madrid resiste, nov. 1936', kind: 'batalla', until: 1938.1, pulse: 0.15 }, { year: 1937.32, at: [-2.68, 43.31], text: 'bombardeo de Guernica, 26 abr. 1937', kind: 'batalla', until: 1938.1, pulse: 0.15 },
{ year: 1938.56, at: [0.5, 41.1], text: 'batalla del Ebro, jul. a nov. 1938', kind: 'batalla', until: 1939, pulse: 0.15 }, { year: 1939.24, at: [-3.72, 40.42], text: 'Madrid cae el 28 de marzo de 1939', kind: 'batalla', pulse: 0.1 }
],
key: [['area', '#7a4fa0', 'zona de la República'], ['area', '#b8372a', 'zona sublevada'], ['line', ROJO, 'avance militar'], ['flow', MORADO, 'huida a Francia']],
sure: 'Las fechas y lugares son exactos. Las zonas vienen de datos con un solo mapa por año (1936 y 1937, y 1938), así que el frente no se mueve mes a mes como lo hizo y falta algún detalle, como Granada, que ya desde julio de 1936 estaba en manos de los sublevados; las flechas sí llevan su fecha.',
sources: ['Spanish Civil War', '1936 in the Spanish Civil War', 'Battle of the Ebro', 'Final offensive of the Spanish Civil War', 'Spanish Republican exiles'],
beats: [
{ from: 1936.5, to: 1936.95, seconds: 12, box: TODA, text: 'En julio de 1936 parte del ejército se levanta contra la República. Triunfa en unas ciudades y fracasa en otras. Las tropas de África suben hacia Madrid, que resiste.' },
{ from: 1937.1, to: 1937.95, seconds: 10, text: 'Con ayuda de Hitler y Mussolini, Franco toma el norte, sus minas y sus fábricas. La aviación alemana destruye Guernica.' },
{ from: 1938.1, to: 1938.95, seconds: 10, text: 'Los sublevados llegan al Mediterráneo y parten en dos la zona republicana. El Ebro es la batalla más larga.' },
{ from: 1938.97, to: 1939.33, seconds: 12, text: 'Cae Cataluña y casi medio millón de personas cruza los Pirineos a pie, en pleno invierno. Después vienen casi cuarenta años de dictadura.' }
] },

{ short: 'Hoy', title: 'Lo que queda en el mapa de hoy', field: true, towns: MODERNAS,
names: [[-0.1, 42.45, 'aragonés', 1500, 2100]],
moves: [
{ path: [[-4.6, 37.5, 1953], [-2.6, 38.4, 1957], [0, 40, 1961], [2.0, 41.35, 1965]], label: 'de Andalucía a Barcelona', color: '#1f5f73', icon: 'gente', width: 6, flow: true, rough: true, until: 1985 },
{ path: [[-6, 39, 1953], [-4.9, 39.8, 1958], [-3.75, 40.35, 1963]], label: 'a Madrid', color: '#1f5f73', icon: 'gente', width: 5, flow: true, rough: true, until: 1985 },
{ path: [[-5.2, 41.6, 1954], [-4, 42.4, 1959], [-3, 43.2, 1964]], label: 'a Bilbao', color: '#1f5f73', icon: 'gente', width: 4, flow: true, rough: true, until: 1985 },
{ path: [[-7.8, 42.6, 1960], [-3, 43.6, 1963], [2, 44.2, 1966], [7, 46.5, 1970]], label: 'a Francia, Suiza y Alemania', color: AZUL, icon: 'gente', width: 5, flow: true, rough: true, until: 1985 }
],
dots: [
{ from: 1990, color: '#17684a', at: [[-3.17, 40.63, 'Guadalajara'], [-1.86, 38.99, 'Albacete'], [-5.45, 36.13, 'Algeciras'], [-2.46, 36.84, 'Almería'], [-3.36, 40.48, 'Alcalá'], [-6.3, 37.0, 'Guadalquivir'], [-0.07, 39.99, 'Almazora'], [-8.0, 37.1, 'Algarve'], [-1.42, 41.35, 'Calatayud'], [-3.93, 38.7, 'Calatrava'], [-0.43, 39.15, 'Alzira'], [-3.98, 37.46, 'Alcalá la Real'], [-5.94, 37.33, 'Alcalá de Guadaíra']] },
{ from: 2000, color: '#a02a55', at: [[-1.52, 42.9, 'Iruña'], [-2.0, 43.31, 'Donostia'], [0.72, 42.7, 'Arán'], [1.13, 42.4, 'Sort']].slice(0, 3) },
{ from: 2008, color: '#a3271b', at: [[-6.35, 38.92, 'Mérida: Emerita'], [-5.57, 42.6, 'León: Legio'], [-6.05, 42.46, 'Astorga: Asturica'], [-0.88, 41.72, 'Zaragoza: Caesaraugusta']] }
],
key: [['flow', '#1f5f73', 'emigración, 1950 a 1975'], ['dot', '#17684a', 'nombre que viene del árabe'], ['dot', '#a02a55', 'nombre que viene del euskera'], ['dot', '#a3271b', 'nombre que viene del latín']],
sure: 'Las zonas de lenguas de hoy están simplificadas: en Galicia, Euskadi, Cataluña, Valencia y Baleares casi todo el mundo habla también castellano, y en muchas ciudades es lo más usado. Las flechas de la emigración muestran las direcciones principales, sin cifras. Los nombres son una muestra.',
sources: ['Languages of Spain', 'Arabic language influence on the Spanish language', 'Spanish miracle'],
beats: [
{ from: 1950, to: 1975, seconds: 13, box: [-10.6, 34.8, 9, 47.5], text: 'Con la industria, millones de personas dejan el campo. Media Andalucía tiene familia en Barcelona, y el interior se vacía: la España vaciada de hoy.' },
{ from: 1985, to: 2004, seconds: 11, box: TODA, text: 'Los nombres guardan a los que pasaron. Lo que empieza por Guad, Al o Cala suele venir del árabe, y abunda donde el árabe duró más. En el norte los hay vascos.' },
{ from: 2004, to: 2024, seconds: 13, text: 'De Roma quedan la lengua y muchas ciudades; de al-Ándalus, los nombres, las acequias y miles de palabras; de la Edad Media, las lenguas en franjas y las comunidades autónomas que las defienden.' }
] }
] };
})();
