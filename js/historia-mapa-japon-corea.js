/* Japan and Korea. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var JAPON = '#c2503f', COREA = '#4c80bd', CHINA = '#d08a2a', NORTE = '#7d8b99';
var MAR = [123, 29.5, 143, 42.5], ISLAS = [122.5, 28.5, 147.5, 46.3];
(window.RELATOS = window.RELATOS || {})['japon-corea'] = {
title: 'Japón y Corea', maps: ['asia', 'japon'], rivers: ['Huang', 'Chang Jiang', 'Yangtze', 'Yalu', 'Han', 'Amur', 'Liao', 'Songhua', 'Shinano', 'Tone', 'Ishikari', 'Naktong', 'Mekong'],
lead: 'Dos vecinos que han compartido casi todo, y que casi nunca se lo han perdonado. Siete mapas, de los campos de arroz a la frontera más vigilada del mundo.',
towns: [
[130.4, 33.3, [[-800, 'Yoshinogari', 2], [300, '', 0]], 'yoshi'], [130.4, 33.59, [[640, 'Hakata', 3]], 'hakata'], [135.8, 34.5, [[540, 'Asuka', 3], [710, 'Nara', 4], [900, 'Nara', 2]], 'nara'], [135.75, 35.02, [[794, 'Kioto', 5]], 'kioto'], [139.55, 35.32, [[1185, 'Kamakura', 4], [1450, 'Kamakura', 1]], 'kamakura'], [141.1, 39, [[1100, 'Hiraizumi', 3], [1190, '', 0]], 'hiraizumi'], [135.5, 34.67, [[1583, 'Osaka', 4]], 'osaka'], [139.7, 35.68, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [129.87, 32.75, [[1571, 'Nagasaki', 3]], 'nagasaki'], [132.46, 34.39, [[1589, 'Hiroshima', 3]], 'hiroshima'], [141.35, 43.06, [[1869, 'Sapporo', 3]], 'sapporo'], [127.68, 26.21, [[1429, 'Shuri', 2], [1879, 'Naha', 2]], 'naha'],
[129.22, 35.85, [[-57, 'Gyeongju', 3], [668, 'Gyeongju', 4], [940, 'Gyeongju', 1]], 'gyeongju'], [125.75, 39.02, [[-190, 'Pionyang', 3]], 'pionyang'], [126.9, 36.28, [[538, 'Sabi', 3], [661, '', 0]], 'sabi'], [126.55, 37.97, [[919, 'Kaesong', 4], [1395, 'Kaesong', 2]], 'kaesong'], [127, 37.56, [[1394, 'Hanyang (Seúl)', 5], [1910, 'Seúl', 5]], 'seul'], [129.04, 35.12, [[1450, 'Busan', 3]], 'busan'], [126.18, 41.13, [[3, 'Gungnae', 2], [427, '', 0]], 'gungnae'],
[116.4, 39.9, [[1267, 'Pekín', 4]], 'pekin'], [118.78, 32.06, [[230, 'Nankín', 3]], 'nankin'], [121.47, 31.23, [[1843, 'Shanghái', 4]], 'shanghai'], [103.85, 1.29, [[1819, 'Singapur', 3]], 'singapur'], [120.98, 14.6, [[1571, 'Manila', 3]], 'manila'], [108.94, 34.27, [[-200, "Chang'an", 5], [907, '', 0]], 'changan'], [123.43, 41.8, [[1625, 'Shenyang', 3]], 'shenyang']
],
fields: { lenguas: {
span: 160, box: [122.5, 24, 148, 47], reach: 4.5, fade: 1.5,
kinds: { jom: ['pueblos jomon', '#8aa05a', [[138, 36.8, -2000, 0], [132.6, 34.6, -2000, -600]]], ain: ['ainu y emishi', '#4f8f5b', [[142.9, 43.4, 100], [140.6, 39.4, 200, 850]]], jap: ['japonés', '#c2503f', [[127.6, 36, -1500, -300], [131.2, 32.6, -500], [136.5, 35.6, 200]]], ryu: ['lenguas\nryukyuenses', '#d08a2a', [[128.3, 27, 1050]]], cor: ['coreano', '#4c80bd', [[126.8, 38.4, -300]]], tun: ['tungús', '#7d8b99', [[128.5, 43.5]]] },
places: [
[127, 36, [[-1400, 'jap'], [-250, 'cor']]], [128.7, 35.6, [[-1400, 'jap'], [50, 'cor']]], [126.5, 34.8, [[-1400, 'jap'], [250, 'cor']]], [127.5, 37.8, [[-1400, 'jap'], [-450, 'cor']]], [126, 39.3, [[-1400, 'cor']]], [127, 41, [[-1400, 'cor']]], [129, 43, [[-1400, 'tun']]], [132, 45, [[-1400, 'tun']]], [125, 44, [[-1400, 'tun']]], [124, 41, [[-1400, 'cor']]], [135.5, 46, [[-1400, 'tun']]], [126.6, 33.4, [[-1400, 'jap'], [700, 'cor']]],
[130.5, 33.3, [[-1400, 'jom'], [-850, 'jap']]], [130.8, 31.7, [[-1400, 'jom'], [-450, 'jap']]], [132, 34.6, [[-1400, 'jom'], [-550, 'jap']]], [133.5, 33.7, [[-1400, 'jom'], [-480, 'jap']]], [135.5, 34.8, [[-1400, 'jom'], [-450, 'jap']]], [137, 35.6, [[-1400, 'jom'], [-250, 'jap']]], [139.5, 35.8, [[-1400, 'jom'], [-80, 'jap']]], [138.8, 37.4, [[-1400, 'jom'], [350, 'jap']]], [140.5, 37.6, [[-1400, 'jom'], [450, 'jap']]], [140.8, 38.9, [[-1400, 'jom'], [150, 'ain'], [820, 'jap']]], [140.8, 40.6, [[-1400, 'jom'], [150, 'ain'], [1150, 'jap']]],
[140.6, 42, [[-1400, 'jom'], [100, 'ain'], [1600, 'jap']]], [142.5, 43.4, [[-1400, 'jom'], [100, 'ain'], [1890, 'jap']]], [144.5, 43.5, [[-1400, 'jom'], [100, 'ain'], [1900, 'jap']]], [142.6, 46.6, [[-1400, 'jom'], [100, 'ain'], [1920, 'jap']]], [146.5, 44.5, [[-1400, 'jom'], [100, 'ain'], [1900, 'jap']]], [128, 26.6, [[-1400, 'jom'], [1000, 'ryu']]], [129.5, 28.4, [[-1400, 'jom'], [950, 'ryu']]], [124.2, 24.4, [[-1400, 'jom'], [1050, 'ryu']]]
] } },
scenes: [
{ short: 'El arroz cruza el mar', title: 'De dónde salieron los japoneses', field: 'lenguas', towns: ['yoshi', 'gyeongju', 'pionyang', 'nara', 'kioto', 'tokio', 'sapporo', 'seul', 'naha'],
moves: [
{ path: [[123.5, 40, -1350], [126, 38, -1150], [127, 36, -1000], [128.8, 35.2, -920], [130.3, 33.6, -850]], label: 'arroz', color: OCRE, icon: 'gente', width: 6, rough: true, until: 100 },
{ path: [[130.6, 33.6, -700], [133, 34.4, -560], [135.6, 34.8, -430], [138.5, 35.3, -200], [140, 36, -60]], label: 'yayoi', color: OCRE, icon: 'gente', width: 6, rough: true, until: 500 },
{ path: [[139.5, 36.5, 650], [140.8, 38.3, 750], [141.1, 39.5, 802]], label: 'soldados de la corte', color: ROJO, icon: 'ejercito', until: 1100 },
{ path: [[140.8, 41.2, 1869], [141.3, 43, 1880], [143.5, 43.3, 1895]], label: 'colonos', color: ROJO, icon: 'gente', width: 5 }
],
key: [['area', '#8aa05a', 'jomon, pescadores y cazadores'], ['area', JAPON, 'familia del japonés'], ['area', '#4f8f5b', 'ainu y emishi'], ['line', OCRE, 'migración (aproximada)']],
sure: 'Que el arroz y mucha gente llegaron desde Corea está probado por la arqueología y el ADN. La fecha se discute entre 1000 y 300 a. C. Que en el sur de Corea se hablara un pariente del japonés es una hipótesis seria, no un hecho.',
sources: ['Yayoi period', 'Yayoi people', 'Peninsular Japonic', 'Ainu people', 'Ryukyuan languages'],
beats: [
{ from: -1350, to: -350, seconds: 13, box: MAR, text: 'En las islas vivían los jomon, que hacían cerámica miles de años antes de cultivar. Desde Corea llega gente con arroz, bronce y otra lengua, y se mezcla con ellos.' },
{ from: -300, to: 900, seconds: 13, box: ISLAS, text: 'Avanzan hacia el noreste. En el norte resisten los emishi, y en Hokkaido los ainu, descendientes en gran parte de los jomon.' },
{ from: 1000, to: 1935, seconds: 12, text: 'Hokkaido no fue plenamente japonesa hasta 1869. A los ainu se les prohibieron su lengua y sus costumbres. Japón no los reconoció por ley como pueblo indígena hasta 2019.' }
] },

{ short: 'Tres reinos', title: 'Libros, budas y refugiados', towns: ['gyeongju', 'pionyang', 'sabi', 'nara', 'gungnae', 'hakata', 'kioto', 'kaesong', 'changan', 'nankin'],
polities: { 'Goguryeo': ['Goguryeo', '#5a7fae', []], 'Baekje': ['Baekje', '#7d9a4a', []], 'Silla': ['Silla', '#d3a021', []], 'Unified Silla': ['Silla', '#d3a021', []], 'Kaya confederacy': ['Gaya', '#b07a9a', []], 'Mahan confederacy': ['Mahan', '#7d9a4a', []], 'Jinhan': ['Jinhan', '#d3a021', []], 'Asuka Japan': ['Yamato', JAPON, []], 'Nara Japan': ['Japón', JAPON, []], 'Heian Japan': ['Japón', JAPON, []], 'Balhae': ['Balhae', '#5a7fae', []], 'Tang Dynasty': ['China Tang', CHINA, []], 'Sui Dynasty': ['China Sui', CHINA, []], 'Han Dynasty': ['China Han', CHINA, []], 'Goryeo': ['Goryeo', '#4c80bd', []], 'Northern Song': ['China Song', CHINA, []], 'Liao Dynasty': ['Liao', '#7d8b99', []] },
moves: [
{ path: [[126.8, 36.2, 535], [127.5, 34.3, 540], [130.2, 33.7, 545], [133, 34.2, 549], [135.7, 34.55, 552]], label: 'budismo y escritura', color: MORADO, icon: 'gente', width: 5, flow: true, until: 655 },
{ path: [[121, 37.5, 660.3], [125.8, 36.8, 660.45], [126.8, 36.3, 660.55]], label: 'Tang', color: OCRE, icon: 'barco', until: 690 },
{ path: [[129.2, 35.8, 660.3], [127.3, 36.2, 660.5]], label: 'Silla', color: '#7a5200', icon: 'ejercito', until: 690 },
{ path: [[130.3, 33.7, 662.8], [128, 34.2, 663.3], [126.5, 35.9, 663.7]], label: 'flota japonesa', color: ROJO, icon: 'barco', until: 700 },
{ path: [[126.6, 35.5, 664], [129, 34, 666], [131, 33.9, 668], [135.6, 34.6, 672]], label: 'refugiados de Baekje', color: NEGRO, icon: 'gente', width: 5, until: 740 },
{ path: [[135.5, 34.6, 717.2], [130.2, 33.5, 717.35], [126, 31.5, 717.6], [120, 31.3, 717.75], [113, 34, 717.9], [109, 34.3, 718]], label: 'embajadas a China', color: AZUL, icon: 'barco', until: 830 }
],
events: [{ year: 663.7, at: [126.6, 35.95], text: 'Baekgang, 663', kind: 'batalla', until: 720, pulse: 6 }, { year: 1008, at: [135.75, 35.02], text: 'Murasaki escribe Genji, hacia 1008', kind: 'lugar', pulse: 10 }],
key: [['flow', MORADO, 'ideas desde Corea'], ['line', NEGRO, 'refugiados'], ['line', AZUL, 'embajadas a China']],
sure: 'Las guerras de 660 a 668 están documentadas en crónicas de los tres países. El budismo llegó a Japón en 538 o en 552, según la fuente. Sobre Gaya y su relación con Japón, historiadores coreanos y japoneses siguen sin ponerse de acuerdo.',
sources: ['Three Kingdoms of Korea', 'Battle of Baekgang', 'Buddhism in Japan', 'Kana', 'The Tale of Genji', 'Japanese missions to Tang China'],
beats: [
{ from: 350, to: 640, seconds: 13, box: MAR, text: 'Tres reinos luchan por Corea. Uno de ellos, Baekje, busca aliados en Japón y le envía monjes, maestros, artesanos y los caracteres chinos.' },
{ from: 655, to: 690, seconds: 13, text: 'Silla se une a China y destruye a los otros dos. Los nobles de Baekje huyen a Japón y acaban en su corte. Luego Silla echa a los chinos: Corea queda unida casi entera.' },
{ from: 710, to: 1050, seconds: 13, box: [106, 26, 145, 43], text: 'Japón copia de China las ciudades y las leyes. Pero su lengua no encaja en los caracteres, y crea letras propias. Con ellas escribe una mujer de la corte una de las primeras novelas del mundo.' }
] },

{ short: 'Samuráis y mongoles', title: 'Quien manda no es el emperador', towns: ['kioto', 'kamakura', 'hiraizumi', 'hakata', 'kaesong', 'nara', 'pionyang', 'busan', 'pekin'],
polities: { 'Heian Japan': ['Japón de la corte', JAPON, []], 'Northern Fujiwara': ['Fujiwara del Norte', '#8aa05a', []], 'Kamakura Shogunate': ['Shogunato Kamakura', JAPON, []], 'Ashikaga Shogunate': ['Shogunato Ashikaga', JAPON, []], 'Kenmu Restoration': ['Japón', JAPON, []], 'Goryeo': ['Goryeo', COREA, []], 'Mongol Empire': ['Imperio mongol', NORTE, []], 'Yuan Dynasty': ['Yuan (mongoles)', NORTE, []], 'Great Jin': ['Jin', '#9aa07a', []], 'Liao Dynasty': ['Liao', '#9aa07a', []] },
moves: [
{ path: [[139.5, 35.4, 1183.5], [137, 35.2, 1183.8], [135.6, 34.8, 1184], [133, 34.2, 1185.1], [131, 33.95, 1185.3]], label: 'los Minamoto', color: ROJO, icon: 'ejercito', until: 1215 },
{ path: [[122, 42.5, 1231], [125.7, 39.2, 1231.6], [127, 37.5, 1232.5], [128.5, 36, 1235]], label: 'mongoles', color: '#40505e', icon: 'ejercito', until: 1272 },
{ path: [[128.6, 35.1, 1274.75], [129.3, 34.3, 1274.78], [130.2, 33.7, 1274.85]], label: 'flota de 1274', color: '#40505e', icon: 'barco', until: 1300 },
{ path: [[121.6, 29.9, 1281.4], [125, 31.5, 1281.5], [129.6, 33.3, 1281.6]], label: 'flota de 1281', color: '#40505e', icon: 'barco', until: 1300 }
],
events: [{ year: 1185.3, at: [130.95, 33.96], text: 'Dan-no-ura, 1185', kind: 'batalla', until: 1222, pulse: 8 }, { year: 1281.6, at: [129.7, 33.5], text: 'el tifón, 1281', kind: 'batalla', until: 1310, pulse: 6 }, { year: 1377, at: [127.45, 36.6], text: 'libro con tipos de metal, 1377', kind: 'lugar', pulse: 10 }],
key: [['area', JAPON, 'Japón'], ['area', COREA, 'Goryeo'], ['area', NORTE, 'mongoles'], ['line', ROJO, 'guerra entre clanes']],
sure: 'Batallas y fechas están bien documentadas. El tamaño de las flotas mongolas en las crónicas parece exagerado, y en 1274 no está claro si hubo tormenta. Las rutas son aproximadas.',
sources: ['Genpei War', 'Kamakura shogunate', 'Mongol invasions of Japan', 'Mongol invasions of Korea', 'Jikji'],
beats: [
{ from: 1160, to: 1225, seconds: 13, box: ISLAS, text: 'Las familias guerreras se cansan de servir a la corte. Los Minamoto ganan y mandan desde Kamakura como sogunes. El emperador sigue en Kioto, sagrado y sin poder. Así será durante casi 700 años.' },
{ from: 1228, to: 1290, seconds: 14, box: [115, 26, 144, 46], text: 'Los mongoles someten Corea tras treinta años de guerra y la obligan a construir barcos contra Japón. Dos veces fracasan, y la segunda un tifón hunde la flota. Los japoneses lo llaman «viento divino»: kamikaze.' },
{ from: 1300, to: 1390, seconds: 11, box: MAR, text: 'De este mundo de guerreros y monjes zen salen cosas que hoy llamamos japonesas: el jardín seco, el teatro nō, la ceremonia del té. En Corea se imprime con tipos de metal antes que Gutenberg.' }
] },

{ short: 'Letras y arcabuces', title: 'Un alfabeto, un santo y una invasión', towns: ['seul', 'kioto', 'osaka', 'busan', 'pionyang', 'nagasaki', 'hakata', 'naha', 'pekin', 'gyeongju', 'tokio'],
polities: { 'Joseon': ['Joseon', COREA, []], 'Ashikaga Shogunate': ['Shogunato Ashikaga', JAPON, []], 'Warring States Japan': ['Japón en guerra civil', JAPON, []], 'Tokugawa Shogunate': ['Shogunato Tokugawa', JAPON, []], 'Ming Dynasty': ['China Ming', CHINA, []], 'Ryukyu Kingdom': ['Ryukyu', '#8a5fa8', []] },
moves: [
{ path: [[121, 24.5, 1542.5], [127, 27.5, 1543], [130.9, 30.4, 1543.6]], label: 'portugueses', color: MORADO, icon: 'barco', until: 1575 },
{ path: [[130.6, 31.6, 1549.6], [129.6, 33.3, 1550.7], [131.5, 34.1, 1550.9], [135.7, 35, 1551]], label: 'Francisco Javier', color: AZUL, icon: 'gente', until: 1580 },
{ path: [[129.9, 33.5, 1592.36], [129, 35.1, 1592.39], [127, 37.5, 1592.44], [125.8, 39, 1592.55]], label: 'ejército de Hideyoshi', color: ROJO, icon: 'ejercito', until: 1597 },
{ path: [[122.5, 41, 1592.95], [124.5, 40, 1593], [125.8, 39.1, 1593.05], [127, 37.7, 1593.3]], label: 'ayuda china', color: OCRE, icon: 'ejercito', until: 1597 },
{ path: [[126.5, 34.3, 1592.5], [128.4, 34.8, 1592.62]], label: 'Yi Sun-sin', color: AZUL, icon: 'barco', until: 1599 },
{ path: [[127.8, 35.2, 1597.8], [129.3, 34.2, 1598.2], [130, 33.3, 1598.6]], label: 'alfareros cautivos', color: NEGRO, icon: 'gente', width: 5, until: 1625 }
],
events: [{ year: 1446.7, at: [127, 37.56], text: 'hangul, 1446', kind: 'lugar', until: 1480, pulse: 6 }, { year: 1592.62, at: [128.45, 34.75], text: 'Hansando, 1592', kind: 'batalla', until: 1597, pulse: 0.7 }, { year: 1597.82, at: [126.3, 34.55], text: 'Myeongnyang, 1597', kind: 'batalla', until: 1606, pulse: 0.7 }, { year: 1600.8, at: [136.46, 35.37], text: 'Sekigahara, 1600', kind: 'batalla', until: 1620, pulse: 1 }],
key: [['area', COREA, 'Joseon'], ['area', JAPON, 'Japón'], ['line', ROJO, 'invasión japonesa'], ['line', AZUL, 'flota coreana']],
sure: 'La guerra de 1592 a 1598 está contada con detalle por los tres bandos. No se sabe cuántos murieron, y las cifras van de cientos de miles a más de un millón. En el Japón en guerra civil había decenas de señores que el mapa junta.',
sources: ['Hangul', 'Sejong the Great', 'Sengoku period', 'Tanegashima (gun)', 'Yi Sun-sin', 'Francis Xavier'],
beats: [
{ from: 1435, to: 1475, seconds: 13, box: MAR, text: 'El rey Sejong inventa un alfabeto para que cualquiera pueda leer en una mañana. Los sabios protestan: escribir en chino era su privilegio. Tardó más de cuatro siglos en imponerse, y hoy Corea lo celebra con una fiesta.' },
{ from: 1540, to: 1590, seconds: 13, box: [119, 25, 143, 42], text: 'Japón lleva un siglo de guerra entre señores. Un barco portugués trae arcabuces, y los herreros japoneses los copian en pocos años. Tras ellos llegan los misioneros.' },
{ from: 1591.8, to: 1599, seconds: 15, box: MAR, text: 'Con Japón unido, Hideyoshi quiere conquistar China pasando por Corea. Toma Seúl en tres semanas. El almirante Yi le corta el mar y China interviene. Corea queda arrasada, y sus alfareros, llevados a la fuerza, crean la porcelana japonesa.' }
] },

{ short: 'Un país cerrado', title: 'Doscientos años con una sola puerta', towns: ['tokio', 'kioto', 'osaka', 'nagasaki', 'seul', 'busan', 'naha', 'hiroshima', 'sapporo', 'hakata', 'pionyang'],
polities: { 'Tokugawa Shogunate': ['Shogunato Tokugawa', JAPON, []], 'Joseon': ['Joseon', COREA, []], 'Empire of Japan': ['Imperio del Japón', JAPON, []], 'Qing Dynasty': ['China Qing', CHINA, []] },
roads: [{ path: [[139.7, 35.7, 1601], [138.4, 34.97, 1608], [136.9, 35.15, 1614], [135.8, 35, 1620]], color: '#7a3b16' }, { path: [[139.7, 35.7, 1602], [138.2, 36.2, 1610], [136.9, 35.4, 1617], [135.8, 35, 1623]], color: '#7a3b16' }, { path: [[139.7, 35.7, 1602], [140.4, 37.7, 1610], [140.9, 38.3, 1617], [141, 40, 1623]], color: '#7a3b16' }],
moves: [
{ path: [[126, 28.5, 1641], [128.5, 31.5, 1643], [129.8, 32.7, 1645]], label: 'un barco holandés al año', color: OCRE, icon: 'barco', flow: true, until: 1853 },
{ path: [[128.5, 33.6, 1700], [129, 35, 1705]], label: '', color: OCRE, icon: 'barco', flow: true, until: 1853 },
{ path: [[127.6, 26.4, 1853.4], [133, 30.5, 1853.45], [139, 34, 1853.5], [139.7, 35.25, 1853.52]], label: 'Perry', color: NEGRO, icon: 'barco', width: 5, until: 1862 },
{ path: [[131, 32.6, 1867.9], [132.5, 34.4, 1867.95], [135.7, 34.9, 1868.08], [139.7, 35.7, 1868.35], [140.6, 38.5, 1868.8], [140.8, 41.7, 1869.4]], label: 'ejército del emperador', color: ROJO, icon: 'ejercito', until: 1880 }
],
events: [{ year: 1638.2, at: [130.25, 32.63], text: 'rebelión cristiana, 1638', kind: 'batalla', until: 1672, pulse: 5 }],
key: [['line', '#7a3b16', 'caminos a Edo'], ['flow', OCRE, 'comercio permitido'], ['line', NEGRO, 'barcos de Estados Unidos']],
sure: 'Fechas y caminos están bien documentados. «Cerrado» es una simplificación: también se comerciaba con Corea por Tsushima, con China en Nagasaki, y con Ryukyu y los ainu.',
sources: ['Sakoku', 'Edo period', 'Shimabara Rebellion', 'Sankin-kōtai', 'Perry Expedition', 'Meiji Restoration'],
beats: [
{ from: 1625, to: 1750, seconds: 14, box: [124.5, 28.5, 143.5, 42.5], text: 'Los Tokugawa temen que tras los misioneros vengan soldados. Prohíben el cristianismo y salir del país. Los señores deben vivir un año de cada dos en Edo, y esos viajes crean caminos, posadas y una cultura común.' },
{ from: 1760, to: 1852, seconds: 11, text: 'Dos siglos de paz: samuráis convertidos en oficinistas, teatro kabuki, haikus y grabados para el pueblo. Edo es una de las mayores ciudades del mundo.' },
{ from: 1853, to: 1890, seconds: 14, text: 'Barcos de guerra de Estados Unidos obligan a abrir. Quince años después cae el sogún, y Japón decide copiar a Occidente para no ser colonia: tren, escuela obligatoria, constitución y ejército.' }
] },

{ short: 'El imperio japonés', title: 'De no ser colonia a tener colonias', towns: ['tokio', 'seul', 'shenyang', 'pekin', 'nankin', 'shanghai', 'manila', 'singapur', 'hiroshima', 'nagasaki', 'sapporo'],
polities: { 'Empire of Japan': ['Imperio del Japón', JAPON, [[137.8, 36.3], [125.5, 45, 1933, 1945.6]]], 'Korean Empire': ['Corea', COREA, []], 'Joseon': ['Joseon', COREA, []], 'Qing Dynasty': ['China Qing', CHINA, []], 'Republic of China': ['China', CHINA, []], 'Russian Empire': ['Rusia', NORTE, []], 'Union of Soviet Socialist Republics': ['Unión Soviética', NORTE, []], 'Kuomintang': ['China', CHINA, []] },
moves: [
{ path: [[130.5, 33.8, 1894.55], [126.7, 37.4, 1894.6], [125.7, 39, 1894.7], [121.5, 39.2, 1894.9]], label: 'contra China', color: ROJO, icon: 'ejercito', until: 1900 },
{ path: [[129.8, 33.3, 1904.1], [126.5, 37.3, 1904.15], [124.5, 40.1, 1904.35], [123.4, 41.7, 1905.2]], label: 'contra Rusia', color: ROJO, icon: 'ejercito', until: 1912 },
{ path: [[123.5, 41.6, 1937.5], [116.5, 39.7, 1937.6], [115, 35, 1938.3], [114.4, 30.7, 1938.8]], label: 'guerra en China', color: ROJO, icon: 'ejercito', until: 1945.6 },
{ path: [[121, 22.5, 1941.94], [120.6, 16.5, 1941.97], [121, 14.6, 1942.05], [117, 4, 1942.1], [110.5, -6.5, 1942.2]], label: 'hacia el petróleo', color: ROJO, icon: 'barco', until: 1945.6 },
{ path: [[109.5, 11, 1941.92], [102.3, 6.2, 1941.94], [103.8, 1.4, 1942.12]], label: '', color: ROJO, icon: 'barco', until: 1945.6 },
{ path: [[127, 36.5, 1938], [129.6, 34.7, 1940], [131.5, 33.9, 1942]], label: 'trabajo forzado', color: NEGRO, icon: 'gente', width: 5, until: 1945.6 }
],
events: [{ year: 1905.4, at: [130.2, 34.6], text: 'Tsushima, 1905', kind: 'batalla', until: 1914, pulse: 2 }, { year: 1945.6, at: [132.46, 34.39], text: 'Hiroshima, 6 de agosto de 1945', kind: 'batalla', until: 1952, pulse: 0.3 }, { year: 1945.61, at: [129.87, 32.75], text: 'Nagasaki, 9 de agosto', kind: 'batalla', until: 1952, pulse: 0.3 }],
key: [['area', JAPON, 'dominio japonés'], ['line', ROJO, 'avance militar'], ['line', NEGRO, 'coreanos llevados a la fuerza']],
sure: 'Las fechas son seguras. El mapa de los datos muestra Manchuria y la China ocupada como parte del imperio, aunque sobre el papel había gobiernos títeres. Cuántas mujeres fueron esclavas sexuales y cuántos obreros forzados sigue siendo motivo de disputa entre los dos países.',
sources: ['First Sino-Japanese War', 'Russo-Japanese War', 'Korea under Japanese rule', 'Comfort women', 'Atomic bombings of Hiroshima and Nagasaki', 'Greater East Asia Co-Prosperity Sphere'],
beats: [
{ from: 1893, to: 1912, seconds: 13, box: [115, 25, 148, 48], text: 'Japón vence a China y después a Rusia: es la primera vez en mucho tiempo que un país asiático derrota a una potencia europea. El premio es Corea, que se anexiona en 1910.' },
{ from: 1915, to: 1940, seconds: 13, box: [100, 18, 148, 52], text: 'En Corea se prohíbe enseñar en coreano y se obliga a tomar nombres japoneses. Japón ocupa Manchuria y luego media China.' },
{ from: 1941, to: 1946, seconds: 14, box: [92, -9, 149, 48], text: 'Busca petróleo en el sureste asiático y ataca a Estados Unidos. Un imperio enorme dura tres años. Termina con las dos únicas bombas atómicas usadas en una guerra.' }
] },

{ short: 'Una península partida', title: 'La frontera que se dibujó en media hora', towns: ['tokio', 'seul', 'pionyang', 'busan', 'kaesong', 'hiroshima', 'osaka', 'sapporo', 'naha', 'nagasaki', 'kioto'],
polities: { "Democratic People's Republic of Korea": ['Corea del Norte', '#a3271b', []], 'Republic of Korea': ['Corea del Sur', COREA, []], 'Japan': ['Japón', '#d9896f', []], 'Empire of Japan': ['Japón', '#d9896f', []], 'Union of Soviet Socialist Republics': ['Unión Soviética', NORTE, []], "People's Republic of China": ['China', CHINA, []], 'Russian Federation': ['Rusia', NORTE, []] },
moves: [
{ path: [[126.6, 38.3, 1950.48], [127, 37.5, 1950.49], [127.4, 36.3, 1950.55], [128.5, 35.7, 1950.62]], label: 'ataque del Norte', color: ROJO, icon: 'ejercito', until: 1950.75 },
{ path: [[125.5, 36, 1950.68], [126.6, 37.4, 1950.71], [126, 39, 1950.8], [126, 40.5, 1950.82]], label: 'Estados Unidos y la ONU', color: AZUL, icon: 'ejercito', until: 1950.95 },
{ path: [[124.4, 40.6, 1950.8], [126, 39.2, 1950.93], [127, 37.6, 1951.01], [127.1, 37.1, 1951.06]], label: 'China', color: '#8a4a10', icon: 'ejercito', until: 1951.6 }
],
events: [{ year: 1953.57, at: [126.68, 37.95], text: 'armisticio, 1953', kind: 'lugar', until: 1975, pulse: 1 }],
key: [['area', '#a3271b', 'Corea del Norte'], ['area', COREA, 'Corea del Sur'], ['line', ROJO, 'avances en 1950 y 1951']],
sure: 'La línea la propusieron dos oficiales de Estados Unidos la noche del 10 al 11 de agosto de 1945, con un mapa escolar. El mapa no dibuja el frente móvil de la guerra: lo cuentan las flechas. Los muertos rondan entre dos y cuatro millones, casi todos civiles.',
sources: ['Division of Korea', 'Korean War', 'Korean Demilitarized Zone', 'Japanese economic miracle', 'Korean Wave'],
beats: [
{ from: 1948.8, to: 1953.7, seconds: 15, box: [122.5, 32.8, 133, 43], text: 'Dos oficiales cortan Corea por el paralelo 38. En tres años de guerra el frente baja, sube, vuelve a bajar y acaba casi donde empezó. Nunca se firmó la paz.' },
{ from: 1955, to: 1990, seconds: 13, box: ISLAS, text: 'Japón renuncia a la guerra en su constitución y se levanta fabricando coches y radios. Corea del Sur hace lo mismo después: en una generación pasa de ser de los países más pobres a uno de los ricos.' },
{ from: 1992, to: 2023, seconds: 13, text: 'Lo que queda: templos y arroz en común, el mismo respeto confuciano por los mayores y el estudio, dos escrituras propias, y viejas heridas. Y una misma lengua, el coreano, separada por cuatro kilómetros de minas.' }
] }
] };
})();
