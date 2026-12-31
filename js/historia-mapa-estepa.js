/* Peoples of the steppe. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var ESTEPA = '#c79a2b', CHINA = '#c9502a', ROMA = '#b0453a', PERSIA = '#7d62b0', TURCO = '#4fa39a', MONGOL = '#5f7f93', RUSIA = '#7d9a4a';
var TODO = [-11, 20, 145, 62], OESTE = [-10, 30, 72, 61], CENTRO = [18, 26, 128, 60];
(window.RELATOS = window.RELATOS || {}).estepa = {
title: 'Pueblos de la estepa', maps: ['estepa'], rivers: ['Volga', 'Don', 'Dnieper', 'Dniester', 'Danube', 'Ural', 'Syr Darya', 'Amu Darya', 'Irtysh', 'Ob', 'Yenisey', 'Selenge', 'Orkhon', 'Amur', 'Huang', 'Chang Jiang', 'Yangtze', 'Indus', 'Ganges', 'Tigris', 'Euphrates', 'Rhine', 'Vistula', 'Kerulen', 'Ili', 'Tarim', 'Kama', 'Nile'],
lead: 'Un pasillo de hierba de 8.000 kilómetros, de Hungría a Mongolia. Quien lo cruzaba a caballo cambiaba la historia a los dos lados. Quizá hablas como hablas por ellos.',
towns: [
[29.03, 41.01, [[-660, 'Bizancio', 2], [330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [12.48, 41.9, [[-500, 'Roma', 5], [480, 'Roma', 3]], 'roma'], [2.35, 48.86, [[500, 'París', 3], [1200, 'París', 4]], 'paris'], [112.45, 34.62, [[-1036, 'Luoyang', 4], [1000, '', 0]], 'luoyang'], [108.94, 34.2, [[-200, "Chang'an", 5], [905, 'Xian', 2]], 'xian'], [66.97, 39.65, [[-600, 'Samarcanda', 4]], 'samarcanda'], [116.4, 39.9, [[930, 'Pekín', 4], [1267, 'Pekín', 5]], 'pekin'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'],
[102.8, 47.2, [[1235, 'Karakórum', 4], [1388, '', 0]], 'karakorum'], [102.65, 47.43, [[745, 'Ordu-Baliq', 3], [840, '', 0]], 'ordu'], [48.6, 46, [[750, 'Itil', 3], [968, '', 0]], 'itil'], [30.52, 50.45, [[860, 'Kiev', 4]], 'kiev'], [37.62, 55.75, [[1147, 'Moscú', 2], [1480, 'Moscú', 5]], 'moscu'], [39.7, 47.24, [[1749, 'Rostov', 2]], 'rostov'], [46, 48.6, [[1250, 'Sarai', 4], [1400, '', 0]], 'sarai'], [35.38, 45.03, [[1270, 'Caffa', 3], [1475, 'Caffa', 3], [1783, 'Feodosia', 1]], 'caffa'], [48.03, 46.35, [[1558, 'Astracán', 3]], 'astracan'], [49.1, 55.8, [[1438, 'Kazán', 3]], 'kazan'], [44.42, 43.32, [[1818, 'Grozni', 1]], 'grozni'], [60.6, 56.84, [[1723, 'Ekaterimburgo', 3]], 'ekat'], [71.43, 51.13, [[1997, 'Astaná', 4]], 'astana'], [106.9, 47.9, [[1778, 'Urga', 2], [1924, 'Ulán Bator', 4]], 'ulan'], [104.3, 52.3, [[1661, 'Irkutsk', 3]], 'irkutsk'], [131.9, 43.1, [[1860, 'Vladivostok', 3]], 'vladi'], [19.04, 47.5, [[1000, 'Buda', 3], [1873, 'Budapest', 4]], 'buda'], [80.6, 16, [[0, '', 0]], 'nada'], [12.34, 45.44, [[850, 'Venecia', 4]], 'venecia'], [31.24, 30.05, [[969, 'El Cairo', 5]], 'cairo'], [15.55, 38.19, [[-600, 'Mesina', 2]], 'mesina'], [74.8, 42.8, [[1000, 'Issyk-Kul', 1]], 'issyk'], [46.29, 38.08, [[1265, 'Tabriz', 4]], 'tabriz']
],
fields: { lenguas: {
span: 230, box: [-11, 23, 101, 62], reach: 11, fade: 3,
kinds: { ind: ['indoeuropeo', '#c79a2b', [[45, 48.5, -3400, -2000]]], eur: ['lenguas indoeuropeas\nde Europa', '#d08a2a', [[16, 51, -2750]]], ira: ['iranio e indio', '#b0453a', [[60, 49.5, -2000], [54.5, 33, -900], [76, 28, -1150]]], ana: ['anatolio', '#c9709a', [[34, 39, -2700]]], toc: ['tocario', '#8a5a2a', [[89, 48.5, -2950, -1500]]], vie: ['lenguas perdidas\nde los agricultores', '#7d9a4a', [[8, 48, -3400, -2750], [0, 42, -2700, -900]]], ura: ['lenguas urálicas', '#4f8f8a', [[50, 59.5]]], sem: ['semitas y egipcio', '#7d62b0', [[40, 31]]], otr: ['otras lenguas perdidas', '#8a94a0', [[57, 33, -3400, -1000], [72, 27.5, -3400, -1400], [88, 55, -3400]]], cau: ['caucásicas', '#5f7fb0', [[44, 42]]] },
places: [
[45, 49, [[-3400, 'ind'], [-2300, 'ira']]], [40, 48.5, [[-3400, 'ind'], [-2000, 'ira']]], [35, 48, [[-3300, 'ind'], [-1700, 'ira']]], [51, 51, [[-3400, 'ind'], [-2100, 'ira']]], [30, 47.5, [[-3400, 'vie'], [-3000, 'ind'], [-1000, 'ira']]], [58, 52, [[-3400, 'otr'], [-3150, 'ind'], [-2080, 'ira']]],
[24, 45, [[-3400, 'vie'], [-2950, 'eur']]], [20, 47, [[-3400, 'vie'], [-2850, 'eur']]], [22, 42, [[-3400, 'vie'], [-2500, 'eur']]], [22, 38.5, [[-3400, 'vie'], [-2050, 'eur']]], [25, 35.2, [[-3400, 'vie'], [-1450, 'eur']]], [28, 51, [[-3400, 'vie'], [-2850, 'eur']]], [20, 51.5, [[-3400, 'vie'], [-2820, 'eur']]], [26, 55.5, [[-3400, 'vie'], [-2780, 'eur']]], [37, 55, [[-3400, 'vie'], [-2700, 'eur'], [-1700, 'ura']]], [12, 51, [[-3400, 'vie'], [-2780, 'eur']]], [10, 56, [[-3400, 'vie'], [-2700, 'eur']]], [15, 60, [[-3400, 'vie'], [-2600, 'eur']]], [8, 60, [[-3400, 'vie'], [-2550, 'eur']]], [7, 48, [[-3400, 'vie'], [-2500, 'eur']]], [2, 48, [[-3400, 'vie'], [-2350, 'eur']]], [-2, 53, [[-3400, 'vie'], [-2350, 'eur']]], [-8, 53, [[-3400, 'vie'], [-2250, 'eur']]], [-4, 57, [[-3400, 'vie'], [-2250, 'eur']]],
[0, 44.5, [[-3400, 'vie']]], [-1, 42.8, [[-3400, 'vie']]], [-4, 40.5, [[-3400, 'vie'], [-1100, 'eur']]], [-8, 40.5, [[-3400, 'vie'], [-1000, 'eur']]], [1, 41, [[-3400, 'vie']]], [-1, 38.5, [[-3400, 'vie']]], [-5, 37.3, [[-3400, 'vie']]], [10, 45, [[-3400, 'vie'], [-1600, 'eur']]], [13, 42.5, [[-3400, 'vie'], [-1300, 'eur']]], [11.3, 43.2, [[-3400, 'vie']]], [16, 40.5, [[-3400, 'vie'], [-1200, 'eur']]], [14, 37.5, [[-3400, 'vie'], [-900, 'eur']]], [9, 40, [[-3400, 'vie']]], [5, 44.5, [[-3400, 'vie'], [-800, 'eur']]],
[32, 39.5, [[-3400, 'vie'], [-2800, 'ana'], [-900, 'eur']]], [30, 37.5, [[-3400, 'vie'], [-2600, 'ana']]], [36, 38.5, [[-3400, 'vie'], [-2400, 'ana'], [-700, 'eur']]], [41, 39, [[-3400, 'cau'], [-1000, 'eur']]], [44, 42.5, [[-3400, 'cau']]], [48, 40.5, [[-3400, 'cau']]],
[44, 33, [[-3400, 'sem']]], [38, 34, [[-3400, 'sem']]], [31, 29, [[-3400, 'sem']]], [40, 28, [[-3400, 'sem']]], [20, 31, [[-3400, 'sem']]], [5, 34, [[-3400, 'sem']]], [-6, 33, [[-3400, 'sem']]], [48, 26, [[-3400, 'sem']]],
[50, 34, [[-3400, 'otr'], [-950, 'ira']]], [49, 31.5, [[-3400, 'otr'], [-450, 'ira']]], [55, 31, [[-3400, 'otr'], [-900, 'ira']]], [59, 36, [[-3400, 'otr'], [-1350, 'ira']]], [63, 32, [[-3400, 'otr'], [-1300, 'ira']]], [66, 37.5, [[-3400, 'otr'], [-1700, 'ira']]], [62, 42, [[-3400, 'otr'], [-1850, 'ira']]], [70, 40, [[-3400, 'otr'], [-1650, 'ira']]], [72, 34, [[-3400, 'otr'], [-1600, 'ira']]], [73, 30.5, [[-3400, 'otr'], [-1450, 'ira']]], [69, 27, [[-3400, 'otr'], [-1300, 'ira']]], [77, 28.5, [[-3400, 'otr'], [-1150, 'ira']]], [82, 26, [[-3400, 'otr'], [-850, 'ira']]], [77, 24, [[-3400, 'otr'], [-700, 'ira']]], [87, 24.5, [[-3400, 'otr'], [-350, 'ira']]],
[66, 50, [[-3400, 'otr'], [-1950, 'ira']]], [74, 50, [[-3400, 'otr'], [-1850, 'ira']]], [70, 45, [[-3400, 'otr'], [-1800, 'ira']]], [80, 47, [[-3400, 'otr'], [-1750, 'ira']]], [78, 53, [[-3400, 'otr'], [-1700, 'ira']]], [86, 50.5, [[-3400, 'otr'], [-3000, 'toc'], [-1550, 'ira']]], [91, 53, [[-3400, 'otr'], [-2950, 'toc'], [-1500, 'ira']]], [88, 47, [[-3400, 'otr'], [-2900, 'toc'], [-1500, 'ira']]], [84, 42, [[-3400, 'otr'], [-1700, 'toc']]], [79, 38.5, [[-3400, 'otr'], [-1300, 'ira']]], [90, 41.5, [[-3400, 'otr'], [-1700, 'toc']]], [98, 47, [[-3400, 'otr']]], [97, 55, [[-3400, 'otr']]], [84, 57, [[-3400, 'otr']]], [98, 41, [[-3400, 'otr']]], [88, 32, [[-3400, 'otr']]], [97, 33, [[-3400, 'otr']]],
[50, 57, [[-3400, 'ura']]], [60, 58, [[-3400, 'ura']]], [70, 58, [[-3400, 'ura']]], [42, 60, [[-3400, 'ura']]], [30, 60.5, [[-3400, 'ura']]], [46, 54, [[-3400, 'ind'], [-2600, 'ura']]]
] } },
scenes: [
{ short: 'La lengua madre', title: 'Media humanidad habla la lengua de unos pastores', field: 'lenguas', towns: [],
moves: [
{ path: [[44, 48, -3200], [35, 47.5, -3100], [28.5, 45.5, -3000], [21, 47, -2850]], label: 'carros por el Danubio', color: '#5a3300', icon: 'gente', width: 6, rough: true, until: -2300 },
{ path: [[33, 50.5, -2950], [24, 52, -2830], [13, 52, -2720], [6, 50, -2550], [-1.5, 52.5, -2350]], label: 'hacia Europa', color: '#5a3300', icon: 'gente', width: 6, rough: true, until: -1900 },
{ path: [[50, 51.5, -3300], [65, 52, -3200], [80, 51.5, -3080], [90, 52, -2980]], label: 'al Altái', color: '#5a3300', icon: 'gente', width: 5, rough: true, until: -2400 },
{ path: [[26, 54, -2400], [42, 53.5, -2250], [59.5, 52.6, -2080]], label: '', color: ROJO, icon: 'gente', width: 5, rough: true, until: -1500 },
{ path: [[59.5, 52.6, -2050], [64, 45, -1900], [66, 38.5, -1720], [71, 34, -1550], [76, 30, -1350]], label: 'a la India', color: ROJO, icon: 'gente', width: 5, rough: true, until: -700 },
{ path: [[63, 42, -1700], [58, 37, -1450], [53, 34.5, -1100], [52, 30.5, -900]], label: 'a Irán', color: ROJO, icon: 'gente', width: 5, rough: true, until: -500 }
],
events: [{ year: -2150, at: [43, 48.8], text: 'el caballo doméstico, hacia 2200 a. C.', kind: 'lugar', until: -1750, pulse: 60 }, { year: -2050, at: [59.5, 52.65], text: 'primeros carros de guerra', kind: 'lugar', until: -1500, pulse: 60 }],
key: [['area', ESTEPA, 'indoeuropeo primitivo'], ['area', '#d08a2a', 'ramas de Europa'], ['area', ROMA, 'ramas de Irán y la India'], ['area', RUSIA, 'lenguas anteriores']],
sure: 'Que hubo una lengua madre es seguro, y el ADN confirma la gran migración desde la estepa. Dónde nació la rama más antigua, la de Anatolia, se discute. Las lenguas no dejan huesos: el mapa es una reconstrucción mía con fechas aproximadas.',
sources: ['Indo-European migrations', 'Yamnaya culture', 'Corded Ware culture', 'Sintashta culture', 'Domestication of the horse', 'Proto-Indo-European language'],
beats: [
{ from: -3350, to: -2500, seconds: 14, box: OESTE, text: 'Hace cinco mil años, unos pastores al norte del mar Negro ponen ruedas a sus casas y siguen a los rebaños. En pocos siglos, buena parte de los europeos del norte descienden de ellos.' },
{ from: -2400, to: -1200, seconds: 14, box: [15, 21, 100, 61], text: 'Doman el caballo actual e inventan el carro ligero de dos ruedas. Parientes suyos llegan a Irán y a la India.' },
{ from: -1100, to: -300, seconds: 13, box: [-11, 22, 98, 61], text: 'Por eso «madre» se dice mother en inglés, mātṛ en sánscrito y mādar en persa. El español, el ruso y el hindi son primos. El vasco es de lo poco que quedó de antes.' }
] },

{ short: 'Escitas', title: 'Oro, tatuajes y mujeres con arco', towns: ['const', 'roma', 'samarcanda', 'luoyang'],
polities: { 'Scythia': ['Escitia', ESTEPA, []], 'Achaemenid Empire': ['Imperio persa', PERSIA, []], 'Macedonian Empire': ['Alejandro', '#4c80bd', []], 'Greek City-States': ['Griegos', '#4c80bd', []], 'Xiongnu': ['Xiongnu', MONGOL, []], 'Han Dynasty': ['China Han', CHINA, []], 'Qin Dynasty': ['Qin', CHINA, []], 'Yuezhi': ['Yuezhi', TURCO, []], 'Parthian Empire': ['Partos', PERSIA, []], 'Greco-Bactrian Kingdom': ['Grecobactria', '#4c80bd', []], 'Neo-Assyrian Empire': ['Asiria', '#8a94a0', []] },
areas: [{ label: 'pueblos escitas', color: ESTEPA, grow: 60, names: [[66, 47.5, -720, -180], [88.5, 52, -720, -200]], at: [[92, 51.5, 380, -860, -200], [86, 49.5, 380, -800, -200], [78, 48, 480, -760, -180], [68, 48, 520, -740, -180], [58, 48.5, 480, -720, -150], [49, 48.5, 420, -700, 200], [42, 47.5, 330, -690, 200], [70, 42, 350, -700, -150]] }],
moves: [
{ path: [[45, 46, -670], [47.5, 42, -655], [44, 37.5, -640], [38, 34.5, -625], [34.6, 31.6, -615]], label: 'incursión hasta Egipto', color: '#7a5200', icon: 'ejercito', rough: true, until: -560 },
{ path: [[29, 41, -513.5], [28, 45, -513.3], [33, 47, -513.1], [39, 48, -512.9]], label: 'Darío', color: '#4a2f7a', icon: 'ejercito', rough: true, until: -470 },
{ path: [[33, 46.6, -480], [31, 44, -450], [27, 40, -430], [23.8, 38, -410]], label: 'trigo y esclavos a Atenas', color: OCRE, icon: 'barco', flow: true, until: -310 },
{ path: [[101, 39.5, -176], [94, 43, -168], [82, 43.8, -160], [71, 41, -145], [66.8, 36.8, -130]], label: 'los yuezhi huyen', color: NEGRO, icon: 'gente', width: 5, until: -60 }
],
events: [{ year: -300, at: [87.96, 50.75], text: 'tumbas heladas de Pazyryk', kind: 'lugar', until: -190, pulse: 30 }],
key: [['area', ESTEPA, 'escitas y parientes'], ['area', MONGOL, 'xiongnu'], ['line', '#4a2f7a', 'campaña de Darío'], ['line', NEGRO, 'huida hacia el oeste']],
sure: 'Las tumbas con caballos, oro y cuerpos tatuados son reales. Alrededor de un tercio de las mujeres escitas enterradas en algunas zonas llevaba armas. Las manchas señalan culturas parecidas, no un imperio.',
sources: ['Scythians', 'Scythian art', 'Pazyryk burials', 'Amazons', 'European Scythian campaign of Darius I', 'Yuezhi'],
beats: [
{ from: -780, to: -480, seconds: 14, box: [16, 27, 100, 59], text: 'Aprenden a disparar el arco al galope y viven sobre el caballo. Darío, el rey del mundo, los persigue con su ejército: ellos se retiran, queman la hierba y le dejan sin nada que conquistar.' },
{ from: -470, to: -220, seconds: 12, text: 'Venden trigo a los griegos y les encargan joyas de oro. Los griegos ven a sus mujeres enterradas con armas y cuentan historias de amazonas.' },
{ from: -205, to: -100, seconds: 13, box: [50, 22, 128, 57], text: 'En Mongolia los xiongnu forman el primer gran imperio nómada. Empujan a un pueblo, ese empuja a otro, y la ola llega hasta la India. Así funcionaba la estepa: un golpe en un extremo se sentía en el otro.' }
] },

{ short: 'Hunos', title: 'El empujón que tiró a Roma', towns: ['roma', 'const', 'paris', 'luoyang', 'xian', 'samarcanda'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, []], 'Western Roman Empire': ['Roma de Occidente', ROMA, []], 'Eastern Roman Empire': ['Roma de Oriente', '#8f4f86', []], 'Huns': ['Hunos', ESTEPA, []], 'Hunnic Empire': ['Imperio huno', ESTEPA, []], 'Sasanian Empire': ['Persia sasánida', PERSIA, []], 'Goths': ['Godos', '#7d9a4a', []], 'Kidarites': ['Kidaritas', TURCO, []], 'Hephthalites': ['Heftalitas', TURCO, []], 'Northern Wei': ['Wei del Norte', '#5f7fb0', []], 'Rouran Khaganate': ['Rouran', MONGOL, []], 'Visigothic Kingdom': ['Visigodos', '#7d9a4a', []], 'Vandal Kingdom': ['Vándalos', '#8aa05a', []] },
moves: [
{ path: [[72, 47, 340], [58, 48.5, 355], [45, 47.5, 370], [33, 47.5, 377], [21, 47, 410]], label: 'los hunos', color: '#7a5200', icon: 'ejercito', width: 5, rough: true, until: 432 },
{ path: [[30, 47.5, 374], [27, 44.2, 376.5], [26.5, 41.7, 378.6], [22.5, 38, 396], [15, 45.5, 401], [12.5, 42, 410.6]], label: 'godos', color: VERDE, icon: 'gente', width: 5, until: 432 },
{ path: [[19.5, 46.5, 450.8], [8.2, 50, 451.2], [2, 48, 451.4], [4, 48.8, 451.5]], label: 'Atila', color: ROJO, icon: 'ejercito', until: 462 },
{ path: [[19, 46.5, 452.2], [13.4, 45.8, 452.4], [10.7, 45.1, 452.55]], label: '', color: ROJO, icon: 'ejercito', until: 462 }
],
events: [{ year: 378.6, at: [26.55, 41.68], text: 'Adrianópolis, 378', kind: 'batalla', until: 405, pulse: 4 }, { year: 410.6, at: [12.48, 41.9], text: 'saqueo de Roma, 410', kind: 'batalla', until: 432, pulse: 4 }, { year: 451.5, at: [4.2, 48.9], text: 'Campos Cataláunicos, 451', kind: 'batalla', until: 470, pulse: 2 }],
key: [['area', ESTEPA, 'hunos'], ['area', ROMA, 'Roma'], ['line', VERDE, 'godos que huyen'], ['line', ROJO, 'campañas de Atila']],
sure: 'Las campañas están bien fechadas. Que los hunos descendieran de los xiongnu de Mongolia es probable, y el ADN apoya un vínculo parcial, pero no está probado del todo. Roma cayó por muchas causas: esta es solo una.',
sources: ['Huns', 'Origin of the Huns', 'Gothic War (376–382)', 'Attila', 'Battle of the Catalaunian Plains'],
beats: [
{ from: 335, to: 412, seconds: 14, box: OESTE, text: 'Aparecen jinetes que nadie había visto. Los godos, aterrados, piden refugio a Roma. Los maltratan, se rebelan, matan a un emperador y acaban saqueando la capital.' },
{ from: 433, to: 456, seconds: 13, box: [-9, 34, 50, 58], text: 'Atila cobra a los romanos una fortuna en oro por no atacar. Cuando muere, su imperio se deshace en pocos años: vivía del botín.' },
{ from: 460, to: 535, seconds: 11, box: TODO, text: 'Al otro lado pasa lo mismo: jinetes del norte gobiernan media China y otros entran en Persia y la India. Los siglos V y VI son los de la estepa.' }
] },

{ short: 'Los turcos', title: 'De Mongolia a Estambul en ochocientos años', towns: ['const', 'samarcanda', 'xian', 'itil', 'ordu', 'kiev', 'buda', 'bagdad', 'pekin', 'roma'],
polities: { 'Göktürk Khaganate': ['Turcos', TURCO, []], 'Eastern Göktürks': ['Turcos orientales', TURCO, []], 'Western Göktürks': ['Turcos occidentales', TURCO, []], 'Türgesh': ['Türgesh', TURCO, []], 'Uyghur Khaganate': ['Uigures', TURCO, []], 'Khazaria': ['Jázaros', '#5f8fc0', []], 'Oghuz Turks': ['Oguz', TURCO, []], 'Kimek-Kipchak confederation': ['Kipchak', '#7ab0a0', []], 'Kara-Khanids': ['Qarajánidas', TURCO, []], 'Yenisei Kyrgyz': ['Kirguises', '#7ab0a0', []], 'Great Seljuk Empire': ['Selyúcidas', TURCO, []], 'Seljuk Dynasty': ['Selyúcidas', TURCO, []], 'Tang Dynasty': ['China Tang', CHINA, []], 'Sui Dynasty': ['China Sui', CHINA, []], 'Abbasid Caliphate': ['Califato', '#2f8a5b', []], 'Byzantine Empire': ['Bizancio', '#8f4f86', []], 'Qocho Kingdom': ['Uigures', TURCO, []], 'Avar Khaganate': ['Ávaros', ESTEPA, []], 'First Bulgarian Empire': ['Bulgaria', '#8aa05a', []], 'Kievan Rus': ['Rus de Kiev', '#7d9a4a', []], 'Liao Dynasty': ['Liao', MONGOL, []], 'Kingdom of Hungary': ['Hungría', '#c9709a', []], 'Umayyad Caliphate': ['Califato', '#2f8a5b', []], 'Sasanian Empire': ['Persia', PERSIA, []] },
moves: [
{ path: [[90, 48.5, 552], [78, 46, 556], [66, 43.5, 562], [50, 46, 572], [38, 46.5, 577]], label: 'turcos', color: '#1f6a62', icon: 'ejercito', width: 5, until: 640 },
{ path: [[102.6, 47.4, 841], [96, 45, 845], [89.5, 43, 850]], label: 'uigures', color: '#1f6a62', icon: 'gente', width: 5, until: 910 },
{ path: [[54, 54, 820], [45, 50, 845], [33, 48, 880], [25.5, 48.5, 893], [19.5, 47.2, 896]], label: 'magiares', color: ROJO, icon: 'gente', width: 5, rough: true, until: 985 },
{ path: [[64, 45, 985], [66, 40.5, 1030], [59, 36.5, 1040], [51.4, 35.6, 1050], [44.6, 33.6, 1055.9], [42.6, 39, 1071.6], [34, 39, 1078]], label: 'selyúcidas', color: '#1f6a62', icon: 'ejercito', width: 5, until: 1130 }
],
events: [{ year: 732, at: [102.84, 47.56], text: 'primera escritura turca, hacia 732', kind: 'lugar', until: 800, pulse: 12 }, { year: 1071.6, at: [42.54, 39.14], text: 'Manzikert, 1071', kind: 'batalla', until: 1130, pulse: 8 }],
key: [['area', TURCO, 'estados turcos'], ['area', '#5f8fc0', 'jázaros'], ['line', '#1f6a62', 'expansión turca'], ['line', ROJO, 'magiares, hoy húngaros']],
sure: 'Las piedras del valle del Orjón conservan los primeros textos turcos. Los límites en la estepa son siempre aproximados: importaba quién pagaba tributo, no una línea. Si se convirtió al judaísmo todo el pueblo jázaro o solo su élite se sigue discutiendo.',
sources: ['First Turkic Khaganate', 'Orkhon inscriptions', 'Khazars', 'Turkic migration', 'Hungarian conquest of the Carpathian Basin', 'Seljuk Empire'],
beats: [
{ from: 550, to: 635, seconds: 13, box: [22, 24, 128, 60], text: 'Unos herreros del Altái se rebelan contra sus amos y en veinte años dominan de China al mar Negro. Es la primera vez que alguien se llama a sí mismo turco.' },
{ from: 740, to: 960, seconds: 14, box: [12, 27, 118, 60], text: 'Se dispersan. Los uigures se instalan en los oasis donde aún viven. Los jázaros eligen el judaísmo, entre cristianos y musulmanes. Los magiares llegan a Hungría con una lengua pariente del finés.' },
{ from: 985, to: 1110, seconds: 13, text: 'Los selyúcidas se hacen musulmanes, toman Bagdad y abren Anatolia. Por eso hoy se entienden, más o menos, un turco, un azerí, un uzbeko y un uigur: de Estambul a China hay una misma familia de lenguas.' }
] },

{ short: 'Gengis Kan', title: 'El mayor imperio de tierra que ha existido', towns: ['karakorum', 'pekin', 'samarcanda', 'bagdad', 'kiev', 'moscu', 'const', 'buda', 'cairo', 'venecia', 'roma', 'paris'],
polities: { 'Mongol Empire': ['Imperio mongol', MONGOL, []], 'Khwarezmid Empire': ['Jorezm', TURCO, []], 'Great Jin': ['Jin', '#d08a2a', []], 'Western Xia': ['Xia', '#b07a9a', []], 'Southern Song': ['China Song', CHINA, []], 'Kara-Khitans': ['Kara-Kitai', '#7ab0a0', []], 'Abbasid Caliphate': ['Califato', '#2f8a5b', []], 'Kievan Rus': ['Rus', '#7d9a4a', []], 'Kimek-Kipchak confederation': ['Kipchak', '#7ab0a0', []], 'Mamluk Sultanate': ['Mamelucos', '#2f8a5b', []], 'Kingdom of Hungary': ['Hungría', '#c9709a', []], 'Mamluk Dynasty': ['Delhi', '#5aa777', []], 'Goryeo': ['Goryeo', '#8a94a0', []] },
moves: [
{ path: [[109, 48, 1206], [106.5, 39, 1210], [112, 41, 1212], [116.4, 40, 1215.4]], label: 'contra los Jin', color: NEGRO, icon: 'ejercito', until: 1232 },
{ path: [[102, 47, 1219], [85, 46.5, 1219.4], [68.5, 42.6, 1219.8], [64.4, 39.8, 1220.1], [66.9, 39.6, 1220.2], [62.2, 37.7, 1221.1], [70, 33, 1221.9]], label: 'Gengis Kan', color: ROJO, icon: 'ejercito', width: 5, until: 1232 },
{ path: [[50, 53, 1237], [39.7, 54.6, 1237.95], [40.4, 56.1, 1238.1], [40, 49, 1239], [30.5, 50.4, 1240.93], [16.2, 51.2, 1241.27], [19, 47.4, 1241.35], [16.4, 43.6, 1242.2]], label: 'Batú', color: ROJO, icon: 'ejercito', width: 5, until: 1262 },
{ path: [[67, 39.6, 1255.7], [50.5, 36.5, 1256.9], [44.4, 33.4, 1258.1], [37.2, 36.2, 1260.1], [36.3, 33.5, 1260.2], [35.4, 32.55, 1260.7]], label: 'Hulagu', color: ROJO, icon: 'ejercito', width: 5, until: 1275 },
{ path: [[106, 38, 1258], [110, 32.5, 1268], [114.3, 30.5, 1274.9], [120.2, 30.3, 1276], [113, 22.3, 1279.2]], label: 'Kublai', color: ROJO, icon: 'ejercito', width: 5 }
],
events: [{ year: 1220.2, at: [66.97, 39.65], text: 'Samarcanda, 1220', kind: 'batalla', until: 1232, pulse: 1.5 }, { year: 1240.93, at: [30.52, 50.45], text: 'Kiev, 1240', kind: 'batalla', until: 1262, pulse: 2 }, { year: 1258.1, at: [44.4, 33.3], text: 'Bagdad, 1258', kind: 'batalla', until: 1280, pulse: 2 }, { year: 1260.7, at: [35.36, 32.55], text: 'Ain Yalut, 1260', kind: 'batalla', until: 1280, pulse: 2 }],
key: [['area', MONGOL, 'Imperio mongol'], ['line', ROJO, 'grandes campañas'], ['battle', ROJO, 'ciudad tomada o batalla']],
sure: 'Las campañas están contadas por los propios mongoles y por sus víctimas. Los muertos fueron muchísimos, pero cifras como 40 millones salen de censos incompletos y nadie puede asegurarlas.',
sources: ['Mongol invasions and conquests', 'Genghis Khan', 'Siege of Baghdad', 'Battle of Ain Jalut', 'Mongol invasion of Europe', 'Destruction under the Mongol Empire'],
beats: [
{ from: 1205, to: 1228, seconds: 14, box: [48, 26, 130, 58], text: 'Un niño abandonado por su clan acaba uniendo a todas las tribus. Asciende a la gente por mérito, no por familia, y mueve ejércitos a 100 kilómetros por día. Ciudad que se resiste, ciudad que desaparece.' },
{ from: 1235, to: 1262, seconds: 15, box: [8, 27, 92, 60], text: 'Sus nietos arrasan Kiev, llegan a las puertas de Viena y dan la vuelta por la muerte del gran kan. En Bagdad matan al califa y acaban con cinco siglos de saber. Los mamelucos de Egipto son los primeros en frenarlos.' },
{ from: 1263, to: 1290, seconds: 11, box: [15, 20, 143, 60], text: 'Cae el sur de China. El imperio va del Pacífico al Danubio, pero ya son cuatro reinos de primos que se pelean entre ellos.' }
] },

{ short: 'Seda y peste', title: 'Lo que viaja cuando se abren los caminos', towns: ['karakorum', 'pekin', 'samarcanda', 'tabriz', 'sarai', 'caffa', 'const', 'venecia', 'cairo', 'moscu', 'paris', 'mesina', 'issyk', 'roma'],
polities: { 'Mongol Empire': ['Imperio mongol', MONGOL, []], 'Yuan Dynasty': ['Yuan', '#5f7f93', []], 'Golden Horde': ['Horda de Oro', '#c79a2b', []], 'Ilkhanate': ['Ilkanato', '#7d62b0', []], 'Chagatai Khanate': ['Chagatai', '#4fa39a', []], 'Grand Principality of Moscow': ['Moscú', '#7d9a4a', []], 'Mamluk Sultanate': ['Mamelucos', '#2f8a5b', []] },
areas: [{ label: 'peste negra', color: '#2b2326', grow: 0.6, names: [[74.8, 44.2, 1338, 1346], [31, 46.6, 1347, 1355], [6, 46.5, 1348.6, 1355]], at: [[75, 42.7, 260, 1338.5, 1346], [58, 46, 300, 1345, 1358], [47, 47.5, 330, 1346, 1358], [36, 46.5, 330, 1346.6, 1358], [29, 41, 280, 1347.5, 1358], [15, 38, 240, 1347.8, 1358], [30.5, 30.5, 260, 1347.8, 1358], [36, 33, 260, 1348.3, 1358], [12, 43, 330, 1348.1, 1358], [5, 44, 300, 1348.1, 1358], [2, 48, 330, 1348.6, 1358], [-3, 40, 400, 1348.5, 1358], [-1.5, 52.5, 300, 1348.7, 1358], [10, 50, 370, 1349.6, 1358], [10, 58, 330, 1349.8, 1358], [20, 53, 330, 1350.8, 1358], [30, 56, 350, 1351.9, 1358], [38, 55.5, 300, 1352.8, 1358], [44, 33.5, 260, 1349, 1358]] }],
moves: [
{ path: [[12.4, 45.4, 1271.3], [35.2, 32.8, 1271.9], [44, 38.5, 1272.4], [56.5, 27.5, 1272.8], [66.9, 36.8, 1273.4], [76, 38.8, 1274], [94.7, 40.1, 1274.6], [111, 41, 1275.2], [116.4, 39.9, 1275.5]], label: 'Marco Polo', color: AZUL, icon: 'gente', until: 1302 },
{ path: [[116, 40, 1288], [100, 43, 1294], [80, 44, 1300], [62, 44.5, 1306], [47, 47.8, 1312], [35.5, 45.2, 1318], [29.2, 41.2, 1324], [22.6, 36.2, 1328], [12.6, 45, 1334]], label: 'seda y especias', color: MORADO, icon: 'plata', flow: true, width: 5, until: 1346 },
{ path: [[35.4, 45, 1347.4], [29.2, 41.2, 1347.55], [23, 36.3, 1347.7], [15.6, 38.1, 1347.8]], label: 'galeras de Caffa', color: NEGRO, icon: 'barco', width: 4, until: 1356 }
],
key: [['line', AZUL, 'Marco Polo'], ['flow', MORADO, 'comercio'], ['area', '#2b2326', 'peste negra']],
sure: 'El ADN de unas tumbas junto al lago Issyk-Kul, de 1338, es el antepasado directo de la peste que llegó a Europa. No todos aceptan que naciera allí. El camino entre 1338 y 1346 es una suposición. Murió entre el 30 y el 60 por ciento de los europeos.',
sources: ['Pax Mongolica', 'Marco Polo', 'Black Death', 'Golden Horde', 'Yam (route)', 'Consequences of the Black Death'],
beats: [
{ from: 1270, to: 1300, seconds: 13, box: [8, 21, 124, 57], text: 'Con un solo dueño, los caminos son seguros. Hay postas con caballos frescos cada pocas horas. Marco Polo cruza Asia, y con los mercaderes viajan la pólvora, los naipes y la idea de imprimir.' },
{ from: 1303, to: 1343, seconds: 11, text: 'Los mongoles de Persia y de Rusia se hacen musulmanes. Los de China, budistas. Los conquistadores acaban pareciéndose a los conquistados.' },
{ from: 1345.6, to: 1354, seconds: 16, box: [-11, 27, 62, 61], text: 'Por los mismos caminos viaja la peste. En cinco años muere un tercio de Europa o más. Faltan brazos, suben los salarios, los siervos exigen: la Europa moderna empieza en parte aquí.' }
] },

{ short: 'El fin de los jinetes', title: 'Cañones, trigo y fronteras', towns: ['moscu', 'kazan', 'astracan', 'caffa', 'const', 'samarcanda', 'pekin', 'ekat', 'irkutsk', 'vladi', 'ulan', 'astana', 'kiev', 'rostov', 'grozni', 'buda'],
polities: { 'Grand Principality of Moscow': ['Moscú', RUSIA, []], 'Tsardom of Russia': ['Rusia', RUSIA, []], 'Russian Empire': ['Imperio ruso', RUSIA, []], 'Union of Soviet Socialist Republics': ['Unión Soviética', RUSIA, []], 'Russian Federation': ['Rusia', RUSIA, []], 'Golden Horde': ['Horda de Oro', ESTEPA, []], 'Crimean Khanate': ['Kanato de Crimea', ESTEPA, []], 'Nogai Horde': ['Nogayos', ESTEPA, []], 'Kazakh Khanate': ['Kazajos', TURCO, []], 'Khanate of Sibir': ['Sibir', ESTEPA, []], 'Kazan Khanate': ['Kazán', ESTEPA, []], 'Khanate of Kazan': ['Kazán', ESTEPA, []], 'Dzungar Khanate': ['Zúngaros', MONGOL, []], 'Qing Dynasty': ['Imperio Qing', CHINA, []], 'Ming Dynasty': ['China Ming', CHINA, []], 'Northern Yuan': ['Mongoles', MONGOL, []], 'Khalkha Mongols': ['Mongoles jalja', MONGOL, []], 'Khanate of Bukhara': ['Bujará', TURCO, []], 'Emirate of Bukhara': ['Bujará', TURCO, []], 'Khanate of Kokand': ['Kokand', TURCO, []], 'Khanate of Khiva': ['Jiva', TURCO, []], 'Ottoman Empire': ['Imperio otomano', '#2f8a5b', []], "Mongolian People's Republic": ['Mongolia', MONGOL, []], 'Mongolia': ['Mongolia', MONGOL, []], 'Republic of Kazakhstan': ['Kazajistán', TURCO, []], 'Kazakhstan': ['Kazajistán', TURCO, []], "People's Republic of China": ['China', CHINA, []], 'Republic of Uzbekistan': ['Uzbekistán', '#7ab0a0', []], 'Uzbekistan': ['Uzbekistán', '#7ab0a0', []], 'Turkmenistan': ['Turkmenistán', '#5aa777', []], 'Kyrgyzstan': ['Kirguistán', '#7ab0a0', []], 'Kyrgyz Republic': ['Kirguistán', '#7ab0a0', []], 'Hungary': ['Hungría', '#c9709a', []], 'Republic of Turkey': ['Turquía', '#2f8a5b', []] },
moves: [
{ path: [[37.6, 55.7, 1552.4], [49, 55.7, 1552.8], [47.5, 49, 1556], [48, 46.5, 1556.5]], label: 'cañones de Iván', color: ROJO, icon: 'ejercito', until: 1620 },
{ path: [[57, 57.5, 1581.7], [68.2, 58, 1582.8], [84.9, 56.5, 1604], [92.8, 56, 1628], [104.3, 52.4, 1661], [128, 58, 1665], [143, 59.5, 1680]], label: 'cosacos', color: ROJO, icon: 'ejercito', until: 1770 },
{ path: [[37, 50.5, 1560], [34.5, 46.5, 1600], [33.5, 44.5, 1610], [29.2, 41.3, 1640]], label: 'esclavos a Constantinopla', color: NEGRO, icon: 'gente', flow: true, width: 5, until: 1774 },
{ path: [[116, 41, 1755], [104, 43, 1755.4], [88, 44.5, 1756], [80, 44, 1758]], label: 'ejército Qing', color: '#7a2f10', icon: 'ejercito', until: 1800 },
{ path: [[40, 52, 1890], [58, 53, 1900], [72, 52, 1912]], label: 'colonos', color: OCRE, icon: 'gente', flow: true, width: 5, until: 1965 },
{ path: [[37.6, 55.8, 1892], [60.6, 56.8, 1895], [82.9, 55, 1898], [104.3, 52.3, 1900], [113.5, 52, 1902], [131.9, 43.2, 1904]], label: 'Transiberiano', color: '#7a3b16', icon: 'gente', width: 3 }
],
events: [{ year: 1757.5, at: [83, 46.3], text: 'exterminio de los zúngaros, 1755-1758', kind: 'batalla', until: 1805, pulse: 10 }, { year: 1931, at: [68, 48.5], text: 'hambruna: 1,5 millones de muertos', kind: 'batalla', until: 1960, pulse: 6 }],
key: [['area', RUSIA, 'Rusia'], ['area', CHINA, 'China'], ['line', ROJO, 'avance ruso'], ['flow', NEGRO, 'tráfico de esclavos'], ['flow', OCRE, 'colonos campesinos']],
sure: 'Las conquistas están bien fechadas. Entre 1500 y 1700 los tártaros de Crimea capturaron quizá uno o dos millones de personas, según estimaciones discutidas. En la hambruna kazaja de 1930 a 1933 murió más de un tercio de los kazajos. Crimea sale en 2022 con quien la controla de hecho.',
sources: ['Siege of Kazan', 'Russian conquest of Siberia', 'Crimean–Nogai slave raids in Eastern Europe', 'Dzungar genocide', 'Kazakh famine of 1930–1933', 'Trans-Siberian Railway'],
beats: [
{ from: 1480, to: 1690, seconds: 14, box: [22, 34, 145, 62], text: 'Moscú, que pagaba tributo a los mongoles, consigue cañones y les da la vuelta. En un siglo sus cosacos llegan al Pacífico buscando pieles. Los tártaros de Crimea siguen viviendo de vender cautivos eslavos.' },
{ from: 1700, to: 1800, seconds: 13, box: [24, 30, 128, 60], text: 'Rusia y China se encuentran en medio y ya no queda estepa libre. Los zúngaros, el último imperio nómada, son exterminados en tres años.' },
{ from: 1870, to: 1945, seconds: 13, text: 'La hierba se convierte en trigo. Stalin obliga a los pastores kazajos a asentarse y les quita el ganado. Muere más de un tercio del pueblo.' },
{ from: 1992, to: 2023, seconds: 12, text: 'Lo que queda: los mongoles, los kazajos y los kirguises aún beben leche de yegua. Los pantalones, los estribos y montar a caballo son de aquí. Y una forma de mandar, dicen algunos, que Rusia aprendió de la Horda.' }
] }
] };
})();
