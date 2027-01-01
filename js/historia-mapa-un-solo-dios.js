/* Zoroaster, Israel, Mithras and Mani: the first religions of one God or of good against evil. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var ZOR = '#c07a2a', JUD = '#4668b0', ROMA = '#c9709a', ISLAM = '#2f8a5b', GRIS = '#8a94a0';
var IRAN = [26, 20, 76, 46];
(window.RELATOS = window.RELATOS || {})['un-solo-dios'] = {
title: 'Antes de Cristo y Mahoma: el Dios único', maps: ['mundo', 'asia', 'estepa', 'oriente'], rank: 2,
lead: 'Zoroastro, el Israel de la Biblia, los misterios de Mitra y el profeta Mani. De ellos vienen el diablo, el juicio final y el Dios único. Cinco mapas.',
towns: [
[31, 29.95, [[-3000, 'Menfis', 4], [300, '', 0]], 'menfis'], [30.9, 27.65, [[-1346, 'Amarna', 4], [-1330, '', 0]], 'amarna'], [32.65, 25.7, [[-2000, 'Tebas', 5], [0, '', 0]], 'tebas'], [35.23, 31.78, [[-1000, 'Jerusalén', 4]], 'jeru'], [44.42, 32.54, [[-1900, 'Babilonia', 5], [0, '', 0]], 'babilonia'], [66.9, 36.76, [[-700, 'Balj', 3]], 'balj'], [52.89, 29.93, [[-515, 'Persépolis', 4], [-330, '', 0]], 'perse'], [48.52, 34.8, [[-700, 'Ecbatana', 3], [300, '', 0]], 'ecbatana'], [47.44, 34.39, [[-520, 'Behistún', 1], [0, '', 0]], 'behistun'], [44.58, 33.09, [[-100, 'Ctesifonte', 5], [750, '', 0]], 'ctes'], [54.3, 31.9, [[500, 'Yazd', 3]], 'yazd'], [35.19, 32.28, [[-880, 'Samaria', 3], [-700, '', 0]], 'samaria'],
[12.48, 41.9, [[-300, 'Roma', 5]], 'roma'], [-0.09, 51.51, [[50, 'Londres', 3]], 'londres'], [-2.3, 55.03, [[122, 'Muro de Adriano', 2], [400, '', 0]], 'muro'], [16.86, 48.11, [[50, 'Carnuntum', 3], [400, '', 0]], 'carn'], [8.27, 50, [[0, 'Maguncia', 3], [450, '', 0]], 'maguncia'], [34.6, 36.9, [[-300, 'Tarso', 3], [600, '', 0]], 'tarso'], [29.92, 31.2, [[-331, 'Alejandría', 5]], 'aleja'], [37.5, 42, [[0, '', 0]], 'x'], [-6.34, 38.9, [[0, 'Mérida', 3], [600, '', 0]], 'merida'],
[48.2, 32, [[260, 'Gundeshapur', 3], [900, '', 0]], 'gunde'], [66.96, 39.65, [[-500, 'Samarcanda', 4]], 'samar'], [89.53, 42.85, [[400, 'Turfán', 3], [1400, '', 0]], 'turfan'], [108.94, 34.34, [[-200, "Chang'an", 5], [910, "Xi'an", 3]], 'changan'], [118.53, 24.78, [[750, 'Quanzhou', 3]], 'quan'], [10.32, 36.85, [[0, 'Cartago', 4], [700, '', 0]], 'cartago'], [23.9, 42.1, [[950, 'Bulgaria', 2], [1300, '', 0]], 'bulg'], [1.44, 43.6, [[1100, 'Toulouse', 3]], 'toulouse'], [17.9, 44.1, [[1190, 'Bosnia', 2], [1460, '', 0]], 'bosnia'],
[72.83, 18.95, [[1670, 'Bombay', 5]], 'bombay'], [72.91, 20.2, [[790, 'Sanjan', 2], [1400, '', 0]], 'sanjan'], [72.75, 20.37, [[1742, 'Udvada', 2]], 'udvada'], [51.4, 35.7, [[1790, 'Teherán', 5]], 'teheran']
],
scenes: [
{ short: 'Akenatón y Zoroastro', title: 'Los dos primeros que dijeron «uno»', towns: ['menfis', 'amarna', 'tebas', 'babilonia', 'balj', 'jeru', 'ecbatana', 'samaria'],
polities: { 'New Kingdom of Egypt': ['Egipto', '#d0a02a', []], 'Mitanni': ['Mitani', '#9a94a8', []], 'Babylonia': ['Babilonia', '#8a6fb0', []] },
areas: [{ label: 'seguidores de Zoroastro', color: ZOR, grow: 200, names: [[62, 32.8, -1000]], at: [[62, 37.5, 260, -1150], [66.5, 36.5, 230, -1100], [62, 34, 230, -950], [65, 39.5, 190, -900]] }],
events: [{ year: -1346, at: [30.9, 27.65], text: 'Akenatón: solo Atón, el sol', kind: 'lugar', until: -1290, pulse: 20 }, { year: -1200, at: [63.5, 38.5], text: 'Zoroastro predica (fecha dudosa)', kind: 'lugar', until: -930, pulse: 60 }],
key: [['area', ZOR, 'tierras del Avesta'], ['area', '#d0a02a', 'Egipto']],
sure: 'Lo de Akenatón está muy documentado, y duró unos diecisiete años. De Zoroastro no se sabe ni el siglo: por la lengua de sus himnos, muchos lo ponen entre 1500 y 1000 a. C.; una tradición posterior, hacia 600 a. C. El lugar, el este de Irán o Asia central, también es una deducción.',
sources: ['Atenism', 'Akhenaten', 'Zoroaster', 'Gathas', 'Avesta', 'Ahura Mazda', 'Angra Mainyu'],
beats: [
{ from: -1365, to: -1260, seconds: 12, box: [20, 19, 60, 42], text: 'El faraón Akenatón cierra los templos y adora solo al disco del sol. Cuando muere, los sacerdotes borran su nombre y su ciudad. Fue la idea de un rey, y se acabó con él.' },
{ from: -1250, to: -850, seconds: 14, box: [42, 25, 76, 45], text: 'Un sacerdote de las estepas, Zoroastro, ve la vida como una pelea entre la verdad y la mentira. Hay un dios sabio, Ahura Mazda, y un espíritu del mal. Cada persona elige bando con lo que piensa, dice y hace. Nadie lo había contado así.' }
] },
{ short: 'Israel y Persia', title: 'Un dios nacional que se hace universal', towns: ['jeru', 'samaria', 'babilonia', 'perse', 'ecbatana', 'behistun', 'balj', 'menfis', 'aleja'],
polities: { 'Neo-Assyrian Empire': ['Imperio asirio', '#a3764a', []], 'Neo-Babylonian Empire': ['Babilonia', '#8a6fb0', []], 'Achaemenid Empire': ['Imperio persa', ZOR, []], 'Median Kingdom': ['Medos', GRIS, []], 'Seleucid Empire': ['Seléucidas', '#7d8b99', []], 'Ptolemaic Kingdom': ['Ptolomeos', '#d0a02a', []], 'Macedonian Empire': ['Imperio de Alejandro', '#5a8f8a', []] },
areas: [{ label: '', color: JUD, grow: 50, at: [[35.1, 31.6, 70, -900, -588], [35.3, 32.5, 70, -900, -724], [44.5, 32.4, 110, -595], [35.1, 31.7, 65, -530], [30.3, 30.8, 90, -310], [48.3, 32.3, 90, -520]] }],
moves: [
{ path: [[35.2, 31.9, -587], [37, 35.5, -586], [41, 34.8, -585], [44.3, 32.7, -584]], label: 'deportados', color: ROJO, icon: 'gente', width: 5, until: -542 },
{ path: [[44.4, 32.8, -538], [40.8, 35, -537], [37, 35.4, -536], [35.3, 31.9, -535]], label: 'Ciro les deja volver', color: AZUL, icon: 'gente', width: 5, until: -470 }
],
events: [{ year: -622, at: [35.23, 31.78], text: 'Josías derriba los altares', kind: 'lugar', until: -590, pulse: 12 }, { year: -520, at: [47.44, 34.39], text: 'Darío: «por la gracia de Ahura Mazda»', kind: 'lugar', until: -430, pulse: 15 }, { year: -165, at: [35.23, 31.78], text: 'los macabeos, 164 a. C.', kind: 'batalla', pulse: 10 }],
key: [['area', JUD, 'judíos'], ['area', ZOR, 'Imperio persa'], ['line', ROJO, 'destierro'], ['line', AZUL, 'regreso']],
sure: 'Los textos de la Biblia se escribieron y corrigieron entre los siglos VIII y II a. C. Hay inscripciones antiguas que mencionan a Yahvé con una diosa, Aserá, así que el Dios único llegó poco a poco. La influencia persa en las ideas del diablo, los ángeles y la resurrección es probable y se discute.',
sources: ['Origins of Judaism', 'Yahwism', 'Josiah', 'Second Temple Judaism', 'Cyrus Cylinder', 'Behistun Inscription', 'Maccabean Revolt'],
beats: [
{ from: -760, to: -560, seconds: 14, box: [28, 26, 54, 39], text: 'Al principio los israelitas tienen su dios y los vecinos los suyos. Los profetas gritan que ese dios no quiere corderos, quiere justicia para la viuda y el huérfano. En el destierro llega la frase nueva: los demás dioses no existen.' },
{ from: -550, to: -140, seconds: 14, box: IRAN, text: 'El persa Ciro los libera, y la Biblia lo llama ungido, mesías. Viven dos siglos en un imperio de seguidores de Zoroastro. Después de eso aparecen en sus libros el diablo, los ángeles con nombre y la resurrección de los muertos.' }
] },
{ short: 'Cultos secretos', title: 'Mitra, Isis y las cuevas de los soldados', towns: ['roma', 'londres', 'muro', 'carn', 'maguncia', 'tarso', 'aleja', 'merida', 'jeru', 'ctes', 'cartago'],
polities: { 'Roman Republic': ['Roma', ROMA, []], 'Roman Empire': ['Imperio romano', ROMA, [[17, 46]]], 'Parthian Empire': ['Imperio parto', ZOR, []], 'Sasanian Empire': ['Imperio sasánida', ZOR, []] },
dots: [{ from: 100, color: '#7a1f12', at: [[12.3, 41.75, 'Ostia'], [14.25, 41.08, 'Capua'], [8.9, 50.15, ''], [16.4, 47.7, ''], [19, 47.5, ''], [20.9, 45.5, ''], [5.1, 45.5, ''], [-1.5, 54.7, ''], [40.7, 34.75, 'Dura Europos'], [22.9, 45.5, '']] }],
moves: [
{ path: [[32.5, 36.6, -65], [25, 35.5, -40], [16, 38, 30], [12.6, 41.7, 80]], label: 'Mitra', color: ROJO, icon: 'barco', rough: true, width: 5, until: 230 },
{ path: [[13, 42.5, 95], [14.5, 46.5, 110], [16.8, 48, 120], [9, 50, 140], [-1.8, 54.8, 160]], label: 'con las legiones', color: ROJO, icon: 'ejercito', width: 5 },
{ path: [[30, 31.3, -80], [24, 36.6, -60], [14.3, 40.7, -30], [12.4, 41.8, 38]], label: 'Isis', color: AZUL, icon: 'barco', width: 5, until: 260 }
],
key: [['dot', '#7a1f12', 'templos de Mitra'], ['line', ROJO, 'culto de Mitra'], ['line', AZUL, 'culto de Isis']],
sure: 'Se han excavado más de cien templos de Mitra; aquí solo hay unos pocos. El nombre del dios es persa, pero el culto romano, con el toro, es casi seguro una creación nueva. Que la Navidad copie la fiesta del Sol del 25 de diciembre es posible, no seguro.',
sources: ['Mithraism', 'Mysteries of Isis', 'Greco-Roman mysteries', 'Sol Invictus', 'Eleusinian Mysteries', 'Cybele'],
beats: [
{ from: -80, to: 110, seconds: 13, box: [-9, 27, 46, 53], text: 'En un imperio tan grande mucha gente se siente sola. Los cultos de misterio ofrecen un grupo pequeño, una cena, un secreto y una esperanza tras la muerte. Isis, la egipcia que resucitó a su marido, llena templos hasta en Londres.' },
{ from: 115, to: 380, seconds: 14, text: 'Mitra es el dios de los soldados: siete grados, apretón de manos y cuevas sin ventanas donde mata a un toro. Solo admite hombres. El cristianismo compite con ventaja: la puerta está abierta a mujeres, niños y esclavos.' }
] },
{ short: 'Mani', title: 'El profeta que quiso juntarlas todas', towns: ['ctes', 'gunde', 'samar', 'turfan', 'changan', 'quan', 'roma', 'cartago', 'aleja', 'bulg', 'toulouse', 'bosnia', 'jeru'],
polities: { 'Sasanian Empire': ['Imperio sasánida', ZOR, []], 'Roman Empire': ['Imperio romano', ROMA, [[17, 46]]], 'Uyghur Khaganate': ['Uigures', '#7a8f5a', []], 'Tang Dynasty': ['China de los Tang', '#c2452d', []], 'Abbasid Caliphate': ['Califato', ISLAM, []], 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []] },
areas: [{ label: 'maniqueos', color: MORADO, grow: 60, names: [[48.5, 30.5, 265, 560]], at: [[45, 32.5, 230, 242, 800], [36, 35, 190, 260, 500], [31, 28.5, 220, 262, 560], [9.5, 36, 210, 290, 520], [12.5, 42, 120, 300, 480], [63, 38.5, 250, 275, 950], [67, 39.6, 200, 300, 1000], [88.5, 42.7, 250, 700, 1250], [102.5, 47.5, 260, 763, 845], [118.5, 25, 130, 850, 1500]] }, { label: 'bogomilos', color: '#b3a02a', grow: 40, names: [[22.5, 41.1, 960, 1390]], at: [[24, 42.4, 190, 940, 1390], [18, 44, 130, 1150, 1460]] }, { label: 'cátaros', color: '#b3a02a', grow: 30, names: [[1, 42.3, 1160, 1250]], at: [[2, 43.5, 130, 1145, 1240], [10, 45.3, 120, 1150, 1290]] }],
moves: [
{ path: [[44.6, 33.1, 262], [37, 36, 263], [32.3, 30.8, 265], [10.4, 36.7, 296]], label: 'a Egipto y Cartago', color: MORADO, icon: 'gente', width: 5, until: 520 },
{ path: [[45, 33.3, 264], [61, 37.7, 268], [67, 39.8, 300], [89, 42.9, 650], [108.9, 34.4, 694]], label: 'por la ruta de la seda', color: MORADO, icon: 'gente', width: 5, until: 1000 }
],
events: [{ year: 276, at: [48.2, 32], text: 'Mani muere en la cárcel, hacia 276', kind: 'batalla', until: 420, pulse: 15 }, { year: 763, at: [102.6, 47.4], text: 'los uigures se hacen maniqueos, 763', kind: 'lugar', until: 850, pulse: 12 }],
key: [['area', MORADO, 'comunidades maniqueas'], ['area', '#b3a02a', 'bogomilos y cátaros, con ideas parecidas'], ['line', MORADO, 'misiones']],
sure: 'Hasta que en el siglo XX aparecieron libros suyos en Turfán y en Egipto, solo se conocía a Mani por sus enemigos. Que los bogomilos y los cátaros vengan de los maniqueos no está probado: quizá solo se parecen. En Quanzhou sobrevive un templo con su imagen.',
sources: ['Manichaeism', 'Mani (prophet)', 'Uyghur Khaganate', "Cao'an", 'Bogomilism', 'Catharism', 'Augustine of Hippo'],
beats: [
{ from: 238, to: 480, seconds: 14, box: [4, 18, 74, 47], text: 'Mani, un pintor criado en Babilonia, dice que Buda, Zoroastro y Jesús eran enviados del mismo Dios y que él es el último. El mundo es una mezcla de luz y tinieblas, y hay que liberar la luz. San Agustín fue maniqueo nueve años.' },
{ from: 500, to: 1260, seconds: 15, box: [-4, 14, 124, 56], text: 'Lo persiguen todos: persas, romanos, chinos y musulmanes. Aun así dura mil años, del Atlántico al Pacífico. En los Balcanes y en Occitania vuelven ideas parecidas, y también acaban en la hoguera. Hoy queda la palabra: maniqueo es quien todo lo ve blanco o negro.' }
] },
{ short: 'El fuego encendido', title: 'De Persia a Bombay', towns: ['ctes', 'yazd', 'sanjan', 'udvada', 'bombay', 'teheran', 'balj', 'samar'],
polities: { 'Sasanian Empire': ['Imperio sasánida', ZOR, []], 'Rashidun Caliphate': ['Califato', ISLAM, []], 'Umayyad Caliphate': ['Califato', ISLAM, []], 'Abbasid Caliphate': ['Califato', ISLAM, []], 'Safavid Dynasty': ['Persia', ISLAM, []], 'Mughal Empire': ['Imperio mogol', '#6aa84f', []], 'British Raj': ['Raj británico', '#c97f8a', []], 'Qajar Dynasty': ['Persia', ISLAM, []], 'Republic of India': ['India', '#e08a1e', []], 'Islamic Republic of Iran': ['Irán', ISLAM, []] },
areas: [{ label: 'zoroastrianos', color: ZOR, grow: 120, names: [[58.5, 32.6, 560, 950], [70.2, 19.2, 1100]], at: [[53, 31.5, 560, 400, 900], [60, 36, 420, 400, 880], [48, 36, 360, 400, 850], [66, 38.5, 280, 400, 850], [54.5, 31.3, 130, 900], [57, 30.3, 110, 900], [72.9, 20.8, 120, 780], [72.9, 19.2, 80, 1670]] }],
moves: [
{ path: [[56.5, 27, 760], [62, 24, 770], [70.5, 20.7, 780], [72.8, 20.2, 785]], label: 'parsis', color: OCRE, icon: 'barco', width: 6, until: 1300 }
],
events: [{ year: 651, at: [62.2, 37.66], text: 'matan al último sah sasánida, 651', kind: 'batalla', until: 800, pulse: 15 }],
key: [['area', ZOR, 'zoroastrianos'], ['line', OCRE, 'viaje de los parsis'], ['area', ISLAM, 'gobierno musulmán']],
sure: 'El viaje de los parsis lo cuenta un poema de 1599, unos ochocientos años después; la fecha se calcula entre los siglos VIII y X. Hoy quedan entre 100.000 y 200.000 zoroastrianos, y son cada vez menos.',
sources: ['Zoroastrianism', 'Parsis', 'Qissa-i Sanjan', 'Iranshah Atash Behram', 'Muslim conquest of Persia', 'Nowruz', 'Tower of Silence'],
beats: [
{ from: 540, to: 960, seconds: 14, box: [40, 14, 80, 44], text: 'Para los sasánidas, el fuego puro es la presencia de Dios y nunca se apaga. Cuando llegan los árabes, unos se convierten y otros embarcan. Dicen que un rey indio les mandó un vaso lleno de leche: no cabéis. Le devolvieron el vaso con azúcar disuelta.' },
{ from: 1000, to: 2020, seconds: 14, text: 'Los parsis de Bombay han dado industriales, músicos y científicos muy por encima de su número. Freddie Mercury era uno de ellos. En Irán, todo el mundo, sea de la religión que sea, sigue celebrando el año nuevo persa, el Noruz, el primer día de primavera.' }
] }
] };
})();
