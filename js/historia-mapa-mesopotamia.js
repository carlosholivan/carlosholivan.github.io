/* Mesopotamia, the Levant and Egypt. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#2f7d4a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var EGIPTO = '#d0a12a', MESO = '#b5532f', ASIRIA = '#8a3a5c', HATTI = '#4f7a4a', PERSIA = '#5b62a8';
var CRECIENTE = [28, 28, 52, 40.5], TODO = [25, 21, 58, 41], NILO = [24, 18.5, 40, 33];

(window.RELATOS = window.RELATOS || {}).mesopotamia = {
title: 'Mesopotamia y Egipto', maps: ['oriente'], rivers: ['Tigris', 'Euphrates', 'Nile', 'Al Furat', 'Firat', 'Dicle', 'Jordan', 'Karun', 'White Nile', 'Blue Nile', 'Shatt al Arab', 'Halys', 'Kizilirmak'],
lead: 'Aquí se inventaron cosas que usas a diario: el pan, la ciudad, la escritura, el alfabeto. Siete mapas de cómo pasó y por dónde se extendió.',
towns: [
[38.92, 37.22, [[-9500, 'Göbekli Tepe', 2], [-8000, '', 0]], 'gobekli'], [35.44, 31.87, [[-9000, 'Jericó', 2], [-1200, '', 0]], 'jerico'], [32.83, 37.67, [[-7400, 'Çatalhöyük', 3], [-5900, '', 0]], 'catal'], [44.95, 35.55, [[-7000, 'Jarmo', 1], [-5000, '', 0]], 'jarmo'], [30.6, 29.5, [[-5200, 'El Fayum', 1], [-4000, '', 0]], 'fayum'],
[45.64, 31.32, [[-4000, 'Uruk', 3], [-3300, 'Uruk', 5], [-2300, 'Uruk', 3], [-600, 'Uruk', 2], [200, '', 0]], 'uruk'], [46.1, 30.96, [[-3800, 'Ur', 2], [-2600, 'Ur', 4], [-1900, 'Ur', 3], [-450, '', 0]], 'ur'], [38.05, 36.1, [[-3500, 'Habuba Kabira', 2], [-3100, '', 0]], 'habuba'],
[48.25, 32.19, [[-4000, 'Susa', 3], [-640, 'Susa', 2], [-520, 'Susa', 4], [-300, 'Susa', 2]], 'susa'], [35.65, 34.12, [[-3000, 'Biblos', 3], [-300, 'Biblos', 1]], 'biblos'], [44.42, 32.54, [[-1900, 'Babilonia', 4], [-1770, 'Babilonia', 5], [-1500, 'Babilonia', 4], [-600, 'Babilonia', 5], [-280, 'Babilonia', 2], [100, '', 0]], 'babilonia'],
[43.26, 35.46, [[-2300, 'Asur', 3], [-614, '', 0]], 'asur'], [43.15, 36.36, [[-1800, 'Nínive', 2], [-704, 'Nínive', 5], [-612, '', 0]], 'ninive'], [45.23, 32.13, [[-2500, 'Nippur', 3], [-600, 'Nippur', 2], [800, '', 0]], 'nippur'],
[31.25, 29.85, [[-3100, 'Menfis', 4], [-1500, 'Menfis', 5], [-300, 'Menfis', 4], [641, '', 0]], 'menfis'], [32.6, 25.7, [[-2100, 'Tebas', 4], [-1400, 'Tebas', 5], [-660, 'Tebas', 3], [-80, 'Tebas', 1]], 'tebas'], [31.82, 30.79, [[-1780, 'Avaris', 3], [-1530, '', 0], [-1280, 'Pi-Ramsés', 4], [-1060, '', 0]], 'avaris'], [30.9, 27.65, [[-1345, 'Amarna', 4], [-1330, '', 0]], 'amarna'],
[34.62, 40.02, [[-1650, 'Hattusa', 4], [-1180, '', 0]], 'hattusa'], [35.78, 35.6, [[-1800, 'Ugarit', 3], [-1180, '', 0]], 'ugarit'], [22.76, 37.73, [[-1600, 'Micenas', 3], [-1180, '', 0]], 'micenas'], [25.16, 35.3, [[-1900, 'Cnosos', 3], [-1300, '', 0]], 'cnosos'], [26.24, 39.96, [[-1700, 'Troya', 2], [-1150, '', 0]], 'troya'],
[35.2, 33.27, [[-1500, 'Tiro', 2], [-900, 'Tiro', 4], [-332, 'Tiro', 2]], 'tiro'], [35.23, 31.78, [[-1000, 'Jerusalén', 3], [-586, 'Jerusalén', 1], [-515, 'Jerusalén', 3]], 'jerusalen'], [35.19, 32.28, [[-870, 'Samaria', 3], [-721, 'Samaria', 1], [400, '', 0]], 'samaria'], [36.3, 33.51, [[-1000, 'Damasco', 3], [661, 'Damasco', 4]], 'damasco'],
[23.72, 37.98, [[-800, 'Atenas', 3]], 'atenas'], [31.83, 18.53, [[-1450, 'Napata', 2], [-750, 'Napata', 3], [-590, 'Napata', 2]], 'napata'], [33.75, 16.94, [[-590, 'Meroe', 3], [350, '', 0]], 'meroe'], [29.9, 31.2, [[-331, 'Alejandría', 5], [800, 'Alejandría', 3]], 'alejandria'], [31.25, 30.05, [[641, 'Fustat', 3], [969, 'El Cairo', 5]], 'cairo'], [44.38, 33.33, [[762, 'Bagdad', 5]], 'bagdad'], [32.9, 24.09, [[-2500, 'Elefantina', 1], [600, 'Asuán', 2]], 'elefantina']
],
fields: { lenguas: {
span: 90, box: [24.5, 18.5, 57, 42], reach: 4.8, fade: 2.5,
kinds: {
egi: ['egipcio', '#d0a12a', [[30.4, 27.6]]], cop: ['copto\n(egipcio)', '#e0bb55', [[30.4, 27.6]]], sum: ['sumerio', '#8a4a8a', [[45.9, 30.6]]], aca: ['acadio', '#b5532f', [[43.6, 34.2]]], can: ['lenguas\ncananeas', '#4c80bd', [[35.6, 32.3]]],
ara: ['árabe', '#2f8f6b', [[39.5, 28.5], [30.4, 27.6], [42.5, 32]]], arm: ['arameo', '#5a8f4a', [[38.7, 34.7], [43.6, 33.6]]], ana: ['hitita y otras\nlenguas anatolias', '#7a8a3a', [[33.5, 38.8]]], gri: ['griego', '#4a6fa5', [[32.5, 38.6]]], hur: ['hurrita', '#7d8b99', [[40.8, 37.3]]], ela: ['elamita', '#a07a55', [[49.5, 31.8]]], per: ['persa', '#5b62a8', [[50, 33]]], tur: ['turco', '#c0603a', [[33.5, 39]]], kur: ['kurdo', '#a58a2a', [[43.6, 37.4]]], pro: ['lenguas de\nArabia', '#9aa88a', [[41, 27.5]]], arc: ['armenio', '#8f6fae', [[41.8, 39.5]]]
},
places: [
[31.2, 31, [[-3000, 'egi'], [250, 'cop'], [1000, 'ara']]], [31.2, 29.9, [[-3000, 'egi'], [250, 'cop'], [950, 'ara']]], [30.8, 28.1, [[-3000, 'egi'], [250, 'cop'], [1080, 'ara']]], [31.7, 26.6, [[-3000, 'egi'], [250, 'cop'], [1180, 'ara']]], [32.6, 25.7, [[-3000, 'egi'], [250, 'cop'], [1250, 'ara']]], [32.9, 24.1, [[-3000, 'egi'], [250, 'cop'], [1150, 'ara']]],
[45.8, 31.1, [[-3000, 'sum'], [-1950, 'aca'], [-600, 'arm'], [800, 'ara']]], [45.2, 32.1, [[-3000, 'sum'], [-2150, 'aca'], [-630, 'arm'], [780, 'ara']]], [44.4, 32.9, [[-3000, 'aca'], [-680, 'arm'], [750, 'ara']]], [43.3, 35.3, [[-3000, 'aca'], [-720, 'arm'], [950, 'ara']]], [41, 34.4, [[-3000, 'aca'], [-1050, 'arm'], [750, 'ara']]],
[42.8, 36.6, [[-3000, 'hur'], [-1350, 'aca'], [-750, 'arm'], [1100, 'ara']]], [39.5, 37.1, [[-3000, 'hur'], [-1050, 'arm'], [1200, 'kur']]], [43.5, 37.6, [[-3000, 'hur'], [-600, 'arm'], [1000, 'kur']]],
[37.1, 36, [[-3000, 'can'], [-1000, 'arm'], [900, 'ara']]], [36.6, 34.2, [[-3000, 'can'], [-950, 'arm'], [850, 'ara']]], [35.5, 33.6, [[-3000, 'can'], [-150, 'arm'], [850, 'ara']]], [35.2, 32, [[-3000, 'can'], [-150, 'arm'], [820, 'ara']]], [34.8, 31, [[-3000, 'can'], [-300, 'arm'], [700, 'ara']]], [36.3, 31.5, [[-3000, 'can'], [-300, 'arm'], [600, 'ara']]],
[34.6, 39.9, [[-3000, 'ana'], [-100, 'gri'], [1250, 'tur']]], [32, 38.4, [[-3000, 'ana'], [-100, 'gri'], [1280, 'tur']]], [29, 38.2, [[-3000, 'ana'], [-250, 'gri'], [1380, 'tur']]], [35.4, 37.2, [[-3000, 'ana'], [-100, 'gri'], [1400, 'tur']]], [41.5, 39.6, [[-3000, 'hur'], [-500, 'arc'], [1500, 'tur']]],
[48.8, 32, [[-3000, 'ela'], [-250, 'per']]], [53.5, 34, [[-3000, 'ela'], [-900, 'per']]], [54, 30.5, [[-3000, 'ela'], [-650, 'per']]], [43.5, 25.2, [[-3000, 'pro'], [200, 'ara']]], [47, 28, [[-3000, 'pro'], [200, 'ara']]], [43, 22, [[-3000, 'pro'], [300, 'ara']]], [35, 30, [[-3000, 'can'], [-100, 'ara']]], [51, 31, [[-3000, 'ela'], [-650, 'per']]], [47.5, 34.6, [[-3000, 'hur'], [-900, 'per'], [900, 'kur']]], [50.5, 35, [[-3000, 'ela'], [-900, 'per']]],
[38.5, 28, [[-3000, 'pro'], [200, 'ara']]], [43, 28, [[-3000, 'pro'], [100, 'ara']]], [46.5, 25, [[-3000, 'pro'], [300, 'ara']]], [40, 31, [[-3000, 'pro'], [0, 'ara']]], [40, 23, [[-3000, 'pro'], [300, 'ara']]]
] } },
scenes: [
{ short: 'El primer pan', title: 'Los primeros campesinos', towns: ['gobekli', 'jerico', 'catal', 'jarmo', 'fayum'],
areas: [{ label: 'agricultura', color: '#c79a1e', names: [[37.2, 34.4], [44, 34.6, -7000]], grow: 700, at: [[35.5, 32, 150, -9300], [36.4, 34, 150, -9000], [38.3, 36.8, 190, -9000], [40.6, 37.7, 170, -8800], [43.5, 36.6, 170, -8300], [45.8, 34.6, 190, -8000], [48, 32.8, 170, -7600], [33.1, 35, 100, -8300], [33.5, 37.8, 200, -8000], [30.5, 38, 200, -7000], [28, 38.8, 170, -6700], [23.5, 38.6, 200, -6500], [25, 35.2, 130, -6800], [44.6, 32.6, 190, -6000], [46.6, 31, 150, -5600], [31.2, 30.6, 160, -5000], [31, 28, 130, -4700], [32.3, 26, 120, -4400], [52, 34, 220, -6500], [58, 37.5, 220, -6000], [49, 40.5, 200, -6000]] }],
moves: [{ path: [[31, 38.4, -6900], [27.2, 38.4, -6650], [23.4, 39.2, -6450]], label: 'hacia Europa', color: OCRE, icon: 'gente', rough: true }, { path: [[34.7, 31.5, -5500], [32.8, 31, -5250], [31, 29.6, -5000]], label: 'hacia Egipto', color: OCRE, icon: 'gente', rough: true }],
key: [['area', '#c79a1e', 'zona con campos y rebaños'], ['flow', OCRE, 'extensión, sin camino conocido'], ['town', '', 'lugar excavado']],
sure: 'Los yacimientos y sus fechas son de excavaciones. Las manchas unen lugares donde han aparecido semillas y ganado domésticos: son una reconstrucción mía, y el borde no es una frontera.',
sources: ['Fertile Crescent', 'Neolithic Revolution', 'Göbekli Tepe', 'Çatalhöyük'],
beats: [
{ from: -9500, to: -8000, seconds: 11, box: CRECIENTE, text: 'En las colinas donde el trigo y la cebada crecían solos, la gente empezó a sembrarlos. También domesticó cabras, ovejas, vacas y cerdos.' },
{ from: -8000, to: -6200, seconds: 11, box: [22.5, 27, 56, 41.5], text: 'Con grano guardado se podía vivir siempre en el mismo sitio. Nacen pueblos de miles de personas, y también la propiedad, las vallas y las enfermedades del ganado.' },
{ from: -6200, to: -4400, seconds: 10, text: 'Los campesinos emigran con sus semillas. Llegan a Grecia, y de allí a toda Europa. Más tarde los cultivos llegan al Nilo.' }
] },

{ short: 'La ciudad y la escritura', title: 'La primera ciudad necesitaba apuntar cosas', towns: ['uruk', 'ur', 'habuba', 'susa', 'biblos', 'menfis', 'elefantina', 'nippur'],
polities: { 'Sumerian City-States': ['Ciudades sumerias', MESO, []], 'Elam': '#a07a55', 'Early Dynastic Period of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Old Kingdom of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]] },
moves: [
{ path: [[45.6, 31.4, -3600], [43.9, 33.3, -3560], [41, 34.5, -3520], [38.1, 36, -3470]], label: 'colonos de Uruk', color: ROJO, icon: 'gente', until: -3050 },
{ path: [[65, 34.6, -3400], [59, 35.6, -3350], [52, 35.5, -3300], [48.3, 32.4, -3250], [45.8, 31.4, -3200]], label: 'lapislázuli de Afganistán', color: AZUL, icon: 'plata', flow: true, rough: true },
{ path: [[57, 23.8, -2900], [56.2, 25.9, -2880], [52, 27.2, -2840], [49.3, 29.4, -2800], [46.4, 30.8, -2760]], label: 'cobre de Omán', color: '#a5521f', icon: 'barco', flow: true, rough: true },
{ path: [[35.6, 34.1, -2650], [34.4, 32.5, -2640], [32.5, 31.5, -2630], [31.3, 30, -2610]], label: 'cedro del Líbano', color: VERDE, icon: 'barco', flow: true, rough: true }
],
events: [{ year: -3320, at: [45.64, 31.32], text: 'primera escritura, hacia 3300 a. C.', kind: 'lugar', until: -2950, pulse: 60 }, { year: -3100, at: [31.25, 29.85], text: 'un solo rey en el Nilo, hacia 3100 a. C.', kind: 'lugar', until: -2750, pulse: 60 }, { year: -2560, at: [31.13, 29.98], text: 'Gran Pirámide, hacia 2560 a. C.', kind: 'lugar', pulse: 50 }],
key: [['area', MESO, 'ciudades sumerias'], ['area', EGIPTO, 'Egipto'], ['flow', AZUL, 'ruta de comercio (aproximada)'], ['line', ROJO, 'colonos']],
sure: 'De los materiales se sabe de qué región vienen por su composición; el camino exacto es una suposición. Las fechas de esta época tienen un margen de cien años o más. Las áreas de color salen de un atlas de datos y son esquemáticas.',
sources: ['Uruk period', 'Uruk', 'Cuneiform', 'History of ancient Egypt', 'Great Pyramid of Giza'],
beats: [
{ from: -3700, to: -3150, seconds: 13, box: [33, 27.5, 60, 39], text: 'Uruk llega a tener decenas de miles de vecinos. Con tanto grano entrando y saliendo del templo, alguien empieza a marcar cuentas en barro: es la escritura.' },
{ from: -3150, to: -2700, seconds: 11, box: [26, 21.5, 60, 38], text: 'El sur no tiene piedra, metal ni madera, y los trae de muy lejos. En el Nilo, un solo rey gobierna desde el delta hasta la primera catarata.' },
{ from: -2700, to: -2450, seconds: 10, box: [25, 22, 50, 36.5], text: 'Los faraones usan el grano que sobra para pagar a miles de obreros. En una vida humana pasan de las tumbas de adobe a las pirámides.' }
] },

{ short: 'Reyes y leyes', title: 'Los primeros imperios', towns: ['uruk', 'ur', 'susa', 'biblos', 'menfis', 'tebas', 'babilonia', 'asur', 'nippur', 'avaris', 'hattusa', 'ugarit'],
polities: { 'Sumerian City-States': ['Ciudades sumerias', MESO, []], 'Akkadian Empire': ['Imperio acadio', '#c0703a', []], 'Gutian Dynasty': '#7d8b99', 'Elam': '#a07a55', 'Old Kingdom of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Upper Egypt': EGIPTO, 'Lower Egypt': '#e0bb55', 'Middle Kingdom of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Babylonia': MESO, 'Assyria': ASIRIA, 'Hyksos': ['Hicsos', '#4c80bd', []], 'Fifteenth Dynasty of Egypt': ['Hicsos', '#4c80bd', []], 'Seventeenth Dynasty of Egypt': ['Reyes de Tebas', EGIPTO, []], 'Sixteenth Dynasty of Egypt': ['Reyes de Tebas', EGIPTO, []], 'Hittites': HATTI, 'New Kingdom of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'First Sealand Dynasty': '#a07a55' },
moves: [
{ path: [[44.2, 33.1, -2320], [45.6, 31.5, -2310], [44, 33.6, -2300], [40.9, 34.6, -2285], [37.5, 36, -2270]], label: 'Sargón de Acad', color: ROJO, icon: 'ejercito', until: -2180 },
{ path: [[43.3, 35.5, -1930], [41, 37, -1920], [38, 37.6, -1910], [35.6, 38.9, -1895]], label: 'mercaderes asirios', color: MORADO, icon: 'plata', flow: true, until: -1760 },
{ path: [[35.2, 32.2, -1800], [34, 31.2, -1760], [31.9, 30.8, -1700]], label: 'gente de Canaán', color: AZUL, icon: 'gente', rough: true, until: -1580 },
{ path: [[32.6, 25.8, -1555], [31, 28.5, -1545], [31.8, 30.7, -1535], [34.3, 31.4, -1525]], label: 'Ahmose', color: OCRE, icon: 'ejercito' }
],
events: [{ year: -1754, at: [44.42, 32.54], text: 'leyes de Hammurabi, hacia 1750 a. C.', kind: 'lugar', until: -1610, pulse: 30 }, { year: -1595, at: [44.42, 32.54], text: 'los hititas la saquean, hacia 1595 a. C.', kind: 'batalla', pulse: 15 }],
key: [['area', MESO, 'Babilonia'], ['area', EGIPTO, 'Egipto'], ['area', '#4c80bd', 'hicsos'], ['line', ROJO, 'conquista'], ['flow', MORADO, 'comercio o migración']],
sure: 'Las fechas anteriores a 1500 a. C. dependen de qué cronología se use y pueden moverse medio siglo o más. Los datos de fronteras traen un mapa por siglo, y por eso los cambios se ven a saltos. Cómo llegaron los hicsos se discute: hoy pesa más la inmigración lenta que la invasión.',
sources: ['Akkadian Empire', 'Code of Hammurabi', 'Hyksos', 'Kültepe', 'History of ancient Egypt'],
beats: [
{ from: -2340, to: -2150, seconds: 11, box: [33, 27.5, 55, 39.5], text: 'Sargón une por la fuerza ciudades que hablaban sumerio y acadio. Inventa algo que se repetirá siempre: un rey de muchos pueblos.' },
{ from: -1950, to: -1700, seconds: 12, box: [30, 27, 52, 41], text: 'Los mercaderes asirios llevan estaño y telas a Anatolia en burro, con contratos en barro. Babilonia graba sus leyes en piedra, para que nadie diga que no las conocía.' },
{ from: -1700, to: -1520, seconds: 12, box: [25, 22, 48, 41], text: 'Reyes venidos de Canaán gobiernan el delta y traen el caballo y el carro. Cuando Tebas los echa, Egipto ya es una potencia militar.' }
] },

{ short: 'El mundo del bronce', title: 'La primera red internacional, y su caída', towns: ['menfis', 'tebas', 'avaris', 'amarna', 'babilonia', 'asur', 'hattusa', 'ugarit', 'micenas', 'cnosos', 'troya', 'biblos', 'napata', 'susa'],
polities: { 'New Kingdom of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Hittites': HATTI, 'Mitanni': '#7d8b99', 'Babylonia': MESO, 'Assyria': ASIRIA, 'Elam': '#a07a55', 'Neo-Hittite states': '#7f9a6a', 'Phoenicia': '#4c80bd', 'Philistia': ['Filisteos', '#b0305c', []], 'Twenty-first Dynasty of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]] },
moves: [
{ path: [[34, 35, -1420], [32, 36, -1400], [28.5, 36.2, -1380], [25.2, 35.6, -1360], [23, 37.3, -1340]], label: 'cobre de Chipre', color: '#a5521f', icon: 'barco', flow: true, until: -1200 },
{ path: [[32.6, 25.5, -1430], [31.2, 29.9, -1410], [34.4, 31.6, -1395], [35.6, 33.8, -1385], [40, 35.3, -1365], [44.3, 32.7, -1345]], label: 'oro de Nubia', color: '#b08400', icon: 'plata', flow: true, rough: true, until: -1200 },
{ path: [[31.9, 30.8, -1274.6], [34.5, 31.6, -1274.5], [35.8, 33.5, -1274.4], [36.5, 34.5, -1274.35]], label: 'Ramsés II', color: OCRE, icon: 'ejercito', until: -1235 },
{ path: [[34.6, 40, -1274.8], [35.8, 37.9, -1274.6], [37, 36, -1274.4], [36.6, 34.7, -1274.35]], label: 'Muwatalli', color: '#2f5a2a', icon: 'ejercito', until: -1235 },
{ path: [[24, 37, -1205], [27.5, 36.2, -1195], [32, 35.6, -1188], [35.5, 35.5, -1183], [35, 33, -1179], [32.8, 31.4, -1175]], label: 'Pueblos del Mar', color: MORADO, icon: 'barco', width: 5, rough: true, until: -1100 }
],
events: [{ year: -1274.35, at: [36.55, 34.56], text: 'Qadesh, 1274 a. C.', kind: 'batalla', until: -1235, pulse: 5 }, { year: -1190, at: [34.62, 40.02], text: 'Hattusa, abandonada y quemada', kind: 'batalla', until: -1080, pulse: 10 }, { year: -1185, at: [35.78, 35.6], text: 'Ugarit, destruida', kind: 'batalla', until: -1080, pulse: 10 }, { year: -1190, at: [22.76, 37.73], text: 'palacios de Micenas', kind: 'batalla', until: -1080, pulse: 10 }, { year: -1175, at: [32.4, 31.3], text: 'Ramsés III los frena', kind: 'batalla', until: -1080, pulse: 10 }],
key: [['area', EGIPTO, 'Egipto'], ['area', HATTI, 'hititas'], ['flow', '#a5521f', 'comercio'], ['flow', MORADO, 'ruta supuesta de los Pueblos del Mar'], ['battle', '', 'batalla o destrucción']],
sure: 'Qadesh y su tratado de paz de 1258 a. C. se conocen por textos de los dos bandos. De los Pueblos del Mar no se sabe con seguridad de dónde venían ni por dónde fueron. Las causas del hundimiento se discuten: sequía, guerras, terremotos y comercio roto, seguramente a la vez.',
sources: ['Late Bronze Age collapse', 'Battle of Kadesh', 'Amarna letters', 'Sea Peoples', 'Ugarit'],
beats: [
{ from: -1440, to: -1290, seconds: 12, box: [21.9, 22.5, 48, 41.5], text: 'Para hacer bronce hace falta cobre y estaño, que casi nunca están juntos. Los grandes reyes comercian, se casan entre ellos y se escriben cartas llamándose «hermano».' },
{ from: -1276, to: -1256, seconds: 10, box: [27, 28, 44, 41], text: 'Egipto y los hititas chocan en Qadesh con miles de carros. Nadie gana. Dieciséis años después firman uno de los primeros tratados de paz que se conservan.' },
{ from: -1210, to: -1120, seconds: 13, box: [21.9, 26, 46, 42], text: 'En unas décadas todo cae: palacios quemados, hititas desaparecidos, Egipto encogido. Se pierde hasta la escritura en Grecia. De las ruinas salen pueblos nuevos.' }
] },

{ short: 'El alfabeto', title: 'Veintidós letras que conquistan el mundo', towns: ['biblos', 'tiro', 'ugarit', 'jerusalen', 'damasco', 'atenas', 'menfis', 'tebas', 'babilonia', 'ninive', 'susa'],
areas: [
{ label: 'primeras letras', color: '#a07a55', names: [[33.7, 28.4, -1850, -1200]], grow: 100, at: [[33.5, 29, 110, -1900, -1200], [32.4, 25.9, 80, -1900, -1200]] },
{ label: 'fenicio', color: '#4c80bd', names: [[33.9, 34.7, -1080, -500]], grow: 90, at: [[35, 32, 130, -1500], [35.4, 33.5, 120, -1150], [35.8, 34.8, 100, -1050], [33.2, 35, 90, -900]] },
{ label: 'griego', color: '#6d3f94', names: [[26.6, 38.7, -760]], grow: 90, at: [[24, 38, 220, -800], [27, 38, 180, -780], [25, 35.3, 130, -780], [23, 40.5, 160, -650], [30, 37, 180, -600]] },
{ label: 'arameo', color: '#5a8f4a', names: [[39.4, 35.4, -850], [45, 32.8, -620]], grow: 110, at: [[37, 34.5, 200, -950], [38.5, 36.3, 220, -880], [42.5, 36, 230, -780], [44, 33, 240, -700], [47.5, 32, 220, -620], [51, 32, 330, -520], [57, 34, 380, -500], [31.2, 29.8, 160, -520], [32.5, 26, 150, -500], [34, 38.6, 250, -520], [62, 34, 320, -480]] },
{ label: 'sudarábigo', color: '#b5651d', names: [[44.5, 16.6, -900]], grow: 120, at: [[45, 15.5, 300, -950], [41, 19, 200, -700], [38, 26, 200, -500]] }
],
moves: [
{ path: [[33.4, 29.1, -1750], [34.3, 30.6, -1600], [35, 32, -1450], [35.5, 33.9, -1100]], label: '', color: '#7a5a3a', icon: 'gente', rough: true, until: -900 },
{ path: [[35.2, 33.3, -850], [32.5, 35.8, -835], [28.5, 36.2, -820], [25.3, 36.8, -808], [23.8, 37.9, -800]], label: 'mercaderes fenicios', color: AZUL, icon: 'barco', rough: true, until: -600 }
],
events: [{ year: -1850, at: [33.46, 29.04], text: 'mina de Serabit el-Jadim', kind: 'lugar', until: -1350, pulse: 60 }, { year: -1050, at: [35.65, 34.12], text: 'alfabeto fenicio de 22 letras', kind: 'lugar', until: -880, pulse: 40 }, { year: -800, at: [23.72, 37.98], text: 'los griegos añaden vocales', kind: 'lugar', until: -640, pulse: 40 }],
names: [],
key: [['area', '#4c80bd', 'dónde se usa cada alfabeto'], ['flow', AZUL, 'por dónde pudo viajar'], ['town', '', 'ciudad']],
sure: 'Las inscripciones más antiguas están en minas del Sinaí y en un camino del desierto junto a Tebas; su fecha se discute entre 1900 y 1550 a. C. Las zonas unen lugares con textos conocidos y son aproximadas.',
sources: ['Proto-Sinaitic script', 'Phoenician alphabet', 'Greek alphabet', 'Aramaic alphabet', 'Ancient South Arabian script'],
beats: [
{ from: -1950, to: -1400, seconds: 12, box: [26, 23, 43, 37.5], text: 'La escritura egipcia tenía cientos de signos y se tardaba años en aprenderla. Trabajadores de Canaán toman unos pocos dibujos y les dan un sonido a cada uno. La cabeza de buey, «alef», acabará siendo nuestra A.' },
{ from: -1150, to: -750, seconds: 12, box: [21.9, 28, 44, 41.5], text: 'Los fenicios la dejan en 22 letras y la llevan en sus barcos. Los griegos la copian y le añaden vocales. De ahí salen el alfabeto latino y el cirílico.' },
{ from: -750, to: -430, seconds: 12, box: [22, 13, 62, 42], text: 'La rama aramea va hacia el este con los imperios asirio y persa. De ella vienen las letras hebreas y árabes. Escribir deja de ser cosa de unos pocos escribas.' }
] },

{ short: 'Asiria y Babilonia', title: 'Imperios que mueven pueblos enteros', towns: ['ninive', 'asur', 'babilonia', 'samaria', 'jerusalen', 'tiro', 'damasco', 'menfis', 'tebas', 'susa', 'napata', 'nippur', 'meroe', 'ur'],
polities: { 'Neo-Assyrian Empire': ASIRIA, 'Assyrian Egypt': ASIRIA, 'Babylonia': MESO, 'Neo-Babylonian Empire': MESO, 'Kingdom of Israel': '#4c80bd', 'Kingdom of Kush': '#7a5a8a', 'Elam': '#a07a55', 'Kingdom of Urartu': ['Urartu', HATTI, []], 'Phoenicia': '#6f9ac8', 'Median Kingdom': ['Medos', '#7d8b99', []], 'Lydia': '#8a8a3a', 'Twenty-second Dynasty of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Twenty-third Dynasty of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Twenty-sixth Dynasty of Egypt': ['Egipto', EGIPTO, [[31, 27.5]]], 'Achaemenid Empire': ['Imperio persa', PERSIA, [[52, 32], [35, 38.5]]] },
moves: [
{ path: [[31.8, 18.6, -745], [32.7, 22.5, -738], [32.6, 25.6, -732], [31.2, 29.7, -727]], label: 'Piye, rey de Kush', color: '#5a3f72', icon: 'ejercito', until: -690 },
{ path: [[35.2, 32.3, -721], [37.3, 35.5, -719.5], [41, 37, -718.5], [43.2, 36.4, -717]], label: 'deportados de Samaria', color: AZUL, icon: 'gente', width: 4, flow: true, until: -640 },
{ path: [[43.2, 36.3, -675], [38, 36, -673.5], [35, 32, -672.5], [32.6, 31, -671.5], [31.3, 29.9, -671], [32.6, 25.8, -664]], label: 'ejército asirio', color: ROJO, icon: 'ejercito', width: 4, until: -630 },
{ path: [[44.4, 32.6, -614], [43.6, 34.5, -613], [43.2, 36.3, -612]], label: 'babilonios y medos', color: OCRE, icon: 'ejercito', until: -600 },
{ path: [[35.2, 31.8, -597], [36.8, 34.8, -596.5], [39.5, 35.6, -596], [42, 34, -595.5], [45.2, 32.2, -595]], label: 'deportados de Judá', color: AZUL, icon: 'gente', width: 4, flow: true, until: -540 },
{ path: [[52.8, 30.2, -541], [49, 32, -540], [44.5, 32.6, -539]], label: 'Ciro', color: '#3c4390', icon: 'ejercito', width: 4 },
{ path: [[44.6, 32.7, -537.5], [41.5, 34.6, -536.5], [38.5, 35.7, -535.5], [36.3, 33.6, -534.5], [35.3, 31.9, -533.5]], label: 'vuelven algunos', color: AZUL, icon: 'gente', flow: true }
],
events: [{ year: -722, at: [35.19, 32.28], text: 'cae, 722 a. C.', kind: 'batalla', until: -690, pulse: 5 }, { year: -663, at: [32.6, 25.7], text: 'saqueada por Asiria', kind: 'batalla', until: -630, pulse: 5 }, { year: -612, at: [43.15, 36.36], text: 'Nínive destruida, 612 a. C.', kind: 'batalla', until: -580, pulse: 5 }, { year: -587, at: [35.23, 31.78], text: 'templo destruido, 587 a. C.', kind: 'batalla', until: -545, pulse: 5 }],
key: [['area', ASIRIA, 'Asiria'], ['area', MESO, 'Babilonia'], ['area', PERSIA, 'Persia'], ['flow', AZUL, 'población deportada'], ['line', ROJO, 'ejército']],
sure: 'Las fechas de las guerras vienen de crónicas asirias, babilonias y de la Biblia, que coinciden en lo principal. Cuánta gente fue deportada se discute. Del regreso desde Babilonia, los historiadores creen que fue lento y de pocos.',
sources: ['Neo-Assyrian Empire', 'Resettlement policy of the Neo-Assyrian Empire', 'Babylonian captivity', 'Fall of Nineveh', 'Twenty-fifth Dynasty of Egypt'],
beats: [
{ from: -750, to: -700, seconds: 12, box: [27, 17.5, 50, 40], text: 'Asiria no solo conquista: traslada a los vencidos a la otra punta del imperio para que no se rebelen. Mientras, reyes de Kush, en el actual Sudán, gobiernan Egipto.' },
{ from: -680, to: -605, seconds: 12, box: [26, 22, 53, 40], text: 'Mezclar pueblos tiene un efecto que nadie buscaba: el arameo se convierte en la lengua común. Babilonios y medos se unen y borran Nínive del mapa.' },
{ from: -600, to: -524, seconds: 14, box: [28, 26, 56, 39.5], text: 'Babilonia destruye el templo de Jerusalén y se lleva a su élite. Sin templo ni reino, los judíos hacen de un libro su patria. Cuando Persia toma Babilonia, algunos vuelven.' }
] },

{ short: 'Lo que queda', title: 'Cuatro mil años de lenguas', field: 'lenguas', towns: ['menfis', 'tebas', 'alejandria', 'cairo', 'uruk', 'babilonia', 'bagdad', 'jerusalen', 'damasco', 'ninive', 'tiro', 'elefantina', 'hattusa'],
moves: [{ path: [[39.8, 24.5, 633], [38, 28.8, 634], [36.4, 32.5, 636], [34.4, 31.3, 639], [31.3, 30.1, 641]], label: 'conquista árabe', color: '#17573a', icon: 'ejercito', until: 720 }, { path: [[41, 27.5, 633], [44, 30.6, 635], [44.6, 32.8, 637], [43.2, 36.2, 641]], label: '', color: '#17573a', icon: 'ejercito', until: 720 }],
dots: [{ from: 1700, color: '#5b2a7a', at: [[36.55, 33.84, 'Maalula: aún se habla arameo'], [42.35, 37.33, 'Tur Abdín: arameo'], [31.26, 30.5, 'Iglesia copta: egipcio en la misa']] }],
key: [['area', '#5a8f4a', 'zona de una lengua; más pálida donde se mezclan'], ['line', '#17573a', 'conquista árabe'], ['dot', '#5b2a7a', 'donde sobrevive la lengua antigua']],
sure: 'Los límites y las fechas de cada lugar son una estimación mía a partir de cuándo dejan de aparecer textos en una lengua y cuándo se generaliza otra. En las ciudades se hablaban varias a la vez. El griego era lengua de gobierno en Egipto y Siria durante casi mil años, pero no la de los campesinos.',
sources: ['Coptic language', 'Aramaic', 'Akkadian language', 'Sumerian language', 'Arabic'],
beats: [
{ from: -2600, to: -1200, seconds: 11, box: [26.5, 22, 53, 40.5], text: 'El sumerio, la primera lengua escrita, deja de hablarse hacia el 2000 a. C. Los escribas la siguieron estudiando otros dos mil años, como nosotros el latín.' },
{ from: -1100, to: 300, seconds: 12, text: 'El arameo se come al acadio y al hebreo hablado. Es la lengua en que hablaba Jesús. En Egipto, la lengua de los faraones pasa a escribirse con letras griegas: es el copto.' },
{ from: 600, to: 1300, seconds: 12, text: 'Tras la conquista árabe, la gente cambia de lengua poco a poco. En Egipto tarda unos cuatro siglos, más de lo que tarda en cambiar el gobierno.' },
{ from: 1300, to: 2020, seconds: 11, text: 'Hoy casi toda la zona habla árabe, turco, kurdo o persa. Pero en unos pueblos de Siria aún se habla arameo, y en las iglesias de Egipto se reza en la lengua de las pirámides.' }
] }
] };
})();
