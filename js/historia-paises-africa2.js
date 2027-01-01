/* The rest of the countries of Africa. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var ESTE = 'África oriental', OESTE = 'África occidental', SUR = 'África central y austral', NORTE = 'Arabia y norte de África';
P.list.push(
{ id: 'mauritania', region: OESTE, name: 'Mauritania', code: 'MRT', at: [-10.5, 20.3, 4],
today: 'Es una república islámica entre el mundo árabe y el África negra. Casi toda la población es musulmana suní. El árabe es la lengua oficial, y el pulaar, el soninké y el wolof son lenguas nacionales.',
sources: ['e:Mauritania'],
steps: [
[1054, 'islam', 'Los almorávides', 'En el siglo XI un predicador unió a tribus bereberes del desierto con una versión estricta del islam.', 'Dominaron las rutas del oro y fundaron un imperio que llegó a la península ibérica.', 'El país sigue la escuela malikí. Ciudades como Chinguetti guardan bibliotecas de manuscritos del desierto.', [], ['e:Almoravid dynasty', 'e:Chinguetti']],
[[1674, 'Siglo XVII'], 'arabe', 'Guerreros, sabios y siervos', 'Tribus árabes llegadas del norte vencieron a las bereberes en la guerra de Char Bouba.', 'Los árabes quedaron como guerreros, muchos bereberes como maestros de religión, y por debajo, los esclavos, casi siempre negros. El bereber cedió ante el árabe hassanía.', 'Todavía cuenta si uno es bidán, haratín o de los pueblos del río Senegal.', [], ['e:Char Bouba war', 'e:Mauritania']],
[1981, 'trata', 'El último en abolir la esclavitud', 'La esclavitud se heredaba por la madre y se justificaba como costumbre.', 'Mauritania la abolió en 1981, la última del mundo. Solo desde 2007 es delito tener esclavos.', 'Activistas haratines como Biram Dah Abeid denuncian que no ha desaparecido, y algunos han ido a la cárcel por ello.', ['trata'], ['e:Slavery in Mauritania', 'e:Biram Dah Abeid']]
],
debate: 'El Gobierno dice que solo quedan secuelas de la esclavitud. Las organizaciones antiesclavistas hablan de miles de personas. También se discute la expulsión de decenas de miles de mauritanos negros hacia Senegal en 1989.' },

{ id: 'sahara', region: NORTE, name: 'Sáhara Occidental', code: 'SAH', at: [-13, 24.5, 6],
today: 'Es un territorio sin resolver. La ONU lo tiene en su lista de territorios por descolonizar. Marruecos controla la mayor parte, el Frente Polisario una franja al este, y miles de saharauis viven desde 1975 en campamentos de Argelia.',
sources: ['e:Western Sahara'],
steps: [
[1884, 'reparto', 'El Sáhara español', 'España quiso un trozo de costa africana frente a Canarias en el reparto europeo.', 'Durante décadas apenas controló la orilla. Los saharauis, nómadas de habla hassanía, siguieron moviéndose con sus rebaños.', 'Muchos saharauis mayores hablan español, y los campamentos lo enseñan en la escuela.', ['berlin'], ['e:Spanish Sahara']],
[1975, 'expulsiones', 'La Marcha Verde', 'El Tribunal de La Haya dijo que los lazos con Marruecos no daban soberanía. Hassan II respondió enviando a unos 350.000 civiles a cruzar la frontera.', 'España se retiró con Franco agonizando. Decenas de miles de saharauis huyeron a Argelia, y hubo guerra hasta 1991.', 'Familias enteras llevan tres generaciones separadas, con un muro de arena de 2.700 kilómetros en medio.', [], ['e:Green March', 'e:Moroccan Western Sahara Wall', 'e:Sahrawi refugee camps']],
[1991, '', 'El referéndum que no llega', 'El alto el fuego prometía un referéndum de autodeterminación.', 'No hubo acuerdo sobre quién podía votar. En 2020 se rompió la tregua.', 'España apoya desde 2022 el plan de autonomía marroquí, y Estados Unidos reconoce desde 2020 la soberanía de Marruecos.', [], ['e:United Nations Mission for the Referendum in Western Sahara', 'e:Western Sahara conflict']]
],
debate: 'Marruecos lo llama sus provincias del sur. El Polisario lo llama la última colonia de África. El derecho internacional reconoce a los saharauis el derecho a decidir, y los Estados no se ponen de acuerdo en cómo.' },

{ id: 'niger', region: OESTE, name: 'Níger', code: 'NER', at: [9, 17.3, 4],
today: 'Más de tres cuartas partes del país son desierto y casi todos viven al sur. La mayoría es musulmana y el hausa es la lengua más hablada. Es uno de los países con más hijos por mujer. Desde julio de 2023 gobiernan los militares.',
sources: ['e:Niger'],
steps: [
[[1450, 'Siglo XV'], 'islam', 'Agadez y las caravanas', 'La sal y el oro cruzaban el Sáhara en camello.', 'Los tuaregs fundaron un sultanato en Agadez. Al este mandaba Kanem-Bornu y al sur, las ciudades hausas.', 'El minarete de barro de Agadez sigue en pie, y por ahí pasaron en nuestro siglo miles de migrantes.', [], ['e:Agadez', 'e:Niger']],
[1899, 'reparto', 'La columna del terror', 'Francia envió una expedición para unir sus colonias.', 'Sus capitanes, Voulet y Chanoine, quemaron aldeas y mataron a miles de personas. Cuando París quiso pararlos, Voulet mandó disparar a su superior.', 'Las fronteras separaron a los hausas de Níger de los de Nigeria, que siguen siendo familia y mercado.', ['berlin'], ['e:Voulet–Chanoine Mission']],
[1971, '', 'El uranio', 'En Arlit, en pleno desierto, se empezó a sacar uranio en 1971.', 'Alimentó centrales nucleares francesas, y muchos nigerinos siguieron sin luz. Los tuaregs se rebelaron varias veces pidiendo su parte.', 'Tras el golpe de 2023 los militares echaron a las tropas francesas y tomaron el control de la mina.', [], ['e:Arlit', 'e:2023 Nigerien coup d\'état']]
],
debate: 'Unos ven en el golpe de 2023 una segunda independencia. Otros, la vuelta de los cuarteles, con periodistas presos y un presidente elegido encerrado.' },

{ id: 'burkina', region: OESTE, name: 'Burkina Faso', code: 'BFA', at: [-1.6, 12.3, 8],
today: 'Su nombre quiere decir «tierra de la gente íntegra» y junta palabras de dos lenguas del país. Conviven unas sesenta lenguas y varias religiones, con mayoría musulmana. Desde 2015 sufre ataques yihadistas, y desde 2022 gobiernan militares.',
sources: ['e:Burkina Faso'],
steps: [
[[1100, 'Siglos XI a XV'], '', 'Los reinos mossi', 'Jinetes llegados del sur, según la tradición nietos de la princesa Yennenga, fundaron varios reinos.', 'Se organizaron con un rey, el mogho naba, y resistieron a Malí y a Songhai sin hacerse musulmanes.', 'El mogho naba todavía recibe cada viernes en Uagadugú, y los políticos lo consultan.', [], ['e:Mossi Kingdoms', 'e:Yennenga']],
[1896, 'reparto', 'Brazos para Costa de Marfil', 'Francia ocupó Uagadugú en 1896. No encontró oro fácil, encontró gente.', 'Borró la colonia del mapa en 1932 y la repartió entre sus vecinas, sobre todo para dar trabajadores a las plantaciones marfileñas.', 'Millones de burkineses y sus hijos viven en Costa de Marfil, a veces sin papeles.', ['berlin'], ['e:French Upper Volta', 'e:Mossi people']],
[1984, '', 'Sankara cambia el nombre', 'Thomas Sankara, capitán de 33 años, tomó el poder en 1983 contra la deuda y la corrupción.', 'Vacunó a más de dos millones de niños en semanas, plantó árboles y prohibió la ablación y los matrimonios forzados. También silenció a sindicatos y opositores. Lo mataron en 1987.', 'Es un ídolo para jóvenes de toda África. En 2022 un tribunal condenó a su antiguo amigo Compaoré por el asesinato.', ['descolonizacion'], ['e:Thomas Sankara']]
],
debate: '¿Fue Sankara un héroe o un autoritario con buenas ideas? El actual jefe militar, Ibrahim Traoré, se presenta como su heredero, y eso divide a los propios sankaristas.' },

{ id: 'guinea', region: OESTE, name: 'Guinea', code: 'GIN', at: [-10.9, 10.4, 8],
today: 'Alrededor del 85 % es musulmán. Peul, malinké y susu son los grupos más numerosos, y la política suele seguir esa línea. Tiene una de las mayores reservas de bauxita del mundo, de la que sale el aluminio, y mucha pobreza.',
sources: ['e:Guinea'],
steps: [
[1725, 'islam', 'El imanato de Futa Yallon', 'Ganaderos peul musulmanes se alzaron contra los jefes de las montañas.', 'Crearon un Estado gobernado por imanes, con escuelas en cada aldea y con muchos esclavos en los campos.', 'El pular se escribió en letras árabes, y la región sigue teniendo fama de piadosa.', [], ['e:Imamate of Futa Jallon']],
[1898, 'reparto', 'Samory Touré', 'Samory levantó un imperio con fusiles que fabricaban sus propios herreros.', 'Resistió a Francia dieciséis años, moviendo su Estado hacia el este y arrasando tras de sí. Lo capturaron en 1898.', 'Para unos es el héroe de la resistencia; en pueblos que conquistó se le recuerda como un azote.', ['berlin'], ['e:Samori Ture', 'e:Wassoulou Empire']],
[1958, 'dictaduras', 'El «no» a De Gaulle', 'Francia ofreció a sus colonias seguir en una comunidad. «Preferimos la pobreza en libertad a la riqueza en la esclavitud», contestó Sékou Touré.', 'Guinea votó que no y Francia se fue en semanas, llevándose hasta los archivos. Touré acabó gobernando con miedo: miles murieron en el campo Boiro.', 'El orgullo de aquel «no» sigue vivo, y también los golpes militares, el último en 2021.', ['descolonizacion'], ['e:Ahmed Sékou Touré', 'e:Camp Boiro', 'e:1958 Guinean constitutional referendum']]
],
debate: 'Las familias de los muertos de Boiro piden que se abra la memoria. Otros temen que eso enfrente a peul y malinké.' },

{ id: 'guineabissau', region: OESTE, name: 'Guinea-Bisáu', code: 'GNB', at: [-15, 12, 14],
today: 'El portugués es oficial, pero la gente se entiende en kriol, una lengua criolla. Hay musulmanes, cristianos y religiones propias, a menudo mezcladas. Vive del anacardo y ha tenido muchos golpes de Estado.',
sources: ['e:Guinea-Bissau'],
steps: [
[[1588, 'Siglo XVI'], 'trata', 'Cacheu, puerto de esclavos', 'Comerciantes portugueses y caboverdianos se instalaron en los ríos.', 'Compraban cautivos a los reinos vecinos, entre ellos Kaabu. De la mezcla salió el kriol.', 'El kriol une hoy a una veintena de pueblos con lenguas distintas.', ['trata'], ['e:Cacheu', 'e:Guinea-Bissau Creole', 'e:Kaabu']],
[1973, 'colonos', 'La guerra de Amílcar Cabral', 'Portugal, una dictadura, no quería soltar sus colonias. Cabral, ingeniero agrónomo, organizó a los campesinos.', 'En las zonas liberadas abrió escuelas, hospitales y tiendas del pueblo. Lo asesinaron en enero de 1973, y la independencia se proclamó en septiembre.', 'Aquella guerra cansó a los oficiales portugueses, que en 1974 derribaron su propia dictadura.', ['claveles', 'descolonizacion'], ['e:Amílcar Cabral', 'e:Guinea-Bissau War of Independence']],
[1998, '', 'Un Estado en manos de los cuarteles', 'El ejército que ganó la guerra nunca se apartó del poder.', 'Tras la guerra civil de 1998 ha habido golpes, un presidente asesinado en 2009 y dinero del tráfico de cocaína. El último golpe, en noviembre de 2025, llegó días después de votar.', 'Los militares han retrasado las elecciones hasta 2028. La gente se apoya en la familia y la aldea más que en el Estado.', [], ['e:Guinea-Bissau Civil War', 'e:Guinea-Bissau']]
],
debate: 'Guinea-Bisáu y Cabo Verde nacieron con un solo partido y la idea de unirse. El golpe de 1980 la rompió. ¿Fue por racismo, por poder o por ser sociedades distintas?' },

{ id: 'gambia', region: OESTE, name: 'Gambia', code: 'GMB', at: [-15.4, 13.45, 16],
today: 'Es una franja a los dos lados de un río, metida dentro de Senegal. Más del 90 % es musulmán. Mandinga, peul y wolof se casan entre sí y se gastan bromas por el apellido. Habla inglés en la escuela porque su río fue inglés.',
sources: ['e:The Gambia'],
steps: [
[[1651, 'Siglo XVII'], 'trata', 'La isla de Kunta Kinte', 'Europeos levantaron un fuerte en una isla del río para comprar cautivos.', 'Bajaron por el río, hacia América, cientos de miles de personas de toda la región.', 'La novela «Raíces» hizo famoso a Kunta Kinte. Muchos afroamericanos viajan allí a buscar su origen.', ['trata'], ['e:Kunta Kinteh Island', 'e:Roots: The Saga of an American Family']],
[1889, 'reparto', 'Una frontera a cañonazos', 'Británicos y franceses se repartieron la zona en una mesa. Londres se quedó solo el río.', 'La leyenda dice que la frontera es el alcance de los cañones de un barco. Partió familias y mercados.', 'Con Senegal comparte lenguas y santos. Formaron una confederación entre 1982 y 1989, y no cuajó.', ['berlin'], ['e:The Gambia', 'e:Senegambia Confederation']],
[2017, 'dictaduras', 'Votar contra el dictador', 'Yahya Jammeh, en el poder desde 1994, encarceló a periodistas y decía curar el sida con hierbas.', 'Perdió las elecciones de 2016 y no quiso irse. Lo sacaron en enero de 2017 la gente y las tropas de los países vecinos.', 'Una comisión escuchó en televisión a víctimas y verdugos. Gambia llevó además a Birmania ante La Haya por los rohinyás.', ['rohinya'], ['e:Yahya Jammeh', 'e:2016–2017 Gambian constitutional crisis', 'e:Rohingya genocide case']]
],
debate: 'El parentesco de Alex Haley con Kunta Kinte no se ha podido probar, y partes del libro se copiaron de otra novela. Aun así, devolvió una historia a millones de personas.' },

{ id: 'sierraleona', region: OESTE, name: 'Sierra Leona', code: 'SLE', at: [-11.8, 8.5, 14],
today: 'Casi todos hablan krio, una lengua criolla nacida del inglés. Hay mayoría musulmana y una gran minoría cristiana, con fama de llevarse bien y de casarse entre sí. Temnes y mendes son los dos grupos más grandes.',
sources: ['e:Sierra Leone'],
steps: [
[1792, 'trata', 'Freetown, ciudad de libres', 'Negros que habían luchado por los británicos en la guerra de Estados Unidos pidieron una tierra propia.', 'Unos 1.200 llegaron desde Canadá. Después, la marina británica dejó allí a decenas de miles de personas rescatadas de barcos negreros.', 'Sus descendientes, los krio, dieron al país su lengua común y el primer colegio universitario moderno del África occidental.', ['trata'], ['e:Freetown', 'e:Sierra Leone Creole people', 'e:Fourah Bay College']],
[1898, 'europa', 'La guerra del impuesto de la choza', 'Londres hizo del interior un protectorado y cobró un impuesto por cada casa.', 'Bai Bureh resistió con guerrillas en el norte. Los británicos gobernaron a través de jefes pagados por ellos.', 'Quedó la distancia entre la costa krio, con estudios, y el interior.', [], ['e:Hut Tax War of 1898', 'e:Bai Bureh']],
[[1991, '1991-2002'], '', 'La guerra de los diamantes', 'La corrupción dejó sin escuela ni trabajo a los jóvenes, y los rebeldes del RUF, apoyados por Charles Taylor desde Liberia, tomaron las minas.', 'Hubo unos 50.000 muertos, niños soldado y miles de personas con las manos cortadas.', 'Un tribunal especial condenó a Taylor a cincuenta años. Muchos pueblos hicieron fogatas donde víctimas y culpables hablaban en público.', ['liberia'], ['e:Sierra Leone Civil War', 'e:Special Court for Sierra Leone', 'e:Fambul Tok']]
],
debate: 'Los diamantes pagaron la guerra, pero los investigadores discuten si la causaron. La comisión de la verdad señaló antes la corrupción y el abandono de los jóvenes.' },

{ id: 'costademarfil', region: OESTE, name: 'Costa de Marfil', code: 'CIV', at: [-5.5, 7.6, 8],
today: 'Es el primer productor mundial de cacao. Tiene musulmanes, más en el norte, y cristianos, más en el sur, y unas setenta lenguas. Cerca de una de cada cinco personas es de origen extranjero. La capital oficial es Yamusukro y la ciudad grande, Abiyán.',
sources: ['e:Ivory Coast'],
steps: [
[1893, 'reparto', 'Colonia de plantaciones', 'Francia la hizo colonia en 1893 y tardó más de veinte años en someter el interior.', 'Impuso trabajo forzado para el café, el cacao y el tren. Un plantador africano, Félix Houphouët-Boigny, logró que se aboliera en 1946.', 'El país entero vive aún de lo que pida el mercado mundial del cacao.', ['berlin'], ['e:French Ivory Coast', 'e:Félix Houphouët-Boigny']],
[1960, '', 'El milagro y la basílica', 'Houphouët-Boigny gobernó de 1960 a 1993, amigo de Francia: «la tierra es de quien la trabaja», dijo.', 'Llegaron millones de burkineses y malienses a plantar. Construyó en su pueblo una de las iglesias más grandes del mundo.', 'Dejó carreteras, una gran ciudad y una pregunta sin contestar: quién es marfileño.', ['descolonizacion'], ['e:Félix Houphouët-Boigny', 'e:Basilica of Our Lady of Peace']],
[2002, 'nacion', 'La guerra de los papeles', 'Cayó el precio del cacao y los políticos inventaron la «ivoirité»: solo lo es quien tiene padre y madre marfileños.', 'El norte, tratado de extranjero, se rebeló en 2002. Tras las elecciones de 2010 murieron unas 3.000 personas.', 'La paz ha vuelto y la economía crece. La cuestión de quién puede ser candidato vuelve en cada elección.', [], ['e:Ivoirité', 'e:First Ivorian Civil War', 'e:Second Ivorian Civil War']]
],
debate: 'El expresidente Gbagbo fue absuelto en La Haya en 2019. Sus seguidores dicen que se juzgó solo a un lado. También se discute el trabajo infantil en el cacao y quién debe pagarlo.' },

{ id: 'togo', region: OESTE, name: 'Togo', code: 'TGO', at: [1, 8.6, 10],
today: 'Es una franja estrecha entre Ghana y Benín. Viven en ella unos cuarenta pueblos. Muchos cristianos siguen también el vudú, que aquí es una religión antigua y respetada. Una misma familia gobierna desde 1967.',
sources: ['e:Togo'],
steps: [
[1884, 'reparto', 'De Alemania a dos dueños', 'Alemania firmó un tratado con un jefe de la costa y lo llamó Togolandia, su «colonia modelo».', 'Construyó trenes con trabajo forzado. Tras la Primera Guerra Mundial, Francia y Gran Bretaña se la partieron.', 'El pueblo ewe quedó repartido entre Ghana y Togo, y el lado británico votó unirse a Ghana en 1956.', ['berlin', 'ww1'], ['e:Togoland', 'e:Ewe people', 'e:1956 British Togoland status plebiscite']],
[1963, 'dictaduras', 'El primer golpe', 'Sylvanus Olympio, primer presidente, quiso un ejército pequeño y una moneda propia.', 'Antiguos soldados del ejército francés lo mataron en 1963. Uno de ellos, Eyadéma, tomó el poder en 1967 y no lo dejó en 38 años.', 'Lo heredó su hijo Faure. Una constitución nueva, de 2024, le permite seguir sin elección directa.', ['descolonizacion'], ['e:Sylvanus Olympio', 'e:Gnassingbé Eyadéma', 'e:Faure Gnassingbé']],
[[1950, 'Costumbre viva'], '', 'Las Nana Benz', 'Mujeres de Lomé se hicieron con la venta de las telas de colores que fabricaban los holandeses.', 'Ponían nombre a los dibujos, y eso los hacía venderse. Ganaron tanto que iban en Mercedes, y prestaban coches al Gobierno.', 'La tela «africana» nació copiando el batik de Java. La venta hoy la dominan copias chinas.', [], ['e:Nana Benz', 'e:African wax prints']]
],
debate: 'Quién disparó a Olympio, y qué sabía Francia, sigue sin aclararse. La oposición pide cada pocos años en la calle que acabe la dinastía.' },

{ id: 'benin', region: OESTE, name: 'Benín', code: 'BEN', at: [2.3, 9.5, 9],
today: 'Es la cuna del vudú, que tiene un día de fiesta nacional, el 10 de enero. Hay también muchos católicos, evangélicos y musulmanes, y es normal que una familia tenga de todo. El fon y el yoruba son las lenguas más habladas.',
sources: ['e:Benin', 'e:West African Vodún'],
steps: [
[[1727, 'Siglo XVIII'], 'trata', 'Dahomey y el puerto de Ouidah', 'El reino de Dahomey conquistó la costa y vendió prisioneros a los europeos a cambio de armas.', 'De Ouidah salió cerca de un millón de personas. Con ellas viajó el vudú a Haití y a Brasil. Dahomey tenía además un regimiento de mujeres.', 'Hay una Puerta del No Retorno en la playa. Descendientes de quienes vendieron y de quienes fueron vendidos viven en la misma ciudad.', ['trata', 'haiti'], ['e:Ouidah', 'e:Dahomey', 'e:Dahomey Amazons']],
[1894, 'europa', 'El rey Behanzin y las estatuas robadas', 'Francia quería la costa. Behanzin la combatió cuatro años y quemó su palacio antes de rendirse.', 'Lo desterraron a Martinica. Los tronos y las estatuas acabaron en un museo de París.', 'Francia devolvió veintiséis piezas en 2021, y cientos de miles de personas fueron a verlas.', [], ['e:Béhanzin', 'e:Second Franco-Dahomean War']],
[1990, '', 'La asamblea que cambió el régimen', 'Tras muchos golpes, Mathieu Kérékou gobernó como marxista desde 1972, hasta que el Estado quebró.', 'En 1990 convocó a toda la sociedad, con un obispo de presidente. La reunión se declaró soberana, y él lo aceptó y pidió perdón.', 'Otros países de África copiaron la idea. En los últimos años varios opositores han sido encarcelados.', ['urss'], ['e:Mathieu Kérékou', 'e:Benin']]
],
debate: '¿Cómo enseñar un reino admirable y esclavista a la vez? El país cambió su nombre en 1975 para no llevar solo el del reino de Dahomey. El Benín de los famosos bronces estaba en la actual Nigeria.' },

{ id: 'caboverde', region: OESTE, name: 'Cabo Verde', code: 'CPV', at: [-23.9, 15.8, 14],
today: 'Son diez islas que estaban vacías hasta el siglo XV. Casi todos son mestizos, católicos y hablan criollo; el portugués es la lengua del Estado. Viven fuera más caboverdianos que dentro. Es de las democracias más estables de África.',
sources: ['e:Cape Verde'],
steps: [
[1462, 'trata', 'Una sociedad inventada', 'Los portugueses fundaron Ribeira Grande, la primera ciudad europea en los trópicos, para abastecer barcos negreros.', 'Trajeron esclavos del continente. De unos y otros nació en poco tiempo un pueblo nuevo.', 'Hablan el criollo más antiguo que sigue vivo, distinto en cada isla.', ['trata'], ['e:Cidade Velha', 'e:Cape Verdean Creole']],
[[1947, 'Años cuarenta'], '', 'Hambre y barcos', 'Llueve poco, y Portugal no ayudó en las sequías.', 'En los años cuarenta murieron decenas de miles de personas. Muchas más se fueron, a la pesca de la ballena en Nueva Inglaterra, a Lisboa o a Róterdam.', 'La sodade, echar de menos, es la palabra nacional. La cantó descalza Cesária Évora.', [], ['e:Cape Verde', 'e:Cape Verdean Americans', 'e:Cesária Évora']],
[1991, '', 'Cambiar de gobierno votando', 'Se independizó en 1975 junto al partido de Amílcar Cabral, sin guerra en las islas.', 'En 1991 ganó la oposición y el partido único se marchó a casa. Desde entonces se han turnado.', 'Vive del turismo y del dinero que envían los emigrantes.', ['descolonizacion', 'claveles'], ['e:1991 Cape Verdean parliamentary election', 'e:Cape Verde']]
],
debate: '¿Es África o es un puente entre tres continentes? El criollo aún no es oficial del todo, porque no hay acuerdo sobre qué variante escribir.' },

{ id: 'chad', region: SUR, name: 'Chad', code: 'TCD', at: [18.7, 15.4, 4],
today: 'El norte es desierto y musulmán; el sur, sabana y en buena parte cristiano. Tiene más de cien lenguas, y el árabe y el francés son oficiales. Acoge a cientos de miles de refugiados de Sudán.',
sources: ['e:Chad'],
steps: [
[[1085, 'Siglo XI'], 'islam', 'Kanem-Bornu', 'Alrededor del lago Chad creció un reino gracias al comercio con Libia.', 'Sus reyes se hicieron musulmanes y una misma dinastía duró unos mil años. Hacían expediciones al sur para capturar esclavos.', 'De ahí viene una desconfianza antigua entre norte y sur.', [], ['e:Kanem–Bornu Empire', 'e:Sayfawa dynasty']],
[1900, 'reparto', 'El Chad «útil»', 'Francia venció al conquistador Rabih en 1900.', 'Dejó el norte a los soldados y obligó al sur a plantar algodón. Abrió escuelas solo allí.', 'El sur tuvo los primeros funcionarios, y el norte se sintió fuera del nuevo Estado. El resultado fue una guerra civil.', ['berlin'], ['e:Rabih az-Zubayr', 'e:French Chad']],
[1982, 'dictaduras', 'Hissène Habré, juzgado en África', 'Habré tomó el poder en 1982, con apoyo de Francia y Estados Unidos contra Gadafi.', 'Su policía mató quizá a 40.000 personas. Las víctimas, con Souleymane Guengueng a la cabeza, guardaron testimonios durante años.', 'Fue condenado en Senegal en 2016, el primer jefe de Estado juzgado por crímenes contra la humanidad en otro país africano.', [], ['e:Hissène Habré', 'e:Extraordinary African Chambers']]
],
debate: 'Idriss Déby gobernó treinta años y murió en 2021 en el frente; lo sucedió su hijo. El petróleo prometía escuelas y se gastó en buena parte en armas.' },

{ id: 'centroafricana', region: SUR, name: 'República Centroafricana', code: 'CAF', at: [20.9, 6.6, 7],
today: 'Casi todo el mundo habla sango, una lengua del país que es oficial junto al francés, cosa rara en África. La mayoría es cristiana y hay una minoría musulmana. Es de los países más pobres, con diamantes y oro.',
sources: ['e:Central African Republic', 'e:Sango language'],
steps: [
[[1890, 'Siglo XIX'], 'trata', 'Tierra de cazadores de esclavos', 'Sultanes de la zona del Chad y Sudán organizaban expediciones para llevarse gente.', 'El este quedó casi vacío, y los pueblos huyeron hacia los ríos.', 'Aún es una de las zonas menos pobladas de África.', [], ['e:Dar al Kuti', 'e:Central African Republic']],
[1903, 'reparto', 'Un país alquilado a empresas', 'Francia repartió Ubangui-Chari entre compañías privadas para sacar caucho y algodón.', 'Tomaban rehenes para que las aldeas trabajaran. El escritor André Gide lo denunció, y hubo una gran rebelión en 1928.', 'El Estado nació como un negocio de otros, y nunca llegó bien al interior.', ['berlin', 'caucho'], ['e:Ubangi-Shari', 'e:Kongo-Wara rebellion']],
[2013, 'dictaduras', 'Del emperador a la guerra', 'Barthélemy Boganda, el cura que pensó el país, murió en un avión en 1959. En 1977, Bokassa se coronó emperador a lo Napoleón.', 'En 2013 unos rebeldes, sobre todo musulmanes, tomaron la capital, y milicias llamadas antibalaka persiguieron a los musulmanes.', 'Un cardenal y un imán recorrieron juntos el país pidiendo paz. El Gobierno se apoya en mercenarios rusos.', [], ['e:Barthélemy Boganda', 'e:Jean-Bédel Bokassa', 'e:Central African Republic Civil War']]
],
debate: 'La guerra se contó fuera como religiosa. Muchos centroafricanos lo niegan: hablan de minas, ganado, venganza y abandono.' },

{ id: 'gabon', region: SUR, name: 'Gabón', code: 'GAB', at: [11.7, -0.8, 9],
today: 'Casi el 90 % es selva. Vive poca gente, sobre todo en ciudades, y la renta media es alta para África, aunque muy mal repartida. La mayoría es cristiana y muchos practican también el bwiti. El francés es la lengua común.',
sources: ['e:Gabon'],
steps: [
[1849, 'trata', 'Libreville', 'Francia tenía un puesto en el estuario para vigilar el tráfico de esclavos.', 'En 1849 instaló allí a un grupo de cautivos liberados de un barco y llamó al lugar Ciudad Libre.', 'Es hoy la capital, donde vive casi la mitad del país.', ['trata'], ['e:Libreville']],
[1967, 'petroleo', 'Los Bongo', 'Francia repuso con soldados al primer presidente en 1964. En 1967 le siguió Omar Bongo, con petróleo en abundancia.', 'Gobernó 42 años repartiendo cargos entre etnias y dinero entre partidos franceses. Luego mandó su hijo Ali.', 'En agosto de 2023, tras otras elecciones dudosas, un golpe acabó con 56 años de familia. Su jefe, Oligui Nguema, ganó las presidenciales de 2025.', ['descolonizacion'], ['e:Omar Bongo', 'e:2023 Gabonese coup d\'état', 'e:Brice Oligui Nguema']],
[[1900, 'Costumbre viva'], 'mision', 'El bwiti y el doctor blanco', 'Los misioneros combatieron la religión de los bosques. Albert Schweitzer abrió en 1913 su hospital en Lambaréné.', 'Los fang mezclaron bwiti y cristianismo. En la ceremonia se toma iboga, una raíz que hace ver a los muertos.', 'La iboga se estudia contra las adicciones. A Schweitzer se le admira y se le critica por paternalista.', [], ['e:Bwiti', 'e:Albert Schweitzer']]
],
debate: '¿Fue 2023 un cambio de régimen o un arreglo dentro de la misma casa? El general que dio el golpe es pariente de los Bongo.' },

{ id: 'congobrazza', region: SUR, name: 'República del Congo', code: 'COG', at: [15.3, -0.8, 7],
today: 'Su capital, Brazzaville, está frente a Kinshasa, al otro lado del río. La mayoría vive en dos ciudades. Se habla francés, lingala y kituba. Vive del petróleo. Denis Sassou Nguesso ha gobernado, con una pausa, desde 1979.',
sources: ['e:Republic of the Congo'],
steps: [
[1880, 'reparto', 'El rey Makoko firma con Brazza', 'El explorador Brazza llegó sin ejército y firmó un tratado con el rey de los teke, adelantándose a Stanley.', 'Francia repartió luego la tierra entre compañías, que trataron a la gente como el vecino Leopoldo II. El propio Brazza lo denunció antes de morir, y su informe se escondió.', 'Es de las pocas capitales africanas que conservan el nombre de un colonizador.', ['berlin', 'caucho'], ['e:Pierre Savorgnan de Brazza', 'e:Brazzaville']],
[1934, 'trata', 'El tren de los muertos', 'Francia quiso un ferrocarril al mar por una selva de montaña.', 'Se hizo con trabajo forzado, entre 1921 y 1934. Murieron unas 17.000 personas, quizá más.', 'El tren Congo-Océano todavía circula. De aquellos años quedó el matsuanismo, resistencia hecha religión.', [], ['e:Congo–Ocean Railway', 'e:André Matsoua']],
[1997, '', 'Marx, petróleo y milicias', 'Fue el primer Estado marxista-leninista de África, en 1969, mientras vendía petróleo a empresas francesas.', 'Al llegar las elecciones, cada líder armó a los jóvenes de su región. La guerra de 1997 destruyó Brazzaville.', 'Queda un país con renta petrolera y grifos sin agua. Los sapeurs visten trajes de lujo en barrios pobres, como arte y como respuesta.', ['urss'], ['e:People\'s Republic of the Congo', 'e:Republic of the Congo Civil War (1997–1999)', 'e:La Sape']]
],
debate: 'En 2006 se abrió un gran mausoleo a Brazza. Para unos fue un colonizador humano; otros preguntan por qué no hay uno para los muertos del tren.' },

{ id: 'guineaecuatorial', region: SUR, name: 'Guinea Ecuatorial', code: 'GNQ', at: [10, 2, 12],
today: 'Es el único país de África con el español como lengua oficial, junto al francés y el portugués. La mayoría es fang y católica; en la isla de Bioko viven los bubis. Teodoro Obiang gobierna desde 1979.',
sources: ['e:Equatorial Guinea'],
steps: [
[1778, 'europa', 'Cambiada por tierras de Brasil', 'Portugal cedió a España las islas y derechos en la costa a cambio de terrenos en Sudamérica.', 'España tardó un siglo en ocuparla de verdad. Las fincas de cacao de Fernando Poo trajeron a miles de braceros nigerianos.', 'El español es la lengua de la escuela y de escritores como Donato Ndongo o María Nsue.', [], ['e:Treaty of El Pardo (1778)', 'e:Spanish Guinea']],
[1968, 'dictaduras', 'Macías', 'La independencia llegó en 1968 con elecciones. Ganó Francisco Macías, que pronto lo prohibió todo.', 'Cerró iglesias, persiguió a quien tenía estudios y mató a decenas de miles. Huyó cerca de un tercio de la población.', 'España declaró el asunto secreto hasta 1976. Muchos españoles aún no saben que allí se habla su lengua.', ['descolonizacion'], ['e:Francisco Macías Nguema', 'e:Equatorial Guinea']],
[1995, 'petroleo', 'El petróleo', 'Obiang derrocó a su tío Macías y lo hizo fusilar. En los años noventa apareció mucho petróleo en el mar.', 'La renta media se disparó, y la mayoría siguió sin agua corriente. Su hijo, vicepresidente, fue condenado en Francia por malversación.', 'Es uno de los países donde más se nota la distancia entre lo que produce y cómo vive la gente.', [], ['e:Teodoro Obiang Nguema Mbasogo', 'e:Teodoro Nguema Obiang Mangue']]
],
debate: 'Los bubis piden reconocimiento y fueron reprimidos en 1998. Los exiliados reprochan a España haberse desentendido.' },

{ id: 'santotome', region: SUR, name: 'Santo Tomé y Príncipe', code: 'STP', at: [7, 0.8, 16],
today: 'Dos islas volcánicas, vacías hasta que llegaron los portugueses. Todos descienden de gente traída. Se habla portugués y varios criollos. Cambia de gobierno votando.',
sources: ['e:São Tomé and Príncipe'],
steps: [
[1493, 'trata', 'El primer ensayo de las plantaciones', 'Portugal llevó a las islas colonos, presos y unos 2.000 niños judíos arrancados a sus padres.', 'Con esclavos africanos hizo azúcar a gran escala: el modelo que luego se copió en Brasil y el Caribe.', 'Los forros, descendientes de esclavos liberados, forman la mayor parte de la población.', ['trata'], ['e:São Tomé and Príncipe']],
[1909, 'trata', 'El chocolate boicoteado', 'Abolida la esclavitud, las fincas de cacao siguieron con «contratados» de Angola que no podían volver.', 'Un periodista lo contó, y en 1909 fabricantes ingleses como Cadbury dejaron de comprar.', 'Las viejas fincas, las roças, son hoy pueblos con familias dentro de los barracones.', [], ['e:Cocoa production in São Tomé and Príncipe', 'e:Henry Nevinson']],
[1953, 'europa', 'La matanza de Batepá', 'El gobernador quiso obligar a los forros a trabajar en las fincas.', 'Se negaron, y soldados y colonos mataron a cientos de personas en febrero de 1953.', 'El 3 de febrero es día nacional. La independencia llegó en 1975.', ['descolonizacion'], ['e:Batepá massacre']]
],
debate: 'No hay una cifra segura de los muertos de Batepá. Se espera petróleo desde hace décadas, y unos lo desean y otros lo temen.' },

{ id: 'sudandelsur', region: ESTE, name: 'Sudán del Sur', code: 'SDS', at: [30.2, 7.5, 6],
today: 'Es el Estado más joven reconocido por la ONU: nació en 2011. Dinka y nuer, ganaderos, son los pueblos más grandes, entre unos sesenta. La mayoría es cristiana y el inglés es oficial. El hambre y la violencia siguen.',
sources: ['e:South Sudan'],
steps: [
[1839, 'trata', 'El Nilo Blanco se abre a los negreros', 'Una expedición egipcia cruzó los pantanos del Sudd que protegían el sur.', 'Comerciantes de Jartum se llevaron marfil y miles de esclavos.', 'El recuerdo de aquello alimentó la desconfianza hacia el norte.', ['mahdi'], ['e:Sudd', 'e:History of South Sudan']],
[1955, 'mision', 'Dos mitades gobernadas por separado', 'Los británicos cerraron el sur al norte y lo dejaron a los misioneros.', 'En 1947 decidieron unirlo todo de golpe. El norte quiso imponer el árabe y el islam. Hubo dos guerras, casi cuarenta años y unos dos millones de muertos.', 'El cristianismo creció sobre todo en la guerra, como señal de ser distinto.', [], ['e:First Sudanese Civil War', 'e:Second Sudanese Civil War']],
[2011, '', 'Un país que se parte al nacer', 'Cerca del 99 % votó por la independencia en enero de 2011.', 'En diciembre de 2013 el presidente, dinka, y el vicepresidente, nuer, rompieron. La guerra dejó quizá 400.000 muertos.', 'La paz de 2018 es frágil. Las primeras elecciones, aplazadas una y otra vez, están previstas para febrero de 2027. En 2019 el papa Francisco se arrodilló y besó los pies de los dos líderes.', [], ['e:2011 South Sudanese independence referendum', 'e:South Sudanese Civil War']]
],
debate: '¿Fue una guerra entre etnias o entre jefes que las usan? Muchos sursudaneses culpan a la generación que ganó la independencia de haberse quedado el petróleo.' },

{ id: 'eritrea', region: ESTE, name: 'Eritrea', code: 'ERI', at: [38.8, 15.4, 9],
today: 'La mitad es cristiana, sobre todo ortodoxa, y la otra mitad musulmana. Hay nueve pueblos reconocidos; el tigriña y el árabe son las lenguas más usadas. No ha celebrado elecciones nacionales y el servicio militar puede durar años.',
sources: ['e:Eritrea'],
steps: [
[1890, 'reparto', 'La colonia italiana', 'Italia compró un puerto, avanzó hacia las montañas y llamó Eritrea a la colonia, por el nombre griego del mar Rojo.', 'Construyó trenes y fábricas y llenó Asmara de cines y cafés modernos, con barrios separados para los italianos.', 'Asmara es Patrimonio de la Humanidad por su arquitectura. Y aquella frontera creó una identidad distinta de la etíope.', ['berlin', 'adua'], ['e:Italian Eritrea', 'e:Asmara']],
[1961, 'sinestado', 'Treinta años de guerra', 'La ONU la unió a Etiopía en 1952 como federación, y Haile Selassie la anuló diez años después.', 'Los guerrilleros cavaron hospitales y escuelas bajo tierra. Un tercio de los combatientes eran mujeres.', 'Ganaron en 1991 y votaron la independencia en 1993. Casi todas las familias tienen un mártir.', ['descolonizacion'], ['e:Eritrean War of Independence', 'e:1993 Eritrean independence referendum']],
[1998, 'dictaduras', 'El país cuartel', 'Una guerra por la frontera con Etiopía, entre 1998 y 2000, mató a decenas de miles.', 'El presidente Isaias Afwerki la usó para suspender la constitución, cerrar periódicos y encarcelar a ministros en 2001.', 'Cientos de miles han huido, muchos por el Sáhara y el Mediterráneo. Firmó la paz en 2018 y luchó en Tigray en 2020.', [], ['e:Eritrean–Ethiopian War', 'e:Isaias Afwerki', 'e:Tigray War']]
],
debate: 'Entre los propios emigrados hay quien defiende al Gobierno como guardián de la independencia y quien huyó de él. Sus fiestas en Europa acaban a veces a golpes.' },

{ id: 'yibuti', region: ESTE, name: 'Yibuti', code: 'DJI', at: [42.6, 11.7, 16],
today: 'Vive de su sitio en el mapa, en la entrada del mar Rojo. Alquila bases a Francia, Estados Unidos, China, Japón e Italia. Somalíes issa y afar forman casi toda la población, y casi todos son musulmanes.',
sources: ['e:Djibouti'],
steps: [
[[825, 'Siglos IX a XVI'], 'islam', 'La orilla de enfrente', 'Arabia está a menos de treinta kilómetros por el estrecho.', 'El islam llegó muy pronto. Sultanatos como Ifat y Adal lucharon con la Etiopía cristiana.', 'El país se siente a la vez africano y árabe: las lenguas oficiales son el francés y el árabe, y en casa se habla somalí o afar.', [], ['e:Adal Sultanate', 'e:Ifat Sultanate', 'e:Djibouti']],
[1888, 'reparto', 'Un puerto para Etiopía', 'Francia quería carbón para sus barcos, tras abrirse el canal de Suez.', 'Fundó Yibuti en 1888 y la unió en tren a Adís Abeba. La aldea se hizo ciudad.', 'Por ahí pasa casi todo lo que Etiopía compra y vende. Un tren construido por China sustituye desde 2016 al francés.', ['berlin'], ['e:Djibouti City', 'e:Addis Ababa–Djibouti Railway']],
[1977, '', 'La última en irse', 'En dos referendos, 1958 y 1967, ganó el sí a Francia, en medio de denuncias de trampas.', 'Se independizó en 1977. Los afar se sintieron apartados y hubo guerra civil en los años noventa.', 'Gobierna una misma familia política desde el principio: Ismail Omar Guelleh sucedió a su tío en 1999.', ['descolonizacion'], ['e:1977 Afars and Issas independence referendum', 'e:Djiboutian Civil War', 'e:Ismaïl Omar Guelleh']]
],
debate: 'El alquiler de las bases da dinero y seguridad. Los críticos dicen que también compra el silencio del mundo sobre la falta de libertades.' },

{ id: 'burundi', region: ESTE, name: 'Burundi', code: 'BDI', at: [29.9, -3.4, 16],
today: 'Todos hablan una misma lengua, el kirundi, y comparten costumbres. La mayoría es católica. Hutus, tutsis y twa se reparten los cargos por ley. Es de los países más pobres y más poblados de África.',
sources: ['e:Burundi'],
steps: [
[[1680, 'Siglo XVII'], '', 'Un reino de tambores', 'Una dinastía, los ganwa, unió las colinas bajo un rey, el mwami.', 'Hutu y tutsi eran sobre todo posiciones sociales, y se podía cambiar. El tambor real era el propio Estado.', 'Los tambores de Burundi son Patrimonio de la Humanidad. Desde 2017 un decreto solo deja tocarlos a hombres.', [], ['e:Kingdom of Burundi', 'e:Ritual dance of the royal drum']],
[1919, 'reparto', 'Bélgica escribe la etnia', 'Alemania y luego Bélgica gobernaron a través de la aristocracia, y tomaron a los tutsis por una raza superior.', 'Echaron a los jefes hutus. El príncipe Rwagasore, que unía a los dos, fue asesinado en 1961, antes de la independencia.', 'Se le recuerda como el camino que no se pudo seguir.', ['berlin'], ['e:Ruanda-Urundi', 'e:Louis Rwagasore']],
[1972, '', '1972 y 1993', 'El ejército, tutsi, respondió a una revuelta matando a los hutus con estudios: de 100.000 a 300.000 muertos.', 'En 1993 mataron al primer presidente hutu, Ndadaye, y siguieron doce años de guerra civil.', 'La paz de Arusha, con Nyerere y Mandela de mediadores, repartió el poder. En 2015 la crisis volvió, ya no por etnia sino por quién manda.', ['ruanda', 'mandela'], ['e:Ikiza', 'e:Burundian Civil War', 'e:Arusha Accords (Burundi)']]
],
debate: 'Burundi eligió hablar de las etnias y contarlas; Ruanda, prohibir nombrarlas. Nadie sabe cuál de los dos remedios funciona mejor.' },

{ id: 'comoras', region: ESTE, name: 'Comoras', code: 'COM', at: [43.9, -12, 16],
today: 'Tres islas musulmanas entre África y Madagascar. Se habla comorense, pariente del suajili, además de árabe y francés. En la isla grande, la casa pasa de madre a hija. Una cuarta isla, Mayotte, siguió siendo francesa.',
sources: ['e:Comoros'],
steps: [
[[1000, 'Edad Media'], 'islam', 'Islas de sultanes', 'Navegantes bantúes, malgaches, árabes y persas se encontraron en la ruta del Índico.', 'Hicieron ciudades de piedra con mezquitas, y muchos sultanes peleados entre sí, que también vendían esclavos.', 'Un hombre no es notable del todo hasta que paga el «gran matrimonio», una boda que puede arruinarlo.', ['suajili'], ['e:Comoros']],
[1974, 'europa', 'Votar y partirse', 'En el referéndum de 1974, tres islas votaron irse de Francia y Mayotte prefirió quedarse.', 'Francia contó isla por isla, contra la opinión de la ONU.', 'Mayotte es departamento francés desde 2011. Miles de personas han muerto intentando llegar en barcas desde la isla de al lado.', ['descolonizacion'], ['e:1974 Comorian independence referendum', 'e:Mayotte']],
[1978, 'dictaduras', 'Los golpes de Bob Denard', 'El Estado era débil, y el mercenario francés Bob Denard tenía pocos escrúpulos.', 'Participó en cuatro golpes y mandó en la sombra durante diez años. Ha habido unos veinte golpes o intentos.', 'Desde 2001 una constitución hacía rotar la presidencia entre las islas. Azali Assoumani la cambió en 2018 para poder seguir.', [], ['e:Bob Denard', 'e:Comoros']]
],
debate: 'Para Comoras, Mayotte está ocupada. Para la mayoría de los habitantes de Mayotte, que votaron varias veces por Francia, no.' },

{ id: 'seychelles', region: ESTE, name: 'Seychelles', code: 'SYC', at: [55.5, -4.6, 18],
today: 'Más de cien islas que estuvieron vacías hasta 1770. Casi todos hablan criollo, oficial con el inglés y el francés, y son católicos. Tiene una de las rentas más altas de África, gracias al turismo y la pesca.',
sources: ['e:Seychelles'],
steps: [
[1770, 'trata', 'Una isla sin nativos', 'Plantadores franceses llegaron con africanos e indios esclavizados.', 'Gran Bretaña se quedó las islas en 1814 y dejó la lengua y la religión de los franceses. Desembarcó después a cautivos liberados.', 'El seychelense desciende de todos. El criollo, antes mal visto, se enseña en la escuela.', ['trata'], ['e:Seychelles', 'e:Seychellois Creole']],
[1977, 'guerrafria', 'Golpe en el paraíso', 'La independencia llegó en 1976. Un año después, France-Albert René derrocó al presidente, que estaba en Londres.', 'Hizo un Estado de partido único y socialista, con buena escuela y sanidad, y con exiliados y desaparecidos. En 1981 unos mercenarios llegaron disfrazados de equipo de rugby.', 'De entonces vienen los servicios públicos, y una comisión de la verdad que ha escuchado a las víctimas.', [], ['e:France-Albert René', 'e:1981 Seychelles coup attempt']],
[2020, '', 'La oposición gana', 'El partido de René gobernó 43 años, los últimos con elecciones.', 'En 2020 ganó Wavel Ramkalawan, un sacerdote anglicano que se había presentado seis veces. En 2025 perdió, y aceptó el resultado.', 'Su problema más grave es la heroína: se calcula que afecta a cerca de uno de cada diez habitantes.', [], ['e:Wavel Ramkalawan', 'e:Seychelles']]
],
debate: '¿Modernizó René el país o lo secuestró? Quedan a la vez agradecidos y víctimas, y a veces en la misma familia.' },

{ id: 'mauricio', region: ESTE, name: 'Mauricio', code: 'MUS', at: [57.6, -20.2, 18],
today: 'Es el único país de África con mayoría relativa hindú. Hay también criollos católicos, musulmanes, chinos y franceses. Se habla criollo, se lee en francés y se legisla en inglés. Es próspero y democrático.',
sources: ['e:Mauritius'],
steps: [
[1638, 'trata', 'Dodos, azúcar y cimarrones', 'Los holandeses llegaron a una isla desierta. Los franceses la hicieron colonia de azúcar con esclavos de Madagascar y Mozambique.', 'El dodo se extinguió en menos de un siglo. Muchos esclavos huyeron a la montaña de Le Morne.', 'De ellos nacieron el criollo y el séga, música que tocaban a escondidas.', ['trata'], ['e:Mauritius', 'e:Dodo', 'e:Le Morne Brabant']],
[1834, 'inmigracion', 'El gran experimento', 'Abolida la esclavitud en el Imperio británico, hacía falta quien cortara caña.', 'Entre 1834 y 1920 llegó cerca de medio millón de indios con contratos durísimos.', 'Dos de cada tres mauricianos descienden de ellos. El muelle, Aapravasi Ghat, es Patrimonio de la Humanidad, como Le Morne.', [], ['e:Aapravasi Ghat', 'e:Indian indenture system']],
[1968, 'expulsiones', 'La independencia y Chagos', 'Antes de irse, Londres separó el archipiélago de Chagos para dárselo a una base de Estados Unidos.', 'Expulsó a sus casi 2.000 habitantes, que acabaron en los suburbios de Port Louis.', 'La Haya dio la razón a Mauricio en 2019, y en 2025 Londres firmó un tratado para devolver las islas, conservando la base. A finales de 2026 seguía sin entrar en vigor.', [], ['e:Chagos Archipelago sovereignty dispute', 'e:Expulsion of the Chagossians']]
],
debate: 'Se presume de nación arcoíris, y los criollos descendientes de esclavos siguen siendo los más pobres. Muchos chagosianos dicen que nadie les ha preguntado a ellos.' },

{ id: 'zambia', region: SUR, name: 'Zambia', code: 'ZMB', at: [27.8, -13.5, 6],
today: 'Tiene unas setenta lenguas y pocas guerras entre ellas. El inglés es oficial y el bemba y el nyanja, los más usados. Se declara nación cristiana en su constitución. Vive del cobre.',
sources: ['e:Zambia'],
steps: [
[[1740, 'Siglos XVII a XIX'], '', 'Reinos llegados del Congo', 'Grupos de los reinos luba y lunda se fueron hacia el sur y fundaron el de los bembas, entre otros. Los lozi hicieron el suyo en la llanura del Zambeze.', 'Cada uno tenía su rey, y todavía lo tiene.', 'En la fiesta Kuomboka, el rey lozi se muda en barca cuando el río se desborda.', [], ['e:Bemba people', 'e:Barotseland', 'e:Kuomboka']],
[1924, 'europa', 'El Cinturón del Cobre', 'La empresa de Cecil Rhodes ocupó el país, y en los años veinte se halló cobre en abundancia.', 'Hombres de todas partes fueron a las minas. Surgieron ciudades, sindicatos y huelgas, con sueldos distintos según el color.', 'Es uno de los países más urbanos de la región, y depende del precio del cobre.', ['berlin'], ['e:Copperbelt', 'e:Northern Rhodesia']],
[1964, '', 'Una Zambia, una nación', 'Kenneth Kaunda, maestro, trajo la independencia en 1964 y mezcló a propósito a funcionarios de todos los pueblos.', 'Acogió a los que luchaban contra el apartheid y pagó por ello. También impuso el partido único. Perdió las elecciones de 1991 y se fue.', 'Desde entonces ha cambiado varias veces de presidente votando.', ['descolonizacion', 'apartheid'], ['e:Kenneth Kaunda', 'e:Zambia']]
],
debate: 'Vender las minas en los noventa, ¿fue una salvación o un regalo? En 2020 el país dejó de pagar su deuda, parte de ella con China.' },

{ id: 'malaui', region: SUR, name: 'Malaui', code: 'MWI', at: [34.3, -13.3, 9],
today: 'Vive junto a un lago enorme, casi un mar. La mayoría trabaja la tierra y es cristiana; una de cada siete u ocho personas es musulmana. El chichewa se entiende en casi todo el país. Es muy pobre y no ha tenido guerras civiles.',
sources: ['e:Malawi'],
steps: [
[1859, 'mision', 'Livingstone y los negreros', 'En el siglo XIX, comerciantes yao y árabes llevaban cautivos del lago a Zanzíbar.', 'El misionero Livingstone lo contó, y llegaron presbiterianos escoceses que abrieron escuelas en lenguas del país.', 'Los yao son musulmanes y el norte, muy presbiteriano. La segunda ciudad, Blantyre, lleva el nombre del pueblo de Livingstone.', ['zanzibar'], ['e:David Livingstone', 'e:Yao people (East Africa)', 'e:Blantyre']],
[1915, 'europa', 'La rebelión de Chilembwe', 'John Chilembwe, pastor bautista, había estudiado en Estados Unidos. Vio a su gente trabajar gratis en fincas y morir en una guerra ajena.', 'Se alzó en enero de 1915. Duró unos días y lo mataron.', 'Está en los billetes, y el 15 de enero es fiesta.', ['ww1'], ['e:Chilembwe uprising', 'e:John Chilembwe']],
[1964, 'dictaduras', 'El doctor Banda', 'Hastings Banda volvió tras cuarenta años fuera, médico en Londres, para dirigir la independencia.', 'Se hizo presidente vitalicio. Mandó en cómo vestirse y cortarse el pelo. Una carta de los obispos, en 1992, lo hizo caer.', 'En 2020 los jueces anularon unas elecciones amañadas con tippex, y al repetirlas ganó la oposición. En 2025 volvió al poder Peter Mutharika, también votando.', ['descolonizacion'], ['e:Hastings Banda', 'e:2020 Malawian presidential election', 'e:2025 Malawian general election']]
],
debate: 'Hay nostalgia de Banda porque había orden y maíz. Otros recuerdan a los opositores echados a los cocodrilos, como él mismo presumió.' },

{ id: 'botsuana', region: SUR, name: 'Botsuana', code: 'BWA', at: [24, -22.3, 7],
today: 'Hablan setsuana cerca de ocho de cada diez. Ha tenido elecciones sin interrupción desde 1966. Fue pobrísima y los diamantes la hicieron de renta media, con mucha desigualdad. Cerca de un adulto de cada cinco vive con el VIH.',
sources: ['e:Botswana'],
steps: [
[1885, 'europa', 'Tres reyes van a Londres', 'Cercados por los bóeres y por Cecil Rhodes, los jefes tsuanas pidieron protección británica.', 'En 1895 Khama III y otros dos reyes recorrieron Inglaterra en tren hablando en iglesias, y evitaron que los dieran a la empresa de Rhodes.', 'Como casi no hubo colonos, las instituciones tsuanas aguantaron. En la kgotla, la asamblea del pueblo, aún puede hablar cualquiera.', ['berlin'], ['e:Bechuanaland Protectorate', 'e:Khama III', 'e:Kgotla']],
[1966, '', 'Seretse y Ruth', 'El heredero Seretse Khama se casó en 1948 con una inglesa blanca, y Londres lo desterró por no molestar a Sudáfrica.', 'Volvió, renunció al trono y fue el primer presidente, en 1966, de un país con doce kilómetros de asfalto.', 'El lema nacional es «lluvia», pula, que es también el nombre de la moneda.', ['apartheid', 'descolonizacion'], ['e:Seretse Khama', 'e:Botswana']],
[1967, '', 'Diamantes, pero del Estado', 'Un año después de la independencia se encontró una de las mayores minas del mundo.', 'El Estado se quedó la mitad del negocio y lo gastó en escuelas, clínicas y carreteras.', 'Al bajar el precio de los diamantes, en 2024 el partido que gobernaba desde 1966 perdió, y entregó el poder.', [], ['e:Orapa diamond mine', 'e:Debswana', 'e:2024 Botswana general election']]
],
debate: 'El país modelo expulsó a los san, cazadores del Kalahari, de su tierra ancestral. Los tribunales les dieron la razón en 2006, y no del todo el Gobierno.' },

{ id: 'lesoto', region: SUR, name: 'Lesoto', code: 'LSO', at: [28.2, -29.6, 16],
today: 'Es un reino de montaña rodeado por Sudáfrica. Casi todos son basotos, hablan sesoto y son cristianos. Muchas familias viven del sueldo de alguien al otro lado de la frontera. El rey reina y no gobierna.',
sources: ['e:Lesotho'],
steps: [
[1824, '', 'Moshoeshoe junta a los fugitivos', 'En los años veinte del siglo XIX, las guerras y el hambre pusieron en fuga a pueblos enteros.', 'Moshoeshoe los acogió en una meseta que nadie pudo tomar, prestándoles vacas. Cuentan que perdonó a los caníbales que se comieron a su abuelo.', 'El país entero nace de esa decisión. El rey actual es descendiente suyo.', ['zulu'], ['e:Moshoeshoe I', 'e:Mfecane', 'e:Thaba Bosiu']],
[1868, 'tierra', 'Bajo la manta de la reina', 'Los bóeres le quitaban las mejores tierras. Pidió ser «un piojo en la manta» de la reina Victoria.', 'Se salvó el reino y se perdió la llanura. Los hombres tuvieron que ir a las minas sudafricanas.', 'Por no ser parte de Sudáfrica no sufrió el apartheid en casa. La manta es el traje nacional.', ['apartheid'], ['e:Free State–Basotho Wars', 'e:Basotho blanket', 'e:Basutoland']],
[1986, '', 'El agua, oro blanco', 'Tras un golpe de 1986 se firmó con Sudáfrica un proyecto de presas.', 'El agua de sus montañas va a Johannesburgo, y Lesoto cobra por ella.', 'Ha habido aldeas inundadas y sobornos juzgados en sus tribunales, que condenaron a empresas europeas.', [], ['e:Lesotho Highlands Water Project']]
],
debate: 'Algunos diputados piden que Sudáfrica devuelva el Estado Libre. Otros, al revés, preguntan si no sería más fácil unirse a ella.' },

{ id: 'esuatini', region: SUR, name: 'Esuatini', code: 'SWZ', at: [31.5, -26.5, 18],
today: 'Es la última monarquía absoluta de África. Se llamó Suazilandia hasta 2018. Casi todos son suazis, hablan suati y son cristianos, a menudo en iglesias propias. Tiene la proporción de VIH más alta del mundo.',
sources: ['e:Eswatini'],
steps: [
[1840, '', 'El pueblo de Mswati', 'El clan dlamini subió a las montañas para evitar a los zulúes.', 'El rey Mswati II, que da nombre al país, unió a los clanes con regimientos por edades y matrimonios.', 'El rey gobierna junto a su madre, la «elefanta». Las fiestas del junco y de las primicias reúnen a todo el país.', ['zulu'], ['e:Mswati II', 'e:Umhlanga (ceremony)', 'e:Incwala']],
[1907, 'tierra', 'Dos tercios para otros', 'Los reyes firmaron concesiones a mineros y granjeros que no podían leer.', 'En 1907 los británicos dejaron a los suazis solo un tercio de la tierra. La reina Labotsibeni mandó a los hombres a las minas para recomprarla.', 'Hoy buena parte de la tierra la tiene el rey en nombre de la nación, y el campesino la usa sin ser dueño.', [], ['e:Labotsibeni Mdluli', 'e:Eswatini']],
[1973, 'dictaduras', 'El rey deroga la constitución', 'Sobhuza II, que reinó 82 años, prohibió los partidos en 1973 por «extranjeros».', 'Su hijo Mswati III heredó el sistema. En 2021 las protestas acabaron con decenas de muertos.', 'El abogado opositor Thulani Maseko fue asesinado en 2023. Los partidos siguen sin poder presentarse.', [], ['e:Sobhuza II', 'e:Mswati III', 'e:2021–2023 Eswatini protests']]
],
debate: 'Muchos quieren al rey como símbolo y no como gobierno. Otros creen que sin él se perdería lo que los hace un pueblo.' }
);
})(window.PAISES);
