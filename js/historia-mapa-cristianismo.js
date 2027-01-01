/* Christianity. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', TURQ = '#0f6f86';
var CAT = '#4a86c5', ORT = '#7a5bb0', PRO = '#3fa7c0', ISLAM = '#2f8a5b', ROMA = '#c9709a', GRIS = '#8a94a0';
var MED = [-11, 24, 50, 54], EURO = [-25, 34, 48, 66];
(window.RELATOS = window.RELATOS || {})['cristianismo'] = {
title: 'El cristianismo', maps: ['mundo', 'africaancha', 'estepa', 'europa', 'oriente'], rank: 2,
lead: 'De una docena de galileos a la religión más extendida del mundo, y todas sus rupturas por el camino. Ocho mapas.',
towns: [
[35.23, 31.78, [[-100, 'Jerusalén', 4]], 'jeru'], [35.3, 32.7, [[0, 'Nazaret', 2], [500, '', 0]], 'nazaret'], [36.29, 33.51, [[-100, 'Damasco', 3]], 'damasco'], [36.16, 36.2, [[-100, 'Antioquía', 4], [1268, '', 0]], 'antio'], [27.34, 37.94, [[-100, 'Éfeso', 3], [700, '', 0]], 'efeso'], [22.88, 37.91, [[-40, 'Corinto', 3], [600, '', 0]], 'corinto'], [23.73, 37.97, [[-100, 'Atenas', 3]], 'atenas'], [12.48, 41.9, [[-100, 'Roma', 5]], 'roma'], [29.92, 31.2, [[-100, 'Alejandría', 5], [800, 'Alejandría', 3]], 'aleja'], [10.32, 36.85, [[0, 'Cartago', 4], [700, '', 0]], 'cartago'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [29.72, 40.43, [[100, 'Nicea', 2], [800, '', 0]], 'nicea'], [9.19, 45.46, [[300, 'Milán', 3]], 'milan'],
[44.3, 40.16, [[200, 'Echmiadzin', 2]], 'echm'], [38.72, 14.13, [[200, 'Aksum', 3], [950, '', 0]], 'aksum'], [39.04, 12.03, [[1190, 'Lalibela', 3]], 'lalibela'], [44.58, 33.09, [[200, 'Ctesifonte', 4], [750, '', 0]], 'ctes'], [108.94, 34.34, [[600, "Chang'an", 4], [910, "Xi'an", 3]], 'changan'], [62.2, 37.66, [[200, 'Merv', 3], [1221, '', 0]], 'merv'], [76.2, 10.2, [[50, 'Muziris', 3], [1341, '', 0]], 'kerala'], [37.2, 31.1, [[300, '', 0]], 'x'],
[-6.65, 54.35, [[444, 'Armagh', 2]], 'armagh'], [-6.4, 56.33, [[563, 'Iona', 2], [1100, '', 0]], 'iona'], [1.08, 51.28, [[597, 'Canterbury', 3]], 'cant'], [13.81, 41.49, [[529, 'Montecassino', 2], [1100, '', 0]], 'monte'], [4.66, 46.43, [[910, 'Cluny', 3], [1500, '', 0]], 'cluny'], [-8.54, 42.88, [[830, 'Santiago', 3]], 'santiago'], [30.52, 50.45, [[880, 'Kiev', 4]], 'kiev'], [37.62, 55.75, [[1330, 'Moscú', 5]], 'moscu'], [24.33, 40.16, [[963, 'Athos', 2]], 'athos'], [17.63, 59.9, [[500, 'Upsala', 2], [1600, '', 0]], 'upsala'], [4.8, 43.95, [[1309, 'Aviñón', 3], [1500, '', 0]], 'avinon'], [12.61, 43.07, [[1200, 'Asís', 2], [1500, '', 0]], 'asis'], [1.44, 43.6, [[1100, 'Toulouse', 3]], 'toulouse'],
[12.65, 51.87, [[1502, 'Wittenberg', 3], [1700, '', 0]], 'witt'], [6.14, 46.2, [[1400, 'Ginebra', 3]], 'ginebra'], [8.54, 47.37, [[1400, 'Zúrich', 3]], 'zurich'], [11.12, 46.07, [[1500, 'Trento', 2], [1700, '', 0]], 'trento'], [-0.12, 51.5, [[1066, 'Londres', 4]], 'londres'], [2.35, 48.86, [[1000, 'París', 4]], 'paris'], [7.63, 51.96, [[1500, 'Münster', 2], [1700, '', 0]], 'munster'], [14.42, 50.09, [[1350, 'Praga', 3]], 'praga'], [-3.7, 40.42, [[1561, 'Madrid', 4]], 'madrid'],
[-99.13, 19.43, [[1522, 'México', 5]], 'mexico'], [-77.04, -12.05, [[1535, 'Lima', 4]], 'lima'], [-55.5, -27.3, [[1610, 'misiones guaraníes', 2], [1770, '', 0]], 'guarani'], [73.9, 15.5, [[1510, 'Goa', 3]], 'goa'], [129.87, 32.75, [[1571, 'Nagasaki', 3]], 'naga'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [14.25, -6.27, [[1491, 'Mbanza Kongo', 2], [1700, '', 0]], 'kongo'], [116.4, 39.9, [[1420, 'Pekín', 4]], 'pekin'], [-71.06, 42.36, [[1630, 'Boston', 4]], 'boston'],
[-118.24, 34.05, [[1880, 'Los Ángeles', 5]], 'la'], [3.38, 6.52, [[1860, 'Lagos', 5]], 'lagos'], [-46.63, -23.55, [[1900, 'São Paulo', 5]], 'sp'], [28.05, -26.2, [[1886, 'Johannesburgo', 4]], 'joburg'], [-89.2, 13.7, [[1900, 'San Salvador', 3]], 'sansal'], [126.98, 37.57, [[1880, 'Seúl', 4]], 'seul'], [15.3, -4.33, [[1920, 'Kinsasa', 4]], 'kinsasa']
],
scenes: [
{ short: 'Galilea', title: 'De un carpintero a una red de cartas', towns: ['jeru', 'nazaret', 'damasco', 'antio', 'efeso', 'corinto', 'atenas', 'roma', 'aleja'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, [[17, 46]]], 'Parthian Empire': ['Partia', '#c79a2b', []] },
areas: [{ label: '', color: CAT, grow: 25, at: [[35.2, 31.8, 90, 31], [35.5, 32.9, 80, 31], [36.2, 35.9, 110, 40], [32.8, 39, 160, 50], [27.8, 38, 130, 54], [23, 38.5, 130, 52], [12.5, 41.8, 90, 50], [30, 31, 90, 60]] }],
moves: [
{ path: [[35.3, 32.7, 28], [35.55, 32.9, 28.5], [35.5, 32.2, 29.5], [35.25, 31.8, 30]], label: 'Jesús', color: ROJO, icon: 'gente', width: 5, until: 36 },
{ path: [[36.2, 36.2, 46], [33, 35, 47], [31, 37.9, 47.5], [33.2, 37.6, 48], [36.1, 36.2, 49]], label: 'Pablo, primer viaje', color: AZUL, icon: 'barco', width: 4, until: 58 },
{ path: [[36.2, 36.3, 50], [31, 38.5, 50.5], [26, 39.8, 51], [24.3, 41, 51.3], [23.6, 38, 51.7], [22.9, 37.9, 52], [27.4, 37.9, 54], [35, 32, 57]], label: 'Pablo, a Grecia', color: AZUL, icon: 'barco', width: 5, until: 64 },
{ path: [[34.9, 32.4, 59.5], [28, 35.8, 59.7], [24, 34.8, 59.8], [14.4, 35.9, 60], [12.5, 41.7, 60.5]], label: 'Pablo, preso, a Roma', color: AZUL, icon: 'barco', width: 5 }
],
events: [{ year: 30.3, at: [35.23, 31.78], text: 'crucifixión, hacia el 30', kind: 'batalla', until: 44, pulse: 3 }, { year: 64.5, at: [12.48, 41.9], text: 'Nerón los persigue, 64', kind: 'batalla', until: 90, pulse: 3 }, { year: 70.6, at: [35.23, 31.78], text: 'cae Jerusalén, 70', kind: 'batalla', pulse: 3 }],
key: [['area', CAT, 'comunidades cristianas'], ['line', AZUL, 'viajes de Pablo'], ['line', ROJO, 'Jesús']],
sure: 'Casi todos los historiadores aceptan que Jesús existió y que lo crucificaron con Poncio Pilato. Los viajes de Pablo se conocen por sus cartas y por los Hechos de los Apóstoles; las fechas pueden variar unos pocos años. La resurrección es materia de fe, no de mapas.',
sources: ['Historical Jesus', 'Paul the Apostle', 'Pauline epistles', 'Christianity in the 1st century', 'Council of Jerusalem', 'Early Christianity'],
beats: [
{ from: 27, to: 45, seconds: 13, box: [30, 29, 42, 38.5], text: 'Un judío de Galilea cura, cuenta historias de ovejas y semillas y dice que el reino de Dios ya está llegando, primero para los pobres. Los romanos lo clavan en una cruz. Sus amigos aseguran que lo han visto vivo.' },
{ from: 46, to: 95, seconds: 14, box: [8, 29, 42, 45], text: 'Pablo perseguía a los cristianos hasta que se cayó del caballo, según la tradición. Él convence a los demás de que no hace falta ser judío para entrar. Recorre miles de kilómetros y escribe cartas, que son los textos cristianos más antiguos.' }
] },
{ short: 'De perseguidos a oficiales', title: 'Constantino y el credo', towns: ['jeru', 'antio', 'efeso', 'roma', 'aleja', 'cartago', 'const', 'nicea', 'milan', 'echm', 'aksum', 'ctes', 'atenas'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, [[17, 46]]], 'Western Roman Empire': ['Roma de Occidente', ROMA, []], 'Eastern Roman Empire': ['Roma de Oriente', '#8f4f86', []], 'Sasanian Empire': ['Imperio sasánida', '#c79a2b', []], 'Kingdom of Armenia': ['Armenia', ORT, []] },
areas: [{ label: '', color: CAT, grow: 90, at: [[35.5, 32.5, 140, 90], [36.5, 36.5, 190, 90], [32, 39, 300, 110], [27.8, 38.3, 190, 90], [23, 38.6, 160, 120], [12.5, 42, 190, 110], [30.8, 30.3, 220, 150], [32, 26.5, 160, 270], [9.5, 36, 260, 170], [4.8, 45, 200, 180], [-4.5, 37.7, 200, 250], [0, 41, 190, 290], [44.3, 40, 190, 290], [44, 33, 190, 230], [38.5, 14, 170, 335], [9, 45.4, 190, 290], [2, 48, 250, 320], [21.5, 42, 260, 310], [-1, 52, 160, 330], [6, 50, 170, 320]] }],
events: [{ year: 203, at: [10.32, 36.85], text: 'Perpetua, mártir, 203', kind: 'batalla', until: 265, pulse: 10 }, { year: 303, at: [29.9, 40.77], text: 'última gran persecución, 303', kind: 'batalla', until: 322, pulse: 6 }, { year: 325, at: [29.72, 40.43], text: 'credo de Nicea, 325', kind: 'lugar', until: 400, pulse: 10 }, { year: 380, at: [22.94, 40.64], text: 'religión oficial, 380', kind: 'lugar', until: 450, pulse: 8 }],
key: [['area', CAT, 'zonas con muchos cristianos'], ['area', ROMA, 'Imperio romano']],
sure: 'Las fechas de las persecuciones y los concilios son seguras. Cuántos cristianos había es una estimación: se suele calcular un 10 % del Imperio hacia el año 300. Las manchas señalan dónde había comunidades conocidas, no su tamaño.',
sources: ['Persecution of Christians in the Roman Empire', 'Constantine the Great and Christianity', 'First Council of Nicaea', 'Edict of Thessalonica', 'Arianism', 'Perpetua and Felicity'],
beats: [
{ from: 100, to: 300, seconds: 13, box: MED, text: 'Los romanos los toman por ateos, porque no sacrifican a ningún dios. Cuidan enfermos en las epidemias, entierran a los pobres y se escriben entre ciudades. En Cartago, Perpetua, de 22 años, deja un diario antes de morir en la arena.' },
{ from: 304, to: 460, seconds: 14, text: 'Constantino los legaliza y ellos empiezan a discutir en serio. ¿Jesús es igual a Dios o lo creó Dios? En Nicea votan unos trescientos obispos: es igual. En el año 380 todos los súbditos tienen que creerlo por ley.' }
] },
{ short: 'Las Iglesias de Oriente', title: 'Cristianos en Persia, la India y China', towns: ['antio', 'aleja', 'const', 'jeru', 'ctes', 'merv', 'changan', 'kerala', 'aksum', 'lalibela', 'echm', 'roma'],
polities: { 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Eastern Roman Empire': ['Roma de Oriente', '#8f4f86', []], 'Sasanian Empire': ['Imperio sasánida', '#c79a2b', []], 'Abbasid Caliphate': ['Califato', ISLAM, []], 'Umayyad Caliphate': ['Califato', ISLAM, []], 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Makuria': ['Makuria', ORT, []], 'Mongol Empire': ['Imperio mongol', GRIS, []], 'Ilkhanate': ['Ilkanato', GRIS, []], 'Ethiopian Empire': ['Etiopía', ORT, []] },
areas: [{ label: 'Iglesia del Oriente', color: '#c9502a', grow: 100, names: [[56, 30.3, 600, 1250]], at: [[44, 34.5, 260, 440, 1390], [50, 33, 200, 480, 1100], [62, 37.5, 190, 520, 1220], [67, 39.6, 190, 600, 1380], [77, 42, 200, 780, 1390], [109, 34.5, 160, 640, 850], [76.5, 10, 160, 450], [87, 43, 190, 850, 1390], [104, 46, 260, 1010, 1380]] }, { label: 'coptos y etíopes', color: ORT, grow: 100, names: [[31, 23.4, 600, 1100]], at: [[31, 29, 240, 451], [32, 25.5, 190, 451], [31.5, 19, 260, 560, 1450], [38.6, 13, 230, 451], [39, 10.5, 200, 1100], [37, 35.5, 180, 480, 1300], [44.5, 40.2, 180, 451]] }],
moves: [
{ path: [[44.5, 33.2, 560], [62, 37.6, 590], [70, 40, 605], [85, 42.5, 620], [95, 40, 629], [108.9, 34.4, 635]], label: 'Alopén, a China', color: '#8e3512', icon: 'gente', width: 5, until: 850 },
{ path: [[50, 29, 400], [57, 24.5, 425], [70, 16, 450], [76, 10.3, 470]], label: 'a la India', color: '#8e3512', icon: 'barco', rough: true, width: 5, until: 800 }
],
events: [{ year: 451, at: [29.02, 40.98], text: 'concilio de Calcedonia, 451', kind: 'lugar', until: 600, pulse: 15 }, { year: 781, at: [108.94, 34.34], text: 'la estela de Xi\'an, 781', kind: 'lugar', until: 950, pulse: 15 }, { year: 1200, at: [39.04, 12.03], text: 'iglesias talladas en la roca', kind: 'lugar', pulse: 20 }],
key: [['area', '#c9502a', 'Iglesia del Oriente, llamada nestoriana'], ['area', ORT, 'Iglesias copta, siria, armenia y etíope'], ['line', '#8e3512', 'sus misioneros']],
sure: 'La estela de Xi\'an, escrita en chino y siríaco, prueba la llegada de Alopén en 635. Los cristianos del sur de la India creen que los fundó el apóstol Tomás en el año 52; no hay pruebas seguras, pero sí de que ya estaban allí en el siglo VI.',
sources: ['Church of the East', 'Council of Chalcedon', "Xi'an Stele", 'Saint Thomas Christians', 'Coptic Orthodox Church', 'Lalibela', 'Oriental Orthodox Churches'],
beats: [
{ from: 420, to: 850, seconds: 15, box: [22, 2, 120, 48], text: 'Cristo, ¿tenía una naturaleza o dos? Por esa pregunta Egipto, Siria, Armenia y Etiopía se separan de Roma y de Constantinopla. Y una Iglesia que habla siríaco, desde Persia, llega a China ocho siglos antes que los jesuitas.' },
{ from: 860, to: 1400, seconds: 13, text: 'Durante mil años hubo más obispos en Asia de los que imaginamos. Una madre de kanes mongoles era cristiana. Tamerlán y las pestes acaban con casi todos. En Etiopía, un rey excava once iglesias hacia abajo, en la roca viva.' }
] },
{ short: 'Monjes y reyes', title: 'Cómo se bautizó Europa', towns: ['roma', 'const', 'armagh', 'iona', 'cant', 'monte', 'cluny', 'santiago', 'kiev', 'athos', 'upsala', 'jeru'],
polities: { 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Kingdom of the Franks': ['Francos', CAT, []], 'Carolingian Empire': ['Imperio carolingio', CAT, []], 'Umayyad Caliphate': ['Califato', ISLAM, []], 'Emirate of Córdoba': ['Córdoba', ISLAM, []], 'Caliphate of Córdoba': ['Córdoba', ISLAM, []], "Kievan Rus'": ['Rus de Kiev', ORT, []], 'Holy Roman Empire': ['Sacro Imperio', CAT, []], 'Kingdom of Poland': ['Polonia', CAT, []], 'Kingdom of Hungary': ['Hungría', CAT, []], 'First Bulgarian Empire': ['Bulgaria', ORT, []], 'West Franks': ['Francos', CAT, []], 'East Franks': ['Francos', CAT, []], 'Kingdom of France': ['Francia', CAT, []], 'Kingdom of England': ['Inglaterra', CAT, []], 'Kingdom of Denmark': ['Dinamarca', CAT, []] },
moves: [
{ path: [[-3.5, 54.8, 432], [-5.5, 54.6, 435], [-6.6, 54.3, 444]], label: 'Patricio', color: VERDE, icon: 'barco', width: 5, until: 540 },
{ path: [[-6.6, 55, 563], [-6.4, 56.3, 564], [-3, 56, 600], [-1.6, 55.6, 635]], label: 'monjes irlandeses', color: VERDE, icon: 'barco', width: 5, until: 760 },
{ path: [[12.5, 42, 596], [5, 46, 596.5], [2, 50.5, 597], [1.1, 51.3, 597.4]], label: 'Agustín, a los anglos', color: AZUL, icon: 'gente', width: 5, until: 740 },
{ path: [[-1, 51, 716], [5, 52, 722], [9.3, 51.2, 740], [5.9, 53.3, 754]], label: 'Bonifacio', color: AZUL, icon: 'gente', width: 5, until: 850 },
{ path: [[28.5, 41.2, 862], [22, 44, 862.5], [17.2, 48.6, 863]], label: 'Cirilo y Metodio', color: MORADO, icon: 'gente', width: 5, until: 960 },
{ path: [[33.4, 44.6, 988], [31, 47, 988.5], [30.5, 50.3, 989]], label: 'bautismo de Rus', color: MORADO, icon: 'barco', width: 5 }
],
events: [{ year: 529, at: [13.81, 41.49], text: 'regla de san Benito: reza y trabaja', kind: 'lugar', until: 660, pulse: 15 }, { year: 782, at: [9.23, 52.92], text: 'Carlomagno: bautismo o muerte', kind: 'batalla', until: 870, pulse: 10 }, { year: 1054, at: [28.97, 41.01], text: 'cisma de Oriente, 1054', kind: 'lugar', pulse: 10 }],
key: [['line', VERDE, 'monjes irlandeses'], ['line', AZUL, 'misioneros de Roma'], ['line', MORADO, 'misioneros de Constantinopla'], ['area', CAT, 'reinos de rito latino'], ['area', ORT, 'reinos de rito griego o eslavo']],
sure: 'Las misiones y las fechas principales están documentadas. Lo normal era que se bautizara el rey y el pueblo siguiera durante generaciones con parte de sus costumbres. «Reza y trabaja» resume la regla de Benito, pero es una frase posterior.',
sources: ['Christianization', 'Rule of Saint Benedict', 'Gregorian mission', 'Saint Boniface', 'Saxon Wars', 'East–West Schism', 'Hiberno-Scottish mission'],
beats: [
{ from: 430, to: 780, seconds: 14, box: [-14, 35, 34, 62], text: 'Cuando cae Roma, los libros se salvan en los bordes. Monjes irlandeses los copian en islas barridas por el viento y luego vuelven a evangelizar el continente. Los monasterios guardan también el queso, el vino y las horas del reloj.' },
{ from: 785, to: 1100, seconds: 14, box: EURO, text: 'Unos pueblos se convierten por fe, otros por alianzas y otros con la espada al cuello. Roma y Constantinopla compiten por los eslavos. Aún se nota: los polacos escriben con letras latinas y los rusos con las que salieron de Cirilo.' }
] },
{ short: 'Cruzadas y herejes', title: 'El papa quiere mandar en todo', towns: ['roma', 'const', 'jeru', 'cluny', 'toulouse', 'asis', 'avinon', 'antio', 'praga', 'paris', 'santiago', 'londres', 'kiev'],
polities: { 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Latin Empire': ['Imperio latino', '#c0605a', []], 'Kingdom of Jerusalem': ['Jerusalén', '#c0605a', []], 'Great Seljuk Empire': ['Selyúcidas', ISLAM, []], 'Sultanate of Rum': ['Selyúcidas de Rum', ISLAM, []], 'Ayyubid Sultanate': ['Ayubíes', ISLAM, []], 'Fatimid Caliphate': ['Fatimíes', ISLAM, []], 'Mamluk Sultanate': ['Mamelucos', ISLAM, []], 'Holy Roman Empire': ['Sacro Imperio', CAT, []], 'Kingdom of France': ['Francia', CAT, []], 'Papal States': ['Estados del papa', '#e0c04a', []], 'Ottoman Empire': ['Otomanos', ISLAM, []], 'Almohad Caliphate': ['Almohades', ISLAM, []], 'Crown of Aragon': ['Aragón', CAT, []] },
areas: [{ label: 'cátaros', color: '#b3a02a', grow: 25, names: [[1.6, 42.7, 1165, 1240]], at: [[2, 43.5, 120, 1150, 1235]] }, { label: 'husitas', color: PRO, grow: 15, names: [[15.5, 50.9, 1420, 1500]], at: [[14.8, 49.8, 150, 1412]] }],
moves: [
{ path: [[4, 47, 1096], [16, 48, 1096.6], [28.8, 41.1, 1097], [36.2, 36.3, 1098], [35.3, 32, 1099]], label: 'primera cruzada', color: ROJO, icon: 'ejercito', width: 6, until: 1150 },
{ path: [[12.3, 45.4, 1202.8], [15.3, 44, 1203], [21, 37, 1203.3], [28.7, 40.9, 1204]], label: 'cuarta: saquean Constantinopla', color: ROJO, icon: 'barco', width: 5, until: 1262 },
{ path: [[12.6, 43, 1219], [20, 36.5, 1219.3], [31.5, 31.3, 1219.7]], label: 'Francisco habla con el sultán', color: VERDE, icon: 'barco', width: 4, until: 1280 }
],
events: [{ year: 1209.5, at: [3.22, 43.35], text: 'matanza de Béziers, 1209', kind: 'batalla', until: 1290, pulse: 8 }, { year: 1415.5, at: [9.18, 47.66], text: 'queman a Jan Hus, 1415', kind: 'batalla', pulse: 6 }, { year: 1378, at: [4.8, 43.95], text: 'dos papas a la vez, 1378', kind: 'lugar', until: 1420, pulse: 8 }],
key: [['line', ROJO, 'cruzadas'], ['area', '#b3a02a', 'cátaros'], ['area', PRO, 'husitas'], ['area', '#e0c04a', 'Estados del papa']],
sure: 'Los hechos están bien documentados por cronistas latinos, griegos y árabes. De la visita de Francisco al sultán al-Kamil hay testimonios de la época, pero no de lo que se dijeron. Las cruzadas también mataron a muchos judíos y cristianos orientales.',
sources: ['First Crusade', 'Fourth Crusade', 'Albigensian Crusade', 'Francis of Assisi', 'Western Schism', 'Jan Hus', 'Inquisition'],
beats: [
{ from: 1094, to: 1215, seconds: 14, box: [-10, 27, 44, 54], text: 'El papa promete el cielo a quien libere Jerusalén. Los cruzados la toman con una matanza. La cuarta cruzada ni llega: saquea Constantinopla, que era cristiana. Los griegos no lo han olvidado.' },
{ from: 1217, to: 1440, seconds: 14, text: 'Francisco, hijo de un comerciante rico, se queda desnudo en la plaza y se casa con la pobreza. A los cátaros, también pobres, los queman por herejes. Cuando hay dos papas, y luego tres, muchos piensan que esto no puede seguir igual.' }
] },
{ short: 'La Reforma', title: 'Una Biblia para cada casa', towns: ['witt', 'ginebra', 'zurich', 'trento', 'roma', 'londres', 'paris', 'munster', 'praga', 'madrid', 'moscu', 'upsala'],
areas: [{ label: 'luteranos', color: PRO, grow: 14, names: [[11, 59.5, 1545]], at: [[12.5, 52, 260, 1520], [10, 53.6, 200, 1524], [9.5, 56, 210, 1534], [15, 58.5, 330, 1532], [9.5, 61, 330, 1538], [25, 61.5, 300, 1545], [24, 57.5, 190, 1525], [9.5, 49.3, 120, 1530], [20.5, 54.5, 110, 1526], [-19, 65, 260, 1545]] }, { label: 'calvinistas', color: '#2f6f8f', grow: 14, names: [[4.2, 54.4, 1575]], at: [[6.5, 46.7, 110, 1537], [5.3, 52.3, 120, 1568], [-3.8, 56.3, 190, 1560], [0.5, 44.5, 190, 1555, 1685], [4, 44, 110, 1558, 1685], [22.5, 47.2, 130, 1560]] }, { label: 'anglicanos', color: '#5aa0a8', grow: 10, names: [[-3.3, 52.1, 1562]], at: [[-1.5, 52.3, 250, 1535, 1553], [-1.5, 52.3, 250, 1560]] }, { label: 'católicos', color: CAT, grow: 1, names: [[-4, 40.2, 1517], [20, 51.6, 1580]], at: [[-4, 40, 520, 1500], [12.5, 42.5, 330, 1500], [2, 47.3, 330, 1500], [11.8, 47.8, 170, 1500], [20, 51.8, 330, 1500], [-8, 53.2, 200, 1500], [4.6, 50.6, 110, 1500], [16, 46.5, 200, 1500]] }, { label: 'ortodoxos', color: ORT, grow: 1, names: [[33, 54, 1517]], at: [[36, 55, 600, 1500], [30, 50, 350, 1500], [25, 45, 300, 1500], [22, 40.5, 280, 1500]] }],
events: [{ year: 1517.8, at: [12.65, 51.87], text: 'las 95 tesis, 1517', kind: 'lugar', until: 1548, pulse: 4 }, { year: 1525.3, at: [10.8, 51.2], text: 'mueren cien mil campesinos, 1525', kind: 'batalla', until: 1550, pulse: 4 }, { year: 1545.9, at: [11.12, 46.07], text: 'concilio de Trento', kind: 'lugar', until: 1580, pulse: 4 }, { year: 1572.6, at: [2.35, 48.86], text: 'noche de San Bartolomé, 1572', kind: 'batalla', until: 1600, pulse: 4 }, { year: 1618.4, at: [14.42, 50.09], text: 'guerra de los Treinta Años', kind: 'batalla', until: 1650, pulse: 4 }],
key: [['area', CAT, 'católicos'], ['area', PRO, 'luteranos'], ['area', '#2f6f8f', 'calvinistas'], ['area', '#5aa0a8', 'anglicanos'], ['area', ORT, 'ortodoxos']],
sure: 'Las manchas resumen dónde dominaba cada confesión. En la realidad eran miles de trozos, ciudad a ciudad. Que Lutero clavara las tesis en la puerta se cuenta desde entonces, pero no está probado; que las envió, sí.',
sources: ['Reformation', 'Ninety-five Theses', 'German Peasants\' War', 'Council of Trent', 'Calvinism', "St. Bartholomew's Day massacre", 'Peace of Westphalia', 'Thirty Years\' War'],
beats: [
{ from: 1512, to: 1562, seconds: 14, box: [-13, 37, 42, 65], text: 'Lutero protesta contra la venta de perdones para pagar San Pedro de Roma. Traduce la Biblia al alemán de la calle y la imprenta hace el resto. Los campesinos entienden que también son libres. Lutero pide a los príncipes que los aplasten.' },
{ from: 1564, to: 1655, seconds: 14, text: 'Roma responde con el concilio de Trento, los jesuitas y el arte barroco. Siguen cien años de guerras. En 1648, media Alemania está en ruinas y los reyes acuerdan algo nuevo: cada país decide y los demás no se meten.' }
] },
{ short: 'Por todos los mares', title: 'Misiones, esclavos y resistencia', world: true, towns: ['mexico', 'lima', 'guarani', 'goa', 'naga', 'manila', 'kongo', 'pekin', 'boston', 'roma', 'madrid', 'londres', 'lagos'],
polities: { 'Spanish Empire': ['Imperio español', '#c9a24a', []], 'Portuguese Empire': ['Imperio portugués', '#7fa05a', []], 'Portuguese Colonies': ['', '#7fa05a', []], 'Kingdom of Spain': ['', '#c9a24a', []] },
moves: [
{ path: [[-6, 36.6, 1523], [-30, 27, 1523.4], [-70, 20, 1523.8], [-96, 19.3, 1524.4]], label: 'doce franciscanos', color: AZUL, icon: 'barco', width: 5, until: 1620 },
{ path: [[-9, 38.6, 1541], [-20, 3, 1541.4], [17, -36, 1541.9], [45, -10, 1542.2], [73.7, 15.4, 1542.6], [103, 1.4, 1545], [130, 32.3, 1549.6]], label: 'Francisco Javier', color: AZUL, icon: 'barco', width: 5, until: 1640 },
{ path: [[73.7, 15, 1578], [104, 1.5, 1581], [113.5, 22, 1583], [116.4, 39.8, 1601]], label: 'Matteo Ricci', color: AZUL, icon: 'gente', width: 4, until: 1700 },
{ path: [[-5, 50.3, 1620.7], [-40, 46, 1620.8], [-70.5, 42, 1620.95]], label: 'puritanos', color: TURQ, icon: 'barco', width: 4, until: 1740 },
{ path: [[11, 51, 1732], [-20, 38, 1733], [-64, 18.4, 1734]], label: 'moravos', color: TURQ, icon: 'barco', width: 4, until: 1810 }
],
events: [{ year: 1597.1, at: [129.87, 32.75], text: '26 crucificados en Nagasaki, 1597', kind: 'batalla', until: 1680, pulse: 8 }, { year: 1767.3, at: [-55.5, -27.3], text: 'expulsan a los jesuitas, 1767', kind: 'batalla', pulse: 6 }, { year: 1706.5, at: [14.25, -6.27], text: 'queman a Kimpa Vita, 1706', kind: 'batalla', until: 1780, pulse: 6 }],
key: [['line', AZUL, 'misioneros católicos'], ['line', TURQ, 'protestantes'], ['area', '#c9a24a', 'Imperio español'], ['area', '#7fa05a', 'Imperio portugués']],
sure: 'Todo está documentado. En las misiones guaraníes llegaron a vivir más de cien mil personas. Hubo frailes que defendieron a los indios y otros que los esclavizaron, y la misma Iglesia que bautizaba a los africanos poseía esclavos.',
sources: ['Spanish missions in the Americas', 'Jesuit reductions', 'Matteo Ricci', '26 Martyrs of Japan', 'Kakure Kirishitan', 'Kimpa Vita', 'Suppression of the Society of Jesus'],
beats: [
{ from: 1518, to: 1640, seconds: 14, box: [-118, -42, 142, 58], text: 'Los barcos llevan soldados, virus y frailes. Ricci se viste de sabio chino y regala relojes al emperador. En Japón se bautizan cientos de miles, hasta que el sogún lo prohíbe. Los que quedan rezan en secreto durante 250 años.' },
{ from: 1645, to: 1800, seconds: 14, text: 'Los jesuitas montan con los guaraníes pueblos sin dinero, con orquestas y jornada de seis horas. A los colonos les molestan y los reyes los echan. En el Congo, Kimpa Vita, de 22 años, dice que Jesús era africano. La queman viva.' }
] },
{ short: 'Hoy', title: 'El centro se va al sur', world: true, towns: ['roma', 'mexico', 'la', 'lagos', 'sp', 'joburg', 'sansal', 'seul', 'kinsasa', 'moscu', 'manila', 'londres', 'jeru', 'pekin', 'boston'],
areas: [{ label: 'África cristiana', color: '#c9702a', grow: 40, names: [[22, -9, 1930]], at: [[6.5, 6.5, 330, 1900], [-1, 6.5, 260, 1900], [22, -4, 950, 1905], [32, -2, 550, 1900], [30, -15, 700, 1905], [25, -28, 650, 1870], [38.5, 10, 380, 1800], [15, -12, 480, 1905]] }, { label: 'pentecostales', color: TURQ, grow: 25, names: [[-49, -11, 1975]], at: [[-118, 34.2, 200, 1906], [-90, 34, 520, 1920], [-47, -18, 800, 1935], [-90, 15, 260, 1960], [-70.5, -34, 260, 1935], [127, 36.5, 190, 1955], [4, 7, 220, 1960]] }],
moves: [
{ path: [[-118, 34, 1906.3], [-90, 15, 1907], [-60, -12, 1909], [-46.7, -23.3, 1910.3]], label: 'de Azusa Street a Brasil', color: TURQ, icon: 'gente', width: 5, until: 1965 }
],
events: [{ year: 1962.8, at: [12.48, 41.9], text: 'concilio Vaticano II', kind: 'lugar', until: 1995, pulse: 4 }, { year: 1980.2, at: [-89.2, 13.7], text: 'asesinan a Óscar Romero, 1980', kind: 'batalla', until: 2008, pulse: 4 }, { year: 1937, at: [37.62, 55.75], text: 'Stalin fusila a miles de curas', kind: 'batalla', until: 1965, pulse: 4 }, { year: 2013.2, at: [-58.38, -34.6], text: 'un papa americano, 2013', kind: 'lugar', pulse: 3 }],
key: [['area', '#c9702a', 'nuevas mayorías cristianas de África'], ['area', TURQ, 'focos pentecostales y evangélicos']],
sure: 'Hay unos 2.300 millones de cristianos, el 28,8 % de la humanidad. Casi uno de cada tres vive en el África al sur del Sáhara (30,7 %), más que en Europa (22,3 %), según el Pew Research Center para 2020. Las manchas son orientativas.',
sources: ['Christianity by country', 'Azusa Street Revival', 'Second Vatican Council', 'Liberation theology', 'Óscar Romero', 'Christianity in Africa', 'Ecumenism'],
beats: [
{ from: 1895, to: 1958, seconds: 13, box: [-125, -44, 142, 62], text: 'En un garaje de Los Ángeles, un predicador negro y ciego de un ojo enciende el pentecostalismo: cantos, curaciones, lenguas extrañas. En África, predicadores locales como Simon Kimbangu fundan Iglesias propias. Los belgas lo encierran treinta años.' },
{ from: 1960, to: 2024, seconds: 15, text: 'El Vaticano II deja el latín y abre ventanas. En América Latina unos curas leen el Evangelio desde los pobres, y a monseñor Romero lo matan diciendo misa. Europa vacía iglesias mientras África las llena. Las mujeres ya son pastoras en muchas; en la católica y la ortodoxa, no.' }
] }
] };
})();
