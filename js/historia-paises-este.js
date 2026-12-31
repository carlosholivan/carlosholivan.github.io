/* Central and eastern Europe, the Balkans and Oceania. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var ESTE = 'Europa central y del este', BALCANES = 'Balcanes', OCEANIA = 'Oceanía';
Object.assign(P.changes, {
yugoslavia: ['🧩', 'Juntos y rotos: Yugoslavia', 'De 1918 a 1991 varios pueblos eslavos del sur, y también albaneses y otros, compartieron Estado. Con Tito vivieron en paz y con mano dura. Al hundirse la economía y el comunismo, los políticos nacionalistas ganaron con el miedo al vecino. Las guerras de los noventa mataron a más de cien mil personas.', ['e:Serbia', 'e:Bosnia and Herzegovina']],
bloque: ['🧱', 'Bajo la sombra de Moscú', 'Tras 1945, el ejército soviético dejó gobiernos comunistas en media Europa. Hubo escuela, fábricas y empleo para todos, y también policía política, censura y tanques cuando alguien quiso cambiar. Al caer en 1989, la libertad llegó junto al paro y la emigración.', ['e:Hungary', 'e:Prague Spring']],
colonos: ['🐑', 'Colonos que se quedaron', 'En Australia y Nueva Zelanda los británicos llegaron para vivir allí, no solo para mandar. Se hicieron mayoría y tomaron la tierra. Los pueblos originarios perdieron vidas, lengua e hijos, y sus nietos piden hoy tierra y voz.', ['e:Australia', 'e:New Zealand']]
});
P.list.push(
{ id: 'polonia', region: ESTE, name: 'Polonia', code: 'POL', polity: 'Republic of Poland', at: [19.3, 52, 7],
today: 'Casi toda la población se declara polaca. El 71 % se dijo católica en 2021, aunque uno de cada cinco no quiso contestar. Es de las economías que más han crecido en Europa y ha acogido a muchos ucranianos.',
sources: ['e:Poland'],
steps: [
[966, 'bautismo', 'Bautizarse de Roma', 'El príncipe Mieszko quería estar al nivel de los reyes alemanes y evitar que lo conquistaran con la excusa de convertirlo.', 'Se bautizó en 966 por el rito latino.', 'Por eso escribe con letras latinas y mira a Roma, al revés que Rusia. La fecha se celebra como origen del país.', [], ['e:Poland']],
[1569, '', 'Una república de nobles', 'Se unió con Lituania. La nobleza, muy numerosa, elegía al rey y podía bloquear leyes.', 'Convivían católicos, ortodoxos, protestantes y la mayor comunidad judía del mundo. Los campesinos eran siervos.', 'Queda el orgullo por la libertad y el recelo ante quien manda.', ['copernico'], ['e:Poland']],
[1795, 'sinestado', 'Borrada del mapa', 'El Estado era débil, y sus vecinos eran Rusia, Prusia y Austria.', 'Se la repartieron tres veces y desapareció durante 123 años. La lengua, los poetas y la Iglesia guardaron la nación.', 'Ser polaco y ser católico se unieron. Perder el país es un miedo que se nota en la política.', ['particiones'], ['e:Partitions of Poland']],
[1939, 'expulsiones', 'El país vaciado', 'Hitler y Stalin se la repartieron en 1939.', 'Murieron unos seis millones de ciudadanos, la mitad judíos. En 1945 las fronteras se movieron hacia el oeste, y se echó a millones de alemanes.', 'Un país de muchas lenguas y religiones quedó casi de una sola.', ['ww2', 'holocausto'], ['e:Poland']],
[1980, 'bloque', 'Solidaridad', 'Había un papa polaco desde 1978, y la carne no paraba de subir.', 'Los obreros de Gdansk crearon un sindicato con millones de afiliados. En 1989 ganaron las elecciones.', 'La Iglesia salió con enorme prestigio e influyó en las leyes, como la del aborto. Los jóvenes se alejan ahora de ella.', ['solidaridad'], ['e:Solidarity (Polish trade union)', 'e:Poland']]
],
debate: 'Se discute con dureza cómo hablar de los polacos que ayudaron a judíos y de los que los entregaron o mataron. Una ley de 2018 quiso castigar ciertas afirmaciones y tuvo que suavizarse.' },

{ id: 'chequia', region: ESTE, name: 'Chequia', code: 'CZE', polity: 'Czech Republic', at: [15.4, 49.8, 10],
today: 'Es de los países menos religiosos del mundo: el 57 % dijo no tener religión y el 30 % no contestó. Es muy industrial. Se separó de Eslovaquia sin violencia.',
sources: ['e:Czech Republic'],
steps: [
[1415, 'reforma', 'Jan Hus', 'Un sacerdote de Praga predicaba en checo contra la riqueza de la Iglesia. Lo quemaron en 1415.', 'Sus seguidores vencieron cinco cruzadas. Durante dos siglos casi todo el país siguió ese camino.', 'Hus tiene estatua en el centro de Praga y su día es fiesta.', ['hus', 'lutero'], ['e:Czech Republic']],
[1620, 'reforma', 'Católicos por obligación', 'Los nobles protestantes se alzaron contra los Habsburgo y perdieron en la Montaña Blanca.', 'Tuvieron que convertirse o irse. El alemán fue la lengua de la gente importante.', 'El catolicismo quedó ligado a un poder extranjero. Suele explicar en parte la falta de fe de hoy.', ['treinta'], ['e:Czech Republic']],
[1850, 'sinestado', 'Rehacer la lengua', 'El checo se hablaba en el campo y casi no se escribía.', 'Unos estudiosos hicieron diccionarios, periódicos y un teatro pagado con donativos.', 'Se es checo sobre todo por la lengua. Kafka, judío de Praga, escribía en alemán: ese mundo mezclado se perdió.', ['kafka'], ['e:Czech Republic', 'e:Franz Kafka']],
[1945, 'expulsiones', 'Fuera los alemanes', 'En 1938 las potencias entregaron a Hitler las zonas de lengua alemana.', 'Los nazis mataron a casi todos los judíos. En 1945 se expulsó a unos tres millones de alemanes.', 'Hay comarcas de frontera que aún no se han recuperado.', ['ww2'], ['e:Czech Republic']],
[1968, 'bloque', 'La Primavera de Praga', 'Los propios comunistas quisieron un socialismo con libertad.', 'Los tanques soviéticos lo aplastaron en agosto. Vinieron veinte años grises, hasta la revolución pacífica de 1989.', 'Quedan la ironía y la desconfianza hacia las grandes ideas.', ['praga1968'], ['e:Prague Spring', 'e:Czech Republic']]
],
debate: 'Se discute por qué hay tan poca religión: el recuerdo de los Habsburgo, la industria o el comunismo. Sus vecinos polacos y eslovacos también tuvieron comunismo y siguen siendo más creyentes.' },

{ id: 'eslovaquia', region: ESTE, name: 'Eslovaquia', code: 'SVK', polity: 'Slovakia', at: [19.5, 48.7, 11],
today: 'El 60 % es católico y el 24 % no tiene religión. Los húngaros son el 8 % y hay una importante minoría gitana. Es independiente desde 1993 y usa el euro.',
sources: ['e:Slovakia'],
steps: [
[1000, 'sinestado', 'Mil años en Hungría', 'Los húngaros la incorporaron en el siglo X.', 'Las ciudades hablaban alemán y húngaro, y el campo, eslovaco. En el siglo XIX se cerraron escuelas eslovacas, y los maestros fijaron la lengua escrita.', 'La relación con la minoría húngara todavía es delicada.', [], ['e:Slovakia']],
[1939, 'expulsiones', 'Un Estado aliado de Hitler', 'Muchos se sentían los hermanos pobres de los checos. Hitler les ofreció un Estado propio en 1939.', 'Lo presidió un sacerdote, Jozef Tiso, y entregó a decenas de miles de judíos. En 1944 hubo un gran levantamiento contra los nazis.', 'La primera independencia es un recuerdo incómodo.', ['holocausto'], ['e:Slovakia']],
[1993, 'bloque', 'El divorcio de terciopelo', 'Al caer el comunismo, checos y eslovacos querían reformas a distinto ritmo.', 'Los políticos acordaron separarse el 1 de enero de 1993, sin preguntar en referéndum.', 'Los dos países se llevan mejor que antes. Las fábricas de coches sostienen la economía.', ['praga1968'], ['e:Slovakia']]
],
debate: 'Hay quien defiende todavía a Tiso como patriota. La mayoría de los historiadores lo considera responsable de las deportaciones.' },

{ id: 'hungria', region: ESTE, name: 'Hungría', code: 'HUN', polity: 'Hungary', at: [19.4, 47.2, 10],
today: 'El húngaro no es indoeuropeo y no se parece al de ningún vecino. En 2022 el 29 % se dijo católico y el 40 % no contestó. En abril de 2026 Péter Magyar ganó las elecciones y acabó con dieciséis años de Viktor Orbán.',
sources: ['e:Hungary'],
steps: [
[1000, 'bautismo', 'Jinetes que se hacen cristianos', 'Los magiares llegaron de las estepas a finales del siglo IX y saqueaban Europa.', 'Esteban I se hizo coronar rey cristiano en el año 1000 y conservó la lengua.', 'La corona de san Esteban está en el Parlamento. La idea de ser un pueblo solo entre extraños es muy fuerte.', [], ['e:Hungary']],
[1526, '', 'Partida en tres', 'Los otomanos la derrotaron en Mohács.', 'Durante siglo y medio se la repartieron otomanos, Habsburgo y príncipes de Transilvania. El centro quedó despoblado y vinieron colonos de fuera.', 'Se ve a sí misma como escudo de Europa. Los baños de Budapest son herencia turca.', [], ['e:Hungary']],
[1920, 'expulsiones', 'El trauma de Trianon', 'Perdió la Primera Guerra Mundial, y las minorías querían irse.', 'El tratado de 1920 le quitó el 71 % del territorio. Más de tres millones de húngaros quedaron en otros países.', 'Se ven mapas de la gran Hungría en los coches. Aquella rabia la llevó a aliarse con Hitler.', ['ww1', 'trianon'], ['e:Hungary']],
[1956, 'bloque', 'La revolución de 1956', 'Moscú había impuesto un régimen de terror.', 'El país se alzó y los tanques lo aplastaron. Unas 200.000 personas huyeron. Luego el régimen se volvió más blando.', 'Los políticos se pelean por ser sus herederos.', ['hungria1956'], ['e:Hungary']],
[2010, 'estado', 'La era de Orbán', 'La crisis arruinó a familias endeudadas y los socialistas perdieron el crédito.', 'Orbán controló medios y tribunales, habló de una democracia «iliberal» y rechazó a los refugiados.', 'Perdió en 2026. Ahora se intenta rehacer las instituciones y recuperar dinero europeo.', [], ['e:Hungary']]
],
debate: 'Se discute la responsabilidad húngara en la deportación de más de 400.000 judíos en 1944, que un monumento de 2014 cargaba solo a los alemanes.' },

{ id: 'rusia', region: ESTE, name: 'Rusia', code: 'RUS', polity: 'Russian Federation', at: [75, 60, 1.4],
today: 'Es el país más grande del mundo. El 72 % se declara ruso, y hay más de cien pueblos. Dos tercios se dicen ortodoxos, aunque pocos van a la iglesia, y un 7 % es musulmán. Putin domina la política desde 2000. En 2022 invadió Ucrania.',
sources: ['e:Russia', 'e:Religion in Russia'],
steps: [
[988, 'bautismo', 'La fe de Bizancio', 'El príncipe Vladímir de Kiev quería una alianza con Constantinopla.', 'Trajo el cristianismo ortodoxo, y con él la escritura, los iconos y la idea de una Iglesia unida al poder.', 'Moscú se llamó más tarde «tercera Roma». Rusia y Ucrania se disputan hoy esta herencia.', ['rus', 'cirilico'], ["e:Christianization of Kievan Rus'"]],
[1480, '', 'Moscú y los mongoles', 'Los mongoles destruyeron las ciudades y cobraron tributo más de dos siglos.', 'Los príncipes de Moscú cobraban para ellos y crecieron. Después reunieron las tierras con un poder sin límites.', 'Muchos rusos temen más el desorden que la mano dura.', ['mongoles'], ['e:Russia']],
[1649, 'tierra', 'Los siervos', 'La nobleza servía al zar, y a cambio este le ató a los campesinos.', 'Desde 1649 no podían marcharse y acabaron siendo vendidos. Pedro el Grande copió a Europa para la élite, y la distancia creció.', 'La liberación de 1861 dejó deudas y poca tierra. El rencor estalló en 1905 y 1917.', ['siervos1861', 'guerraypaz', 'dostoievski'], ['e:Serfdom in Russia']],
[1700, 'sovietico', 'Un imperio hacia todas partes', 'No tiene fronteras naturales, y las pieles de Siberia daban dinero.', 'Conquistó Siberia, el Báltico, el Cáucaso y Asia Central.', 'Es un Estado de muchos pueblos donde el ruso manda. La grandeza y el miedo a ser rodeada van juntos.', [], ['e:Russia']],
[1917, 'partido', 'Revolución y terror', 'La guerra trajo hambre. Los bolcheviques prometieron paz, pan y tierra.', 'Se cerraron iglesias, se dio escuela a todos y se industrializó por la fuerza. Millones murieron de hambre o en campos.', 'Casi cada familia tiene víctimas, y a veces también verdugos. El Estado habla poco de ello.', ['rusia', 'gulag'], ['e:Russia', 'e:The Gulag Archipelago']],
[1945, 'guerrafria', 'La gran victoria', 'Hitler quería esclavizar a los eslavos.', 'Murieron unos 27 millones de soviéticos. La victoria hizo del país una superpotencia.', 'El 9 de mayo es la fiesta más sagrada, y el gobierno usa ese recuerdo para justificar la guerra de hoy.', ['ww2', 'luna'], ['e:Russia']],
[1991, '', 'La caída y Putin', 'La economía no daba más, y las repúblicas se fueron.', 'En los noventa se hundieron los ingresos y la esperanza de vida, y unos pocos se quedaron las fábricas. Putin trajo orden, petróleo caro y menos libertad.', 'Para muchos, democracia suena a caos. La oposición está en la cárcel, muerta o fuera.', ['urss', 'ucrania2022'], ['e:Russia', 'e:Dissolution of the Soviet Union']]
],
debate: '¿Rusia es Europa, Asia o algo aparte? Se discute allí desde el siglo XIX. Los historiadores advierten de que la autocracia no era un destino: hubo ciudades con asambleas, reformas y revoluciones.' },

{ id: 'ucrania', region: ESTE, name: 'Ucrania', code: 'UKR', polity: 'Ukraine', at: [31.3, 48.7, 6],
today: 'Está en guerra desde la invasión rusa de febrero de 2022. Rusia ocupa cerca de una quinta parte del país. Quedan unos 32 millones de habitantes y millones viven fuera. El ucraniano es la lengua oficial, y muchos que hablaban ruso se han pasado a él.',
sources: ['e:Ukraine'],
steps: [
[988, 'bautismo', 'La Rus de Kiev', 'Kiev dominaba la ruta entre el Báltico y Constantinopla.', 'Fue uno de los mayores Estados de Europa y se hizo ortodoxo. Los mongoles la destruyeron en 1240.', 'Ucranianos y rusos se dicen herederos suyos. Moscú apenas existía entonces.', ['rus'], ['e:Ukraine']],
[1648, '', 'Los cosacos', 'La nobleza polaca y católica mandaba sobre campesinos ortodoxos.', 'Los cosacos se rebelaron en 1648, con grandes matanzas de judíos, y crearon un Estado. Pidieron ayuda al zar y acabaron bajo su mando.', 'El cosaco libre, que elige a su jefe, es el héroe nacional.', [], ['e:Ukraine']],
[1876, 'sinestado', 'Una lengua prohibida', 'El país quedó dividido entre Rusia y Austria.', 'El zar prohibió casi todos los libros en ucraniano en 1876. En la parte austriaca se pudo publicar.', 'Por eso el oeste guardó más la lengua, y las ciudades del este hablaron ruso.', ['particiones'], ['e:Ukraine']],
[1933, 'sovietico', 'El Holodomor', 'Stalin quitó el grano a los campesinos para pagar la industria y doblegar a los ucranianos.', 'Murieron de hambre entre 3,5 y 5 millones de personas. También se fusiló a escritores y maestros.', 'Estuvo prohibido hablar de ello. Hoy es una de las bases de la identidad del país.', ['holodomor'], ['e:Holodomor']],
[1941, 'expulsiones', 'Tierra de matanzas', 'Alemania quería sus campos de trigo.', 'Murieron millones de civiles, casi todos los judíos entre ellos. Algunos nacionalistas colaboraron y mataron a polacos, y muchos más lucharon en el ejército soviético.', 'Aquellos nacionalistas son héroes para unos y criminales para otros, y Rusia lo explota.', ['ww2', 'holocausto'], ['e:Ukraine']],
[1991, 'nacion', 'Independencia y Maidán', 'Chernóbil quebró la confianza en Moscú. En 1991 el 92 % votó la independencia.', 'El país osciló entre Rusia y Europa. En 2014 unas protestas echaron al presidente, y Rusia se quedó Crimea y encendió la guerra en el este.', 'La gente se acostumbró a organizarse sola.', ['chernobil', 'urss'], ['e:Ukraine', 'e:Chernobyl disaster']],
[2022, '', 'La invasión', 'Putin negaba que Ucrania fuera una nación y no aceptaba que se acercara a la OTAN.', 'Atacó todo el país. La resistencia salvó Kiev. Hay cientos de miles de muertos y heridos.', 'La guerra ha unido la lengua, la Iglesia propia y la idea de Europa.', ['ucrania2022'], ['e:Ukraine']]
],
debate: 'Muchos Estados llaman genocidio al Holodomor. Los historiadores coinciden en que fue obra del gobierno, y discuten si quería destruir a los ucranianos como pueblo.' },

{ id: 'bielorrusia', region: ESTE, name: 'Bielorrusia', code: 'BLR', polity: 'Republic of Belarus', at: [28, 53.6, 9],
today: 'El bielorruso y el ruso son oficiales, y el 71 % habla ruso en casa. Lukashenko manda desde 1994 y el país depende de Moscú. La mayoría es ortodoxa, con una minoría católica.',
sources: ['e:Belarus'],
steps: [
[1386, 'sinestado', 'En el Gran Ducado', 'Formó parte del Estado de Lituania y luego de Polonia.', 'Una lengua antepasada del bielorruso se usó para las leyes. Después la élite se hizo polaca, y desde 1795 mandó Rusia, que prohibió la lengua en la escuela.', 'La identidad quedó en el pueblo, sin ciudades que la apoyaran.', ['particiones'], ['e:Belarus']],
[1943, 'sovietico', 'Uno de cada cuatro', 'Estaba en el camino de los nazis a Moscú, y tenía muchos partisanos y judíos.', 'Murió cerca de la cuarta parte de la población. Se quemaron cientos de aldeas con su gente dentro.', 'La victoria soviética dio al país su relato principal, y la estabilidad vale mucho.', ['ww2', 'holocausto'], ['e:Belarus']],
[1986, '', 'La nube de Chernóbil', 'El viento llevó allí cerca del 70 % de la radiación.', 'Quedó afectada una quinta parte de la tierra y hubo que vaciar pueblos.', 'La bielorrusa Svetlana Alexiévich recogió esas voces y ganó el Nobel.', ['chernobil'], ['e:Belarus']],
[2020, 'estado', 'La protesta aplastada', 'Lukashenko prometió en 1994 salvar a la gente del caos, y fue quitando los límites a su poder.', 'En 2020 cientos de miles de personas denunciaron fraude. Hubo torturas, cárcel y exilio.', 'Rusia lo salvó y usó el país para invadir Ucrania.', ['ucrania2022'], ['e:Belarus']]
],
debate: 'Hay dos banderas: la verde y roja, de origen soviético, y la blanca y roja, de la oposición. Cada una cuenta otra historia del país.' },

{ id: 'moldavia', region: ESTE, name: 'Moldavia', code: 'MDA', polity: 'Republic of Moldova', at: [28.5, 47.2, 13],
today: 'La lengua oficial es el rumano, y casi la mitad la llama moldavo. El 94 % es ortodoxo. Más de una cuarta parte de la gente trabaja fuera. En 2024 aprobó por muy poco poner en la Constitución su camino a la Unión Europea.',
sources: ['e:Moldova'],
steps: [
[1812, 'sovietico', 'Media Moldavia para Rusia', 'Era un principado vasallo de los otomanos. Rusia le quitó la mitad oriental en 1812.', 'El oeste acabó dentro de Rumanía y el este, separado de ella.', 'Hay moldavos en los dos lados de la frontera.', [], ['e:Moldova']],
[1940, 'lenguas', 'Inventar otra lengua', 'Stalin la tomó de Rumanía en 1940 y quería que no se sintiera rumana.', 'Se escribió en letras cirílicas y se llamó moldavo. Hubo hambre y deportaciones, y llegaron rusos y ucranianos.', 'Decir «hablo moldavo» o «hablo rumano» es también una opinión política.', ['cirilico'], ['e:Moldova']],
[1992, 'nacion', 'Transnistria', 'En la franja industrial del este, los rusohablantes temían una unión con Rumanía.', 'Hubo una guerra corta en 1992. La zona se gobierna sola, con soldados rusos.', 'El país vive entre Bruselas y Moscú, y las campañas electorales se llenan de dinero e injerencias.', ['urss'], ['e:Moldova']]
],
debate: 'Los lingüistas consideran que rumano y moldavo son la misma lengua. Lo que se discute es si hay una nación o dos.' },

{ id: 'rumania', region: ESTE, name: 'Rumanía', code: 'ROU', polity: 'Romania', at: [25, 45.9, 7],
today: 'Habla una lengua que viene del latín y es de mayoría ortodoxa: el 74 %. Los húngaros son el 6 % y los gitanos, al menos el 3,4 %. Millones de rumanos trabajan en Italia, España y Alemania.',
sources: ['e:Romania'],
steps: [
[106, 'lenguas', 'Latín entre eslavos', 'Trajano conquistó Dacia por su oro y llenó la provincia de colonos.', 'Roma se fue hacia el año 270, y la lengua quedó. Después la rodearon pueblos eslavos.', 'La gramática es latina, la religión es bizantina, y muchas palabras son eslavas.', ['trajano'], ['e:Romania']],
[1859, 'sinestado', 'Unir los principados', 'Valaquia y Moldavia eran vasallas del sultán. Transilvania era húngara.', 'Se unieron en 1859 y miraron a París. En 1918 se sumó Transilvania.', 'El 1 de diciembre es la fiesta nacional, y para los húngaros de allí es un día triste.', ['ww1', 'trianon'], ['e:Romania']],
[1966, 'bloque', 'Prohibido no tener hijos', 'Ceaușescu quería más trabajadores para un país grande.', 'En 1966 prohibió el aborto y casi todos los anticonceptivos. Muchas mujeres murieron, y los orfanatos se llenaron.', 'Hubo hambre y frío en los ochenta. La revolución de 1989 terminó con su fusilamiento.', ['decreto770'], ['e:Decree 770', 'e:Romania']],
[2007, '', 'Irse a trabajar', 'Las fábricas cerraron, y la entrada en la Unión Europea abrió las fronteras.', 'Se fueron varios millones, y muchos niños crecieron con los abuelos.', 'El voto de los emigrantes decide elecciones, y la corrupción enfada a todos.', [], ['e:Romania']]
],
debate: 'Los historiadores rumanos y húngaros discuten si hubo siempre población latina en Transilvania o si volvió más tarde. Hay pocas pruebas escritas. La esclavitud de los gitanos, que duró hasta 1856, se enseña desde hace poco.' },

{ id: 'bulgaria', region: BALCANES, name: 'Bulgaria', code: 'BGR', polity: 'Republic of Bulgaria', at: [25.3, 42.7, 10],
today: 'El 63 % se declara ortodoxo y el 10 % musulmán. Escribe en cirílico, alfabeto que nació allí. Ha perdido mucha población desde 1989. Usa el euro desde enero de 2026.',
sources: ['e:Bulgaria'],
steps: [
[864, 'bautismo', 'Donde nació el cirílico', 'El kan Boris gobernaba a búlgaros venidos de la estepa y a eslavos, con dioses distintos.', 'Los bautizó a todos y acogió a los discípulos de Cirilo y Metodio. La liturgia fue en eslavo.', 'El alfabeto que usan hoy más de 200 millones de personas salió de allí, y tiene un día de fiesta.', ['cirilico'], ['e:Bulgaria', 'e:Cyrillic script']],
[1393, 'millet', 'Casi cinco siglos otomanos', 'Los otomanos la conquistaron a finales del siglo XIV.', 'Perdió a su nobleza. Los cristianos pagaban más, y una parte se hizo musulmana.', 'Se la llama «el yugo turco». La cocina y muchas palabras son compartidas.', ['constantinopla'], ['e:Bulgaria', 'e:Christianity in the Ottoman Empire']],
[1878, 'nacion', 'Liberada por Rusia', 'Las matanzas de 1876 indignaron a Europa, y Rusia venció al sultán.', 'Se le prometió un país grande, y meses después las potencias lo recortaron.', 'Queda una simpatía histórica por Rusia y una discusión sin fin sobre Macedonia.', [], ['e:Bulgaria']],
[1984, 'expulsiones', 'Cambiar de nombre a la fuerza', 'El régimen comunista temía a la minoría turca.', 'Desde 1984 obligó a los turcos a llevar nombres eslavos. En 1989 unos 300.000 se fueron a Turquía.', 'La minoría tiene partido propio y es decisiva en el Parlamento.', [], ['e:Bulgaria']],
[1990, 'bloque', 'El país que se vacía', 'Al caer el comunismo cerraron fábricas y granjas.', 'Nacen pocos niños, y muchísimos jóvenes emigraron.', 'Hay aldeas sin nadie.', [], ['e:Bulgaria']]
],
debate: 'Se discute si la época otomana fue solo opresión o también convivencia. Con Macedonia del Norte discute de quién son los héroes y si el macedonio es una lengua aparte.' },

{ id: 'serbia', region: BALCANES, name: 'Serbia', code: 'SRB', polity: 'Republic of Serbia', at: [20.8, 44.2, 11],
today: 'El 81 % es ortodoxo. No reconoce la independencia de Kosovo. Tras más de un año de protestas por el derrumbe de una estación en 2024, una lista de estudiantes ganó las elecciones de 2026.',
sources: ['e:Serbia'],
steps: [
[1389, 'millet', 'Kosovo, la derrota sagrada', 'Había sido un reino fuerte con Iglesia propia. En 1389 se enfrentó a los otomanos.', 'La batalla se convirtió en leyenda: perder en la tierra para ganar el cielo. La Iglesia guardó la memoria bajo el sultán.', 'Kosovo es para muchos serbios el corazón del país, aunque vivan allí pocos.', ['kosovo1389'], ['e:Serbia']],
[1804, 'nacion', 'Campesinos que hacen un Estado', 'Los soldados del sultán abusaban de los campesinos.', 'Se levantaron en 1804 y ganaron la autonomía. Vuk Karadžić hizo una escritura para la lengua del pueblo: «escribe como hablas».', 'Es un país orgulloso de haberse liberado solo.', [], ['e:Serbia']],
[1918, 'yugoslavia', 'De Yugoslavia a la guerra', 'Un serbio de Bosnia mató al heredero austriaco en 1914. Serbia perdió a una parte enorme de su gente y encabezó el nuevo Estado común.', 'Con Tito hubo equilibrio. Milošević subió al poder en 1989 prometiendo defender a los serbios y apoyó las guerras.', 'Hubo sanciones, refugiados y criminales de guerra que algunos llaman héroes.', ['ww1', 'srebrenica'], ['e:Serbia']],
[1999, '', 'Las bombas de la OTAN', 'El ejército serbio expulsaba a los albaneses de Kosovo.', 'La OTAN bombardeó 78 días, sin permiso de la ONU. Kosovo se declaró independiente en 2008.', 'Queda rechazo a la OTAN y cercanía con Rusia, a la vez que se quiere entrar en la Unión Europea.', ['kosovo1999'], ['e:Serbia']]
],
debate: 'Cuesta aceptar la palabra genocidio para Srebrenica, que han confirmado los tribunales internacionales. Muchos serbios sienten que se olvida a sus propias víctimas.' },

{ id: 'croacia', region: BALCANES, name: 'Croacia', code: 'HRV', polity: 'Republic of Croatia', at: [16.4, 45, 10],
today: 'El 79 % es católico. Habla casi lo mismo que serbios y bosnios, y escribe en letras latinas. Está en la Unión Europea desde 2013 y usa el euro. Vive mucho del turismo.',
sources: ['e:Croatia'],
steps: [
[1102, 'bautismo', 'Hungría por dentro, Venecia por la costa', 'Al quedarse sin rey, se unió a la corona húngara en 1102. Después eligió a los Habsburgo contra los otomanos.', 'La costa fue veneciana. El interior se llenó de soldados de frontera, muchos serbios.', 'Católica y de alfabeto latino, se siente de Europa central. La costa come y vive como Italia.', [], ['e:Croatia']],
[1941, 'expulsiones', 'Los ustachas', 'El reino de Yugoslavia lo dominaban los serbios. Hitler creó en 1941 un Estado croata.', 'Los ustachas asesinaron a serbios, judíos y gitanos. Otros croatas lucharon con los partisanos de Tito.', 'El recuerdo de unos y otros divide aún a las familias.', ['ww2', 'holocausto'], ['e:Croatia']],
[1991, 'yugoslavia', 'La guerra de independencia', 'El comunismo cayó, y Milošević daba miedo. Croacia se separó en 1991.', 'Los serbios de Croacia se alzaron con ayuda del ejército. Hubo unos 20.000 muertos. En 1995 una ofensiva acabó la guerra, y unos 200.000 serbios huyeron.', 'La guerra es el origen del Estado. Los serbios bajaron del 12 % a cerca del 3 %.', ['srebrenica'], ['e:Croatia']]
],
debate: 'Las cifras de asesinados en el campo ustacha de Jasenovac se inflaron y se negaron por política. Los estudios actuales hablan de entre 80.000 y 100.000.' },

{ id: 'eslovenia', region: BALCANES, name: 'Eslovenia', code: 'SVN', polity: 'Republic of Slovenia', at: [14.8, 46.1, 16],
today: 'Es el país más rico de la antigua Yugoslavia. El 73 % se declara católico y el 18 % no tiene religión. El esloveno conserva una forma especial para hablar de dos cosas o personas.',
sources: ['e:Slovenia'],
steps: [
[1550, 'reforma', 'Una nación hecha por libros', 'Era tierra de los Habsburgo desde el siglo XIV, y las ciudades hablaban alemán.', 'El protestante Primož Trubar imprimió en 1550 los primeros libros en esloveno. El catolicismo volvió, y la lengua escrita se quedó.', 'La fiesta nacional de la cultura recuerda a un poeta, no a un general.', ['lutero', 'gutenberg'], ['e:Slovenia']],
[1991, 'yugoslavia', 'Una guerra de diez días', 'Pagaba más que las demás repúblicas y casi no tenía minorías serbias.', 'Se separó en junio de 1991. El ejército yugoslavo se retiró tras diez días.', 'Entró pronto en la Unión Europea. A miles de personas de otras repúblicas las borraron del registro y quedaron sin derechos.', [], ['e:Slovenia']]
],
debate: 'Sigue abierta la herida de los colaboradores anticomunistas fusilados sin juicio en 1945. Se discute cómo honrar a todos los muertos.' },

{ id: 'bosnia', region: BALCANES, name: 'Bosnia y Herzegovina', code: 'BIH', polity: 'Bosnia and Herzegovina', at: [17.8, 44.2, 12],
today: 'La mitad es bosniaca, de tradición musulmana; un tercio, serbia y ortodoxa; y una sexta parte, croata y católica. Hablan la misma lengua con tres nombres. Tiene tres presidentes a la vez y un supervisor internacional.',
sources: ['e:Bosnia and Herzegovina'],
steps: [
[1463, 'islam', 'Eslavos musulmanes', 'Era un reino con tres iglesias, todas débiles. Los otomanos lo tomaron en 1463.', 'Mucha gente se convirtió poco a poco: había ventajas y ciudades nuevas. Los judíos expulsados de España encontraron sitio en Sarajevo.', 'En Sarajevo hay mezquitas, iglesias y sinagogas a pocos pasos.', ['constantinopla'], ['e:Bosnia and Herzegovina', 'e:Christianity in the Ottoman Empire']],
[1878, 'nacion', 'De religiones a naciones', 'Austria la ocupó en 1878. Serbia y Croacia la querían.', 'Los ortodoxos empezaron a sentirse serbios y los católicos, croatas. El atentado de Sarajevo de 1914 encendió la guerra mundial.', 'La religión de los abuelos dice a qué nación se pertenece, aunque uno no crea.', ['ww1'], ['e:Bosnia and Herzegovina']],
[1992, 'yugoslavia', 'La guerra', 'Al romperse Yugoslavia, serbios y croatas quisieron repartírsela.', 'Hubo unos 100.000 muertos, violaciones masivas y expulsiones. Sarajevo estuvo cercada casi cuatro años. En Srebrenica mataron a más de 8.000 hombres y niños.', 'Barrios antes mezclados son ahora de un solo grupo.', ['srebrenica'], ['e:Srebrenica massacre', 'e:Bosnia and Herzegovina']],
[1995, 'reparto', 'La paz que congela', 'Estados Unidos obligó a firmar en Dayton.', 'Paró la guerra y repartió todo por grupos. Quien no es de ninguno de los tres no puede ser presidente.', 'Hay escuelas con dos entradas según el grupo. Los jóvenes se van.', [], ['e:Bosnia and Herzegovina']]
],
debate: 'Los tribunales internacionales declararon genocidio lo ocurrido en Srebrenica, y los dirigentes serbobosnios lo niegan. Cada grupo estudia otra historia en la escuela.' },

{ id: 'kosovo', region: BALCANES, name: 'Kosovo', code: 'KOS', polity: 'Kosovo', at: [20.9, 42.6, 22],
today: 'El 92 % es albanés y el 93,5 % musulmán, casi siempre poco practicante. Se declaró independiente en 2008. Lo reconocen más de cien países, pero no Serbia, Rusia, China ni España.',
sources: ['e:Kosovo'],
steps: [
[1455, 'islam', 'Serbios y albaneses', 'Había sido el centro de la Serbia medieval, con sus monasterios. Los otomanos la gobernaron casi cinco siglos.', 'Llegó el islam, y la población albanesa y musulmana creció hasta ser mayoría.', 'Cada pueblo cuenta que estaba primero.', ['kosovo1389'], ['e:Kosovo']],
[1989, 'yugoslavia', 'Vivir al margen', 'Con Tito tuvo autonomía. Milošević se la quitó en 1989 y despidió a los albaneses.', 'Los albaneses montaron escuelas y médicos en casas, sin violencia. Como nada cambiaba, apareció una guerrilla.', 'Quedó una sociedad que confía más en la familia que en el Estado.', [], ['e:Kosovo']],
[1999, 'expulsiones', 'La guerra y los bombardeos', 'El ejército serbio atacó pueblos para acabar con la guerrilla.', 'Más de 800.000 albaneses fueron expulsados y murieron más de 10.000 civiles. La OTAN intervino. Después huyeron decenas de miles de serbios.', 'Hay una estatua de Bill Clinton en la capital. Los serbios del norte viven casi aparte.', ['kosovo1999'], ['e:Kosovo']]
],
debate: 'Si Kosovo es un Estado o una provincia ocupada depende de a quién se pregunte. Algunos jefes de la guerrilla han sido juzgados en La Haya, lo que indigna a muchos albaneses.' },

{ id: 'macedonia', region: BALCANES, name: 'Macedonia del Norte', code: 'MKD', polity: 'Former Yugoslav Republic of Macedonia', at: [21.7, 41.6, 18],
today: 'El 58 % es macedonio, eslavo y ortodoxo, y el 24 % albanés, casi siempre musulmán. Cambió de nombre en 2019 para acabar con el conflicto con Grecia.',
sources: ['e:North Macedonia'],
steps: [
[1395, 'millet', 'El último trozo del imperio', 'Los otomanos la tuvieron desde finales del siglo XIV hasta 1912.', 'Vivían juntos eslavos, albaneses, turcos, griegos y judíos. Grecia, Serbia y Bulgaria se disputaron a la gente con escuelas y armas, y se repartieron la tierra.', 'Los tres vecinos discuten todavía parte de su identidad.', [], ['e:North Macedonia']],
[1945, 'yugoslavia', 'Una lengua con academia', 'Tito quiso una república propia, ni serbia ni búlgara.', 'Se fijaron la lengua y el alfabeto en 1945. La gente ganó escuela y Estado.', 'Bulgaria dice que es un dialecto búlgaro, y desde 2020 ha frenado su entrada en la Unión Europea.', [], ['e:North Macedonia']],
[2001, 'nacion', 'Albaneses y el nombre', 'Los albaneses pedían ser tratados como iguales, y hubo combates en 2001.', 'Un acuerdo hizo oficial el albanés donde viven muchos. En 2018 se pactó con Grecia el nombre nuevo.', 'Se evitó una guerra grande, un éxito poco conocido.', [], ['e:North Macedonia']]
],
debate: '¿De quién es Alejandro Magno? Los historiadores señalan que los antiguos macedonios pertenecían al mundo griego y que los eslavos llegaron mil años después. La nación actual es otra historia, y no por moderna es falsa.' },

{ id: 'albania', region: BALCANES, name: 'Albania', code: 'ALB', polity: 'Republic of Albania', at: [20, 41.1, 14],
today: 'En 2023 la mitad se declaró musulmana, el 16 % cristiana y el 17 % sin religión o creyente sin una concreta. El albanés forma una rama propia del indoeuropeo. Hay más albaneses fuera que dentro.',
sources: ['e:Albania'],
steps: [
[1444, 'islam', 'De Skanderbeg al islam', 'Un noble educado por los otomanos se rebeló y resistió unos 25 años.', 'Tras su muerte muchos huyeron a Italia. En los siglos XVII y XVIII la mayoría se hizo musulmana, para pagar menos y tener carrera.', 'El héroe nacional es un cristiano, y lo celebran los musulmanes.', ['skanderbeg'], ['e:Albania']],
[1912, 'sinestado', 'La religión de los albaneses', 'Con tres religiones y vecinos que querían repartirse la tierra, solo la lengua los unía.', 'Un poeta escribió que «la religión de los albaneses es el albanés». Se independizó en 1912, y la mitad del pueblo quedó fuera.', 'Los matrimonios entre religiones son normales.', [], ['e:Albania']],
[1967, 'bloque', 'El país que prohibió a Dios', 'Enver Hoxha rompió con Yugoslavia, con Moscú y con China, y vio enemigos por todas partes.', 'Cerró iglesias y mezquitas en 1967 y llenó el país de búnkeres. También enseñó a leer.', 'La religión volvió suave. Los búnkeres sirven de bares y museos.', ['ateismo'], ['e:Albania']],
[1991, '', 'Salir como fuera', 'Al abrirse la frontera, el país era el más pobre de Europa.', 'Miles subieron a barcos hacia Italia. En 1997 se hundieron unos negocios piramidales y hubo casi una guerra civil.', 'El dinero de los emigrantes levantó casas en todo el país.', [], ['e:Albania']]
],
debate: 'La fama de tolerancia religiosa es merecida, y también tiene que ver con décadas de ateísmo obligatorio. Se discute cómo juzgar los crímenes del régimen.' },

{ id: 'australia', region: OCEANIA, name: 'Australia', code: 'AUS', polity: 'Commonwealth of Australia', at: [134, -26, 2.2],
today: 'El 30 % de la población nació en otro país. El 44 % se declara cristiano y el 39 % sin religión. Los pueblos originarios son cerca del 4 % y viven bastantes menos años que el resto.',
sources: ['e:Australia'],
steps: [
[[-3400, 'Hace más de 50.000 años'], '', 'La cultura más antigua', 'Los primeros llegaron por mar hace entre 50.000 y 65.000 años.', 'Hablaron más de 250 lenguas y cuidaban la tierra con fuego. Los relatos dicen de quién es cada lugar.', 'Los actos públicos empiezan reconociendo a los dueños tradicionales de la tierra.', ['sueno'], ['e:Australia', 'e:The Dreaming']],
[1788, 'colonos', 'Una cárcel al otro lado del mundo', 'Las cárceles británicas estaban llenas y ya no se podía enviar presos a Norteamérica.', 'Se instaló una colonia en Sídney en 1788 como si la tierra no fuera de nadie. Las enfermedades y las matanzas hundieron la población originaria.', 'El 26 de enero es fiesta nacional para unos y día de luto para otros.', ['cook'], ['e:Australia']],
[1901, 'inmigracion', 'La Australia blanca', 'Los obreros temían a los trabajadores chinos, que cobraban menos.', 'Desde 1901 las leyes cerraron la puerta a quien no fuera europeo. Se quitaron hijos a madres aborígenes para «asimilarlos».', 'Estas leyes acabaron en 1973. El Estado pidió perdón en 2008 a las generaciones robadas.', [], ['e:Australia']],
[1992, 'tierra', 'Mabo', 'Eddie Mabo demostró que su familia tenía tierras según su propia ley.', 'El tribunal supremo rechazó en 1992 la idea de la tierra de nadie.', 'Hay enormes zonas con derechos reconocidos. En 2023 el 60 % rechazó darles una voz propia ante el Parlamento.', ['mabo'], ['e:Mabo v Queensland (No 2)', 'e:2023 Australian Indigenous Voice referendum']],
[1975, 'inmigracion', 'Un país asiático y europeo', 'Necesitaba gente, y su comercio miraba ya a Asia.', 'Llegaron vietnamitas, chinos e indios, elegidos por sus estudios. A los que llegan en barca se los encierra en islas.', 'Las ciudades son de las más diversas del mundo.', [], ['e:Australia']]
],
debate: 'La llamada guerra de la historia discute cuántos aborígenes murieron en la frontera y si se puede hablar de genocidio. Los estudios recientes han documentado cientos de matanzas.' },

{ id: 'nuevazelanda', region: OCEANIA, name: 'Nueva Zelanda', code: 'NZL', polity: 'New Zealand', at: [173, -41, 5],
today: 'El 68 % tiene origen europeo, el 18 % maorí, el 17 % asiático y el 9 % de las islas del Pacífico; se puede marcar más de uno. Más de la mitad no tiene religión. El maorí es oficial y se oye en la televisión.',
sources: ['e:New Zealand'],
steps: [
[1300, '', 'La última tierra', 'Navegantes polinesios llegaron en canoas entre 1280 y 1350.', 'Formaron tribus con tierras, fortalezas y árboles genealógicos aprendidos de memoria.', 'Un maorí se presenta diciendo su montaña, su río y su canoa.', ['polinesia'], ['e:New Zealand', 'e:Polynesian navigation']],
[1840, 'colonos', 'Un tratado con dos textos', 'Había balleneros, misioneros y armas, y los británicos temían a los franceses.', 'En 1840 los jefes firmaron un texto en maorí que hablaba de gobierno; el inglés decía soberanía. Después hubo guerras, y se confiscó la tierra.', 'El tratado se cita en leyes, juicios y discusiones de cada semana.', ['waitangi', 'cook'], ['e:Treaty of Waitangi', 'e:New Zealand']],
[1893, 'bienestar', 'Las primeras en votar', 'Una sociedad nueva de colonos quería evitar las clases de Gran Bretaña. Las mujeres reunieron miles de firmas.', 'En 1893 fue el primer país donde votaron todas las mujeres, también las maoríes.', 'Le gusta verse como un país justo y práctico.', ['votomujeres'], ['e:New Zealand']],
[1975, 'lenguas', 'Recuperar la lengua', 'En la escuela se castigaba hablar maorí, y casi se perdió.', 'Hubo una marcha por la tierra en 1975 y un tribunal para los agravios. Las abuelas abrieron guarderías en maorí.', 'Se devuelve dinero y tierra a las tribus. Todos bailan la haka, y no todos están de acuerdo con los cambios.', ['waitangi'], ['e:New Zealand', 'e:Treaty of Waitangi']]
],
debate: 'Se discute si el tratado obliga a compartir el poder o solo a tratar a todos igual. Un proyecto de ley de 2024 para redefinirlo provocó una de las mayores marchas de su historia y no salió adelante.' },

{ id: 'papua', region: OCEANIA, name: 'Papúa Nueva Guinea', code: 'PNG', polity: 'Papua New Guinea', at: [145, -6.4, 6],
today: 'Se hablan unas 840 lenguas, más que en ningún otro país. El tok pisin sirve para entenderse. Casi todos son cristianos, y desde 2025 la Constitución lo dice. El 97 % de la tierra pertenece a las comunidades.',
sources: ['e:Papua New Guinea'],
steps: [
[[-3400, 'Hace miles de años'], 'lenguas', 'Un valle, una lengua', 'Montañas, selva y agricultura propia desde hace milenios permitían vivir sin depender de otros.', 'Cada grupo guardó su lengua, sus aliados y sus enemigos.', 'La lealtad va primero al grupo que habla tu lengua. En pisin se dice wantok, «una habla».', [], ['e:Papua New Guinea']],
[1884, 'reparto', 'Alemanes, británicos y australianos', 'En 1884 se repartieron la isla sin conocer el interior.', 'Las plantaciones juntaron a gente de muchas lenguas, y nació el tok pisin. Los misioneros abrieron escuelas.', 'Una lengua de trabajo forzado es hoy la del Parlamento.', [], ['e:Papua New Guinea']],
[1975, 'tierra', 'Independiente, y cada uno con su tierra', 'Australia se fue en 1975 sin guerra.', 'Se respetó la propiedad de las comunidades. Las minas trajeron dinero y peleas; en Bougainville hubo una guerra civil.', 'Pocos se quedan sin tierra, y al Estado le cuesta hacer carreteras. Bougainville votó en 2019 casi por unanimidad ser independiente.', [], ['e:Papua New Guinea']]
],
debate: 'Se discute si la tierra comunal frena el desarrollo o protege de la miseria. También la violencia contra las mujeres y las acusaciones de brujería, y cuánto tienen de tradición o de cambio brusco.' },

{ id: 'fiyi', region: OCEANIA, name: 'Fiyi', code: 'FJI', polity: 'Republic of Fiji', at: [178, -17.8, 18],
today: 'Algo más de la mitad es de origen fiyiano y más de un tercio, indio. El 69 % es cristiano, el 24 % hindú y el 6 % musulmán. Son oficiales el inglés, el fiyiano y el hindi.',
sources: ['e:Fiji'],
steps: [
[1874, 'mision', 'Jefes, metodistas y británicos', 'Un jefe se hizo cristiano, venció a sus rivales y, lleno de deudas, cedió las islas a Londres en 1874.', 'El gobernador protegió la tierra y a los jefes fiyianos, y prohibió venderla.', 'La mayor parte de la tierra sigue siendo de los fiyianos de origen.', [], ['e:Fiji']],
[1879, 'castas', 'Trabajadores de la India', 'Los británicos querían azúcar sin sacar a los fiyianos de sus aldeas.', 'Trajeron a unos 61.000 indios con contratos muy duros. Las castas se mezclaron en los barracones, y muchos se quedaron.', 'Sus descendientes cultivan tierra alquilada, sin seguridad de conservarla.', [], ['e:Fiji']],
[1987, 'nacion', 'Los golpes', 'En 1987 ganó un gobierno apoyado por los indios.', 'Militares fiyianos dieron un golpe. Hubo otros en 2000 y 2006. Miles de familias indias emigraron.', 'Los indios pasaron de ser casi la mitad a poco más de un tercio.', [], ['e:Fiji']]
],
debate: 'Desde hace poco todos los ciudadanos se llaman oficialmente fiyianos. Para unos es igualdad; para otros borra a los primeros habitantes.' }
);
})(window.PAISES);
