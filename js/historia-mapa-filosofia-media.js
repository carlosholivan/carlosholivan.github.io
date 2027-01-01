/* From Athens to Baghdad, Toledo and Paris. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var ARA = '#2f8a5b', BIZ = '#8f4f86', CRI = '#5a78c4';
var TODO = [-10, 24, 68, 54], ESTE = [26, 24, 70, 43], OESTE = [-10, 30, 20, 54];
(window.RELATOS = window.RELATOS || {})['filosofia-media'] = {
title: 'Filósofos del islam, judíos y cristianos', maps: ['islam', 'europa', 'oeste', 'oriente'], rank: 2,
lead: 'Aristóteles viaja de Atenas a Bagdad, de Bagdad a Toledo y de Toledo a París. Cinco mapas.',
towns: [
[29.92, 31.2, [[-331, 'Alejandría', 4]], 'aleja'], [38.79, 37.16, [[-100, 'Edesa', 3], [1200, '', 0]], 'edesa'], [41.22, 37.07, [[350, 'Nísibis', 3], [900, '', 0]], 'nisi'], [48.52, 32.28, [[270, 'Gundeshapur', 3], [950, '', 0]], 'gunde'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1453, 'Estambul', 5]], 'const'], [37.16, 36.2, [[-300, 'Alepo', 4]], 'alepo'], [47.78, 30.5, [[636, 'Basora', 4]], 'basora'],
[64.42, 39.77, [[700, 'Bujará', 4]], 'bujara'], [48.52, 34.8, [[-700, 'Hamadán', 3]], 'hama'], [59.55, 36.3, [[820, 'Tus', 3], [1400, '', 0]], 'tus'], [51.67, 32.65, [[640, 'Isfahán', 4]], 'isfa'], [58.8, 36.2, [[500, 'Nishapur', 4], [1230, '', 0]], 'nisha'],
[-4.78, 37.89, [[-150, 'Córdoba', 5], [1300, 'Córdoba', 3]], 'cordoba'], [-0.88, 41.65, [[-14, 'Zaragoza', 3]], 'zgz'], [-3.6, 37.18, [[1013, 'Granada', 4]], 'granada'], [-7.98, 31.63, [[1070, 'Marrakech', 4]], 'marra'], [-4.02, 39.86, [[-100, 'Toledo', 4]], 'toledo'], [-4.42, 36.72, [[-700, 'Málaga', 3]], 'malaga'], [31.24, 30.04, [[969, 'El Cairo', 5]], 'cairo'], [-5, 34.05, [[789, 'Fez', 4]], 'fez'],
[2.35, 48.86, [[200, 'París', 5]], 'paris'], [0.75, 49.2, [[1034, 'Bec', 2], [1400, '', 0]], 'bec'], [1.08, 51.28, [[50, 'Canterbury', 3]], 'cant'], [-1.26, 51.75, [[1167, 'Oxford', 4]], 'oxford'], [11.34, 44.49, [[1088, 'Bolonia', 4]], 'bolonia'], [6.96, 50.94, [[50, 'Colonia', 4]], 'colonia'], [14.25, 40.85, [[-600, 'Nápoles', 4]], 'napoles'], [13.36, 38.12, [[-700, 'Palermo', 4]], 'palermo'], [11.26, 43.77, [[1000, 'Florencia', 4]], 'flor'], [10.1, 35.68, [[670, 'Kairuán', 3]], 'kai'], [10.18, 36.8, [[1230, 'Túnez', 4]], 'tunez'], [52.5, 29.6, [[700, 'Shiraz', 3]], 'shiraz']
],
scenes: [
{ short: 'Los traductores', title: 'Libros por su peso en oro', towns: ['aleja', 'edesa', 'nisi', 'gunde', 'bagdad', 'const', 'alepo', 'basora'],
polities: { 'Umayyad Caliphate': ['Califato omeya', ARA, []], 'Abbasid Caliphate': ['Califato abasí', ARA, []], 'Byzantine Empire': ['Imperio bizantino', BIZ, []], 'Sasanian Empire': ['Imperio sasánida', '#c07a2a', []], 'Eastern Roman Empire': ['Imperio bizantino', BIZ, []] },
moves: [
{ path: [[30, 31.4, 540], [36, 35.5, 570], [41, 37, 600]], label: 'del griego al siríaco', color: AZUL, icon: 'gente', rough: true, width: 5, until: 760 },
{ path: [[41.2, 37, 770], [43, 35.5, 785], [44.3, 33.5, 800]], label: 'del siríaco al árabe', color: VERDE, icon: 'gente', width: 6, until: 930 },
{ path: [[29.2, 40.9, 815], [36, 38.5, 820], [44.2, 33.6, 830]], label: 'manuscritos de Bizancio', color: MORADO, icon: 'gente', width: 5 }
],
events: [{ year: 832, at: [44.4, 33.3], text: 'la Casa de la Sabiduría', kind: 'lugar', pulse: 15 }],
key: [['line', AZUL, 'griego a siríaco'], ['line', VERDE, 'siríaco a árabe'], ['line', MORADO, 'libros comprados']],
sure: 'El movimiento de traducción está muy bien documentado. La Casa de la Sabiduría fue, seguro, una biblioteca de palacio; si además era una academia, como se suele contar, se discute.',
sources: ['Graeco-Arabic translation movement', 'House of Wisdom', 'Hunayn ibn Ishaq', 'School of Nisibis', 'Al-Kindi', 'Academy of Gondishapur'],
beats: [
{ from: 530, to: 765, seconds: 12, box: ESTE, text: 'En Occidente se pierde el griego. En Siria, los cristianos lo siguen copiando y lo pasan a su lengua, el siríaco. Traducen a Aristóteles para discutir mejor sobre Cristo.' },
{ from: 770, to: 950, seconds: 14, text: 'En Bagdad, los califas pagan traductores. El mejor es un cristiano, Hunayn, que recorre tres países buscando un libro de Galeno. Al-Kindi, árabe y musulmán, escribe: no nos avergoncemos de tomar la verdad venga de donde venga, aunque sea de pueblos lejanos.' }
] },
{ short: 'Avicena y Al-Ghazali', title: 'Un hombre que flota en el aire', towns: ['bujara', 'hama', 'tus', 'isfa', 'nisha', 'bagdad', 'alepo', 'basora', 'gunde', 'shiraz'],
polities: { 'Abbasid Caliphate': ['Califato', ARA, []], 'Samanid Empire': ['Samánidas', '#7aa06a', []], 'Buyid Dynasty': ['Buyíes', '#c9a24a', []], 'Ghaznavid Empire': ['Gaznavíes', '#a3764a', []], 'Great Seljuk Empire': ['Selyúcidas', '#4f8f9a', []], 'Fatimid Caliphate': ['Fatimíes', '#5b8fb0', []] },
moves: [
{ path: [[44.5, 33.5, 941], [40, 35.5, 942], [37.3, 36.2, 943]], label: 'Al-Farabi', color: MORADO, icon: 'gente', width: 5, until: 990 },
{ path: [[64.4, 39.6, 999], [60.6, 42, 1002], [55, 37, 1012], [51.5, 35.6, 1014], [48.6, 34.9, 1015], [51.6, 32.8, 1024]], label: 'Avicena, de corte en corte', color: ROJO, icon: 'gente', width: 6, until: 1070 },
{ path: [[59.5, 36.2, 1085], [52, 35.5, 1090], [44.6, 33.4, 1091], [37, 33.3, 1096], [36, 31.8, 1097]], label: 'Al-Ghazali deja la cátedra', color: AZUL, icon: 'gente', width: 6 }
],
key: [['line', MORADO, 'Al-Farabi'], ['line', ROJO, 'Avicena'], ['line', AZUL, 'Al-Ghazali']],
sure: 'Los viajes de Avicena los cuenta él mismo en su autobiografía. Que Al-Ghazali acabara con la ciencia en el islam es una idea muy repetida que los historiadores de hoy rechazan: se siguió investigando durante siglos.',
sources: ['Al-Farabi', 'Avicenna', 'Floating man', 'Al-Ghazali', 'The Incoherence of the Philosophers', 'Brethren of Purity', 'Omar Khayyam'],
beats: [
{ from: 935, to: 1045, seconds: 14, box: ESTE, text: 'Avicena, médico de príncipes, escribe de noche con vino al lado. Imagina un hombre creado de golpe, flotando en el aire, sin ver ni tocar nada. ¿Sabría que existe? Sí. Entonces el alma no es el cuerpo. Descartes dirá algo parecido seiscientos años después.' },
{ from: 1050, to: 1125, seconds: 13, text: 'Al-Ghazali es el profesor más famoso de Bagdad. Un día se queda sin voz delante de la clase. Duda de todo, hasta de los sentidos, regala su dinero y se va once años con los místicos. Su libro contra los filósofos se llama «La incoherencia».' }
] },
{ short: 'Al-Ándalus', title: 'Dos cordobeses en la misma calle', towns: ['cordoba', 'zgz', 'granada', 'marra', 'toledo', 'malaga', 'cairo', 'fez', 'bagdad', 'palermo'],
polities: { 'Almoravid Dynasty': ['Almorávides', ARA, []], 'Almohad Caliphate': ['Almohades', '#4f8f6a', []], 'Kingdom of Castile': ['Castilla', '#c9a24a', []], 'Crown of Aragon': ['Aragón', '#c9704a', []], 'Kingdom of Portugal': ['Portugal', '#5b8fb0', []], 'Ayyubid Sultanate': ['Ayubíes', '#7aa06a', []], 'Fatimid Caliphate': ['Fatimíes', '#5b8fb0', []], 'Kingdom of Sicily': ['Sicilia', CRI, []] },
moves: [
{ path: [[-4.8, 37.7, 1160], [-5, 34.2, 1161], [3, 36.5, 1165], [20, 33, 1166], [31, 30.2, 1168]], label: 'Maimónides huye', color: AZUL, icon: 'barco', width: 6 },
{ path: [[-4.7, 37.6, 1195], [-5.5, 35, 1196], [-7.9, 31.9, 1197]], label: 'Averroes, desterrado', color: ROJO, icon: 'gente', width: 6 }
],
events: [{ year: 1045, at: [-0.88, 41.65], text: 'Ibn Gabirol', kind: 'lugar', until: 1120, pulse: 12 }, { year: 1169, at: [-7.98, 31.63], text: 'el califa pide que expliquen a Aristóteles', kind: 'lugar', until: 1192, pulse: 6 }],
key: [['line', AZUL, 'Maimónides'], ['line', ROJO, 'Averroes']],
sure: 'Las dos vidas están bien documentadas. No hay pruebas de que Averroes y Maimónides se conocieran, aunque nacieron en la misma ciudad con doce años de diferencia.',
sources: ['Averroes', 'Maimonides', 'Ibn Tufail', "Hayy ibn Yaqdhan", 'Solomon ibn Gabirol', 'The Guide for the Perplexed', 'Almohad Caliphate'],
beats: [
{ from: 1040, to: 1165, seconds: 13, box: [-10, 29, 34, 45], text: 'Ibn Tufail escribe la historia de un niño criado por una gacela en una isla desierta. Solo, mirando, descubre la ciencia y a Dios. El libro se traducirá en Inglaterra y quizá lo leyó quien escribió «Robinson Crusoe».' },
{ from: 1168, to: 1215, seconds: 14, text: 'Averroes, juez y médico, explica a Aristóteles línea a línea: la verdad no puede ir contra la verdad. Le queman los libros. Maimónides, judío, huye de los mismos fanáticos y cura al visir de Saladino. Dice que de Dios solo podemos saber lo que no es.' }
] },
{ short: 'Toledo y París', title: 'Aristóteles entra en la universidad', towns: ['toledo', 'palermo', 'paris', 'bec', 'cant', 'oxford', 'bolonia', 'colonia', 'napoles', 'cordoba', 'const'],
polities: { 'Kingdom of France': ['Francia', CRI, []], 'Kingdom of England': ['Inglaterra', '#c9709a', []], 'Holy Roman Empire': ['Sacro Imperio', '#c9a24a', []], 'Kingdom of Castile': ['Castilla', '#d08a1e', []], 'Crown of Castile': ['Castilla', '#d08a1e', []], 'Almohad Caliphate': ['Almohades', ARA, []], 'Kingdom of Sicily': ['Sicilia', '#7aa06a', []], 'Byzantine Empire': ['Bizancio', BIZ, []], 'Latin Empire': ['Imperio latino', BIZ, []], 'Crown of Aragon': ['Aragón', '#c9704a', []] },
moves: [
{ path: [[-4, 40, 1150], [-1.5, 43.3, 1180], [1, 46.5, 1200], [2.3, 48.7, 1210]], label: 'del árabe al latín', color: VERDE, icon: 'gente', width: 7, until: 1290 },
{ path: [[13.4, 38.3, 1160], [12, 43, 1190], [6, 47, 1215], [2.6, 48.7, 1225]], label: 'por Sicilia', color: VERDE, icon: 'gente', width: 5, until: 1290 },
{ path: [[14.2, 41, 1244], [11, 45, 1244.6], [2.6, 48.6, 1245], [6.8, 50.9, 1248]], label: 'Tomás de Aquino', color: AZUL, icon: 'gente', width: 5, until: 1300 }
],
events: [{ year: 1078, at: [0.75, 49.2], text: 'Anselmo prueba a Dios con una frase', kind: 'lugar', until: 1130, pulse: 12 }, { year: 1119, at: [2.35, 48.86], text: 'Abelardo y Eloísa', kind: 'lugar', until: 1165, pulse: 12 }, { year: 1277.2, at: [2.35, 48.86], text: 'el obispo prohíbe 219 ideas, 1277', kind: 'batalla', until: 1310, pulse: 6 }, { year: 1323, at: [-1.26, 51.75], text: 'Ockham', kind: 'lugar', pulse: 8 }],
key: [['line', VERDE, 'traducciones'], ['line', AZUL, 'Tomás de Aquino']],
sure: 'Hechos bien conocidos. En Toledo no hubo una escuela con edificio, como dice el nombre «Escuela de Traductores», sino varias generaciones de equipos. También se tradujo directamente del griego.',
sources: ['Toledo School of Translators', 'Scholasticism', 'Anselm of Canterbury', 'Peter Abelard', 'Thomas Aquinas', 'Condemnations of 1210–1277', 'William of Ockham'],
beats: [
{ from: 1070, to: 1205, seconds: 14, box: OESTE, text: 'En Toledo, un judío lee el árabe en voz alta en castellano y un clérigo lo escribe en latín. Así vuelve Aristóteles a Europa, con Avicena y Averroes de profesores. En París, Abelardo enseña a dudar, se enamora de su alumna Eloísa y el tío de ella lo manda castrar.' },
{ from: 1210, to: 1340, seconds: 15, text: 'La Iglesia prohíbe a Aristóteles, y luego lo hace obligatorio. Tomás de Aquino demuestra que fe y razón pueden ir juntas, en tres mil páginas. Poco antes de morir ve algo en misa y deja de escribir: todo me parece paja, dice. Ockham recorta: no multipliques las cosas sin necesidad.' }
] },
{ short: 'Dos finales', title: 'Ibn Jaldún y Florencia', towns: ['tunez', 'cairo', 'fez', 'granada', 'flor', 'const', 'shiraz', 'isfa', 'paris', 'oxford', 'alepo', 'bolonia'],
polities: { 'Ottoman Empire': ['Otomanos', '#4f9a63', []], 'Mamluk Sultanate': ['Mamelucos', '#c9a24a', []], 'Byzantine Empire': ['Bizancio', BIZ, []], 'Safavid Dynasty': ['Persia', '#2f8f8a', []], 'Timurid Empire': ['Timuríes', '#a3764a', []], 'Hafsid Dynasty': ['Hafsíes', '#7aa06a', []], 'Republic of Florence': ['Florencia', CRI, []], 'Marinid Sultanate': ['Meriníes', '#c9704a', []] },
moves: [
{ path: [[10, 36.6, 1352], [-4.8, 34, 1354], [-3.7, 37, 1363], [1, 35, 1375], [10, 36.5, 1379], [31, 30.2, 1383]], label: 'Ibn Jaldún', color: VERDE, icon: 'gente', width: 6, until: 1450 },
{ path: [[28.8, 40.8, 1438], [22, 36.5, 1438.5], [13, 43.5, 1439], [11.4, 43.8, 1439.5]], label: 'los griegos llevan a Platón', color: MORADO, icon: 'barco', width: 6, until: 1560 }
],
events: [{ year: 1486, at: [12.48, 41.9], text: 'Pico: la dignidad del ser humano', kind: 'lugar', until: 1560, pulse: 8 }, { year: 1620, at: [52.5, 29.6], text: 'Mulla Sadra: el ser es movimiento', kind: 'lugar', pulse: 8 }],
key: [['line', VERDE, 'Ibn Jaldún'], ['line', MORADO, 'sabios de Constantinopla']],
sure: 'Hechos documentados. Que la caída de Constantinopla «causara» el Renacimiento es exagerado: los griegos llegaban a Italia desde medio siglo antes.',
sources: ['Ibn Khaldun', 'Muqaddimah', 'Gemistos Plethon', 'Marsilio Ficino', 'Giovanni Pico della Mirandola', 'Mulla Sadra', 'Renaissance humanism'],
beats: [
{ from: 1345, to: 1440, seconds: 14, box: [-10, 26, 60, 50], text: 'La peste mata a los padres de Ibn Jaldún. Ha visto subir y caer reinos y busca la ley: los pueblos duros y unidos conquistan; sus nietos se ablandan en palacio, suben los impuestos, y llegan otros. Es la primera teoría social de la historia.' },
{ from: 1445, to: 1645, seconds: 13, text: 'Un sabio bizantino de barba blanca habla de Platón en Florencia, y los Médici fundan una academia. En Persia, a la vez, la filosofía sigue viva: para Mulla Sadra nada está quieto por dentro, hasta una piedra está llegando a ser.' }
] }
] };
})();
