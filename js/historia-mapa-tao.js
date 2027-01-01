/* Confucius, the Tao, the ancestors and the kami. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var HAN = '#c2452d', JAP = '#d9748f', COR = '#6a8fbf', GRIS = '#8a94a0';
var CHINA = [98, 20, 126, 43];
(window.RELATOS = window.RELATOS || {})['tao'] = {
title: 'Confucio, el tao y los kami', maps: ['asia', 'china', 'japon'], rivers: ['Yangtze', 'Yellow', 'Huang', 'Chang Jiang', 'Huang He', 'Huai', 'Wei', 'Han', 'Xi', 'Mekong', 'Hong', 'Yalu', 'Gan', 'Xiang'],
lead: 'Tres enseñanzas que una misma persona puede seguir a la vez, y los espíritus de Japón. Cinco mapas.',
towns: [
[114.35, 36.12, [[-1300, 'Anyang', 4], [-1040, '', 0]], 'anyang'], [112.45, 34.62, [[-770, 'Luoyang', 4]], 'luoyang'], [116.99, 35.6, [[-700, 'Qufu', 3]], 'qufu'], [108.94, 34.34, [[-202, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [118.35, 36.8, [[-700, 'Linzi', 4], [-200, '', 0]], 'linzi'], [111, 34.6, [[-400, 'paso de Hangu', 1], [-50, '', 0]], 'hangu'], [117.1, 36.25, [[-500, 'Monte Tai', 2]], 'tai'], [104.07, 30.67, [[-300, 'Chengdu', 4]], 'chengdu'], [111, 32.4, [[1400, 'Wudang', 2]], 'wudang'], [103.5, 30.9, [[142, 'Monte Qingcheng', 2], [1000, '', 0]], 'qing'], [117.97, 28.1, [[300, 'Longhushan', 2]], 'longhu'],
[116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [120.15, 30.27, [[1127, 'Hangzhou', 5], [1300, 'Hangzhou', 4]], 'hang'], [118.03, 27.75, [[1160, 'Montes Wuyi', 2], [1700, '', 0]], 'wuyi'], [118.8, 32.06, [[1368, 'Nankín', 5]], 'nankin'], [126.98, 37.57, [[1394, 'Seúl', 5]], 'seul'], [105.85, 21.03, [[1010, 'Hanói', 4]], 'hanoi'], [121.56, 25.04, [[1885, 'Taipéi', 4]], 'taipei'], [103.82, 1.35, [[1819, 'Singapur', 4]], 'sing'], [121.47, 31.23, [[1843, 'Shanghái', 5]], 'shanghai'], [110, 23.4, [[1850, 'Jintian', 2], [1870, '', 0]], 'jintian'],
[136.73, 34.45, [[500, 'Ise', 3]], 'ise'], [132.68, 35.4, [[500, 'Izumo', 3]], 'izumo'], [135.8, 34.69, [[710, 'Nara', 4]], 'nara'], [135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [139.69, 35.69, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [138.73, 35.36, [[500, 'Monte Fuji', 2]], 'fuji'], [139.6, 36.76, [[1617, 'Nikko', 2]], 'nikko'], [131.38, 33.52, [[600, 'Usa', 2]], 'usa'], [136.53, 34.58, [[1730, 'Matsusaka', 2], [1810, '', 0]], 'matsu']
],
scenes: [
{ short: 'Huesos y antepasados', title: 'Preguntar a los muertos', towns: ['anyang', 'luoyang', 'qufu', 'linzi', 'tai'],
polities: { 'Shang Dynasty': ['Shang', HAN, []], 'Zhou Dynasty': ['Zhou', '#c9a24a', []] },
events: [{ year: -1230, at: [114.35, 36.12], text: 'huesos del oráculo', kind: 'lugar', until: -1060, pulse: 30 }, { year: -1046, at: [114.2, 35.4], text: 'Muye: los Zhou vencen', kind: 'batalla', until: -960, pulse: 20 }],
key: [['area', HAN, 'Shang'], ['area', '#c9a24a', 'Zhou']],
sure: 'Hay más de cien mil fragmentos de huesos con preguntas de los reyes Shang, así que sabemos qué les preocupaba: las muelas, las cosechas, los hijos. La fecha de Muye, 1046 a. C., es la más aceptada.',
sources: ['Oracle bone', 'Shang dynasty', 'Ancestor veneration in China', 'Mandate of Heaven', 'I Ching', 'Chinese folk religion'],
beats: [
{ from: -1290, to: -1060, seconds: 12, box: [104, 29, 122, 41], text: 'El rey Shang pregunta a sus abuelos muertos: ¿lloverá?, ¿será niño? Calienta un hueso y lee las grietas. Los muertos siguen siendo de la familia, tienen hambre y poder, y conviene cuidarlos. En muchas casas chinas todavía se hace.' },
{ from: -1050, to: -560, seconds: 13, text: 'Los Zhou derrotan a los Shang y lo explican así: el Cielo da el poder a quien gobierna bien y se lo quita a quien gobierna mal. Es el mandato del Cielo. Durante tres mil años servirá para coronar emperadores, y también para derribarlos.' }
] },
{ short: 'Cien escuelas', title: 'Confucio, Laozi y los demás', towns: ['qufu', 'luoyang', 'linzi', 'hangu', 'tai', 'changan'],
polities: { 'Qin': ['Qin', '#5a5a66', []], 'Chu': ['Chu', '#8f9c4a', []], 'Qi': ['Qi', '#5b8fb0', []], 'Jin': ['Jin', '#a07a5a', []], 'Song': ['Song', '#b0902a', []], 'Yan': ['Yan', '#8a6fb0', []], 'Zhao': ['Zhao', '#c9704a', []], 'Wei': ['Wei', '#7aa06a', []], 'Han': ['Han', '#c98aa0', []], 'Lu': ['Lu', HAN, []], 'Qin Dynasty': ['Imperio Qin', '#5a5a66', []] },
moves: [
{ path: [[117, 35.5, -497], [115, 35.7, -496], [114, 34.5, -493], [114.6, 33.5, -489], [115.5, 35.2, -486], [117, 35.5, -484]], label: 'Confucio busca un rey que lo escuche', color: ROJO, icon: 'gente', rough: true, width: 5, until: -430 },
{ path: [[112.5, 34.6, -420], [111, 34.6, -415], [107, 34.5, -408]], label: 'Laozi se va montado en un búfalo', color: VERDE, icon: 'gente', rough: true, width: 5, until: -340 }
],
events: [{ year: -213, at: [108.9, 34.35], text: 'queman los libros, 213 a. C.', kind: 'batalla', pulse: 12 }, { year: -310, at: [118.35, 36.8], text: 'academia Jixia', kind: 'lugar', until: -240, pulse: 12 }],
key: [['line', ROJO, 'viaje de Confucio'], ['line', VERDE, 'Laozi, según la leyenda']],
sure: 'Confucio es un personaje histórico; sus «Analectas» las reunieron sus discípulos. De Laozi no se sabe si existió: el libro del tao parece obra de varias manos, hacia los siglos IV y III a. C. La quema de libros la cuenta un historiador de la dinastía enemiga, quizá exagerando.',
sources: ['Hundred Schools of Thought', 'Confucius', 'Laozi', 'Tao Te Ching', 'Zhuangzi (book)', 'Mohism', 'Legalism (Chinese philosophy)', 'Burning of books and burying of scholars'],
beats: [
{ from: -505, to: -380, seconds: 14, box: [103, 28, 122, 40], text: 'China está rota en reinos que se matan. Confucio cree que la cura es la educación: respeto entre padres e hijos, reyes que den ejemplo. Pasa años de corte en corte. Nadie lo contrata y acaba dando clases.' },
{ from: -375, to: -208, seconds: 15, text: 'Los taoístas se ríen de tanto esfuerzo: el agua es blanda y gasta la piedra. Mozi pide amar a todos por igual. Los legistas solo creen en el premio y el castigo. Gana un rey legista, el de Qin, que unifica China y manda quemar los libros de los otros.' }
] },
{ short: 'El tao se hace religión', title: 'Maestros celestiales y alquimistas', towns: ['changan', 'luoyang', 'chengdu', 'qing', 'longhu', 'tai', 'qufu', 'wudang'],
polities: { 'Han Dynasty': ['China de los Han', HAN, []], 'Shu Han': ['Shu', '#7aa06a', []], 'Cao Wei': ['Wei', '#5b8fb0', []], 'Eastern Wu': ['Wu', '#c9a24a', []], 'Tang Dynasty': ['China de los Tang', HAN, []], 'Northern Wei': ['Wei del Norte', '#5b8fb0', []], 'Sui Dynasty': ['Sui', HAN, []], 'Liu Song Dynasty': ['China del sur', '#c9a24a', []] },
areas: [{ label: 'Maestros Celestiales', color: '#2f8a6b', grow: 30, names: [[105, 29.5, 160, 240]], at: [[105, 31.5, 250, 150, 260]] }, { label: 'Turbantes Amarillos', color: '#d9b310', grow: 6, names: [[116.5, 38.6, 183, 205]], at: [[115, 36.5, 260, 180, 200], [113.5, 33.8, 200, 182, 200], [118, 36, 190, 182, 205]] }],
moves: [
{ path: [[104, 31, 215], [108, 34, 216], [113, 34.5, 260], [117.9, 28.2, 320]], label: 'los maestros se dispersan', color: VERDE, icon: 'gente', rough: true, width: 5, until: 480 }
],
events: [{ year: -136, at: [108.94, 34.34], text: 'Confucio, doctrina oficial', kind: 'lugar', until: 60, pulse: 20 }, { year: 142, at: [103.5, 30.9], text: 'Laozi se aparece a Zhang Daoling', kind: 'lugar', until: 230, pulse: 15 }, { year: 666, at: [117.1, 36.25], text: 'Laozi, antepasado de los Tang', kind: 'lugar', pulse: 15 }],
key: [['area', '#2f8a6b', 'Estado de los Maestros Celestiales'], ['area', '#d9b310', 'rebelión de los Turbantes Amarillos'], ['line', VERDE, 'expansión']],
sure: 'Las revueltas del siglo II están bien documentadas. Los límites del Estado taoísta son aproximados. La aparición de Laozi es, claro, un relato de fe, pero la fecha de 142 la usan los propios taoístas.',
sources: ['Way of the Celestial Masters', 'Yellow Turban Rebellion', 'Taoism', 'Imperial examination', 'Dong Zhongshu', 'Chinese alchemy', 'Eight Immortals'],
beats: [
{ from: -145, to: 210, seconds: 14, box: CHINA, text: 'Los Han premian a quien se sabe a Confucio, y de ahí saldrán los exámenes de funcionario. Mientras, en Sichuan un hombre funda una Iglesia taoísta: confiesas tus faltas y te curas. Los campesinos hambrientos se ponen turbantes amarillos y se alzan.' },
{ from: 215, to: 740, seconds: 14, text: 'El taoísmo llena el cielo de funcionarios, como el imperio. Sus alquimistas buscan la píldora de la inmortalidad. Varios emperadores mueren envenenados por ella, y de mezclar salitre y azufre sale otra cosa: la pólvora.' }
] },
{ short: 'Japón y los kami', title: 'Ocho millones de espíritus', towns: ['ise', 'izumo', 'nara', 'kioto', 'tokio', 'fuji', 'nikko', 'usa', 'matsu'],
polities: { 'Nara Japan': ['Japón', JAP, []], 'Heian Japan': ['Japón', JAP, []], 'Asuka Japan': ['Japón', JAP, []], 'Kamakura Shogunate': ['Japón', JAP, []], 'Ashikaga Shogunate': ['Japón', JAP, []], 'Tokugawa Shogunate': ['Japón', JAP, []], 'Empire of Japan': ['Imperio del Japón', JAP, []], 'Warring States Japan': ['Japón', JAP, []], 'Japan': ['Japón', JAP, []] },
moves: [
{ path: [[131.4, 33.5, 749], [133.5, 34.2, 749.5], [135.7, 34.7, 750]], label: 'el kami Hachiman visita al gran Buda', color: ROJO, icon: 'gente', width: 5, until: 1000 },
{ path: [[139.6, 35.6, 1830], [138.2, 34.8, 1830.4], [136.8, 34.6, 1830.8]], label: 'cinco millones peregrinan a Ise', color: OCRE, icon: 'gente', width: 6, until: 1868 }
],
events: [{ year: 1868.2, at: [139.69, 35.69], text: 'separan a Buda de los kami, 1868', kind: 'batalla', until: 1935, pulse: 10 }, { year: 1946, at: [139.69, 35.69], text: 'el emperador dice que no es un dios', kind: 'lugar', pulse: 5 }],
key: [['area', JAP, 'Japón'], ['line', ROJO, 'kami y budas juntos'], ['line', OCRE, 'peregrinación de 1830']],
sure: 'La visita de Hachiman a Nara está en las crónicas oficiales. En 1830 fueron a Ise unos cinco millones de personas, según los registros de la época. «Ocho millones» es una manera japonesa de decir innumerables.',
sources: ['Shinto', 'Kami', 'Ise Grand Shrine', 'Hachiman', 'Shinbutsu-shūgō', 'State Shinto', 'Motoori Norinaga', 'Okage-mairi'],
beats: [
{ from: 680, to: 1620, seconds: 14, box: [128, 30, 144, 41], text: 'Un kami puede ser una montaña, un zorro, un árbol viejo o un muerto importante. No hay mandamientos ni fundador: hay que presentarse limpio y dar las gracias. Cuando llega Buda, los kami lo invitan a pasar. Conviven mil años en los mismos templos.' },
{ from: 1640, to: 1960, seconds: 15, text: 'En 1868 el Gobierno los separa a la fuerza y hace del sinto un culto a la nación y al emperador. Con esa idea van los soldados a la guerra. Tras la derrota, el emperador dice por la radio que no es un dios. El sinto vuelve a lo suyo: bodas, niños y festivales.' }
] },
{ short: 'Confucio, el taoísmo y Mao', title: 'Borrar a los antepasados, y volver a buscarlos', towns: ['qufu', 'pekin', 'hang', 'wuyi', 'nankin', 'seul', 'hanoi', 'taipei', 'sing', 'shanghai', 'jintian', 'tokio', 'longhu'],
polities: { 'Southern Song': ['China de los Song', HAN, []], 'Yuan Dynasty': ['Imperio mongol', GRIS, []], 'Ming Dynasty': ['China de los Ming', HAN, []], 'Qing Dynasty': ['China de los Qing', HAN, []], 'Joseon': ['Corea', COR, []], "People's Republic of China": ['China popular', HAN, []], 'Republic of China': ['República de China', '#c9a24a', []], 'Goryeo': ['Corea', COR, []], 'Republic of Korea': ['Corea del Sur', COR, []], 'Taiping Heavenly Kingdom': ['Taiping', '#d9b310', []] },
moves: [
{ path: [[118, 27.8, 1200], [117, 36, 1290], [122, 40, 1310], [126.9, 37.6, 1392]], label: 'las ideas de Zhu Xi', color: MORADO, icon: 'gente', rough: true, width: 5, until: 1700 },
{ path: [[110, 23.5, 1851], [112.5, 29, 1852.5], [114.3, 30.5, 1853], [118.7, 32, 1853.3]], label: 'los Taiping', color: '#8a6a00', icon: 'ejercito', width: 6, until: 1872 }
],
events: [{ year: 1900.5, at: [116.4, 39.9], text: 'rebelión de los bóxers, 1900', kind: 'batalla', until: 1940, pulse: 6 }, { year: 1966.8, at: [116.99, 35.6], text: 'destrozan la tumba de Confucio, 1966', kind: 'batalla', until: 2003, pulse: 5 }],
key: [['line', MORADO, 'neoconfucianismo'], ['line', '#8a6a00', 'avance de los Taiping'], ['area', HAN, 'China'], ['area', COR, 'Corea']],
sure: 'Hechos documentados. En la guerra de los Taiping se suele hablar de entre 20 y 30 millones de muertos, la mayoría por hambre y enfermedad. Cuántos chinos practican la religión popular es difícil de medir, porque muchos no la llaman religión.',
sources: ['Neo-Confucianism', 'Zhu Xi', 'Taiping Rebellion', 'Cultural Revolution', 'Cemetery of Confucius', 'Religion in China', 'Falun Gong', 'New Confucianism'],
beats: [
{ from: 1170, to: 1840, seconds: 13, box: [98, 18, 146, 44], text: 'Zhu Xi junta a Confucio con preguntas que trajo el budismo, y su versión es la que hay que saberse para ser funcionario durante seis siglos. Corea la sigue con más rigor que China. A las mujeres les deja poco sitio.' },
{ from: 1848, to: 2020, seconds: 15, box: [98, 2, 146, 44], text: 'Un opositor que suspendió cuatro veces sueña que es hermano de Jesús y provoca la guerra civil más mortífera del siglo XIX. Un siglo después, los guardias rojos destrozan la tumba de Confucio. Hoy el mismo partido le pone estatuas, y los templos vuelven a oler a incienso.' }
] }
] };
})();
