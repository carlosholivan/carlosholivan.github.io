/* Persia, the Arabs and the Turks. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var PERSIA = '#7d62b0', ISLAM = '#2f8a5b', BIZ = '#4c80bd', TURCO = '#c0603a', MONGOL = '#8a7a3a';
var TODO = [-10, 10, 80, 47], ORIENTE = [27, 13, 74, 43];
(window.RELATOS = window.RELATOS || {})['persia-arabes-turcos'] = {
title: 'Persia, los árabes y los turcos', maps: ['islam', 'mediterraneo', 'oriente'],
rivers: ['Tigris', 'Euphrates', 'Nile', 'Indus', 'Amu Darya', 'Syr Darya', 'Danube', 'Volga', 'Ganges', 'Dnieper', 'Don', 'Guadalquivir'],
lead: 'Tres pueblos con tres lenguas que no se parecen en nada acabaron compartiendo religión, letras e imperios. Siete mapas de cómo pasó.',
towns: [
[52.89, 29.93, [[-515, 'Persépolis', 4], [-330, '', 0]], 'persepolis'], [48.25, 32.19, [[-520, 'Susa', 4], [250, 'Susa', 2], [1200, '', 0]], 'susa'], [28.05, 38.49, [[-700, 'Sardes', 3], [700, '', 0]], 'sardes'], [44.42, 32.54, [[-600, 'Babilonia', 5], [-200, '', 0]], 'babilonia'], [44.58, 33.09, [[-120, 'Ctesifonte', 5], [650, '', 0]], 'ctesifonte'],
[39.83, 21.42, [[500, 'La Meca', 3]], 'meca'], [39.61, 24.47, [[500, 'Medina', 2]], 'medina'], [36.3, 33.51, [[-500, 'Damasco', 3], [661, 'Damasco', 5], [750, 'Damasco', 4]], 'damasco'], [44.38, 33.33, [[762, 'Bagdad', 5], [1258, 'Bagdad', 3], [1920, 'Bagdad', 5]], 'bagdad'], [35.23, 31.78, [[-515, 'Jerusalén', 3]], 'jerusalen'], [31.25, 30.05, [[641, 'Fustat', 3], [969, 'El Cairo', 5]], 'cairo'], [28.98, 41.01, [[330, 'Constantinopla', 5], [1453, 'Estambul', 5]], 'estambul'],
[10.1, 35.68, [[670, 'Kairuán', 3]], 'kairuan'], [-4.78, 37.88, [[711, 'Córdoba', 4], [929, 'Córdoba', 5], [1236, 'Córdoba', 2]], 'cordoba'], [-4.02, 39.86, [[711, 'Toledo', 3]], 'toledo'], [-5, 34.06, [[789, 'Fez', 4]], 'fez'], [66.97, 39.65, [[-500, 'Samarcanda', 3], [1370, 'Samarcanda', 5], [1500, 'Samarcanda', 3]], 'samarcanda'], [64.42, 39.77, [[500, 'Bujará', 3]], 'bujara'], [58.8, 36.21, [[250, 'Nishapur', 4], [1221, 'Nishapur', 1]], 'nishapur'], [62.19, 37.66, [[-300, 'Merv', 4], [1221, 'Merv', 1]], 'merv'], [51.67, 32.65, [[600, 'Isfahán', 3], [1598, 'Isfahán', 5], [1722, 'Isfahán', 4]], 'isfahan'], [51.39, 35.69, [[1796, 'Teherán', 5]], 'teheran'], [46.29, 38.08, [[800, 'Tabriz', 3], [1260, 'Tabriz', 5], [1600, 'Tabriz', 3]], 'tabriz'], [66.9, 36.76, [[-500, 'Balj', 3]], 'balj'], [67.8, 24.75, [[600, 'Debal', 2], [1250, '', 0]], 'debal'], [77.2, 28.61, [[1050, 'Delhi', 3], [1206, 'Delhi', 5]], 'delhi'], [57.6, 28.5, [[700, 'Jiroft', 1], [800, '', 0]], 'jiroft'], [72.9, 20.2, [[930, 'Sanjan', 2], [1500, '', 0]], 'sanjan'],
[32.49, 37.87, [[1097, 'Konya', 4]], 'konya'], [29.06, 40.18, [[1326, 'Bursa', 4]], 'bursa'], [26.55, 41.67, [[1365, 'Edirne', 4], [1500, 'Edirne', 3]], 'edirne'], [16.37, 48.21, [[1200, 'Viena', 4]], 'viena'], [32.85, 39.93, [[1000, 'Ankara', 2], [1923, 'Ankara', 5]], 'ankara'], [3.06, 36.77, [[1516, 'Argel', 4]], 'argel'], [54.37, 31.9, [[700, 'Yazd', 3]], 'yazd'], [35.5, 33.89, [[1840, 'Beirut', 4]], 'beirut'], [46.7, 24.7, [[1824, 'Riad', 3], [1950, 'Riad', 5]], 'riad'], [43.13, 36.34, [[640, 'Mosul', 3]], 'mosul'], [37.16, 36.2, [[640, 'Alepo', 4]], 'alepo'], [22.95, 40.63, [[1430, 'Salónica', 4]], 'salonica']
],
fields: { religion: {
span: 80, box: [-12, 10, 90, 49], reach: 13, fade: 3,
kinds: {
zor: ['zoroastrismo', '#7d62b0', [[53, 32.5]]], cri: ['cristianismo', '#4c80bd', [[34, 39], [2, 35.4], [30, 28.6], [40, 46.8, 1000, 1900]]], isl: ['islam', '#2f8a5b', [[45, 25], [4, 33], [55, 33], [33, 39, 1250, 2030]]], ind: ['hinduismo y budismo', '#d08a2a', [[78, 24]]], tra: ['religiones locales', '#a09468', [[8, 20], [46, 24]]], bud: ['budismo y otras', '#c0a040', [[67, 38]]]
},
places: [
[45, 24, [[-300, 'tra'], [640, 'isl']]], [40, 21.5, [[-300, 'tra'], [630, 'isl']]], [50, 20, [[-300, 'tra'], [660, 'isl']]], [45, 15, [[-300, 'tra'], [350, 'cri'], [660, 'isl']]], [57, 22, [[-300, 'tra'], [670, 'isl']]],
[36.5, 34, [[-300, 'tra'], [380, 'cri'], [1130, 'isl']]], [35.5, 31.5, [[-300, 'tra'], [380, 'cri'], [1130, 'isl']]], [44, 33, [[-300, 'zor'], [400, 'cri'], [980, 'isl']]], [42, 36.5, [[-300, 'zor'], [380, 'cri'], [1100, 'isl']]], [31, 29, [[-300, 'tra'], [380, 'cri'], [1150, 'isl']]], [32.5, 26, [[-300, 'tra'], [400, 'cri'], [1250, 'isl']]],
[20, 32, [[-300, 'tra'], [420, 'cri'], [900, 'isl']]], [10, 35.5, [[-300, 'tra'], [370, 'cri'], [900, 'isl']]], [3, 35.5, [[-300, 'tra'], [400, 'cri'], [930, 'isl']]], [-6, 33, [[-300, 'tra'], [900, 'isl']]], [0, 27, [[-300, 'tra'], [1000, 'isl']]], [15, 25, [[-300, 'tra'], [1000, 'isl']]], [-2, 17, [[-300, 'tra'], [1200, 'isl']]], [10, 14, [[-300, 'tra'], [1350, 'isl']]], [33, 15, [[-300, 'tra'], [600, 'cri'], [1450, 'isl']]], [38.5, 12, [[-300, 'tra'], [370, 'cri']]], [44, 9, [[-300, 'tra'], [1150, 'isl']]],
[-5, 38.5, [[-300, 'tra'], [360, 'cri'], [1000, 'isl'], [1270, 'cri']]], [-3, 42.5, [[-300, 'tra'], [380, 'cri']]],
[53, 32.5, [[-300, 'zor'], [920, 'isl']]], [51.5, 35.5, [[-300, 'zor'], [930, 'isl']]], [57, 30, [[-300, 'zor'], [960, 'isl']]], [59, 36, [[-300, 'zor'], [900, 'isl']]], [48, 37, [[-300, 'zor'], [930, 'isl']]], [66, 39.5, [[-300, 'bud'], [900, 'isl']]], [67, 35, [[-300, 'bud'], [980, 'isl']]], [68, 43, [[-300, 'tra'], [1000, 'isl']]], [58, 45, [[-300, 'tra'], [1150, 'isl']]], [80, 41, [[-300, 'bud'], [1200, 'isl']]], [63, 28, [[-300, 'zor'], [950, 'isl']]],
[69, 27, [[-300, 'ind'], [1200, 'isl']]], [73, 32, [[-300, 'ind'], [1450, 'isl']]], [78, 28, [[-300, 'ind']].concat([[0, 'ind']])], [76, 20, [[-300, 'ind'], [0, 'ind']]], [83, 24, [[-300, 'ind'], [0, 'ind']]], [89.5, 24, [[-300, 'ind'], [1550, 'isl']]],
[34, 39, [[-300, 'tra'], [370, 'cri'], [1330, 'isl']]], [29, 38.7, [[-300, 'tra'], [370, 'cri'], [1400, 'isl']]], [41, 39.5, [[-300, 'zor'], [350, 'cri'], [1700, 'isl']]], [45, 40.3, [[-300, 'zor'], [320, 'cri']]], [48, 40.5, [[-300, 'zor'], [350, 'cri'], [900, 'isl']]], [43.5, 42.2, [[-300, 'tra'], [350, 'cri']]], [23, 40, [[-300, 'tra'], [370, 'cri']]], [23, 44, [[-300, 'tra'], [880, 'cri']]], [18.5, 44, [[-300, 'tra'], [850, 'cri'], [1600, 'isl'], [1990, 'isl']]], [20, 41.2, [[-300, 'tra'], [420, 'cri'], [1680, 'isl']]], [30, 48, [[-300, 'tra'], [1000, 'cri']]], [12, 43, [[-300, 'tra'], [370, 'cri']]], [3, 46, [[-300, 'tra'], [450, 'cri']]], [15, 38, [[-300, 'tra'], [370, 'cri'], [950, 'isl'], [1180, 'cri']]], [10, 48, [[-300, 'tra'], [700, 'cri']]], [20, 47, [[-300, 'tra'], [1000, 'cri']]], [22, 38, [[-300, 'tra'], [380, 'cri']]], [24, 20, [[-300, 'tra'], [1250, 'isl']]], [38, 47, [[-300, 'tra'], [1320, 'isl'], [1800, 'cri']]]
] } },
scenes: [
{ short: 'La primera Persia', title: 'El primer imperio de verdad enorme', polities: { 'Median Kingdom': ['Medos', '#7d8b99', []], 'Achaemenid Empire': ['Imperio persa', PERSIA, [[55, 33], [35, 39]]], 'Neo-Babylonian Empire': '#b5532f', 'Lydia': '#8a8a3a', 'Greek City-States': ['Ciudades griegas', '#3f72b0', []] },
towns: ['persepolis', 'susa', 'sardes', 'babilonia', 'samarcanda', 'balj', 'jerusalen'],
roads: [{ path: [[28.05, 38.49, -515], [32.6, 39.5, -512], [36, 39.2, -510], [39.5, 38.3, -508], [43.1, 36.4, -505], [44.9, 34.2, -502], [48.2, 32.2, -500], [52.9, 29.9, -497]], color: '#7a3b16' }],
moves: [{ path: [[52.9, 30, -550], [48.5, 34.8, -549], [38, 38, -547], [28.1, 38.5, -546.5]], label: 'Ciro', color: ROJO, icon: 'ejercito', until: -520 }, { path: [[52.9, 30, -540], [48.2, 32.2, -539.5], [44.4, 32.6, -539]], label: '', color: ROJO, icon: 'ejercito', until: -520 }],
events: [{ year: -539, at: [44.42, 32.54], text: 'Ciro toma Babilonia, 539 a. C.', kind: 'lugar', until: -515, pulse: 6 }],
key: [['area', PERSIA, 'Imperio persa'], ['line', '#7a3b16', 'Camino Real'], ['line', ROJO, 'campañas de Ciro']],
sure: 'El Camino Real lo describe Heródoto; su trazado por el centro de Anatolia se discute. Que Ciro fuera especialmente tolerante es en parte propaganda suya y de los que le debían favores.',
sources: ['Achaemenid Empire', 'Royal Road', 'Cyrus the Great', 'Zoroastrianism'],
beats: [
{ from: -556, to: -525, seconds: 12, box: [25, 20, 74, 45], text: 'En veinte años, un rey de las montañas del sur de Irán se queda con tres imperios. Deja a cada pueblo sus dioses y su lengua mientras pague y obedezca.' },
{ from: -520, to: -480, seconds: 13, text: 'Para gobernar algo tan grande hacen falta inventos: gobernadores vigilados, moneda, correo a caballo y un camino de unos 2.500 kilómetros. Casi todos los imperios posteriores los copiaron.' }
] },

{ short: 'Nace el islam', title: 'Cien años que cambiaron medio mundo', polities: { 'Sasanian Empire': ['Persia sasánida', PERSIA, []], 'Eastern Roman Empire': ['Bizancio', BIZ, [[32, 39]]], 'Byzantine Empire': ['Bizancio', BIZ, [[32, 39]]], 'Rashidun Caliphate': ['Califato', ISLAM, [[45, 24]]], 'Umayyad Caliphate': ['Califato omeya', ISLAM, [[45, 24], [0, 34]]], 'Visigothic Kingdom': ['Visigodos', '#8a7a4c', []], 'Ghassanids': '#6f9ac8', 'Lakhmid Kingdom': '#9a82c0', 'Kingdom of the Franks': ['Francos', '#5b7088', []] },
towns: ['meca', 'medina', 'damasco', 'jerusalen', 'ctesifonte', 'estambul', 'cairo', 'kairuan', 'cordoba', 'samarcanda', 'merv', 'debal', 'nishapur', 'toledo'],
moves: [
{ path: [[39.83, 21.42, 622.5], [38.9, 23, 622.6], [39.61, 24.47, 622.75]], label: 'Mahoma, 622', color: VERDE, icon: 'gente', until: 634 },
{ path: [[39.6, 24.5, 633.5], [38, 28.5, 634], [36, 32.7, 636.6], [35.2, 31.8, 638], [33, 31, 639.9], [31.3, 30.1, 641.3], [21.9, 32.6, 643], [10.1, 35.7, 670], [10.3, 36.8, 698], [-5.8, 35.7, 708], [-5, 37.5, 711.6], [-0.9, 41.6, 714], [2.9, 43.2, 720], [0.5, 46.7, 732.8]], label: 'hacia el oeste', color: VERDE, icon: 'ejercito', width: 4 },
{ path: [[41, 25.5, 633.5], [44.3, 31.7, 636.8], [44.6, 33.1, 637.2], [48.4, 34.2, 642], [53, 32, 643.5], [59, 36, 651.5], [62.2, 37.6, 652], [65.5, 39.5, 709], [67, 39.7, 712]], label: 'hacia el este', color: VERDE, icon: 'ejercito', width: 4 },
{ path: [[52.5, 29.6, 710.5], [60, 26, 711], [67.8, 24.8, 711.7], [71.5, 30.2, 713]], label: 'Sind', color: VERDE, icon: 'ejercito' }
],
events: [{ year: 636.6, at: [35.95, 32.75], text: 'Yarmuk, 636', kind: 'batalla', until: 662, pulse: 2 }, { year: 636.8, at: [44.3, 31.7], text: 'Qadisiya, 636', kind: 'batalla', until: 662, pulse: 2 }, { year: 661, at: [36.3, 33.51], text: 'capital desde 661', kind: 'lugar', until: 700, pulse: 6 }, { year: 680, at: [44.03, 32.6], text: 'Kerbala, 680: muere el nieto de Mahoma', kind: 'batalla', until: 708, pulse: 6 }, { year: 732.8, at: [0.5, 46.7], text: 'Poitiers, 732', kind: 'batalla', pulse: 4 }],
key: [['area', ISLAM, 'califato'], ['area', PERSIA, 'Persia'], ['area', BIZ, 'Bizancio'], ['line', VERDE, 'avance de los ejércitos árabes']],
sure: 'Las fechas principales son firmes con un margen de un año o dos. Los relatos árabes detallados se escribieron más de un siglo después. Dentro del color del califato, durante generaciones los musulmanes fueron una minoría.',
sources: ['Early Muslim conquests', 'Muhammad', 'Umayyad Caliphate', 'Battle of Karbala'],
beats: [
{ from: 600, to: 634, seconds: 13, box: [28, 12.5, 62, 42], text: 'Persia y Bizancio acaban de pelear veintiséis años y están agotadas. En Arabia, Mahoma une a tribus que siempre se habían enfrentado, con una fe y un libro en su propia lengua.' },
{ from: 634, to: 660, seconds: 12, box: [20, 14, 68, 43], text: 'En veinte años, Persia deja de existir y Bizancio pierde Siria y Egipto. Muchas ciudades pactan: mantienen su religión a cambio de un impuesto.' },
{ from: 660, to: 700, seconds: 11, text: 'La comunidad se pelea por quién debe mandar. Los partidarios de Alí, yerno de Mahoma, serán los chiíes; los demás, los suníes. La herida sigue abierta.' },
{ from: 700, to: 745, seconds: 12, box: [-10.5, 13, 78, 49], text: 'Un siglo después de Mahoma, el califato va de Portugal al Indo. El árabe pasa a ser la lengua de los impuestos, y por tanto la que conviene aprender.' }
] },

{ short: 'Hacerse musulmán', title: 'La gente cambió de religión mucho más despacio que los reyes', field: 'religion', towns: ['meca', 'bagdad', 'cairo', 'damasco', 'cordoba', 'estambul', 'isfahan', 'samarcanda', 'delhi', 'yazd', 'sanjan', 'fez', 'jerusalen'],
moves: [{ path: [[56.5, 27, 890], [61, 24.5, 905], [67, 22.5, 918], [72.8, 20.3, 936]], label: 'parsis', color: '#4f3a86', icon: 'barco', rough: true, until: 1250 }, { path: [[-6, 31, 950], [-6, 24, 1000], [-4, 17.5, 1050]], label: 'caravanas', color: OCRE, icon: 'gente', flow: true, rough: true, until: 1500 }],
key: [['area', ISLAM, 'islam'], ['area', BIZ, 'cristianismo'], ['area', PERSIA, 'zoroastrismo'], ['area', '#d08a2a', 'hinduismo y budismo']],
sure: 'El color muestra la religión que creemos mayoritaria en cada lugar, y es una estimación mía: no hay censos. Para Egipto, por ejemplo, los historiadores dan fechas entre el siglo X y el XIV. En casi todas partes convivían varias religiones.',
sources: ['Spread of Islam', 'Dhimmi', 'Parsis', 'Zoroastrianism', 'Trans-Saharan trade'],
beats: [
{ from: 500, to: 720, seconds: 10, box: [-9, 11, 85, 47], text: 'En 720 el califato es enorme, pero casi todos sus habitantes siguen siendo cristianos, zoroastrianos o judíos.' },
{ from: 720, to: 1150, seconds: 14, text: 'La conversión tarda siglos. Pesa el impuesto especial, las bodas, el trabajo en la administración y también la convicción. Unos zoroastrianos emigran a la India: son los parsis.' },
{ from: 1150, to: 1500, seconds: 12, text: 'Al Sáhara, la India y las costas del Índico el islam llega sobre todo con mercaderes y místicos sufíes, sin conquista. España hace el camino contrario.' },
{ from: 1500, to: 2015, seconds: 10, text: 'El mapa de hoy ya casi está dibujado. Quedan minorías muy antiguas: los coptos de Egipto, los cristianos del Líbano, los zoroastrianos de Yazd.' }
] },

{ short: 'Los libros', title: 'Cuando la ciencia se escribía en árabe', polities: { 'Abbasid Caliphate': ['Califato abasí', ISLAM, []], 'Abbasid Caliphate/Buyid Dynasty': ['Abasíes y búyidas', ISLAM, []], 'Emirate of Córdoba': ['Córdoba', '#5aa777', []], 'Caliphate of Córdoba': ['Califato de Córdoba', '#5aa777', []], 'Fatimid Caliphate': ['Califato fatimí', '#8aa83a', []], 'Aghlabid Dynasty': '#8aa83a', 'Samanid Empire': ['Samánidas', PERSIA, []], 'Buyid Dynasty': ['Búyidas', PERSIA, []], 'Byzantine Empire': ['Bizancio', BIZ, [[32, 39]]], 'Ghaznavid Empire': ['Gaznávidas', TURCO, []], 'Tulunids': '#8aa83a', 'Great Seljuk Empire': ['Turcos selyúcidas', TURCO, []], 'Almoravid Dynasty': ['Almorávides', '#1f6f4a', []], 'Almohad Caliphate': ['Almohades', '#1f6f4a', []], 'Crown of Castile': ['Castilla', '#d3a021', []], 'Kingdom of Castile': ['Castilla', '#d3a021', []] },
towns: ['bagdad', 'samarcanda', 'bujara', 'nishapur', 'cairo', 'cordoba', 'toledo', 'damasco', 'estambul', 'merv', 'isfahan', 'fez', 'balj'],
moves: [
{ path: [[71, 42.5, 752], [67, 39.7, 760], [58.8, 36.2, 775], [44.4, 33.3, 794], [36.3, 33.5, 830], [31.3, 30, 900], [10.1, 35.7, 960], [-5, 34, 1020], [-0.5, 39, 1075]], label: 'el papel, desde China', color: OCRE, icon: 'plata', width: 4 },
{ path: [[75.8, 23.2, 768], [67.8, 24.8, 770], [56, 27, 771], [48, 30, 772], [44.4, 33.3, 773], [36, 34, 850], [31.3, 30, 900], [10, 35.5, 950], [-4, 37, 975]], label: 'cifras y cero, desde la India', color: AZUL, icon: 'gente', width: 4 },
{ path: [[29, 41, 820], [32.5, 39.5, 823], [38, 36.5, 826], [44.4, 33.3, 832]], label: 'libros griegos', color: MORADO, icon: 'gente', width: 4, until: 1090 },
{ path: [[-4, 39.9, 1140], [-0.5, 43, 1160], [2.3, 48.8, 1200]], label: 'traducciones al latín', color: ROJO, icon: 'gente', width: 4 }
],
events: [{ year: 751, at: [71.5, 42.5], text: 'Talas, 751', kind: 'batalla', until: 790, pulse: 6 }, { year: 825, at: [44.38, 33.33], text: 'Al-Juarismi: álgebra y algoritmo', kind: 'lugar', until: 915, pulse: 15 }, { year: 1025, at: [51.67, 32.65], text: 'Avicena: el Canon de medicina', kind: 'lugar', until: 1100, pulse: 15 }],
key: [['line', OCRE, 'papel'], ['line', AZUL, 'números indios'], ['line', MORADO, 'libros griegos'], ['line', ROJO, 'traducciones a Europa']],
sure: 'Los puntos y las fechas aproximadas del recorrido son conocidos; las líneas entre ellos siguen las rutas comerciales. La historia de que el papel llegó con prisioneros chinos de la batalla de Talas es una tradición, y puede que ya se conociera antes en Samarcanda.',
sources: ['Islamic Golden Age', 'Graeco-Arabic translation movement', 'History of paper', 'Hindu–Arabic numeral system', 'Toledo School of Translators'],
beats: [
{ from: 750, to: 850, seconds: 14, box: [27, 18, 80, 45], text: 'Los abasíes fundan Bagdad en 762 y miran hacia Persia. Llega el papel, mucho más barato que el pergamino, y pagan por traducir a griegos, persas e indios.' },
{ from: 850, to: 1050, seconds: 13, box: [-9, 16, 78, 46], text: 'De ahí salen palabras tuyas: álgebra, algoritmo, cifra, alcohol, cenit. Escriben en árabe persas, judíos, cristianos y andalusíes. El califa manda cada vez menos, pero los libros circulan.' },
{ from: 1080, to: 1210, seconds: 12, box: [-10, 28, 45, 50], text: 'En Toledo, cristianos, judíos y musulmanes traducen esos libros al latín. Las primeras universidades de Europa estudian a Aristóteles y a Avicena gracias a ellos.' }
] },

{ short: 'Turcos y mongoles', title: 'Los jinetes de la estepa', polities: { 'Oghuz Turks': ['Turcos oguz', TURCO, []], 'Seljuk Dynasty': TURCO, 'Great Seljuk Empire': ['Imperio selyúcida', TURCO, []], 'Sultanate of Rum': ['Sultanato de Rum', TURCO, []], 'Byzantine Empire': ['Bizancio', BIZ, []], 'Fatimid Caliphate': ['Fatimíes', '#8aa83a', []], 'Ayyubid Sultanate': ['Ayubíes', '#8aa83a', []], 'Mamluk Sultanate': ['Mamelucos', '#8aa83a', []], 'Abbasid Caliphate': ['Califa abasí', ISLAM, []], 'Mongol Empire': ['Imperio mongol', MONGOL, [[55, 43], [60, 37]]], 'Ilkhanate': ['Mongoles de Irán', MONGOL, []], 'Khwarezmid Empire': ['Corasmia', '#a07a55', []], 'Khwarezmid Dynasty': ['Corasmia', '#a07a55', []], 'Timurid Empire': ['Imperio de Tamerlán', '#a07a3a', []], 'Ottoman Empire': ['Otomanos', '#b0453a', []], 'Ghaznavid Empire': '#a07a55', 'Kingdom of Jerusalem': ['Cruzados', '#5b7088', []], 'Golden Horde': ['Horda de Oro', '#8a8a5a', []] },
towns: ['bagdad', 'merv', 'nishapur', 'samarcanda', 'cairo', 'damasco', 'jerusalen', 'estambul', 'konya', 'bursa', 'edirne', 'tabriz', 'isfahan', 'alepo'],
moves: [
{ path: [[62, 45, 985], [66, 40, 1025], [60, 36.8, 1040.4], [51.7, 33.5, 1051], [44.4, 33.3, 1055.9], [44, 38.5, 1068], [42.5, 39.1, 1071.6], [36, 39, 1075], [30.5, 39.8, 1080]], label: 'selyúcidas', color: '#8a3a18', icon: 'ejercito', width: 5, until: 1190 },
{ path: [[2.3, 48, 1096.6], [16, 47, 1096.8], [29, 41, 1097.2], [36.2, 36.2, 1098], [35.2, 31.8, 1099.5]], label: 'cruzados', color: '#3f5268', icon: 'ejercito', until: 1190 },
{ path: [[84, 45.5, 1218.8], [70, 43, 1219.7], [65, 39.8, 1220.2], [62.2, 37.6, 1221], [58.8, 36.2, 1221.3], [51, 36, 1231], [48, 36.5, 1256], [44.4, 33.3, 1258.1], [37.2, 36.2, 1260], [35.4, 32.6, 1260.7]], label: 'mongoles', color: '#4f4516', icon: 'ejercito', width: 5, until: 1330 },
{ path: [[30, 40.1, 1302], [29.1, 40.2, 1326], [26.6, 40.4, 1354], [26.6, 41.7, 1365], [21, 42.7, 1389.5], [25, 42.2, 1420], [28.98, 41.05, 1453.4]], label: 'otomanos', color: ROJO, icon: 'ejercito', width: 4 }
],
events: [{ year: 1071.6, at: [42.5, 39.1], text: 'Manzikert, 1071', kind: 'batalla', until: 1110, pulse: 5 }, { year: 1099.5, at: [35.23, 31.78], text: 'cruzados en Jerusalén, 1099', kind: 'batalla', until: 1187, pulse: 5 }, { year: 1187.8, at: [35.23, 31.78], text: 'Saladino la recupera, 1187', kind: 'batalla', until: 1230, pulse: 5 }, { year: 1258.1, at: [44.38, 33.33], text: 'fin del califato, 1258', kind: 'batalla', until: 1310, pulse: 5 }, { year: 1260.7, at: [35.4, 32.6], text: 'Ain Yalut, 1260', kind: 'batalla', until: 1310, pulse: 5 }, { year: 1453.4, at: [28.98, 41.01], text: 'cae el 29 de mayo de 1453', kind: 'batalla', pulse: 5 }],
key: [['area', TURCO, 'turcos selyúcidas'], ['area', MONGOL, 'mongoles'], ['area', '#b0453a', 'otomanos'], ['line', NEGRO, 'avance de cada pueblo, con su color']],
sure: 'Batallas y conquistas tienen fecha segura. Cuántos turcos llegaron a Anatolia se discute: la genética indica que la mayoría de los turcos de hoy desciende sobre todo de los que ya vivían allí, que cambiaron de lengua y religión.',
sources: ['Turkic migration', 'Battle of Manzikert', 'Crusades', 'Siege of Baghdad', 'Fall of Constantinople'],
beats: [
{ from: 990, to: 1090, seconds: 13, box: [25, 24, 72, 47], text: 'Los turcos bajan de las estepas de Asia Central. Se hacen musulmanes, conquistan Irán y dejan que persas instruidos lleven el gobierno. En 1071 se les abre Anatolia, que era griega y cristiana.' },
{ from: 1095, to: 1190, seconds: 11, box: [14, 26, 50, 45], text: 'El papa llama a la guerra santa. Los cruzados toman Jerusalén y la pierden 88 años después. Para Europa fue enorme; para Bagdad, un problema de frontera.' },
{ from: 1215, to: 1300, seconds: 12, box: [27, 24, 80, 47], text: 'Los mongoles arrasan ciudades enteras en Irán y matan al califa en Bagdad. Los mamelucos de Egipto, antiguos esclavos soldado, los paran.' },
{ from: 1300, to: 1456, seconds: 13, box: [17, 29, 68, 46], text: 'Una pequeña tribu turca junto a Bizancio crece hasta rodearlo. En 1453 Mehmed II rompe con cañones unas murallas de mil años. Constantinopla pasa a ser su capital.' }
] },

{ short: 'Suníes y chiíes', title: 'Dos imperios, dos islams', polities: { 'Ottoman Empire': ['Imperio otomano', '#b0453a', [[32, 39], [22, 43]]], 'Safavid Dynasty': ['Persia safávida (chií)', PERSIA, []], 'Mamluk Sultanate': ['Mamelucos', '#8aa83a', []], 'Aq Qoyunlu': '#a07a55', 'Mughal Empire': ['Imperio mogol', '#d08a2a', []], 'Khanate of Bukhara': ['Uzbekos', '#7d8b99', []], 'Habsburg Monarchy': ['Habsburgo', '#c9a227', []], 'Crimean Khanate': '#b06a5a' },
towns: ['estambul', 'cairo', 'bagdad', 'tabriz', 'isfahan', 'meca', 'viena', 'argel', 'alepo', 'salonica', 'delhi', 'jerusalen', 'samarcanda', 'mosul'],
moves: [
{ path: [[29, 41, 1514.3], [36, 39.8, 1514.5], [44.4, 39.1, 1514.65]], label: 'Selim', color: ROJO, icon: 'ejercito', until: 1530 },
{ path: [[36, 38, 1516.4], [37.1, 36.5, 1516.65], [35.2, 32, 1516.9], [31.3, 30.1, 1517.1]], label: 'Selim', color: ROJO, icon: 'ejercito', until: 1535 },
{ path: [[29, 41, 1529.3], [20.5, 44.8, 1529.5], [16.4, 48.2, 1529.75]], label: 'Solimán', color: ROJO, icon: 'ejercito', until: 1550 },
{ path: [[35.5, 33.3, 1505], [39.5, 35.7, 1512], [46.3, 38, 1520], [51.7, 32.7, 1595]], label: 'sabios chiíes del Líbano', color: '#4f3a86', icon: 'gente', flow: true, until: 1650 },
{ path: [[-0.5, 39.5, 1492.5], [12, 37, 1492.7], [23, 40.5, 1493.2], [29, 41, 1493.5]], label: 'judíos de España', color: AZUL, icon: 'barco', flow: true, until: 1540 }
],
events: [{ year: 1514.65, at: [44.4, 39.1], text: 'Chaldirán, 1514', kind: 'batalla', until: 1545, pulse: 4 }, { year: 1529.75, at: [16.37, 48.21], text: 'primer asedio, 1529', kind: 'batalla', until: 1560, pulse: 4 }, { year: 1683.7, at: [16.37, 48.21], text: 'segundo asedio, 1683', kind: 'batalla', until: 1710, pulse: 4 }],
key: [['area', '#b0453a', 'otomanos, suníes'], ['area', PERSIA, 'safávidas, chiíes'], ['flow', AZUL, 'migración'], ['line', ROJO, 'campaña otomana']],
sure: 'Fronteras y batallas son bien conocidas. La conversión de Irán al chiismo fue una mezcla de violencia, escuelas y tiempo; se suele dar por mayoritaria a finales del siglo XVI. En el norte de África el poder otomano fue muchas veces solo de nombre.',
sources: ['Ottoman Empire', 'Safavid conversion of Iran to Shia Islam', 'Battle of Chaldiran', 'Millet (Ottoman Empire)', 'Siege of Vienna (1529)'],
beats: [
{ from: 1492, to: 1530, seconds: 14, box: [10, 20, 65, 49], text: 'En 1501 un sah de 14 años impone el chiismo en Persia, que era sobre todo suní. El sultán otomano, su rival, se queda con Siria, Egipto y La Meca. La frontera entre ambos es casi la de Irán hoy.' },
{ from: 1530, to: 1640, seconds: 12, box: [-6, 14, 78, 50], text: 'Los otomanos gobiernan de Argel a Bagdad. Cada religión tiene sus propios jueces y paga aparte: así conviven durante siglos cristianos, judíos y musulmanes, aunque no como iguales.' },
{ from: 1640, to: 1720, seconds: 10, box: [8, 24, 66, 50], text: 'En 1683 fracasan otra vez ante Viena. Desde entonces el imperio solo retrocede, mientras Europa se enriquece con América.' }
] },

{ short: 'Fronteras con regla', title: 'Cómo nacieron los países de hoy', polities: { 'Ottoman Empire': ['Imperio otomano', '#b0453a', [[33, 39]]], 'Qajar Dynasty': ['Persia', PERSIA, []], 'Russian Empire': ['Imperio ruso', '#7d8b99', [[50, 48]]], 'Khedivate of Egypt': ['Egipto', '#8aa83a', []], 'British Empire': ['británicos', '#c98a8a', []], 'French Third Republic': ['franceses', '#6f9ac8', []], 'French Africa': ['África francesa', '#6f9ac8', []], 'British Africa': ['África británica', '#c98a8a', []], 'Kingdom of Hejaz': ['Reino del Hiyaz', ISLAM, []], 'Republic of Turkey': ['Turquía', '#b0453a', []], 'Pahlavi Dynasty': ['Irán', PERSIA, []], 'Islamic Republic of Iran': ['Irán', PERSIA, []], 'French Mandate for Syria and Lebanon': ['Mandato francés', '#6f9ac8', []],
'Kingdom of Iraq': ['Irak', '#c0703a', []], 'Iraqi Republic': ['Irak', '#c0703a', []], 'Republic of Iraq': ['Irak', '#c0703a', []], 'Arab Federation': ['Irak y Jordania', '#c0703a', []], 'Second Syrian Republic': ['Siria', '#5aa777', []], 'Republic of Syria': ['Siria', '#5aa777', []], 'Syrian Arab Republic': ['Siria', '#5aa777', []], 'United Arab Republic': ['República Árabe Unida', '#8aa83a', []],
'Kingdom of Hejaz and Nejd': ['Hiyaz y Nejd', ISLAM, []], 'Third Saudi State': ['Saudíes', '#5f9a4a', []], 'Kingdom of Saudi Arabia': ['Arabia Saudí', ISLAM, []], 'Kingdom of Egypt': ['Egipto', '#8aa83a', []], 'Republic of Egypt': ['Egipto', '#8aa83a', []], 'Arab Republic of Egypt': ['Egipto', '#8aa83a', []], 'State of Israel': ['Israel', '#4c80bd', []], 'Kingdom of Jordan': ['Jordania', '#a07a55', []], 'Lebanon': ['Líbano', '#6f9ac8', []], 'Kingdom of Yemen': '#a0a060', 'Yemen Arab Republic': ['Yemen', '#a0a060', []], 'Republic of Yemen': ['Yemen', '#a0a060', []], 'State of Kuwait': '#c98a8a', 'Italian Africa': '#a0a060' },
towns: ['estambul', 'ankara', 'cairo', 'bagdad', 'teheran', 'damasco', 'beirut', 'meca', 'jerusalen', 'mosul', 'riad', 'salonica', 'alepo'],
moves: [
{ path: [[41.5, 39.5, 1915.4], [39.5, 38, 1915.6], [38.5, 36.5, 1915.8], [40.1, 35.3, 1916.2]], label: 'armenios deportados', color: '#5a1f1f', icon: 'gente', width: 5, flow: true, until: 1926 },
{ path: [[39.8, 21.5, 1916.5], [36.8, 26.5, 1917], [35, 29.6, 1917.5], [36.3, 33.4, 1918.75]], label: 'rebelión árabe', color: VERDE, icon: 'ejercito', until: 1926 },
{ path: [[29, 38.4, 1922.8], [26, 38.6, 1923], [23.5, 39, 1923.3]], label: '1,2 millones a Grecia', color: AZUL, icon: 'gente', width: 5, flow: true, until: 1935 },
{ path: [[23, 41, 1923.1], [26.5, 40.6, 1923.3], [30.5, 40, 1923.6]], label: '400.000 a Turquía', color: '#8a3a18', icon: 'gente', flow: true, until: 1935 }
],
events: [{ year: 1916.4, at: [43.13, 36.34], text: 'reparto secreto de 1916', kind: 'lugar', until: 1922, pulse: 1 }, { year: 1908.4, at: [49.3, 31.98], text: 'primer petróleo, 1908', kind: 'lugar', until: 1914.5, pulse: 2 }, { year: 1923.8, at: [32.85, 39.93], text: 'República, 1923', kind: 'lugar', until: 1932, pulse: 2 }, { year: 1948.4, at: [35.23, 31.78], text: 'Israel y la Nakba, 1948', kind: 'batalla', pulse: 3 }],
key: [['area', '#b0453a', 'otomanos y Turquía'], ['area', '#c98a8a', 'control británico'], ['area', '#6f9ac8', 'control francés'], ['flow', '#5a1f1f', 'deportación o huida']],
sure: 'Las fechas son firmes. El número de armenios muertos se estima en torno al millón, hasta millón y medio; la mayoría de los historiadores lo llama genocidio, y el Gobierno de Turquía lo rechaza. El mapa de 1920 no refleja todas las zonas de los mandatos.',
sources: ['Sykes–Picot Agreement', 'Armenian genocide', 'Arab Revolt', 'Population exchange between Greece and Turkey', 'Mandate for Palestine'],
beats: [
{ from: 1830, to: 1913, seconds: 12, box: [14, 13, 64, 47], text: 'El imperio multirreligioso choca con la idea europea de una nación por Estado. Griegos, serbios y búlgaros se separan. Rusos, británicos y franceses se cobran trozos.' },
{ from: 1914, to: 1919, seconds: 14, box: [25, 19, 58, 43], text: 'En la guerra, el Gobierno otomano deporta y mata a los armenios. Los británicos prometen un reino a los árabes mientras pactan en secreto con Francia repartirse la zona.' },
{ from: 1920, to: 1932, seconds: 13, text: 'Irak, Siria, Líbano y Jordania nacen en despachos de Londres y París. Los kurdos quedan repartidos en cuatro países. Turquía cambia el alfabeto árabe por el latino en 1928.' },
{ from: 1935, to: 2020, seconds: 13, box: [22, 12.5, 66, 43], text: 'El petróleo trae riqueza e injerencias. Muchos conflictos de hoy, en Palestina, Kurdistán o Irak, vienen de aquellas líneas y de aquellas promesas.' }
] }
] };
})();
