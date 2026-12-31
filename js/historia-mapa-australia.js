/* Australia and New Guinea. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var ABO = '#b5622e', PAPUA = '#3f8f5b', COLONO = '#c98a9a', AUSTR = '#4c80bd';
var TODO = [109, -45, 158, 0], SUR = [112, -44.5, 156, -9], NG = [128, -13, 156, 1];
var PAMA = [[128, -26, 700], [135, -30, 650], [143, -24, 700], [146, -33, 600], [120, -29, 550], [118, -23, 450], [143, -17, 350], [150, -29, 400], [139, -34, 350], [144.5, -37, 300], [117, -32.5, 330], [136, -20, 400]];
function pama(a, b) { return PAMA.map(function (p) { return p.concat([a, b]); }); }
(window.RELATOS = window.RELATOS || {})['australia'] = {
title: 'Australia y Nueva Guinea', maps: ['oceania', 'australia'], rivers: ['Murray', 'Darling', 'Murrumbidgee', 'Fly', 'Sepik', 'Mamberamo', 'Cooper Creek', 'Diamantina', 'Fitzroy', 'Flinders', 'Lachlan', 'Digul', 'Ramu'],
lead: 'Las culturas vivas más antiguas del mundo y la isla con más lenguas del planeta. Las dos quedaron fuera de casi todos los libros de historia. Seis mapas.',
towns: [
[132.9, -12.5, [[-60000, 'Madjedbebe', 2], [1000, '', 0]], 'madjed'], [143, -33.7, [[-40000, 'lago Mungo', 2], [1000, '', 0]], 'mungo'], [141.88, -38.1, [[-4600, 'Budj Bim', 2]], 'budj'], [144.33, -5.78, [[-8000, 'pantano de Kuk', 2], [1500, '', 0]], 'kuk'], [131.04, -25.34, [[-28000, 'Uluru', 2]], 'uluru'], [150.8, -5.5, [[-1400, 'obsidiana de Talasea', 1], [500, '', 0]], 'talasea'], [147.2, -9.45, [[1885, 'Port Moresby', 4]], 'moresby'], [119.42, -5.15, [[1500, 'Macasar', 3]], 'macasar'], [136.8, -12.2, [[1700, 'Yirrkala', 2]], 'yirrkala'],
[151.2, -33.86, [[1788, 'Sídney', 4], [1900, 'Sídney', 5]], 'sidney'], [147.33, -42.88, [[1804, 'Hobart', 3]], 'hobart'], [144.96, -37.81, [[1835, 'Melbourne', 4], [1900, 'Melbourne', 5]], 'melbourne'], [115.86, -31.95, [[1829, 'Perth', 3], [1950, 'Perth', 4]], 'perth'], [138.6, -34.93, [[1836, 'Adelaida', 3]], 'adelaida'], [153.03, -27.47, [[1825, 'Brisbane', 3], [1950, 'Brisbane', 4]], 'brisbane'], [130.84, -12.46, [[1869, 'Darwin', 3]], 'darwin'], [143.85, -37.56, [[1851, 'Ballarat', 3], [1900, '', 0]], 'ballarat'], [149.13, -35.28, [[1913, 'Canberra', 3]], 'canberra'], [148, -40.2, [[1833, 'isla Flinders', 1], [1850, '', 0]], 'flinders'], [130.8, -17.4, [[1966, 'Wave Hill', 2]], 'wavehill'],
[138.95, -4.08, [[1930, 'valle de Baliem', 2]], 'baliem'], [140.7, -2.53, [[1910, 'Jayapura', 3]], 'jayapura'], [147.7, -9.0, [[1942, 'Kokoda', 2], [1950, '', 0]], 'kokoda'], [155.5, -6.2, [[1972, 'Bougainville', 2]], 'bougain'], [137, -4.1, [[1973, 'mina de Grasberg', 2]], 'grasberg'], [145.4, -5.9, [[1930, 'Goroka', 2]], 'goroka']
],
scenes: [
{ short: 'Los primeros', title: 'El primer gran viaje por mar', towns: ['madjed', 'mungo'],
polities: {},
areas: [{ label: 'gente', color: ABO, grow: 12000, names: [[133.5, -21, -44000]], at: [[133, -13, 461, -60000], [140, -7, 560, -52000], [128, -17, 532, -55000], [143, -6, 461, -48000], [120, -22, 630, -50000], [142, -17, 588, -50000], [117, -31, 588, -48000], [147, -24, 630, -48000], [135, -24, 700, -45000], [144, -33, 728, -46000], [136, -32, 560, -46000], [147, -41, 308, -40000], [151, -31, 420, -45000], [125, -28, 588, -44000]] }],
moves: [
{ path: [[118, -9, -63000], [124, -9.6, -61500], [130, -12, -60000]], label: 'por Timor', color: ROJO, icon: 'barco', rough: true, width: 5, until: -30000 },
{ path: [[121, -2, -57000], [128, -2, -55000], [134, -3, -53000]], label: 'por las Molucas', color: ROJO, icon: 'barco', rough: true, width: 5, until: -30000 },
{ path: [[131, -14, -57000], [122, -19, -53000], [115.5, -28, -50000], [118, -34, -48000]], label: '', color: OCRE, icon: 'gente', rough: true },
{ path: [[134, -13, -57000], [145, -17, -52000], [151, -27, -48000], [148.5, -37, -44000], [147, -42, -40000]], label: '', color: OCRE, icon: 'gente', rough: true }
],
names: [[137, -10.3, 'entonces, tierra firme', -58000, -12000], [133.5, -10.8, '', -60000, -59000]],
key: [['line', ROJO, 'cruces por mar'], ['line', OCRE, 'recorrido probable'], ['area', ABO, 'zonas pobladas']],
sure: 'Que cruzaron el mar es seguro: nunca hubo puente de tierra desde Asia. La fecha se discute, entre hace 65.000 y 50.000 años, y las rutas son modelos. El mapa enseña la costa de hoy: entonces el mar estaba mucho más bajo y Australia, Tasmania y Nueva Guinea eran una sola tierra.',
sources: ['Aboriginal Australians', 'Madjedbebe', 'Sahul', 'Lake Mungo remains', 'Prehistory of Australia'],
beats: [
{ from: -64000, to: -52000, seconds: 13, box: [110, -34, 160, 1], text: 'Cuando en Europa solo hay neandertales, alguien se echa al mar sin ver tierra al otro lado. Son decenas de kilómetros, y tienen que cruzar familias enteras para poder quedarse.' },
{ from: -51000, to: -12000, seconds: 14, box: TODO, text: 'En unos miles de años llegan a todos los rincones. En el lago Mungo entierran a un hombre cubierto de ocre hace unos 40.000 años: uno de los funerales más antiguos que se conocen.' }
] },

{ short: 'Sube el mar', title: 'Tres tierras y una memoria', towns: ['kuk', 'budj', 'uluru', 'mungo', 'talasea'],
polities: {},
areas: [
{ label: 'huertos de taro y plátano', color: PAPUA, grow: 1500, names: [[139, -7.2, -6500]], at: [[144.3, -5.8, 170, -8000], [141.5, -5.2, 170, -6000], [138.8, -4.1, 170, -5000], [146.3, -6.8, 150, -4500]] },
{ label: 'criaderos de anguilas', color: AUSTR, names: [[141.5, -39.6, -4600]], at: [[142, -38, 110, -4600]] },
{ label: 'lenguas pama-ñunganas', color: ABO, grow: 900, names: [[134, -27, -2000]], at: [[140, -17.5, 200, -3800], [143, -21, 420, -3400], [144, -29, 480, -2900], [150, -29, 330, -2700], [146, -35.5, 330, -2500], [136, -29, 520, -2400], [136, -20.5, 330, -2400], [127, -26, 600, -2000], [118.5, -24, 450, -1700], [118, -31.5, 380, -1500]] },
{ label: 'otras veinte familias', color: MORADO, names: [[126.3, -13.4, -3000]], at: [[133, -13.8, 260, -6000], [126.5, -16.5, 260, -6000]] }
],
moves: [
{ path: [[122, -9.5, -2300], [128, -11.5, -2150], [131.5, -14, -2000]], label: 'llega el dingo', color: ROJO, icon: 'barco', rough: true, until: -600 },
{ path: [[141, -18, -3600], [143, -25, -3000], [135, -28, -2500], [122, -27, -1900]], label: '', color: OCRE, icon: 'gente', rough: true, width: 5 },
{ path: [[134, -1, -1500], [142, -2.5, -1400], [150, -4.5, -1300]], label: 'navegantes austronesios', color: AZUL, icon: 'barco', width: 5 }
],
events: [{ year: -8000, at: [142.2, -10], text: 'el mar corta el paso a Nueva Guinea', kind: 'lugar', until: -4500, pulse: 700 }, { year: -9500, at: [146.2, -40], text: 'Tasmania queda aislada', kind: 'lugar', until: -4500, pulse: 700 }],
key: [['area', PAPUA, 'agricultura'], ['area', ABO, 'gran familia de lenguas'], ['area', MORADO, 'otras familias'], ['area', AUSTR, 'pesca con canales de piedra']],
sure: 'La agricultura de Kuk y los canales de Budj Bim están fechados por excavación. Que las lenguas pama-ñunganas se extendieran así, desde el golfo de Carpentaria y en esas fechas, es la hipótesis más aceptada, no una certeza.',
sources: ['Kuk Swamp', 'Budj Bim', 'Pama–Nyungan languages', 'Dingo', 'Songline', 'The Dreaming', 'Torres Strait'],
beats: [
{ from: -11000, to: -5000, seconds: 13, box: TODO, text: 'Acaba el hielo y el mar sube más de cien metros. Pueblos de toda la costa australiana cuentan todavía historias sobre aquella tierra que se tragó el agua. En Nueva Guinea inventan la agricultura casi a la vez que en Oriente Próximo.' },
{ from: -4500, to: 0, seconds: 15, text: 'En Australia no hace falta arar. Queman el monte por partes para que vuelva la caza y crían anguilas en canales. Aprenden el mapa cantando: cada canción recorre un camino y dice dónde hay agua.' }
] },

{ short: 'Mil lenguas', title: 'El lugar más diverso de la Tierra', towns: ['macasar', 'yirrkala', 'uluru', 'budj'],
polities: { 'Sultanate of Bone': ['Bone', '#c79a2b', []], 'Dutch East India Company': ['Compañía holandesa', '#d08a2a', []] },
areas: [
{ label: 'más de mil lenguas', color: PAPUA, names: [[138.5, -6.9, 1400]], at: [[133, -2.5, 230, 1300], [138, -4.5, 330, 1300], [142.5, -5.5, 330, 1300], [146, -7.5, 260, 1300], [148.5, -9.6, 170, 1300], [151, -5, 170, 1300]] },
{ label: 'más de 250 lenguas', color: ABO, names: [[134, -26, 1400]], at: pama(1300).concat([[133, -13.8, 280, 1300], [126.5, -16.5, 280, 1300], [146.7, -42, 160, 1300]]) }
],
moves: [
{ path: [[119.6, -5.6, 1700], [124.5, -8.8, 1712], [130, -11, 1725], [136.5, -11.9, 1740]], label: 'pescadores de Macasar', color: AZUL, icon: 'barco', flow: true, width: 5 },
{ path: [[112, -15, 1642], [113, -38, 1642.4], [140, -44, 1642.8], [150, -43.5, 1642.95]], label: 'Tasman, 1642', color: OCRE, icon: 'barco', until: 1710 },
{ path: [[158, -38, 1770.2], [151.5, -34, 1770.33], [153.6, -26, 1770.4], [146, -16.5, 1770.5], [142.3, -10.6, 1770.65]], label: 'Cook, 1770', color: ROJO, icon: 'barco' }
],
key: [['area', PAPUA, 'Nueva Guinea'], ['area', ABO, 'Australia y Tasmania'], ['flow', AZUL, 'comercio de pepino de mar'], ['line', ROJO, 'Cook']],
sure: 'El número de lenguas es bastante firme. Cuánta gente vivía en Australia en 1788 no lo es: los cálculos van de 300.000 a más de un millón. El inicio del comercio con Macasar se suele poner hacia 1700 o antes.',
sources: ['Languages of Papua New Guinea', 'Australian Aboriginal languages', 'Makassan contact with Australia', 'Janszoon voyage of 1605–1606', 'First voyage of James Cook', 'Terra nullius'],
beats: [
{ from: 1350, to: 1690, seconds: 12, box: TODO, text: 'Una de cada siete lenguas del mundo se habla en Nueva Guinea. Montañas, selva y huertos propios: cada valle podía vivir sin el de al lado. En Australia, lo normal era hablar tres o cuatro.' },
{ from: 1695, to: 1775, seconds: 14, text: 'Los pescadores de Macasar llegan cada año a comprar pepino de mar para China, comercian y se van. Cook hace otra cosa: planta una bandera y declara que la tierra es de su rey, como si no viviera nadie.' }
] },

{ short: 'La invasión', title: 'Una cárcel sobre la casa de otros', towns: ['sidney', 'hobart', 'melbourne', 'perth', 'adelaida', 'brisbane', 'darwin', 'ballarat', 'flinders'],
polities: {},
areas: [
{ label: 'tierra aborigen', grow: 30, color: ABO, names: [[131, -24, 1788, 1885]], at: [[133, -13.8, 378, 1780], [126.5, -16.5, 405, 1780, 1890], [146.7, -42, 216, 1780, 1831], [150.3, -31, 513, 1780, 1832], [146, -33, 675, 1780, 1845], [144.5, -37, 405, 1780, 1842], [139, -34, 472, 1780, 1850], [117, -32.5, 445, 1780, 1845], [150, -25.5, 540, 1780, 1858], [143.5, -23, 742, 1780, 1870], [143, -16.5, 472, 1780, 1880], [118, -23.5, 580, 1780, 1875], [120.5, -29, 675, 1780, 1895], [135, -29.5, 810, 1780, 1880], [128.5, -25, 877, 1780], [136, -20, 607, 1780, 1892]] },
{ label: 'tierra de los colonos', color: '#7a8fc0', grow: 14, names: [[146.8, -31.8, 1840]], at: [[151, -33.7, 90, 1789], [147, -42.3, 120, 1806], [149.5, -32.6, 250, 1822], [148, -35, 250, 1832], [152, -27.5, 220, 1842], [144.5, -37.2, 250, 1838], [138.7, -34.3, 220, 1840], [116.2, -32, 170, 1834], [145, -32, 450, 1850], [148, -24, 450, 1862], [143, -21, 450, 1870], [118, -28, 400, 1886], [117.5, -22.5, 300, 1872], [137, -29.5, 420, 1876], [135, -18.5, 330, 1886], [126.5, -17.5, 230, 1890]] }
],
moves: [
{ path: [[110, -40, 1787.8], [135, -45.5, 1787.93], [150, -44, 1788], [151.4, -34, 1788.07]], label: 'primera flota de presos', color: ROJO, icon: 'barco', width: 5, until: 1815 },
{ path: [[112, -39.5, 1851.5], [130, -41.5, 1852], [144, -38.6, 1852.5]], label: 'fiebre del oro', color: OCRE, icon: 'barco', flow: true, width: 5, until: 1885 }
],
events: [{ year: 1789.3, at: [151.2, -33.86], text: 'viruela, 1789', kind: 'batalla', until: 1812, pulse: 6 }, { year: 1828, at: [147, -42.1], text: 'Guerra Negra en Tasmania', kind: 'batalla', until: 1850, pulse: 6 }, { year: 1838.4, at: [150.6, -29.8], text: 'matanza de Myall Creek, 1838', kind: 'batalla', until: 1860, pulse: 5 }],
key: [['area', ABO, 'tierra aborigen'], ['area', '#7a8fc0', 'granjas y ciudades británicas'], ['line', ROJO, 'presos'], ['flow', OCRE, 'buscadores de oro']],
sure: 'Las fundaciones y las grandes matanzas están documentadas. El avance de los ganaderos es aproximado. El origen de la viruela de 1789 se discute. Los muertos de la guerra de frontera se calculan en decenas de miles y no hay una cifra cerrada.',
sources: ['First Fleet', 'Convicts in Australia', 'Australian frontier wars', 'Black War', 'Myall Creek massacre', 'Australian gold rushes', 'Smallpox in Australia'],
beats: [
{ from: 1786, to: 1842, seconds: 15, box: SUR, text: 'Londres pierde América y manda aquí a sus presos: más de 160.000 en ochenta años. Al año de llegar, la viruela mata a media población de la zona de Sídney. En Tasmania cazan a los isleños casi hasta el último.' },
{ from: 1846, to: 1900, seconds: 14, text: 'La oveja y el oro llenan el país de colonos. Cada pozo de agua que ocupa un rebaño es un pueblo que se queda sin beber. En un siglo, la población aborigen cae a menos de una quinta parte.' }
] },

{ short: 'Dos países nuevos', title: 'Repartirse una isla sin conocerla', towns: ['moresby', 'jayapura', 'baliem', 'kokoda', 'goroka', 'sidney', 'canberra', 'darwin', 'brisbane', 'melbourne', 'perth'],
polities: { 'Dutch East Indies': ['Indias Holandesas', '#d08a2a', []], 'German Empire': ['Alemania', '#5a5450', []], 'British Colonial Empire': ['Imperio británico', COLONO, []], 'British Empire': ['Imperio británico', COLONO, []], 'Commonwealth of Australia': ['Australia', AUSTR, []], 'Empire of Japan': ['Imperio japonés', ROJO, []], 'Territory of Papua and New Guinea': ['Papúa y Nueva Guinea (de Australia)', '#7aa0c8', []], 'Republic of Indonesia': ['Indonesia', '#c0605a', []], 'French Fourth Republic': '#7a8fc0', 'French Fifth Republic': '#7a8fc0' },
moves: [
{ path: [[147, -6.8, 1930.3], [145.4, -6, 1930.8], [144.2, -5.8, 1933.3]], label: 'buscadores de oro', color: OCRE, icon: 'gente', until: 1941 },
{ path: [[150, 0.5, 1942], [152, -4, 1942.1], [148.2, -8.6, 1942.6], [147.6, -9.2, 1942.72]], label: 'Japón', color: ROJO, icon: 'ejercito', until: 1948 },
{ path: [[147.2, -9.5, 1942.75], [147.8, -8.8, 1942.88], [146, -5.5, 1944]], label: 'australianos y papúes', color: AZUL, icon: 'ejercito', until: 1948 }
],
events: [{ year: 1942.12, at: [130.84, -12.46], text: 'Japón bombardea Darwin, 1942', kind: 'batalla', until: 1950, pulse: 2 }, { year: 1938.6, at: [138.95, -4.08], text: '50.000 personas que nadie esperaba, 1938', kind: 'lugar', until: 1948, pulse: 2 }],
key: [['area', '#d08a2a', 'Holanda'], ['area', '#5a5450', 'Alemania'], ['area', AUSTR, 'Australia'], ['line', ROJO, 'avance japonés'], ['line', OCRE, 'expediciones al interior']],
sure: 'Fronteras y batallas documentadas. Las líneas del reparto se trazaron desde fuera: en el interior de la isla casi nadie supo que tenía dueño hasta los años treinta. El conjunto de datos no recoge bien la ocupación japonesa.',
sources: ['Territory of New Guinea', 'German New Guinea', 'White Australia policy', 'Stolen Generations', 'Kokoda Track campaign', 'Baliem Valley', 'First Contact (1983 film)'],
beats: [
{ from: 1886, to: 1928, seconds: 13, box: TODO, text: 'Holandeses, alemanes y británicos parten Nueva Guinea con regla. Australia se une en 1901, y una de sus primeras leyes cierra la puerta a quien no sea blanco. A miles de niños aborígenes los separan de sus familias para «blanquearlos».' },
{ from: 1929, to: 1950, seconds: 14, box: NG, text: 'Los mapas dan por vacías las montañas del centro. En 1930 unos buscadores de oro encuentran allí cerca de un millón de personas con huertos de siglos. Doce años después, la guerra mundial pasa por encima.' }
] },

{ short: 'Lo que queda', title: 'Recuperar el nombre y la tierra', towns: ['uluru', 'canberra', 'sidney', 'melbourne', 'perth', 'brisbane', 'adelaida', 'darwin', 'hobart', 'moresby', 'jayapura', 'wavehill', 'yirrkala', 'bougain', 'grasberg', 'budj'],
polities: { 'Commonwealth of Australia': ['Australia', AUSTR, []], 'Territory of Papua and New Guinea': ['Papúa y Nueva Guinea (de Australia)', '#7aa0c8', []], 'Papua New Guinea': ['Papúa Nueva Guinea', PAPUA, []], 'Republic of Indonesia': ['Indonesia', '#c0605a', []], 'French Fifth Republic': ['', '#7a8fc0', []], 'Solomon Islands': ['Islas Salomón', '#c79a2b', []], 'Vanuatu': ['Vanuatu', '#8a9a5a', []], 'East Timor': ['Timor Oriental', '#a3764a', []], 'New Zealand': ['Nueva Zelanda', '#7a9a8a', []] },
areas: [{ label: 'tierra devuelta', color: '#e0a050', grow: 18, names: [[128.5, -23, 1995]], at: [[134.5, -12.9, 230, 1977], [131, -21, 330, 1979], [130.5, -25.8, 300, 1982], [126, -25.5, 330, 1995], [125, -17, 250, 1998], [124, -21.5, 330, 2000], [142.8, -14, 170, 1998], [128.8, -29.3, 230, 1985], [121, -23.5, 200, 2005]] }],
moves: [
{ path: [[116, -6, 1968], [126, -5, 1978], [138, -3.4, 1990]], label: 'colonos de Java', color: ROJO, icon: 'barco', flow: true, width: 5 }
],
events: [{ year: 1966.6, at: [130.8, -17.4], text: 'huelga de Wave Hill, 1966', kind: 'lugar', until: 1982, pulse: 3 }, { year: 1969.6, at: [138, -5.6], text: 'votan 1.025 elegidos, 1969', kind: 'batalla', until: 1986, pulse: 3 }, { year: 1992.4, at: [144.05, -9.92], text: 'caso Mabo, 1992', kind: 'lugar', until: 2015, pulse: 3 }],
key: [['area', '#e0a050', 'tierra aborigen reconocida'], ['area', PAPUA, 'Papúa Nueva Guinea'], ['area', '#c0605a', 'Indonesia'], ['flow', ROJO, 'colonos indonesios']],
sure: 'Leyes, sentencias y fechas son exactas. Las tierras devueltas se dibujan de forma aproximada: los mapas legales son mucho más detallados. En la Papúa indonesia la prensa entra con dificultad y las cifras de muertos varían mucho.',
sources: ['1967 Australian referendum', 'Mabo v Queensland (No 2)', 'Wave Hill walk-off', '2023 Australian Indigenous Voice referendum', 'Act of Free Choice', 'Papua conflict', 'Tok Pisin', 'Papua New Guinea'],
beats: [
{ from: 1960, to: 1990, seconds: 14, box: TODO, text: 'En 1967, el 91 % de los australianos vota contar a los aborígenes como habitantes de su propio país. Papúa Nueva Guinea se independiza en 1975. La otra mitad de la isla pasa a Indonesia con una votación a mano alzada de mil personas elegidas.' },
{ from: 1991, to: 2024, seconds: 15, text: 'Un isleño, Eddie Mabo, consigue que los jueces admitan que Australia nunca estuvo vacía. En 2023 el país rechaza darles una voz propia en el Parlamento. De sus lenguas vienen «canguro» y «koala». Y su pintura, la más antigua, es hoy arte contemporáneo.' }
] }
] };
})();
