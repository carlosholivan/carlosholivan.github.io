/* North America and the Arctic. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var FRANCIA = '#4c80bd', INGLES = '#c97f8a', ESPANA = '#c7a52f', EEUU = '#6f86a8', IROQ = '#7d62b0', RUSIA = '#7d9a4a', MEXICO = '#3f8f5b';
var TODO = [-150, 22, -54, 61], ESTE = [-104, 26, -64, 50], LLANOS = [-125, 26, -84, 51];
(window.RELATOS = window.RELATOS || {}).norteamerica = {
title: 'Norteamérica y el Ártico', maps: ['norteamerica'], rivers: ['Mississippi', 'Missouri', 'Ohio', 'Colorado', 'Rio Grande', 'Columbia', 'Yukon', 'Mackenzie', 'St. Lawrence', 'Saint Lawrence', 'Arkansas', 'Red', 'Tennessee', 'Hudson', 'Platte', 'Snake', 'Saskatchewan', 'Nelson', 'Churchill', 'Fraser', 'Peace', 'Slave', 'Bravo', 'Illinois', 'Yellowstone', 'North Saskatchewan', 'South Saskatchewan', 'Gila', 'Ottawa', 'Athabasca', 'Brazos'],
lead: 'Antes de Colón se hablaban aquí más de trescientas lenguas. Siete mapas para ver un continente que no estaba vacío ni era salvaje.',
towns: [
[-91.41, 32.64, [[-1700, 'Poverty Point', 3], [-1100, '', 0]], 'poverty'], [-83, 39.35, [[-200, 'Hopewell', 3], [500, '', 0]], 'hopewell'], [-90.06, 38.66, [[1050, 'Cahokia', 5], [1350, '', 0]], 'cahokia'], [-107.96, 36.06, [[850, 'Chaco', 4], [1150, '', 0]], 'chaco'], [-108.49, 37.18, [[1190, 'Mesa Verde', 3], [1290, '', 0]], 'mesa'], [-87.63, 33, [[1200, 'Moundville', 3], [1450, '', 0]], 'moundville'], [-111.95, 33.4, [[600, 'Hohokam', 3], [1450, '', 0]], 'hohokam'],
[-55.53, 51.6, [[1000, "L'Anse aux Meadows", 2], [1060, '', 0]], 'anse'], [-45.5, 61.15, [[985, 'Groenlandia vikinga', 3], [1450, '', 0]], 'brattahlid'], [-21.9, 64.1, [[874, 'Islandia', 3]], 'islandia'], [-156.8, 71.2, [[900, 'Utqiagvik', 2]], 'barrow'], [-69.2, 77.4, [[1200, 'Thule', 1]], 'thule'],
[-71.2, 46.81, [[1608, 'Quebec', 4]], 'quebec'], [-73.57, 45.5, [[1642, 'Montreal', 4]], 'montreal'], [-74, 40.71, [[1625, 'Nueva Ámsterdam', 3], [1664, 'Nueva York', 5]], 'ny'], [-76.78, 37.21, [[1607, 'Jamestown', 3], [1699, '', 0]], 'jamestown'], [-70.66, 41.96, [[1620, 'Plymouth', 2], [1800, '', 0]], 'plymouth'], [-71.06, 42.36, [[1630, 'Boston', 4]], 'boston'], [-90.07, 29.95, [[1718, 'Nueva Orleans', 4]], 'orleans'], [-105.94, 35.69, [[1610, 'Santa Fe', 3]], 'santafe'], [-81.31, 29.9, [[1565, 'San Agustín', 3]], 'agustin'], [-76.15, 43.05, [[1450, 'Onondaga', 3], [1779, '', 0]], 'onondaga'], [-81.38, 42.98, [[1500, '', 0]], 'nada'],
[-98.49, 29.42, [[1718, 'San Antonio', 3]], 'sanantonio'], [-90.2, 38.63, [[1764, 'San Luis', 4]], 'sanluis'], [-77.04, 38.91, [[1800, 'Washington', 5]], 'washington'], [-122.42, 37.77, [[1776, 'San Francisco', 4]], 'sf'], [-87.63, 41.88, [[1833, 'Chicago', 5]], 'chicago'], [-94.97, 35.91, [[1839, 'Tahlequah', 2]], 'tahlequah'], [-84.39, 33.75, [[1845, 'Atlanta', 4]], 'atlanta'], [-102.36, 43.14, [[1879, 'Pine Ridge', 2]], 'pine'], [-107.43, 45.57, [[1870, '', 0]], 'lbh'], [-68.52, 63.75, [[1999, 'Iqaluit', 3]], 'iqaluit'], [-83.05, 42.33, [[1701, 'Detroit', 4]], 'detroit'], [-118.24, 34.05, [[1781, 'Los Ángeles', 3], [1930, 'Los Ángeles', 5]], 'la'], [-79.38, 43.65, [[1834, 'Toronto', 5]], 'toronto'], [-97.14, 49.9, [[1822, 'Winnipeg', 3]], 'winnipeg'], [-109.1, 36, [[1868, 'Nación Navajo', 2]], 'navajo'], [-134.4, 58.3, [[1880, 'Juneau', 2]], 'juneau']
],
fields: { lenguas: {
span: 45, box: [-168, 24, -54, 73], reach: 9, fade: 2,
kinds: { inu: ['inuit y yupik', '#5f9fc0', [[-95, 69], [-160, 62.5]]], ath: ['atabascas\n(navajo, apache, dené)', '#3f8f8a', [[-124, 61], [-107.5, 34.5, 1500, 1880]]], alg: ['algonquinas\n(cree, ojibwa, cheyene)', '#5f8f4a', [[-88, 53.5, 1500, 1920], [-71.5, 43.5, 1500, 1680]]], iro: ['iroquesas', IROQ, [[-77.5, 43.2, 1500, 1790]]], siu: ['siux', '#b0453a', [[-97.5, 44, 1500, 1880]]], mus: ['muskogui', '#c9709a', [[-86.8, 32, 1500, 1834]]], uto: ['utoaztecas\n(hopi, comanche)', '#d08a2a', [[-114, 39, 1500, 1865]]], cos: ['costa noroeste\ny California', '#8a7a5a', [[-128.5, 51.5, 1500, 1880], [-121.2, 38.5, 1500, 1848]]], cad: ['caddo y otras', '#a8a088', [[-97.5, 33, 1500, 1840]]], ing: ['inglés', '#8e6f9f', [[-80, 36.3, 1780], [-99, 40, 1885], [-113, 52, 1905]]], fra: ['francés', FRANCIA, [[-72.5, 48, 1760]]], esp: ['español', ESPANA, [[-104, 28, 1750]]] },
places: [
[-160, 67, [[1500, 'inu']]], [-162, 60.5, [[1500, 'inu']]], [-154, 70, [[1500, 'inu']]], [-133, 69, [[1500, 'inu']]], [-110, 69, [[1500, 'inu']]], [-95, 66, [[1500, 'inu']]], [-85, 70, [[1500, 'inu']]], [-72, 66, [[1500, 'inu']]], [-74, 60, [[1500, 'inu']]], [-63, 58, [[1500, 'inu']]],
[-150, 64, [[1500, 'ath'], [1940, 'ing']]], [-140, 65, [[1500, 'ath']]], [-128, 62, [[1500, 'ath']]], [-115, 63, [[1500, 'ath']]], [-105, 60, [[1500, 'ath']]], [-122, 56, [[1500, 'ath'], [1930, 'ing']]], [-113, 56, [[1500, 'ath'], [1915, 'ing']]], [-109, 36, [[1500, 'ath']]], [-105, 34.5, [[1500, 'ath'], [1870, 'ing']]], [-102, 36.5, [[1500, 'ath'], [1730, 'uto'], [1876, 'ing']]], [-109.5, 32.5, [[1500, 'ath'], [1884, 'ing']]],
[-97, 55, [[1500, 'alg']]], [-88, 52, [[1500, 'alg']]], [-78, 52, [[1500, 'alg']]], [-68, 53, [[1500, 'alg']]], [-104, 53, [[1500, 'alg'], [1900, 'ing']]], [-111, 51, [[1500, 'alg'], [1895, 'ing']]], [-91, 47, [[1500, 'alg'], [1870, 'ing']]], [-84, 47.5, [[1500, 'alg'], [1880, 'ing']]], [-86, 43, [[1500, 'alg'], [1835, 'ing']]], [-88.5, 40, [[1500, 'alg'], [1825, 'ing']]], [-84, 39, [[1500, 'alg'], [1800, 'ing']]], [-72, 47.5, [[1500, 'alg'], [1690, 'fra']]], [-66.5, 46.5, [[1500, 'alg'], [1770, 'ing']]], [-70, 44, [[1500, 'alg'], [1720, 'ing']]], [-72, 42, [[1500, 'alg'], [1675, 'ing']]], [-75, 40, [[1500, 'alg'], [1690, 'ing']]], [-77, 37.5, [[1500, 'alg'], [1660, 'ing']]], [-56.5, 49, [[1500, 'alg'], [1790, 'ing']]],
[-76, 43, [[1500, 'iro'], [1790, 'ing']]], [-80, 44, [[1500, 'iro'], [1652, 'alg'], [1830, 'ing']]], [-74.5, 45.6, [[1500, 'iro'], [1645, 'fra']]], [-83, 35.5, [[1500, 'iro'], [1838, 'ing']]], [-78, 35.3, [[1500, 'iro'], [1730, 'ing']]], [-80.5, 38, [[1500, 'siu'], [1770, 'ing']]], [-80.5, 34, [[1500, 'siu'], [1735, 'ing']]],
[-94, 45, [[1500, 'siu'], [1863, 'ing']]], [-98.5, 44, [[1500, 'siu'], [1876, 'ing']]], [-103, 45, [[1500, 'alg'], [1775, 'siu'], [1889, 'ing']]], [-107, 45.5, [[1500, 'siu'], [1884, 'ing']]], [-93, 38, [[1500, 'siu'], [1825, 'ing']]], [-96, 41, [[1500, 'siu'], [1856, 'ing']]], [-101, 49, [[1500, 'siu'], [1885, 'ing']]], [-105, 40.5, [[1500, 'uto'], [1780, 'alg'], [1865, 'ing']]],
[-85, 32.5, [[1500, 'mus'], [1833, 'ing']]], [-89.5, 33.5, [[1500, 'mus'], [1832, 'ing']]], [-82.5, 30, [[1500, 'mus'], [1825, 'ing']]], [-81.2, 26.8, [[1500, 'mus'], [1845, 'ing']]], [-91.5, 30.5, [[1500, 'mus'], [1725, 'fra'], [1870, 'ing']]],
[-98, 32, [[1500, 'cad'], [1740, 'uto'], [1860, 'ing']]], [-94, 32, [[1500, 'cad'], [1835, 'ing']]], [-98.5, 38.5, [[1500, 'cad'], [1862, 'ing']]], [-98, 28.5, [[1500, 'cad'], [1750, 'esp'], [1860, 'ing']]], [-103, 28, [[1500, 'uto'], [1720, 'esp']]], [-107, 28.5, [[1500, 'uto'], [1760, 'esp']]], [-111, 29.5, [[1500, 'uto'], [1800, 'esp']]], [-114.5, 29, [[1500, 'cos'], [1780, 'esp']]], [-106, 35.8, [[1500, 'uto'], [1720, 'esp'], [1930, 'ing']]],
[-117, 39.5, [[1500, 'uto'], [1866, 'ing']]], [-112, 40.5, [[1500, 'uto'], [1855, 'ing']]], [-110, 43, [[1500, 'uto'], [1872, 'ing']]], [-116, 43.5, [[1500, 'uto'], [1868, 'ing']]], [-117, 35, [[1500, 'uto'], [1860, 'ing']]], [-121, 37.5, [[1500, 'cos'], [1850, 'ing']]], [-122.5, 40.5, [[1500, 'cos'], [1855, 'ing']]], [-122, 45, [[1500, 'cos'], [1852, 'ing']]], [-119, 47.5, [[1500, 'cos'], [1865, 'ing']]], [-122.5, 50.5, [[1500, 'cos'], [1880, 'ing']]], [-127.5, 53, [[1500, 'cos'], [1910, 'ing']]], [-134, 57.5, [[1500, 'cos'], [1915, 'ing']]]
] } },
scenes: [
{ short: 'Ciudades de tierra', title: 'Una ciudad como Londres junto al Misisipi', towns: ['poverty', 'hopewell', 'cahokia', 'chaco', 'mesa', 'moundville', 'hohokam'],
polities: { 'Puebloans - Chaco Regional System': ['Pueblos de Chaco', '#c9502a', []] },
areas: [{ label: 'red Hopewell', color: '#5f8f4a', grow: 100, names: [[-80.3, 41.7, -50, 480]], at: [[-83, 39.5, 330, -180, 470], [-89.5, 39.5, 300, -80, 450], [-85.5, 42, 250, 0, 430], [-94.5, 39, 230, 50, 430], [-85, 32.5, 260, 50, 430], [-90.5, 34, 230, 0, 430]] }, { label: 'cultura misisipiana', color: '#c79a2b', grow: 100, names: [[-83.5, 36.6, 1080, 1600]], at: [[-90, 38.5, 300, 950, 1380], [-90, 35, 330, 1020, 1600], [-87.6, 33, 280, 1080, 1600], [-84.8, 34.2, 260, 1080, 1600], [-94.5, 35.2, 220, 1100, 1500], [-91, 31.6, 220, 1150, 1650], [-82.5, 35.3, 200, 1150, 1600], [-88, 37.8, 230, 1050, 1450]] }, { label: 'pueblos del suroeste', color: '#b0453a', grow: 90, names: [[-113.6, 37.6, 900, 1450]], at: [[-108, 36.3, 230, 800, 1290], [-109.5, 37.3, 180, 850, 1290], [-111.8, 33.3, 200, 600, 1440], [-106.2, 35.6, 160, 1150], [-108.2, 33, 160, 900, 1400]] }],
moves: [
{ path: [[-87.5, 47.3, -50], [-87, 43.5, 0], [-83.2, 39.6, 60]], label: 'cobre', color: OCRE, icon: 'plata', flow: true, rough: true, until: 460 },
{ path: [[-83, 27.5, -50], [-84.5, 33, 0], [-83.2, 39, 60]], label: 'conchas', color: AZUL, icon: 'plata', flow: true, rough: true, until: 460 },
{ path: [[-108.4, 37.1, 1277], [-107.3, 36.4, 1283], [-106.2, 35.7, 1290]], label: 'huyen de la sequía', color: NEGRO, icon: 'gente', width: 5, rough: true, until: 1480 }
],
key: [['area', '#5f8f4a', 'Hopewell'], ['area', '#c79a2b', 'misisipianos'], ['area', '#b0453a', 'pueblos del suroeste'], ['flow', OCRE, 'comercio']],
sure: 'Los montículos y los edificios de piedra siguen en pie y están datados. Cahokia tuvo entre 10.000 y 20.000 vecinos hacia 1100, según la mayoría de estimaciones, más o menos como Londres. Las zonas son culturas parecidas, no reinos.',
sources: ['Cahokia', 'Hopewell tradition', 'Poverty Point', 'Ancestral Puebloans', 'Chaco Culture National Historical Park', 'Mississippian culture'],
beats: [
{ from: -150, to: 420, seconds: 12, box: ESTE, text: 'Desde hace más de tres mil años se levantan aquí montes artificiales de tierra. Los Hopewell entierran a los suyos con cobre de los Grandes Lagos y conchas de Florida, a miles de kilómetros.' },
{ from: 850, to: 1190, seconds: 14, box: [-120, 26, -76, 46], text: 'Llega el maíz desde México y nacen ciudades. Cahokia tiene una pirámide de tierra con la base mayor que la de Keops. En el desierto, Chaco levanta edificios de cientos de habitaciones alineados con el sol y la luna.' },
{ from: 1200, to: 1480, seconds: 12, text: 'Sequías, inundaciones y conflictos los vacían. Pero su gente sigue: los hopi y los demás pueblos de hoy son sus descendientes, y algunos viven en las mismas casas desde hace casi mil años.' }
] },

{ short: 'El Ártico', title: 'Dos mundos que se tocaron en Groenlandia', world: true, towns: ['anse', 'brattahlid', 'islandia', 'barrow', 'thule'],
areas: [{ label: 'dorset', color: '#8a94a0', grow: 90, names: [[-84, 63.2, 700, 1230]], at: [[-105, 70, 420, 500, 1280], [-90, 70, 450, 500, 1290], [-78, 71, 420, 500, 1290], [-72, 66, 420, 500, 1330], [-74, 60.5, 350, 500, 1400], [-62, 57, 300, 500, 1300], [-69, 77.5, 300, 700, 1280], [-84, 65, 330, 500, 1330]] }, { label: 'inuit (cultura thule)', color: '#4f8fc0', grow: 70, names: [[-158, 73, 950], [-101, 72.9, 1290]], at: [[-157, 70.5, 450, 850], [-164, 66, 450, 700], [-140, 69.5, 330, 1020], [-124, 69.8, 380, 1130], [-108, 69.5, 420, 1200], [-93, 70, 430, 1220], [-80, 72, 420, 1230], [-70, 77.5, 380, 1240], [-54, 72, 380, 1290], [-52, 66, 330, 1340], [-46, 61, 260, 1420], [-72, 65.5, 420, 1280], [-75, 60.5, 330, 1370], [-61.5, 57, 300, 1420], [-90, 62.5, 380, 1260]] }],
moves: [
{ path: [[-22, 64.3, 984], [-34, 64, 985], [-42.5, 59.8, 985.6], [-45.5, 60.8, 986]], label: 'Erik el Rojo', color: ROJO, icon: 'barco', until: 1190 },
{ path: [[-46, 60.6, 999], [-55, 65, 1000], [-62, 61, 1000.6], [-55.4, 51.8, 1001.5]], label: 'Leif Erikson', color: ROJO, icon: 'barco', until: 1190 },
{ path: [[-156, 71.4, 1050], [-128, 70.5, 1120], [-110, 74.2, 1170], [-92, 74.4, 1200], [-72, 77.5, 1230], [-56, 73, 1290], [-51, 65, 1360]], label: 'inuit, con trineos y barcos de piel', color: '#1f4f78', icon: 'gente', width: 6, rough: true }
],
events: [{ year: 1021, at: [-55.53, 51.6], text: 'madera cortada en 1021', kind: 'lugar', until: 1200, pulse: 20 }, { year: 1408.7, at: [-45.5, 60.9], text: 'última noticia vikinga, 1408', kind: 'lugar', pulse: 20 }],
key: [['area', '#8a94a0', 'dorset'], ['area', '#4f8fc0', 'inuit'], ['line', ROJO, 'vikingos']],
sure: 'La fecha de 1021 sale de los anillos de la madera y es exacta. La migración inuit está bien probada, aunque el siglo de llegada a cada isla es aproximado. Por qué desaparecieron los vikingos de Groenlandia no se sabe del todo.',
sources: ['Thule people', 'Dorset culture', "L'Anse aux Meadows", 'Norse colonization of North America', 'Inuit'],
beats: [
{ from: 900, to: 1150, seconds: 14, box: [-116, 52, -12, 74], text: 'Los vikingos llegan a América cinco siglos antes que Colón. Se quedan poco: quienes ya vivían allí los echan. A la vez, desde Alaska sale otro pueblo que caza ballenas.' },
{ from: 1160, to: 1480, seconds: 14, box: [-172, 48, -12, 74], text: 'Los inuit cruzan todo el Ártico y sustituyen a los dorset. Con el frío del siglo XV mueren las vacas de los vikingos y sus granjas se vacían. Los inuit, con kayak y ropa de piel, siguen allí hoy.' }
] },

{ short: 'Trescientas lenguas', title: 'El mapa que borró el inglés', field: 'lenguas', towns: ['quebec', 'ny', 'jamestown', 'santafe', 'orleans', 'sf', 'chicago', 'navajo', 'iqaluit', 'winnipeg', 'agustin', 'la'],
moves: [],
key: [['area', '#5f8f4a', 'algonquinas'], ['area', '#3f8f8a', 'atabascas'], ['area', '#b0453a', 'siux'], ['area', '#8e6f9f', 'inglés'], ['area', ESPANA, 'español'], ['area', FRANCIA, 'francés']],
sure: 'Las familias de lenguas son las que reconocen los lingüistas, pero había más de trescientas lenguas y aquí se juntan en grupos. Las fechas de cambio de cada zona son aproximadas y mías.',
sources: ['Indigenous languages of the Americas', 'Algonquian languages', 'Athabaskan languages', 'Siouan languages', 'Navajo language', 'Inuit languages'],
beats: [
{ from: 1500, to: 1600, seconds: 12, box: TODO, text: 'Esto se hablaba en 1500. Los navajos del desierto son parientes de los pueblos de Alaska: bajaron desde allí poco antes. Entre dos valles de California podía haber más distancia que entre el español y el ruso.' },
{ from: 1610, to: 1820, seconds: 13, text: 'El inglés avanza desde la costa. El francés se queda en Quebec y el español en el sur. Casi la mitad de los estados llevan nombres indígenas: Dakota, Massachusetts, Ohio, Alabama.' },
{ from: 1825, to: 1960, seconds: 14, text: 'En un siglo cambia casi todo el mapa. Los colores que resisten son los del norte frío y el desierto navajo, donde todavía hablan su lengua unas 170.000 personas.' }
] },

{ short: 'Pieles y epidemias', title: 'Aliados, enemigos y castores', towns: ['quebec', 'montreal', 'ny', 'jamestown', 'plymouth', 'boston', 'orleans', 'santafe', 'agustin', 'onondaga', 'detroit', 'sanluis'],
polities: { 'Haudenosaunee': ['Haudenosaunee (iroqueses)', IROQ, []], 'New France': ['Nueva Francia', FRANCIA, []], 'English Colonial Empire': ['Colonias inglesas', INGLES, []], 'British Colonial Empire': ['Colonias británicas', INGLES, []], 'New Netherland': ['Holanda', '#d08a2a', []], 'Spanish Empire': ['Imperio español', ESPANA, []], 'First French colonial empire': ['Francia', FRANCIA, []], 'United States of America': ['Estados Unidos', EEUU, []] },
areas: [{ label: 'epidemias', color: '#2b2326', grow: 12, names: [[-88.5, 31, 1542, 1600], [-67.7, 42.6, 1618, 1650]], at: [[-84, 32.5, 330, 1540, 1590], [-89, 34, 330, 1542, 1595], [-106, 35, 260, 1600, 1650], [-70.5, 42.8, 260, 1616, 1645], [-76.5, 43.2, 260, 1634, 1660], [-80.5, 44.2, 240, 1636, 1660]] }],
moves: [
{ path: [[-82.4, 27.8, 1539.4], [-83.5, 32, 1540.3], [-87, 33, 1540.8], [-90.4, 34.8, 1541.4], [-94, 35, 1541.8], [-91.5, 31.5, 1542.4]], label: 'Hernando de Soto', color: ESPANA, icon: 'ejercito', until: 1590 },
{ path: [[-93, 47, 1640], [-84.5, 46.3, 1650], [-78, 46, 1660], [-73.6, 45.6, 1665], [-70, 47.5, 1670]], label: 'pieles de castor', color: OCRE, icon: 'plata', flow: true, width: 5, until: 1763 },
{ path: [[-58, 45, 1607], [-66, 41.5, 1620], [-70.5, 42, 1630]], label: 'colonos ingleses', color: '#8a2f40', icon: 'barco', flow: true, width: 5, until: 1775 },
{ path: [[-66, 30, 1650], [-72, 34, 1670], [-76.3, 36.8, 1690]], label: 'esclavos africanos', color: NEGRO, icon: 'gente', flow: true, width: 5, until: 1808 }
],
events: [{ year: 1680.6, at: [-105.94, 35.9], text: 'los pueblo expulsan a los españoles, 1680', kind: 'batalla', until: 1720, pulse: 5 }, { year: 1759.7, at: [-71.2, 46.81], text: 'cae Quebec, 1759', kind: 'batalla', until: 1782, pulse: 3 }],
key: [['area', IROQ, 'confederación iroquesa'], ['area', FRANCIA, 'Francia'], ['area', INGLES, 'Inglaterra'], ['area', ESPANA, 'España'], ['flow', OCRE, 'comercio de pieles'], ['area', '#2b2326', 'epidemias documentadas']],
sure: 'Las fechas europeas son firmes. En los mapas de la época, Francia y España reclamaban regiones enormes donde mandaban pueblos indígenas. De las epidemias solo se marcan algunas conocidas; hubo muchas más.',
sources: ['Iroquois', 'North American fur trade', 'Beaver Wars', 'Hernando de Soto', 'Pueblo Revolt', 'French and Indian War', 'Plymouth Colony'],
beats: [
{ from: 1535, to: 1625, seconds: 14, box: ESTE, text: 'Las enfermedades llegan antes que los colonos. Cuando desembarcan los peregrinos en 1620 encuentran campos ya cultivados y aldeas vacías: una epidemia había matado a casi todos tres años antes.' },
{ from: 1635, to: 1700, seconds: 14, text: 'Europa quiere sombreros de castor. Cinco naciones iroquesas, unidas por una constitución recitada de memoria, juegan con franceses e ingleses y vencen a sus vecinos. En ellas las mujeres eligen y destituyen a los jefes.' },
{ from: 1701, to: 1783, seconds: 12, box: [-112, 24, -56, 53], text: 'Francia pierde Canadá, y luego las colonias inglesas se independizan. «Todos los hombres son creados iguales», escriben, y dejan fuera a los esclavos y a los «salvajes».' }
] },

{ short: 'El caballo', title: 'Los imperios de las praderas', towns: ['santafe', 'sanantonio', 'sanluis', 'orleans', 'winnipeg', 'chicago', 'sf'],
polities: { 'Spanish Empire': ['Imperio español', ESPANA, []], 'Federated Republic of Mexico': ['México', MEXICO, []], 'Centralist Republic of Mexico': ['México', MEXICO, []], 'First Mexican Empire': ['México', MEXICO, []], 'Republic of Texas': ['Texas', '#9fb0c8', []], 'United States of America': ['Estados Unidos', EEUU, []] },
areas: [{ label: 'Comanchería', color: '#c9502a', grow: 25, names: [[-100.7, 33.6, 1735, 1874]], at: [[-103.5, 37.5, 260, 1712, 1840], [-101.5, 35, 330, 1725, 1874], [-99.5, 33, 300, 1745, 1868], [-100, 31, 230, 1755, 1858]] }, { label: 'lakotas', color: '#7d62b0', grow: 25, names: [[-102.6, 45.2, 1785, 1877]], at: [[-96, 45, 230, 1700, 1800], [-99.5, 44.5, 260, 1745, 1868], [-102.5, 44.3, 300, 1772, 1878], [-105.5, 44.8, 260, 1820, 1877], [-102, 47, 230, 1790, 1877]] }],
moves: [
{ path: [[-106, 35.7, 1680.7], [-107, 38.5, 1692], [-110, 42, 1705], [-113, 47.5, 1725], [-109, 51, 1740]], label: 'el caballo, hacia el norte', color: OCRE, icon: 'gente', width: 6, rough: true, until: 1790 },
{ path: [[-105, 36.5, 1682], [-101, 37.5, 1705], [-99.5, 42, 1735], [-100.5, 46, 1755]], label: '', color: OCRE, icon: 'gente', width: 6, rough: true, until: 1790 },
{ path: [[-101, 32.5, 1780], [-102.5, 29.5, 1800], [-104.5, 25.5, 1830]], label: 'incursiones comanches', color: ROJO, icon: 'ejercito', rough: true, until: 1850 }
],
key: [['line', OCRE, 'llegada del caballo'], ['area', '#c9502a', 'comanches'], ['area', '#7d62b0', 'lakotas'], ['line', ROJO, 'incursiones en México']],
sure: 'El caballo se extendió desde los asentamientos españoles de Nuevo México, sobre todo tras la rebelión de 1680, aunque estudios recientes muestran que algunos pueblos lo tenían antes. Las zonas de comanches y lakotas son de control, no fronteras.',
sources: ['Comanche', 'Comancheria', 'Lakota people', 'Plains Indians', 'Horse culture of the Plains'],
beats: [
{ from: 1675, to: 1760, seconds: 14, box: LLANOS, text: 'Los españoles traen el caballo, que se había extinguido aquí hacía diez mil años. Los pueblos de las praderas lo hacen suyo en dos generaciones. El indio a caballo de las películas nace entonces, no antes.' },
{ from: 1770, to: 1848, seconds: 14, box: [-119, 23.5, -84, 49.5], text: 'Los comanches mandan más que México y que España en medio Texas, y les cobran tributo. Sus ataques dejan el norte de México tan débil que en 1846 el ejército de Estados Unidos lo cruza casi sin oposición.' }
] },

{ short: 'Hacia el oeste', title: 'Un país que crece y otros que desaparecen', towns: ['ny', 'washington', 'orleans', 'sanluis', 'chicago', 'sf', 'atlanta', 'tahlequah', 'santafe', 'pine', 'montreal', 'winnipeg', 'boston', 'la', 'toronto'],
polities: { 'United States of America': ['Estados Unidos', EEUU, []], 'Confederate States of America': ['Confederación', '#b0453a', []], 'Spanish Empire': ['Imperio español', ESPANA, []], 'French Louisiana': ['Luisiana francesa', FRANCIA, []], 'Federated Republic of Mexico': ['México', MEXICO, []], 'Centralist Republic of Mexico': ['México', MEXICO, []], 'First Mexican Empire': ['México', MEXICO, []], 'Second Federal Republic of Mexico': ['México', MEXICO, []], 'Second Mexican Empire': ['México', MEXICO, []], 'Mexico': ['México', MEXICO, []], 'Republic of Texas': ['Texas', '#9fb0c8', []], 'British Colonial Empire': ['Canadá británico', INGLES, []], 'Russian Empire': ['Alaska rusa', RUSIA, []] },
moves: [
{ path: [[-84.5, 34.8, 1838.4], [-87, 36.2, 1838.8], [-89.5, 37.2, 1839], [-92.5, 37, 1839.1], [-95, 35.9, 1839.2]], label: 'Sendero de Lágrimas', color: NEGRO, icon: 'gente', width: 6, until: 1859 },
{ path: [[-88.8, 33, 1831.8], [-91.2, 34, 1832], [-95, 34.6, 1832.3]], label: '', color: NEGRO, icon: 'gente', width: 5, until: 1859 },
{ path: [[-94.5, 39.1, 1843], [-104.5, 42.2, 1846], [-112, 42.6, 1848], [-120, 45.5, 1850]], label: 'caravanas', color: OCRE, icon: 'gente', flow: true, width: 5, until: 1880 },
{ path: [[-112, 42.3, 1849], [-117, 41, 1850], [-121.3, 38.6, 1852]], label: 'oro', color: OCRE, icon: 'plata', flow: true, width: 5, until: 1870 },
{ path: [[-95.9, 41.3, 1865.5], [-105, 41.1, 1867.5], [-112.5, 41.6, 1869.35]], label: 'ferrocarril', color: '#7a3b16', icon: 'gente', width: 4 },
{ path: [[-121.5, 38.6, 1865.5], [-117, 40.9, 1868], [-112.6, 41.6, 1869.35]], label: '', color: '#7a3b16', icon: 'gente', width: 4 }
],
events: [{ year: 1863.5, at: [-77.23, 39.83], text: 'Gettysburg, 1863', kind: 'batalla', until: 1874, pulse: 2 }, { year: 1876.48, at: [-107.43, 45.57], text: 'Little Bighorn, 1876', kind: 'batalla', until: 1892, pulse: 2 }, { year: 1890.99, at: [-102.36, 43.14], text: 'Wounded Knee, 1890', kind: 'batalla', until: 1905, pulse: 2 }, { year: 1885.3, at: [-106, 52.2], text: 'rebelión métis, 1885', kind: 'batalla', until: 1900, pulse: 2 }],
key: [['area', EEUU, 'Estados Unidos'], ['area', '#b0453a', 'Confederación esclavista'], ['line', NEGRO, 'expulsión de los pueblos del sureste'], ['flow', OCRE, 'colonos']],
sure: 'Las fronteras son las que decían los tratados entre Estados. Dentro de ellas, el oeste fue tierra indígena de hecho hasta 1870 o 1880. De unos 60.000 expulsados del sureste murieron entre 13.000 y 17.000.',
sources: ['Trail of Tears', 'Louisiana Purchase', 'California gold rush', 'American Civil War', 'Battle of the Little Bighorn', 'Wounded Knee Massacre', 'Bison hunting'],
beats: [
{ from: 1800, to: 1842, seconds: 14, box: [-126, 23, -64, 50], text: 'Compra Luisiana a Napoleón y dobla su tamaño. Los cheroquis tienen alfabeto, periódico y constitución, y ganan su pleito en el Tribunal Supremo. Los expulsan igual, para plantar algodón con esclavos.' },
{ from: 1845, to: 1866, seconds: 14, text: 'Le quita a México la mitad del país y aparece oro en California, donde en veinte años se mata a miles de indígenas. Después el norte y el sur se destrozan por la esclavitud: más de 600.000 muertos.' },
{ from: 1867, to: 1898, seconds: 13, box: [-140, 24, -64, 56], text: 'Para vencer a los pueblos de las praderas se mata a los bisontes: de decenas de millones a unos cientos. Los últimos libres acaban en reservas.' }
] },

{ short: 'Hoy', title: 'Lo que se calló y lo que vuelve', towns: ['ny', 'washington', 'chicago', 'detroit', 'atlanta', 'orleans', 'la', 'sf', 'navajo', 'pine', 'tahlequah', 'iqaluit', 'quebec', 'toronto', 'winnipeg', 'santafe', 'juneau', 'montreal'],
polities: { 'United States of America': ['Estados Unidos', EEUU, []], 'Canada': ['Canadá', INGLES, []], 'British Colonial Empire': ['Canadá', INGLES, []], 'Mexico': ['México', MEXICO, []] },
areas: [{ label: 'Nunavut', color: '#4f8fc0', grow: 2, names: [[-93, 67.5, 1999]], at: [[-95, 65, 480, 1999.2], [-85, 70, 480, 1999.2], [-72, 67, 480, 1999.2], [-108, 69, 330, 1999.2]] }, { label: 'Nación Navajo', color: '#c79a2b', grow: 5, names: [], at: [[-109.8, 36.2, 170, 1905]] }],
moves: [
{ path: [[-89.5, 32.5, 1916], [-89.5, 37, 1922], [-87.7, 41.5, 1930]], label: 'seis millones de afroamericanos', color: NEGRO, icon: 'gente', flow: true, width: 7, until: 1971 },
{ path: [[-83, 33, 1916], [-79, 37, 1922], [-74.3, 40.5, 1930]], label: '', color: NEGRO, icon: 'gente', flow: true, width: 6, until: 1971 },
{ path: [[-94, 32, 1940], [-106, 32.5, 1945], [-117.8, 34, 1950]], label: '', color: NEGRO, icon: 'gente', flow: true, width: 5, until: 1971 },
{ path: [[-103, 24.5, 1965], [-107, 30, 1980], [-117.5, 33.8, 1990]], label: 'México y Centroamérica', color: MEXICO, icon: 'gente', flow: true, width: 6 },
{ path: [[-100, 24.5, 1965], [-98.5, 29, 1980], [-96, 32.5, 1990]], label: '', color: MEXICO, icon: 'gente', flow: true, width: 6 }
],
events: [{ year: 1955.9, at: [-86.3, 32.4], text: 'Rosa Parks, 1955', kind: 'lugar', until: 1985, pulse: 4 }, { year: 1996, at: [-106, 50.6], text: 'cierran los últimos internados indígenas', kind: 'lugar', pulse: 5 }, { year: 2016.6, at: [-100.6, 46.4], text: 'Standing Rock, 2016', kind: 'lugar', pulse: 3 }],
key: [['flow', NEGRO, 'gran migración afroamericana'], ['flow', MEXICO, 'migración latina'], ['area', '#4f8fc0', 'Nunavut, gobierno inuit']],
sure: 'Cifras y fechas son oficiales. En los internados de Canadá hubo unos 150.000 niños y se han documentado más de 4.000 muertes. La comisión de la verdad lo llamó genocidio cultural.',
sources: ['Great Migration (African American)', 'Canadian Indian residential school system', 'Nunavut', 'Civil rights movement', 'Dakota Access Pipeline protests', 'Hispanic and Latino Americans', 'Jazz'],
beats: [
{ from: 1912, to: 1969, seconds: 14, box: [-126, 23, -64, 50], text: 'Seis millones de negros huyen del sur segregado hacia las fábricas del norte. Con ellos viajan el blues y el jazz, y de ahí sale casi toda la música popular del mundo. En los sesenta conquistan el voto en la calle.' },
{ from: 1972, to: 2000, seconds: 13, box: TODO, text: 'Durante un siglo se quitó a los niños indígenas de sus casas para «matar al indio». Las tribus recuperan tribunales y escuelas, y los inuit, su propio territorio: Nunavut, «nuestra tierra».' },
{ from: 2001, to: 2023, seconds: 13, text: 'El español vuelve por donde había salido: más de 40 millones lo hablan en casa en Estados Unidos. Y casi diez millones de personas se declararon indígenas en el censo de 2020, solas o con otra raza.' }
] }
] };
})();
