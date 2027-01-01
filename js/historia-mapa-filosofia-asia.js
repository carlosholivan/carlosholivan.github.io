/* The philosophies of India, China, Japan and Persia. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var HAN = '#c2452d', IND = '#e08a1e', JAP = '#d9748f', COR = '#6a8fbf';
var INDIA = [64, 5, 98, 37], CHINA = [98, 20, 126, 43], ASIA = [62, 2, 146, 48];
(window.RELATOS = window.RELATOS || {})['filosofia-asia'] = {
title: 'La filosofía en la India, China y Japón', maps: ['asia', 'india', 'china', 'japon'], rank: 2,
lead: 'Debates con jueces, paradojas de caballos blancos y una escuela de Kioto que dialogó con Heidegger. Cinco mapas.',
towns: [
[85.42, 26.6, [[-900, 'Mitila', 3], [500, '', 0]], 'mitila'], [83, 25.32, [[-800, 'Benarés', 4]], 'benares'], [85.14, 25.6, [[-450, 'Pataliputra', 4], [600, '', 0]], 'patali'], [85.44, 25.14, [[427, 'Nalanda', 4], [1200, '', 0]], 'nalanda'], [72.35, 34.15, [[-600, 'Taxila', 3], [500, '', 0]], 'taxila'], [81.63, 25.37, [[-600, 'Kausambi', 2], [500, '', 0]], 'kau'], [79.7, 12.83, [[300, 'Kanchipuram', 3]], 'kanchi'], [76.45, 10.15, [[700, 'Kalady', 2], [1000, '', 0]], 'kalady'], [80.35, 16.57, [[100, 'Nagarjunakonda', 2], [400, '', 0]], 'nagar'], [74.8, 34.08, [[250, 'Srinagar', 3]], 'srinagar'],
[116.99, 35.6, [[-700, 'Qufu', 2]], 'qufu'], [118.35, 36.8, [[-700, 'Linzi', 4], [-200, '', 0]], 'linzi'], [114.5, 36.6, [[-400, 'Handan', 3], [-200, '', 0]], 'handan'], [108.94, 34.34, [[-350, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [112.45, 34.62, [[-770, 'Luoyang', 4]], 'luoyang'], [115.1, 34.4, [[-500, 'reino de Song', 1], [-280, '', 0]], 'song'],
[118.03, 27.75, [[1160, 'Montes Wuyi', 2], [1500, '', 0]], 'wuyi'], [120.15, 30.27, [[1127, 'Hangzhou', 5], [1300, 'Hangzhou', 4]], 'hang'], [106.6, 26.9, [[1500, 'Longchang', 2], [1700, '', 0]], 'long'], [126.98, 37.57, [[1394, 'Seúl', 4]], 'seul'], [128.84, 36.73, [[1560, 'Dosan', 2], [1900, '', 0]], 'dosan'], [135.77, 35.01, [[794, 'Kioto', 5]], 'kioto'], [139.69, 35.69, [[1603, 'Edo', 5], [1868, 'Tokio', 5]], 'tokio'], [116.4, 39.9, [[1270, 'Pekín', 5]], 'pekin'], [88.36, 22.57, [[1690, 'Calcuta', 5]], 'calcuta'], [72.65, 23.03, [[1411, 'Ahmedabad', 3]], 'ahme'], [79.09, 21.15, [[1702, 'Nagpur', 3]], 'nagpur'], [136.2, 36.06, [[1244, 'Eihei-ji', 2]], 'eihei'], [113.26, 23.13, [[-200, 'Cantón', 4]], 'canton'], [121.47, 31.23, [[1843, 'Shanghái', 5]], 'shang']
],
scenes: [
{ short: 'Preguntar en la India', title: 'Una mujer que casi gana el debate', towns: ['mitila', 'benares', 'patali', 'taxila', 'kau'],
areas: [{ label: 'Upanishads', color: IND, grow: 120, names: [[78.5, 29.9, -720]], at: [[77.5, 28.5, 210, -800], [85, 26.2, 190, -750], [81.5, 26.2, 190, -700]] }, { label: 'budistas, jainas y materialistas', color: '#d9b310', grow: 80, names: [[84.5, 23, -490]], at: [[84.6, 25.2, 230, -530]] }],
events: [{ year: -700, at: [85.42, 26.6], text: 'Gargi interroga a Yajnavalkya', kind: 'lugar', until: -540, pulse: 25 }, { year: -300, at: [85.14, 25.6], text: 'Kautilya: cómo se gobierna', kind: 'lugar', pulse: 20 }],
key: [['area', IND, 'maestros de los Upanishads'], ['area', '#d9b310', 'escuelas que niegan los Vedas']],
sure: 'Las fechas de los Upanishads son aproximadas, entre los siglos VIII y V a. C. De los materialistas, los charvakas, solo quedan frases citadas por sus enemigos.',
sources: ['Upanishads', 'Gargi Vachaknavi', 'Yajnavalkya', 'Charvaka', 'Śramaṇa', 'Indian philosophy', 'Arthashastra'],
beats: [
{ from: -760, to: -540, seconds: 13, box: INDIA, text: 'En la corte de Mitila hay mil vacas de premio para el más sabio. Gargi pregunta: ¿sobre qué está tejida el agua? ¿Y el viento? ¿Y el cielo? Sube tanto que el maestro le dice que pare, que se le va a caer la cabeza.' },
{ from: -530, to: -250, seconds: 14, text: 'Los Upanishads dicen: lo más hondo de ti y lo más hondo del mundo son la misma cosa. Buda contesta que no encuentra ningún «yo» ahí dentro. Y los charvakas se ríen de los dos: no hay más vida que esta, come mantequilla aunque te endeudes.' }
] },
{ short: 'China discute', title: 'Un caballo blanco no es un caballo', towns: ['qufu', 'linzi', 'handan', 'changan', 'luoyang', 'song'],
polities: { 'Qin': ['Qin', '#5a5a66', []], 'Chu': ['Chu', '#8f9c4a', []], 'Qi': ['Qi', '#5b8fb0', []], 'Yan': ['Yan', '#8a6fb0', []], 'Zhao': ['Zhao', '#c9704a', []], 'Wei': ['Wei', '#7aa06a', []], 'Han': ['Han', '#c98aa0', []], 'Song': ['Song', '#b0902a', []], 'Qin Dynasty': ['Imperio Qin', '#5a5a66', []] },
events: [{ year: -400, at: [115.1, 34.4], text: 'Mozi: amar a todos igual', kind: 'lugar', until: -350, pulse: 15 }, { year: -320, at: [118.35, 36.8], text: 'Jixia: mil sabios a sueldo', kind: 'lugar', until: -262, pulse: 12 }, { year: -290, at: [114.5, 36.6], text: 'Gongsun Long y el caballo blanco', kind: 'lugar', until: -245, pulse: 10 }, { year: -233, at: [108.94, 34.34], text: 'Han Fei muere en la cárcel', kind: 'batalla', pulse: 8 }],
key: [['area', '#5a5a66', 'Qin, el reino de los legistas'], ['area', '#5b8fb0', 'Qi, el que paga a los sabios']],
sure: 'Las escuelas las ordenaron bibliotecarios de los Han, siglos después: en vida, los autores no se veían como seis equipos. Las fechas de Mencio, Xunzi y Gongsun Long son aproximadas.',
sources: ['Hundred Schools of Thought', 'Jixia Academy', 'Mencius', 'Xunzi (philosopher)', 'Gongsun Long', 'Han Fei', 'School of Names'],
beats: [
{ from: -410, to: -300, seconds: 13, box: [103, 28, 122, 41], text: '¿Cómo somos al nacer? Mencio: buenos. Si ves a un niño a punto de caer a un pozo, das un salto antes de pensar. Xunzi: malos, y por eso hace falta educación, como la madera torcida necesita prensa.' },
{ from: -295, to: -208, seconds: 13, text: 'Gongsun Long llega a una aduana donde no dejan pasar caballos y discute que el suyo, blanco, no es un caballo. Es lógica, aunque dicen que pagó igual. Han Fei desconfía de todos: haz leyes claras y no esperes que el rey sea bueno. El rey de Qin le hizo caso, y dejó que lo mataran.' }
] },
{ short: 'La gran conversación', title: 'Nalanda y Shankara', towns: ['nalanda', 'kanchi', 'kalady', 'nagar', 'srinagar', 'benares', 'changan', 'luoyang', 'mitila', 'taxila'],
polities: { 'Gupta Empire': ['Imperio gupta', IND, []], 'Tang Dynasty': ['China de los Tang', HAN, []], 'Pala Empire': ['Pala', '#d9b310', []], "Harsha's Empire": ['Harsha', IND, []], 'Chola Empire': ['Chola', '#c9704a', []] },
moves: [
{ path: [[80.4, 16.6, 200], [84, 21, 240], [85.4, 25, 300]], label: 'la vacuidad de Nagarjuna', color: MORADO, icon: 'gente', rough: true, width: 5, until: 560 },
{ path: [[85.4, 25.3, 642], [73, 34, 643], [76, 39.5, 644], [95, 40, 644.6], [108.8, 34.4, 645]], label: 'Xuanzang lleva 657 textos', color: ROJO, icon: 'gente', width: 6, until: 770 },
{ path: [[76.5, 10.3, 800], [75.5, 14, 805], [83, 25.2, 810], [79.5, 30.6, 815]], label: 'Shankara', color: OCRE, icon: 'gente', rough: true, width: 6 }
],
key: [['line', MORADO, 'budismo de la vía media'], ['line', ROJO, 'viaje de Xuanzang'], ['line', OCRE, 'viaje de Shankara']],
sure: 'Nalanda y el viaje de Xuanzang están muy bien documentados. La vida de Shankara se conoce por relatos muy posteriores: hoy se le sitúa hacia el 700 o el 800.',
sources: ['Hindu philosophy', 'Nyaya', 'Nagarjuna', 'Nalanda mahavihara', 'Dignāga', 'Adi Shankara', 'Ramanuja', 'Gaudapada'],
beats: [
{ from: 180, to: 640, seconds: 14, box: INDIA, text: 'Los debates son públicos, con juez, y quien pierde puede tener que hacerse discípulo del otro. La escuela nyaya estudia qué cuenta como prueba. Nagarjuna desmonta todo lo que parece sólido: nada existe por sí solo, todo depende de otra cosa.' },
{ from: 645, to: 1150, seconds: 14, box: [64, 5, 118, 43], text: 'Shankara, que murió joven, dice que solo hay una realidad y que el mundo es como la cuerda que de noche tomas por serpiente. Ramanuja protesta: si todo es uno, ¿a quién amo? En el siglo XII arde Nalanda y el budismo se queda sin casa en la India.' }
] },
{ short: 'El orden y el corazón', title: 'Zhu Xi, Wang Yangming y Corea', towns: ['wuyi', 'hang', 'long', 'seul', 'dosan', 'kioto', 'tokio', 'pekin', 'qufu', 'eihei'],
polities: { 'Southern Song': ['China de los Song', HAN, []], 'Yuan Dynasty': ['Imperio mongol', GRIS, []], 'Ming Dynasty': ['China de los Ming', HAN, []], 'Joseon': ['Corea', COR, []], 'Goryeo': ['Corea', COR, []], 'Qing Dynasty': ['China de los Qing', HAN, []], 'Kamakura Shogunate': ['Japón', JAP, []], 'Ashikaga Shogunate': ['Japón', JAP, []], 'Tokugawa Shogunate': ['Japón', JAP, []] },
moves: [
{ path: [[118, 27.9, 1200], [117, 36, 1300], [122, 40, 1340], [127, 37.6, 1392]], label: 'Zhu Xi', color: MORADO, icon: 'gente', width: 5, until: 1560 },
{ path: [[116.3, 39.7, 1506], [112, 32, 1507], [106.8, 27, 1508]], label: 'Wang Yangming, desterrado', color: ROJO, icon: 'gente', width: 5, until: 1570 },
{ path: [[120.3, 30, 1560], [125, 32, 1600], [132, 34, 1630], [135.6, 35, 1640]], label: 'sus ideas, a Japón', color: ROJO, icon: 'barco', rough: true, width: 5 }
],
events: [{ year: 1560, at: [128.84, 36.73], text: 'Toegye y Gobong se escriben siete años', kind: 'lugar', until: 1650, pulse: 10 }, { year: 1244, at: [136.2, 36.06], text: 'Dogen: ser y tiempo', kind: 'lugar', until: 1350, pulse: 12 }],
key: [['line', MORADO, 'Zhu Xi'], ['line', ROJO, 'Wang Yangming']],
sure: 'Hechos bien documentados. La cronología de la llegada de cada libro a Corea y a Japón está simplificada en una sola línea.',
sources: ['Neo-Confucianism', 'Zhu Xi', 'Wang Yangming', 'Yi Hwang', 'Four-Seven Debate', 'Dōgen', 'Huang Zongxi'],
beats: [
{ from: 1170, to: 1480, seconds: 13, box: [100, 20, 146, 44], text: 'Zhu Xi busca el principio de cada cosa: investiga, lee, ordena tu casa y se ordenará el mundo. En Japón, el monje Dogen escribe que el tiempo no pasa: cada instante está entero, como la leña no se convierte en ceniza, sino que es leña y luego es ceniza.' },
{ from: 1490, to: 1720, seconds: 14, text: 'Wang Yangming, desterrado entre montañas, una noche grita: la razón de las cosas ya está en mí. Saber y hacer son lo mismo; quien dice que ama a su padre y no lo cuida, no lo sabe. En Corea, dos sabios discuten por carta si la compasión sale de la razón o del cuerpo.' }
] },
{ short: 'Contestar a Occidente', title: 'Kioto, Nagpur, Pekín', towns: ['kioto', 'tokio', 'pekin', 'shang', 'calcuta', 'ahme', 'nagpur', 'benares', 'seul', 'canton'],
polities: { 'British Raj': ['India británica', '#c97f8a', []], 'Qing Dynasty': ['China', HAN, []], 'Empire of Japan': ['Imperio del Japón', JAP, []], 'Republic of China': ['China', '#c9a24a', []], "People's Republic of China": ['China', HAN, []], 'Republic of India': ['India', IND, []], 'Japan': ['Japón', JAP, []] },
events: [{ year: 1911, at: [135.77, 35.01], text: 'Nishida: la experiencia pura, 1911', kind: 'lugar', until: 1947, pulse: 6 }, { year: 1919.4, at: [116.4, 39.9], text: '4 de Mayo: «señor Ciencia y señora Democracia»', kind: 'lugar', until: 1948, pulse: 5 }, { year: 1909, at: [72.65, 23.03], text: 'Gandhi: satyagraha', kind: 'lugar', until: 1948, pulse: 5 }, { year: 1956.8, at: [79.09, 21.15], text: 'Ambedkar se hace budista, 1956', kind: 'lugar', until: 2000, pulse: 4 }],
key: [['area', JAP, 'Japón'], ['area', IND, 'India'], ['area', HAN, 'China']],
sure: 'Hechos documentados. Cuánto apoyaron la guerra los filósofos de Kioto se sigue discutiendo: algunos la justificaron por escrito.',
sources: ['Kyoto School', 'Kitaro Nishida', 'New Culture Movement', 'Satyagraha', 'B. R. Ambedkar', 'Sarvepalli Radhakrishnan', 'New Confucianism', 'Hu Shih'],
beats: [
{ from: 1890, to: 1946, seconds: 14, box: ASIA, text: 'Japón inventa una palabra, tetsugaku, para decir filosofía. En Kioto, Nishida pasea pensando por un camino con cerezos y junta el zen con Kant: antes del yo y de la cosa está la experiencia. En China, los jóvenes gritan: abajo la tienda de Confucio.' },
{ from: 1948, to: 2020, seconds: 14, text: 'Gandhi hace de la verdad una fuerza política. Ambedkar, nacido intocable, le responde que una aldea bonita puede ser una cárcel, escribe la Constitución y deja el hinduismo con medio millón de personas. Hoy en China se vuelve a estudiar a Confucio, también porque le conviene al Estado.' }
] }
] };
})();
