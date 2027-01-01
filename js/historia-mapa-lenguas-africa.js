/* The Semitic languages and the languages of Africa. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var ACA = '#b8652a', ARM = '#c9a24a', HEB = '#4668b0', ARA = '#2f8a5b', BER = '#8a6fc0', BAN = '#e08a1e', HAU = '#35a3a3', SUA = '#3f8fb5', ETI = '#a3314f', CLI = '#a59a3a';
var ORIENTE = [26, 11, 62, 40], AFRICA = [-19, -36, 55, 38];
(window.RELATOS = window.RELATOS || {})['lenguas-africa'] = {
title: 'El árabe, el hebreo y las lenguas de África', maps: ['mundo', 'africaancha', 'asia', 'oriente', 'africa'], rank: 2,
lead: 'Una familia que lleva cinco mil años escribiéndose y un continente con dos mil lenguas. Cinco mapas.',
towns: [
[44.1, 33.1, [[-2330, 'Acad', 4], [-2000, 'Babilonia', 5], [0, '', 0]], 'acad'], [43.15, 36.36, [[-1900, 'Nínive', 4], [-612, '', 0]], 'ninive'], [35.23, 31.78, [[-1000, 'Jerusalén', 4]], 'jeru'], [36.3, 33.51, [[-1000, 'Damasco', 4]], 'damasco'], [35.2, 33.27, [[-1200, 'Tiro', 3]], 'tiro'], [38.27, 34.55, [[-50, 'Palmira', 3], [400, '', 0]], 'palmira'], [35.44, 30.33, [[-150, 'Petra', 3], [550, '', 0]], 'petra'], [38.79, 37.16, [[-100, 'Edesa', 3], [1200, '', 0]], 'edesa'], [45.35, 15.42, [[-800, 'Marib', 3], [570, '', 0]], 'marib'],
[39.83, 21.42, [[500, 'La Meca', 4]], 'meca'], [47.78, 30.5, [[636, 'Basora', 4]], 'basora'], [44.4, 33.3, [[762, 'Bagdad', 5]], 'bagdad'], [31.24, 30.04, [[641, 'El Cairo', 5]], 'cairo'], [10.1, 35.68, [[670, 'Kairuán', 3]], 'kairuan'], [-5, 34.05, [[789, 'Fez', 4]], 'fez'], [-4.78, 37.89, [[711, 'Córdoba', 4], [1236, '', 0]], 'cordoba'], [14.4, 35.9, [[870, 'Malta', 2]], 'malta'],
[38.72, 14.13, [[100, 'Aksum', 3], [950, '', 0]], 'aksum'], [-3, 16.77, [[1100, 'Tombuctú', 3]], 'tombu'], [8.52, 12, [[1000, 'Kano', 4]], 'kano'], [4.27, 7.49, [[900, 'Ife', 3]], 'ife'], [39.52, -8.96, [[1000, 'Kilwa', 3], [1600, '', 0]], 'kilwa'], [39.2, -6.16, [[1698, 'Zanzíbar', 4]], 'zanz'], [30.93, -20.27, [[1100, 'Gran Zimbabue', 3], [1450, '', 0]], 'zimb'], [10.5, 5.5, [[-2500, 'tierra bantú', 2], [-500, '', 0]], 'bantu'],
[34.78, 32.08, [[1909, 'Tel Aviv', 4]], 'telaviv'], [39.27, -6.8, [[1862, 'Dar es Salaam', 4]], 'dar'], [38.75, 9.03, [[1886, 'Adís Abeba', 4]], 'adis'], [28.05, -26.2, [[1886, 'Johannesburgo', 5]], 'joburg'], [3.4, 6.5, [[1862, 'Lagos', 5]], 'lagos'], [15.3, -4.32, [[1881, 'Kinsasa', 5]], 'kin'], [-17.4, 14.7, [[1857, 'Dakar', 4]], 'dakar'], [36.82, -1.29, [[1899, 'Nairobi', 4]], 'nairobi']
],
scenes: [
{ short: 'Acadio y arameo', title: 'Las lenguas de los imperios', towns: ['acad', 'ninive', 'jeru', 'damasco', 'tiro', 'palmira', 'petra', 'edesa', 'marib'],
areas: [
{ label: 'acadio', color: ACA, grow: 200, names: [[46.5, 31, -2100, -800]], at: [[44, 33.5, 270, -2500, -650], [43, 36, 200, -2200, -680], [46, 31.5, 180, -2100, -600]] },
{ label: 'cananeo y fenicio', color: '#a3314f', grow: 120, names: [[32.2, 34.9, -1400, -500]], at: [[35.7, 33.8, 120, -1900, -250]] },
{ label: 'hebreo', color: HEB, grow: 120, names: [[32.4, 31.9, -950, -350]], at: [[35.1, 31.8, 90, -1100, 0]] },
{ label: 'arameo', color: ARM, grow: 180, names: [[40, 35.2, -800, 600]], at: [[37.5, 35.5, 230, -1150, 750], [43, 35.5, 320, -780, 800], [45.5, 32, 250, -680, 750], [35.8, 32.2, 170, -500, 700], [49.5, 31.8, 260, -540, 300]] },
{ label: 'sudarábigo', color: '#7d3f8c', grow: 150, names: [[46, 17.3, -700, 500]], at: [[45.3, 15.3, 250, -900, 600], [49, 16, 200, -800, 600]] },
{ label: 'árabe', color: ARA, grow: 180, names: [[43, 24.5, -300]], at: [[41, 26, 350, -700], [45, 24, 380, -500], [37, 30, 200, -200]] }],
key: [['area', ACA, 'acadio'], ['area', ARM, 'arameo'], ['area', HEB, 'hebreo'], ['area', '#a3314f', 'fenicio'], ['area', ARA, 'árabe']],
sure: 'Las lenguas están muy bien documentadas por miles de tablillas e inscripciones. Hasta dónde llegaba cada una al hablar es aproximado. El hebreo dejó de ser lengua diaria hacia el siglo II o III.',
sources: ['Semitic languages', 'Akkadian language', 'Aramaic', 'Imperial Aramaic', 'Ancient South Arabian script', 'Syriac language'],
beats: [
{ from: -2350, to: -750, seconds: 13, box: ORIENTE, text: 'En todas estas lenguas la palabra es un esqueleto de tres consonantes. K, t, b es escribir: kitab, libro; kátib, escritor; maktab, oficina. El acadio es la primera que se escribe, y durante mil años sirve hasta para que se carteen egipcios e hititas.' },
{ from: -740, to: 560, seconds: 14, text: 'Los asirios deportan a tantos arameos que acaban todos hablando arameo. Los persas lo hacen lengua de oficina, del Nilo al Indo. Jesús hablaba arameo. Todavía lo hablan unos cientos de miles de personas, y cada guerra de Irak y Siria deja menos.' }
] },
{ short: 'El árabe', title: 'La lengua que no podía cambiar', towns: ['meca', 'basora', 'bagdad', 'damasco', 'cairo', 'kairuan', 'fez', 'cordoba', 'malta', 'jeru', 'marib', 'tombu'],
polities: { 'Umayyad Caliphate': ['Califato', '#8fc3a5', []], 'Abbasid Caliphate': ['Califato abasí', '#8fc3a5', []], 'Rashidun Caliphate': ['Califato', '#8fc3a5', []] },
areas: [
{ label: 'árabe hablado', color: ARA, grow: 180, names: [[43, 23.5, 600], [22.5, 27, 1050]], at: [[44, 24, 850, 500], [44, 32, 330, 660], [37, 33.5, 260, 680], [31, 29.5, 280, 760], [32, 25, 230, 900], [12, 32, 330, 800], [9.8, 35.5, 210, 760], [3, 35.3, 250, 1050], [-4, 33.6, 260, 900], [-7, 32, 230, 1100], [-4.8, 37.8, 220, 800, 1240], [-3.6, 37, 90, 1150, 1500], [32, 16, 380, 1350], [-8, 21, 420, 1400], [22, 29, 380, 1050], [14.4, 37, 110, 900, 1200]] },
{ label: 'bereber', color: BER, grow: 150, names: [[3, 25.5, 600], [-3.8, 30.6, 700]], at: [[-6, 31.5, 250, 500], [2, 35.5, 280, 500, 1250], [5, 24, 620, 500], [8, 33, 200, 500, 1100], [4.3, 36.6, 70, 500]] },
{ label: 'copto', color: '#d9b310', grow: 150, names: [[29, 23.6, 560, 1050]], at: [[31, 29.5, 220, 400, 1000], [32, 25.5, 200, 400, 1300]] }],
events: [{ year: 793, at: [47.78, 30.5], text: 'Sibawayhi, un persa, escribe la gran gramática', kind: 'lugar', until: 960, pulse: 15 }],
key: [['area', ARA, 'árabe hablado'], ['area', BER, 'bereber'], ['area', '#d9b310', 'copto'], ['area', '#8fc3a5', 'Califato']],
sure: 'Las conquistas son seguras; el ritmo del cambio de lengua es una estimación. En Egipto el copto aguantó siglos en los pueblos y aún es la lengua de la misa copta.',
sources: ['Arabic', 'Arabization', 'Sibawayh', 'Varieties of Arabic', 'Maltese language', 'Berber languages', 'Coptic language'],
beats: [
{ from: 590, to: 900, seconds: 13, box: [-10, 11, 60, 41], text: 'El Corán es la palabra exacta de Dios, así que se recita en árabe. Un persa, Sibawayhi, fija la gramática para que nadie se equivoque al rezar. En la calle, mientras tanto, cada país habla a su manera.' },
{ from: 920, to: 1480, seconds: 14, text: 'Hoy un marroquí y un iraquí escriben igual y casi no se entienden hablando: como si en Francia y en España se escribiera todavía en latín. El maltés es un árabe de Sicilia escrito con letras latinas y lleno de italiano.' }
] },
{ short: 'Bantú y suajili', title: 'La familia que llenó media África', towns: ['bantu', 'aksum', 'tombu', 'kano', 'ife', 'kilwa', 'zanz', 'zimb'],
areas: [
{ label: 'lenguas bantúes', color: BAN, grow: 300, names: [[22, -3, -300], [27, -15, 500]], at: [[11, 4.5, 260, -2900], [14, 0, 380, -1500], [22, -2, 480, -900], [30, -2, 380, -500], [18, -10, 480, -200], [27, -10, 520, 0], [37, -6, 420, 100], [33, -16, 420, 250], [30, -25, 420, 400], [30, -30, 260, 600], [18, -18, 320, 700]] },
{ label: 'pueblos de los clics', color: CLI, grow: 300, names: [[22, -27, -2500]], at: [[20, -24, 820, -3000, 400], [20, -25, 560, -3000], [19, -32, 360, -3000], [30, -15, 700, -3000, 200], [36, -5, 420, -3000, 0], [35, -4, 90, -3000]] },
{ label: 'suajili', color: SUA, grow: 150, names: [[45, -5, 950]], at: [[39.7, -6, 130, 850], [40.5, -3, 110, 850], [39.7, -9, 130, 900], [41.8, -1, 90, 900], [43.5, -11.8, 90, 950]] },
{ label: 'hausa', color: HAU, grow: 150, names: [[9, 14.5, 900]], at: [[8.3, 12.3, 290, 700]] },
{ label: 'lenguas de Etiopía', color: ETI, grow: 200, names: [[38.5, 7.8, 0]], at: [[38.5, 12.5, 290, -700], [38, 9.5, 230, 600]] }],
moves: [
{ path: [[10, 5, -2400], [15, 1, -1400], [24, -1, -900], [32, -2, -500], [34, -12, 100], [30, -26, 400]], label: 'bantúes', color: OCRE, icon: 'gente', rough: true, width: 7, until: 900 },
{ path: [[52, 23, 900], [51, 12, 930], [44, 0, 960], [40, -6.5, 990]], label: 'mercaderes árabes y persas', color: VERDE, icon: 'barco', width: 5 }
],
key: [['area', BAN, 'bantúes'], ['area', CLI, 'cazadores y pastores, con clics'], ['area', SUA, 'suajili'], ['area', HAU, 'hausa'], ['area', ETI, 'semíticas y cusitas de Etiopía']],
sure: 'La expansión se ha reconstruido comparando unas quinientas lenguas, con apoyo de la arqueología y la genética. Las fechas de cada paso pueden moverse varios siglos.',
sources: ['Bantu expansion', 'Bantu languages', 'Click consonant', 'Swahili language', 'Hausa language', 'Geʽez', 'Talking drum'],
beats: [
{ from: -2800, to: 200, seconds: 13, box: AFRICA, text: 'Una persona es mtu en suajili, umuntu en zulú, muntu en luganda. La gente, el plural, es watu, abantu, abantu. De ahí el nombre bantú. Una sola lengua de la frontera entre Nigeria y Camerún tuvo todas estas nietas.' },
{ from: 220, to: 1500, seconds: 14, text: 'Zulúes y xhosas se casan con gente del sur y les copian los clics. En la costa nace el suajili: esqueleto bantú, y un tercio de palabras árabes. En el oeste, el yoruba usa tres tonos, y un tambor que los imite puede hablar de pueblo en pueblo.' }
] },
{ short: 'Lenguas de colonia', title: 'Fronteras que parten lenguas', towns: ['cairo', 'fez', 'tombu', 'kano', 'lagos', 'dakar', 'kin', 'zanz', 'dar', 'adis', 'joburg', 'nairobi'],
polities: { 'French Africa': ['África francesa', '#5a78c4', []], 'British Empire': ['', '#c97f8a', []], 'British Colonial Empire': ['', '#c97f8a', []], 'Belgian Congo': ['Congo belga', '#d9b310', []], 'Ethiopian Empire': ['Etiopía', ETI, []], 'Sokoto Caliphate': ['Sokoto', HAU, []], 'Portuguese Empire': ['', '#3f9a7a', []], 'German Empire': ['', '#8a94a0', []], 'Ethiopia': ['Etiopía', ETI, []], 'South Africa': ['Sudáfrica', '#c9a24a', []] },
moves: [
{ path: [[39.5, -6.3, 1830], [33, -5, 1845], [29.6, -4.9, 1855], [25.5, -4, 1875]], label: 'caravanas: el suajili va al interior', color: '#12697d', icon: 'gente', width: 6, until: 1925 }
],
events: [{ year: 1804, at: [5.24, 13.06], text: 'yihad y poesía en fulani y hausa', kind: 'lugar', until: 1880, pulse: 8 }, { year: 1925, at: [28.05, -26.2], text: 'el afrikáans, lengua oficial', kind: 'lugar', pulse: 5 }],
key: [['area', '#c97f8a', 'británicos'], ['area', '#5a78c4', 'franceses'], ['area', '#d9b310', 'belgas'], ['area', '#3f9a7a', 'portugueses'], ['line', '#12697d', 'suajili']],
sure: 'Fronteras de la base Cliopatria, simplificadas. La idea de que una etnia tiene una lengua y un territorio fijo la reforzaron misioneros y funcionarios al escribir gramáticas.',
sources: ['Scramble for Africa', 'Languages of Africa', 'Swahili language', 'Ajami script', 'Afrikaans'],
beats: [
{ from: 1800, to: 1882, seconds: 12, box: AFRICA, text: 'Antes de Europa ya se escribía: en árabe en Tombuctú, en ge’ez en Etiopía, y en hausa, fulani o suajili con letras árabes. Las caravanas de marfil y esclavos llevan el suajili desde Zanzíbar hasta el Congo.' },
{ from: 1885, to: 1955, seconds: 13, text: 'En Berlín se reparten el mapa con regla. Los hausas quedan entre ingleses y franceses. En la escuela francesa, al niño que habla su lengua le cuelgan al cuello un trozo de madera, el símbolo, hasta que pilla a otro.' }
] },
{ short: 'Hoy', title: 'Una lengua que resucita y dos mil que conviven', towns: ['cairo', 'jeru', 'telaviv', 'damasco', 'bagdad', 'dar', 'nairobi', 'lagos', 'kano', 'adis', 'joburg', 'kin', 'dakar', 'fez'],
areas: [
{ label: 'árabe', color: ARA, grow: 20, names: [[20, 27, 1900], [45, 24, 1900]], at: [[45, 24, 850, 1850], [43, 33, 380, 1850], [37, 33, 200, 1850], [30, 28, 480, 1850], [18, 28, 620, 1850], [3, 32, 520, 1850], [-7, 31, 300, 1850], [-9, 21, 520, 1850], [30, 16, 520, 1850]] },
{ label: 'hebreo', color: HEB, grow: 15, names: [[31.8, 33.6, 1950]], at: [[34.9, 31.8, 110, 1925]] },
{ label: 'hausa', color: HAU, grow: 20, names: [[8.5, 13.5, 1900]], at: [[8.3, 12, 420, 1850]] },
{ label: 'yoruba e igbo', color: '#8a6fc0', grow: 20, names: [[3.5, 5.1, 1900]], at: [[4, 7.7, 190, 1850], [7.3, 6, 130, 1850]] },
{ label: 'suajili', color: SUA, grow: 25, names: [[33.5, -6, 1940]], at: [[38.5, -5.5, 330, 1850], [34, -6, 420, 1925], [37.5, -1, 330, 1935], [28, -3, 380, 1940], [33, 1, 220, 1985]] },
{ label: 'amárico y oromo', color: ETI, grow: 20, names: [[39.5, 9.5, 1900]], at: [[38.5, 11, 330, 1850], [39, 7.5, 330, 1850]] },
{ label: 'zulú y xhosa', color: BAN, grow: 20, names: [[29.5, -30.4, 1900]], at: [[30.5, -28.5, 210, 1850], [27.5, -32, 190, 1850]] },
{ label: 'lingala', color: '#d9b310', grow: 20, names: [[19.5, 0, 1950]], at: [[17.5, -2, 300, 1930], [20.5, 2, 280, 1930]] },
{ label: 'wólof', color: '#a3314f', grow: 20, names: [[-15, 15.6, 1920]], at: [[-15.7, 14.9, 170, 1850]] }],
events: [{ year: 1882, at: [35.23, 31.78], text: 'nace el primer niño criado en hebreo', kind: 'lugar', until: 1947, pulse: 6 }, { year: 1976.5, at: [28.05, -26.2], text: 'Soweto: niños contra el afrikáans', kind: 'batalla', until: 2010, pulse: 4 }, { year: 1967, at: [39.27, -6.8], text: 'Tanzania: suajili oficial', kind: 'lugar', until: 1998, pulse: 4 }],
key: [['area', ARA, 'árabe'], ['area', HEB, 'hebreo'], ['area', HAU, 'hausa'], ['area', SUA, 'suajili'], ['area', ETI, 'amárico y oromo'], ['area', BAN, 'zulú y xhosa']],
sure: 'Solo se pintan unas pocas lenguas grandes de las cerca de dos mil de África. Casi todo el mundo habla dos o tres. Las manchas incluyen a quienes usan la lengua como segunda.',
sources: ['Revival of the Hebrew language', 'Eliezer Ben-Yehuda', 'Soweto uprising', 'Languages of South Africa', 'Lingala', 'Languages of Nigeria', 'Wolof language'],
beats: [
{ from: 1881, to: 1960, seconds: 13, box: AFRICA, text: 'El hebreo llevaba diecisiete siglos solo en los libros. Ben Yehuda prohíbe que a su hijo le hablen en otra lengua y le inventa palabras para helado, diccionario y periódico. Hoy es la lengua diaria de millones. No se conoce otro caso igual.' },
{ from: 1963, to: 2024, seconds: 14, text: 'En 1976, los niños de Soweto salen a la calle porque les obligan a estudiar en afrikáans, y la policía dispara. Hoy Sudáfrica tiene doce lenguas oficiales. En Dakar o en Nairobi, los jóvenes mezclan tres en una frase y hacen otra nueva.' }
] }
] };
// The spots of the widest maps, larger so that they can be seen: map index, times.
[[0, 1.25], [1, 1.15], [2, 1.15], [4, 1.35]].forEach(function (x) {
    window.RELATOS['lenguas-africa'].scenes[x[0]].areas.forEach(function (a) { a.at.forEach(function (p) { p[2] = Math.round(p[2] * x[1]); }); });
});
})();
