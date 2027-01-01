/* Chinese, its neighbours, the languages of India and the sea languages. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10';
var MAN = '#c2452d', WU = '#e08a5a', YUE = '#d9b310', MIN = '#d9748f', KEJ = '#a59a3a', TIB = '#8a6fc0', TAI = '#e46fb0', VIE = '#3f9a63', COR = '#3d55a5', JAP = '#f0603a', IND = '#4a86c5', DRA = '#7d3f8c', MAL = '#3f8fb5', MUN = '#4f9a63';
var CHINA = [90, 15, 134, 46], INDIA = [64, 5, 98, 37], MAR = [88, -12, 146, 30];
(window.RELATOS = window.RELATOS || {})['lenguas-asia'] = {
title: 'El chino y las grandes lenguas de Asia', maps: ['mundo', 'asia', 'sudeste', 'india', 'china'], rank: 2,
lead: 'Tonos, lenguas que se disfrazan de dialectos y un país que eligió la lengua de sus vendedores. Cinco mapas.',
towns: [
[114.35, 36.12, [[-1300, 'Anyang', 4], [-1040, '', 0]], 'anyang'], [108.94, 34.34, [[-1050, "Chang'an", 5], [1370, "Xi'an", 4]], 'changan'], [112.45, 34.62, [[-770, 'Luoyang', 4]], 'luoyang'], [118.8, 32.06, [[230, 'Nankín', 5]], 'nankin'], [113.26, 23.13, [[-200, 'Cantón', 4]], 'canton'], [116.4, 39.9, [[1000, 'Pekín', 5]], 'pekin'], [121.47, 31.23, [[1843, 'Shanghái', 5]], 'shang'], [118.1, 24.5, [[1400, 'Xiamen', 3]], 'xiamen'], [114.17, 22.3, [[1842, 'Hong Kong', 4]], 'hk'], [121.56, 25.04, [[1885, 'Taipéi', 4]], 'taipei'], [91.1, 29.65, [[640, 'Lhasa', 3]], 'lhasa'],
[126.98, 37.57, [[1394, 'Seúl', 5]], 'seul'], [135.77, 35.01, [[794, 'Kioto', 4]], 'kioto'], [105.85, 21.03, [[1010, 'Hanói', 4]], 'hanoi'], [100.5, 13.75, [[1782, 'Bangkok', 5]], 'bangkok'], [99.7, 17, [[1240, 'Sukhothai', 3], [1450, '', 0]], 'sukho'],
[72.35, 34.15, [[-500, 'Taxila', 3], [500, '', 0]], 'taxila'], [85.14, 25.6, [[-450, 'Pataliputra', 4], [550, 'Patna', 3]], 'patna'], [78.12, 9.93, [[-300, 'Madurai', 3]], 'madurai'], [77.2, 28.6, [[1200, 'Delhi', 5]], 'delhi'], [80.95, 26.85, [[1775, 'Lucknow', 3]], 'lucknow'], [90.4, 23.8, [[1608, 'Daca', 4]], 'daca'], [88.36, 22.57, [[1690, 'Calcuta', 5]], 'calcuta'], [80.27, 13.08, [[1640, 'Madrás', 4]], 'madras'], [72.88, 19.08, [[1670, 'Bombay', 5]], 'bombay'], [67, 24.86, [[1850, 'Karachi', 4]], 'karachi'],
[104.75, -2.98, [[680, 'Srivijaya', 4], [1200, '', 0]], 'sri'], [102.25, 2.19, [[1400, 'Malaca', 4]], 'malaca'], [106.82, -6.2, [[1619, 'Batavia', 4], [1945, 'Yakarta', 5]], 'yakarta'], [112.5, -7.5, [[1293, 'Majapahit', 4], [1500, '', 0]], 'maja'], [120.98, 14.6, [[1571, 'Manila', 4]], 'manila'], [103.8, 1.35, [[1819, 'Singapur', 4]], 'sing'], [128.1, -3.7, [[1512, 'Molucas', 2]], 'molucas']
],
scenes: [
{ short: 'El chino se reparte', title: 'Una escritura, diez lenguas', towns: ['anyang', 'changan', 'luoyang', 'nankin', 'canton', 'pekin', 'xiamen', 'lhasa', 'hanoi'],
areas: [
{ label: 'chino del norte', color: MAN, grow: 300, names: [[112, 37.6, -900]], at: [[113.5, 35, 420, -1500], [108, 35, 320, -1100], [117, 37, 320, -800], [115, 40, 260, -400], [105, 30.5, 380, -200], [104, 36, 300, -100], [102, 25, 330, 1390]] },
{ label: 'wu', color: WU, grow: 300, names: [[122.5, 30, 300]], at: [[120, 30.3, 230, -300]] },
{ label: 'xiang y gan', color: '#b8652a', grow: 300, names: [[113.3, 28.2, 500]], at: [[112, 28, 230, -50], [115.7, 28, 210, 250]] },
{ label: 'cantonés', color: YUE, grow: 300, names: [[110.5, 21.7, 700]], at: [[112, 23, 260, 100]] },
{ label: 'min', color: MIN, grow: 300, names: [[119.8, 25.5, 600]], at: [[118, 26, 230, 250], [110, 19.5, 110, 1100], [120.7, 23.7, 130, 1690]] },
{ label: 'hakka', color: KEJ, grow: 200, names: [[115.3, 24.9, 1200]], at: [[115.5, 24.9, 130, 1000]] },
{ label: 'lenguas del sur', color: TAI, grow: 400, names: [[111, 27, -1100, -250]], at: [[112, 26, 620, -1500, 100], [118, 27, 380, -1500, 200], [107.5, 24, 330, -1500]] }],
moves: [
{ path: [[112.5, 34.5, 311], [115.5, 33, 313], [118.5, 32, 317], [118.5, 27, 340]], label: 'huyen de los nómadas', color: ROJO, icon: 'gente', width: 6, until: 620 },
{ path: [[114, 34.8, 1127], [117, 32.5, 1128], [119.8, 30.3, 1132]], label: 'huyen otra vez', color: ROJO, icon: 'gente', width: 6, until: 1400 }
],
key: [['area', MAN, 'mandarín y sus antepasados'], ['area', WU, 'wu, el de Shanghái'], ['area', YUE, 'cantonés'], ['area', MIN, 'min, el de Taiwán'], ['area', KEJ, 'hakka'], ['area', TAI, 'otras familias']],
sure: 'Como la escritura no dice cómo sonaba, el chino antiguo se reconstruye con las rimas de los poemas. Las migraciones de 311 y 1127 son seguras. Cuándo se separó cada lengua del sur es aproximado.',
sources: ['Varieties of Chinese', 'Old Chinese', 'Middle Chinese', 'Tone (linguistics)', 'Hakka people', 'Disaster of Yongjia'],
beats: [
{ from: -1400, to: 280, seconds: 13, box: CHINA, text: 'El chino antiguo no tenía tonos. Al perder los finales de las palabras, la melodía ocupó su lugar: en mandarín, ma puede ser madre, cáñamo, caballo o insulto según la música. Medio mundo habla así, y quien crece con ello ni lo nota.' },
{ from: 300, to: 1700, seconds: 15, text: 'Cada vez que los jinetes del norte toman las capitales, millones huyen al sur y se llevan el chino de su época. Por eso los poemas de los Tang riman mejor en cantonés. Son lenguas tan distintas como el español y el francés, pero en China se llaman dialectos.' }
] },
{ short: 'India', title: 'Dos familias en el mismo autobús', towns: ['taxila', 'patna', 'madurai', 'delhi', 'lucknow', 'daca', 'calcuta', 'madras', 'bombay', 'karachi', 'lhasa'],
areas: [
{ label: 'indoarias', color: IND, grow: 250, names: [[77, 26, -700]], at: [[72, 32, 330, -1500], [77, 29, 330, -1100], [82, 26.5, 330, -800], [73, 25, 380, -500], [75.5, 20.5, 330, -300], [88.5, 24, 330, -100], [85, 20.5, 210, 200], [68.5, 26.5, 280, -900], [81, 7.3, 110, -300], [92.5, 26.4, 230, 400], [84, 28, 190, 400]] },
{ label: 'dravídicas', color: DRA, grow: 250, names: [[78, 14.5, -900]], at: [[77, 14, 380, -1600], [78.5, 10.5, 240, -1600], [80.5, 17, 280, -1600], [74, 21, 400, -1600, -200], [66.5, 28.5, 120, -1600], [80.3, 9.2, 50, 200]] },
{ label: 'munda', color: MUN, grow: 200, names: [[84.5, 22.5, -900, 1900]], at: [[85, 23, 160, -1600]] },
{ label: 'tibetanas', color: TIB, grow: 200, names: [[90, 31.5, -500]], at: [[88, 31, 480, -1600], [94, 29, 260, -1600], [94.3, 25, 130, -1000]] }],
moves: [
{ path: [[69, 35, -1650], [72, 33, -1500], [77, 29, -1100]], label: 'sánscrito antiguo', color: AZUL, icon: 'gente', rough: true, width: 5, until: -400 },
{ path: [[66, 36, 1000], [72, 32, 1020], [77, 28.7, 1200]], label: 'persa de la corte', color: VERDE, icon: 'ejercito', width: 5, until: 1750 }
],
events: [{ year: -400, at: [72.3, 34], text: 'Panini: 3.959 reglas', kind: 'lugar', until: 0, pulse: 40 }],
key: [['area', IND, 'indoarias: hindi, bengalí, panyabí, maratí'], ['area', DRA, 'dravídicas: tamil, telugu, canarés, malabar'], ['area', MUN, 'munda'], ['area', TIB, 'tibetanas']],
sure: 'El reparto de hoy es seguro; el de la Antigüedad, reconstruido. El brahui, una isla dravídica en Pakistán, puede ser un resto antiguo o una llegada medieval: no hay acuerdo.',
sources: ['Indo-Aryan languages', 'Dravidian languages', 'Pāṇini', 'Hindustani language', 'Urdu', 'Tamil language', 'Languages of India'],
beats: [
{ from: -1600, to: 950, seconds: 14, box: INDIA, text: 'Panini describe el sánscrito con casi cuatro mil reglas, como un programa de ordenador, hace 2.400 años. El tamil, al sur, no es pariente suyo: su literatura tiene dos mil años y se sigue entendiendo mejor que nosotros el latín.' },
{ from: 980, to: 1900, seconds: 15, text: 'En los mercados y cuarteles de Delhi, el habla local se llena de persa. De ahí sale el indostánico. Escrito en letra árabe se llama urdu; en devanagari, hindi. En la calle se entienden. La religión y la política han hecho de una lengua dos.' }
] },
{ short: 'Corea y Japón', title: 'Dos lenguas sin familia', towns: ['seul', 'kioto', 'changan', 'nankin', 'hanoi', 'canton', 'pekin'],
areas: [
{ label: 'japonés', color: JAP, grow: 250, names: [[138.5, 34, -200]], at: [[131, 33, 190, -700], [134.5, 34.7, 220, -400], [138.5, 36, 230, 100], [140.5, 39, 200, 700], [142.5, 43.2, 210, 1870], [128, 26.5, 90, 1000]] },
{ label: 'ainu', color: '#8d99a8', grow: 250, names: [[145.5, 42, -500]], at: [[140.5, 39, 210, -1000, 750], [142.8, 43.3, 240, -1000, 1900], [143, 48, 190, -1000, 1910]] },
{ label: 'coreano', color: COR, grow: 250, names: [[126, 34, 400]], at: [[127.8, 36.3, 210, -500], [126.8, 39, 210, 500]] },
{ label: 'vietnamita', color: VIE, grow: 250, names: [[108.3, 18.5, 800]], at: [[105.7, 20.8, 160, -500], [106.3, 18, 120, 900], [108.3, 15, 130, 1470], [106.5, 10.8, 150, 1700]] }],
moves: [
{ path: [[127.5, 35.5, -700], [129.5, 34, -680], [131, 33.3, -650]], label: 'arroz y japonés', color: ROJO, icon: 'barco', rough: true, width: 5, until: 200 },
{ path: [[110, 34.5, 100], [118, 38, 250], [126.5, 37.5, 400], [131, 34, 480], [135.5, 34.7, 550]], label: 'miles de palabras chinas', color: OCRE, icon: 'gente', width: 6, until: 1100 },
{ path: [[111, 28, -80], [108, 22.5, 50]], label: '', color: OCRE, icon: 'gente', width: 5, until: 1100 }
],
key: [['area', JAP, 'japonés'], ['area', COR, 'coreano'], ['area', VIE, 'vietnamita'], ['area', '#8d99a8', 'ainu'], ['line', OCRE, 'préstamos chinos']],
sure: 'Que el japonés llegó desde la península de Corea con los arroceros es la idea más aceptada. Si coreano y japonés son parientes lejanos sigue sin probarse. El ainu no se parece a ninguno.',
sources: ['Japanese language', 'Korean language', 'Japonic languages', 'Ainu language', 'Sino-Xenic vocabularies', 'Vietnamese language', 'Honorific speech in Japanese'],
beats: [
{ from: -850, to: 900, seconds: 13, box: [102, 16, 147, 46], text: 'Más de la mitad del diccionario coreano, japonés y vietnamita es chino, como el latín en el inglés. Pero por dentro son otra cosa. En japonés el verbo va al final, y cambia según a quién hables: a tu jefe no le dices «come» como a tu hijo.' },
{ from: 920, to: 1920, seconds: 13, text: 'En el norte de Japón viven los ainus, con una lengua sin parientes y osos sagrados. El Gobierno les prohíbe hablarla en la escuela. Hoy la hablan poquísimas personas, y en 2019 Japón los reconoció por ley como pueblo indígena.' }
] },
{ short: 'El malayo', title: 'La lengua de los puertos', towns: ['sri', 'malaca', 'yakarta', 'maja', 'manila', 'sing', 'molucas', 'bangkok', 'sukho', 'canton'],
areas: [
{ label: 'malayo', color: MAL, grow: 200, names: [[101.7, 0.3, 750]], at: [[103.5, -2, 230, 550], [102.3, 3.5, 230, 700], [110, 0.5, 190, 1000], [115, 4.5, 130, 1300]] },
{ label: 'javanés', color: '#e08a1e', grow: 200, names: [[111, -9.3, 750]], at: [[110.5, -7.4, 210, 500]] },
{ label: 'tagalo y otras', color: MIN, grow: 200, names: [[124.5, 14.5, 750]], at: [[121, 15, 200, 500], [123.5, 10.8, 200, 500]] },
{ label: 'tailandés y lao', color: TAI, grow: 200, names: [[101.3, 16, 1250]], at: [[100.3, 18.5, 190, 1100], [100.3, 15, 210, 1230], [103.3, 17, 210, 1250]] },
{ label: 'jemer', color: MUN, grow: 200, names: [[105, 11.5, 750]], at: [[104.8, 12.8, 230, 500], [101, 14.8, 200, 700, 1300]] },
{ label: 'birmano', color: TIB, grow: 200, names: [[95.3, 20.5, 1050]], at: [[95.5, 21.5, 240, 900], [95.8, 17.5, 180, 1100]] }],
moves: [
{ path: [[104.7, -2.7, 1250], [106.5, -5, 1400], [113, -6.2, 1450], [121, -6.5, 1480], [128, -3.9, 1500]], label: 'especias y malayo', color: '#12697d', icon: 'barco', width: 6, until: 1900 },
{ path: [[80, 12, 620], [90, 7, 650], [98, 4, 670], [104, -2, 690]], label: 'palabras de la India', color: OCRE, icon: 'barco', width: 5, until: 1200 },
{ path: [[55, 18, 1200], [72, 10, 1250], [90, 6, 1290], [97, 5, 1300]], label: 'palabras árabes', color: VERDE, icon: 'barco', width: 5, until: 1600 }
],
events: [{ year: 1928.8, at: [106.82, -6.2], text: 'Juramento de la Juventud: una sola lengua, 1928', kind: 'lugar', pulse: 8 }],
key: [['area', MAL, 'malayo'], ['area', '#e08a1e', 'javanés'], ['area', MIN, 'lenguas de Filipinas'], ['area', TAI, 'tailandés y lao'], ['area', MUN, 'jemer'], ['area', TIB, 'birmano']],
sure: 'La piedra de Kedukan Bukit, del año 682, es el malayo fechado más antiguo. Los bordes entre lenguas son aproximados; en Indonesia hay unas setecientas y aquí solo caben las mayores.',
sources: ['Malay language', 'Kedukan Bukit inscription', 'Indonesian language', 'Youth Pledge', 'Javanese language', 'Thai language', 'Filipino language'],
beats: [
{ from: 600, to: 1380, seconds: 13, box: MAR, text: 'En los puertos de las especias hay que entenderse. El malayo es sencillo: no conjuga, y el plural se hace repitiendo. Orang es persona y orang-orang, gente. Del bosque viene el orangután, la persona de la selva.' },
{ from: 1400, to: 1950, seconds: 14, text: 'Cuando Indonesia se libera, casi la mitad habla javanés. Pero en javanés hay que usar palabras distintas según quién sea superior. Los jóvenes eligen el malayo, que hablaba una minoría y trataba a todos igual. Es una de las políticas de lengua que mejor han salido.' }
] },
{ short: 'Hoy', title: 'Mandarín para todos', towns: ['pekin', 'shang', 'canton', 'hk', 'taipei', 'xiamen', 'seul', 'kioto', 'delhi', 'karachi', 'daca', 'madras', 'bombay', 'calcuta', 'yakarta', 'sing', 'manila', 'bangkok', 'hanoi', 'lhasa'],
polities: { "People's Republic of China": ['China', '#c2452d', []], 'Republic of China': ['', '#e08a5a', []], 'Republic of India': ['India', '#4a86c5', []], 'Islamic Republic of Pakistan': ['Pakistán', '#2f8a5b', []], 'Republic of Indonesia': ['Indonesia', '#3f8fb5', []], 'Japan': ['Japón', '#f0603a', []], "People's Republic of Bangladesh": ['Bangladés', '#8a6fc0', []], 'Socialist Republic of Vietnam': ['Vietnam', '#3f9a63', []], 'Kingdom of Thailand': ['Tailandia', '#e46fb0', []], 'Republic of the Philippines': ['Filipinas', '#d9748f', []], 'Qing Dynasty': ['China', '#c2452d', []], 'British Raj': ['India británica', '#c97f8a', []], 'Empire of Japan': ['Japón', '#f0603a', []] },
events: [{ year: 1913, at: [116.4, 39.9], text: 'se vota cómo debe sonar el chino, 1913', kind: 'lugar', until: 1945, pulse: 6 }, { year: 1952.1, at: [90.4, 23.8], text: 'Daca: mueren por el bengalí, 1952', kind: 'batalla', until: 1985, pulse: 5 }, { year: 1965.1, at: [80.27, 13.08], text: 'Madrás contra el hindi, 1965', kind: 'batalla', until: 1985, pulse: 4 }, { year: 1958, at: [116.4, 39.9], text: 'pinyin, 1958', kind: 'lugar', until: 1990, pulse: 5 }],
key: [['area', '#c2452d', 'China'], ['area', '#4a86c5', 'India'], ['area', '#2f8a5b', 'Pakistán'], ['area', '#8a6fc0', 'Bangladés'], ['area', '#3f8fb5', 'Indonesia']],
sure: 'Hechos documentados. El mandarín tiene unos 900 millones de hablantes nativos y más de mil contando a quienes lo aprendieron. En las regiones tibetana y uigur, organismos de la ONU y de derechos humanos denuncian que la escuela desplaza sus lenguas; China lo niega.',
sources: ['Standard Chinese', 'Pinyin', 'Bengali language movement', 'International Mother Language Day', 'Anti-Hindi agitations of Tamil Nadu', 'Languages of China'],
beats: [
{ from: 1908, to: 1949, seconds: 12, box: [64, -10, 148, 50], text: 'La China nueva necesita una lengua común. En 1913, unos expertos votan la pronunciación palabra por palabra, a gritos. Gana el habla de Pekín. Durante siglos, el mandarín había sido solo la lengua de los mandarines.' },
{ from: 1950, to: 2024, seconds: 15, text: 'En 1952, Pakistán impone el urdu a los bengalíes y la policía mata a estudiantes que protestan. De ahí nacerá Bangladés, y por ellos el 21 de febrero es el Día de la Lengua Materna. La India, tras otras protestas, se queda con 22 lenguas reconocidas, y el inglés.' }
] }
] };
// The spots of the widest maps, larger so that they can be seen: map index, times.
[[2, 1.1], [3, 1.25]].forEach(function (x) {
    window.RELATOS['lenguas-asia'].scenes[x[0]].areas.forEach(function (a) { a.at.forEach(function (p) { p[2] = Math.round(p[2] * x[1]); }); });
});
})();
