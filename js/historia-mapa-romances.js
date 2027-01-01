/* Latin and its daughters: Spanish, Portuguese, Catalan, French, Italian, Romanian. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var CAS = '#d08a1e', CAT = '#d9b310', GAL = '#3f8fb5', LEO = '#9aa04a', FRA = '#5a78c4', OCC = '#b5638f', ITA = '#4f9a63', RUM = '#8a6fc0', LAT = '#c9709a', ARA = '#2f8a5b';
var IBERIA = [-10.2, 35.3, 5, 44.6], TIERRA = [-122, -42, 130, 58];
(window.RELATOS = window.RELATOS || {})['romances'] = {
title: 'Del latín al español y sus hermanas', maps: ['mundo', 'europa', 'oeste', 'iberia'], rank: 2,
lead: 'Cómo el habla de los soldados romanos acabó siendo la lengua de más de novecientos millones de personas. Cinco mapas.',
towns: [
[12.48, 41.9, [[-700, 'Roma', 5]], 'roma'], [10.32, 36.85, [[-800, 'Cartago', 4], [700, '', 0]], 'cartago'], [2.35, 48.86, [[200, 'París', 4]], 'paris'], [4.83, 45.76, [[-40, 'Lyon', 4]], 'lyon'], [-4.78, 37.89, [[-150, 'Córdoba', 4]], 'cordoba'], [1.25, 41.12, [[-200, 'Tarragona', 4]], 'tarra'], [14.49, 40.75, [[-300, 'Pompeya', 2], [79, '', 0]], 'pompeya'], [23.3, 45.5, [[106, 'Sarmizegetusa', 3], [400, '', 0]], 'sarmi'], [28.97, 41.01, [[330, 'Constantinopla', 5], [1930, 'Estambul', 5]], 'const'],
[7.75, 48.58, [[300, 'Estrasburgo', 3]], 'estras'], [0.69, 47.39, [[300, 'Tours', 3]], 'tours'], [1.44, 43.6, [[300, 'Toulouse', 4]], 'toulouse'], [11.26, 43.77, [[1000, 'Florencia', 4]], 'flor'], [13.75, 41.5, [[529, 'Montecassino', 2]], 'monte'], [-2.87, 42.33, [[800, 'San Millán', 2]], 'millan'],
[-3.7, 42.34, [[884, 'Burgos', 3]], 'burgos'], [-4.02, 39.86, [[-100, 'Toledo', 4]], 'toledo'], [-5.98, 37.39, [[-200, 'Sevilla', 4]], 'sevilla'], [-8.54, 42.88, [[830, 'Santiago', 3]], 'santiago'], [-9.14, 38.72, [[-200, 'Lisboa', 4]], 'lisboa'], [2.17, 41.38, [[0, 'Barcelona', 4]], 'barna'], [-0.38, 39.47, [[-138, 'Valencia', 4]], 'valencia'], [-3.6, 37.18, [[1013, 'Granada', 4]], 'granada'], [-5.66, 40.96, [[100, 'Salamanca', 3]], 'sala'], [-5.57, 42.6, [[70, 'León', 3]], 'leon'], [-0.88, 41.65, [[-14, 'Zaragoza', 3]], 'zgz'],
[-3.7, 40.41, [[1561, 'Madrid', 5]], 'madrid'], [-69.9, 18.5, [[1498, 'Santo Domingo', 3]], 'sd'], [-99.13, 19.43, [[1522, 'México', 5]], 'mexico'], [-77.03, -12.05, [[1535, 'Lima', 5]], 'lima'], [-58.38, -34.6, [[1580, 'Buenos Aires', 5]], 'ba'], [-74.07, 4.71, [[1538, 'Bogotá', 4]], 'bogota'], [-46.6, -23.5, [[1554, 'São Paulo', 5]], 'sp'], [-71.2, 46.8, [[1608, 'Quebec', 4]], 'quebec'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [13.23, -8.84, [[1576, 'Luanda', 4]], 'luanda'], [15.3, -4.32, [[1881, 'Kinsasa', 5]], 'kin'], [-17.4, 14.7, [[1857, 'Dakar', 4]], 'dakar'], [-118.2, 34.05, [[1781, 'Los Ángeles', 4]], 'la'], [8.78, 3.75, [[1827, 'Malabo', 2]], 'malabo']
],
scenes: [
{ short: 'El latín de la calle', title: 'Nadie hablaba como Cicerón', towns: ['roma', 'cartago', 'lyon', 'cordoba', 'tarra', 'pompeya', 'sarmi', 'paris'],
polities: { 'Roman Republic': ['Roma', LAT, []], 'Roman Empire': ['Imperio romano', LAT, [[4, 51]]] },
areas: [{ label: 'se sigue hablando griego', color: '#8a6fc0', grow: 60, names: [[27, 37, -60]], at: [[22.5, 38.5, 300, -250], [30, 38.8, 380, -250], [36.5, 35, 220, -250], [31, 30.5, 180, -250]] }],
moves: [
{ path: [[12.5, 42, -215], [4, 43.3, -212], [1.2, 41.1, -205], [-4.7, 37.9, -150]], label: 'legiones y colonos', color: ROJO, icon: 'ejercito', width: 6, until: 20 },
{ path: [[12.5, 42.5, -60], [5, 45.5, -57], [2.3, 48.8, -50]], label: '', color: ROJO, icon: 'ejercito', width: 6, until: 60 },
{ path: [[16, 43, 101], [21, 44.3, 102], [23.3, 45.5, 106]], label: 'Trajano en Dacia', color: ROJO, icon: 'ejercito', width: 5, until: 220 }
],
key: [['area', LAT, 'Roma'], ['area', '#8a6fc0', 'mitad griega']],
sure: 'El latín hablado se conoce por pintadas, cartas y listas de errores, como el «Appendix Probi». Muchas lenguas de antes, como el íbero, el galo o el púnico, aguantaron siglos en el campo.',
sources: ['Vulgar Latin', 'Romanization (cultural)', 'Appendix Probi', 'Latin', 'Roman Dacia'],
beats: [
{ from: -230, to: 40, seconds: 12, box: [-9, 33, 32, 50], text: 'Los libros dicen equus. Los soldados dicen caballus, que era el jamelgo de carga. Gana el jamelgo: de ahí caballo, cheval, cavallo, cal. Las lenguas romances no vienen del latín de los libros, vienen del de la taberna.' },
{ from: 50, to: 420, seconds: 13, text: 'En las paredes de Pompeya ya se escriben faltas que son el futuro. La gente deja de pronunciar las emes finales y pone delante un «ille», ese, que acabará siendo el, il, le. En Oriente se sigue hablando griego, y allí el latín no cuaja.' }
] },
{ short: 'Se dejan de entender', title: 'El día en que hubo que traducir', towns: ['roma', 'paris', 'tours', 'estras', 'toulouse', 'millan', 'monte', 'cordoba', 'toledo', 'const', 'flor'],
areas: [
{ label: 'francés', color: FRA, grow: 150, names: [[1.5, 49.6, 800]], at: [[1.5, 48.6, 270, 500], [5, 47.3, 180, 500], [-0.5, 46.8, 170, 500]] },
{ label: 'occitano', color: OCC, grow: 150, names: [[1.8, 44.9, 830]], at: [[1.5, 44.3, 200, 500], [4.8, 44, 150, 500]] },
{ label: 'catalán', color: CAT, grow: 130, names: [[3.6, 41.4, 880]], at: [[1.9, 42, 100, 560]] },
{ label: 'romances del norte', color: CAS, grow: 130, names: [[-5, 43.9, 850]], at: [[-7.8, 42.7, 110, 550], [-5.5, 42.8, 110, 550], [-3.2, 42.6, 90, 560], [-0.6, 42.5, 70, 560]] },
{ label: 'árabe y romance andalusí', color: ARA, grow: 120, names: [[-4.2, 38.8, 830]], at: [[-5, 38, 250, 715], [-1, 39, 190, 715], [-4, 40, 170, 715], [-8, 38.8, 140, 715]] },
{ label: 'italianos', color: ITA, grow: 150, names: [[11.5, 43.8, 800]], at: [[10, 45, 190, 500], [12, 42.8, 160, 500], [15, 41, 150, 500], [16.3, 39.2, 90, 500]] },
{ label: 'rumano, sin escribir', color: RUM, grow: 150, names: [[24.5, 46.2, 700]], at: [[24.5, 45, 230, 450], [22, 43, 150, 450, 950]] }],
events: [{ year: 813, at: [0.69, 47.39], text: 'concilio de Tours: predicad en lengua del pueblo', kind: 'lugar', until: 930, pulse: 20 }, { year: 842, at: [7.75, 48.58], text: 'Juramentos de Estrasburgo', kind: 'lugar', until: 1000, pulse: 20 }, { year: 960, at: [13.75, 41.5], text: 'primera frase italiana', kind: 'lugar', pulse: 15 }, { year: 1000, at: [-2.87, 42.33], text: 'glosas de San Millán', kind: 'lugar', pulse: 15 }],
key: [['area', FRA, 'francés'], ['area', OCC, 'occitano'], ['area', CAS, 'romances del norte de Iberia'], ['area', ITA, 'hablas italianas'], ['area', RUM, 'rumano']],
sure: 'Los textos y sus fechas son seguros. Los bordes son una simplificación: se pasaba de un habla a otra poco a poco, de pueblo en pueblo. Dónde se formó el rumano, al norte o al sur del Danubio, se discute mucho y tiene carga política.',
sources: ['Romance languages', 'Oaths of Strasbourg', 'Council of Tours', 'Glosas Emilianenses', 'Placiti Cassinesi', 'Origin of the Romanians'],
beats: [
{ from: 480, to: 810, seconds: 12, box: [-9.5, 35, 30, 51], text: 'Cae el Imperio y se cortan los caminos. Cada valle habla a su manera. Nadie se da cuenta: todos creen que siguen hablando latín, solo que mal.' },
{ from: 812, to: 1060, seconds: 14, text: 'En 813, los obispos ordenan traducir los sermones porque la gente no entiende la misa. En 842, dos reyes juran alianza ante sus tropas en la lengua de cada uno, y ahí está el primer francés escrito. En La Rioja, un monje apunta en el margen lo que no entiende. Es casi español.' }
] },
{ short: 'El castellano crece', title: 'El dialecto de unos pastores de frontera', towns: ['burgos', 'toledo', 'sevilla', 'santiago', 'lisboa', 'barna', 'valencia', 'granada', 'sala', 'leon', 'zgz', 'millan', 'cordoba', 'madrid'],
areas: [
{ label: 'gallegoportugués', color: GAL, grow: 50, names: [[-8.2, 41.4, 1000, 1500]], at: [[-8, 42.7, 100, 900], [-8.1, 41.2, 90, 1000], [-8.2, 39.9, 95, 1110], [-8.2, 38.5, 110, 1200], [-8.1, 37.4, 65, 1250]] },
{ label: 'asturleonés', color: LEO, grow: 50, names: [[-5.9, 43.5, 1000]], at: [[-5.9, 43, 75, 900], [-5.9, 41.8, 75, 980, 1350], [-6.1, 40.2, 70, 1180, 1400]] },
{ label: 'castellano', color: CAS, grow: 50, names: [[-3.5, 42.9, 950, 1200], [-4, 39.4, 1240]], at: [[-3.4, 42.6, 65, 880], [-3.9, 41.5, 90, 1000], [-3.9, 40.1, 110, 1120], [-3, 39, 110, 1220], [-5, 38.2, 120, 1260], [-5.8, 37, 90, 1275], [-1.6, 38, 80, 1290], [-3.4, 37.1, 85, 1495], [-5.9, 41.6, 85, 1380], [-6.1, 39.6, 80, 1380], [-1.2, 41.2, 75, 1470]] },
{ label: 'aragonés', color: '#c2673a', grow: 50, names: [[-0.5, 42.6, 1000, 1450]], at: [[-0.6, 42.4, 55, 900], [-1, 41.3, 75, 1130, 1480], [-1, 40.4, 55, 1180, 1480]] },
{ label: 'catalán', color: CAT, grow: 50, names: [[1.6, 41.4, 950]], at: [[2, 42, 75, 850], [1, 41.3, 70, 1150], [-0.3, 39.7, 55, 1250], [-0.4, 38.8, 50, 1270], [3, 39.6, 45, 1240]] },
{ label: 'mozárabe y árabe', color: ARA, grow: 50, names: [[-4.5, 38, 900, 1200], [-3.6, 36.7, 1270, 1490]], at: [[-4.6, 37.9, 190, 800, 1250], [-3.9, 39.8, 130, 800, 1140], [-1, 38.8, 150, 800, 1265], [-8, 38.6, 130, 800, 1200], [-0.9, 41, 80, 800, 1125], [-3.6, 37, 90, 800, 1500]] },
{ label: 'euskera', color: '#1c3f2a', grow: 50, names: [[-1.9, 43.5, 900]], at: [[-2, 43, 60, 850]] }],
events: [{ year: 1207, at: [-3.7, 42.3], text: '«Cantar de mio Cid», copia de 1207', kind: 'lugar', until: 1300, pulse: 10 }, { year: 1252, at: [-4.02, 39.86], text: 'Alfonso X: leyes y ciencia en castellano', kind: 'lugar', until: 1380, pulse: 12 }, { year: 1492, at: [-5.66, 40.96], text: 'gramática de Nebrija, 1492', kind: 'lugar', pulse: 10 }],
key: [['area', CAS, 'castellano'], ['area', GAL, 'gallegoportugués'], ['area', LEO, 'asturleonés'], ['area', '#c2673a', 'aragonés'], ['area', CAT, 'catalán'], ['area', ARA, 'andalusí']],
sure: 'El avance hacia el sur sigue el de los reinos cristianos, y es la explicación clásica de Menéndez Pidal. En realidad las hablas del centro se mezclaron mucho al repoblar. El mozárabe no era una lengua única y se sabe poco de él.',
sources: ['History of the Spanish language', 'Iberian Romance languages', 'Galician-Portuguese', 'Catalan language', 'Astur-Leonese languages', 'Toledo School of Translators', 'Mozarabic language'],
beats: [
{ from: 890, to: 1200, seconds: 14, box: IBERIA, text: 'Al norte hay una fila de hablas hermanas. El castellano nace al lado del vasco y es el más raro: convierte la efe en hache, y fabulare en hablar. Con cada frontera que baja, baja también su lengua.' },
{ from: 1210, to: 1520, seconds: 15, text: 'Alfonso X manda escribir en castellano leyes, astronomía y ajedrez, con traductores judíos, musulmanes y cristianos. Del árabe le quedan unas cuatro mil palabras: aceite, almohada, azúcar, barrio, ojalá. En 1492, Nebrija le dedica la primera gramática impresa de una lengua moderna.' }
] },
{ short: 'Cruza el Atlántico', title: 'El español se hace americano', world: true, towns: ['sevilla', 'lisboa', 'madrid', 'sd', 'mexico', 'lima', 'bogota', 'ba', 'sp', 'quebec', 'manila', 'luanda', 'paris'],
areas: [
{ label: 'español', color: CAS, grow: 60, names: [[-103, 28.5, 1650], [-66, -28, 1700]], at: [[-4, 40, 420, 1400], [-70.5, 18.7, 180, 1510], [-78, 21.8, 260, 1520], [-99, 20, 480, 1560], [-90, 15, 380, 1580], [-74, 6, 480, 1570], [-67, 9, 330, 1600], [-78, -2, 300, 1560], [-76, -9, 420, 1560], [-67, -17, 420, 1590], [-71, -33, 380, 1600], [-62, -31, 620, 1680], [-106, 30, 480, 1700], [-57, -24, 260, 1600]] },
{ label: 'portugués', color: GAL, grow: 60, names: [[-46, -14, 1700]], at: [[-8, 39.7, 190, 1300], [-38.5, -11, 420, 1570], [-46, -22, 420, 1600], [-52, -14, 620, 1760], [-50, -4, 420, 1700], [13.5, -9, 140, 1620]] },
{ label: 'francés', color: FRA, grow: 60, names: [[-78, 51, 1720]], at: [[2, 47.5, 420, 1400], [-72, 47, 330, 1650], [-91, 31, 200, 1720, 1900], [-72.5, 19, 90, 1700]] }],
moves: [
{ path: [[-6.3, 36.5, 1493], [-16, 28, 1494], [-45, 20, 1495], [-69, 18, 1496], [-97, 19.5, 1519]], label: 'de Sevilla y Canarias', color: ROJO, icon: 'barco', width: 6, until: 1780 },
{ path: [[-99, 17, 1565], [-130, 14, 1566], [-165, 14, 1567]], label: 'hacia Manila', color: ROJO, icon: 'barco', width: 4, until: 1815 },
{ path: [[-5, 36.2, 1492.5], [12, 37.2, 1493], [23, 36.3, 1494], [23, 40.4, 1495]], label: 'sefardíes', color: OCRE, icon: 'barco', width: 4, until: 1900 }
],
key: [['area', CAS, 'español'], ['area', GAL, 'portugués'], ['area', FRA, 'francés']],
sure: 'Las rutas están documentadas. Las manchas enseñan dónde estaba la lengua europea, no que la hablara todo el mundo: hasta el siglo XIX la mayoría de los habitantes de México o Perú hablaba sobre todo lenguas indígenas.',
sources: ['Spanish language in the Americas', 'Andalusian Spanish', 'Seseo', 'Voseo', 'Judaeo-Spanish', 'History of Portuguese', 'French language in Canada'],
beats: [
{ from: 1485, to: 1650, seconds: 14, box: TIERRA, text: 'Los barcos salen de Sevilla y paran en Canarias. Por eso América sesea como ellas. El español vuelve con palabras nuevas: canoa y huracán del taíno; chocolate, tomate y aguacate del náhuatl; papa, cóndor y cancha del quechua.' },
{ from: 1655, to: 1890, seconds: 14, text: 'El vos, que en España se pasó de moda, sigue vivo en Buenos Aires y en media Centroamérica. Los sefardíes expulsados guardan en Salónica el castellano de 1492. Las repúblicas nuevas echan a los virreyes y se quedan la lengua: la escuela la extiende más que el Imperio.' }
] },
{ short: 'Hoy', title: 'Novecientos millones de nietos del latín', world: true, towns: ['madrid', 'mexico', 'lima', 'bogota', 'ba', 'sp', 'quebec', 'la', 'luanda', 'kin', 'dakar', 'paris', 'roma', 'malabo', 'lisboa'],
areas: [
{ label: 'español', color: CAS, grow: 20, names: [[-103, 27, 1900], [-66, -30, 1900]], at: [[-4, 40, 420, 1400], [-72, 18.7, 120, 1510], [-78, 21.8, 260, 1520], [-100, 21, 560, 1560], [-90, 15, 380, 1580], [-74, 5, 560, 1570], [-66, 8, 420, 1600], [-78, -3, 380, 1560], [-75, -9, 480, 1560], [-66, -18, 480, 1590], [-71, -33, 420, 1600], [-63, -33, 720, 1680], [-68, -45, 500, 1890], [-107, 30, 480, 1700], [-57, -25, 260, 1600], [-114, 34, 360, 1950], [-98, 30, 260, 1950], [-81, 27, 170, 1960], [10, 2, 120, 1900]] },
{ label: 'portugués', color: GAL, grow: 20, names: [[-51, -12, 1900]], at: [[-8, 39.7, 190, 1300], [-39, -9, 520, 1570], [-46, -20, 560, 1600], [-54, -13, 720, 1760], [-53, -3, 620, 1700], [-64, -5, 560, 1900], [-52, -28, 420, 1800], [17, -11, 420, 1940], [37, -17, 380, 1950]] },
{ label: 'francés', color: FRA, grow: 20, names: [[20, 2, 1930], [-72, 51.5, 1900]], at: [[2, 47.5, 420, 1400], [-72, 48, 460, 1650], [-5, 8, 420, 1930], [-12, 14, 380, 1930], [14, 4, 420, 1930], [22, -3, 620, 1930], [3, 34.5, 380, 1860, 1990], [47, -19, 320, 1910]] },
{ label: 'italiano', color: ITA, grow: 20, names: [[13.5, 38.9, 1900]], at: [[12, 43, 330, 1400], [15.5, 40, 200, 1400]] },
{ label: 'rumano', color: RUM, grow: 20, names: [[27, 48.6, 1900]], at: [[25.5, 45.7, 290, 1400]] }],
events: [{ year: 1945.9, at: [-71.5, -30], text: 'Gabriela Mistral, primer Nobel de América Latina', kind: 'lugar', until: 1985, pulse: 6 }],
key: [['area', CAS, 'español, casi 500 millones de hablantes maternos'], ['area', GAL, 'portugués, unos 240'], ['area', FRA, 'francés, primera lengua o de escuela'], ['area', ITA, 'italiano'], ['area', RUM, 'rumano']],
sure: 'Las cifras son redondas: cambian según se cuente la lengua materna o también la aprendida. En África el francés y el portugués suelen ser la segunda lengua. Catalán, gallego, occitano, sardo y otras no caben a esta escala, pero siguen ahí.',
sources: ['List of countries and territories where Spanish is an official language', 'Lusophone', 'Francophonie', 'Romance languages', 'Spanish language in the United States'],
beats: [
{ from: 1905, to: 1965, seconds: 12, box: TIERRA, text: 'Francia castiga a los niños que hablan bretón u occitano. Franco aparta de la escuela el catalán, el euskera y el gallego. Italia se hace italiana de verdad con la radio y la tele: en 1861 la hablaba una minoría.' },
{ from: 1970, to: 2024, seconds: 14, text: 'Hoy, nueve de cada diez hispanohablantes viven en América. En Estados Unidos lo hablan en casa más de cuarenta millones de personas. Y la ciudad con más francófonos del mundo ya no es París: es Kinsasa.' }
] }
] };
// The spots of the widest maps, larger so that they can be seen: map index, times.
[[3, 1.6], [4, 1.55]].forEach(function (x) {
    window.RELATOS['romances'].scenes[x[0]].areas.forEach(function (a) { a.at.forEach(function (p) { p[2] = Math.round(p[2] * x[1]); }); });
});
})();
