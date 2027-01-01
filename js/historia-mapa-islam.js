/* Islam. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', TURQ = '#0f6f86';
var SUNI = '#2f8f5b', CHII = '#1f6f78', CRIST = '#8f4f86', GRIS = '#8a94a0';
var ARABIA = [30, 11, 60, 38], MUNDO = [-20, 0, 92, 50];
(window.RELATOS = window.RELATOS || {})['islam'] = {
title: 'El islam', maps: ['mundo', 'africaancha', 'asia', 'islam'], rank: 2,
lead: 'De dos ciudades del desierto a dos mil millones de personas: el Corán, las conquistas, suníes y chiíes, los místicos y el mundo de hoy. Siete mapas.',
towns: [
[39.83, 21.42, [[500, 'La Meca', 4]], 'meca'], [39.61, 24.47, [[500, 'Medina', 4]], 'medina'], [38.72, 14.13, [[300, 'Aksum', 3], [950, '', 0]], 'aksum'], [35.23, 31.78, [[500, 'Jerusalén', 4]], 'jeru'], [36.29, 33.51, [[500, 'Damasco', 4]], 'damasco'], [44.4, 32.03, [[640, 'Kufa', 3], [1000, '', 0]], 'kufa'], [44.03, 32.62, [[680, 'Kerbala', 3]], 'kerbala'], [44.32, 31.99, [[800, 'Nayaf', 3]], 'nayaf'], [47.8, 30.5, [[638, 'Basora', 3]], 'basora'], [44.58, 33.09, [[500, 'Ctesifonte', 4], [750, '', 0]], 'ctes'], [44.37, 33.31, [[762, 'Bagdad', 5]], 'bagdad'], [31.25, 30.05, [[642, 'Fustat', 3], [969, 'El Cairo', 5]], 'cairo'], [10.1, 35.68, [[670, 'Kairuán', 3]], 'kairuan'], [-4.78, 37.88, [[711, 'Córdoba', 5], [1236, 'Córdoba', 2]], 'cordoba'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'],
[66.96, 39.65, [[500, 'Samarcanda', 4]], 'samar'], [64.42, 39.77, [[700, 'Bujará', 4]], 'bujara'], [59.6, 36.3, [[900, 'Mashhad', 3]], 'mashhad'], [51.67, 32.65, [[800, 'Isfahán', 4]], 'isfahan'], [32.48, 37.87, [[1100, 'Konya', 3]], 'konya'], [50.88, 34.64, [[900, 'Qom', 3]], 'qom'], [51.4, 35.7, [[1790, 'Teherán', 5]], 'teheran'], [-5, 34.03, [[800, 'Fez', 4]], 'fez'], [-3, 16.77, [[1150, 'Tombuctú', 4]], 'tombuctu'], [-8, 31.63, [[1070, 'Marrakech', 4]], 'marra'], [39.52, -8.96, [[1000, 'Kilwa', 3], [1600, '', 0]], 'kilwa'], [39.2, -6.16, [[1500, 'Zanzíbar', 3]], 'zanzi'], [77.21, 28.61, [[1206, 'Delhi', 5]], 'delhi'], [71.47, 30.2, [[712, 'Multán', 3]], 'multan'], [95.32, 5.55, [[1300, 'Aceh', 3]], 'aceh'], [102.25, 2.2, [[1400, 'Malaca', 4]], 'malaca'], [110.64, -6.89, [[1475, 'Demak', 3], [1600, '', 0]], 'demak'], [113.3, 23.1, [[700, 'Cantón', 4]], 'canton'], [5.24, 13.06, [[1809, 'Sokoto', 3]], 'sokoto'],
[46.7, 24.7, [[1824, 'Riad', 4]], 'riad'], [46.57, 24.73, [[1745, 'Diriyah', 2], [1818, '', 0]], 'diri'], [32.5, 15.6, [[1830, 'Jartum', 3]], 'jartum'], [77.68, 29.69, [[1866, 'Deoband', 2]], 'deoband'], [78.08, 27.9, [[1875, 'Aligarh', 2]], 'aligarh'], [32.86, 39.93, [[1923, 'Ankara', 4]], 'ankara'], [69.17, 34.53, [[1776, 'Kabul', 4]], 'kabul'], [106.85, -6.2, [[1620, 'Yakarta', 5]], 'yakarta'], [67, 24.86, [[1800, 'Karachi', 5]], 'karachi'], [-83.05, 42.33, [[1930, 'Detroit', 4]], 'detroit'], [-0.12, 51.5, [[1800, 'Londres', 5]], 'londres'], [2.35, 48.86, [[1800, 'París', 5]], 'paris'], [13.4, 52.5, [[1800, 'Berlín', 4]], 'berlin'], [44.5, 11.6, [[300, '', 0]], 'x']
],
scenes: [
{ short: 'El Profeta', title: 'Un comerciante que no sabía leer', towns: ['meca', 'medina', 'aksum', 'jeru', 'damasco', 'ctes', 'const'],
polities: { 'Eastern Roman Empire': ['Imperio bizantino', CRIST, [[33, 38.5], [36.5, 34.6]]], 'Byzantine Empire': ['Imperio bizantino', CRIST, [[33, 38.5], [36.5, 34.6]]], 'Sasanian Empire': ['Imperio sasánida', '#c79a2b', []], 'Rashidun Caliphate': ['Califato', SUNI, []] },
areas: [{ label: 'seguidores de Mahoma', color: SUNI, grow: 2, names: [[44, 22.4, 629]], at: [[39.6, 24.5, 130, 622.5], [39.8, 22, 190, 630], [42, 27, 260, 630.5], [44.5, 24, 330, 631], [43, 17.5, 260, 631.5], [48, 21, 300, 632], [51, 24.5, 200, 632], [56.5, 23, 190, 632.3]] }],
moves: [
{ path: [[39.7, 21.3, 615], [40.5, 17.5, 615.4], [38.9, 14.4, 615.8]], label: 'primeros refugiados', color: AZUL, icon: 'barco', width: 5, until: 621 },
{ path: [[39.8, 21.5, 622.4], [39, 22.8, 622.55], [39.6, 24.4, 622.7]], label: 'la Hégira', color: VERDE, icon: 'gente', width: 6, until: 627 },
{ path: [[39.6, 24.3, 630], [39.2, 22.8, 630.1], [39.8, 21.6, 630.2]], label: 'vuelve a La Meca', color: VERDE, icon: 'ejercito', width: 6 }
],
events: [{ year: 610.5, at: [39.86, 21.46], text: '«¡Lee!», 610', kind: 'lugar', until: 616, pulse: 2 }, { year: 632.4, at: [39.61, 24.47], text: 'muere Mahoma, 632', kind: 'lugar', pulse: 1 }],
key: [['area', SUNI, 'comunidad musulmana'], ['line', VERDE, 'viajes de Mahoma'], ['line', AZUL, 'refugiados en Etiopía']],
sure: 'Las biografías de Mahoma se escribieron más de un siglo después. El Corán sí es muy antiguo: hay hojas del siglo VII. Los historiadores discuten detalles, pero aceptan la vida en La Meca y Medina, la emigración de 622 y la muerte en 632. Las manchas de Arabia son aproximadas.',
sources: ['Muhammad', 'Quran', 'Hijrah', 'Migration to Abyssinia', 'Constitution of Medina', 'Five Pillars of Islam', 'Kaaba'],
beats: [
{ from: 608, to: 621.5, seconds: 14, box: ARABIA, text: 'Mahoma, huérfano y caravanero, medita en una cueva cuando oye una voz: «¡Lee!». Dice que solo hay un Dios, que los ricos deben dar parte de lo suyo y que habrá un juicio. A los jefes de La Meca, que viven de los ídolos, no les hace gracia.' },
{ from: 621.9, to: 633, seconds: 14, text: 'Lo acogen en Medina, y allí pasa de predicador a gobernante: hace leyes, guerras y pactos. Ese año, 622, es el año uno del calendario musulmán. Cuando vuelve a La Meca casi sin lucha, vacía la Kaaba de ídolos y la deja como casa del Dios único.' }
] },
{ short: 'El primer siglo', title: 'Del Indo al Atlántico, y una familia rota', towns: ['meca', 'medina', 'jeru', 'damasco', 'kufa', 'kerbala', 'basora', 'cairo', 'kairuan', 'cordoba', 'const', 'samar', 'multan'],
polities: { 'Rashidun Caliphate': ['Califato', SUNI, []], 'Umayyad Caliphate': ['Califato omeya', SUNI, []], 'Byzantine Empire': ['Imperio bizantino', CRIST, [[33, 38.8]]], 'Sasanian Empire': ['Imperio sasánida', '#c79a2b', []], 'Kingdom of the Franks': ['Francos', GRIS, []], 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Khazaria': ['Jázaros', GRIS, []] },
moves: [
{ path: [[39.6, 24.6, 633.5], [37, 30, 634], [36.3, 33.3, 635]], label: '', color: VERDE, icon: 'ejercito', width: 6, until: 680 },
{ path: [[35, 31.3, 639.5], [32, 30.6, 640.5], [30, 31.1, 642], [20, 32.3, 646], [10.2, 35.5, 670], [-5.4, 35.8, 709], [-4.5, 37.8, 711.5]], label: 'hacia Hispania', color: VERDE, icon: 'ejercito', width: 6 },
{ path: [[44.5, 31.5, 637], [49, 34, 642], [58, 36.3, 651], [64.5, 39.7, 709], [67, 39.7, 712]], label: 'hacia Asia central', color: VERDE, icon: 'ejercito', width: 6 },
{ path: [[39.6, 24.4, 680.3], [42, 28, 680.5], [44, 32.5, 680.75]], label: 'Husein', color: TURQ, icon: 'gente', width: 5, until: 704 }
],
events: [{ year: 661, at: [44.4, 32.03], text: 'asesinan a Alí, 661', kind: 'batalla', until: 678, pulse: 4 }, { year: 680.8, at: [44.03, 32.62], text: 'Kerbala, 680', kind: 'batalla', until: 720, pulse: 5 }, { year: 692, at: [35.23, 31.78], text: 'Cúpula de la Roca, 692', kind: 'lugar', until: 735, pulse: 5 }, { year: 732.8, at: [0.34, 46.58], text: 'Poitiers, 732', kind: 'batalla', pulse: 4 }],
key: [['area', SUNI, 'califato'], ['line', VERDE, 'conquistas'], ['line', TURQ, 'Husein, nieto de Mahoma']],
sure: 'Las conquistas están confirmadas por cronistas cristianos, persas y chinos. El califato pinta las tierras gobernadas por musulmanes, que al principio eran una minoría: en muchas zonas tardaron siglos en ser mayoría. Los relatos de Kerbala varían según la rama que los cuenta.',
sources: ['Early Muslim conquests', 'First Fitna', 'Battle of Karbala', 'Dome of the Rock', 'Shia Islam', 'Sunni Islam', 'Dhimmi'],
beats: [
{ from: 633, to: 679, seconds: 14, box: [22, 14, 72, 44], text: 'Persia y Bizancio, agotadas de pelear entre ellas, caen en pocos años ante ejércitos de camelleros. ¿Quién debe mandar ahora? Unos eligen a amigos de Mahoma. Otros quieren a Alí, su primo y yerno. Lo matan en la mezquita.' },
{ from: 680, to: 745, seconds: 15, box: MUNDO, text: 'El hijo de Alí, Husein, nieto del Profeta, se enfrenta al califa con unos setenta compañeros. Los matan a todos, sedientos junto al Éufrates. Los chiíes lo lloran cada año como si hubiera sido ayer. Mientras, los ejércitos llegan a España y al Indo.' }
] },
{ short: 'La Casa de la Sabiduría', title: 'Cuando el saber hablaba árabe', towns: ['bagdad', 'cairo', 'cordoba', 'kairuan', 'fez', 'bujara', 'samar', 'isfahan', 'damasco', 'meca', 'const', 'basora'],
polities: { 'Abbasid Caliphate': ['Califato abasí', SUNI, []], 'Abbasid Caliphate/Buyid Dynasty': ['Califato abasí', SUNI, []], 'Emirate of Córdoba': ['Córdoba', '#5aa777', []], 'Caliphate of Córdoba': ['Califato de Córdoba', '#5aa777', []], 'Fatimid Caliphate': ['Fatimíes, chiíes', CHII, []], 'Byzantine Empire': ['Imperio bizantino', CRIST, [[33, 38.8]]], 'Samanid Empire': ['Samánidas', '#7aa06a', []], 'Ghaznavid Empire': ['Gaznávidas', '#7aa06a', []], 'Buyid Dynasty': ['Buyíes, chiíes', CHII, []] },
moves: [
{ path: [[77, 26, 770], [66, 30, 771.5], [52, 32.3, 772.5], [44.5, 33.2, 773]], label: 'las cifras, de la India', color: OCRE, icon: 'gente', width: 5, until: 900 },
{ path: [[29, 41, 820], [36, 38, 823], [44.3, 33.5, 826]], label: 'libros griegos', color: AZUL, icon: 'gente', width: 5, until: 920 },
{ path: [[44.2, 33.4, 822], [30, 31, 822.4], [5, 35.8, 822.7], [-4.7, 37.8, 823]], label: 'Ziryab: música y modales', color: MORADO, icon: 'gente', width: 4, until: 930 },
{ path: [[45, 33.5, 950], [20, 33, 980], [-3, 38.5, 1010], [1.8, 42, 1050]], label: 'hacia Europa', color: OCRE, icon: 'gente', width: 6 }
],
events: [{ year: 751.5, at: [72.2, 42.5], text: 'aprenden a hacer papel', kind: 'lugar', until: 850, pulse: 12 }, { year: 859, at: [-5, 34.03], text: 'Fátima funda Al-Qarawiyyin', kind: 'lugar', until: 990, pulse: 12 }, { year: 922, at: [44.37, 33.31], text: 'ejecutan al místico Al-Hallaj, 922', kind: 'batalla', until: 1020, pulse: 10 }],
key: [['area', SUNI, 'califato abasí, suní'], ['area', CHII, 'dinastías chiíes'], ['line', OCRE, 'números y ciencia'], ['line', AZUL, 'filosofía griega']],
sure: 'Los viajes de libros y cifras son reales; las líneas resumen muchos viajes. Si la Casa de la Sabiduría fue una gran academia o más bien una biblioteca de palacio se discute. Que el papel llegara con prisioneros chinos de la batalla de Talas es un relato posterior.',
sources: ['Abbasid Caliphate', 'House of Wisdom', 'Islamic Golden Age', 'Graeco-Arabic translation movement', 'Fatimid Caliphate', 'al-Qarawiyyin', 'Al-Hallaj', 'Sharia'],
beats: [
{ from: 748, to: 905, seconds: 14, box: [-10, 12, 78, 46], text: 'En Bagdad, cristianos, judíos, persas y árabes traducen a Aristóteles y Euclides, y un califa paga, dicen, los libros a peso de oro. De la India llega el cero. De un matemático, Al-Juarismi, salen las palabras «álgebra» y «algoritmo».' },
{ from: 910, to: 1060, seconds: 14, text: 'Hay tres califas a la vez, en Bagdad, El Cairo y Córdoba. Los juristas fijan la ley y los místicos, los sufíes, buscan otra cosa: «Yo soy la Verdad», dice Al-Hallaj, fundido con Dios. Lo ejecutan por blasfemo.' }
] },
{ short: 'Mercaderes y sufíes', title: 'El islam que viajó sin ejércitos', towns: ['meca', 'cairo', 'fez', 'marra', 'tombuctu', 'kilwa', 'delhi', 'multan', 'aceh', 'malaca', 'demak', 'canton', 'konya', 'bagdad', 'bujara', 'cordoba'],
polities: { 'Mali Empire': ['Imperio de Malí', '#5aa777', []], 'Mamluk Dynasty': ['Sultanato de Delhi', SUNI, []], 'Khalji Dynasty': ['Sultanato de Delhi', SUNI, []], 'Tughlaq Dynasty': ['Sultanato de Delhi', SUNI, []], 'Mamluk Sultanate': ['Mamelucos', SUNI, []], 'Ilkhanate': ['Ilkanato mongol', GRIS, []], 'Golden Horde': ['Horda de Oro', GRIS, []], 'Mongol Empire': ['Imperio mongol', GRIS, []], 'Sultanate of Malacca': ['Malaca', SUNI, []], 'Demak Sultanate': ['Demak', SUNI, []], 'Songhai Empire': ['Songhai', '#5aa777', []], 'Almohad Caliphate': ['Almohades', '#7aa06a', []], 'Delhi Sultanate': ['Sultanato de Delhi', SUNI, []] },
moves: [
{ path: [[-5.5, 31, 1060], [-6, 24, 1085], [-4, 17, 1110]], label: 'sal y Corán', color: VERDE, icon: 'gente', width: 5, until: 1290 },
{ path: [[50, 14, 1060], [46, 1, 1090], [39.7, -8.7, 1120]], label: 'a la costa suajili', color: VERDE, icon: 'barco', width: 5, until: 1330 },
{ path: [[62, 34.5, 1180], [69, 30, 1188], [74.6, 26.4, 1195]], label: 'los chishtíes, a la India', color: MORADO, icon: 'gente', width: 5, until: 1330 },
{ path: [[72, 21, 1270], [80, 5.5, 1278], [95, 5.7, 1292], [102, 2, 1410], [110.5, -6.7, 1478]], label: 'de Guyarat a Java', color: VERDE, icon: 'barco', width: 6 },
{ path: [[-5.8, 35.7, 1325], [31, 30, 1326], [39.8, 21.5, 1327], [44, 11, 1330], [39.5, -8.8, 1331], [60, 38, 1333], [77, 28.5, 1334], [98, 5, 1345], [113, 23, 1346]], label: 'Ibn Battuta', color: AZUL, icon: 'gente', width: 4, until: 1400 }
],
events: [{ year: 1258.1, at: [44.37, 33.31], text: 'los mongoles arrasan Bagdad, 1258', kind: 'batalla', until: 1340, pulse: 8 }, { year: 1273, at: [32.48, 37.87], text: 'muere Rumi, 1273', kind: 'lugar', until: 1390, pulse: 8 }],
key: [['line', VERDE, 'comercio'], ['line', MORADO, 'órdenes sufíes'], ['line', AZUL, 'viaje de Ibn Battuta'], ['area', SUNI, 'reinos musulmanes'], ['area', GRIS, 'mongoles']],
sure: 'Las rutas del comercio están probadas por monedas, tumbas y mezquitas. Las conversiones fueron lentas y en muchos sitios se mezclaron con las costumbres locales. Algunos lugares del viaje de Ibn Battuta, como Pekín, son dudosos.',
sources: ['Sufism', 'Islam in Africa', 'Spread of Islam in Indonesia', 'Chishti Order', 'Siege of Baghdad', 'Wali Sanga', 'Hajj'],
beats: [
{ from: 1055, to: 1265, seconds: 14, box: [-20, -14, 92, 48], text: 'Un comerciante musulmán encuentra en cada puerto una mezquita, una ley conocida y quien le fíe. Eso convence más que una espada. Los sufíes van detrás, con poemas, música y milagros, y dejan que la gente conserve sus fiestas.' },
{ from: 1270, to: 1530, seconds: 15, box: [-20, -16, 124, 48], text: 'Los mongoles destruyen Bagdad, y a los cincuenta años sus nietos rezan hacia La Meca. Ibn Battuta viaja 117.000 kilómetros casi sin salir de tierras donde puede trabajar de juez. En Java, nueve santos predican con teatro de sombras.' }
] },
{ short: 'Tres imperios', title: 'Otomanos, safávidas y mogoles', towns: ['const', 'cairo', 'meca', 'medina', 'jeru', 'bagdad', 'isfahan', 'delhi', 'qom', 'mashhad', 'kerbala', 'nayaf', 'samar', 'fez', 'tombuctu'],
polities: { 'Ottoman Empire': ['Imperio otomano, suní', SUNI, []], 'Safavid Dynasty': ['Persia safávida, chií', CHII, []], 'Mughal Empire': ['Imperio mogol', '#6aa84f', []], 'Khanate of Bukhara': ['Uzbekos', '#7aa06a', []], 'Songhai Empire': ['Songhai', '#5aa777', []], 'Saadi Sultanate': ['Marruecos', '#7aa06a', []], 'Mamluk Sultanate': ['Mamelucos', '#5aa777', []], 'Russian Empire': ['Rusia', GRIS, []], 'Tsardom of Russia': ['Rusia', GRIS, []], 'Spanish Empire': ['', '#c9a24a', []] },
moves: [
{ path: [[28, 40, 1514.2], [38, 39.5, 1514.5], [44.3, 39, 1514.7]], label: 'Chaldirán, 1514', color: ROJO, icon: 'ejercito', width: 5, until: 1545 },
{ path: [[30, 39.5, 1516], [36.5, 36.3, 1516.6], [34, 31.3, 1517], [31.3, 30.1, 1517.2]], label: 'Selim toma El Cairo', color: VERDE, icon: 'ejercito', width: 5, until: 1550 },
{ path: [[35.6, 33.2, 1520], [42, 33.6, 1535], [51, 32.8, 1560]], label: 'sabios chiíes del Líbano', color: TURQ, icon: 'gente', width: 5, until: 1630 },
{ path: [[69, 34.5, 1525.5], [74, 31.5, 1526], [77, 28.9, 1526.3]], label: 'Babur', color: VERDE, icon: 'ejercito', width: 5, until: 1570 }
],
events: [{ year: 1582, at: [78, 27.18], text: 'Akbar reúne a todas las religiones', kind: 'lugar', until: 1650, pulse: 8 }, { year: 1683.7, at: [16.37, 48.21], text: 'fracasan ante Viena, 1683', kind: 'batalla', pulse: 6 }],
key: [['area', SUNI, 'otomanos'], ['area', CHII, 'safávidas, chiíes'], ['area', '#6aa84f', 'mogoles'], ['line', TURQ, 'sabios chiíes'], ['line', ROJO, 'guerra entre otomanos y persas']],
sure: 'Las fronteras son las del conjunto de datos, simplificadas. La conversión de Persia al chiismo duró más de un siglo y fue en parte forzada. En los tres imperios vivían también cristianos, judíos, hindúes y otros, con más o menos libertad según el rey.',
sources: ['Ottoman Empire', 'Safavid dynasty', 'Mughal Empire', 'Battle of Chaldiran', 'Safavid conversion of Iran to Shia Islam', 'Ibadat Khana', 'Ottoman Caliphate'],
beats: [
{ from: 1500, to: 1600, seconds: 14, box: [0, 10, 94, 50], text: 'Tres familias de origen turco se reparten el mundo musulmán. El sah Ismaíl hace chií a Persia por decreto, y el sultán otomano, guardián de La Meca, le declara la guerra. La frontera entre Irán e Irak viene de ahí.' },
{ from: 1605, to: 1710, seconds: 14, text: 'Es la época de Isfahán, la mezquita Azul y el Taj Mahal. En la India, Akbar invita a discutir a hindúes, jainas, jesuitas y ateos, y suprime el impuesto de los no musulmanes. Su bisnieto lo vuelve a poner.' }
] },
{ short: 'Ante Europa', title: 'Reformar, resistir o imitar', towns: ['cairo', 'meca', 'const', 'riad', 'diri', 'jartum', 'deoband', 'aligarh', 'sokoto', 'teheran', 'delhi', 'kabul', 'ankara', 'aceh', 'yakarta', 'bagdad', 'damasco', 'fez'],
polities: { 'Ottoman Empire': ['Imperio otomano', SUNI, []], 'Qajar Dynasty': ['Persia', CHII, []], 'British Raj': ['Raj británico', '#c97f8a', []], 'British East India Company': ['Compañía británica', '#c97f8a', []], 'Sokoto Caliphate': ['Califato de Sokoto', '#5aa777', []], 'Khedivate of Egypt': ['Egipto', '#7aa06a', []], 'Mahdist State': ['Estado del Mahdi', '#b8702a', []], 'Russian Empire': ['Imperio ruso', GRIS, []], 'French Algeria': ['Argelia francesa', '#6f93d6', []], 'British Africa': ['África británica', '#c97f8a', []], 'French Africa': ['África francesa', '#6f93d6', []], 'Dutch East Indies': ['Indias holandesas', '#d98a3a', []], 'Emirate of Diriyah': ['Primer Estado saudí', '#4f8f3f', []], 'Republic of Turkey': ['Turquía', SUNI, []] },
moves: [
{ path: [[6, 43, 1798.3], [14.4, 36, 1798.45], [30, 31.2, 1798.55]], label: 'Napoleón en Egipto', color: AZUL, icon: 'barco', width: 5, until: 1830 },
{ path: [[69, 34.5, 1868], [77, 28, 1869], [31.3, 30, 1871], [2.4, 48.8, 1883], [51.3, 35.6, 1889], [29, 41, 1892]], label: 'Al-Afghani', color: MORADO, icon: 'gente', width: 4, until: 1915 }
],
events: [{ year: 1744.5, at: [46.57, 24.73], text: 'pacto de Wahhab y los Saud, 1744', kind: 'lugar', until: 1815, pulse: 10 }, { year: 1804, at: [5.24, 13.06], text: 'yihad de Usman dan Fodio, 1804', kind: 'lugar', until: 1860, pulse: 8 }, { year: 1885.1, at: [32.5, 15.6], text: 'el Mahdi toma Jartum, 1885', kind: 'batalla', until: 1905, pulse: 5 }, { year: 1924.2, at: [32.86, 39.93], text: 'Atatürk suprime el califato, 1924', kind: 'lugar', pulse: 3 }],
key: [['area', SUNI, 'Imperio otomano'], ['area', '#c97f8a', 'dominio británico'], ['area', '#6f93d6', 'dominio francés'], ['area', '#d98a3a', 'dominio holandés'], ['line', MORADO, 'viajes de Al-Afghani']],
sure: 'Las fechas están bien documentadas. Hacia 1920 casi todos los musulmanes del mundo vivían bajo gobiernos europeos o dependían de ellos. Las fronteras de las colonias son las del conjunto de datos.',
sources: ['Wahhabism', 'Sokoto Caliphate', 'Jamal al-Din al-Afghani', 'Muhammad Abduh', 'Mahdist War', 'Darul Uloom Deoband', 'Abolition of the Caliphate', 'Nahda'],
beats: [
{ from: 1740, to: 1850, seconds: 14, box: [-20, -10, 110, 50], text: 'En Arabia, un predicador, Ibn Abd al-Wahhab, quiere volver a los primeros tiempos: fuera santos, tumbas y música. Se alía con una familia, los Saud. En Nigeria, Usman dan Fodio levanta un califato donde su hija, Nana Asmau, enseña a leer a las mujeres.' },
{ from: 1855, to: 1926, seconds: 14, text: 'Europa se queda con casi todo. ¿Qué hacer? Unos responden que hay que volver a lo antiguo. Otros, como Muhammad Abduh, que el islam y la razón van juntos. Atatürk elige otra cosa: un Estado laico. Desde 1924 ya no hay califa.' }
] },
{ short: 'Hoy', title: 'Dos mil millones y ninguna voz única', world: true, towns: ['meca', 'teheran', 'kabul', 'yakarta', 'karachi', 'cairo', 'const', 'londres', 'paris', 'berlin', 'detroit', 'jeru', 'riad', 'sokoto', 'delhi', 'nayaf'],
areas: [{ label: 'suníes', color: SUNI, grow: 5, names: [[3, 24, 1930], [66, 45.5, 1992], [110, 4, 1950]], at: [[0, 30, 900, 1900], [8, 17, 1100, 1900], [25, 27, 900, 1900], [44, 24, 950, 1900], [36, 38.8, 600, 1900], [71, 30, 700, 1900], [66, 40, 800, 1900], [74, 47, 600, 1900], [90, 24, 300, 1900], [103, 1, 600, 1900], [110, -7, 450, 1900], [115, -2, 500, 1900], [120, -4, 350, 1900], [44.5, 6, 560, 1900], [-12, 13, 450, 1900], [66, 33.8, 380, 1900]] }, { label: 'chiíes', color: '#12505c', grow: 5, names: [[55.5, 31.5, 1930]], at: [[53, 32.5, 620, 1900], [56, 35.5, 420, 1900], [48.5, 37.5, 300, 1900], [45.8, 31.3, 250, 1900], [48.6, 40.4, 190, 1900], [44, 16.2, 150, 1900], [35.8, 33.6, 60, 1900], [50.5, 26.2, 60, 1900]] }],
moves: [
{ path: [[72, 31, 1955], [45, 42, 1961], [0, 51.5, 1968]], label: 'de Pakistán', color: VERDE, icon: 'gente', width: 4, until: 2005 },
{ path: [[3, 36.5, 1955], [4, 42.5, 1960], [2.4, 48.6, 1965]], label: 'de Argelia', color: VERDE, icon: 'barco', width: 4, until: 2005 },
{ path: [[33, 39.5, 1961], [22, 44, 1963], [13.2, 52.3, 1966]], label: 'de Turquía', color: VERDE, icon: 'gente', width: 4, until: 2005 }
],
events: [{ year: 1928.2, at: [32.27, 30.6], text: 'Hermanos Musulmanes, 1928', kind: 'lugar', until: 1960, pulse: 5 }, { year: 1979.1, at: [51.4, 35.7], text: 'Jomeini vuelve a Irán, 1979', kind: 'lugar', until: 2008, pulse: 4 }, { year: 2001.7, at: [69.17, 34.53], text: 'guerra de Afganistán', kind: 'batalla', until: 2022, pulse: 4 }, { year: 2011.1, at: [31.25, 30.05], text: 'Primavera Árabe, 2011', kind: 'lugar', pulse: 3 }, { year: 2022.7, at: [51.4, 35.7], text: '«Mujer, vida, libertad», 2022', kind: 'batalla', pulse: 2 }],
key: [['area', SUNI, 'zonas de mayoría suní'], ['area', '#12505c', 'zonas de mayoría chií'], ['line', VERDE, 'emigración a Europa']],
sure: 'Hay unos 2.000 millones de musulmanes, el 25,6 % de la humanidad (Pew Research Center, 2020). Entre el 85 y el 90 % son suníes. Solo uno de cada cinco, más o menos, es árabe. Las manchas son aproximadas y muchas zonas están mezcladas.',
sources: ['Islam by country', 'Iranian Revolution', 'Muslim Brotherhood', 'Political Islam', 'Arab Spring', 'Mahsa Amini protests', 'Islam in Europe', 'Islamic feminism'],
beats: [
{ from: 1926, to: 1978, seconds: 13, box: [-20, -14, 130, 58], text: 'El petróleo de Arabia paga mezquitas y libros de su versión más estricta por todo el mundo. Los nuevos países prueban el nacionalismo y el socialismo. A Europa llegan trabajadores de Argelia, Turquía y Pakistán, y se quedan.' },
{ from: 1979, to: 2024, seconds: 15, text: 'En Irán, un clérigo derriba a un rey y gobiernan los religiosos. Unos pocos grupos matan en nombre del islam, y casi todas sus víctimas son musulmanas. En Teherán, en 2022, miles de chicas queman el velo. Muchas llevan el Corán en casa y piden elegir.' }
] }
] };
})();
