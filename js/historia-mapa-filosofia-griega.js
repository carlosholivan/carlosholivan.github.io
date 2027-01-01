/* Greek and Roman philosophy. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var JON = '#3f8fb5', ITA = '#4f9a63', ATE = '#c9a24a', ROMA = '#c9709a';
var EGEO = [18, 34, 31, 42.5], MED = [-9, 27, 46, 48];
(window.RELATOS = window.RELATOS || {})['filosofia-griega'] = {
title: 'La filosofía griega y romana', maps: ['mediterraneo', 'oriente'], rank: 2,
lead: 'De un puerto de Asia que dejó de echar la culpa a los dioses, hasta un emperador que escribía en su tienda. Cinco mapas.',
towns: [
[27.28, 37.53, [[-800, 'Mileto', 4], [-490, 'Mileto', 2], [500, '', 0]], 'mileto'], [27.34, 37.95, [[-800, 'Éfeso', 4], [600, '', 0]], 'efeso'], [26.96, 37.69, [[-800, 'Samos', 3], [300, '', 0]], 'samos'], [26.78, 38.32, [[-800, 'Clazómenas', 2], [0, '', 0]], 'claz'], [17.12, 39.08, [[-700, 'Crotona', 3], [0, '', 0]], 'croto'], [15.15, 40.16, [[-540, 'Elea', 2], [400, '', 0]], 'elea'], [13.58, 37.3, [[-580, 'Agrigento', 3]], 'agri'], [15.28, 37.07, [[-733, 'Siracusa', 4]], 'sira'], [24.98, 40.94, [[-650, 'Abdera', 2], [300, '', 0]], 'abdera'], [23.76, 40.53, [[-650, 'Estagira', 1], [-348, '', 0]], 'esta'],
[23.73, 37.98, [[-700, 'Atenas', 5], [300, 'Atenas', 3]], 'atenas'], [22.43, 37.07, [[-800, 'Esparta', 3], [400, '', 0]], 'esparta'], [22.52, 40.76, [[-400, 'Pela', 3], [-100, '', 0]], 'pela'], [26.37, 39.49, [[-500, 'Aso', 1], [300, '', 0]], 'aso'], [22.5, 38.48, [[-800, 'Delfos', 2], [390, '', 0]], 'delfos'], [35.16, 42.03, [[-630, 'Sinope', 3]], 'sinope'], [33.64, 34.92, [[-900, 'Citio', 2], [300, '', 0]], 'citio'], [21.86, 32.82, [[-630, 'Cirene', 3], [400, '', 0]], 'cirene'], [21.3, 37.65, [[-700, 'Élide', 2], [300, '', 0]], 'elide'],
[29.92, 31.2, [[-331, 'Alejandría', 5]], 'aleja'], [12.48, 41.9, [[-500, 'Roma', 5]], 'roma'], [28.22, 36.44, [[-408, 'Rodas', 3]], 'rodas'], [-4.78, 37.89, [[-150, 'Córdoba', 3]], 'cordoba'], [20.73, 39.01, [[-31, 'Nicópolis', 2], [500, '', 0]], 'nico'], [16.86, 48.11, [[50, 'Carnuntum', 2], [400, '', 0]], 'carn'], [7.77, 36.9, [[-200, 'Hipona', 2], [450, '', 0]], 'hipona'], [28.97, 41.01, [[330, 'Constantinopla', 5]], 'const'], [37.02, 36.86, [[100, 'Harrán', 2], [1200, '', 0]], 'harran'], [44.58, 33.09, [[-100, 'Ctesifonte', 5], [750, '', 0]], 'ctes']
],
scenes: [
{ short: 'Jonia', title: 'El mundo sin dioses', towns: ['mileto', 'efeso', 'samos', 'claz', 'croto', 'elea', 'agri', 'abdera', 'atenas', 'delfos', 'sira'],
areas: [{ label: 'jonios: ¿de qué está hecho?', color: JON, grow: 40, names: [[30.6, 38.6, -590]], at: [[27.2, 37.9, 130, -600], [24.9, 40.9, 60, -460]] }, { label: 'Magna Grecia: números y ser', color: ITA, grow: 40, names: [[15, 42, -525]], at: [[17, 39.2, 90, -530], [15.3, 40.2, 80, -520], [13.8, 37.3, 80, -480]] }],
moves: [
{ path: [[27, 37.6, -535], [22, 36, -532], [17.2, 39, -530]], label: 'Pitágoras', color: AZUL, icon: 'barco', width: 5, until: -440 },
{ path: [[26.7, 38.3, -482], [25, 38, -481], [23.8, 37.9, -480]], label: 'Anaxágoras', color: ROJO, icon: 'barco', width: 5, until: -420 }
],
events: [{ year: -585, at: [27.28, 37.53], text: 'Tales anuncia un eclipse', kind: 'lugar', until: -540, pulse: 12 }, { year: -500, at: [27.34, 37.95], text: 'Heráclito: todo fluye', kind: 'lugar', until: -440, pulse: 12 }, { year: -475, at: [15.15, 40.16], text: 'Parménides: nada cambia', kind: 'lugar', pulse: 12 }],
key: [['area', JON, 'filósofos jonios'], ['area', ITA, 'filósofos de Italia']],
sure: 'De todos estos autores solo quedan frases sueltas, citadas por otros siglos después. Que Tales predijera el eclipse del 585 a. C. lo dice Heródoto, y muchos lo dudan.',
sources: ['Pre-Socratic philosophy', 'Thales of Miletus', 'Anaximander', 'Heraclitus', 'Parmenides', 'Pythagoreanism', 'Democritus', 'Anaxagoras'],
beats: [
{ from: -605, to: -510, seconds: 13, box: EGEO, text: 'Mileto es un puerto lleno de barcos, lenguas y dioses distintos. Si cada pueblo cuenta la tormenta con un dios propio, quizá no sea ninguno. Tales dice que todo viene del agua. Se equivoca, pero ha cambiado la pregunta: ya no quién lo hizo, sino de qué está hecho.' },
{ from: -505, to: -430, seconds: 14, box: [11, 33, 32, 43], text: 'Heráclito dice que nadie se baña dos veces en el mismo río. Parménides, que el cambio es un engaño de los sentidos. Demócrito lo arregla: hay átomos que no cambian y se mueven en el vacío. Lo dijo sin microscopio, hace 2.400 años.' }
] },
{ short: 'Atenas', title: 'Tres maestros seguidos', towns: ['atenas', 'esparta', 'sira', 'pela', 'aso', 'esta', 'abdera', 'delfos', 'mileto', 'sinope'],
polities: { 'Macedonian Empire': ['Macedonia', '#5a8f8a', []], 'Achaemenid Empire': ['Imperio persa', '#b9a06a', []] },
moves: [
{ path: [[23.6, 37.9, -388], [20, 36.5, -387.5], [15.4, 37, -387]], label: 'Platón busca un rey filósofo', color: ROJO, icon: 'barco', width: 6, until: -355 },
{ path: [[23.8, 40.4, -367], [23.4, 39, -366.5], [23.7, 38.1, -366]], label: 'llega Aristóteles', color: AZUL, icon: 'barco', width: 5, until: -350 },
{ path: [[23.8, 38, -347], [25.5, 39, -346.5], [26.3, 39.5, -346], [24, 40.6, -343.5], [22.6, 40.7, -343]], label: 'y se va a educar a Alejandro', color: AZUL, icon: 'gente', width: 5, until: -325 }
],
events: [{ year: -399, at: [23.73, 37.98], text: 'Sócrates bebe la cicuta, 399 a. C.', kind: 'batalla', until: -389, pulse: 4 }, { year: -386, at: [23.9, 37.7], text: 'la Academia', kind: 'lugar', until: -340, pulse: 6 }, { year: -335, at: [23.9, 37.7], text: 'el Liceo', kind: 'lugar', pulse: 5 }],
key: [['line', ROJO, 'viajes de Platón'], ['line', AZUL, 'vida de Aristóteles']],
sure: 'Los viajes y las fechas son bastante seguros, con dudas de un año o dos. Sócrates no escribió nada: lo conocemos por Platón, por Jenofonte y por un cómico que se burlaba de él, Aristófanes, y no cuentan al mismo hombre.',
sources: ['Socrates', 'Trial of Socrates', 'Plato', 'Platonic Academy', 'Seventh Letter', 'Aristotle', 'Lyceum (classical)', 'Sophist'],
beats: [
{ from: -445, to: -388, seconds: 13, box: [19, 35.5, 30, 41.5], text: 'En una democracia manda quien convence, y los sofistas cobran por enseñar a convencer. Sócrates, feo y descalzo, pregunta gratis: ¿qué es la justicia? Nadie sabe contestarle. Lo condenan a muerte por 280 votos contra 220, más o menos.' },
{ from: -387, to: -320, seconds: 15, box: [13, 34.5, 30, 42], text: 'Platón, su alumno, ya no se fía de la mayoría y sueña con reyes sabios. Lo intenta en Siracusa y sale mal. Aristóteles, alumno de Platón, mira hacia abajo: abre peces, compara 158 constituciones y ordena los animales. Entre los dos reparten dos mil años de discusión.' }
] },
{ short: 'Vivir bien', title: 'El jardín, el pórtico y la tinaja', towns: ['atenas', 'sinope', 'citio', 'samos', 'cirene', 'elide', 'aleja', 'rodas', 'sira', 'roma', 'pela'],
polities: { 'Macedonian Empire': ['Imperio de Alejandro', '#5a8f8a', []], 'Ptolemaic Kingdom': ['Ptolomeos', '#d0a02a', []], 'Seleucid Empire': ['Seléucidas', '#8a94a8', []], 'Roman Republic': ['Roma', ROMA, []], 'Antigonid Macedonia': ['Macedonia', '#5a8f8a', []] },
moves: [
{ path: [[35, 41.9, -345], [29, 41, -344], [24, 38, -343]], label: 'Diógenes, el de la tinaja', color: OCRE, icon: 'barco', width: 5, until: -300 },
{ path: [[33.5, 34.8, -313], [28, 35.8, -312.5], [23.8, 37.8, -312]], label: 'Zenón, náufrago', color: MORADO, icon: 'barco', width: 5, until: -250 },
{ path: [[26.9, 37.6, -308], [25, 37.7, -307], [23.8, 38, -306]], label: 'Epicuro', color: VERDE, icon: 'barco', width: 5, until: -250 },
{ path: [[23.6, 37.8, -156], [19, 37, -155.6], [12.6, 41.8, -155]], label: 'tres filósofos, embajadores en Roma', color: AZUL, icon: 'barco', width: 6 }
],
key: [['line', OCRE, 'cínicos'], ['line', MORADO, 'estoicos'], ['line', VERDE, 'epicúreos']],
sure: 'Las fechas de llegada a Atenas son aproximadas. Las anécdotas de Diógenes, como la de pedir a Alejandro que se apartase del sol, se escribieron siglos después.',
sources: ['Hellenistic philosophy', 'Diogenes', 'Stoicism', 'Zeno of Citium', 'Epicurus', 'Pyrrhonism', 'Carneades'],
beats: [
{ from: -350, to: -250, seconds: 14, box: [17, 30, 37, 43], text: 'Alejandro se traga las ciudades libres. Ya no decides nada en la plaza, así que la pregunta cambia: cómo vivo yo sin miedo. Diógenes vive en una tinaja. Zenón enseña que solo depende de ti tu juicio. Epicuro, en un jardín, admite a mujeres y esclavos.' },
{ from: -240, to: -120, seconds: 13, box: [8, 30, 37, 44], text: 'En 155 a. C., Carnéades da en Roma un discurso a favor de la justicia. Al día siguiente da otro igual de bueno en contra. Los jóvenes, encantados. Catón pide que se lleven a esos griegos cuanto antes.' }
] },
{ short: 'Roma', title: 'Un esclavo y un emperador leen lo mismo', towns: ['roma', 'cordoba', 'nico', 'carn', 'aleja', 'atenas', 'rodas', 'hipona'],
polities: { 'Roman Republic': ['Roma', ROMA, []], 'Roman Empire': ['Imperio romano', ROMA, [[3, 46]]] },
moves: [
{ path: [[-4.6, 37.7, 5], [2, 38.5, 6], [12.3, 41.7, 8]], label: 'Séneca', color: ROJO, icon: 'barco', width: 5, until: 75 },
{ path: [[12.6, 41.7, 93], [18.3, 39.6, 93.5], [20.6, 39, 94]], label: 'Epicteto, esclavo desterrado', color: MORADO, icon: 'barco', width: 5, until: 145 },
{ path: [[12.5, 42.2, 168], [14, 46, 169], [16.8, 48, 171]], label: 'Marco Aurelio, a la guerra', color: AZUL, icon: 'ejercito', width: 6 }
],
events: [{ year: -44, at: [12.48, 41.9], text: 'Cicerón traduce el griego', kind: 'lugar', until: 20, pulse: 10 }],
key: [['area', ROMA, 'Roma'], ['line', ROJO, 'Séneca'], ['line', MORADO, 'Epicteto'], ['line', AZUL, 'Marco Aurelio']],
sure: 'Hechos bien documentados. Que Séneca naciera rico y predicara la pobreza ya se lo reprochaban en vida. Las «Meditaciones» eran notas para sí mismo: el título se lo pusieron después.',
sources: ['Seneca the Younger', 'Epictetus', 'Marcus Aurelius', 'Meditations', 'Lucretius', 'Cicero', 'De rerum natura'],
beats: [
{ from: -70, to: 70, seconds: 13, box: MED, text: 'Roma no inventa escuelas, las usa. Lucrecio pone los átomos en verso para curar el miedo a la muerte. Cicerón fabrica las palabras latinas que aún usamos: moral, cualidad, esencia. Séneca da clases a Nerón, que al final le ordena matarse.' },
{ from: 75, to: 185, seconds: 14, text: 'Epicteto nació esclavo y cojeaba. Enseña que pueden encadenarte la pierna, no la voluntad. Ochenta años después, el hombre más poderoso del mundo lo lee en una tienda helada junto al Danubio y se escribe: haz cada cosa como si fuera la última.' }
] },
{ short: 'El final', title: 'Plotino, Hipatia y el cierre de la escuela', towns: ['aleja', 'roma', 'atenas', 'hipona', 'const', 'harran', 'ctes', 'cirene'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, [[3, 46, 240, 390]]], 'Western Roman Empire': ['Imperio de Occidente', ROMA, []], 'Eastern Roman Empire': ['Imperio de Oriente', '#8f4f86', []], 'Byzantine Empire': ['Imperio bizantino', '#8f4f86', []], 'Sasanian Empire': ['Imperio sasánida', '#c07a2a', []], 'Ostrogothic Kingdom': ['Ostrogodos', GRIS, []], 'Vandal Kingdom': ['Vándalos', GRIS, []] },
moves: [
{ path: [[30, 31.4, 242], [22, 36, 243.5], [12.7, 41.7, 245]], label: 'Plotino', color: AZUL, icon: 'barco', width: 5, until: 350 },
{ path: [[23.9, 38.1, 530.5], [30, 38.5, 531], [37, 36.8, 531.5], [44.4, 33.2, 532]], label: 'los últimos platónicos huyen a Persia', color: ROJO, icon: 'gente', width: 6 }
],
events: [{ year: 415, at: [29.92, 31.2], text: 'matan a Hipatia, 415', kind: 'batalla', until: 500, pulse: 12 }, { year: 397, at: [7.77, 36.9], text: 'Agustín: Confesiones', kind: 'lugar', until: 455, pulse: 12 }, { year: 529, at: [23.73, 37.98], text: 'Justiniano cierra la Academia, 529', kind: 'batalla', pulse: 6 }],
key: [['line', AZUL, 'Plotino'], ['line', ROJO, 'huida a Persia']],
sure: 'La muerte de Hipatia fue política además de religiosa: apoyaba al gobernador contra el obispo. La Academia cerrada en 529 no era la de Platón sin interrupción, sino una refundada siglos después. El viaje a Persia lo cuenta un historiador de la época, Agatías.',
sources: ['Neoplatonism', 'Plotinus', 'Hypatia', 'Augustine of Hippo', 'Damascius', 'Boethius', 'Simplicius of Cilicia'],
beats: [
{ from: 235, to: 420, seconds: 13, box: MED, text: 'Plotino ve el mundo como luz que se derrama desde el Uno. Agustín lo lee y mete a Platón dentro del cristianismo. En Alejandría, una turba cristiana mata a Hipatia, la matemática que enseñaba a paganos y a cristianos en la misma clase.' },
{ from: 425, to: 560, seconds: 13, text: 'El emperador Justiniano prohíbe enseñar a los paganos. Siete filósofos cruzan la frontera para vivir con el sah de Persia, no les gusta, y vuelven. Pero los libros ya van camino del este, en siríaco. De ahí los recogerán los árabes.' }
] }
] };
})();
