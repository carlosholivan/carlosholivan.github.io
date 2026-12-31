/* Celts, Germanic peoples, Slavs, Balts and Vikings. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var CELTA = '#3f8f5b', GERMANO = '#4c80bd', ESLAVO = '#b0453a', ROMA = '#c9709a', BALTO = '#d08a2a', NORDICO = '#6f86a8', BIZANCIO = '#8f4f86';
var EUROPA = [-13, 34, 45, 62], OESTE = [-12, 36, 32, 58], NORTE = [-14, 46, 42, 66];
(window.RELATOS = window.RELATOS || {})['norte-europa'] = {
title: 'Celtas, germanos, eslavos y vikingos', maps: ['europa'], rivers: ['Danube', 'Rhine', 'Elbe', 'Oder', 'Vistula', 'Dnieper', 'Dniester', 'Volga', 'Don', 'Seine', 'Loire', 'Rhône', 'Thames', 'Po', 'Ebro', 'Tagus', 'Duero', 'Garonne', 'Weser', 'Neman', 'Daugava', 'Sava', 'Tisza', 'Tiber', 'Main', 'Western Dvina', 'Volkhov', 'Guadalquivir', 'Shannon', 'Inn', 'Drava'],
lead: 'Los llamaron bárbaros porque lo escribieron otros. Hoy la mayoría de los europeos habla sus lenguas. Siete mapas de los pueblos que quedaron fuera de los libros de Roma.',
towns: [
[12.48, 41.9, [[-500, 'Roma', 5], [480, 'Roma', 3]], 'roma'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [13.65, 47.56, [[-800, 'Hallstatt', 2], [-350, '', 0]], 'hallstatt'], [7.02, 47, [[-450, 'La Tène', 2], [-50, '', 0]], 'latene'], [22.5, 38.48, [[-500, 'Delfos', 2], [390, '', 0]], 'delfos'], [32.86, 39.93, [[-270, 'Ancira', 2], [600, '', 0]], 'ancira'], [4.04, 46.92, [[-100, 'Bibracte', 3], [-10, '', 0]], 'bibracte'], [5.37, 43.3, [[-600, 'Marsella', 3]], 'marsella'], [-6.61, 53.58, [[-300, 'Tara', 2], [600, '', 0]], 'tara'],
[6.96, 50.94, [[50, 'Colonia', 3]], 'colonia'], [-0.12, 51.5, [[50, 'Londinium', 3], [410, '', 0], [600, 'Londres', 3], [1000, 'Londres', 4], [1800, 'Londres', 5]], 'londres'], [6.64, 49.75, [[290, 'Tréveris', 4], [480, 'Tréveris', 1]], 'treveris'], [2.35, 48.86, [[300, 'París', 3], [1200, 'París', 5]], 'paris'], [10.32, 36.85, [[-500, 'Cartago', 4], [698, '', 0]], 'cartago'], [12.2, 44.42, [[402, 'Rávena', 3], [760, '', 0]], 'ravena'], [-4.02, 39.86, [[550, 'Toledo', 3], [1100, '', 0]], 'toledo'],
[30.52, 50.45, [[860, 'Kiev', 4]], 'kiev'], [31.28, 58.52, [[860, 'Nóvgorod', 4], [1500, 'Nóvgorod', 1]], 'novgorod'], [14.42, 50.09, [[880, 'Praga', 4]], 'praga'], [19.94, 50.06, [[990, 'Cracovia', 3]], 'cracovia'], [17.1, 48.8, [[830, 'Moravia', 2], [910, '', 0]], 'moravia'], [20.8, 41.11, [[886, 'Ohrid', 3], [1200, '', 0]], 'ohrid'], [22.95, 40.64, [[-300, 'Tesalónica', 3]], 'salonica'], [37.62, 55.75, [[1147, 'Moscú', 2], [1480, 'Moscú', 5]], 'moscu'],
[9.57, 54.49, [[800, 'Hedeby', 3], [1066, '', 0]], 'hedeby'], [17.54, 59.33, [[790, 'Birka', 3], [975, '', 0]], 'birka'], [-1.8, 55.67, [[640, 'Lindisfarne', 2], [900, '', 0]], 'lindis'], [-1.08, 53.96, [[300, 'York', 2], [867, 'Jórvik (York)', 4], [1070, 'York', 2]], 'york'], [-6.26, 53.35, [[841, 'Dublín', 3], [1800, 'Dublín', 4]], 'dublin'], [-21.9, 64.13, [[874, 'Reikiavik', 2]], 'reikiavik'], [1.1, 49.44, [[841, 'Ruan', 3], [1300, '', 0]], 'ruan'], [-5.99, 37.39, [[750, 'Sevilla', 3], [1000, '', 0]], 'sevilla'], [10.4, 63.43, [[997, 'Trondheim', 2]], 'trondheim'], [17.63, 59.9, [[500, 'Upsala', 3], [1200, '', 0]], 'upsala'],
[10.69, 53.87, [[1143, 'Lübeck', 4], [1700, 'Lübeck', 2]], 'lubeck'], [24.1, 56.95, [[1201, 'Riga', 4]], 'riga'], [18.65, 54.35, [[1200, 'Danzig', 4], [1945, 'Gdansk', 4]], 'danzig'], [20.51, 54.71, [[1255, 'Königsberg', 3], [1946, 'Kaliningrado', 3]], 'konig'], [25.28, 54.69, [[1323, 'Vilna', 4]], 'vilna'], [24.75, 59.44, [[1219, 'Tallin', 3]], 'tallin'], [18.07, 59.33, [[1252, 'Estocolmo', 4]], 'estocolmo'], [13.4, 52.52, [[1450, 'Berlín', 3], [1800, 'Berlín', 5]], 'berlin'], [24.94, 60.17, [[1812, 'Helsinki', 4]], 'helsinki'], [21.01, 52.23, [[1600, 'Varsovia', 4]], 'varsovia'], [-3.18, 51.48, [[1850, 'Cardiff', 3]], 'cardiff'], [-3.2, 55.95, [[1450, 'Edimburgo', 3]], 'edim'], [-4.49, 48.39, [[1650, 'Brest', 2]], 'brest'], [16.37, 48.21, [[1300, 'Viena', 4]], 'viena'], [21, 65, [[1000, '', 0]], 'nada']
],
fields: { lenguas: {
span: 150, box: [-24, 34.5, 48, 69], reach: 6, fade: 1.5,
kinds: { cel: ['lenguas celtas', CELTA, [[2.5, 47, -600, 100], [-7.8, 53.2, 300, 1850]]], ger: ['lenguas germánicas', GERMANO, [[9.8, 54, -600, 700], [9.8, 50.4, 700], [14.8, 61.3, 700]]], esl: ['lenguas eslavas', ESLAVO, [[27.8, 51.4, -400, 650], [24, 50, 650], [20.8, 43.6, 750]]], bal: ['bálticas', BALTO, [[25.6, 55.7, -600]]], rom: ['latín y sus hijas', ROMA, [[12.8, 42.8, -250], [1.8, 46.2, 250], [-4, 40, 0]]], gri: ['griego', '#7d62b0', [[22.3, 38.9]]], bal2: ['tracio e ilirio', '#a8a088', [[21.5, 43.4, -600, 300]]], ura: ['fino y parientes', '#4fa39a', [[26.5, 62.7], [40, 58.5, -600, 1000]]], vas: ['íbero y vasco', '#8a5a2a', [[-1, 40, -600, -100], [-1.8, 43.1, 100]]], ira: ['iranias y túrquicas', '#c79a2b', [[37, 47.7, -600, 1780]]], mag: ['húngaro', '#4a5a8a', [[19.8, 47, 950]]], sem: ['púnico y árabe', '#9a7a3a', [[-4.6, 37.4, 760, 1300]]] },
places: [
[2, 47.5, [[-600, 'cel'], [120, 'rom']]], [1.5, 50, [[-600, 'cel'], [150, 'rom']]], [4, 45, [[-600, 'cel'], [60, 'rom']]], [4.5, 51.5, [[-600, 'cel'], [-50, 'ger']]], [7, 47.2, [[-600, 'cel'], [100, 'rom'], [560, 'ger']]], [11, 48.5, [[-600, 'cel'], [80, 'rom'], [500, 'ger']]], [14, 47.8, [[-600, 'cel'], [100, 'rom'], [620, 'esl'], [900, 'ger']]], [15, 49.8, [[-600, 'cel'], [-20, 'ger'], [580, 'esl']]], [19, 47.2, [[-600, 'cel'], [100, 'rom'], [450, 'ger'], [620, 'esl'], [930, 'mag']]], [3, 43.8, [[-600, 'vas'], [-300, 'cel'], [-20, 'rom']]], [-0.6, 44.2, [[-600, 'vas'], [250, 'rom']]], [-3, 48, [[-600, 'cel'], [250, 'rom'], [520, 'cel'], [1920, 'rom']]], [7, 49.8, [[-600, 'cel'], [150, 'rom'], [520, 'ger']]],
[-1, 52, [[-600, 'cel'], [540, 'ger']]], [-2, 54.5, [[-600, 'cel'], [640, 'ger']]], [1, 52.5, [[-600, 'cel'], [470, 'ger']]], [-3.8, 52.4, [[-600, 'cel']]], [-4.8, 50.4, [[-600, 'cel'], [1550, 'ger']]], [-3.5, 56, [[-600, 'cel'], [1300, 'ger']]], [-5, 57.5, [[-600, 'cel'], [1850, 'ger']]], [-6.8, 54.4, [[-600, 'cel'], [1700, 'ger']]], [-6.8, 52.8, [[-600, 'cel'], [1790, 'ger']]], [-9.3, 53.2, [[-600, 'cel']]], [-8.5, 52, [[-600, 'cel'], [1865, 'ger']]],
[-7.5, 42.5, [[-600, 'cel'], [150, 'rom']]], [-4.5, 41.2, [[-600, 'cel'], [0, 'rom']]], [-7.8, 39, [[-600, 'cel'], [0, 'rom'], [780, 'sem'], [1220, 'rom']]], [-1.5, 39, [[-600, 'vas'], [-50, 'rom'], [780, 'sem'], [1270, 'rom']]], [1, 41.5, [[-600, 'vas'], [-20, 'rom']]], [-2, 43, [[-600, 'vas']]], [-5, 37.5, [[-600, 'vas'], [-80, 'rom'], [760, 'sem'], [1290, 'rom']]],
[9.5, 45.2, [[-600, 'cel'], [-150, 'rom']]], [12.3, 42, [[-600, 'rom']]], [15, 40.5, [[-600, 'bal2'], [-250, 'rom']]], [14.5, 37.5, [[-600, 'gri'], [-50, 'rom']]], [9, 40, [[-600, 'bal2'], [-100, 'rom']]], [17, 44.5, [[-600, 'bal2'], [100, 'rom'], [620, 'esl']]], [20, 41.2, [[-600, 'bal2'], [1000, 'bal2']]], [21, 43.8, [[-600, 'bal2'], [150, 'rom'], [610, 'esl']]], [25, 42.8, [[-600, 'bal2'], [250, 'rom'], [600, 'esl']]], [25, 45.8, [[-600, 'bal2'], [170, 'rom']]], [28, 46.8, [[-600, 'ira'], [1000, 'rom']]], [22, 39, [[-600, 'gri']]], [28, 38.5, [[-600, 'gri'], [1150, 'ira']]], [34, 39, [[-600, 'bal2'], [-250, 'cel'], [350, 'gri'], [1120, 'ira']]],
[10, 53, [[-600, 'ger']]], [9.5, 56, [[-600, 'ger']]], [14, 57.5, [[-600, 'ger']]], [16, 60, [[-600, 'ger']]], [9, 60, [[-600, 'ger']]], [12, 64, [[-600, 'ger']]], [22, 67, [[-600, 'ura']]], [10.5, 50.8, [[-600, 'cel'], [-150, 'ger']]], [12.8, 52.5, [[-600, 'ger'], [600, 'esl'], [1230, 'ger']]], [12, 54, [[-600, 'ger'], [620, 'esl'], [1220, 'ger']]], [16.5, 51.5, [[-600, 'ger'], [560, 'esl'], [1340, 'ger'], [1946, 'esl']]], [16.5, 54, [[-600, 'ger'], [600, 'esl'], [1300, 'ger'], [1946, 'esl']]], [20, 52, [[-600, 'ger'], [500, 'esl']]], [21, 54.3, [[-600, 'bal'], [1400, 'ger'], [1946, 'esl']]], [21.5, 49.8, [[-600, 'ger'], [480, 'esl']]], [-19, 64.8, [[-600, 'nad'], [875, 'ger']]],
[24.5, 56, [[-600, 'bal']]], [28, 54.5, [[-600, 'bal'], [700, 'esl']]], [32.5, 55, [[-600, 'bal'], [780, 'esl']]], [26, 51.5, [[-600, 'esl']]], [30, 50, [[-600, 'ira'], [350, 'esl']]], [34, 51, [[-600, 'bal'], [700, 'esl']]], [32, 47.5, [[-600, 'ira'], [1780, 'esl']]], [37, 48.5, [[-600, 'ira'], [1700, 'esl']]], [42, 47, [[-600, 'ira'], [1800, 'esl']]], [38, 55.5, [[-600, 'ura'], [950, 'esl']]], [43, 57, [[-600, 'ura'], [1150, 'esl']]], [33, 58.8, [[-600, 'ura'], [800, 'esl']]], [38, 61, [[-600, 'ura'], [1200, 'esl']]], [26, 58.8, [[-600, 'ura']]], [26, 62.5, [[-600, 'ura']]], [43, 52, [[-600, 'ira'], [1620, 'esl']]], [46, 63, [[-600, 'ura']]]
] } },
scenes: [
{ short: 'Celtas', title: 'De Irlanda a Turquía sin un solo rey', towns: ['hallstatt', 'latene', 'roma', 'delfos', 'ancira', 'bibracte', 'marsella', 'tara', 'cartago'],
polities: { 'Roman Republic': ['República romana', ROMA, []], 'Greek City-States': ['Griegos', '#7d62b0', []], 'Etruscans': ['Etruscos', '#c79a2b', []], 'Galatia': ['Galacia', CELTA, []], 'Macedonian Empire': ['Macedonia', '#8a94a0', []], 'Roman Empire': ['Imperio romano', ROMA, []] },
areas: [{ label: 'mundo celta', color: CELTA, grow: 90, names: [[4.4, 49.9, -500, -60], [-7.8, 55.6, -300], [-6, 43.9, -400, -40]], at: [[12.5, 48, 260, -850, -20], [7.5, 48.2, 260, -780, -45], [4.5, 47.5, 280, -650, -48], [1.5, 47, 300, -560, -48], [2, 50, 260, -480, -48], [14.8, 50, 240, -480, -30], [19, 47.5, 260, -380, -20], [9.5, 45.3, 200, -420, -190], [20.5, 44.5, 200, -290, -20], [-1.5, 52.5, 330, -500, 60], [-7.5, 53.2, 260, -400], [-4, 57, 230, -350], [-5.5, 41.8, 300, -600, -40], [-7.8, 40, 220, -500, -60], [-2, 47.8, 200, -480, -45]] }],
moves: [
{ path: [[8, 47, -400], [9.2, 45.5, -396], [11.5, 43.8, -391], [12.4, 42, -389.5]], label: 'los galos', color: ROJO, icon: 'ejercito', until: -330 },
{ path: [[19, 45.5, -281], [21.5, 42.3, -280], [22.5, 38.7, -278.7]], label: 'a Delfos', color: ROJO, icon: 'ejercito', until: -210 },
{ path: [[23.5, 42.5, -279], [28.5, 41, -277.8], [32.5, 39.8, -274]], label: 'gálatas', color: VERDE, icon: 'gente', width: 5, until: -190 },
{ path: [[5, 44, -58], [6, 47.2, -57.5], [3.5, 50, -56.8], [-2.5, 47.8, -55.8], [1.2, 51.1, -54.4], [4.5, 47.5, -51.6]], label: 'Julio César', color: '#7a2f50', icon: 'ejercito', until: -10 }
],
events: [{ year: -389.5, at: [12.48, 41.9], text: 'saqueo de Roma, hacia 390 a. C.', kind: 'batalla', until: -320, pulse: 8 }, { year: -51.6, at: [4.5, 47.54], text: 'Alesia, 52 a. C.', kind: 'batalla', until: -5, pulse: 5 }],
key: [['area', CELTA, 'pueblos celtas'], ['area', ROMA, 'Roma'], ['line', ROJO, 'incursiones galas'], ['line', '#7a2f50', 'campañas de César']],
sure: 'Las lenguas y los objetos están bien identificados. Dónde nació lo celta, en el centro o en el Atlántico, se discute, y ellos no se veían como un solo pueblo. Las manchas indican presencia aproximada.',
sources: ['Celts', 'Hallstatt culture', 'La Tène culture', 'Gallic Wars', 'Galatia', 'Druid', 'Celtiberians'],
beats: [
{ from: -780, to: -420, seconds: 13, box: OESTE, text: 'Herreros y mineros de sal del centro de Europa comparten arte y lengua con gente del Atlántico y de media España. Sus druidas lo sabían todo de memoria y se negaban a escribirlo. Por eso los contaron sus enemigos.' },
{ from: -410, to: -200, seconds: 13, box: [-11, 34.5, 42, 57], text: 'Saquean Roma, que nunca lo olvidó. Otros llegan a Grecia y algunos se quedan en el centro de Turquía: son los gálatas a los que escribirá san Pablo.' },
{ from: -120, to: -15, seconds: 13, box: OESTE, text: 'César conquista la Galia en ocho años. Los autores antiguos hablan de un millón de muertos y otro millón de esclavos, quizá exagerando. De la lengua gala y sus parientes quedan nombres: París, Lyon, Segovia.' }
] },

{ short: 'Germanos y Roma', title: 'Una frontera que aún se nota', towns: ['roma', 'colonia', 'treveris', 'londres', 'paris', 'cartago', 'ravena', 'const', 'toledo', 'marsella'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, []], 'Western Roman Empire': ['Roma de Occidente', ROMA, []], 'Eastern Roman Empire': ['Roma de Oriente', BIZANCIO, []], 'Goths': ['Godos', '#5f8fc0', []], 'Gothia': ['Godos', '#5f8fc0', []], 'Huns': ['Hunos', '#c79a2b', []], 'Hunnic Empire': ['Hunos', '#c79a2b', []], 'Vandals': ['Vándalos', '#7d9ac0', []], 'Visigoths': ['Visigodos', '#5f8fc0', []], 'Visigothic Kingdom': ['Visigodos', '#5f8fc0', []], 'Vandal Kingdom': ['Vándalos', '#7d9ac0', []], 'Kingdom of the Suebi': ['Suevos', '#8a9ab8', []], 'Kingdom of the Franks': ['Francos', '#3f5f90', []], 'Salian Franks': ['Francos', '#3f5f90', []], 'Ripuarian Franks': ['Francos', '#3f5f90', []], 'Burgundian Kingdom': ['Burgundios', '#6fa0a8', []], 'Anglo-Saxon England': ['Anglos y sajones', '#4c80bd', []], 'Brythons': ['Britanos', CELTA, []], 'Ostrogoths': ['Ostrogodos', '#7a9fd0', []], 'Ostrogothic Kingdom': ['Ostrogodos', '#7a9fd0', []], 'Kingdom of Alamannia': ['Alamanes', '#8ab0b8', []], 'Kingdom of Thuringia': ['Turingios', '#8a9ab8', []], 'Lombards': ['Lombardos', '#9ab0d0', []], 'Kingdom of Soissons': ['Soissons', ROMA, []], 'Alans': '#c9a06a', 'Norse': ['Nórdicos', NORDICO, []], 'Kingdom of the Gepids': ['Gépidos', '#8a9ab8', []] },
roads: [{ path: [[4.4, 52.2, 80], [6.2, 51.7, 85], [7, 50.9, 90], [7.7, 50.3, 95], [8.8, 50.2, 100], [9.3, 49.4, 110], [10, 48.9, 120], [11.8, 48.9, 125], [13.4, 48.6, 128], [16.4, 48.2, 131], [19, 47.6, 134], [18.9, 45.8, 137], [20.5, 44.8, 140], [22.6, 44, 143], [26, 43.7, 147], [28.7, 45.3, 150]], color: '#7a1f3a' }],
names: [[13.8, 50.2, 'Germania libre', 20, 350], [15.2, 47.1, 'el limes', 150, 370]],
moves: [
{ path: [[7, 51.5, 9.3], [9, 52, 9.6], [8.1, 52.4, 9.72]], label: 'tres legiones', color: '#7a2f50', icon: 'ejercito', until: 60 },
{ path: [[14, 50.8, 400], [8.3, 50, 407], [2, 48.5, 407.5], [0, 44, 408.5], [-5, 41, 410], [-5.5, 36.5, 428], [2, 36.4, 433], [10, 36.7, 439.8]], label: 'vándalos', color: ROJO, icon: 'gente', width: 5, until: 480 },
{ path: [[27, 44, 376], [23, 38.5, 396], [12.5, 42, 410.6], [2, 43.7, 418], [-4, 40, 470]], label: 'visigodos', color: VERDE, icon: 'gente', width: 5, until: 540 },
{ path: [[8.8, 54.2, 440], [4.5, 53.6, 448], [1, 52.4, 455]], label: 'anglos y sajones', color: AZUL, icon: 'barco', width: 5, until: 570 },
{ path: [[26, 45.5, 470], [20, 44.8, 480], [14, 45.9, 489], [12.2, 44.4, 493]], label: 'ostrogodos', color: '#2f4f80', icon: 'gente', width: 5, until: 550 }
],
events: [{ year: 9.72, at: [8.13, 52.41], text: 'Teutoburgo, año 9', kind: 'batalla', until: 130, pulse: 12 }, { year: 476.7, at: [12.2, 44.42], text: 'último emperador, 476', kind: 'batalla', until: 530, pulse: 8 }],
key: [['area', ROMA, 'Roma'], ['line', '#7a1f3a', 'frontera romana'], ['line', ROJO, 'vándalos'], ['line', VERDE, 'visigodos'], ['line', AZUL, 'anglos y sajones']],
sure: 'Batallas y reinos están bien fechados. Los caminos son simplificaciones: no eran pueblos puros en marcha, sino ejércitos con familias que recogían gente por el camino. La cantidad de emigrantes se discute.',
sources: ['Battle of the Teutoburg Forest', 'Limes Germanicus', 'Migration Period', 'Vandal Kingdom', 'Anglo-Saxon settlement of Britain', 'Fall of the Western Roman Empire'],
beats: [
{ from: 5, to: 160, seconds: 13, box: OESTE, text: 'Arminio, un germano criado en Roma, embosca a tres legiones en un bosque. Roma renuncia y levanta una frontera en el Rin y el Danubio. Todavía hoy, más o menos por ahí se separan las lenguas latinas de las germánicas.' },
{ from: 170, to: 412, seconds: 13, box: EUROPA, text: 'Durante siglos comercian y muchos germanos son soldados romanos. Cuando los hunos empujan, piden entrar. Los tratan mal y entran por la fuerza.' },
{ from: 413, to: 525, seconds: 14, box: [-12, 33.5, 36, 57], text: 'Son pocos y admiran a Roma: en España, Francia e Italia acaban hablando latín. Solo en Inglaterra pasa lo contrario, y los sajones imponen su lengua. De ellos vienen «guerra», «ropa», «blanco» y nombres como Álvaro o Fernando.' }
] },

{ short: 'El mapa de las lenguas', title: 'Quién acabó hablando qué', field: 'lenguas', towns: ['roma', 'const', 'londres', 'paris', 'kiev', 'praga', 'tara', 'marsella', 'novgorod'],
moves: [],
key: [['area', CELTA, 'celtas'], ['area', GERMANO, 'germánicas'], ['area', ESLAVO, 'eslavas'], ['area', ROMA, 'latín'], ['area', BALTO, 'bálticas']],
sure: 'Las familias son seguras. Los límites anteriores a los romanos se deducen de nombres de ríos y de unas pocas inscripciones, y el color por zonas es una reconstrucción mía.',
sources: ['Celtic languages', 'Germanic languages', 'Slavic languages', 'Baltic languages', 'Uralic languages'],
beats: [
{ from: -550, to: 50, seconds: 12, box: EUROPA, text: 'Hacia 500 a. C. media Europa habla celta. El latín es la lengua de una ciudad pequeña. De los eslavos nadie ha escrito todavía nada.' },
{ from: 100, to: 620, seconds: 13, text: 'Roma extiende el latín hasta el Danubio. Después avanzan las lenguas germánicas y, detrás, muy deprisa, las eslavas.' },
{ from: 650, to: 1100, seconds: 12, text: 'Hacia el año 1000 el mapa ya se parece al de hoy. Los celtas quedan en el borde del Atlántico, y los húngaros se han colado en medio con una lengua de los Urales.' }
] },

{ short: 'Eslavos', title: 'El pueblo que apareció sin que nadie lo viera', towns: ['const', 'kiev', 'novgorod', 'praga', 'cracovia', 'moravia', 'ohrid', 'salonica', 'roma'],
polities: { 'Byzantine Empire': ['Imperio bizantino', BIZANCIO, []], 'Eastern Roman Empire': ['Imperio bizantino', BIZANCIO, []], 'Avar Khaganate': ['Ávaros', '#c79a2b', []], "Samo's Empire": ['Reino de Samo', ESLAVO, []], 'First Bulgarian Empire': ['Bulgaria', '#d08a5a', []], 'Great Moravia': ['Gran Moravia', ESLAVO, []], "Kievan Rus'": ['Rus de Kiev', '#a85a7a', []], 'Kingdom of Poland': ['Polonia', '#c0605a', []], 'Duchy of Bohemia': ['Bohemia', '#b86a4a', []], 'Kingdom of Croatia': ['Croacia', '#c0605a', []], 'Duchy of Croatia': ['Croacia', '#c0605a', []], 'Principality of Serbia': ['Serbia', '#b86a4a', []], 'Carantania': ['Carantania', '#c0605a', []], 'Holy Roman Empire': ['Sacro Imperio', GERMANO, []], 'East Franks': ['Francos del este', GERMANO, []], 'Principality of Hungary': ['Hungría', '#4a5a8a', []], 'Kingdom of Hungary': ['Hungría', '#4a5a8a', []], 'Khazaria': ['Jázaros', '#8fb0c8', []], 'Obotrites': ['Obodritas', '#c0605a', []] },
areas: [{ label: 'pueblos eslavos', color: ESLAVO, grow: 60, names: [[27.5, 53, 480, 880], [18, 53.6, 620, 880]], at: [[27, 51.2, 300, 430, 950], [23, 50.3, 280, 480, 950], [30, 49.5, 260, 490, 900], [19, 51.8, 280, 530, 930], [15, 50, 230, 560, 870], [13, 52.8, 240, 590, 930], [17.5, 47.8, 230, 560, 900], [21, 44.5, 240, 580, 860], [16, 45.3, 220, 600, 870], [23.5, 42.5, 220, 590, 850], [21.8, 40.2, 160, 600, 820], [32, 55, 280, 700, 950], [31.5, 58.3, 240, 750, 950], [37, 53, 260, 800, 1000]] }],
moves: [
{ path: [[26.5, 50.8, 480], [20, 51.5, 530], [13, 52.5, 600]], label: '', color: '#7a1f1a', icon: 'gente', width: 5, rough: true, until: 820 },
{ path: [[26.5, 49.5, 500], [26, 45.5, 545], [22.5, 43, 585], [22, 39.5, 610]], label: 'hacia los Balcanes', color: '#7a1f1a', icon: 'gente', width: 5, rough: true, until: 820 },
{ path: [[28, 52, 620], [31, 55.5, 700], [31.3, 58.4, 760]], label: '', color: '#7a1f1a', icon: 'gente', width: 5, rough: true, until: 900 },
{ path: [[28.8, 41.1, 862.8], [23, 41, 863], [20, 45, 863.3], [17.2, 48.7, 863.6]], label: 'Cirilo y Metodio', color: AZUL, icon: 'gente', until: 985 }
],
events: [{ year: 988, at: [30.52, 50.45], text: 'bautismo de Kiev, 988', kind: 'lugar', pulse: 10 }, { year: 966.3, at: [17.6, 52.5], text: 'bautismo de Polonia, 966', kind: 'lugar', pulse: 10 }],
key: [['area', ESLAVO, 'eslavos'], ['area', BIZANCIO, 'Bizancio'], ['line', '#7a1f1a', 'expansión (aproximada)'], ['line', AZUL, 'misión de Cirilo y Metodio']],
sure: 'Se sabe que ocurrió y lo confirma el ADN: en muchas zonas cambió gran parte de la población. El lugar de partida se sitúa casi siempre entre Ucrania, Bielorrusia y Polonia, pero se discute. Las flechas son orientativas.',
sources: ['Early Slavs', 'Slavic migrations to the Balkans', 'Saints Cyril and Methodius', 'Cyrillic script', 'Christianization of Kievan Rusʹ', 'Baptism of Poland'],
beats: [
{ from: 460, to: 660, seconds: 14, box: [2, 36.5, 45, 60], text: 'Los germanos se han ido hacia Roma y han dejado vacía media Europa. Unos campesinos de los pantanos la ocupan aldea a aldea. En siglo y medio llegan al Báltico y a Grecia.' },
{ from: 700, to: 900, seconds: 14, text: 'Dos hermanos de Tesalónica inventan un alfabeto para predicar en eslavo. Sus discípulos crean otro más sencillo, el cirílico, en Bulgaria. Hoy lo usan unos 250 millones de personas.' },
{ from: 930, to: 1030, seconds: 13, text: 'Polonia se bautiza por Roma y Kiev por Constantinopla. Esa elección parte en dos a los eslavos hasta hoy: letras latinas y católicos a un lado, cirílico y ortodoxos al otro.' }
] },

{ short: 'Vikingos', title: 'Más granjeros y mercaderes que piratas', towns: ['hedeby', 'birka', 'lindis', 'york', 'dublin', 'reikiavik', 'ruan', 'sevilla', 'kiev', 'novgorod', 'const', 'londres', 'paris', 'trondheim', 'upsala'],
polities: { 'Viking settlements': ['Vikingos', NORDICO, []], 'Danelaw': ['Danelaw', NORDICO, []], 'Scandinavian minor kingdoms': ['Escandinavos', NORDICO, []], 'Old Kingdom of Norway': ['Noruega', NORDICO, []], 'Kingdom of Denmark': ['Dinamarca', '#5f7090', []], 'Kingdom of Sweden': ['Suecia', '#8aa0c0', []], 'Duchy of Normandy': ['Normandía', NORDICO, []], "Kievan Rus'": ['Rus de Kiev', '#a85a7a', []], 'North Sea Empire': ['Imperio de Canuto', NORDICO, []], 'Icelandic Commonwealth': ['Islandia', NORDICO, []], 'Byzantine Empire': ['Imperio bizantino', BIZANCIO, []], 'Carolingian Empire': ['Imperio carolingio', '#8a94a0', []], 'Kingdom of the Franks': ['Francos', '#8a94a0', []], 'West Franks': ['Francos', '#8a94a0', []], 'Kingdom of Wessex': ['Wessex', '#c79a2b', []], 'Kingdom of England': ['Inglaterra', '#c79a2b', []], 'Emirate of Córdoba': ['Córdoba', '#2f8a5b', []], 'Norman Italy': ['Normandos', NORDICO, []], 'Kingdom of Northumbria': '#c9a86a', 'Kingdom of Mercia': '#c9a86a', 'Norman England': ['Inglaterra normanda', NORDICO, []], 'Denmark-England': NORDICO },
moves: [
{ path: [[5.5, 60, 792.5], [1, 58, 793], [-1.6, 55.8, 793.4]], label: 'primer gran saqueo', color: ROJO, icon: 'barco', until: 870 },
{ path: [[8, 57, 843], [2, 51.5, 843.4], [-4.5, 48.5, 843.8], [-9.3, 43.5, 844.5], [-9.6, 38.7, 844.65], [-6.2, 37.2, 844.75]], label: 'hasta Sevilla', color: ROJO, icon: 'barco', until: 890 },
{ path: [[6, 61.5, 868], [-6.8, 62, 872], [-15, 63.4, 875], [-21.8, 64, 878]], label: 'a Islandia', color: AZUL, icon: 'barco', width: 5, until: 1010 },
{ path: [[17.6, 59.4, 855], [27, 59.8, 860], [31.3, 58.6, 865], [31.5, 54.8, 875], [30.6, 50.5, 882], [32.5, 46.6, 900], [29.2, 41.3, 907]], label: 'de los varegos a los griegos', color: OCRE, icon: 'barco', flow: true, width: 5, until: 1060 },
{ path: [[10, 55.6, 1013], [3, 53.5, 1014], [0, 51.8, 1016]], label: 'Canuto', color: ROJO, icon: 'barco', until: 1050 },
{ path: [[0.2, 49.4, 1066.72], [0.4, 50.8, 1066.74]], label: 'Guillermo', color: ROJO, icon: 'barco', until: 1080 }
],
events: [{ year: 845.2, at: [2.35, 48.86], text: 'París, 845', kind: 'batalla', until: 890, pulse: 5 }, { year: 911.7, at: [1.1, 49.2], text: 'Normandía, 911', kind: 'lugar', until: 1000, pulse: 5 }, { year: 1066.79, at: [0.49, 50.91], text: 'Hastings, 1066', kind: 'batalla', pulse: 2 }],
key: [['line', ROJO, 'saqueos y conquistas'], ['line', AZUL, 'colonos'], ['flow', OCRE, 'ruta de los ríos'], ['area', NORDICO, 'tierras nórdicas']],
sure: 'Las fechas vienen de crónicas de sus víctimas y de la arqueología. Los cascos con cuernos son un invento del siglo XIX. Las rutas son aproximadas y cada una resume decenas de viajes.',
sources: ['Viking Age', 'Danelaw', 'Varangians', 'Viking raid on Seville', 'Settlement of Iceland', 'Norman Conquest', 'Vikings'],
beats: [
{ from: 791, to: 862, seconds: 14, box: [-13, 36, 34, 64], text: 'Sus barcos no necesitan puerto: cruzan el mar y suben por los ríos. Atacan monasterios porque allí está el oro y nadie lo defiende. En 844 llegan hasta Sevilla y se llevan una derrota.' },
{ from: 864, to: 960, seconds: 14, box: [-24, 38.5, 44, 66], text: 'Unos colonizan Islandia, vacía hasta entonces, y crean un parlamento. Otros bajan los ríos hasta Constantinopla vendiendo pieles y esclavos. Los eslavos los llaman rus, y de ahí viene «Rusia».' },
{ from: 975, to: 1070, seconds: 13, box: [-13, 44, 30, 64.5], text: 'Se bautizan, se hacen reyes y se funden con la gente. Los normandos de 1066 son sus bisnietos, y ya hablan francés. Del nórdico vienen en inglés «they», «sky» o «window», y en español, a través del francés, «flota» y «equipar».' }
] },

{ short: 'Los últimos paganos', title: 'Cruzadas en el norte', towns: ['lubeck', 'riga', 'danzig', 'konig', 'vilna', 'tallin', 'novgorod', 'cracovia', 'moscu', 'estocolmo', 'londres', 'praga', 'kiev'],
polities: { 'Teutonic Order': ['Orden Teutónica', '#3b3330', []], 'Livonian Brothers of the Sword': ['Hermanos de la Espada', '#5a4a44', []], 'Livonian Conference': ['Livonia', '#5a4a44', []], 'Grand Duchy of Lithuania': ['Lituania', BALTO, []], 'Kingdom of Poland': ['Polonia', '#c0605a', []], 'Holy Roman Empire': ['Sacro Imperio', GERMANO, []], 'Kingdom of Denmark': ['Dinamarca', '#5f7090', []], 'Kingdom of Sweden': ['Suecia', '#8aa0c0', []], 'Novgorod Republic': ['Nóvgorod', '#a85a7a', []], 'Kalmar Union': ['Unión de Kalmar', NORDICO, []], 'Golden Horde': ['Horda de Oro', '#c79a2b', []], 'Grand Principality of Moscow': ['Moscú', '#a85a7a', []], 'Kingdom of Hungary': ['Hungría', '#4a5a8a', []], 'Kingdom of England': ['Inglaterra', '#c79a2b', []] },
areas: [{ label: 'paganos bálticos y fineses', color: BALTO, grow: 40, names: [[23, 57.7, 1130, 1215]], at: [[20.8, 54.3, 180, 1050, 1275], [22.5, 56.3, 170, 1050, 1265], [25.5, 56.8, 180, 1050, 1215], [25.8, 58.6, 180, 1050, 1218], [24, 55, 220, 1050, 1380], [26, 62, 330, 1050, 1240], [12.5, 53.6, 150, 1050, 1165]] }],
moves: [
{ path: [[11, 53.5, 1147.4], [13.5, 53.7, 1150], [16, 54, 1165]], label: 'cruzada contra los vendos', color: ROJO, icon: 'ejercito', until: 1225 },
{ path: [[10.8, 54, 1200], [16, 55.4, 1200.5], [23.8, 57.2, 1201.5]], label: 'cruzados a Riga', color: ROJO, icon: 'barco', until: 1260 },
{ path: [[18.6, 53, 1231], [20, 53.9, 1245], [21.2, 54.7, 1255]], label: 'caballeros teutónicos', color: NEGRO, icon: 'ejercito', until: 1330 },
{ path: [[31, 58.3, 1280], [26, 59.5, 1290], [18.5, 57.8, 1300], [11, 54.1, 1310], [3.3, 51.5, 1320], [0.4, 51.4, 1330]], label: 'la Hansa: pieles, cera, trigo y arenque', color: OCRE, icon: 'barco', flow: true, width: 5 }
],
events: [{ year: 1387.1, at: [25.28, 54.69], text: 'bautismo de Lituania, 1387', kind: 'lugar', pulse: 5 }, { year: 1410.5, at: [20.1, 53.48], text: 'Grunwald, 1410', kind: 'batalla', pulse: 4 }],
key: [['area', BALTO, 'pueblos aún paganos'], ['area', '#3b3330', 'Orden Teutónica'], ['line', ROJO, 'cruzadas'], ['flow', OCRE, 'comercio de la Hansa']],
sure: 'Campañas y fundaciones están bien documentadas por los vencedores. Las zonas paganas son aproximadas. En las aldeas, los ritos antiguos siguieron vivos varios siglos más.',
sources: ['Northern Crusades', 'Teutonic Order', 'Old Prussians', 'Hanseatic League', 'Christianization of Lithuania', 'Battle of Grunwald'],
beats: [
{ from: 1140, to: 1235, seconds: 13, box: NORTE, text: 'También hubo cruzadas contra europeos. Quien no podía ir a Jerusalén ganaba el mismo perdón matando paganos en el Báltico. Con los monjes llegan los colonos y los mercaderes alemanes.' },
{ from: 1240, to: 1420, seconds: 14, text: 'Los prusianos originales eran bálticos: los vencieron y los borraron, y su nombre se lo quedaron los alemanes. Lituania resiste hasta 1387, y se bautiza cuando su duque recibe a cambio la corona de Polonia.' }
] },

{ short: 'Lo que queda', title: 'Lenguas que mueren, mitos que vuelven', field: 'lenguas', towns: ['londres', 'paris', 'berlin', 'dublin', 'cardiff', 'edim', 'brest', 'varsovia', 'moscu', 'kiev', 'praga', 'vilna', 'riga', 'helsinki', 'estocolmo', 'viena', 'roma', 'danzig', 'konig', 'reikiavik', 'const'],
moves: [
{ path: [[-8.5, 52, 1846], [-12, 51.5, 1850], [-24, 50, 1856]], label: 'un millón huye del hambre', color: NEGRO, icon: 'gente', flow: true, width: 6, until: 1915 },
{ path: [[21, 54, 1945], [16, 52.8, 1945.8], [10.5, 52, 1947]], label: 'doce millones de alemanes expulsados', color: NEGRO, icon: 'gente', flow: true, width: 6, until: 1968 }
],
key: [['area', CELTA, 'celtas'], ['area', GERMANO, 'germánicas'], ['area', ESLAVO, 'eslavas'], ['area', ROMA, 'latinas'], ['area', BALTO, 'bálticas'], ['area', '#4fa39a', 'fino y estonio']],
sure: 'Las cifras del hambre irlandesa y de las expulsiones de 1945 son las habituales entre historiadores. El color de cada zona es la lengua mayoritaria: muchas ciudades del este fueron de varias lenguas a la vez, con el yidis entre ellas, hasta que las guerras las vaciaron.',
sources: ['Great Famine (Ireland)', 'Irish language', 'Kalevala', 'Romantic nationalism', 'Nazism and race', 'Flight and expulsion of Germans (1944–1950)', 'Names of the days of the week'],
beats: [
{ from: 1450, to: 1870, seconds: 13, box: [-24, 36, 44, 64], text: 'El hambre de 1845 mata a un millón de irlandeses y echa a otro. Con ellos casi se va el gaélico. Mientras, los hermanos Grimm y otros recogen cuentos de aldea, y pueblos sin Estado descubren que son una nación.' },
{ from: 1880, to: 1960, seconds: 14, text: 'Los nazis convierten a los antiguos germanos en una mentira sobre la raza. Su guerra mata a más de veinte millones de eslavos. Después Polonia se desplaza hacia el oeste y millones de alemanes son expulsados.' },
{ from: 1970, to: 2023, seconds: 13, text: 'Lo que queda: Thursday es el día de Thor y Friday el de Frigg. Halloween recuerda una noche celta, Samhain. El galés vuelve a las escuelas. Y Thor llena los cines, mil años después de que lo prohibieran.' }
] }
] };
})();
