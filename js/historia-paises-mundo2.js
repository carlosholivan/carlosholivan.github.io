/* Small states of Europe, and the rest of Asia and the Pacific. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var OESTE = 'Europa occidental', BALCANES = 'Balcanes', ARABIA = 'Arabia y norte de África', INDIA = 'India y sus vecinos', SUDESTE = 'Sudeste asiático', OCEANIA = 'Oceanía';
P.list.push(
{ id: 'andorra', region: OESTE, name: 'Andorra', code: 'AND', at: [1.57, 42.54, 30],
today: 'Es el único país con el catalán como lengua oficial. Tiene dos jefes de Estado que no son andorranos: el obispo de Urgel y el presidente de Francia. Vive del turismo, las tiendas y los impuestos bajos.',
sources: ['e:Andorra'],
steps: [
[1278, '', 'Dos señores para un valle', 'El obispo de Urgel y el conde de Foix se disputaban los valles.', 'En 1278 firmaron compartirlos. Los derechos del conde pasaron a los reyes de Francia y luego a sus presidentes.', 'Macron y el obispo son copríncipes por aquel papel. Ha evitado guerras más de siete siglos.', [], ['e:Paréage of Andorra (1278)', 'e:Co-princes of Andorra']],
[1934, '', 'Boris, rey por unos días', 'El país era pobre y pastoril, y mandaban unas pocas casas.', 'En 1934 un aventurero ruso, Boris Skossyreff, convenció al consejo para que lo hiciera rey. Lo detuvo la policía española.', 'Después llegaron la carretera, la radio, el contrabando y el esquí.', [], ['e:Boris Skossyreff', 'e:Andorra']],
[1993, '', 'Por fin, una constitución', 'Hasta entonces las leyes eran medievales. Las mujeres votan desde 1970.', 'En 1993 se aprobó la constitución y entró en la ONU.', 'Menos de la mitad de los habitantes tiene la nacionalidad: abundan los españoles y los portugueses. El aborto sigue prohibido, en parte por el copríncipe obispo, aunque el Gobierno presentó en 2026 una ley para despenalizarlo.', [], ['e:Constitution of Andorra', 'e:Andorra']]
],
debate: 'El precio de la vivienda echa a los jóvenes. Y se discute qué pasaría con el Estado si se legaliza el aborto y el obispo se va.' },

{ id: 'monaco', region: OESTE, name: 'Mónaco', code: 'MCO', at: [7.42, 43.74, 40],
today: 'Dos kilómetros cuadrados y unos 38.000 habitantes, de los que menos de diez mil son monegascos. No cobra impuesto sobre la renta. Es católico, habla francés y enseña en la escuela su dialecto ligur, el monegasco.',
sources: ['e:Monaco'],
steps: [
[1297, '', 'El monje de la espada', 'Los Grimaldi, expulsados de Génova, buscaban una fortaleza.', 'Cuentan que Francesco Grimaldi entró disfrazado de fraile en 1297 y abrió la puerta a los suyos.', 'En el escudo hay dos frailes con espada. La misma familia, por líneas distintas, sigue allí.', [], ['e:House of Grimaldi', 'e:François Grimaldi']],
[1863, '', 'El casino que salvó un país', 'En 1861 perdió Mentón y Roquebrune, casi todo su territorio y sus limones.', 'El príncipe Carlos III apostó por un casino, prohibido en Francia y en Italia, y por el tren. El barrio se llamó Montecarlo.', 'Dejó de cobrar impuestos a sus vecinos en 1869. Los propios monegascos tienen prohibido jugar.', [], ['e:Monte Carlo Casino', 'e:Monaco']],
[1956, '', 'Grace Kelly', 'Rainiero III se casó en 1956 con una actriz de Hollywood.', 'El país se volvió escaparate. De Gaulle lo rodeó de aduaneros en 1962, hasta que aceptó que los franceses pagaran impuestos.', 'El príncipe conserva mucho poder. El suelo no alcanza y se gana terreno al mar.', [], ['e:Grace Kelly', 'e:Rainier III, Prince of Monaco', 'e:Monaco']]
],
debate: '¿Paraíso fiscal o simplemente un país pequeño con suerte? En 2024 el organismo mundial contra el blanqueo de dinero lo puso en su lista gris.' },

{ id: 'sanmarino', region: OESTE, name: 'San Marino', code: 'SMR', at: [12.46, 43.94, 34],
today: 'Es la república más antigua que sigue existiendo, en lo alto de un monte rodeado por Italia. Habla italiano y es católica. Cada seis meses elige a dos jefes de Estado a la vez.',
sources: ['e:San Marino'],
steps: [
[301, 'cristianismo', 'El cantero Marino', 'Según la tradición, un cantero cristiano huyó de las persecuciones y se hizo ermitaño en el monte.', 'Alrededor creció una comunidad. «Os dejo libres de los otros dos hombres», el papa y el emperador, dicen que dijo al morir.', 'La fecha de 301 es leyenda, y es la fiesta nacional.', [], ['e:Saint Marinus', 'e:San Marino']],
[1243, '', 'Dos capitanes y seis meses', 'Para que nadie mandara demasiado, en 1243 se nombró a los dos primeros capitanes regentes.', 'Al acabar, cualquiera puede presentar quejas contra ellos y se les juzga.', 'El sistema funciona aún. Ha dado más mujeres jefas de Estado que ningún otro país.', [], ['e:Captains Regent', 'e:San Marino']],
[1861, '', 'Lincoln, ciudadano', 'Garibaldi se refugió allí en 1849 y, agradecido, dejó fuera a San Marino al unir Italia.', 'En 1861 hicieron ciudadano a Lincoln, que contestó que era de los Estados más honrados de la historia. En la Segunda Guerra Mundial acogió a unos 100.000 refugiados.', 'Entre 1945 y 1957 tuvo un gobierno comunista elegido en las urnas. El aborto es legal desde 2022, tras un referéndum.', ['civil', 'ww2'], ['e:History of San Marino', 'e:2021 Sammarinese abortion referendum']]
],
debate: 'Vivió muchos años del secreto bancario y lo está dejando. Firmar la asociación con la Unión Europea cuesta un poco de aquella independencia.' },

{ id: 'vaticano', region: OESTE, name: 'Ciudad del Vaticano', code: 'VAT', at: [12.453, 41.902, 40],
today: 'Es el Estado más pequeño del mundo: 49 hectáreas y menos de mil habitantes, casi todos célibes. Lo gobierna el papa, jefe de unos 1.400 millones de católicos. Desde mayo de 2025 es León XIV, el primero nacido en Estados Unidos.',
sources: ['e:Vatican City', 'e:Pope Leo XIV'],
steps: [
[756, 'estado', 'El papa, rey', 'Roma estaba en manos de nadie, y el papa pidió ayuda al rey franco Pipino.', 'Pipino le dio tierras en 756. Los papas gobernaron el centro de Italia más de mil años, con ejércitos e impuestos. Justificaron el poder con un documento falso, la donación de Constantino.', 'El filólogo Lorenzo Valla probó en 1440 que era falso, por el latín.', ['carlomagno', 'cisma'], ['e:Papal States', 'e:Donation of Pepin', 'e:Donation of Constantine']],
[1870, 'nacion', 'El prisionero del Vaticano', 'La nueva Italia quería Roma por capital y entró por una brecha en la muralla.', 'Pío IX se encerró, excomulgó al rey y prohibió a los católicos votar. El mismo verano, el concilio lo había declarado infalible.', 'Perder las tierras le dio a la larga más peso moral.', [], ['e:Capture of Rome', 'e:Prisoner in the Vatican', 'e:First Vatican Council']],
[1929, 'estado', 'Los pactos de Letrán', 'Mussolini quería la bendición de los católicos.', 'En 1929 se creó el Estado actual. El Concilio Vaticano II, de 1962 a 1965, dejó el latín en la misa, aceptó la libertad religiosa y cambió la relación con los judíos.', 'Tiene asiento de observador en la ONU, museos llenos y un cajero automático en latín.', [], ['e:Lateran Treaty', 'e:Second Vatican Council']]
],
debate: 'Qué hizo Pío XII ante el Holocausto se investiga en archivos abiertos en 2020. Los abusos a menores, las mujeres y el poder son las discusiones de hoy.' },

{ id: 'liechtenstein', region: OESTE, name: 'Liechtenstein', code: 'LIE', at: [9.55, 47.15, 30],
today: 'Un valle alpino entre Suiza y Austria, con unos 40.000 habitantes y más puestos de trabajo que personas en edad de trabajar. Habla un dialecto alemán, es católico y usa el franco suizo. El príncipe puede vetar leyes.',
sources: ['e:Liechtenstein'],
steps: [
[1719, '', 'Comprar un país para un asiento', 'La rica familia Liechtenstein, de Viena, necesitaba tierras que dependieran solo del emperador.', 'Compró dos señoríos, que en 1719 se unieron con su apellido. Ningún príncipe se fue a vivir allí hasta 1938.', 'Es el último trozo del Sacro Imperio que sigue siendo un Estado.', [], ['e:Liechtenstein', 'e:House of Liechtenstein']],
[1868, '', 'Sin ejército', 'En 1866 mandó ochenta soldados a una guerra y, según cuentan, volvieron ochenta y uno: hicieron un amigo.', 'En 1868 disolvió el ejército por caro. Cambió Austria por Suiza tras la Primera Guerra Mundial.', 'Comparte con Suiza moneda y fronteras abiertas.', ['ww1'], ['e:Military of Liechtenstein', 'e:Liechtenstein–Switzerland relations']],
[1984, '', 'El voto de las mujeres', 'Los hombres rechazaron en dos referendos que votaran las mujeres.', 'Lo aceptaron en 1984, por poco: fue el último país de Europa.', 'En 2003 votaron dar más poder al príncipe, que amenazaba con mudarse a Viena. Desde 2025 dirige el Gobierno Brigitte Haas, la primera mujer.', [], ['e:Liechtenstein', 'e:2003 Liechtenstein constitutional referendum', 'e:Brigitte Haas']]
],
debate: 'Pasó de campesino a muy rico con dentaduras postizas, taladros y bancos discretos. Un escándalo de impuestos en 2008 lo obligó a cambiar.' },

{ id: 'luxemburgo', region: OESTE, name: 'Luxemburgo', code: 'LUX', at: [6.1, 49.8, 24],
today: 'Es el último gran ducado del mundo y uno de los países más ricos. Cerca de la mitad de los habitantes es extranjera, con los portugueses en cabeza. En un mismo día se habla luxemburgués, se lee alemán y se escribe en francés.',
sources: ['e:Luxembourg', 'e:Multilingualism in Luxembourg'],
steps: [
[963, '', 'El castillito', 'El conde Sigfrido cambió en 963 unas tierras por una roca con una fortaleza vieja, Lucilinburhuc.', 'Sus descendientes llegaron a emperadores. Después lo tuvieron borgoñones, españoles, franceses y austriacos, que lo llenaron de túneles.', 'Lo llamaron el Gibraltar del norte. Las casamatas aún se visitan.', [], ['e:Luxembourg Castle', 'e:Fortress of Luxembourg']],
[1867, 'nacion', 'Neutral y dividido', 'Bélgica se quedó en 1839 la mitad, la de habla francesa. En 1867 Francia y Prusia casi van a la guerra por el resto.', 'Las potencias lo hicieron neutral y derribaron la fortaleza. Alemania lo invadió en 1914 y en 1940.', 'En 1941 los nazis preguntaron por la lengua y la nacionalidad, y la gente contestó «luxemburgués» tres veces. La lengua es oficial desde 1984.', ['ww2'], ['e:Luxembourg Crisis', 'e:Luxembourgish', 'e:German occupation of Luxembourg during World War II']],
[1951, 'inmigracion', 'Del acero a Europa', 'El hierro había atraído a obreros italianos y luego portugueses.', 'El luxemburgués de nacimiento Robert Schuman ideó unir el carbón y el acero de los enemigos. La sede se puso allí.', 'Tiene tribunales e instituciones europeas, muchos bancos y, desde 2020, el transporte público gratis.', ['roma1957'], ['e:Robert Schuman', 'e:European Coal and Steel Community', 'e:Transport in Luxembourg']]
],
debate: 'Los acuerdos fiscales secretos con multinacionales, publicados en 2014, avergonzaron al país. En un referéndum de 2015, casi el 80 % dijo no al voto de los extranjeros, que son media población.' },

{ id: 'malta', region: OESTE, name: 'Malta', code: 'MLT', at: [14.4, 35.92, 26],
today: 'Su lengua nació del árabe y se escribe con letras latinas, caso único en Europa. Es muy católica y a la vez de las más avanzadas en derechos de las personas LGBT. El inglés también es oficial.',
sources: ['e:Malta', 'e:Maltese language'],
steps: [
[1091, 'arabe', 'Árabes y normandos', 'Los árabes la tomaron en 870. Antes hubo templos de piedra más viejos que las pirámides.', 'Trajeron el algodón, las norias y una lengua. Los normandos llegaron en 1091 y la isla fue volviendo al cristianismo.', 'Los malteses rezan a Alla, católicos, y llaman Randan a la Cuaresma.', [], ['e:Maltese language', 'e:History of Malta', 'e:Megalithic Temples of Malta']],
[1565, 'estado', 'El Gran Sitio', 'Carlos V dio la isla a los caballeros de San Juan a cambio de un halcón al año.', 'En 1565 resistieron cuatro meses a Solimán. Después levantaron La Valeta, y vivieron también de capturar barcos y esclavos.', 'El Caravaggio más grande está en su catedral. El 8 de septiembre es fiesta.', [], ['e:Great Siege of Malta', 'e:Knights Hospitaller', 'e:Valletta']],
[1942, 'europa', 'La cruz de Jorge', 'Británica desde 1800, tras echar a Napoleón, era un portaviones en medio del mar.', 'Fue de los lugares más bombardeados de la Segunda Guerra Mundial, y el rey condecoró a la isla entera en 1942.', 'La cruz está en la bandera. Se independizó en 1964. El divorcio es legal solo desde 2011.', ['ww2', 'napoleon'], ['e:Siege of Malta (World War II)', 'e:Malta', 'e:2011 Maltese divorce referendum']]
],
debate: 'El asesinato en 2017 de la periodista Daphne Caruana Galizia, que investigaba la corrupción, hizo dimitir a un primer ministro. También se discute cómo se deja morir en el mar a quienes vienen de Libia.' },

{ id: 'chipre', region: OESTE, name: 'Chipre', code: 'CYP', at: [33.2, 35.1, 16],
today: 'Está partida desde 1974. En el sur vive la mayoría, griega y ortodoxa; en el norte, turcochipriotas y colonos de Turquía, en un Estado que solo reconoce Ankara. Una línea vigilada por la ONU cruza la capital.',
sources: ['e:Cyprus'],
steps: [
[45, 'cristianismo', 'Una Iglesia que no obedece a nadie', 'Pablo y Bernabé, que era chipriota, predicaron allí.', 'Su Iglesia es independiente desde 431. El arzobispo firma en tinta roja, y bajo los otomanos era también el jefe civil de los griegos.', 'Por eso en 1960 el primer presidente fue un arzobispo, Makarios.', [], ['e:Church of Cyprus', 'e:Barnabas', 'e:Makarios III']],
[1571, 'millet', 'Los otomanos', 'El sultán la tomó en 1571 a Venecia y envió colonos de Anatolia.', 'Griegos y turcos vivieron en pueblos mezclados, con su ley cada uno. Había «telas de dos hilos», gente que practicaba las dos religiones.', 'Comparten café, dulces y canciones, con nombres distintos.', [], ['e:Ottoman Cyprus', 'e:Linobambaki']],
[1974, 'expulsiones', 'La línea verde', 'Londres usó a los turcochipriotas de policías contra los griegos que querían unirse a Grecia. La república de 1960 duró tres años en paz.', 'En julio de 1974 la dictadura griega dio un golpe, y Turquía invadió y ocupó más de un tercio. Unas 200.000 personas perdieron su casa.', 'Los pasos se abrieron en 2003. Un comité de los dos lados busca a los desaparecidos.', [], ['e:Turkish invasion of Cyprus', 'e:United Nations Buffer Zone in Cyprus', 'e:Committee on Missing Persons in Cyprus']]
],
debate: 'En 2004 los turcochipriotas votaron sí al plan de la ONU y los grecochipriotas, no. ¿Una federación o dos Estados? Los jóvenes han crecido sin conocer al otro lado.' },

{ id: 'montenegro', region: BALCANES, name: 'Montenegro', code: 'MNE', at: [19.3, 42.8, 22],
today: 'Es un país de montañas con una costa corta. La mayoría es ortodoxa, y hay musulmanes y católicos. Un 41 % se declara montenegrino y un 33 %, serbio: la misma familia puede contestar distinto. Negocia entrar en la Unión Europea.',
sources: ['e:Montenegro', 'e:Demographics of Montenegro'],
steps: [
[1697, 'estado', 'Obispos que eran príncipes', 'Los otomanos nunca dominaron del todo las montañas, donde mandaban los clanes.', 'Gobernaron obispos de la familia Petrović, de tío a sobrino. Uno de ellos, Njegoš, es también el gran poeta: «La corona de la montaña».', 'El poema canta la matanza de vecinos convertidos al islam, y por eso se admira y se discute.', [], ['e:Prince-Bishopric of Montenegro', 'e:Petar II Petrović-Njegoš', 'e:The Mountain Wreath']],
[1918, 'yugoslavia', 'De reino a nada', 'Reconocido independiente en 1878, fue reino en 1910.', 'Tras la Primera Guerra Mundial una asamblea lo unió a Serbia y echó a su rey. Verdes y blancos lucharon por ello, y unos siguen sin perdonarlo.', 'Tito le devolvió la categoría de república en 1945.', ['ww1'], ['e:Podgorica Assembly', 'e:Christmas Uprising']],
[2006, 'nacion', 'El 55,5 %', 'Al romperse Yugoslavia siguió junto a Serbia.', 'En 2006 votó separarse. La Unión Europea pedía un 55 % de síes y salió el 55,5.', 'En 2007 la lengua pasó a llamarse montenegrino, con dos letras nuevas. Entró en la OTAN en 2017.', ['kosovo1999'], ['e:2006 Montenegrin independence referendum', 'e:Montenegrin language']]
],
debate: '¿Son los montenegrinos un pueblo o serbios de la montaña? La pelea llega hasta a quién pertenecen los monasterios.' },

{ id: 'barein', region: ARABIA, name: 'Baréin', code: 'BHR', at: [50.55, 26.05, 22],
today: 'Un archipiélago unido por un puente a Arabia Saudí. Más de la mitad de los habitantes son extranjeros. Entre los ciudadanos hay muchos chiíes, seguramente mayoría, y reina una familia suní. Tiene iglesias, una sinagoga y un templo hindú.',
sources: ['e:Bahrain'],
steps: [
[[-2000, 'Hacia 2000 a. C.'], '', 'Dilmun y las perlas', 'Tenía agua dulce en medio del mar. Los sumerios la llamaban Dilmun, tierra pura sin enfermedad.', 'Por ella pasaba el cobre de Omán. Quedan miles de túmulos. Después vivió de las perlas hasta los años treinta.', 'Las canciones de los buceadores, el fjiri, y la ruta de las perlas son Patrimonio de la Humanidad.', ['gilgamesh'], ['e:Dilmun', 'e:Dilmun Burial Mounds', 'e:Bahrain']],
[1783, 'chiismo', 'Los Al Jalifa', 'La isla era árabe y chií, y dependía de Persia.', 'En 1783 la conquistó una familia suní de la península, los Al Jalifa, que se hizo con las tierras. Los británicos la protegieron hasta 1971.', 'Siguen reinando. Irán renunció a reclamarla en 1970, tras una consulta de la ONU.', [], ['e:House of Khalifa', 'e:Baharna', 'e:History of Bahrain']],
[2011, 'petroleo', 'La plaza de la Perla', 'En 1932 halló petróleo, el primero del lado árabe del Golfo, y fue también el primero en agotarse. Se hizo banco.', 'En febrero de 2011 decenas de miles acamparon pidiendo democracia. Entraron tropas saudíes, y el monumento de la plaza fue demolido.', 'La oposición está prohibida y sus jefes, presos. En 2020 reconoció a Israel.', ['petroleo', 'primavera'], ['e:2011 Bahraini uprising', 'e:Pearl Roundabout', 'e:Abraham Accords']]
],
debate: 'El Gobierno dice que Irán está detrás de las protestas. La comisión internacional que las investigó no halló pruebas claras de ello, y sí de torturas.' },

{ id: 'maldivas', region: INDIA, name: 'Maldivas', code: 'MDV', at: [73.4, 3.6, 12],
today: 'Unas 1.200 islas de coral que apenas se levantan metro y medio del mar. Su lengua, el dhivehi, es pariente del cingalés y se escribe con letras propias. Para ser ciudadano hay que ser musulmán suní. Vive del turismo.',
sources: ['e:Maldives'],
steps: [
[1153, 'islam', 'El rey que dejó a Buda', 'Durante más de mil años fueron budistas, como Sri Lanka.', 'En 1153 el rey se convirtió al islam por un viajero del norte de África o de Persia. Un siglo y medio después, Ibn Battuta fue allí juez.', 'Las mezquitas antiguas son de coral tallado, sobre templos budistas. Ibn Battuta se quejó de que las mujeres no se tapaban.', ['battuta'], ['e:Islam in Maldives', 'e:History of the Maldives']],
[1573, '', 'Héroes contra Portugal', 'Las conchas de cauri de sus playas eran moneda en África y Asia.', 'Los portugueses ocuparon la capital quince años. Muhammad Thakurufaanu los echó en 1573, desembarcando cada noche en una isla.', 'Es la fiesta nacional. Nunca fue colonia plena: los británicos la protegieron de 1887 a 1965.', ['trata'], ['e:Muhammad Thakurufaanu Al Auzam', 'e:Maldives', 'e:Cowrie']],
[2008, '', 'Un presidente bajo el agua', 'El turismo empezó en 1972 con dos hoteles. Gayoom gobernó treinta años.', 'En 2008 ganó Mohamed Nasheed, antiguo preso, que reunió a su gobierno bajo el mar para hablar del clima. En 2012 cayó por una revuelta policial o un golpe.', 'Levanta islas artificiales para subir a la gente. India y China compiten por influir en él.', [], ['e:Mohamed Nasheed', 'e:Hulhumalé', 'e:Maldives']]
],
debate: 'Muchos turistas no saben que en las islas habitadas no hay alcohol ni biquini. ¿Dos mundos que se respetan o que se esconden?' },

{ id: 'brunei', region: SUDESTE, name: 'Brunéi', code: 'BRN', at: [114.7, 4.5, 20],
today: 'Un sultanato pequeño y rico en la isla de Borneo. La mayoría es malaya y musulmana, con una minoría china. El sultán Hassanal Bolkiah reina desde 1967 con todos los poderes. No hay impuesto sobre la renta ni elecciones nacionales.',
sources: ['e:Brunei'],
steps: [
[[1500, 'Siglos XV y XVI'], 'islam', 'Cuando Brunéi era Borneo', 'Su sultán se hizo musulmán al crecer el comercio con Malaca.', 'Dominó la costa de Borneo y llegó a Manila. Los de Magallanes vieron en 1521 elefantes con seda y una ciudad sobre el agua.', 'El barrio de casas sobre pilotes, Kampong Ayer, sigue habitado. Borneo es el mismo nombre.', ['malaca', 'magallanes'], ['e:History of Brunei', 'e:Kampong Ayer']],
[1888, 'europa', 'El rajá blanco se come el país', 'El aventurero James Brooke recibió Sarawak en 1841 por ayudar al sultán, y su familia siguió pidiendo.', 'Brunéi quedó partido en dos trozos. Se hizo protectorado británico en 1888 para no desaparecer.', 'En 1929 apareció petróleo justo en lo que quedaba.', [], ['e:White Rajahs', 'e:James Brooke', 'e:Brunei']],
[1962, 'petroleo', 'Una rebelión y se acabó votar', 'En 1962 ganó las elecciones un partido que quería otra cosa, y hubo una revuelta que aplastaron los británicos.', 'Desde entonces rige el estado de emergencia. Se independizó en 1984 con la ideología de la Monarquía Islámica Malaya.', 'En 2014 empezó un código penal islámico que prevé la lapidación. Tras las protestas de 2019, el sultán dijo que no se aplicará la pena de muerte.', [], ['e:Brunei revolt', 'e:Melayu Islam Beraja', 'e:Brunei']]
],
debate: 'Con casa, médico y escuela pagados, pocos protestan. ¿Están contentos o no pueden decirlo? Muchos chinos nacidos allí siguen sin nacionalidad.' },

{ id: 'vanuatu', region: OCEANIA, name: 'Vanuatu', code: 'VUT', at: [167.7, -16.2, 11],
today: 'Más de cien lenguas para unas 300.000 personas: nadie tiene más lenguas por habitante. Se entienden en bislama, un criollo del inglés. La mayoría es cristiana, y la costumbre, kastom, manda tanto como la ley.',
sources: ['e:Vanuatu', 'e:Bislama'],
steps: [
[[-1000, 'Hacia 1000 a. C.'], '', 'Los lapita', 'Navegantes llegados del oeste con cerámica decorada, cerdos y ñame.', 'En Teouma se halló su cementerio más antiguo. Después llegaron otros grupos, y cada valle fue haciendo su lengua.', 'Los saltadores de Pentecostés se tiran de una torre atados con lianas: de ahí nació el puenting.', ['polinesia'], ['e:Lapita culture', 'e:Teouma', 'e:Land diving']],
[1906, 'reparto', 'El condominio, o pandemonio', 'Británicos y franceses querían las islas. Antes se habían llevado a miles de hombres a cortar caña en Australia.', 'En 1906 mandaron los dos a la vez: dos policías, dos escuelas, dos cárceles y dos leyes.', 'Aún hay familias anglófonas y francófonas. Del trabajo en Australia vino el bislama.', [], ['e:New Hebrides', 'e:Blackbirding', 'e:Bislama']],
[1980, 'mision', 'Nuestra tierra para siempre', 'Un pastor anglicano, Walter Lini, llevó a la independencia en 1980, con un intento de separación de por medio.', 'Toda la tierra volvió a sus dueños de costumbre. No se puede vender, solo alquilar.', 'Consiguió que La Haya dijera en 2025 que los Estados deben actuar contra el cambio climático. La idea nació de unos estudiantes.', ['descolonizacion'], ['e:Walter Lini', 'e:Coconut War', 'e:Pacific Islands Students Fighting Climate Change']]
],
debate: 'En la isla de Tanna unos esperan a John Frum y otros veneraban al príncipe Felipe. Los antropólogos piden no reírse: es una manera de hablar del poder de los extranjeros.' },

{ id: 'salomon', region: OCEANIA, name: 'Islas Salomón', code: 'SLB', at: [160, -9, 8],
today: 'Casi mil islas y unas setenta lenguas, con el pijin para entenderse. Más del 90 % es cristiano. Casi todos viven en aldeas, de la huerta y la pesca. La persona se debe a su wantok, los que hablan su lengua.',
sources: ['e:Solomon Islands'],
steps: [
[1568, 'colonos', 'El oro del rey Salomón', 'Álvaro de Mendaña zarpó del Perú buscando Ofir, la tierra de las minas de Salomón.', 'No halló oro, mató a gente y les puso el nombre. Los europeos no volvieron en dos siglos.', 'Guadalcanal, Santa Isabel y San Cristóbal siguen llamándose como pueblos de España.', [], ['e:Álvaro de Mendaña de Neira', 'e:Solomon Islands']],
[1942, 'japon', 'Guadalcanal', 'Japón construía una pista para cortar el paso a Australia.', 'Seis meses de batalla y decenas de miles de muertos en una isla ajena a la guerra. Los isleños guiaron, espiaron y salvaron a Kennedy.', 'Después pidieron gobernarse: el movimiento Maasina Rule. Aún explotan bombas enterradas.', ['ww2'], ['e:Guadalcanal campaign', 'e:Maasina Ruru', 'e:Solomon Islands']],
[1998, 'tierra', 'Las tensiones', 'Independiente desde 1978. Mucha gente de Malaita se había mudado a Guadalcanal, y los locales temían por su tierra.', 'Entre 1998 y 2003 hubo milicias, unos doscientos muertos y miles de desplazados. Una misión australiana puso calma.', 'En 2019 cambió a Taiwán por China, y en 2022 firmó un pacto de seguridad con Pekín que preocupó a sus vecinos.', [], ['e:History of Solomon Islands', 'e:Regional Assistance Mission to Solomon Islands', 'e:Solomon Islands']]
],
debate: 'La tala se lleva el bosque a gran velocidad. ¿Quién firma por la tierra de un clan cuando un solo hombre cobra?' },

{ id: 'tonga', region: OCEANIA, name: 'Tonga', code: 'TON', at: [-174.8, -20, 10],
today: 'Es el único reino que queda en el Pacífico y nunca fue colonia del todo. Casi todos son polinesios y cristianos, y el domingo está cerrado por ley. Viven fuera tantos tonganos como dentro.',
sources: ['e:Tonga'],
steps: [
[[1200, 'Hacia 1200'], '', 'El imperio del mar', 'Los reyes sagrados, los tu\'i tonga, recibían tributo de islas muy lejanas en grandes canoas.', 'Levantaron un arco de piedra, el Ha\'amonga, de unas cuarenta toneladas. La hermana mayor tiene más rango que el hermano.', 'Todavía la tía paterna manda en bodas y entierros.', ['polinesia'], ['e:Tuʻi Tonga Empire', 'e:Haʻamonga ʻa Maui', 'e:Culture of Tonga']],
[1845, 'mision', 'El rey metodista', 'Taufa\'ahau se bautizó con misioneros metodistas y unió las islas.', 'Como Jorge Tupou I acabó con la servidumbre en 1862, dio constitución en 1875 y prohibió vender tierra a extranjeros.', 'Con leyes escritas pudo tratar a las potencias de igual a igual. Aún no se puede vender la tierra.', [], ['e:George Tupou I', 'e:Constitution of Tonga']],
[2010, '', 'El rey cede', 'Los nobles elegían a casi todo el Parlamento. En 2006 una protesta quemó el centro de la capital.', 'El rey Jorge Tupou V renunció a gobernar el día a día y en 2010 el pueblo eligió a la mayoría.', 'En enero de 2022 estalló un volcán submarino, la explosión más fuerte registrada con aparatos modernos, y la ola cortó el cable que unía al país con el mundo.', [], ['e:2006 Nukuʻalofa riots', 'e:2010 Tongan general election', 'e:2022 Hunga Tonga–Hunga Haʻapai eruption and tsunami']]
],
debate: '¿Cuánta democracia cabe en una sociedad de rangos? Los jóvenes que vuelven de Nueva Zelanda lo preguntan más alto que sus padres.' },

{ id: 'samoa', region: OCEANIA, name: 'Samoa', code: 'WSM', at: [-172.1, -13.7, 20],
today: 'Casi todos son samoanos, hablan samoano y van a la iglesia. Cada familia extensa elige a un jefe, el matai, y solo los matai pueden ser diputados. Hay un tercer género reconocido de antiguo, los fa\'afafine.',
sources: ['e:Samoa', 'e:Faʻamatai', 'e:Faʻafafine'],
steps: [
[1830, 'mision', 'La profecía de Nafanua', 'Una diosa de la guerra había dicho que el reino vendría del cielo.', 'El misionero John Williams desembarcó en 1830 en plena guerra, y el jefe Malietoa entendió que era eso. En pocos años se convirtió el país.', 'Cada tarde, en muchos pueblos, suena una concha y todo se para para rezar.', [], ['e:Nafanua', 'e:John Williams (missionary)', 'e:Religion in Samoa']],
[1899, 'reparto', 'Partida en dos', 'Alemania, Estados Unidos y Gran Bretaña apoyaban a jefes rivales.', 'En 1899 se la repartieron: el este es aún de Estados Unidos. Nueva Zelanda tomó el oeste en 1914 y dejó entrar un barco con gripe: murió más de una quinta parte de la gente.', 'De ese dolor nació el Mau, movimiento no violento. En 1929 la policía disparó contra una marcha y mató al jefe Tamasese, que pidió paz al morir.', ['ww1'], ['e:Tripartite Convention', 'e:Mau movement', 'e:History of Samoa']],
[1962, '', 'El primero del Pacífico', 'Fue la primera isla del Pacífico en independizarse, en 1962.', 'Juntó la asamblea de jefes con el Parlamento. En 2002 Nueva Zelanda pidió perdón.', 'En 2021 Fiame Naomi Mata\'afa fue la primera mujer al frente del Gobierno, tras encontrarse el Parlamento cerrado con llave.', ['descolonizacion'], ['e:Samoa', 'e:Fiamē Naomi Mataʻafa', 'e:2021 Samoan constitutional crisis']]
],
debate: 'Margaret Mead contó en 1928 una adolescencia samoana sin culpas. Otro antropólogo la acusó de dejarse engañar. Muchos samoanos dicen que los dos hablaron demasiado por ellos.' },

{ id: 'kiribati', region: OCEANIA, name: 'Kiribati', code: 'KIR', at: [173, 1.4, 10],
today: 'Treinta y tres atolones repartidos por un mar tan grande como la India, con unos 130.000 habitantes. Es el primer país en recibir el año nuevo. Hablan gilbertés, y son católicos o protestantes. Casi toda la tierra está a dos metros sobre el mar.',
sources: ['e:Kiribati'],
steps: [
[[1400, 'Edad Media'], '', 'La casa de todos', 'Navegantes de Micronesia, con aportes de Samoa y Tonga, poblaron los atolones.', 'Sin reyes en muchas islas, los ancianos decidían en la maneaba, una gran casa donde cada familia tiene su sitio.', 'La maneaba sigue siendo el corazón del pueblo, y dio nombre al Parlamento.', ['polinesia'], ['e:Maneaba', 'e:Kiribati']],
[1900, 'reparto', 'Fosfato y bombas', 'Gran Bretaña hizo la colonia de las Gilbert, y una empresa empezó a llevarse el suelo de Banaba como abono.', 'Los banabanos fueron trasladados a Fiyi en 1945. En Tarawa murieron miles de soldados en 1943. Luego se probaron bombas de hidrógeno en la isla de Navidad.', 'Kiribati es «Gilberts» dicho en su lengua.', ['ww2'], ['e:Banaba', 'e:Battle of Tarawa', 'e:Operation Grapple']],
[2014, '', 'Comprar tierra en otro país', 'Independiente en 1979. El mar sala los pozos y se come las playas.', 'El presidente Anote Tong habló de «migrar con dignidad» y el país compró en 2014 tierras en Fiyi.', 'El Gobierno siguiente prefirió quedarse, levantar el suelo y acercarse a China.', [], ['e:Anote Tong', 'e:Climate change in Kiribati']]
],
debate: 'Algunos estudios ven que los atolones se mueven y hasta crecen. Lo que no aguanta es el agua dulce. ¿Irse o quedarse? No todos quieren que se les llame refugiados.' },

{ id: 'tuvalu', region: OCEANIA, name: 'Tuvalu', code: 'TUV', at: [179.2, -8.5, 24],
today: 'Nueve islas y unos 10.000 habitantes: uno de los países menos poblados. Son polinesios y casi todos de la misma Iglesia protestante. Gana dinero con su dominio de internet, .tv, y con las licencias de pesca.',
sources: ['e:Tuvalu'],
steps: [
[1863, 'trata', 'Los barcos del Perú', 'Hacían falta brazos para el guano peruano.', 'En 1863 unos barcos se llevaron engañadas a cientos de personas, hasta dos tercios de alguna isla. Casi ninguna volvió.', 'Poco antes, un náufrago de las islas Cook, Elekana, había traído el cristianismo por casualidad.', [], ['e:Blackbirding', 'e:History of Tuvalu']],
[1975, 'nacion', 'Ocho juntas', 'Los británicos la gobernaban unida a las Gilbert, que eran micronesias y siete veces más.', 'En 1974 más del 90 % votó separarse. Tuvalu quiere decir «ocho juntas», por las islas habitadas de siempre.', 'Se independizó en 1978 con una bandera que lleva nueve estrellas.', ['descolonizacion'], ['e:1974 Ellice Islands self-determination referendum', 'e:Tuvalu']],
[2023, '', 'Un país que se guarda en la nube', 'Su punto más alto no llega a cinco metros.', 'Ha cambiado su constitución para decir que seguirá siendo un Estado aunque no tenga tierra, y copia sus islas en digital.', 'Un tratado con Australia deja emigrar a 280 personas al año. En el primer sorteo, en 2025, se apuntó más de un tercio del país.', [], ['e:Australia–Tuvalu Falepili Union', 'e:Climate change in Tuvalu']]
],
debate: '¿Puede existir un país sin suelo? Los juristas no lo saben, porque nunca ha pasado.' },

{ id: 'nauru', region: OCEANIA, name: 'Nauru', code: 'NRU', at: [166.93, -0.53, 40],
today: 'Una sola isla de 21 kilómetros cuadrados, con unos 12.000 habitantes: la república más pequeña. Hablan nauruano e inglés y son cristianos. Tiene una de las tasas de obesidad y diabetes más altas del mundo.',
sources: ['e:Nauru'],
steps: [
[1907, 'europa', 'El tope de la puerta', 'Un empleado descubrió que una piedra que sujetaba una puerta era fosfato purísimo.', 'Empresas alemana y británica, y luego Australia, se llevaron el suelo para abonar campos ajenos. Pagaban una miseria.', 'El centro de la isla es un paisaje de agujas de piedra donde no crece casi nada.', [], ['e:Phosphate mining in Nauru', 'e:Nauru']],
[1942, 'japon', 'Mil doscientos a Truk', 'Japón ocupó la isla y deportó a 1.200 nauruanos para hacerlos trabajar.', 'Murió más de un tercio. En enero de 1946 volvieron 737, y el total llegó a 1.500, el número que creían necesario para sobrevivir como pueblo.', 'El día en que se alcanza ese número se celebra cada 26 de octubre: Angam, llegar a casa.', ['ww2'], ['e:Japanese occupation of Nauru', 'e:Angam Day']],
[1968, 'petroleo', 'El país más rico, y el más arruinado', 'Independiente en 1968, se quedó las minas, y por persona fue de los más ricos del mundo.', 'Se compraron aviones, hoteles y un musical en Londres. Hacia el año 2000 se acabaron el fosfato y el dinero.', 'Desde 2001 cobra de Australia por encerrar allí a solicitantes de asilo. Ahora apuesta por la minería en el fondo del mar.', [], ['e:Nauru Phosphate Royalties Trust', 'e:Nauru Regional Processing Centre', 'e:Economy of Nauru']]
],
debate: 'Australia pagó en 1993 por destrozar la isla. ¿De quién es la culpa de la ruina: de quien la vació o de quien gastó mal?' },

{ id: 'palaos', region: OCEANIA, name: 'Palaos', code: 'PLW', at: [134.5, 7.4, 18],
today: 'Cientos de islas de coral y unos 18.000 habitantes. La herencia y los títulos van por la madre: las mujeres mayores eligen al jefe. Hablan palauano e inglés. Quien llega de turista firma en el pasaporte la promesa de cuidar la isla.',
sources: ['e:Palau', 'e:Culture of Palau'],
steps: [
[[1000, 'Hacia el año 1000'], '', 'Colinas como pirámides', 'Sus antiguos habitantes esculpieron colinas enteras en terrazas.', 'Organizaron aldeas con casas de hombres, los bai, pintadas con historias. Cuando la pesca escaseaba, los jefes la prohibían: el bul.', 'Con esa idea, en 2020 cerró a la pesca industrial el 80 % de su mar.', [], ['e:History of Palau', 'e:Palau National Marine Sanctuary']],
[1914, 'japon', 'Cuatro dueños en un siglo', 'España llevó misioneros, y en 1899 vendió las islas a Alemania.', 'Japón las tomó en 1914 y llevó a tantos colonos que los palauanos fueron minoría. En Peleliu, en 1944, murieron más de 12.000 soldados.', 'Quedan apellidos y palabras japonesas, y el español en el catolicismo.', ['ww2'], ['e:South Seas Mandate', 'e:Battle of Peleliu', 'e:German–Spanish Treaty (1899)']],
[1981, '', 'La constitución sin bombas', 'Bajo administración de Estados Unidos, votó en 1979 la primera constitución antinuclear del mundo.', 'Washington quería lo contrario. Hicieron falta ocho votaciones y mataron a un presidente. En 1994 se independizó asociada a Estados Unidos.', 'Washington se encarga de la defensa y paga. Es de los pocos países que reconocen a Taiwán.', ['guerrafria'], ['e:Palau', 'e:Compact of Free Association', 'e:Haruo Remeliik']]
],
debate: 'Estados Unidos instala radares por la tensión con China. Los mayores, que vivieron una guerra ajena, preguntan si volverá a pasar.' },

{ id: 'micronesia', region: OCEANIA, name: 'Micronesia', code: 'FSM', at: [158.2, 6.9, 10],
today: 'Cuatro Estados, Yap, Chuuk, Pohnpei y Kosrae, con lenguas distintas y el inglés en común, en unas seiscientas islas. Mandan a la vez los elegidos y los jefes de siempre. Muchos emigran a Guam y Hawái.',
sources: ['e:Federated States of Micronesia'],
steps: [
[[1200, 'Siglos XII a XVII'], '', 'Nan Madol y el dinero de piedra', 'En Pohnpei una dinastía, los saudeleur, gobernaba desde una ciudad de basalto sobre el agua.', 'Nadie sabe bien cómo movieron aquellas columnas. En Yap traían en balsa discos de piedra de varias toneladas, que servían de dinero.', 'La piedra no se mueve: todos saben de quién es. Los economistas la ponen de ejemplo de lo que es el dinero.', ['polinesia'], ['e:Nan Madol', 'e:Rai stones', 'e:Saudeleur dynasty']],
[1886, 'europa', 'España, Alemania, Japón', 'España reclamó las Carolinas, y el papa medió con Alemania en 1885.', 'Pohnpei se rebeló contra los españoles y luego contra los alemanes. Japón llenó Chuuk de barcos, que Estados Unidos hundió en 1944.', 'Aquellos barcos son hoy arrecifes para buceadores, y pierden combustible.', ['ww2'], ['e:Caroline Islands', 'e:Sokehs Rebellion', 'e:Operation Hailstone']],
[1986, '', 'Libre y asociada', 'Tras administrarla la ONU a través de Estados Unidos, en 1986 fue independiente con un pacto.', 'Washington paga gran parte del presupuesto y se ocupa de la defensa. Los micronesios pueden vivir y trabajar en Estados Unidos.', 'Muchos sirven en su ejército. En 1976 Mau Piailug, de Satawal, guio sin instrumentos una canoa hasta Tahití y devolvió esa ciencia a Hawái.', [], ['e:Compact of Free Association', 'e:Mau Piailug']]
],
debate: 'Chuuk habla cada cierto tiempo de separarse. ¿Qué une a islas que no comparten lengua y están a miles de kilómetros?' },

{ id: 'marshall', region: OCEANIA, name: 'Islas Marshall', code: 'MHL', at: [170, 8.8, 10],
today: 'Veintinueve atolones y cinco islas con unos 40.000 habitantes. Hablan marshalés e inglés. La tierra va por línea materna. Estados Unidos alquila Kwajalein para probar misiles. Cerca de un tercio de los marshaleses se ha ido.',
sources: ['e:Marshall Islands'],
steps: [
[[1000, 'Antes de Europa'], '', 'Mapas de palitos', 'En mitad del océano, lo importante era leer las olas.', 'Hacían cartas con varillas y conchas que mostraban cómo se doblan las olas al acercarse a una isla. Se aprendían de memoria y no se llevaban a bordo.', 'La navegación tradicional se ha vuelto a enseñar con las últimas personas que la sabían.', ['polinesia'], ['e:Marshall Islands stick chart']],
[1954, 'guerrafria', 'Bikini', 'Estados Unidos pidió en 1946 a los de Bikini que se marcharan «por el bien de la humanidad».', 'Hizo 67 pruebas nucleares. La bomba Bravo, en 1954, mil veces la de Hiroshima, cubrió de ceniza Rongelap. Los niños jugaron con ella.', 'Bikini sigue vacía. Hubo cánceres y bebés sin forma. El bañador lleva el nombre del atolón, y el 1 de marzo es día de luto.', ['ww2', 'hiroshima'], ['e:Nuclear testing at Bikini Atoll', 'e:Castle Bravo', 'e:Rongelap Atoll']],
[1986, '', 'El domo de Runit', 'En 1986 firmó ser independiente y asociada a Estados Unidos, a cambio de cerrar las demandas.', 'Un tribunal propio fijó indemnizaciones de más de 2.000 millones de dólares. Se pagó una parte mínima.', 'Una cúpula de hormigón guarda en Enewetak restos radiactivos y se agrieta mientras sube el mar.', [], ['e:Runit Island', 'e:Nuclear Claims Tribunal', 'e:Compact of Free Association']]
],
debate: 'La poeta Kathy Jetñil-Kijiner lo dice en la ONU: primero las bombas, ahora el agua, y nunca los culpables. Washington considera saldada la cuenta.' }
);
})(window.PAISES);
