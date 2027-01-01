/* Tales that travelled, and theatre. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var VIEJO = [-12, 0, 140, 56];
(window.RELATOS = window.RELATOS || {})['cuentos-teatro'] = {
title: 'Cuentos que viajan y teatros del mundo', maps: ['mundo', 'asia', 'islam', 'europa', 'mediterraneo'], rank: 2,
lead: 'Un chacal indio que acaba en Toledo, una Cenicienta china, Sherezade y las máscaras de Atenas a Kioto. Cinco mapas.',
towns: [
[74.8, 34.1, [[200, 'Cachemira', 2], [1400, '', 0]], 'cache'], [44.58, 33.09, [[-100, 'Ctesifonte', 4], [750, '', 0]], 'ctes'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [-4.02, 39.86, [[-100, 'Toledo', 4]], 'toledo'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [31.24, 30.04, [[969, 'El Cairo', 5]], 'cairo'], [37.16, 36.2, [[-300, 'Alepo', 4]], 'alepo'], [2.35, 48.86, [[200, 'París', 5]], 'paris'], [26.9, 37.7, [[-700, 'Samos', 2], [300, '', 0]], 'samos'], [14.25, 40.85, [[-600, 'Nápoles', 4]], 'napo'], [11.26, 43.77, [[1000, 'Florencia', 4]], 'flor'], [9.49, 51.32, [[1000, 'Kassel', 3]], 'kassel'], [12.57, 55.68, [[1200, 'Copenhague', 4]], 'cope'], [108.3, 23, [[800, 'Nanning', 2]], 'nann'], [77.2, 28.6, [[1200, 'Delhi', 4]], 'delhi'],
[23.73, 37.98, [[-700, 'Atenas', 5], [300, 'Atenas', 2]], 'atenas'], [23.08, 37.6, [[-500, 'Epidauro', 2], [400, '', 0]], 'epi'], [15.28, 37.07, [[-733, 'Siracusa', 4]], 'sira'], [12.48, 41.9, [[-500, 'Roma', 5]], 'roma'], [75.77, 23.18, [[-500, 'Ujjain', 4]], 'ujj'], [4.81, 44.14, [[-40, 'Orange', 2]], 'orange'], [-6.34, 38.92, [[-25, 'Mérida', 3]], 'merida'],
[108.94, 34.34, [[-200, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [139.69, 35.69, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [135.5, 34.69, [[1583, 'Osaka', 4]], 'osaka'], [126.98, 37.57, [[1394, 'Seúl', 4]], 'seul'], [110.4, -7.8, [[850, 'Java', 2], [1755, 'Yogyakarta', 3]], 'java'], [76.3, 10, [[1000, 'Kerala', 2]], 'kerala'], [118.8, 32.06, [[230, 'Nankín', 4]], 'nank'],
[-0.12, 51.5, [[100, 'Londres', 5]], 'londres'], [-1.71, 52.19, [[1200, 'Stratford', 2]], 'strat'], [-3.7, 40.4, [[1561, 'Madrid', 4]], 'madrid'], [12.34, 45.44, [[800, 'Venecia', 4]], 'vene'], [10.4, 59.9, [[1624, 'Oslo', 3]], 'oslo'], [37.62, 55.75, [[1300, 'Moscú', 5]], 'moscu'], [13.4, 52.52, [[1240, 'Berlín', 5]], 'berlin'], [11.33, 50.98, [[1300, 'Weimar', 3]], 'weimar'], [-6.26, 53.35, [[841, 'Dublín', 4]], 'dublin'], [3.9, 6.9, [[1830, 'Abeokuta', 3]], 'abeo'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [-3.6, 37.18, [[1013, 'Granada', 3]], 'grana']
],
scenes: [
{ short: 'El libro de los animales', title: 'Un chacal cruza medio mundo', towns: ['cache', 'ctes', 'bagdad', 'toledo', 'const', 'paris', 'samos', 'cairo'],
moves: [
{ path: [[75, 34, 550], [65, 35, 555], [52, 35, 562], [44.7, 33.2, 570]], label: 'al persa', color: OCRE, icon: 'gente', width: 6, until: 740 },
{ path: [[44.6, 32.9, 745], [44.3, 33.3, 750]], label: 'al árabe: Calila y Dimna', color: VERDE, icon: 'gente', width: 6, until: 1000 },
{ path: [[44, 33.5, 1000], [37, 37, 1050], [29.2, 41, 1080]], label: 'al griego', color: MORADO, icon: 'gente', width: 5, until: 1400 },
{ path: [[43.5, 33, 1100], [31, 30.2, 1150], [5, 36, 1200], [-4, 39.7, 1251]], label: 'al castellano, 1251', color: ROJO, icon: 'gente', width: 6, until: 1500 },
{ path: [[10, 45, 1270], [5, 47, 1400], [2.5, 48.7, 1679]], label: 'a La Fontaine', color: AZUL, icon: 'gente', width: 5 }
],
key: [['line', OCRE, 'sánscrito a persa'], ['line', VERDE, 'persa a árabe'], ['line', ROJO, 'árabe a castellano'], ['line', AZUL, 'hacia Francia']],
sure: 'Las traducciones y sus fechas están muy bien estudiadas: se conocen más de doscientas versiones en unas cincuenta lenguas. La ruta hasta La Fontaine está simplificada: él mismo dio las gracias al «sabio indio Pilpay».',
sources: ['Panchatantra', 'Kalila wa-Dimna', 'Ibn al-Muqaffa\'', 'Jean de La Fontaine', "Aesop's Fables", 'Jataka tales'],
beats: [
{ from: 540, to: 990, seconds: 13, box: [22, 16, 86, 46], text: 'Un rey indio tiene tres hijos tontos. Un maestro promete espabilarlos en seis meses, y lo hace con cuentos de animales. El libro gusta tanto que el sah de Persia manda a su médico a robarlo. Ibn al-Muqaffa lo pasa al árabe; lo matarán a los 36 años.' },
{ from: 1000, to: 1700, seconds: 14, box: [-10, 26, 50, 54], text: 'En Toledo, el futuro Alfonso X lo manda traducir. La lechera que sueña con su cántaro viene de un brahmán indio que soñaba con un puchero de arroz. Son cuentos para sobrevivir en la corte: el fuerte no siempre gana, el que adula es peligroso.' }
] },
{ short: 'Sherezade', title: 'Mil y una noches, y Cenicienta', towns: ['bagdad', 'cairo', 'alepo', 'paris', 'delhi', 'nann', 'napo', 'kassel', 'cope', 'flor', 'const'],
moves: [
{ path: [[72, 26, 850], [56, 32, 880], [45, 33.2, 900]], label: 'cuentos de India y Persia', color: OCRE, icon: 'gente', rough: true, width: 5, until: 1250 },
{ path: [[44, 33, 1000], [37, 34, 1100], [31.3, 30.2, 1250]], label: 'a El Cairo', color: VERDE, icon: 'gente', rough: true, width: 6, until: 1650 },
{ path: [[37, 36, 1701], [25, 35, 1702], [6, 43.2, 1703], [2.5, 48.7, 1704]], label: 'Galland los traduce', color: ROJO, icon: 'barco', width: 6 },
{ path: [[107, 24, 860], [85, 38, 1000], [45, 38, 1300], [15, 41.2, 1600]], label: 'la zapatilla perdida', color: MORADO, icon: 'gente', rough: true, width: 4, until: 1720 }
],
events: [{ year: 860, at: [108.3, 23], text: 'Ye Xian, la Cenicienta china', kind: 'lugar', until: 1200, pulse: 25 }, { year: 1634, at: [14.25, 40.85], text: 'Basile: la Gata Cenicienta', kind: 'lugar', until: 1760, pulse: 12 }, { year: 1812, at: [9.49, 51.32], text: 'los Grimm, 1812', kind: 'lugar', pulse: 8 }, { year: 1837, at: [12.57, 55.68], text: 'Andersen', kind: 'lugar', pulse: 8 }],
key: [['line', OCRE, 'origen de los cuentos'], ['line', VERDE, 'recopilación árabe'], ['line', ROJO, 'viaje a Francia'], ['line', MORADO, 'Cenicienta, ruta supuesta']],
sure: 'Hay un fragmento de las Noches del siglo IX. Aladino y Alí Babá no estaban en los manuscritos: se los contó a Galland en París un joven de Alepo, Hanna Diyab. Que la Cenicienta china sea antepasada de la europea es posible, no seguro.',
sources: ['One Thousand and One Nights', 'Antoine Galland', 'Hanna Diyab', 'Ye Xian', 'Giambattista Basile', "Grimms' Fairy Tales", 'Hans Christian Andersen'],
beats: [
{ from: 845, to: 1400, seconds: 14, box: [22, 8, 116, 46], text: 'Un rey mata cada mañana a la mujer con la que se casó. Sherezade se ofrece. Por la noche empieza un cuento y lo deja a medias; el rey quiere saber cómo sigue. Así mil noches. Es una mujer que salva a las demás contando.' },
{ from: 1450, to: 1850, seconds: 14, box: [-6, 26, 50, 58], text: 'Galland publica las Noches en París y Europa se vuelve loca por Oriente. En Kassel, los Grimm escuchan a vecinas cultas y a la hija de un tabernero, no a campesinas de bosque. En sus primeras versiones las malas eran las madres; les pareció demasiado y las cambiaron por madrastras.' }
] },
{ short: 'Nace el teatro', title: 'Una cabra, un dios y quince mil personas', towns: ['atenas', 'epi', 'sira', 'roma', 'ujj', 'orange', 'merida', 'samos'],
polities: { 'Roman Republic': ['Roma', '#c9709a', []], 'Roman Empire': ['Imperio romano', '#c9709a', []], 'Gupta Empire': ['Imperio gupta', '#e08a1e', []] },
dots: [{ from: -340, color: '#8a4a10', at: [[27.34, 37.94, 'Éfeso'], [31.17, 36.94, 'Aspendos'], [35.9, 31.95, ''], [12.5, 32.8, 'Sabratha'], [4.63, 43.68, 'Arlés'], [-0.99, 37.6, 'Cartagena']] }],
events: [{ year: -458, at: [23.73, 37.98], text: 'Esquilo: la Orestíada', kind: 'lugar', until: -432, pulse: 10 }, { year: -429, at: [23.73, 37.98], text: 'Sófocles: Edipo rey', kind: 'lugar', until: -405, pulse: 10 }, { year: 420, at: [75.77, 23.18], text: 'Kalidasa: Shakuntala', kind: 'lugar', pulse: 20 }],
key: [['dot', '#8a4a10', 'teatros griegos y romanos'], ['area', '#c9709a', 'Roma'], ['area', '#e08a1e', 'Imperio gupta']],
sure: 'Las fechas de las obras griegas las dan inscripciones y son bastante seguras. Se conservan unas 32 tragedias de más de mil. Cuándo vivió Kalidasa se discute: los siglos IV o V son lo más aceptado.',
sources: ['Theatre of ancient Greece', 'Aeschylus', 'Sophocles', 'Euripides', 'Aristophanes', 'Sanskrit drama', 'Natya Shastra', 'Shakuntala (play)'],
beats: [
{ from: -535, to: -330, seconds: 14, box: [9, 32, 34, 43], text: 'Tragedia quiere decir canto de la cabra. En la fiesta de Dioniso, toda Atenas se sienta a ver cómo Edipo descubre que el asesino que busca es él. Eurípides, recién vencida Melos, pone en escena a las mujeres esclavizadas por los griegos, delante de quienes lo habían votado.' },
{ from: -300, to: 480, seconds: 13, box: [-9, 6, 90, 50], text: 'Roma llena el mapa de teatros de piedra y prefiere la comedia y el circo. En la India, un tratado dice que el arte no copia las emociones: las cocina, y el público las saborea. Hay ocho sabores. En «Shakuntala», un rey pierde la memoria de su amor y la recupera con un anillo.' }
] },
{ short: 'Máscaras de Asia', title: 'Nō, kabuki, ópera y sombras', towns: ['changan', 'pekin', 'kioto', 'tokio', 'osaka', 'seul', 'java', 'kerala', 'nank'],
polities: { 'Yuan Dynasty': ['Imperio mongol', GRIS, []], 'Ming Dynasty': ['China', '#c2452d', []], 'Qing Dynasty': ['China', '#c2452d', []], 'Ashikaga Shogunate': ['Japón', '#d9748f', []], 'Tokugawa Shogunate': ['Japón', '#d9748f', []], 'Joseon': ['Corea', '#6a8fbf', []], 'Mughal Empire': ['Imperio mogol', '#6aa84f', []], 'Majapahit': ['Majapahit', '#c9a24a', []] },
events: [{ year: 1290, at: [116.4, 39.9], text: 'Guan Hanqing: la injusticia de Dou E', kind: 'lugar', until: 1400, pulse: 15 }, { year: 1374, at: [135.77, 35.01], text: 'Zeami y el teatro nō', kind: 'lugar', until: 1560, pulse: 15 }, { year: 1598, at: [118.8, 32.06], text: 'Tang Xianzu: el Pabellón de las Peonías', kind: 'lugar', until: 1700, pulse: 12 }, { year: 1603, at: [135.77, 35.01], text: 'Okuni inventa el kabuki', kind: 'lugar', until: 1700, pulse: 12 }, { year: 1703, at: [135.5, 34.69], text: 'Chikamatsu, muñecos en Osaka', kind: 'lugar', until: 1800, pulse: 12 }, { year: 1790, at: [116.4, 39.9], text: 'ópera de Pekín', kind: 'lugar', pulse: 12 }, { year: 1650, at: [76.3, 10], text: 'kathakali', kind: 'lugar', pulse: 15 }, { year: 1400, at: [110.4, -7.8], text: 'wayang, teatro de sombras', kind: 'lugar', pulse: 20 }],
key: [['area', '#c2452d', 'China'], ['area', '#d9748f', 'Japón']],
sure: 'Las fechas de autores y obras son buenas. El origen del teatro de sombras es más antiguo y menos claro: hay textos javaneses que lo citan ya hacia el año 900.',
sources: ['Guan Hanqing', 'Zeami Motokiyo', 'Noh', 'The Peony Pavilion', 'Izumo no Okuni', 'Kabuki', 'Chikamatsu Monzaemon', 'Peking opera', 'Wayang'],
beats: [
{ from: 1270, to: 1580, seconds: 13, box: [70, -12, 146, 46], text: 'Bajo los mongoles, los letrados chinos se quedan sin trabajo y escriben teatro. Dou E, ejecutada siendo inocente, anuncia que nevará en pleno verano, y nieva. En Japón, Zeami enseña que el actor de nō debe moverse con siete décimas partes de lo que siente.' },
{ from: 1590, to: 1830, seconds: 14, text: 'El kabuki lo inventa una mujer, Okuni, bailando en el lecho seco de un río. El Gobierno prohíbe enseguida que actúen mujeres, y hasta hoy los papeles femeninos los hacen hombres. En Osaka, Chikamatsu escribe para muñecos sobre tenderos que se suicidan por amor.' }
] },
{ short: 'De Shakespeare a Soyinka', title: 'El mundo entero es un escenario', world: true, towns: ['londres', 'strat', 'madrid', 'paris', 'vene', 'weimar', 'oslo', 'moscu', 'berlin', 'dublin', 'abeo', 'ny', 'grana', 'tokio', 'kioto'],
dots: [{ from: 1601, color: '#a3271b', at: [[-0.12, 51.5, '']] }, { from: 1614, color: '#a3271b', at: [[-3.7, 40.4, '']] }, { from: 1664, color: '#a3271b', at: [[2.35, 48.86, '']] }],
events: [{ year: 1601, at: [-0.12, 51.5], text: 'Hamlet, hacia 1601', kind: 'lugar', until: 1680, pulse: 8 }, { year: 1635, at: [-3.7, 40.4], text: 'Lope y Calderón', kind: 'lugar', until: 1710, pulse: 8 }, { year: 1664, at: [2.35, 48.86], text: 'Molière: Tartufo, prohibido', kind: 'lugar', until: 1770, pulse: 8 }, { year: 1808, at: [11.33, 50.98], text: 'Goethe: Fausto', kind: 'lugar', until: 1870, pulse: 8 }, { year: 1879, at: [10.4, 59.9], text: 'Ibsen: Casa de muñecas', kind: 'lugar', until: 1940, pulse: 6 }, { year: 1904, at: [37.62, 55.75], text: 'Chéjov: El jardín de los cerezos', kind: 'lugar', until: 1960, pulse: 6 }, { year: 1936, at: [-3.6, 37.18], text: 'Lorca: La casa de Bernarda Alba', kind: 'lugar', until: 1985, pulse: 6 }, { year: 1953, at: [2.35, 48.86], text: 'Beckett: Esperando a Godot', kind: 'lugar', until: 2000, pulse: 5 }, { year: 1975, at: [3.9, 6.9], text: 'Soyinka: La muerte y el caballero del rey', kind: 'lugar', pulse: 5 }],
key: [['dot', '#17573a', 'estrenos y obras']],
sure: 'Las fechas son las de escritura o estreno, con dudas de un año en Shakespeare. Que Shakespeare fuera otra persona es una idea popular que casi ningún especialista defiende.',
sources: ['William Shakespeare', 'Globe Theatre', 'Lope de Vega', 'Pedro Calderón de la Barca', 'Molière', "A Doll's House", 'Anton Chekhov', 'Bertolt Brecht', 'Samuel Beckett', 'Wole Soyinka'],
beats: [
{ from: 1590, to: 1800, seconds: 14, box: [-16, 34, 42, 62], text: 'En Londres y en Madrid, a la vez, el teatro es el cine: entra el duque y entra el aguador. Hamlet duda. Segismundo, encerrado en una torre, se pregunta si la vida es sueño. En España las mujeres sí suben al escenario; en Inglaterra, Julieta era un chico.' },
{ from: 1805, to: 2000, seconds: 15, box: [-90, -5, 60, 64], text: 'Nora cierra la puerta y deja a su marido, y media Europa se escandaliza del portazo. Brecht quiere que pienses y no que llores. Dos vagabundos esperan a Godot, que no viene. Soyinka junta la tragedia griega con los tambores yorubas, y en 1986 es el primer africano en ganar el Nobel de Literatura.' }
] }
] };
})();
