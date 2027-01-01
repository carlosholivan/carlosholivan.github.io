/* Lost, mixed and revived languages. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var NAH = '#c2673a', MAY = '#3f9a63', QUE = '#8a6fc0', AYM = '#35a3a3', GUA = '#d9b310', ARA = '#a3314f', MAP = '#3f8fb5', CRI = '#d9748f', NAV = '#e08a1e';
var AMERICA = [-122, -50, -32, 36], TIERRA = [-165, -50, 178, 70];
(window.RELATOS = window.RELATOS || {})['lenguas-vivas'] = {
title: 'Lenguas de América, criollas y renacidas', maps: ['mundo', 'sudamerica', 'mesoamerica', 'norteamerica'], rank: 2,
lead: 'Las lenguas que había en América, las que nacieron en los barcos de esclavos y las que vuelven de la muerte. Cinco mapas.',
towns: [
[-99.13, 19.43, [[1325, 'Tenochtitlan', 5], [1522, 'México', 5]], 'mexico'], [-71.97, -13.52, [[1200, 'Cuzco', 4]], 'cuzco'], [-88.57, 20.68, [[900, 'Chichén Itzá', 3], [1450, '', 0]], 'chichen'], [-91, 14.6, [[1524, 'Guatemala', 4]], 'guate'], [-57.6, -25.3, [[1537, 'Asunción', 4]], 'asun'], [-38.5, -12.97, [[1549, 'Salvador', 4]], 'salvador'], [-48.5, -1.45, [[1616, 'Belém', 3]], 'belem'], [-70, 18.5, [[1498, 'Santo Domingo', 3]], 'sd'], [-77.04, -12.05, [[1535, 'Lima', 4]], 'lima'], [-73, -36.8, [[1550, 'Concepción', 3]], 'conce'], [-55, -27.2, [[1610, 'misiones jesuitas', 3], [1768, '', 0]], 'mision'], [-74.07, 4.71, [[1538, 'Bogotá', 4]], 'bogota'], [-75.55, 10.4, [[1533, 'Cartagena', 4]], 'carta'],
[-72.34, 18.54, [[1749, 'Puerto Príncipe', 4]], 'pp'], [-76.8, 18, [[1692, 'Kingston', 3]], 'kingston'], [-68.95, 12.1, [[1634, 'Curazao', 3]], 'cura'], [-55.2, 5.85, [[1651, 'Paramaribo', 3]], 'para'], [-90.07, 29.95, [[1718, 'Nueva Orleans', 4]], 'no'], [57.5, -20.2, [[1735, 'Mauricio', 3]], 'mauri'], [-23.6, 15, [[1462, 'Cabo Verde', 3]], 'cv'], [147.2, -9.45, [[1900, 'Port Moresby', 4]], 'moresby'], [2.1, 6.35, [[1680, 'Ouidah', 3]], 'ouidah'], [-79.9, 32.8, [[1690, 'Charleston', 3]], 'charl'],
[-110, 36.3, [[1400, 'país navajo', 2]], 'navajo'], [-157.9, 21.3, [[1850, 'Honolulu', 4]], 'hono'], [174.8, -41.3, [[1840, 'Wellington', 4]], 'well'], [-5.5, 50.1, [[1300, 'Cornualles', 2]], 'corn'], [-4, 53, [[1000, 'Gales', 2]], 'gales'], [-2.9, 43.2, [[1300, 'País Vasco', 2]], 'vasco'], [35.2, 31.78, [[1000, 'Jerusalén', 4]], 'jeru'], [151.2, -33.9, [[1788, 'Sídney', 4]], 'sidney'], [25.7, 66.5, [[1800, 'país sami', 2]], 'sami'], [-71.1, 41.7, [[1600, 'wampanoag', 2]], 'wampa'], [143, 43.4, [[1870, 'ainus', 2]], 'ainu']
],
scenes: [
{ short: 'América hacia 1500', title: 'Dos mil lenguas', towns: ['mexico', 'cuzco', 'chichen'],
areas: [
{ label: 'náhuatl y parientes', color: NAH, grow: 100, names: [[-103, 23.5, 1000]], at: [[-98.8, 19.3, 260, 900], [-105.5, 25, 420, 900], [-112, 38, 520, 900], [-89, 13.7, 90, 1000]] },
{ label: 'mayas', color: MAY, grow: 100, names: [[-87, 18.5, 900]], at: [[-89.3, 19.8, 210, 600], [-91, 15.6, 180, 600]] },
{ label: 'quechua', color: QUE, grow: 80, names: [[-80.5, -10, 1000]], at: [[-76, -11, 260, 700], [-73, -14, 260, 1200], [-78.5, -3, 260, 1440], [-78.5, 0, 160, 1480], [-65.5, -18.5, 220, 1470]] },
{ label: 'aimara', color: AYM, grow: 80, names: [[-71.5, -18.6, 1000]], at: [[-69, -16.5, 220, 700]] },
{ label: 'tupí y guaraní', color: GUA, grow: 120, names: [[-46, -18, 900], [-56, -24, 900]], at: [[-56, -24.5, 420, 600], [-50, -27, 300, 700], [-42, -20, 260, 800], [-38, -12, 230, 900], [-37, -7, 190, 900], [-45, -3, 300, 900], [-62, -11, 380, 500]] },
{ label: 'arahuacas y taíno', color: ARA, grow: 120, names: [[-67, 21, 900], [-69, 2.5, 900]], at: [[-70.5, 18.9, 190, 700], [-76.5, 20.8, 260, 800], [-66.4, 18.2, 110, 700], [-67, 3, 380, 500], [-72, -10, 220, 500], [-72, 11.8, 90, 900]] },
{ label: 'caribes', color: '#a59a3a', grow: 120, names: [[-60, 6.3, 900]], at: [[-62, 5.5, 380, 700], [-61.3, 14.5, 120, 1200]] },
{ label: 'mapudungun', color: MAP, grow: 120, names: [[-75.5, -39.5, 900]], at: [[-72.3, -38.5, 260, 700]] },
{ label: 'chibchas', color: '#4668b0', grow: 120, names: [[-77.5, 6.5, 900]], at: [[-73.5, 5.5, 160, 700], [-82.5, 9, 200, 700], [-73.7, 10.8, 90, 800]] },
{ label: 'atabascanas', color: NAV, grow: 120, names: [[-107, 34, 1450]], at: [[-108.5, 35.5, 260, 1400]] }],
key: [['area', NAH, 'yuto-nahuas'], ['area', MAY, 'mayas'], ['area', QUE, 'quechua'], ['area', GUA, 'tupí-guaraníes'], ['area', ARA, 'arahuacas'], ['area', MAP, 'mapuche']],
sure: 'Se calculan entre mil y dos mil lenguas, de más de cien familias. Aquí solo caben las mayores. Las manchas de los pueblos que no escribían se deducen de lo que apuntaron los europeos después.',
sources: ['Indigenous languages of the Americas', 'Nahuatl', 'Quechuan languages', 'Tupi–Guarani languages', 'Taíno language', 'Mapuche language', 'Evidentiality'],
beats: [
{ from: 1100, to: 1350, seconds: 12, box: AMERICA, text: 'Cada lengua obliga a fijarse en algo. En quechua, al contar una cosa hay que marcar si la viste tú o te la contaron. En maya yucateco, el verbo cuida si la acción está acabada más que cuándo fue.' },
{ from: 1360, to: 1500, seconds: 12, text: 'Los incas mandan enseñar quechua en todas las provincias. En México, los mexicas hacen del náhuatl la lengua del comercio, hasta Nicaragua. Ya había lenguas imperiales antes de que llegara el español.' }
] },
{ short: 'Frailes y gramáticas', title: 'Salvarlas para cambiarlas', towns: ['mexico', 'cuzco', 'guate', 'asun', 'salvador', 'belem', 'lima', 'conce', 'mision', 'bogota', 'sd', 'wampa'],
areas: [
{ label: 'náhuatl', color: NAH, grow: 50, names: [[-103, 21.5, 1510]], at: [[-98.8, 19.3, 260, 1400], [-104, 23.5, 300, 1400, 1800], [-91.5, 15, 130, 1550, 1700]] },
{ label: 'mayas', color: MAY, grow: 50, names: [[-87, 18.5, 1510]], at: [[-89.3, 19.8, 210, 1400], [-91, 15.6, 180, 1400]] },
{ label: 'quechua', color: QUE, grow: 50, names: [[-80.5, -10, 1510]], at: [[-75, -12.5, 320, 1400], [-78.5, -2, 260, 1440], [-65.5, -18.5, 240, 1470], [-64.3, -27.8, 130, 1570]] },
{ label: 'aimara', color: AYM, grow: 50, names: [[-71.5, -18.6, 1510]], at: [[-69, -16.5, 200, 1400]] },
{ label: 'guaraní', color: GUA, grow: 50, names: [[-56.5, -23, 1510]], at: [[-57, -25, 330, 1400], [-53, -28, 260, 1400, 1800]] },
{ label: 'lengua general, del tupí', color: '#e0c860', grow: 50, names: [[-54, -5, 1620, 1790]], at: [[-38, -12, 230, 1400, 1700], [-45, -3, 300, 1400, 1790], [-46.5, -23, 230, 1540, 1780], [-57, -3, 420, 1650, 1810], [-65.5, -1, 260, 1700]] },
{ label: 'taíno', color: ARA, grow: 15, names: [[-67, 21, 1490, 1545]], at: [[-70.5, 18.9, 190, 1400, 1550], [-76.5, 20.8, 260, 1400, 1570], [-66.4, 18.2, 110, 1400, 1550]] },
{ label: 'mapudungun', color: MAP, grow: 50, names: [[-75.5, -39.5, 1510]], at: [[-72.3, -38.5, 260, 1400], [-68, -38.5, 300, 1700]] }],
events: [{ year: 1547, at: [-99.13, 19.43], text: 'gramática del náhuatl, 1547', kind: 'lugar', until: 1625, pulse: 8 }, { year: 1560, at: [-77.04, -12.05], text: 'gramática del quechua, 1560', kind: 'lugar', until: 1640, pulse: 8 }, { year: 1663, at: [-71.1, 41.7], text: 'Biblia en wampanoag', kind: 'lugar', until: 1740, pulse: 8 }, { year: 1758, at: [-48.5, -1.45], text: 'Pombal prohíbe la lengua general', kind: 'batalla', until: 1800, pulse: 6 }, { year: 1770, at: [-74.07, 4.71], text: 'Carlos III: solo castellano, 1770', kind: 'batalla', until: 1810, pulse: 5 }],
key: [['area', NAH, 'náhuatl'], ['area', QUE, 'quechua'], ['area', GUA, 'guaraní'], ['area', '#e0c860', 'lengua general'], ['area', ARA, 'taíno']],
sure: 'Los libros y las órdenes reales son seguros. El número de hablantes cayó sobre todo por las epidemias. El taíno dejó de hablarse en el siglo XVI, aunque quedan muchas palabras y descendientes.',
sources: ['Nahuatl', 'Domingo de Santo Tomás', 'Línguas Gerais', 'Jesuit missions among the Guaraní', 'Guarani language', 'Massachusett language', 'Taíno language'],
beats: [
{ from: 1495, to: 1690, seconds: 14, box: AMERICA, text: 'Para convertir hay que hablar. Los frailes escriben gramáticas del náhuatl y del quechua antes de que nadie escriba la del inglés. El quechua y el náhuatl crecen incluso después de la conquista. El taíno de las islas desaparece en dos generaciones.' },
{ from: 1695, to: 1815, seconds: 13, text: 'En Brasil casi todos hablan una lengua hecha del tupí. En el siglo XVIII, los reyes de Portugal y España deciden que ya basta y mandan enseñar solo la suya. En Paraguay no lo consiguen: hoy la mayoría sigue hablando guaraní, sea indígena o no.' }
] },
{ short: 'Criollos', title: 'Lenguas nacidas de la esclavitud', world: true, towns: ['pp', 'kingston', 'cura', 'para', 'no', 'mauri', 'cv', 'ouidah', 'charl', 'moresby', 'hono', 'carta', 'salvador'],
dots: [{ from: 1650, color: '#a8385f', at: [[-72.6, 18.9, ''], [-77.3, 18.2, ''], [-69, 12.2, ''], [-55.5, 5, ''], [-61.5, 15, ''], [-81, 32, ''], [-91, 30.3, '']] }],
areas: [{ label: 'criollos del Caribe', color: CRI, grow: 50, names: [[-62, 21.5, 1700]], at: [[-72.5, 18.8, 160, 1680], [-77.2, 18.2, 110, 1680], [-69, 12.3, 80, 1680], [-61.3, 15, 130, 1690], [-56, 4.8, 200, 1690], [-75.4, 10, 60, 1650], [-80.5, 32.3, 110, 1720], [-91, 30.2, 130, 1750]] }, { label: 'criollos de África', color: CRI, grow: 50, names: [[-25, 11.5, 1550], [-11, 5, 1800]], at: [[-23.8, 15.5, 120, 1500], [-15, 12, 110, 1550], [-12.5, 8.3, 130, 1795], [6.8, 0.8, 90, 1550], [8, 4.8, 200, 1850]] }, { label: 'criollos del Índico', color: CRI, grow: 50, names: [[62, -16, 1760]], at: [[57.5, -20.3, 120, 1740], [55.5, -4.6, 110, 1790]] }, { label: 'tok pisin y bislama', color: CRI, grow: 40, names: [[153, -11.5, 1890]], at: [[146, -6, 330, 1880], [167.5, -16, 190, 1870], [159.5, -9, 160, 1880]] }],
moves: [
{ path: [[0, 5, 1640], [-20, 2, 1655], [-45, 10, 1670], [-71, 18, 1690]], label: 'doce millones de personas', color: ROJO, icon: 'barco', width: 8, until: 1870 },
{ path: [[48, -19, 1735], [53, -19.5, 1740], [57, -20.2, 1745]], label: '', color: ROJO, icon: 'barco', width: 5, until: 1850 },
{ path: [[160, -10, 1865], [157, -18, 1870], [150, -22, 1875]], label: 'braceros del azúcar', color: OCRE, icon: 'barco', width: 5 }
],
events: [{ year: 1804, at: [-72.34, 18.54], text: 'Haití, libre', kind: 'lugar', until: 1900, pulse: 8 }, { year: 1691, at: [-75.3, 10.1], text: 'Palenque, pueblo de esclavos huidos', kind: 'lugar', until: 1790, pulse: 10 }],
key: [['area', CRI, 'lenguas criollas'], ['line', ROJO, 'trata de esclavos'], ['line', OCRE, 'trabajadores del Pacífico']],
sure: 'Las rutas de la trata están muy bien documentadas. Cómo nace exactamente un criollo es una de las grandes peleas de la lingüística: unos ven una lengua nueva hecha por los niños, otros una lengua europea muy cambiada con gramática africana.',
sources: ['Creole language', 'Haitian Creole', 'Jamaican Patois', 'Papiamento', 'Palenquero', 'Tok Pisin', 'Gullah language', 'Cape Verdean Creole'],
beats: [
{ from: 1620, to: 1800, seconds: 14, box: [-100, -32, 75, 42], text: 'Los amos mezclan a gente de pueblos distintos para que no se rebelen juntos. Ellos se entienden con trozos de la lengua del amo, y sus hijos hacen de esos trozos una lengua completa, con reglas propias. No es francés mal hablado, es haitiano.' },
{ from: 1805, to: 1910, seconds: 13, box: [-100, -38, 178, 42], text: 'En el Pacífico, los peones de las plantaciones crean el tok pisin. «Gras bilong fes», hierba de la cara, es la barba. Hoy es lengua del Parlamento de Papúa Nueva Guinea. En Colombia, San Basilio de Palenque conserva la única criolla de base española de América.' }
] },
{ short: 'El castigo', title: 'Lavar la boca con jabón', world: true, towns: ['navajo', 'hono', 'well', 'corn', 'gales', 'vasco', 'sidney', 'sami', 'ainu', 'mexico', 'cuzco', 'conce'],
dots: [{ from: 1870, color: '#7a1f12', at: [[-77, 40.2, 'Carlisle'], [-106, 50.5, 'Canadá'], [148, -35, 'Australia'], [25, 69, 'Noruega'], [-3.5, 48.2, 'Bretaña'], [-69, -54, 'Tierra de Fuego'], [144, 43.8, 'Hokkaido'], [-158, 21.7, 'Hawái'], [176, -38, 'Nueva Zelanda']] }],
events: [{ year: 1777.9, at: [-5.5, 50.1], text: 'muere Dolly Pentreath, hablante de córnico', kind: 'batalla', until: 1868, pulse: 10 }, { year: 1942.5, at: [-110, 36.3], text: 'el código navajo gana batallas', kind: 'lugar', pulse: 5 }, { year: 1911.6, at: [-121.5, 39.5], text: 'Ishi, el último yahi', kind: 'batalla', until: 1938, pulse: 5 }],
key: [['dot', '#7a1f12', 'internados y escuelas que castigaban la lengua']],
sure: 'Los internados y sus castigos están documentados por comisiones oficiales en Canadá, Australia, Noruega y Estados Unidos. Los puntos son ejemplos: hubo cientos de escuelas. Que Dolly Pentreath fuera la última hablante del córnico se discute.',
sources: ['Canadian Indian residential school system', 'American Indian boarding schools', 'Stolen Generations', 'Welsh Not', 'Norwegianization of the Sámi people', 'Code talker', 'Ishi', 'Dolly Pentreath'],
beats: [
{ from: 1775, to: 1895, seconds: 13, box: TIERRA, text: 'El Estado moderno quiere una bandera, una escuela y una lengua. En Gales cuelgan una tabla al cuello del niño que habla galés. «Matar al indio y salvar al hombre», dice el fundador de un internado en Estados Unidos.' },
{ from: 1897, to: 1955, seconds: 14, text: 'En Canadá se llevan de sus casas a unos 150.000 niños. Muchos no vuelven. Y la ironía: a los navajos castigados por su lengua, el Ejército les pide en 1942 que la usen como código. Japón nunca logró descifrarlo.' }
] },
{ short: 'Volver', title: 'Lenguas que no quisieron morir', world: true, towns: ['navajo', 'hono', 'well', 'corn', 'gales', 'vasco', 'jeru', 'asun', 'cuzco', 'mexico', 'conce', 'wampa', 'sami', 'pp', 'moresby', 'ainu'],
dots: [{ from: 1965, color: '#17573a', at: [[174, -37.5, 'maorí'], [-156, 20.2, 'hawaiano'], [-3.8, 52.1, 'galés'], [-2, 43, 'euskera'], [-4.9, 50.4, 'córnico'], [-70.5, 41.8, 'wampanoag'], [-64, 44.5, 'micmac'], [23.5, 68.5, 'sami'], [-57, -23.5, 'guaraní'], [-72, -16, 'quechua'], [-92, 16.9, 'tseltal'], [-72, -39.5, 'mapudungun'], [-9.5, 53.2, 'irlandés'], [138.5, -35, 'kaurna']] }],
events: [{ year: 1982, at: [176.5, -41.7], text: 'nidos de lengua maoríes, 1982', kind: 'lugar', until: 2010, pulse: 4 }, { year: 1992.5, at: [-57.6, -25.3], text: 'guaraní, oficial junto al español', kind: 'lugar', until: 2018, pulse: 4 }, { year: 1987.3, at: [-72.34, 18.54], text: 'criollo haitiano oficial', kind: 'lugar', until: 2012, pulse: 4 }],
key: [['dot', '#17573a', 'lenguas que se están recuperando']],
sure: 'Son ejemplos, no una lista completa. La Unesco y otros catálogos calculan que entre un 40 y un 50 % de las lenguas están en peligro. Recuperar una lengua en la escuela no garantiza que se hable en casa.',
sources: ['Language revitalization', 'Kōhanga reo', 'Hawaiian language', 'Wôpanâak Language Reclamation Project', 'Standard Basque', 'Kaurna language', 'Endangered language'],
beats: [
{ from: 1962, to: 1994, seconds: 13, box: TIERRA, text: 'En Nueva Zelanda, las abuelas maoríes abren guarderías donde solo se habla maorí. Las llaman nidos de lengua. Hawái copia la idea, y luego medio mundo. En 1968, los escritores vascos acuerdan una forma común para que el euskera pueda estar en la universidad.' },
{ from: 1996, to: 2024, seconds: 14, text: 'Jessie Little Doe Baird, wampanoag, soñó con sus antepasados hablándole y aprendió la lengua de una Biblia de 1663. Su hija fue la primera hablante nativa en más de un siglo. Cuando una lengua calla, se pierde una manera de mirar; cuando vuelve, vuelve gente.' }
] }
] };
// The spots of the widest maps, larger so that they can be seen: map index, times.
[[0, 1.45], [1, 1.4], [2, 1.8]].forEach(function (x) {
    window.RELATOS['lenguas-vivas'].scenes[x[0]].areas.forEach(function (a) { a.at.forEach(function (p) { p[2] = Math.round(p[2] * x[1]); }); });
});
})();
