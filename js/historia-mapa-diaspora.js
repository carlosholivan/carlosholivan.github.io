/* Peoples without a state of their own for centuries: the Jews and the Roma. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var JUDIO = '#4668b0', ROM = '#2f8a6b', ISLAM = '#5fa06a', ROMA = '#c9709a', CRIST = '#b8a07a';
var LEVANTE = [22, 26, 54, 42], MED = [-12, 24, 54, 55], EUROPA = [-11, 34, 46, 60];
(window.RELATOS = window.RELATOS || {})['diaspora'] = {
title: 'Judíos y romaníes: pueblos en diáspora', maps: ['estepa', 'islam'], rivers: ['Danube', 'Rhine', 'Elbe', 'Oder', 'Vistula', 'Dnieper', 'Dniester', 'Volga', 'Don', 'Seine', 'Loire', 'Ebro', 'Tagus', 'Guadalquivir', 'Nile', 'Euphrates', 'Tigris', 'Al Furat', 'Dicle', 'Indus', 'Ganges', 'Jordan', 'Po', 'Yamuna', 'Sutlej', 'Prut'],
lead: 'Dos pueblos que vivieron siglos repartidos entre países ajenos, uno unido por un libro y otro por una lengua. Se ve por dónde pasaron, quién los echó y qué dejaron. Siete mapas.',
towns: [
[35.23, 31.78, [[-1000, 'Jerusalén', 4]], 'jeru'], [35.19, 32.28, [[-880, 'Samaria', 3], [-700, '', 0]], 'samaria'], [44.42, 32.54, [[-1000, 'Babilonia', 5], [0, '', 0]], 'babilonia'], [43.13, 36.36, [[-900, 'Nínive', 4], [-610, '', 0]], 'ninive'], [29.92, 31.2, [[-331, 'Alejandría', 5], [700, 'Alejandría', 3]], 'aleja'], [32.89, 24.09, [[-500, 'Elefantina', 1], [-390, '', 0]], 'elefantina'], [48.26, 32.19, [[-700, 'Susa', 3], [200, '', 0]], 'susa'], [44, 32.1, [[300, 'Sura', 2], [1040, '', 0]], 'sura'], [44.37, 33.31, [[762, 'Bagdad', 5]], 'bagdad'], [12.48, 41.9, [[-200, 'Roma', 5], [500, 'Roma', 3], [1900, 'Roma', 4]], 'roma'], [35.5, 32.79, [[200, 'Tiberíades', 2], [1000, '', 0]], 'tiber'],
[31.25, 30.05, [[969, 'El Cairo', 5]], 'cairo'], [-4.78, 37.88, [[750, 'Córdoba', 5], [1236, 'Córdoba', 2]], 'cordoba'], [-4.02, 39.86, [[1000, 'Toledo', 4], [1600, 'Toledo', 2]], 'toledo'], [8.27, 50, [[900, 'Maguncia', 3], [1500, '', 0]], 'maguncia'], [8.36, 49.63, [[950, 'Worms', 3], [1700, '', 0]], 'worms'], [4.83, 43.95, [[1200, 'Aviñón', 2], [1500, '', 0]], 'avinon'], [22.95, 40.64, [[1000, 'Tesalónica', 4]], 'salonica'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'], [-0.12, 51.5, [[1066, 'Londres', 4]], 'londres'], [2.35, 48.86, [[1000, 'París', 4]], 'paris'], [19.94, 50.06, [[1250, 'Cracovia', 4]], 'cracovia'], [25.28, 54.69, [[1330, 'Vilna', 4]], 'vilna'], [4.9, 52.37, [[1590, 'Ámsterdam', 4]], 'amsterdam'], [-5, 34.03, [[800, 'Fez', 4]], 'fez'], [44.2, 15.35, [[500, 'Saná', 3]], 'sana'], [48.05, 42, [[800, 'Jazaria', 2], [965, '', 0]], 'jazaria'],
[21.01, 52.23, [[1600, 'Varsovia', 4]], 'varsovia'], [30.72, 46.48, [[1800, 'Odesa', 4]], 'odesa'], [30.52, 50.45, [[1000, 'Kiev', 4]], 'kiev'], [13.4, 52.52, [[1700, 'Berlín', 5]], 'berlin'], [16.37, 48.21, [[1300, 'Viena', 4]], 'viena'], [19.18, 50.03, [[1940, 'Auschwitz', 3]], 'auschwitz'], [22.05, 52.63, [[1942, 'Treblinka', 2]], 'treblinka'], [30.45, 50.47, [[1941, 'Babi Yar', 2], [1990, '', 0]], 'babi'],
[73, 26.3, [[500, 'Rayastán', 2], [1100, '', 0]], 'rajastan'], [68.42, 33.55, [[977, 'Ghazni', 3], [1200, '', 0]], 'ghazni'], [44.5, 40.18, [[900, 'Armenia', 2], [1300, '', 0]], 'armenia'], [21.7, 36.8, [[1350, 'Modón', 2], [1510, '', 0]], 'modon'], [26.1, 44.43, [[1500, 'Bucarest', 4]], 'bucarest'], [27.6, 47.16, [[1560, 'Iasi', 3]], 'iasi'], [2.17, 41.38, [[1200, 'Barcelona', 4]], 'bcn'], [-3.7, 40.42, [[1561, 'Madrid', 5]], 'madrid'], [-6.14, 36.69, [[1750, 'Jerez', 3]], 'jerez'], [19.04, 47.5, [[1400, 'Budapest', 4]], 'budapest'], [21.43, 42, [[1900, 'Skopie', 3]], 'skopie'],
[34.78, 32.08, [[1909, 'Tel Aviv', 4]], 'telaviv'], [-73.94, 40.7, [[1700, 'Nueva York', 5]], 'ny'], [-58.4, -34.6, [[1700, 'Buenos Aires', 5]], 'baires'], [37.62, 55.75, [[1500, 'Moscú', 5]], 'moscu'], [-43.2, -22.9, [[1700, 'Río de Janeiro', 4]], 'rio']
],
scenes: [
{ short: 'El exilio', title: 'Perder el templo y ganar un libro', towns: ['jeru', 'samaria', 'babilonia', 'ninive', 'aleja', 'elefantina', 'susa'],
polities: { 'Neo-Assyrian Empire': ['Imperio asirio', '#a3764a', []], 'Assyrian Egypt': ['Imperio asirio', '#a3764a', []], 'Neo-Babylonian Empire': ['Imperio de Babilonia', '#8a6fb0', []], 'Achaemenid Empire': ['Imperio persa', '#c79a2b', []], 'Twenty-sixth Dynasty of Egypt': ['Egipto', '#6fa08a', []], 'Twenty-second Dynasty of Egypt': ['Egipto', '#6fa08a', []], 'Median Kingdom': ['Medos', '#8a94a0', []], 'Lydia': ['Lidia', '#b0a07a', []], 'Kingdom of Urartu': ['Urartu', '#8a94a0', []], 'Phoenicia': ['Fenicia', '#7aa0b0', []] },
areas: [{ label: 'Israel', color: JUDIO, names: [[35.8, 32.75, -900, -723]], at: [[35.3, 32.5, 65, -900, -722]] }, { label: 'Judá', color: '#2f4f90', names: [[34.6, 31.15, -900, -587], [34.6, 31.15, -520, -400]], at: [[35, 31.45, 55, -900, -586], [35.1, 31.6, 45, -530]] }, { label: '', color: JUDIO, at: [[44.5, 32.4, 110, -590], [48.2, 32.2, 70, -530], [31.2, 30.2, 80, -580], [32.9, 24.1, 40, -520, -400]] }],
moves: [
{ path: [[35.2, 32.3, -722], [37.2, 35.8, -721], [42.8, 36.5, -719]], label: 'deportados de Israel', color: ROJO, icon: 'gente', until: -640 },
{ path: [[35.2, 31.8, -587], [37, 35.6, -586], [41, 34.8, -585], [44.4, 32.6, -584]], label: 'destierro a Babilonia', color: ROJO, icon: 'gente', width: 5, until: -545 },
{ path: [[44.4, 32.7, -538], [40.8, 35, -537], [37, 35.4, -536], [35.3, 31.9, -535]], label: 'vuelven algunos', color: AZUL, icon: 'gente', until: -440 }
],
events: [{ year: -722, at: [35.19, 32.28], text: 'cae Samaria, 722 a. C.', kind: 'batalla', until: -640, pulse: 8 }, { year: -586, at: [35.23, 31.78], text: 'arde el Templo, 586 a. C.', kind: 'batalla', until: -520, pulse: 6 }],
key: [['area', JUDIO, 'israelitas y judíos'], ['line', ROJO, 'deportaciones'], ['line', AZUL, 'regreso']],
sure: 'Las dos deportaciones aparecen también en textos asirios y babilonios. El Éxodo de Egipto y el gran reino de David no se han podido comprobar con la arqueología. Las rutas son las habituales de la época.',
sources: ['Kingdom of Israel (Samaria)', 'Babylonian captivity', 'Yehud (Persian province)', 'Elephantine papyri and ostraca', 'Composition of the Torah'],
beats: [
{ from: -800, to: -620, seconds: 12, box: LEVANTE, text: 'Dos reinos pequeños entre dos gigantes. Asiria borra el del norte y dispersa a su gente, que se pierde entre los demás. De ahí la leyenda de las diez tribus.' },
{ from: -610, to: -440, seconds: 14, text: 'Babilonia destruye Jerusalén y su templo. Lo normal era olvidar al dios vencido. Ellos hacen lo contrario: ponen por escrito su historia y defienden que hay un solo dios para todo el mundo. De esa idea salen también el cristianismo y el islam.' }
] },

{ short: 'La dispersión', title: 'Una religión que cabe en el equipaje', towns: ['jeru', 'aleja', 'roma', 'sura', 'tiber', 'const', 'babilonia', 'bagdad', 'cordoba', 'sana', 'jazaria', 'cairo'],
polities: { 'Roman Republic': ['Roma', ROMA, []], 'Roman Empire': ['Imperio romano', ROMA, []], 'Eastern Roman Empire': ['Roma de Oriente', '#8f4f86', []], 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Western Roman Empire': ['Roma de Occidente', ROMA, []], 'Parthian Empire': ['Imperio parto', '#c79a2b', []], 'Sasanian Empire': ['Imperio sasánida', '#c79a2b', []], 'Umayyad Caliphate': ['Califato', ISLAM, []], 'Abbasid Caliphate': ['Califato', ISLAM, []], 'Rashidun Caliphate': ['Califato', ISLAM, []], 'Emirate of Córdoba': ['Córdoba', '#2f8a5b', []], 'Khazaria': ['Jázaros', '#8fb0c8', []], 'Himyarite Kingdom': ['Himyar', '#a3764a', []], 'Carolingian Empire': ['Francos', '#8a94a0', []], 'Kingdom of the Franks': ['Francos', '#8a94a0', []] },
areas: [{ label: 'comunidades judías', color: JUDIO, grow: 60, names: [[46.5, 30.4, 60, 860]], at: [[35.1, 31.6, 80, -60, 135], [35.4, 32.8, 60, -60], [44.3, 32.6, 170, -60], [30.5, 30.8, 130, -60, 118], [31, 30.4, 80, 300], [48.5, 32, 90, -60], [12.5, 41.9, 90, -60], [28, 38.6, 130, -60], [36.2, 34.8, 100, -60], [22.8, 40, 90, 0], [21.6, 32.6, 90, -60, 118], [10.2, 36.6, 100, 100], [15.5, 38, 80, 50], [-4, 38, 170, 300], [3.8, 43.6, 90, 400], [44.6, 15.5, 130, 350], [39.6, 24.5, 60, 200, 628], [47.5, 43, 110, 780], [51.5, 32.6, 90, 200], [-5, 34, 90, 600]] }],
moves: [
{ path: [[35.1, 31.9, 71], [33, 33.9, 73], [25, 35, 76], [16.5, 37.5, 79], [12.6, 41.7, 81]], label: 'esclavos a Roma', color: ROJO, icon: 'barco', until: 170 },
{ path: [[35.2, 31.9, 135], [35.4, 32.8, 141]], label: 'a Galilea', color: ROJO, icon: 'gente', until: 240 },
{ path: [[44, 32.3, 700], [38, 31.5, 730], [31, 30.6, 760], [19, 31, 790], [4, 34.5, 815], [-4.5, 37.7, 840]], label: 'cartas, libros y comercio', color: OCRE, icon: 'gente', flow: true, width: 5 }
],
events: [{ year: 70.6, at: [35.23, 31.78], text: 'Roma destruye el Templo, 70', kind: 'batalla', until: 134, pulse: 8 }, { year: 135.5, at: [35.1, 31.72], text: 'revuelta aplastada, 135', kind: 'batalla', until: 230, pulse: 8 }, { year: 500, at: [44, 32.1], text: 'Talmud de Babilonia', kind: 'lugar', until: 700, pulse: 20 }],
key: [['area', JUDIO, 'comunidades judías'], ['line', ROJO, 'esclavos y huidos'], ['flow', OCRE, 'red de cartas y comercio']],
sure: 'Las guerras y las grandes comunidades están documentadas. Muchos judíos ya vivían fuera antes del año 70, por comercio y por elección. Si la élite jázara se convirtió de verdad al judaísmo es objeto de debate. El tamaño de las manchas no mide población.',
sources: ['Siege of Jerusalem (70 CE)', 'Bar Kokhba revolt', 'Diaspora Revolt', 'Talmudic academies in Babylonia', 'Himyarite Kingdom', 'Khazars', 'Radhanite'],
beats: [
{ from: -20, to: 180, seconds: 13, box: MED, text: 'Dos rebeliones contra Roma acaban en matanza, y a los judíos se les prohíbe entrar en Jerusalén. Sin templo ni sacerdotes, el centro pasa a ser el estudio: diez personas y un libro bastan en cualquier ciudad.' },
{ from: 220, to: 860, seconds: 14, box: [-12, 11, 62, 50], text: 'En Babilonia escriben el Talmud, siglos de discusiones donde se guardan también las opiniones perdedoras. Bajo el islam son súbditos de segunda, con impuesto propio, pero pueden vivir y comerciar de Córdoba a Bagdad.' }
] },

{ short: 'Sefarad y Askenaz', title: 'Dos mundos, y las expulsiones que los movieron', towns: ['cordoba', 'toledo', 'maguncia', 'worms', 'cairo', 'salonica', 'const', 'londres', 'paris', 'cracovia', 'vilna', 'amsterdam', 'fez', 'roma', 'jeru', 'varsovia'],
polities: { 'Ottoman Empire': ['Imperio otomano', ISLAM, []], 'Kingdom of Poland': ['Polonia', '#c0605a', []], 'Grand Duchy of Lithuania': ['Lituania', '#d08a2a', []], 'House of Jagiellon': ['Polonia y Lituania', '#c0605a', []], 'Polish-Lithuanian Commonwealth': ['Polonia y Lituania', '#c0605a', []], 'Holy Roman Empire': ['Sacro Imperio', CRIST, []], 'Holy Roman Empire Minor States': ['Sacro Imperio', CRIST, []], 'Kingdom of England': ['Inglaterra', '#c79a2b', []], 'Kingdom of France': ['Francia', '#7a8fc0', []], 'Crown of Castile': ['Castilla', '#c9a24a', []], 'Crown of Aragon': ['Aragón', '#d0885a', []], 'Kingdom of Spain': ['España', '#c9a24a', []], 'Spanish Empire': ['España', '#c9a24a', []], 'Kingdom of Castile': ['Castilla', '#c9a24a', []], 'Almohad Caliphate': ['Almohades', '#2f8a5b', []], 'Almoravid Dynasty': ['Almorávides', '#2f8a5b', []], 'Dutch Republic': ['Países Bajos', '#d08a2a', []], 'Habsburg Monarchy': ['Habsburgo', '#b8a07a', []], 'Kingdom of Portugal': ['Portugal', '#7fa05a', []], 'Kingdom of Hungary': ['Hungría', '#9a94a8', []] },
areas: [
{ label: 'sefardíes', color: '#c0502a', grow: 60, names: [[-4, 40.8, 1000, 1490], [25, 39, 1530]], at: [[-4.5, 38.3, 170, 950, 1492], [-3.5, 40.8, 190, 1000, 1492], [0.5, 41.4, 140, 1000, 1492], [-8, 39.6, 110, 1100, 1497], [-5.2, 34.4, 120, 1150], [23, 40.7, 130, 1500], [28.5, 40.6, 130, 1500], [27.5, 38.5, 90, 1520], [35.4, 32.7, 60, 1520], [4.9, 52.3, 70, 1600]] },
{ label: 'askenazíes', color: JUDIO, grow: 60, names: [[8.5, 48.7, 1000, 1330], [24.5, 51.6, 1430]], at: [[8, 49.8, 170, 950, 1520], [3.5, 48.7, 140, 1000, 1394], [-0.5, 51.9, 120, 1080, 1290], [12, 49.5, 140, 1050, 1500], [14.5, 50, 100, 1100], [19.5, 50.8, 190, 1300], [23.5, 50.5, 200, 1400], [25, 53.8, 200, 1450], [28.5, 50, 200, 1530], [21, 52.6, 150, 1420]] }
],
moves: [
{ path: [[8.3, 49.8, 1096], [8.9, 48.9, 1096.4]], label: '', color: ROJO, until: 1110 },
{ path: [[-0.2, 51.4, 1290], [1.3, 50.6, 1291], [2.3, 49.1, 1293]], label: 'Inglaterra, 1290', color: ROJO, icon: 'gente', until: 1360 },
{ path: [[9, 50, 1349], [14, 50.5, 1360], [19.5, 50.3, 1385], [24, 51.2, 1420]], label: 'huyen a Polonia', color: ROJO, icon: 'gente', width: 6, until: 1475 },
{ path: [[-4, 39, 1492.5], [0, 37, 1492.8], [11, 36.8, 1493.5], [22, 35.6, 1495], [24, 39, 1496.5], [23, 40.5, 1498]], label: 'España, 1492', color: ROJO, icon: 'barco', width: 6, until: 1600 },
{ path: [[-4.5, 37.5, 1492.5], [-4.8, 35.4, 1493.5], [-5, 34.2, 1495]], label: 'a Fez', color: ROJO, icon: 'gente', until: 1580 },
{ path: [[-9, 39, 1595], [-10, 44, 1597], [-4, 49.3, 1600], [4.5, 52.3, 1604]], label: 'conversos a Ámsterdam', color: ROJO, icon: 'barco' }
],
events: [{ year: 1096.4, at: [8.36, 49.63], text: 'matanzas de la cruzada, 1096', kind: 'batalla', until: 1180, pulse: 10 }, { year: 1391.5, at: [-5.99, 37.39], text: 'matanzas de 1391', kind: 'batalla', until: 1470, pulse: 8 }],
key: [['area', '#c0502a', 'sefardíes'], ['area', JUDIO, 'askenazíes'], ['line', ROJO, 'huidas y expulsiones']],
sure: 'Las fechas de las expulsiones son seguras. Las cifras de 1492 varían mucho: lo más citado va de 40.000 a 100.000 personas, y otros tantos se bautizaron para quedarse. Las manchas son aproximadas.',
sources: ['Sephardic Jews', 'Ashkenazi Jews', 'Rhineland massacres', 'Edict of Expulsion', 'Alhambra Decree', 'Statute of Kalisz', 'Maimonides', 'Baruch Spinoza'],
beats: [
{ from: 1000, to: 1280, seconds: 13, box: [-12, 28, 40, 56], text: 'En Al-Ándalus, los judíos son médicos, poetas y ministros. Maimónides, cordobés, tiene que huir de los almohades y acaba en El Cairo. En el Rin nace otro mundo, que mezcla alemán y hebreo: el yidis.' },
{ from: 1285, to: 1480, seconds: 13, text: 'Les prohíben casi todos los oficios menos prestar dinero, y luego los odian por prestarlo. En la peste los acusan de envenenar pozos. Polonia les ofrece leyes propias, y hacia allí va media Europa judía.' },
{ from: 1488, to: 1640, seconds: 14, text: 'España los expulsa en 1492. El sultán otomano los recibe encantado y Tesalónica llega a hablar un castellano del siglo XV. En Ámsterdam, un hijo de conversos, Spinoza, inventa buena parte del pensamiento moderno.' }
] },

{ short: 'Los romaníes', title: 'Una lengua que recuerda el camino', towns: ['rajastan', 'ghazni', 'armenia', 'const', 'modon', 'salonica', 'paris', 'bcn', 'londres', 'roma', 'bucarest', 'bagdad', 'budapest'],
polities: { 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Ghaznavid Empire': ['Gaznávidas', ISLAM, []], 'Great Seljuk Empire': ['Selyúcidas', '#7aa06a', []], 'Sultanate of Rum': ['Selyúcidas de Rum', '#7aa06a', []], 'Abbasid Caliphate': ['Califato', ISLAM, []], 'Ottoman Empire': ['Imperio otomano', ISLAM, []], 'Holy Roman Empire': ['Sacro Imperio', CRIST, []], 'Kingdom of France': ['Francia', '#7a8fc0', []], 'Kingdom of Hungary': ['Hungría', '#9a94a8', []], 'Bagratid Armenia': ['Armenia', '#d08a5a', []], 'Crown of Aragon': ['Aragón', '#d0885a', []], 'Crown of Castile': ['Castilla', '#c9a24a', []] },
areas: [{ label: 'romaníes', color: ROM, grow: 70, names: [[73.8, 28.6, 700, 1010], [24, 42.4, 1220]], at: [[73, 27, 330, 600, 1060], [75, 30, 200, 600, 1060], [44, 39.6, 170, 1030, 1200], [32, 39.6, 200, 1060, 1500], [27, 41, 150, 1080], [22.5, 41, 170, 1150], [22, 38.4, 130, 1250], [21, 44, 170, 1320], [25.5, 44.6, 180, 1370], [19.5, 47.2, 150, 1417], [11, 50, 170, 1420], [3, 48, 170, 1427], [-3.5, 40, 230, 1440], [-1.5, 52.5, 120, 1505], [12.5, 42.5, 100, 1430]] }],
moves: [
{ path: [[73.5, 27.8, 960], [68, 31.5, 985], [60, 34.5, 1005], [52, 35.8, 1020], [45.5, 39, 1040]], label: 'aprenden palabras persas y armenias', color: '#1f6a50', icon: 'gente', width: 6, rough: true, until: 1160 },
{ path: [[45, 39.4, 1050], [36, 39.3, 1065], [29.2, 41, 1080], [23, 40.7, 1150], [21.7, 37.2, 1300]], label: 'griegas', color: '#1f6a50', icon: 'gente', width: 6, until: 1405 },
{ path: [[23, 42, 1370], [21, 45, 1395], [19, 47.4, 1416], [13, 49.5, 1418], [6, 49.5, 1420], [2.4, 48.8, 1427]], label: 'a París, 1427', color: '#1f6a50', icon: 'gente', width: 5 },
{ path: [[5, 45, 1420], [2.5, 42.6, 1424.6], [0, 41.5, 1425.4], [-4, 38, 1462]], label: 'a España, 1425', color: '#1f6a50', icon: 'gente', width: 5 }
],
key: [['area', ROM, 'romaníes'], ['line', '#1f6a50', 'su viaje']],
sure: 'No dejaron crónicas. El viaje se deduce de los préstamos de su lengua y de su ADN, que apuntan al noroeste de la India. La fecha de salida se discute: entre el siglo VI y el XI. Aquí se dibuja la más tardía. Las llegadas a París y a Aragón sí están en documentos.',
sources: ['Romani people', 'Romani language', 'Origin of the Romani people', 'Romani people in Spain', 'History of the Romani people'],
beats: [
{ from: 930, to: 1050, seconds: 13, box: [18, 16, 84, 50], text: 'Nadie en Europa sabía de dónde venían. La respuesta estaba en su boca: «agua» es pani y «tres» es trin, casi como en hindi. Las palabras prestadas dibujan el resto del camino.' },
{ from: 1060, to: 1380, seconds: 12, box: [8, 32, 54, 50], text: 'Pasan siglos en tierra griega como herreros, músicos y domadores. Tantos que contar siete, ocho y nueve lo hacen en griego.' },
{ from: 1390, to: 1510, seconds: 13, box: EUROPA, text: 'Llegan al oeste diciendo que son peregrinos del «Pequeño Egipto». De egipcianos salen «gitanos» y «gypsies». Al principio les dan cartas de protección. En dos generaciones pasan a las leyes contra ellos.' }
] },

{ short: 'Siglos de persecución', title: 'Esclavos en Rumanía, presos en España, pogromos en Rusia', towns: ['bucarest', 'iasi', 'madrid', 'jerez', 'vilna', 'varsovia', 'odesa', 'kiev', 'const', 'viena', 'budapest', 'berlin', 'paris', 'londres', 'moscu', 'amsterdam', 'roma'],
polities: { 'Principality of Wallachia': ['Valaquia', '#a3764a', []], 'Principality of Moldavia': ['Moldavia', '#a3764a', []], 'Kingdom of Romania': ['Rumanía', '#a3764a', []], 'Kingdom of Spain': ['España', '#c9a24a', []], 'Spanish Empire': ['España', '#c9a24a', []], 'Russian Empire': ['Imperio ruso', '#a85a7a', []], 'Ottoman Empire': ['Imperio otomano', ISLAM, []], 'Polish-Lithuanian Commonwealth': ['Polonia y Lituania', '#c0605a', []], 'Habsburg Monarchy': ['Austria', CRIST, []], 'Austrian Empire': ['Austria', CRIST, []], 'Austria-Hungary': ['Austria-Hungría', CRIST, []], 'Kingdom of France': ['Francia', '#7a8fc0', []], 'French Third Republic': ['Francia', '#7a8fc0', []], 'German Empire': ['Alemania', '#8a94a0', []], 'Kingdom of Prussia': ['Prusia', '#8a94a0', []] },
areas: [{ label: 'zona de residencia judía', color: JUDIO, grow: 6, names: [[28.6, 52.2, 1797]], at: [[24.5, 54.8, 190, 1792], [28, 53.3, 230, 1792], [26, 50.3, 200, 1793], [30.5, 49.5, 220, 1793], [21, 52, 180, 1815], [33.5, 47.2, 180, 1793], [28.8, 47, 110, 1812]] }],
moves: [
{ path: [[24, 50.5, 1882], [14, 53, 1886], [2, 51.3, 1890], [-10, 50, 1894]], label: 'dos millones a América', color: AZUL, icon: 'barco', flow: true, width: 7 }
],
events: [{ year: 1749.6, at: [-3.7, 40.42], text: 'Gran Redada, 1749: unos 9.000 gitanos presos', kind: 'batalla', until: 1800, pulse: 6 }, { year: 1791, at: [2.35, 48.86], text: 'Francia da la ciudadanía a los judíos, 1791', kind: 'lugar', until: 1835, pulse: 6 }, { year: 1856.1, at: [26.1, 44.43], text: 'fin de la esclavitud romaní, 1856', kind: 'lugar', until: 1900, pulse: 5 }, { year: 1881.4, at: [32.26, 48.5], text: 'pogromos, 1881', kind: 'batalla', until: 1912, pulse: 5 }],
key: [['area', JUDIO, 'donde Rusia obligaba a vivir a los judíos'], ['area', '#a3764a', 'principados con esclavos romaníes'], ['flow', AZUL, 'emigración']],
sure: 'Hechos y fechas documentados. La zona de residencia está dibujada con manchas, no con sus límites legales. Las cifras de la redada son las que se citan más a menudo.',
sources: ['Great Gypsy Round-up', 'Slavery in Romania', 'Pale of Settlement', 'Pogroms in the Russian Empire', 'Jewish emancipation', 'Haskalah', 'Flamenco'],
beats: [
{ from: 1735, to: 1860, seconds: 14, box: [-11, 35, 46, 58], text: 'España intenta encerrar a todos los gitanos en una noche de 1749. En Valaquia y Moldavia se compran y venden familias romaníes hasta 1856, casi como en Alabama. En Andalucía, de esa vida nace el flamenco.' },
{ from: 1862, to: 1914, seconds: 13, text: 'Rusia encierra a los judíos en su frontera oeste, y las matanzas echan a unos dos millones. Mientras, en Viena, Praga y Berlín, los nietos del gueto cambian el mundo: Marx, Freud, Einstein, Kafka.' }
] },

{ short: 'El exterminio', title: 'Seis millones, y medio millón más', towns: ['auschwitz', 'treblinka', 'babi', 'varsovia', 'vilna', 'berlin', 'viena', 'paris', 'amsterdam', 'salonica', 'budapest', 'roma', 'odesa', 'londres', 'moscu', 'bucarest', 'const'],
polities: { 'Nazi Germany': ['Alemania nazi', '#4a4643', []], 'Union of Soviet Socialist Republics': ['Unión Soviética', '#a85a7a', []], 'Kingdom of Italy': ['Italia', '#8a8078', []], 'Vichy France': ['Francia de Vichy', '#9a94a8', []], 'French Third Republic': ['Francia', '#7a8fc0', []], 'Kingdom of Romania': ['Rumanía', '#8a8078', []], 'Kingdom of Hungary': ['Hungría', '#8a8078', []], 'United Kingdom': ['Reino Unido', '#c79a2b', []] },
areas: [{ label: 'comunidades judías', color: JUDIO, grow: 1, names: [[25.5, 53.6, 1933, 1941]], at: [[21, 52.2, 220, 1930, 1943], [24.5, 50, 220, 1930, 1943], [25.5, 54.5, 190, 1930, 1942], [30, 50, 230, 1930, 1942], [29, 46.8, 170, 1930, 1942], [20.5, 47.5, 190, 1930, 1944.5], [13.5, 52, 110, 1930, 1942], [16.4, 48.2, 80, 1930, 1941], [4.9, 52.3, 70, 1930, 1943], [2.4, 48.8, 80, 1930, 1944], [22.9, 40.6, 60, 1930, 1943], [28, 53.3, 180, 1930, 1942]] }],
moves: [
{ path: [[4.9, 52.4, 1942.5], [11, 51.8, 1942.7], [18.6, 50.2, 1942.9]], label: '', color: '#1b1614', width: 3 }, { path: [[2.4, 48.9, 1942.5], [10, 49.8, 1942.8], [18.6, 50.1, 1943.1]], label: '', color: '#1b1614', width: 3 },
{ path: [[22.9, 40.7, 1943.2], [20.6, 44.6, 1943.4], [19.2, 49.7, 1943.6]], label: '', color: '#1b1614', width: 3 }, { path: [[19.1, 47.6, 1944.4], [19.4, 48.8, 1944.45], [19.2, 49.9, 1944.5]], label: '', color: '#1b1614', width: 4 },
{ path: [[12.4, 42, 1943.8], [12, 46.5, 1943.9], [18.8, 49.8, 1944]], label: '', color: '#1b1614', width: 3 }, { path: [[21, 52.3, 1942.55], [22, 52.6, 1942.65]], label: '', color: '#1b1614', width: 4 }
],
events: [{ year: 1941.75, at: [30.45, 50.47], text: 'Babi Yar: 33.771 en dos días', kind: 'batalla', until: 1943.4, pulse: 0.6 }, { year: 1943.3, at: [21.01, 52.23], text: 'levantamiento del gueto, 1943', kind: 'batalla', until: 1945, pulse: 0.6 }],
key: [['area', JUDIO, 'comunidades judías'], ['line', '#1b1614', 'trenes de deportación'], ['area', '#4a4643', 'Alemania nazi']],
sure: 'Es uno de los crímenes mejor documentados de la historia, en buena parte por quienes lo cometieron. Murieron unos seis millones de judíos. De los romaníes se suele hablar de entre 200.000 y 500.000, y hay cálculos más altos. Las fronteras de la guerra son las del conjunto de datos, simplificadas.',
sources: ['The Holocaust', 'Romani Holocaust', 'Babi Yar', 'Warsaw Ghetto Uprising', 'Auschwitz concentration camp', 'The Holocaust in Greece'],
beats: [
{ from: 1932, to: 1941, seconds: 12, box: [-9, 35, 42, 58], text: 'En 1933 viven en Europa unos nueve millones y medio de judíos. Los nazis les quitan primero el trabajo, luego la ciudadanía y luego la casa. Casi ningún país abre sus puertas.' },
{ from: 1941.2, to: 1944.7, seconds: 15, text: 'Primero fusilan pueblo por pueblo en el este. Después llevan trenes de toda Europa a los campos de gas. Matan a dos de cada tres judíos europeos y a cientos de miles de romaníes. Mil años de cultura yidis desaparecen en cuatro.' }
] },

{ short: 'Lo que queda', title: 'Dónde están hoy, y qué sigue abierto', world: true, towns: ['jeru', 'telaviv', 'ny', 'baires', 'paris', 'londres', 'moscu', 'bagdad', 'fez', 'sana', 'bucarest', 'madrid', 'skopie', 'rio', 'cairo'],
polities: { 'State of Israel': ['Israel', JUDIO, []], 'Palestinians': ['Palestina', '#4f8f5b', []] },
areas: [
{ label: 'comunidades judías', color: JUDIO, grow: 8, names: [[-80, 36.8, 1950], [38.5, 29, 1955, 2005, 'comunidades judías']], at: [[-74.5, 40.8, 480, 1945], [-80.8, 27, 300, 1960], [-118, 34, 380, 1945], [-87.7, 41.9, 160, 1945], [-79.4, 43.7, 160, 1945], [-58.4, -34.6, 200, 1945], [2.3, 48.8, 160, 1945], [-0.2, 51.5, 120, 1945], [34.9, 32, 130, 1945], [34, 50, 420, 1945, 1992], [37.6, 55.7, 180, 1945], [44.3, 33.2, 200, 1945, 1951], [-6.5, 33.2, 250, 1945, 1966], [44.4, 15.6, 180, 1945, 1950], [30.8, 30.4, 130, 1945, 1957], [151.2, -33.8, 120, 1950], [28, -26.2, 130, 1945]] },
{ label: 'romaníes', color: ROM, grow: 8, names: [[25.6, 47.6, 1950]], at: [[25, 45.5, 330, 1945], [22, 42.5, 250, 1945], [20.5, 47.8, 200, 1945], [-4.5, 38, 260, 1945], [30, 40, 260, 1945], [2, 46, 200, 1945], [-46, -20, 320, 1945]] }
],
moves: [
{ path: [[20, 51, 1945.5], [18, 42, 1947], [34.5, 32.3, 1948.6]], label: 'supervivientes', color: AZUL, icon: 'barco', until: 1966 },
{ path: [[44.3, 33.2, 1950], [39, 33.6, 1950.6], [35.4, 32.2, 1951.4]], label: 'judíos de Irak', color: AZUL, icon: 'gente', until: 1972 },
{ path: [[-6, 33.6, 1949], [8, 37.6, 1953], [24, 34, 1958], [34.4, 31.9, 1963]], label: 'del Magreb', color: AZUL, icon: 'gente', until: 1980 },
{ path: [[44.4, 15.6, 1949.3], [39, 22, 1949.8], [35, 29.6, 1950.4]], label: 'de Yemen', color: AZUL, icon: 'gente', until: 1970 },
{ path: [[34.9, 31.9, 1948.4], [36.8, 32.8, 1949.2]], label: 'palestinos', color: ROJO, icon: 'gente', width: 5, until: 1990 },
{ path: [[37, 55, 1989], [34, 44, 1991], [34.8, 32.6, 1994]], label: 'de la URSS', color: AZUL, icon: 'gente', width: 5, until: 2010 },
{ path: [[25.5, 45, 2001], [12, 45, 2005], [-3, 41, 2009]], label: '', color: '#1f6a50', icon: 'gente' }
],
key: [['area', JUDIO, 'comunidades judías'], ['area', ROM, 'comunidades romaníes'], ['line', AZUL, 'judíos hacia Israel'], ['line', ROJO, 'palestinos expulsados o huidos']],
sure: 'Las migraciones están documentadas. Hay unos quince millones de judíos y entre diez y quince millones de romaníes, pero estos casi nunca se cuentan bien en los censos. Las causas de la huida palestina y el conflicto actual se siguen discutiendo con dureza. Aquí solo se dibujan los movimientos. Los datos de fronteras no incluyen Cisjordania ni Gaza como Estado palestino, aunque más de 140 países lo reconocen.',
sources: ['Historical Jewish population', '1948 Palestinian expulsion and flight', 'Jewish exodus from the Muslim world', 'Revival of the Hebrew language', 'Romani people', 'Judaeo-Spanish', 'Israeli–Palestinian conflict'],
beats: [
{ from: 1945, to: 1972, seconds: 15, box: [-14, 10, 64, 56], text: 'En 1948 nace Israel, en plena guerra. Unos 700.000 palestinos huyen o son expulsados y no pueden volver. En los años siguientes, unos 800.000 judíos dejan los países árabes, donde llevaban dos mil años. Las dos heridas siguen abiertas.' },
{ from: 1975, to: 2024, seconds: 14, box: [-128, -44, 60, 64], text: 'Hoy la mayoría de los judíos vive en Israel y Estados Unidos. El hebreo, que nadie hablaba en casa, vuelve a ser lengua materna. Los romaníes son la mayor minoría de Europa, sin Estado, y todavía la más rechazada. «Chaval», «currar» y «molar» son palabras suyas.' }
] }
] };
})();
