/* India. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var ORO = '#d08a2a', ISLAM = '#2f8a5b', SUR = '#b0453a', BRIT = '#c97f8a', MAR = '#d3a021';
var INDIA = [64, 5.5, 97, 37], NOROESTE = [60, 19, 88, 39.5];
(window.RELATOS = window.RELATOS || {}).india = {
title: 'La India', maps: ['asia', 'india'], rivers: ['Indus', 'Ganges', 'Brahmaputra', 'Yamuna', 'Sutlej', 'Godavari', 'Krishna', 'Narmada', 'Chenab', 'Amu Darya', 'Syr Darya', 'Huang', 'Chang Jiang', 'Yangtze', 'Mekong', 'Tigris', 'Euphrates', 'Irrawaddy', 'Kaveri', 'Mahanadi', 'Jhelum'],
lead: 'Más lenguas, dioses y reinos que en toda Europa, y aun así algo en común. Seis mapas para entender cómo se mezclaron tantas capas sin borrarse.',
towns: [
[68.14, 27.33, [[-2600, 'Mohenjo-Daro', 5], [-1800, '', 0]], 'mohenjo'], [72.86, 30.63, [[-2800, 'Harappa', 4], [-1750, '', 0]], 'harappa'], [70.21, 23.89, [[-2650, 'Dholavira', 3], [-1750, '', 0]], 'dholavira'], [72.25, 22.52, [[-2400, 'Lothal', 2], [-1750, '', 0]], 'lothal'], [76.11, 29.29, [[-2600, 'Rakhigarhi', 4], [-1800, '', 0]], 'rakhigarhi'], [46.1, 30.96, [[-2600, 'Ur', 4], [-1700, '', 0]], 'ur'],
[85.14, 25.61, [[-450, 'Pataliputra', 5], [600, 'Pataliputra', 2], [1550, 'Patna', 3]], 'patna'], [82.97, 25.32, [[-700, 'Benarés', 3]], 'benares'], [85, 24.7, [[-528, 'Bodh Gaya', 1]], 'gaya'], [72.83, 33.74, [[-500, 'Taxila', 3], [480, '', 0]], 'taxila'], [75.77, 23.18, [[-600, 'Ujjain', 3]], 'ujjain'], [80.4, 8.35, [[-377, 'Anuradhapura', 4], [1017, '', 0]], 'anuradhapura'], [71.5, 34, [[100, 'Peshawar', 3]], 'peshawar'], [85.44, 25.14, [[430, 'Nalanda', 3], [1200, '', 0]], 'nalanda'],
[77.2, 28.61, [[1050, 'Delhi', 3], [1206, 'Delhi', 5]], 'delhi'], [78.01, 27.18, [[1505, 'Agra', 5], [1760, 'Agra', 3]], 'agra'], [74.34, 31.55, [[1000, 'Lahore', 3], [1580, 'Lahore', 5]], 'lahore'], [79.13, 10.79, [[850, 'Thanjavur', 4], [1280, 'Thanjavur', 2]], 'thanjavur'], [76.46, 15.33, [[1336, 'Vijayanagara', 5], [1565, '', 0]], 'vijayanagara'], [75.78, 11.25, [[1100, 'Calicut', 4], [1800, 'Calicut', 2]], 'calicut'], [73.86, 15.5, [[1510, 'Goa', 3]], 'goa'], [80.28, 13.08, [[1639, 'Madrás', 4]], 'madras'], [72.85, 18.95, [[1661, 'Bombay', 3], [1850, 'Bombay', 5]], 'bombay'], [88.36, 22.57, [[1690, 'Calcuta', 3], [1773, 'Calcuta', 5]], 'calcuta'], [67.01, 24.86, [[1839, 'Karachi', 3], [1947, 'Karachi', 5]], 'karachi'], [90.4, 23.72, [[1608, 'Daca', 4]], 'daca'], [73.86, 18.52, [[1674, 'Pune', 3]], 'pune'], [78.47, 17.38, [[1591, 'Hyderabad', 4]], 'hyderabad'], [74.88, 31.62, [[1577, 'Amritsar', 3]], 'amritsar'], [79.86, 6.93, [[1700, 'Colombo', 3]], 'colombo'],
[108.94, 34.27, [[-200, "Chang'an", 5], [907, 'Xian', 3]], 'changan'], [94.66, 40.14, [[-100, 'Dunhuang', 2]], 'dunhuang'], [112.45, 34.62, [[25, 'Luoyang', 4]], 'luoyang'], [127, 37.5, [[-18, 'Seúl', 2]], 'seul'], [135.8, 34.7, [[710, 'Nara', 4], [1000, 'Nara', 2]], 'nara'], [110.2, -7.6, [[800, 'Borobudur', 2]], 'borobudur'], [94.86, 21.17, [[850, 'Bagan', 3], [1300, '', 0]], 'bagan'], [103.87, 13.41, [[900, 'Angkor', 5], [1431, '', 0]], 'angkor'], [91.1, 29.65, [[640, 'Lhasa', 3]], 'lhasa'], [104.7, -2.98, [[670, 'Palembang', 3]], 'palembang'], [68.2, 31.6, [[1000, '', 0]], 'nada']
],
fields: { lenguas: {
span: 150, box: [60, 4, 99, 39], reach: 5.5, fade: 1.5,
kinds: { har: ['lengua del Indo\n(desconocida)', '#a07a55', [[70.5, 28]]], dra: ['lenguas drávidas', '#b0453a', [[77.5, 15.5], [77, 12.5]]], ind: ['lenguas indoarias', '#d3a021', [[76.5, 26.5], [75, 24]]], mun: ['lenguas munda', '#4f8f5b', [[84.8, 23.2]]], tib: ['lenguas\ntibetobirmanas', '#7d62b0', [[89, 30.5], [94.3, 25.6]]], ira: ['lenguas iranias', '#7d8b99', [[64.5, 32]]], ant: ['otras, perdidas', '#9aa07a', [[76.5, 24]]] },
places: [
[69, 27, [[-2600, 'har'], [-1350, 'ind']]], [72, 30.5, [[-2600, 'har'], [-1500, 'ind']]], [72.5, 34, [[-2600, 'ant'], [-1650, 'ind']]], [75, 34, [[-2600, 'ant'], [-1300, 'ind']]], [71.5, 23, [[-2600, 'har'], [-900, 'ind']]], [76, 30, [[-2600, 'har'], [-1350, 'ind']]], [78, 28, [[-2600, 'ant'], [-1050, 'ind']]], [80.5, 27, [[-2600, 'ant'], [-900, 'ind']]], [83, 26, [[-2600, 'mun'], [-700, 'ind']]], [85.5, 25.6, [[-2600, 'mun'], [-600, 'ind']]], [88.5, 24, [[-2600, 'mun'], [-250, 'ind']]], [91, 24, [[-2600, 'tib'], [300, 'ind']]], [92.5, 26.5, [[-2600, 'tib'], [450, 'ind']]], [75.8, 23.5, [[-2600, 'ant'], [-700, 'ind']]], [74, 26.5, [[-2600, 'ant'], [-800, 'ind']]], [79.5, 23.5, [[-2600, 'dra'], [-300, 'ind']]], [74, 19.5, [[-2600, 'dra'], [-150, 'ind']]], [77, 20.5, [[-2600, 'dra'], [-100, 'ind']]], [82, 21.3, [[-2600, 'dra'], [200, 'ind']]], [85, 20.5, [[-2600, 'mun'], [-100, 'ind']]], [85, 22.9, [[-2600, 'mun'], [0, 'mun']]], [81, 19, [[-2600, 'dra'], [0, 'dra']]],
[76, 15, [[-2600, 'dra'], [0, 'dra']]], [79, 17, [[-2600, 'dra'], [0, 'dra']]], [78, 11, [[-2600, 'dra'], [0, 'dra']]], [76.5, 9.5, [[-2600, 'dra'], [0, 'dra']]], [79.5, 13.5, [[-2600, 'dra'], [0, 'dra']]], [75, 12.5, [[-2600, 'dra'], [0, 'dra']]], [80.7, 7.2, [[-2600, 'ant'], [-400, 'ind']]], [80.2, 9.4, [[-2600, 'ant'], [-300, 'dra']]], [66.3, 29, [[-2600, 'dra'], [0, 'dra']]],
[63, 29, [[-2600, 'ant'], [-900, 'ira']]], [66, 33, [[-2600, 'ant'], [-1300, 'ira']]], [69, 32, [[-2600, 'ant'], [-300, 'ira']]], [66, 36.5, [[-2600, 'ant'], [-1700, 'ira']]], [88, 30.5, [[-2600, 'tib'], [0, 'tib']]], [84, 31, [[-2600, 'tib'], [0, 'tib']]], [94, 25, [[-2600, 'tib'], [0, 'tib']]], [96, 21, [[-2600, 'mun'], [900, 'tib']]], [95.5, 28, [[-2600, 'tib'], [0, 'tib']]], [84, 28.2, [[-2600, 'tib'], [900, 'ind']]], [79, 32.5, [[-2600, 'tib'], [0, 'tib']]]
] } },
scenes: [
{ short: 'Las ciudades del Indo', title: 'Calles rectas y baños, y ni un palacio', towns: ['mohenjo', 'harappa', 'dholavira', 'lothal', 'rakhigarhi', 'ur'],
polities: { 'Indus Valley Civilization': ['Civilización del Indo', '#a0703a', []], 'Sumerian City-States': ['Sumer', '#b5532f', []] },
moves: [
{ path: [[72.2, 22.4, -2500], [68, 22.4, -2490], [62, 24.7, -2475], [57, 25.6, -2460], [50.6, 26.4, -2445], [48, 29.6, -2430], [46.3, 30.8, -2420]], label: 'cornalina y algodón', color: AZUL, icon: 'barco', flow: true, rough: true, until: -1900 },
{ path: [[70.8, 36.2, -2500], [70, 33.5, -2480], [70.8, 30.5, -2460], [68.4, 27.6, -2440]], label: 'lapislázuli', color: MORADO, icon: 'plata', flow: true, rough: true, until: -1900 },
{ path: [[70, 28.5, -1900], [74, 29.5, -1820], [78, 28.5, -1700]], label: 'hacia el este', color: OCRE, icon: 'gente', width: 5, rough: true },
{ path: [[69, 25.5, -1900], [71, 23, -1820], [73.5, 21, -1700]], label: '', color: OCRE, icon: 'gente', width: 5, rough: true }
],
key: [['area', '#a0703a', 'ciudades del Indo'], ['flow', AZUL, 'comercio (ruta probable)'], ['flow', OCRE, 'población que se marcha']],
sure: 'Las ciudades están excavadas y los objetos del Indo aparecen en Mesopotamia. Su escritura sigue sin leerse, así que no sabemos su lengua, ni el nombre de un solo rey, ni cómo se llamaban a sí mismos.',
sources: ['Indus Valley Civilisation', 'Mohenjo-daro', 'Indus–Mesopotamia relations', 'Indus script'],
beats: [
{ from: -2650, to: -2300, seconds: 13, box: [60.5, 19, 84, 37.5], text: 'Ciudades con calles en cuadrícula, ladrillos de medida única y desagües en las casas. No aparecen grandes palacios ni reyes retratados: no sabemos quién mandaba.' },
{ from: -2300, to: -1950, seconds: 11, box: [43, 15, 83, 38], text: 'Sus barcos llegan hasta el Golfo Pérsico. En las tumbas reales de Ur hay cuentas de cornalina hechas aquí.' },
{ from: -1930, to: -1650, seconds: 12, box: [62, 17, 86, 36], text: 'El clima se seca y los ríos cambian. Las ciudades se vacían y la gente se reparte en aldeas hacia el este. No hay señales de una invasión.' }
] },

{ short: 'El sánscrito', title: 'Una lengua que vino de la estepa', field: 'lenguas', towns: ['harappa', 'mohenjo', 'benares', 'patna', 'taxila', 'delhi', 'madras', 'bombay', 'calcuta', 'colombo', 'ujjain'],
moves: [
{ path: [[62, 46, -1950], [64.5, 41, -1850], [66, 37.5, -1720], [69.5, 35, -1600], [72.5, 33, -1500], [75, 31, -1350]], label: 'pueblos de la estepa', color: '#7a5200', icon: 'gente', width: 5, rough: true, until: -600 },
{ path: [[75.5, 30.8, -1200], [78.5, 28, -1000], [82, 26.2, -780], [85.5, 25.6, -620]], label: 'hacia el Ganges', color: '#7a5200', icon: 'gente', width: 5, rough: true, until: -200 }
],
key: [['area', MAR, 'lenguas indoarias, como el hindi'], ['area', SUR, 'lenguas drávidas, como el tamil'], ['flow', '#7a5200', 'migración (camino aproximado)']],
sure: 'Que las lenguas del norte llegaron desde Asia Central lo apoyan la lingüística y el ADN antiguo. El ritmo, la cantidad de gente y el papel de la violencia se discuten, y en la India es también un debate político. Los límites por siglo son una reconstrucción mía.',
sources: ['Indo-Aryan migrations', 'Rigveda', 'Dravidian languages', 'Caste system in India'],
beats: [
{ from: -2100, to: -1350, seconds: 13, box: [59, 19, 90, 45], text: 'Pastores que hablaban un pariente lejano del español cruzan las montañas con caballos y carros. Sus himnos, los Vedas, se memorizaron sílaba a sílaba durante siglos antes de escribirse.' },
{ from: -1300, to: -500, seconds: 13, box: INDIA, text: 'Su lengua y sus sacerdotes se extienden por el Ganges y se mezclan con los pueblos que ya estaban. De esa mezcla salen el hinduismo y la idea de una sociedad ordenada por nacimiento.' },
{ from: -400, to: 1000, seconds: 12, text: 'El sur conserva sus lenguas y una literatura propia: el tamil tiene más de dos mil años escrito. Por eso hoy un tamil y un hindi suelen entenderse en inglés.' }
] },

{ short: 'Buda', title: 'Una idea que cruzó Asia a pie', towns: ['patna', 'gaya', 'benares', 'taxila', 'anuradhapura', 'peshawar', 'nalanda', 'changan', 'dunhuang', 'luoyang', 'seul', 'nara', 'borobudur', 'bagan', 'angkor', 'lhasa', 'ujjain'],
polities: { 'Maurya Empire': ['Imperio maurya', ORO, []], 'Kushan Empire': ['Imperio kushán', '#7d8b99', []] },
areas: [{ label: 'budismo', color: '#c9502a', grow: 90, names: [[84, 27.6, -420, -200], [72, 35.8, -60, 700], [104, 32.6, 380], [97, 19.5, 600], [80.6, 6.3, -150]], at: [[84.5, 25.5, 300, -480, 1200], [78, 23, 380, -300, 800], [72.5, 33.8, 330, -240, 900], [80.7, 7.8, 200, -240], [80, 16, 330, -200, 900], [66.5, 36.5, 300, -50, 850], [79, 40, 380, 50, 1050], [88, 42, 340, 100, 1300], [94.7, 40, 280, 150], [105, 35, 420, 250], [113, 34, 520, 300], [117, 38, 420, 380], [118, 30, 480, 380], [112, 25, 450, 480], [127, 38, 300, 390], [131, 33, 200, 570], [135.5, 35, 220, 560], [140, 37, 260, 750], [96, 20, 420, 550], [101, 15.5, 380, 650], [105.5, 13, 260, 700], [107, 20, 260, 450], [104, -2.5, 230, 680, 1400], [110.3, -7.5, 200, 760, 1450], [91, 30, 420, 700], [84, 32, 350, 800], [98, 33, 420, 800], [90, 25, 300, -200, 1250], [102, 48, 500, 1550]] }],
moves: [
{ path: [[85.1, 25.6, -252], [84, 19, -250], [80.4, 8.4, -247]], label: 'misión a Ceilán', color: ROJO, icon: 'gente', until: 60 },
{ path: [[72.8, 33.7, 40], [67, 36.7, 60], [73, 39.3, 85], [80, 40.7, 105], [94.6, 40.1, 130], [103, 36.5, 140], [112.4, 34.6, 148]], label: 'monjes por la Ruta de la Seda', color: ROJO, icon: 'gente', width: 4, until: 560 },
{ path: [[117, 37, 368], [125.5, 39, 372], [127, 36.5, 384], [130.4, 33.6, 545], [135.8, 34.6, 552]], label: 'a Corea y Japón', color: ROJO, icon: 'barco', width: 4, until: 900 },
{ path: [[108.9, 34.3, 629.5], [94.6, 40.1, 630], [79, 41.5, 630.5], [67, 39.6, 630.8], [71, 34.2, 631.2], [77, 29, 635], [85.4, 25.1, 637], [80, 13, 640], [74, 19, 641], [70, 30, 643], [77, 37.5, 644], [94.6, 40, 644.6], [108.9, 34.3, 645.2]], label: 'Xuanzang', color: AZUL, icon: 'gente', until: 900 },
{ path: [[88, 21.8, 660], [94, 12, 680], [100, 4, 690], [104.8, -2.8, 700], [110.3, -7, 770]], label: 'por mar', color: ROJO, icon: 'barco', rough: true, until: 1100 }
],
events: [{ year: -260, at: [85.5, 20.3], text: 'guerra de Kalinga, hacia 260 a. C.', kind: 'batalla', until: -190, pulse: 15 }, { year: 1200, at: [85.44, 25.14], text: 'destruida, hacia 1200', kind: 'batalla', pulse: 30 }],
key: [['area', '#c9502a', 'zonas con comunidades budistas'], ['line', ROJO, 'camino de los monjes'], ['line', AZUL, 'viaje de Xuanzang']],
sure: 'Los edictos de Ashoka están grabados en roca y se conservan. Las fechas de llegada a China, Corea y Japón son las tradicionales. Las manchas señalan presencia, no que todos fueran budistas, y muchas veces convivía con otras creencias.',
sources: ['Ashoka', 'Silk Road transmission of Buddhism', 'Xuanzang', 'Nalanda mahavihara', 'Decline of Buddhism in the Indian subcontinent'],
beats: [
{ from: -500, to: -220, seconds: 14, box: INDIA, text: 'Buda enseña en el valle del Ganges que se puede dejar de sufrir sin sacerdotes ni castas. Dos siglos después, el emperador Ashoka se horroriza de su propia guerra y manda grabar en piedra consejos de no violencia.' },
{ from: -200, to: 400, seconds: 13, box: [62, 5, 130, 50], text: 'Los monjes viajan con los mercaderes de la seda. En Gandhara, donde había griegos, hacen las primeras estatuas de Buda. En China, traducirlo obliga a inventar palabras.' },
{ from: 400, to: 850, seconds: 14, box: [62, -11, 146, 50], text: 'Llega a Corea, Japón, el Tíbet y Java. Un monje chino, Xuanzang, pasa dieciséis años de viaje para traer textos originales: es el protagonista de una de las grandes novelas chinas.' },
{ from: 850, to: 1400, seconds: 11, text: 'En la India casi desaparece: el hinduismo lo absorbe y los monasterios pierden a sus protectores o son arrasados. Triunfó en todas partes menos en casa.' }
] },

{ short: 'Reinos y sultanes', title: 'El norte musulmán y el sur de los templos', towns: ['delhi', 'thanjavur', 'vijayanagara', 'calicut', 'lahore', 'agra', 'goa', 'benares', 'ujjain', 'daca', 'palembang', 'hyderabad', 'amritsar', 'pune'],
polities: { 'Gurjara-Pratihara Dynasty': ORO, 'Rashtrakuta Dynasty': '#7d9a4a', 'Pala Empire': '#c9502a', 'Chola Empire': ['Imperio chola', SUR, []], 'Ghaznavid Empire': ['Gaznávidas', ISLAM, []], 'Ghurid Dynasty': ['Gúridas', ISLAM, []], 'Mamluk Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Khalji Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Tughlaq Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Lodi Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Bahmani Sultanate': '#5aa777', 'Sultanate of Bengal': '#5a9a8a', 'Vijayanagara Empire': ['Vijayanagara', SUR, []], 'Mughal Empire': ['Imperio mogol', ISLAM, []], 'Western Chalukya Empire': '#7d9a4a', 'Pandya Empire': '#c06a5a', 'Yadava Dynasty': '#c9a04a', 'Chauhan Dynasty': ORO, 'Maratha Empire': ['Marathas', ORO, []], 'Bijapur Sultanate': '#5aa777', 'Golconda Sultanate': '#5a9a8a', 'Portuguese Colonies': ['', '#6a4a8a', []] },
moves: [
{ path: [[68.4, 33.5, 1001], [71.5, 33.5, 1005], [74.3, 31.5, 1014], [77.7, 27.6, 1018], [71, 22, 1025.5]], label: 'Mahmud de Gazni', color: VERDE, icon: 'ejercito', until: 1060 },
{ path: [[79.8, 10.8, 1024.5], [84, 7.6, 1024.8], [95, 6, 1025.2], [103.8, -2, 1025.6]], label: 'flota chola', color: '#7a1f15', icon: 'barco', until: 1080 },
{ path: [[64.4, 31.6, 1175], [71, 31, 1186], [76.8, 29.8, 1192.3], [83, 25.6, 1194], [88, 24.8, 1203]], label: 'gúridas', color: VERDE, icon: 'ejercito', until: 1260 },
{ path: [[69.2, 34.5, 1525.8], [74, 31.8, 1526.1], [77, 29.4, 1526.4], [78, 27.2, 1527.3]], label: 'Babur', color: VERDE, icon: 'ejercito', until: 1560 },
{ path: [[62.5, 5, 1498.2], [70, 9, 1498.3], [75.7, 11.2, 1498.45]], label: 'Vasco da Gama', color: MORADO, icon: 'barco', until: 1540 }
],
events: [{ year: 1192.3, at: [76.8, 29.8], text: 'Tarain, 1192', kind: 'batalla', until: 1240, pulse: 8 }, { year: 1526.4, at: [77, 29.4], text: 'Panipat, 1526', kind: 'batalla', until: 1580, pulse: 8 }, { year: 1565, at: [76.46, 15.33], text: 'Vijayanagara, arrasada en 1565', kind: 'batalla', until: 1640, pulse: 8 }, { year: 1653, at: [78.01, 27.18], text: 'Taj Mahal, 1653', kind: 'lugar', pulse: 10 }],
key: [['area', ISLAM, 'sultanes de Delhi y mogoles'], ['area', SUR, 'reinos del sur'], ['line', VERDE, 'conquista'], ['line', MORADO, 'portugueses']],
sure: 'Las batallas y las dinastías están bien fechadas. Los reyes de los dos bandos tuvieron generales y aliados de la otra religión: no fue una guerra de siglos entre hindúes y musulmanes, aunque hoy se cuente así a menudo.',
sources: ['Delhi Sultanate', 'Chola Empire', 'Mughal Empire', 'Vijayanagara Empire', 'Akbar', 'Urdu'],
beats: [
{ from: 960, to: 1060, seconds: 13, box: [63, -5, 107, 36.5], text: 'En el norte empiezan las incursiones de reyes turcos desde Afganistán. En el sur, los cholas levantan templos enormes y mandan una flota hasta Sumatra. La cultura india ya había llegado a Camboya y Java.' },
{ from: 1170, to: 1400, seconds: 13, box: INDIA, text: 'Los sultanes de Delhi gobiernan a una mayoría hindú. De mezclar la gramática local con palabras persas y árabes saldrán el urdu y el hindi, que hablados son casi la misma lengua.' },
{ from: 1490, to: 1600, seconds: 13, text: 'Babur, descendiente de Tamerlán, funda el Imperio mogol. Su nieto Akbar quita el impuesto a los no musulmanes y reúne a sabios de todas las religiones. En el Panyab nace otra: los sijs.' },
{ from: 1600, to: 1757, seconds: 12, text: 'La India hace quizá una cuarta parte de lo que se fabrica en el mundo, sobre todo telas de algodón. Aurangzeb extiende el imperio al máximo y lo agota. Los marathas lo desmontan.' }
] },

{ short: 'Una empresa se queda un país', title: 'La Compañía y el Raj', towns: ['calcuta', 'bombay', 'madras', 'delhi', 'lahore', 'karachi', 'hyderabad', 'pune', 'goa', 'daca', 'amritsar', 'colombo', 'agra', 'patna'],
polities: { 'British East India Company': ['Compañía británica', BRIT, []], 'British Raj': ['Raj británico', BRIT, []], 'Mughal Empire': ['Imperio mogol', ISLAM, []], 'Maratha Empire': ['Marathas', ORO, []], 'Hyderabad State': ['Hyderabad', '#5a9a8a', []], 'Sikh Empire': ['Imperio sij', '#c9502a', []], 'Nawabs of Bengal': ['Nababs de Bengala', '#5aa777', []], 'Nawab of Awadh': '#7d9a4a', 'Carnatic Sultanate': '#7d9a4a', 'Kingdom of Nepal': '#7d8b99', 'Kashmir and Jammu': '#a08a6a', 'French India': ['', '#4c80bd', []] },
moves: [
{ path: [[88.3, 22.6, 1757.3], [88.25, 23.8, 1757.48], [85.1, 25.6, 1764], [82, 26, 1765]], label: 'Compañía', color: ROJO, icon: 'ejercito', until: 1800 },
{ path: [[88.5, 21.8, 1775], [90, 16, 1785], [97, 7, 1800], [104, 2, 1815], [110, 12, 1830], [113.5, 22, 1839]], label: 'opio a China', color: MORADO, icon: 'barco', flow: true, until: 1880 },
{ path: [[62, 12, 1815], [68, 16, 1820], [72.7, 18.9, 1828]], label: 'telas de fábrica inglesas', color: OCRE, icon: 'barco', flow: true, until: 1915 },
{ path: [[77.7, 29, 1857.36], [77.2, 28.65, 1857.37]], label: '', color: NEGRO, icon: 'ejercito', until: 1859 }
],
events: [{ year: 1757.48, at: [88.25, 23.8], text: 'Plassey, 1757', kind: 'batalla', until: 1785, pulse: 5 }, { year: 1770, at: [86.8, 24.6], text: 'hambruna: de 7 a 10 millones de muertos', kind: 'batalla', until: 1792, pulse: 6 }, { year: 1857.4, at: [77.2, 28.61], text: 'gran rebelión, 1857', kind: 'batalla', until: 1872, pulse: 3 }, { year: 1919.3, at: [74.88, 31.62], text: 'matanza de Amritsar, 1919', kind: 'batalla', until: 1934, pulse: 3 }, { year: 1930.3, at: [72.8, 20.9], text: 'Marcha de la Sal, 1930', kind: 'lugar', pulse: 3 }],
key: [['area', BRIT, 'dominio británico'], ['area', ORO, 'marathas'], ['flow', MORADO, 'comercio de opio'], ['flow', OCRE, 'telas importadas']],
sure: 'Fechas y territorios están muy documentados. El Raj incluía cientos de principados con reyes propios que el mapa casi no separa. Cuánto empobreció el dominio británico a la India se discute en las cifras, no en que hubo hambrunas enormes.',
sources: ['Company rule in India', 'Battle of Plassey', 'Great Bengal famine of 1770', 'Indian Rebellion of 1857', 'Salt March'],
beats: [
{ from: 1750, to: 1772, seconds: 14, box: INDIA, text: 'Una empresa de comercio de Londres, con ejército propio, compra a un general y gana Bengala, la región más rica. Pasa a cobrar los impuestos. Pocos años después, una hambruna mata quizá a una cuarta parte de la gente.' },
{ from: 1775, to: 1856, seconds: 13, box: [61, -1, 116, 37], text: 'Reino a reino, la Compañía se queda con casi todo. La India, que vestía al mundo, acaba comprando telas inglesas y cultivando opio para China.' },
{ from: 1857, to: 1905, seconds: 12, box: INDIA, text: 'Los soldados indios se rebelan en 1857. Tras aplastarlos, gobierna la Corona. Llegan el tren, el censo y el inglés: con ellos los indios de regiones muy distintas empiezan a verse como un solo país.' },
{ from: 1905, to: 1946, seconds: 12, text: 'Gandhi convierte la independencia en cosa de millones: desobedecer sin violencia, hilar la propia ropa, hacer la propia sal.' }
] },

{ short: 'La partición', title: 'Una línea dibujada en cinco semanas', towns: ['delhi', 'lahore', 'karachi', 'calcuta', 'daca', 'amritsar', 'bombay', 'madras', 'hyderabad', 'colombo'],
polities: { 'British Raj': ['Raj británico', BRIT, []], 'Republic of India': ['India', ORO, []], 'Islamic Republic of Pakistan': ['Pakistán', ISLAM, []], 'Bangladesh': ['Bangladés', '#3f8f8a', []], "People's Republic of Bangladesh": ['Bangladés', '#3f8f8a', []], 'Kingdom of Nepal': '#7d8b99', 'Hyderabad State': '#5a9a8a', 'Kashmir and Jammu': ['Cachemira', '#a08a6a', []], 'Sri Lanka': '#c06a5a' },
moves: [
{ path: [[77, 29.5, 1947.6], [75.3, 31, 1947.68], [73, 31.4, 1947.8]], label: '6,5 millones de musulmanes', color: VERDE, icon: 'gente', width: 7, flow: true, until: 1956 },
{ path: [[72.3, 30.4, 1947.6], [74.4, 30.1, 1947.7], [76.6, 28.8, 1947.8]], label: '4,7 millones de hindúes y sijs', color: '#9a4a00', icon: 'gente', width: 6, flow: true, until: 1956 },
{ path: [[90.2, 24.2, 1947.65], [89, 23.4, 1947.75], [87.8, 23, 1947.9]], label: '2,6 millones', color: '#9a4a00', icon: 'gente', width: 5, flow: true, until: 1956 }
],
events: [{ year: 1947.62, at: [74.6, 34.2], text: 'Cachemira, en disputa desde 1947', kind: 'batalla', until: 2030, pulse: 0.3 }, { year: 1971.95, at: [90.4, 23.72], text: 'independencia, 1971', kind: 'lugar', until: 1995, pulse: 2 }],
key: [['area', ORO, 'India'], ['area', ISLAM, 'Pakistán'], ['area', '#3f8f8a', 'Bangladés'], ['flow', VERDE, 'huida de musulmanes'], ['flow', '#9a4a00', 'huida de hindúes y sijs']],
sure: 'Las cifras de desplazados vienen de censos: unos 14,5 millones. Los muertos se estiman entre 200.000 y 2 millones; lo más aceptado es alrededor de uno. Las fronteras de Cachemira son las que muestran los datos, no las que reclama cada país.',
sources: ['Partition of India', 'Radcliffe Line', 'Kashmir conflict', 'Bangladesh Liberation War', 'Languages of India'],
beats: [
{ from: 1946.5, to: 1947.95, seconds: 14, box: [65, 20, 94, 37], text: 'Un abogado que nunca había estado en la India traza la frontera con censos y prisas. Se publica dos días después de la independencia. Vecinos de toda la vida se matan, y unos 14 millones de personas huyen.' },
{ from: 1948, to: 1972, seconds: 12, box: INDIA, text: 'Pakistán nace en dos trozos separados por 1.600 kilómetros. La religión no bastó para unirlos: el este quería hablar bengalí, y en 1971 se convierte en Bangladés.' },
{ from: 1973, to: 2022, seconds: 13, text: 'La India eligió ser un país de muchas lenguas y religiones, con estados dibujados según el idioma. Es hoy el país más poblado del mundo, y sigue discutiendo si es de todos o sobre todo de los hindúes.' }
] }
] };
})();
