/* The peoples of the Pacific. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js.
   Longitudes east of 180 go on counting: Hawaii is at 202. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330', MAR = '#c79a2b', CANOA = '#7a3b00';
var PACIFICO = [112, -49, 262, 32];
(window.RELATOS = window.RELATOS || {}).polinesia = {
title: 'Polinesia y el Pacífico', maps: ['sudeste'], rank: 0,
lead: 'La última parte del mundo que alguien pisó. La descubrieron, isla a isla, navegantes sin brújula ni metal, siglos antes que ningún europeo.',
towns: [
[121, 23.7, [[-3500, 'Taiwán', 2]], 'taiwan'], [121.5, 17, [[-2100, 'Luzón', 2]], 'luzon'], [145.7, 15.2, [[-1450, 'Marianas', 2]], 'marianas'], [150.5, -5.5, [[-1350, 'Bismarck', 2]], 'bismarck'], [166.5, -21.5, [[-1050, 'Nueva Caledonia', 2]], 'caledonia'], [178, -17.8, [[-950, 'Fiyi', 2]], 'fiyi'], [184.8, -21.2, [[-880, 'Tonga', 2]], 'tonga'], [188.2, -13.8, [[-850, 'Samoa', 2]], 'samoa'],
[47, -19, [[650, 'Madagascar', 2]], 'madagascar'], [114.7, -3.3, [[-1200, 'Borneo', 2]], 'borneo'], [43.3, -11.7, [[750, 'Comoras', 1]], 'comoras'],
[200.2, -21.2, [[1010, 'Islas Cook', 2]], 'cook'], [210.5, -17.6, [[1050, 'Tahití', 3]], 'tahiti'], [220.9, -9.4, [[1120, 'Marquesas', 2]], 'marquesas'], [202.4, 20.8, [[1200, 'Hawái', 3]], 'hawai'], [250.6, -27.1, [[1210, 'Rapa Nui', 2]], 'rapanui'], [175, -39.5, [[1290, 'Aotearoa (Nueva Zelanda)', 3]], 'aotearoa'], [225, -23.1, [[1130, 'Mangareva', 1]], 'mangareva'], [280.5, 3, [[1000, '', 0]], 'nada'],
[158.3, 6.85, [[1180, 'Nan Madol', 3], [1630, 'Pohnpei', 1]], 'nanmadol'], [138.1, 9.5, [[500, 'Yap', 1]], 'yap'], [144.8, 13.45, [[1668, 'Guam', 2]], 'guam'],
[151.2, -33.87, [[1788, 'Sídney', 4]], 'sidney'], [174.76, -36.85, [[1840, 'Auckland', 3]], 'auckland'], [165.4, 11.6, [[1946, 'Bikini', 2]], 'bikini'], [221.1, -21.8, [[1966, 'Mururoa', 2]], 'mururoa'], [282.9, -12.05, [[1535, 'Lima', 3]], 'lima'], [179.2, -8.5, [[1978, 'Tuvalu', 1]], 'tuvalu'], [173, 1.4, [[1979, 'Kiribati', 1]], 'kiribati'], [139.7, 35.7, [[1868, 'Tokio', 4]], 'tokio']
],
scenes: [
{ short: 'Salen de Taiwán', title: 'La canoa con flotador lo cambió todo', world: true, sea: true, towns: ['taiwan', 'luzon', 'marianas', 'bismarck', 'caledonia', 'fiyi', 'tonga', 'samoa', 'borneo'],
areas: [{ label: 'papúes, ya allí desde hace 40.000 años', color: '#5f8f4a', grow: 1, names: [[141.5, -11.8, -3500]], at: [[134, -3, 420, -3600], [140, -5, 520, -3600], [146, -7, 420, -3600], [151, -5, 260, -3600], [156, -7, 260, -3600]] },
{ label: 'pueblos austronesios', color: MAR, grow: 150, names: [[128.5, 20, -2600], [170.5, -11, -900]], at: [[121, 23.7, 230, -3600], [121.5, 17, 340, -2150], [122.5, 11.5, 420, -1850], [125, 7, 330, -1700], [145.5, 15, 240, -1500], [122, 0, 420, -1650], [115, 1, 620, -1350], [111, -7, 480, -1150], [102, 0, 520, -950], [128, -3, 380, -1400], [120, -8.5, 380, -1250], [150, -4.5, 260, -1380], [160, -9, 300, -1150], [167.5, -16, 320, -1080], [165.5, -21, 260, -1050], [178, -17.5, 260, -950], [184.8, -20.5, 220, -900], [188, -13.8, 220, -880], [134.5, 7.5, 160, -1050]] }],
moves: [
{ path: [[121, 22.5, -2300], [121.8, 17.5, -2150], [123, 11, -1850], [125, 4, -1650]], label: '', color: CANOA, icon: 'barco', width: 5, rough: true, until: -700 },
{ path: [[123, 17, -1620], [134, 16.5, -1550], [145.3, 15.2, -1500]], label: '2.500 km de mar abierto', color: CANOA, icon: 'barco', width: 5, rough: true, until: -700 },
{ path: [[125, 2, -1600], [138, -0.5, -1480], [150, -4, -1380], [160, -9, -1150], [167, -16, -1080], [177, -17, -950], [185, -20, -900]], label: 'cultura lapita', color: ROJO, icon: 'barco', width: 5, rough: true, until: -550 }
],
key: [['area', MAR, 'pueblos austronesios'], ['area', '#5f8f4a', 'papúes'], ['line', CANOA, 'viajes desde Taiwán'], ['line', ROJO, 'cerámica lapita']],
sure: 'El origen en Taiwán lo apoyan las lenguas, el ADN y la cerámica. Las fechas de cada archipiélago vienen de excavaciones y pueden moverse uno o dos siglos. Los caminos son líneas de idea, no rutas conocidas.',
sources: ['Austronesian peoples', 'Lapita culture', 'Mariana Islands', 'Outrigger boat'],
beats: [
{ from: -3300, to: -1450, seconds: 14, box: [92, -24, 180, 31], text: 'Agricultores de Taiwán se echan al mar en canoas con flotador, que no vuelcan. Llegan a Filipinas, a Indonesia y a las Marianas, tras el viaje por mar abierto más largo hecho hasta entonces.' },
{ from: -1430, to: -800, seconds: 14, box: [118, -30, 196, 20], text: 'Un pueblo que decora su cerámica con caras, los lapita, salta más allá de lo que se ve desde la costa. Llevan cerdos, gallinas, taro y árbol del pan: un país entero en la canoa. En Tonga y Samoa se paran mil años.' }
] },

{ short: 'También hacia África', title: 'Por qué en Madagascar se habla como en Borneo', world: true, sea: true, towns: ['borneo', 'madagascar', 'comoras', 'luzon', 'taiwan'],
areas: [{ label: 'lenguas austronesias', color: MAR, grow: 120, names: [[113, 7.5, 200], [49.6, -26.8, 800]], at: [[121.5, 15, 480, 0], [124, 8, 380, 0], [115, 1, 640, 0], [111, -7, 480, 0], [102, 0, 560, 0], [121, -2, 420, 0], [120, -9, 380, 0], [47, -15.5, 330, 620], [47, -19, 380, 680], [46, -23, 330, 780], [43.5, -12, 120, 700]] }],
moves: [
{ path: [[114.7, -3.8, 350], [106, -6.5, 420], [92, -4, 480], [78, 2, 520], [62, -2, 560], [50, -12, 610], [47.5, -18, 660]], label: 'de Borneo a Madagascar', color: CANOA, icon: 'barco', width: 5, rough: true },
{ path: [[113, -7, 150], [95, 4, 220], [80, 6, 280], [60, 12, 340], [46, 11.5, 400]], label: 'canela', color: OCRE, icon: 'barco', flow: true, width: 4, rough: true, until: 1000 },
{ path: [[38, -17, 800], [42, -17, 850], [45, -18.5, 900]], label: 'bantúes', color: NEGRO, icon: 'gente', width: 5, rough: true }
],
key: [['area', MAR, 'lenguas austronesias'], ['line', CANOA, 'viaje a Madagascar'], ['line', NEGRO, 'llegada desde África']],
sure: 'Que el malgache viene del sur de Borneo es seguro: lo prueban la lengua y el ADN. La fecha se sitúa entre los siglos V y VII. No se sabe si cruzaron el océano de un tirón o por la costa: la ruta dibujada es solo una posibilidad.',
sources: ['Malagasy people', 'Malagasy language', 'Madagascar', 'Austronesian peoples'],
beats: [
{ from: 100, to: 720, seconds: 14, box: [34, -32, 130, 24], text: 'Mientras unos iban hacia el este, otros cruzaron el Índico. Madagascar está al lado de África, pero sus primeros pobladores llegaron desde Borneo, a más de 7.000 kilómetros.' },
{ from: 730, to: 1300, seconds: 12, text: 'Después llegan africanos con ganado y se mezclan. Por eso los malgaches cultivan arroz en terrazas como en Asia, crían cebúes como en África y hablan una lengua prima del tagalo y del hawaiano.' }
] },

{ short: 'El gran triángulo', title: 'Tres siglos para poblar medio océano', world: true, sea: true, towns: ['samoa', 'tonga', 'fiyi', 'cook', 'tahiti', 'marquesas', 'hawai', 'rapanui', 'aotearoa', 'mangareva', 'nanmadol'],
areas: [{ label: 'Polinesia', color: MAR, grow: 30, names: [[205, -4, 1150]], at: [[184.8, -20, 330, 800], [188, -13.8, 330, 800], [200, -20.5, 330, 1005], [209.5, -17.2, 380, 1050], [215, -16.5, 330, 1100], [211, -23, 280, 1110], [220.5, -9.3, 330, 1120], [225, -23.1, 260, 1130], [250.6, -27.1, 260, 1200], [203, 20.6, 420, 1190], [175, -38.5, 480, 1285], [170, -44, 480, 1300], [183.5, -44, 200, 1480]] }],
moves: [
{ path: [[188, -14, 960], [194, -18, 985], [200, -21, 1010]], label: '', color: CANOA, icon: 'barco', width: 5, rough: true },
{ path: [[200.2, -21, 1025], [205, -19, 1040], [210.2, -17.6, 1055]], label: '', color: CANOA, icon: 'barco', width: 5, rough: true },
{ path: [[210.5, -17.3, 1080], [216, -14, 1100], [220.8, -9.6, 1120]], label: '', color: CANOA, icon: 'barco', width: 5, rough: true },
{ path: [[220.5, -8.5, 1150], [213, 5, 1175], [204.5, 18.8, 1200]], label: 'a Hawái', color: ROJO, icon: 'barco', width: 5, rough: true },
{ path: [[212, -18.5, 1110], [225, -23.2, 1140], [238, -25.5, 1175], [250.2, -27.1, 1205]], label: 'a Rapa Nui', color: ROJO, icon: 'barco', width: 5, rough: true },
{ path: [[209.5, -18, 1240], [200, -22.5, 1255], [186, -30, 1270], [175.8, -37, 1285]], label: 'a Nueva Zelanda', color: ROJO, icon: 'barco', width: 5, rough: true },
{ path: [[279.5, -3, 1160], [262, -7, 1180], [240, -9, 1200], [221.5, -9.8, 1220]], label: 'batata y genes de América', color: MORADO, icon: 'barco', width: 4, rough: true }
],
key: [['area', MAR, 'islas pobladas'], ['line', ROJO, 'los viajes más largos'], ['line', MORADO, 'contacto con Sudamérica']],
sure: 'Las fechas vienen de cientos de dataciones y son bastante firmes. El contacto con Sudamérica antes de Colón lo prueban la batata y el ADN, pero no se sabe quién viajó: la línea podría ir en el otro sentido.',
sources: ['Polynesian navigation', 'Polynesia', 'Pre-Columbian transoceanic contact theories', 'Māori people', 'Hōkūleʻa'],
beats: [
{ from: 940, to: 1140, seconds: 13, box: [165, -36, 236, 12], text: 'Tras mil años quietos, vuelven a zarpar en catamaranes de dos cascos. Leen las estrellas, el oleaje y el vuelo de los pájaros. Una nube parada en el horizonte es una isla.' },
{ from: 1145, to: 1330, seconds: 15, box: [160, -50, 290, 32], text: 'En menos de dos siglos encuentran Hawái, Rapa Nui y Nueva Zelanda, puntos perdidos en un océano mayor que todos los continentes juntos. Y alguien trae la batata de Sudamérica, con su nombre quechua: kumara.' }
] },

{ short: 'Mundos en una isla', title: 'Qué se hace cuando no hay más tierra', world: true, sea: true, towns: ['rapanui', 'hawai', 'tahiti', 'tonga', 'samoa', 'fiyi', 'aotearoa', 'nanmadol', 'yap', 'cook', 'marquesas'],
areas: [{ label: 'imperio marítimo de Tonga', color: '#a3271b', grow: 80, names: [[190, -25.5, 1250, 1600]], at: [[184.8, -20, 420, 1130, 1600], [188, -14, 330, 1200, 1500], [181, -17.5, 300, 1220, 1650], [183.8, -13.3, 220, 1250, 1600]] }, { label: 'reinos de Hawái', color: MAR, grow: 60, names: [[203, 25, 1450]], at: [[203, 20.6, 400, 1350]] }, { label: 'tribus maoríes', color: '#3f8f8a', grow: 40, names: [[164.5, -36.5, 1350]], at: [[175, -38.5, 450, 1290], [170, -44, 420, 1300]] }],
moves: [{ path: [[138.1, 9.4, 1300], [134.8, 7.6, 1330], [138.1, 9.6, 1360]], label: 'dinero de piedra', color: OCRE, icon: 'barco', rough: true, until: 1750 }],
events: [{ year: 1250, at: [250.6, -27.1], text: 'moáis, desde hacia 1250', kind: 'lugar', pulse: 60 }, { year: 1440, at: [169.5, -45.5], text: 'el moa se extingue, hacia 1440', kind: 'lugar', pulse: 40 }],
key: [['area', '#a3271b', 'influencia de Tonga'], ['area', MAR, 'Hawái'], ['area', '#3f8f8a', 'maoríes']],
sure: 'Los edificios y las estatuas están datados. El poder de Tonga se conoce por la tradición oral y por objetos hallados en otras islas, y su extensión es aproximada. La idea de que Rapa Nui se hundió sola por talar sus árboles está hoy muy discutida.',
sources: ['Nan Madol', 'Moai', 'Tuʻi Tonga Empire', 'Ancient Hawaii', 'Moa', 'History of Easter Island', 'Tapu (Polynesian culture)'],
beats: [
{ from: 1200, to: 1480, seconds: 14, box: [130, -48, 256, 30], text: 'En Micronesia construyen Nan Madol, una ciudad de basalto sobre un arrecife. En Rapa Nui levantan casi mil gigantes de piedra que representan a los antepasados y miran hacia el pueblo, no hacia el mar.' },
{ from: 1500, to: 1760, seconds: 13, text: 'Cada isla cuida lo que tiene con leyes sagradas: lo prohibido es tapu, y de ahí viene nuestra palabra tabú. También «tatuaje» es polinesia. No todo fue armonía: los maoríes acabaron con el moa, un ave de tres metros.' }
] },

{ short: 'Llegan los europeos', title: 'Epidemias, misioneros y ladrones de personas', world: true, sea: true, towns: ['guam', 'tahiti', 'hawai', 'rapanui', 'aotearoa', 'sidney', 'auckland', 'tonga', 'samoa', 'fiyi', 'lima', 'caledonia', 'marquesas'],
areas: [
{ label: 'Francia', color: '#4c80bd', grow: 4, names: [[213, -25.8, 1850], [161.8, -24, 1858]], at: [[210, -17, 480, 1842], [220.5, -9.3, 330, 1842], [225, -23, 280, 1881], [165.5, -21, 280, 1853]] },
{ label: 'Gran Bretaña', color: '#c97f8a', grow: 4, names: [[166.5, -48, 1842], [177.5, -23, 1880]], at: [[175, -38.5, 480, 1840], [170, -44, 460, 1840], [178.5, -17.6, 300, 1874], [184.8, -20.5, 200, 1900], [160, -9, 330, 1893], [174, 0.5, 280, 1892], [200, -20, 280, 1888]] },
{ label: 'España, luego Alemania', color: '#c7a52f', grow: 4, names: [[150, 9.8, 1700]], at: [[145, 14.5, 300, 1668], [138, 9, 260, 1886], [151.5, 7.3, 260, 1886], [158.3, 6.9, 220, 1886]] },
{ label: 'Estados Unidos', color: '#6f86a8', grow: 4, names: [[203, 25.4, 1899]], at: [[203, 20.6, 420, 1898], [189.3, -14.3, 110, 1900]] },
{ label: 'Chile', color: '#a3271b', grow: 4, names: [[250.6, -31, 1889]], at: [[250.6, -27.1, 220, 1888]] }],
moves: [
{ path: [[288, -52, 1520.95], [262, -28, 1521], [225, -14, 1521.05], [180, 6, 1521.12], [145, 13.4, 1521.2], [127, 10.5, 1521.25]], label: 'Magallanes', color: OCRE, icon: 'barco', until: 1700 },
{ path: [[285, -48, 1769], [240, -30, 1769.15], [210.5, -17.6, 1769.3], [200, -32, 1769.6], [178, -38.5, 1769.8], [168, -44, 1770.2], [151.5, -34, 1770.35]], label: 'Cook, con Tupaia', color: AZUL, icon: 'barco', until: 1830 },
{ path: [[250, -26.8, 1862.9], [265, -20, 1863], [282, -12.3, 1863.1]], label: 'esclavos al Perú', color: NEGRO, icon: 'gente', width: 5, flow: true, until: 1905 }
],
events: [{ year: 1779.1, at: [204, 19.5], text: 'muere Cook, 1779', kind: 'batalla', until: 1830, pulse: 4 }, { year: 1840.1, at: [174.1, -35.3], text: 'tratado de Waitangi, 1840', kind: 'lugar', until: 1905, pulse: 4 }],
key: [['line', AZUL, 'primer viaje de Cook'], ['line', NEGRO, 'secuestrados'], ['area', '#4c80bd', 'Francia'], ['area', '#c97f8a', 'Gran Bretaña'], ['area', '#6f86a8', 'Estados Unidos']],
sure: 'Viajes, tratados y anexiones están documentados. Las manchas de colores en el mar solo sirven para que se vean islas muy pequeñas: no son fronteras. La población anterior a los europeos se estima, y las cifras varían mucho.',
sources: ['First voyage of James Cook', 'Tupaia (navigator)', 'Treaty of Waitangi', 'Blackbirding', 'Overthrow of the Hawaiian Kingdom', 'History of Easter Island'],
beats: [
{ from: 1520.8, to: 1700, seconds: 12, box: [118, -50, 290, 30], text: 'Magallanes cruza el Pacífico sin ver casi ninguna isla. Durante dos siglos los europeos pasan de largo o se pierden donde los polinesios iban y volvían.' },
{ from: 1768.8, to: 1800, seconds: 14, box: [140, -49, 262, 28], text: 'Cook lleva a bordo a Tupaia, un navegante de Raiatea que dibuja de memoria un mapa con decenas de islas. En Nueva Zelanda, a 4.000 kilómetros de su casa, entiende a los maoríes.' },
{ from: 1835, to: 1902, seconds: 14, box: [135, -50, 290, 30], text: 'Las enfermedades matan en muchas islas a más de la mitad de la gente. En 1862 barcos peruanos se llevan a unos 1.500 rapanui, casi la mitad de la isla, y con ellos a los últimos que sabían leer su escritura.' }
] },

{ short: 'El Pacífico de hoy', title: 'Bombas, turistas y un mar que sube', world: true, sea: true, towns: ['bikini', 'mururoa', 'hawai', 'tahiti', 'aotearoa', 'rapanui', 'tuvalu', 'kiribati', 'samoa', 'tonga', 'fiyi', 'guam', 'sidney', 'auckland', 'tokio', 'caledonia'],
areas: [{ label: 'dominio japonés, 1942', color: '#8a5fa8', grow: 0.8, names: [[152, 21, 1942, 1944]], at: [[140, 36, 700, 1938, 1945], [145, 15, 700, 1938, 1944], [158, 7, 900, 1938, 1944], [170, 8, 700, 1938, 1943.9], [150, -5, 600, 1942, 1944], [160, -8, 400, 1942.3, 1943], [122, 12, 800, 1941.95, 1945], [115, 0, 900, 1942, 1945], [173, 1.5, 350, 1941.95, 1943.8]] }, { label: 'islas a pocos metros del mar', color: '#2f7fb0', grow: 6, names: [[179.5, 5.2, 2004]], at: [[179.2, -8.3, 380, 1998], [173.2, 1, 480, 1998], [170, 8.6, 480, 1998]] }],
moves: [
{ path: [[150, 38, 1941.88], [178, 40, 1941.91], [201.8, 22, 1941.935]], label: 'Pearl Harbor', color: '#5a2f7a', icon: 'barco', until: 1943.5 },
{ path: [[160.2, -9.4, 1942.6], [173, 1.5, 1943.88], [170, 9, 1944.1], [145.7, 15.2, 1944.5], [141.3, 24.8, 1945.15], [128, 26.5, 1945.3]], label: 'Estados Unidos, isla a isla', color: AZUL, icon: 'barco', until: 1950 },
{ path: [[202.4, 20.5, 1976.33], [206, 5, 1976.37], [210.4, -17.3, 1976.42]], label: 'Hōkūleʻa', color: CANOA, icon: 'barco', width: 5 },
{ path: [[188, -14.5, 1958], [183, -27, 1964], [175.2, -36.5, 1970]], label: 'emigración', color: OCRE, icon: 'gente', flow: true, width: 5 }
],
events: [{ year: 1946.5, at: [165.4, 11.6], text: '23 bombas atómicas, 1946-1958', kind: 'batalla', until: 1990, pulse: 6 }, { year: 1966.5, at: [221.1, -21.8], text: 'pruebas francesas, 1966-1996', kind: 'batalla', until: 2008, pulse: 6 }],
key: [['area', '#8a5fa8', 'Japón en 1942'], ['line', AZUL, 'avance de Estados Unidos'], ['battle', ROJO, 'pruebas nucleares'], ['line', CANOA, 'viaje de la Hōkūleʻa'], ['area', '#2f7fb0', 'atolones muy bajos']],
sure: 'Las fechas de la guerra y de las pruebas son exactas. La zona japonesa está dibujada con manchas, a grandes rasgos. Cuánto y cuándo afectará el mar a cada atolón depende de la isla y se sigue estudiando.',
sources: ['Pacific War', 'Nuclear testing at Bikini Atoll', 'French nuclear testing at Mururoa', 'Hōkūleʻa', 'Hawaiian Renaissance', 'Māori language revival', 'Climate change in Tuvalu'],
beats: [
{ from: 1941.4, to: 1945.6, seconds: 14, box: [108, -28, 214, 44], text: 'Japón y Estados Unidos se pelean por islas que no eran de ninguno de los dos. A los isleños nadie les pregunta.' },
{ from: 1946, to: 1975, seconds: 13, box: [135, -45, 250, 32], text: 'Las potencias usan los atolones para probar bombas atómicas. Los vecinos de Bikini aún no han podido volver. Samoanos y tonganos emigran a Auckland, hoy la mayor ciudad polinesia del mundo.' },
{ from: 1976, to: 2023, seconds: 15, box: [150, -48, 256, 30], text: 'En 1976 una canoa como las antiguas va de Hawái a Tahití sin instrumentos y demuestra que era posible. Vuelven la lengua, los tatuajes y el orgullo. La haka maorí la conoce todo el mundo. Y el mar, su camino, empieza a comerse las islas más bajas.' }
] }
] };
})();
