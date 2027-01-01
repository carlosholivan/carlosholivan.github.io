/* Buddhism. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', ORO = '#8a6a00';
var THERA = '#d98a1e', MAHA = '#d9b310', VAJRA = '#b0476a', ISLAM = '#2f8a5b';
var ASIA = [62, -10, 146, 52], GANGES = [76, 21, 92, 30];
(window.RELATOS = window.RELATOS || {})['budismo'] = {
title: 'El budismo', maps: ['asia', 'india', 'china', 'japon'], rivers: ['Indus', 'Ganges', 'Yamuna', 'Brahmaputra', 'Godavari', 'Krishna', 'Mekong', 'Irrawaddy', 'Yangtze', 'Yellow', 'Huang', 'Chang Jiang', 'Huang He', 'Salween', 'Chao Phraya', 'Ganga', 'Ghaghara', 'Amu Darya', 'Tarim'],
lead: 'De un príncipe que salió de casa a una religión que llenó Asia y desapareció de su propia tierra. Siete mapas.',
towns: [
[83.28, 27.47, [[-560, 'Lumbini', 2]], 'lumbini'], [83.05, 27.58, [[-560, 'Kapilavastu', 2], [-300, '', 0]], 'kapi'], [84.99, 24.7, [[-500, 'Bodh Gaya', 3]], 'gaya'], [83.02, 25.38, [[-500, 'Sarnath', 3], [1200, '', 0]], 'sarnath'], [83.89, 26.74, [[-420, 'Kushinagar', 2], [1200, '', 0]], 'kushi'], [85.42, 25.03, [[-540, 'Rajgir', 3], [400, '', 0]], 'rajgir'], [85.44, 25.14, [[430, 'Nalanda', 4], [1210, '', 0]], 'nalanda'], [85.14, 25.61, [[-450, 'Pataliputra', 5], [600, '', 0]], 'patna'], [77.74, 23.48, [[-250, 'Sanchi', 3], [1200, '', 0]], 'sanchi'], [75.7, 20.55, [[-150, 'Ajanta', 2], [650, '', 0]], 'ajanta'],
[72.82, 33.75, [[-400, 'Taxila', 3], [500, '', 0]], 'taxila'], [67.83, 34.83, [[300, 'Bamiyán', 3], [1000, '', 0]], 'bamiyan'], [80.4, 8.34, [[-290, 'Anuradhapura', 4], [1020, '', 0]], 'anura'], [82.94, 41.72, [[200, 'Kucha', 3], [1100, '', 0]], 'kucha'], [75.99, 39.47, [[0, 'Kasgar', 3]], 'kasgar'], [94.66, 40.14, [[-100, 'Dunhuang', 3], [1400, '', 0]], 'dunhuang'], [112.45, 34.62, [[25, 'Luoyang', 5], [1000, 'Luoyang', 3]], 'luoyang'], [108.94, 34.34, [[-200, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [113.05, 34.5, [[496, 'Shaolin', 2]], 'shaolin'], [118.8, 32.06, [[300, 'Nankín', 4]], 'nankin'], [113.26, 23.13, [[200, 'Cantón', 3]], 'canton'],
[129.22, 35.84, [[500, 'Gyeongju', 3], [935, '', 0]], 'gyeong'], [126.98, 37.57, [[1394, 'Seúl', 4]], 'seul'], [135.8, 34.68, [[710, 'Nara', 4], [900, 'Nara', 2]], 'nara'], [135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [139.55, 35.32, [[1185, 'Kamakura', 4], [1400, '', 0]], 'kamakura'], [139.69, 35.69, [[1600, 'Edo', 4], [1868, 'Tokio', 5]], 'tokio'], [136.3, 36.05, [[1244, 'Eiheiji', 2]], 'eihei'],
[91.13, 29.65, [[640, 'Lhasa', 4]], 'lhasa'], [91.5, 29.33, [[775, 'Samye', 2]], 'samye'], [102.83, 47.2, [[1586, 'Erdene Zuu', 2]], 'erdene'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [94.87, 21.17, [[1044, 'Pagan', 4], [1300, 'Pagan', 2]], 'pagan'], [103.87, 13.41, [[1180, 'Angkor', 4], [1431, '', 0]], 'angkor'], [99.7, 17.01, [[1240, 'Sukhothai', 3], [1440, '', 0]], 'sukho'], [100.5, 13.75, [[1782, 'Bangkok', 5]], 'bangkok'], [110.2, -7.61, [[825, 'Borobudur', 3], [1000, '', 0]], 'boro'], [104.75, -2.98, [[680, 'Palembang', 3]], 'palembang'], [96.16, 16.87, [[1755, 'Rangún', 4]], 'rangun'], [80.64, 7.29, [[1592, 'Kandy', 3]], 'kandy'],
[76.32, 32.23, [[1960, 'Dharamsala', 3]], 'dharam'], [79.09, 21.15, [[1950, 'Nagpur', 3]], 'nagpur'], [-122.4, 37.8, [[1850, 'San Francisco', 4]], 'sf'], [-0.12, 51.5, [[1800, 'Londres', 4]], 'londres'], [106.66, 10.77, [[1950, 'Saigón', 4]], 'saigon'], [104.92, 11.56, [[1900, 'Nom Pen', 3]], 'nompen'], [-87.6, 41.9, [[1890, 'Chicago', 4]], 'chicago'], [0.3, 44.8, [[1982, 'Plum Village', 2]], 'plum']
],
scenes: [
{ short: 'Buda', title: 'Un príncipe, un árbol y cuarenta y cinco años andando', towns: ['lumbini', 'kapi', 'gaya', 'sarnath', 'kushi', 'rajgir', 'patna'],
polities: { 'Janapada of Magadha': ['Magadha', '#c9a24a', []], 'Magadha - Haryanka Dynasty': ['Magadha', '#c9a24a', []], 'Magadha - Shaishunaga Dynasty': ['Magadha', '#c9a24a', []] },
moves: [
{ path: [[83.05, 27.55, -451], [84.2, 26.4, -450], [85.4, 25.1, -448], [85, 24.75, -445]], label: 'deja su casa', color: ROJO, icon: 'gente', width: 5, until: -436 },
{ path: [[85, 24.75, -445], [84, 25, -444.5], [83.1, 25.35, -444]], label: 'primer discurso', color: ORO, icon: 'gente', width: 5, until: -430 },
{ path: [[83.1, 25.4, -440], [82, 27.4, -432], [84.9, 26, -424], [85.4, 25.1, -416], [84.5, 26.2, -404], [83.9, 26.7, -400]], label: 'enseña hasta los ochenta años', color: ORO, icon: 'gente', rough: true, width: 5 }
],
events: [{ year: -445, at: [84.99, 24.7], text: 'despierta bajo un árbol', kind: 'lugar', until: -432, pulse: 4 }, { year: -400, at: [83.89, 26.74], text: 'muere en Kushinagar', kind: 'lugar', pulse: 4 }],
key: [['line', ROJO, 'busca respuestas'], ['line', ORO, 'enseña']],
sure: 'Casi nadie duda de que existió. Las fechas sí se discuten: aquí vive entre 480 y 400 a. C., como piensan hoy muchos historiadores; la tradición del sur lo pone unos ochenta años antes. Su vida se escribió siglos después, con milagros y adornos. Los cuatro lugares principales están confirmados por las columnas de Ashoka y las excavaciones.',
sources: ['The Buddha', 'Dating the Buddha', 'Four Noble Truths', 'Noble Eightfold Path', 'Lumbini', 'Middle Way'],
beats: [
{ from: -452, to: -441, seconds: 14, box: [80.5, 23.2, 88, 28.8], text: 'Siddhartha lo tiene todo hasta que ve a un viejo, a un enfermo y a un muerto. Con 29 años se va de noche. Prueba a pasar hambre y casi muere. Entonces se sienta bajo un árbol y entiende algo: sufrimos porque nos agarramos a lo que cambia.' },
{ from: -440, to: -398, seconds: 14, text: 'Explica cuatro verdades, como un médico: hay un mal, tiene causa, tiene cura y esta es la receta. Admite a cualquiera, de toda casta, y también a mujeres, aunque al principio duda. Sus últimas palabras: todo pasa; seguid con atención.' }
] },
{ short: 'Ashoka', title: 'El rey que se arrepintió', towns: ['gaya', 'sarnath', 'patna', 'sanchi', 'taxila', 'anura', 'ajanta', 'bamiyan', 'lumbini'],
polities: { 'Maurya Empire': ['Imperio maurya', '#c9a24a', []], 'Kushan Empire': ['Imperio kushán', '#7d8b99', []], 'Satavahana Dynasty': ['Satavahana', '#b0702a', []], 'Anurādhapura': ['Anuradhapura', THERA, []], 'Indo-Greeks': ['Indogriegos', '#5a8f8a', []], 'Greco-Bactrian Kingdom': ['Grecobactrianos', '#5a8f8a', []] },
areas: [{ label: '', color: MAHA, grow: 70, at: [[85, 25.3, 260, -330], [77.7, 23.5, 230, -260], [82, 26.5, 220, -300], [72.5, 33.8, 230, -240], [80.6, 7.8, 160, -245], [80.3, 16.3, 200, -200], [75, 20, 190, -180], [68.5, 35, 220, 0], [75, 34.3, 130, 0]] }],
moves: [
{ path: [[85, 25, -250], [82.5, 17, -248], [80.5, 8.6, -246]], label: 'Mahinda, a Sri Lanka', color: ORO, icon: 'barco', width: 5, until: -60 },
{ path: [[84.5, 25.7, -255], [78, 29, -250], [72.8, 33.7, -245], [68, 34.8, -215]], label: 'al noroeste', color: ORO, icon: 'gente', width: 5, until: -40 }
],
events: [{ year: -261, at: [85.3, 20.3], text: 'matanza de Kalinga, 261 a. C.', kind: 'batalla', until: -170, pulse: 15 }, { year: 60, at: [72.2, 34.3], text: 'primeras estatuas de Buda', kind: 'lugar', pulse: 20 }],
key: [['area', MAHA, 'zonas con comunidades budistas'], ['line', ORO, 'misioneros']],
sure: 'Ashoka habla en primera persona en sus columnas y rocas, que se conservan: es una de las fuentes más directas de la Antigüedad. El viaje de su hijo Mahinda lo cuentan las crónicas de Sri Lanka. El origen de la imagen de Buda se reparte entre Gandhara y Mathura.',
sources: ['Ashoka', 'Edicts of Ashoka', 'Kalinga War', 'Sanchi', 'Greco-Buddhist art', 'Mahayana', 'Pali Canon'],
beats: [
{ from: -275, to: -150, seconds: 14, box: [64, 4, 94, 38], text: 'Ashoka conquista Kalinga y manda grabar en piedra que le remuerden los cien mil muertos. Desde entonces paga hospitales para personas y animales y envía monjes en todas direcciones, hasta Grecia.' },
{ from: -140, to: 200, seconds: 14, text: 'Durante siglos no se dibuja a Buda: se pone una huella o un trono vacío. En Gandhara, donde quedan descendientes de los griegos, le dan cara por primera vez, con rizos y túnica de Apolo. Nace también el Mahayana, el gran vehículo: no basta con salvarse uno.' }
] },
{ short: 'La ruta de la seda', title: 'Traducir lo que no tiene palabras', towns: ['taxila', 'bamiyan', 'kasgar', 'kucha', 'dunhuang', 'luoyang', 'changan', 'nankin', 'canton', 'shaolin', 'nalanda', 'gaya', 'anura'],
polities: { 'Han Dynasty': ['China de los Han', '#c2452d', []], 'Kushan Empire': ['Imperio kushán', '#7d8b99', []], 'Northern Wei': ['Wei del Norte', '#c2702d', []], 'Gupta Empire': ['Imperio gupta', '#e08a1e', []], 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Sui Dynasty': ['Sui', '#c2452d', []], 'Liu Song Dynasty': ['China del sur', '#c2452d', []], "Harsha's Empire": ['Imperio de Harsha', '#e08a1e', []] },
moves: [
{ path: [[70, 34.5, 50], [76, 39.4, 58], [83, 41.6, 62], [94.6, 40.1, 65], [103, 36.5, 67], [112, 34.7, 68]], label: 'monjes y mercaderes', color: ORO, icon: 'gente', width: 6, until: 380 },
{ path: [[83, 41.7, 384], [94.6, 40, 390], [102.6, 38, 398], [108.9, 34.4, 401]], label: 'Kumarajiva', color: MORADO, icon: 'gente', width: 5, until: 480 },
{ path: [[80.5, 12.5, 495], [95, 5, 500], [104, 2, 505], [112.5, 21, 515], [113.2, 34.3, 527]], label: 'Bodhidharma', color: ROJO, icon: 'barco', rough: true, width: 5, until: 620 },
{ path: [[109, 34.3, 629], [94.5, 40.3, 630], [80, 42, 631], [68, 37, 632], [73, 34, 634], [85.4, 25.2, 638]], label: 'Xuanzang', color: AZUL, icon: 'gente', width: 5, until: 760 }
],
events: [{ year: 845, at: [108.94, 34.34], text: 'el emperador cierra 4.600 monasterios, 845', kind: 'batalla', pulse: 12 }],
key: [['line', ORO, 'llegada a China'], ['line', MORADO, 'Kumarajiva, traductor'], ['line', AZUL, 'Xuanzang va a por los libros'], ['line', ROJO, 'Bodhidharma, según la leyenda']],
sure: 'Las rutas y los traductores están documentados. De Bodhidharma casi todo es leyenda. La cifra de 4.600 monasterios y 260.000 monjes devueltos a la vida civil viene de las historias oficiales chinas.',
sources: ['Silk Road transmission of Buddhism', 'Kumārajīva', 'Xuanzang', 'Mogao Caves', 'Chan Buddhism', 'Huichang persecution of Buddhism'],
beats: [
{ from: 45, to: 410, seconds: 14, box: [64, 18, 124, 46], text: 'A los chinos les cuesta una religión que manda dejar a los padres y raparse. Además, no hay palabras: ¿cómo se dice nirvana? Al principio usan términos del tao. Kumarajiva, medio indio y medio kucheano, dirige a cientos de ayudantes y por fin se entiende.' },
{ from: 480, to: 870, seconds: 15, text: 'Xuanzang sale sin permiso, pasa dieciséis años fuera y vuelve con 657 libros. En China nace el chan, que los japoneses llamarán zen: menos libros y más sentarse. Un emperador arruinado cierra los monasterios para quedarse su bronce y sus tierras.' }
] },
{ short: 'Corea y Japón', title: 'Del regalo de un rey al jardín de piedras', towns: ['gyeong', 'nara', 'kioto', 'kamakura', 'eihei', 'luoyang', 'seul', 'nankin', 'changan'],
polities: { 'Silla': ['Silla', '#6a8fbf', []], 'Unified Silla': ['Silla', '#6a8fbf', []], 'Baekje': ['Baekje', '#7aa06a', []], 'Goguryeo': ['Goguryeo', '#a3764a', []], 'Asuka Japan': ['Japón', '#d9748f', []], 'Nara Japan': ['Japón', '#d9748f', []], 'Heian Japan': ['Japón', '#d9748f', []], 'Kamakura Shogunate': ['Japón', '#d9748f', []], 'Goryeo': ['Goryeo', '#6a8fbf', []], 'Joseon': ['Joseon', '#8a94a0', []] },
moves: [
{ path: [[109.5, 34.6, 366], [118, 39.5, 369], [125.7, 39, 372]], label: '', color: ORO, icon: 'gente', width: 5, until: 500 },
{ path: [[126.8, 36.3, 535], [128.5, 34.2, 543], [132, 34, 548], [135.5, 34.6, 552]], label: 'una estatua de regalo', color: ORO, icon: 'barco', width: 5, until: 680 },
{ path: [[135.5, 34.5, 804], [129, 33, 804.3], [120, 30, 804.7], [109, 34.3, 805]], label: 'Kukai y Saicho van a China', color: MORADO, icon: 'barco', width: 4, until: 960 },
{ path: [[120.5, 30, 1190], [126, 31.5, 1190.5], [130.4, 33.6, 1191], [135.7, 34.9, 1202]], label: 'el zen y el té', color: VERDE, icon: 'barco', width: 5 }
],
events: [{ year: 752, at: [135.8, 34.68], text: 'el gran Buda de Nara, 752', kind: 'lugar', until: 900, pulse: 12 }, { year: 1251, at: [128.1, 35.8], text: '81.258 planchas de madera, 1251', kind: 'lugar', pulse: 12 }],
key: [['line', ORO, 'de China a Corea y de Corea a Japón'], ['line', MORADO, 'monjes que van a estudiar'], ['line', VERDE, 'el zen']],
sure: 'Las fechas de 372 y 552 son las de las crónicas oficiales; otras fuentes dan 538 para Japón. Las planchas del Tripitaka coreano se conservan enteras en el monasterio de Haeinsa.',
sources: ['Buddhism in Japan', 'Korean Buddhism', 'Tōdai-ji', 'Tripitaka Koreana', 'Kūkai', 'Zen', 'Pure Land Buddhism', 'Nichiren'],
beats: [
{ from: 360, to: 820, seconds: 14, box: [106, 28, 144, 43], text: 'El rey de Baekje manda a Japón una estatua y unos libros: «ninguna enseñanza es tan difícil de entender». Unas familias la quieren y otras temen que los kami se enfaden. Gana Buda, y los kami se quedan a su lado.' },
{ from: 830, to: 1290, seconds: 14, box: [118, 28, 144, 42], text: 'En un siglo de guerras surgen caminos para todos. Honen y Shinran: basta con repetir el nombre de Amida. Nichiren: solo el Sutra del Loto. Dogen: siéntate y nada más. Los samuráis prefieren el zen, que se parece a su oficio: decidir sin dudar.' }
] },
{ short: 'El sur', title: 'Túnicas naranjas de Sri Lanka a Laos', towns: ['anura', 'pagan', 'angkor', 'sukho', 'boro', 'palembang', 'kandy', 'bangkok', 'rangun', 'nalanda', 'gaya'],
polities: { 'Pagan Kingdom': ['Pagan', THERA, []], 'Khmer Empire': ['Imperio jemer', '#e0a04a', []], 'Sukhothai Kingdom': ['Sukhothai', '#c9703a', []], 'Ayutthaya Kingdom': ['Ayutthaya', '#c9703a', []], 'Srivijaya': ['Srivijaya', MAHA, []], 'Pala Empire': ['Imperio pala', MAHA, []], 'Mamluk Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Khalji Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Majapahit': ['Majapahit', '#b0702a', []], 'Lan Xang': ['Lan Xang', '#b8901a', []], 'Anurādhapura': ['Anuradhapura', THERA, []] },
moves: [
{ path: [[80.8, 8, 1060], [88, 12, 1066], [95, 18, 1071], [94.9, 21, 1075]], label: 'monjes de Sri Lanka', color: OCRE, icon: 'barco', width: 5, until: 1220 },
{ path: [[95.5, 17.5, 1180], [99.5, 16.5, 1240], [99.7, 17, 1280], [102.1, 19.9, 1355]], label: 'a tailandeses y laosianos', color: OCRE, icon: 'gente', width: 5 },
{ path: [[99.5, 16, 1250], [102, 14.5, 1290], [103.9, 13.4, 1310]], label: 'a Camboya', color: OCRE, icon: 'gente', width: 5 }
],
events: [{ year: 825, at: [110.2, -7.61], text: 'Borobudur', kind: 'lugar', until: 1010, pulse: 15 }, { year: 1193, at: [85.44, 25.14], text: 'destruyen Nalanda', kind: 'batalla', until: 1330, pulse: 12 }],
key: [['area', THERA, 'reinos theravada'], ['area', MAHA, 'reinos mahayana'], ['line', OCRE, 'expansión del theravada'], ['area', ISLAM, 'sultanato de Delhi']],
sure: 'Las fechas vienen de crónicas e inscripciones. El budismo indio ya estaba débil antes de los ataques turcos: había perdido apoyo de los reyes y del pueblo. En la costa del sur y en el Himalaya resistió más tiempo.',
sources: ['Theravada', 'Pagan Kingdom', 'Borobudur', 'Nalanda mahavihara', 'Decline of Buddhism in the Indian subcontinent', 'Sukhothai Kingdom'],
beats: [
{ from: 800, to: 1180, seconds: 14, box: [74, -11, 116, 30], text: 'Borobudur es un libro de piedra: se sube en espiral leyendo relieves hasta llegar a la cumbre vacía. En la llanura de Pagan, reyes y campesinos levantan más de dos mil templos para ganar méritos.' },
{ from: 1188, to: 1440, seconds: 14, text: 'Mientras arde Nalanda y Buda desaparece de la India, el theravada de Sri Lanka se queda con el sudeste. Es la rama más antigua que sigue viva. Todavía hoy, muchos chicos tailandeses pasan unas semanas de monjes antes de casarse.' }
] },
{ short: 'Tíbet y Mongolia', title: 'Monjes que gobiernan', towns: ['lhasa', 'samye', 'nalanda', 'erdene', 'pekin', 'kucha', 'dunhuang', 'changan'],
polities: { 'Tibetan Empire': ['Imperio tibetano', VAJRA, []], 'Tibet': ['Tíbet', VAJRA, []], 'Tibetans': ['Tibetanos', VAJRA, []], 'Yuan Dynasty': ['Imperio mongol', '#8a94a0', []], 'Mongol Empire': ['Imperio mongol', '#8a94a0', []], 'Ming Dynasty': ['China de los Ming', '#c2452d', []], 'Qing Dynasty': ['China de los Qing', '#c2452d', []], 'Khalkha Mongols': ['Mongoles', '#8a94a0', []], 'Northern Yuan': ['Mongoles', '#8a94a0', []], 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Pala Empire': ['Imperio pala', MAHA, []] },
moves: [
{ path: [[85.4, 25.2, 763], [85.3, 27.8, 767], [88.5, 29, 772], [91.4, 29.4, 775]], label: 'Padmasambhava', color: MORADO, icon: 'gente', width: 5, until: 940 },
{ path: [[87, 25, 1040], [85.5, 28, 1042], [80.5, 31, 1043], [90.5, 29.8, 1050]], label: 'Atisha', color: MORADO, icon: 'gente', width: 5, until: 1180 },
{ path: [[91, 29.9, 1576], [97, 35.5, 1578], [103, 42, 1582], [103, 47, 1587]], label: 'a los mongoles', color: VAJRA, icon: 'gente', width: 6 }
],
events: [{ year: 1578, at: [100.3, 36.6], text: 'primer «dalái lama», 1578', kind: 'lugar', until: 1640, pulse: 12 }, { year: 1642, at: [91.13, 29.65], text: 'el quinto gobierna el Tíbet, 1642', kind: 'lugar', pulse: 10 }],
key: [['area', VAJRA, 'Tíbet'], ['line', MORADO, 'maestros de la India'], ['line', VAJRA, 'el budismo tibetano llega a los mongoles']],
sure: 'Atisha y los dalái lamas están bien documentados. Padmasambhava existió probablemente, pero su vida es casi toda leyenda. La relación política entre el Tíbet y China en cada época se cuenta de manera opuesta según quién la cuente.',
sources: ['Tibetan Buddhism', 'Padmasambhava', 'Atiśa', 'Samye', 'Dalai Lama', '5th Dalai Lama', 'Buddhism in Mongolia'],
beats: [
{ from: 755, to: 1100, seconds: 14, box: [74, 20, 116, 44], text: 'Dicen que Padmasambhava no mató a los demonios tibetanos: los convenció para que protegieran la nueva religión. Por eso el budismo tibetano está lleno de figuras con colmillos que en realidad ayudan. Los libros que arden en la India se salvan aquí, traducidos.' },
{ from: 1560, to: 1720, seconds: 14, box: [74, 24, 124, 52], text: 'Un jefe mongol da a un monje el título de dalái, océano. Se cree que cada dalái lama renace: cuando muere uno, buscan al niño que reconoce sus objetos. Con ayuda mongola, el quinto pasa a gobernar el país entero.' }
] },
{ short: 'Hoy', title: 'De la cueva al teléfono móvil', world: true, towns: ['lhasa', 'dharam', 'nagpur', 'saigon', 'nompen', 'bangkok', 'rangun', 'kandy', 'tokio', 'seul', 'sf', 'londres', 'chicago', 'plum', 'gaya', 'pekin'],
areas: [{ label: 'theravada', color: THERA, grow: 20, names: [[100.5, 9.5, 1900]], at: [[80.7, 7.5, 150, 1880], [96, 20, 420, 1880], [100.5, 16, 420, 1880], [104.5, 13, 220, 1880, 1975], [104.5, 13, 220, 1990], [103, 18.5, 230, 1880]] }, { label: 'mahayana', color: MAHA, grow: 20, names: [[128, 32, 1900]], at: [[137, 36, 420, 1880], [127.8, 36.5, 200, 1880], [106.5, 17, 260, 1880], [121, 24, 150, 1880], [113, 30, 900, 1880, 1950], [113, 30, 700, 1985]] }, { label: 'tibetano', color: VAJRA, grow: 20, names: [[91, 33.5, 1900]], at: [[91, 31, 650, 1880, 1959], [91, 31, 500, 1982], [104, 47, 650, 1880, 1937], [104, 47, 600, 1991], [90.5, 27.5, 110, 1880]] }],
moves: [
{ path: [[91.1, 29.6, 1959.2], [91.8, 27.6, 1959.3], [84, 29, 1959.6], [76.5, 32.1, 1960]], label: 'dalái lama', color: VAJRA, icon: 'gente', width: 5, until: 1995 },
{ path: [[140, 36, 1958], [180, 42, 1960], [237, 38, 1962]], label: 'el zen a California', color: ORO, icon: 'barco', width: 5, until: 2005 },
{ path: [[106.7, 10.8, 1966], [70, 35, 1972], [20, 46, 1978], [0.5, 45, 1982]], label: 'Thich Nhat Hanh', color: ORO, icon: 'gente', width: 5 }
],
events: [{ year: 1956.8, at: [79.09, 21.15], text: 'Ambedkar y medio millón se hacen budistas, 1956', kind: 'lugar', until: 1990, pulse: 5 }, { year: 1963.5, at: [106.66, 10.77], text: 'un monje se quema, 1963', kind: 'batalla', until: 1985, pulse: 4 }, { year: 1976, at: [104.92, 11.56], text: 'los jemeres rojos matan a los monjes', kind: 'batalla', until: 1992, pulse: 4 }, { year: 2001.2, at: [67.83, 34.83], text: 'vuelan los budas de Bamiyán, 2001', kind: 'batalla', pulse: 4 }],
key: [['area', THERA, 'theravada'], ['area', MAHA, 'mahayana'], ['area', VAJRA, 'budismo tibetano'], ['line', ORO, 'hacia Occidente']],
sure: 'Hay unos 324 millones de budistas según el Pew Research Center (2020), pero contar es difícil: en Japón y China mucha gente practica sin considerarse budista. La ceremonia de Ambedkar reunió entre cientos de miles y medio millón de personas, según las fuentes.',
sources: ['Buddhism by country', 'Dalit Buddhist movement', 'Thích Quảng Đức', 'Thích Nhất Hạnh', 'Buddhas of Bamiyan', 'Rohingya genocide', 'Mindfulness'],
beats: [
{ from: 1885, to: 1965, seconds: 14, box: [60, -12, 150, 54], text: 'El comunismo cierra miles de monasterios en Mongolia, China, el Tíbet y Camboya. En la India, Ambedkar, nacido intocable, se convierte con cientos de miles de personas para salir del sistema de castas. Buda vuelve a casa por ahí.' },
{ from: 1966, to: 2024, seconds: 15, box: [-130, -14, 150, 58], text: 'En Occidente la meditación se convierte en medicina y en negocio, muchas veces sin Buda. No todo es paz: en Birmania, algunos monjes han animado el odio contra los rohinyás musulmanes. Ninguna religión se libra de lo que hacen con ella.' }
] }
] };
})();
