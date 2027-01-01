/* Hinduism, Jainism and Sikhism. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', NARANJA = '#c4620a';
var HINDU = '#e08a1e', JAINA = '#5b8fb0', SIJ = '#d9542b', ISLAM = '#2f8a5b', BRIT = '#c97f8a';
var INDIA = [66, 5, 94, 36];
(window.RELATOS = window.RELATOS || {})['hinduismo'] = {
title: 'Hinduismo, jainismo y sijismo', maps: ['asia', 'india'], rivers: ['Indus', 'Ganges', 'Yamuna', 'Brahmaputra', 'Godavari', 'Krishna', 'Narmada', 'Sutlej', 'Mekong', 'Irrawaddy', 'Kaveri', 'Cauvery', 'Ghaghara', 'Jhelum', 'Chenab', 'Ganga'],
lead: 'La religión viva más antigua, sin fundador y con miles de dioses que son uno, y dos que nacieron a su lado. Seis mapas.',
towns: [
[82.99, 25.32, [[-800, 'Benarés', 4]], 'benares'], [76.83, 29.97, [[-900, 'Kurukshetra', 3]], 'kuru'], [77.67, 27.49, [[-600, 'Mathura', 4]], 'mathura'], [85.14, 25.61, [[-450, 'Pataliputra', 5], [600, 'Patna', 3]], 'patna'], [82.2, 26.8, [[-600, 'Ayodhya', 3]], 'ayodhya'], [68.97, 22.24, [[-200, 'Dwarka', 2]], 'dwarka'], [76.48, 12.86, [[950, 'Shravanabelagola', 2]], 'shrava'], [71.79, 21.48, [[1000, 'Palitana', 2]], 'palitana'], [75.77, 23.18, [[-600, 'Ujjain', 3]], 'ujjain'],
[78.12, 9.92, [[-200, 'Madurai', 4]], 'madurai'], [79.13, 10.79, [[1000, 'Tanjore', 4]], 'tanjore'], [79.69, 11.4, [[600, 'Chidambaram', 2]], 'chidam'], [76.67, 9.96, [[780, 'Kaladi', 2], [1300, '', 0]], 'kaladi'], [85.83, 19.8, [[1100, 'Puri', 3]], 'puri'], [79.92, 24.85, [[950, 'Khajuraho', 2]], 'khaju'], [76.46, 15.34, [[1340, 'Vijayanagara', 5], [1566, '', 0]], 'vijaya'], [70.4, 20.89, [[400, 'Somnath', 2]], 'somnath'], [79.48, 30.74, [[800, 'Badrinath', 1]], 'badri'],
[103.87, 13.41, [[880, 'Angkor', 5], [1440, '', 0]], 'angkor'], [108.12, 15.76, [[400, 'Mi Son', 2], [1300, '', 0]], 'myson'], [110.49, -7.75, [[856, 'Prambanan', 3], [1000, '', 0]], 'pram'], [115.2, -8.4, [[1000, 'Bali', 3]], 'bali'], [112.4, -7.55, [[1293, 'Majapahit', 4], [1500, '', 0]], 'maja'], [100.5, 13.75, [[1782, 'Bangkok', 4]], 'bangkok'],
[77.21, 28.61, [[1200, 'Delhi', 5]], 'delhi'], [74.88, 31.62, [[1577, 'Amritsar', 4]], 'amritsar'], [74.33, 31.55, [[1000, 'Lahore', 4]], 'lahore'], [73.9, 31.45, [[1469, 'Nankana', 2]], 'nankana'], [76.5, 31.23, [[1665, 'Anandpur', 2]], 'anandpur'], [88.36, 22.57, [[1700, 'Calcuta', 5]], 'calcuta'], [72.83, 18.95, [[1680, 'Bombay', 5]], 'bombay'], [88.36, 23.42, [[1486, 'Nabadwip', 2], [1700, '', 0]], 'naba'],
[57.5, -20.2, [[1835, 'Mauricio', 3]], 'mauricio'], [-61.5, 10.65, [[1845, 'Trinidad', 3]], 'trinidad'], [178.4, -18.1, [[1879, 'Fiyi', 3]], 'fiyi'], [31, -29.86, [[1860, 'Durban', 3]], 'durban'], [-0.12, 51.5, [[1700, 'Londres', 5]], 'londres'], [-79.4, 43.7, [[1900, 'Toronto', 4]], 'toronto'], [-87.63, 41.88, [[1850, 'Chicago', 4]], 'chicago'], [-74, 40.7, [[1750, 'Nueva York', 5]], 'ny'], [55.3, 25.2, [[1960, 'Dubái', 4]], 'dubai'], [101.7, 3.1, [[1870, 'Kuala Lumpur', 3]], 'kl']
],
scenes: [
{ short: 'Los Vedas', title: 'Himnos de memoria durante tres mil años', towns: ['kuru', 'benares'],
areas: [{ label: 'religión védica', color: HINDU, grow: 250, names: [[71, 33.6, -1400, -950], [80.5, 28.6, -850]], at: [[72.5, 32.5, 260, -1500], [75.5, 30.5, 240, -1350], [77.3, 28.7, 210, -1050], [80, 27, 220, -900], [83, 26, 200, -750], [85.5, 25.5, 150, -650]] }],
moves: [
{ path: [[66.5, 37, -1700], [69.5, 34.5, -1600], [72.5, 32.5, -1480]], label: 'pastores que hablan sánscrito', color: OCRE, icon: 'gente', rough: true, width: 5, until: -1200 },
{ path: [[74.5, 31, -1150], [77.5, 28.6, -1000], [81, 26.6, -820], [85, 25.6, -650]], label: 'hacia el Ganges', color: OCRE, icon: 'gente', rough: true, width: 5 }
],
events: [{ year: -700, at: [85.3, 26.3], text: 'los Upanishads: todo es uno', kind: 'lugar', pulse: 40 }],
key: [['area', HINDU, 'donde se recitan los Vedas'], ['line', OCRE, 'avance de las lenguas y los ritos']],
sure: 'Los Vedas no tienen fecha: se calculan por su lengua y por lo que nombran. La llegada de pueblos de la estepa hacia 2000-1500 a. C. tiene apoyo de la lingüística y del ADN antiguo, pero en la India es un asunto político muy discutido. Algo del hinduismo puede venir de antes, de las ciudades del Indo.',
sources: ['Vedas', 'Rigveda', 'Historical Vedic religion', 'Upanishads', 'Vedic chant', 'Indo-Aryan migrations'],
beats: [
{ from: -1700, to: -1050, seconds: 13, box: [62, 21, 90, 38], text: 'Unos pastores cantan al fuego, a la tormenta y a la aurora. No escriben nada. Los sacerdotes aprenden los himnos sílaba a sílaba, del derecho y del revés, y así han llegado casi intactos hasta hoy.' },
{ from: -1040, to: -520, seconds: 14, text: 'En los bosques del Ganges, algunos dudan de tanto sacrificio. Preguntan qué queda cuando quitas el cuerpo y el nombre. Su respuesta, los Upanishads, es que el alma de cada uno, atman, y el fondo del universo, brahman, son lo mismo.' }
] },
{ short: 'Jainas y épica', title: 'No hacer daño, y cumplir con tu deber', towns: ['benares', 'mathura', 'patna', 'kuru', 'ayodhya', 'dwarka', 'ujjain', 'shrava', 'madurai', 'palitana'],
polities: { 'Maurya Empire': ['Imperio maurya', '#c9a24a', []], 'Magadha - Haryanka Dynasty': ['Magadha', '#c9a24a', []], 'Magadha - Shaishunaga Dynasty': ['Magadha', '#c9a24a', []], 'Gupta Empire': ['Imperio gupta', HINDU, []], 'Kushan Empire': ['Imperio kushán', '#7d8b99', []], 'Satavahana Dynasty': ['Satavahana', '#b0702a', []] },
moves: [
{ path: [[85.1, 25.5, -310], [80, 21, -304], [77, 15.5, -300], [76.5, 12.9, -297]], label: 'jainas hacia el sur', color: '#2f5f80', icon: 'gente', rough: true, width: 5, until: -120 },
{ path: [[85, 25.4, -250], [79, 25.6, -200], [77.7, 27.4, -130], [74, 24, -60], [71.8, 21.6, 60]], label: 'y hacia el oeste', color: '#2f5f80', icon: 'gente', rough: true, width: 5, until: 250 }
],
events: [{ year: -497, at: [85.5, 25.1], text: 'Mahavira enseña', kind: 'lugar', until: -330, pulse: 30 }, { year: -150, at: [76.83, 29.97], text: 'el Mahabharata y la Gita', kind: 'lugar', until: 330, pulse: 50 }, { year: -140, at: [82.2, 26.8], text: 'el Ramayana', kind: 'lugar', until: 330, pulse: 50 }],
key: [['line', '#2f5f80', 'expansión del jainismo'], ['area', HINDU, 'reyes que protegen el hinduismo']],
sure: 'La marcha de los jainas al sur con el rey Chandragupta es una tradición escrita siglos después. El Mahabharata y el Ramayana crecieron durante varios siglos, más o menos entre el 400 a. C. y el 400 d. C. Las guerras que cuentan no se han podido confirmar.',
sources: ['Mahavira', 'Jainism', 'Ahimsa', 'Mahabharata', 'Bhagavad Gita', 'Ramayana', 'Puranas'],
beats: [
{ from: -505, to: -180, seconds: 14, box: INDIA, text: 'Mahavira, contemporáneo de Buda, lleva una idea hasta el final: no dañar a ningún ser vivo. Sus monjes barren el suelo para no pisar hormigas. Los laicos se hacen comerciantes, porque arar mata gusanos.' },
{ from: -170, to: 540, seconds: 15, text: 'El pueblo prefiere las historias. En la Gita, el guerrero Áryuna se niega a matar a sus primos, y su cochero, que es el dios Krishna, le dice: haz lo que te toca y no te ates al resultado. Con los gupta se levantan templos a Visnú, Shiva y la Diosa.' }
] },
{ short: 'Cantar a Dios', title: 'El sur enamora a los dioses', towns: ['madurai', 'tanjore', 'chidam', 'kaladi', 'puri', 'khaju', 'vijaya', 'somnath', 'badri', 'benares', 'mathura', 'dwarka', 'delhi', 'naba', 'shrava'],
polities: { 'Chola Empire': ['Imperio chola', HINDU, []], 'Vijayanagara Empire': ['Vijayanagara', HINDU, []], 'Mamluk Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Khalji Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Tughlaq Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Lodi Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Bahmani Sultanate': ['Sultanato bahmaní', '#5aa777', []], 'Rashtrakuta Dynasty': ['Rashtrakuta', '#b0702a', []], 'Ghaznavid Empire': ['Gaznávidas', ISLAM, []] },
moves: [
{ path: [[78.2, 9.9, 640], [79.2, 10.8, 720], [79.6, 11.6, 800], [79.7, 13, 880]], label: 'cantos en tamil', color: NARANJA, icon: 'gente', width: 5, until: 1060 },
{ path: [[76.7, 10, 800], [75.3, 13.4, 805], [69, 22.2, 810], [79.4, 30.6, 815], [85.8, 19.9, 820]], label: 'Shankara recorre la India', color: MORADO, icon: 'gente', width: 4, until: 980 },
{ path: [[79.7, 13, 1000], [76, 15.5, 1150], [74.5, 18.5, 1290], [77.5, 27.3, 1400], [83, 25.4, 1480]], label: 'la devoción sube al norte', color: NARANJA, icon: 'gente', width: 6 }
],
events: [{ year: 1025, at: [70.4, 20.89], text: 'saquean Somnath, 1025', kind: 'batalla', until: 1150, pulse: 12 }, { year: 1010, at: [79.13, 10.79], text: 'gran templo de Tanjore, 1010', kind: 'lugar', until: 1180, pulse: 12 }],
key: [['line', NARANJA, 'movimiento bhakti'], ['line', MORADO, 'viajes de Shankara, según la tradición'], ['area', HINDU, 'reinos hindúes'], ['area', ISLAM, 'sultanatos musulmanes']],
sure: 'Los poetas y los templos están documentados. Los viajes y las fechas de Shankara vienen de biografías tardías. El número de templos destruidos por sultanes se discute mucho: los estudios cuentan decenas seguras, otros hablan de miles. También los reyes hindúes saquearon templos rivales.',
sources: ['Bhakti movement', 'Nayanars', 'Alvars', 'Adi Shankara', 'Brihadisvara Temple, Thanjavur', 'Somnath temple', 'Mirabai'],
beats: [
{ from: 620, to: 990, seconds: 13, box: [68, 6, 92, 32], text: 'En el sur, zapateros, mujeres y reyes cantan a Shiva y a Visnú en tamil, sin pasar por el sacerdote ni por el sánscrito. Es el bhakti: amar a Dios como a un novio, a un hijo o a un amigo.' },
{ from: 1000, to: 1540, seconds: 15, text: 'La devoción sube hacia el norte cambiando de lengua. Mirabai, una princesa viuda, deja el palacio para bailar por Krishna. Bajo los sultanes, el templo ya no es imprescindible: el dios cabe en una canción.' }
] },
{ short: 'Por el mar', title: 'Shiva en Camboya, Garuda en Indonesia', towns: ['angkor', 'myson', 'pram', 'bali', 'maja', 'bangkok', 'tanjore', 'puri'],
polities: { 'Khmer Empire': ['Imperio jemer', HINDU, []], 'Chola Empire': ['Imperio chola', NARANJA, []], 'Majapahit': ['Majapahit', HINDU, []], 'Srivijaya': ['Srivijaya', '#b8901a', []], 'Demak Sultanate': ['Demak', ISLAM, []], 'Ayutthaya Kingdom': ['Ayutthaya', '#c9a24a', []] },
moves: [
{ path: [[80.3, 13, 350], [90, 9, 380], [98.5, 9.5, 410], [104.5, 10, 440]], label: 'mercaderes y brahmanes', color: NARANJA, icon: 'barco', width: 5, until: 900 },
{ path: [[80, 11, 400], [92, 4, 440], [103, -4, 480], [109.5, -6.8, 520]], label: '', color: NARANJA, icon: 'barco', width: 5, until: 900 },
{ path: [[111.5, -7.5, 1478], [113.5, -7.9, 1500], [115, -8.4, 1525]], label: 'nobles hindúes a Bali', color: ROJO, icon: 'gente', rough: true, width: 5 }
],
events: [{ year: 1130, at: [103.87, 13.41], text: 'Angkor Wat, para Visnú', kind: 'lugar', until: 1330, pulse: 15 }],
key: [['line', NARANJA, 'rutas del comercio'], ['area', HINDU, 'reinos con dioses hindúes'], ['line', ROJO, 'huida a Bali']],
sure: 'No hubo conquista india: los reyes del sudeste adoptaron los dioses porque les daban prestigio. Las rutas son generales. El paso de los nobles de Majapahit a Bali es la tradición balinesa; hubo contactos anteriores.',
sources: ['Greater India', 'Angkor Wat', 'Prambanan', 'Champa', 'Balinese Hinduism', 'Majapahit'],
beats: [
{ from: 340, to: 900, seconds: 13, box: [76, -12, 120, 24], text: 'Los barcos llevan telas y vuelven con especias. A bordo van también brahmanes que saben coronar reyes. En Camboya, Vietnam y Java se levantan templos con el monte Meru, la montaña de los dioses, hecho de piedra.' },
{ from: 910, to: 1560, seconds: 14, text: 'Angkor Wat, el mayor edificio religioso del mundo, se hizo para Visnú y luego pasó a Buda. Java se hace musulmana, pero sigue contando el Ramayana con sombras. Solo Bali sigue siendo hindú.' }
] },
{ short: 'Los sijes', title: 'Un libro por maestro', towns: ['nankana', 'amritsar', 'lahore', 'anandpur', 'delhi', 'patna', 'benares', 'mathura', 'puri'],
polities: { 'Mughal Empire': ['Imperio mogol', ISLAM, []], 'Sikh Confederacy': ['Confederación sij', SIJ, []], 'Sikh Empire': ['Imperio sij', SIJ, []], 'Maratha Empire': ['Marathas', HINDU, []], 'British East India Company': ['Compañía británica', BRIT, []], 'British Raj': ['Raj británico', BRIT, []], 'Durrani Empire': ['Afganos', '#7d8b99', []], 'Lodi Dynasty': ['Sultanato de Delhi', ISLAM, []], 'Sikhs': ['Sijes', SIJ, []] },
moves: [
{ path: [[74, 31.4, 1500], [77.2, 28.6, 1502], [83, 25.3, 1505], [88, 24, 1507], [86, 20, 1509]], label: 'viajes de Nanak', color: '#a33a12', icon: 'gente', width: 5, rough: true, until: 1575 }
],
events: [{ year: 1604, at: [74.88, 31.62], text: 'el libro sagrado, 1604', kind: 'lugar', until: 1674, pulse: 10 }, { year: 1675, at: [77.21, 28.61], text: 'ejecutan al noveno gurú, 1675', kind: 'batalla', until: 1735, pulse: 8 }, { year: 1699, at: [76.5, 31.23], text: 'nace la Jalsa, 1699', kind: 'lugar', until: 1790, pulse: 8 }],
key: [['area', SIJ, 'Estados sijes'], ['area', ISLAM, 'Imperio mogol'], ['line', '#a33a12', 'viajes de Gurú Nanak']],
sure: 'Las fechas de los gurús y del Imperio sij están documentadas. Los viajes de Nanak se conocen por relatos devotos posteriores; aquí solo se dibuja la parte más aceptada.',
sources: ['Sikhism', 'Guru Nanak', 'Guru Granth Sahib', 'Guru Tegh Bahadur', 'Khalsa', 'Ranjit Singh', 'Golden Temple'],
beats: [
{ from: 1495, to: 1670, seconds: 14, box: [68, 19, 91, 36], text: 'Nanak sale del río y dice: no hay hindú ni musulmán. Predica un solo Dios, trabajo honrado y comida compartida. En la cocina de cada templo sij todos se sientan en el suelo, el rey al lado del barrendero.' },
{ from: 1674, to: 1849, seconds: 14, text: 'Los mogoles matan a dos de sus gurús y el décimo los convierte en hermandad armada: pelo sin cortar, turbante y espada. Dice también que no habrá más gurús humanos. Desde entonces el maestro es el libro.' }
] },
{ short: 'Al mundo', title: 'De los barcos de peones al yoga', world: true, towns: ['calcuta', 'bombay', 'delhi', 'mauricio', 'trinidad', 'fiyi', 'durban', 'londres', 'toronto', 'chicago', 'ny', 'dubai', 'kl', 'ayodhya'],
polities: { 'British Raj': ['Raj británico', BRIT, []], 'Republic of India': ['India', HINDU, []], 'Kingdom of Nepal': ['Nepal', NARANJA, []], 'Nepal': ['Nepal', NARANJA, []] },
moves: [
{ path: [[88.3, 22, 1835], [80, -2, 1837], [58, -20, 1839]], label: 'peones a las plantaciones', color: NARANJA, icon: 'barco', width: 5, until: 1925 },
{ path: [[88, 21.5, 1845], [60, -25, 1850], [18, -37, 1855], [-25, -10, 1858], [-60, 10.5, 1861]], label: 'al Caribe', color: NARANJA, icon: 'barco', width: 5, until: 1925 },
{ path: [[88.5, 21.5, 1879], [110, -12, 1881], [150, -40, 1883], [178, -18.5, 1885]], label: 'a Fiyi', color: NARANJA, icon: 'barco', width: 5, until: 1925 },
{ path: [[72.8, 19, 1893], [105, 5, 1893.3], [140, 36, 1893.5], [190, 45, 1893.7], [237, 49, 1893.8]], label: 'Vivekananda, a Chicago', color: MORADO, icon: 'barco', width: 4, until: 1945 },
{ path: [[77, 29, 1955], [40, 45, 1962], [0, 51.5, 1970]], label: 'sijes e hindúes', color: '#a33a12', icon: 'gente', width: 5, until: 2024 },
{ path: [[77, 28, 1966], [20, 58, 1972], [-50, 55, 1978], [-79, 43.8, 1984]], label: '', color: '#a33a12', icon: 'gente', width: 5 }
],
events: [{ year: 1947.6, at: [74.2, 31.5], text: 'partición, 1947', kind: 'batalla', until: 1975, pulse: 5 }, { year: 1984.5, at: [74.88, 31.62], text: 'asalto al Templo Dorado, 1984', kind: 'batalla', until: 2005, pulse: 4 }],
key: [['line', NARANJA, 'trabajadores contratados, 1834-1917'], ['line', MORADO, 'Vivekananda, 1893'], ['line', '#a33a12', 'emigración moderna']],
sure: 'Las migraciones están en los registros. Más de un millón de indios salieron con contratos de cinco años hacia colonias de todo el mundo. Hoy hay unos 1.200 millones de hindúes, el 95 % en la India, y unos 25 o 30 millones de sijes.',
sources: ['Indian indenture system', 'Swami Vivekananda', 'Hinduism by country', 'Operation Blue Star', 'Ram Mandir', 'Hindutva', 'Yoga'],
beats: [
{ from: 1832, to: 1920, seconds: 14, box: [-100, -48, 200, 60], text: 'Abolida la esclavitud, los ingleses llenan de indios las plantaciones de azúcar. Firman con el pulgar contratos que no saben leer. Por eso hay templos a Hánuman en Trinidad, Mauricio y Fiyi.' },
{ from: 1930, to: 2024, seconds: 15, box: [-110, -40, 130, 62], text: 'La India independiente nace laica, con una Constitución que prohíbe la intocabilidad. Desde los años ochenta crece un nacionalismo que quiere una nación hindú. En 2024 se inauguró en Ayodhya un templo a Rama donde había una mezquita, derribada en 1992 por una multitud.' }
] }
] };
})();
