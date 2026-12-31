/* The Andes and South America. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var INCA = '#c79a2b', CHIMU = '#3f8f8a', WARI = '#b0453a', TIWA = '#7d62b0', ESPANA = '#c7a52f', PORTUGAL = '#6a9a5a', MOCHE = '#c9502a';
var PERU = [-84.5, -18.5, -66, -3], ANDINO = [-90, -23, -57, 3.5], SUR = [-108, -55, -24, 13.5], NORTE = [-90, -20, -40, 12.5];
(window.RELATOS = window.RELATOS || {}).andes = {
title: 'Los Andes y Sudamérica', maps: ['sudamerica', 'andes'], rivers: ['Amazon', 'Amazonas', 'Paraná', 'Paraguay', 'Orinoco', 'Uruguay', 'Madeira', 'Negro', 'Ucayali', 'Marañón', 'Magdalena', 'São Francisco', 'Tapajós', 'Xingu', 'Tocantins', 'Purus', 'Juruá', 'Mamoré', 'Beni', 'Urubamba', 'Apurímac', 'Cauca', 'Colorado', 'Bío-Bío', 'Napo', 'Japurá', 'Putumayo', 'Solimões', 'Araguaia', 'Pilcomayo', 'Bermejo', 'Guaviare', 'Santa', 'Meta'],
lead: 'Imperios sin rueda, sin caballos y sin letras, en las montañas más altas de América. Y una selva que estaba mucho más poblada de lo que nos contaron.',
towns: [
[-77.52, -10.89, [[-3000, 'Caral', 4], [-1800, '', 0]], 'caral'], [-77.18, -9.59, [[-1000, 'Chavín de Huántar', 4], [-300, '', 0]], 'chavin'], [-79.93, -7.98, [[-1600, 'costa norte', 1], [-400, '', 0]], 'norte'],
[-74.9, -14.83, [[1, 'Cahuachi (nazca)', 3], [500, '', 0]], 'nazca'], [-78.99, -8.13, [[150, 'Huacas de Moche', 4], [780, '', 0]], 'moche'], [-68.67, -16.55, [[200, 'Tiahuanaco', 3], [600, 'Tiahuanaco', 5], [1050, '', 0]], 'tiwa'], [-74.2, -13.06, [[600, 'Huari', 5], [1000, '', 0]], 'wari'], [-79.6, -6.8, [[100, 'Sipán', 2], [700, '', 0]], 'sipan'],
[-79.07, -8.11, [[900, 'Chan Chan', 5], [1475, '', 0]], 'chanchan'], [-71.98, -13.52, [[1200, 'Cuzco', 3], [1440, 'Cuzco', 5], [1650, 'Cuzco', 3]], 'cuzco'], [-72.55, -13.16, [[1450, 'Machu Picchu', 2], [1545, '', 0]], 'machu'], [-78.47, -0.18, [[1490, 'Quito', 4]], 'quito'], [-78.5, -7.16, [[1470, 'Cajamarca', 3]], 'cajamarca'], [-73.3, -12.85, [[1537, 'Vilcabamba', 3], [1572.5, '', 0]], 'vilca'], [-80.45, -3.57, [[1480, 'Tumbes', 2]], 'tumbes'], [-71.23, -35.42, [[1495, 'río Maule', 1], [1541, '', 0]], 'maule'],
[-77.03, -12.05, [[1535, 'Lima', 5]], 'lima'], [-65.75, -19.58, [[1545.3, 'Potosí', 5], [1800, 'Potosí', 2]], 'potosi'], [-68.13, -16.5, [[1548, 'La Paz', 3]], 'lapaz'], [-70.66, -33.45, [[1541, 'Santiago', 4]], 'santiago'], [-58.38, -34.6, [[1580, 'Buenos Aires', 3], [1800, 'Buenos Aires', 5]], 'baires'], [-74.07, 4.71, [[1538, 'Bogotá', 4]], 'bogota'], [-66.9, 10.5, [[1567, 'Caracas', 3]], 'caracas'], [-75.5, 10.4, [[1533, 'Cartagena', 4]], 'cartagena'], [-57.6, -25.28, [[1537, 'Asunción', 3]], 'asuncion'], [-56.17, -34.9, [[1726, 'Montevideo', 3]], 'monte'], [-79.52, 8.98, [[1519, 'Panamá', 3]], 'panama'], [-70.31, -18.48, [[1541, 'Arica', 2]], 'arica'], [-74.97, -12.12, [[1200, '', 0]], 'nada'],
[-48.5, -1.45, [[1616, 'Belém', 3]], 'belem'], [-60.02, -3.1, [[1669, 'Manaos', 2], [1890, 'Manaos', 4]], 'manaos'], [-43.2, -22.9, [[1565, 'Río de Janeiro', 4]], 'rio'], [-46.63, -23.55, [[1554, 'São Paulo', 3], [1900, 'São Paulo', 5]], 'saopaulo'], [-38.5, -12.97, [[1549, 'Salvador', 4]], 'salvador'], [-47.9, -15.8, [[1960, 'Brasilia', 4]], 'brasilia'], [-53.4, -12.3, [[1200, 'Kuhikugu (Xingú)', 3], [1600, '', 0]], 'xingu'], [-65, -14.8, [[600, 'Llanos de Moxos', 3], [1400, '', 0]], 'moxos'], [-49.6, -0.9, [[400, 'Marajó', 3], [1300, '', 0]], 'marajo'], [-73.94, 5.0, [[1100, 'Zipaquirá (sal)', 2], [1538, '', 0]], 'muisca'], [-54.7, -2.44, [[1000, 'Santarém', 3], [1600, '', 0]], 'santarem']
],
fields: { lenguas: {
span: 160, box: [-82, -55.5, -34, 12.8], reach: 9, fade: 1.5,
kinds: { que: ['quechua', INCA, [[-76, -11, 700, 1850], [-71.2, -13.7, 1850]]], aym: ['aimara', TIWA, [[-68, -18.2, 700]]], tup: ['tupí y guaraní', '#4f9a4f', [[-52, -12, 700, 1050], [-47, -14, 1150, 1650], [-56.6, -23, 1650]]], ara: ['arahuaco', '#5f7fb0', [[-66, -1.5, 700, 1800]]], car: ['caribe', '#3f8f8a', [[-60, 5, 700, 1850]]], ge: ['yê', '#c9a06a', [[-46.5, -9, 700, 1150], [-46, -20, 1150, 1500]]], chb: ['chibcha', '#c9709a', [[-73.6, 6, 700, 1700]]], map: ['mapuche', '#7a4a1f', [[-71.5, -38.5, 700]]], pat: ['pueblos de la Patagonia\ny la pampa', '#8a94a0', [[-67, -46, 700, 1880]]], otr: ['otras lenguas', '#a8a088', [[-61, -23, 700, 1750]]], esp: ['español', '#c9502a', [[-65, -33, 1700], [-74.4, 5, 1750]]], por: ['portugués', '#d3a021', [[-43.5, -14, 1700]]] },
places: [
[-77, -11.5, [[700, 'que'], [1750, 'esp']]], [-74.5, -13, [[700, 'que']]], [-72, -14, [[700, 'aym'], [1100, 'que']]], [-78, -8, [[700, 'otr'], [1470, 'que'], [1700, 'esp']]], [-80, -5.5, [[700, 'otr'], [1650, 'esp']]], [-78.6, -1.5, [[700, 'otr'], [1500, 'que']]], [-80, -2, [[700, 'otr'], [1700, 'esp']]], [-70, -16.5, [[700, 'aym']]], [-68, -18.5, [[700, 'aym']]], [-65.5, -19, [[700, 'aym'], [1500, 'que']]], [-66, -22.5, [[700, 'otr'], [1500, 'que'], [1800, 'esp']]], [-70, -23, [[700, 'otr'], [1650, 'esp']]], [-66.5, -28, [[700, 'otr'], [1700, 'esp']]], [-70.8, -31, [[700, 'map'], [1600, 'esp']]], [-71, -34.5, [[700, 'map'], [1620, 'esp']]], [-72.2, -38.7, [[700, 'map'], [1950, 'map']]], [-73.5, -43, [[700, 'map'], [1800, 'esp']]], [-68.5, -37.5, [[700, 'pat'], [1700, 'map'], [1885, 'esp']]], [-64, -36, [[700, 'pat'], [1750, 'map'], [1882, 'esp']]], [-60, -35, [[700, 'pat'], [1700, 'esp']]], [-67, -42, [[700, 'pat'], [1888, 'esp']]], [-70, -47, [[700, 'pat'], [1895, 'esp']]], [-69, -53.5, [[700, 'pat'], [1905, 'esp']]], [-63, -31, [[700, 'otr'], [1680, 'esp']]], [-61, -26, [[700, 'otr'], [1890, 'esp']]], [-56, -33, [[700, 'pat'], [1750, 'esp']]],
[-61, -20, [[700, 'otr'], [1500, 'tup']]], [-57.5, -24, [[700, 'tup']]], [-55.5, -27, [[700, 'tup'], [1870, 'esp']]], [-52, -28.5, [[700, 'ge'], [1000, 'tup'], [1780, 'por']]], [-51, -24, [[700, 'ge'], [1000, 'tup'], [1720, 'por']]], [-48, -21, [[700, 'ge'], [1720, 'por']]], [-43.5, -22.5, [[700, 'ge'], [1050, 'tup'], [1620, 'por']]], [-39.5, -15, [[700, 'ge'], [1100, 'tup'], [1620, 'por']]], [-36, -9, [[700, 'ge'], [1150, 'tup'], [1610, 'por']]], [-40, -5, [[700, 'ge'], [1200, 'tup'], [1690, 'por']]], [-45, -3.5, [[700, 'ge'], [1200, 'tup'], [1750, 'por']]], [-44, -11, [[700, 'ge'], [1750, 'por']]], [-48, -14, [[700, 'ge'], [1770, 'por']]], [-49.5, -8, [[700, 'ge'], [1880, 'por']]], [-54, -17, [[700, 'ge'], [1820, 'por']]], [-55, -9, [[700, 'tup'], [1930, 'por']]], [-61, -10, [[700, 'tup'], [1930, 'por']]], [-49.5, -1.5, [[700, 'ara'], [1000, 'tup'], [1760, 'por']]], [-55, -3, [[700, 'tup'], [1830, 'por']]], [-60, -4.5, [[700, 'ara'], [1000, 'tup'], [1860, 'por']]],
[-66, -3, [[700, 'ara'], [1900, 'por']]], [-67, 1, [[700, 'ara']]], [-70, -9, [[700, 'ara'], [1930, 'por']]], [-74, -10, [[700, 'ara']]], [-65, -14, [[700, 'ara'], [1880, 'esp']]], [-74.5, -4, [[700, 'otr'], [1920, 'esp']]], [-72, 1, [[700, 'otr'], [1930, 'esp']]], [-68.5, 5, [[700, 'ara'], [1850, 'esp']]], [-72, 11.8, [[700, 'ara']]],
[-64, 8, [[700, 'car'], [1750, 'esp']]], [-67.5, 9.5, [[700, 'car'], [1650, 'esp']]], [-62.5, 5, [[700, 'car']]], [-58, 4, [[700, 'car']]], [-54, 3, [[700, 'car']]], [-54, 0, [[700, 'car'], [1920, 'por']]], [-61.5, 2, [[700, 'car'], [1900, 'por']]], [-73.8, 5, [[700, 'chb'], [1690, 'esp']]], [-73.5, 7.5, [[700, 'chb'], [1690, 'esp']]], [-75.5, 9, [[700, 'chb'], [1620, 'esp']]], [-76, 4, [[700, 'otr'], [1650, 'esp']]], [-76.5, 7, [[700, 'otr'], [1750, 'esp']]]
] } },
scenes: [
{ short: 'Caral y Chavín', title: 'Pirámides sin guerra', towns: ['caral', 'chavin', 'norte'],
areas: [{ label: 'Caral y sus vecinas', color: '#d08a2a', grow: 200, names: [[-80.6, -11.2, -3000, -1850]], at: [[-77.6, -10.8, 130, -3300, -1850]] }, { label: 'santuarios de estilo Chavín', color: '#b0453a', grow: 200, names: [[-81.6, -8.8, -800, -300]], at: [[-77.2, -9.5, 200, -1050, -300], [-78.6, -7.2, 160, -900, -300], [-79.2, -8, 110, -900, -300], [-76.9, -11.8, 130, -900, -300], [-75.9, -14, 130, -800, -300], [-75, -12.8, 120, -800, -300]] }, { label: 'papa y quinua', color: '#7d9a4a', grow: 400, names: [[-67.6, -14.6, -3200]], at: [[-69.8, -15.8, 260, -4500]] }],
moves: [
{ path: [[-77.9, -10.9, -2900], [-77.75, -10.9, -2850], [-77.5, -10.87, -2800]], label: 'anchoas por algodón', color: AZUL, icon: 'plata', flow: true, until: -1850 },
{ path: [[-80.6, -3.2, -900], [-79.5, -6, -850], [-77.4, -9.3, -800]], label: 'conchas de Ecuador', color: MORADO, icon: 'plata', flow: true, rough: true, until: -320 }
],
key: [['area', '#d08a2a', 'ciudades de Caral'], ['area', '#b0453a', 'influencia de Chavín'], ['area', '#7d9a4a', 'origen de la papa']],
sure: 'Caral está bien datada: es tan antigua como las pirámides de Egipto. No se han hallado murallas ni armas, pero ausencia de pruebas no es certeza de paz. Las zonas de influencia son aproximadas.',
sources: ['Caral–Supe civilization', 'Chavín culture', 'Potato', 'Quipu'],
beats: [
{ from: -3100, to: -1900, seconds: 14, box: PERU, text: 'Mientras Egipto levanta sus pirámides, en la costa de Perú hacen las suyas, sin cerámica y sin señales de guerra. Unos pescan anchoas y otros cultivan algodón para las redes: del trueque nace una ciudad.' },
{ from: -1100, to: -330, seconds: 13, text: 'En las montañas, Chavín es un templo con pasillos oscuros y agua que ruge bajo el suelo. Peregrinos de todas partes llegan, toman plantas alucinógenas y vuelven contando lo que han visto.' }
] },

{ short: 'Nazca, Moche, Huari', title: 'Vencer al desierto y a la montaña', towns: ['nazca', 'moche', 'sipan', 'tiwa', 'wari', 'cuzco', 'chanchan'],
areas: [{ label: 'nazca', color: '#d08a2a', grow: 60, names: [[-77.8, -15.4, 80, 620]], at: [[-75.2, -14.6, 140, 0, 620]] }, { label: 'moche', color: MOCHE, grow: 60, names: [[-81.6, -8.7, 160, 740]], at: [[-79, -8.2, 120, 80, 740], [-79.7, -6.8, 110, 130, 740], [-78.5, -9.2, 80, 250, 650]] }, { label: 'Huari', color: WARI, grow: 50, names: [[-71.5, -11.3, 680, 1000]], at: [[-74.2, -13.1, 200, 560, 990], [-76, -12.5, 170, 650, 980], [-77.5, -9.8, 180, 680, 970], [-78.4, -7.7, 140, 700, 950], [-72, -13.7, 160, 640, 980], [-75.2, -14.8, 130, 650, 980], [-71, -17, 60, 620, 980]] }, { label: 'Tiahuanaco', color: TIWA, grow: 80, names: [[-65.2, -17.4, 550, 1040]], at: [[-68.7, -16.5, 200, 250, 1040], [-67.3, -17.8, 200, 500, 1030], [-70.3, -17.6, 120, 550, 1030], [-66.3, -17.4, 110, 550, 1020], [-69.8, -15.2, 130, 450, 1030]] }],
moves: [{ path: [[-69, -16.8, 600], [-68.6, -20, 640], [-68.3, -22.9, 680]], label: 'caravanas de llamas', color: OCRE, icon: 'plata', flow: true, until: 1020 }],
events: [{ year: 400, at: [-75.13, -14.74], text: 'líneas de Nazca', kind: 'lugar', until: 640, pulse: 40 }],
key: [['area', MOCHE, 'moche'], ['area', '#d08a2a', 'nazca'], ['area', WARI, 'Huari'], ['area', TIWA, 'Tiahuanaco'], ['flow', OCRE, 'caravanas']],
sure: 'Sin escritura, todo se sabe por excavaciones: tumbas, cerámica y canales. Las zonas son donde aparecen sus objetos y edificios, no fronteras. Si Huari fue un imperio o una red de ciudades se sigue debatiendo.',
sources: ['Nazca lines', 'Moche culture', 'Lord of Sipán', 'Wari culture', 'Tiwanaku', 'Waru Waru'],
beats: [
{ from: 60, to: 590, seconds: 14, box: PERU, text: 'En un desierto donde no llueve, los moche riegan con canales de decenas de kilómetros y retratan a su gente en vasijas, con gestos y enfermedades. Los nazca dibujan en el suelo animales tan grandes que solo se ven desde lo alto.' },
{ from: 600, to: 1030, seconds: 14, box: ANDINO, text: 'Dos potencias se reparten la montaña. Tiahuanaco cultiva a 3.800 metros junto al Titicaca, y su agua guarda el calor para que no se hiele la papa. Huari construye caminos y almacenes: los incas copiarán la idea.' }
] },

{ short: 'Los incas', title: 'Cien años de imperio', towns: ['chanchan', 'cuzco', 'machu', 'quito', 'cajamarca', 'tumbes', 'maule', 'tiwa', 'muisca'],
polities: { 'Chimu Empire': ['Imperio chimú', CHIMU, []], 'Cuzco': ['Cuzco', INCA, []], 'Inca Empire': ['Tahuantinsuyo (Imperio inca)', INCA, []] },
roads: [{ path: [[-71.98, -13.52, 1450], [-74.2, -13.1, 1458], [-76, -11, 1465], [-78.4, -7.3, 1472], [-79, -3, 1482], [-78.5, -0.2, 1492]], color: '#7a3b16' }, { path: [[-71.98, -13.52, 1460], [-69.5, -16, 1468], [-67, -19, 1476], [-65.5, -23.5, 1485], [-68.5, -30, 1494], [-70.6, -33.4, 1500]], color: '#7a3b16' }, { path: [[-80.4, -3.6, 1480], [-79.1, -8.1, 1486], [-77, -12, 1492], [-75, -15.4, 1498], [-70.3, -18.5, 1505]], color: '#7a3b16' }],
moves: [
{ path: [[-72, -13.4, 1440], [-74.5, -12.8, 1450], [-77, -9.5, 1460], [-79, -8.1, 1470]], label: 'Pachacútec y su hijo', color: ROJO, icon: 'ejercito', until: 1500 },
{ path: [[-72, -13.6, 1465], [-67.5, -19, 1475], [-69, -27, 1485], [-71.2, -35.2, 1495]], label: 'hacia el sur', color: ROJO, icon: 'ejercito', until: 1510 },
{ path: [[-79, -7.5, 1475], [-79, -3, 1490], [-78, 0.8, 1515]], label: 'Huayna Cápac', color: ROJO, icon: 'ejercito' }
],
key: [['area', INCA, 'incas'], ['area', CHIMU, 'chimúes'], ['line', '#7a3b16', 'caminos principales'], ['line', ROJO, 'conquistas']],
sure: 'Las fechas por reyes vienen de cronistas españoles y la arqueología empieza a adelantarlas unas décadas. La red real de caminos medía decenas de miles de kilómetros: aquí solo se ven los ejes.',
sources: ['Inca Empire', 'Chimor', 'Inca road system', 'Quipu', 'Machu Picchu', "Mit'a"],
beats: [
{ from: 1200, to: 1436, seconds: 11, box: PERU, text: 'La mayor potencia es Chimú, con una capital de barro de decenas de miles de vecinos. En el Cuzco, los incas son un pueblo pequeño entre muchos.' },
{ from: 1438, to: 1500, seconds: 14, box: ANDINO, text: 'En sesenta años conquistan 4.000 kilómetros de montañas. A menudo basta con regalos y amenazas. A los pueblos rebeldes los mudan a la otra punta del imperio.' },
{ from: 1501, to: 1526, seconds: 13, box: [-104, -40, -42, 5], text: 'No hay dinero ni mercados. Cada familia debe trabajo, y el Estado devuelve comida, ropa y fiestas. Lo cuentan todo con nudos en cuerdas. Doce millones de personas, y nadie pasa hambre, según los cronistas.' }
] },

{ short: 'La conquista', title: 'Llegaron en plena guerra civil', towns: ['cuzco', 'quito', 'cajamarca', 'tumbes', 'lima', 'vilca', 'panama', 'santiago', 'potosi', 'machu', 'bogota', 'cartagena', 'muisca'],
polities: { 'Inca Empire': ['Imperio inca', INCA, []], 'Spanish Empire': ['Imperio español', ESPANA, []], 'Portuguese Empire': ['Portugal', PORTUGAL, []] },
areas: [{ label: 'epidemias', color: '#2b2326', grow: 1.5, names: [[-74.6, -2.6, 1526, 1530]], at: [[-78, 1, 260, 1524.6, 1530], [-78.8, -2.5, 260, 1525.4, 1530], [-78.5, -6.5, 260, 1526.4, 1531], [-75.5, -11.5, 280, 1527.4, 1531], [-72, -13.6, 220, 1528, 1531]] }],
moves: [
{ path: [[-78.5, -0.5, 1530], [-78.4, -4, 1531], [-76, -11, 1531.9], [-72.2, -13.4, 1532.3]], label: 'Atahualpa contra Huáscar', color: OCRE, icon: 'ejercito', until: 1533 },
{ path: [[-79.5, 8.7, 1531], [-80, 1, 1531.2], [-80.5, -3.5, 1532.2], [-79.8, -5.5, 1532.6], [-78.5, -7.1, 1532.87]], label: 'Pizarro', color: ROJO, icon: 'ejercito', until: 1536 },
{ path: [[-78.5, -7.2, 1533.6], [-75.5, -11.8, 1533.75], [-72, -13.5, 1533.87]], label: '', color: ROJO, icon: 'ejercito', until: 1540 },
{ path: [[-72, -13.7, 1540], [-69.5, -20, 1540.4], [-70.5, -30, 1540.8], [-70.7, -33.4, 1541.1], [-72.5, -38, 1550]], label: 'Valdivia', color: ROJO, icon: 'ejercito', until: 1575 },
{ path: [[-75.3, 10.2, 1536.3], [-74, 7, 1537], [-73.9, 5, 1537.3]], label: 'tras El Dorado', color: ROJO, icon: 'ejercito', until: 1560 }
],
events: [{ year: 1532.88, at: [-78.5, -7.16], text: 'captura de Atahualpa, 1532', kind: 'batalla', until: 1545, pulse: 1 }, { year: 1553.98, at: [-73, -37.9], text: 'Lautaro vence a Valdivia, 1553', kind: 'batalla', until: 1580, pulse: 3 }, { year: 1572.7, at: [-73.2, -12.8], text: 'muere Túpac Amaru, 1572', kind: 'batalla', until: 1590, pulse: 2 }],
key: [['area', '#2b2326', 'epidemia (probable viruela)'], ['line', OCRE, 'guerra civil inca'], ['line', ROJO, 'españoles y aliados']],
sure: 'Fechas y recorridos son conocidos. Se cree que la epidemia que mató a Huayna Cápac fue viruela, pero no es seguro. Pizarro entró en Cajamarca con 168 hombres, y después tuvo miles de aliados cañaris, chachapoyas y huancas.',
sources: ['Spanish conquest of the Inca Empire', 'Inca Civil War', 'Battle of Cajamarca', 'Neo-Inca State', 'Arauco War', 'Muisca'],
beats: [
{ from: 1524.5, to: 1532.5, seconds: 13, box: ANDINO, text: 'La viruela viaja más deprisa que los españoles. Mata al inca y a su heredero antes de que nadie vea un barco, y dos hermanos se disputan el trono en una guerra feroz.' },
{ from: 1532.6, to: 1534, seconds: 13, box: PERU, text: 'Pizarro captura al vencedor en una emboscada. Atahualpa llena una habitación de oro y dos de plata por su libertad. Se quedan el oro y lo matan.' },
{ from: 1536, to: 1580, seconds: 14, box: [-104, -40, -42, 9.5], text: 'Los incas resisten en la selva hasta 1572. Más al sur los mapuches aprenden a usar el caballo y no son vencidos: su frontera durará tres siglos.' }
] },

{ short: 'Potosí', title: 'La montaña que se come a los hombres', towns: ['potosi', 'lima', 'cuzco', 'arica', 'panama', 'cartagena', 'baires', 'lapaz', 'santiago', 'asuncion', 'saopaulo', 'rio', 'salvador', 'bogota', 'quito'],
polities: { 'Spanish Empire': ['Imperio español', ESPANA, []], 'Portuguese Empire': ['Brasil portugués', PORTUGAL, []], 'Jesuit Reducciones': ['Misiones jesuitas', '#c9709a', []], 'Dutch Republic': ['Holanda', '#d08a2a', []], 'Kingdom of Spain': ['Imperio español', ESPANA, []] },
moves: [
{ path: [[-65.8, -19.5, 1575], [-70.3, -18.5, 1580], [-77.2, -12.2, 1588], [-80.5, -3, 1595], [-79.6, 8.8, 1602], [-75.6, 10.6, 1608]], label: 'plata', color: OCRE, icon: 'plata', flow: true, width: 6, until: 1800 },
{ path: [[-72, -13.8, 1575], [-69.5, -16.5, 1582], [-66.5, -19.2, 1590]], label: 'mita: 13.000 hombres al año', color: NEGRO, icon: 'gente', flow: true, width: 6, until: 1800 },
{ path: [[-46.7, -23.6, 1610], [-50, -24.5, 1620], [-54, -25.5, 1630]], label: 'cazadores de esclavos', color: ROJO, icon: 'ejercito', until: 1690 },
{ path: [[-25, -10, 1580], [-32, -11, 1600], [-38, -12.8, 1620]], label: 'africanos', color: NEGRO, icon: 'gente', flow: true, width: 6, until: 1800 },
{ path: [[-71.4, -14.2, 1780.85], [-71.9, -13.7, 1781], [-70, -15.6, 1781.3], [-68.3, -16.4, 1781.5]], label: 'Túpac Amaru II y Túpac Katari', color: ROJO, icon: 'ejercito', until: 1800 }
],
events: [{ year: 1781.3, at: [-68.13, -16.5], text: 'cerco de La Paz, 1781', kind: 'batalla', until: 1800, pulse: 2 }],
key: [['flow', OCRE, 'plata'], ['flow', NEGRO, 'trabajo forzado y esclavos'], ['area', '#c9709a', 'misiones jesuitas'], ['line', ROJO, 'incursiones y rebelión']],
sure: 'Potosí dio cerca del 60 por ciento de la plata del mundo a finales del siglo XVI. Nadie contó los muertos de la mina: las cifras de millones que circulan no tienen base firme. Entre 1580 y 1640 España y Portugal tuvieron el mismo rey, y por eso Brasil sale entonces del color de España. En la rebelión de 1780 murieron unas 100.000 personas indígenas.',
sources: ['Potosí', "Mit'a", 'Jesuit reductions', 'Bandeirantes', 'Rebellion of Túpac Amaru II', 'Túpac Katari'],
beats: [
{ from: 1560, to: 1625, seconds: 14, box: [-104, -36, -40, 12.5], text: 'Un cerro de plata convierte a Potosí en una de las mayores ciudades del mundo, a 4.000 metros. Los españoles usan el turno de trabajo de los incas, pero sin devolver nada. Con esa plata se pagan guerras en Flandes y seda en China.' },
{ from: 1626, to: 1765, seconds: 12, text: 'En la selva del sur los jesuitas reúnen a los guaraníes en pueblos con orquesta e imprenta, huyendo de los cazadores de esclavos. Por eso el guaraní es hoy lengua oficial de Paraguay.' },
{ from: 1779, to: 1799, seconds: 12, box: [-82, -22.5, -58, -8.5], text: 'Un descendiente de los incas se levanta contra los impuestos y la mina. Lo descuartizan en la plaza del Cuzco y se prohíben el quechua y el recuerdo de los incas. No lo consiguen.' }
] },

{ short: 'La selva y las lenguas', title: 'No era una selva vacía', field: 'lenguas', towns: ['marajo', 'santarem', 'xingu', 'moxos', 'cuzco', 'tiwa', 'muisca', 'manaos', 'belem', 'asuncion', 'lima', 'bogota', 'baires', 'santiago', 'saopaulo', 'salvador', 'lapaz', 'caracas'],
moves: [
{ path: [[-60, -9, 720], [-56, -17, 850], [-54, -24, 1000], [-47, -24.5, 1100], [-41, -19, 1180], [-36.5, -9, 1300]], label: 'los tupíes', color: '#1f5a24', icon: 'gente', width: 5, rough: true, until: 1530 },
{ path: [[-77.5, -0.8, 1541.9], [-74, -3, 1542.1], [-65, -3.4, 1542.4], [-55, -2.2, 1542.5], [-49.5, -0.3, 1542.65]], label: 'Orellana', color: ROJO, icon: 'barco', until: 1640 }
],
events: [{ year: 1890, at: [-62.5, -5.6], text: 'fiebre del caucho, 1880-1912', kind: 'batalla', until: 1940, pulse: 8 }],
key: [['area', '#4f9a4f', 'tupí y guaraní'], ['area', INCA, 'quechua'], ['area', TIWA, 'aimara'], ['area', '#c9502a', 'español'], ['area', '#d3a021', 'portugués']],
sure: 'Las huellas de ciudades, caminos y tierra negra fértil en la Amazonía son reales, y cada año el láser desde el aire encuentra más. Cuánta gente vivía allí se discute: quizá de cinco a diez millones. El mapa de lenguas es una reconstrucción mía y simplifica cientos de ellas.',
sources: ['Terra preta', 'Kuhikugu', 'Marajoara culture', 'Tupi people', 'Francisco de Orellana', 'Amazon rubber cycle', 'Indigenous languages of South America'],
beats: [
{ from: 750, to: 1490, seconds: 14, box: SUR, text: 'En la Amazonía había pueblos con plazas, diques y caminos rectos, y un suelo fértil hecho por la gente. La yuca, el cacao, la piña y el cacahuete vienen de sus huertos.' },
{ from: 1500, to: 1750, seconds: 13, text: 'Orellana baja el gran río en 1542 y cuenta orillas llenas de aldeas. Un siglo después no quedaba casi nadie. Las epidemias habían pasado, y creció el bosque que hoy creemos virgen.' },
{ from: 1760, to: 2020, seconds: 13, text: 'Hoy unos ocho millones hablan quechua. Decimos papa, cancha, cóndor y puma en quechua, y jaguar, piraña y tucán en tupí. En Paraguay casi todos hablan guaraní, sean o no indígenas.' }
] },

{ short: 'De Bolívar a hoy', title: 'Libertadores y fronteras', towns: ['lima', 'bogota', 'caracas', 'baires', 'santiago', 'quito', 'lapaz', 'asuncion', 'monte', 'rio', 'saopaulo', 'brasilia', 'cuzco', 'manaos', 'arica', 'salvador', 'cartagena'],
polities: { 'Spanish Empire': ['Imperio español', ESPANA, []], 'Portuguese Empire': ['Brasil portugués', PORTUGAL, []], 'New Granada': ['Nueva Granada', '#5f7fb0', []], 'Gran Colombia': ['Gran Colombia', '#5f7fb0', []], 'Republic of Venezuela': ['Venezuela', '#c9709a', []], 'Venezuela': ['Venezuela', '#c9709a', []], 'Republic of New Granada': ['Nueva Granada', '#5f7fb0', []], 'Granadine Confederation': '#5f7fb0', 'United States of Colombia': ['Colombia', '#5f7fb0', []], 'Republic of Colombia': ['Colombia', '#5f7fb0', []], 'Republic of Ecuador': ['Ecuador', '#d08a2a', []], 'Republic of Peru': ['Perú', '#b0453a', []], 'Peru-Bolivian Confederation': ['Confederación Perú-Boliviana', '#b0453a', []], 'Bolivia': ['Bolivia', '#7d62b0', []], 'Republic of Chile': ['Chile', '#3f8f8a', []], 'Río de la Plata': ['Río de la Plata', '#6fa0c0', []], 'Federal League': '#8fb0c8', 'Argentine Confederation': ['Argentina', '#6fa0c0', []], 'State of Buenos Aires': '#8fb0c8', 'Argentine Republic': ['Argentina', '#6fa0c0', []], 'Paraguay': ['Paraguay', '#c9502a', []], 'Oriental Republic of Uruguay': ['Uruguay', '#d3a27a', []], 'Empire of Brazil': ['Imperio de Brasil', PORTUGAL, []], 'Brazilian Republic': ['Brasil', PORTUGAL, []], 'Unitary State of Brazil': ['Brasil', PORTUGAL, []], 'Federated Republic of Brazil': ['Brasil', PORTUGAL, []], 'Republic of Brazil': ['Brasil', PORTUGAL, []], 'British Colonial Empire': ['', '#c97f8a', []], 'Guyana': '#c97f8a', 'Republic of Suriname': ['Surinam', '#d3a27a', []] },
moves: [
{ path: [[-58.5, -34.6, 1816], [-68.8, -32.9, 1817], [-70.7, -33.5, 1817.15], [-71.6, -33, 1820.6], [-77.2, -12.2, 1821.5]], label: 'San Martín', color: AZUL, icon: 'ejercito', until: 1832 },
{ path: [[-67, 8, 1819], [-73.6, 5.5, 1819.6], [-67.8, 10.2, 1821.5], [-78.5, -0.3, 1822.4], [-76.2, -10.8, 1824.6], [-74.2, -13, 1824.9]], label: 'Bolívar y Sucre', color: ROJO, icon: 'ejercito', until: 1832 },
{ path: [[-61, -36, 1878.5], [-65, -39, 1879.4], [-69.5, -40.5, 1884]], label: '«conquista del desierto»', color: ROJO, icon: 'ejercito', until: 1900 },
{ path: [[-28, -20, 1875], [-42, -30, 1885], [-55.5, -35.3, 1895]], label: 'italianos y españoles', color: OCRE, icon: 'gente', flow: true, width: 6, until: 1930 }
],
events: [{ year: 1824.94, at: [-74.13, -13.04], text: 'Ayacucho, 1824', kind: 'batalla', until: 1834, pulse: 2 }, { year: 1870.2, at: [-55.9, -22.6], text: 'guerra de Paraguay, 1864-70', kind: 'batalla', until: 1884, pulse: 3 }, { year: 1883.8, at: [-69.7, -21], text: 'Bolivia pierde el mar, 1884', kind: 'batalla', until: 1900, pulse: 3 }],
key: [['line', ROJO, 'Bolívar y Sucre'], ['line', AZUL, 'San Martín'], ['flow', OCRE, 'emigrantes europeos']],
sure: 'Fechas de independencia y tratados son exactas. En el sur y en la Amazonía, los países reclamaron durante décadas tierras que no controlaban: las habitaban pueblos indígenas.',
sources: ['Spanish American wars of independence', 'Simón Bolívar', 'War of the Pacific', 'Paraguayan War', 'Conquest of the Desert', 'Immigration to Argentina', 'Plurinational State of Bolivia'],
beats: [
{ from: 1811, to: 1828, seconds: 14, box: SUR, text: 'Bolívar desde el norte y San Martín cruzando los Andes acaban con el imperio español. Bolívar soñaba con un solo país. Se rompió enseguida, por las viejas divisiones de la colonia.' },
{ from: 1862, to: 1899, seconds: 14, text: 'Las guerras entre vecinos dejan a Bolivia sin mar y a Paraguay sin la mayoría de sus hombres. Argentina y Chile ocupan por fin las tierras mapuches, y llegan millones de italianos y españoles.' },
{ from: 1950, to: 2023, seconds: 14, text: 'Golpes militares, desaparecidos y después democracia. Lo que queda: la Pachamama junto a la Virgen, el trabajo en común de los incas en las aldeas, una bandera indígena oficial en Bolivia, y la papa, que alimenta al mundo.' }
] }
] };
})();
