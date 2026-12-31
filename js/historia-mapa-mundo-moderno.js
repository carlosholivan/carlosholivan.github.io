/* The whole world since 1492. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var ESP = '#d9a520', POR = '#4f9a55', ING = '#d0708a', FRA = '#5a78c8', HOL = '#e08a2e', RUS = '#8f7ab8', TUR = '#5fa06a', ALE = '#6a6460', CHI = '#c9b04a', JAP = '#b0402f', USA = '#4a9aa8', ITA = '#7fae8a', BEL = '#a88a4a', AUS = '#b8a07a';
var MUNDO = [-130, -44, 155, 68], EUROPA = [-13, 34, 48, 62], ATL = [-105, -38, 45, 62];
function p(name, colour) { return [name, colour, []]; }
var IMPERIOS = {
'Spanish Empire': p('España', ESP), 'Kingdom of Spain': p('España', ESP), 'Crown of Castile': p('Castilla', ESP), 'Iberian Union': p('España y Portugal', ESP), 'Portuguese Empire': p('Portugal', POR), 'Portuguese Colonies': p('Portugal', POR), 'Kingdom of Portugal': p('Portugal', POR), 'Portuguese Africa': p('Portugal', POR), 'Portuguese Republic': p('Portugal', POR), 'Estado Novo': p('Portugal', POR), 'Empire of Brazil': p('Brasil', '#8fb86a'),
'Kingdom of England': p('Inglaterra', ING), 'English Colonial Empire': p('Inglaterra', ING), 'Kingdom of Great Britain': p('Gran Bretaña', ING), 'British Colonial Empire': p('Imperio británico', ING), 'British Empire': p('Imperio británico', ING), 'United Kingdom': p('Reino Unido', ING), 'British East India Company': p('Compañía inglesa', ING), 'British Raj': p('India británica', ING), 'British Africa': p('África británica', ING), 'British Gold Coast': p('', ING), 'British Cape Colony': p('El Cabo', ING), 'Kingdom of Sarawak': p('', ING), 'Canada': p('Canadá', '#dba0ae'), 'Commonwealth of Australia': p('Australia', '#dba0ae'),
'Kingdom of France': p('Francia', FRA), 'New France': p('Nueva Francia', FRA), 'French India': FRA, 'First French colonial empire': p('Francia', FRA), 'French First Republic': p('Francia', FRA), 'French Directory': p('Francia', FRA), 'French Consulate': p('Francia', FRA), 'First French Empire': p('Francia de Napoleón', FRA), 'Bourbon Kingdom of France': p('Francia', FRA), 'French Second Republic': p('Francia', FRA), 'Second French Empire': p('Francia', FRA), 'French Third Republic': p('Francia', FRA), 'French Fourth Republic': p('Francia', FRA), 'French Fifth Republic': p('Francia', FRA), 'French Algeria': FRA, 'French Africa': p('África francesa', FRA), 'French Indochina': p('Indochina', FRA), 'French Louisiana': p('Luisiana', FRA), 'French Mandate for Syria and Lebanon': FRA, 'Free French': FRA,
'Dutch Republic': p('Países Bajos', HOL), 'Dutch East India Company': p('Compañía holandesa', HOL), 'Dutch East Indies': p('Indias Holandesas', HOL), 'Dutch Cape Colony': p('', HOL), 'Netherlands Antilles': p('', HOL), 'New Netherland': p('', HOL),
'Tsardom of Russia': p('Rusia', RUS), 'Russian Empire': p('Imperio ruso', RUS), 'Ottoman Empire': p('Imperio otomano', TUR), 'Ming Dynasty': p('China Ming', CHI), 'Qing Dynasty': p('China Qing', CHI), 'Republic of China': p('China', CHI), 'Mughal Empire': p('Imperio mogol', '#7a9a5a'), 'Safavid Dynasty': p('Persia', '#8ab0a0'), 'Qajar Dynasty': p('Persia', '#8ab0a0'), 'Maratha Empire': p('Marathas', '#c98a5a'),
'United States of America': p('Estados Unidos', USA), 'Empire of Japan': p('Imperio japonés', JAP), 'Tokugawa Shogunate': p('Japón', '#c98a80'), 'German Empire': p('Alemania', ALE), 'German Africa': p('África alemana', ALE), 'Kingdom of Italy': p('Italia', ITA), 'Belgian Congo': p('Congo belga', BEL), 'Kingdom of Belgium': p('Bélgica', BEL), 'Austria-Hungary': p('Austria-Hungría', AUS), 'Aztec Triple Alliance': p('Aztecas', '#a35a7a'), 'Inca Empire': p('Incas', '#a3764a'), 'Ethiopian Empire': p('Etiopía', '#6a8a4a'), 'Haudenosaunee': p('Iroqueses', '#8a9a6a')
};
function solo(names, extra) { var o = {}; names.forEach(function (n) { o[n] = IMPERIOS[n]; }); for (var k in extra || {}) o[k] = extra[k]; return o; }
(window.RELATOS = window.RELATOS || {})['mundo-moderno'] = {
title: 'El mundo desde 1492', maps: ['europa'], rivers: ['Danube', 'Rhine', 'Elbe', 'Oder', 'Vistula', 'Dnieper', 'Volga', 'Don', 'Seine', 'Loire', 'Po', 'Ebro'],
lead: 'Aquí se juntan todas las historias anteriores. En cinco siglos el mundo pasa de no conocerse a depender de sí mismo. Nueve mapas para entender de dónde salen los países, las fortunas y las desigualdades de hoy.',
towns: [
[-5.99, 37.39, [[1492, 'Sevilla', 4], [1720, '', 0]], 'sevilla'], [-9.14, 38.72, [[1450, 'Lisboa', 4]], 'lisboa'], [-99.13, 19.43, [[1400, 'México', 5]], 'mexico'], [-71.97, -13.53, [[1430, 'Cuzco', 3], [1700, '', 0]], 'cuzco'], [-65.75, -19.58, [[1545, 'Potosí', 4], [1800, '', 0]], 'potosi'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [73.8, 15.5, [[1510, 'Goa', 3], [1800, '', 0]], 'goa'], [116.4, 39.9, [[1420, 'Pekín', 5]], 'pekin'], [28.97, 41.01, [[1453, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [-70, 18.47, [[1498, 'Santo Domingo', 2], [1700, '', 0]], 'sdomingo'], [75.78, 11.25, [[1450, 'Calicut', 3], [1600, '', 0]], 'calicut'],
[12.65, 51.87, [[1502, 'Wittenberg', 2], [1700, '', 0]], 'witt'], [6.15, 46.2, [[1530, 'Ginebra', 3]], 'ginebra'], [12.48, 41.9, [[1450, 'Roma', 4]], 'roma'], [-0.12, 51.5, [[1450, 'Londres', 5]], 'londres'], [2.35, 48.86, [[1450, 'París', 5]], 'paris'], [16.37, 48.21, [[1450, 'Viena', 4]], 'viena'], [14.42, 50.09, [[1450, 'Praga', 4]], 'praga'], [4.9, 52.37, [[1580, 'Ámsterdam', 4]], 'amsterdam'], [-3.7, 40.42, [[1561, 'Madrid', 4]], 'madrid'], [37.62, 55.75, [[1480, 'Moscú', 5]], 'moscu'], [18.07, 59.33, [[1500, 'Estocolmo', 3]], 'estocolmo'], [13.4, 52.52, [[1700, 'Berlín', 5]], 'berlin'],
[-2.24, 53.48, [[1770, 'Mánchester', 4]], 'manchester'], [-2.98, 53.41, [[1700, 'Liverpool', 4]], 'liverpool'], [-1.55, 47.22, [[1700, 'Nantes', 3], [1850, '', 0]], 'nantes'], [2.1, 6.36, [[1680, 'Ouidah', 3], [1870, '', 0]], 'ouidah'], [13.23, -8.84, [[1576, 'Luanda', 3]], 'luanda'], [-72.3, 18.55, [[1749, 'Puerto Príncipe', 3]], 'haiti'], [-38.5, -12.97, [[1549, 'Bahía', 3]], 'bahia'], [-90.07, 29.95, [[1718, 'Nueva Orleans', 3]], 'nola'], [88.36, 22.57, [[1690, 'Calcuta', 4]], 'calcuta'], [113.26, 23.13, [[1700, 'Cantón', 4]], 'canton'],
[-75.16, 39.95, [[1700, 'Filadelfia', 3], [1900, '', 0]], 'filadelfia'], [-66.9, 10.48, [[1600, 'Caracas', 3]], 'caracas'], [-58.4, -34.6, [[1580, 'Buenos Aires', 4]], 'baires'], [-73.94, 40.7, [[1650, 'Nueva York', 5]], 'ny'], [-77.03, 38.9, [[1800, 'Washington', 5]], 'washington'], [32.3, 30.6, [[1869, 'Suez', 3]], 'suez'], [15.3, -4.3, [[1881, 'Leopoldville', 2], [1966, 'Kinshasa', 5]], 'kinshasa'], [38.75, 9.03, [[1886, 'Adís Abeba', 4]], 'adis'], [139.7, 35.68, [[1603, 'Tokio', 5]], 'tokio'], [77.21, 28.6, [[1650, 'Delhi', 5]], 'delhi'], [18.42, -33.92, [[1652, 'Ciudad del Cabo', 3]], 'cabo'],
[18.41, 43.86, [[1450, 'Sarajevo', 3]], 'sarajevo'], [5.38, 49.16, [[1914, 'Verdún', 3], [1930, '', 0]], 'verdun'], [30.34, 59.94, [[1703, 'San Petersburgo', 4], [1924, 'Leningrado', 4], [1991, 'San Petersburgo', 4]], 'peter'], [44.5, 48.7, [[1925, 'Stalingrado', 4], [1961, 'Volgogrado', 3]], 'stalin'], [30.52, 50.45, [[1450, 'Kiev', 4]], 'kiev'], [21.01, 52.23, [[1596, 'Varsovia', 4]], 'varsovia'], [-0.6, 49.35, [[1944, 'Normandía', 2], [1950, '', 0]], 'normandia'], [132.45, 34.39, [[1945, 'Hiroshima', 3], [1960, '', 0]], 'hiro'],
[-82.38, 23.13, [[1519, 'La Habana', 4]], 'habana'], [105.85, 21.03, [[1900, 'Hanói', 4]], 'hanoi'], [126.98, 37.57, [[1900, 'Seúl', 4]], 'seul'], [69.17, 34.53, [[1900, 'Kabul', 3]], 'kabul'], [-0.2, 5.55, [[1877, 'Acra', 3]], 'acra'], [106.83, -6.2, [[1949, 'Yakarta', 5]], 'yakarta'], [3.06, 36.75, [[1830, 'Argel', 3]], 'argel'], [44.37, 33.31, [[1500, 'Bagdad', 3]], 'bagdad'], [4.35, 50.85, [[1957, 'Bruselas', 4]], 'bruselas'], [121.47, 31.23, [[1850, 'Shanghái', 5]], 'shanghai'], [114.06, 22.54, [[1980, 'Shenzhen', 4]], 'shenzhen'], [103.85, 1.3, [[1819, 'Singapur', 4]], 'singapur'], [55.3, 25.2, [[1980, 'Dubái', 3]], 'dubai'], [72.88, 19.08, [[1700, 'Bombay', 5]], 'bombay'], [3.4, 6.45, [[1900, 'Lagos', 5]], 'lagos'], [-46.63, -23.55, [[1900, 'São Paulo', 5]], 'sao']
],
fields: { fe: {
span: 40, box: [-12, 34.5, 48, 66], reach: 6, fade: 1.5,
kinds: { cat: ['católicos', '#d9b04a', [[-3.5, 40.4], [13.5, 43.4], [20, 51.6], [2.5, 46.6]]], prot: ['protestantes', '#5a78b8', [[12.5, 53.2, 1535], [15, 61, 1540], [-1.5, 53.8, 1560]]], ort: ['ortodoxos', '#8f5a9a', [[36, 54.6], [22.5, 43.8]]], mus: ['musulmanes', '#5fa06a', [[31, 38.9], [37, 46.9, 1500, 1780], [-4, 37, 1480, 1500]]] },
places: [
[-8, 40, [[1480, 'cat']]], [-4, 42, [[1480, 'cat']]], [-2, 39, [[1480, 'cat']]], [-4, 37, [[1480, 'mus'], [1502, 'cat']]], [1.5, 41.8, [[1480, 'cat']]], [-2, 48, [[1480, 'cat']]], [2.4, 48.8, [[1480, 'cat']]], [4, 46.5, [[1480, 'cat']]], [0.5, 44.2, [[1480, 'cat'], [1560, 'prot'], [1660, 'cat']]], [4, 44, [[1480, 'cat'], [1560, 'prot'], [1690, 'cat']]], [7.5, 47, [[1480, 'cat'], [1530, 'prot']]], [9, 46.4, [[1480, 'cat']]], [4.6, 50.6, [[1480, 'cat']]], [5.5, 52.6, [[1480, 'cat'], [1572, 'prot']]], [9.5, 54, [[1480, 'cat'], [1530, 'prot']]], [12.5, 52, [[1480, 'cat'], [1525, 'prot']]], [9.3, 51, [[1480, 'cat'], [1527, 'prot']]], [9.3, 48.6, [[1480, 'cat'], [1535, 'prot']]], [7.3, 51.3, [[1480, 'cat']]], [12, 48.6, [[1480, 'cat']]], [14.5, 47.3, [[1480, 'cat'], [1555, 'prot'], [1625, 'cat']]], [15, 50, [[1480, 'cat'], [1540, 'prot'], [1625, 'cat']]], [16.5, 53.8, [[1480, 'cat'], [1535, 'prot']]], [20.8, 54.4, [[1480, 'cat'], [1526, 'prot']]], [20, 52, [[1480, 'cat']]], [24.5, 55.2, [[1480, 'cat']]], [25, 57.8, [[1480, 'cat'], [1530, 'prot']]], [19, 47.8, [[1480, 'cat'], [1560, 'prot'], [1650, 'cat']]], [22.5, 47, [[1480, 'cat'], [1555, 'prot']]],
[12, 43.5, [[1480, 'cat']]], [15.5, 40.8, [[1480, 'cat']]], [14, 37.5, [[1480, 'cat']]], [9, 40, [[1480, 'cat']]], [9.5, 45.2, [[1480, 'cat']]], [16, 45.4, [[1480, 'cat']]], [18, 44, [[1480, 'cat'], [1560, 'mus']]],
[-1.5, 52.5, [[1480, 'cat'], [1549, 'prot']]], [-2.5, 54.6, [[1480, 'cat'], [1560, 'prot']]], [-3.8, 56.5, [[1480, 'cat'], [1560, 'prot']]], [-8, 53, [[1480, 'cat']]], [-6.3, 54.7, [[1480, 'cat'], [1615, 'prot']]], [9.3, 56, [[1480, 'cat'], [1536, 'prot']]], [9, 60.5, [[1480, 'cat'], [1537, 'prot']]], [15, 59.5, [[1480, 'cat'], [1530, 'prot']]], [17, 63.5, [[1480, 'cat'], [1540, 'prot']]], [25.5, 62, [[1480, 'cat'], [1540, 'prot']]],
[21, 44, [[1480, 'ort']]], [25, 42.8, [[1480, 'ort']]], [22.3, 39.5, [[1480, 'ort']]], [26, 45.4, [[1480, 'ort']]], [28, 47.5, [[1480, 'ort']]], [28, 53.5, [[1480, 'ort']]], [30, 50.3, [[1480, 'ort']]], [34, 52, [[1480, 'ort']]], [33, 57.5, [[1480, 'ort']]], [39, 56, [[1480, 'ort']]], [44, 58, [[1480, 'ort']]], [42, 52, [[1480, 'mus'], [1590, 'ort']]], [34, 47, [[1480, 'mus'], [1785, 'ort']]], [41, 47.5, [[1480, 'mus'], [1600, 'ort']]], [27.3, 41.3, [[1480, 'mus']]], [29.5, 38.8, [[1480, 'mus']]], [35, 39, [[1480, 'mus']]], [41, 39, [[1480, 'mus']]], [20, 41, [[1480, 'ort'], [1600, 'mus']]], [44, 42, [[1480, 'ort']]]
] } },
scenes: [
{ short: 'Los océanos', title: 'El día que el mundo se hizo uno', world: true, towns: ['sevilla', 'lisboa', 'mexico', 'cuzco', 'potosi', 'manila', 'goa', 'pekin', 'const', 'sdomingo', 'calicut'],
polities: solo(['Spanish Empire', 'Kingdom of Spain', 'Crown of Castile', 'Iberian Union', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal', 'Portuguese Africa', 'Ottoman Empire', 'Ming Dynasty', 'Mughal Empire', 'Safavid Dynasty', 'Aztec Triple Alliance', 'Inca Empire', 'Tsardom of Russia']),
moves: [
{ path: [[-6.4, 36.8, 1492.6], [-17, 28, 1492.68], [-45, 25.5, 1492.75], [-74, 23.5, 1492.8]], label: 'Colón', color: ROJO, icon: 'barco', width: 5, until: 1530 },
{ path: [[-9.3, 38.6, 1497.5], [-22, 14, 1497.65], [-22, -22, 1497.8], [17, -35.5, 1497.9], [40, -14, 1498.2], [45, -2, 1498.3], [75.5, 11.3, 1498.4]], label: 'Vasco da Gama', color: VERDE, icon: 'barco', width: 5, until: 1545 },
{ path: [[-65.8, -19.6, 1570], [-79, -9, 1573], [-80, 8.5, 1576], [-60, 27, 1580], [-7, 36.8, 1585]], label: 'plata', color: OCRE, icon: 'plata', flow: true, width: 5 },
{ path: [[-99.9, 16.8, 1572], [-140, 13, 1576], [-180, 13, 1580], [-215, 14, 1585], [-239, 14.6, 1588]], label: 'plata a China', color: OCRE, icon: 'plata', flow: true, width: 5 },
{ path: [[121, 14.8, 1588], [117.5, 21, 1589], [118, 24.5, 1590]], label: '', color: OCRE, flow: true, width: 4 }
],
events: [{ year: 1519.3, at: [-99.13, 19.43], text: 'viruela, 1520', kind: 'batalla', until: 1560, pulse: 8 }, { year: 1532.9, at: [-78.5, -7.16], text: 'cae el Inca, 1532', kind: 'batalla', until: 1565, pulse: 8 }],
key: [['area', ESP, 'España'], ['area', POR, 'Portugal'], ['line', ROJO, 'Colón'], ['line', VERDE, 'Vasco da Gama'], ['flow', OCRE, 'plata americana']],
sure: 'Viajes y conquistas están documentados. Cuánta gente vivía en América antes de 1492 se discute: muchos estudios calculan unos 50 millones, y que murió cerca del 90 % en siglo y medio. Los mapas de imperios incluyen zonas que solo dominaban sobre el papel.',
sources: ['Voyages of Christopher Columbus', 'Vasco da Gama', 'Columbian exchange', 'Manila galleon', 'Potosí', 'Population history of the Indigenous peoples of the Americas'],
beats: [
{ from: 1488, to: 1535, seconds: 15, box: [-118, -40, 108, 58], text: 'Los turcos y los venecianos controlan las especias, así que dos países pequeños del Atlántico buscan otro camino. Uno encuentra la India. El otro choca con un continente que nadie esperaba.' },
{ from: 1540, to: 1640, seconds: 15, box: [-262, -40, 30, 62], text: 'Las enfermedades matan a nueve de cada diez americanos en siglo y medio. La plata de Potosí paga las guerras de Europa y acaba en China. A cambio viajan la patata, el maíz, el tomate y el cacao. Es la primera globalización.' }
] },

{ short: 'Una Europa partida', title: 'La imprenta rompe la Iglesia', field: 'fe', towns: ['witt', 'ginebra', 'roma', 'londres', 'paris', 'viena', 'praga', 'amsterdam', 'madrid', 'moscu', 'estocolmo', 'const'],
moves: [
{ path: [[2.5, 44.5, 1685], [3.5, 48, 1686], [4.8, 52, 1688]], label: 'hugonotes', color: NEGRO, icon: 'gente' }, { path: [[4.5, 45, 1685], [8.5, 49.5, 1687], [13, 52.3, 1689]], label: 'a Berlín', color: NEGRO, icon: 'gente' }
],
events: [{ year: 1517.8, at: [12.65, 51.87], text: 'Lutero, 1517', kind: 'lugar', until: 1580, pulse: 8 }, { year: 1572.6, at: [2.35, 48.86], text: 'matanza de San Bartolomé, 1572', kind: 'batalla', until: 1612, pulse: 6 }, { year: 1618.4, at: [14.42, 50.09], text: 'guerra de los Treinta Años, 1618', kind: 'batalla', until: 1665, pulse: 6 }, { year: 1648.8, at: [7.63, 51.96], text: 'paz de Westfalia, 1648', kind: 'lugar', pulse: 6 }],
key: [['area', '#d9b04a', 'católicos'], ['area', '#5a78b8', 'protestantes'], ['area', '#8f5a9a', 'ortodoxos'], ['area', '#5fa06a', 'musulmanes']],
sure: 'Las fechas de conversión de cada Estado son conocidas. El color muestra la religión que dominaba en cada zona. En muchas ciudades convivían varias, y los judíos no aparecen por ser minoría en todas partes.',
sources: ['Reformation', 'Printing press', 'French Wars of Religion', 'Thirty Years\u2019 War', 'Peace of Westphalia', 'Counter-Reformation', 'Protestantism in Germany'],
beats: [
{ from: 1500, to: 1580, seconds: 14, box: EUROPA, text: 'Un monje protesta porque la Iglesia vende el perdón. Un siglo antes lo habrían quemado y olvidado. Ahora hay imprenta: en semanas lo lee toda Alemania. Para que cada uno lea la Biblia, los protestantes abren escuelas.' },
{ from: 1582, to: 1700, seconds: 14, text: 'Siglo y medio de guerras. Solo la última mata a una quinta parte de Alemania. Del agotamiento salen dos ideas nuevas: que cada Estado manda en su casa y que quizá convenga tolerar al vecino.' }
] },

{ short: 'Azúcar y carbón', title: 'De dónde salió el dinero', world: true, towns: ['manchester', 'liverpool', 'nantes', 'ouidah', 'luanda', 'haiti', 'bahia', 'nola', 'calcuta', 'canton', 'londres', 'amsterdam', 'lisboa', 'habana'],
polities: solo(['Spanish Empire', 'Kingdom of Spain', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal', 'Kingdom of England', 'English Colonial Empire', 'Kingdom of Great Britain', 'British Colonial Empire', 'British Empire', 'United Kingdom', 'British East India Company', 'Kingdom of France', 'New France', 'First French colonial empire', 'Dutch Republic', 'Dutch East India Company', 'Dutch East Indies', 'Dutch Cape Colony', 'Russian Empire', 'Ottoman Empire', 'Qing Dynasty', 'Mughal Empire', 'Maratha Empire', 'United States of America', 'Empire of Brazil', 'Bourbon Kingdom of France', 'Tokugawa Shogunate']),
moves: [
{ path: [[2, 5.6, 1680], [-15, 4, 1685], [-45, 13, 1692], [-72, 18, 1700]], label: 'personas esclavizadas', color: NEGRO, icon: 'gente', flow: true, width: 7, until: 1812 },
{ path: [[13, -9, 1680], [-10, -13, 1686], [-37.5, -13, 1694]], label: '', color: NEGRO, icon: 'gente', flow: true, width: 7, until: 1846 },
{ path: [[-73, 20, 1700], [-60, 32, 1705], [-30, 46, 1710], [-4, 52.5, 1716]], label: 'azúcar', color: ROJO, icon: 'plata', flow: true, width: 5, until: 1812 },
{ path: [[-4, 51, 1716], [-14, 40, 1720], [-19, 16, 1725], [0, 4.5, 1730]], label: 'telas y armas', color: AZUL, icon: 'barco', flow: true, width: 4, until: 1804 },
{ path: [[-89.5, 28.5, 1800], [-79, 25, 1804], [-50, 40, 1810], [-4, 53.6, 1816]], label: 'algodón', color: VERDE, icon: 'plata', flow: true, width: 6 },
{ path: [[-5, 49, 1815], [-18, 20, 1820], [10, -36, 1826], [60, -20, 1832], [87, 20, 1838]], label: 'telas de fábrica', color: AZUL, icon: 'barco', flow: true, width: 5 },
{ path: [[88.5, 21, 1822], [96, 6, 1828], [107, 8, 1834], [113.5, 22, 1839]], label: 'opio', color: MORADO, icon: 'barco', flow: true, width: 5 }
],
events: [{ year: 1784, at: [-2.24, 53.48], text: 'máquinas de vapor', kind: 'lugar', pulse: 8 }],
key: [['flow', NEGRO, 'esclavitud'], ['flow', ROJO, 'azúcar'], ['flow', VERDE, 'algodón'], ['flow', AZUL, 'manufacturas'], ['flow', MORADO, 'opio']],
sure: 'Unos 12,5 millones de personas fueron embarcadas y unos dos millones murieron en el viaje. Cuánto pesó la esclavitud en el despegue industrial se sigue debatiendo: también contaron el carbón, los salarios altos y la ciencia.',
sources: ['Atlantic slave trade', 'Triangular trade', 'Industrial Revolution', 'Cotton', 'First Opium War', 'De-industrialisation of India', 'Great Divergence'],
beats: [
{ from: 1675, to: 1770, seconds: 14, box: ATL, text: 'El azúcar que endulza el té de Londres lo cortan esclavos en islas donde pocos llegan a viejos. Casi cuatro millones van a Brasil y otros tantos al Caribe. Por eso hoy esos países son como son.' },
{ from: 1775, to: 1848, seconds: 15, box: [-118, -38, 130, 62], text: 'Inglaterra quema carbón y hace telas a máquina con algodón de esclavos. Arruina a los tejedores de la India, que eran los mejores del mundo, y vende opio a China a cañonazos. Aquí se abre la distancia entre países ricos y pobres.' }
] },

{ short: 'Revoluciones', title: 'Libertad, pero ¿para quién?', world: true, towns: ['filadelfia', 'paris', 'haiti', 'caracas', 'baires', 'mexico', 'londres', 'madrid', 'moscu', 'habana', 'lisboa', 'bahia'],
polities: solo(['Spanish Empire', 'Kingdom of Spain', 'Portuguese Empire', 'Portuguese Colonies', 'Kingdom of Portugal', 'Kingdom of Great Britain', 'British Colonial Empire', 'British Empire', 'United Kingdom', 'Kingdom of France', 'First French colonial empire', 'French First Republic', 'French Directory', 'French Consulate', 'First French Empire', 'French Louisiana', 'Bourbon Kingdom of France', 'Russian Empire', 'United States of America', 'Empire of Brazil', 'Ottoman Empire'], {
'Gran Colombia': p('Gran Colombia', '#c97a4a'), 'New Granada': p('Nueva Granada', '#c97a4a'), 'Republic of Peru': p('Perú', '#b86a7a'), 'Republic of Chile': p('Chile', '#7a9ac0'), 'Río de la Plata': p('Río de la Plata', '#8ab8d8'), 'Argentine Confederation': p('Argentina', '#8ab8d8'), 'Bolivia': p('Bolivia', '#a8a04a'), 'Paraguay': p('Paraguay', '#8a7ab0'), 'First Mexican Empire': p('México', '#5a9a7a'), 'Federated Republic of Mexico': p('México', '#5a9a7a'), 'Mexicans': p('México', '#5a9a7a'), 'United Provinces of Central America': p('Centroamérica', '#7ab0a0'), 'Venezuela': p('Venezuela', '#c97a4a'), 'Republic of Ecuador': p('Ecuador', '#c9a24a'), 'Republic of New Granada': p('Nueva Granada', '#c97a4a') }),
areas: [{ label: 'Haití', color: NEGRO, grow: 3, names: [[-70.5, 21.2, 1804]], at: [[-72.5, 19, 130, 1791]] }],
moves: [
{ path: [[2.4, 48.8, 1812.4], [18, 53, 1812.5], [28, 54.7, 1812.6], [37.6, 55.7, 1812.7]], label: 'Napoleón', color: AZUL, icon: 'ejercito', until: 1822 },
{ path: [[-66.9, 10.4, 1813], [-72, 6, 1819.5], [-78.5, 0, 1822], [-77, -11.5, 1823.8]], label: 'Bolívar', color: ROJO, icon: 'ejercito', width: 5 },
{ path: [[-58.5, -34.6, 1814], [-69, -33, 1817], [-71, -33, 1818], [-77, -12.2, 1821.5]], label: 'San Martín', color: VERDE, icon: 'ejercito', width: 5 }
],
events: [{ year: 1776.5, at: [-75.16, 39.95], text: 'independencia, 1776', kind: 'lugar', until: 1798, pulse: 4 }, { year: 1789.5, at: [2.35, 48.86], text: 'la Bastilla, 1789', kind: 'batalla', until: 1806, pulse: 4 }, { year: 1791.6, at: [-72.2, 19.7], text: 'se levantan los esclavos, 1791', kind: 'batalla', until: 1812, pulse: 4 }, { year: 1810.7, at: [-101, 21.1], text: 'grito de Dolores, 1810', kind: 'lugar', until: 1830, pulse: 4 }],
key: [['area', '#3b3330', 'Haití libre'], ['line', ROJO, 'Bolívar'], ['line', VERDE, 'San Martín'], ['line', AZUL, 'Napoleón en Rusia']],
sure: 'Hechos bien documentados. Las campañas están resumidas en una línea. En América del Sur, buena parte de lo coloreado seguía en manos de pueblos indígenas.',
sources: ['American Revolution', 'French Revolution', 'Haitian Revolution', 'Haiti indemnity controversy', 'Napoleonic Wars', 'Spanish American wars of independence', 'Simón Bolívar'],
beats: [
{ from: 1772, to: 1803, seconds: 14, box: ATL, text: '«Todos los hombres nacen iguales», escribe Jefferson, dueño de cientos de esclavos. Francia corta la cabeza a su rey con la misma idea. En Haití los esclavos se la toman en serio y ganan. Francia les cobrará la libertad hasta el siglo XX.' },
{ from: 1804, to: 1834, seconds: 15, text: 'Napoleón ocupa España, y América aprovecha que no hay rey. En quince años nacen casi todos los países de habla española. Mandan los criollos, los hijos de españoles. Para indios y esclavos cambia poco.' }
] },

{ short: 'El reparto del mundo', title: 'Un puñado de países manda en los demás', world: true, towns: ['londres', 'paris', 'berlin', 'suez', 'kinshasa', 'adis', 'delhi', 'canton', 'tokio', 'washington', 'cabo', 'hanoi', 'manila', 'const', 'moscu', 'habana'],
polities: IMPERIOS,
moves: [
{ path: [[-4, 49.5, 1870], [-9.5, 37, 1871], [10, 37.8, 1872], [32.4, 31, 1873], [43, 12.5, 1874], [72, 18.5, 1876]], label: 'por Suez a la India', color: NEGRO, icon: 'barco', flow: true, width: 5 },
{ path: [[5, 53, 1882], [-20, 50, 1884], [-50, 43, 1887], [-73, 40.6, 1890]], label: 'cincuenta millones de europeos', color: AZUL, icon: 'gente', flow: true, width: 7 }
],
events: [{ year: 1857.4, at: [77.21, 28.6], text: 'rebelión de la India, 1857', kind: 'batalla', until: 1875, pulse: 4 }, { year: 1884.9, at: [13.4, 52.52], text: 'conferencia de Berlín, 1884', kind: 'lugar', until: 1905, pulse: 4 }, { year: 1896.2, at: [38.9, 14.2], text: 'Adua: Etiopía vence a Italia, 1896', kind: 'batalla', pulse: 4 }],
key: [['area', ING, 'Reino Unido'], ['area', FRA, 'Francia'], ['area', RUS, 'Rusia'], ['area', ALE, 'Alemania'], ['area', HOL, 'Países Bajos'], ['area', JAP, 'Japón'], ['flow', AZUL, 'emigrantes']],
sure: 'Fronteras bastante exactas en la costa y mucho menos en el interior, donde el dominio llegó años más tarde que el color. Los muertos del Congo se calculan en millones, sin cifra segura.',
sources: ['New Imperialism', 'Scramble for Africa', 'Berlin Conference', 'Indian Rebellion of 1857', 'Congo Free State', 'Suez Canal', 'Meiji Restoration', 'European emigration'],
beats: [
{ from: 1840, to: 1882, seconds: 14, box: MUNDO, text: 'Con barcos de vapor, telégrafo, quinina y ametralladoras, Europa puede por fin entrar en todas partes. Japón mira lo que le pasa a China, copia las fábricas y se salva.' },
{ from: 1883, to: 1913, seconds: 15, text: 'En África dibujan fronteras sobre un mapa sin preguntar a nadie. En el Congo cortan manos por caucho. En 1914 los europeos y sus descendientes mandan en más de las tres cuartas partes de la tierra, y lo justifican con una falsa ciencia de las razas.' }
] },

{ short: 'La Gran Guerra', title: 'Cuatro imperios que desaparecen', towns: ['londres', 'paris', 'berlin', 'viena', 'sarajevo', 'verdun', 'peter', 'moscu', 'kiev', 'varsovia', 'const', 'roma', 'madrid', 'praga'],
polities: solo(['German Empire', 'Austria-Hungary', 'Russian Empire', 'Ottoman Empire', 'French Third Republic', 'United Kingdom', 'British Empire', 'Kingdom of Italy', 'Kingdom of Spain', 'Kingdom of Belgium', 'French Algeria', 'French Africa'], {
'Kingdom of Serbia': p('Serbia', '#a35a5a'), 'Kingdom of Romania': p('Rumanía', '#c9a24a'), 'Kingdom of Bulgaria': p('Bulgaria', '#8a9a5a'), 'Kingdom of Greece': p('Grecia', '#7a9ac0'), 'Kingdom of Yugoslavia': p('Yugoslavia', '#a35a5a'), 'Union of Soviet Socialist Republics': p('Unión Soviética', JAP), 'Russian Republic': p('Rusia', RUS), 'Russian State': p('Rusia', RUS), 'Republic of Turkey': p('Turquía', TUR), 'Second Polish Republic': p('Polonia', '#c0605a'), 'Czechoslovakia': p('Checoslovaquia', '#7a9a8a'), 'Weimar Republic': p('Alemania', ALE), 'Kingdom of Hungary': p('Hungría', '#9a94a8'), 'Estonia': '#8ab0c0' }),
moves: [
{ path: [[7, 51, 1914.6], [4.4, 50.8, 1914.65], [3, 49.1, 1914.7]], label: 'Alemania por Bélgica', color: NEGRO, icon: 'ejercito', width: 5, until: 1919 },
{ path: [[14, 53, 1914.7], [20.5, 53.6, 1914.8], [23.5, 54, 1915.7], [26, 55, 1917.8], [28.5, 53, 1918.2]], label: '', color: NEGRO, icon: 'ejercito', width: 5, until: 1919.5 },
{ path: [[-8, 48.5, 1917.5], [-2.2, 47.3, 1917.7], [4, 48.7, 1918.4]], label: 'Estados Unidos', color: AZUL, icon: 'ejercito', width: 5, until: 1921 },
{ path: [[36, 39.5, 1915.4], [38.5, 37, 1915.7], [40, 35.3, 1916.2]], label: 'armenios deportados', color: ROJO, icon: 'gente', width: 5, until: 1921 }
],
roads: [{ path: [[2.7, 51.1, 1914.9], [2.8, 50.2, 1914.92], [3, 49.5, 1914.94], [4.5, 49.2, 1914.96], [5.6, 49, 1914.98], [7, 47.6, 1915]], color: '#1b1614' }],
names: [[1.2, 50.4, 'trincheras', 1915, 1919]],
events: [{ year: 1914.48, at: [18.41, 43.86], text: 'atentado, 1914', kind: 'batalla', until: 1917, pulse: 0.8 }, { year: 1917.85, at: [30.34, 59.94], text: 'revolución rusa, 1917', kind: 'batalla', until: 1924, pulse: 0.8 }],
key: [['area', ALE, 'Alemania'], ['area', AUS, 'Austria-Hungría'], ['area', TUR, 'imperio otomano'], ['area', RUS, 'Rusia'], ['line', '#1b1614', 'trincheras'], ['line', ROJO, 'genocidio armenio']],
sure: 'Fechas y frentes documentados, dibujados de forma simple. Murieron unos 10 millones de soldados y otros tantos civiles, aproximadamente. Turquía no reconoce como genocidio la muerte de cerca de un millón de armenios. La mayoría de los historiadores sí.',
sources: ['World War I', 'Assassination of Archduke Franz Ferdinand', 'Armenian genocide', 'Russian Revolution', 'Treaty of Versailles', 'Sykes–Picot Agreement', 'Women\u2019s suffrage'],
beats: [
{ from: 1908, to: 1916.5, seconds: 14, box: EUROPA, text: 'Cada pueblo quiere su Estado y cada imperio teme romperse. Un disparo en Sarajevo arrastra a todos por sus alianzas. Creían que duraría semanas. Las ametralladoras los entierran en trincheras cuatro años.' },
{ from: 1916.6, to: 1925, seconds: 15, text: 'Caen el zar, el káiser, el emperador y el sultán. Del mapa roto salen Polonia, Checoslovaquia, Yugoslavia, Irak o Siria, con fronteras que dejan a millones en el lado equivocado. En la fábrica, las mujeres han sustituido a los hombres, y empiezan a votar.' }
] },

{ short: 'La Segunda Guerra', title: 'Del rencor al abismo', world: true, towns: ['berlin', 'londres', 'paris', 'moscu', 'stalin', 'varsovia', 'roma', 'madrid', 'normandia', 'tokio', 'hiro', 'pekin', 'shanghai', 'manila', 'singapur', 'washington', 'cabo', 'habana'],
polities: { 'Nazi Germany': p('Alemania nazi', '#3b3735'), 'Kingdom of Italy': p('Italia', '#6a6a60'), 'Empire of Japan': p('Imperio japonés', JAP), 'Union of Soviet Socialist Republics': p('Unión Soviética', RUS), 'United Kingdom': p('Reino Unido', ING), 'British Empire': p('Imperio británico', ING), 'British Colonial Empire': p('Imperio británico', ING), 'British Raj': p('India británica', ING), 'British Africa': p('', ING), 'French Third Republic': p('Francia', FRA), 'Vichy France': p('Vichy', '#8a90a8'), 'United States of America': p('Estados Unidos', USA), 'Republic of China': p('China', CHI), 'Francoist Spain': p('España', '#c9a24a'), 'Dutch East Indies': p('Indias Holandesas', HOL), 'Canada': p('Canadá', '#dba0ae'), 'Commonwealth of Australia': p('Australia', '#dba0ae'), 'French Indochina': p('Indochina', FRA) },
moves: [
{ path: [[15, 52, 1939.68], [21, 52.2, 1939.75]], label: '', color: '#1b1614', icon: 'ejercito', width: 5, until: 1943 },
{ path: [[7, 50.5, 1940.36], [2.5, 49, 1940.45]], label: '', color: '#1b1614', icon: 'ejercito', width: 5, until: 1943 },
{ path: [[22, 52, 1941.47], [32, 54.5, 1941.6], [36.5, 55.5, 1941.92]], label: 'Alemania', color: '#1b1614', icon: 'ejercito', width: 6, until: 1943 },
{ path: [[30, 49, 1942.4], [38, 49, 1942.55], [44, 48.7, 1942.7]], label: '', color: '#1b1614', icon: 'ejercito', width: 6, until: 1943.4 },
{ path: [[44.5, 49, 1943.1], [36, 51, 1943.6], [27, 52, 1944.6], [21, 52.3, 1945.05], [13.6, 52.5, 1945.33]], label: 'Unión Soviética', color: ROJO, icon: 'ejercito', width: 6 },
{ path: [[-60, 42, 1944], [-20, 50, 1944.3], [-1, 49.5, 1944.45], [2.3, 48.8, 1944.65], [11, 51.4, 1945.3]], label: 'aliados', color: AZUL, icon: 'ejercito', width: 6 },
{ path: [[125, 41, 1937.4], [117, 39, 1937.6], [117, 33, 1938.5]], label: 'Japón', color: '#7a1f1a', icon: 'ejercito', width: 5, until: 1945.8 },
{ path: [[120, 22, 1941.94], [112, 12, 1942], [103.8, 1.6, 1942.13], [107, -6, 1942.2]], label: '', color: '#7a1f1a', icon: 'ejercito', width: 5, until: 1945.8 },
{ path: [[179, -10, 1942.7], [165, 5, 1943.9], [146, 14, 1944.5], [142, 25, 1945.2], [134, 31, 1945.5]], label: 'Estados Unidos', color: AZUL, icon: 'barco', width: 6 }
],
events: [{ year: 1942.9, at: [44.5, 48.7], text: 'Stalingrado', kind: 'batalla', until: 1944.3, pulse: 0.6 }, { year: 1945.6, at: [132.45, 34.39], text: 'bomba atómica, 1945', kind: 'batalla', pulse: 0.3 }],
key: [['area', '#3b3735', 'Alemania nazi'], ['area', JAP, 'Japón'], ['line', '#1b1614', 'avance alemán'], ['line', ROJO, 'avance soviético'], ['line', AZUL, 'aliados occidentales']],
sure: 'Campañas documentadas y muy resumidas. El conjunto de datos no recoge bien todas las zonas ocupadas. Las cifras más aceptadas van de 70 a 85 millones de muertos: hasta 27 en la Unión Soviética y entre 14 y 20 en China.',
sources: ['World War II', 'World War II casualties', 'Treaty of Versailles', 'Great Depression', 'Second Sino-Japanese War', 'Battle of Stalingrad', 'Atomic bombings of Hiroshima and Nagasaki'],
beats: [
{ from: 1933, to: 1942.3, seconds: 15, box: [-12, -12, 150, 64], text: 'Una paz humillante, una crisis que deja sin trabajo a millones y un culpable inventado: así llega Hitler con votos. Alemania y Japón quieren imperios como los que ya tenían los demás. China lleva en guerra desde 1937.' },
{ from: 1942.4, to: 1945.75, seconds: 15, box: [-30, -14, 180, 66], text: 'Cuatro de cada cinco soldados alemanes muertos caen en el este. Mueren más civiles que militares. Una sola bomba borra Hiroshima. De ese horror salen la ONU y la Declaración de los Derechos Humanos.' }
] },

{ short: 'Dos bloques y cien países', title: 'Los imperios se van y llega la Guerra Fría', world: true, towns: ['washington', 'moscu', 'berlin', 'delhi', 'pekin', 'yakarta', 'acra', 'argel', 'kinshasa', 'hanoi', 'seul', 'habana', 'kabul', 'londres', 'paris', 'lisboa', 'cabo', 'lagos', 'luanda'],
polities: solo(['British Empire', 'British Colonial Empire', 'British Raj', 'British Africa', 'British Gold Coast', 'French Africa', 'French Indochina', 'French Algeria', 'Belgian Congo', 'Portuguese Colonies', 'Estado Novo', 'Dutch East Indies', 'United Kingdom', 'French Fourth Republic', 'French Fifth Republic', 'United States of America'], { 'Union of Soviet Socialist Republics': p('Unión Soviética', JAP), "People's Republic of China": p('China comunista', '#c9705a'), 'Republic of India': p('India', '#7a9a5a'), 'Republic of Indonesia': p('Indonesia', '#7a9a5a') }),
areas: [
{ label: 'aliados de Moscú', color: JAP, grow: 5, names: [[19, 54.6, 1952, 1990]], at: [[19.5, 52, 330, 1947, 1989], [16, 49.8, 230, 1948, 1989], [19.5, 47, 200, 1948, 1989], [25, 45.8, 240, 1947, 1989], [25, 42.7, 180, 1947, 1989], [12.5, 52.2, 170, 1949, 1989], [-79, 22, 330, 1960], [106, 20, 300, 1955], [127, 40, 230, 1948], [18, -12, 450, 1976, 1990], [40, 9, 380, 1975, 1990], [66, 34, 330, 1979, 1989]] },
{ label: 'países recién independientes', color: '#e0b84a', grow: 5, names: [[13, 13, 1963]], at: [[30, 15, 650, 1956], [-1.2, 7.8, 260, 1957], [-10.5, 10.5, 260, 1958], [-3, 17, 700, 1960], [9, 17, 600, 1960], [18.5, 14, 600, 1960], [8, 9, 480, 1960], [12, 4, 330, 1960], [22, -3, 800, 1960], [46, -19, 480, 1960], [-11, 20.5, 420, 1960], [2, 29, 800, 1962], [35, -6, 480, 1961], [37.5, 0, 420, 1963], [28, -14, 480, 1964], [32, 1.5, 230, 1962], [35, -18, 480, 1975], [17.5, -12.5, 480, 1975], [30, -19, 260, 1980], [17.5, -22, 420, 1990]] }
],
events: [{ year: 1947.6, at: [77.21, 28.6], text: 'India y Pakistán, 1947', kind: 'lugar', until: 1960, pulse: 2 }, { year: 1950.5, at: [127, 38], text: 'guerra de Corea', kind: 'batalla', until: 1961, pulse: 2 }, { year: 1962.8, at: [-82.38, 23.13], text: 'crisis de los misiles, 1962', kind: 'batalla', until: 1974, pulse: 2 }, { year: 1965, at: [107, 14], text: 'guerra de Vietnam', kind: 'batalla', until: 1977, pulse: 2 }, { year: 1973.7, at: [-70.65, -33.45], text: 'golpe en Chile, 1973', kind: 'batalla', until: 1987, pulse: 2 }, { year: 1989.86, at: [13.4, 52.52], text: 'cae el muro, 1989', kind: 'lugar', pulse: 1.5 }],
moves: [],
key: [['area', JAP, 'Unión Soviética y aliados'], ['area', USA, 'Estados Unidos'], ['area', '#e0b84a', 'nuevos países de África'], ['area', ING, 'aún británico'], ['area', FRA, 'aún francés']],
sure: 'Fechas de independencia exactas. Las manchas señalan la zona, no la frontera. Ser aliado de Moscú significó cosas muy distintas: Polonia estaba ocupada, y Cuba o Vietnam eligieron su bando en guerra propia.',
sources: ['Decolonization', 'Cold War', 'Partition of India', 'Bandung Conference', 'Year of Africa', 'Algerian War', 'Vietnam War', '1973 Chilean coup d\u2019état', 'Revolutions of 1989'],
beats: [
{ from: 1946, to: 1966, seconds: 15, box: MUNDO, text: 'Europa sale arruinada y ya no puede retener sus colonias. La India abre la puerta en 1947. En 1960, solo en un año, nacen diecisiete países africanos. Heredan fronteras ajenas, minas ajenas y casi ninguna universidad.' },
{ from: 1967, to: 1991, seconds: 15, text: 'Washington y Moscú no se disparan entre ellos: arman a otros. En Corea, Vietnam, Angola o Afganistán mueren millones. En América Latina sostienen dictaduras. En 1989 la gente derriba el muro con las manos.' }
] },

{ short: 'Lo que queda', title: 'El mundo de hoy, leído hacia atrás', world: true, towns: ['washington', 'ny', 'bruselas', 'moscu', 'kiev', 'pekin', 'shanghai', 'shenzhen', 'delhi', 'bombay', 'dubai', 'lagos', 'sao', 'mexico', 'londres', 'tokio', 'singapur', 'bagdad', 'cabo', 'baires'],
polities: { "People's Republic of China": p('China', '#c9705a'), 'United States of America': p('Estados Unidos', USA), 'Russian Federation': p('Rusia', RUS), 'Republic of India': p('India', '#7a9a5a') },
areas: [{ label: 'Unión Europea', color: FRA, grow: 3, names: [[9.5, 56.8, 1996]], at: [[2.5, 47, 430, 1991], [10, 51, 380, 1991], [-4, 40, 430, 1991], [12.5, 43, 330, 1991], [5, 51.5, 170, 1991], [-8, 53, 200, 1991], [-1.5, 53, 330, 1991, 2020], [23, 39.5, 250, 1991], [16, 61, 450, 1995], [25.5, 63, 380, 1995], [14.5, 47.5, 180, 1995], [19.5, 51.5, 330, 2004], [25, 57, 270, 2004], [18, 48, 220, 2004], [25, 45.8, 270, 2007], [25, 42.6, 180, 2007], [16, 45.2, 140, 2013]] }],
moves: [
{ path: [[122, 31, 2001], [112, 8, 2003], [97, 5.5, 2004], [78, 6, 2005], [50, 12.5, 2006], [33, 29, 2007], [18, 35.5, 2008], [-8, 37, 2009], [3, 51.8, 2010]], label: 'contenedores de China', color: ROJO, icon: 'barco', flow: true, width: 6 },
{ path: [[123, 31, 2001], [150, 38, 2003], [185, 42, 2006], [241, 34, 2009]], label: '', color: ROJO, icon: 'barco', flow: true, width: 6 },
{ path: [[-92, 15, 1994], [-99, 21, 1999], [-101, 30, 2004]], label: 'migrantes', color: AZUL, icon: 'gente', flow: true, width: 5 },
{ path: [[3, 13, 2000], [6, 24, 2006], [12, 33.5, 2012], [13, 38, 2015]], label: 'migrantes', color: AZUL, icon: 'gente', flow: true, width: 5 },
{ path: [[37, 35.5, 2013], [30, 39, 2014.5], [20, 45, 2015.5], [12, 50, 2016]], label: '', color: AZUL, icon: 'gente', flow: true, width: 5 }
],
events: [{ year: 2001.7, at: [-73.94, 40.7], text: '11 de septiembre, 2001', kind: 'batalla', until: 2010, pulse: 1.5 }, { year: 2022.15, at: [30.52, 50.45], text: 'Rusia invade Ucrania, 2022', kind: 'batalla', pulse: 1 }],
key: [['area', FRA, 'Unión Europea'], ['area', '#c9705a', 'China'], ['area', USA, 'Estados Unidos'], ['flow', ROJO, 'comercio'], ['flow', AZUL, 'migraciones']],
sure: 'Datos conocidos y fechas exactas. Las flechas resumen flujos enormes y dejan fuera muchos otros. Esta última parte es la más opinable: la historia de ahora todavía se está escribiendo.',
sources: ['European Union', 'Enlargement of the European Union', 'Economic history of China (1949–present)', 'Globalization', 'Human migration', 'September 11 attacks', 'Russian invasion of Ukraine', 'Climate change'],
beats: [
{ from: 1991.5, to: 2008, seconds: 15, box: MUNDO, text: 'Países que se mataron durante mil años comparten moneda. China, que en 1800 era la mayor economía del mundo, vuelve a su sitio de siempre. Casi todo lo que tienes en casa ha cruzado este mapa.' },
{ from: 2009, to: 2024, seconds: 15, text: 'La gente emigra hacia los países que un día fueron a la suya: de Argelia a Francia, de la India al Reino Unido, de Ecuador a España. Y el carbón de aquellas fábricas calienta hoy el planeta entero. La historia no se ha ido: es el suelo que pisamos.' }
] }
] };
})();
