/* Mesoamerica. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var OLMECA = '#c9502a', MAYA = '#3f8f5b', ZAPOTECA = '#7d62b0', TEO = '#c79a2b', MEXICA = '#b0453a', PUREPECHA = '#4fa39a', ESPANA = '#c7a52f', MIXTECA = '#c9709a';
var MESO = [-107, 12, -83, 25], CENTRO = [-102.5, 15.5, -91, 21.8], MAYAB = [-94.5, 13.2, -85.5, 22], TODO = [-119, 7, -77, 33];
(window.RELATOS = window.RELATOS || {}).mesoamerica = {
title: 'Mesoamérica', maps: ['mexico', 'mesoamerica'], rivers: ['Usumacinta', 'Balsas', 'Pánuco', 'Grijalva', 'Papaloapan', 'Lerma', 'Grande', 'Motagua', 'Grande de Santiago', 'Coatzacoalcos', 'Rio Grande', 'Coco', 'Patuca', 'Belize', 'Hondo', 'San Pedro', 'Mezquital', 'Moctezuma', 'Atoyac', 'Yaqui', 'Fuerte'],
rename: [['Spanish Empire', 1521, 1521, 'Aztec Triple Alliance']],
lead: 'Escritura, ciudades y calendarios inventados sin saber nada del resto del mundo. Siete mapas desde las primeras mazorcas hasta el México de hoy.',
towns: [
[-94.76, 17.75, [[-1400, 'San Lorenzo', 4], [-900, '', 0]], 'sanlorenzo'], [-94.03, 18.1, [[-900, 'La Venta', 4], [-400, '', 0]], 'laventa'], [-95.44, 18.47, [[-900, 'Tres Zapotes', 2], [500, '', 0]], 'treszapotes'], [-98.77, 18.68, [[-1100, 'Chalcatzingo', 2], [-450, '', 0]], 'chalca'], [-96.77, 17.04, [[-500, 'Monte Albán', 4], [850, '', 0]], 'albán'],
[-98.84, 19.69, [[-100, 'Teotihuacán', 3], [150, 'Teotihuacán', 5], [650, 'Teotihuacán', 2], [750, '', 0]], 'teo'], [-89.92, 17.76, [[-400, 'El Mirador', 4], [150, '', 0]], 'mirador'], [-89.62, 17.22, [[-200, 'Tikal', 3], [300, 'Tikal', 5], [900, '', 0]], 'tikal'], [-89.81, 18.1, [[450, 'Calakmul', 4], [900, '', 0]], 'calakmul'], [-92.05, 17.48, [[430, 'Palenque', 3], [800, '', 0]], 'palenque'], [-89.14, 14.84, [[426, 'Copán', 3], [850, '', 0]], 'copan'], [-88.57, 20.68, [[600, 'Chichén Itzá', 3], [900, 'Chichén Itzá', 5], [1100, 'Chichén Itzá', 1]], 'chichen'], [-89.77, 20.36, [[700, 'Uxmal', 3], [1000, '', 0]], 'uxmal'], [-89.46, 20.63, [[1200, 'Mayapán', 4], [1448, '', 0]], 'mayapan'], [-89.9, 16.93, [[1450, 'Nojpetén', 2], [1697, 'Flores', 1]], 'nojpeten'], [-91.05, 14.63, [[-300, 'Kaminaljuyú', 3], [900, '', 0], [1776, 'Guatemala', 4]], 'guatemala'],
[-99.34, 20.06, [[900, 'Tula', 4], [1170, '', 0]], 'tula'], [-98.3, 19.06, [[-100, 'Cholula', 3]], 'cholula'], [-99.13, 19.43, [[1325, 'Tenochtitlan', 3], [1430, 'Tenochtitlan', 5], [1521.7, 'Ciudad de México', 5]], 'mexico'], [-98.87, 19.51, [[1430, 'Texcoco', 3], [1560, '', 0]], 'texcoco'], [-98.24, 19.32, [[1350, 'Tlaxcala', 3], [1700, 'Tlaxcala', 1]], 'tlaxcala'], [-101.58, 19.62, [[1400, 'Tzintzuntzan', 4], [1560, '', 0]], 'tzin'], [-92.35, 14.85, [[1487, 'Xoconochco (cacao)', 1], [1560, '', 0]], 'xoco'], [-96.13, 19.2, [[1519.3, 'Veracruz', 3]], 'veracruz'], [-99.9, 16.85, [[1565, 'Acapulco', 3]], 'acapulco'], [-102.57, 22.77, [[1548, 'Zacatecas', 4]], 'zacatecas'], [-101.26, 21.02, [[1554, 'Guanajuato', 3]], 'guanajuato'], [-89.62, 20.97, [[1542, 'Mérida', 3]], 'merida'], [-103.35, 20.67, [[1542, 'Guadalajara', 3]], 'guadalajara'], [-82.4, 23.13, [[1519, 'La Habana', 3]], 'habana'], [-106.07, 28.64, [[1709, 'Chihuahua', 3]], 'chihuahua'], [-106.49, 31.74, [[1850, 'Ciudad Juárez', 3]], 'juarez'], [-117.04, 32.53, [[1889, 'Tijuana', 3]], 'tijuana'], [-98.49, 29.42, [[1718, 'San Antonio', 3]], 'sanantonio'], [-118.24, 34.05, [[1781, 'Los Ángeles', 2]], 'la'], [-92.64, 16.74, [[1528, 'San Cristóbal', 2]], 'sancris'], [-89.2, 13.69, [[1545, 'San Salvador', 2]], 'sansalvador'], [-97.05, 18.85, [[1700, '', 0]], 'nada']
],
fields: { lenguas: {
span: 170, box: [-107, 13.2, -83.5, 26], reach: 4, fade: 1,
kinds: { may: ['lenguas mayas', MAYA, [[-90.5, 16.7, -1500, 1650], [-88.8, 20.3, 1650]]], nah: ['náhuatl y parientes', '#b0453a', [[-105.4, 23.8, -1500, 800], [-99, 19.6, 1000]]], oto: ['otopame, zapoteco\ny mixteco', '#7d62b0', [[-98.4, 18.8, -1500, 750], [-97.2, 17, 750, 1950]]], mix: ['mixe-zoque\n(¿olmecas?)', '#c9502a', [[-94.4, 17.4, -1500, 1500]]], tar: ['purépecha', PUREPECHA, [[-101.9, 19.3, -200, 1700]]], tot: ['totonaco', '#d3a021', [[-97.4, 20.4, 200, 1700]]], esp: ['español', '#c7a52f', [[-101.5, 22, 1780]]], otr: ['otras lenguas', '#9aa07a', [[-85.6, 14.6]]] },
places: [
[-105, 24.5, [[-1500, 'nah'], [1720, 'esp']]], [-103, 23, [[-1500, 'nah'], [1650, 'esp']]], [-104.6, 21.5, [[-1500, 'nah'], [1880, 'esp']]], [-100.5, 24.5, [[-1500, 'otr'], [1680, 'esp']]], [-98.5, 24, [[-1500, 'otr'], [1750, 'esp']]], [-103.5, 20, [[-1500, 'otr'], [700, 'nah'], [1700, 'esp']]], [-101, 21.3, [[-1500, 'oto'], [1660, 'esp']]], [-101.8, 19.5, [[-1500, 'tar']]], [-102.3, 18.3, [[-1500, 'otr'], [900, 'nah'], [1750, 'esp']]], [-99.8, 19.7, [[-1500, 'oto'], [1860, 'esp']]], [-99, 20.4, [[-1500, 'oto'], [900, 'nah'], [1880, 'esp']]], [-99, 19.2, [[-1500, 'oto'], [750, 'nah'], [1840, 'esp']]], [-98, 19, [[-1500, 'oto'], [900, 'nah']]], [-99.6, 17.8, [[-1500, 'otr'], [1050, 'nah'], [1860, 'esp']]], [-98.4, 21.3, [[-1500, 'may'], [1150, 'nah']]], [-98.6, 22.4, [[-1500, 'may'], [1800, 'esp']]], [-97.6, 20.2, [[-1500, 'mix'], [150, 'tot'], [1910, 'esp']]], [-96.3, 19.2, [[-1500, 'mix'], [300, 'tot'], [1100, 'nah'], [1800, 'esp']]],
[-97.6, 17.3, [[-1500, 'oto']]], [-96.6, 16.9, [[-1500, 'oto']]], [-98.6, 16.7, [[-1500, 'oto'], [1900, 'esp']]], [-95.6, 16.4, [[-1500, 'mix'], [1000, 'oto']]], [-95.3, 18.2, [[-1500, 'mix'], [900, 'nah'], [1880, 'esp']]], [-94, 17.8, [[-1500, 'mix'], [1000, 'nah'], [1880, 'esp']]], [-94.8, 17.1, [[-1500, 'mix']]], [-93.4, 17, [[-1500, 'mix'], [1900, 'esp']]], [-93.2, 18, [[-1500, 'mix'], [-200, 'may'], [1860, 'esp']]], [-92.8, 15.3, [[-1500, 'mix'], [1000, 'may'], [1850, 'esp']]],
[-92.2, 16.7, [[-1500, 'may']]], [-91, 15.3, [[-1500, 'may']]], [-90, 15.8, [[-1500, 'may']]], [-90.2, 17.2, [[-1500, 'may'], [1880, 'esp']]], [-89.5, 18.5, [[-1500, 'may'], [1880, 'esp']]], [-89, 20.5, [[-1500, 'may']]], [-90.5, 19.5, [[-1500, 'may'], [1900, 'esp']]], [-87.8, 19.8, [[-1500, 'may']]], [-88.8, 15, [[-1500, 'may'], [1750, 'esp']]], [-90.3, 14.2, [[-1500, 'may'], [1000, 'nah'], [1750, 'esp']]], [-89.2, 13.7, [[-1500, 'otr'], [1000, 'nah'], [1750, 'esp']]], [-87, 14.3, [[-1500, 'otr'], [1700, 'esp']]], [-85, 14.6, [[-1500, 'otr']]]
] } },
scenes: [
{ short: 'Olmecas', title: 'Cabezas de veinte toneladas y una pelota de goma', towns: ['sanlorenzo', 'laventa', 'treszapotes', 'chalca', 'albán', 'mirador'],
areas: [{ label: 'olmecas', color: OLMECA, grow: 120, names: [[-94.4, 19, -1300]], at: [[-94.8, 17.8, 110, -1450, -850], [-94.1, 18, 100, -1100, -400], [-95.4, 18.4, 80, -1000, -400]] }, { label: 'objetos de estilo olmeca', color: '#d9a066', grow: 120, names: [[-99.8, 17.3, -1050, -450], [-91.8, 14.2, -900, -450]], at: [[-98.8, 18.8, 90, -1200, -450], [-99.1, 19.5, 80, -1200, -450], [-96.7, 17.1, 80, -1150, -450], [-99.2, 17.8, 70, -1100, -500], [-92.3, 14.9, 90, -1000, -450], [-91.2, 14.6, 70, -850, -450]] }],
moves: [
{ path: [[-95, 18.35, -1250], [-95.2, 18, -1230], [-94.8, 17.78, -1210]], label: 'basalto', color: NEGRO, icon: 'gente', width: 5, rough: true, until: -900 },
{ path: [[-89.7, 14.9, -1100], [-91.8, 15.5, -1050], [-93.5, 17, -1000], [-94, 18, -950]], label: 'jade', color: VERDE, icon: 'plata', flow: true, rough: true, until: -400 },
{ path: [[-97.6, 19, -1200], [-96.2, 18.4, -1150], [-94.9, 17.9, -1100]], label: 'obsidiana', color: MORADO, icon: 'plata', flow: true, rough: true, until: -400 }
],
events: [{ year: -1500, at: [-99.2, 17.95], text: 'maíz, domesticado en el Balsas hace 9.000 años', kind: 'lugar', until: -1180, pulse: 60 }],
key: [['area', OLMECA, 'olmecas'], ['area', '#d9a066', 'influencia de su estilo'], ['flow', VERDE, 'jade'], ['line', NEGRO, 'bloques de basalto']],
sure: 'Las ciudades y las 17 cabezas conocidas están excavadas. No sabemos cómo se llamaban a sí mismos: «olmeca» es un nombre azteca posterior. Si fueron la cultura madre o una entre varias hermanas se sigue discutiendo.',
sources: ['Olmecs', 'Olmec colossal heads', 'Maize', 'Mesoamerican ballgame', 'San Lorenzo Tenochtitlán'],
beats: [
{ from: -1500, to: -950, seconds: 13, box: [-101, 14.5, -88.5, 21.2], text: 'Todo empezó con una hierba silvestre que generaciones de campesinos convirtieron en maíz. Con excedentes nace la primera ciudad: sus jefes hacen arrastrar piedras enormes, sin ruedas ni animales, para esculpir su retrato.' },
{ from: -900, to: -420, seconds: 12, text: 'Su estilo se copia a cientos de kilómetros. De esta época vienen cosas que compartirán todos los demás: el juego de pelota, el calendario de 260 días, el hombre jaguar, el sacrificio.' }
] },

{ short: 'Teotihuacán', title: 'La gran ciudad de la que no sabemos ni el nombre', towns: ['teo', 'albán', 'tikal', 'mirador', 'copan', 'guatemala', 'cholula', 'calakmul', 'treszapotes', 'palenque'],
polities: { 'Zapotec Civilization': ['Zapotecas', ZAPOTECA, []], 'Mayan City-States': ['Ciudades mayas', MAYA, []] },
areas: [{ label: 'Teotihuacán', color: TEO, grow: 100, names: [[-98.8, 20.6, 100, 640]], at: [[-98.9, 19.6, 110, 0, 650], [-98.2, 19, 70, 100, 600]] }],
moves: [
{ path: [[-98.8, 19.6, 377.3], [-96, 18.3, 377.5], [-92.5, 17.6, 377.8], [-90.4, 17.4, 378], [-89.6, 17.25, 378.05]], label: 'guerreros de Teotihuacán', color: ROJO, icon: 'ejercito', until: 470 },
{ path: [[-98.7, 19.7, 200], [-96.8, 17.3, 230]], label: '', color: MORADO, icon: 'plata', flow: true, until: 620 },
{ path: [[-98.7, 19.7, 200], [-95.5, 18.3, 220], [-91.2, 14.8, 260]], label: 'obsidiana', color: MORADO, icon: 'plata', flow: true, until: 620 }
],
events: [{ year: 378.05, at: [-89.62, 17.22], text: 'cambio de rey en Tikal, 378', kind: 'batalla', until: 480, pulse: 12 }, { year: 570, at: [-98.84, 19.69], text: 'arden los templos, hacia 570', kind: 'batalla', until: 720, pulse: 15 }],
key: [['area', TEO, 'Teotihuacán'], ['area', ZAPOTECA, 'zapotecas'], ['area', MAYA, 'mayas'], ['line', ROJO, 'expedición de 378'], ['flow', MORADO, 'obsidiana']],
sure: 'La llegada a Tikal en enero de 378 la cuentan las propias piedras mayas. Si fue una conquista o un golpe de un grupo se discute. No se sabe qué lengua se hablaba en Teotihuacán ni cómo se llamaba: el nombre se lo dieron los aztecas.',
sources: ['Teotihuacan', 'Monte Albán', 'Tikal', "Siyaj Kʼakʼ", 'El Mirador'],
beats: [
{ from: -350, to: 250, seconds: 13, box: MESO, text: 'Los zapotecas allanan una montaña entera para levantar Monte Albán. Los mayas construyen pirámides enormes en la selva. Y en el centro crece una ciudad trazada con regla, de unos cien mil habitantes.' },
{ from: 280, to: 480, seconds: 13, text: 'En Teotihuacán viven en barrios de extranjeros gentes de todas partes. En 378 sus guerreros aparecen en Tikal, a mil kilómetros, muere el rey y ponen a otro.' },
{ from: 500, to: 740, seconds: 11, text: 'Los palacios arden, y parece que el fuego lo puso su propia gente. La ciudad se vacía. Mil años después los aztecas la visitarán y dirán que allí nacieron los dioses.' }
] },

{ short: 'Mayas', title: 'Una Grecia en la selva', towns: ['tikal', 'calakmul', 'palenque', 'copan', 'chichen', 'uxmal', 'mayapan', 'nojpeten', 'mirador', 'guatemala'],
polities: { 'Mayan City-States': ['Ciudades mayas', MAYA, []], 'Later Mayan City-States': ['Ciudades mayas', MAYA, []], 'Classic Veracruz Culture': ['Veracruz', '#d3a021', []] },
moves: [
{ path: [[-89.8, 18, 560], [-89.5, 17.6, 561], [-89.6, 17.25, 562]], label: 'Calakmul contra Tikal', color: ROJO, icon: 'ejercito', until: 690 },
{ path: [[-89.6, 17.3, 830], [-89.7, 18.8, 880], [-89, 20.3, 930]], label: 'hacia el norte', color: NEGRO, icon: 'gente', width: 6, rough: true, until: 1150 },
{ path: [[-88.3, 16, 1000], [-87.3, 18.3, 1020], [-87, 20.8, 1040], [-88.5, 21.7, 1060], [-90.6, 20.8, 1080], [-91.8, 18.7, 1100]], label: 'canoas con sal, cacao y miel', color: OCRE, icon: 'barco', flow: true, rough: true, until: 1500 }
],
events: [{ year: 562, at: [-89.62, 17.22], text: 'Tikal, derrotada, 562', kind: 'batalla', until: 660, pulse: 10 }, { year: 869, at: [-89.62, 17.22], text: 'última fecha escrita en Tikal, 869', kind: 'lugar', until: 1000, pulse: 15 }],
key: [['area', MAYA, 'mayas'], ['line', ROJO, 'guerra'], ['line', NEGRO, 'la población se mueve'], ['flow', OCRE, 'comercio por la costa']],
sure: 'Hoy se lee la mayor parte de los textos mayas, así que conocemos reyes y fechas al día. El mapa los pinta de un color, pero eran decenas de ciudades rivales. El abandono del sur tuvo varias causas: sequías, guerras y campos agotados.',
sources: ['Maya civilization', 'Maya script', 'Tikal–Calakmul wars', 'Classic Maya collapse', 'Chichen Itza', 'Maya calendar'],
beats: [
{ from: 540, to: 790, seconds: 14, box: MAYAB, text: 'Nunca hubo un imperio maya. Eran ciudades rivales con la misma cultura, como en Grecia. Inventaron el cero, calcularon Venus con un error de horas y escribieron sus guerras en piedra.' },
{ from: 800, to: 1050, seconds: 13, text: 'En cien años se vacían las ciudades del sur. Los mayas no desaparecen: se van al norte y a las montañas. Chichén Itzá toma el relevo.' },
{ from: 1100, to: 1500, seconds: 11, text: 'Sus canoas comercian por toda la costa. Cuando llegan los españoles no hay un rey al que capturar, y tardarán casi dos siglos en someterlos.' }
] },

{ short: 'Mexicas', title: 'Una isla en un lago', towns: ['tula', 'mexico', 'texcoco', 'tlaxcala', 'tzin', 'xoco', 'cholula', 'mayapan', 'albán', 'chichen'],
polities: { 'Aztec Triple Alliance': ['Triple Alianza (aztecas)', MEXICA, []], 'Michoacán': ['Purépechas', PUREPECHA, []], 'Later Mayan City-States': ['Ciudades mayas', MAYA, []], 'Zapotec Civilization': ZAPOTECA },
areas: [{ label: 'toltecas', color: TEO, grow: 60, names: [[-100.8, 20.7, 960, 1160]], at: [[-99.3, 20.1, 120, 900, 1160]] }, { label: 'mixtecos y zapotecas', color: MIXTECA, grow: 60, names: [[-97, 16.4, 1100, 1480]], at: [[-97.6, 17.2, 110, 1000, 1500], [-96.6, 16.8, 100, 1000, 1500]] }],
moves: [
{ path: [[-104.8, 23.5, 1110], [-102.5, 22, 1160], [-100.8, 20.7, 1220], [-99.3, 19.9, 1270], [-99.13, 19.45, 1325]], label: 'los mexicas', color: ROJO, icon: 'gente', width: 6, rough: true, until: 1425 },
{ path: [[-99.1, 19.4, 1440], [-98.8, 17.9, 1455], [-96.8, 17.1, 1470], [-94.8, 16.4, 1486], [-92.5, 14.9, 1500]], label: 'conquistas', color: ROJO, icon: 'ejercito' },
{ path: [[-99.2, 19.4, 1478], [-100.4, 19.6, 1479], [-101, 19.6, 1479.3]], label: '', color: ROJO, icon: 'ejercito', until: 1500 },
{ path: [[-92.6, 15, 1500], [-95.2, 16.6, 1503], [-97.2, 18.2, 1506], [-99, 19.3, 1510]], label: 'cacao, plumas y jade', color: OCRE, icon: 'plata', flow: true }
],
events: [{ year: 1325, at: [-99.13, 19.43], text: 'Tenochtitlan, 1325', kind: 'lugar', until: 1428, pulse: 15 }, { year: 1479.3, at: [-101, 19.62], text: 'los purépechas vencen, 1479', kind: 'batalla', pulse: 4 }],
key: [['area', MEXICA, 'tierras que pagan tributo'], ['area', PUREPECHA, 'purépechas, nunca vencidos'], ['line', ROJO, 'migración y conquistas'], ['flow', OCRE, 'tributo']],
sure: 'La migración desde Aztlán es un relato propio, medio historia y medio mito, y el camino es aproximado. El imperio está bien descrito por sus libros de tributos. El mapa no separa Tlaxcala, que seguía independiente en el centro.',
sources: ['Aztec Empire', 'Tula (Mesoamerican site)', 'Aztlán', 'Tenochtitlan', 'Purépecha Empire', 'Flower war', 'Codex Mendoza'],
beats: [
{ from: 940, to: 1330, seconds: 13, box: [-106.5, 14.5, -88, 24], text: 'Del norte seco llegan tribus que hablan náhuatl. Los últimos, los mexicas, solo encuentran sitio en una isla pantanosa. Dicen que un águila sobre un nopal les señaló el lugar: es el escudo de México.' },
{ from: 1427, to: 1490, seconds: 13, box: CENTRO, text: 'En dos siglos la isla es una ciudad de unas doscientas mil personas, con jardines flotantes, acueducto y escuela para todos. Se alía con dos vecinas y conquista. Solo los purépechas, con armas de cobre, la frenan.' },
{ from: 1491, to: 1518, seconds: 11, text: 'No gobierna a los vencidos: les cobra en cacao, plumas y prisioneros para sus altares. Tiene muchos súbditos y muy pocos amigos.' }
] },

{ short: 'La conquista', title: 'No fueron quinientos españoles', towns: ['mexico', 'tlaxcala', 'cholula', 'veracruz', 'tzin', 'texcoco', 'nojpeten', 'merida', 'guatemala', 'habana', 'sancris', 'acapulco', 'zacatecas'],
polities: { 'Aztec Triple Alliance': ['Triple Alianza', MEXICA, []], 'Michoacán': ['Purépechas', PUREPECHA, []], 'Later Mayan City-States': ['Ciudades mayas', MAYA, []], 'Itza Mayans': ['Itzáes', MAYA, []], 'Spanish Empire': ['Imperio español', ESPANA, []] },
areas: [{ label: 'viruela', color: '#2b2326', grow: 0.35, names: [[-97.2, 20.3, 1520.5, 1521.7]], at: [[-96.2, 19.4, 110, 1520.35, 1521.75], [-98.2, 19.2, 110, 1520.6, 1521.75], [-99.1, 19.5, 110, 1520.75, 1521.75], [-100.5, 19.3, 100, 1521, 1521.75], [-97, 17.4, 120, 1521.1, 1521.75]] }],
moves: [
{ path: [[-82.6, 22.8, 1519.1], [-86.7, 20.5, 1519.15], [-90.5, 21.5, 1519.19], [-92.6, 18.7, 1519.22], [-96, 19.3, 1519.31]], label: 'Cortés', color: OCRE, icon: 'barco', until: 1521.8 },
{ path: [[-96.2, 19.3, 1519.62], [-97.5, 19.5, 1519.66], [-98.2, 19.3, 1519.72], [-98.3, 19.05, 1519.8], [-99.1, 19.4, 1519.86]], label: 'con miles de totonacas y tlaxcaltecas', color: ROJO, icon: 'ejercito', width: 5, until: 1521.8 },
{ path: [[-99.1, 19.35, 1523.9], [-96.8, 16.8, 1524], [-93, 15.2, 1524.1], [-91, 14.7, 1524.3]], label: 'Alvarado', color: ROJO, icon: 'ejercito', until: 1545 },
{ path: [[-99.2, 19.4, 1529.9], [-101.6, 19.7, 1530.1], [-103.5, 20.7, 1530.4], [-105, 22, 1530.8]], label: 'Guzmán', color: ROJO, icon: 'ejercito', until: 1545 }
],
events: [{ year: 1519.8, at: [-98.3, 19.06], text: 'matanza de Cholula', kind: 'batalla', until: 1520.3, pulse: 0.15 }, { year: 1520.5, at: [-99.2, 19.47], text: 'Noche Triste, 30 de junio', kind: 'batalla', until: 1521, pulse: 0.15 }, { year: 1521.62, at: [-99.13, 19.43], text: 'cae Tenochtitlan, 13 de agosto', kind: 'batalla', until: 1524, pulse: 0.2 }, { year: 1697.2, at: [-89.9, 16.93], text: 'última ciudad maya libre, 1697', kind: 'batalla', pulse: 6 }],
key: [['line', ROJO, 'españoles y sus aliados'], ['area', '#2b2326', 'viruela'], ['area', ESPANA, 'Imperio español'], ['area', MAYA, 'mayas libres']],
sure: 'Las fechas son exactas y hay relatos españoles e indígenas. En el sitio de Tenochtitlan más de nueve de cada diez atacantes eran indígenas. La población de México cayó quizá un 80 o 90 por ciento en un siglo: las cifras absolutas se discuten mucho.',
sources: ['Spanish conquest of the Aztec Empire', 'Tlaxcala (Nahua state)', 'La Malinche', 'Spanish conquest of Guatemala', 'Spanish conquest of Petén', 'Cocoliztli epidemics'],
beats: [
{ from: 1519.05, to: 1519.95, seconds: 14, box: [-101, 15.6, -82, 23.2], text: 'Cortés desembarca con unos quinientos hombres y una mujer que lo cambia todo: Malintzin, que habla náhuatl y maya. Gracias a ella entiende que medio país odia a los aztecas.' },
{ from: 1520, to: 1521.75, seconds: 14, box: CENTRO, text: 'Lo expulsan de la ciudad. Entonces llega la viruela y mata al nuevo emperador y a miles más. Cortés vuelve con decenas de miles de tlaxcaltecas. La ciudad resiste casi tres meses y acaba arrasada.' },
{ from: 1523, to: 1700, seconds: 13, box: [-108, 12.5, -82, 26], text: 'Los tlaxcaltecas acompañan la conquista hasta Guatemala y se les respetan tierras y títulos. Los mayas itzáes resisten en su isla del Petén hasta 1697, más de siglo y medio después.' }
] },

{ short: 'De Nueva España a México', title: 'El galeón, la virgen y la mitad perdida', towns: ['mexico', 'veracruz', 'acapulco', 'zacatecas', 'guanajuato', 'guadalajara', 'merida', 'guatemala', 'habana', 'chihuahua', 'sanantonio', 'la', 'sancris', 'sansalvador', 'juarez', 'tijuana'],
polities: { 'Spanish Empire': ['Imperio español', ESPANA, []], 'First Mexican Empire': ['Imperio mexicano', MAYA, []], 'Federated Republic of Mexico': ['México', MAYA, []], 'Centralist Republic of Mexico': ['México', MAYA, []], 'Second Federal Republic of Mexico': ['México', MAYA, []], 'Second Mexican Empire': ['Imperio de Maximiliano', MAYA, []], 'Mexico': ['México', MAYA, []], 'Mexicans': ['Insurgentes', '#7ab08a', []], 'United Provinces of Central America': ['Centroamérica', '#4fa39a', []], 'United States of America': ['Estados Unidos', '#6f86a8', []], 'Republic of Texas': ['Texas', '#8f9fc0', []], 'Guatemala': ['Guatemala', '#4fa39a', []], 'Honduras': '#7d9a4a', 'Republic of Nicaragua': '#5a9a8a', 'Republic of El Salvador': '#c9a04a', 'Itza Mayans': ['Itzáes', '#3f8f5b', []] },
moves: [
{ path: [[-124, 17.5, 1570], [-115, 16.5, 1575], [-105, 16.3, 1580], [-100, 16.8, 1585]], label: 'seda y porcelana de Manila', color: MORADO, icon: 'barco', flow: true, width: 5, until: 1815 },
{ path: [[-102.5, 22.7, 1560], [-101, 21, 1570], [-99.2, 19.5, 1580], [-96.2, 19.2, 1590], [-90, 23.2, 1600], [-82.5, 23.4, 1610]], label: 'plata', color: OCRE, icon: 'plata', flow: true, width: 5, until: 1815 },
{ path: [[-96.2, 19.2, 1847.2], [-98.2, 19.1, 1847.4], [-99.1, 19.4, 1847.7]], label: 'invasión de Estados Unidos', color: '#2f4a78', icon: 'ejercito', until: 1862 }
],
events: [{ year: 1531.9, at: [-99.1, 19.8], text: 'Virgen de Guadalupe, 1531', kind: 'lugar', until: 1650, pulse: 8 }, { year: 1810.7, at: [-100.93, 21.16], text: 'grito de Hidalgo, 1810', kind: 'batalla', until: 1826, pulse: 3 }, { year: 1847, at: [-88.4, 20.4], text: 'guerra de castas maya, 1847-1901', kind: 'batalla', until: 1905, pulse: 4 }],
key: [['flow', MORADO, 'galeón de Manila'], ['flow', OCRE, 'plata hacia España'], ['area', MAYA, 'México'], ['area', '#6f86a8', 'Estados Unidos'], ['line', '#2f4a78', 'guerra de 1847']],
sure: 'Fronteras y fechas son las de los tratados. En el norte, España y luego México reclamaban tierras donde mandaban en realidad comanches, apaches y otros pueblos.',
sources: ['New Spain', 'Manila galleon', 'Our Lady of Guadalupe', 'Mexican War of Independence', 'Mexican–American War', 'Caste War of Yucatán'],
beats: [
{ from: 1530, to: 1690, seconds: 14, box: TODO, text: 'La plata de Zacatecas paga las guerras de Europa y las sedas de China. Es el primer comercio que da la vuelta al mundo. La Virgen aparece con piel morena donde había un templo de una diosa.' },
{ from: 1800, to: 1835, seconds: 12, box: [-125, 7.5, -76, 35.8], text: 'Un cura llama a la rebelión con esa Virgen por bandera. Once años después México es independiente y llega hasta California.' },
{ from: 1836, to: 1900, seconds: 13, text: 'En 1848 pierde la mitad de su territorio ante Estados Unidos. Quienes vivían allí no cruzaron la frontera: la frontera los cruzó a ellos.' }
] },

{ short: 'Lo que queda', title: 'Las lenguas de ayer y de hoy', field: 'lenguas', towns: ['mexico', 'guatemala', 'merida', 'sancris', 'guadalajara', 'veracruz', 'sansalvador', 'zacatecas'],
moves: [{ path: [[-104.5, 23, 500], [-102, 21.5, 620], [-99.5, 20.3, 750], [-98.6, 18.9, 900], [-95, 18, 1000], [-90.5, 14.2, 1080]], label: 'hablantes de náhuatl', color: '#6a1510', icon: 'gente', width: 5, rough: true, until: 1400 }],
events: [{ year: 1910.9, at: [-98.95, 18.7], text: 'Zapata y la Revolución, 1910', kind: 'batalla', until: 1945, pulse: 6 }, { year: 1982, at: [-91, 15.6], text: 'genocidio maya en Guatemala, 1981-83', kind: 'batalla', until: 2030, pulse: 5 }, { year: 1994, at: [-92.4, 17.1], text: 'alzamiento zapatista, 1994', kind: 'lugar', until: 2030, pulse: 4 }],
key: [['area', '#c7a52f', 'español'], ['area', MAYA, 'lenguas mayas'], ['area', '#b0453a', 'náhuatl y parientes'], ['area', ZAPOTECA, 'zapoteco, mixteco, otomí']],
sure: 'Las lenguas vivas y las familias están bien estudiadas. El color indica la lengua principal en cada zona según mi reconstrucción: el español entró antes en las ciudades, y en muchas zonas amarillas aún se habla otra lengua en casa.',
sources: ['Mesoamerican languages', 'Nahuatl', 'Mayan languages', 'Mexican Revolution', 'Guatemalan genocide', 'Zapatista uprising', 'Day of the Dead'],
beats: [
{ from: -1450, to: 1500, seconds: 13, box: MESO, text: 'Los olmecas hablaban quizá una lengua mixe-zoque. El náhuatl bajó del norte y se hizo la lengua franca. Hasta los frailes la usaron para predicar.' },
{ from: 1520, to: 1920, seconds: 12, text: 'El español tardó: en 1820 la mayoría de los mexicanos aún hablaba una lengua indígena. Fue la escuela del siglo XIX, ya sin España, la que más la arrinconó.' },
{ from: 1930, to: 2023, seconds: 14, text: 'Hoy más de siete millones hablan lenguas indígenas en México, y casi media Guatemala es maya. Dices náhuatl cuando dices tomate, chocolate, aguacate o chicle. Y el Día de Muertos junta a los difuntos de antes con los santos de España.' }
] }
] };
})();
