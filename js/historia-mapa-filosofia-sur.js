/* The philosophies of Africa and Latin America. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var AFRICA = [-20, -36, 52, 38], TODO = [-112, -42, 52, 52], AMERICA = [-120, -45, -32, 35];
(window.RELATOS = window.RELATOS || {})['filosofia-sur'] = {
title: 'El pensamiento de África y América', maps: ['mundo', 'africaancha', 'sudamerica', 'africa'], rank: 2,
lead: 'Consejos de un visir, poetas mexicas, un esclavo que fue profesor en Alemania y la palabra ubuntu. Cinco mapas.',
towns: [
[31.2, 29.9, [[-3000, 'Menfis', 4], [300, '', 0]], 'menfis'], [32.65, 25.7, [[-2000, 'Tebas', 5], [0, '', 0]], 'tebas'], [29.92, 31.2, [[-331, 'Alejandría', 5]], 'aleja'], [7.77, 36.9, [[-200, 'Hipona', 3], [450, '', 0]], 'hipona'], [10.18, 36.8, [[1230, 'Túnez', 4]], 'tunez'],
[38.72, 14.13, [[100, 'Aksum', 3]], 'aksum'], [-3, 16.77, [[1100, 'Tombuctú', 4]], 'tombu'], [-2.1, 4.87, [[1660, 'Axim', 2]], 'axim'], [4.27, 7.49, [[900, 'Ife', 3]], 'ife'], [-7.98, 11.38, [[1230, 'Kangaba', 2]], 'kanga'],
[-98.9, 19.51, [[1200, 'Texcoco', 3]], 'tex'], [-99.13, 19.43, [[1325, 'Tenochtitlan', 5], [1522, 'México', 5]], 'mexico'], [-71.97, -13.52, [[1200, 'Cuzco', 4]], 'cuzco'], [-77.04, -12.05, [[1535, 'Lima', 5]], 'lima'], [-70, 18.5, [[1498, 'Santo Domingo', 3]], 'sd'], [-92.6, 16.74, [[1528, 'Chiapas', 2]], 'chiapas'], [-82.4, 23.1, [[1519, 'La Habana', 4]], 'habana'], [-66.9, 10.5, [[1567, 'Caracas', 4]], 'caracas'], [-58.4, -34.6, [[1580, 'Buenos Aires', 5]], 'ba'], [-35, -8.05, [[1537, 'Recife', 4]], 'recife'], [-70.65, -33.45, [[1541, 'Santiago', 4]], 'santi'], [-71.5, -16.4, [[1540, 'Arequipa', 2]], 'areq'],
[-5.66, 40.96, [[1100, 'Salamanca', 3]], 'sala'], [-4.72, 41.65, [[1100, 'Valladolid', 3]], 'valla'], [11.97, 51.48, [[1694, 'Halle', 3]], 'halle'], [2.35, 48.86, [[200, 'París', 5]], 'paris'], [-61, 14.6, [[1635, 'Martinica', 2]], 'marti'], [-17.4, 14.7, [[1857, 'Dakar', 4]], 'dakar'], [3.06, 36.75, [[950, 'Argel', 4]], 'argel'], [-0.2, 5.56, [[1877, 'Acra', 4]], 'acra'], [27.9, -26.2, [[1886, 'Johannesburgo', 5]], 'joburg'], [36.82, -1.29, [[1899, 'Nairobi', 4]], 'nairobi'], [-76.8, 18, [[1692, 'Kingston', 3]], 'kingston'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [30.1, -1.95, [[1907, 'Kigali', 3]], 'kigali']
],
scenes: [
{ short: 'África antigua', title: 'Consejos de hace cuatro mil años', towns: ['menfis', 'tebas', 'aleja', 'hipona', 'aksum'],
polities: { 'Old Kingdom of Egypt': ['Egipto', '#d0a02a', []], 'Middle Kingdom of Egypt': ['Egipto', '#d0a02a', []], 'New Kingdom of Egypt': ['Egipto', '#d0a02a', []], 'Roman Empire': ['Imperio romano', '#c9709a', []], 'Kingdom of Kush': ['Kush', '#8a5a3a', []], 'Ptolemaic Kingdom': ['Ptolomeos', '#d0a02a', []] },
events: [{ year: -2350, at: [31.2, 29.9], text: 'Ptahhotep: escucha al ignorante', kind: 'lugar', until: -1900, pulse: 90 }, { year: -1850, at: [32.65, 25.7], text: 'el campesino elocuente', kind: 'lugar', until: -1300, pulse: 90 }, { year: 250, at: [29.92, 31.2], text: 'Orígenes y Plotino estudian aquí', kind: 'lugar', until: 420, pulse: 50 }, { year: 410, at: [7.77, 36.9], text: 'Agustín, obispo africano', kind: 'lugar', pulse: 40 }],
key: [['area', '#d0a02a', 'Egipto'], ['area', '#8a5a3a', 'Kush']],
sure: 'Los textos egipcios existen y están traducidos. La copia más antigua de Ptahhotep es de unos siglos después de su supuesta vida. Cuánto aprendieron los griegos en Egipto se discute mucho: ellos mismos decían que bastante.',
sources: ['The Maxims of Ptahhotep', 'The Eloquent Peasant', 'Maat', 'Ancient Egyptian philosophy', 'African philosophy', 'Origen', 'Augustine of Hippo'],
beats: [
{ from: -2420, to: -900, seconds: 13, box: [-8, 8, 48, 40], text: '«No te creas mucho por lo que sabes; pide consejo al ignorante igual que al sabio». Lo escribió un visir egipcio hace más de cuatro mil años. La palabra central es maat: verdad, justicia y equilibrio a la vez. El rey también la debe.' },
{ from: -880, to: 460, seconds: 13, text: 'En un cuento, a un campesino le roban el burro, y protesta tan bien que el juez lo retrasa a propósito para seguir oyéndolo. Siglos más tarde, el mayor pensador cristiano de Occidente, Agustín, nace en la actual Argelia, de madre seguramente bereber.' }
] },
{ short: 'América y su conquista', title: '¿Con qué derecho?', towns: ['tex', 'mexico', 'cuzco', 'lima', 'sd', 'chiapas', 'sala', 'valla', 'areq'],
polities: { 'Spanish Empire': ['Imperio español', '#d9b310', []], 'Aztec Triple Alliance': ['Triple Alianza', '#3f9a63', []], 'Inca Empire': ['Incas', '#8a6fc0', []], 'Crown of Castile': ['Castilla', '#d9b310', []] },
moves: [
{ path: [[-92, 17, 1546.8], [-80, 24, 1547], [-40, 33, 1547.3], [-6.5, 37, 1547.5], [-4.8, 41.5, 1550.6]], label: 'Las Casas vuelve a acusar', color: ROJO, icon: 'barco', width: 6, until: 1575 }
],
events: [{ year: 1450, at: [-98.9, 19.51], text: 'Nezahualcóyotl: ¿de verdad se vive?', kind: 'lugar', until: 1510, pulse: 12 }, { year: 1511.9, at: [-70, 18.5], text: 'Montesinos: «¿no son hombres?»', kind: 'lugar', until: 1538, pulse: 6 }, { year: 1539, at: [-5.66, 40.96], text: 'Vitoria: derecho de gentes', kind: 'lugar', until: 1575, pulse: 5 }, { year: 1550.7, at: [-4.72, 41.65], text: 'Valladolid, 1550', kind: 'batalla', until: 1600, pulse: 6 }, { year: 1615, at: [-77.04, -12.05], text: 'Guamán Poma escribe al rey', kind: 'lugar', until: 1680, pulse: 10 }, { year: 1691, at: [-99.13, 19.43], text: 'sor Juana defiende estudiar', kind: 'lugar', pulse: 6 }],
key: [['area', '#d9b310', 'Imperio español'], ['line', ROJO, 'viaje de Las Casas']],
sure: 'El debate de Valladolid está documentado y no tuvo un ganador declarado. Los poemas que se atribuyen a Nezahualcóyotl se escribieron después de la conquista, y varios historiadores dudan de que sean suyos.',
sources: ['Aztec philosophy', 'Nezahualcoyotl (tlatoani)', 'Antonio de Montesinos', 'Valladolid debate', 'Francisco de Vitoria', 'Bartolomé de las Casas', 'Juana Inés de la Cruz'],
beats: [
{ from: 1430, to: 1520, seconds: 12, box: AMERICA, text: 'Los sabios nahuas, los tlamatinime, preguntan en verso: «¿Acaso de verdad se vive en la tierra? No para siempre, solo un poco aquí». Como el suelo resbala, dicen, hay que buscar el punto medio y hacer bien tu oficio.' },
{ from: 1525, to: 1700, seconds: 14, box: [-112, -35, 5, 47], text: 'Un imperio se para a discutir si su conquista es justa, cosa rarísima. Sepúlveda usa a Aristóteles para decir que hay esclavos por naturaleza. Las Casas le contesta cinco días seguidos: «todas las naciones del mundo son hombres». Siguió la conquista, pero quedó escrita la idea de los derechos de todos.' }
] },
{ short: 'África escrita', title: 'Tombuctú, Etiopía y un africano en Halle', towns: ['tombu', 'aksum', 'axim', 'halle', 'ife', 'kanga', 'tunez', 'paris'],
polities: { 'Mali Empire': ['Malí', '#c9a24a', []], 'Songhai Empire': ['Songhai', '#c9704a', []], 'Ethiopian Empire': ['Etiopía', '#a3314f', []], 'Ottoman Empire': ['Otomanos', '#4f9a63', []], 'Ashanti Empire': ['Asante', '#d9b310', []], 'Oyo Empire': ['Oyo', '#8a6fc0', []] },
moves: [
{ path: [[-2.2, 4.6, 1706], [-18, 12, 1706.5], [-10, 44, 1707], [4, 52.5, 1707.3], [11.8, 51.6, 1727]], label: 'Anton Wilhelm Amo', color: ROJO, icon: 'barco', width: 6, until: 1746 },
{ path: [[4, 52.3, 1747], [-12, 43, 1747.5], [-18, 14, 1748], [-2.3, 4.6, 1748.5]], label: 'y vuelve a casa', color: ROJO, icon: 'barco', width: 5 }
],
events: [{ year: 1593, at: [-3, 16.77], text: 'Ahmed Baba, llevado preso a Marrakech', kind: 'batalla', until: 1650, pulse: 10 }, { year: 1667, at: [38.72, 14.13], text: 'Zera Yacob: piensa por ti (autoría discutida)', kind: 'lugar', until: 1725, pulse: 10 }, { year: 1450, at: [4.27, 7.49], text: 'Ifá: 256 capítulos de memoria', kind: 'lugar', until: 1600, pulse: 20 }],
key: [['line', ROJO, 'vida de Amo']],
sure: 'Amo y Ahmed Baba están documentados. Del tratado etíope de Zera Yacob se discute si es del siglo XVII o lo escribió un misionero italiano en el XIX. El saber de Ifá es oral, y no se puede fechar bien.',
sources: ['Ahmad Baba al Timbukti', 'Zera Yacob (philosopher)', 'Anton Wilhelm Amo', 'Ifá', 'Manden Charter', 'Timbuktu Manuscripts'],
beats: [
{ from: 1400, to: 1690, seconds: 13, box: [-22, -8, 48, 54], text: 'A Ahmed Baba los marroquíes le quitan 1.600 libros, y dice que su biblioteca era de las pequeñas. Escribe que nadie es esclavo por ser negro. En una cueva de Etiopía, según un texto muy discutido, un hombre llega solo a esto: Dios dio razón a todos, también a la mujer, que es igual al hombre.' },
{ from: 1700, to: 1790, seconds: 13, text: 'Anton Wilhelm Amo fue regalado de niño a un duque alemán. Estudió seis lenguas, defendió una tesis sobre los derechos de los africanos en Europa y enseñó en Halle y en Jena. Cuando se burlaron de él en un teatro, volvió a Ghana. Décadas después, Kant repetía que ningún africano había destacado en nada.' }
] },
{ short: 'Independencias', title: 'Nuestra América', towns: ['caracas', 'habana', 'mexico', 'lima', 'ba', 'santi', 'marti', 'paris', 'dakar', 'kingston', 'ny', 'acra', 'argel'],
polities: { 'Spanish Empire': ['Imperio español', '#d9b310', []], 'Gran Colombia': ['Gran Colombia', '#c9704a', []], 'French Africa': ['África francesa', '#5a78c4', []] },
moves: [
{ path: [[-60.5, 15, 1931], [-25, 38, 1931.4], [1.5, 47.8, 1931.8]], label: 'Césaire', color: VERDE, icon: 'barco', width: 5, until: 1948 },
{ path: [[-17, 15.5, 1928], [-14, 33, 1928.4], [1.8, 47.5, 1928.8]], label: 'Senghor', color: MORADO, icon: 'barco', width: 5, until: 1948 },
{ path: [[-76.5, 18.5, 1916], [-73, 30, 1916.1], [-73.8, 40, 1916.2]], label: 'Garvey', color: OCRE, icon: 'barco', width: 5, until: 1935 }
],
events: [{ year: 1819.1, at: [-66.9, 10.5], text: 'Bolívar: «no somos europeos ni indios»', kind: 'lugar', until: 1870, pulse: 8 }, { year: 1891, at: [-74, 40.7], text: 'Martí: Nuestra América, 1891', kind: 'lugar', until: 1913, pulse: 6 }, { year: 1928, at: [-77.04, -12.05], text: 'Mariátegui: «ni calco ni copia»', kind: 'lugar', pulse: 5 }, { year: 1925, at: [-99.13, 19.43], text: 'Vasconcelos: la raza cósmica', kind: 'lugar', pulse: 5 }, { year: 1935, at: [2.35, 48.86], text: 'nace la negritud', kind: 'lugar', pulse: 4 }],
key: [['line', VERDE, 'Aimé Césaire'], ['line', MORADO, 'Léopold Senghor'], ['line', OCRE, 'Marcus Garvey']],
sure: 'Hechos documentados. «La raza cósmica» celebra el mestizaje y a la vez contiene ideas racistas sobre indígenas y negros, y por eso hoy se lee con cuidado.',
sources: ['Simón Bolívar', 'José Martí', 'Our America (essay)', 'José Carlos Mariátegui', 'José Vasconcelos', 'Négritude', 'Aimé Césaire', 'Pan-Africanism'],
beats: [
{ from: 1808, to: 1900, seconds: 13, box: [-118, -40, 8, 52], text: 'Bolívar pregunta quiénes somos: ni europeos ni indios, algo en medio. Martí responde desde el exilio: el vino, de plátano; y si sale agrio, es nuestro vino. Conocer el país propio vale más que copiar el ajeno.' },
{ from: 1905, to: 1950, seconds: 14, text: 'En un pasillo de París se cruzan un estudiante de Martinica y otro de Senegal. Les han enseñado que África es un vacío. Toman el insulto, nègre, y hacen de él una bandera: negritud. En Lima, Mariátegui, en silla de ruedas, mira a la comunidad inca y busca un socialismo que no venga en barco.' }
] },
{ short: 'Hoy', title: 'Yo soy porque nosotros somos', towns: ['joburg', 'nairobi', 'acra', 'dakar', 'argel', 'kigali', 'ife', 'recife', 'mexico', 'ba', 'lima', 'santi', 'chiapas', 'cuzco'],
events: [{ year: 1961.9, at: [3.06, 36.75], text: 'Fanon: Los condenados de la tierra', kind: 'lugar', until: 1985, pulse: 4 }, { year: 1968, at: [-35, -8.05], text: 'Freire: Pedagogía del oprimido', kind: 'lugar', until: 1998, pulse: 4 }, { year: 1971, at: [-77.04, -12.05], text: 'teología de la liberación', kind: 'lugar', until: 1998, pulse: 4 }, { year: 1996, at: [27.9, -26.2], text: 'Comisión de la Verdad: ubuntu', kind: 'lugar', pulse: 4 }, { year: 1994, at: [-92.6, 16.74], text: 'zapatistas: «un mundo donde quepan muchos mundos»', kind: 'lugar', pulse: 4 }, { year: 2008.8, at: [-78.5, -0.2], text: 'Ecuador: derechos de la naturaleza', kind: 'lugar', pulse: 3 }, { year: 1977, at: [36.82, -1.29], text: 'Odera Oruka entrevista a sabios de aldea', kind: 'lugar', until: 1994, pulse: 4 }],
key: [['dot', '#17573a', 'libros, leyes y movimientos']],
sure: 'Hechos documentados. «Ubuntu» es una palabra antigua y su uso como filosofía es moderno, sobre todo del siglo XX. Hay pensadores africanos que avisan de que no hay una sola «filosofía africana», igual que no hay una sola europea.',
sources: ['Ubuntu philosophy', 'Paulo Freire', 'Liberation theology', 'Frantz Fanon', 'Henry Odera Oruka', 'Kwasi Wiredu', 'Sumak kawsay', 'Enrique Dussel'],
beats: [
{ from: 1955, to: 1985, seconds: 13, box: TODO, text: 'En el nordeste de Brasil, Freire enseña a leer a trescientos campesinos en cuarenta y cinco días, con las palabras de su trabajo: ladrillo, tierra, hambre. Quien lee su palabra lee su mundo. Los militares lo meten en la cárcel. En Kenia, Odera Oruka busca filósofos entre ancianos que no saben escribir, y los encuentra.' },
{ from: 1988, to: 2022, seconds: 14, text: 'Umuntu ngumuntu ngabantu: una persona es persona a través de otras personas. Con esa idea, Sudáfrica elige escuchar a las víctimas y perdonar a quien confiese. En los Andes, sumak kawsay, vivir bien, entra en la Constitución de Ecuador: no vivir mejor que otro, sino bien con los otros y con la tierra.' }
] }
] };
})();
