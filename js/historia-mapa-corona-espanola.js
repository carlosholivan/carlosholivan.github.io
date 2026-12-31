/* The Spanish Crown and its empire, 1469-1975. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var CAS = '#d9a520', ARA = '#d0743a', ESP = '#d9a520', POR = '#4f9a55', FRA = '#5a78c8', ING = '#d0708a', TUR = '#5fa06a', IMP = '#b8a07a', HOL = '#e08a2e', USA = '#4a9aa8';
var EUROPA = [-12, 34, 32, 57], MUNDO = [-125, -45, 135, 62], AMERICA = [-125, -52, 12, 48];
function p(n, c) { return [n, c, []]; }
var E = { 'Crown of Castile': p('Castilla', CAS), 'Crown of Aragon': p('Aragón', ARA), 'Kingdom of Spain': p('España', ESP), 'Spanish Empire': p('España', ESP), 'Iberian Union': p('España y Portugal', ESP), 'Emirate of Granada': p('Granada', TUR), 'Kingdom of Portugal': p('Portugal', POR), 'Portuguese Empire': p('Portugal', POR), 'Portuguese Colonies': p('Portugal', POR), 'Portuguese Africa': p('Portugal', POR), 'Kingdom of France': p('Francia', FRA), 'Kingdom of England': p('Inglaterra', ING), 'Kingdom of Great Britain': p('Gran Bretaña', ING), 'United Kingdom': p('Reino Unido', ING), 'English Colonial Empire': p('Inglaterra', ING), 'British Colonial Empire': p('Colonias británicas', ING), 'British Empire': p('Imperio británico', ING), 'Ottoman Empire': p('Imperio otomano', TUR), 'Holy Roman Empire': p('Sacro Imperio', IMP), 'Holy Roman Empire Minor States': p('Sacro Imperio', IMP), 'Habsburg Monarchy': p('Habsburgo de Austria', '#c98a6a'), 'House of Habsburg': p('Habsburgo', '#c98a6a'), 'Duchy of Burgundy': p('Borgoña', '#a86a8a'), 'Dutch Republic': p('Países Bajos', HOL), 'Union of Utrecht': p('Países Bajos rebeldes', HOL), 'Papal States': p('Papa', '#a8a088'), 'Republic of Venice': p('Venecia', '#7aa0b0'), 'New France': p('Francia', FRA), 'First French colonial empire': p('Francia', FRA), 'First French Empire': p('Napoleón', FRA), 'United States of America': p('Estados Unidos', USA), 'Aztec Triple Alliance': p('Aztecas', '#a35a7a'), 'Inca Empire': p('Incas', '#a3764a'), 'Kingdom of Naples': p('Nápoles', '#c9a87a'), 'Duchy of Milan': p('Milán', '#a8a088') };
function solo(n, extra) { var o = {}; n.forEach(function (k) { o[k] = E[k]; }); for (var x in extra || {}) o[x] = extra[x]; return o; }
(window.RELATOS = window.RELATOS || {})['corona-espanola'] = {
title: 'La Corona española y su imperio', maps: ['mediterraneo', 'oeste'], rivers: ['Ebro', 'Tagus', 'Guadalquivir', 'Duero', 'Rhine', 'Danube', 'Po', 'Seine', 'Rhône', 'Elbe', 'Loire'],
lead: 'Dos novios que se casan a escondidas, un nieto que hereda medio mundo y una deuda que nadie pudo pagar. Ocho mapas para entender cómo se hizo, cómo se gobernó y cómo se deshizo.',
towns: [
[-4.72, 41.65, [[1469, 'Valladolid', 4], [1606, 'Valladolid', 2]], 'valladolid'], [-0.88, 41.65, [[1400, 'Zaragoza', 3]], 'zaragoza'], [-3.6, 37.18, [[1400, 'Granada', 4], [1600, 'Granada', 2]], 'granada'], [-5.99, 37.39, [[1400, 'Sevilla', 5], [1717, 'Sevilla', 3]], 'sevilla'], [-3.7, 40.42, [[1561, 'Madrid', 5]], 'madrid'], [2.17, 41.38, [[1400, 'Barcelona', 4]], 'bcn'], [-9.14, 38.72, [[1400, 'Lisboa', 4]], 'lisboa'], [-6.29, 36.53, [[1717, 'Cádiz', 4]], 'cadiz'], [-0.38, 39.47, [[1400, 'Valencia', 3]], 'valencia'],
[14.25, 40.85, [[1450, 'Nápoles', 4]], 'napoles'], [9.19, 45.46, [[1450, 'Milán', 3]], 'milan'], [12.48, 41.9, [[1450, 'Roma', 4]], 'roma'], [4.35, 50.85, [[1450, 'Bruselas', 4]], 'bruselas'], [4.4, 51.22, [[1480, 'Amberes', 4], [1600, 'Amberes', 2]], 'amberes'], [3.72, 51.05, [[1450, 'Gante', 3], [1600, '', 0]], 'gante'], [16.37, 48.21, [[1450, 'Viena', 4]], 'viena'], [2.35, 48.86, [[1450, 'París', 5]], 'paris'], [-0.12, 51.5, [[1450, 'Londres', 4]], 'londres'], [8.36, 49.63, [[1521, 'Worms', 2], [1560, '', 0]], 'worms'], [4.9, 52.37, [[1580, 'Ámsterdam', 4]], 'amsterdam'], [3.06, 36.75, [[1500, 'Argel', 3]], 'argel'], [28.97, 41.01, [[1453, 'Constantinopla', 5]], 'const'],
[-99.13, 19.43, [[1400, 'México', 5]], 'mexico'], [-77.03, -12.05, [[1535, 'Lima', 5]], 'lima'], [-65.75, -19.58, [[1545, 'Potosí', 5], [1750, 'Potosí', 2], [1850, '', 0]], 'potosi'], [-71.97, -13.53, [[1430, 'Cuzco', 4]], 'cuzco'], [-82.38, 23.13, [[1519, 'La Habana', 4]], 'habana'], [-75.5, 10.4, [[1533, 'Cartagena de Indias', 3]], 'cartagena'], [-69.9, 18.47, [[1498, 'Santo Domingo', 3]], 'sdomingo'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [-74.08, 4.61, [[1538, 'Bogotá', 3]], 'bogota'], [-58.4, -34.6, [[1580, 'Buenos Aires', 2], [1776, 'Buenos Aires', 4]], 'baires'], [-66.9, 10.48, [[1567, 'Caracas', 3]], 'caracas'], [-122.4, 37.8, [[1776, 'San Francisco', 2]], 'sf'], [-66.1, 18.47, [[1521, 'San Juan', 2]], 'sanjuan'], [-105.94, 35.7, [[1610, 'Santa Fe', 2]], 'santafe'], [-74.2, -13.16, [[1824, 'Ayacucho', 2], [1840, '', 0]], 'ayacucho'], [-3, 35.17, [[1497, 'Melilla', 2]], 'melilla'], [8.78, 3.75, [[1827, 'Santa Isabel', 2]], 'malabo'], [-15.4, 28.1, [[1478, 'Canarias', 2]], 'canarias']
],
scenes: [
{ short: 'La boda', title: 'Dos coronas, un matrimonio', towns: ['valladolid', 'zaragoza', 'granada', 'sevilla', 'bcn', 'lisboa', 'valencia', 'napoles', 'melilla', 'argel', 'roma', 'milan', 'paris', 'canarias'],
polities: solo(['Crown of Castile', 'Crown of Aragon', 'Emirate of Granada', 'Kingdom of Portugal', 'Kingdom of France', 'Kingdom of Naples', 'Kingdom of England', 'Duchy of Burgundy', 'Duchy of Milan', 'Papal States', 'Republic of Venice'], { 'Kingdom of Navarre': p('Navarra', '#a86a8a') }),
moves: [
{ path: [[-0.9, 41.65, 1469.2], [-2.8, 41.6, 1469.5], [-4.6, 41.65, 1469.8]], label: 'Fernando, disfrazado de mozo de mulas', color: ROJO, icon: 'gente', until: 1480 },
{ path: [[-4.8, 37.9, 1482], [-4.4, 36.8, 1487], [-2.5, 36.9, 1489], [-3.6, 37.1, 1491.9]], label: 'guerra de Granada', color: ROJO, icon: 'ejercito', width: 5, until: 1500 },
{ path: [[-0.4, 39.3, 1495], [6, 38.2, 1500], [14, 40.7, 1503.9]], label: 'el Gran Capitán, a Nápoles', color: ARA, icon: 'barco', width: 5 }
],
events: [{ year: 1492.05, at: [-3.6, 37.18], text: 'se rinde Granada, 1492', kind: 'batalla', until: 1510, pulse: 3 }, { year: 1512.6, at: [-1.64, 42.82], text: 'Navarra, 1512', kind: 'batalla', pulse: 2 }],
key: [['area', CAS, 'Corona de Castilla'], ['area', ARA, 'Corona de Aragón'], ['area', TUR, 'Granada'], ['line', ROJO, 'campañas de Castilla'], ['line', ARA, 'campañas de Aragón']],
sure: 'Todo está bien documentado. El disfraz de Fernando lo cuentan los cronistas de la época. Compartían reyes, pero cada reino conservó sus leyes, su moneda y sus fronteras hasta el siglo XVIII.',
sources: ['Catholic Monarchs', 'Isabella I of Castile', 'Ferdinand II of Aragon', 'Granada War', 'Spanish Inquisition', 'Gonzalo Fernández de Córdoba'],
beats: [
{ from: 1465, to: 1491, seconds: 14, box: [-11, 34.5, 6, 45], text: 'Isabel tiene dieciocho años y su hermano el rey no quiere esta boda. Se casan en secreto con un permiso falso del papa. No nace todavía España: nacen dos coronas que comparten cama y enemigos.' },
{ from: 1491.5, to: 1515, seconds: 14, box: [-11, 33.5, 20, 46], text: 'En 1492 toman Granada, expulsan a los judíos y pagan el viaje de Colón. Es el mismo proyecto: un solo rey, una sola fe. La Inquisición es la primera institución que manda en los dos reinos.' }
] },

{ short: 'Carlos V', title: 'La herencia más grande de Europa', towns: ['valladolid', 'sevilla', 'madrid', 'bcn', 'napoles', 'milan', 'roma', 'bruselas', 'gante', 'amberes', 'viena', 'paris', 'worms', 'argel', 'const', 'lisboa', 'londres'],
polities: solo(['Crown of Castile', 'Crown of Aragon', 'Kingdom of Spain', 'Spanish Empire', 'Kingdom of France', 'Kingdom of England', 'Kingdom of Portugal', 'Holy Roman Empire', 'Holy Roman Empire Minor States', 'Habsburg Monarchy', 'House of Habsburg', 'Ottoman Empire', 'Papal States', 'Republic of Venice', 'Duchy of Milan', 'Kingdom of Naples']),
moves: [
{ path: [[3.7, 51.2, 1517.6], [-3, 48.8, 1517.65], [-5.3, 43.5, 1517.75], [-4.7, 41.7, 1517.9]], label: 'Carlos llega sin hablar español', color: AZUL, icon: 'barco', width: 5, until: 1527 },
{ path: [[2.2, 41.3, 1535.3], [8.5, 39, 1535.4], [10.3, 36.9, 1535.5]], label: 'a Túnez', color: ROJO, icon: 'barco', until: 1545 },
{ path: [[27, 42, 1529.3], [20.5, 44.8, 1529.5], [16.5, 48, 1529.75]], label: 'Solimán', color: '#1f6a35', icon: 'ejercito', width: 5, until: 1545 },
{ path: [[4.4, 50.8, 1556.7], [-3.8, 43.6, 1556.8], [-5.7, 40.1, 1557.1]], label: 'se retira a Yuste', color: AZUL, icon: 'gente' }
],
events: [{ year: 1521.3, at: [-5.04, 41.5], text: 'comuneros derrotados, 1521', kind: 'batalla', until: 1532, pulse: 3 }, { year: 1525.1, at: [9.15, 45.19], text: 'Pavía, 1525', kind: 'batalla', until: 1540, pulse: 3 }, { year: 1527.35, at: [12.48, 41.95], text: 'saqueo de Roma, 1527', kind: 'batalla', until: 1540, pulse: 3 }],
key: [['area', ESP, 'España'], ['area', IMP, 'Sacro Imperio'], ['area', '#c98a6a', 'tierras de los Habsburgo'], ['area', TUR, 'imperio otomano'], ['area', FRA, 'Francia']],
sure: 'Hechos y fechas seguros. El conjunto de datos pinta por separado Flandes, Nápoles y Milán algunos años en que ya eran de Carlos. En el Sacro Imperio, el emperador mandaba mucho menos de lo que sugiere el color.',
sources: ['Charles V, Holy Roman Emperor', 'Revolt of the Comuneros', 'Battle of Pavia', 'Sack of Rome (1527)', 'Siege of Vienna (1529)', 'Jakob Fugger'],
beats: [
{ from: 1516, to: 1530, seconds: 14, box: EUROPA, text: 'Nieto de cuatro abuelos poderosos, hereda Castilla, Aragón, Flandes, Austria y media Italia. Compra el título de emperador con dinero prestado por banqueros alemanes. Castilla se rebela, porque sabe quién lo pagará, y pierde.' },
{ from: 1531, to: 1558, seconds: 14, text: 'Pasa la vida a caballo entre tres enemigos: Francia, los turcos y Lutero. No vence del todo a ninguno. Cansado y enfermo, hace algo rarísimo en un rey: dimite, y reparte la herencia en dos.' }
] },

{ short: 'América', title: 'Un continente gobernado por carta', world: true, towns: ['sevilla', 'mexico', 'lima', 'potosi', 'cuzco', 'habana', 'cartagena', 'sdomingo', 'manila', 'bogota', 'canarias', 'baires', 'santafe'],
polities: solo(['Crown of Castile', 'Crown of Aragon', 'Kingdom of Spain', 'Spanish Empire', 'Iberian Union', 'Aztec Triple Alliance', 'Inca Empire', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal']),
moves: [
{ path: [[-82.4, 23, 1519.1], [-91, 21.6, 1519.2], [-96, 19.2, 1519.3], [-99, 19.4, 1519.85]], label: 'Cortés', color: ROJO, icon: 'barco', width: 5, until: 1545 },
{ path: [[-79.5, 8.8, 1531], [-80.5, -3.5, 1532.2], [-78.5, -7.1, 1532.85], [-72, -13.5, 1533.9]], label: 'Pizarro', color: ROJO, icon: 'barco', width: 5, until: 1555 },
{ path: [[-6.4, 36.6, 1519.7], [-24, 5, 1519.9], [-48, -28, 1520.1], [-69, -52.6, 1520.8], [-110, -25, 1521], [-180, 5, 1521.15], [-236, 10.3, 1521.3]], label: 'Magallanes y Elcano', color: VERDE, icon: 'barco', until: 1545 },
{ path: [[-65.8, -19.6, 1562], [-77, -12, 1565], [-79.5, 8.9, 1568], [-82, 23.5, 1571], [-45, 34, 1575], [-6.5, 36.8, 1580]], label: 'la flota de la plata', color: OCRE, icon: 'plata', flow: true, width: 7 }
],
events: [{ year: 1521.6, at: [-99.13, 19.43], text: 'cae Tenochtitlan, 1521', kind: 'batalla', until: 1550, pulse: 4 }, { year: 1542.9, at: [-92.6, 16.7], text: 'Bartolomé de las Casas y las Leyes Nuevas, 1542', kind: 'lugar', until: 1562, pulse: 4 }],
key: [['area', ESP, 'España'], ['area', POR, 'Portugal'], ['line', ROJO, 'conquistadores'], ['line', VERDE, 'primera vuelta al mundo'], ['flow', OCRE, 'plata']],
sure: 'Expediciones y fechas bien documentadas. Los límites americanos son teóricos: grandes zonas siguieron en manos indígenas siglos enteros. La gente murió sobre todo por epidemias, y también por la guerra y el trabajo forzado.',
sources: ['Hernán Cortés', 'Francisco Pizarro', 'Magellan expedition', 'Bartolomé de las Casas', 'New Laws', 'Encomienda', 'Mit\u2019a', 'Spanish treasure fleet', 'Valladolid debate'],
beats: [
{ from: 1508, to: 1540, seconds: 15, box: AMERICA, text: 'Cortés tiene quinientos hombres y decenas de miles de aliados indígenas que odian a los aztecas. Y la viruela. Con la misma mezcla cae el Inca, el mayor Estado de América.' },
{ from: 1541, to: 1620, seconds: 15, text: 'Una carta tarda meses en llegar. «Se obedece, pero no se cumple», contestan los virreyes. Un fraile, Las Casas, denuncia los abusos y el rey hace leyes que casi nadie aplica. Entre españoles, indígenas y africanos nace una sociedad nueva.' }
] },

{ short: 'Felipe II', title: 'El rey que quiso leerlo todo', world: true, towns: ['madrid', 'lisboa', 'sevilla', 'bruselas', 'amberes', 'amsterdam', 'londres', 'napoles', 'milan', 'roma', 'const', 'argel', 'paris', 'manila', 'mexico', 'lima', 'potosi', 'habana', 'viena'],
polities: solo(['Kingdom of Spain', 'Spanish Empire', 'Iberian Union', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal', 'Kingdom of France', 'Kingdom of England', 'Ottoman Empire', 'Union of Utrecht', 'Dutch Republic', 'Habsburg Monarchy', 'Kingdom of Naples', 'Portuguese Africa']),
moves: [
{ path: [[9.5, 44.5, 1567.4], [6, 46.8, 1567.5], [6, 49.3, 1567.55], [4.5, 50.8, 1567.65]], label: 'el duque de Alba', color: ROJO, icon: 'ejercito', width: 5, until: 1582 },
{ path: [[15.5, 38, 1571.6], [18.5, 38.8, 1571.7], [21.2, 38.2, 1571.77]], label: 'a Lepanto', color: ROJO, icon: 'barco', width: 5, until: 1580 },
{ path: [[-9.2, 38.6, 1588.4], [-9, 43.8, 1588.55], [-3, 49.6, 1588.6], [2, 51.2, 1588.62], [1, 56, 1588.66], [-4, 59.5, 1588.7], [-11, 54, 1588.75], [-4, 43.6, 1588.8]], label: 'la Armada', color: ROJO, icon: 'barco', width: 5 }
],
events: [{ year: 1571.77, at: [21.2, 38.2], text: 'Lepanto, 1571', kind: 'batalla', until: 1584, pulse: 2 }, { year: 1580.6, at: [-9.14, 38.72], text: 'rey también de Portugal, 1580', kind: 'lugar', until: 1597, pulse: 2 }],
key: [['area', ESP, 'dominios de Felipe II'], ['area', TUR, 'imperio otomano'], ['area', HOL, 'rebeldes de los Países Bajos'], ['line', ROJO, 'ejércitos y flotas']],
sure: 'Hechos y fechas exactos. Portugal conservó sus leyes y su gobierno aunque compartiera rey. La leyenda negra exageró sus crímenes y la leyenda rosa los escondió.',
sources: ['Philip II of Spain', 'Battle of Lepanto', 'Eighty Years\u2019 War', 'Spanish Armada', 'Iberian Union', 'Black legend', 'Miguel de Cervantes'],
beats: [
{ from: 1558, to: 1578, seconds: 14, box: [-14, 32, 34, 58], text: 'Gobierna desde una mesa de El Escorial, leyendo papeles hasta la madrugada. En Lepanto frena a los turcos, y allí un soldado llamado Cervantes pierde el uso de una mano. En Flandes, la mano dura provoca ochenta años de guerra.' },
{ from: 1579, to: 1600, seconds: 14, box: MUNDO, text: 'Al heredar Portugal, manda en cuatro continentes. En sus dominios nunca se pone el sol. Pero la plata pasa de largo hacia los banqueros: suspende pagos cuatro veces. Y la Armada contra Inglaterra se la lleva el viento.' }
] },

{ short: 'La crisis', title: 'Cervantes, Velázquez y la bancarrota', towns: ['madrid', 'sevilla', 'valencia', 'bcn', 'lisboa', 'bruselas', 'amsterdam', 'paris', 'londres', 'napoles', 'milan', 'viena', 'argel', 'zaragoza', 'roma'],
polities: solo(['Kingdom of Spain', 'Spanish Empire', 'Iberian Union', 'Kingdom of Portugal', 'Portuguese Empire', 'Kingdom of France', 'Kingdom of England', 'Dutch Republic', 'Holy Roman Empire', 'Holy Roman Empire Minor States', 'Habsburg Monarchy', 'Ottoman Empire', 'Papal States', 'Republic of Venice', 'Kingdom of Naples', 'Kingdom of Great Britain'], { 'Pro-Habsburg Spain': p('partidarios de Austria', '#c98a6a'), 'Commonwealth of England': p('Inglaterra', ING) }),
moves: [
{ path: [[-0.4, 39.4, 1609.7], [0.5, 37.6, 1610], [2.8, 36.5, 1610.5]], label: '300.000 moriscos expulsados', color: NEGRO, icon: 'gente', width: 6, until: 1632 },
{ path: [[9.2, 45.3, 1620], [7.5, 47.5, 1622], [6.3, 49.5, 1624], [4.5, 50.8, 1626]], label: 'el camino español', color: ROJO, icon: 'ejercito', width: 5, until: 1660 },
{ path: [[2.3, 48.8, 1700.9], [0, 45, 1701], [-3.6, 40.5, 1701.1]], label: 'Felipe V, el primer Borbón', color: FRA, icon: 'gente', width: 5 },
{ path: [[-0.5, 51, 1704], [-9.5, 39.5, 1705], [-2, 37, 1705.4], [2.2, 41.2, 1705.8]], label: 'Carlos de Austria', color: '#a35a3a', icon: 'barco', width: 5 }
],
events: [{ year: 1640.5, at: [2.17, 41.38], text: 'se rebela Cataluña, 1640', kind: 'batalla', until: 1660, pulse: 4 }, { year: 1640.9, at: [-9.14, 38.72], text: 'se separa Portugal, 1640', kind: 'batalla', until: 1665, pulse: 4 }, { year: 1643.4, at: [4.52, 49.92], text: 'Rocroi, 1643', kind: 'batalla', until: 1660, pulse: 3 }, { year: 1714.7, at: [2.17, 41.38], text: 'cae Barcelona, 1714', kind: 'batalla', pulse: 3 }],
key: [['area', ESP, 'España'], ['area', FRA, 'Francia'], ['area', HOL, 'Países Bajos'], ['line', NEGRO, 'moriscos'], ['line', ROJO, 'tropas hacia Flandes']],
sure: 'Fechas seguras. La expulsión de los moriscos afectó a unas 300.000 personas. Los historiadores discuten si hubo decadencia real o si los demás crecieron más deprisa.',
sources: ['Expulsion of the Moriscos', 'Thirty Years\u2019 War', 'Portuguese Restoration War', 'Reapers\u2019 War', 'Spanish Golden Age', 'War of the Spanish Succession', 'Nueva Planta decrees', 'Peace of Utrecht'],
beats: [
{ from: 1605, to: 1660, seconds: 14, box: EUROPA, text: 'España expulsa a sus campesinos moriscos, lucha en toda Europa y se queda sin dinero ni gente. Justo entonces escribe el Quijote, pinta Las Meninas y estrena a Lope y Calderón. En 1640 se rebelan a la vez Cataluña y Portugal.' },
{ from: 1690, to: 1720, seconds: 14, text: 'Tras generaciones de casarse entre primos, Carlos II muere sin hijos, y media Europa pelea por el trono. Gana un Borbón, bisnieto de Luis XIV. Pierde Italia y Flandes, y a la Corona de Aragón le quita sus leyes.' }
] },

{ short: 'Los Borbones', title: 'Mandar mejor para cobrar más', world: true, towns: ['madrid', 'cadiz', 'mexico', 'lima', 'habana', 'cartagena', 'cuzco', 'potosi', 'bogota', 'baires', 'caracas', 'manila', 'sf', 'santafe', 'sdomingo', 'londres', 'paris', 'sevilla'],
polities: solo(['Kingdom of Spain', 'Spanish Empire', 'Kingdom of France', 'New France', 'First French colonial empire', 'Kingdom of Great Britain', 'British Colonial Empire', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal', 'United States of America']),
moves: [
{ path: [[-111, 27, 1769], [-117, 32.7, 1769.5], [-122.3, 37.7, 1776.5]], label: 'fray Junípero y las misiones', color: OCRE, icon: 'gente', width: 5 },
{ path: [[-8.5, 43.3, 1803.9], [-16, 28.3, 1804], [-66, 18.4, 1804.1], [-96, 19.3, 1804.6], [-150, 14, 1805.1], [-238, 14.5, 1805.3]], label: 'la vacuna de la viruela', color: VERDE, icon: 'barco', width: 5 }
],
events: [{ year: 1741.3, at: [-75.5, 10.4], text: 'Blas de Lezo resiste a los ingleses, 1741', kind: 'batalla', until: 1764, pulse: 4 }, { year: 1767.3, at: [-56, -27], text: 'expulsan a los jesuitas, 1767', kind: 'lugar', until: 1785, pulse: 3 }, { year: 1780.9, at: [-71.5, -14.2], text: 'Túpac Amaru II, 1780', kind: 'batalla', until: 1800, pulse: 3 }],
key: [['area', ESP, 'España'], ['area', FRA, 'Francia'], ['area', ING, 'Gran Bretaña'], ['area', POR, 'Portugal'], ['line', VERDE, 'expedición de la vacuna']],
sure: 'Hechos documentados. El mapa llega en Norteamérica mucho más lejos de lo que llegaban los soldados: comanches y apaches mandaban en la mayor parte.',
sources: ['Bourbon Reforms', 'Battle of Cartagena de Indias', 'Suppression of the Society of Jesus', 'Rebellion of Túpac Amaru II', 'Junípero Serra', 'Balmis Expedition', 'Casta'],
beats: [
{ from: 1725, to: 1782, seconds: 14, box: [-130, -52, 14, 52], text: 'Los Borbones mandan funcionarios de Madrid, suben impuestos y cierran el paso a los nacidos en América. En los Andes, Túpac Amaru II levanta a cien mil personas. Lo descuartizan en la plaza de Cuzco.' },
{ from: 1783, to: 1807, seconds: 13, text: 'El imperio nunca fue tan grande como cuando estaba a punto de romperse. En 1803 unos niños huérfanos llevan la vacuna en su propio brazo hasta México y Filipinas. Es la primera campaña mundial de salud.' }
] },

{ short: 'Se deshace', title: 'De 1808 al desastre', world: true, towns: ['madrid', 'cadiz', 'mexico', 'lima', 'habana', 'bogota', 'baires', 'caracas', 'manila', 'ayacucho', 'sanjuan', 'melilla', 'malabo', 'paris', 'cuzco'],
polities: solo(['Kingdom of Spain', 'Spanish Empire', 'First French Empire', 'United States of America', 'United Kingdom'], { 'Gran Colombia': p('Gran Colombia', '#c97a4a'), 'Republic of Peru': p('Perú', '#b86a7a'), 'Republic of Chile': p('Chile', '#7a9ac0'), 'Río de la Plata': p('Río de la Plata', '#8ab8d8'), 'Argentine Confederation': p('Argentina', '#8ab8d8'), 'Bolivia': p('Bolivia', '#a8a04a'), 'Paraguay': p('Paraguay', '#8a7ab0'), 'First Mexican Empire': p('México', '#5a9a7a'), 'Federated Republic of Mexico': p('México', '#5a9a7a'), 'United Provinces of Central America': p('Centroamérica', '#7ab0a0'), 'Venezuela': p('Venezuela', '#c97a4a'), 'Republic of New Granada': p('Nueva Granada', '#c98a5a'), 'Republic of Ecuador': p('Ecuador', '#c9a86a') }),
moves: [
{ path: [[2.3, 48.7, 1807.9], [-1.5, 43.3, 1808.1], [-3.7, 40.5, 1808.3]], label: 'Napoleón', color: AZUL, icon: 'ejercito', width: 5, until: 1816 },
{ path: [[-66.9, 10.4, 1813], [-72, 6, 1819.5], [-78.5, 0, 1822.4], [-74.3, -13, 1824.9]], label: 'Bolívar y Sucre', color: ROJO, icon: 'ejercito', width: 5, until: 1840 },
{ path: [[-58.5, -34.6, 1814], [-69, -33, 1817], [-71, -33, 1818], [-77, -12.2, 1821.5]], label: 'San Martín', color: VERDE, icon: 'ejercito', width: 5, until: 1840 },
{ path: [[-81, 27, 1898.4], [-77.5, 21, 1898.5], [-75.8, 20, 1898.55]], label: 'Estados Unidos', color: AZUL, icon: 'barco', width: 5 }
],
events: [{ year: 1812.2, at: [-6.29, 36.53], text: 'Constitución de Cádiz, 1812', kind: 'lugar', until: 1825, pulse: 2 }, { year: 1824.95, at: [-74.2, -13.05], text: 'Ayacucho, 1824', kind: 'batalla', until: 1850, pulse: 3 }, { year: 1898.35, at: [120.8, 14.4], text: 'Cavite, 1898', kind: 'batalla', pulse: 3 }],
key: [['area', ESP, 'España'], ['line', ROJO, 'Bolívar y Sucre'], ['line', VERDE, 'San Martín'], ['line', AZUL, 'Napoleón y Estados Unidos']],
sure: 'Fechas y campañas documentadas y muy resumidas. En los ejércitos del rey había muchos americanos: fue también una guerra civil.',
sources: ['Peninsular War', 'Spanish Constitution of 1812', 'Spanish American wars of independence', 'Battle of Ayacucho', 'Spanish–American War', 'Generation of \u201998', 'José Rizal', 'José Martí'],
beats: [
{ from: 1807, to: 1828, seconds: 15, box: AMERICA, text: 'Napoleón encierra al rey, y sin rey nadie sabe a quién obedecer. En Cádiz escriben una constitución para «los españoles de ambos hemisferios». Demasiado tarde: en quince años el imperio queda en tres islas y poco más.' },
{ from: 1840, to: 1900, seconds: 14, box: MUNDO, text: 'En 1898 Estados Unidos le quita Cuba, Puerto Rico y Filipinas en unos meses. España, que llevaba un siglo de guerras civiles, se mira al espejo. De esa pregunta salen Unamuno, Machado y Baroja.' }
] },

{ short: 'Lo que queda', title: 'Seiscientos millones que se entienden', world: true, towns: ['madrid', 'mexico', 'lima', 'bogota', 'baires', 'caracas', 'habana', 'manila', 'sanjuan', 'malabo', 'melilla', 'bcn', 'sf', 'santafe', 'cuzco', 'sdomingo'],
polities: { 'Kingdom of Spain': E['Kingdom of Spain'], 'Francoist Spain': p('España', ESP) },
areas: [{ label: 'se habla español', color: '#d0743a', grow: 5, names: [[-88, 30.5, 1910], [-66, -29, 1910]], at: [[-102, 24, 850, 1880], [-90, 15.5, 420, 1880], [-84, 10.5, 330, 1880], [-79, 22, 380, 1880], [-70.5, 19, 200, 1880], [-66.3, 18.2, 120, 1880], [-74, 5, 750, 1880], [-66.5, 7.5, 620, 1880], [-78.5, -2, 420, 1880], [-75.5, -9.5, 750, 1880], [-65, -17, 650, 1880], [-58.5, -23.5, 450, 1880], [-65.5, -29, 750, 1880], [-65, -38, 700, 1880], [-70, -48, 500, 1880], [-71, -32, 450, 1880], [-57, -33, 330, 1880], [-4, 40, 520, 1880], [10.5, 1.8, 220, 1900], [-117, 34, 420, 1965], [-98, 30, 450, 1965], [-81, 27, 260, 1970], [-74, 41, 220, 1970]] }],
moves: [
{ path: [[-5, 42, 1885], [-22, 18, 1895], [-42, -22, 1905], [-58, -34.5, 1912]], label: 'millones de españoles a América', color: AZUL, icon: 'barco', flow: true, width: 6, until: 1960 },
{ path: [[-78.5, -1, 1995], [-55, 20, 2001], [-20, 36, 2005], [-4, 40.3, 2008]], label: 'y de vuelta', color: VERDE, icon: 'gente', flow: true, width: 6 }
],
events: [{ year: 1975.9, at: [-13, 24.5], text: 'España deja el Sáhara, 1975', kind: 'lugar', until: 2000, pulse: 4 }],
key: [['area', '#d0743a', 'donde se habla español'], ['flow', AZUL, 'emigración a América'], ['flow', VERDE, 'emigración a España']],
sure: 'Unos 600 millones de personas hablan español según el Instituto Cervantes, contando a quien lo habla como segunda lengua. Las zonas son aproximadas, y en muchas se hablan además quechua, guaraní, náhuatl, maya y cientos de lenguas más.',
sources: ['Spanish language', 'Hispanophone', 'Spanish diaspora', 'Western Sahara', 'Equatorial Guinea', 'Indigenous languages of the Americas'],
beats: [
{ from: 1885, to: 1965, seconds: 13, box: AMERICA, text: 'Curiosamente, el español se extendió más después del imperio. Hacia 1810 la mayoría hablaba lenguas indígenas. Fueron las repúblicas nuevas, con sus escuelas, las que lo impusieron.' },
{ from: 1970, to: 2024, seconds: 15, box: MUNDO, text: 'Quedan una lengua compartida, una religión mestiza con vírgenes que antes fueron diosas y ciudades con la misma plaza. También tierras en pocas manos y un color de piel que aún marca la suerte. Todo eso viaja hoy de vuelta a Madrid.' }
] }
] };
})();
