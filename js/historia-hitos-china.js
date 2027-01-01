/* More milestones of China and its neighbours, with sources. Same format as js/historia-hitos.js. */
(function (H) {
'use strict';
H.list.push(
['trung', 'guerra', 40, 43, 105.72, 21.17, 'Las hermanas Trưng', 'Trưng Trắc y Trưng Nhị levantan a los vietnamitas contra el gobierno Han. Resisten unos tres años y hoy son heroínas nacionales.', [], 'Trưng sisters'],
['examenes', 'politica', 605, 1905, 112.45, 34.66, 'Exámenes imperiales', 'China elige a sus funcionarios por examen sobre los clásicos confucianos. El modelo pasa a Corea y Vietnam.', ['Sui Dynasty', 'Tang Dynasty'], 'Imperial examination'],
['lamas', 'religion', 1578, 1578, 111.65, 40.8, 'Mongolia adopta el budismo tibetano', 'Altan Kan se alía con un maestro tibetano y le da el título de dalái lama. Los monasterios cambiarán la vida de la estepa.', [], 'Altan Khan'],
['sakoku', 'politica', 1633, 1853, 129.87, 32.74, 'Japón limita el contacto exterior', 'El shogunato prohíbe el cristianismo y salir del país. El único comercio europeo queda en Dejima, con los holandeses.', ['Tokugawa Shogunate'], 'Sakoku'],
['quocngu', 'lengua', 1651, 1651, 108.33, 15.88, 'El vietnamita en letras latinas', 'Alexandre de Rhodes publica un diccionario del vietnamita en alfabeto latino, basado en el trabajo de otros jesuitas.', [], 'Vietnamese alphabet'],
['kieu', 'literatura', 1813, 1820, 107.58, 16.47, 'La historia de Kiều', 'Nguyễn Du adapta una novela china en versos vietnamitas. Cuenta la vida de una joven que se vende para salvar a su familia.', [], 'The Tale of Kieu', 1],
['indochina', 'politica', 1887, 1954, 105.84, 21.03, 'Indochina francesa', 'Francia reúne Vietnam y Camboya, y luego Laos, en una sola colonia. De su escuela saldrán los líderes de la independencia.', ['French Indochina'], 'French Indochina'],
['nuevacultura', 'literatura', 1915, 1925, 116.4, 39.92, 'Movimiento de la Nueva Cultura', 'Jóvenes escritores piden ciencia, democracia y libros en lengua corriente. Lu Xun retrata una sociedad que se devora a sí misma.', ['Republic of China'], 'New Culture Movement', 1],
['marzo1919', 'politica', 1919, 1919, 126.99, 37.57, 'Movimiento del 1 de marzo', 'Entre 0,8 y 2 millones de coreanos piden la independencia de Japón. La represión es dura, pero nace un gobierno en el exilio.', ['Empire of Japan'], 'March First Movement'],
['purgas', 'politica', 1937, 1939, 106.92, 47.92, 'Las purgas de Mongolia', 'El gobierno comunista, aliado de Stalin, mata a decenas de miles de personas. Muchas eran monjes budistas.', ["Mongolian People's Republic"], 'Stalinist repressions in Mongolia'],
['nankin', 'guerra', 1937, 1938, 118.78, 32.04, 'Matanza de Nankín', 'El ejército japonés mata a civiles y prisioneros y viola a miles de mujeres. Las cifras van de 40.000 a más de 300.000 muertos.', ['Empire of Japan'], 'Nanjing Massacre'],
['hiroshima', 'guerra', 1945, 1945, 132.45, 34.39, 'Hiroshima y Nagasaki', 'Estados Unidos lanza dos bombas atómicas. A finales de año habían muerto entre 150.000 y 246.000 personas.', ['Empire of Japan'], 'Atomic bombings of Hiroshima and Nagasaki'],
['febrero28', 'politica', 1947, 1947, 121.51, 25.04, 'El 28 de febrero en Taiwán', 'El gobierno chino reprime una revuelta y mata a miles de personas. Durante décadas estuvo prohibido hablar de ello.', ['Republic of China'], 'February 28 incident'],
['corea', 'guerra', 1950, 1953, 127, 38, 'Guerra de Corea', 'El Norte invade el Sur, y entran Estados Unidos y China. Mueren unos tres millones de personas y la frontera apenas cambia.', ['Republic of Korea', "Democratic People's Republic of Korea"], 'Korean War'],
['gwangju', 'politica', 1980, 1987, 126.85, 35.16, 'De Gwangju a la democracia', 'El ejército aplasta en 1980 una protesta en Gwangju. Siete años después, las manifestaciones logran elecciones libres.', ['Republic of Korea'], 'Gwangju Uprising'],
['unhijo', 'politica', 1980, 2015, 104.07, 30.67, 'Política del hijo único', 'China limita los nacimientos con premios, multas y abortos forzados. Deja una población más envejecida y con más varones.', ["People's Republic of China"], 'One-child policy'],
['doimoi', 'politica', 1986, 1986, 105.85, 21.04, 'Đổi Mới', 'El Partido Comunista de Vietnam abre la economía al mercado sin dejar el poder.', ['Socialist Republic of Vietnam'], 'Đổi Mới'],
['tiananmen', 'politica', 1989, 1989, 116.4, 39.9, 'Tiananmen', 'Estudiantes y obreros piden libertades y menos corrupción. El ejército mata a cientos de personas o más, y el tema sigue censurado.', ["People's Republic of China"], '1989 Tiananmen Square protests and massacre']
);
H.links.push(
['trung', 'vietnam', 'En el siglo XX, los gobiernos vietnamitas usaron a las hermanas como símbolo de resistencia.'],
['trung', 'seda', 'Son dos caras de la expansión Han: hacia Asia Central y hacia el sur.'],
['examenes', 'confucio', 'Se examinaba sobre los libros de su escuela.'],
['examenes', 'zhuxi', 'Cuando los mongoles restauraron los exámenes, en 1315, sus comentarios pasaron a ser la base de la prueba.'],
['examenes', 'taiping', 'Hong Xiuquan suspendió varias veces antes de creerse enviado de Dios.'],
['examenes', 'hangul', 'La élite que se examinaba en chino despreció el nuevo alfabeto.'],
['lamas', 'padma', 'Los mongoles recibieron el budismo en su forma tibetana.'],
['lamas', 'purgas', 'Los monasterios nacidos entonces fueron el blanco de las purgas.'],
['lamas', 'mongoles', 'Altan Kan quiso recuperar el prestigio de los herederos de Gengis Kan.'],
['sakoku', 'basho', 'Basho viajó y escribió durante esa larga paz.'],
['sakoku', 'meiji', 'La apertura forzada de 1853 abrió la crisis que llevó a la Restauración.'],
['quocngu', 'kieu', 'El poema se escribió en caracteres propios de Vietnam y hoy se lee en letras latinas.'],
['quocngu', 'hangul', 'Las dos escrituras acabaron desplazando a los caracteres chinos.'],
['quocngu', 'indochina', 'El gobierno colonial impuso el alfabeto en 1910.'],
['indochina', 'vietnam', 'La guerra empezó como lucha por salir de la colonia.'],
['nuevacultura', 'confucio', 'Pedían cambiar al «señor Confucio» por la ciencia y la democracia.'],
['nuevacultura', 'mao', 'De aquel ambiente salieron los primeros comunistas chinos.'],
['nuevacultura', 'marzo1919', 'Las dos protestas de 1919 crecieron con las promesas que siguieron a la Gran Guerra.'],
['marzo1919', 'meiji', 'El Japón de Meiji había ocupado Corea en 1910.'],
['marzo1919', 'corea', 'Los nacionalistas de izquierda y de derecha acabaron en dos Estados.'],
['nankin', 'ww2', 'En Asia la guerra empezó en 1937.'],
['nankin', 'meiji', 'El ejército moderno creado entonces fue el instrumento del imperio.'],
['hiroshima', 'ww2', 'Japón se rindió días después.'],
['hiroshima', 'nankin', 'La memoria japonesa de la guerra insiste en una y la china, en la otra.'],
['febrero28', 'mao', 'Dos años después, Chiang perdió la guerra civil y trasladó su gobierno a la isla.'],
['corea', 'mao', 'Mao envió tropas chinas para salvar al Norte.'],
['corea', 'vietnam', 'Son dos guerras calientes en países divididos por la Guerra Fría.'],
['gwangju', 'corea', 'Los militares justificaban su poder con la amenaza del Norte.'],
['gwangju', 'tiananmen', 'En Corea las protestas trajeron la democracia; en China, dos años después, no.'],
['unhijo', 'mao', 'Mao había confiado en una población grande; sus sucesores temieron su peso.'],
['doimoi', 'vietnam', 'El partido que ganó la guerra cambió de rumbo económico once años después.'],
['tiananmen', 'nuevacultura', 'Los estudiantes de 1989 recordaron las protestas del 4 de mayo de 1919.'],
['tiananmen', 'mao', 'La protesta ocurrió ante el retrato de Mao, en la plaza donde proclamó la República.']
);
H.threads.push(
['Del pincel al alfabeto', 'Cómo escriben China, Japón, Corea y Vietnam, y por qué cambiaron.', ['oraculos', 'qinshi', 'papel', 'examenes', 'genji', 'hangul', 'quocngu', 'kieu', 'nuevacultura']],
['Asia oriental, del opio a Tiananmen', 'Imperios, guerras y revoluciones detrás de los países actuales.', ['opio', 'taiping', 'meiji', 'marzo1919', 'nankin', 'hiroshima', 'febrero28', 'mao', 'corea', 'vietnam', 'gwangju', 'tiananmen']]
);
H.sources = Object.assign(H.sources || {}, {
trung: ['e:Trưng sisters'], examenes: ['e:Imperial examination'], lamas: ['e:Altan Khan'], sakoku: ['e:Sakoku'], quocngu: ['e:Vietnamese alphabet'],
kieu: ['e:The Tale of Kieu'], indochina: ['e:French Indochina'], nuevacultura: ['e:New Culture Movement'], marzo1919: ['e:March First Movement'],
purgas: ['e:Stalinist repressions in Mongolia'], nankin: ['e:Nanjing Massacre'], hiroshima: ['e:Atomic bombings of Hiroshima and Nagasaki'], febrero28: ['e:February 28 incident'],
corea: ['e:Korean War'], gwangju: ['e:Gwangju Uprising'], unhijo: ['e:One-child policy'], doimoi: ['e:Đổi Mới'], tiananmen: ['e:1989 Tiananmen Square protests and massacre'],
// Hitos de js/historia-hitos.js
oraculos: ['e:Oracle bone'], shijing: ['e:Classic of Poetry'], confucio: ['e:Confucius'], laozi: ['e:Tao Te Ching'], suntzu: ['e:The Art of War'],
qinshi: ['e:Qin Shi Huang'], seda: ['e:Silk Road'], sima: ['e:Shiji'], papel: ['e:Cai Lun'], budachina: ['e:Chinese Buddhism'], xuanzang: ['e:Xuanzang'],
libai: ['e:Du Fu'], anlushan: ['e:An Lushan rebellion'], imprenta: ['e:Diamond Sutra'], zhuxi: ['e:Zhu Xi'], zhenghe: ['e:Zheng He'],
oeste: ['e:Journey to the West'], suenio: ['e:Dream of the Red Chamber'], opio: ['e:First Opium War'], taiping: ['e:Taiping Rebellion'], mao: ['e:Mao Zedong'],
hangul: ['e:Hangul'], kojiki: ['e:Kojiki'], budajapon: ['e:Buddhism in Japan'], genji: ['e:The Tale of Genji'], zen: ['e:Dōgen'], basho: ['e:Matsuo Bashō'],
meiji: ['e:Meiji Restoration'], kioto: ['e:Kyoto School'], vietnam: ['e:Vietnam War'], mongoles: ['e:Genghis Khan'], polo: ['e:Marco Polo']
});
})(window.HITOS);
