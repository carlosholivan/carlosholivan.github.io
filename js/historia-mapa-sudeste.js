/* South-East Asia. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var JEMER = '#c79a2b', MALAYO = '#c9502a', JAVA = '#b07a2f', CHAM = '#3f8f8a', BIRMA = '#7d62b0', VIET = '#5f8f4a', TAI = '#c9709a', FRANCIA = '#4c80bd', HOLANDA = '#d08a2a', BRIT = '#c97f8a', ESPANA = '#c7a52f';
var TODO = [90, -12, 142, 27], TIERRA = [91, 4, 112, 25.5], ISLAS = [93, -11.5, 134, 14];
(window.RELATOS = window.RELATOS || {}).sudeste = {
title: 'Sudeste asiático', maps: ['asia', 'sudeste'], rivers: ['Mekong', 'Irrawaddy', 'Salween', 'Chao Phraya', 'Xi', 'Chang Jiang', 'Yangtze', 'Ganges', 'Brahmaputra', 'Hong', 'Red', 'Kapuas', 'Ping', 'Tonle Sap', 'Mahakam', 'Musi', 'Hongshui', 'Godavari'],
lead: 'Entre la India y China, y distinto de las dos. Seis mapas sobre la región donde se cruzaron todos los barcos de Asia.',
towns: [
[105.85, 21.03, [[1010, 'Hanói', 4]], 'hanoi'], [105.0, 10.25, [[100, 'Óc Eo', 3], [620, '', 0]], 'oceo'], [108.12, 15.77, [[400, 'Mỹ Sơn', 2], [1470, '', 0]], 'myson'], [103.87, 13.41, [[900, 'Angkor', 5], [1431, 'Angkor', 1]], 'angkor'], [94.86, 21.17, [[850, 'Bagan', 4], [1300, 'Bagan', 1]], 'bagan'], [104.7, -2.98, [[671, 'Palembang', 4], [1400, 'Palembang', 2]], 'palembang'], [110.2, -7.6, [[800, 'Borobudur', 3], [1000, '', 0]], 'borobudur'], [112.38, -7.55, [[1293, 'Trowulan', 4], [1527, '', 0]], 'trowulan'], [102.25, 2.19, [[1402, 'Malaca', 4], [1800, 'Malaca', 2]], 'malaca'], [100.57, 14.35, [[1351, 'Ayutthaya', 5], [1767, '', 0]], 'ayutthaya'], [100.5, 13.75, [[1782, 'Bangkok', 5]], 'bangkok'], [99.7, 17.02, [[1240, 'Sukhothai', 3], [1440, '', 0]], 'sukhothai'],
[95.32, 5.55, [[1280, 'Aceh', 3]], 'aceh'], [106.85, -6.2, [[1619, 'Batavia', 4], [1945, 'Yakarta', 5]], 'yakarta'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [123.9, 10.3, [[1521, 'Cebú', 2]], 'cebu'], [127.38, 0.79, [[1300, 'Ternate', 3]], 'ternate'], [129.9, -4.52, [[1350, 'islas de Banda', 2]], 'banda'], [103.85, 1.29, [[1819, 'Singapur', 5]], 'singapur'], [96.16, 16.8, [[1755, 'Rangún', 4]], 'rangun'], [106.7, 10.77, [[1790, 'Saigón', 5]], 'saigon'], [104.92, 11.56, [[1866, 'Phnom Penh', 4]], 'phnom'], [96.08, 21.98, [[1857, 'Mandalay', 3]], 'mandalay'], [107.58, 16.47, [[1802, 'Huế', 3]], 'hue'], [79.13, 10.79, [[850, 'Thanjavur', 4], [1280, '', 0]], 'thanjavur'], [113.26, 23.13, [[-200, 'Cantón', 3]], 'canton'], [103.02, 21.39, [[1954, 'Dien Bien Phu', 1]], 'dien'], [102.6, 17.97, [[1563, 'Vientián', 3]], 'vientian'], [114.95, 4.9, [[1370, 'Brunéi', 2]], 'brunei']
],
fields: { lenguas: {
span: 220, box: [91, -12, 143, 27.5], reach: 7, fade: 1.5,
kinds: { aus: ['lenguas austroasiáticas\n(jemer, vietnamita, mon)', '#c79a2b', [[102.5, 15, -2000, 1100], [105.6, 12.8, 1100]]], tai: ['lenguas tai\n(tailandés, lao)', '#c9709a', [[107.5, 23.8, -2000, 1100], [101, 16.6, 1250]]], bir: ['birmano y parientes', '#7d62b0', [[95.5, 25, -2000, 700], [95.6, 20.6, 900]]], isl: ['lenguas austronesias\n(malayo, javanés, tagalo)', '#c9502a', [[121.5, 24.3, -2000, -1700], [114, 0.6, -1300], [122.3, 12, -1500]]], pap: ['lenguas papúes', '#5f8f4a', [[138.5, -5]]], per: ['pueblos anteriores', '#8a94a0', [[113.5, 0.5, -2000, -1400], [122, 14, -2000, -1900]]], chi: ['chino', '#a3271b', [[113.5, 24.7, 700]]] },
places: [
[96, 24.5, [[-2000, 'bir']]], [95, 21, [[-2000, 'aus'], [750, 'bir']]], [93.8, 19.5, [[-2000, 'aus'], [950, 'bir']]], [96, 17, [[-2000, 'aus'], [1150, 'bir']]], [98.5, 14.5, [[-2000, 'aus'], [1300, 'bir']]], [98, 21.5, [[-2000, 'aus'], [1150, 'tai']]], [100.5, 18.8, [[-2000, 'aus'], [1150, 'tai']]], [100.5, 15.5, [[-2000, 'aus'], [1280, 'tai']]], [102.8, 16, [[-2000, 'aus'], [1300, 'tai']]], [102.5, 19.5, [[-2000, 'aus'], [1200, 'tai']]], [99.8, 9.8, [[-2000, 'aus'], [1350, 'tai']]], [104.5, 14, [[-2000, 'aus']]], [105, 11.8, [[-2000, 'aus']]], [106.5, 10.2, [[-2000, 'aus']]], [107.2, 15.2, [[-2000, 'aus']]], [105.8, 20.8, [[-2000, 'aus']]], [105.5, 18.6, [[-2000, 'aus']]], [108.6, 14.2, [[-2000, 'aus'], [-900, 'isl'], [1480, 'aus']]], [108.3, 11.6, [[-2000, 'aus'], [-900, 'isl'], [1700, 'aus']]],
[107, 23.5, [[-2000, 'tai']]], [104.5, 22.8, [[-2000, 'tai']]], [110.5, 22.5, [[-2000, 'tai'], [1000, 'chi']]], [114, 24.5, [[-2000, 'tai'], [650, 'chi']]], [118, 25.8, [[-2000, 'tai'], [550, 'chi']]], [109.7, 19.2, [[-2000, 'tai']]], [102, 25.5, [[-2000, 'bir'], [1500, 'chi']]],
[121, 23.8, [[-2000, 'isl'], [1720, 'chi']]], [121.2, 17, [[-2000, 'per'], [-1900, 'isl']]], [121, 13.8, [[-2000, 'per'], [-1750, 'isl']]], [123.5, 10.5, [[-2000, 'per'], [-1600, 'isl']]], [125, 7.5, [[-2000, 'per'], [-1550, 'isl']]], [118.5, 9.8, [[-2000, 'per'], [-1550, 'isl']]], [116.5, 5.5, [[-2000, 'per'], [-1450, 'isl']]], [114, 2, [[-2000, 'per'], [-1300, 'isl']]], [111, 0, [[-2000, 'per'], [-1150, 'isl']]], [114.5, -2, [[-2000, 'per'], [-1150, 'isl']]], [120.5, -2, [[-2000, 'per'], [-1450, 'isl']]], [124, 0.8, [[-2000, 'per'], [-1500, 'isl']]], [128, 1, [[-2000, 'pap'], [-1300, 'isl']]], [128.5, -3.3, [[-2000, 'pap'], [-1250, 'isl']]], [124.5, -9, [[-2000, 'pap'], [-1200, 'isl']]], [119, -8.6, [[-2000, 'per'], [-1200, 'isl']]], [113, -7.6, [[-2000, 'per'], [-1050, 'isl']]], [108, -7, [[-2000, 'per'], [-1000, 'isl']]], [105, -4, [[-2000, 'per'], [-900, 'isl']]], [102, -1, [[-2000, 'per'], [-850, 'isl']]], [98, 3, [[-2000, 'per'], [-750, 'isl']]], [102.5, 4.5, [[-2000, 'aus'], [-300, 'isl']]],
[134, -3, [[-2000, 'pap']]], [139, -5, [[-2000, 'pap']]], [142, -7.5, [[-2000, 'pap']]]
] } },
scenes: [
{ short: 'Quién habla qué', title: 'Tres familias y muchas llegadas', field: 'lenguas', towns: ['hanoi', 'angkor', 'bagan', 'sukhothai', 'ayutthaya', 'manila', 'yakarta', 'canton'],
moves: [
{ path: [[121.3, 22.8, -2100], [121.3, 17.5, -1950], [122.5, 11.5, -1700], [124, 3, -1520], [120.5, -2.5, -1400], [115, -4, -1200], [109, -5.5, -1000]], label: 'navegantes de Taiwán', color: '#7a2010', icon: 'barco', width: 5, rough: true, until: -300 },
{ path: [[106, 25.5, 750], [103, 22, 950], [100.5, 19, 1130], [100.3, 15.2, 1290]], label: 'pueblos tai', color: '#8a3a60', icon: 'gente', width: 5, rough: true, until: 1500 },
{ path: [[99, 27.5, 550], [96.5, 24, 720], [94.9, 21.2, 850]], label: 'birmanos', color: '#4d3a80', icon: 'gente', width: 5, rough: true, until: 1200 }
],
key: [['area', '#c79a2b', 'austroasiáticas'], ['area', '#c9502a', 'austronesias'], ['area', '#c9709a', 'tai'], ['area', '#7d62b0', 'birmano']],
sure: 'Las familias de lenguas y el orden de llegada son firmes. Los lugares y los siglos exactos son aproximados y la reconstrucción del mapa es mía. Quedan pequeños pueblos anteriores que aquí casi no se ven.',
sources: ['Austronesian peoples', 'Austroasiatic languages', 'Kra–Dai languages', 'Peopling of Southeast Asia', 'Negrito'],
beats: [
{ from: -2050, to: -700, seconds: 14, box: TODO, text: 'Agricultores de arroz bajan desde el sur de China por tierra. Otros salen de Taiwán en canoas y, de isla en isla, pueblan Filipinas, Borneo y Java.' },
{ from: 500, to: 1450, seconds: 14, box: TIERRA, text: 'Mil años después de Cristo bajan los birmanos y los tai. Se instalan sobre los pueblos mon y jemer, se casan con ellos y copian su religión y su escritura. Así nace Tailandia.' }
] },

{ short: 'La India sin ejércitos', title: 'Dioses que llegaron con el monzón', towns: ['oceo', 'myson', 'palembang', 'borobudur', 'angkor', 'hanoi', 'bagan', 'canton', 'thanjavur'],
polities: { 'Funan': ['Funan', JEMER, []], 'Chámpa': ['Champa', CHAM, []], 'Pyu City-States': ['Ciudades pyu', BIRMA, []], 'Chenla': ['Chenla', JEMER, []], 'Srivijaya': ['Srivijaya', MALAYO, []], 'Mataram Kingdom': ['Mataram', JAVA, []], 'Khmer Empire': ['Imperio jemer', JEMER, []], 'Land Chenla': ['Chenla', JEMER, []], 'Water Chenla': ['Chenla', JEMER, []], 'Tarumanagara': JAVA, 'Sunda Kingdom': ['Sunda', '#8aa05a', []], 'Han Dynasty': ['China Han', '#a3271b', []], 'Tang Dynasty': ['China Tang', '#a3271b', []], 'Đại Việt': ['Đại Việt', VIET, []], 'Pagan Kingdom': ['Bagan', BIRMA, []], 'Chola Empire': ['Imperio chola', '#8a5a8a', []] },
moves: [
{ path: [[80.4, 13, 100], [88, 12, 130], [97, 9.5, 160], [99.2, 9, 175], [102, 9, 190], [104.6, 9.8, 210]], label: 'mercaderes y brahmanes', color: MORADO, icon: 'barco', flow: true, width: 5, until: 640 },
{ path: [[113.5, 22, 671.3], [110, 14, 671.6], [105.5, 0, 671.9], [104.8, -2.9, 672]], label: 'Yijing, monje chino', color: AZUL, icon: 'barco', until: 740 },
{ path: [[80, 10.5, 1024.6], [92, 7, 1024.9], [98, 5.5, 1025.1], [104, -1.5, 1025.5]], label: 'flota chola', color: '#5a2f5a', icon: 'barco', until: 1060 },
{ path: [[104.9, -2.7, 690], [104.2, 1.2, 700], [108.5, 10, 710], [113.4, 22, 725]], label: 'especias y perfumes', color: OCRE, icon: 'barco', flow: true, until: 1020 }
],
events: [{ year: 43, at: [105.85, 21.1], text: 'hermanas Trưng, año 40-43', kind: 'batalla', until: 130, pulse: 15 }, { year: 938, at: [106.7, 20.9], text: 'Vietnam se libera de China, 938', kind: 'batalla', pulse: 15 }],
key: [['flow', MORADO, 'ideas desde la India'], ['area', '#a3271b', 'dominio chino'], ['area', MALAYO, 'Srivijaya'], ['line', '#5a2f5a', 'ataque chola']],
sure: 'Los templos y las inscripciones en sánscrito son seguros. Srivijaya era una red de puertos aliados, no un territorio con fronteras, así que su mancha engaña un poco. De Funan sabemos casi todo por crónicas chinas.',
sources: ['Greater India', 'Funan', 'Srivijaya', 'Borobudur', 'Trưng sisters', 'Vietnam under Chinese rule'],
beats: [
{ from: 20, to: 600, seconds: 14, box: [77, -10, 122, 25], text: 'Los monzones llevan los barcos indios y los retienen meses en puerto. Los reyes locales adoptan sus dioses, su escritura y el título de rajá porque les conviene. Nadie los conquistó. Solo Vietnam cae en manos de China, durante mil años.' },
{ from: 660, to: 930, seconds: 13, box: [93, -10, 121, 24], text: 'Srivijaya vive de cobrar el paso entre la India y China. Un monje chino se queda años a estudiar allí. En Java levantan Borobudur, el mayor templo budista del mundo.' },
{ from: 935, to: 1055, seconds: 12, box: [77, -10, 122, 25], text: 'Vietnam expulsa a los chinos, pero conserva sus exámenes y su manera de gobernar. Por eso Vietnam se parece más a China, y sus vecinos, más a la India.' }
] },

{ short: 'Angkor y Bagan', title: 'La ciudad más grande antes de las fábricas', towns: ['angkor', 'bagan', 'sukhothai', 'ayutthaya', 'hanoi', 'myson', 'palembang', 'borobudur', 'trowulan'],
polities: { 'Khmer Empire': ['Imperio jemer', JEMER, []], 'Pagan Kingdom': ['Bagan', BIRMA, []], 'Chámpa': ['Champa', CHAM, []], 'Đại Việt': ['Đại Việt', VIET, []], 'Sukhothai Kingdom': ['Sukhothai', TAI, []], 'Ayutthaya Kingdom': ['Ayutthaya', TAI, []], 'Lan Na Kingdom': ['Lan Na', '#d79ab5', []], 'Lan Xang': ['Lan Xang', '#d08aa8', []], 'Srivijaya': ['Srivijaya', MALAYO, []], 'Kediri Kingdom': ['Kediri', JAVA, []], 'Mongol Empire': ['Imperio mongol', '#5f7f93', []], 'Yuan Dynasty': ['Yuan', '#5f7f93', []], 'Shan States': ['Shan', '#d79ab5', []], 'Singhasari': ['Singhasari', JAVA, []], 'Majapahit': ['Majapahit', JAVA, []], 'Cambodia': ['Camboya', JEMER, []], 'Lavo Kingdom': ['Lavo', '#a8b070', []], 'Haripuñjaya': '#a8b070' },
roads: [{ path: [[103.87, 13.45, 1181], [102.6, 14.2, 1190], [102.76, 15.1, 1198], [102.5, 15.22, 1200]], color: '#7a3b16' }, { path: [[103.87, 13.4, 1181], [104.9, 12.7, 1192], [105.8, 14.87, 1203]], color: '#7a3b16' }],
moves: [
{ path: [[108.9, 14, 1177.2], [107.5, 10, 1177.4], [105, 11.6, 1177.6], [104, 13, 1177.8]], label: 'flota cham', color: '#1f5a56', icon: 'barco', until: 1205 },
{ path: [[102.7, 25, 1277], [98.5, 24.3, 1283.9], [95.2, 21.6, 1287]], label: 'mongoles', color: '#40505e', icon: 'ejercito', until: 1320 },
{ path: [[118.6, 24.7, 1292.9], [109.5, 13, 1293], [109, -1, 1293.1], [112.6, -7.1, 1293.3]], label: '', color: '#40505e', icon: 'barco', until: 1320 },
{ path: [[100.6, 14.4, 1430.8], [102.5, 13.7, 1431], [103.8, 13.4, 1431.4]], label: 'Ayutthaya toma Angkor', color: ROJO, icon: 'ejercito', until: 1460 }
],
events: [{ year: 1150, at: [103.87, 13.35], text: 'Angkor Wat, hacia 1150', kind: 'lugar', until: 1215, pulse: 12 }, { year: 1288.3, at: [106.75, 20.9], text: 'Bạch Đằng, 1288', kind: 'batalla', until: 1330, pulse: 5 }],
key: [['area', JEMER, 'Imperio jemer'], ['area', BIRMA, 'Bagan'], ['area', TAI, 'reinos tai'], ['line', '#7a3b16', 'calzadas jemeres']],
sure: 'Los escáneres láser desde el aire han confirmado el enorme tamaño de Angkor. Por qué se abandonó se discute: guerras, sequías seguidas de inundaciones, o el atractivo del comercio en la costa. Las calzadas son un esquema.',
sources: ['Angkor', 'Khmer Empire', 'Jayavarman VII', 'Pagan Kingdom', 'Theravada', 'Mongol invasions of Vietnam'],
beats: [
{ from: 1060, to: 1220, seconds: 14, box: TIERRA, text: 'Angkor es una ciudad de agua: canales y embalses permiten dos o tres cosechas al año y alimentan a cientos de miles de personas. En Bagan los reyes levantan miles de templos para ganar méritos.' },
{ from: 1270, to: 1330, seconds: 13, box: [91, -9, 121, 26], text: 'Los mongoles hunden Bagan, pero Vietnam los derrota tres veces y Java los engaña y los echa. En los huecos crecen los primeros reinos tailandeses.' },
{ from: 1345, to: 1455, seconds: 12, box: TIERRA, text: 'El budismo sencillo de Ceilán, el theravada, gana a la gente común: basta un monje con un cuenco. Los templos gigantes pierden sentido y la corte jemer se va hacia el río. La selva cubre Angkor.' }
] },

{ short: 'Especias e islam', title: 'Clavo, nuez moscada y mezquitas', towns: ['malaca', 'trowulan', 'aceh', 'ternate', 'banda', 'brunei', 'ayutthaya', 'manila', 'cebu', 'palembang', 'hanoi', 'yakarta'],
polities: { 'Majapahit': ['Majapahit', JAVA, []], 'Sultanate of Malacca': ['Malaca', '#2f8a5b', []], 'Sultanate of Brunei': ['Brunéi', '#4f9f6f', []], 'Sultanate of Aceh': ['Aceh', '#2f8a5b', []], 'Demak Sultanate': ['Demak', '#4f9f6f', []], 'Ayutthaya Kingdom': ['Ayutthaya', TAI, []], 'Đại Việt': ['Đại Việt', VIET, []], 'Chámpa': ['Champa', CHAM, []], 'Cambodia': ['Camboya', JEMER, []], 'Toungoo Dynasty': ['Birmania', BIRMA, []], 'Portuguese Empire': ['Portugal', '#6a4a8a', []], 'Sultanate of Sulu': ['Sulu', '#4f9f6f', []], 'Sultanate of Maguindanao': '#4f9f6f', 'Spanish Empire': ['España', ESPANA, []], 'Sultanate of Banten': '#4f9f6f', 'Mataram Sultanate': ['Mataram', '#2f8a5b', []], 'Sultanate of Johor': ['Johor', '#4f9f6f', []], 'Dutch East India Company': ['Compañía holandesa', HOLANDA, []], 'Lan Xang': '#d08aa8', 'Sunda Kingdom': ['Sunda', '#8aa05a', []] },
areas: [{ label: 'islam', color: '#1f7a4a', grow: 40, names: [[100.8, 0.9, 1400], [111, -7.1, 1530], [117.3, 6.2, 1480], [120, -4.5, 1640]], at: [[96.5, 4.8, 220, 1290], [99.5, 2, 280, 1390], [102.5, 3.5, 300, 1410], [102, -1, 300, 1450], [105, -4, 280, 1520], [115, 4.8, 220, 1440], [112, -7, 300, 1490], [108, -7, 260, 1540], [121, 6, 220, 1450], [124.5, 7, 200, 1500], [127.6, 0.8, 180, 1480], [120, -4, 260, 1605], [114.8, -3, 260, 1530], [110, 0.5, 240, 1560], [117.5, -8.6, 160, 1620]] }],
moves: [
{ path: [[72.5, 20, 1300], [80, 5, 1330], [94, 6, 1360], [99, 4.5, 1385], [102.1, 2.2, 1412]], label: 'mercaderes de Guyarat', color: VERDE, icon: 'barco', flow: true, width: 5, until: 1510 },
{ path: [[128, 0.4, 1405], [125, -5, 1412], [113, -5.8, 1420], [105.5, 0.2, 1430], [102.3, 2, 1440]], label: 'clavo', color: OCRE, icon: 'barco', flow: true, until: 1640 },
{ path: [[76, 9.5, 1511.3], [90, 5.5, 1511.45], [98, 4.8, 1511.55], [102.1, 2.1, 1511.62], [111, -6, 1512], [127.5, 0.6, 1512.2]], label: 'portugueses', color: '#4a2f6a', icon: 'barco', until: 1575 },
{ path: [[150, 12, 1521.1], [138, 12, 1521.17], [126, 10.6, 1521.2], [124, 10.4, 1521.3], [118.5, 7.5, 1521.5], [114.8, 5.3, 1521.55], [127.4, 0.7, 1521.85], [124.5, -9, 1522.1]], label: 'Magallanes y Elcano', color: ROJO, icon: 'barco', until: 1575 },
{ path: [[105, -8.5, 1596], [106.5, -5.9, 1619.4], [118, -6.5, 1620.5], [129.8, -4.7, 1621.3]], label: 'holandeses', color: '#8a4a00', icon: 'barco', until: 1690 }
],
events: [{ year: 1521.32, at: [124.02, 10.31], text: 'muere Magallanes, 1521', kind: 'batalla', until: 1570, pulse: 3 }, { year: 1621.3, at: [129.9, -4.52], text: 'matanza de Banda, 1621', kind: 'batalla', pulse: 5 }],
key: [['area', '#1f7a4a', 'el islam se extiende'], ['flow', OCRE, 'ruta del clavo'], ['line', ROJO, 'primera vuelta al mundo'], ['line', '#8a4a00', 'holandeses']],
sure: 'Las fechas de los europeos son exactas. Las del islam son aproximadas: se conocen por tumbas y por conversiones de reyes. La extensión real de Majapahit se discute, porque su poema más famoso la exagera.',
sources: ['Majapahit', 'Malacca Sultanate', 'Spread of Islam in Indonesia', 'Dutch conquest of the Banda Islands', 'Battle of Mactan', 'Maluku Islands'],
beats: [
{ from: 1350, to: 1500, seconds: 14, box: ISLAS, text: 'El clavo solo crece en cinco islas diminutas, y la nuez moscada en otras. Todo pasa por Malaca, donde se hablan ochenta lenguas. Quien quiere crédito y confianza entre mercaderes se hace musulmán.' },
{ from: 1505, to: 1575, seconds: 14, text: 'Los europeos buscan el origen de las especias. Portugal toma Malaca. Magallanes, que venía por el otro lado, muere en una playa de Cebú. España se queda con Filipinas antes de que el islam llegue a Manila.' },
{ from: 1595, to: 1680, seconds: 13, text: 'Una empresa holandesa mata o esclaviza a casi todos los habitantes de Banda para tener el monopolio de la nuez moscada. Indonesia es hoy el país con más musulmanes del mundo, y Filipinas, el gran país católico de Asia.' }
] },

{ short: 'Todos colonizados menos uno', title: 'Caucho, arroz y opio', towns: ['bangkok', 'singapur', 'yakarta', 'manila', 'saigon', 'hanoi', 'rangun', 'mandalay', 'hue', 'phnom', 'aceh', 'vientian', 'malaca', 'angkor'],
polities: { 'Rattanakosin Kingdom': ['Siam', TAI, []], 'Kingdom of Thailand': ['Tailandia', TAI, []], 'Konbaung Dynasty': ['Birmania', BIRMA, []], 'Burma': ['Birmania', BIRMA, []], 'Nguyễn Dynasty': ['Vietnam', VIET, []], 'Cambodia': ['Camboya', JEMER, []], 'French Indochina': ['Indochina francesa', FRANCIA, []], 'British Raj': ['Imperio británico', BRIT, []], 'British East India Company': ['Compañía británica', BRIT, []], 'British Colonial Empire': ['Imperio británico', BRIT, []], 'Dutch East Indies': ['Indias holandesas', HOLANDA, []], 'Spanish Empire': ['Filipinas españolas', ESPANA, []], 'Kingdom of Spain': ['Filipinas españolas', ESPANA, []], 'United States of America': ['Filipinas (EE. UU.)', '#6f86a8', []], 'Sultanate of Aceh': ['Aceh', '#2f8a5b', []], 'Kingdom of Sarawak': BRIT, 'Kingdom of Luang Phrabang': '#d08aa8', 'Kingdom of Vientiane': '#d08aa8', 'Đại Việt': ['Vietnam', VIET, []], 'First Spanish Republic': ['Filipinas españolas', ESPANA, []] },
moves: [
{ path: [[118.5, 24.3, 1850], [114, 17, 1862], [108.5, 7, 1875], [104.2, 1.6, 1888]], label: 'emigrantes chinos', color: NEGRO, icon: 'gente', flow: true, width: 5, until: 1935 },
{ path: [[80.3, 12.8, 1860], [90, 9, 1875], [98, 6, 1885], [101.2, 3.3, 1895]], label: 'obreros tamiles', color: '#8a3a60', icon: 'gente', flow: true, width: 5, until: 1935 },
{ path: [[109, 16.2, 1858.7], [107, 10.5, 1859.2], [105, 11.5, 1863.6], [108.5, 18, 1882], [105.9, 20.9, 1883]], label: 'Francia', color: '#1f4a80', icon: 'barco', until: 1905 },
{ path: [[91, 20.5, 1824.4], [96.1, 16.6, 1852.4], [96, 21.8, 1885.9]], label: 'Gran Bretaña', color: '#8a2f40', icon: 'ejercito', until: 1905 }
],
events: [{ year: 1887, at: [120.98, 14.6], text: 'Rizal publica su novela, 1887', kind: 'lugar', until: 1905, pulse: 4 }],
key: [['area', BRIT, 'Gran Bretaña'], ['area', FRANCIA, 'Francia'], ['area', HOLANDA, 'Holanda'], ['area', TAI, 'Siam, independiente'], ['flow', NEGRO, 'emigración china']],
sure: 'Fronteras y fechas son las de los tratados. Los datos dibujan a los holandeses mandando en zonas del interior a las que no llegaron hasta 1900 o más tarde.',
sources: ['French Indochina', 'Dutch East Indies', 'Aceh War', 'José Rizal', 'Rattanakosin Kingdom', 'Overseas Chinese', 'Vietnamese alphabet'],
beats: [
{ from: 1805, to: 1860, seconds: 12, box: TODO, text: 'Los británicos fundan Singapur en una isla casi vacía, para vigilar el estrecho. Holanda obliga a los campesinos de Java a cultivar café y azúcar para ella.' },
{ from: 1861, to: 1910, seconds: 14, text: 'Francia se queda Indochina. Siam sobrevive cediendo tierras y jugando con la rivalidad entre franceses e ingleses. Llegan millones de chinos y tamiles a las minas y al caucho: de ahí viene la Malasia de tres pueblos.' },
{ from: 1911, to: 1939, seconds: 11, text: 'Los misioneros habían escrito el vietnamita con letras latinas, y ahora se impone. Con esas letras, y con las ideas francesas de libertad, se prepara la independencia.' }
] },

{ short: 'Guerras y países nuevos', title: 'La guerra fría se peleó aquí', towns: ['hanoi', 'saigon', 'hue', 'phnom', 'vientian', 'bangkok', 'yakarta', 'manila', 'singapur', 'rangun', 'dien', 'angkor'],
polities: { 'Empire of Japan': ['Japón', '#8a5fa8', []], 'French Indochina': ['Indochina francesa', FRANCIA, []], 'Kingdom of Thailand': ['Tailandia', TAI, []], 'Burma': ['Birmania', BIRMA, []], 'Union of Myanmar': ['Birmania', BIRMA, []], 'Republic of Indonesia': ['Indonesia', JAVA, []], 'Dutch East Indies': ['Indias holandesas', HOLANDA, []], 'Republic of the Philippines': ['Filipinas', '#6f86a8', []], 'Republic of Vietnam': ['Vietnam del Sur', FRANCIA, []], 'Democratic Republic of Vietnam': ['Vietnam del Norte', '#a3271b', []], 'Socialist Republic of Vietnam': ['Vietnam', '#a3271b', []], 'Kingdom of Laos': ['Laos', '#d08aa8', []], 'Communist Laos': ['Laos', '#b0506a', []], 'Kingdom of Cambodia': ['Camboya', JEMER, []], 'Khmer Rouge': ['Jemeres rojos', '#2b2326', []], "People's Republic of Kampuchea": ['Camboya', JEMER, []], 'Malaysia': ['Malasia', '#4f9f6f', []], 'Federation of Malaya': ['Malaya', '#4f9f6f', []], 'British Colonial Empire': ['', BRIT, []], 'Sultanate of Brunei': '#2f8a5b', 'Republic of Singapore': ['', '#c9502a', []], 'United States of America': ['Filipinas (EE. UU.)', '#6f86a8', [], -9999, 1946], 'British Raj': ['Raj británico', BRIT, []] },
moves: [
{ path: [[109, 11.5, 1941.94], [101.5, 6.8, 1941.95], [103.8, 1.35, 1942.12], [107, -6, 1942.18]], label: 'Japón', color: '#5a2f7a', icon: 'ejercito', until: 1945.6 },
{ path: [[120, 20.5, 1941.96], [120.9, 14.8, 1942]], label: '', color: '#5a2f7a', icon: 'ejercito', until: 1945.6 },
{ path: [[105.6, 18.6, 1959.4], [105.7, 17.4, 1961], [106.8, 15.6, 1963], [107.2, 13.5, 1965], [106.5, 11.6, 1967]], label: 'ruta Ho Chi Minh', color: ROJO, icon: 'gente', flow: true, width: 5, until: 1975.3 },
{ path: [[110.5, 16, 1965], [108.3, 16.1, 1965.2]], label: 'Estados Unidos', color: '#1f3f70', icon: 'barco', until: 1973.2 },
{ path: [[107.2, 10.2, 1976], [109, 7, 1978], [104.5, 4.5, 1980], [103.6, 5, 1981]], label: 'huyen en barca', color: NEGRO, icon: 'gente', flow: true, width: 5, until: 1990 }
],
events: [{ year: 1954.35, at: [103.02, 21.39], text: 'Dien Bien Phu, 1954', kind: 'batalla', until: 1964, pulse: 1.2 }, { year: 1965.8, at: [110.8, -7.6], text: 'matanzas de comunistas, 1965-66', kind: 'batalla', until: 1980, pulse: 1.2 }, { year: 1969, at: [103, 19.4], text: 'dos millones de toneladas de bombas', kind: 'batalla', until: 1980, pulse: 1.5 }, { year: 1976.5, at: [104.7, 12.6], text: 'entre 1,5 y 2 millones de muertos', kind: 'batalla', until: 1982, pulse: 1.5 }],
key: [['area', '#a3271b', 'Vietnam comunista'], ['area', FRANCIA, 'Vietnam del Sur'], ['area', '#2b2326', 'jemeres rojos'], ['flow', ROJO, 'ruta de suministros'], ['flow', NEGRO, 'refugiados']],
sure: 'Fechas y fronteras son firmes. Los muertos de Vietnam se estiman entre uno y tres millones largos; los de Indonesia, entre medio millón y un millón. Los de Camboya fueron cerca de una cuarta parte de la población.',
sources: ['Vietnam War', 'Battle of Dien Bien Phu', 'Cambodian genocide', 'Laotian Civil War', 'Indonesian mass killings of 1965–66', 'Vietnamese boat people', 'ASEAN'],
beats: [
{ from: 1941.5, to: 1956, seconds: 13, box: TODO, text: 'Japón expulsa en semanas a los amos europeos y rompe el mito de que eran invencibles. Cuando vuelven, ya nadie los acepta. Indonesia se independiza y los vietnamitas derrotan a Francia.' },
{ from: 1957, to: 1975.4, seconds: 15, box: [97, 5, 114, 24], text: 'Estados Unidos entra para frenar al comunismo y tira más bombas que en toda la Segunda Guerra Mundial. Pierde. Laos, que no estaba en guerra con nadie, es el país más bombardeado de la historia.' },
{ from: 1975.5, to: 1990, seconds: 13, text: 'En Camboya los jemeres rojos vacían las ciudades y matan a quien lleva gafas o sabe francés. Es Vietnam, comunista también, quien los echa. Cientos de miles de personas huyen por mar.' },
{ from: 1995, to: 2023, seconds: 13, box: TODO, text: 'Lo que queda: monjes con cuenco en el continente, mezquitas en las islas, iglesias en Filipinas, el Ramayana en las sombras de Java, y una región joven que hoy fabrica para todo el mundo.' }
] }
] };
})();
