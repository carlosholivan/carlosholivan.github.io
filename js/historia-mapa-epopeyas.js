/* The great epics, with the journeys of their heroes. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
(window.RELATOS = window.RELATOS || {})['epopeyas'] = {
title: 'Las grandes epopeyas', maps: ['mundo', 'estepa', 'oriente', 'mediterraneo', 'india', 'europa', 'africaancha'], rank: 2,
lead: 'Gilgamesh, Ulises, Rama, Sundiata, Sigfrido y Rustam: los viajes de los héroes, dibujados. Seis mapas.',
towns: [
[45.64, 31.32, [[-3200, 'Uruk', 4], [-100, '', 0]], 'uruk'], [43.15, 36.36, [[-1900, 'Nínive', 3], [-612, '', 0]], 'ninive'], [44.42, 32.54, [[-1900, 'Babilonia', 4], [0, '', 0]], 'babi'],
[26.24, 39.96, [[-2000, 'Troya', 4], [-1100, 'Troya', 2], [500, '', 0]], 'troya'], [20.72, 38.37, [[-1400, 'Ítaca', 3]], 'itaca'], [22.76, 37.73, [[-1600, 'Micenas', 4], [-1050, '', 0]], 'mice'], [22.43, 37.07, [[-1400, 'Esparta', 3]], 'esparta'], [26.14, 38.37, [[-800, 'Quíos', 2]], 'quios'], [23.73, 37.98, [[-1300, 'Atenas', 3]], 'atenas'],
[82.2, 26.8, [[-700, 'Ayodhya', 4]], 'ayo'], [76.82, 29.97, [[-900, 'Kurukshetra', 2]], 'kuru'], [78.02, 29.17, [[-1000, 'Hastinapura', 3], [-300, '', 0]], 'hasti'], [73.79, 20, [[-300, 'Nashik', 2]], 'nashik'], [79.3, 9.28, [[-300, 'Rameswaram', 2]], 'rames'], [81, 7.9, [[-500, 'Lanka', 3], [1500, '', 0]], 'lanka'], [103.87, 13.41, [[900, 'Angkor', 3], [1431, '', 0]], 'angkor'], [110.4, -7.8, [[850, 'Java', 2]], 'java'],
[12.6, 55.6, [[500, 'Lejre', 2], [1000, '', 0]], 'lejre'], [13, 57.7, [[500, 'gautas', 2], [900, '', 0]], 'gaut'], [8.36, 49.63, [[400, 'Worms', 3]], 'worms'], [19.04, 47.5, [[430, 'corte de Atila', 3], [460, '', 0]], 'atila'], [-21.9, 64.15, [[930, 'Islandia', 3]], 'isl'], [6.4, 51.66, [[300, 'Xanten', 2]], 'xan'], [-1.32, 43.01, [[700, 'Roncesvalles', 2]], 'ronc'], [-3.7, 42.34, [[884, 'Burgos', 3]], 'burgos'], [-0.38, 39.47, [[100, 'Valencia', 4]], 'vale'], [6.08, 50.78, [[780, 'Aquisgrán', 3]], 'aquis'], [-0.88, 41.65, [[0, 'Zaragoza', 3]], 'zgz'],
[59.55, 36.3, [[820, 'Tus', 3], [1400, '', 0]], 'tus'], [68.4, 33.55, [[960, 'Gazni', 4], [1200, '', 0]], 'gazni'], [61.5, 31, [[300, 'Sistán', 3]], 'sistan'], [74.6, 42.5, [[900, 'país de Manas', 2]], 'manas'],
[-8.1, 11.6, [[1150, 'Niani', 3], [1500, '', 0]], 'niani'], [-7.3, 13.4, [[1100, 'Sosso', 2], [1240, '', 0]], 'sosso'], [-3.9, 15.3, [[1000, 'Mema', 2], [1300, '', 0]], 'mema'], [-7.9, 15.77, [[700, 'Kumbi Saleh', 3], [1300, '', 0]], 'kumbi']
],
scenes: [
{ short: 'Gilgamesh', title: 'El rey que no quería morir', towns: ['uruk', 'ninive', 'babi'],
moves: [
{ path: [[45.5, 31.5, -2590], [42, 34, -2575], [37, 34.8, -2560], [36, 34.2, -2550]], label: 'al Bosque de los Cedros', color: VERDE, icon: 'gente', rough: true, width: 6, until: -2400 },
{ path: [[45.7, 31.2, -2390], [48.5, 30, -2370], [50.5, 26.3, -2350]], label: 'en busca de la planta de la vida', color: AZUL, icon: 'barco', rough: true, width: 6, until: -2100 }
],
events: [{ year: -2550, at: [36, 34.2], text: 'matan al guardián Humbaba', kind: 'batalla', until: -2400, pulse: 30 }, { year: -2350, at: [50.5, 26.1], text: 'Dilmun, la tierra sin muerte', kind: 'lugar', until: -2100, pulse: 30 }, { year: -660, at: [43.15, 36.36], text: 'Asurbanipal guarda las tablillas', kind: 'lugar', pulse: 30 }],
key: [['line', VERDE, 'viaje al Líbano'], ['line', AZUL, 'viaje al fin del mundo']],
sure: 'Gilgamesh pudo ser un rey de verdad, hacia 2600 a. C. Los viajes son leyenda: el bosque se suele situar en el Líbano, y Dilmun en Baréin. La versión larga es de hacia 1200 a. C. y faltan trozos; en 2014 apareció uno nuevo.',
sources: ['Epic of Gilgamesh', 'Gilgamesh', 'Enkidu', 'Humbaba', 'Utnapishtim', 'Dilmun', 'Library of Ashurbanipal'],
beats: [
{ from: -2620, to: -2420, seconds: 13, box: [30, 23, 56, 41], text: 'Gilgamesh es un rey insoportable. Los dioses le hacen un igual, Enkidu, criado entre gacelas. Pelean, empatan y se hacen amigos. Juntos van al bosque de los cedros y matan al monstruo que lo cuidaba. Los dioses deciden que uno de los dos tiene que morir.' },
{ from: -2400, to: -600, seconds: 14, text: 'Muere Enkidu, y Gilgamesh descubre el miedo. Viaja hasta el fin del mundo, encuentra la planta que devuelve la juventud y, mientras se baña, se la come una serpiente. Vuelve a Uruk con las manos vacías y mira sus murallas: eso sí quedará.' }
] },
{ short: 'Homero', title: 'Diez años de guerra y diez de vuelta', towns: ['troya', 'itaca', 'mice', 'esparta', 'quios', 'atenas'],
moves: [
{ path: [[22.9, 37.6, -1193], [23.8, 38.4, -1192], [24.8, 39, -1191], [26.1, 39.9, -1190]], label: 'mil barcos', color: ROJO, icon: 'barco', width: 7, until: -1181 },
{ path: [[26, 40, -1180], [25.4, 40.9, -1179.8], [23.5, 36.3, -1179.5], [11, 33.8, -1179.2], [13.5, 37.9, -1178.7], [14.9, 38.5, -1178.2], [9.2, 41.4, -1177.8], [13.05, 41.25, -1177.4], [15.6, 38.2, -1176.2], [-5.4, 35.9, -1175], [19.9, 39.7, -1170.4], [20.7, 38.5, -1170]], label: 'Ulises', color: AZUL, icon: 'barco', rough: true, width: 5 }
],
events: [{ year: -1182, at: [26.24, 39.96], text: 'el caballo', kind: 'batalla', until: -1180, pulse: 1 }, { year: -1178.7, at: [15, 37.75], text: 'el cíclope', kind: 'lugar', pulse: 0.5 }, { year: -1177.4, at: [13.05, 41.25], text: 'Circe', kind: 'lugar', pulse: 0.5 }, { year: -1176.3, at: [15.65, 38.25], text: 'Escila y Caribdis', kind: 'lugar', pulse: 0.5 }, { year: -1175, at: [-5.4, 35.9], text: 'Calipso, siete años', kind: 'lugar', pulse: 0.5 }, { year: -1170.4, at: [19.9, 39.65], text: 'los feacios', kind: 'lugar', pulse: 0.4 }],
key: [['line', ROJO, 'los griegos van a Troya'], ['line', AZUL, 'vuelta de Ulises, según la tradición']],
sure: 'Troya existió y fue destruida varias veces. La guerra del poema no está probada. Situar a Circe o a los cíclopes en Italia es una costumbre muy antigua, pero ya en la Antigüedad Eratóstenes se burlaba de quien lo intentaba. Los poemas se compusieron hacia el siglo VIII a. C.',
sources: ['Iliad', 'Odyssey', 'Homer', 'Trojan War', 'Troy', 'Geography of the Odyssey', 'Homeric Question', 'Milman Parry'],
beats: [
{ from: -1194, to: -1181, seconds: 13, box: [18, 34.5, 30, 42], text: 'La Ilíada no cuenta la guerra entera: cuenta un enfado. A Aquiles le quitan una prisionera y deja de luchar. Muere su amigo Patroclo, mata a Héctor y arrastra el cadáver. Al final, el padre de Héctor entra de noche en su tienda, le besa las manos que mataron a su hijo, y lloran los dos.' },
{ from: -1180.5, to: -1169, seconds: 16, box: [-9, 30, 31, 46], text: 'Ulises solo quiere volver. Se ata al mástil para oír a las sirenas, engaña al cíclope diciendo que se llama Nadie, y rechaza ser inmortal. Veinte años después llega disfrazado de mendigo. Lo reconoce su perro, Argos, que mueve la cola y muere.' }
] },
{ short: 'Rama y los Pandava', title: 'Los dos poemas de la India', towns: ['ayo', 'kuru', 'hasti', 'nashik', 'rames', 'lanka', 'angkor', 'java'],
moves: [
{ path: [[82.2, 26.6, -380], [80.8, 25, -360], [78, 22, -340], [73.9, 20.1, -310]], label: 'Rama, al destierro', color: OCRE, icon: 'gente', rough: true, width: 6, until: -60 },
{ path: [[74, 19.8, -300], [76.5, 15.3, -270], [79.2, 9.5, -240], [80.9, 7.9, -220]], label: 'a rescatar a Sita', color: ROJO, icon: 'ejercito', rough: true, width: 6, until: -60 },
{ path: [[82, 13, 300], [95, 6, 500], [104, 12.5, 800]], label: 'el Ramayana viaja', color: AZUL, icon: 'barco', rough: true, width: 5 },
{ path: [[84, 10, 400], [98, -2, 650], [110.3, -7.6, 870]], label: '', color: AZUL, icon: 'barco', rough: true, width: 5 }
],
events: [{ year: -400, at: [76.82, 29.97], text: 'batalla del Mahabharata', kind: 'batalla', until: -230, pulse: 20 }],
key: [['line', OCRE, 'destierro de Rama'], ['line', ROJO, 'hacia Lanka'], ['line', AZUL, 'el poema en el sudeste de Asia']],
sure: 'Los viajes son los del poema, en los lugares donde hoy van los peregrinos. Los dos textos crecieron entre el 400 a. C. y el 400 d. C. más o menos; los años del mapa son los de la escritura, no los de los hechos.',
sources: ['Ramayana', 'Mahabharata', 'Bhagavad Gita', 'Kurukshetra War', 'Reamker', 'Kakawin Ramayana', 'Versions of the Ramayana'],
beats: [
{ from: -410, to: 50, seconds: 14, box: [64, 4, 98, 36], text: 'Rama pierde el reino por cumplir una promesa de su padre. Un demonio le roba a Sita. Un ejército de monos construye un puente hasta Lanka. En el otro poema, cien primos se enfrentan a cinco, y antes de la batalla el héroe baja el arco: ¿cómo voy a matar a mi familia?' },
{ from: 250, to: 1000, seconds: 13, box: [70, -11, 120, 30], text: 'El Mahabharata es uno de los poemas más largos del mundo, unas diez veces la Ilíada y la Odisea juntas. «Lo que está aquí puede estar en otra parte; lo que no está aquí no está en ninguna». En Java y en Camboya los cuentan con marionetas de sombra, que duran toda la noche.' }
] },
{ short: 'Europa', title: 'Dragones, traiciones y un destierro', towns: ['lejre', 'gaut', 'worms', 'atila', 'isl', 'xan', 'ronc', 'burgos', 'vale', 'aquis', 'zgz'],
moves: [
{ path: [[12.5, 57.5, 515], [12.2, 56.4, 517], [12.4, 55.7, 520]], label: 'Beowulf', color: AZUL, icon: 'barco', rough: true, width: 6, until: 700 },
{ path: [[6.4, 51.6, 430], [8.3, 49.7, 434], [13, 48.5, 436], [18.8, 47.6, 437]], label: 'Krimilda, a la corte de Atila', color: ROJO, icon: 'gente', rough: true, width: 6, until: 650 },
{ path: [[-0.9, 41.8, 778.2], [-1.2, 42.8, 778.5], [1, 45, 778.8]], label: 'Carlomagno se retira', color: MORADO, icon: 'ejercito', width: 6, until: 950 },
{ path: [[-3.7, 42.2, 1081], [-2.3, 41.2, 1082], [-1, 41.6, 1084], [-1, 40.3, 1090], [-0.5, 39.5, 1094]], label: 'el Cid', color: OCRE, icon: 'ejercito', width: 7 }
],
events: [{ year: 778.6, at: [-1.32, 43.01], text: 'muere Roldán, 778', kind: 'batalla', until: 1000, pulse: 15 }, { year: 1220, at: [-21.9, 64.15], text: 'las sagas', kind: 'lugar', pulse: 15 }],
key: [['line', AZUL, 'Beowulf'], ['line', ROJO, 'Cantar de los nibelungos'], ['line', MORADO, 'Cantar de Roldán'], ['line', OCRE, 'Cantar de mio Cid']],
sure: 'Detrás de cada poema hay algo real y muy cambiado. En Roncesvalles atacaron los vascones, no los moros. Los burgundios fueron aplastados por hunos en 436, pero Atila no estaba. El Cid es el más cercano a los hechos: se escribió un siglo después.',
sources: ['Beowulf', 'Nibelungenlied', 'The Song of Roland', 'Cantar de mio Cid', 'Völsunga saga', 'Sagas of Icelanders', 'Battle of Roncevaux Pass'],
beats: [
{ from: 425, to: 800, seconds: 14, box: [-10, 39, 24, 61], text: 'Beowulf arranca el brazo a un monstruo. Sigfrido se baña en la sangre de un dragón y queda invulnerable, salvo donde le cayó una hoja de tilo. Su viuda, Krimilda, espera años y mata a toda su familia para vengarlo. Roldán no toca el cuerno hasta que es tarde, por orgullo.' },
{ from: 1040, to: 1290, seconds: 13, box: [-24, 36, 18, 66], text: 'El Cid es otra cosa: paga deudas, echa de menos a sus hijas y gana con paciencia. «¡Dios, qué buen vasallo, si hubiese buen señor!». Los islandeses, campesinos que sabían escribir, cuentan pleitos entre vecinos sin una palabra de más. Son casi novelas, en el siglo XIII.' }
] },
{ short: 'Rustam y Manas', title: 'El poema que salvó una lengua', towns: ['tus', 'gazni', 'sistan', 'manas', 'isl'],
polities: { 'Samanid Empire': ['Samánidas', '#7aa06a', []], 'Ghaznavid Empire': ['Gaznavíes', '#a3764a', []], 'Abbasid Caliphate': ['Califato', '#2f8a5b', []], 'Buyid Dynasty': ['Buyíes', '#c9a24a', []], 'Great Seljuk Empire': ['Selyúcidas', '#4f8f9a', []] },
moves: [
{ path: [[59.6, 36.2, 1010], [63, 34.8, 1010.5], [68.2, 33.6, 1011]], label: 'Ferdousí lleva su poema al sultán', color: ROJO, icon: 'gente', width: 6, until: 1060 },
{ path: [[61.7, 31.3, 960], [60.5, 35, 965], [63.5, 39, 970]], label: 'Rustam, a la frontera de Turán', color: AZUL, icon: 'ejercito', rough: true, width: 6, until: 1008 }
],
events: [{ year: 985, at: [63.8, 39.4], text: 'Rustam mata a su hijo sin saberlo', kind: 'batalla', until: 1008, pulse: 6 }, { year: 1040, at: [74.6, 42.5], text: 'Manas, medio millón de versos', kind: 'lugar', pulse: 10 }],
key: [['line', ROJO, 'Ferdousí'], ['line', AZUL, 'Rustam, en la leyenda']],
sure: 'El viaje de Ferdousí y la tacañería del sultán se cuentan desde hace siglos, con adornos. Manas se ha cantado de memoria y no se puso por escrito hasta el siglo XIX: su edad es muy discutida.',
sources: ['Shahnameh', 'Ferdowsi', 'Rostam', 'Rostam and Sohrab', 'Epic of Manas', 'Epic of King Gesar', 'Book of Dede Korkut'],
beats: [
{ from: 950, to: 1008, seconds: 13, box: [44, 24, 84, 47], text: 'Ferdousí tarda más de treinta años en escribir la historia de Persia en cincuenta mil pareados, casi sin palabras árabes. Su héroe, Rustam, mata en duelo a un joven valiente y luego ve en su brazo el amuleto que él mismo regaló: era su hijo, Sohrab.' },
{ from: 1009.5, to: 1080, seconds: 13, text: 'El sultán le paga en plata y no en oro. Él, ofendido, reparte el dinero entre un bañero y un vendedor de cerveza. Cuando por fin llega el oro, entra por una puerta de la ciudad mientras por la otra sale su entierro. Más al este, los cantores kirguises llevan en la cabeza un poema con cuarenta veces más versos que la Odisea.' }
] },
{ short: 'Sundiata', title: 'El niño que no andaba', towns: ['niani', 'sosso', 'mema', 'kumbi'],
polities: { 'Mali Empire': ['Imperio de Malí', '#c9a24a', []], 'Ghana Empire': ['Ghana', '#d9b310', []], 'Sosso Empire': ['Sosso', '#a3314f', []], 'Songhai Empire': ['Songhai', '#c9704a', []] },
moves: [
{ path: [[-8, 11.7, 1222], [-6.5, 13.3, 1224], [-4, 15.2, 1227]], label: 'Sundiata, desterrado', color: AZUL, icon: 'gente', rough: true, width: 6, until: 1234 },
{ path: [[-4, 15.1, 1233], [-6, 13.8, 1234], [-7.6, 12.9, 1235]], label: 'vuelve con un ejército', color: ROJO, icon: 'ejercito', rough: true, width: 7, until: 1280 }
],
events: [{ year: 1235, at: [-7.6, 12.9], text: 'batalla de Kirina, hacia 1235', kind: 'batalla', until: 1300, pulse: 8 }],
key: [['line', AZUL, 'destierro'], ['line', ROJO, 'regreso']],
sure: 'Sundiata existió e Ibn Jaldún lo cita. El poema lo han pasado los griots de padres a hijos durante siglos, y hay docenas de versiones distintas. Las rutas son aproximadas.',
sources: ['Epic of Sundiata', 'Sundiata Keita', 'Griot', 'Battle of Kirina', 'Sumanguru Kante', 'Mwindo epic', 'Ibonia'],
beats: [
{ from: 1210, to: 1232, seconds: 12, box: [-19, 5, 6, 22], text: 'Sundiata tiene siete años y todavía gatea. La otra mujer del rey se burla de su madre porque no tiene ni una hoja de baobab. Él pide una barra de hierro, se apoya, la dobla como un arco, y se levanta. Luego arranca el baobab entero y se lo planta a su madre en la puerta.' },
{ from: 1233, to: 1400, seconds: 13, text: 'Desterrado, vuelve con aliados de doce reinos y vence al rey brujo Sumaoro, al que solo podía herir un espolón de gallo blanco. Funda Malí. «Somos sacos de palabras», dice el griot, «y sin nosotros los nombres de los reyes caerían en el olvido».' }
] }
] };
})();
