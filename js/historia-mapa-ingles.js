/* From the Germanic tribes to world English. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var GER = '#4a86c5', CEL = '#3f9a63', NOR = '#8a6fc0', FRA = '#c9709a', ALE = '#c9a24a', HOL = '#d08a1e';
var ISLAS = [-10.5, 49.5, 12, 59], TIERRA = [-130, -45, 178, 62];
(window.RELATOS = window.RELATOS || {})['ingles'] = {
title: 'El inglés y las lenguas germánicas', maps: ['mundo', 'europa', 'oeste'], rank: 2,
lead: 'Una lengua de granjeros conquistada dos veces que acabó siendo la segunda de todo el mundo. Cinco mapas.',
towns: [
[9.55, 54.3, [[0, 'Anglia', 2], [700, '', 0]], 'anglia'], [-0.12, 51.5, [[50, 'Londres', 5]], 'londres'], [-1.08, 53.96, [[71, 'York', 4]], 'york'], [-1.31, 51.06, [[600, 'Winchester', 3]], 'win'], [1.08, 51.28, [[50, 'Canterbury', 3]], 'cant'], [-1.68, 55.67, [[635, 'Lindisfarne', 2]], 'lindis'], [12.48, 55.7, [[1167, 'Copenhague', 4]], 'cope'], [1.1, 49.44, [[900, 'Ruan', 3]], 'ruan'], [0.57, 50.85, [[1066, 'Hastings', 2], [1400, '', 0]], 'hast'], [-3.19, 55.95, [[1100, 'Edimburgo', 4]], 'edim'], [-6.26, 53.35, [[841, 'Dublín', 4]], 'dublin'], [-1.26, 51.75, [[1167, 'Oxford', 3]], 'oxford'], [-4.27, 52.3, [[1000, 'Gales', 2]], 'gales'],
[17.64, 59.86, [[700, 'Upsala', 2]], 'upsala'], [12.65, 51.87, [[1502, 'Wittenberg', 3]], 'witt'], [4.9, 52.37, [[1300, 'Ámsterdam', 4]], 'ams'], [-22, 64.1, [[930, 'Islandia', 2]], 'isl'], [28, 43.9, [[350, 'godos de Ulfilas', 2], [500, '', 0]], 'ulfi'],
[-76.8, 37.2, [[1607, 'Jamestown', 2], [1750, '', 0]], 'james'], [-71.06, 42.36, [[1630, 'Boston', 4]], 'boston'], [-74, 40.7, [[1664, 'Nueva York', 5]], 'ny'], [-76.8, 18, [[1692, 'Kingston', 3]], 'kingston'], [88.36, 22.57, [[1690, 'Calcuta', 5]], 'calcuta'], [151.2, -33.9, [[1788, 'Sídney', 4]], 'sidney'], [18.4, -33.9, [[1652, 'Ciudad del Cabo', 4]], 'cabo'], [3.4, 6.5, [[1862, 'Lagos', 5]], 'lagos'], [103.8, 1.35, [[1819, 'Singapur', 4]], 'sing'], [-118.3, 34.1, [[1910, 'Hollywood', 4]], 'holly'], [-79.4, 43.7, [[1834, 'Toronto', 4]], 'toronto'], [174.8, -41.3, [[1840, 'Wellington', 3]], 'well'], [72.88, 19.08, [[1670, 'Bombay', 5]], 'bombay']
],
scenes: [
{ short: 'Anglos y sajones', title: 'Unos barcos desde Dinamarca', towns: ['anglia', 'londres', 'york', 'cant', 'lindis', 'upsala', 'win', 'gales'],
areas: [{ label: 'germánicas', color: GER, grow: 90, names: [[9.5, 52.6, 360]], at: [[9.5, 55.5, 230, 200], [9, 52.5, 300, 200], [15, 59, 330, 200], [7.5, 60.5, 260, 200], [6, 51, 170, 200]] }, { label: 'inglés antiguo', color: GER, grow: 90, names: [[-1.2, 52.9, 560]], at: [[0.8, 51.9, 110, 450], [-0.6, 53.3, 120, 480], [-1.3, 51.5, 110, 500], [-1.4, 54.7, 110, 550], [-2.3, 52.7, 90, 600], [-2.6, 55.6, 90, 640]] }, { label: 'celtas', color: CEL, grow: 90, names: [[-7.8, 53.2, 360], [-4, 57.5, 360], [-4, 51.9, 500]], at: [[-8, 53.3, 230, 300], [-4.3, 57, 190, 300], [-4, 52.3, 110, 300], [-4.5, 50.5, 80, 300, 900], [-1, 52.5, 230, 300, 480], [-3, 54.8, 90, 300, 760], [-3, 48.2, 110, 480]] }],
moves: [
{ path: [[9, 54.5, 440], [5, 54, 445], [1.5, 52.5, 455], [-0.5, 52.5, 480]], label: 'anglos', color: AZUL, icon: 'barco', width: 6, until: 680 },
{ path: [[8.5, 53.5, 445], [4, 52.5, 450], [1, 51.2, 460], [-1, 51.2, 490]], label: 'sajones', color: AZUL, icon: 'barco', width: 6, until: 680 },
{ path: [[-4.5, 50.3, 500], [-4, 49.2, 510], [-3, 48.3, 520]], label: 'britanos a Bretaña', color: VERDE, icon: 'barco', width: 4, until: 700 }
],
key: [['area', GER, 'lenguas germánicas'], ['area', CEL, 'lenguas celtas']],
sure: 'Que hubo migración es seguro, y la genética antigua apunta a que fue numerosa. Cómo fue, si más invasión o más mezcla, se discute. La crónica que habla de los jefes Hengist y Horsa es muy posterior.',
sources: ['Anglo-Saxon settlement of Britain', 'Old English', 'Germanic languages', 'Common Brittonic', 'Beowulf', 'Gothic Bible'],
beats: [
{ from: 340, to: 500, seconds: 12, box: [-11, 47, 22, 62], text: 'Roma se va de Britania. Desde Dinamarca y Alemania llegan anglos, sajones y jutos. Anglia es la tierra de los anglos, y de ahí England. Empujan el celta hacia Gales, Cornualles y Escocia, y algunos britanos cruzan el mar a Bretaña.' },
{ from: 510, to: 780, seconds: 12, box: ISLAS, text: 'Las palabras más usadas del inglés son las de entonces: house, water, man, eat, drink, love. Del celta casi no tomó nada, salvo nombres de ríos: Támesis, Avon. Avon significa río, así que el río Avon es el río Río.' }
] },
{ short: 'Dos conquistas', title: 'Vikingos en la cocina, normandos en la mesa', towns: ['londres', 'york', 'win', 'cant', 'lindis', 'cope', 'ruan', 'hast', 'edim', 'dublin', 'oxford', 'gales', 'isl'],
polities: { 'Danelaw': ['Danelaw', NOR, []], 'Kingdom of Wessex': ['Wessex', GER, []], 'Kingdom of Mercia': ['Mercia', '#7fa3c9', []], 'Kingdom of Northumbria': ['Northumbria', '#6f8fb0', []], 'Kingdom of England': ['Inglaterra', GER, []], 'Duchy of Normandy': ['Normandía', FRA, []], 'Kingdom of France': ['Francia', '#d9b0c4', []] },
moves: [
{ path: [[6, 58, 792], [1, 57, 792.5], [-1.5, 55.7, 793]], label: 'vikingos', color: MORADO, icon: 'barco', width: 6, until: 890 },
{ path: [[9, 56, 865], [4, 54.5, 865.5], [-0.8, 54, 866]], label: 'el gran ejército', color: MORADO, icon: 'barco', width: 6, until: 990 },
{ path: [[0.5, 49.6, 1066], [0.5, 50.3, 1066.3], [0.5, 50.9, 1066.6], [-0.1, 51.5, 1066.9]], label: 'Guillermo', color: ROJO, icon: 'ejercito', width: 7, until: 1240 }
],
events: [{ year: 1362, at: [-0.12, 51.5], text: 'los tribunales vuelven al inglés, 1362', kind: 'lugar', pulse: 12 }],
key: [['area', NOR, 'zona danesa'], ['area', GER, 'anglosajones e Inglaterra'], ['area', FRA, 'Normandía']],
sure: 'Hechos y fechas bien conocidos. Cuánto simplificó el danés la gramática inglesa es una idea muy extendida, pero se sigue discutiendo.',
sources: ['Danelaw', 'Norman Conquest', 'Middle English', 'Anglo-Norman language', 'List of English words of French origin', 'Geoffrey Chaucer'],
beats: [
{ from: 785, to: 1030, seconds: 14, box: ISLAS, text: 'Los daneses saquean, y luego se casan y labran. Danés e inglés se parecen tanto que se entienden quitando las terminaciones. El inglés pierde casi toda su gramática y gana sky, egg, knife y hasta they.' },
{ from: 1040, to: 1420, seconds: 15, text: 'En 1066 manda un duque que habla francés. Durante tres siglos, el que cría el animal habla inglés y el que se lo come, francés: por eso cow es la vaca y beef la ternera del plato. La mitad de las palabras inglesas tiene origen latino.' }
] },
{ short: 'La imprenta y Lutero', title: 'Cada país fabrica su lengua', towns: ['londres', 'oxford', 'edim', 'dublin', 'witt', 'ams', 'cope', 'upsala', 'isl', 'gales', 'york'],
areas: [
{ label: 'inglés', color: GER, grow: 60, names: [[-1.5, 52.8, 1400]], at: [[-1.3, 52.2, 210, 1300], [-1.8, 54.4, 130, 1300], [-3, 55.6, 120, 1300], [-2.3, 57.2, 60, 1400], [-6.5, 54.4, 80, 1610], [-6.5, 53, 90, 1650], [-4.5, 50.5, 80, 1500], [-8, 52.6, 160, 1830]] },
{ label: 'celtas', color: CEL, grow: 60, names: [[-8.6, 53.6, 1400, 1840], [-5, 57.5, 1400, 1760]], at: [[-8, 53.3, 220, 1300, 1830], [-9.6, 53.3, 60, 1300], [-4.8, 57.3, 140, 1300, 1780], [-6.5, 57.7, 70, 1300], [-3.9, 52.4, 100, 1300]] },
{ label: 'bajo alemán', color: '#a9b04a', grow: 60, names: [[10, 53.4, 1400, 1700]], at: [[9.5, 53, 220, 1300, 1750], [13.5, 53.5, 180, 1300, 1700]] },
{ label: 'alemán', color: ALE, grow: 60, names: [[10.8, 50, 1400]], at: [[10.5, 49.5, 300, 1300], [14, 47.8, 170, 1300], [12.5, 51.5, 190, 1480], [9.5, 53, 200, 1700], [13.5, 53.3, 180, 1680]] },
{ label: 'neerlandés', color: HOL, grow: 60, names: [[4.4, 51.9, 1400]], at: [[5, 52, 130, 1300], [3.8, 51, 80, 1300]] },
{ label: 'nórdicas', color: NOR, grow: 60, names: [[14, 58.6, 1400]], at: [[9.5, 56, 150, 1300], [14.5, 58.5, 260, 1300], [9, 60.5, 270, 1300], [-19, 64.8, 220, 1300]] }],
events: [{ year: 1476, at: [-0.12, 51.5], text: 'Caxton imprime en inglés', kind: 'lugar', until: 1570, pulse: 12 }, { year: 1522, at: [12.65, 51.87], text: 'Lutero traduce la Biblia', kind: 'lugar', until: 1640, pulse: 12 }, { year: 1847, at: [-8.8, 53], text: 'la Gran Hambruna hunde el irlandés', kind: 'batalla', pulse: 6 }],
key: [['area', GER, 'inglés'], ['area', CEL, 'celtas'], ['area', ALE, 'alemán'], ['area', HOL, 'neerlandés'], ['area', NOR, 'escandinavas']],
sure: 'Los textos son seguros, las manchas aproximadas: entre el alemán y el neerlandés se pasaba sin frontera clara. El cambio de las vocales inglesas duró del siglo XIV al XVIII, y nadie sabe bien por qué ocurrió.',
sources: ['Great Vowel Shift', 'William Caxton', 'Luther Bible', 'King James Version', 'Early Modern English', 'Irish language', 'Low German'],
beats: [
{ from: 1395, to: 1620, seconds: 14, box: [-11, 47, 20, 61], text: '¿Por qué el inglés se escribe de una forma y se dice de otra? Porque la imprenta fijó la ortografía justo cuando estaban cambiando todas las vocales. Knight se pronunciaba entero, con ka y con ge.' },
{ from: 1625, to: 1860, seconds: 14, text: 'Lutero busca un alemán que entiendan en todas partes y escucha «a la madre en casa y al hombre en el mercado». Shakespeare y la Biblia del rey Jacobo dan al inglés sus frases. En Irlanda, el hambre mata o embarca a quienes hablaban irlandés.' }
] },
{ short: 'El Imperio', title: 'De seis millones a una cuarta parte del mapa', world: true, towns: ['londres', 'james', 'boston', 'ny', 'kingston', 'calcuta', 'sidney', 'cabo', 'lagos', 'sing', 'toronto', 'well', 'ams', 'bombay'],
polities: { 'British Empire': ['', GER, []], 'British Colonial Empire': ['', GER, []], 'United States of America': ['Estados Unidos', '#5a78c4', []], 'British Raj': ['India británica', '#7fa3c9', []], 'Canada': ['Canadá', GER, []], 'Kingdom of England': ['', GER, []] },
moves: [
{ path: [[-4, 50.3, 1607], [-40, 45, 1615], [-72, 40, 1630]], label: 'colonos', color: AZUL, icon: 'barco', width: 6, until: 1840 },
{ path: [[2, 6, 1660], [-25, 8, 1670], [-60, 14, 1680], [-76.5, 18, 1690]], label: 'esclavos', color: OCRE, icon: 'barco', width: 5, until: 1835 },
{ path: [[-5, 49.5, 1787.4], [-25, -15, 1787.7], [20, -38, 1787.8], [110, -42, 1788], [151, -34, 1788.1]], label: 'presos', color: MORADO, icon: 'barco', width: 5, until: 1870 },
{ path: [[5, 52, 1652], [-20, 5, 1653], [18, -33.5, 1654]], label: 'neerlandés: afrikáans', color: HOL, icon: 'barco', width: 4, until: 1830 }
],
events: [{ year: 1835.1, at: [88.36, 22.57], text: 'Macaulay: escuela en inglés, 1835', kind: 'lugar', until: 1905, pulse: 7 }],
key: [['area', GER, 'Imperio británico'], ['area', '#5a78c4', 'Estados Unidos'], ['line', AZUL, 'colonos'], ['line', OCRE, 'esclavos'], ['line', MORADO, 'presos']],
sure: 'Las fronteras son las del Imperio, no las de la lengua: en la India o Nigeria el inglés lo hablaba una élite muy pequeña. Hacia 1600 lo hablaban en total unos cuatro o cinco millones de personas.',
sources: ['English-speaking world', 'British Empire', 'Macaulayism', 'Jamaican Patois', 'Australian English', 'Afrikaans', 'Noah Webster'],
beats: [
{ from: 1600, to: 1780, seconds: 13, box: TIERRA, text: 'Cuando muere Shakespeare, el inglés no sirve de nada fuera de su isla. Después viajan puritanos, piratas, esclavos y presos. En Jamaica, los africanos hacen con sus palabras una lengua propia, el patois.' },
{ from: 1785, to: 1912, seconds: 14, text: 'El inglés toma de todos: pijama, champú y bungaló de la India; canguro de Australia; tabú de Tonga. Webster quita la u de colour para que América escriba distinto. En la India, Londres quiere formar «indios de sangre, ingleses de gusto».' }
] },
{ short: 'Lengua del mundo', title: 'Lo hablan más extranjeros que nativos', world: true, towns: ['londres', 'ny', 'holly', 'lagos', 'bombay', 'sing', 'sidney', 'toronto', 'kingston', 'cabo', 'well'],
areas: [
{ label: 'lengua materna', color: GER, grow: 20, names: [[-98, 41, 1900], [134, -25, 1900]], at: [[-2, 53.5, 380, 1800], [-7.5, 53.3, 160, 1850], [-76, 40, 520, 1750], [-88, 38, 640, 1840], [-100, 40, 720, 1880], [-115, 40, 720, 1890], [-98, 51, 620, 1900], [-115, 52, 560, 1900], [-80, 47, 380, 1860], [-150, 63, 480, 1900], [148, -32, 620, 1860], [118, -31, 420, 1890], [133, -25, 720, 1920], [174, -40, 330, 1860], [-77, 18, 110, 1800]] },
{ label: 'oficial o de escuela', color: '#8fc3c9', grow: 25, names: [[78, 21.5, 1948], [8, 10.5, 1955]], at: [[78, 24, 720, 1900], [78, 14, 520, 1900], [70, 29, 480, 1900], [8, 9, 460, 1930], [-1, 8, 260, 1930], [36, 0, 480, 1930], [29, -15, 520, 1930], [24, -29, 460, 1900], [103, 3, 260, 1930], [122, 13, 420, 1930]] }],
events: [{ year: 1945.5, at: [-74, 40.7], text: 'Estados Unidos, primera potencia', kind: 'lugar', until: 1980, pulse: 5 }, { year: 1991, at: [6.05, 46.2], text: 'la web, 1991', kind: 'lugar', pulse: 4 }],
key: [['area', GER, 'lengua materna de la mayoría'], ['area', '#8fc3c9', 'oficial o de escuela']],
sure: 'Se calcula que lo hablan unos 1.500 millones de personas, y solo unos 400 millones como lengua materna. Las cifras de segunda lengua dependen mucho de qué se entienda por hablar.',
sources: ['English as a lingua franca', 'World Englishes', 'Nigerian Pidgin', 'Indian English', 'Ngũgĩ wa Thiong\'o', 'Frisian languages'],
beats: [
{ from: 1915, to: 1970, seconds: 12, box: TIERRA, text: 'El Imperio cae y la lengua se queda. En Nigeria, con quinientas lenguas, o en la India, con cientos, es la que no es de nadie. Y detrás vienen el cine, el rock, los aviones y los ordenadores de Estados Unidos.' },
{ from: 1975, to: 2024, seconds: 14, text: 'Un piloto coreano habla en inglés con una torre de Brasil. Hay escritores que lo usan para contar su país, como Achebe, y otros que lo dejan, como Ngugi, que volvió al kikuyu: escribir en la lengua del amo, decía, era seguir preso.' }
] }
] };
// The spots of the widest maps, larger so that they can be seen: map index, times.
[[4, 1.55]].forEach(function (x) {
    window.RELATOS['ingles'].scenes[x[0]].areas.forEach(function (a) { a.at.forEach(function (p) { p[2] = Math.round(p[2] * x[1]); }); });
});
})();
