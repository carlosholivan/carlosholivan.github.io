/* Countries of Arabia, North Africa, the Caucasus and Central Asia. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var ARABIA = 'Arabia y norte de África', ESTEPA = 'Cáucaso y Asia Central';
Object.assign(P.changes, {
petroleo: ['🛢️', 'La riqueza del petróleo', 'En el siglo XX, países pobres descubrieron petróleo y gas. El Estado dejó de depender de los impuestos de su gente y pudo repartir empleos, casas y subsidios. A cambio, muchos ciudadanos quedaron con poca voz, y en el Golfo el trabajo diario pasó a manos de extranjeros.', ['e:Saudi Arabia', 'e:Kuwait', 'e:Kafala system']],
sovietico: ['☭', 'Bajo Rusia y la Unión Soviética', 'El Imperio ruso conquistó el Cáucaso y Asia Central entre los siglos XVIII y XIX. La Unión Soviética trazó después repúblicas, fijó una lengua para cada una y obligó a los nómadas a asentarse. Trajo escuelas y hospitales, y también hambre, purgas y deportaciones.', ['e:National delimitation in the Soviet Union', 'e:Kazakhstan']],
amazig: ['🏔️', 'Bereberes y árabes', 'Los bereberes, o amaziges, poblaban el norte de África antes de los árabes. Se hicieron musulmanes pronto y adoptaron el árabe muy despacio, durante más de mil años. Hoy buena parte de quienes se sienten árabes desciende de ellos, y sus lenguas reclaman sitio.', ['e:Berbers']]
});
P.list.push(
{ id: 'arabia', region: ARABIA, name: 'Arabia Saudí', code: 'SAU', polity: 'Kingdom of Saudi Arabia', at: [45, 24, 2.8],
today: 'Es una monarquía gobernada por la familia que le da nombre. El islam suní es la religión oficial, y no se permite el culto público de otras. Alrededor del 40 % de la población nació fuera. Las mujeres pueden conducir desde 2018.',
sources: ['e:Saudi Arabia'],
steps: [
[622, 'islam', 'Donde empezó el islam', 'La Meca era un centro de comercio y peregrinación. Mahoma predicó en ella un solo Dios y en 622 tuvo que marcharse a Medina.', 'La nueva fe unió a tribus rivales en una comunidad. En pocas décadas el poder político se fue a Damasco y Bagdad, y Arabia quedó al margen.', 'Millones de musulmanes peregrinan cada año a La Meca. El rey usa el título de custodio de las dos mezquitas santas.', ['mahoma', 'coran'], ['e:Muhammad', 'e:Saudi Arabia']],
[1744, 'estado', 'El pacto entre un jefe y un predicador', 'Muhammad ibn Abd al-Wahhab quería limpiar el islam de cultos a santos y tumbas. Un jefe local, Muhammad bin Saud, le dio protección a cambio de apoyo religioso.', 'El pacto justificó conquistas. Los clérigos se ocuparon de la moral y la escuela, y los Saud, del poder.', 'Durante más de 250 años ha sido la base del Estado. En los últimos años el gobierno ha reducido el papel de los clérigos.', ['wahab'], ['e:Wahhabism', 'e:Saudi Arabia']],
[1932, 'nacion', 'Un reino hecho por conquista', 'Ibn Saud dominó el centro de Arabia y después el Hiyaz, con La Meca.', 'En 1932 reunió regiones muy distintas en un país con el nombre de su familia. La minoría chií del este quedó bajo un Estado que la veía con recelo.', 'La identidad de tribu y la lealtad a la casa real siguen contando en la política.', [], ['e:Saudi Arabia']],
[1938, 'petroleo', 'El petróleo', 'En 1938 se hallaron en el este enormes reservas.', 'Un país de oasis y pastores se llenó de ciudades. El dinero pagó subsidios y también escuelas y mezquitas en otros países, que difundieron la visión religiosa del reino.', 'Cerca del 80 % de los empleados del sector privado son extranjeros.', ['petroleo'], ['e:Saudi Arabia', 'e:Wahhabism']],
[1979, 'estado', 'El año del giro', 'Unos extremistas ocuparon la Gran Mezquita de La Meca en 1979, el año de la revolución en Irán.', 'La casa real respondió dando más poder a los clérigos y normas más duras, sobre todo para las mujeres.', 'Parte de los cambios recientes deshace aquello: vuelven los cines y las mujeres conducen. La crítica política se sigue pagando con la cárcel.', ['iran'], ['e:Saudi Arabia', 'e:Wahhabism']]
],
debate: 'Algunos prefieren hablar de salafismo, porque «wahabismo» lo usan sobre todo sus críticos. Se discute también cuánto influyó el dinero saudí en el extremismo de otros países y si las reformas actuales son un cambio de fondo.' },

{ id: 'yemen', region: ARABIA, name: 'Yemen', code: 'YEM', polity: 'Republic of Yemen', at: [47.5, 15.6, 4.5],
today: 'Es el país más pobre de la península arábiga y está partido por la guerra: los hutíes controlan la capital y el noroeste, y otras fuerzas, el resto. La ONU calculó unos 377.000 muertos hasta finales de 2021, muchos por hambre y enfermedad.',
sources: ['e:Yemen'],
steps: [
[-940, '', 'El reino de Saba', 'Las montañas reciben lluvia, y Saba levantó la gran presa de Marib para regar.', 'El incienso dio riqueza y contacto con el Mediterráneo y la India. Hubo ciudades mucho antes que en el resto de Arabia.', 'Yemen tiene una identidad antigua y campesina, distinta de la de los reinos del petróleo.', ['saba'], ['e:Yemen']],
[897, 'chiismo', 'Los imanes zaidíes', 'Un descendiente de Mahoma fundó en 897, en Saada, un gobierno religioso de la rama zaidí del chiismo.', 'Las tribus del norte aceptaron a esos imanes como árbitros durante más de mil años, con interrupciones. En el sur y la costa se extendió el islam suní.', 'Los hutíes nacieron en Saada, en medio de esa tradición.', [], ['e:Yemen']],
[1839, 'europa', 'Dos Yemen', 'Los británicos ocuparon Adén en 1839 para vigilar la ruta a la India. En el norte mandaron los otomanos y luego los imanes.', 'El norte derribó a los imanes en 1962. El sur logró la independencia en 1967 y fue el único Estado socialista árabe.', 'Norte y sur se unieron en 1990, pero muchos sureños quieren volver a separarse.', [], ['e:Yemen']],
[2014, '', 'La guerra actual', 'La unión repartió mal el poder, y la protesta de 2011 echó al presidente Saleh. En 2014 los hutíes tomaron la capital.', 'Arabia Saudí intervino en 2015 contra ellos, a los que apoya Irán. Los niños pequeños fueron la mayoría de los muertos.', 'La guerra sigue abierta en 2026, con nuevos frentes en el suroeste.', ['primavera'], ['e:Yemen', 'e:Arab Spring']]
],
debate: 'Se suele contar como una guerra entre suníes y chiíes, o entre Arabia e Irán. Muchos especialistas ven antes un conflicto local por el poder y la tierra, en el que entraron los de fuera.' },

{ id: 'oman', region: ARABIA, name: 'Omán', code: 'OMN', polity: 'Sultanate of Oman', at: [56.5, 20.8, 5],
today: 'Es un sultanato tranquilo en una región con muchas guerras. Un 45 % de la población sigue el ibadismo, una rama del islam que no es suní ni chií, y otro 45 % es suní. Hay muchos trabajadores de la India y otros países.',
sources: ['e:Oman'],
steps: [
[751, 'islam', 'Una tercera rama del islam', 'El ibadismo nació en Basora entre musulmanes que rechazaban a los califas de su tiempo. Los omaníes lo adoptaron.', 'Prefería elegir al imán por su virtud antes que por su familia. Las montañas lo protegieron de los imperios.', 'Ayuda a explicar que Omán se mantenga aparte en las disputas entre suníes y chiíes, y que haga de mediador.', [], ['e:Oman']],
[1698, 'trata', 'Un imperio de barcos', 'Tras echar a los portugueses hacia 1650, los omaníes los siguieron por la costa de África.', 'Dominaron puertos suajilis y en 1837 llevaron su capital a Zanzíbar. Allí crecieron las plantaciones de clavo y un gran mercado de personas esclavizadas.', 'Hay omaníes de origen africano y familias que hablan suajili. La esclavitud se prohibió en 1970.', ['zanzibar', 'suajili'], ['e:Oman']],
[1970, 'petroleo', 'El sultán que abrió el país', 'El sultán Said mantenía el país aislado y casi sin escuelas. En 1970 lo derrocó su hijo Qabús, con ayuda británica.', 'El petróleo pagó carreteras, colegios y hospitales. El poder siguió en manos del sultán.', 'Qabús gobernó hasta su muerte, en 2020, y muchos lo recuerdan como el padre del país moderno.', [], ['e:Oman']]
],
debate: 'El pasado esclavista se menciona poco en la historia oficial. Se discute también cuánto de la calma del país se debe a su tradición religiosa y cuánto al control del Estado.' },

{ id: 'emiratos', region: ARABIA, name: 'Emiratos Árabes Unidos', code: 'ARE', polity: 'United Arab Emirates', at: [54.3, 24, 7],
today: 'Es una federación de siete monarquías. Solo un 11 % de quienes viven allí son ciudadanos: la mayoría son trabajadores extranjeros, sobre todo del sur de Asia. El islam es la religión oficial, y hay iglesias y templos hindúes. No hay partidos.',
sources: ['e:United Arab Emirates'],
steps: [
[1892, 'europa', 'Perlas y tratados', 'La costa vivía de las perlas y del mar. Los británicos querían segura la ruta a la India y firmaron treguas con cada jeque.', 'Los tratados fijaron a las familias que mandaban. Las perlas cultivadas y la crisis de los años treinta arruinaron a la gente.', 'Las mismas familias gobiernan hoy cada emirato.', [], ['e:United Arab Emirates']],
[1971, 'petroleo', 'Siete emiratos y mucho petróleo', 'Abu Dabi encontró petróleo en 1958. Al irse los británicos, en 1971, los jeques se unieron para no quedar solos.', 'El dinero del petróleo se repartió entre los emiratos y pagó casas, escuelas y ciudades nuevas.', 'Dubái, con menos petróleo, apostó por el comercio, el turismo y los vuelos.', ['petroleo'], ['e:United Arab Emirates']],
[2000, 'diaspora', 'Un país de extranjeros', 'Había dinero para construir y muy poca población.', 'El sistema de la kafala ata al trabajador a quien lo contrata. Muchos pierden el pasaporte o el sueldo, y casi ninguno puede hacerse ciudadano.', 'La sociedad está dividida por nacionalidad y salario. El inglés se oye tanto como el árabe.', [], ['e:United Arab Emirates', 'e:Kafala system']]
],
debate: 'El origen de la kafala se discute: unos la relacionan con los barcos de perlas y otros con la administración británica. Las reformas recientes no convencen a las organizaciones de derechos humanos.' },

{ id: 'kuwait', region: ARABIA, name: 'Kuwait', code: 'KWT', polity: 'State of Kuwait', at: [47.6, 29.3, 12],
today: 'Es un emirato petrolero en el que los ciudadanos son menos del 30 % de los habitantes. Tuvo el Parlamento más activo del Golfo, pero el emir lo suspendió en mayo de 2024.',
sources: ['e:Kuwait'],
steps: [
[1899, 'europa', 'Puerto protegido', 'Kuwait vivía de las perlas y del comercio. El jeque Mubarak firmó en 1899 un acuerdo con los británicos.', 'Los comerciantes tenían dinero e influencia, y la familia Al Sabah gobernaba contando con ellos.', 'De ese equilibrio viene su costumbre de discutir la política más que los vecinos.', [], ['e:Kuwait']],
[1946, 'petroleo', 'Del barco al subsidio', 'El petróleo se descubrió en 1938 y se exportó desde 1946, justo cuando las perlas se hundían.', 'El Estado pasó a dar empleo, casa y sanidad a sus ciudadanos. Fijar quién lo era dejó fuera a los bidún, personas sin nacionalidad.', 'Ser ciudadano es un privilegio que se hereda. Los bidún siguen sin papeles.', ['petroleo'], ['e:Kuwait']],
[1990, '', 'La invasión de Irak', 'Sadam Husein, con deudas tras su guerra con Irán, ocupó y se anexionó Kuwait en agosto de 1990.', 'Una coalición dirigida por Estados Unidos lo expulsó en febrero de 1991. Murió cerca de un millar de civiles.', 'El país depende de la protección de Estados Unidos, y el recuerdo marca a toda una generación.', ['golfo'], ['e:Kuwait']]
],
debate: 'Irak dijo que Kuwait era una de sus provincias otomanas; los kuwaitíes recuerdan que su gobierno es anterior al Estado iraquí. Dentro, se discute si el Parlamento frenaba la economía o a los corruptos.' },

{ id: 'catar', region: ARABIA, name: 'Catar', code: 'QAT', polity: 'State of Qatar', at: [51.2, 25.3, 14],
today: 'Es uno de los países más ricos por habitante, gracias al gas. Los extranjeros son cerca del 91 % de la población y el 95 % de los trabajadores. La mayoría de los cataríes sigue la corriente wahabí.',
sources: ['e:Qatar'],
steps: [
[1916, 'europa', 'Perlas, tribus y tratados', 'La península vivía de las perlas. La familia Al Thani firmó con los británicos en 1916.', 'El tratado reforzó a esa familia frente a otros clanes y vecinos. Las perlas cultivadas japonesas trajeron años de miseria.', 'Los Al Thani gobiernan todavía.', [], ['e:Qatar']],
[1971, 'petroleo', 'El gas y la influencia', 'Independiente en 1971, Catar tiene la tercera reserva de gas del mundo.', 'Con ese dinero creó la cadena Al Jazeera, universidades y una política exterior propia. En 2022 organizó el Mundial, con duras críticas por el trato a los obreros.', 'Un país diminuto media en conflictos lejanos. Sus vecinos rompieron relaciones con él entre 2017 y 2021.', ['petroleo'], ['e:Qatar', 'e:Kafala system']]
],
debate: 'Las cifras de trabajadores muertos en las obras del Mundial varían muchísimo según quién las cuenta y qué muertes incluye.' },

{ id: 'jordania', region: ARABIA, name: 'Jordania', code: 'JOR', polity: 'Kingdom of Jordan', at: [36.6, 31.2, 7],
today: 'Es una monarquía estable entre países en guerra. Cerca del 95 % es musulmán, casi siempre suní, con una minoría cristiana antigua. Más de dos millones de refugiados palestinos registrados viven allí, y la mayoría tiene la nacionalidad.',
sources: ['e:Jordan'],
steps: [
[106, '', 'Petra, un cruce de caravanas', 'Los nabateos, un pueblo árabe, controlaban el paso del incienso y sabían guardar el agua en el desierto.', 'Su capital, Petra, mezcló estilos griegos y orientales. Roma se anexionó el reino en 106.', 'Petra es el símbolo del país y su gran atracción turística.', ['petra'], ['e:Jordan']],
[1921, 'europa', 'Un reino para un príncipe', 'Los hachemíes dirigieron la rebelión árabe de 1916 junto a los británicos. En 1921 Londres dio a uno de ellos, Abdalá, las tierras al este del Jordán.', 'El nuevo Estado se apoyó en las tribus beduinas y en un ejército formado por británicos.', 'La misma familia reina hoy, y las tribus siguen siendo la base del ejército.', ['ww1'], ['e:Jordan']],
[1948, 'expulsiones', 'La llegada de los palestinos', 'Las guerras de 1948 y 1967 llevaron a cientos de miles de palestinos. Jordania se anexionó Cisjordania en 1950 y la perdió en 1967.', 'En 1970 el ejército luchó contra las guerrillas palestinas y las expulsó al Líbano.', 'La relación entre jordanos de origen palestino y de origen tribal es un asunto delicado del que se habla en voz baja.', ['israel'], ['e:Jordan']],
[2011, 'expulsiones', 'País de refugio', 'Las guerras de Irak y Siria empujaron a mucha gente hacia una frontera segura.', 'Llegaron alrededor de 1,4 millones de sirios. Faltan agua, casas y empleo.', 'Jordania vive en parte de la ayuda exterior que recibe por esa acogida.', ['primavera'], ['e:Jordan']]
],
debate: 'No hay cifra oficial de cuántos jordanos son de origen palestino, y las estimaciones van desde menos de la mitad hasta bastante más. La propia falta de dato es parte de la cuestión.' },

{ id: 'marruecos', region: ARABIA, name: 'Marruecos', code: 'MAR', polity: 'Morocco', at: [-6.5, 31.8, 4],
today: 'Es una monarquía cuyo rey es también jefe religioso. El árabe y el amazig son oficiales, y una cuarta parte habla alguna lengua bereber. El francés pesa mucho en la empresa y la universidad. Casi todos son musulmanes suníes.',
sources: ['e:Morocco'],
steps: [
[[788, 'Siglos VII a XIII'], 'amazig', 'Bereberes musulmanes', 'Idrís I, un descendiente de Mahoma que huía de los abasíes, fundó un reino en 788 con el apoyo de tribus bereberes.', 'El islam arraigó sin que mandaran siempre árabes. Los almorávides y los almohades, dinastías bereberes, gobernaron también al-Ándalus.', 'Fez sigue siendo un centro religioso. Muchos marroquíes se sienten a la vez árabes, bereberes y andalusíes.', ['almohades', 'averroes'], ['e:Morocco', 'e:Berbers', 'e:Almohad Caliphate']],
[1609, 'expulsiones', 'El refugio de al-Ándalus', 'España expulsó a los judíos en 1492 y a los moriscos entre 1609 y 1614.', 'Muchos se instalaron en Fez, Tetuán, Rabat y otras ciudades. Llevaron oficios, música y arquitectura.', 'La música andalusí es parte de la cultura nacional. La Constitución de 2011 reconoce también la herencia judía.', ['moriscos'], ['e:Morocco', 'e:Expulsion of the Moriscos']],
[1666, 'estado', 'Reyes descendientes del Profeta', 'Los alauíes tomaron Fez en 1666. Decían descender de Mahoma, lo que les daba autoridad sobre tribus divididas.', 'Marruecos fue el único país del norte de África que no dominaron los otomanos.', 'La misma dinastía reina todavía. El título de emir de los creyentes hace muy difícil criticar al rey.', [], ['e:Morocco']],
[1912, 'europa', 'Protectorado francés y español', 'Las deudas y la rivalidad europea llevaron al tratado de 1912: Francia se quedó con la mayor parte y España, con el norte y el sur.', 'Francia conservó al sultán y las medinas, y construyó ciudades nuevas al lado para los europeos.', 'De ahí vienen el peso del francés y del español, y la disputa por el Sáhara Occidental, que España dejó en 1975.', ['rif'], ['e:Morocco']],
[2011, 'nacion', 'El amazig, lengua oficial', 'Tras la independencia de 1956, la escuela usó el árabe, y los bereberes reclamaron su sitio durante décadas.', 'Con las protestas de 2011, el rey ofreció una nueva Constitución que hizo oficial el amazig y recortó algo sus poderes.', 'Los carteles públicos llevan tres escrituras: árabe, amazig y latina. Enseñarlo de verdad va más despacio.', ['primavera'], ['e:Berbers', 'e:Arab Spring', 'e:Morocco']]
],
debate: 'El Sáhara Occidental es el gran desacuerdo: Marruecos lo considera suyo y el Frente Polisario pide la independencia. La ONU lo tiene por territorio pendiente de descolonizar. También se discute cuántos marroquíes son «árabes» o «bereberes», porque casi todos son ambas cosas.' },

{ id: 'argelia', region: ARABIA, name: 'Argelia', code: 'DZA', polity: "People's Democratic Republic of Algeria", at: [2.8, 30.5, 2.7],
today: 'Es el país más grande de África. El árabe y el amazig son oficiales, y el francés sigue muy presente. El ejército pesa mucho en el poder y la economía vive del gas y el petróleo.',
sources: ['e:Algeria'],
steps: [
[[1052, 'Siglos VII a XVII'], 'amazig', 'Del bereber al árabe', 'El islam llegó en el siglo VII. En el XI, los fatimíes de Egipto enviaron a las tribus árabes de Banu Hilal para castigar a una dinastía bereber.', 'Las tribus ocuparon las llanuras y el árabe avanzó por el campo. En montañas como la Cabilia siguió el bereber.', 'La Cabilia defiende con fuerza su lengua y ha encabezado muchas protestas.', ['hilal'], ['e:Berbers', 'e:Algeria']],
[1830, 'europa', 'Una colonia para vivir en ella', 'Francia desembarcó en 1830, en parte por razones de política interna. Decidió quedarse y llevar colonos.', 'La conquista mató a cientos de miles de personas; un historiador calcula unas 825.000 hasta 1875. Las mejores tierras pasaron a europeos, y los musulmanes no tenían los mismos derechos.', 'Es la herida central del país. El francés quedó como lengua de estudios y negocios.', ['argel1830', 'camus'], ['e:French conquest of Algeria', 'e:Algeria']],
[1954, 'nacion', 'La guerra de independencia', 'Un millón de europeos vivía allí, y París consideraba Argelia parte de Francia. Las reformas llegaron tarde.', 'Hubo atentados, matanzas y torturas entre 1954 y 1962. Las cifras de argelinos muertos van de 400.000 a 1,5 millones. Unos 900.000 europeos huyeron.', 'El Estado se apoya en la memoria de esa guerra. En Francia vive una gran comunidad de origen argelino.', ['argelia', 'fanon'], ['e:Algerian War', 'e:Algeria']],
[1980, 'lenguas', 'Volver al árabe', 'Los nuevos gobiernos quisieron recuperar la identidad que la colonia había negado y pusieron la escuela en árabe.', 'Trajeron maestros de otros países árabes. Los estudios mejor pagados siguieron en francés, y los bereberes se sintieron borrados.', 'El amazig se hizo oficial mucho después. Entre árabe, francés, bereber y ahora inglés, la lengua es un debate político.', [], ['e:Algeria', 'e:Berbers']],
[1992, 'estado', 'La década negra', 'El partido islamista iba a ganar las elecciones y el ejército las anuló.', 'La guerra civil causó más de 100.000 muertos hasta 2002, con matanzas de pueblos enteros.', 'El miedo a repetirla frenó las protestas durante años. En 2019 la gente salió en masa, sin violencia, y forzó la salida del presidente Buteflika.', ['primavera'], ['e:Algeria']]
],
debate: 'Francia y Argelia no están de acuerdo ni en las cifras ni en las palabras: disculpas, crímenes, memoria. Sobre la guerra civil se discute quién cometió algunas matanzas, y una ley limita investigarlo.' },

{ id: 'libia', region: ARABIA, name: 'Libia', code: 'LBY', polity: 'State of Libya', at: [17.5, 27, 3],
today: 'Tiene grandes reservas de petróleo y dos gobiernos rivales, uno en Trípoli y otro en el este. Muchas milicias mandan en su propia ciudad o tribu. La lengua oficial es el árabe, y hay comunidades bereberes, tuaregs y tubu.',
sources: ['e:Libya'],
steps: [
[[-630, 'Desde la Antigüedad'], '', 'Tres regiones separadas por el desierto', 'Entre Tripolitania, al oeste, y Cirenaica, al este, hay cientos de kilómetros de desierto. El Fezán queda en el sur.', 'El oeste miró a Cartago y el Magreb; el este, a Grecia y Egipto; el sur, al Sahara.', 'La división actual entre Trípoli y Bengasi sigue en parte esa línea.', ['colonias'], ['e:Libya']],
[1911, 'europa', 'La conquista italiana', 'Italia quería un imperio como los demás e invadió el país en 1911. En el este resistió la hermandad religiosa de los sanusíes.', 'La represión fascista encerró a los beduinos en campos. Murió alrededor de una cuarta parte de la población de Cirenaica.', 'Omar al-Mujtar, ahorcado en 1931, es el héroe nacional.', ['mujtar'], ['e:Libya']],
[1951, 'petroleo', 'Un reino pobre que se hizo rico', 'La ONU impulsó la independencia de 1951 y el jefe sanusí fue rey. En 1959 apareció el petróleo.', 'El dinero llegó antes que las instituciones, y muchos se sintieron fuera del reparto.', 'Casi todo depende aún del petróleo, y controlar los puertos es controlar el país.', [], ['e:Libya']],
[1969, 'estado', 'Gadafi, un Estado sin Estado', 'Gadafi tomó el poder en 1969 y prometió el gobierno directo del pueblo.', 'Mejoraron las casas, la escuela y la sanidad. A la vez prohibió los partidos, persiguió a sus críticos y jugó con las tribus.', 'Cuando cayó no había partidos ni ejército ni leyes que todos aceptaran.', [], ['e:Libya']],
[2011, '', 'La caída y las milicias', 'La revuelta de 2011 empezó en el este. La OTAN bombardeó a las fuerzas de Gadafi, que murió en octubre.', 'Murieron al menos 30.000 personas, y los grupos armados no entregaron las armas.', 'Desde 2014 hay poderes rivales. El país es además una ruta peligrosa para migrantes hacia Europa.', ['primavera'], ['e:Libya', 'e:Arab Spring']]
],
debate: 'Se discute si la intervención de la OTAN evitó una matanza o hundió el país, o ambas cosas. También si las tribus son la causa de la división o el refugio de la gente cuando falla el Estado.' },

{ id: 'kazajistan', region: ESTEPA, name: 'Kazajistán', code: 'KAZ', polity: 'Kazakhstan', at: [67, 48, 2.2],
today: 'Los kazajos son hoy el 71 % de la población y los rusos, un 14 %. El kazajo y el ruso son oficiales. El 69 % se declara musulmán en un Estado laico. Es rico en petróleo y uranio.',
sources: ['e:Kazakhstan'],
steps: [
[1465, '', 'El kanato de la estepa', 'Al romperse la Horda de Oro, dos jefes fundaron hacia 1465 un kanato de pastores.', 'La vida seguía a los rebaños, en clanes agrupados en tres «hordas» o zhuz. El islam convivía con costumbres anteriores.', 'Mucha gente sabe aún a qué clan y a qué zhuz pertenece su familia.', ['mongoles'], ['e:Kazakhstan']],
[1890, 'sovietico', 'Colonos en la estepa', 'Rusia absorbió la estepa poco a poco y desde los años noventa del siglo XIX animó a campesinos a instalarse.', 'Cerca de un millón de colonos llegó a comienzos del siglo XX. Los pastores perdieron pastos y rutas.', 'El norte tiene todavía mucha población rusa.', [], ['e:Kazakhstan']],
[1931, 'sovietico', 'El hambre que acabó con los nómadas', 'Stalin colectivizó el campo, requisó el ganado y obligó a los pastores a asentarse.', 'Entre 1930 y 1933 murieron entre 1,3 y 2,3 millones de personas, casi todas kazajas: cerca de cuatro de cada diez kazajos.', 'Los kazajos quedaron en minoría en su propia república, y el nomadismo desapareció casi por completo.', ['hambrekazaja'], ['e:Kazakh famine of 1930–1933']],
[1954, 'expulsiones', 'Tierra de deportados y cohetes', 'Stalin deportó allí a alemanes del Volga, tártaros de Crimea y otros pueblos. En los años cincuenta, la campaña de las Tierras Vírgenes llevó a muchos más.', 'En 1959 los rusos eran el 43 % y los kazajos, el 30 %. En las ciudades se hablaba ruso.', 'Muchos urbanos hablan mejor ruso que kazajo, y el país reúne a decenas de pueblos.', [], ['e:Kazakhstan']],
[1991, 'nacion', 'Hacer kazajo Kazajistán', 'Fue la última república en dejar la Unión Soviética. Muchos rusos y alemanes se marcharon.', 'Nazarbáyev gobernó casi treinta años, promovió el kazajo y cuidó la relación con Moscú.', 'La lengua kazaja gana terreno. La cercanía de Rusia y de China obliga a un equilibrio constante.', ['urss'], ['e:Kazakhstan']]
],
debate: 'Se discute si la hambruna fue un genocidio: una comisión kazaja la llamó así, y varios historiadores hablan de negligencia criminal sin intención de exterminio. El asunto es delicado por la relación con Rusia.' },

{ id: 'uzbekistan', region: ESTEPA, name: 'Uzbekistán', code: 'UZB', polity: 'Republic of Uzbekistan', at: [64.3, 41.3, 4],
today: 'Es el país más poblado de Asia Central. El 94 % es musulmán, casi todo suní, en un Estado laico que vigila la religión. El uzbeko es oficial y el ruso se usa mucho. En Samarcanda y Bujará muchos hablan tayiko, una forma del persa.',
sources: ['e:Uzbekistan'],
steps: [
[[712, 'Siglos V a. C. a X'], 'lenguas', 'Los mercaderes de Samarcanda', 'Los sogdianos, de lengua irania, fueron los grandes comerciantes de la Ruta de la Seda.', 'Con las conquistas árabes llegó el islam. De la región salieron sabios como Al-Juarismi, cuyo nombre dio la palabra «algoritmo».', 'Las ciudades oasis conservan esa cultura persa y musulmana, distinta de la de la estepa.', ['seda', 'algebra'], ['e:Uzbekistan', 'e:Muhammad ibn Musa al-Khwarizmi']],
[1370, 'estado', 'Tamerlán', 'Timur aprovechó la ruptura de los reinos mongoles y conquistó desde la India hasta Anatolia.', 'Mató a poblaciones enteras y llevó a sus artesanos a Samarcanda. Su nieto Ulugh Beg la hizo un centro de astronomía.', 'Tras la independencia sustituyó a Marx y Lenin en las plazas como padre de la nación. En otros países se lo recuerda por las matanzas.', ['timur'], ['e:Timur', 'e:Uzbekistan']],
[1924, 'sovietico', 'Inventar una república', 'En 1924 Moscú dividió Asia Central en naciones definidas sobre todo por la lengua. Antes, la gente se decía musulmana, o de tal ciudad o clan.', 'Hubo que elegir en familias que hablaban dos lenguas. Samarcanda y Bujará, muy tayikas, quedaron en Uzbekistán.', 'Las identidades de entonces son hoy muy reales. La población tayika figura como un 3 % en el censo, y hay quien calcula muchísimo más.', [], ['e:National delimitation in the Soviet Union', 'e:Uzbekistan']],
[1927, 'estado', 'Quitar el velo a la fuerza', 'El Partido Comunista veía en las mujeres la palanca para cambiar una sociedad sin obreros.', 'La campaña del hujum llamó en 1927 a quemar los velos. Muchas mujeres fueron asesinadas por hacerlo, y otras, presionadas a hacerlo.', 'Más mujeres estudiaron y trabajaron fuera. El Estado aún controla cómo se viste y se predica.', ['hujum'], ['e:Hujum']],
[1960, 'sovietico', 'Algodón a cambio de un mar', 'Moscú quería algodón y desvió los ríos que llegaban al mar de Aral.', 'El mar quedó en una décima parte. Los pueblos pescadores se arruinaron y el polvo con sal dañó la salud de la gente.', 'Es uno de los mayores desastres ambientales del mundo. Durante décadas se obligó a estudiantes y funcionarios a recoger algodón.', ['aral'], ['e:Aral Sea', 'e:Uzbekistan']]
],
debate: 'Se decía que Stalin dibujó las fronteras para dividir y vencer. Los archivos muestran un proceso más complicado, en el que también presionaron los dirigentes locales.' },

{ id: 'kirguistan', region: ESTEPA, name: 'Kirguistán', code: 'KGZ', polity: 'Kyrgyzstan', at: [74.6, 41.4, 6],
today: 'Es un país de montaña con cerca de un 90 % de musulmanes. El kirguís es la lengua del Estado y el ruso, oficial. Tres presidentes cayeron por protestas, en 2005, 2010 y 2020. Lo que envían los emigrantes desde Rusia es alrededor del 15 % de la economía.',
sources: ['e:Kyrgyzstan'],
steps: [
[[1850, 'Tradición oral'], 'lenguas', 'Manas, una nación en verso', 'Los pastores no tenían libros, y sus cantores guardaban la memoria.', 'El Manas cuenta cómo un héroe unió a las tribus. Una de sus versiones ronda el medio millón de versos.', 'Es el gran símbolo nacional y todavía hay quien lo recita de memoria durante horas.', ['manas'], ['e:Epic of Manas', 'e:Kyrgyzstan']],
[1916, 'sovietico', 'La rebelión de 1916', 'Los colonos rusos ocuparon los mejores pastos. En 1916 el zar quiso además reclutar a los musulmanes para la guerra.', 'La revuelta se aplastó con enorme violencia y muchos kirguises huyeron a China por las montañas.', 'El centenario, en 2016, tuvo monumento oficial, con cuidado de no ofender a Rusia.', [], ['e:Kyrgyzstan']],
[1936, 'sovietico', 'De la yurta a la granja colectiva', 'La Unión Soviética creó una república kirguisa y obligó a los nómadas a asentarse.', 'Llegaron la escuela y la industria, con muchas muertes por la colectivización.', 'La yurta está en la bandera, y en verano muchas familias vuelven a los pastos altos.', [], ['e:Kyrgyzstan']],
[2010, 'nacion', 'Revueltas y vecinos', 'La independencia de 1991 dejó pobreza, familias que acaparaban el poder y fronteras que mezclan pueblos.', 'En 2010 cayó un presidente y, semanas después, la violencia entre kirguises y uzbekos en Osh dejó más de 400 muertos.', 'Es la sociedad más dada a protestar de la región, aunque el poder se ha ido concentrando.', [], ['e:Kyrgyzstan']]
],
debate: 'La antigüedad del Manas se discute: la tradición lo sitúa hace más de mil años y los estudiosos ven un poema crecido en siglos recientes. También se debate si lo de 1916 fue un genocidio.' },

{ id: 'tayikistan', region: ESTEPA, name: 'Tayikistán', code: 'TJK', polity: 'Republic of Tajikistan', at: [71, 38.7, 6.5],
today: 'Es el único país de Asia Central de lengua persa, que escribe en alfabeto cirílico. Gobierna desde 1994 Emomali Rahmon. Las remesas de emigrantes en Rusia fueron el 29 % de la economía en 2019.',
sources: ['e:Tajikistan'],
steps: [
[892, 'lenguas', 'Los samánidas y el persa', 'Tras la conquista árabe, los samánidas gobernaron desde Bujará con cierta independencia.', 'En su corte renació el persa como lengua literaria, ya escrita con letras árabes. De ese mundo salieron Rudaki y Ferdousí.', 'Los tayikos los ven como su primer Estado: la moneda se llama somoni por el rey Ismaíl Samaní.', ['shahnameh', 'avicena'], ['e:Tajikistan', 'e:Shahnameh']],
[1929, 'sovietico', 'Una república sin sus ciudades', 'Moscú separó en 1924 a los tayikos de los uzbekos y en 1929 les dio república propia.', 'Samarcanda y Bujará, sus centros de cultura, quedaron fuera. Al persa local se lo llamó tayiko y se cambió su alfabeto.', 'Un tayiko entiende a un iraní al hablar, pero no lee sus libros sin aprender otra escritura.', [], ['e:Tajikistan', 'e:National delimitation in the Soviet Union']],
[1992, 'nacion', 'La guerra civil', 'Al caer la Unión Soviética, unas regiones se disputaron el poder que otras habían tenido.', 'Murieron probablemente decenas de miles de personas, y algunas cuentas superan las 100.000. Más de un millón huyó.', 'El presidente Rahmon se presenta como quien trajo la paz de 1997, y con eso justifica no soltar el poder.', [], ['e:Tajikistan']],
[2016, 'estado', 'Barbas y velos vigilados', 'El gobierno teme al islam político, que participó en la guerra.', 'La policía ha afeitado a miles de hombres y cerrado tiendas de velos islámicos. Los ismailíes del Pamir, otra rama del islam, también chocan con el Estado.', 'La religión crece en privado, sobre todo entre los jóvenes, bajo mucha vigilancia.', [], ['e:Tajikistan']]
],
debate: 'Se discute si tayiko y persa son una lengua o dos: los lingüistas ven variedades de la misma, y la política soviética insistió en separarlas.' },

{ id: 'turkmenistan', region: ESTEPA, name: 'Turkmenistán', code: 'TKM', polity: 'Turkmenistan', at: [59.5, 39.2, 4.5],
today: 'Es uno de los países más cerrados del mundo, con la quinta reserva de gas. La mayoría es suní y habla turcomano, una lengua cercana al turco. El poder ha pasado de un líder con culto personal a otro, y de este a su hijo.',
sources: ['e:Turkmenistan'],
steps: [
[1040, 'lenguas', 'Tribus turcas entre oasis', 'Tribus oguzes llegaron desde el noreste en la Edad Media y se instalaron alrededor de oasis como Merv.', 'Merv fue una de las grandes ciudades del islam hasta que los mongoles la arrasaron. Los pastores se organizaron en tribus.', 'Cinco dibujos de alfombra, uno por cada tribu principal, están en la bandera.', ['mongoles'], ['e:Turkmenistan']],
[1881, 'sovietico', 'Geok Tepe', 'Rusia avanzaba hacia el sur y las tribus teke resistieron en la fortaleza de Geok Tepe.', 'Su caída, en 1881, acabó en matanza y dio paso a la anexión.', 'La fecha se recuerda como un duelo nacional.', [], ['e:Turkmenistan']],
[1991, 'petroleo', 'El líder y el gas', 'Los jefes comunistas siguieron en el poder tras 1991, sin elecciones de verdad y con el dinero del gas.', 'Saparmurat Niyázov puso su libro, el Ruhnama, a la altura del Corán en escuelas y mezquitas. Cambió hasta los nombres de los meses.', 'La capital está llena de mármol blanco y la gente apenas puede informarse o viajar.', [], ['e:Turkmenistan']]
],
debate: 'Hay muy pocos datos fiables: ni siquiera se sabe bien cuánta gente vive en el país, porque muchos se han marchado sin que el gobierno lo admita.' },

{ id: 'azerbaiyan', region: ESTEPA, name: 'Azerbaiyán', code: 'AZE', polity: 'Republic of Azerbaijan', at: [47.8, 40.3, 7],
today: 'Habla una lengua turca y es de mayoría musulmana, con más chiíes que suníes. Está entre los países musulmanes más laicos. Vive del petróleo y del gas, y la misma familia gobierna desde 1993.',
sources: ['e:Azerbaijan'],
steps: [
[1501, 'chiismo', 'Turcos y chiíes', 'Los safávidas tomaron la región en 1501. Hablaban una lengua turca y necesitaban distinguirse de los otomanos suníes.', 'Impusieron el chiismo a una población que era suní.', 'El país comparte lengua con Turquía y rama religiosa con Irán.', [], ['e:Azerbaijan', 'e:Safavid conversion of Iran to Shia Islam']],
[1828, 'sovietico', 'Un pueblo a dos lados del río', 'Rusia venció a Persia dos veces y se quedó con el norte. El río Aras fue la frontera desde 1828.', 'El norte se abrió a la cultura rusa y europea. El sur siguió en Irán.', 'Hay más azeríes en Irán que en Azerbaiyán.', [], ['e:Azerbaijan']],
[1918, 'estado', 'Una república musulmana y laica', 'El petróleo de Bakú atrajo dinero, obreros e ideas. Al caer el zar, nació una república en 1918.', 'Las mujeres votaron antes que en muchos países de Europa. El Ejército Rojo la ocupó en 1920, y la época soviética cerró mezquitas.', 'Explica que sea un país de costumbres poco religiosas.', ['baku1918'], ['e:Azerbaijan']],
[2023, 'expulsiones', 'Karabaj', 'Moscú dejó en Azerbaiyán una región de mayoría armenia, Nagorno Karabaj. Al hundirse la Unión Soviética hubo guerra.', 'Armenia venció en 1994 y cientos de miles de azeríes perdieron su casa. Azerbaiyán recuperó terreno en 2020 y el resto en 2023.', 'Casi todos los armenios de Karabaj huyeron en unos días. La victoria reforzó al presidente Alíyev.', ['karabaj'], ['e:Azerbaijan', 'e:Armenia']]
],
debate: 'Armenios y azeríes cuentan de forma opuesta quién vivía antes en Karabaj y quién empezó la violencia. Fuera se discute si la salida de los armenios en 2023 fue una limpieza étnica; Azerbaiyán lo niega.' },

{ id: 'armenia', region: ESTEPA, name: 'Armenia', code: 'ARM', polity: 'Republic of Armenia', at: [44.9, 40.2, 9],
today: 'El 98 % de la población es armenia y el 95 %, de la Iglesia apostólica armenia. Tiene lengua y alfabeto propios. Hay muchos más armenios fuera del país que dentro.',
sources: ['e:Armenia'],
steps: [
[301, 'cristianismo', 'El primer reino cristiano', 'Entre Roma y Persia, el rey Tiridates III adoptó el cristianismo; la tradición da la fecha de 301.', 'Hacia 405, Mesrop Mashtots creó un alfabeto para traducir la Biblia.', 'Iglesia, lengua y alfabeto mantuvieron unido a un pueblo que pasó siglos sin Estado.', ['armeniacrist'], ['e:Armenia']],
[1915, 'expulsiones', 'El genocidio', 'En plena guerra mundial, el gobierno otomano vio a los armenios como enemigos internos.', 'Murieron hasta un millón y medio de personas en matanzas y marchas por el desierto. Desaparecieron las comunidades de Anatolia.', 'De los supervivientes vienen las comunidades del Líbano, Francia o Estados Unidos. Turquía niega que fuera un genocidio, y la frontera común está cerrada.', ['armenio'], ['e:Armenia']],
[1920, 'sovietico', 'Pequeña república soviética', 'Tras una breve independencia, el Ejército Rojo entró en 1920.', 'Hubo purgas y también industria, universidades y una capital nueva. Muchos supervivientes del genocidio rehicieron allí su vida.', 'La relación con Rusia fue durante décadas la garantía de seguridad, hoy en duda.', [], ['e:Armenia']],
[2020, 'nacion', 'Ganar y perder Karabaj', 'Los armenios de Karabaj pidieron unirse a Armenia desde 1988, y ganaron la guerra de los noventa.', 'La derrota de 2020 y la ofensiva de 2023 acabaron con ese territorio. Llegaron más de cien mil refugiados.', 'El país discute si hacer la paz con sus vecinos y acercarse a Europa, y a qué precio.', ['karabaj'], ['e:Armenia', 'e:Azerbaijan']]
],
debate: 'La mayoría de los historiadores considera genocidio lo ocurrido desde 1915, y Turquía lo rechaza. La fecha exacta de la conversión, 301 o algo después, también se discute.' },

{ id: 'georgia', region: ESTEPA, name: 'Georgia', code: 'GEO', polity: 'Georgia', at: [43.6, 42.2, 7.5],
today: 'El 82 % es ortodoxo georgiano y el 11 %, musulmán. Su lengua no está emparentada con las de sus vecinos. Dos regiones, Abjasia y Osetia del Sur, están fuera de su control. El país se divide entre acercarse a Europa y no enfadar a Rusia.',
sources: ['e:Georgia (country)'],
steps: [
[337, 'cristianismo', 'Cristianos entre imperios', 'El rey Mirian III adoptó el cristianismo en el siglo IV y se acercó así a Constantinopla.', 'La Iglesia dio unidad a valles muy separados y sostuvo la lengua escrita.', 'La Iglesia ortodoxa es la institución en la que más confía la gente, y pesa en política.', ['tamar'], ['e:Georgia (country)']],
[1184, 'estado', 'La época de Tamar', 'David IV y su bisnieta Tamar aprovecharon la debilidad de sus vecinos.', 'La reina Tamar gobernó el reino en su momento de más poder y cultura. Las invasiones mongolas lo hundieron.', 'Es la edad de oro que todos los georgianos aprenden en la escuela.', ['tamar'], ['e:Georgia (country)']],
[1801, 'sovietico', 'Rusia, protectora y dueña', 'Los reyes georgianos buscaron ayuda contra persas y otomanos. Rusia abolió el reino en 1801 y quitó la independencia a su Iglesia.', 'Las élites se educaron en ruso, y la lengua georgiana se volvió bandera nacional. En 1921 el Ejército Rojo acabó con tres años de independencia.', 'Stalin era georgiano, y su recuerdo divide aún a la gente.', ['rusia'], ['e:Georgia (country)']],
[2008, 'nacion', 'Una guerra y dos regiones perdidas', 'Con la independencia de 1991 estallaron guerras en Abjasia y Osetia del Sur.', 'Más de 200.000 georgianos huyeron. En 2008 Rusia derrotó a Georgia en cinco días y reconoció a las dos regiones.', 'Soldados rusos siguen allí. En 2024 el gobierno congeló el camino a la Unión Europea y hubo meses de protestas.', ['urss'], ['e:Georgia (country)']]
],
debate: 'Abjasios y osetios cuentan su propia historia de agravios frente a Tiflis. Una investigación europea sobre 2008 repartió responsabilidades entre las dos partes, y ninguna quedó contenta.' }
);
})(window.PAISES);
