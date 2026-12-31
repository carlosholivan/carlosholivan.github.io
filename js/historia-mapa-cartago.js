/* Phoenicians, Carthage and the Punic Wars. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var CART = '#8a5ab0', ROMA = '#c9606a', GRIE = '#5a8fc0', NUM = '#c79a2b';
var MED = [-11, 29, 37, 46], OESTE = [-10, 33, 21, 46], SICILIA = [7, 34.8, 19, 40.2];
var C = { 'Carthage': ['Cartago', CART, []], 'Phoenician Colonies': ['Colonias fenicias', CART, []], 'Phoenicia': ['Fenicia', CART, []], 'Roman Republic': ['Roma', ROMA, []], 'Greek City-States': ['Griegos', GRIE, []], 'Greek Colonies': ['Griegos', GRIE, []], 'Etruscans': ['Etruscos', '#b0a07a', []], 'Macedonian Empire': ['Macedonia', '#7a94a8', []], 'Antigonid Macedonia': ['Macedonia', '#7a94a8', []], 'Ptolemaic Kingdom': ['Egipto', '#6fa08a', []], 'Kingdom of Numidia': ['Numidia', NUM, []], 'Mauretania': ['Mauritania', '#b88a5a', []], 'Seleucid Empire': ['Seléucidas', '#a89ac0', []] };
(window.RELATOS = window.RELATOS || {})['cartago'] = {
title: 'Cartago y las guerras púnicas', maps: ['mediterraneo', 'oeste'], rivers: ['Ebro', 'Rhône', 'Po', 'Tiber', 'Guadalquivir', 'Tagus', 'Medjerda', 'Duero', 'Segura', 'Júcar', 'Garonne'],
lead: 'Una ciudad de mercaderes que estuvo a punto de impedir que existiera el Imperio romano. Si hubiera ganado, quizá hoy no hablaríamos español. Siete mapas, de Tiro al incendio.',
towns: [
[35.2, 33.27, [[-1100, 'Tiro', 4], [-300, 'Tiro', 2]], 'tiro'], [35.37, 33.56, [[-1100, 'Sidón', 3], [-300, '', 0]], 'sidon'], [10.32, 36.85, [[-814, 'Cartago', 4], [-500, 'Cartago', 5], [-145, 'Cartago (ruinas)', 1], [-29, 'Cartago (romana)', 4]], 'cartago'], [10.05, 37.05, [[-1000, 'Útica', 2]], 'utica'], [-6.29, 36.53, [[-900, 'Gadir', 3], [-100, 'Gades', 3]], 'gadir'], [33.63, 34.92, [[-850, 'Kition', 2], [-300, '', 0]], 'kition'], [12.47, 37.87, [[-760, 'Motia', 2], [-396, '', 0]], 'motia'], [1.43, 38.91, [[-650, 'Ibiza', 2]], 'ibiza'], [-4.42, 36.72, [[-770, 'Malaka', 2]], 'malaka'], [8.99, 38.98, [[-730, 'Nora', 1], [-100, '', 0]], 'nora'], [14.5, 35.9, [[-700, 'Malta', 1]], 'malta'], [-9.7, 31.5, [[-650, 'Mogador', 1], [-100, '', 0]], 'mogador'],
[12.48, 41.9, [[-700, 'Roma', 3], [-300, 'Roma', 5]], 'roma'], [15.29, 37.07, [[-733, 'Siracusa', 4]], 'siracusa'], [13.6, 37.3, [[-580, 'Agrigento', 3]], 'agrigento'], [13.36, 38.12, [[-730, 'Palermo', 3]], 'palermo'], [15.55, 38.19, [[-700, 'Mesina', 2]], 'mesina'], [12.44, 37.8, [[-390, 'Lilibeo', 2], [-100, '', 0]], 'lilibeo'], [5.37, 43.3, [[-600, 'Marsella', 3]], 'marsella'],
[-0.98, 37.6, [[-228, 'Cartago Nova', 4]], 'nova'], [-0.27, 39.68, [[-300, 'Sagunto', 3]], 'sagunto'], [-0.48, 38.35, [[-235, 'Akra Leuke', 2], [-150, '', 0]], 'akra'], [1.25, 41.12, [[-218, 'Tarraco', 3]], 'tarraco'], [7.68, 45.07, [[-218, 'Turín', 1]], 'turin'], [14.25, 41.1, [[-300, 'Capua', 3], [-100, '', 0]], 'capua'], [17.24, 40.47, [[-700, 'Tarento', 3], [-100, '', 0]], 'tarento'], [6.61, 36.36, [[-250, 'Cirta', 3]], 'cirta'], [22.88, 37.91, [[-700, 'Corinto', 3], [-146, '', 0]], 'corinto'], [23.73, 37.98, [[-700, 'Atenas', 4]], 'atenas'], [29.9, 31.2, [[-331, 'Alejandría', 5]], 'aleja'], [11.0, 35.8, [[-30, 'Thapsus', 1]], 'thapsus'], [14.3, 32.64, [[-600, 'Leptis Magna', 2]], 'leptis'], [7.77, 36.9, [[-300, 'Hipona', 2]], 'hipona']
],
scenes: [
{ short: 'Los fenicios', title: 'El pueblo que nos enseñó a escribir', towns: ['tiro', 'sidon', 'cartago', 'utica', 'gadir', 'kition', 'motia', 'ibiza', 'malaka', 'nora', 'malta', 'mogador', 'atenas'],
polities: C,
areas: [{ label: '', color: CART, grow: 60, at: [[35.4, 33.7, 90, -1050], [33.5, 34.9, 45, -850], [10.2, 36.8, 70, -814], [12.6, 38, 45, -750], [9, 39.1, 60, -730], [-6, 36.6, 80, -850], [-4.3, 36.8, 60, -770], [1.4, 38.9, 35, -650], [14.4, 35.9, 30, -720], [-6.2, 35.2, 60, -750]] }],
moves: [
{ path: [[35.1, 33.3, -900], [33.5, 34.6, -880], [27.5, 35.6, -860], [16, 36.4, -840], [10.6, 37, -814]], label: 'Dido, según la leyenda', color: ROJO, icon: 'barco', width: 5, until: -640 },
{ path: [[10.6, 37.2, -810], [8.8, 38.6, -790], [1.5, 38.6, -775], [-4.4, 36.3, -765], [-6.4, 36.4, -755]], label: 'en busca de plata', color: OCRE, icon: 'plata', flow: true, width: 5 },
{ path: [[34.8, 33.6, -800], [28, 36, -780], [23.8, 37.7, -770]], label: 'el alfabeto', color: AZUL, icon: 'gente', flow: true, width: 5 }
],
key: [['area', CART, 'ciudades fenicias'], ['flow', OCRE, 'ruta de la plata'], ['flow', AZUL, 'el alfabeto']],
sure: 'Las colonias están fechadas por excavación, y Cartago aparece hacia 800 a. C., muy cerca de la fecha tradicional de 814. La historia de Dido es una leyenda contada por griegos y romanos. Las rutas son las que permiten vientos y corrientes.',
sources: ['Phoenicia', 'Phoenician alphabet', 'Dido', 'Tyre, Lebanon', 'Cádiz', 'Tyrian purple'],
beats: [
{ from: -1000, to: -815, seconds: 13, box: [10, 29.5, 38, 42], text: 'En una costa estrecha, sin campo para todos, viven los mejores marinos de su tiempo. Venden madera de cedro y una tela púrpura que solo pagan los reyes. Y para llevar las cuentas usan veintidós letras.' },
{ from: -814, to: -650, seconds: 14, box: MED, text: 'Los griegos copian esas letras y les añaden vocales. De ahí vienen las que estás leyendo. Las naves de Tiro llegan a Cádiz, y a medio camino fundan una «ciudad nueva»: Qart Hadasht, Cartago.' }
] },

{ short: 'La gran ciudad', title: 'Una república de mercaderes', towns: ['cartago', 'utica', 'gadir', 'motia', 'ibiza', 'nora', 'malta', 'siracusa', 'agrigento', 'palermo', 'roma', 'marsella', 'tiro', 'leptis', 'tarento', 'mogador', 'atenas'],
polities: C,
moves: [
{ path: [[10.4, 37, -482], [12.2, 37.9, -481], [13.6, 38.1, -480]], label: 'Amílcar', color: '#5a2a80', icon: 'ejercito', until: -430 },
{ path: [[9.8, 36.9, -470], [0, 36, -460], [-6, 35.9, -455], [-10.2, 31, -450], [-10.9, 29.4, -446]], label: 'Hanón, hacia África', color: OCRE, icon: 'barco', width: 5, until: -380 },
{ path: [[10.5, 37, -410], [12.3, 37.7, -409], [13.7, 37.2, -406], [15.1, 37, -405]], label: 'guerra por Sicilia', color: '#5a2a80', icon: 'ejercito', width: 5, until: -350 },
{ path: [[15.3, 36.9, -310.6], [12, 37.3, -310.3], [10.7, 36.7, -310]], label: 'Agatocles', color: AZUL, icon: 'ejercito', until: -285 }
],
events: [{ year: -480, at: [13.82, 37.97], text: 'Hímera, 480 a. C.', kind: 'batalla', until: -420, pulse: 12 }],
key: [['area', CART, 'Cartago'], ['area', GRIE, 'griegos'], ['area', ROMA, 'Roma'], ['line', '#5a2a80', 'ejércitos cartagineses']],
sure: 'Casi todo lo cuentan sus enemigos, porque sus libros se perdieron. El sacrificio de niños lo afirman autores griegos y romanos y lo apoyan muchos estudios de los cementerios, pero no todos los arqueólogos están de acuerdo. El dominio en el interior es aproximado.',
sources: ['Ancient Carthage', 'Constitution of Carthage', 'Hanno the Navigator', 'Sicilian Wars', 'Tophet', 'Tanit', 'Battle of Himera (480 BC)'],
beats: [
{ from: -590, to: -415, seconds: 14, box: OESTE, text: 'Cuando Tiro cae en manos de otros imperios, Cartago hereda sus puertos. No la gobierna un rey: elige cada año dos jueces. Aristóteles, que no regalaba elogios, dijo que era una de las ciudades mejor gobernadas.' },
{ from: -412, to: -270, seconds: 14, text: 'Dos siglos pelea con Siracusa por Sicilia, el granero del Mediterráneo. En vez de soldados propios, paga mercenarios de todas partes. Con Roma firma tratados: aún son amigas.' }
] },

{ short: 'Primera guerra', title: 'Roma aprende a navegar', towns: ['cartago', 'roma', 'siracusa', 'agrigento', 'palermo', 'mesina', 'lilibeo', 'malta', 'utica', 'nora', 'tarento'],
polities: C,
moves: [
{ path: [[15.9, 39.2, -264.6], [15.6, 38.3, -264.2], [14.9, 37.6, -263], [13.8, 37.4, -262]], label: 'legiones', color: ROJO, icon: 'ejercito', until: -254 },
{ path: [[15.6, 37, -256.6], [13.9, 36.8, -256.4], [11.2, 37.1, -256.1], [10.6, 36.8, -255.6]], label: 'Régulo', color: ROJO, icon: 'barco', width: 5, until: -250 },
{ path: [[12.3, 41.6, -242], [11.9, 39.5, -241.6], [12.1, 38.1, -241.2]], label: 'la última flota', color: ROJO, icon: 'barco', width: 5, until: -238 }
],
events: [{ year: -260, at: [15.25, 38.35], text: 'Milas, 260 a. C.', kind: 'batalla', until: -254, pulse: 2 }, { year: -256.4, at: [13.95, 36.95], text: 'Ecnomo, 256 a. C.', kind: 'batalla', until: -250, pulse: 2 }, { year: -255, at: [10.25, 36.65], text: 'derrota de Régulo', kind: 'batalla', until: -249, pulse: 2 }, { year: -241.1, at: [12.2, 37.98], text: 'islas Egadas, 241 a. C.', kind: 'batalla', pulse: 2 }, { year: -240, at: [10, 36.4], text: 'se rebelan los mercenarios', kind: 'batalla', pulse: 2 }],
key: [['area', CART, 'Cartago'], ['area', ROMA, 'Roma'], ['line', ROJO, 'campañas romanas']],
sure: 'Lo cuenta Polibio, un griego amigo de los Escipiones, un siglo después. Las batallas son seguras: junto a las Egadas se han encontrado los espolones de los barcos hundidos. Las cifras de muertos pueden estar infladas.',
sources: ['First Punic War', 'Corvus (boarding device)', 'Battle of the Aegates', 'Mercenary War', 'Polybius'],
beats: [
{ from: -266, to: -254, seconds: 14, box: SICILIA, text: 'Unos mercenarios de Mesina piden ayuda a las dos. Ninguna quiere ver a la otra a un paso de casa. Roma no tenía flota: copia un barco cartaginés varado y le pone un puente para abordar, y convierte el mar en tierra.' },
{ from: -253, to: -237, seconds: 14, text: 'Veintitrés años de guerra. Las tormentas ahogan a más de cien mil romanos, y aun así construyen otra flota. Cartago pierde Sicilia, y luego casi la destruyen sus propios soldados, a los que no puede pagar.' }
] },

{ short: 'Aníbal', title: 'Por donde nadie lo esperaba', towns: ['cartago', 'roma', 'nova', 'gadir', 'sagunto', 'akra', 'tarraco', 'marsella', 'turin', 'capua', 'tarento', 'siracusa', 'ibiza', 'malaka'],
polities: C,
moves: [
{ path: [[10, 36.7, -237.4], [0, 36, -237.1], [-6, 36.5, -236.6], [-4, 37.6, -233], [-1, 38.2, -229]], label: 'Amílcar Barca', color: '#5a2a80', icon: 'ejercito', until: -222 },
{ path: [[-1, 37.7, -218.45], [-0.4, 39.6, -218.38], [1.5, 41.6, -218.25], [3, 42.8, -218.15], [4.7, 44, -218.02], [6, 45, -217.95], [7.4, 45.1, -217.88], [9.6, 45.1, -217.7], [11.2, 44, -217.45], [12.1, 43.2, -217.35], [14, 42.2, -216.9], [16.1, 41.3, -216.5]], label: 'Aníbal', color: '#5a2a80', icon: 'ejercito', width: 7, until: -205 },
{ path: [[16.1, 41.2, -216.2], [14.3, 41, -215.8], [17, 40.6, -212.2], [12.7, 41.8, -211.2], [16.4, 39.2, -207]], label: '', color: '#5a2a80', icon: 'ejercito', width: 4 }
],
events: [{ year: -219, at: [-0.27, 39.68], text: 'asedio de Sagunto', kind: 'batalla', until: -217.5, pulse: 0.7 }, { year: -217.9, at: [9.6, 45.02], text: 'Trebia', kind: 'batalla', until: -211, pulse: 0.5 }, { year: -217.4, at: [12.1, 43.15], text: 'Trasimeno', kind: 'batalla', until: -211, pulse: 0.5 }, { year: -216.5, at: [16.15, 41.3], text: 'Cannas, 216 a. C.', kind: 'batalla', until: -205, pulse: 0.6 }],
key: [['area', CART, 'Cartago'], ['area', ROMA, 'Roma'], ['line', '#5a2a80', 'los Barca'], ['battle', '', 'victorias de Aníbal']],
sure: 'La campaña está bien contada, aunque por el lado romano. No se sabe por qué paso cruzó los Alpes: se discute desde la Antigüedad y aquí se dibuja uno posible. El dominio cartaginés en España es aproximado.',
sources: ['Hannibal', 'Barcid', 'Hannibal\u2019s crossing of the Alps', 'Battle of Cannae', 'Siege of Saguntum', 'Cartagena, Spain'],
beats: [
{ from: -238, to: -219.2, seconds: 13, box: [-10, 34.5, 14, 45.5], text: 'Amílcar Barca busca en España la plata para pagar a Roma y para vengarse de ella. Funda ciudades: Cartagena todavía lleva el nombre de Cartago. Su hijo Aníbal crece entre soldados.' },
{ from: -218.5, to: -217.2, seconds: 15, box: [-9, 35.5, 19, 47], text: 'Roma lo espera por mar. Él sale por tierra: cruza los Pirineos, el Ródano y los Alpes con elefantes y ya con nieve. Llega con la mitad de los hombres, y los galos se le unen.' },
{ from: -217.1, to: -207, seconds: 14, box: [4, 36, 20, 46], text: 'En Cannas rodea a un ejército mayor que el suyo: mueren unos 50.000 romanos en una tarde. Aún se estudia en las academias militares. Pero Roma no se rinde, y la mayoría de sus aliados sigue con ella.' }
] },

{ short: 'Escipión', title: 'Aprender del enemigo para vencerlo', towns: ['cartago', 'roma', 'nova', 'gadir', 'tarraco', 'siracusa', 'capua', 'cirta', 'utica', 'tarento', 'ibiza'],
polities: C,
moves: [
{ path: [[12.2, 41.6, -210.6], [5, 42.8, -210.4], [1.3, 41, -210], [-0.8, 37.8, -209], [-3.6, 38, -208], [-5.9, 37.5, -206]], label: 'Escipión en España', color: ROJO, icon: 'ejercito', width: 6, until: -200 },
{ path: [[2, 42.6, -207.9], [5.5, 44.6, -207.7], [9, 45, -207.6], [13, 43.75, -207.45]], label: 'Asdrúbal', color: '#5a2a80', icon: 'ejercito', until: -204 },
{ path: [[12.4, 37.7, -204.5], [10.3, 37.2, -204.3], [9.4, 36.3, -202.1]], label: 'Escipión en África', color: ROJO, icon: 'barco', width: 6 },
{ path: [[17, 39, -203.6], [12.5, 36.5, -203.3], [10.8, 35.6, -203], [9.5, 36.2, -202.1]], label: 'Aníbal vuelve', color: '#5a2a80', icon: 'barco', width: 5 },
{ path: [[6.6, 36.3, -202.9], [9.3, 36.1, -202.15]], label: 'Masinisa', color: '#8a6a10', icon: 'ejercito' },
{ path: [[10.4, 37, -195.5], [20, 35, -195], [35, 33.4, -194.6]], label: 'Aníbal, exiliado', color: '#5a2a80', icon: 'barco', flow: true }
],
events: [{ year: -212, at: [15.29, 37.07], text: 'muere Arquímedes, 212 a. C.', kind: 'batalla', until: -207, pulse: 1 }, { year: -206.1, at: [-5.95, 37.5], text: 'Ilipa', kind: 'batalla', until: -201, pulse: 0.7 }, { year: -207.45, at: [13, 43.75], text: 'Metauro', kind: 'batalla', until: -203, pulse: 0.7 }, { year: -202.1, at: [9.4, 36.2], text: 'Zama, 202 a. C.', kind: 'batalla', pulse: 0.8 }],
key: [['area', ROMA, 'Roma'], ['area', CART, 'Cartago'], ['area', NUM, 'Numidia'], ['line', ROJO, 'Escipión'], ['line', '#5a2a80', 'los Barca']],
sure: 'Hechos bien documentados. El lugar exacto de Zama no está identificado con seguridad. Los límites de Numidia son aproximados, y en los primeros años el mapa la pinta como Roma porque los datos la cuentan como aliada suya.',
sources: ['Scipio Africanus', 'Battle of Ilipa', 'Battle of the Metaurus', 'Battle of Zama', 'Masinissa', 'Archimedes'],
beats: [
{ from: -212.5, to: -205.2, seconds: 14, box: [-9, 34, 19, 46], text: 'Un romano de veinticinco años, que sobrevivió a Cannas, conquista la España cartaginesa copiando las trampas de Aníbal. Así entra Roma en la península, y ya no se irá en seis siglos.' },
{ from: -205, to: -192, seconds: 14, text: 'Escipión lleva la guerra a África y gana con la caballería que antes ganaba para Aníbal: los jinetes númidas, antepasados de los bereberes. Cartago entrega sus barcos y paga durante cincuenta años.' }
] },

{ short: 'El incendio', title: 'Borrar una ciudad', towns: ['cartago', 'utica', 'roma', 'cirta', 'gadir', 'nova', 'corinto', 'atenas', 'aleja', 'siracusa', 'leptis', 'hipona'],
polities: C,
moves: [
{ path: [[8, 36, -170], [9, 36.1, -160], [9.8, 36.2, -151]], label: 'Numidia avanza', color: '#8a6a10', icon: 'ejercito', until: -147 },
{ path: [[12.4, 41.5, -149.5], [12.2, 38.2, -149.2], [10.2, 37.2, -149]], label: 'Escipión Emiliano', color: ROJO, icon: 'barco', width: 6 },
{ path: [[10.6, 37.2, -145.8], [11.8, 39.5, -145.4], [12.3, 41.6, -145]], label: '50.000 esclavos', color: NEGRO, icon: 'gente', width: 5 }
],
events: [{ year: -146.3, at: [10.32, 36.85], text: 'arde Cartago, 146 a. C.', kind: 'batalla', pulse: 4 }, { year: -146.1, at: [22.88, 37.91], text: 'arde Corinto, el mismo año', kind: 'batalla', pulse: 4 }],
key: [['area', ROMA, 'Roma'], ['area', CART, 'Cartago'], ['area', NUM, 'Numidia'], ['line', ROJO, 'ataque romano'], ['line', NEGRO, 'vendidos como esclavos']],
sure: 'La destrucción está contada por Apiano, a partir de Polibio, que la vio con sus ojos, y la arqueología encuentra la capa de ceniza. Que echaran sal a los campos es un invento del siglo XIX.',
sources: ['Third Punic War', 'Siege of Carthage (Third Punic War)', 'Cato the Elder', 'Carthago delenda est', 'Battle of Corinth (146 BC)', 'Mago (agricultural writer)'],
beats: [
{ from: -190, to: -150.5, seconds: 13, box: [-9, 30, 32, 46], text: 'Cartago paga su deuda y vuelve a ser rica. En Roma, el viejo Catón acaba todos sus discursos igual: «y además, hay que destruir Cartago». Cuando ella se defiende de Numidia sin pedir permiso, ya tienen la excusa.' },
{ from: -149.6, to: -143, seconds: 15, box: [4, 33.5, 20, 43], text: 'Resisten tres años. Las mujeres dan el pelo para hacer cuerdas. Roma quema la ciudad casa por casa y vende a los que quedan. De su biblioteca solo se salva un tratado de agricultura.' }
] },

{ short: 'Lo que queda', title: 'Quién ganó de verdad', towns: ['cartago', 'roma', 'nova', 'gadir', 'ibiza', 'malaka', 'hipona', 'leptis', 'tarraco', 'malta', 'siracusa', 'cirta', 'atenas', 'aleja', 'tiro'],
polities: { 'Roman Republic': C['Roman Republic'], 'Roman Empire': ['Imperio romano', ROMA, []], 'Western Roman Empire': ['Roma de Occidente', ROMA, []], 'Eastern Roman Empire': ['Roma de Oriente', '#8f4f86', []], 'Kingdom of Numidia': C['Kingdom of Numidia'], 'Mauretania': C['Mauretania'], 'Ptolemaic Kingdom': C['Ptolemaic Kingdom'] },
areas: [{ label: 'aún se habla púnico', color: CART, grow: 60, names: [[8.6, 34.4, -60, 420]], at: [[9.6, 36, 210, -140, 430], [7, 36.2, 160, -140, 430], [13.6, 32.6, 150, -140, 400], [8.9, 39.3, 90, -140, 190], [-5.6, 36.6, 90, -140, 60], [14.4, 35.9, 50, -140, 200]] }],
moves: [
{ path: [[10.2, 36.5, -40], [11, 38.5, 0], [12.2, 41.5, 40]], label: 'trigo de África para Roma', color: OCRE, icon: 'barco', flow: true, width: 6 },
{ path: [[14.3, 32.8, 180], [13.5, 37, 187], [12.5, 41.7, 193]], label: 'Septimio Severo, emperador', color: MORADO, icon: 'gente', width: 5, until: 260 }
],
events: [{ year: 396, at: [7.77, 36.9], text: 'san Agustín', kind: 'lugar', pulse: 15 }],
key: [['area', ROMA, 'Roma'], ['area', CART, 'zonas donde se seguía hablando púnico'], ['flow', OCRE, 'trigo']],
sure: 'Las inscripciones en púnico tardío y las cartas de san Agustín prueban que la lengua duró seis siglos más. Las zonas son aproximadas.',
sources: ['Punic language', 'Neo-Punic', 'Septimius Severus', 'Augustine of Hippo', 'Roman Carthage', 'Etymology of Hispania'],
beats: [
{ from: -140, to: 60, seconds: 13, box: OESTE, text: 'Sin rival, Roma se queda con todo el Mediterráneo en un siglo. Tanto oro y tantos esclavos arruinan a sus campesinos y acaban con su república. La victoria la cambió más que la derrota.' },
{ from: 70, to: 420, seconds: 15, box: [-11, 29, 34, 46], text: 'Un nieto de Cartago, Septimio Severo, llega a emperador hablando latín con acento púnico. San Agustín, que marcó el cristianismo, era de allí. Y España guarda sus nombres: Cartagena, Cádiz, Málaga, Ibiza. Quizá también «Hispania».' }
] }
] };
})();
