/* China. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var HAN = '#c9502a', ORO = '#d08a2a', ESTEPA = '#7d8b99', MANCHU = '#c79a2b', JAPON = '#8a5fa8', TIBET = '#7d62b0';
var CENTRO = [98, 25, 126, 43], CHINA = [74, 17, 136, 53];
(window.RELATOS = window.RELATOS || {}).china = {
title: 'China', maps: ['asia', 'china'], rivers: ['Huang', 'Chang Jiang', 'Yangtze', 'Xi', 'Wei', 'Han', 'Mekong', 'Amur', 'Indus', 'Ganges', 'Brahmaputra', 'Tarim', 'Songhua', 'Liao', 'Xiang', 'Gan', 'Amu Darya', 'Syr Darya', 'Tigris', 'Euphrates', 'Salween', 'Irrawaddy', 'Hongshui', 'Jinsha', 'Tongtian'],
lead: 'Se rompió y se volvió a unir muchas veces. Ocho mapas para entender qué la mantuvo entera, y por qué un país tan grande lee los mismos signos.',
towns: [
[114.3, 36.1, [[-1250, 'Yin (Anyang)', 5], [-1040, '', 0]], 'anyang'], [108.75, 34.15, [[-1050, 'Haojing', 4], [-771, '', 0]], 'hao'], [112.45, 34.62, [[-1036, 'Luoyang', 4], [1000, 'Luoyang', 2]], 'luoyang'], [116.99, 35.6, [[-1040, 'Qufu', 2]], 'qufu'], [104.4, 31, [[-1300, 'Sanxingdui', 3], [-1050, '', 0]], 'sanx'],
[108.71, 34.33, [[-350, 'Xianyang', 4], [-205, '', 0]], 'xianyang'], [108.94, 34.2, [[-200, "Chang'an", 5], [905, 'Xian', 3]], 'xian'], [112.2, 30.4, [[-680, 'Ying', 3], [-278, '', 0]], 'ying'], [118.3, 36.85, [[-850, 'Linzi', 4], [-200, '', 0]], 'linzi'], [114.5, 36.6, [[-386, 'Handan', 3], [-200, '', 0]], 'handan'],
[94.66, 40.14, [[-110, 'Dunhuang', 3]], 'dunhuang'], [76, 39.47, [[-100, 'Kasgar', 3]], 'kasgar'], [66.97, 39.65, [[-300, 'Samarcanda', 4]], 'samarcanda'], [44.58, 33.1, [[-100, 'Ctesifonte', 4], [650, '', 0]], 'ctesi'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'],
[113.26, 23.13, [[-200, 'Cantón', 3], [700, 'Cantón', 4]], 'canton'], [118.78, 32.06, [[230, 'Nankín', 4]], 'nankin'], [120.16, 30.25, [[610, 'Hangzhou', 3], [1130, 'Hangzhou', 5], [1400, 'Hangzhou', 3]], 'hangzhou'], [114.3, 34.8, [[907, 'Kaifeng', 5], [1140, 'Kaifeng', 2]], 'kaifeng'], [118.6, 24.9, [[900, 'Quanzhou', 4], [1450, 'Quanzhou', 2]], 'quanzhou'], [104.07, 30.66, [[-311, 'Chengdu', 3]], 'chengdu'],
[116.4, 39.9, [[1267, 'Pekín', 5]], 'pekin'], [102.8, 47.2, [[1235, 'Karakórum', 3], [1388, '', 0]], 'karakorum'], [91.1, 29.65, [[640, 'Lhasa', 3]], 'lhasa'], [75.78, 11.25, [[1100, 'Calicut', 3]], 'calicut'], [102.25, 2.19, [[1402, 'Malaca', 3]], 'malaca'], [56.45, 27.1, [[1300, 'Ormuz', 3], [1622, '', 0]], 'ormuz'], [45.34, 2.04, [[1000, 'Mogadiscio', 3]], 'mogadiscio'], [87.6, 43.8, [[1763, 'Ürümqi', 3]], 'urumqi'],
[121.47, 31.23, [[1843, 'Shanghái', 4], [1920, 'Shanghái', 5]], 'shanghai'], [114.17, 22.32, [[1842, 'Hong Kong', 4]], 'hongkong'], [114.3, 30.58, [[1400, 'Wuhan', 3]], 'wuhan'], [123.43, 41.8, [[1625, 'Shenyang', 4]], 'shenyang'], [121.55, 25.05, [[1885, 'Taipéi', 3]], 'taipei'], [109.49, 36.6, [[1936, "Yan'an", 3]], 'yanan'], [114.06, 22.55, [[1980, 'Shenzhen', 4]], 'shenzhen'], [106.55, 29.56, [[1890, 'Chongqing', 3]], 'chongqing'], [126.6, 45.75, [[1898, 'Harbin', 3]], 'harbin']
],
fields: { lenguas: {
span: 180, box: [79, 17, 135, 53.5], reach: 6, fade: 2,
kinds: { chi: ['chino', '#c9502a', [[112.5, 35, -900], [113, 28, 900], [122.5, 45.5, 1850]]], tai: ['lenguas tai\ny kam', '#3f8f8a', [[111, 23, -1200, 700], [107.6, 23.4, 700]]], hmo: ['hmong y mien', '#5d9a4a', [[112, 28, -1200, 600], [108.8, 26.6, 600]]], aus: ['lenguas\naustroasiáticas', '#b89a3a', [[105.8, 19.6]]], tib: ['lenguas\ntibetobirmanas', '#7d62b0', [[91, 31.5], [101.2, 26.6, -1200, 1500]]], mon: ['mongol y\notras de la estepa', '#7d8b99', [[107, 46.5]]], tun: ['tungús\ny manchú', '#5f7fb0', [[127.5, 47.5, -1200, 1880]]], tur: ['lenguas túrquicas', '#4fa39a', [[84.5, 42.5, 800]]], ind: ['tocario\ne iranio', '#b07a9a', [[84.5, 41, -1200, 750]]], fml: ['lenguas de Formosa', '#d3a021', [[121, 23.7, -1200, 1700]]], cor: ['coreano', '#b0688a', [[127.5, 37.5, -500]]] },
places: [
[110, 34.8, [[-1200, 'chi']]], [114, 36, [[-1200, 'chi']]], [116.5, 39.5, [[-1200, 'mon'], [-800, 'chi']]], [118, 36, [[-1200, 'tun'], [-900, 'chi']]], [113, 33, [[-1200, 'chi']]], [106, 35, [[-1200, 'tib'], [-700, 'chi']]], [112, 38.5, [[-1200, 'mon'], [-600, 'chi']]], [117.5, 33, [[-1200, 'tun'], [-700, 'chi']]], [120.5, 41.5, [[-1200, 'mon'], [-280, 'chi']]], [123, 41.5, [[-1200, 'tun'], [-250, 'chi']]],
[112, 30.5, [[-1200, 'hmo'], [-600, 'chi']]], [104.5, 30.8, [[-1200, 'tib'], [-280, 'chi']]], [107, 30, [[-1200, 'tib'], [-150, 'chi']]], [119.5, 31, [[-1200, 'tai'], [-250, 'chi']]], [116, 29.5, [[-1200, 'hmo'], [-100, 'chi']]], [112.5, 27.5, [[-1200, 'hmo'], [250, 'chi']]], [115.5, 26.5, [[-1200, 'hmo'], [450, 'chi']]], [120, 28.5, [[-1200, 'tai'], [200, 'chi']]], [118, 26, [[-1200, 'tai'], [600, 'chi']]], [113.3, 23.3, [[-1200, 'tai'], [650, 'chi']]], [116, 23.8, [[-1200, 'tai'], [800, 'chi']]], [110.8, 21.8, [[-1200, 'tai'], [1100, 'chi']]], [110.5, 25, [[-1200, 'tai'], [1100, 'chi']]], [107.5, 23.4, [[-1200, 'tai']]], [109.5, 19.3, [[-1200, 'tai']]], [109, 26.5, [[-1200, 'hmo']]], [106.7, 26.8, [[-1200, 'hmo'], [1650, 'chi']]], [102.7, 25, [[-1200, 'tib'], [1500, 'chi']]], [100, 26.5, [[-1200, 'tib']]], [104, 27.5, [[-1200, 'tib'], [1750, 'chi']]], [101, 22.3, [[-1200, 'aus'], [1000, 'tai']]], [104.5, 21.5, [[-1200, 'tai']]], [105.8, 20, [[-1200, 'aus']]], [102, 19, [[-1200, 'aus'], [1200, 'tai']]], [97, 21.5, [[-1200, 'aus'], [800, 'tib']]],
[103.5, 36, [[-1200, 'tib'], [-100, 'chi']]], [99, 38.8, [[-1200, 'ind'], [-100, 'chi']]], [95, 40.2, [[-1200, 'ind'], [-90, 'chi']]], [99, 35, [[-1200, 'tib']]], [92, 31, [[-1200, 'tib']]], [85, 31, [[-1200, 'tib']]], [80.5, 32, [[-1200, 'tib']]], [98, 30, [[-1200, 'tib']]], [92, 35, [[-1200, 'tib']]],
[82, 40.5, [[-1200, 'ind'], [900, 'tur']]], [80, 37.5, [[-1200, 'ind'], [1000, 'tur']]], [88, 42.5, [[-1200, 'ind'], [860, 'tur']]], [88.5, 39.2, [[-1200, 'ind'], [900, 'tur']]], [86, 46, [[-1200, 'ind'], [500, 'tur'], [1300, 'mon'], [1800, 'tur']]], [87.5, 44, [[-1200, 'ind'], [700, 'tur'], [1880, 'chi']]], [80.5, 45, [[-1200, 'ind'], [450, 'tur']]],
[107, 48, [[-1200, 'mon']]], [100, 45, [[-1200, 'mon'], [560, 'tur'], [1000, 'mon']]], [114, 45, [[-1200, 'mon']]], [106, 42.5, [[-1200, 'mon']]], [118, 47, [[-1200, 'mon']]], [111, 41.3, [[-1200, 'mon'], [1850, 'chi']]], [95, 48, [[-1200, 'mon'], [550, 'tur'], [1200, 'mon']]], [120, 50, [[-1200, 'mon']]],
[126, 45, [[-1200, 'tun'], [1880, 'chi']]], [130, 47, [[-1200, 'tun'], [1900, 'chi']]], [125, 49.5, [[-1200, 'tun'], [1920, 'chi']]], [129, 43.5, [[-1200, 'tun'], [1880, 'chi']]], [134, 49, [[-1200, 'tun']]], [127, 52, [[-1200, 'tun']]], [127.5, 37, [[-1200, 'cor']]], [126.5, 40, [[-1200, 'cor']]], [121, 24.2, [[-1200, 'fml'], [1720, 'chi']]], [121.2, 22.9, [[-1200, 'fml']]]
] } },
scenes: [
{ short: 'Huesos que hablan', title: 'Un rey pregunta a sus antepasados', towns: ['anyang', 'hao', 'luoyang', 'qufu', 'sanx'],
polities: { 'Shang Dynasty': ['Shang', '#b5532f', []], 'Zhou Dynasty': ['Zhou', ORO, []] },
moves: [{ path: [[108.75, 34.2, -1050], [111.5, 34.8, -1048], [114.2, 35.5, -1046]], label: 'los Zhou', color: ROJO, icon: 'ejercito', until: -960 }],
events: [{ year: -1250, at: [114.3, 36.1], text: 'huesos con escritura, hacia 1250 a. C.', kind: 'lugar', until: -1060, pulse: 25 }, { year: -1046, at: [114.2, 35.4], text: 'Muye, hacia 1046 a. C.', kind: 'batalla', until: -940, pulse: 15 }],
key: [['area', '#b5532f', 'Shang'], ['area', ORO, 'Zhou'], ['line', ROJO, 'conquista']],
sure: 'Los huesos con escritura son reales y se leen. Las fechas anteriores a 841 a. C. son estimaciones, y los límites de estos reinos también. La dinastía Xia, anterior según la tradición, no se ha podido demostrar.',
sources: ['Shang dynasty', 'Oracle bone script', 'Mandate of Heaven', 'Sanxingdui'],
beats: [
{ from: -1500, to: -1080, seconds: 13, box: CENTRO, text: 'Los reyes Shang queman huesos y leen las grietas para preguntar a sus antepasados si lloverá o si ganarán. Escriben la pregunta al lado. Esos signos son los abuelos directos de los caracteres de hoy.' },
{ from: -1060, to: -780, seconds: 13, text: 'Los Zhou los derrotan y lo explican así: el Cielo retira su mandato al rey que gobierna mal. Esa idea justificará cada cambio de dinastía durante tres mil años.' }
] },

{ short: 'De siete reinos, uno', title: 'La guerra que inventó China', towns: ['luoyang', 'qufu', 'xianyang', 'ying', 'linzi', 'handan', 'canton'],
polities: { 'Zhou Dynasty': ['Zhou', ORO, []], 'Qin': ['Qin', '#3b3330', []], 'Chu': '#3f8f8a', 'Qi': '#7d62b0', 'Yan': '#5f7fb0', 'Zhao': ['Wei', '#7d9a4a', []], 'Wei': ['Zhao', '#d3a021', []], 'Han': '#c9502a', 'Jin': '#b0688a', 'Wu': '#8aa05a', 'Yue': '#a0703a', 'Qin Dynasty': ['Imperio Qin', '#3b3330', []] },
moves: [
{ path: [[117, 35.6, -497], [114.5, 35.5, -494], [114.5, 34, -490], [115.7, 33.3, -488], [117, 35.6, -484]], label: 'Confucio', color: AZUL, icon: 'gente', until: -430 },
{ path: [[108.7, 34.3, -230], [111, 34.9, -229], [114.4, 36.5, -228]], label: '', color: ROJO, icon: 'ejercito', until: -207 },
{ path: [[108.7, 34, -226], [111, 32.5, -225], [113, 30.8, -223.5]], label: 'ejércitos de Qin', color: ROJO, icon: 'ejercito', until: -207 },
{ path: [[114.4, 36.5, -227], [116.4, 39.5, -222.5], [118.2, 37, -221]], label: '', color: ROJO, icon: 'ejercito', until: -207 }
],
roads: [{ path: [[104, 35.4, -218], [106, 36.4, -217.4], [107.5, 38.2, -216.8], [109.5, 39.8, -216.1], [111.8, 41.2, -215.5], [115, 41.5, -214.9], [118.5, 42, -214.2], [122, 42, -213.6], [124.3, 40.7, -213]], color: '#7a3b16' }],
names: [[112, 42.3, 'primera Gran Muralla', -216, -200]],
events: [{ year: -210, at: [109.25, 34.38], text: 'ejército de terracota', kind: 'lugar', until: -200, pulse: 3 }],
key: [['area', '#3b3330', 'Qin'], ['line', AZUL, 'viajes de Confucio'], ['line', ROJO, 'conquista'], ['line', '#7a3b16', 'primera muralla']],
sure: 'El orden y las fechas de las conquistas están bien documentados. Las fronteras de los reinos y el trazado de la primera muralla son aproximados, y he corregido Zhao y Wei, que en los datos están intercambiados. La vida de Confucio se conoce por textos posteriores.',
sources: ['Warring States period', 'Hundred Schools of Thought', 'Confucius', "Qin's wars of unification", 'Qin Shi Huang'],
beats: [
{ from: -560, to: -400, seconds: 13, box: CENTRO, text: 'El reino Zhou se deshace. Confucio va de corte en corte diciendo que se gobierna con ejemplo, familia y ritos. Nadie le contrata. Taoístas y legistas le responden: de la guerra nace la filosofía china.' },
{ from: -390, to: -232, seconds: 11, text: 'Quedan siete reinos con ejércitos enormes. Qin gana ventaja: premia por méritos y no por nacimiento, y castiga con dureza a todos por igual.' },
{ from: -231, to: -210, seconds: 14, text: 'En diez años conquista a los otros seis. Su rey se proclama Primer Emperador y ordena una sola escritura, una moneda y un ancho de eje para los carros. Dura quince años, pero la idea de una sola China se queda.' }
] },

{ short: 'Los Han y la seda', title: 'Un embajador preso abre un camino', towns: ['xian', 'luoyang', 'dunhuang', 'kasgar', 'samarcanda', 'ctesi', 'canton', 'chengdu', 'qufu'],
polities: { 'Han Dynasty': ['Imperio Han', HAN, []], 'Xiongnu': ['Xiongnu', ESTEPA, []], 'Xin Dynasty': ['Xin', HAN, []], 'Yuezhi': ['Yuezhi', '#4fa39a', []], 'Nanyue': '#3f8f8a', 'Gojoseon': '#b0688a', 'Parthian Empire': ['Partos', '#7d62b0', []], 'Kushan Empire': ['Kushán', '#4fa39a', []], 'Southern Xiongnu': ESTEPA, 'Xianbei': ESTEPA, 'Greco-Bactrian Kingdom': ['Grecobactria', '#4c80bd', []] },
moves: [
{ path: [[108.9, 34.3, -138], [103, 37, -137.5], [102, 41, -137], [96, 43.5, -129], [80, 41.5, -128.7], [71, 40.5, -128.5], [67, 36.8, -128], [76, 37.5, -127.5], [95, 38, -126.5], [108.9, 34.3, -125]], label: 'Zhang Qian', color: AZUL, icon: 'gente', until: -80 },
{ path: [[108.9, 34.5, -121], [102, 38.5, -120.5], [97, 40.3, -120]], label: '', color: ROJO, icon: 'ejercito', until: -85 },
{ path: [[111, 38, -119.4], [110, 43, -119.2], [109, 47.5, -119]], label: 'contra los xiongnu', color: ROJO, icon: 'ejercito', until: -85 },
{ path: [[108.9, 34.3, -100], [103.8, 36, -96], [94.7, 40.1, -88], [83, 41.7, -78], [76, 39.5, -70], [67, 39.6, -60], [61.8, 37.6, -52], [51.4, 35.6, -42], [44.6, 33.1, -34]], label: 'seda', color: MORADO, icon: 'plata', flow: true, width: 5, until: 240 }
],
events: [{ year: 105, at: [112.45, 34.62], text: 'papel, hacia el año 105', kind: 'lugar', pulse: 8 }],
key: [['area', HAN, 'Imperio Han'], ['area', ESTEPA, 'xiongnu, nómadas'], ['line', AZUL, 'viaje de Zhang Qian'], ['flow', MORADO, 'ruta de la seda']],
sure: 'El viaje de Zhang Qian y las guerras están en las crónicas de la época. El camino exacto es aproximado, y la ruta de la seda era una red: casi nadie la recorría entera.',
sources: ['Han dynasty', 'Zhang Qian', 'Han–Xiongnu War', 'Silk Road', 'Cai Lun'],
beats: [
{ from: -200, to: -124, seconds: 14, box: [62, 20, 128, 51], text: 'Los nómadas xiongnu cobran tributo en seda a los Han. El emperador envía a Zhang Qian a buscar aliados: lo capturan diez años, escapa, y vuelve sin aliados pero con noticia de países que nadie conocía.' },
{ from: -123, to: -30, seconds: 13, box: [43, 15, 128, 51], text: 'China toma el paso hacia el oeste y empieza a circular la seda. Hacia aquí llegan caballos, uvas y más tarde el budismo.' },
{ from: -20, to: 220, seconds: 13, box: [70, 16, 130, 50], text: 'Los Han hacen de Confucio la doctrina oficial y eligen funcionarios que la hayan estudiado. Por eso los chinos aún se llaman «han», y a sus letras, «caracteres han».' }
] },

{ short: 'El sur se vuelve chino', title: 'Dos mil años bajando hacia el sur', field: 'lenguas', towns: ['luoyang', 'xian', 'nankin', 'canton', 'chengdu', 'hangzhou', 'lhasa', 'pekin', 'urumqi', 'harbin'],
moves: [
{ path: [[112.5, 34.6, 311], [115, 32.5, 314], [118.7, 32, 318]], label: 'huyen al sur', color: NEGRO, icon: 'gente', width: 6, until: 520 },
{ path: [[113.5, 34, 757], [113.5, 30, 775], [114, 27, 800]], label: '', color: NEGRO, icon: 'gente', width: 6, until: 1000 },
{ path: [[114.5, 34.7, 1127], [117.5, 32, 1129], [120.1, 30.3, 1132]], label: 'la corte huye al sur', color: NEGRO, icon: 'gente', width: 6, until: 1330 },
{ path: [[117.5, 37, 1870], [122, 41.2, 1885], [125.8, 45, 1905]], label: 'a Manchuria', color: NEGRO, icon: 'gente', width: 6 }
],
key: [['area', '#c9502a', 'chino, con sus ramas'], ['area', '#3f8f8a', 'lenguas tai'], ['area', '#5d9a4a', 'hmong y mien'], ['line', NEGRO, 'grandes huidas y migraciones']],
sure: 'Las grandes huidas de 311, 755 y 1127 están documentadas. Las lenguas antiguas del sur se deducen de nombres de lugar y de sus descendientes: las fechas del cambio, zona a zona, son mías y aproximadas.',
sources: ['Baiyue', 'Sinicization', 'Varieties of Chinese', 'Southward expansion of the Han dynasty', 'Chuang Guandong'],
beats: [
{ from: -1150, to: 250, seconds: 14, box: [88, 17, 132, 49], text: 'El chino nació en el río Amarillo. En el sur se hablaban lenguas parientes del tailandés, el hmong o el vietnamita. Soldados y colonos bajan valle a valle.' },
{ from: 300, to: 1300, seconds: 14, text: 'Cada vez que los nómadas invaden el norte, millones huyen al sur. Cada ola llega con un chino distinto y se mezcla con el local: por eso hoy el cantonés y el mandarín no se entienden al hablar.' },
{ from: 1400, to: 1950, seconds: 12, box: CHINA, text: 'Lo que los une es la escritura: el mismo signo se lee de otra forma, pero significa lo mismo. Los pueblos que no cambiaron de lengua viven hoy sobre todo en las montañas y en el oeste.' }
] },

{ short: 'Tang y Song', title: 'El mundo entero en una ciudad', towns: ['xian', 'luoyang', 'canton', 'hangzhou', 'kaifeng', 'quanzhou', 'chengdu', 'dunhuang', 'kasgar', 'samarcanda', 'bagdad', 'lhasa', 'nankin'],
polities: { 'Sui Dynasty': ['Sui', '#b0688a', []], 'Tang Dynasty': ['Imperio Tang', HAN, []], 'Tibetan Empire': ['Imperio tibetano', TIBET, []], 'Uyghur Khaganate': ['Uigures', ESTEPA, []], 'Eastern Göktürks': ['Turcos orientales', ESTEPA, []], 'Western Göktürks': ['Turcos occidentales', '#4fa39a', []], 'Unified Silla': ['Silla', '#5f7fb0', []], 'Balhae': '#5a9a8a', 'Nanzhao': '#7d9a4a', 'Abbasid Caliphate': ['Califato', '#2f8a5b', []], 'Northern Song': ['Song', HAN, []], 'Southern Song': ['Song del Sur', HAN, []], 'Liao Dynasty': ['Liao (kitán)', ESTEPA, []], 'Great Jin': ['Jin (yurchen)', '#5f7fb0', []], 'Western Xia': ['Xia (tangut)', '#4fa39a', []], 'Kingdom of Dali': '#7d9a4a', 'Goryeo': ['Goryeo', '#8a9aaa', []], 'Đại Việt': '#d3a021' },
roads: [{ path: [[120.2, 30.3, 605], [120.6, 31.3, 606], [119.4, 32.3, 607], [117, 33.8, 608], [113.6, 34.8, 609], [115.5, 36.8, 610], [117, 39, 611], [116.4, 39.8, 612]], color: '#1f5fa8' }],
names: [[118.4, 34.9, 'Gran Canal', 625, 755]],
moves: [
{ path: [[66.9, 39.7, 700], [76, 39.6, 712], [94.6, 40.2, 730], [108.8, 34.4, 742]], label: 'sogdianos', color: AZUL, icon: 'gente', flow: true, until: 800 },
{ path: [[116.3, 39.7, 755.95], [114.5, 36, 756], [112.5, 34.7, 756.05], [109, 34.3, 756.55]], label: 'An Lushan', color: ROJO, icon: 'ejercito', until: 800 },
{ path: [[113.4, 23, 800], [110.5, 15, 806], [105, 5, 815], [96, 6, 825], [80, 6, 835], [62, 20, 845], [50, 29, 855]], label: 'porcelana', color: MORADO, icon: 'barco', flow: true, width: 4, until: 1270 },
{ path: [[125, 44.5, 1125], [118, 40, 1126], [114.4, 34.9, 1127]], label: 'yurchen', color: ROJO, icon: 'ejercito', until: 1165 }
],
events: [{ year: 751.5, at: [72.2, 42.5], text: 'Talas, 751', kind: 'batalla', until: 790, pulse: 8 }, { year: 868, at: [94.66, 40.14], text: 'libro impreso, 868', kind: 'lugar', until: 1050, pulse: 20 }, { year: 1024, at: [104.07, 30.66], text: 'papel moneda oficial, 1024', kind: 'lugar', pulse: 15 }],
key: [['area', HAN, 'Tang y Song'], ['area', ESTEPA, 'estados de la estepa'], ['flow', AZUL, 'mercaderes de Asia Central'], ['flow', MORADO, 'porcelana por mar']],
sure: 'Tras la rebelión de An Lushan el censo baja de 53 a 17 millones, pero gran parte de esa caída es que el Estado dejó de poder contar. Nadie sabe cuántos murieron. Las rutas son aproximadas.',
sources: ['Tang dynasty', 'An Lushan rebellion', 'Economy of the Song dynasty', 'Diamond Sutra', 'Imperial examination', 'Jiaozi (currency)'],
beats: [
{ from: 625, to: 752, seconds: 13, box: [58, 16, 133, 50], text: "Chang'an tiene cerca de un millón de vecinos: persas, turcos, japoneses, judíos, cristianos, musulmanes. Es la época de los grandes poetas, Li Bai y Du Fu, que aún se aprenden de memoria en la escuela." },
{ from: 754, to: 880, seconds: 13, text: 'Un general de origen centroasiático se rebela y todo se hunde en meses. China desconfía desde entonces de los extranjeros y pierde el oeste. El comercio se pasa al mar.' },
{ from: 960, to: 1120, seconds: 12, box: [92, 17, 134, 50], text: 'Los Song mandan con exámenes, no con espadas: quien aprueba, gobierna. Imprenta, pólvora, brújula y billetes de papel salen de aquí, y viven quizá cien millones de personas.' },
{ from: 1121, to: 1230, seconds: 11, text: 'Pierden el norte ante los yurchen y siguen más ricos que antes en el sur, ya el centro de la economía. Hasta hoy.' }
] },

{ short: 'Mongoles, Ming y manchúes', title: 'Conquistada dos veces, y cada vez más grande', towns: ['pekin', 'hangzhou', 'nankin', 'karakorum', 'canton', 'quanzhou', 'lhasa', 'calicut', 'malaca', 'ormuz', 'mogadiscio', 'urumqi', 'shenyang', 'kasgar', 'chengdu'],
polities: { 'Mongol Empire': ['Imperio mongol', ESTEPA, []], 'Yuan Dynasty': ['Yuan (mongoles)', ESTEPA, []], 'Southern Song': ['Song del Sur', HAN, []], 'Great Jin': ['Jin', '#5f7fb0', []], 'Ming Dynasty': ['Imperio Ming', HAN, []], 'Northern Yuan': ['Mongoles', ESTEPA, []], 'Four Oirats': ['Oirates', '#8a9aaa', []], 'Tibet': ['Tíbet', TIBET, []], 'Joseon': ['Joseon', '#8a9aaa', []], 'Later Jin Dynasty': ['Manchúes', MANCHU, []], 'Qing Dynasty': ['Imperio Qing (manchú)', MANCHU, []], 'Dzungar Khanate': ['Zúngaros', '#4fa39a', []], 'Khoshut Khanate': '#8a9aaa', 'Khalkha Mongols': ['Mongoles jalja', ESTEPA, []], 'Southern Ming': ['Ming del Sur', HAN, []] },
moves: [
{ path: [[106, 47, 1211], [113, 42, 1212], [116.3, 40, 1215], [114.4, 34.8, 1233]], label: 'mongoles', color: '#40505e', icon: 'ejercito', until: 1300 },
{ path: [[112.1, 32, 1273], [114.3, 30.5, 1274.8], [120, 30.5, 1276], [113.2, 22.3, 1279.2]], label: 'Kublai', color: '#40505e', icon: 'ejercito', until: 1310 },
{ path: [[119, 31.9, 1417.5], [119.5, 25.8, 1417.9], [109.5, 13.5, 1418.1], [105, 2, 1418.3], [101, 3.2, 1418.4], [95, 6, 1418.5], [80, 5.6, 1418.7], [75.6, 11.1, 1418.8], [57, 26, 1418.95], [59.5, 21, 1419], [51, 11, 1419.1], [45.6, 2.1, 1419.2]], label: 'flota de Zheng He', color: MORADO, icon: 'barco', width: 5, until: 1450 },
{ path: [[123.4, 41.8, 1644.2], [119.8, 40, 1644.4], [116.4, 39.9, 1644.45], [118.7, 32.1, 1645.4], [113.3, 23.2, 1650.8]], label: 'manchúes', color: '#7a5200', icon: 'ejercito', until: 1690 },
{ path: [[116, 40.5, 1755], [105, 41, 1755.3], [90, 44, 1755.6], [82, 44, 1757], [76.3, 39.6, 1759]], label: 'al oeste', color: '#7a5200', icon: 'ejercito', until: 1790 }
],
key: [['area', ESTEPA, 'mongoles'], ['area', HAN, 'Ming, chinos'], ['area', MANCHU, 'Qing, manchúes'], ['line', MORADO, 'quinta expedición de Zheng He']],
sure: 'Las conquistas están bien fechadas. La ruta de Zheng He es la de su quinto viaje, dibujada a grandes rasgos. El imperio Qing no gobernaba igual en todas partes: Mongolia, el Tíbet y el oeste conservaban sus propias autoridades.',
sources: ['Yuan dynasty', 'Ming treasure voyages', 'Transition from Ming to Qing', 'Ten Great Campaigns', 'Queue (hairstyle)'],
beats: [
{ from: 1208, to: 1366, seconds: 13, box: [74, 16, 134, 53], text: 'Los nietos de Gengis Kan toman toda China. Por primera vez la capital es Pekín, cerca de la estepa. Marco Polo cuenta haberla visto y en Europa no le creen.' },
{ from: 1380, to: 1440, seconds: 14, box: [43, -5, 128, 45], text: 'Con los Ming, un almirante musulmán, Zheng He, llega hasta África con cientos de barcos, ochenta años antes que Vasco da Gama. Después la corte los deja pudrir: el peligro venía por tierra, y se gastó en la Muralla.' },
{ from: 1615, to: 1690, seconds: 12, box: CHINA, text: 'Los manchúes, un pueblo del noreste, aprovechan una rebelión y entran en Pekín. Obligan a los hombres a llevar su trenza, bajo pena de muerte.' },
{ from: 1691, to: 1795, seconds: 13, text: 'Someten Mongolia, el Tíbet y Xinjiang y duplican el imperio. Las fronteras de la China actual, y sus conflictos con tibetanos y uigures, vienen de estos emperadores que no eran chinos han.' }
] },

{ short: 'Cien años de derrotas', title: 'El siglo de la humillación', towns: ['pekin', 'canton', 'hongkong', 'shanghai', 'nankin', 'wuhan', 'shenyang', 'taipei', 'chongqing', 'yanan', 'xian', 'harbin', 'lhasa', 'urumqi'],
polities: { 'Qing Dynasty': ['Imperio Qing', MANCHU, []], 'Taiping Heavenly Kingdom': ['Taiping', HAN, []], 'Panthay Rebellion': '#2f8a5b', 'Empire of Japan': ['Japón', JAPON, [[126, 44, 1932, 1946]]], 'Republic of China': ['República de China', '#5f7fb0', []], 'Kuomintang': ['Kuomintang', '#5f7fb0', []], 'Communist Party of China': ['Comunistas', ROJO, []], 'Russian Empire': ['Rusia', '#8a9aaa', []], 'Tibet': ['Tíbet', TIBET, []], "Mongolian People's Republic": ['Mongolia', ESTEPA, []], 'Great Mongol State': ['Mongolia', ESTEPA, []], 'British Raj': ['Raj británico', '#c97f8a', []], 'French Indochina': ['Indochina francesa', '#4c80bd', []], 'Joseon': ['Joseon', '#8a9aaa', []] },
moves: [
{ path: [[88, 21, 1830], [97, 7, 1832], [104, 2, 1834], [110, 12, 1836], [113.6, 22, 1838]], label: 'opio', color: MORADO, icon: 'barco', flow: true, width: 5, until: 1865 },
{ path: [[113.6, 22, 1840.5], [121.5, 30, 1840.6], [121.6, 31.4, 1842.4], [119.5, 32.2, 1842.6]], label: 'flota británica', color: AZUL, icon: 'barco', until: 1852 },
{ path: [[110.1, 23.4, 1851], [111.5, 26, 1852.4], [113, 28.2, 1852.7], [114.3, 30.6, 1853], [118.7, 32, 1853.2]], label: 'los Taiping', color: ROJO, icon: 'ejercito', until: 1866 },
{ path: [[126, 38, 1894.7], [122, 40.5, 1894.9], [122, 37.4, 1895.1]], label: 'Japón, 1894', color: '#5a2f7a', icon: 'ejercito', until: 1902 },
{ path: [[116.3, 39.8, 1937.5], [114.4, 36, 1937.8], [114.5, 34.5, 1938.4]], label: '', color: '#5a2f7a', icon: 'ejercito', until: 1945.7 },
{ path: [[121.5, 31.2, 1937.7], [118.8, 32, 1937.95], [114.4, 30.6, 1938.8]], label: 'invasión japonesa', color: '#5a2f7a', icon: 'ejercito', until: 1945.7 },
{ path: [[115.5, 26, 1934.8], [110.8, 25.8, 1934.92], [107, 27.6, 1935.05], [102.5, 26, 1935.35], [102.2, 29.9, 1935.42], [102.8, 33.6, 1935.65], [108, 36.8, 1935.8]], label: 'Larga Marcha', color: ROJO, icon: 'gente', until: 1944 }
],
events: [{ year: 1853.2, at: [118.78, 32.06], text: 'capital de los Taiping, 1853', kind: 'lugar', until: 1865, pulse: 3 }, { year: 1911.8, at: [114.3, 30.58], text: 'revolución, 1911', kind: 'batalla', until: 1922, pulse: 3 }, { year: 1937.95, at: [118.78, 32.06], text: 'matanza de Nankín, 1937', kind: 'batalla', until: 1947, pulse: 1 }],
key: [['area', MANCHU, 'Imperio Qing'], ['area', HAN, 'Taiping'], ['area', JAPON, 'Japón'], ['flow', MORADO, 'opio desde la India']],
sure: 'Las fechas y tratados son seguros. Los muertos de la guerra Taiping se estiman en 20 o 30 millones, sobre todo por hambre y peste. En los años de los señores de la guerra y de la invasión, el mapa simplifica mucho quién mandaba en cada sitio.',
sources: ['First Opium War', 'Taiping Rebellion', 'Century of humiliation', 'Nanjing Massacre', 'Long March', '1911 Revolution'],
beats: [
{ from: 1828, to: 1848, seconds: 12, box: [86, 0, 128, 43], text: 'Gran Bretaña compra té y paga con opio cultivado en la India. China lo prohíbe, los británicos la bombardean y se quedan Hong Kong.' },
{ from: 1850, to: 1863.8, seconds: 13, box: [96, 18, 132, 45], text: 'Un maestro que suspendió los exámenes se cree hermano menor de Jesús y levanta a los campesinos. Es una de las guerras más mortales de la historia: 20 millones de muertos o más.' },
{ from: 1885, to: 1925, seconds: 12, box: CHINA, text: 'Japón, que se había modernizado, derrota a China y se queda Taiwán. En 1911 cae el último emperador, tras más de dos mil años de imperios, y los generales se reparten el país.' },
{ from: 1929, to: 1945.8, seconds: 14, text: 'Japón ocupa Manchuria y luego la costa, con millones de muertos. Los comunistas de Mao, casi destruidos, sobreviven a una huida de un año a pie y salen de la guerra más fuertes que nadie.' }
] },

{ short: 'De Mao a hoy', title: 'La China de hoy', towns: ['pekin', 'shanghai', 'hongkong', 'shenzhen', 'taipei', 'lhasa', 'urumqi', 'canton', 'chongqing', 'wuhan', 'xian', 'harbin', 'nankin', 'chengdu'],
polities: { "People's Republic of China": ['China', HAN, []], 'Communist Party of China': ['Comunistas', HAN, []], 'Republic of China': ['República de China', '#5f7fb0', [[121, 23.7, 1950]]], 'Tibet': ['Tíbet', TIBET, []], "Mongolian People's Republic": ['Mongolia', ESTEPA, []], 'Mongolia': ['Mongolia', ESTEPA, []], 'British Colonial Empire': ['', '#c97f8a', []], "Democratic People's Republic of Korea": '#8a9aaa', 'Republic of Korea': '#a0aab4' },
areas: [{ label: 'hambre más mortal', color: '#3b3330', grow: 1, names: [[104, 28.4, 1959, 1962.3], [117, 34.4, 1959, 1962.3]], at: [[117, 32, 230, 1959, 1962], [104.5, 30.3, 330, 1959, 1962], [107, 27, 250, 1959, 1962], [112, 27.8, 200, 1959, 1962], [114, 33.8, 180, 1959, 1962], [104, 35.5, 220, 1959, 1962]] }],
moves: [
{ path: [[118.8, 32, 1949.1], [121.4, 31, 1949.5], [121.2, 25.3, 1949.95]], label: 'dos millones huyen a Taiwán', color: '#2f5a8a', icon: 'barco', until: 1956 },
{ path: [[104.5, 30.5, 1984], [109, 26.5, 1992], [113.7, 23, 2000]], label: '', color: OCRE, icon: 'gente', flow: true, width: 6 },
{ path: [[113, 33.5, 1986], [117, 32.5, 1994], [121, 31.4, 2002]], label: 'del campo a la fábrica', color: OCRE, icon: 'gente', flow: true, width: 6 },
{ path: [[102.5, 25, 1986], [108, 23.5, 1994], [113, 22.9, 2002]], label: '', color: OCRE, icon: 'gente', flow: true, width: 5 }
],
events: [{ year: 1950.8, at: [97.2, 31.1], text: 'entrada en el Tíbet, 1950', kind: 'batalla', until: 1957, pulse: 2 }, { year: 1989.4, at: [116.4, 39.9], text: 'Tiananmén, 1989', kind: 'batalla', until: 2000, pulse: 2 }],
key: [['area', HAN, 'República Popular China'], ['area', '#5f7fb0', 'Taiwán'], ['flow', OCRE, 'migración interior']],
sure: 'Los muertos del hambre de 1959 a 1961 se estiman entre 15 y 46 millones; las provincias señaladas son las más castigadas. Taiwán se gobierna sola desde 1949 y China la reclama: el mapa muestra quién manda de hecho.',
sources: ['Great Chinese Famine', 'Cultural Revolution', 'Reform and opening up', 'Internal migration in China', 'Political status of Taiwan', '1989 Tiananmen Square protests and massacre'],
beats: [
{ from: 1948.5, to: 1957, seconds: 12, box: CHINA, text: 'Mao gana la guerra civil. Los vencidos se van a Taiwán, y por eso hay hoy dos gobiernos que hablan chino. El ejército entra en el Tíbet.' },
{ from: 1958, to: 1977, seconds: 14, box: [94, 18, 130, 45], text: 'Mao ordena fundir acero en los pueblos y entregar el grano. Es la mayor hambruna de la historia. Después lanza a los jóvenes contra «lo viejo»: templos, libros y maestros, Confucio incluido.' },
{ from: 1978, to: 2015, seconds: 13, text: 'Se abre el mercado, pero no la política. Cientos de millones de campesinos van a las fábricas de la costa: la mayor migración de la historia, y casi todo lo que compramos pasa por ahí.' },
{ from: 2016, to: 2023, seconds: 12, box: CHINA, text: 'Lo que queda: unos caracteres de más de tres mil años, un examen de entrada a la universidad que paraliza el país, y un Estado que se presenta como el fin de los cien años de derrotas.' }
] }
] };
})();
