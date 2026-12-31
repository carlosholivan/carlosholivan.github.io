/* Countries of western and northern Europe. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var OESTE = 'Europa occidental', NORTE = 'Norte de Europa y Báltico';
Object.assign(P.changes, {
reforma: ['📖', 'La Reforma protestante', 'En el siglo XVI media Europa rompió con el papa. Los reyes ganaron poder sobre las iglesias, los monasterios perdieron sus tierras y la Biblia se tradujo a la lengua de cada lugar. Católicos y protestantes se mataron durante más de un siglo hasta que aprendieron a repartirse el mapa.', ['e:Martin Luther', "e:Thirty Years' War"]],
vacias: ['⛪', 'Iglesias que se vacían', 'Desde los años sesenta, millones de europeos han dejado de ir a misa y muchos ya no se dicen creyentes. Pasó más deprisa donde la Iglesia había mandado mucho. Quedan las fiestas, los apellidos y los edificios, y la religión se discute sobre todo al hablar de inmigración.', ['e:Religion in Sweden', 'e:Catholic Church in Ireland']],
industria: ['🏭', 'La sociedad de las fábricas', 'Empezó en Gran Bretaña hacia 1760. La gente dejó el campo, vivió hacinada en ciudades y vendió su trabajo por horas. De ahí salieron la clase obrera, los sindicatos, el socialismo y una clase media nueva.', ['e:Industrial Revolution']],
bienestar: ['🏥', 'El Estado que cuida', 'Las huelgas, las guerras y el miedo a la revolución llevaron a pagar entre todos la sanidad, la escuela y las pensiones. Hoy es parte de la identidad de muchos países europeos, y por eso cada recorte provoca una pelea.', ['e:Beveridge Report', 'e:Sweden']],
metropoli: ['🛬', 'Cuando el imperio vuelve a casa', 'Al acabar los imperios y faltar trabajadores, llegaron a Europa personas de las antiguas colonias y de otros países. Muchos gobiernos pensaron que se irían. Se quedaron, y sus hijos son de aquí.', ['e:United Kingdom', 'e:France', 'e:Gastarbeiter']],
bautismo: ['💧', 'Reyes que se bautizan', 'Entre los siglos IX y XIV los reyes del norte y del este de Europa adoptaron el cristianismo. Daba alianzas, escritura y funcionarios. Recibirlo de Roma o de Constantinopla decidió el alfabeto, los vecinos y parte de la política hasta hoy.', ["e:Christianization of Kievan Rus'", 'e:Poland']],
sinestado: ['🎶', 'Naciones que vivieron en su lengua', 'Muchos pueblos europeos pasaron siglos dentro de imperios ajenos. En el siglo XIX, maestros, curas y poetas recogieron cuentos y canciones y escribieron gramáticas. Cuando los imperios cayeron, esas lenguas ya tenían una nación preparada.', ['e:Kalevala', 'e:Czech Republic']]
});
P.list.push(
{ id: 'francia', region: OESTE, name: 'Francia', code: 'FRA', polity: 'French Fifth Republic', at: [2.5, 46.6, 5],
today: 'El francés es la única lengua oficial. El Estado no reconoce ninguna religión. En 2025 un 43 % se decía católico, un 37,5 % sin religión y un 7 % musulmán. París pesa más que ninguna otra ciudad, y la calle es parte de la política.',
sources: ['e:France'],
steps: [
[[-51, '51 a. C.'], 'lenguas', 'De galos a romanos', 'César conquistó la Galia para ganar gloria y dinero.', 'La lengua celta desapareció poco a poco y quedó un latín de la calle. Los francos, germanos, dieron el nombre al país y adoptaron la religión y la lengua de los vencidos.', 'El francés es latín con acento propio. En la escuela se habla todavía de «nuestros antepasados los galos».', ['cesar', 'carlomagno'], ['e:France']],
[1685, 'reforma', 'Un rey, una fe', 'Católicos y protestantes se habían matado durante décadas. Los reyes vieron en la diversidad un peligro.', 'Luis XIV reunió a los nobles en Versalles y prohibió el protestantismo en 1685. Unos 200.000 hugonotes huyeron.', 'Viene de ahí la costumbre de que todo se decida en París.', ['descartes'], ['e:France']],
[1789, 'nacion', 'La Revolución', 'El Estado estaba arruinado, los nobles apenas pagaban y el pan era caro.', 'Cayeron el rey y los privilegios. Los súbditos pasaron a ser ciudadanos con los mismos derechos, y también hubo terror. La escuela enseñó después en francés y castigó el bretón o el occitano.', 'Libertad, igualdad, fraternidad. La república no quiere reconocer comunidades, solo individuos.', ['revolucion', 'ilustracion', 'napoleon'], ['e:French Revolution', 'e:France']],
[1905, 'estado', 'La laicidad', 'La Iglesia había apoyado a los reyes, y los republicanos querían quitarle la escuela.', 'La ley de 1905 separó las iglesias y el Estado y dejó de pagar a los curas.', 'Por eso se prohíben los velos y las cruces grandes en la escuela pública. Unos lo viven como libertad y otros, como una regla contra los musulmanes.', ['laicidad'], ['e:1905 French law on the Separation of the Churches and the State']],
[1962, 'metropoli', 'El fin de Argelia', 'Francia tenía un imperio enorme y consideraba Argelia parte del país. La guerra terminó en 1962.', 'Llegaron cientos de miles de franceses de Argelia, y luego familias del Magreb y África para trabajar. Muchas acabaron en bloques de las afueras.', 'La relación con el islam, el racismo y la extrema derecha arrastran aquella guerra poco contada.', ['argelia', 'fanon'], ['e:France']],
[1968, 'vacias', 'Mayo del 68', 'Una juventud numerosa y con estudios vivía en un país muy jerárquico.', 'Estudiantes y diez millones de huelguistas pararon Francia. El gobierno siguió, pero cambiaron la familia, la moral y el trato.', 'La huelga y la manifestación se ven como formas normales de participar.', ['beauvoir'], ['e:France']]
],
debate: 'El Estado no pregunta la raza ni la religión en el censo. Para unos evita divisiones; para otros esconde la discriminación. También se discute cómo contar la colonización y la guerra de Argelia.' },

{ id: 'reinounido', region: OESTE, name: 'Reino Unido', code: 'GBR', polity: 'United Kingdom', at: [-3, 54.5, 5],
today: 'Es un Estado formado por Inglaterra, Escocia, Gales e Irlanda del Norte. En 2021 el 46 % se declaraba cristiano, el 38 % sin religión y el 6 % musulmán. Salió de la Unión Europea en 2020.',
sources: ['e:United Kingdom'],
steps: [
[1066, 'lenguas', 'Una lengua de dos pisos', 'Anglos y sajones habían traído una lengua germánica. En 1066 la conquistaron nobles normandos que hablaban francés.', 'Casi toda la tierra cambió de dueño. Los campesinos siguieron con el inglés y los señores, con el francés.', 'El inglés tiene parejas de palabras: la sencilla suele ser germánica y la elegante, francesa. El acento todavía delata la clase social.', ['hastings'], ['e:Norman Conquest']],
[1534, 'reforma', 'Una Iglesia con el rey al frente', 'Enrique VIII quería anular su matrimonio y el papa no se lo permitió.', 'Creó una Iglesia propia y vendió las tierras de los monasterios. Tras un siglo de conflictos y un rey decapitado, el Parlamento quedó por encima de la corona.', 'El rey sigue siendo cabeza de la Iglesia de Inglaterra, y el Parlamento es soberano.', ['cartamagna', 'lutero'], ['e:United Kingdom']],
[1707, 'sinestado', 'Cuatro naciones', 'Inglaterra conquistó Gales e Irlanda. Escocia aceptó unirse en 1707, entre deudas y comercio.', 'El inglés arrinconó al galés y al gaélico. Escocia guardó sus leyes, su Iglesia y su escuela.', 'Desde 1999 hay parlamentos propios. Escocia votó en 2014 seguir en la unión.', [], ['e:United Kingdom']],
[1760, 'industria', 'La primera sociedad industrial', 'Había carbón, comercio, dinero y materias primas de las colonias, también algodón cultivado por esclavos.', 'Millones de personas se fueron a ciudades sucias. Los niños trabajaban en fábricas. Nacieron los sindicatos.', 'La división entre un norte que perdió sus minas y fábricas y un sur rico explica muchos votos.', ['industrial', 'marx', 'darwin'], ['e:Industrial Revolution']],
[1920, 'europa', 'Un cuarto del mundo', 'El comercio y la marina hicieron el mayor imperio de la historia.', 'Llevó el inglés, el críquet y el derecho británico, y también saqueo, hambre y fronteras mal puestas.', 'Museos llenos y una discusión sobre qué devolver. El rey lo es también de más de una docena de países, como Canadá o Australia.', ['plassey', 'trata', 'berlin'], ['e:United Kingdom']],
[1945, 'bienestar', 'El servicio nacional de salud', 'La guerra igualó sacrificios, y la gente no quería volver a la miseria de los treinta.', 'Los laboristas crearon la sanidad pública y ayudas para todos.', 'El NHS es casi una religión civil.', ['beveridge', 'ww2'], ['e:Beveridge Report']],
[2016, 'metropoli', 'Llegadas y Brexit', 'Desde los años cincuenta se pidió a caribeños e indios que vinieran a trabajar. Después llegaron europeos del este.', 'Las ciudades se hicieron muy diversas. En 2016 el 52 % votó salir de la Unión Europea, entre otras cosas para controlar la inmigración.', 'El voto dividió por edad, estudios y región, y volvió a abrir la cuestión de Escocia e Irlanda del Norte.', ['brexit'], ['e:United Kingdom']]
],
debate: 'Se discute si el imperio se debe recordar con orgullo o con vergüenza, y cuánto debió la industria a la esclavitud. El efecto del Brexit en la economía divide todavía, aunque la mayoría de los estudios ve pérdidas.' },

{ id: 'irlanda', region: OESTE, name: 'Irlanda', code: 'IRL', polity: 'Éire', at: [-8, 53.3, 7],
today: 'El 69 % se declaraba católico en 2022, frente al 84 % de 2011. El irlandés es la primera lengua oficial, pero menos de 74.000 personas lo usaban a diario en 2016. Atrae a grandes empresas de Estados Unidos.',
sources: ['e:Republic of Ireland'],
steps: [
[1650, 'reforma', 'Católicos sin tierra', 'Irlanda siguió siendo católica cuando Inglaterra se hizo protestante, y Londres la vio como amenaza.', 'Se dio la tierra a protestantes ingleses y escoceses, sobre todo en el norte. Las leyes castigaban ser católico.', 'Ser irlandés y ser católico se volvieron casi lo mismo.', [], ['e:Catholic Church in Ireland']],
[1845, 'lenguas', 'La Gran Hambruna', 'Los campesinos pobres vivían de la patata y una plaga la pudrió. El gobierno británico ayudó tarde y mal.', 'Murió un millón de personas y más de un millón emigró. Golpeó sobre todo a las zonas donde se hablaba irlandés.', 'La isla aún tiene menos habitantes que entonces, y decenas de millones de estadounidenses se dicen irlandeses.', ['hambreirlanda'], ['e:Great Famine (Ireland)']],
[1922, 'nacion', 'Independencia y partición', 'La ejecución de los rebeldes de 1916 cambió la opinión de la gente.', 'Nació el Estado Libre en 1922. El norte, con mayoría protestante, siguió en el Reino Unido, y hubo una guerra civil en el sur.', 'En el norte la violencia mató a unas 3.500 personas entre los años sesenta y 1998. Ahora la frontera no se nota, pero la pregunta sigue.', ['pascua1916', 'joyce'], ['e:Easter Rising', 'e:Republic of Ireland']],
[1937, 'estado', 'El país de los obispos', 'El nuevo Estado era pobre y dejó escuelas y hospitales a la Iglesia.', 'No había divorcio, aborto ni casi anticonceptivos. Madres solteras y niños pobres fueron encerrados en instituciones.', 'La Iglesia sigue llevando la gran mayoría de las escuelas primarias.', [], ['e:Catholic Church in Ireland']],
[2018, 'vacias', 'La confianza rota', 'Desde los noventa salieron a la luz miles de abusos a niños. El país se había enriquecido y abierto a Europa.', 'Los votantes aprobaron el divorcio, el matrimonio homosexual en 2015 y el aborto en 2018.', 'En una generación pasó de ser de los países más católicos de Occidente a uno de leyes liberales.', [], ['e:Catholic Church in Ireland']]
],
debate: 'Se discute si la respuesta británica a la hambruna fue torpeza, ideología o algo peor; la mayoría de los historiadores no habla de genocidio. La reunificación de la isla vuelve a debatirse desde el Brexit.' },

{ id: 'portugal', region: OESTE, name: 'Portugal', code: 'PRT', polity: 'Portugal', at: [-8, 39.6, 7],
today: 'Más de doscientos millones de personas hablan portugués, la mayoría en Brasil. El 80 % se declara católico. País de emigrantes durante siglos, hoy recibe inmigrantes: eran el 14 % de la población en 2025.',
sources: ['e:Portugal', 'e:Religion in Portugal'],
steps: [
[1297, 'nacion', 'Fronteras muy viejas', 'Nació de la guerra contra los reinos musulmanes y de separarse de León.', 'Su frontera con España se fijó en 1297 y casi no ha cambiado.', 'No hay grandes conflictos de regiones o lenguas. «De España, ni buen viento ni buen casamiento», dice el refrán.', [], ['e:Portugal']],
[1500, 'trata', 'Un país pequeño por los mares', 'Pobre y al borde del Atlántico, buscó oro y especias y rodeó África.', 'Llegó a Brasil, India y Japón, y empezó la trata atlántica. Lisboa se llenó de riqueza y de esclavos.', 'El fado canta la nostalgia, y en las calles hay gente de Angola, Cabo Verde y Brasil.', ['gama', 'lusiadas', 'trata'], ['e:Portugal', 'e:Os Lusíadas']],
[1497, 'expulsiones', 'Judíos convertidos a la fuerza', 'El rey quería casarse con una princesa española y no perder a sus judíos.', 'Los obligó a bautizarse. La Inquisición los persiguió desde 1536, y muchos huyeron a Ámsterdam.', 'Algunas familias guardaron ritos en secreto hasta el siglo XX.', ['spinoza'], ['e:Religion in Portugal', 'e:Baruch Spinoza']],
[1933, 'estado', 'Salazar', 'La república fue un caos y el ejército tomó el poder.', 'Salazar gobernó con policía política, Iglesia y censura, y prefirió un país rural y pobre.', 'El retraso en la escuela y la emigración a Francia vienen de entonces.', [], ['e:Portugal', 'e:Religion in Portugal']],
[1974, 'metropoli', 'Los claveles', 'Las guerras de África se llevaban hasta el 40 % del presupuesto y a los jóvenes. Los propios capitanes dieron el golpe.', 'Fue casi sin sangre. Las colonias se independizaron y volvieron más de medio millón de portugueses.', 'El 25 de abril es la gran fiesta. Muchos colegios siguen hablando de «descubrimientos», y eso se discute.', ['claveles'], ['e:Carnation Revolution']]
],
debate: 'Durante mucho tiempo se dijo que la colonización portuguesa fue más suave y mezclada. Los historiadores lo rebaten con los datos de la trata y del trabajo forzado.' },

{ id: 'paisesbajos', region: OESTE, name: 'Países Bajos', code: 'NLD', polity: 'Netherlands', at: [5.4, 52.2, 9],
today: 'Una cuarta parte del país está bajo el nivel del mar. El 58 % no tiene religión, el 28 % es cristiano y el 6 % musulmán. Fue el primero en legalizar el matrimonio homosexual, en 2001.',
sources: ['e:Netherlands'],
steps: [
[1250, '', 'Ponerse de acuerdo contra el agua', 'El suelo se hunde y el mar entra. Nadie puede salvar solo su campo.', 'Los vecinos crearon juntas para cuidar diques y molinos, y tuvieron que pactar.', 'Se suele explicar así el gusto por negociar hasta el acuerdo. Las juntas del agua todavía se votan.', [], ['e:Netherlands']],
[1568, 'reforma', 'Rebelarse contra España', 'Felipe II subió impuestos y persiguió a los protestantes.', 'Tras ochenta años de guerra nació una república de comerciantes, calvinista y sin rey. Judíos y disidentes encontraron sitio, y los católicos rezaban a escondidas.', 'La tolerancia tuvo algo de convicción y mucho de negocio.', ['spinoza', 'descartes'], ['e:Netherlands']],
[1602, 'trata', 'La Compañía de las Indias', 'Querían especias sin pasar por los portugueses, y crearon la primera gran empresa con acciones.', 'Hizo rica a Ámsterdam con conquistas, matanzas y esclavos en Asia y América. La esclavitud duró hasta 1863.', 'El rey pidió perdón en 2023.', ['voc', 'havelaar'], ['e:Netherlands']],
[1917, 'estado', 'Vivir en columnas', 'Protestantes, católicos y socialistas querían su propia escuela.', 'Cada grupo tuvo colegio, periódico, sindicato y hasta equipo de fútbol. Solo se trataban los jefes.', 'El Estado sigue pagando escuelas religiosas.', [], ['e:Netherlands']],
[1965, 'vacias', 'Las columnas se caen', 'La televisión, el dinero y la universidad mezclaron a la gente.', 'En pocos años se vaciaron las iglesias. Llegaron personas de Indonesia, Surinam, Turquía y Marruecos.', 'Un país orgulloso de su tolerancia discute con dureza sobre inmigración e islam.', [], ['e:Netherlands']]
],
debate: 'Se discute si la famosa tolerancia era respeto o indiferencia, y qué lugar debe tener la esclavitud en la historia nacional. El personaje de Zwarte Piet, con la cara pintada de negro, ha sido motivo de pelea durante años.' },

{ id: 'belgica', region: OESTE, name: 'Bélgica', code: 'BEL', polity: 'Kingdom of Belgium', at: [4.6, 50.6, 9],
today: 'Alrededor del 60 % habla neerlandés, en Flandes, y el 40 % francés, en Valonia y Bruselas. Hay también una pequeña comunidad alemana. Formar gobierno puede llevar más de un año. En 2023 el 59 % decía no tener religión.',
sources: ['e:Belgium'],
steps: [
[1830, 'nacion', 'Unidos por la religión, separados por la lengua', 'El sur católico no quiso seguir con los holandeses protestantes.', 'Se independizó en 1830. La clase alta hablaba francés en todo el país, también en Flandes.', 'Un flamenco podía ser juzgado en una lengua que no entendía. Ese agravio no se ha olvidado.', [], ['e:Belgium']],
[1885, 'reparto', 'El Congo del rey', 'Leopoldo II quería una colonia, y en 1885 la consiguió para él solo.', 'El caucho se sacó con terror y murieron muchísimas personas. El escándalo obligó al Estado a quedárselo en 1908.', 'Muchos palacios se pagaron con aquello. Hoy se retiran estatuas del rey.', ['berlin', 'caucho', 'lumumba'], ['e:Belgium']],
[1962, 'lenguas', 'Un país con frontera por dentro', 'Valonia tuvo minas y acero, y al cerrar se empobreció. Flandes se hizo rica y ganó votos.', 'Se fijó una frontera de lenguas, y entre 1970 y 1993 se convirtió en un Estado federal.', 'Hay partidos, televisiones y escuelas distintas. Bruselas y el rey son de lo poco común.', [], ['e:Belgium']]
],
debate: 'Se discute si Bélgica durará y cuánto dinero debe pasar de Flandes a Valonia. El número de muertos del Congo de Leopoldo no se conoce, porque no había censos.' },

{ id: 'alemania', region: OESTE, name: 'Alemania', code: 'DEU', polity: 'Federated Republic of Germany', at: [10.4, 51.1, 6],
today: 'Es un Estado federal de 16 regiones. Hay casi tantos católicos como protestantes, y cerca de la mitad de la población no tiene religión, sobre todo en el este. El 29 % tiene origen inmigrante. Recordar los crímenes nazis es parte de su identidad oficial.',
sources: ['e:Germany'],
steps: [
[962, '', 'Muchos príncipes y ningún centro', 'El Sacro Imperio reunía cientos de territorios, y el emperador podía poco.', 'No hubo un París. Cada corte tuvo su teatro, su universidad y su dialecto.', 'Por eso es federal y tiene tantas ciudades importantes.', ['carlomagno'], ['e:Germany']],
[1517, 'reforma', 'Lutero', 'La Iglesia vendía perdones, y la imprenta repartió la protesta.', 'Cada príncipe eligió la religión de su gente. La Guerra de los Treinta Años mató a buena parte de la población.', 'La Biblia de Lutero fijó el alemán común. Todavía hay regiones católicas y protestantes, y el Estado cobra el impuesto de las iglesias.', ['lutero', 'gutenberg', 'treinta'], ['e:Martin Luther', "e:Thirty Years' War"]],
[1871, 'nacion', 'Unirse con la guerra', 'Napoleón despertó el nacionalismo. Los poetas imaginaron una nación, y Prusia la hizo con su ejército.', 'La industria creció deprisa, y también el partido obrero. Bismarck creó seguros sociales para frenarlo.', 'El seguro de enfermedad obligatorio viene de ahí.', ['unialemana', 'napoleon', 'goethe', 'marx'], ['e:Germany']],
[1933, 'expulsiones', 'El nazismo', 'La derrota de 1918, la humillación, la crisis y un viejo antisemitismo llevaron a millones a votar a Hitler.', 'Destruyó la democracia, provocó la guerra y asesinó a seis millones de judíos y a muchos otros.', 'La Constitución empieza por la dignidad humana. Hay memoriales por todas partes y desconfianza hacia el poder fuerte.', ['ww1', 'ww2', 'holocausto', 'levi'], ['e:Germany', 'e:The Holocaust']],
[1949, 'guerrafria', 'Dos Alemanias', 'Los vencedores no se entendieron. En 1949 había dos Estados, y en 1961 un muro.', 'El oeste se hizo rico y europeo. El este tuvo pleno empleo, policía secreta y mucho ateísmo.', 'Se reunificó en 1990. El este gana menos, envejece más y vota distinto.', ['guerrafria', 'roma1957'], ['e:Germany']],
[1961, 'metropoli', 'Los trabajadores invitados', 'Faltaban brazos, y se llamó a italianos, griegos y turcos por un tiempo.', 'Se quedaron, y durante décadas se dijo que no era un país de inmigración. Desde 2015 llegaron muchos refugiados sirios.', 'Hay unos cuatro millones de personas de origen turco. La integración decide elecciones.', ['gastarbeiter'], ['e:Gastarbeiter', 'e:Germany']]
],
debate: 'Se discutió mucho si la historia alemana llevaba al nazismo o si pudo ir por otro lado. Ahora se debate si la memoria del Holocausto deja en sombra los crímenes coloniales y cómo afecta a la política hacia Israel.' },

{ id: 'austria', region: OESTE, name: 'Austria', code: 'AUT', polity: 'Second Republic of Austria', at: [14.2, 47.6, 8],
today: 'Es un país pequeño con una capital hecha para un imperio. El 55 % es católico, el 22 % no tiene religión y el 8 % es musulmán. Es neutral por ley desde 1955.',
sources: ['e:Austria'],
steps: [
[1278, '', 'La casa de los Habsburgo', 'Una familia noble consiguió Austria a finales del siglo XIII y creció casándose bien.', 'Desde Viena gobernó a checos, húngaros, croatas, italianos y muchos más. Frenó a los otomanos y devolvió el catolicismo por la fuerza.', 'La guía de teléfonos de Viena tiene apellidos de media Europa. También los pasteles y la música.', [], ['e:Austria']],
[1918, 'nacion', 'El resto de un imperio', 'La Primera Guerra Mundial rompió el imperio en Estados nacionales.', 'Quedó un país pequeño que muchos creían inviable y que quería unirse a Alemania.', 'La Viena de Freud y Kafka era producto de aquella mezcla, y se perdió.', ['ww1', 'freud', 'kafka'], ['e:Austria']],
[1938, 'expulsiones', 'Víctima o cómplice', 'Hitler, nacido en Austria, entró en 1938 y mucha gente lo recibió con aplausos.', 'Los judíos vieneses fueron expulsados o asesinados. Tras la guerra se contó que el país había sido la primera víctima.', 'Hasta los años noventa el gobierno no reconoció la participación de austriacos en los crímenes.', ['holocausto'], ['e:Austria']],
[1955, 'guerrafria', 'La neutralidad', 'Lo ocupaban las cuatro potencias. La neutralidad fue el precio para que se fueran.', 'En 1955 recuperó la independencia y se colocó entre los dos bloques.', 'La fiesta nacional celebra la neutralidad, y muchos la ven como parte de ser austriaco.', [], ['e:Austria']]
],
debate: 'Que existiera una nación austriaca distinta de la alemana era dudoso antes de 1945, y hoy casi nadie lo discute. Lo que se sigue discutiendo es el pasado nazi del partido de extrema derecha.' },

{ id: 'suiza', region: OESTE, name: 'Suiza', code: 'CHE', polity: 'Swiss Confederation', at: [8.2, 46.8, 10],
today: 'El 62 % habla alemán, el 23 % francés, el 8 % italiano y el 0,5 % romanche. Se vota varias veces al año. El 27 % de los residentes es extranjero. No pertenece a la Unión Europea.',
sources: ['e:Switzerland'],
steps: [
[1291, '', 'Aliados para que nadie mande', 'Unos valles de montaña se aliaron en 1291 contra señores de fuera.', 'Se unieron más, sin rey ni lengua común. La nación nació del pacto.', 'Cada cantón decide sus impuestos, sus escuelas y hasta sus fiestas.', [], ['e:Switzerland']],
[1531, 'reforma', 'Dos religiones en un país', 'Zúrich y Ginebra se hicieron protestantes, y los valles del centro no.', 'Hubo guerras entre cantones. Al final se aprendió a vivir juntos sin mezclarse demasiado.', 'La frontera religiosa cruza la de las lenguas, y así ningún grupo gana siempre.', ['lutero'], ['e:Switzerland']],
[1848, '', 'Votarlo todo', 'Tras una última guerra civil corta, los liberales hicieron una Constitución federal.', 'Los ciudadanos pueden parar una ley con firmas y un referéndum.', 'Los cambios son lentos y duran. Las mujeres no votaron en todo el país hasta 1971.', [], ['e:Switzerland']],
[1815, 'metropoli', 'Neutral y con dinero', 'Las potencias reconocieron su neutralidad en 1815, porque a todas les convenía.', 'No sufrió las guerras mundiales y sus bancos guardaron dinero de todos, también robado a los judíos.', 'Atrajo dinero, empresas y trabajadores extranjeros, sobre los que se vota a menudo.', [], ['e:Switzerland']]
],
debate: 'Se discute su papel en la Segunda Guerra Mundial: los bancos y los refugiados que devolvió en la frontera. También si es posible seguir siendo neutral desde la invasión de Ucrania.' },

{ id: 'suecia', region: NORTE, name: 'Suecia', code: 'SWE', polity: 'Kingdom of Sweden', at: [16, 62, 4],
today: 'Más de la mitad pertenece a la Iglesia luterana, aunque pocos van. Los impuestos y los servicios públicos son altos. Alrededor de una de cada cinco personas nació fuera. Entró en la OTAN en 2024, tras dos siglos sin alianzas militares.',
sources: ['e:Sweden', 'e:Religion in Sweden'],
steps: [
[1527, 'reforma', 'El rey se queda la Iglesia', 'Gustavo Vasa acababa de separarse de Dinamarca y necesitaba dinero.', 'Tomó las tierras de la Iglesia e hizo luterano al país. El pastor enseñaba a leer y llevaba la cuenta de cada familia.', 'Quedó una confianza rara en el Estado y en sus registros.', ['lutero'], ['e:Sweden']],
[1721, '', 'De imperio a país tranquilo', 'En el siglo XVII fue una gran potencia guerrera del Báltico.', 'Perdió su imperio en 1721 y Finlandia en 1809. No ha hecho una guerra desde 1814.', 'La paz larga ayudó a la riqueza y a una imagen de país moral.', ['treinta'], ['e:Sweden']],
[1880, 'industria', 'Hambre y un millón de emigrantes', 'Era pobre y crecía mucho la población.', 'Más de un millón de suecos se fue a Estados Unidos entre 1850 y 1910. Los que quedaron crearon sindicatos y asociaciones.', 'El miedo a perder gente empujó las primeras reformas.', [], ['e:Sweden']],
[1938, 'bienestar', 'La casa del pueblo', 'Los socialdemócratas gobernaron casi sin parar desde 1932 y pactaron con empresarios y sindicatos.', 'Hubo sanidad, guarderías y pensiones para todos. También esterilizaciones forzadas, que hoy avergüenzan.', 'El trabajo de las mujeres y la igualdad son normales, y se apoyan en lo público.', ['beveridge'], ['e:Sweden']],
[2015, 'metropoli', 'Un país que cambió de cara', 'Acogió a muchos refugiados de Chile, Irán, los Balcanes y Siria.', 'La población nacida fuera creció mucho. Algunos barrios quedaron apartados, con paro y bandas.', 'La extrema derecha pasó de ser marginal a influir en el gobierno.', [], ['e:Sweden']]
],
debate: 'Se discute cuánto del éxito sueco se debe al Estado y cuánto a la industria y a no haber sufrido las guerras. También si fue neutral de verdad: vendió hierro a la Alemania nazi.' },

{ id: 'noruega', region: NORTE, name: 'Noruega', code: 'NOR', polity: 'Kingdom of Norway', at: [10, 64, 4],
today: 'Tiene el mayor fondo de ahorro público del mundo, hecho con petróleo. El 62 % pertenece a la Iglesia de Noruega y el 27 % no tiene religión. El noruego se escribe de dos maneras oficiales. No está en la Unión Europea.',
sources: ['e:Norway'],
steps: [
[1537, 'lenguas', 'Bajo Dinamarca', 'La peste había dejado el reino sin élite. Dinamarca lo gobernó hasta 1814.', 'Se escribía en danés, y cada valle siguió hablando a su manera.', 'Con la independencia se crearon dos normas: una cercana al danés y otra hecha con los dialectos. Hablar dialecto en la tele es normal.', ['peste'], ['e:Norway']],
[1905, 'sinestado', 'La Constitución y la independencia', 'En 1814 los noruegos escribieron una Constitución, pero los entregaron a Suecia.', 'Se separaron en 1905 sin guerra.', 'El 17 de mayo desfilan los niños, no los soldados. El recelo a las uniones explica dos votaciones contra entrar en Europa.', [], ['e:Norway']],
[1898, 'nacion', 'Los samis', 'El nuevo nacionalismo quería una sola lengua, también en el norte.', 'Se prohibió el sami en la escuela y se dio tierra a quien hablara noruego.', 'Los samis tienen parlamento propio. En 2023 se aceptó oficialmente el daño hecho.', ['samis'], ['e:Norway']],
[1969, 'petroleo', 'Petróleo sin locura', 'Apareció en el mar del Norte, en un país que ya tenía democracia y sindicatos.', 'El Estado se quedó con la mayor parte y desde los noventa lo ahorra en el extranjero.', 'Paga pensiones y servicios. El país más verde en coches vive de vender petróleo.', [], ['e:Norway']]
],
debate: 'Se discute si la igualdad noruega viene del petróleo o de antes; los historiadores señalan que las bases ya existían. Y si es coherente luchar contra el cambio climático mientras se abren pozos.' },

{ id: 'dinamarca', region: NORTE, name: 'Dinamarca', code: 'DNK', polity: 'Denmark', at: [10, 56, 8],
today: 'El 71 % pertenece a la Iglesia luterana, que es oficial. La sanidad y la universidad se pagan con impuestos. Groenlandia y las islas Feroe forman parte del reino, con gobierno propio.',
sources: ['e:Denmark'],
steps: [
[965, 'bautismo', 'De vikingos a cristianos', 'Los reyes vieron que ser cristiano daba poder y evitaba ataques del Imperio alemán.', 'Harald Diente Azul se bautizó hacia 965. Los guerreros del norte acabaron gobernando también Inglaterra.', 'Una piedra con runas y un Cristo se considera la partida de nacimiento del país. El Bluetooth se llama así por Harald.', ['vikingos', 'eddas'], ['e:Denmark']],
[1536, 'reforma', 'Una Iglesia del Estado', 'Un rey arruinado por la guerra civil se quedó los bienes de la Iglesia.', 'El país se hizo luterano en 1536, con Noruega e Islandia.', 'La Constitución todavía apoya a una Iglesia, y casi nadie lo ve como un problema.', ['lutero'], ['e:Denmark']],
[1864, 'nacion', 'Perder fuera, ganar dentro', 'Había perdido Noruega en 1814, y en 1864 Prusia le quitó un tercio de lo que quedaba.', 'El país pequeño se volcó en la escuela, las cooperativas de campesinos y la lengua.', 'Se sienten un pueblo unido y sencillo. A veces cuesta entrar en él si se viene de fuera.', ['unialemana'], ['e:Denmark']],
[1933, 'bienestar', 'El Estado del bienestar', 'Los campesinos y los obreros pactaron en plena crisis.', 'Impuestos altos a cambio de seguridad. Despedir es fácil, y el Estado ayuda a buscar trabajo.', 'Es de los países con más confianza entre la gente, y uno de los más duros con el asilo.', [], ['e:Denmark']]
],
debate: 'Groenlandia, colonia durante siglos, pide cuentas por los anticonceptivos puestos a mujeres sin permiso y por los niños llevados a Dinamarca. Su independencia se discute, y Estados Unidos ha dicho que quiere la isla.' },

{ id: 'islandia', region: NORTE, name: 'Islandia', code: 'ISL', polity: 'Republic of Iceland', at: [-18.6, 65, 9],
today: 'Vive en ella menos de medio millón de personas. El islandés ha cambiado tan poco que se leen sagas medievales. El 56 % pertenece a la Iglesia luterana. No tiene ejército.',
sources: ['e:Iceland'],
steps: [
[930, '', 'Un país sin rey', 'La poblaron desde el año 874 noruegos que buscaban tierra y mujeres llegadas en gran parte de las islas británicas, muchas como esclavas.', 'Crearon en 930 una asamblea para resolver pleitos. Hacia el año 1000 decidió en ella hacerse cristiana para evitar una guerra.', 'El Althing es de los parlamentos más antiguos. Casi todos pueden seguir su árbol familiar hasta los colonos.', ['althing', 'vikingos'], ['e:Iceland']],
[1220, 'lenguas', 'Las sagas y la lengua', 'Los inviernos eran largos y había familias orgullosas de su origen.', 'Se escribieron en islandés, no en latín, las sagas y los mitos.', 'Se inventan palabras propias en vez de tomarlas del inglés, y se publican muchísimos libros.', ['eddas'], ['e:Iceland', 'e:Edda']],
[1944, 'sinestado', 'Independencia', 'Siglos bajo Noruega y Dinamarca, con hambre y volcanes. La lengua mantuvo la idea de nación.', 'Con Dinamarca ocupada por los nazis, votó ser república en 1944.', 'La pesca, que defendió hasta con barcos contra los británicos, explica que no entre en la Unión Europea.', [], ['e:Iceland']],
[2008, '', 'La quiebra', 'Los bancos crecieron hasta varias veces el tamaño del país.', 'En 2008 cayeron todos en una semana. La gente protestó con cacerolas, y hubo banqueros en prisión.', 'El turismo la salvó y encareció la vivienda.', [], ['e:Iceland']]
],
debate: 'Los historiadores discuten cuánto hay de verdad en las sagas, escritas dos o tres siglos después de lo que cuentan.' },

{ id: 'finlandia', region: NORTE, name: 'Finlandia', code: 'FIN', polity: 'Republic of Finland', at: [26, 64.5, 5],
today: 'El finés no se parece a las lenguas vecinas, salvo al estonio. El sueco, lengua del 5 %, también es oficial. El 61 % es luterano y el 36 % no tiene religión. Entró en la OTAN en 2023.',
sources: ['e:Finland'],
steps: [
[1250, 'lenguas', 'Siglos dentro de Suecia', 'Suecia la fue uniendo desde el siglo XIII, con cruzadas y colonos.', 'El sueco era la lengua del poder, y el finés, la del campo. El luteranismo enseñó a leer en finés.', 'Las leyes, la religión y la costumbre de un Estado ordenado son de esa época.', ['lutero'], ['e:Finland']],
[1835, 'sinestado', 'Una nación sacada de los cantos', 'Rusia la conquistó en 1809 y le dejó sus leyes. No era ni sueca ni rusa.', 'Un médico recogió cantos de campesinos y formó el Kalevala. El finés entró en la escuela y en la ley.', 'La cultura se apoya mucho en la lengua y en el bosque.', ['kalevala'], ['e:Kalevala', 'e:Finland']],
[1918, '', 'Blancos contra rojos', 'Se independizó en diciembre de 1917, con Rusia en revolución y mucha desigualdad.', 'Una guerra civil corta dejó más de 35.000 muertos, muchos en campos de prisioneros.', 'Se calló durante décadas. La reforma de la tierra y la escuela ayudaron a coser el país.', ['rusia'], ['e:Finland']],
[1939, 'guerrafria', 'Vivir junto a Rusia', 'Stalin la atacó en 1939. Resistió mucho más de lo esperado.', 'Perdió territorio, y cientos de miles de personas tuvieron que irse. Siguió libre a cambio de no molestar a Moscú.', 'Todos los hombres hacen el servicio militar y hay refugios para casi todos. La invasión de Ucrania la llevó a la OTAN.', ['ww2', 'ucrania2022'], ['e:Finland']]
],
debate: 'Finlandia luchó al lado de Alemania de 1941 a 1944. Se dijo que era una guerra aparte; los historiadores ven una alianza de hecho.' },

{ id: 'estonia', region: NORTE, name: 'Estonia', code: 'EST', polity: 'Republic of Estonia', at: [25.5, 58.7, 11],
today: 'Casi todo trámite se hace por internet, hasta votar. El 58 % no tiene religión, de los porcentajes más altos del mundo. Los rusos son el 20 % de la población.',
sources: ['e:Estonia'],
steps: [
[1227, 'reforma', 'Señores alemanes, siervos estonios', 'Caballeros alemanes y daneses la conquistaron y bautizaron en el siglo XIII.', 'Durante setecientos años la nobleza habló alemán, también bajo Suecia y Rusia. La Iglesia era la de los señores.', 'Ayuda a explicar que la religión importe poco.', [], ['e:Estonia']],
[1869, 'sinestado', 'Una nación que canta', 'Los campesinos ya eran libres y sabían leer.', 'En 1869 se celebró el primer gran festival de canto. Se independizó en 1918.', 'Cada cinco años canta en un solo coro una parte enorme del país.', ['cantada'], ['e:Estonia']],
[1949, 'sovietico', 'Deportaciones y rusos', 'La Unión Soviética se la quedó en 1940, por un pacto con Hitler.', 'Decenas de miles de personas fueron enviadas a Siberia. Llegaron tantos trabajadores rusos que los estonios bajaron del 97 % al 62 %.', 'Al independizarse, muchos rusos no recibieron la ciudadanía. La escuela pasa ahora al estonio.', ['ww2'], ['e:Estonia']],
[1991, '', 'Empezar de cero con ordenadores', 'Recuperó la independencia cantando, sin apenas violencia.', 'Con poca gente y poco dinero, apostó por internet en escuelas y oficinas.', 'Es de los países más digitales del mundo. En 2023, la mitad de los votos fueron en línea.', ['cantada', 'urss'], ['e:Estonia', 'e:Singing Revolution']]
],
debate: 'Para los estonios 1944 fue el cambio de un ocupante por otro; para muchos rusos del país, la liberación del nazismo. Los monumentos soviéticos han provocado disturbios.' },

{ id: 'letonia', region: NORTE, name: 'Letonia', code: 'LVA', polity: 'Republic of Latvia', at: [24.8, 56.9, 10],
today: 'El 24 % es ruso, y más de un tercio tiene el ruso como lengua materna. El letón es la única oficial. Hay luteranos, católicos y ortodoxos, y muchos sin religión.',
sources: ['e:Latvia'],
steps: [
[1201, 'reforma', 'La ciudad de los comerciantes alemanes', 'Riga nació en 1201 como base de obispos y mercaderes alemanes.', 'La nobleza alemana mandó durante siglos sobre campesinos letones.', 'Riga es de piedra alemana, y la canción popular es de los campesinos.', [], ['e:Latvia']],
[1918, 'sinestado', 'La independencia', 'En el siglo XIX se recogieron cientos de miles de canciones cortas, las dainas.', 'Al caer Rusia y Alemania, se proclamó la república en 1918 y se repartieron las fincas de los barones.', 'La fiesta del canto es también aquí una ceremonia nacional.', ['cantada', 'ww1'], ['e:Latvia']],
[1945, 'sovietico', 'Entre dos ocupaciones', 'La ocuparon los soviéticos, los nazis y otra vez los soviéticos.', 'Hubo deportaciones, y casi todos los judíos fueron asesinados, con ayuda de algunos letones. Después llegaron muchos rusos.', 'En 2012, tres de cada cuatro votantes rechazaron el ruso como segunda lengua oficial. Parte de los rusos sigue sin ciudadanía.', ['holocausto', 'urss'], ['e:Latvia']]
],
debate: 'Hay letones que recuerdan cada marzo a quienes lucharon con uniforme alemán. Unos los ven como soldados obligados a luchar contra los soviéticos y otros, como colaboradores nazis.' },

{ id: 'lituania', region: NORTE, name: 'Lituania', code: 'LTU', polity: 'Republic of Lithuania', at: [23.9, 55.3, 10],
today: 'El 74 % se declara católico, al contrario que sus vecinos bálticos. El lituano es una de las lenguas vivas que mejor conserva rasgos antiguos del indoeuropeo. Los rusos son una minoría pequeña.',
sources: ['e:Lithuania'],
steps: [
[1386, 'bautismo', 'Los últimos paganos', 'Los cruzados alemanes atacaban con la excusa de que eran paganos.', 'El gran duque se casó con la reina de Polonia en 1386 y bautizó al país. Juntos formaron uno de los mayores Estados de Europa.', 'De ahí que sea católica. La nobleza se hizo polaca, y el lituano quedó en el campo.', ['particiones'], ['e:Lithuania']],
[1864, 'sinestado', 'Libros de contrabando', 'Rusia, tras una revuelta, prohibió imprimir lituano en letras latinas, de 1864 a 1904.', 'Miles de personas pasaron libros a escondidas por la frontera. La lengua se volvió una causa.', 'Hay un día dedicado a los contrabandistas de libros.', ['librosprohibidos'], ['e:Lithuanian press ban']],
[1941, 'expulsiones', 'La Jerusalén del norte', 'Vilna era uno de los grandes centros judíos del mundo.', 'Los nazis y colaboradores lituanos asesinaron a más del 90 % de los judíos.', 'La ciudad que hoy es casi toda lituana era polaca y judía.', ['holocausto'], ['e:Lithuania']],
[1990, 'sovietico', 'La primera en irse', 'La Unión Soviética la ocupó en 1940. Los guerrilleros lucharon en los bosques hasta los años cincuenta.', 'En marzo de 1990 fue la primera república soviética en declararse independiente. Los tanques mataron a civiles en enero de 1991.', 'La emigración ha quitado mucha población. Apoya con fuerza a Ucrania.', ['cantada', 'urss'], ['e:Lithuania', 'e:Singing Revolution']]
],
debate: 'Cuesta hablar de los lituanos que participaron en el Holocausto, porque algunos fueron después héroes contra los soviéticos.' }
);
})(window.PAISES);
