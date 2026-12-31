/* The British Crown and its empire. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var ING = '#d0607a', ESC = '#5a8fc0', IRL = '#5fa06a', FRA = '#5a78c8', ESP = '#d9a520', NOR = '#8a94a0', HOL = '#e08a2e', USA = '#4a9aa8', MOG = '#7a9a5a', POR = '#4f9a55';
var ISLAS = [-13, 47.5, 9, 60], MUNDO = [-130, -45, 155, 66], ATL = [-100, -5, 20, 60];
function p(n, c) { return [n, c, []]; }
var B = { 'Kingdom of England': p('Inglaterra', ING), 'English Colonial Empire': p('Colonias inglesas', ING), 'Kingdom of Great Britain': p('Gran Bretaña', ING), 'United Kingdom': p('Reino Unido', ING), 'British Colonial Empire': p('Imperio británico', ING), 'British Empire': p('Imperio británico', ING), 'British East India Company': p('Compañía de las Indias', ING), 'British Raj': p('India británica', ING), 'British Africa': p('África británica', ING), 'British Gold Coast': p('', ING), 'British Cape Colony': p('El Cabo', ING), 'Kingdom of Sarawak': p('', ING), 'Canada': p('Canadá', '#dba0ae'), 'Commonwealth of Australia': p('Australia', '#dba0ae'), 'Kingdom of Scotland': p('Escocia', ESC), 'Commonwealth of England': p('Inglaterra sin rey', '#b88a5a'), 'British Overseas Territories': p('', ING) };
var O = { 'Kingdom of France': p('Francia', FRA), 'New France': p('Nueva Francia', FRA), 'First French colonial empire': p('Francia', FRA), 'French India': p('', FRA), 'First French Empire': p('Napoleón', FRA), 'Kingdom of Spain': p('España', ESP), 'Spanish Empire': p('España', ESP), 'Dutch Republic': p('Países Bajos', HOL), 'New Netherland': p('Nuevos Países Bajos', HOL), 'United States of America': p('Estados Unidos', USA), 'Mughal Empire': p('Imperio mogol', MOG), 'Maratha Empire': p('Marathas', '#c98a5a'), 'Qing Dynasty': p('China', '#c9b04a'), 'Portuguese Colonies': p('Portugal', POR), 'Portuguese Empire': p('Portugal', POR), 'Haudenosaunee': p('Iroqueses', '#8a9a6a') };
function todos(a, b) { var o = {}; [a, b || {}].forEach(function (x) { for (var k in x) o[k] = x[k]; }); return o; }
(window.RELATOS = window.RELATOS || {})['corona-britanica'] = {
title: 'La Corona británica y su imperio', maps: ['europa', 'oeste'], rivers: ['Thames', 'Seine', 'Loire', 'Rhine', 'Garonne', 'Shannon', 'Severn', 'Trent', 'Humber'],
lead: 'Una isla lluviosa al borde del mapa acabó mandando en una cuarta parte del mundo. Cortó la cabeza a un rey y conservó la monarquía. Siete mapas para entender por qué se habla inglés en todas partes.',
towns: [
[-0.12, 51.5, [[1050, 'Londres', 4], [1600, 'Londres', 5]], 'londres'], [0.49, 50.91, [[1060, 'Hastings', 2], [1200, '', 0]], 'hastings'], [1.1, 49.44, [[1000, 'Ruan', 3], [1500, '', 0]], 'ruan'], [-3.2, 55.95, [[1130, 'Edimburgo', 4]], 'edim'], [-6.26, 53.35, [[1000, 'Dublín', 4]], 'dublin'], [2.35, 48.86, [[1000, 'París', 5]], 'paris'], [-0.58, 44.84, [[1100, 'Burdeos', 3]], 'burdeos'], [1.08, 51.28, [[1000, 'Canterbury', 2], [1600, '', 0]], 'canter'], [-1.08, 53.96, [[1000, 'York', 3], [1700, '', 0]], 'york'], [-5.93, 54.6, [[1613, 'Belfast', 3]], 'belfast'], [1.85, 50.95, [[1347, 'Calais', 2], [1600, '', 0]], 'calais'], [1.9, 47.9, [[1400, 'Orleans', 2], [1500, '', 0]], 'orleans'], [-1.26, 51.75, [[1200, 'Oxford', 2]], 'oxford'], [-3.18, 51.48, [[1800, 'Cardiff', 3]], 'cardiff'], [-2.98, 53.41, [[1700, 'Liverpool', 4]], 'liverpool'],
[-76.78, 37.2, [[1607, 'Jamestown', 2], [1700, '', 0]], 'jamestown'], [-71.06, 42.36, [[1630, 'Boston', 3]], 'boston'], [-73.94, 40.7, [[1664, 'Nueva York', 4], [1850, 'Nueva York', 5]], 'ny'], [-59.6, 13.1, [[1630, 'Barbados', 2]], 'barbados'], [-76.8, 18, [[1655, 'Jamaica', 3]], 'jamaica'], [-71.2, 46.8, [[1608, 'Quebec', 3]], 'quebec'], [-75.16, 39.95, [[1682, 'Filadelfia', 3], [1850, '', 0]], 'filadelfia'], [-1.25, 5.1, [[1664, 'Cape Coast', 2], [1820, '', 0]], 'capecoast'],
[88.36, 22.57, [[1690, 'Calcuta', 5]], 'calcuta'], [80.28, 13.08, [[1640, 'Madrás', 3]], 'madras'], [72.85, 18.95, [[1668, 'Bombay', 4]], 'bombay'], [77.21, 28.6, [[1500, 'Delhi', 5]], 'delhi'], [103.85, 1.3, [[1819, 'Singapur', 3]], 'singapur'], [114.17, 22.3, [[1842, 'Hong Kong', 4]], 'hk'], [151.2, -33.86, [[1788, 'Sídney', 4]], 'sidney'], [18.42, -33.92, [[1652, 'El Cabo', 3]], 'cabo'], [113.26, 23.13, [[1700, 'Cantón', 4]], 'canton'], [32.3, 30.6, [[1869, 'Suez', 3]], 'suez'], [31.25, 30.05, [[1500, 'El Cairo', 4]], 'cairo'], [32.53, 15.6, [[1821, 'Jartum', 3]], 'jartum'], [3.4, 6.45, [[1861, 'Lagos', 4]], 'lagos'], [36.82, -1.29, [[1899, 'Nairobi', 4]], 'nairobi'], [-79.4, 43.65, [[1793, 'Toronto', 4]], 'toronto'], [74.35, 31.55, [[1500, 'Lahore', 4]], 'lahore'], [174.76, -36.85, [[1840, 'Auckland', 3]], 'auckland'], [-57.85, -51.7, [[1833, 'Malvinas', 2]], 'malvinas'], [28.05, -26.2, [[1886, 'Johannesburgo', 4]], 'joburg'], [35.22, 31.78, [[1500, 'Jerusalén', 3]], 'jeru'], [73.05, 33.7, [[1967, 'Islamabad', 3]], 'islamabad']
],
scenes: [
{ short: 'Reyes franceses', title: 'Trescientos años sin un rey que hablara inglés', towns: ['londres', 'hastings', 'ruan', 'paris', 'burdeos', 'canter', 'york', 'edim', 'dublin', 'calais', 'orleans', 'oxford'],
polities: { 'Kingdom of England': B['Kingdom of England'], 'Norman England': p('Inglaterra normanda', ING), 'Duchy of Normandy': p('Normandía', ING), 'Angevin Empire': p('Tierras de Enrique II', ING), 'Kingdom of France': O['Kingdom of France'], 'Kingdom of Scotland': B['Kingdom of Scotland'], 'Kingdom of Alba': p('Escocia', ESC), 'Duchy of Aquitaine': p('Aquitania', '#c98a9a'), 'County of Anjou': p('Anjou', '#c98a9a'), 'Duchy of Burgundy': p('Borgoña', '#a86a8a'), 'Kingdom of Gwynedd': p('Gales', '#7a9a5a'), 'Brythons': p('Galeses', '#7a9a5a') },
moves: [
{ path: [[0.1, 49.4, 1066.7], [0.45, 50.8, 1066.75], [-0.1, 51.4, 1066.95]], label: 'Guillermo', color: ROJO, icon: 'barco', width: 6, until: 1110 },
{ path: [[1.7, 50.2, 1346.6], [1.85, 50.9, 1347.5]], label: '', color: ROJO, icon: 'ejercito', until: 1400 }, { path: [[-0.5, 44.9, 1355], [0.4, 46.6, 1356.7]], label: 'el Príncipe Negro', color: ROJO, icon: 'ejercito', until: 1400 },
{ path: [[5.7, 48.4, 1429], [1.9, 47.9, 1429.35], [4, 49.2, 1429.55]], label: 'Juana de Arco', color: FRA, icon: 'ejercito', width: 6 }
],
events: [{ year: 1066.8, at: [0.49, 50.91], text: 'Hastings, 1066', kind: 'batalla', until: 1120, pulse: 6 }, { year: 1215.5, at: [-0.57, 51.44], text: 'Carta Magna, 1215', kind: 'lugar', until: 1300, pulse: 8 }, { year: 1346.7, at: [1.9, 50.2], text: 'Crécy, 1346', kind: 'batalla', until: 1390, pulse: 5 }, { year: 1415.8, at: [2.13, 50.46], text: 'Azincourt, 1415', kind: 'batalla', until: 1450, pulse: 4 }],
key: [['area', ING, 'reyes de Inglaterra'], ['area', FRA, 'rey de Francia'], ['area', ESC, 'Escocia'], ['line', ROJO, 'ejércitos ingleses'], ['line', FRA, 'Juana de Arco']],
sure: 'Hechos y fechas seguros. Los reyes ingleses tenían las tierras francesas como vasallos del rey de Francia, algo que un mapa de colores no puede enseñar bien.',
sources: ['Norman Conquest', 'Angevin Empire', 'Magna Carta', 'Hundred Years\u2019 War', 'Joan of Arc', 'Middle English', 'Geoffrey Chaucer'],
beats: [
{ from: 1062, to: 1230, seconds: 14, box: [-11, 42.5, 10, 58.5], text: 'Unos nietos de vikingos que hablan francés conquistan Inglaterra. Durante tres siglos el rey habla una lengua y el campesino otra. Por eso el animal es «cow» y en la mesa es «beef». En 1215 los nobles obligan al rey a firmar que él también cumple la ley.' },
{ from: 1330, to: 1455, seconds: 14, text: 'Reclaman el trono de Francia y pelean más de cien años. Una campesina de diecisiete años da la vuelta a la guerra, y la queman. Al perder el continente, Inglaterra se descubre isla, y se mira al mar.' }
] },

{ short: 'La isla rebelde', title: 'Cortarle la cabeza a un rey', towns: ['londres', 'edim', 'dublin', 'belfast', 'paris', 'oxford', 'york', 'calais'],
polities: todos(B, { 'Kingdom of France': O['Kingdom of France'], 'Spanish Empire': O['Spanish Empire'], 'Kingdom of Spain': O['Kingdom of Spain'], 'Dutch Republic': O['Dutch Republic'] }),
moves: [
{ path: [[-7, 47.8, 1588.55], [-2, 49.9, 1588.58], [1.6, 51, 1588.6], [3, 54, 1588.65], [0, 58.5, 1588.7]], label: 'la Armada española', color: '#a37a10', icon: 'barco', width: 5, until: 1603 },
{ path: [[-4.5, 55.6, 1609], [-6.6, 54.8, 1613]], label: 'colonos al Ulster', color: ESC, icon: 'gente', flow: true, width: 5, until: 1665 },
{ path: [[-3.5, 51.5, 1649.6], [-6.2, 53.2, 1649.65], [-6.35, 53.7, 1649.7], [-8.4, 52.3, 1650.2]], label: 'Cromwell en Irlanda', color: ROJO, icon: 'ejercito', width: 5, until: 1672 },
{ path: [[4.2, 52, 1688.85], [1, 50.7, 1688.87], [-3.4, 50.4, 1688.9], [-0.3, 51.4, 1688.95]], label: 'Guillermo de Orange', color: '#b0601a', icon: 'barco', width: 5 }
],
events: [{ year: 1534.8, at: [-0.12, 51.5], text: 'Enrique VIII rompe con Roma, 1534', kind: 'lugar', until: 1562, pulse: 5 }, { year: 1649.1, at: [-0.12, 51.5], text: 'decapitan a Carlos I, 1649', kind: 'batalla', until: 1668, pulse: 4 }],
key: [['area', ING, 'Inglaterra'], ['area', ESC, 'Escocia'], ['line', ROJO, 'Cromwell'], ['flow', ESC, 'colonos protestantes'], ['line', '#b0601a', 'Guillermo de Orange']],
sure: 'Hechos y fechas seguros. Los muertos de la guerra de Cromwell en Irlanda se calculan entre un quinto y un tercio de la población, según el autor.',
sources: ['English Reformation', 'Elizabeth I', 'William Shakespeare', 'Plantation of Ulster', 'English Civil War', 'Oliver Cromwell', 'Glorious Revolution', 'Bill of Rights 1689', 'Acts of Union 1707'],
beats: [
{ from: 1525, to: 1605, seconds: 14, box: ISLAS, text: 'Enrique VIII quiere divorciarse y el papa dice que no. Así que funda su propia Iglesia y se queda los monasterios. Con su hija Isabel, corsarios como Drake roban plata española y Shakespeare estrena Hamlet.' },
{ from: 1606, to: 1712, seconds: 15, text: 'Un rey quiere mandar sin Parlamento y acaba en el hacha. Vuelve la monarquía, pero con una condición: el rey reina y el Parlamento gobierna. En 1707 se une con Escocia. En Irlanda, la tierra pasa a manos protestantes: ahí empieza un conflicto de cuatro siglos.' }
] },

{ short: 'América', title: 'Tabaco, azúcar y té por la borda', world: true, towns: ['londres', 'jamestown', 'boston', 'ny', 'barbados', 'jamaica', 'quebec', 'filadelfia', 'capecoast', 'liverpool', 'paris', 'dublin'],
polities: todos(B, O),
moves: [
{ path: [[-1, 50.6, 1606.9], [-20, 30, 1607], [-60, 24, 1607.2], [-76, 37, 1607.4]], label: 'a Virginia', color: AZUL, icon: 'barco', width: 5, until: 1650 },
{ path: [[-4.2, 50.2, 1620.7], [-35, 47, 1620.8], [-70, 42, 1620.9]], label: 'los puritanos', color: AZUL, icon: 'barco', width: 5, until: 1665 },
{ path: [[-1, 4.6, 1660], [-20, 8, 1666], [-59, 13, 1675], [-76.5, 17.5, 1680]], label: 'personas esclavizadas', color: NEGRO, icon: 'gente', flow: true, width: 7 },
{ path: [[-76, 19.5, 1685], [-60, 35, 1690], [-25, 48, 1695], [-4, 51, 1700]], label: 'azúcar y tabaco', color: OCRE, icon: 'plata', flow: true, width: 5 }
],
events: [{ year: 1759.7, at: [-71.2, 46.8], text: 'cae Quebec, 1759', kind: 'batalla', until: 1772, pulse: 3 }, { year: 1773.95, at: [-71.06, 42.36], text: 'motín del té, 1773', kind: 'lugar', until: 1782, pulse: 2 }, { year: 1781.8, at: [-76.5, 37.24], text: 'Yorktown, 1781', kind: 'batalla', pulse: 2 }],
key: [['area', ING, 'Gran Bretaña'], ['area', FRA, 'Francia'], ['area', ESP, 'España'], ['line', AZUL, 'colonos'], ['flow', NEGRO, 'esclavitud'], ['flow', OCRE, 'azúcar y tabaco']],
sure: 'Hechos documentados. Los barcos británicos llevaron a más de tres millones de africanos. El interior pintado de colores seguía siendo tierra de naciones indígenas.',
sources: ['Jamestown, Virginia', 'Mayflower', 'Royal African Company', 'British America', 'Seven Years\u2019 War', 'Boston Tea Party', 'American Revolutionary War'],
beats: [
{ from: 1604, to: 1700, seconds: 14, box: ATL, text: 'Llegan tarde y se quedan con lo que España no quiso. Unos buscan oro y encuentran tabaco. Otros huyen por su fe y persiguen a quien no la comparte. El dinero de verdad está en Barbados y Jamaica, en el azúcar.' },
{ from: 1735, to: 1784, seconds: 14, text: 'Le ganan a Francia todo el Canadá, pero la guerra cuesta una fortuna. Suben los impuestos a los colonos, que no votan en Londres. Tiran el té al mar y crean su propio país. Parecía el final del imperio, y era el principio de otro.' }
] },

{ short: 'La India', title: 'Una empresa que conquistó un país', world: true, towns: ['londres', 'calcuta', 'madras', 'bombay', 'delhi', 'lahore', 'canton', 'hk', 'singapur', 'cabo', 'liverpool'],
polities: todos(B, todos(O, { 'Sikh Empire': p('Sijs', '#a86a8a'), 'Durrani Empire': p('Afganos', '#8a9a8a'), 'Hyderabad State': p('Hyderabad', '#dba0ae'), 'Konbaung Dynasty': p('Birmania', '#8ab0a0') })),
moves: [
{ path: [[80.4, 13.2, 1756.9], [85, 17.5, 1757], [88.3, 22.4, 1757.2], [88.2, 23.8, 1757.5]], label: 'Clive', color: ROJO, icon: 'ejercito', width: 6, until: 1785 },
{ path: [[88.3, 22.6, 1798], [82, 25.5, 1800], [77.3, 28.5, 1803.7]], label: '', color: ROJO, icon: 'ejercito', width: 5, until: 1830 },
{ path: [[88.5, 21, 1800], [97, 6, 1808], [106, 6, 1816], [113.6, 22, 1825]], label: 'opio', color: MORADO, icon: 'barco', flow: true, width: 6, until: 1862 },
{ path: [[114, 21.8, 1828], [107, 4, 1833], [80, 4, 1838], [55, -18, 1843], [33, -33, 1848]], label: 'té', color: VERDE, icon: 'barco', flow: true, width: 5 }
],
events: [{ year: 1757.5, at: [88.25, 23.8], text: 'Plassey, 1757', kind: 'batalla', until: 1780, pulse: 4 }, { year: 1770, at: [87, 25.2], text: 'hambruna de Bengala, 1770', kind: 'batalla', until: 1792, pulse: 4 }, { year: 1840.5, at: [113.6, 22.8], text: 'guerra del Opio, 1839', kind: 'batalla', until: 1857, pulse: 4 }, { year: 1857.4, at: [77.21, 28.6], text: 'gran rebelión, 1857', kind: 'batalla', pulse: 4 }],
key: [['area', ING, 'dominio británico'], ['area', MOG, 'imperio mogol'], ['line', ROJO, 'ejército de la Compañía'], ['flow', MORADO, 'opio'], ['flow', VERDE, 'té']],
sure: 'Fechas seguras. La hambruna de Bengala mató a millones, y las cifras varían. Muchos príncipes indios siguieron en su trono bajo control británico, y el mapa no siempre los distingue.',
sources: ['East India Company', 'Battle of Plassey', 'Great Bengal famine of 1770', 'First Opium War', 'Indian Rebellion of 1857', 'English Education Act 1835'],
beats: [
{ from: 1745, to: 1800, seconds: 14, box: [58, 3, 122, 38], text: 'La Compañía de las Indias tenía accionistas, oficinas y un ejército el doble de grande que el del rey. Clive compra a un general enemigo y se queda con Bengala, una de las regiones más ricas del mundo. Trece años después, allí mueren de hambre millones.' },
{ from: 1801, to: 1860, seconds: 14, text: 'Los ingleses se aficionan al té chino y China no quiere nada a cambio. Solución: venderle opio de la India, y cañones cuando lo prohíbe. En 1857 los soldados indios se rebelan. Desde entonces manda la reina, no la empresa.' }
] },

{ short: 'Victoria', title: 'El sol no se ponía, las hambrunas tampoco', world: true, towns: ['londres', 'dublin', 'delhi', 'calcuta', 'bombay', 'hk', 'singapur', 'sidney', 'auckland', 'cabo', 'joburg', 'suez', 'cairo', 'jartum', 'lagos', 'nairobi', 'toronto', 'jamaica', 'malvinas', 'ny'],
polities: todos(B, { 'United States of America': O['United States of America'], 'Qing Dynasty': O['Qing Dynasty'] }),
moves: [
{ path: [[-8, 53, 1846], [-30, 50, 1848], [-60, 44, 1850], [-73, 41, 1852]], label: 'irlandeses', color: VERDE, icon: 'gente', flow: true, width: 6 },
{ path: [[-4, 49.5, 1870], [-9.5, 37, 1871], [10, 37.8, 1872], [32.4, 31, 1873], [43, 12.5, 1874], [72, 18.5, 1876]], label: 'la ruta de Suez', color: NEGRO, icon: 'barco', flow: true, width: 5 },
{ path: [[80, 12, 1865], [60, -12, 1868], [40, -28, 1871], [-10, -12, 1876], [-57, 9, 1880]], label: 'jornaleros indios', color: OCRE, icon: 'gente', flow: true, width: 5 },
{ path: [[18.6, -33.8, 1890], [28, -26, 1895], [30, -18, 1897]], label: 'Cecil Rhodes', color: ROJO, icon: 'ejercito', width: 5 }
],
events: [{ year: 1834.6, at: [-59.6, 13.1], text: 'fin de la esclavitud, 1834', kind: 'lugar', until: 1855, pulse: 4 }, { year: 1877, at: [77, 14.5], text: 'hambruna, 1876-78', kind: 'batalla', until: 1895, pulse: 4 }, { year: 1900, at: [27, -28], text: 'guerra de los bóeres', kind: 'batalla', pulse: 3 }],
key: [['area', ING, 'imperio británico'], ['flow', VERDE, 'emigrantes irlandeses'], ['flow', OCRE, 'jornaleros indios'], ['flow', NEGRO, 'ruta de Suez']],
sure: 'Fechas y rutas conocidas. Las hambrunas de la India a finales del siglo XIX mataron al menos a 15 millones de personas: se discute cuánto fue la sequía y cuánto la política de seguir exportando grano.',
sources: ['Queen Victoria', 'Slavery Abolition Act 1833', 'Great Famine (Ireland)', 'Great Famine of 1876–1878', 'Indian indenture system', 'Cecil Rhodes', 'Second Boer War', 'Charles Darwin'],
beats: [
{ from: 1832, to: 1868, seconds: 14, box: [-112, -40, 160, 64], text: 'Inglaterra prohíbe la esclavitud e indemniza a los dueños, no a los esclavos. En Irlanda se pudre la patata y muere un millón de personas mientras salen barcos cargados de comida. Mientras tanto, Darwin da la vuelta al mundo y Dickens cuenta la miseria de Londres.' },
{ from: 1869, to: 1902, seconds: 15, text: 'Trenes, telégrafo, cricket y una reina en cada moneda. Se llevan a indios a cortar caña al Caribe y a construir vías en Kenia. Por eso hay templos hindúes en Trinidad y en Durban. En Sudáfrica levantan campos de concentración.' }
] },

{ short: 'La cima y la caída', title: 'Una cuarta parte del mundo, y se va en veinte años', world: true, towns: ['londres', 'dublin', 'delhi', 'lahore', 'calcuta', 'jeru', 'cairo', 'suez', 'singapur', 'lagos', 'nairobi', 'cabo', 'hk', 'sidney', 'toronto', 'joburg', 'islamabad'],
polities: todos(B, { 'Republic of India': p('India', MOG), 'Islamic Republic of Pakistan': p('Pakistán', '#5a9a7a'), 'Irish Free State': p('Irlanda', IRL) }),
moves: [
{ path: [[72.6, 23, 1930.2], [72.8, 21, 1930.27]], label: 'Gandhi, la marcha de la sal', color: OCRE, icon: 'gente', width: 5, until: 1944 },
{ path: [[74, 31.8, 1947.6], [76.8, 29, 1947.85]], label: 'quince millones cruzan la frontera', color: NEGRO, icon: 'gente', width: 6, until: 1958 },
{ path: [[76.5, 29.5, 1947.6], [73.8, 31, 1947.85]], label: '', color: NEGRO, icon: 'gente', width: 6, until: 1958 }
],
events: [{ year: 1916.3, at: [-6.26, 53.35], text: 'alzamiento de Pascua, 1916', kind: 'batalla', until: 1927, pulse: 2 }, { year: 1919.3, at: [74.88, 31.62], text: 'matanza de Amritsar, 1919', kind: 'batalla', until: 1929, pulse: 2 }, { year: 1940.6, at: [-0.12, 51.5], text: 'Londres resiste, 1940', kind: 'batalla', until: 1946, pulse: 2 }, { year: 1956.8, at: [32.3, 30.6], text: 'crisis de Suez, 1956', kind: 'batalla', until: 1968, pulse: 2 }, { year: 1957.2, at: [-1, 7.5], text: 'Ghana, 1957', kind: 'lugar', pulse: 2 }],
key: [['area', ING, 'imperio británico'], ['area', '#dba0ae', 'dominios con gobierno propio'], ['area', MOG, 'India'], ['area', '#5a9a7a', 'Pakistán'], ['line', NEGRO, 'refugiados de la partición']],
sure: 'Fechas exactas. En la partición de la India se calcula entre medio millón y dos millones de muertos. El conjunto de datos agrupa a veces varias colonias bajo un mismo nombre.',
sources: ['Easter Rising', 'Jallianwala Bagh massacre', 'Mahatma Gandhi', 'Salt March', 'Winston Churchill', 'Partition of India', 'Mandatory Palestine', 'Suez Crisis', 'Mau Mau rebellion'],
beats: [
{ from: 1914, to: 1946, seconds: 14, box: MUNDO, text: 'En 1920 manda en 35 millones de kilómetros cuadrados. Pero más de un millón de indios lucharon por el rey y al volver les disparan en Amritsar. Gandhi hace algo que un ejército no sabe combatir: desobedece sin levantar la mano.' },
{ from: 1947, to: 1968, seconds: 15, text: 'Tras vencer a Hitler, el país está arruinado. Un abogado que nunca había pisado la India la parte en dos en cinco semanas. Deja también Palestina, Chipre y Nigeria con cuentas pendientes. Muchas guerras de hoy siguen esas líneas.' }
] },

{ short: 'Lo que queda', title: 'El inglés, el fútbol y las fronteras', world: true, towns: ['londres', 'dublin', 'belfast', 'edim', 'delhi', 'bombay', 'hk', 'singapur', 'sidney', 'auckland', 'cabo', 'lagos', 'nairobi', 'toronto', 'ny', 'jamaica', 'malvinas', 'islamabad', 'jeru'],
polities: { 'United Kingdom': B['United Kingdom'], 'British Overseas Territories': B['British Overseas Territories'], 'British Empire': p('', ING) },
areas: [
{ label: 'el inglés, lengua materna', color: ING, grow: 4, names: [[-98, 42, 1972], [134, -29, 1972]], at: [[-78, 40, 700, 1965], [-90, 36, 800, 1965], [-105, 40, 800, 1965], [-119, 41, 600, 1965], [-85, 46, 600, 1965], [-105, 52, 800, 1965], [-122, 52, 500, 1965], [-64, 46, 300, 1965], [-7.8, 53, 220, 1965], [147, -31, 900, 1965], [130, -25, 900, 1965], [118, -29, 600, 1965], [174, -40, 500, 1965], [-77, 18, 130, 1965]] },
{ label: 'lengua oficial o de estudios', color: '#dba0ae', grow: 4, names: [[79, 17, 1972], [27, -12, 1972]], at: [[78, 22, 950, 1965], [70, 29, 550, 1965], [90, 24, 250, 1965], [80.7, 7.5, 180, 1965], [8, 9, 520, 1965], [-1, 7.8, 270, 1965], [-12, 8.5, 160, 1965], [37.5, 0.3, 430, 1965], [32.4, 1.3, 260, 1965], [35, -6.5, 450, 1965], [28, -14, 480, 1965], [30, -19, 330, 1965], [24.5, -23, 420, 1965], [25, -30, 620, 1965], [17, -22, 420, 1990], [103, 3, 280, 1965], [122, 13, 420, 1965], [145, -6.5, 350, 1965]] }
],
moves: [
{ path: [[-76, 18, 1968], [-45, 40, 1971], [-4, 51, 1974]], label: 'del Caribe', color: AZUL, icon: 'gente', flow: true, width: 5 },
{ path: [[73, 28, 1968], [45, 42, 1972], [2, 51.6, 1976]], label: 'de la India y Pakistán', color: AZUL, icon: 'gente', flow: true, width: 5 }
],
events: [{ year: 1972.1, at: [-7.32, 55], text: 'Domingo Sangriento, 1972', kind: 'batalla', until: 1986, pulse: 3 }, { year: 1982.4, at: [-59, -51.7], text: 'guerra de las Malvinas, 1982', kind: 'batalla', until: 1996, pulse: 3 }, { year: 1997.5, at: [114.17, 22.3], text: 'devuelve Hong Kong, 1997', kind: 'lugar', until: 2015, pulse: 3 }, { year: 2016.5, at: [-0.12, 51.5], text: 'Brexit, 2016', kind: 'lugar', pulse: 2 }],
key: [['area', ING, 'inglés como lengua materna'], ['area', '#dba0ae', 'inglés oficial o de estudios'], ['flow', AZUL, 'inmigración al Reino Unido']],
sure: 'Fechas exactas. Las zonas de lengua son aproximadas: en la India o Nigeria el inglés lo habla una minoría. El inglés mundial de hoy debe tanto a Estados Unidos como al imperio.',
sources: ['English language', 'Commonwealth of Nations', 'British Asians', 'Windrush scandal', 'The Troubles', 'Falklands War', 'Handover of Hong Kong', 'Brexit'],
beats: [
{ from: 1969, to: 1998, seconds: 14, box: MUNDO, text: '«Estamos aquí porque vosotros estuvisteis allí», dicen los inmigrantes de Jamaica y Pakistán. Cambian Londres para siempre. El plato nacional pasa a ser un curry. En Irlanda del Norte, la vieja plantación de colonos acaba en treinta años de atentados.' },
{ from: 2000, to: 2024, seconds: 15, text: 'Quince países tienen todavía al mismo rey. Quedan el inglés, los parlamentos, el fútbol y los ferrocarriles, y también Cachemira, Palestina y muchas fronteras rectas. En los museos de Londres sigue lo que se llevaron, y sus dueños lo piden.' }
] }
] };
})();
