/* The novel, from Murasaki to today. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
(window.RELATOS = window.RELATOS || {})['novela'] = {
title: 'La novela, de Genji a hoy', maps: ['mundo', 'japon', 'china', 'iberia', 'europa', 'asia'], rank: 2,
lead: 'Una dama de Kioto, un manco de Lepanto, las hermanas Brontë, un pueblo que no existe llamado Macondo y una nigeriana que contesta a Conrad. Seis mapas.',
towns: [
[135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [135.9, 34.97, [[1000, 'Ishiyama', 2]], 'ishi'], [135.07, 34.64, [[900, 'Suma', 2]], 'suma'], [130.52, 33.51, [[664, 'Dazaifu', 3], [1300, '', 0]], 'daza'],
[120.3, 32.9, [[1200, 'Xinghua', 2]], 'xing'], [119.14, 34.6, [[600, 'Huaguo', 2]], 'huag'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [118.8, 32.06, [[230, 'Nankín', 5]], 'nank'], [108.94, 34.34, [[-200, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [116.2, 35.8, [[1100, 'Liangshan', 2]], 'liang'], [113.6, 29.9, [[208, 'Acantilados Rojos', 2]], 'chibi'],
[-3.36, 40.48, [[1118, 'Alcalá', 3]], 'alcala'], [-4.02, 39.86, [[-100, 'Toledo', 4]], 'toledo'], [-3.7, 40.4, [[1561, 'Madrid', 5]], 'madrid'], [-5.98, 37.39, [[-200, 'Sevilla', 5]], 'sevilla'], [-0.88, 41.65, [[0, 'Zaragoza', 3]], 'zgz'], [2.17, 41.39, [[0, 'Barcelona', 4]], 'bcn'], [-3, 39.16, [[1300, 'La Mancha', 2]], 'mancha'], [-5.66, 40.96, [[0, 'Salamanca', 3]], 'sala'], [3.06, 36.75, [[950, 'Argel', 4]], 'argel'], [21.4, 38.2, [[1571, 'Lepanto', 2]], 'lepa'],
[-0.12, 51.5, [[100, 'Londres', 5]], 'londres'], [-1.95, 53.83, [[1700, 'Haworth', 2]], 'haw'], [-1.24, 51.27, [[1700, 'Steventon', 2]], 'stev'], [2.35, 48.86, [[200, 'París', 5]], 'paris'], [1.1, 49.44, [[0, 'Ruan', 3]], 'ruan'], [30.3, 59.94, [[1703, 'San Petersburgo', 5]], 'sanpe'], [37.52, 54.07, [[1800, 'Yásnaia Poliana', 2]], 'yas'], [73.4, 55, [[1716, 'Omsk', 3]], 'omsk'], [-5.84, 43.36, [[800, 'Oviedo', 3]], 'oviedo'], [6.14, 46.2, [[1000, 'Ginebra', 3]], 'gine'], [14.42, 50.09, [[900, 'Praga', 4]], 'praga'], [-6.26, 53.35, [[841, 'Dublín', 4]], 'dublin'], [13.4, 52.52, [[1240, 'Berlín', 5]], 'berlin'],
[-74.19, 10.59, [[1900, 'Aracataca', 2]], 'ara'], [-99.13, 19.43, [[1521, 'México', 5]], 'mex'], [-58.4, -34.6, [[1580, 'Buenos Aires', 5]], 'ba'], [-103.9, 19.9, [[1900, 'Comala', 2]], 'comala'], [-77.04, -12.05, [[1535, 'Lima', 5]], 'lima'], [-43.2, -22.9, [[1565, 'Río de Janeiro', 5]], 'rio'], [-82.37, 23.13, [[1519, 'La Habana', 4]], 'habana'], [-89.5, 34.37, [[1837, 'Oxford', 2]], 'oxf'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [-70.65, -33.45, [[1541, 'Santiago', 4]], 'chile'],
[7.1, 6.15, [[1900, 'Ogidi', 2]], 'ogidi'], [31.24, 30.04, [[969, 'El Cairo', 5]], 'cairo'], [36.8, -1.29, [[1899, 'Nairobi', 4]], 'nai'], [-17.4, 14.7, [[1857, 'Dakar', 4]], 'dakar'], [88.36, 22.57, [[1690, 'Calcuta', 5]], 'calc'], [72.88, 19.07, [[1661, 'Bombay', 5]], 'bombay'], [139.69, 35.69, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [28.97, 41.01, [[1453, 'Estambul', 5]], 'est'], [126.98, 37.57, [[1394, 'Seúl', 5]], 'seul'], [120.15, 30.27, [[1127, 'Hangzhou', 4]], 'hang'], [32.53, 15.6, [[1824, 'Jartum', 4]], 'jar'], [28.05, -26.2, [[1886, 'Johannesburgo', 4]], 'joh']
],
scenes: [
{ short: 'Genji', title: 'Una dama escribe a escondidas', towns: ['kioto', 'ishi', 'suma', 'daza'],
moves: [{ path: [[135.7, 34.95, 1012], [135.4, 34.75, 1014], [135.1, 34.66, 1016]], label: 'Genji, desterrado a Suma', color: MORADO, icon: 'gente', rough: true, width: 6 }],
events: [{ year: 1002, at: [135.77, 35.01], text: 'Sei Shonagon: El libro de la almohada', kind: 'lugar', until: 1006.5, pulse: 2 }, { year: 1008, at: [135.77, 35.01], text: 'Murasaki: Genji', kind: 'lugar', pulse: 2 }],
key: [['line', MORADO, 'viaje del príncipe Genji, en la novela']],
sure: 'En 1008 el diario de Murasaki ya habla de su novela, así que circulaba. Su nombre verdadero no se sabe: Murasaki es el de un personaje. El viaje es de ficción, por lugares reales.',
sources: ['The Tale of Genji', 'Murasaki Shikibu', 'The Pillow Book', 'Sei Shōnagon', 'Hiragana'],
beats: [
{ from: 998, to: 1007, seconds: 12, box: [128, 30.5, 140.5, 38.5], text: 'En la corte de Kioto los hombres escriben en chino, que es lo serio. Las mujeres escriben en japonés, que es lo que se habla, y por eso inventan la literatura japonesa. Sei Shonagon hace listas: cosas que dan vergüenza, cosas que aceleran el corazón.' },
{ from: 1008, to: 1025, seconds: 13, text: 'Murasaki cuenta la vida de Genji, un príncipe guapo que ama a muchas y hace daño a casi todas. Hay unos cuatrocientos personajes, y envejecen. Genji muere en un capítulo del que solo existe el título. Es la primera gran novela psicológica del mundo.' }
] },
{ short: 'China', title: 'Un mono, ciento ocho bandidos y una piedra', towns: ['xing', 'huag', 'pekin', 'nank', 'changan', 'liang', 'chibi', 'hang'],
polities: { 'Yuan Dynasty': ['Imperio mongol', GRIS, []], 'Ming Dynasty': ['China de los Ming', '#c2452d', []], 'Qing Dynasty': ['China de los Qing', '#d08a1e', []] },
moves: [{ path: [[109, 34.5, 1592], [103.8, 36, 1605], [95, 40.2, 1620], [85, 41.5, 1640], [75, 41, 1660]], label: 'el Rey Mono, hacia la India', color: VERDE, icon: 'gente', rough: true, width: 6, until: 1735 }],
events: [{ year: 1370, at: [113.6, 29.9], text: 'Los tres reinos', kind: 'lugar', until: 1580, pulse: 15 }, { year: 1375, at: [116.2, 35.8], text: 'A la orilla del agua', kind: 'lugar', until: 1580, pulse: 15 }, { year: 1592, at: [118.8, 32.06], text: 'Viaje al Oeste, 1592', kind: 'lugar', until: 1735, pulse: 12 }, { year: 1760, at: [116.4, 39.9], text: 'Sueño en el pabellón rojo', kind: 'lugar', pulse: 12 }],
key: [['area', '#c2452d', 'Ming'], ['area', '#d08a1e', 'Qing'], ['line', VERDE, 'camino del Rey Mono, en la novela']],
sure: 'Las fechas de las ediciones son seguras; los autores de las tres primeras novelas, no tanto. Los puntos señalan dónde ocurre la historia o dónde se imprimió. Xuanzang, el monje del viaje, sí existió.',
sources: ['Romance of the Three Kingdoms', 'Water Margin', 'Journey to the West', 'Dream of the Red Chamber', 'Cao Xueqin', 'Jin Ping Mei', 'Classic Chinese Novels'],
beats: [
{ from: 1330, to: 1580, seconds: 13, box: [98, 20, 125, 43], text: 'Las novelas chinas nacen de los cuentacuentos de plaza, y por eso cada capítulo acaba en lo más emocionante: «si quiere saber qué pasó, escuche el próximo». En «Los tres reinos», tres amigos juran bajo unos melocotoneros morir el mismo día. No lo consiguen.' },
{ from: 1590, to: 1800, seconds: 14, box: [73, 18, 125, 45], text: 'Un mono nacido de una piedra desafía al cielo, y su castigo es acompañar a un monje miedoso hasta la India. Dos siglos después, Cao Xueqin, arruinado, escribe sobre una familia rica que se hunde y dos primos que no podrán casarse. «Páginas llenas de palabras locas, puñados de lágrimas amargas».' }
] },
{ short: 'Don Quijote', title: 'Un lector que se volvió loco', towns: ['alcala', 'toledo', 'madrid', 'sevilla', 'zgz', 'bcn', 'mancha', 'sala', 'argel', 'lepa'],
moves: [
{ path: [[-3.6, 40.3, 1569], [5, 42, 1570], [14, 41, 1570.6], [21, 38.2, 1571.7]], label: 'Cervantes, a Lepanto', color: ROJO, icon: 'barco', width: 6, until: 1601 },
{ path: [[14.2, 40.7, 1575.6], [7, 42, 1575.7], [3.2, 37, 1575.8]], label: 'apresado, a Argel', color: OCRE, icon: 'barco', width: 6, until: 1601 },
{ path: [[3, 36.9, 1580.7], [0, 38.9, 1580.9], [-3.6, 40.3, 1581.2]], label: 'rescatado', color: VERDE, icon: 'barco', width: 5, until: 1601 },
{ path: [[-3, 39.1, 1614], [-2.6, 40, 1614.5], [-0.6, 41.5, 1615], [2, 41.4, 1615.5]], label: 'don Quijote, a Barcelona', color: AZUL, icon: 'gente', rough: true, width: 7 }
],
events: [{ year: 1554, at: [-5.66, 40.96], text: 'Lazarillo, 1554', kind: 'lugar', until: 1568, pulse: 2 }, { year: 1571.8, at: [21.4, 38.2], text: 'pierde el uso de la mano', kind: 'batalla', until: 1590, pulse: 2 }, { year: 1605, at: [-3.7, 40.4], text: 'Quijote, primera parte, 1605', kind: 'lugar', until: 1614, pulse: 2 }],
key: [['line', ROJO, 'Cervantes soldado'], ['line', OCRE, 'cautivo cinco años'], ['line', AZUL, 'último viaje de don Quijote']],
sure: 'La vida de Cervantes está bien documentada. La ruta de don Quijote es aproximada: Cervantes no quiso ni acordarse del nombre del pueblo.',
sources: ['Don Quixote', 'Miguel de Cervantes', 'Lazarillo de Tormes', 'Battle of Lepanto', 'Picaresque novel', 'Alonso Fernández de Avellaneda'],
beats: [
{ from: 1552, to: 1600, seconds: 14, box: [-10, 33, 23, 45], text: 'Un libro sin firma, el «Lazarillo», deja hablar por primera vez a un niño pobre con hambre. Cervantes vive una novela antes de escribirla: pierde el uso de una mano en Lepanto, pasa cinco años cautivo en Argel, intenta escaparse cuatro veces y vuelve a España a cobrar impuestos.' },
{ from: 1603, to: 1617, seconds: 14, box: [-7.5, 36.5, 4, 43.5], text: 'Un hidalgo lee tanto que se cree caballero. Sancho lo sigue por una isla y acaba creyendo más que él. En la segunda parte, los personajes han leído la primera. Don Quijote se cura, y entonces se muere. Y Sancho, llorando, le pide que se levante y se vayan de pastores.' }
] },
{ short: 'El siglo de la novela', title: 'Europa se lee a sí misma', towns: ['londres', 'haw', 'stev', 'paris', 'ruan', 'sanpe', 'yas', 'omsk', 'oviedo', 'madrid', 'gine', 'berlin'],
polities: { 'Russian Empire': ['Rusia', '#6f9a5a', []], 'British Empire': ['Gran Bretaña', '#c9709a', []], 'United Kingdom': ['Gran Bretaña', '#c9709a', []], 'Spanish Empire': ['España', '#d9b310', []] },
moves: [{ path: [[30.5, 59.8, 1849.95], [45, 57.5, 1850], [60, 57, 1850.05], [73, 55, 1850.2]], label: 'Dostoyevski, a Siberia', color: ROJO, icon: 'gente', width: 6, until: 1862 }],
events: [{ year: 1813, at: [-1.24, 51.27], text: 'Austen: Orgullo y prejuicio', kind: 'lugar', until: 1840, pulse: 4 }, { year: 1816.5, at: [6.14, 46.2], text: 'Mary Shelley: Frankenstein', kind: 'lugar', until: 1843, pulse: 4 }, { year: 1835, at: [2.35, 48.86], text: 'Balzac', kind: 'lugar', until: 1852, pulse: 4 }, { year: 1847, at: [-1.95, 53.83], text: 'las hermanas Brontë, 1847', kind: 'lugar', until: 1870, pulse: 4 }, { year: 1856, at: [1.1, 49.44], text: 'Flaubert: Madame Bovary', kind: 'lugar', until: 1885, pulse: 4 }, { year: 1866, at: [30.3, 59.94], text: 'Crimen y castigo', kind: 'lugar', until: 1905, pulse: 4 }, { year: 1877, at: [37.52, 54.07], text: 'Tolstói: Ana Karénina', kind: 'lugar', pulse: 4 }, { year: 1884.5, at: [-5.84, 43.36], text: 'Clarín: La Regenta', kind: 'lugar', pulse: 4 }, { year: 1887, at: [-3.7, 40.4], text: 'Galdós', kind: 'lugar', pulse: 4 }],
key: [['line', ROJO, 'destierro de Dostoyevski']],
sure: 'Las fechas son las de publicación, salvo «Frankenstein», que se empezó en Ginebra en 1816 y salió en 1818. Las fronteras son las de cada año, simplificadas.',
sources: ['Jane Austen', 'Mary Shelley', 'Brontë family', 'Charles Dickens', 'Honoré de Balzac', 'Madame Bovary', 'Fyodor Dostoevsky', 'Leo Tolstoy', 'La Regenta', 'Benito Pérez Galdós'],
beats: [
{ from: 1810, to: 1852, seconds: 14, box: [-11, 41, 76, 63], text: 'Hay más gente que sabe leer, y periódicos que publican novelas por entregas. Austen firma «por una dama». Las Brontë se ponen nombres de hombre. Mary Shelley, a los 18 años, sueña con un cadáver que abre los ojos. A Dostoyevski lo ponen ante un pelotón y lo indultan en el último momento.' },
{ from: 1855, to: 1900, seconds: 14, text: 'Emma Bovary, Ana Karénina y Ana Ozores, la Regenta, se ahogan en su matrimonio y en su ciudad. Las escriben tres hombres, y a Flaubert lo llevan a juicio. Raskólnikov mata a una usurera para probar que es un ser superior, y descubre que no puede dormir.' }
] },
{ short: 'La novela estalla', title: 'Un insecto, una magdalena y Macondo', world: true, towns: ['praga', 'dublin', 'londres', 'paris', 'oxf', 'ara', 'mex', 'ba', 'comala', 'lima', 'rio', 'habana', 'bcn', 'ny', 'berlin', 'chile'],
moves: [
{ path: [[-74, 11, 1955], [-40, 30, 1955.3], [2, 48.5, 1955.6]], label: '', color: AZUL, icon: 'barco', width: 5 },
{ path: [[2.3, 48.6, 1957.5], [-40, 22, 1958], [-74, 12, 1959], [-99, 19.6, 1961]], label: 'García Márquez', color: AZUL, icon: 'barco', width: 5 },
{ path: [[-99, 20, 1967.2], [-50, 38, 1967.5], [2, 41.5, 1967.8]], label: 'el «boom»', color: ROJO, icon: 'barco', width: 6 }
],
events: [{ year: 1899, at: [-43.2, -22.9], text: 'Machado de Assis', kind: 'lugar', until: 1948, pulse: 4 }, { year: 1913, at: [2.35, 48.86], text: 'Proust', kind: 'lugar', until: 1948, pulse: 4 }, { year: 1915, at: [14.42, 50.09], text: 'Kafka: La metamorfosis', kind: 'lugar', until: 1948, pulse: 4 }, { year: 1922, at: [-6.26, 53.35], text: 'Joyce: Ulises', kind: 'lugar', until: 1948, pulse: 4 }, { year: 1929, at: [-89.5, 34.37], text: 'Faulkner', kind: 'lugar', until: 1975, pulse: 4 }, { year: 1944, at: [-58.4, -34.6], text: 'Borges: Ficciones', kind: 'lugar', pulse: 4 }, { year: 1955, at: [-103.9, 19.9], text: 'Rulfo: Pedro Páramo', kind: 'lugar', pulse: 4 }, { year: 1967, at: [-74.19, 10.59], text: 'Cien años de soledad', kind: 'lugar', pulse: 4 }, { year: 1963, at: [-77.04, -12.05], text: 'Vargas Llosa', kind: 'lugar', pulse: 4 }, { year: 1982, at: [-70.65, -33.45], text: 'Isabel Allende', kind: 'lugar', pulse: 4 }],
key: [['line', AZUL, 'García Márquez'], ['line', ROJO, 'sus libros llegan a Europa']],
sure: 'Las fechas son las de la primera edición. «Cien años de soledad» se escribió en México y se publicó en Buenos Aires; el punto está en Aracataca, el pueblo que inspiró Macondo.',
sources: ['Franz Kafka', 'James Joyce', 'Virginia Woolf', 'Marcel Proust', 'William Faulkner', 'Jorge Luis Borges', 'Juan Rulfo', 'One Hundred Years of Solitude', 'Latin American Boom', 'Machado de Assis'],
beats: [
{ from: 1895, to: 1945, seconds: 14, box: [-100, -12, 34, 62], text: 'Gregorio Samsa se despierta convertido en un bicho, y lo que le preocupa es llegar tarde al trabajo. Proust moja una magdalena y le vuelve la infancia. Joyce y Woolf cuentan un solo día desde dentro de la cabeza. Ya no importa tanto qué pasa: importa quién lo vive.' },
{ from: 1948, to: 1985, seconds: 15, box: [-122, -45, 24, 56], text: 'América Latina escribe las novelas más leídas de su tiempo. En Comala todos están muertos y no lo saben. En Macondo llueve casi cinco años, una muchacha sube al cielo tendiendo sábanas y el ejército mata a tres mil huelguistas que nadie recuerda. La matanza, al menos, ocurrió, en 1928.' }
] },
{ short: 'El mundo contesta', title: 'Contar la propia historia', world: true, towns: ['ogidi', 'cairo', 'nai', 'dakar', 'calc', 'bombay', 'tokio', 'est', 'seul', 'pekin', 'hang', 'londres', 'ny', 'jar', 'joh', 'paris'],
events: [{ year: 1918, at: [116.4, 39.9], text: 'Lu Xun: Diario de un loco', kind: 'lugar', until: 1960, pulse: 4 }, { year: 1914, at: [139.69, 35.69], text: 'Soseki: Kokoro', kind: 'lugar', until: 1960, pulse: 4 }, { year: 1910, at: [88.36, 22.57], text: 'Tagore', kind: 'lugar', until: 1960, pulse: 4 }, { year: 1956.5, at: [31.24, 30.04], text: 'Mahfuz: Trilogía de El Cairo', kind: 'lugar', until: 2005, pulse: 4 }, { year: 1958, at: [7.1, 6.15], text: 'Achebe: Todo se desmorona', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1966, at: [32.53, 15.6], text: 'Tayeb Salih', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1979, at: [-17.4, 14.7], text: 'Mariama Bâ', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1981, at: [72.88, 19.07], text: 'Rushdie: Hijos de la medianoche', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1986, at: [36.8, -1.29], text: 'Ngũgĩ deja el inglés', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1987, at: [-74, 40.7], text: 'Toni Morrison: Beloved', kind: 'lugar', until: 2030, pulse: 4 }, { year: 2007, at: [126.98, 37.57], text: 'Han Kang: La vegetariana', kind: 'lugar', until: 2030, pulse: 4 }, { year: 1998, at: [28.97, 41.01], text: 'Pamuk', kind: 'lugar', until: 2030, pulse: 4 }],
key: [['dot', '#17573a', 'autores y obras']],
sure: 'Fechas de la primera edición. Es una selección: caben muy pocos. Los puntos están en la ciudad o el pueblo más unidos al autor o al libro.',
sources: ['Lu Xun', 'Natsume Sōseki', 'Naguib Mahfouz', 'Things Fall Apart', 'Chinua Achebe', 'Season of Migration to the North', 'So Long a Letter', "Midnight's Children", 'Toni Morrison', 'Han Kang'],
beats: [
{ from: 1905, to: 1955, seconds: 12, box: [20, -8, 146, 52], text: 'Lu Xun deja la medicina porque, dice, a China lo que le duele es el espíritu. Su loco lee entre las líneas de los clásicos una sola palabra: «comed hombres». Soseki retrata la soledad del que se ha hecho moderno deprisa. Tagore escribe de una mujer entre la casa y el mundo.' },
{ from: 1957, to: 2020, seconds: 15, box: [-88, -36, 146, 58], text: 'Achebe lee a Conrad y no se reconoce en sus africanos mudos. Escribe la misma historia desde la aldea, y al final un funcionario inglés piensa dedicarle a esa vida «un párrafo razonable». Morrison escribe sobre una madre que mata a su hija para que no sea esclava. Pasó de verdad, en 1856.' }
] }
] };
})();
