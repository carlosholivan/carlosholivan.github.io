/* Poetry of the world. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
(window.RELATOS = window.RELATOS || {})['poesia'] = {
title: 'La poesía del mundo', maps: ['mundo', 'asia', 'china', 'islam', 'europa', 'japon'], rank: 2,
lead: 'De Safo a Rubén Darío, pasando por un borracho genial y por un hombre que anduvo dos mil kilómetros para escribir de una rana. Cinco mapas.',
towns: [
[46.1, 30.96, [[-2600, 'Ur', 4], [-400, '', 0]], 'ur'], [26.55, 39.1, [[-800, 'Lesbos', 3]], 'lesbos'], [23.32, 38.32, [[-800, 'Tebas', 3]], 'tebas'], [35.23, 31.78, [[-1000, 'Jerusalén', 4]], 'jeru'], [12.48, 41.9, [[-700, 'Roma', 5]], 'roma'], [28.65, 44.17, [[-600, 'Tomis', 2], [500, '', 0]], 'tomis'], [23.73, 37.98, [[-700, 'Atenas', 4]], 'atenas'], [31.2, 29.9, [[-3000, 'Menfis', 3], [300, '', 0]], 'menfis'],
[108.94, 34.34, [[-200, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [104.07, 30.67, [[-300, 'Chengdu', 4]], 'cheng'], [112.9, 28.2, [[-300, 'Changsha', 3]], 'changsha'], [117, 36.65, [[1000, 'Jinan', 3]], 'jinan'], [120.15, 30.27, [[1127, 'Hangzhou', 5], [1300, 'Hangzhou', 4]], 'hang'], [118.5, 31.7, [[700, 'Dangtu', 2], [1100, '', 0]], 'dang'], [116, 29.7, [[600, 'Lushan', 2]], 'lush'], [111.3, 30.8, [[-300, 'Yichang', 2]], 'yich'], [75.1, 42.8, [[600, 'Suyab', 2], [1000, '', 0]], 'suyab'],
[39.83, 21.42, [[500, 'La Meca', 4]], 'meca'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [52.53, 29.6, [[700, 'Shiraz', 4]], 'shiraz'], [32.5, 37.87, [[-100, 'Konya', 4]], 'konya'], [66.9, 36.76, [[-600, 'Balj', 4]], 'balj'], [58.8, 36.2, [[500, 'Nishapur', 4], [1230, '', 0]], 'nisha'], [-4.78, 37.89, [[-150, 'Córdoba', 5], [1300, 'Córdoba', 3]], 'cordoba'], [36.72, 34.73, [[-300, 'Homs', 3]], 'homs'], [-5.98, 37.39, [[-200, 'Sevilla', 4]], 'sevilla'], [77.2, 28.6, [[1200, 'Delhi', 5]], 'delhi'],
[0.34, 46.58, [[0, 'Poitiers', 3]], 'poit'], [1.44, 43.6, [[0, 'Toulouse', 4]], 'toul'], [13.36, 38.12, [[-700, 'Palermo', 4]], 'palermo'], [11.26, 43.77, [[1000, 'Florencia', 5]], 'flor'], [12.2, 44.42, [[400, 'Rávena', 3]], 'rave'], [4.81, 43.95, [[0, 'Aviñón', 3]], 'avi'], [-3.7, 40.4, [[1561, 'Madrid', 4]], 'madrid'], [-8.54, 42.88, [[830, 'Santiago', 3]], 'santi'], [-0.12, 51.5, [[100, 'Londres', 5]], 'londres'], [-4.02, 39.86, [[-100, 'Toledo', 4]], 'toledo'], [2.35, 48.86, [[200, 'París', 5]], 'paris'],
[139.69, 35.69, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [141.1, 39, [[1100, 'Hiraizumi', 2]], 'hira'], [136.6, 35.36, [[1560, 'Ogaki', 2]], 'ogaki'], [135.8, 34.69, [[710, 'Nara', 4]], 'nara'],
[-86.5, 12.43, [[1610, 'León', 3]], 'leon'], [-58.4, -34.6, [[1580, 'Buenos Aires', 5]], 'ba'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [-72.52, 42.37, [[1760, 'Amherst', 2]], 'amh'], [30.3, 59.94, [[1703, 'San Petersburgo', 5]], 'sanpe'], [88.36, 22.57, [[1690, 'Calcuta', 5]], 'calc'], [-70.65, -33.45, [[1541, 'Santiago', 4]], 'chile'], [-77.04, -12.05, [[1535, 'Lima', 5]], 'lima'], [-9.14, 38.72, [[-200, 'Lisboa', 4]], 'lisboa'], [-17.4, 14.7, [[1857, 'Dakar', 4]], 'dakar']
],
scenes: [
{ short: 'Las primeras voces', title: 'Una sacerdotisa firma', towns: ['ur', 'lesbos', 'tebas', 'jeru', 'roma', 'tomis', 'atenas', 'menfis'],
polities: { 'Akkadian Empire': ['Acad', '#b8652a', []], 'Roman Republic': ['Roma', '#c9709a', []], 'Roman Empire': ['Imperio romano', '#c9709a', []], 'New Kingdom of Egypt': ['Egipto', '#d0a02a', []], 'Achaemenid Empire': ['Persia', '#c07a2a', []] },
moves: [{ path: [[12.6, 41.8, 8.2], [19, 40.5, 8.5], [24, 39.8, 8.8], [28.5, 44, 9]], label: 'Ovidio, desterrado', color: ROJO, icon: 'barco', width: 6 }],
events: [{ year: -2280, at: [46.1, 30.96], text: 'Enheduanna firma sus himnos', kind: 'lugar', until: -1900, pulse: 60 }, { year: -1200, at: [31.2, 29.9], text: 'canciones de amor egipcias', kind: 'lugar', until: -800, pulse: 60 }, { year: -600, at: [26.55, 39.1], text: 'Safo', kind: 'lugar', until: -350, pulse: 40 }, { year: -450, at: [35.23, 31.78], text: 'Cantar de los Cantares', kind: 'lugar', until: -150, pulse: 40 }],
key: [['line', ROJO, 'destierro de Ovidio']],
sure: 'Enheduanna existió; los himnos los conocemos por copias de siglos después, y algún especialista duda de que sean suyos. La fecha del Cantar es muy discutida. De Safo quedan unos 650 versos de unos diez mil.',
sources: ['Enheduanna', 'Sappho', 'Song of Songs', 'Ancient Egyptian literature', 'Ovid', 'Catullus', 'Horace'],
beats: [
{ from: -2300, to: -700, seconds: 12, box: [18, 24, 52, 44], text: 'El primer autor con nombre de la historia es una mujer, Enheduanna, hija de un rey. Escribe a la diosa Inanna cuando la echan del templo. En Egipto, alguien escribe en un trozo de cerámica: «mi corazón se me escapa cuando pienso en ti».' },
{ from: -680, to: 30, seconds: 14, box: [6, 27, 44, 47], text: 'Safo describe lo que le pasa al ver a quien ama: se le quiebra la lengua, le zumban los oídos, está más verde que la hierba. Lo han copiado todos desde entonces. Ovidio enseña a ligar, y Augusto lo manda al mar Negro, donde nadie habla latín.' }
] },
{ short: 'China: beber con la luna', title: 'Li Bai, Du Fu y Li Qingzhao', towns: ['changan', 'cheng', 'changsha', 'jinan', 'hang', 'dang', 'lush', 'yich', 'suyab'],
polities: { 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Southern Song': ['Song del Sur', '#c9a24a', []], 'Northern Song': ['China de los Song', '#c9a24a', []] },
moves: [
{ path: [[104, 30.8, 724], [111, 30.6, 725], [116, 29.8, 726], [112, 33, 735], [109, 34.3, 742]], label: 'Li Bai', color: AZUL, icon: 'barco', width: 6, until: 760 },
{ path: [[108.9, 34.2, 756], [106, 34.4, 759], [104.1, 30.8, 760], [110, 31, 766], [112.8, 28.4, 769]], label: 'Du Fu, con su familia', color: ROJO, icon: 'gente', width: 6, until: 850 },
{ path: [[117, 36.5, 1127], [118.7, 32.2, 1128], [120.1, 30.4, 1132]], label: 'Li Qingzhao, viuda y refugiada', color: MORADO, icon: 'gente', width: 6 }
],
events: [{ year: 755.9, at: [112.5, 34.7], text: 'rebelión de An Lushan, 755', kind: 'batalla', until: 800, pulse: 6 }],
key: [['line', AZUL, 'Li Bai'], ['line', ROJO, 'Du Fu'], ['line', MORADO, 'Li Qingzhao']],
sure: 'Los viajes están bien estudiados gracias a los propios poemas, que suelen decir el lugar. La muerte de Li Bai, ahogado al abrazar el reflejo de la luna, es leyenda.',
sources: ['Classic of Poetry', 'Tang poetry', 'Li Bai', 'Du Fu', 'Wang Wei (Tang dynasty)', 'Li Qingzhao', 'An Lushan rebellion'],
beats: [
{ from: 718, to: 775, seconds: 14, box: [98, 22, 123, 40], text: 'Para ser funcionario había que saber escribir versos. Li Bai brinda con la luna y con su sombra: ya somos tres. Su amigo Du Fu ve la guerra que mata a millones, y a su hijo pequeño morirse de hambre: «tras las puertas rojas se agría la carne y el vino; en el camino, huesos de helados».' },
{ from: 1115, to: 1155, seconds: 12, text: 'Cuatro siglos después, Li Qingzhao huye de los invasores con quince carros de libros y bronces, y los va perdiendo por el camino. Muere su marido. Escribe: «Busco y busco, busco a tientas, frío, frío, solo, solo, pena, pena».' }
] },
{ short: 'Árabes y persas', title: 'El desierto, el vino y la rosa', towns: ['meca', 'bagdad', 'shiraz', 'konya', 'balj', 'nisha', 'cordoba', 'homs', 'sevilla', 'delhi'],
polities: { 'Abbasid Caliphate': ['Califato', '#2f8a5b', []], 'Umayyad Caliphate': ['Califato', '#2f8a5b', []], 'Mongol Empire': ['Mongoles', GRIS, []], 'Ilkhanate': ['Iljanato', GRIS, []], 'Delhi Sultanate': ['Sultanato de Delhi', '#6aa84f', []], 'Sultanate of Rum': ['Rum', '#4f8f9a', []], 'Great Seljuk Empire': ['Selyúcidas', '#4f8f9a', []], 'Timurid Empire': ['Timuríes', '#a3764a', []] },
moves: [
{ path: [[66.8, 36.6, 1216], [58.8, 36.2, 1218], [44.6, 33.4, 1220], [39.9, 21.6, 1221], [37.5, 36.5, 1223], [32.6, 37.8, 1228]], label: 'la familia de Rumi huye', color: ROJO, icon: 'gente', width: 6, until: 1330 }
],
events: [{ year: 580, at: [39.83, 21.42], text: 'los poemas colgados', kind: 'lugar', until: 740, pulse: 15 }, { year: 810, at: [44.4, 33.3], text: 'Abu Nuwas: vino y risas', kind: 'lugar', until: 960, pulse: 15 }, { year: 1030, at: [-4.78, 37.89], text: 'Ibn Zaydún y Wallada', kind: 'lugar', until: 1160, pulse: 15 }, { year: 1120, at: [58.8, 36.2], text: 'Omar Jayam', kind: 'lugar', until: 1212, pulse: 12 }, { year: 1365, at: [52.53, 29.6], text: 'Hafez', kind: 'lugar', pulse: 15 }],
key: [['line', ROJO, 'viaje de Rumi']],
sure: 'El viaje de la familia de Rumi está documentado. Que los siete grandes poemas antiguos se colgaran de la Kaaba, bordados en oro, es tradición. De los poemas de Omar Jayam, se discute cuáles son realmente suyos.',
sources: ["Mu'allaqat", 'Abu Nuwas', 'Wallada bint al-Mustakfi', 'Ibn Zaydún', 'Omar Khayyam', 'Rumi', 'Hafez', 'Ghazal'],
beats: [
{ from: 560, to: 1100, seconds: 14, box: [-10, 12, 74, 46], text: 'El poema árabe empieza siempre igual: el poeta se para ante los restos de un campamento, donde estuvo ella. En Córdoba, la princesa Wallada lleva bordado en la manga: «doy mi beso a quien lo desea». Su amante, Ibn Zaydún, le escribe desde la cárcel.' },
{ from: 1110, to: 1400, seconds: 14, box: [26, 18, 80, 43], text: 'Rumi, teólogo serio, conoce a un vagabundo, Shams, y lo deja todo por bailar y cantar. Shams desaparece; de la pena nacen miles de versos. En las casas de Irán hay dos libros: el Corán y Hafez. Se abre al azar para saber el futuro.' }
] },
{ short: 'Amor cortés y soneto', title: 'De una condesa a Garcilaso', towns: ['poit', 'toul', 'palermo', 'flor', 'rave', 'avi', 'madrid', 'santi', 'londres', 'toledo', 'paris', 'cordoba'],
polities: { 'Kingdom of France': ['Francia', '#5a78c4', []], 'Holy Roman Empire': ['Sacro Imperio', '#c9a24a', []], 'Kingdom of Sicily': ['Sicilia', '#7aa06a', []], 'Kingdom of Castile': ['Castilla', '#d08a1e', []], 'Crown of Castile': ['Castilla', '#d08a1e', []], 'Crown of Aragon': ['Aragón', '#c9704a', []], 'Kingdom of England': ['Inglaterra', '#c9709a', []], 'Spanish Empire': ['España', '#d9b310', []] },
moves: [
{ path: [[1, 45, 1170], [4, 44, 1205], [9, 44.5, 1215], [13.3, 38.4, 1230]], label: 'trovadores', color: ROJO, icon: 'gente', rough: true, width: 6, until: 1380 },
{ path: [[1.5, 43, 1180], [-2, 42.7, 1200], [-8.3, 42.9, 1220]], label: 'cantigas', color: VERDE, icon: 'gente', rough: true, width: 5, until: 1380 },
{ path: [[13.4, 38.3, 1240], [12, 41, 1260], [11.3, 43.6, 1283]], label: 'el soneto', color: AZUL, icon: 'gente', rough: true, width: 6, until: 1450 },
{ path: [[11.1, 43.9, 1302], [11, 45.4, 1304], [12.1, 44.5, 1318]], label: 'Dante, desterrado', color: MORADO, icon: 'gente', width: 5, until: 1420 },
{ path: [[10.5, 43.5, 1526], [3, 42, 1530], [-3.8, 39.9, 1534]], label: 'Garcilaso', color: AZUL, icon: 'gente', width: 5 }
],
events: [{ year: 1327.3, at: [4.81, 43.95], text: 'Petrarca ve a Laura, 1327', kind: 'lugar', until: 1470, pulse: 12 }, { year: 1609, at: [-0.12, 51.5], text: 'sonetos de Shakespeare, 1609', kind: 'lugar', pulse: 8 }],
key: [['line', ROJO, 'trovadores'], ['line', AZUL, 'el soneto'], ['line', MORADO, 'Dante']],
sure: 'Autores y fechas están documentados. Si los trovadores aprendieron de la poesía de Al-Ándalus se discute desde hace dos siglos. Quién era Laura, o si existió, tampoco se sabe.',
sources: ['Troubadour', 'Beatriz de Dia', 'Galician-Portuguese lyric', 'Giacomo da Lentini', 'Sonnet', 'Divine Comedy', 'Petrarch', 'Garcilaso de la Vega (poet)'],
beats: [
{ from: 1100, to: 1325, seconds: 14, box: [-10, 35, 19, 53], text: 'En el sur de Francia, los señores componen canciones de amor en occitano, y también las señoras: la condesa de Día se queja de que su caballero la ha dejado. Una cruzada arrasa aquellas cortes. En Sicilia, un notario inventa catorce versos que sirven para todo.' },
{ from: 1326.5, to: 1620, seconds: 14, text: 'Dante, desterrado, pasea por el infierno a sus enemigos y a tres papas. Petrarca ama a Laura durante 366 poemas. Garcilaso aprende el soneto en Italia y lo trae al español: «Escrito está en mi alma vuestro gesto». Lo matan de una pedrada asaltando una torre.' }
] },
{ short: 'Del haiku al verso libre', title: 'Una rana, un cisne y una habitación', world: true, towns: ['tokio', 'hira', 'ogaki', 'kioto', 'leon', 'ba', 'madrid', 'ny', 'amh', 'sanpe', 'calc', 'chile', 'lima', 'lisboa', 'dakar', 'paris', 'londres'],
moves: [
{ path: [[139.7, 35.9, 1689.3], [141, 38.8, 1689.45], [139.5, 38.5, 1689.55], [136.8, 35.5, 1689.75]], label: 'Basho, 2.300 kilómetros a pie', color: VERDE, icon: 'gente', width: 6, until: 1780 },
{ path: [[-86.5, 12.2, 1886], [-71.5, -33, 1886.5], [-72, 14, 1892], [-6, 37, 1892.6], [-58.5, -34.5, 1893.6], [-3.9, 40.2, 1899]], label: 'Rubén Darío', color: AZUL, icon: 'barco', width: 6 }
],
events: [{ year: 1862, at: [-72.52, 42.37], text: 'Dickinson: 1.800 poemas en un cajón', kind: 'lugar', until: 1925, pulse: 6 }, { year: 1855, at: [-74, 40.7], text: 'Whitman: Hojas de hierba', kind: 'lugar', until: 1925, pulse: 6 }, { year: 1837.1, at: [30.3, 59.94], text: 'Pushkin muere en un duelo', kind: 'lugar', until: 1900, pulse: 6 }, { year: 1912, at: [88.36, 22.57], text: 'Tagore: Gitanjali', kind: 'lugar', pulse: 5 }, { year: 1914.2, at: [-9.14, 38.72], text: 'Pessoa y sus otros', kind: 'lugar', pulse: 5 }, { year: 1922, at: [-77.04, -12.05], text: 'Vallejo: Trilce', kind: 'lugar', pulse: 5 }, { year: 1938, at: [30.3, 59.94], text: 'Ajmátova: Réquiem', kind: 'lugar', pulse: 5 }],
key: [['line', VERDE, 'viaje de Basho al norte'], ['line', AZUL, 'vida de Rubén Darío']],
sure: 'El viaje de Basho lo contó él y también, con menos adornos, su compañero Sora. Las demás fechas son las de publicación o escritura.',
sources: ['Oku no Hosomichi', 'Matsuo Bashō', 'Rubén Darío', 'Modernismo', 'Walt Whitman', 'Emily Dickinson', 'César Vallejo', 'Anna Akhmatova', 'Fernando Pessoa', 'Alexander Pushkin'],
beats: [
{ from: 1688.8, to: 1800, seconds: 12, box: [127, 29, 148, 45], text: 'Basho vende su casa y se va andando al norte de Japón, a ver los sitios de los poemas viejos. Diecisiete sílabas bastan: «El viejo estanque; una rana se zambulle: ruido de agua».' },
{ from: 1830, to: 1945, seconds: 15, box: [-125, -45, 145, 64], text: 'Un nicaragüense, Darío, cambia la música del español desde América: es la primera vez que la colonia enseña a la metrópoli. Emily Dickinson casi no sale de su cuarto. Ajmátova no puede escribir su poema sobre las colas de la cárcel: se lo aprenden de memoria unas pocas amigas, y quema el papel.' }
] }
] };
})();
