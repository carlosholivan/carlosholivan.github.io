/* The stories that each people told about the gods and the start of the world. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', TURQUESA = '#0f6470';
(window.RELATOS = window.RELATOS || {})['mitos'] = {
title: 'Mitos del mundo', maps: ['mundo', 'africaancha', 'europa', 'oriente', 'mesoamerica', 'china', 'japon'], rank: 2,
lead: 'Qué contaba cada pueblo sobre los dioses, el diluvio, la muerte y el principio de todo, y por qué muchas historias se parecen. Ocho mapas.',
towns: [
[45.64, 31.32, [[-3300, 'Uruk', 4], [200, '', 0]], 'uruk'], [44.42, 32.54, [[-1900, 'Babilonia', 5], [0, '', 0]], 'babilonia'], [43.13, 36.36, [[-900, 'Nínive', 4], [-610, '', 0]], 'ninive'], [31.92, 26.18, [[-3000, 'Abidos', 3], [300, '', 0]], 'abidos'], [32.65, 25.7, [[-2000, 'Tebas', 4], [0, '', 0]], 'tebas'], [35.78, 35.6, [[-1800, 'Ugarit', 3], [-1180, '', 0]], 'ugarit'], [34.61, 40.02, [[-1650, 'Hattusa', 4], [-1180, '', 0]], 'hattusa'], [50.55, 26.2, [[-2300, 'Dilmun', 2], [-600, '', 0]], 'dilmun'],
[23.73, 37.97, [[-1400, 'Atenas', 4]], 'atenas'], [26.24, 39.96, [[-3000, 'Troya', 3], [400, '', 0]], 'troya'], [22.5, 38.48, [[-800, 'Delfos', 3], [390, '', 0]], 'delfos'], [25.16, 35.3, [[-1900, 'Cnosos', 3], [-1350, '', 0]], 'cnosos'], [20.68, 38.38, [[-1000, 'Ítaca', 2]], 'itaca'], [12.48, 41.9, [[-753, 'Roma', 4]], 'roma'],
[17.63, 59.9, [[500, 'Upsala', 3]], 'upsala'], [-21.1, 64.25, [[930, 'Thingvellir', 2]], 'thing'], [-6.61, 53.58, [[-500, 'Tara', 2], [1000, '', 0]], 'tara'], [30.52, 50.45, [[850, 'Kiev', 4]], 'kiev'],
[113.6, 34.75, [[-1600, 'Zhengzhou', 3], [-1000, '', 0]], 'zheng'], [136.73, 34.45, [[690, 'Ise', 3]], 'ise'], [132.68, 35.4, [[650, 'Izumo', 3]], 'izumo'], [110.1, 34.5, [[-300, 'Monte Hua', 2]], 'hua'],
[4.56, 7.48, [[900, 'Ife', 4]], 'ife'], [3.93, 7.85, [[1400, 'Oyo', 3], [1836, '', 0]], 'oyo'], [-1.62, 6.69, [[1680, 'Kumasi', 3]], 'kumasi'], [-38.5, -12.97, [[1549, 'Salvador', 4]], 'salvador'], [-82.38, 23.13, [[1550, 'La Habana', 4]], 'habana'], [-72.34, 18.54, [[1749, 'Puerto Príncipe', 3]], 'puerto'], [-77.9, 18.2, [[1660, 'Jamaica', 2]], 'jamaica'],
[-91.1, 15.03, [[1400, 'Utatlán', 2], [1524, '', 0]], 'utatlan'], [-98.84, 19.69, [[100, 'Teotihuacán', 4], [600, '', 0]], 'teo'], [-99.13, 19.43, [[1325, 'Tenochtitlan', 5]], 'teno'], [-69, -16, [[500, 'Titicaca', 2]], 'titi'], [-71.97, -13.52, [[1200, 'Cuzco', 4]], 'cuzco'], [-132, 53.3, [[500, 'Haida Gwaii', 2]], 'haida'], [-109, 36.3, [[1000, 'Navajos', 2]], 'navajo'],
[131.03, -25.34, [[-800, 'Uluru', 2]], 'uluru'], [176.2, -39, [[1300, 'Te Ika a Maui', 2]], 'ika'], [-155.5, 19.6, [[1000, 'Hawái', 2]], 'hawai'], [-149.5, -17.6, [[1000, 'Tahití', 2]], 'tahiti'], [-172, -13.7, [[-800, 'Samoa', 2]], 'samoa'], [133.5, -12.6, [[-800, 'Arnhem', 2]], 'arnhem']
],
scenes: [
{ short: 'El primer diluvio', title: 'Gilgamesh busca no morir', towns: ['uruk', 'babilonia', 'ninive', 'abidos', 'tebas', 'ugarit', 'hattusa', 'dilmun'],
moves: [
{ path: [[45.6, 31.4, -2090], [42, 33.6, -2070], [37.5, 34.6, -2050], [35.9, 34.2, -2030]], label: 'Gilgamesh, al bosque de cedros', color: ROJO, icon: 'gente', rough: true, until: -1800 },
{ path: [[45.8, 31.2, -1990], [48.3, 29.6, -1960], [50.4, 26.5, -1930]], label: 'busca al superviviente del diluvio', color: AZUL, icon: 'barco', rough: true, until: -1700 },
{ path: [[44.4, 32.6, -1560], [40, 35.3, -1500], [36, 35.7, -1430], [34.7, 39.7, -1380]], label: 'la historia se copia', color: OCRE, icon: 'gente', until: -1200 }
],
events: [{ year: -1850, at: [31.92, 26.18], text: 'fiesta de Osiris, que muere y vuelve', kind: 'lugar', until: -900, pulse: 80 }, { year: -650, at: [43.13, 36.36], text: 'Asurbanipal guarda el poema', kind: 'lugar', until: -560, pulse: 25 }],
key: [['line', ROJO, 'viajes del poema'], ['line', OCRE, 'copias del poema']],
sure: 'Las tablillas con el poema se han encontrado en Irak, Siria y Turquía. Los viajes son los que cuenta el mito, colocados donde los propios textos los sitúan: el bosque de cedros en el Líbano y Dilmun en Baréin. El parecido con el diluvio de la Biblia es claro, y casi todos los expertos piensan que esta versión es anterior.',
sources: ['Epic of Gilgamesh', 'Gilgamesh flood myth', 'Osiris myth', 'Atra-Hasis', 'Descent of Inanna into the Underworld'],
beats: [
{ from: -2100, to: -1700, seconds: 14, box: [28, 22, 54, 39], text: 'Gilgamesh, rey de Uruk, pierde a su amigo Enkidu y descubre que él también morirá. Busca al único hombre que sobrevivió al gran diluvio en un barco, con su familia y los animales. La respuesta que recibe es sencilla: come, baila, abraza a tu hijo.' },
{ from: -1690, to: -600, seconds: 13, text: 'En Egipto, el dios Osiris es asesinado por su hermano y su esposa Isis reúne los pedazos. Desde entonces juzga a los muertos: pesa el corazón contra una pluma. Mil años antes de la Biblia ya se cuentan un diluvio, un juicio y una vida después.' }
] },
{ short: 'El Olimpo', title: 'Dioses con defectos humanos', towns: ['atenas', 'troya', 'delfos', 'cnosos', 'itaca', 'roma', 'hattusa'],
dots: [{ from: -1250, color: '#123f4e', at: [[22.35, 40.08, 'Olimpo, casa de los dioses'], [44.5, 42.7, 'Prometeo, encadenado'], [15, 37.75, 'Etna, fragua de Hefesto'], [-5.5, 35.95, 'columnas de Hércules']] }],
moves: [
{ path: [[22.9, 39.3, -1290], [26.5, 40.2, -1280], [31, 41.5, -1270], [41.5, 42.2, -1255]], label: 'Jasón, por el vellocino', color: MORADO, icon: 'barco', rough: true, until: -1215 },
{ path: [[22.9, 37.8, -1200], [24.5, 38.4, -1197], [26, 39.8, -1194]], label: 'los griegos, a Troya', color: ROJO, icon: 'barco', rough: true, until: -1180 },
{ path: [[26, 39.8, -1184], [22.5, 36.2, -1181], [11, 33.8, -1178], [15, 37.6, -1175], [13, 41.2, -1172], [15.6, 38.2, -1169], [14.4, 36, -1166], [20.5, 38.4, -1162]], label: 'Odiseo vuelve a casa', color: AZUL, icon: 'barco', rough: true, until: -1120 },
{ path: [[26.2, 39.6, -1150], [23, 36, -1145], [10.3, 36.8, -1138], [12.3, 41.7, -1130]], label: 'Eneas, hacia Italia', color: OCRE, icon: 'barco', rough: true }
],
key: [['line', AZUL, 'viaje de Odiseo, según la tradición antigua'], ['line', ROJO, 'guerra de Troya'], ['line', MORADO, 'los argonautas'], ['line', OCRE, 'Eneas, antepasado de Roma']],
sure: 'Son viajes de leyenda. Los griegos posteriores los situaron en estos lugares, pero Homero no da un mapa. Troya sí existió y fue destruida varias veces; que hubiera una guerra como la de la Ilíada no está probado. La fecha de 1184 a. C. es la que calculó Eratóstenes.',
sources: ['Greek mythology', 'Trojan War', 'Homeric Hymns', 'Theogony', 'Odyssey', 'Prometheus'],
beats: [
{ from: -1295, to: -1186, seconds: 13, box: [4, 32, 46, 46], text: 'Los dioses griegos son celosos, tramposos y enamoradizos. Zeus manda, pero ni él escapa al destino. Prometeo roba el fuego para los humanos y paga con un águila que le come el hígado cada día.' },
{ from: -1185, to: -1100, seconds: 14, text: 'Odiseo tarda diez años en volver de Troya. Le ofrecen ser inmortal junto a una diosa y prefiere envejecer con su mujer. Siglos más tarde los romanos dirán que vienen de otro fugitivo de Troya, Eneas.' }
] },
{ short: 'Un mismo cielo', title: 'Zeus, Júpiter y Dyaus son la misma palabra', towns: ['hattusa', 'atenas', 'roma', 'upsala', 'tara', 'babilonia'],
areas: [{ label: 'hablantes de protoindoeuropeo', color: '#8a6bbf', grow: 250, names: [[43, 50.6, -3900, -2300]], at: [[40, 48, 420, -4000, -2500], [47, 49, 420, -4000, -2500], [34, 48, 300, -3900, -2500]] }],
moves: [
{ path: [[38, 48, -3000], [28, 47.5, -2850], [18, 48.5, -2700], [10, 51, -2500]], label: '', color: MORADO, icon: 'gente', rough: true, width: 6 },
{ path: [[12, 52, -2300], [13.5, 57, -1900], [16, 59.5, -1700]], label: 'Tyr', color: MORADO, icon: 'gente', rough: true, width: 5 },
{ path: [[19, 47.5, -2400], [15.5, 45.5, -1700], [12.6, 42.2, -1200]], label: 'Iuppiter', color: MORADO, icon: 'gente', rough: true, width: 5 },
{ path: [[29, 46.5, -2700], [25, 42.5, -2300], [22.5, 39, -2000]], label: 'Zeus', color: MORADO, icon: 'gente', rough: true, width: 5 },
{ path: [[48, 50, -2400], [58, 49, -2050], [64, 41, -1750], [70.5, 33, -1500]], label: 'Dyaus Pita', color: MORADO, icon: 'gente', rough: true, width: 6 }
],
key: [['area', '#8a6bbf', 'origen más aceptado'], ['line', MORADO, 'migraciones y nombres del dios del cielo']],
sure: 'El parentesco de los nombres está demostrado por la lingüística: «padre cielo» era *Dyeus ph₂ter. El origen en las estepas es la teoría con más apoyo, también por el ADN, aunque hay otras. Las flechas son generales y las fechas, aproximadas.',
sources: ['Proto-Indo-European mythology', '*Dyēus', 'Jupiter (god)', 'Dyaus', 'Týr', 'Kurgan hypothesis'],
beats: [
{ from: -4000, to: -2450, seconds: 12, box: [-12, 24, 84, 62], text: 'Hace unos cinco mil años, unos pastores de la estepa llamaban al cielo luminoso «padre cielo», Dyeus pater. Sus descendientes se repartieron de Irlanda a la India, y con ellos viajó el nombre.' },
{ from: -2440, to: -1000, seconds: 15, text: 'En Grecia es Zeus pater. En Roma, Iuppiter. En la India, Dyaus Pita. De ahí vienen también «dios» y «día». Comparten hasta la historia: un dios del trueno mata a una serpiente gigante, sea Indra, Thor o Zeus.' }
] },
{ short: 'El norte', title: 'Dioses que saben que van a perder', towns: ['upsala', 'thing', 'tara', 'kiev', 'roma'],
areas: [{ label: 'dioses nórdicos', color: '#4b6fa5', grow: 120, names: [[14, 62, 750, 1080]], at: [[10, 61, 420, 700, 1020], [16, 59.5, 330, 700, 1090], [9.5, 56, 200, 700, 980], [-19, 65, 260, 880, 1000]] }, { label: 'dioses celtas', color: '#4f8f5b', grow: 120, names: [[-9.3, 55.6, 700, 900]], at: [[-8, 53.3, 220, 700, 720]] }, { label: 'dioses eslavos', color: '#b5742a', grow: 120, names: [[30, 53.5, 750, 990]], at: [[30, 51, 380, 700, 990], [36, 55, 420, 700, 1050], [19, 52, 280, 700, 970]] }],
dots: [{ from: 720, color: '#123f4e', at: [[-8.5, 54.25, 'Lugh vence al gigante'], [12, 64.2, 'Yggdrasil, el árbol del mundo'], [18.2, 57.2, 'Thor contra la serpiente']] }],
moves: [{ path: [[6, 61, 872], [-2, 61.5, 878], [-12, 63.5, 882], [-20, 64.2, 890]], label: 'los mitos van a Islandia', color: AZUL, icon: 'barco', width: 5, until: 1100 }],
events: [{ year: 988, at: [30.52, 50.45], text: 'tiran al río la estatua de Perún, 988', kind: 'batalla', until: 1090, pulse: 12 }, { year: 1000, at: [-21.1, 64.25], text: 'Islandia vota ser cristiana, 1000', kind: 'lugar', until: 1120, pulse: 12 }, { year: 1220, at: [-21.3, 64.66], text: 'Snorri escribe los mitos', kind: 'lugar', pulse: 15 }],
key: [['area', '#4b6fa5', 'dioses nórdicos'], ['area', '#4f8f5b', 'dioses celtas'], ['area', '#b5742a', 'dioses eslavos']],
sure: 'Casi todo lo que sabemos de estos dioses lo escribieron cristianos, a veces dos siglos después. De los eslavos apenas quedan nombres. Los lugares de los mitos son simbólicos: Yggdrasil no estaba en ningún sitio.',
sources: ['Norse mythology', 'Yggdrasil', 'Ragnarök', 'Lugh', 'Perun', 'Christianization of Iceland', 'Prose Edda'],
beats: [
{ from: 700, to: 960, seconds: 13, box: [-25, 47, 42, 67], text: 'Odín se arranca un ojo para beber de la fuente de la sabiduría. Sabe que un día llegará el Ragnarök, la última batalla, y que la perderán. Lucha igual. Ningún otro mundo de dioses vive con fecha de caducidad.' },
{ from: 965, to: 1240, seconds: 13, text: 'Con el bautismo de los reyes, los dioses pasan a ser cuentos. Un político islandés, Snorri, los apunta para que los poetas no olviden las metáforas. Cuatro días de la semana en inglés aún llevan sus nombres: jueves es el día de Thor.' }
] },
{ short: 'China y Japón', title: 'Del caos, un huevo; de una cueva, la luz', towns: ['zheng', 'ise', 'izumo', 'hua'],
dots: [{ from: -290, color: '#123f4e', at: [[105.7, 34.6, 'Nüwa hace a los humanos de barro'], [110.5, 35.6, 'Yu doma el diluvio'], [121, 37.8, 'islas de los inmortales']] }, { from: 560, color: ROJO, at: [[131.3, 32.75, 'la cueva de Amaterasu'], [134.9, 34.35, 'Izanagi e Izanami crean las islas']] }],
moves: [
{ path: [[105, 32, 150], [112, 32, 200], [119, 31, 260]], label: 'Pangu sale del huevo', color: OCRE, icon: 'gente', rough: true, until: 480 },
{ path: [[85, 27, 200], [84, 40, 260], [98, 39.5, 330], [110, 34.5, 420]], label: 'el conejo de la luna', color: AZUL, icon: 'gente', rough: true, until: 560 },
{ path: [[112, 34.5, 560], [121, 36, 580], [129, 34, 600], [135, 34.6, 620]], label: 'hasta Japón', color: AZUL, icon: 'barco', rough: true }
],
events: [{ year: 712, at: [135.8, 34.69], text: 'se escribe el Kojiki, 712', kind: 'lugar', pulse: 15 }],
key: [['line', AZUL, 'una historia que viaja desde la India'], ['line', OCRE, 'mito del sur de China']],
sure: 'Los mitos chinos están repartidos en libros de épocas distintas; el de Pangu se escribe por primera vez en el siglo III. El conejo de la luna aparece en la India y en China, y se discute si viajó o nació dos veces. El Kojiki se escribió para defender el origen divino de la casa imperial.',
sources: ['Chinese mythology', 'Nüwa', 'Yu the Great', 'Pangu', 'Japanese mythology', 'Amaterasu', 'Moon rabbit'],
beats: [
{ from: -300, to: 480, seconds: 14, box: [96, 21, 146, 43], text: 'En China el diluvio no es un castigo. Es un problema, y el héroe Yu lo arregla cavando canales durante trece años, sin entrar en casa ni al pasar por su puerta. Por eso lo hacen rey.' },
{ from: 490, to: 760, seconds: 13, box: [118, 27, 146, 42], text: 'En Japón, la diosa del sol, ofendida por su hermano, se encierra en una cueva y todo se queda a oscuras. Los demás dioses montan una fiesta con risas y un espejo para que se asome. De ella dicen descender los emperadores.' }
] },
{ short: 'Orishas', title: 'Dioses yorubas que cruzaron el mar', towns: ['ife', 'oyo', 'kumasi', 'salvador', 'habana', 'puerto', 'jamaica'],
areas: [{ label: 'yorubas', color: '#c0502a', grow: 150, names: [[5, 10, 1100, 1640]], at: [[4, 7.7, 210, 1000]] }, { label: 'fon y ewe', color: MORADO, grow: 120, names: [[0.5, 4.6, 1400, 1640]], at: [[2, 7.2, 130, 1300]] }, { label: 'akan', color: '#b8901a', grow: 120, names: [[-6, 7.6, 1400, 1640]], at: [[-1.8, 6.5, 190, 1300]] }, { label: '', color: '#c0502a', grow: 60, at: [[-39, -12.8, 260, 1780], [-81, 22.6, 260, 1800]] }, { label: '', color: MORADO, grow: 60, at: [[-72.5, 18.9, 160, 1740]] }, { label: '', color: '#b8901a', grow: 60, at: [[-77.3, 18.1, 110, 1690]] }],
moves: [
{ path: [[3.5, 6.3, 1740], [-8, -2, 1755], [-25, -9, 1770], [-38, -12.9, 1785]], label: 'candomblé', color: '#9a3b18', icon: 'barco', width: 6 },
{ path: [[3, 6.2, 1770], [-20, 9, 1790], [-50, 17, 1805], [-74, 21.5, 1818], [-82, 23.2, 1825]], label: 'santería', color: '#9a3b18', icon: 'barco', width: 6 },
{ path: [[2, 6.2, 1690], [-20, 6.5, 1705], [-50, 14, 1720], [-72, 18.7, 1735]], label: 'vudú', color: MORADO, icon: 'barco', width: 6 },
{ path: [[-1.5, 5, 1665], [-20, 8, 1675], [-50, 14.5, 1685], [-76.8, 17.9, 1695]], label: 'los cuentos de Anansi', color: '#8a6a00', icon: 'barco', width: 5 }
],
events: [{ year: 1791.6, at: [-72.2, 19.7], text: 'una ceremonia vudú abre la revolución de Haití', kind: 'batalla', until: 1840, pulse: 10 }],
key: [['area', '#c0502a', 'religión yoruba y sus hijas'], ['area', MORADO, 'vodún de los fon'], ['area', '#b8901a', 'akan, el pueblo de Anansi']],
sure: 'El comercio de esclavos y el origen de las personas se conocen por los registros de los barcos. La ceremonia de Bois Caïman de 1791 es un recuerdo muy vivo en Haití, pero los detalles se discuten. La tradición yoruba se transmitió de palabra: las fechas antiguas son estimaciones.',
sources: ['Yoruba religion', 'Orisha', 'Candomblé', 'Santería', 'Haitian Vodou', 'Anansi', 'Ifá'],
beats: [
{ from: 1100, to: 1660, seconds: 13, box: [-12, 1, 14, 16], text: 'Los yorubas cuentan que Oduduwa bajó del cielo por una cadena con un puñado de tierra y una gallina, que la esparció con las patas. Así nació Ife. Hay cientos de orishas: Changó es el trueno, Yemayá el mar, Oshún los ríos y el amor.' },
{ from: 1665, to: 1890, seconds: 15, box: [-92, -24, 16, 32], text: 'Millones de personas son llevadas a América encadenadas. Sus dioses van con ellas. En Brasil y Cuba se esconden tras los santos católicos. En Jamaica, la araña Anansi, pequeña y lista, gana siempre a los fuertes. Es fácil entender por qué gustaba.' }
] },
{ short: 'América', title: 'Hombres de maíz y soles que se apagan', towns: ['utatlan', 'teo', 'teno', 'titi', 'cuzco', 'haida', 'navajo'],
dots: [{ from: 210, color: '#123f4e', at: [[-90.4, 15.5, 'los gemelos ganan a la muerte'], [-131.5, 54.2, 'Cuervo roba la luz'], [-69.1, -15.9, 'Viracocha crea el sol'], [-108, 37.2, 'la mujer araña enseña a tejer']] }],
moves: [
{ path: [[-98.8, 19.7, 550], [-97, 18.6, 750], [-92, 18.6, 870], [-88.6, 20.7, 950]], label: 'la serpiente con plumas', color: VERDE, icon: 'gente', rough: true, width: 5, until: 1250 },
{ path: [[-106, 23.5, 1120], [-102, 21, 1200], [-99.3, 19.5, 1325]], label: 'los mexicas buscan el águila', color: ROJO, icon: 'gente', rough: true, until: 1480 },
{ path: [[-69, -16, 1100], [-70.5, -14.8, 1150], [-71.9, -13.6, 1200]], label: 'Manco Cápac y Mama Ocllo', color: OCRE, icon: 'gente', rough: true, until: 1500 }
],
events: [{ year: 1555, at: [-91.1, 15.03], text: 'escriben el Popol Vuh en secreto', kind: 'lugar', pulse: 20 }],
key: [['line', VERDE, 'culto de Quetzalcóatl o Kukulkán'], ['line', ROJO, 'viaje de los mexicas'], ['line', OCRE, 'origen de los incas']],
sure: 'La serpiente emplumada está esculpida en muchos lugares y su expansión se puede seguir. Los viajes de mexicas e incas son sus leyendas de origen; quizá guardan recuerdos reales. El Popol Vuh se escribió en letras latinas hacia 1555. La idea de que Moctezuma tomó a Cortés por un dios se contó después y hoy casi nadie la da por buena.',
sources: ['Popol Vuh', 'Maya Hero Twins', 'Quetzalcoatl', 'Five Suns', 'Viracocha', 'Raven Tales', 'Inca mythology'],
beats: [
{ from: 200, to: 1000, seconds: 14, box: [-136, -22, -58, 58], text: 'Los dioses mayas prueban a hacer personas de barro y se deshacen. De madera, y no tienen alma. Al final las hacen de maíz. En el norte, el pícaro Cuervo roba la luz que un jefe guardaba en una caja.' },
{ from: 1010, to: 1580, seconds: 14, box: [-118, -19, -62, 28], text: 'Para los mexicas ya ha habido cuatro mundos, y cada uno acabó en desastre. Vivimos en el quinto sol, y los dioses dieron su sangre para encenderlo. La deuda se paga con sangre. Un sacrificio, visto así, sostiene el cielo.' }
] },
{ short: 'El Pacífico', title: 'Maui pesca islas y la tierra canta', towns: ['uluru', 'arnhem', 'ika', 'hawai', 'tahiti', 'samoa'], world: true,
areas: [{ label: 'el Sueño', color: '#b5562a', grow: 100, names: [[134, -20.5, -900]], at: [[133, -14, 609, -1000], [125, -18, 725, -1000], [132, -24, 1015, -1000], [143, -18, 652, -1000], [149, -30, 609, -1000], [144, -36, 406, -1000], [118, -28, 696, -1000], [137, -31, 609, -1000]] }],
moves: [
{ path: [[178, -17.5, -900], [188, -13.8, -800], [200, -17, 950], [210.5, -17.6, 1020]], label: 'Maui', color: TURQUESA, icon: 'barco', width: 5 },
{ path: [[210.5, -17.3, 1040], [207, 2, 1080], [204.5, 19.5, 1110]], label: 'Maui caza el sol', color: TURQUESA, icon: 'barco', width: 5 },
{ path: [[210, -18, 1180], [196, -25, 1230], [177, -38, 1270]], label: 'Maui pesca la isla', color: TURQUESA, icon: 'barco', width: 5 }
],
key: [['line', TURQUESA, 'islas donde se cuenta la historia de Maui'], ['area', '#b5562a', 'pueblos originarios de Australia']],
sure: 'Maui aparece con detalles distintos de Hawái a Nueva Zelanda, lo que apunta a un origen común antes de separarse. Las flechas siguen el poblamiento según la arqueología. Algunos relatos australianos parecen recordar la subida del mar de hace más de 7.000 años; es una hipótesis seria, aún en estudio.',
sources: ['Māui (mythology)', 'Polynesian mythology', 'The Dreaming', 'Rainbow Serpent', 'Songline'],
beats: [
{ from: -1000, to: 900, seconds: 12, box: [110, -46, 180, 4], text: 'En Australia el tiempo de la creación no ha terminado: se llama el Sueño. Cada roca y cada charca la hizo un antepasado al pasar. Cantar su camino es a la vez rezar, recordar y tener un mapa.' },
{ from: 910, to: 1400, seconds: 14, box: [150, -48, 222, 28], text: 'Maui, el menor de sus hermanos, echa el sol al lazo para que los días duren más y pesca islas con un anzuelo. En Nueva Zelanda, la isla Norte se llama todavía «el pez de Maui».' }
] }
] };
})();
