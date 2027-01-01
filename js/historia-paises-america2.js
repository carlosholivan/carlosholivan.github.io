/* The rest of the countries of the Americas, with Puerto Rico and Greenland. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var NORTE = 'Norteamérica, Centroamérica y Caribe', SUR = 'Sudamérica';
P.list.push(
{ id: 'honduras', region: NORTE, name: 'Honduras', code: 'HND', at: [-86.6, 14.8, 11],
today: 'Casi todos hablan español. Lencas, misquitos y garífunas conservan identidad propia. Los evangélicos ya son tantos como los católicos. La pobreza y la violencia empujan a muchos hacia Estados Unidos.',
sources: ['e:Honduras'],
steps: [
[[738, 'Siglos V a IX'], '', 'Copán', 'En un valle del oeste floreció una ciudad maya de escultores y astrónomos.', 'Su escalera de los jeroglíficos es el texto maya más largo. En 738 un vasallo capturó y decapitó a su rey.', 'La ciudad está en los billetes. El mayor grupo indígena de hoy es otro, el lenca.', [], ['e:Copán', 'e:Uaxaclajuun Ubʼaah Kʼawiil']],
[1537, 'conquista', 'Lempira', 'Los españoles buscaban oro y plata con trabajo forzado.', 'El jefe lenca Lempira unió a muchos pueblos y resistió en un peñón hasta que lo mataron. La población indígena se hundió.', 'La moneda se llama lempira. En la costa norte viven los garífunas, hijos de africanos y caribes que Londres desterró en 1797.', ['colon'], ['e:Lempira (Lenca ruler)', 'e:Garifuna']],
[1911, 'tierra', 'La república bananera', 'Empresas de Estados Unidos recibieron tierras a cambio de hacer trenes.', 'Ponían y quitaban presidentes. La expresión «república bananera» se inventó pensando en este país. En 1954 una huelga enorme ganó los primeros derechos.', 'La tierra sigue en pocas manos. En 2016 mataron a Berta Cáceres, lenca, por defender un río.', [], ['e:Banana republic', 'e:History of Honduras', 'e:Berta Cáceres']]
],
debate: 'El golpe de 2009 contra Zelaya: ¿defensa de la constitución o atropello? Casi toda la política hondureña se ordena desde entonces por esa respuesta.' },

{ id: 'elsalvador', region: NORTE, name: 'El Salvador', code: 'SLV', at: [-88.9, 13.7, 18],
today: 'Es el país más pequeño y más poblado de Centroamérica continental. Cerca de una cuarta parte de los salvadoreños vive en Estados Unidos. Ha pasado de ser de los países más violentos a tener muy pocos homicidios, con decenas de miles de presos en un régimen de excepción desde 2022.',
sources: ['e:El Salvador', 'e:Salvadoran gang crackdown'],
steps: [
[1932, 'tierra', 'La Matanza', 'El café había quitado a los pueblos sus tierras comunales, y catorce familias, se decía, lo tenían todo.', 'En enero de 1932 los campesinos se alzaron. El ejército mató a entre 10.000 y 40.000, sobre todo indígenas.', 'Muchos dejaron de hablar náhuat y de vestir su ropa por miedo. Quedan cerca de mil hablantes.', [], ['e:La Matanza', 'e:Nawat language']],
[[1980, '1980-1992'], 'dictaduras', 'Guerra civil', 'El arzobispo Romero pidió a los soldados que no dispararan. Lo mataron en misa en marzo de 1980.', 'Hubo unos 75.000 muertos, la mayoría a manos del ejército, armado por Estados Unidos. En El Mozote murieron casi mil personas, muchas niños.', 'Romero es santo desde 2018. Un millón de personas se fue, y allí nacieron las maras.', ['condor'], ['e:Salvadoran Civil War', 'e:Óscar Romero', 'e:El Mozote massacre']],
[2022, '', 'Las maras y Bukele', 'Estados Unidos deportó a pandilleros de Los Ángeles a un país roto por la guerra.', 'La Salvatrucha y Barrio 18 cobraban por vivir en cada barrio. En 2022 el presidente Bukele suspendió derechos y ha encarcelado a más de 90.000 personas.', 'Se puede pasear por barrios antes prohibidos, y hay inocentes presos y muertos en las cárceles. En 2025 se aprobó la reelección sin límite.', [], ['e:MS-13', 'e:Nayib Bukele', 'e:Salvadoran gang crackdown']]
],
debate: 'La pregunta divide a toda América Latina: ¿cuánta libertad se puede dar a cambio de seguridad, y quién la devuelve después?' },

{ id: 'nicaragua', region: NORTE, name: 'Nicaragua', code: 'NIC', at: [-85, 12.9, 10],
today: 'El Pacífico es mestizo y habla español. En la costa caribe viven misquitos y criollos de habla inglesa, con autonomía en la ley. Daniel Ortega y Rosario Murillo gobiernan sin oposición, y cientos de miles se han ido.',
sources: ['e:Nicaragua'],
steps: [
[1856, '', 'William Walker', 'Por Nicaragua pasaban los viajeros a California, y se soñaba con un canal.', 'Un aventurero de Estados Unidos, llamado por uno de los bandos, se hizo presidente y restableció la esclavitud. Lo echaron los ejércitos de toda Centroamérica.', 'Desde entonces la política nicaragüense se cuenta en relación con Estados Unidos.', [], ['e:William Walker (filibuster)', 'e:Filibuster War']],
[1934, 'dictaduras', 'Sandino y los Somoza', 'Augusto Sandino combatió con guerrillas a los marines, que se fueron en 1933.', 'El jefe de la Guardia Nacional, Somoza, lo mandó matar en 1934 y su familia gobernó más de cuarenta años.', 'El sombrero de Sandino está por todas partes, también en las paredes de quienes se oponen al Gobierno.', [], ['e:Augusto César Sandino', 'e:Somoza family']],
[1979, '', 'La revolución y su vuelta', 'Los sandinistas derribaron a Somoza en 1979 con apoyo de estudiantes, curas y campesinos.', 'Alfabetizaron a cientos de miles en cinco meses. Estados Unidos pagó a la Contra, y la guerra dejó unos 30.000 muertos. En 1990 perdieron las elecciones y se fueron.', 'Ortega volvió en 2007. En 2018 la policía mató a más de trescientos manifestantes. A escritores como Sergio Ramírez les quitaron la nacionalidad.', ['cuba'], ['e:Nicaraguan Revolution', 'e:Nicaraguan Literacy Campaign', 'e:Daniel Ortega']]
],
debate: 'Muchos antiguos sandinistas dicen que Ortega ha hecho lo mismo que Somoza. Sus seguidores lo ven como el que defiende al país de otro golpe.' },

{ id: 'panama', region: NORTE, name: 'Panamá', code: 'PAN', at: [-80.3, 8.5, 12],
today: 'Vive del paso: el canal, los bancos y los puertos. Usa el dólar. Es mestizo, con mucha población afrocaribeña y siete pueblos indígenas; los gunas tienen su propia comarca y su gobierno.',
sources: ['e:Panama'],
steps: [
[1513, 'conquista', 'El cruce', 'Balboa cruzó a pie la selva guiado por indígenas y vio el Pacífico.', 'Por ese camino pasó la plata del Perú hacia Sevilla, a lomos de mulas y de esclavos. Muchos cimarrones huyeron y se aliaron con piratas.', 'De ellos descienden los congos de la costa, que cada carnaval se burlan bailando de los amos.', ['colon', 'potosi'], ['e:Vasco Núñez de Balboa', 'e:Afro-Panamanians']],
[1903, '', 'Un país para un canal', 'Colombia no aceptó el trato de Estados Unidos para hacer el canal. Panamá se separó en 1903 con barcos estadounidenses delante.', 'Murieron unos 5.600 obreros, la mayoría del Caribe. Había dos pagas: en oro para los blancos y en plata para los negros.', 'Hasta 1979 una franja extranjera partía el país en dos.', [], ['e:Separation of Panama from Colombia', 'e:Panama Canal']],
[1999, '', 'El canal vuelve', 'En 1964 unos estudiantes quisieron izar su bandera en la Zona, y hubo veintiún muertos panameños. Torrijos negoció con Carter el tratado de 1977.', 'Estados Unidos invadió en 1989 para llevarse a Noriega, antiguo socio suyo, y murieron cientos de civiles. El 31 de diciembre de 1999 entregó el canal.', 'El 9 de enero es el día de los Mártires. En 2025 Trump dijo que quería recuperarlo, y Panamá contestó que no.', [], ['e:Panama Canal Zone', 'e:Torrijos–Carter Treaties', 'e:United States invasion of Panama']]
],
debate: 'No se sabe cuántos civiles murieron en 1989: las cifras van de unos 200 a varios miles. Una comisión sigue identificando cuerpos.' },

{ id: 'belice', region: NORTE, name: 'Belice', code: 'BLZ', at: [-88.7, 17.2, 16],
today: 'Es el único país de Centroamérica con el inglés como lengua oficial, aunque todos se entienden en kriol y más de la mitad habla español. Hay mestizos, criollos, mayas, garífunas y hasta menonitas de habla alemana.',
sources: ['e:Belize'],
steps: [
[[650, 'Siglos III a IX'], '', 'Caracol, ciudad maya', 'En las montañas creció una ciudad de quizá 100.000 habitantes, más que toda la población de algunas capitales de hoy en la zona.', 'Venció a la poderosa Tikal en 562.', 'Los mayas ganaron en los tribunales, en 2007 y 2015, el derecho a sus tierras comunales.', [], ['e:Caracol', 'e:Belize']],
[1798, 'trata', 'Los cortadores de madera', 'Piratas ingleses se instalaron en costa española para cortar palo de tinte y caoba.', 'Traían esclavos, que trabajaban en cuadrillas pequeñas en la selva. En 1798 rechazaron juntos a la flota española en Cayo San Jorge.', 'El 10 de septiembre es fiesta. Se discute si aquellos esclavos lucharon por gusto.', ['trata'], ['e:Battle of St. George\'s Caye', 'e:Belizean Creole people']],
[1981, '', 'Independencia con vecino en contra', 'Guatemala reclama la mitad del territorio desde el siglo XIX, y por eso la independencia esperó hasta 1981.', 'Las guerras de los países vecinos trajeron a miles de refugiados, y el español creció.', 'Los dos países votaron llevar el pleito a La Haya, que todavía tiene que decidir.', [], ['e:Belizean–Guatemalan territorial dispute']]
],
debate: '¿Es caribeño o centroamericano? Según a quién preguntes, y en qué lengua, cambia la respuesta.' },

{ id: 'puertorico', region: NORTE, name: 'Puerto Rico', code: 'PRI', at: [-66.4, 18.2, 16],
today: 'Es un territorio de Estados Unidos que habla español. Sus habitantes son ciudadanos estadounidenses, pero no votan al presidente y su delegada en el Congreso no tiene voto. Viven más puertorriqueños fuera que en la isla.',
sources: ['e:Puerto Rico'],
steps: [
[1508, 'conquista', 'Borinquen', 'Los taínos recibieron a Ponce de León, que los puso a buscar oro.', 'Se alzaron en 1511 y perdieron. Llegaron africanos esclavizados para el azúcar.', 'Huracán, hamaca y barbacoa son palabras taínas. Boricua, el nombre que se dan, también. La genética muestra una huella indígena grande por línea materna.', ['colon', 'trata'], ['e:Taíno', 'e:Spanish–Taíno War of San Juan–Borikén']],
[1898, 'colonos', 'De un imperio a otro', 'España acababa de darle autonomía cuando Estados Unidos invadió la isla en su guerra de 1898.', 'Washington dio la ciudadanía en 1917 y quiso enseñar en inglés durante décadas. No lo consiguió.', 'El español se volvió una bandera. En 1937 la policía mató a diecinueve personas en una marcha en Ponce.', [], ['e:Puerto Rico campaign', 'e:Jones–Shafroth Act', 'e:Ponce massacre']],
[1952, '', 'Estado Libre Asociado', 'Luis Muñoz Marín cambió la independencia por fábricas y autonomía.', 'La isla pasó de la caña a la industria. Medio millón se fue a Nueva York en veinte años. Una de cada tres mujeres fue esterilizada, muchas sin saber bien qué firmaban.', 'De aquel Nueva York nació la salsa. El huracán María, en 2017, mató a casi 3.000 personas y mostró lo que es no mandar en casa.', [], ['e:Luis Muñoz Marín', 'e:Operation Bootstrap', 'e:Hurricane Maria']]
],
debate: 'Estado, independencia o lo de ahora: se ha votado siete veces, y en las últimas gana ser un estado más, con mucha abstención o muchas protestas. El Congreso no está obligado a hacer caso.' },

{ id: 'bahamas', region: NORTE, name: 'Bahamas', code: 'BHS', at: [-76.6, 24.4, 9],
today: 'Unas setecientas islas, con gente en unas treinta. Nueve de cada diez habitantes son negros, y casi todos cristianos, sobre todo bautistas. El turismo da la mitad de la riqueza.',
sources: ['e:The Bahamas'],
steps: [
[1492, 'conquista', 'La primera isla', 'Colón desembarcó en una isla que sus habitantes, los lucayos, llamaban Guanahaní.', 'En unos treinta años los españoles se los habían llevado a todos como esclavos a La Española y Cuba. Las islas quedaron vacías más de un siglo.', 'De los lucayos quedan la palabra cayo y unas cuevas.', ['colon'], ['e:Lucayan people', 'e:Guanahani']],
[1718, '', 'La república de los piratas', 'Nassau, sin ley, fue la base de Barbanegra, Anne Bonny y Mary Read.', 'En 1718 Londres mandó de gobernador a un corsario, Woodes Rogers, que los perdonó o los colgó.', 'El lema del país fue durante siglos «Expulsados los piratas, restablecido el comercio».', [], ['e:Republic of Pirates', 'e:Woodes Rogers']],
[1967, 'trata', 'El gobierno de la mayoría', 'Tras la independencia de Estados Unidos llegaron colonos leales con sus esclavos. Sus nietos blancos mandaron hasta 1967.', 'Lynden Pindling ganó aquellas elecciones y llevó a la independencia en 1973.', 'El Junkanoo, desfile de cencerros y papel de colores, nació en los días libres de los esclavos.', ['abolicion'], ['e:Lynden Pindling', 'e:Junkanoo']]
],
debate: 'Cuál es la isla donde pisó Colón se discute aún. También cómo se trata a los haitianos, muchos nacidos allí y sin nacionalidad. El huracán Dorian, en 2019, arrasó sus barrios.' },

{ id: 'sancristobal', region: NORTE, name: 'San Cristóbal y Nieves', code: 'KNA', at: [-62.75, 17.3, 24],
today: 'Es el Estado más pequeño de América en tierra y en gente, con menos de 50.000 habitantes. Son sobre todo afrodescendientes y protestantes. Vive del turismo y de vender pasaportes, un programa que inventó en 1984.',
sources: ['e:Saint Kitts and Nevis'],
steps: [
[1626, 'conquista', 'La madre de las colonias', 'Ingleses y franceses se instalaron a la vez en la isla de los kalinagos.', 'En 1626 se aliaron para matar a cientos o miles de ellos en un lugar que aún se llama Bloody Point.', 'Desde aquí ocuparon las demás islas. Por eso la llaman la colonia madre.', ['colon'], ['e:Kalinago genocide of 1626', 'e:Saint Kitts and Nevis']],
[1690, 'trata', 'Azúcar hasta 2005', 'Toda la isla se cubrió de caña y de esclavos, guardada por una fortaleza que construyeron ellos mismos, Brimstone Hill.', 'Tras la abolición, los dueños siguieron siendo los dueños. Una huelga en 1935 encendió las protestas en todo el Caribe inglés.', 'El último ingenio cerró en 2005. El tren de la caña lleva hoy a turistas.', ['trata'], ['e:Brimstone Hill Fortress National Park', 'e:British West Indian labour unrest of 1934–1939']],
[1983, '', 'Dos islas y una puerta', 'Anguila, la tercera isla, se rebeló en 1967 y prefirió seguir siendo británica.', 'Para que Nieves aceptara la independencia, la constitución le deja marcharse.', 'En 1998 el 62 % de Nieves votó irse; hacían falta dos tercios.', [], ['e:Nevis', 'e:Anguilla']]
],
debate: 'Vender la ciudadanía paga hospitales y carreteras, y otros países temen que la compren delincuentes. ¿Qué es ser de un sitio, si se puede comprar?' },

{ id: 'antigua', region: NORTE, name: 'Antigua y Barbuda', code: 'ATG', at: [-61.8, 17.35, 22],
today: 'Dos islas de habla inglesa, sobre todo anglicanas y de origen africano. Antigua dice tener una playa para cada día del año. En Barbuda la tierra ha sido, por costumbre, de todos.',
sources: ['e:Antigua and Barbuda'],
steps: [
[1674, 'trata', 'La isla de los molinos', 'Christopher Codrington trajo la caña desde Barbados en 1674.', 'Se taló el bosque y se levantaron más de cien molinos. En 1736 el esclavo Prince Klaas preparó una rebelión en un baile, y lo mataron en la rueda.', 'Es héroe nacional. La sequía de hoy viene en parte de aquella tala.', ['trata'], ['e:Antigua and Barbuda', 'e:King Court']],
[1834, 'tierra', 'Libres sin tierra', 'Antigua liberó a todos de golpe en 1834, sin los años de «aprendizaje» de otras islas.', 'No había tierra libre, así que casi todos siguieron cortando caña por muy poco. En 1939 nació un sindicato, y de él salió V. C. Bird.', 'Bird fue el padre de la independencia, en 1981. Su familia mandó hasta 2004.', [], ['e:Vere Bird', 'e:History of Antigua and Barbuda']],
[2017, 'tierra', 'Barbuda y el huracán', 'El huracán Irma destruyó casi todo Barbuda en 2017 y se evacuó a sus 1.600 vecinos.', 'Mientras estaban fuera, el Gobierno cambió la ley de la tierra común y empezó a hacerse un complejo de lujo.', 'Los barbudenses lo pelean en los tribunales.', [], ['e:Hurricane Irma', 'e:Barbuda Land Acts']]
],
debate: 'La escritora Jamaica Kincaid contó en «Un pequeño lugar» su rabia con los turistas y con los gobernantes. Aún molesta, y aún se lee.' },

{ id: 'dominica', region: NORTE, name: 'Dominica', code: 'DMA', at: [-61.35, 15.42, 24],
today: 'Isla de volcanes y selva, sin grandes playas. Habla inglés y criollo francés, y la mayoría es católica. Aquí vive el mayor grupo de kalinagos, los caribes que recibieron a Colón. En 2023 una kalinago, Sylvanie Burton, llegó a presidenta.',
sources: ['e:Dominica', 'e:Sylvanie Burton'],
steps: [
[1660, 'conquista', 'La isla que se dejó a los kalinagos', 'Era tan abrupta que ingleses y franceses pactaron en 1660 no ocuparla.', 'Fue refugio de kalinagos y de esclavos fugados. Después llegaron los franceses y, en 1763, los británicos.', 'Unos 3.000 kalinagos viven en un territorio propio desde 1903, con un jefe elegido. Su lengua se perdió hacia 1920.', ['colon'], ['e:Kalinago Territory', 'e:Kalinago']],
[1838, 'trata', 'Un parlamento negro', 'Los cimarrones tuvieron en jaque a los plantadores hasta 1814.', 'Abolida la esclavitud, en 1838 Dominica fue la única colonia británica del Caribe con mayoría negra en su asamblea. Londres fue recortándole poder.', 'De ahí el orgullo político de una isla muy pequeña.', ['trata'], ['e:Dominica', 'e:History of Dominica']],
[1980, '', 'La Dama de Hierro del Caribe', 'Se independizó en 1978, y al año siguiente un huracán dejó sin techo a casi todos.', 'Eugenia Charles gobernó de 1980 a 1995, la primera mujer jefa de Gobierno del Caribe inglés. Frenó un golpe preparado por mercenarios del Ku Klux Klan.', 'El huracán María volvió a arrasarla en 2017. Quiere ser el primer país preparado contra el clima.', [], ['e:Eugenia Charles', 'e:Operation Red Dog', 'e:Dominica']]
],
debate: 'La vida se paga en parte vendiendo ciudadanías. Y entre los kalinagos se discute quién puede vivir en el territorio si se casa con alguien de fuera.' },

{ id: 'santalucia', region: NORTE, name: 'Santa Lucía', code: 'LCA', at: [-60.97, 13.9, 24],
today: 'El inglés es oficial y el criollo francés, el kwéyòl, es el de casa. La mayoría es católica y de origen africano. Presume de tener dos premios Nobel con menos de 200.000 habitantes.',
sources: ['e:Saint Lucia'],
steps: [
[[1663, 'Siglos XVII a XIX'], 'europa', 'Catorce veces de mano en mano', 'Su puerto valía una flota entera.', 'Francia y Gran Bretaña se la quitaron una a otra catorce veces. En 1814 quedó británica.', 'Por eso la ley y los nombres son franceses, el críquet inglés, y la llaman la Helena de las Antillas.', [], ['e:Saint Lucia', 'e:Saint Lucian French Creole']],
[1795, 'trata', 'La guerra de los Brigands', 'La Revolución francesa abolió la esclavitud y los británicos volvieron para imponerla.', 'Los esclavos liberados, los brigands, los echaron en 1795 y fueron vencidos dos años después.', 'Los llevaron como soldados a África antes que dejarlos en la isla.', ['revolucion', 'haiti'], ['e:Saint Lucia', 'e:History of Saint Lucia']],
[1979, '', 'Dos premios Nobel', 'La independencia llegó en 1979, el mismo año en que Arthur Lewis ganó el Nobel de Economía.', 'En 1992 lo ganó Derek Walcott, el de Literatura. Su «Omeros» pone a Aquiles y a Héctor de pescadores de la isla.', 'Los dos nacieron un 23 de enero, y esa semana es fiesta de las letras.', [], ['e:Arthur Lewis (economist)', 'e:Derek Walcott', 'e:Omeros']]
],
debate: 'Walcott escribía en inglés con ritmo kwéyòl y dudaba entre las dos sangres: «¿Cómo elegir entre África y la lengua inglesa que amo?». En la isla, el lugar del criollo en la escuela sigue en discusión.' },

{ id: 'sanvicente', region: NORTE, name: 'San Vicente y las Granadinas', code: 'VCT', at: [-61.2, 13.1, 18],
today: 'Una isla grande con un volcán vivo y una cadena de islitas. Habla inglés y un criollo inglés. La mayoría es de origen africano y protestante. En 2021 el volcán obligó a evacuar a unas 20.000 personas.',
sources: ['e:Saint Vincent and the Grenadines'],
steps: [
[1675, 'mestizaje', 'Los garífunas', 'Africanos de barcos naufragados y fugados de otras islas se unieron a los caribes.', 'De ahí nació un pueblo nuevo, con lengua caribe y piel negra.', 'Aquí es la cuna de un pueblo que hoy vive sobre todo en Honduras, Belice y Nueva York.', ['trata'], ['e:Garifuna']],
[1797, 'expulsiones', 'Chatoyer y el destierro', 'Los británicos querían sus tierras para azúcar.', 'El jefe Joseph Chatoyer los combatió hasta morir en 1795. Encerraron a miles de garífunas en un islote, donde murió la mitad, y echaron al resto a la costa de Honduras.', 'Chatoyer es el héroe nacional. Cada marzo vuelven garífunas a Balliceaux a honrar a los muertos.', ['revolucion'], ['e:Joseph Chatoyer', 'e:Second Carib War', 'e:Balliceaux']],
[1979, '', 'Independencia y volcán', 'El 13 de abril de 1979 entró en erupción La Soufrière. En octubre llegó la independencia.', 'Vivió del plátano que compraban los británicos, hasta que las reglas del comercio mundial lo hundieron en los años noventa.', 'Ralph Gonsalves gobernó de 2001 a 2025, casi un cuarto de siglo.', [], ['e:Saint Vincent and the Grenadines', 'e:Economy of Saint Vincent and the Grenadines', 'e:Ralph Gonsalves']]
],
debate: 'Los garífunas piden que se les reconozca un derecho a volver, y que Londres pague por lo de Balliceaux.' },

{ id: 'granada', region: NORTE, name: 'Granada', code: 'GRD', at: [-61.65, 12.15, 24],
today: 'La isla de las especias: su bandera lleva una nuez moscada. Casi todos son de origen africano, católicos o protestantes, y hablan inglés; quedan restos de criollo francés.',
sources: ['e:Grenada'],
steps: [
[1651, 'conquista', 'El salto de los caribes', 'Franceses de Martinica compraron tierra a los kalinagos con cuchillos y aguardiente.', 'Hubo guerra. Según la tradición, los últimos saltaron por un acantilado antes que rendirse, en 1651.', 'El pueblo del lugar se llama Sauteurs, los que saltan.', ['colon'], ['e:Sauteurs', 'e:Grenada']],
[1795, 'trata', 'La rebelión de Fédon', 'Julien Fédon, plantador libre y mulato, se alzó con miles de esclavos contra los británicos.', 'Dominaron casi toda la isla más de un año. A él no lo encontraron nunca.', 'De las huelgas de los años cincuenta salió otro caudillo, Eric Gairy, que trajo la independencia en 1974 y gobernó con una banda de matones.', ['revolucion', 'haiti'], ['e:Julien Fédon', 'e:Eric Gairy']],
[1983, 'guerrafria', 'La revolución y los marines', 'Maurice Bishop tomó el poder en 1979, abrió escuelas y clínicas con ayuda de Cuba y no convocó elecciones.', 'En octubre de 1983 sus propios compañeros lo fusilaron. Seis días después, Estados Unidos invadió una isla de 90.000 habitantes.', 'El aeropuerto que Reagan llamó base soviética trae hoy a los turistas, y lleva el nombre de Bishop.', ['cuba'], ['e:Maurice Bishop', 'e:United States invasion of Grenada', 'e:Maurice Bishop International Airport']]
],
debate: 'Muchos granadinos agradecieron la invasión y la ONU la condenó. Del cuerpo de Bishop aún no se sabe nada.' },

{ id: 'barbados', region: NORTE, name: 'Barbados', code: 'BRB', at: [-59.55, 13.18, 24],
today: 'Es una isla llana, muy poblada y de las más prósperas del Caribe. Más del 90 % es negro. Se habla inglés y bajan. Hay anglicanos y pentecostales. En 2021 dejó de tener por reina a Isabel II y se hizo república.',
sources: ['e:Barbados'],
steps: [
[1661, 'trata', 'El código de los esclavos', 'Los ingleses llegaron en 1627 a una isla vacía. Con el azúcar trajeron a cientos de miles de africanos.', 'El código de 1661 los declaraba propiedad y permitía castigarlos casi sin límite. Lo copiaron Jamaica y Carolina del Sur.', 'Aquí se ensayó la sociedad de plantación inglesa. Algunos historiadores la llaman la primera sociedad de esclavos.', ['trata'], ['e:Barbados Slave Code', 'e:History of Barbados']],
[1816, 'trata', 'Bussa', 'Se corrió la voz de que Londres había dado la libertad y los dueños la escondían.', 'El domingo de Pascua de 1816 se alzaron miles, con Bussa al frente. Murieron cientos.', 'Su estatua con las cadenas rotas está en una rotonda a la entrada de la capital. El críquet, juego de los amos, se volvió orgullo propio.', [], ['e:Bussa', 'e:Emancipation Statue']],
[2021, '', 'Adiós a la reina', 'Independiente desde 1966, había mantenido a la Corona.', 'La primera ministra Mia Mottley hizo la república sin referéndum, el 30 de noviembre de 2021, con el príncipe Carlos y Rihanna delante.', 'Mottley es una voz mundial sobre el clima y la deuda de los países pobres, y pide reparaciones por la esclavitud.', [], ['e:Republicanism in Barbados', 'e:Mia Mottley']]
],
debate: 'La familia de un diputado inglés, Drax, conservó durante casi cuatro siglos la plantación de sus antepasados. ¿Hay que comprarla o expropiarla?' },

{ id: 'trinidad', region: NORTE, name: 'Trinidad y Tobago', code: 'TTO', at: [-61.25, 10.5, 16],
today: 'Casi a partes iguales viven descendientes de indios y de africanos, y muchos mezclados. Son fiesta nacional el Diwali hindú, el fin del ramadán y la Navidad. Tiene petróleo y gas, y de aquí son el calipso y el tambor metálico.',
sources: ['e:Trinidad and Tobago'],
steps: [
[1783, 'trata', 'Una isla española que habla francés', 'España, con la isla casi vacía, invitó a colonos católicos de cualquier país.', 'Llegaron plantadores franceses con sus esclavos, y con ellos el carnaval. En 1797 la tomaron los británicos.', 'Los esclavos, a los que no dejaban participar, hicieron el suyo. Es de los carnavales más grandes del mundo.', ['trata'], ['e:Trinidad and Tobago Carnival', 'e:Trinidad and Tobago']],
[1845, 'inmigracion', 'Los barcos de la India', 'Libres los esclavos, los dueños del azúcar trajeron contratados.', 'Entre 1845 y 1917 llegaron unos 147.000 indios. Por cinco años de caña les ofrecían la vuelta o un trozo de tierra.', 'El 30 de mayo es el Día de la Llegada de los Indios. El roti es comida de todos.', [], ['e:Indo-Trinidadian and Tobagonian', 'e:Indian Arrival Day']],
[1962, 'petroleo', 'El acero y los partidos', 'Prohibieron los tambores, y en los años treinta los barrios pobres empezaron a afinar bidones de petróleo.', 'El historiador Eric Williams, que escribió «Capitalismo y esclavitud», trajo la independencia en 1962. Los partidos se ordenaron en parte por origen.', 'La riqueza del gas convive con una violencia de bandas muy alta.', ['descolonizacion'], ['e:Steelpan', 'e:Eric Williams']]
],
debate: 'V. S. Naipaul, Nobel de Literatura, se burló de su isla y se marchó. ¿La conoció mejor que nadie o la despreció? Allí todavía se discute.' },

{ id: 'guyana', region: SUR, name: 'Guyana', code: 'GUY', at: [-58.9, 5, 7],
today: 'Es el único país de Sudamérica de habla inglesa. Cerca del 40 % es de origen indio y el 30 %, africano; hay nueve pueblos indígenas. Cristianos, hindúes y musulmanes conviven. Desde 2019 el petróleo lo ha hecho el país que más crece del mundo.',
sources: ['e:Guyana'],
steps: [
[1763, 'trata', 'Cuffy', 'Los holandeses hicieron plantaciones en tierra ganada al mar, con miles de esclavos moviendo barro.', 'En 1763 Cuffy dirigió en Berbice una rebelión que duró cerca de un año y ofreció a los holandeses repartirse la colonia.', 'El 23 de febrero, aniversario, es el Día de la República.', ['trata'], ['e:Berbice slave uprising']],
[1838, 'inmigracion', 'Cambiar la caña de manos', 'Gran Bretaña, dueña desde 1814, trajo a unos 240.000 indios con contrato.', 'Los libertos compraron aldeas juntando su dinero; los indios se quedaron en las fincas y el arroz. Los patronos usaban a unos contra otros.', 'La división entre afroguyaneses e indoguyaneses marca cada elección.', [], ['e:Indo-Guyanese', 'e:Guyana']],
[1953, 'guerrafria', 'Un gobierno echado en 133 días', 'Cheddi Jagan y Forbes Burnham ganaron juntos las elecciones de 1953. Londres, por miedo al comunismo, los echó con tropas.', 'Se separaron por origen, con empujones de la CIA. Burnham gobernó hasta 1985 con trampas electorales.', 'Medio país emigró. Venezuela reclama dos tercios del territorio, y más desde que hay petróleo.', ['guerrafria'], ['e:Cheddi Jagan', 'e:Forbes Burnham', 'e:Guyana–Venezuela territorial dispute']]
],
debate: 'El contrato con ExxonMobil, ¿fue justo? Y la pregunta que se hace todo país petrolero: quién verá ese dinero.' },

{ id: 'surinam', region: SUR, name: 'Surinam', code: 'SUR', at: [-56, 4.2, 8],
today: 'Habla neerlandés, y en la calle sranan tongo. Hay descendientes de indios, javaneses, africanos, cimarrones, chinos e indígenas, y ninguno es mayoría. En la capital, la mezquita y la sinagoga están puerta con puerta. Casi todo es selva.',
sources: ['e:Suriname', 'e:Neveh Shalom Synagogue'],
steps: [
[1667, 'trata', 'Cambiada por Nueva York', 'En 1667 Holanda se quedó Surinam y los ingleses, Nueva Ámsterdam, que hoy es Nueva York.', 'Fue una de las colonias de esclavos más crueles. Miles huyeron a la selva y fundaron pueblos. En 1760 obligaron a los holandeses a firmar la paz.', 'Los saramaka y los ndyuka siguen en los ríos con sus lenguas, y en 2007 ganaron un juicio internacional por su tierra.', ['trata'], ['e:Treaty of Breda (1667)', 'e:Ndyuka people', 'e:Saramaka']],
[1873, 'inmigracion', 'De la India y de Java', 'Abolida la esclavitud en 1863, hubo diez años de trabajo obligado, y luego se buscaron otros brazos.', 'Llegaron unos 34.000 indios y unos 33.000 javaneses, los de Java desde la otra punta del Imperio holandés.', 'Se sigue hablando un hindi propio y un javanés propio. El arroz frito es plato nacional.', ['voc'], ['e:Indo-Surinamese', 'e:Javanese Surinamese']],
[1982, 'dictaduras', 'Los asesinatos de diciembre', 'En 1975 llegó la independencia y un tercio del país se fue a Holanda. En 1980 dieron un golpe unos sargentos.', 'El 8 de diciembre de 1982 mataron a quince opositores. Su jefe, Desi Bouterse, fue luego elegido presidente dos veces.', 'Lo condenaron a veinte años en 2023, se escondió y murió en 2024. En 2025 Jennifer Geerlings-Simons fue la primera mujer presidenta.', [], ['e:Dési Bouterse', 'e:December murders', 'e:Jennifer Geerlings-Simons']]
],
debate: 'El rey de los Países Bajos pidió perdón por la esclavitud en 2023. Muchos surinameses preguntan qué viene después de pedir perdón.' },

{ id: 'groenlandia', region: NORTE, name: 'Groenlandia', code: 'GRL', at: [-42, 71, 2.5],
today: 'Es la isla más grande del mundo, con unos 56.000 habitantes, casi todos inuit. Habla groenlandés, su única lengua oficial, y danés. Tiene gobierno propio dentro del Reino de Dinamarca y derecho a independizarse. La mayoría es luterana.',
sources: ['e:Greenland'],
steps: [
[[1200, 'Hacia 1200'], '', 'Los que se quedaron', 'Erik el Rojo fundó en 985 granjas vikingas. Por el norte llegaron los thule, antepasados de los inuit, con trineos y kayaks.', 'Los vikingos desaparecieron en el siglo XV. Los inuit sabían vivir del mar y siguieron.', 'El kayak y el anorak son inventos e incluso palabras suyas.', ['vikingos'], ['e:Thule people', 'e:Norse settlements in Greenland']],
[1721, 'mision', 'Hans Egede', 'Un pastor luterano fue a buscar a los vikingos perdidos para hacerlos protestantes y encontró a los inuit.', 'Los bautizó, tradujo el padrenuestro como «danos nuestra foca de cada día» y abrió la puerta a la colonia.', 'Se escribió pronto en groenlandés, y casi todos leían ya en el siglo XIX. Los tatuajes y tambores prohibidos están volviendo.', ['lutero'], ['e:Hans Egede', 'e:History of Greenland']],
[1953, 'europa', 'Daneses a la fuerza', 'En 1953 dejó de ser colonia y pasó a provincia. Dinamarca quiso modernizarla deprisa.', 'Metió a cazadores en bloques, se llevó a niños a Dinamarca y puso el DIU a miles de mujeres y niñas, muchas sin permiso.', 'En 2009 ganó el autogobierno. En 2025 Dinamarca pidió perdón por los DIU. Trump quiso quedarse la isla, y en septiembre de 2026 firmaron los tres un acuerdo que da más bases a Estados Unidos sin ceder la soberanía.', [], ['e:Spiral case', 'e:Little Danes experiment', 'e:Greenland']]
],
debate: 'La mayoría quiere la independencia algún día. Cerca de la mitad del presupuesto lo paga Copenhague, y la pregunta es cuándo y a cambio de qué.' }
);
})(window.PAISES);
