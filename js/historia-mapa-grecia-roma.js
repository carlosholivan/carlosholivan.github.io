/* Greece and Rome. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#2f7d4a', MORADO = '#6d3f94', OCRE = '#8a4a10', NEGRO = '#3b3330';
var GRE = '#3f72b0', ROMA = '#b8372a', PERSIA = '#8a62a8', CART = '#9a4a9c', EGI = '#d0a12a', MAC = '#4c80bd';
var MED = [-9, 29, 43, 48], EGEO = [19, 34.2, 32, 42];
var reinos = {
'Greek City-States': ['Ciudades griegas', GRE, []], 'Achaemenid Empire': ['Imperio persa', PERSIA, [[36, 38.6], [53, 32.5], [31, 39]]], 'Macedonian Empire': ['Macedonia', MAC, [[21.8, 40.9], [47, 34.5], [40, 35]]], 'Etruscans': '#a5703a', 'Carthage': CART, 'Roman Republic': ['Roma', ROMA, []]
};

(window.RELATOS = window.RELATOS || {})['grecia-roma'] = {
title: 'Grecia y Roma', maps: ['estepa', 'mediterraneo'],
rename: [['Ptolemaic Kingdom', -331, -324, 'Macedonian Empire']],      // the data give Egypt to the Ptolemies while Alexander was alive
rivers: ['Danube', 'Rhine', 'Po', 'Tiber', 'Tevere', 'Rhône', 'Nile', 'Tigris', 'Euphrates', 'Indus', 'Ebro', 'Seine', 'Loire', 'Dnieper', 'Amu Darya', 'Syr Darya', 'Sava', 'Tisza', 'Elbe'],
lead: 'Una cultura de ciudades junto al mar y un imperio que lo rodeó entero. De ahí vienen nuestras palabras para política, filosofía, teatro y ley.',
towns: [
[23.72, 37.98, [[-800, 'Atenas', 3], [-480, 'Atenas', 5], [-300, 'Atenas', 3], [600, 'Atenas', 1], [1834, 'Atenas', 4]], 'atenas'], [22.43, 37.08, [[-800, 'Esparta', 3], [-300, '', 0]], 'esparta'], [22.88, 37.9, [[-750, 'Corinto', 3]], 'corinto'], [27.28, 37.53, [[-800, 'Mileto', 3], [-490, 'Mileto', 2], [300, '', 0]], 'mileto'], [27.34, 37.94, [[-600, 'Éfeso', 3], [600, '', 0]], 'efeso'],
[15.29, 37.07, [[-733, 'Siracusa', 4], [200, 'Siracusa', 2]], 'siracusa'], [14.05, 40.85, [[-740, 'Cumas', 2], [-200, '', 0]], 'cumas'], [17.23, 40.47, [[-706, 'Tarento', 3], [-200, '', 0]], 'tarento'], [5.37, 43.3, [[-600, 'Massalia', 3], [-49, 'Massilia', 3], [600, 'Marsella', 2]], 'massalia'], [3.12, 42.13, [[-575, 'Emporion', 2], [200, '', 0]], 'emporion'], [21.86, 32.82, [[-631, 'Cirene', 3], [400, '', 0]], 'cirene'], [30.6, 30.9, [[-620, 'Náucratis', 2], [-300, '', 0]], 'naucratis'], [28.98, 41.01, [[-660, 'Bizancio', 2], [330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'bizancio'], [31.9, 46.7, [[-600, 'Olbia', 2], [300, '', 0]], 'olbia'],
[10.32, 36.85, [[-800, 'Cartago', 4], [-146, '', 0], [-40, 'Cartago', 4], [698, '', 0]], 'cartago'], [12.49, 41.9, [[-753, 'Roma', 1], [-500, 'Roma', 2], [-264, 'Roma', 4], [-100, 'Roma', 5], [450, 'Roma', 3], [1870, 'Roma', 5]], 'roma'],
[28.05, 38.49, [[-700, 'Sardes', 3], [600, '', 0]], 'sardes'], [22.52, 40.76, [[-400, 'Pella', 3], [-100, '', 0]], 'pella'], [22.95, 40.63, [[-315, 'Tesalónica', 3]], 'tesalonica'], [29.9, 31.2, [[-331, 'Alejandría', 5], [800, 'Alejandría', 3]], 'alejandria'], [35.2, 33.27, [[-800, 'Tiro', 3]], 'tiro'], [44.42, 32.54, [[-600, 'Babilonia', 5], [-200, '', 0]], 'babilonia'], [48.25, 32.19, [[-520, 'Susa', 4], [200, '', 0]], 'susa'], [52.89, 29.93, [[-515, 'Persépolis', 4], [-330, '', 0]], 'persepolis'], [66.9, 36.76, [[-500, 'Bactra', 3]], 'bactra'], [66.97, 39.65, [[-500, 'Maracanda', 3]], 'samarcanda'], [72.83, 33.74, [[-500, 'Taxila', 3], [500, '', 0]], 'taxila'], [36.16, 36.2, [[-300, 'Antioquía', 5], [640, 'Antioquía', 2]], 'antioquia'],
[35.23, 31.78, [[-515, 'Jerusalén', 3]], 'jerusalen'], [4.83, 45.76, [[-43, 'Lugdunum', 4], [500, 'Lyon', 2]], 'lyon'], [6.64, 49.75, [[-16, 'Tréveris', 3], [500, 'Tréveris', 1]], 'treveris'], [-0.1, 51.5, [[50, 'Londinium', 3], [410, 'Londres', 1], [1100, 'Londres', 5]], 'londres'], [2.35, 48.86, [[-50, 'Lutecia', 1], [500, 'París', 3], [1100, 'París', 5]], 'paris'], [9.19, 45.46, [[-220, 'Mediolanum', 3], [600, 'Milán', 3]], 'milan'], [12.2, 44.42, [[-20, 'Rávena', 2], [402, 'Rávena', 4], [760, 'Rávena', 1]], 'ravena'], [-6.35, 38.92, [[-25, 'Emérita', 3], [500, '', 0]], 'merida'], [19.6, 44.97, [[90, 'Sirmio', 3], [582, '', 0]], 'sirmio'], [26.1, 44.43, [[1700, 'Bucarest', 4]], 'bucarest'], [-9.14, 38.71, [[1200, 'Lisboa', 4]], 'lisboa'], [-3.7, 40.42, [[1561, 'Madrid', 5]], 'madrid'], [23.32, 42.7, [[1000, 'Sofía', 3]], 'sofia'], [7.3, 36.9, [[0, 'Hipona', 2], [600, '', 0]], 'hipona']
],
fields: { lenguas: {
span: 70, box: [-11, 33, 33, 55], reach: 4.6, fade: 1.5, skip: function (x, y, my) { return x > -5.7 && x < 11.8 && y < my(37.4) && y > my(36) && x < 7 && y < my(36.95); },
kinds: {
lat: ['latín', '#c23b2e', [[-4, 40], [12.4, 42.9], [3, 46.5], [20.5, 44.4]]], gri: ['griego', '#3f72b0', [[22.2, 39.4], [30.5, 39]]], cel: ['lenguas celtas', '#4f8f5b', [[2.5, 47.5], [-1.8, 53], [-3.8, 52.3]]], ger: ['lenguas germánicas', '#8a7a4c', [[10.5, 51.2], [-1.2, 52.3]]], esl: ['lenguas eslavas', '#7d5aa0', [[20.8, 44], [25.4, 42.7]]],
bal: ['ilirio, tracio\ny dacio', '#9a8f4a', [[20.6, 44.2]]], ita: ['etrusco e\nitálicas', '#c98a3a', [[12.6, 43]]], ibe: ['ibérico y otras', '#d9a05a', [[-3.5, 40.2]]], esp: ['español', '#d8a013', [[-3.6, 40]]], por: ['portugués\ny gallego', '#4a7fc1', [[-8.2, 40.6]]], cat: ['catalán', '#d1543f', [[1.5, 41.7]]], fra: ['francés', '#5f7fc8', [[1.8, 47.2]]], occ: ['occitano', '#7d9bb8', [[1.8, 44.2]]], its: ['italiano', '#3f9a5a', [[12.2, 43.2]]], rum: ['rumano', '#e07b39', [[25.2, 45.7]]], alb: ['albanés', '#9a3a4a', [[20, 41]]], tur: ['turco', '#c0603a', [[30.5, 39]]], hun: ['húngaro', '#6a8a3a', [[19.3, 47.1]]], sar: ['sardo', '#8a5a3a', [[9.1, 40.1]]], ara: ['árabe', '#2f8f6b', [[-4.5, 38.6]]], eus: ['euskera', '#b0305c', [[-1.8, 43.1]]]
},
places: [
[12.5, 41.9, [[-500, 'lat'], [900, 'its']]], [11.2, 43.6, [[-500, 'ita'], [-120, 'lat'], [900, 'its']]], [13.5, 43, [[-500, 'ita'], [-150, 'lat'], [900, 'its']]], [9.2, 45.4, [[-500, 'cel'], [-80, 'lat'], [900, 'its']]], [12, 45.5, [[-500, 'ita'], [-90, 'lat'], [900, 'its']]], [15, 41, [[-500, 'ita'], [-90, 'lat'], [900, 'its']]], [16.6, 39.6, [[-500, 'gri'], [50, 'lat'], [600, 'gri'], [1200, 'its']]], [17.9, 40.3, [[-500, 'gri'], [0, 'lat'], [900, 'its']]], [14, 37.5, [[-500, 'gri'], [150, 'lat'], [600, 'gri'], [950, 'ara'], [1180, 'its']]], [9, 40, [[-500, 'ita'], [0, 'lat'], [900, 'sar']]], [9.1, 42.2, [[-500, 'ita'], [0, 'lat'], [900, 'its']]],
[-3.7, 40.4, [[-500, 'ibe'], [60, 'lat'], [950, 'ara'], [1120, 'esp']]], [-5.9, 37.4, [[-500, 'ibe'], [-60, 'lat'], [920, 'ara'], [1250, 'esp']]], [-1, 38.4, [[-500, 'ibe'], [-40, 'lat'], [940, 'ara'], [1280, 'esp']]], [-0.9, 41.6, [[-500, 'ibe'], [0, 'lat'], [980, 'ara'], [1150, 'esp']]], [-4.7, 41.8, [[-500, 'cel'], [120, 'lat'], [950, 'esp']]], [-8.3, 41.6, [[-500, 'cel'], [180, 'lat'], [900, 'por']]], [-8.2, 43, [[-500, 'cel'], [240, 'lat'], [900, 'por']]], [-8.6, 38.8, [[-500, 'ibe'], [20, 'lat'], [970, 'ara'], [1170, 'por']]], [2, 41.6, [[-500, 'ibe'], [-20, 'lat'], [900, 'cat']]], [-0.4, 39.5, [[-500, 'ibe'], [-20, 'lat'], [950, 'ara'], [1270, 'cat']]], [-2, 43.1, [[-500, 'eus'], [0, 'eus']]],
[2.3, 48.8, [[-500, 'cel'], [200, 'lat'], [880, 'fra']]], [4.8, 45.8, [[-500, 'cel'], [100, 'lat'], [900, 'fra']]], [0, 47, [[-500, 'cel'], [220, 'lat'], [880, 'fra']]], [-3, 48.2, [[-500, 'cel'], [300, 'lat'], [480, 'cel'], [1900, 'fra']]], [5, 49, [[-500, 'cel'], [180, 'lat'], [880, 'fra']]], [1.4, 43.8, [[-500, 'cel'], [60, 'lat'], [900, 'occ'], [1880, 'fra']]], [4.5, 43.9, [[-500, 'cel'], [-10, 'lat'], [900, 'occ'], [1880, 'fra']]], [2.8, 45.6, [[-500, 'cel'], [150, 'lat'], [900, 'occ'], [1870, 'fra']]], [4, 50.6, [[-500, 'cel'], [150, 'lat'], [450, 'ger']]],
[-1.5, 52.5, [[-500, 'cel'], [560, 'ger']]], [0.3, 51.4, [[-500, 'cel'], [480, 'ger']]], [-3.8, 52.4, [[-500, 'cel'], [0, 'cel']]], [-1.6, 54.4, [[-500, 'cel'], [600, 'ger']]], [-4.3, 50.5, [[-500, 'cel'], [1350, 'ger']]],
[7.5, 47.3, [[-500, 'cel'], [100, 'lat'], [600, 'ger']]], [11.5, 48.2, [[-500, 'cel'], [120, 'lat'], [520, 'ger']]], [15, 47.8, [[-500, 'cel'], [120, 'lat'], [700, 'ger']]], [9, 51, [[-500, 'ger'], [0, 'ger']]], [13, 51, [[-500, 'ger'], [620, 'esl'], [1200, 'ger']]], [13, 53, [[-500, 'ger'], [600, 'esl'], [1200, 'ger']]], [19, 51, [[-500, 'ger'], [500, 'esl']]], [15, 50, [[-500, 'cel'], [0, 'ger'], [560, 'esl']]], [19, 47, [[-500, 'cel'], [130, 'lat'], [580, 'esl'], [950, 'hun']]], [21.5, 47, [[-500, 'bal'], [570, 'esl'], [980, 'hun']]],
[16.5, 44, [[-500, 'bal'], [120, 'lat'], [660, 'esl']]], [20.5, 44.5, [[-500, 'bal'], [150, 'lat'], [630, 'esl']]], [21.5, 42.5, [[-500, 'bal'], [180, 'lat'], [640, 'esl']]], [19.9, 41.2, [[-500, 'bal'], [900, 'alb']]], [25, 43, [[-500, 'bal'], [250, 'lat'], [640, 'esl']]], [26, 42, [[-500, 'bal'], [150, 'gri'], [680, 'esl']]], [24, 45.6, [[-500, 'bal'], [190, 'lat'], [1000, 'rum']]], [26.5, 46.8, [[-500, 'bal'], [550, 'esl'], [1200, 'rum']]], [26, 44.6, [[-500, 'bal'], [220, 'lat'], [1050, 'rum']]], [23, 47, [[-500, 'bal'], [220, 'lat'], [1050, 'rum']]],
[22.3, 39.5, [[-500, 'gri'], [0, 'gri']]], [22.3, 37.5, [[-500, 'gri'], [0, 'gri']]], [23, 40.7, [[-500, 'gri'], [0, 'gri']]], [25, 35.2, [[-500, 'gri'], [0, 'gri']]], [27.5, 38.5, [[-500, 'gri'], [1330, 'tur']]], [31, 38.6, [[-500, 'bal'], [-100, 'gri'], [1200, 'tur']]], [30.3, 40.6, [[-500, 'bal'], [-150, 'gri'], [1340, 'tur']]], [28.5, 41.2, [[-500, 'gri'], [1480, 'tur']]], [31, 36.9, [[-500, 'gri'], [1280, 'tur']]], [31.5, 49, [[-500, 'esl'], [0, 'esl']]], [28.5, 50.5, [[-500, 'esl'], [0, 'esl']]]
] } },
scenes: [
{ short: 'Griegos por el mar', title: 'Como ranas alrededor de una charca', polities: { 'Greek City-States': ['Ciudades griegas', GRE, []], 'Phoenicia': '#a07a55', 'Phoenician Colonies': ['Fenicios', '#a07a55', []], 'Carthage': CART, 'Etruscans': '#a5703a', 'Lydia': '#8a8a3a', 'Achaemenid Empire': ['Imperio persa', PERSIA, [[31, 39]]] },
towns: ['atenas', 'esparta', 'corinto', 'mileto', 'siracusa', 'cumas', 'tarento', 'massalia', 'emporion', 'cirene', 'naucratis', 'bizancio', 'olbia', 'cartago', 'roma', 'tiro'],
moves: [
{ path: [[23.6, 38.5, -765], [21, 37, -757], [17.5, 37.8, -750], [15.6, 38.2, -746], [14.05, 40.8, -740]], label: 'de Eubea', color: AZUL, icon: 'barco', until: -640 },
{ path: [[22.7, 38, -738], [20, 38, -736], [15.4, 37.1, -733]], label: 'de Corinto', color: AZUL, icon: 'barco', until: -620 },
{ path: [[25.4, 36.4, -634], [24, 34.4, -632], [21.9, 32.9, -631]], label: 'de Tera', color: AZUL, icon: 'barco', until: -520 },
{ path: [[27.2, 37.5, -640], [26, 39.8, -630], [28.9, 41.1, -625], [30.5, 44, -612], [31.8, 46.5, -600]], label: 'de Mileto', color: AZUL, icon: 'barco', until: -500 },
{ path: [[26.7, 38.7, -606], [23, 36.3, -604], [15.6, 37.9, -602], [10.5, 42.5, -601], [5.4, 43.2, -600]], label: 'de Focea', color: AZUL, icon: 'barco', until: -500 }
],
names: [[27, 34.4, 'cada ciudad, un Estado', -780, -650]],
key: [['area', GRE, 'ciudades griegas'], ['area', CART, 'Cartago'], ['area', '#a5703a', 'etruscos'], ['line', AZUL, 'viaje de colonos']],
sure: 'Las fechas de fundación son las que dieron los historiadores griegos y la excavación las confirma más o menos. Las rutas siguen la costa porque así se navegaba, sin detalle del rumbo. Las manchas de color agrandan ciudades que solo tenían el campo de alrededor.',
sources: ['Greek colonisation', 'Polis', 'Magna Graecia', 'Greek alphabet'],
beats: [
{ from: -775, to: -700, seconds: 12, box: [9, 31, 33, 45], text: 'Grecia es montaña y mar, con poca tierra buena. No hay un rey de todos: cada valle es un Estado. Cuando sobran bocas, una parte de la ciudad se embarca y funda otra.' },
{ from: -700, to: -560, seconds: 12, box: [-2, 29.5, 39, 48.5], text: 'En dos siglos hay cientos de ciudades griegas, de Ucrania a España. Platón lo dirá así: vivimos alrededor del mar «como ranas en torno a una charca».' },
{ from: -560, to: -505, seconds: 10, box: [19, 33.5, 33, 43], text: 'En puertos como Mileto se cruzan mercancías, dioses y opiniones de medio mundo. Allí alguien se pregunta de qué está hecho todo sin recurrir a los dioses: empieza la filosofía.' }
] },

{ short: 'Contra Persia', title: 'Guerra con el imperio más grande', polities: reinos,
towns: ['atenas', 'esparta', 'corinto', 'mileto', 'sardes', 'bizancio', 'susa', 'babilonia', 'persepolis', 'tiro', 'siracusa'],
moves: [
{ path: [[28, 38.4, -480.6], [26.6, 40, -480.5], [26.3, 40.9, -480.45], [24.2, 40.9, -480.4], [22.7, 40.3, -480.35], [22.4, 39.4, -480.3], [22.54, 38.8, -480.25], [23.6, 38.1, -480.2]], label: 'Jerjes', color: MORADO, icon: 'ejercito', width: 5, until: -478 },
{ path: [[27, 40, -480.5], [24.9, 40.2, -480.4], [23.4, 39.2, -480.3], [24.3, 38, -480.24], [23.6, 37.93, -480.15]], label: 'flota persa', color: MORADO, icon: 'barco', until: -478 },
{ path: [[27, 37.3, -490.6], [25, 37.3, -490.5], [24.1, 38.05, -490.4]], label: 'flota de Darío', color: MORADO, icon: 'barco', until: -488 }
],
events: [{ year: -493, at: [27.28, 37.53], text: 'Persia arrasa Mileto', kind: 'batalla', until: -486, pulse: 2 }, { year: -490.4, at: [24, 38.15], text: 'Maratón, 490 a. C.', kind: 'batalla', until: -482, pulse: 2 }, { year: -480.25, at: [22.54, 38.8], text: 'Termópilas', kind: 'batalla', until: -476, pulse: 0.4 }, { year: -480.14, at: [23.55, 37.95], text: 'Salamina, 480 a. C.', kind: 'batalla', until: -470, pulse: 0.4 }, { year: -478.8, at: [23.3, 38.2], text: 'Platea, 479 a. C.', kind: 'batalla', until: -470, pulse: 0.4 }, { year: -431, at: [22.43, 37.08], text: 'Esparta contra Atenas, 431 a 404 a. C.', kind: 'batalla', pulse: 8 }],
key: [['area', PERSIA, 'Imperio persa'], ['area', GRE, 'ciudades griegas'], ['line', MORADO, 'avance persa'], ['battle', '', 'batalla']],
sure: 'Las batallas y su orden están bien documentados, pero casi solo por griegos: de Persia no se conserva su versión. Las cifras enormes de soldados que da Heródoto no se las cree nadie hoy.',
sources: ['Greco-Persian Wars', 'Battle of Salamis', 'Athenian democracy', 'Peloponnesian War'],
beats: [
{ from: -498, to: -487, seconds: 11, box: [18.5, 28, 58, 43], text: 'El Imperio persa va del Indo al Egeo. Unas ciudades griegas se rebelan, Atenas las ayuda, y el rey decide castigarla.' },
{ from: -481, to: -478.5, seconds: 13, box: EGEO, text: 'Jerjes vuelve con un ejército gigantesco y quema Atenas. Pero la flota griega, pagada con plata de las minas y movida por ciudadanos pobres, vence en Salamina.' },
{ from: -478, to: -400, seconds: 13, text: 'Quien rema, vota. Atenas vive su siglo: asamblea, teatro, Partenón, Sócrates. También manda en las demás ciudades y vive de esclavos. Esparta acaba con su poder.' }
] },

{ short: 'Alejandro', title: 'De Grecia al Indo en diez años',
polities: Object.assign({}, reinos, { 'Ptolemaic Kingdom': ['Egipto de los Ptolomeos', EGI, []], 'Seleucid Empire': ['Imperio seléucida', '#5a8f7a', [[47, 34]]], 'Antigonid Macedonia': ['Macedonia', MAC, []], 'Kingdom of Lysimachus': '#7d8b99', 'Maurya Empire': '#c98a3a', 'Greco-Bactrian Kingdom': ['Bactria griega', '#3f8f8a', []], 'Parthian Empire': ['Partos', PERSIA, []], 'Kingdom of Pergamon': '#7d8b99' }),
towns: ['pella', 'atenas', 'sardes', 'tiro', 'alejandria', 'babilonia', 'susa', 'persepolis', 'bactra', 'samarcanda', 'taxila', 'antioquia', 'cartago', 'roma'],
moves: [{ path: [[22.5, 40.8, -334.8], [26.4, 40.2, -334.6], [28, 38.4, -334.4], [30.5, 37, -333.8], [32.8, 39.8, -333.4], [36.1, 36.9, -332.9], [35.3, 33.4, -332], [34.4, 31.4, -331.5], [29.9, 31.2, -331], [35.8, 34, -330.8], [43.3, 36.6, -330.3], [44.4, 32.6, -330.1], [48.2, 32.2, -329.9], [52.8, 30, -329.7], [51.5, 35, -329.4], [59.5, 36.3, -329.2], [62, 33.5, -329], [65.7, 31.7, -328.8], [69.2, 34.9, -328.6], [67, 36.8, -328.3], [67, 39.6, -328], [69.6, 40.3, -327.7], [67, 37, -327], [70, 34.4, -326.5], [73, 33.2, -325.6], [75.4, 31.6, -325.3], [72, 30, -324.8], [68, 25.5, -324.5], [62, 26, -324.2], [55.5, 28.5, -324], [48.3, 32.2, -323.4], [44.42, 32.54, -322.6]], label: 'Alejandro', color: ROJO, icon: 'ejercito', width: 4, until: -300 }],
events: [{ year: -332.9, at: [36.2, 36.85], text: 'Isos, 333 a. C.', kind: 'batalla', until: -322, pulse: 0.6 }, { year: -330.3, at: [43.3, 36.6], text: 'Gaugamela, 331 a. C.', kind: 'batalla', until: -322, pulse: 0.6 }, { year: -329.7, at: [52.89, 29.93], text: 'arde Persépolis, 330 a. C.', kind: 'batalla', until: -318, pulse: 0.6 }, { year: -325.6, at: [73.5, 32.8], text: 'Hidaspes, 326 a. C.', kind: 'batalla', until: -318, pulse: 0.6 }, { year: -322.6, at: [44.42, 32.54], text: 'muere con 32 años, 323 a. C.', kind: 'lugar', until: -300, pulse: 1 }],
key: [['line', ROJO, 'camino de Alejandro'], ['area', MAC, 'su imperio'], ['battle', '', 'batalla'], ['area', EGI, 'reinos de sus generales']],
sure: 'El recorrido es de los mejor conocidos de la Antigüedad, aunque aquí va simplificado. Las fechas tienen precisión de meses. Cuánto cambió la vida de los campesinos de Asia bajo reyes griegos se discute: probablemente poco.',
sources: ['Wars of Alexander the Great', 'Hellenistic period', 'Library of Alexandria', 'Greco-Buddhism'],
beats: [
{ from: -335, to: -330.6, seconds: 12, box: [18, 27, 50, 43], text: 'Macedonia somete a las ciudades griegas y lanza a su rey de 21 años contra Persia. Vence dos veces al Gran Rey y en Egipto funda Alejandría.' },
{ from: -330.6, to: -322.4, seconds: 14, box: [25, 20, 80, 44], text: 'Quema Persépolis, cruza Afganistán y llega a la India, hasta que sus soldados se niegan a seguir. Muere en Babilonia sin dejar heredero capaz.' },
{ from: -320, to: -200, seconds: 13, box: [14, 20, 80, 46], text: 'Sus generales se reparten el botín. Durante siglos el griego une a comerciantes y sabios de Egipto a Afganistán. En Alejandría miden la Tierra, y en Gandhara Buda se esculpe con túnica griega.' }
] },

{ short: 'Roma', title: 'Una ciudad que se tragó el mar',
polities: Object.assign({}, reinos, { 'Roman Empire': ['Imperio romano', ROMA, [[12.8, 43.2], [31, 39]]], 'Ptolemaic Kingdom': ['Egipto', EGI, []], 'Seleucid Empire': ['Seléucidas', '#5a8f7a', []], 'Antigonid Macedonia': ['Macedonia', MAC, []], 'Parthian Empire': ['Partos', PERSIA, []], 'Kingdom of Numidia': '#a07a55', 'Italian City-States': '#c98a3a' }),
towns: ['roma', 'cartago', 'siracusa', 'atenas', 'corinto', 'alejandria', 'massalia', 'milan', 'lyon', 'londres', 'treveris', 'merida', 'antioquia', 'jerusalen', 'tarento', 'efeso', 'emporion'],
moves: [
{ path: [[-1, 37.6, -217.9], [0.5, 40.8, -217.7], [4.7, 44.1, -217.4], [7.3, 45.1, -217.2], [11.3, 43.8, -216.6], [16.1, 41.3, -215.6], [16.8, 39.3, -204], [10.5, 36.5, -202.5]], label: 'Aníbal', color: MORADO, icon: 'ejercito', until: -185 },
{ path: [[7, 44.5, -57.8], [4.9, 46.5, -57.5], [4, 50, -56.6], [1.5, 50.8, -54.8], [2.3, 48, -53], [4.5, 47.54, -51.7]], label: 'César en la Galia', color: ROJO, icon: 'ejercito', until: -25 },
{ path: [[19.6, 45, 101], [22.5, 45, 103], [23.1, 45.6, 106], [28, 41, 113], [40, 38.5, 114.5], [44.5, 32.6, 116]], label: 'Trajano', color: ROJO, icon: 'ejercito', until: 135 }
],
events: [{ year: -146, at: [10.32, 36.85], text: 'Cartago, destruida en 146 a. C.', kind: 'batalla', until: -90, pulse: 8 }, { year: -146, at: [22.88, 37.9], text: 'Corinto también', kind: 'batalla', until: -90, pulse: 8 }, { year: -52, at: [4.5, 47.54], text: 'Alesia, 52 a. C.', kind: 'batalla', until: -10, pulse: 4 }, { year: -31, at: [20.75, 38.93], text: 'Accio, 31 a. C.', kind: 'batalla', until: 20, pulse: 4 }],
key: [['area', ROMA, 'territorio de Roma cada año'], ['area', CART, 'Cartago'], ['line', ROJO, 'campaña romana'], ['line', MORADO, 'Aníbal']],
sure: 'Desde el 300 a. C. las fechas son firmes; lo anterior mezcla historia y leyenda. Las fronteras son las del atlas Cliopatria. En los bordes, Roma mandaba a veces a través de reyes aliados, y el mapa no siempre lo distingue.',
sources: ['Roman Republic', 'Punic Wars', 'Gallic Wars', 'Trajan', 'Slavery in ancient Rome'],
beats: [
{ from: -500, to: -264, seconds: 12, box: [4, 35, 22, 47.5], text: 'Roma es una ciudad más de Italia. Su truco: a los vencidos no les pide dinero, sino soldados, y a algunos les ofrece ser romanos. Nunca le faltan ejércitos.' },
{ from: -264, to: -120, seconds: 13, box: MED, text: 'Vence a Cartago y luego a los reinos griegos. Llegan riquezas y cientos de miles de esclavos. Los campesinos-soldado pierden sus tierras, y la república se envenena.' },
{ from: -90, to: 14, seconds: 12, box: [-10, 28, 43, 54], text: 'Los generales tienen ejércitos propios. César conquista la Galia y después Roma. Tras otra guerra civil, su heredero Augusto manda como rey sin decir la palabra.' },
{ from: 14, to: 125, seconds: 12, box: [-10.5, 26, 48, 55.5], text: 'Dos siglos sin guerras en el interior. De Escocia al Éufrates valen la misma moneda y las mismas leyes. Buena parte del derecho de hoy en Europa y América sale de ahí.' }
] },

{ short: 'El cristianismo', title: 'Una fe que viaja por las calzadas romanas', towns: ['jerusalen', 'antioquia', 'efeso', 'corinto', 'atenas', 'tesalonica', 'roma', 'alejandria', 'cartago', 'hipona', 'lyon', 'bizancio', 'milan', 'treveris', 'merida', 'londres'],
polities: { 'Kingdom of Armenia': ['Armenia', '#a07a55', []] },
areas: [{ label: 'comunidades cristianas', color: '#8a3aa0', names: [[33.6, 39.2, 90], [9.6, 35.7, 270], [-3.6, 40.4, 370], [30.4, 28.6, 290]], grow: 60, at: [[35.2, 31.9, 122, 32], [36.2, 36, 176, 40], [33.2, 35, 122, 48], [32, 38, 256, 50], [28, 38.4, 230, 55], [22.9, 40.6, 122, 52], [22.9, 38, 122, 54], [12.5, 41.9, 108, 55], [30.2, 31, 148, 65], [14.6, 40.9, 122, 80], [36, 40, 297, 110], [38.8, 37.2, 256, 150], [10, 36.5, 216, 170], [4.8, 45.6, 135, 165], [31, 28.5, 202, 210], [32.5, 26, 162, 280], [6.5, 36.2, 230, 230], [-5.5, 37.8, 230, 250], [15, 37.5, 162, 200], [15.8, 41, 176, 220], [10.8, 44.5, 230, 260], [26, 42, 270, 270], [44.5, 40, 256, 301], [43.5, 35.5, 270, 230], [21.9, 32.6, 148, 200], [1.5, 47, 351, 320], [6.6, 49.8, 216, 310], [-1.5, 41, 351, 330], [-7, 41, 256, 360], [19, 45, 324, 310], [15, 44.5, 230, 330], [-1, 52, 270, 350], [2.5, 43.6, 270, 290], [0, 35.7, 230, 330], [21.5, 41.5, 243, 280], [44, 32.5, 230, 260], [39, 14, 230, 335]] }],
moves: [
{ path: [[36.16, 36.2, 47], [33, 35, 47.3], [31, 37, 47.6], [32.5, 37.9, 48], [29, 39, 49.8], [24.4, 41, 50.2], [22.95, 40.6, 50.4], [23.7, 38, 50.7], [22.9, 37.9, 51.3], [27.3, 37.9, 54], [35.2, 31.8, 57.5]], label: 'viajes de Pablo', color: AZUL, icon: 'gente', until: 110 },
{ path: [[34.9, 32.5, 59.7], [30, 36.2, 59.8], [25, 34.8, 59.9], [14.5, 35.9, 60.1], [15.5, 38, 60.2], [12.5, 41.8, 60.3]], label: 'Pablo, preso, a Roma', color: AZUL, icon: 'barco', until: 110 }
],
events: [{ year: 30, at: [35.23, 31.78], text: 'crucifixión de Jesús, hacia el año 30', kind: 'lugar', until: 70, pulse: 8 }, { year: 301, at: [44.4, 40.2], text: 'Armenia, primer reino cristiano', kind: 'lugar', until: 345, pulse: 10 }, { year: 313, at: [9.19, 45.46], text: 'Milán: culto permitido, 313', kind: 'lugar', until: 365, pulse: 10 }, { year: 330, at: [28.98, 41.01], text: 'nueva capital, 330', kind: 'lugar', until: 372, pulse: 10 }, { year: 380, at: [22.95, 40.63], text: 'religión oficial, 380', kind: 'lugar', pulse: 10 }],
key: [['area', '#8a3aa0', 'zona con comunidades cristianas'], ['line', AZUL, 'viajes de Pablo'], ['dot', '#123f4e', 'decisión de gobierno']],
sure: 'Las manchas marcan regiones con comunidades conocidas en esas fechas, no que todos fueran cristianos: hasta el siglo IV fueron una minoría. Los viajes de Pablo salen de los Hechos de los Apóstoles y de sus cartas, y las fechas pueden variar unos años.',
sources: ['Christianity in the Roman Empire', 'Paul the Apostle', 'Edict of Milan', 'Edict of Thessalonica', 'Christianization of Armenia'],
beats: [
{ from: 29, to: 62, seconds: 13, box: [11, 29.5, 39, 43.5], text: 'Empieza como un grupo judío de Jerusalén. Pablo decide que no hace falta ser judío para entrar, escribe en griego y viaja de puerto en puerto. Las calzadas y la paz romanas hacen el resto.' },
{ from: 62, to: 300, seconds: 12, box: [-10, 25, 48, 52], text: 'Atrae a mujeres, esclavos y artesanos de ciudad: se ayudan entre ellos, cuidan a los enfermos y prometen otra vida. A temporadas los persiguen.' },
{ from: 300, to: 395, seconds: 13, text: 'Constantino la permite y la favorece. Setenta años después es la única religión legal. Los templos se cierran, los obispos heredan el poder de los gobernadores, y Europa será cristiana.' }
] },

{ short: 'Se parte en dos', title: 'Cae Occidente, sigue Oriente', towns: ['roma', 'bizancio', 'ravena', 'milan', 'cartago', 'alejandria', 'antioquia', 'paris', 'treveris', 'londres', 'sirmio', 'atenas', 'tesalonica', 'jerusalen', 'merida', 'hipona'],
polities: { 'Roman Empire': ['Imperio romano', ROMA, [[12.8, 43.2]]], 'Western Roman Empire': ['Occidente', ROMA, []], 'Eastern Roman Empire': ['Oriente (Bizancio)', '#7b4fa0', [[31, 39], [22.5, 41.8]]], 'Huns': '#6a5a4a', 'Hunnic Empire': ['Hunos', '#6a5a4a', []], 'Vandals': '#5d7a3a', 'Vandal Kingdom': ['Vándalos', '#5d7a3a', []], 'Visigoths': '#8a7a4c', 'Visigothic Kingdom': ['Visigodos', '#8a7a4c', []], 'Ostrogoths': '#4f8f7a', 'Ostrogothic Kingdom': ['Ostrogodos', '#4f8f7a', []], 'Kingdom of the Franks': ['Francos', '#5b7088', []], 'Salian Franks': ['Francos', '#5b7088', []], 'Kingdom of the Suebi': '#3f7f93', 'Alans': '#8a6d3b', 'Lombards': ['Lombardos', '#a07a55', []], 'Kingdom of the Lombards': ['Lombardos', '#a07a55', []], 'Avar Khaganate': ['Ávaros', '#6a5a4a', []], 'Sasanian Empire': ['Persia sasánida', '#8a62a8', []], 'Brythons': '#4f8f5b', 'Byzantine Empire': ['Bizancio', '#7b4fa0', [[31, 39], [23, 41]]], 'Rashidun Caliphate': ['Califato árabe', '#2f8a5b', []] },
moves: [
{ path: [[45, 47.5, 370], [35, 47, 375], [28, 46, 395], [21, 46.8, 430], [12, 48.7, 450.5], [4, 48.9, 451.5]], label: 'hunos', color: NEGRO, icon: 'ejercito', until: 460 },
{ path: [[29, 46, 376], [27, 43, 377], [26.55, 41.67, 378.6], [22.5, 38, 396], [15, 45.5, 402], [12.5, 41.9, 410.6], [3, 43.5, 413], [1.4, 43.6, 418]], label: 'godos', color: '#5a3f08', icon: 'gente', until: 470 },
{ path: [[8.3, 50, 406.9], [2, 47, 408], [-3.7, 42, 410], [-5.6, 36.1, 429], [7.3, 36.9, 431], [10.3, 36.8, 439], [12.4, 41.7, 455]], label: 'vándalos', color: '#38541b', icon: 'gente', until: 480 },
{ path: [[8.8, 54, 449], [4, 53, 452], [1.4, 51.5, 456]], label: 'anglos y sajones', color: '#1d5264', icon: 'barco', until: 560 },
{ path: [[28.8, 40.9, 533.4], [21.5, 36.4, 533.5], [11, 35.6, 533.7], [10.4, 36.7, 534], [14.5, 37.6, 535.5], [12.5, 41.8, 536.9], [12.2, 44.3, 540.4]], label: 'Belisario', color: '#5a2f80', icon: 'barco', width: 4, until: 575 },
{ path: [[26, 48.5, 560], [25, 45, 575], [22.5, 42.5, 590], [22, 39.5, 610], [22.2, 37.5, 630]], label: 'eslavos', color: '#5a3a80', icon: 'gente', width: 5, rough: true }
],
events: [{ year: 378.6, at: [26.55, 41.67], text: 'Adrianópolis, 378', kind: 'batalla', until: 398, pulse: 4 }, { year: 410.6, at: [12.49, 41.9], text: 'los godos saquean Roma, 410', kind: 'batalla', until: 440, pulse: 4 }, { year: 476, at: [12.2, 44.42], text: 'depuesto el último emperador, 476', kind: 'lugar', until: 520, pulse: 8 }, { year: 541, at: [32.5, 31], text: 'peste, 541', kind: 'batalla', until: 580, pulse: 6 }],
key: [['area', ROMA, 'Occidente'], ['area', '#7b4fa0', 'Oriente'], ['line', NEGRO, 'pueblo o ejército en marcha'], ['flow', '#5a3a80', 'migración poco documentada']],
sure: 'Los años de batallas y saqueos son seguros. De las migraciones se discute casi todo: cuánta gente era, si eran un pueblo o un ejército, y cuánto fue invasión y cuánto pacto. Las líneas muestran el orden de los hechos.',
sources: ['Fall of the Western Roman Empire', 'Migration Period', 'Justinian I', 'Plague of Justinian', 'Slavic migrations to Southeastern Europe'],
beats: [
{ from: 368, to: 412, seconds: 12, box: [-9, 32, 47, 54], text: 'Los hunos empujan a los godos, que piden refugio dentro del Imperio. Los tratan tan mal que se rebelan, y en 410 saquean Roma.' },
{ from: 412, to: 480, seconds: 13, box: [-10.5, 31, 42, 55], text: 'Occidente pierde provincias, y con ellas los impuestos para pagar ejércitos. En 476 nadie se molesta en nombrar otro emperador. Oriente, más rico, dura mil años más.' },
{ from: 530, to: 580, seconds: 12, box: [-10, 28, 46, 49], text: 'Justiniano recupera África e Italia y recopila el derecho romano, base del nuestro. Entonces llega la peste, y las guerras dejan Italia en ruinas.' },
{ from: 580, to: 645, seconds: 11, box: [8, 30, 48, 50], text: 'Los eslavos se instalan en los Balcanes. Bizancio se encoge, deja el latín y habla solo griego. Seguirá llamándose «Imperio de los romanos» hasta 1453.' }
] },

{ short: 'Lo que queda', title: 'Del latín a cinco lenguas nacionales', field: 'lenguas', towns: ['roma', 'atenas', 'paris', 'madrid', 'lisboa', 'bucarest', 'londres', 'bizancio', 'milan', 'barcelona', 'sofia'],
key: [['area', '#c23b2e', 'latín'], ['area', '#3f72b0', 'griego'], ['area', '#7d5aa0', 'lenguas eslavas'], ['town', '', 'ciudad']],
sure: 'Las lenguas no cambian de un día para otro ni tienen bordes limpios: las fechas de cada lugar son una estimación mía. «Italiano» agrupa hablas muy distintas entre sí. El origen del rumano al norte del Danubio se discute.',
sources: ['Romance languages', 'Vulgar Latin', 'Oaths of Strasbourg', 'Origin of the Romanians', 'Anglo-Saxon settlement of Britain'],
beats: [
{ from: -400, to: 250, seconds: 13, box: [-10.5, 34.5, 32.5, 53.5], text: 'Roma no enseñaba latín: la gente lo aprendía para prosperar. Así se perdieron el etrusco, el galo y el ibérico. En Oriente nadie cambió el griego, que daba más prestigio.' },
{ from: 400, to: 800, seconds: 12, text: 'Donde entraron pocos germanos, siguió el latín. En Inglaterra, el Rin y los Balcanes llegó gente suficiente para cambiar de lengua. Por eso Rumanía quedó como una isla latina.' },
{ from: 800, to: 1450, seconds: 12, text: 'Sin escuelas ni viajes, el latín de cada región se vuelve distinto. En el siglo IX ya hay que traducir los sermones para que la gente los entienda.' },
{ from: 1500, to: 2020, seconds: 12, text: 'Hoy unos 900 millones de personas hablan lenguas hijas del latín, la mayoría en América. Y hasta el inglés, que no lo es, tomó de él más de la mitad de sus palabras, muchas a través del francés.' }
] }
] };
})();
