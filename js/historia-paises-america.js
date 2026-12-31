/* Countries of the Americas. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var NORTE = 'Norteamérica, Centroamérica y Caribe', SUR = 'Sudamérica';
Object.assign(P.changes, {
conquista: ['🛶', 'El choque de 1492', 'En siglo y medio la población indígena de la América española cayó cerca de un 80 %, sobre todo por enfermedades nuevas, y también por la guerra y el trabajo forzado. Sobre esa ruina se levantó una sociedad ordenada por el origen de cada uno, con el español o el portugués en lo alto.', ['e:Spanish colonization of the Americas']],
mestizaje: ['🧬', 'Mezclarse en desigualdad', 'Indígenas, europeos y africanos tuvieron hijos, comidas, músicas y santos en común. Los Estados presumieron luego de ser mestizos, a menudo para no hablar de racismo. El tono de piel sigue teniendo que ver con el dinero y el poder.', ['e:Spanish colonization of the Americas', 'e:Slavery in Brazil']],
inmigracion: ['🚢', 'Países hechos por inmigrantes', 'Entre 1850 y 1930 decenas de millones de europeos, y también asiáticos, cruzaron el mar. Algunos gobiernos los buscaron para llenar tierras quitadas a los indígenas y para «blanquear» el país. Cambiaron la lengua de la calle, la comida y la política.', ['e:Argentina', 'e:United States']],
dictaduras: ['🪖', 'Golpes y desaparecidos', 'En la Guerra Fría, muchos ejércitos latinoamericanos tomaron el poder para frenar a la izquierda, con apoyo o permiso de Estados Unidos. Torturaron e hicieron desaparecer a miles de personas. La memoria y los juicios aún dividen a esos países.', ['e:Operation Condor']]
});
P.list.push(
{ id: 'mexico', region: NORTE, name: 'México', code: 'MEX', polity: 'Mexico', at: [-102, 23.8, 2.8],
today: 'Es el país con más hablantes de español. Reconoce además 68 lenguas indígenas. El 78 % es católico, en un Estado estrictamente laico. En 2024 eligió a su primera presidenta. La violencia del narcotráfico ha dejado cientos de miles de muertos.',
sources: ['e:Mexico'],
steps: [
[1521, 'conquista', 'Tenochtitlan cae', 'Los mexicas cobraban tributo a muchos pueblos. Cortés se alió con sus enemigos, como los tlaxcaltecas, y la viruela hizo el resto.', 'La población se hundió. Los españoles gobernaron sobre pueblos que conservaron tierras y autoridades propias.', 'Ciudad de México está sobre la capital mexica. El maíz, el chile y muchas palabras vienen de aquel mundo.', ['cortes', 'tenochtitlan'], ['e:Spanish conquest of the Aztec Empire', 'e:Spanish colonization of the Americas']],
[1531, 'mestizaje', 'Una Virgen morena', 'Los frailes destruyeron templos y aprendieron náhuatl para predicar.', 'La tradición cuenta que la Virgen se apareció a un indígena donde antes se veneraba a una diosa. La fe se hizo mestiza.', 'Guadalupe es símbolo nacional incluso para muchos no creyentes. El Día de Muertos une también las dos herencias.', ['guadalupe'], ['e:Our Lady of Guadalupe']],
[1848, '', 'Perder medio país', 'Tras la independencia, en 1821, hubo golpes y caos. Estados Unidos quería llegar al Pacífico.', 'La guerra terminó en 1848 con la pérdida de casi la mitad del territorio.', 'La relación con el vecino mezcla dependencia, orgullo y agravio. Millones de mexicanos viven en tierras que fueron de México.', [], ['e:Mexico']],
[1857, 'estado', 'La Iglesia fuera del Estado', 'La Iglesia era la mayor propietaria y prestamista. Los liberales, con Benito Juárez, querían ciudadanos iguales.', 'La Constitución de 1857 separó Iglesia y Estado y obligó a vender sus tierras. También se vendieron tierras comunales de los pueblos.', 'La política es laica en un país muy católico.', [], ['e:Mexico']],
[1910, 'tierra', 'La Revolución', 'Con Porfirio Díaz había trenes y minas, y casi toda la tierra estaba en pocas manos.', 'Murió alrededor de un millón de personas. La Constitución de 1917 prometió tierra, escuela y derechos laborales.', 'El Estado ensalzó al mestizo y pintó la historia en sus muros. Un solo partido, el PRI, gobernó hasta 2000.', ['mexrev'], ['e:Mexican Revolution', 'e:Mexico']],
[2006, '', 'La guerra del narco', 'El mayor mercado de drogas está al lado, y al romperse el poder del PRI se rompieron también viejos pactos.', 'El gobierno sacó el ejército a la calle en 2006. Los grupos se dividieron y la violencia creció.', 'Hay entre 350.000 y 400.000 muertos y más de 100.000 desaparecidos. Son sus madres quienes los buscan.', [], ['e:Mexico']]
],
debate: 'Se discute si el relato del «pueblo mestizo» dio unidad o borró a los indígenas y a los mexicanos de origen africano. También cuánto de la conquista fue obra de españoles y cuánto una guerra entre pueblos indígenas.' },

{ id: 'guatemala', region: NORTE, name: 'Guatemala', code: 'GTM', polity: 'Guatemala', at: [-90.3, 15.7, 9],
today: 'Alrededor del 42 % se reconoce maya y se hablan más de veinte lenguas mayas. El español es la única oficial. Hay tantos evangélicos como católicos, algo único en la región. Más de la mitad de la gente es pobre.',
sources: ['e:Guatemala'],
steps: [
[1524, 'conquista', 'Los mayas no desaparecieron', 'Los españoles entraron en 1524 y se apoyaron en la rivalidad entre quichés y cakchiqueles.', 'Reunieron a la gente en pueblos para cobrar y bautizar. Un quiché escribió el Popol Vuh en letras latinas para salvarlo.', 'Los tejidos, las lenguas y el calendario siguen vivos en el altiplano.', ['popol', 'mayas'], ['e:Popol Vuh', 'e:Guatemala']],
[1871, 'tierra', 'El café y el trabajo forzado', 'Los liberales quisieron progreso y vieron en el café la salida.', 'Se quitó tierra a los pueblos y se obligó a los indígenas a bajar a las fincas, por deudas o por leyes contra «vagos».', 'La propiedad de la tierra sigue muy concentrada, y las familias del café aún pesan.', [], ['e:Guatemala']],
[1954, 'guerrafria', 'Diez años de primavera', 'Desde 1944 hubo democracia. El presidente Árbenz repartió tierras, también de la empresa United Fruit.', 'Estados Unidos vio comunismo y la CIA organizó un golpe en 1954.', 'Muchos concluyeron que no se podía cambiar nada con votos. De ahí salió la guerrilla.', ['guatemala1954'], ['e:Guatemala', 'e:Guatemalan Civil War']],
[1982, 'dictaduras', 'El genocidio', 'El ejército creyó que los pueblos mayas eran el sostén de la guerrilla.', 'Arrasó aldeas enteras. Hubo hasta 200.000 muertos y desaparecidos, y más del 80 % de las víctimas eran mayas.', 'La Iglesia católica fue perseguida por defender a los pobres y creció la evangélica. Muchos emigran a Estados Unidos.', ['guatemala1954'], ['e:Guatemalan Civil War', 'e:Guatemala']]
],
debate: 'Una comisión de la ONU habló de genocidio. El general Ríos Montt fue condenado en 2013 y la sentencia se anuló días después. Parte del país todavía lo niega.' },

{ id: 'cuba', region: NORTE, name: 'Cuba', code: 'CUB', polity: 'Communist Cuba', at: [-79.3, 21.7, 6],
today: 'Es un Estado comunista de partido único. Tiene sanidad y escuela para todos y una economía hundida, con apagones diarios. El 64 % se declara blanco, el 27 % mulato y el 9 % negro. Mucha gente se ha marchado en los últimos años.',
sources: ['e:Cuba'],
steps: [
[1791, 'trata', 'Azúcar y esclavos', 'La revolución de Haití hundió al mayor productor de azúcar, y Cuba ocupó su lugar.', 'Llegaron cientos de miles de africanos. La esclavitud duró hasta 1886.', 'La música y la santería nacen de ahí: dioses yorubas con nombres de santos.', ['haiti', 'trata'], ['e:Cuba', 'e:Haitian Revolution']],
[1898, '', 'De España a Estados Unidos', 'José Martí organizó la guerra de independencia. Estados Unidos entró en ella en 1898.', 'La isla fue independiente en 1902, con Washington autorizado a intervenir. Empresas de fuera compraron tierra y azúcar.', 'La base de Guantánamo viene de entonces. El nacionalismo cubano se definió contra el vecino.', ['marti'], ['e:Cuba']],
[1959, 'partido', 'La Revolución', 'La dictadura de Batista era corrupta y el campo, pobre. Fidel Castro venció en 1959.', 'Enseñó a leer a todo el país, nacionalizó empresas y no permitió oposición. Se alió con la Unión Soviética.', 'Hay más de un millón de cubanos en Florida. El embargo de Estados Unidos sigue vigente.', ['cuba'], ['e:Cuba']],
[1991, '', 'El Periodo Especial', 'La Unión Soviética, que compraba el azúcar y vendía petróleo, desapareció.', 'La economía cayó un 35 %. Hubo hambre y miles de personas se lanzaron al mar.', 'Volvieron el turismo y la diferencia entre quien recibe dólares y quien no. La crisis desde 2024 es la más grave desde entonces.', ['urss'], ['e:Cuba']]
],
debate: '¿De qué tiene la culpa el embargo y de qué, el gobierno? Es la pregunta que separa a los cubanos de dentro y de fuera. También se discute si la Revolución acabó con el racismo o dejó de hablar de él.' },

{ id: 'haiti', region: NORTE, name: 'Haití', code: 'HTI', polity: 'Republic of Haiti', at: [-72.8, 19, 12],
today: 'Todos hablan criollo haitiano y una minoría, francés; los dos son oficiales. Es el país más pobre de América. Desde el asesinato del presidente en 2021 no hay presidente electo, y bandas armadas dominan casi toda la capital.',
sources: ['e:Haiti'],
steps: [
[1697, 'trata', 'La colonia más rica', 'Francia hizo de la mitad oeste de la isla una fábrica de azúcar y café.', 'Había unos diez esclavizados por cada colono. Morían tan pronto que se traían más sin parar.', 'Al venir de muchos pueblos, crearon una lengua, el criollo, y una religión, el vudú.', ['trata'], ['e:Haiti']],
[1804, 'nacion', 'La única revolución de esclavos que venció', 'La Revolución francesa hablaba de derechos del hombre. En 1791 los esclavizados se alzaron.', 'Vencieron a Napoleón y crearon en 1804 el primer Estado sin esclavitud de América. El país quedó destruido.', 'Es un orgullo enorme. Las potencias, con miedo al ejemplo, lo aislaron.', ['haiti', 'revolucion'], ['e:Haitian Revolution', 'e:Haiti']],
[1825, '', 'Pagar por ser libres', 'Francia exigió en 1825, con barcos de guerra, 150 millones de francos por reconocer la independencia.', 'El dinero que debía ir a escuelas y caminos se fue a pagar a los antiguos amos y a los bancos.', 'La deuda se terminó de pagar en 1947. Haití pide su devolución.', ['haitideuda'], ['e:Haiti']],
[1915, 'dictaduras', 'Ocupación y dictadura', 'Estados Unidos ocupó el país de 1915 a 1934 y obligó a trabajar en obras.', 'Dejó un ejército fuerte. Después los Duvalier gobernaron con el terror hasta 1986 y mataron a decenas de miles de personas.', 'Quienes tenían estudios se marcharon, y muchos no volvieron.', [], ['e:Haiti']],
[2010, '', 'Terremoto y bandas', 'El Estado apenas existía cuando el terremoto de 2010 arrasó la capital. Murieron quizá más de 200.000 personas.', 'La ayuda pasó de largo del gobierno. Los políticos usaron bandas armadas, y estas se hicieron más fuertes que ellos.', 'Cientos de miles de personas huyen, y muchas son expulsadas de los países a los que llegan.', [], ['e:Haiti']]
],
debate: 'Unos explican la pobreza por la deuda, las ocupaciones y el racismo; otros, por los malos gobiernos propios. Casi todos los historiadores combinan las dos cosas, con distinto peso.' },

{ id: 'dominicana', region: NORTE, name: 'República Dominicana', code: 'DOM', polity: 'Dominican Republic', at: [-70.4, 18.9, 11],
today: 'El 72 % se define como mezclado, un 19 % como blanco y un 7 % como negro. Vive del turismo, las zonas francas y el dinero de quienes emigraron a Estados Unidos y España. La relación con Haití es el gran tema.',
sources: ['e:Dominican Republic'],
steps: [
[1496, 'conquista', 'La primera ciudad europea', 'Santo Domingo, fundada en 1496, fue la base de la conquista de América.', 'Los taínos casi desaparecieron en pocas décadas. Llegaron africanos esclavizados.', 'Palabras como huracán, hamaca o canoa son taínas.', ['colon'], ['e:Dominican Republic', 'e:Spanish colonization of the Americas']],
[1844, 'nacion', 'Independizarse de Haití', 'Haití unió la isla entre 1822 y 1844 y abolió la esclavitud.', 'Los dominicanos celebran la independencia de Haití, no la de España. La identidad se definió como hispana y católica frente al vecino.', 'Muchos dominicanos evitan decir que tienen origen africano.', ['haiti'], ['e:Dominican Republic']],
[1937, 'dictaduras', 'Trujillo y la matanza', 'Rafael Trujillo gobernó desde 1930 y quiso un país «blanco».', 'En 1937 mandó matar a miles de haitianos en la frontera; las cifras van de 15.000 a 35.000.', 'El rechazo a los haitianos dejó huella en las leyes sobre la nacionalidad.', ['perejil'], ['e:Dominican Republic']],
[1965, '', 'La isla y Nueva York', 'Tras la muerte de Trujillo hubo un golpe, una guerra civil y tropas de Estados Unidos en 1965.', 'Cientos de miles de personas emigraron.', 'Las remesas sostienen a muchas familias, y la bachata y el merengue suenan en medio mundo.', [], ['e:Dominican Republic']]
],
debate: 'Se discute si la unión con Haití fue una ocupación o, para los esclavizados, una liberación. La nacionalidad de los hijos de haitianos enfrenta al país con organismos internacionales.' },

{ id: 'jamaica', region: NORTE, name: 'Jamaica', code: 'JAM', polity: 'Jamaica', at: [-77.3, 18.1, 14],
today: 'Tres cuartas partes son de origen africano. El inglés es oficial, y en la calle se habla patois. El 69 % es cristiano y un 1 %, rastafari, aunque su cultura se conoce en todo el mundo. Hay grandes comunidades en Londres, Nueva York y Toronto.',
sources: ['e:Jamaica'],
steps: [
[1740, 'trata', 'Azúcar y cimarrones', 'Los británicos hicieron de la isla una gran plantación de azúcar.', 'Muchos esclavizados huyeron a las montañas. Los cimarrones lucharon hasta que en 1739 y 1740 firmaron la paz.', 'Sus pueblos conservan tierras propias.', ['trata'], ['e:Jamaica']],
[1838, 'tierra', 'Libres y sin tierra', 'Las revueltas y la presión en Londres acabaron con la esclavitud en 1838.', 'Se pagó a los amos, no a los esclavizados. Muchos compraron un trozo de monte y otros emigraron.', 'La isla pide reparaciones al Reino Unido.', [], ['e:Jamaica']],
[1930, 'mestizaje', 'Rastafari y reggae', 'En los años treinta, los más pobres vieron en la coronación de Haile Selassie, emperador de Etiopía, una señal de la Biblia.', 'Nació una religión que dio orgullo a lo africano, y la policía la persiguió. El reggae la llevó al mundo.', 'Una isla de menos de tres millones de personas tiene una enorme influencia cultural.', ['rasta', 'adua'], ['e:Jamaica', 'e:Rastafari']]
],
debate: 'Se discute si el patois debe ser oficial y enseñarse: para unos es la lengua del país y para otros cierra puertas. También si dejar de tener como jefe de Estado al rey británico.' },

{ id: 'costarica', region: NORTE, name: 'Costa Rica', code: 'CRI', polity: 'Republic of Costa Rica', at: [-84.1, 9.9, 13],
today: 'No tiene ejército desde 1948. Gasta mucho en sanidad y escuela, y vive del turismo y la exportación. El catolicismo es la religión oficial, aunque ya es menos de la mitad de la población.',
sources: ['e:Costa Rica'],
steps: [
[1830, '', 'Café en pequeñas y grandes fincas', 'Era una colonia pobre, sin minas y con pocos indígenas a los que explotar. En el siglo XIX el café la enriqueció.', 'Hubo muchos campesinos propietarios, y también «barones del café» que mandaban.', 'Quedó una idea de país igualitario, en parte cierta y en parte mito.', [], ['e:Costa Rica']],
[1948, 'estado', 'Un país sin ejército', 'Una guerra civil corta estalló en 1948 por unas elecciones anuladas. El vencedor, José Figueres, disolvió el ejército.', 'El dinero de los cuarteles fue a escuelas y hospitales, que ya habían empezado a crecer antes.', 'No ha tenido golpes de Estado desde entonces, al contrario que sus vecinos.', ['costarica1948'], ['e:Costa Rica']]
],
debate: 'La historia oficial habla de campesinos blancos e iguales. Los historiadores recuerdan a los indígenas, a los afrocaribeños de Limón, que no podían moverse libremente por el país, y a los trabajadores nicaragüenses.' },

{ id: 'eeuu', region: NORTE, name: 'Estados Unidos', code: 'USA', polity: 'United States of America', at: [-98, 39.5, 1.7],
today: 'Es la mayor economía del mundo. En 2020 el 62 % se declaraba blanco, el 19 % hispano, el 12 % negro y el 6 % asiático. Un 65 % es cristiano y casi una cuarta parte no tiene religión. La desigualdad de riqueza es muy alta para un país tan rico.',
sources: ['e:United States'],
steps: [
[1620, 'mision', 'Colonias de fe y de negocio', 'Virginia nació en 1607 como empresa. Al norte llegaron puritanos que huían de la Iglesia inglesa.', 'Hubo iglesias muy distintas, y ninguna pudo imponerse a todas.', 'La Constitución prohíbe una religión oficial. A la vez, la fe se nombra en política más que en Europa.', ['lutero', 'eeuu'], ['e:United States']],
[1787, 'trata', 'Libertad con esclavos', 'Los padres de la nación hablaron de igualdad, y muchos tenían esclavos. El sur vivía del tabaco y luego del algodón.', 'La Constitución aceptó la esclavitud para que el sur entrara en la unión.', 'La contradicción acabó en guerra civil. La desigualdad entre blancos y negros empieza aquí.', ['eeuu', 'trata'], ['e:United States']],
[1830, 'expulsiones', 'Hacia el oeste', 'Los colonos querían tierra y creían tener derecho divino a ella.', 'La ley de 1830 expulsó a pueblos enteros al otro lado del Misisipi. Miles de cheroquis murieron por el camino.', 'Los pueblos indígenas son poco más del 1 % y tienen reservas con gobierno propio, a menudo muy pobres.', ['lagrimas', 'iroquesa'], ['e:United States']],
[1865, 'nacion', 'Guerra civil y segregación', 'Once estados se separaron para mantener la esclavitud y perdieron.', 'Los liberados votaron durante unos años. Después el sur impuso leyes para separarlos y no dejarles votar, y millones se fueron al norte.', 'El movimiento de los años sesenta acabó con esas leyes. El reparto de barrios, riqueza y cárceles muestra todavía aquel pasado.', ['civil', 'king'], ['e:United States', 'e:Civil rights movement']],
[1900, 'inmigracion', 'Más de veinte millones de europeos', 'Faltaban brazos en las fábricas y sobraba hambre en Irlanda, Italia o el Imperio ruso.', 'Entre 1865 y 1917 llegaron unos 24 millones de europeos. A los chinos se les prohibió entrar en 1882.', 'Casi todos tienen un relato familiar de llegada. En cada época se ha dicho de los últimos que no se integrarían.', [], ['e:United States']],
[1945, 'guerrafria', 'La potencia mundial', 'Salió de la Segunda Guerra Mundial con su industria intacta y la bomba atómica.', 'Llenó el mundo de bases, películas y empresas, y se enfrentó a la Unión Soviética.', 'El inglés es la lengua común del planeta en gran parte por ello. Qué papel debe tener fuera divide a sus ciudadanos.', ['ww2', 'guerrafria', 'luna'], ['e:United States']]
],
debate: 'El país discute su propio relato: si empieza en 1776, con la libertad, o en 1619, con los primeros esclavizados de Virginia. Qué se enseña en la escuela y qué estatuas quedan en pie son peleas políticas.' },

{ id: 'canada', region: NORTE, name: 'Canadá', code: 'CAN', polity: 'Canada', at: [-96, 57, 1.5],
today: 'El inglés y el francés son oficiales: el 54 % tiene uno como lengua materna y el 19 %, el otro. Casi una de cada cuatro personas nació fuera. Un tercio no tiene religión.',
sources: ['e:Canada'],
steps: [
[1774, 'lenguas', 'Conservar Quebec', 'Gran Bretaña ganó la colonia francesa en 1763. Con problemas en las colonias del sur, no quería otra revuelta.', 'En 1774 permitió el francés, el catolicismo y las leyes civiles francesas.', 'Por eso hay una sociedad de lengua francesa en Norteamérica.', [], ['e:Canada']],
[1883, 'expulsiones', 'Los internados indígenas', 'El nuevo país quería las praderas y pensaba que los indígenas debían desaparecer como pueblos.', 'Unos 150.000 niños fueron separados de sus familias y llevados a internados de las iglesias, donde se castigaba hablar su lengua. Miles murieron.', 'El último cerró en los años noventa. El Estado pidió perdón, y muchas lenguas están a punto de perderse.', ['internados'], ['e:Canadian Indian residential school system', 'e:Canada']],
[1960, 'estado', 'La Revolución Tranquila', 'En Quebec, la Iglesia llevaba escuelas y hospitales, y los empresarios hablaban inglés.', 'En los años sesenta el gobierno provincial se hizo cargo de todo. Las iglesias se vaciaron en una generación y la lengua sustituyó a la fe como identidad.', 'El francés es la única lengua oficial de Quebec. En 1995 la independencia perdió por apenas un punto.', ['tranquila'], ['e:Quiet Revolution', 'e:Canada']],
[1971, 'inmigracion', 'El multiculturalismo', 'Hasta los años sesenta se prefería a los europeos. Hacían falta trabajadores, y la discusión entre ingleses y franceses dejaba fuera a los demás.', 'En 1971 el Estado declaró que no había una cultura oficial. Después eligió a los inmigrantes por estudios.', 'India, China y Filipinas son los principales orígenes. El precio de la vivienda ha enfriado el entusiasmo.', [], ['e:Canada']]
],
debate: 'Una comisión llamó «genocidio cultural» a los internados y el Parlamento habló después de genocidio. Quebec ve el multiculturalismo con recelo, porque lo coloca como una minoría más.' },

{ id: 'colombia', region: SUR, name: 'Colombia', code: 'COL', polity: 'Republic of Colombia', at: [-73.3, 4, 3.6],
today: 'La mayoría se considera mestiza o blanca; hay una importante población negra, sobre todo en las costas, y más de sesenta lenguas indígenas. Firmó la paz con las FARC en 2016, aunque otros grupos siguen armados.',
sources: ['e:Colombia'],
steps: [
[1600, 'mestizaje', 'Un país de regiones', 'Tres cordilleras separan los valles. Los españoles buscaron oro con indígenas y con africanos llegados por Cartagena.', 'Cada región creció por su lado: andina y mestiza, caribeña y mulata, negra en el Pacífico.', 'El acento, la comida y el poder cambian mucho de un sitio a otro. El Pacífico es de lo más pobre.', ['trata'], ['e:Colombia']],
[1899, '', 'Liberales y conservadores', 'Los dos partidos nacieron hacia 1848 y se disputaban la Iglesia, el centralismo y los cargos.', 'Hubo guerras civiles; la de los Mil Días dejó más de 100.000 muertos.', 'La gente heredaba el partido como la religión. García Márquez lo convirtió en novela.', ['marquez'], ['e:Colombia', 'e:One Hundred Years of Solitude']],
[1948, 'tierra', 'La Violencia', 'El asesinato del líder popular Gaitán, en 1948, encendió Bogotá.', 'Los campesinos de un partido mataron a los del otro. Hubo al menos 180.000 muertos y muchas tierras cambiaron de dueño.', 'De los campesinos armados de entonces salieron las FARC.', ['gaitan'], ['e:Colombia']],
[1985, '', 'Guerrilla, paramilitares y coca', 'Había mucha tierra sin ley y el mundo pagaba la cocaína.', 'Guerrillas, paramilitares, narcos y soldados se disputaron los pueblos. Casi cinco millones de personas habían huido de su casa en 2012.', 'Las ciudades crecieron con desplazados. La Constitución de 1991 reconoció a pueblos indígenas y negros.', [], ['e:Colombia']],
[2016, 'nacion', 'La paz difícil', 'Ni el ejército ni las FARC podían ganar.', 'El acuerdo se rechazó por muy poco en un referéndum, se corrigió y se firmó en 2016.', 'Un tribunal especial cambia verdad por penas menores. Cientos de líderes locales han sido asesinados después.', [], ['e:Colombia']]
],
debate: 'Se discute qué fue primero, la pobreza del campo o el narcotráfico, y si el acuerdo de 2016 fue justo con las víctimas. El país votó partido casi por la mitad.' },

{ id: 'venezuela', region: SUR, name: 'Venezuela', code: 'VEN', polity: 'Republic of Venezuela', at: [-66, 7.5, 4.5],
today: 'Tiene las mayores reservas de petróleo conocidas y una población empobrecida. Casi ocho millones de personas se han marchado. En 2026 fuerzas de Estados Unidos capturaron al presidente Maduro, y Delcy Rodríguez gobierna como presidenta interina.',
sources: ['e:Venezuela'],
steps: [
[1811, 'nacion', 'Bolívar', 'Los criollos ricos del cacao querían comerciar sin permiso de Madrid.', 'La guerra fue larguísima y muy cruel. Bolívar prometió la libertad a esclavos que lucharan con él y soñó con una sola república.', 'Todos los políticos se dicen herederos suyos. Está en la moneda y en el nombre del país.', ['bolivar'], ['e:Venezuela']],
[1922, 'petroleo', 'El petróleo', 'Mandaban caudillos en un país rural. El petróleo del lago de Maracaibo lo cambió todo.', 'La gente se fue a la ciudad y el Estado repartió dinero. Se dejó de producir comida.', 'La economía sube y se hunde con el precio del barril.', [], ['e:Venezuela']],
[1998, 'estado', 'Chávez', 'Los precios cayeron en los ochenta, creció la pobreza y los partidos olían a corrupción.', 'Hugo Chávez ganó en 1998. Con el petróleo caro pagó médicos y comida en los barrios y fue controlando jueces, prensa y empresas.', 'Dejó una sociedad partida entre quienes se sintieron vistos por primera vez y quienes lo perdieron todo.', [], ['e:Venezuela']],
[2014, 'expulsiones', 'El gran éxodo', 'Con Maduro bajó el petróleo, los precios se dispararon y se persiguió a la oposición. Las sanciones agravaron la caída.', 'Faltaron comida y medicinas. Las elecciones de 2024 fueron muy discutidas.', 'Más de siete millones de personas viven fuera, sobre todo en Colombia, Perú y Chile. Es uno de los mayores éxodos del mundo sin guerra.', [], ['e:Venezuela']]
],
debate: 'Se discute cuánto se debe la crisis al gobierno y cuánto a las sanciones; la caída empezó antes de las más duras. La captura de Maduro en 2026 abrió otra discusión: liberación para unos, violación de la soberanía para otros.' },

{ id: 'ecuador', region: SUR, name: 'Ecuador', code: 'ECU', polity: 'Republic of Ecuador', at: [-78.6, -1.5, 7],
today: 'Más de tres cuartas partes se dicen mestizas y casi un 8 %, indígenas. El español es la lengua común, y el kichwa se habla en la sierra. Usa el dólar desde 2000. Vive una ola de violencia de bandas ligadas a la droga.',
sources: ['e:Ecuador'],
steps: [
[[1600, 'Siglos XVI a XX'], 'tierra', 'La hacienda en la sierra', 'Los españoles recibieron tierras y también a la gente que las trabajaba.', 'Durante siglos, familias indígenas trabajaron en haciendas a cambio de una parcela, atadas por deudas.', 'La costa, con cacao, plátano y puerto, creció aparte. Quito y Guayaquil siguen siendo rivales.', ['pizarro'], ['e:Ecuador', 'e:Spanish colonization of the Americas']],
[1972, 'petroleo', 'El petróleo de la selva', 'Un oleoducto permitió exportar desde 1972.', 'Se pagaron carreteras y escuelas. En la Amazonia quedaron ríos contaminados.', 'Los pueblos de la selva defienden sus tierras en los tribunales y en las urnas.', [], ['e:Ecuador']],
[2008, 'nacion', 'Los derechos de la naturaleza', 'El movimiento indígena se hizo fuerte desde los años noventa y ayudó a derribar gobiernos.', 'La Constitución de 2008 se definió como plurinacional y fue la primera en dar derechos a la naturaleza.', 'Las palabras van por delante de los hechos, pero ya han ganado algunos juicios.', [], ['e:Ecuador']],
[2021, '', 'La violencia repentina', 'Entre Colombia y Perú, con puertos y dólares, el país era ideal para el tráfico de cocaína.', 'Las bandas tomaron cárceles. En 2024 el gobierno declaró un conflicto armado interno.', 'Un país antes tranquilo tiene hoy muchos homicidios y nueva emigración.', [], ['e:Ecuador']]
],
debate: 'Las cifras de población indígena se discuten: el censo da un 7,7 % y las organizaciones calculan bastante más, porque muchos evitan decirlo.' },

{ id: 'peru', region: SUR, name: 'Perú', code: 'PER', polity: 'Republic of Peru', at: [-75, -9.3, 3.6],
today: 'El 62 % se identifica como mestizo, un 17 % como quechua y un 2 % como aimara. El español manda en todo, y el quechua es oficial allí donde se habla. El 76 % es católico. Ha tenido muchos presidentes en pocos años.',
sources: ['e:Peru'],
steps: [
[1438, 'lenguas', 'El Imperio inca', 'Desde Cuzco, los incas unieron los Andes en menos de un siglo.', 'Usaron el quechua para administrar, trasladaron pueblos y pidieron trabajo en lugar de moneda.', 'Los caminos, las terrazas y el trabajo comunal siguen en uso en la sierra.', ['pachacuti'], ['e:Peru', 'e:Pachacuti']],
[1572, 'conquista', 'Costa española, sierra india', 'Pizarro aprovechó una guerra entre dos hermanos incas. La última resistencia cayó en 1572.', 'El virrey Toledo reunió a la gente en pueblos y la obligó a turnos de trabajo en las minas, la mita. Los españoles se instalaron en Lima, junto al mar.', 'La distancia entre Lima y los Andes es la gran línea que divide al país.', ['pizarro', 'potosi'], ['e:Peru', 'e:Spanish conquest of the Inca Empire']],
[1780, 'nacion', 'Túpac Amaru II', 'Subieron los impuestos y los abusos. Un noble de origen inca se rebeló en 1780.', 'La represión fue atroz: se prohibieron la ropa y los títulos incas. Los criollos cogieron miedo a los indígenas.', 'La independencia de 1821 la hicieron otros y cambió poco para la sierra.', ['tupacamaru'], ['e:Túpac Amaru II', 'e:Peru']],
[1969, 'tierra', 'Adiós a la hacienda', 'En la sierra, los campesinos trabajaban aún casi como siervos.', 'Un gobierno militar de izquierda repartió la tierra desde 1969 a unas 325.000 familias y dio al quechua rango oficial.', 'Acabó con los señores, pero no con la pobreza. Millones de personas se fueron a los cerros de Lima.', [], ['e:Peru']],
[1980, '', 'Sendero Luminoso', 'En Ayacucho, región pobre, un profesor maoísta formó un grupo fanático.', 'Entre los ataques de Sendero y la respuesta del ejército murieron unas 69.000 personas, según la comisión de la verdad. Tres de cada cuatro hablaban quechua u otra lengua indígena.', 'La capital tardó años en enterarse, y eso dolió tanto como la guerra. Llamar «terrorista» al rival es costumbre política.', ['sendero', 'mao'], ['e:Internal conflict in Peru', 'e:Peru']]
],
debate: 'Se discute la cifra de muertos y quién causó más. También divide al país Alberto Fujimori: para unos venció al terrorismo y a la inflación, para otros fue un dictador condenado por matanzas.' },

{ id: 'bolivia', region: SUR, name: 'Bolivia', code: 'BOL', polity: 'Bolivia', at: [-64.7, -16.7, 4.6],
today: 'Se llama Estado Plurinacional y reconoce el español y 36 lenguas indígenas. En 2024 cerca del 38 % se declaró indígena, sobre todo quechua y aimara. Desde noviembre de 2025 lo preside Rodrigo Paz, tras casi veinte años de gobiernos de izquierda.',
sources: ['e:Bolivia'],
steps: [
[1545, 'conquista', 'La plata de Potosí', 'En 1545 se halló una montaña de plata a más de 4.000 metros.', 'Cada año la mita llevaba allí a unos 13.000 hombres, y muchos no volvían. La ciudad fue una de las mayores del mundo.', 'La plata movió la economía de Europa y Asia. Potosí es hoy una región pobre.', ['potosi'], ['e:Potosí', 'e:Bolivia']],
[1884, '', 'Perder el mar', 'Chile, Perú y Bolivia se disputaban el salitre del desierto.', 'Bolivia perdió su costa en la guerra que empezó en 1879.', 'Tiene marina sin mar y un Día del Mar. La salida al océano une a todos los partidos.', ['salitre'], ['e:Bolivia', 'e:Chile']],
[1952, 'tierra', 'La revolución de los mineros', 'Tres familias tenían el estaño, y los indígenas no votaban.', 'En 1952 mineros y campesinos vencieron al ejército. Hubo voto para todos y reparto de tierras.', 'Los sindicatos campesinos y mineros pueden parar el país.', [], ['e:Bolivia']],
[2006, 'nacion', 'Un presidente aimara', 'Las privatizaciones y la lucha contra la coca encendieron protestas. Evo Morales, dirigente cocalero, ganó en 2005.', 'Se renegoció el gas y bajó la pobreza. La Constitución de 2009 reconoció a 36 naciones.', 'Ir con pollera a un ministerio dejó de ser raro. Morales quiso seguir más de lo permitido y salió en 2019 entre acusaciones de fraude y de golpe.', [], ['e:Bolivia']]
],
debate: '¿Lo de 2019 fue un golpe o el final de un fraude? El país no se pone de acuerdo. Otra línea de tensión separa el altiplano indígena de las tierras bajas de Santa Cruz.' },

{ id: 'paraguay', region: SUR, name: 'Paraguay', code: 'PRY', polity: 'Paraguay', at: [-58.4, -23.4, 6],
today: 'Más del 90 % habla guaraní además de español, algo único en América: lo usan también quienes no se consideran indígenas. El 87 % es católico. El 2,6 % de los propietarios tiene más del 80 % de la tierra cultivable.',
sources: ['e:Paraguay'],
steps: [
[1609, 'lenguas', 'Las misiones y el guaraní', 'Había pocos españoles y se casaron con guaraníes. Los jesuitas reunieron a los indígenas en pueblos para convertirlos y protegerlos de los cazadores de esclavos.', 'Se predicó, se cantó y se imprimió en guaraní. La lengua de las madres fue la de todos.', 'El guaraní es oficial y sirve para bromear y para enfadarse.', ['misiones'], ['e:Paraguay']],
[1814, 'nacion', 'El país cerrado de Francia', 'El doctor Francia temía que Buenos Aires absorbiera el país.', 'Lo aisló de 1814 a 1840, redujo el poder de la Iglesia y de los ricos y no toleró oposición.', 'Quedó una fuerte identidad propia y poca costumbre de discutir al poder.', [], ['e:Paraguay']],
[1870, '', 'La guerra que mató a medio país', 'Paraguay se enfrentó en 1864 a Brasil, Argentina y Uruguay a la vez.', 'Murió al menos la mitad de la población, quizá más, y casi todos los hombres adultos. En 1871 había casi cuatro mujeres por cada hombre.', 'Las mujeres levantaron el país. La tierra pública se vendió después a grandes empresas.', ['guerraparaguay'], ['e:Paraguayan War', 'e:Paraguay']],
[1954, 'dictaduras', 'Stroessner', 'Tras décadas de golpes, el general Alfredo Stroessner tomó el poder en 1954 con el partido Colorado.', 'Gobernó 35 años con miedo y favores, y regaló millones de hectáreas a sus amigos.', 'El partido Colorado sigue mandando casi siempre. Aquellas tierras dan hoy soja y conflictos.', ['condor'], ['e:Paraguay', 'e:Operation Condor']]
],
debate: 'El número de muertos de la guerra se discute, porque los censos no eran fiables. También si las misiones jesuitas protegieron a los guaraníes o los encerraron.' },

{ id: 'chile', region: SUR, name: 'Chile', code: 'CHL', polity: 'Republic of Chile', at: [-71, -35.5, 2.3],
today: 'Es uno de los países más ricos de la región, con mucha desigualdad. Los mapuches son el mayor pueblo indígena. El 54 % es católico y una cuarta parte no tiene religión. En 2022 y 2023 rechazó dos proyectos de nueva Constitución.',
sources: ['e:Chile'],
steps: [
[1598, 'conquista', 'La frontera mapuche', 'Los mapuches frenaron a los incas y después a los españoles, y aprendieron a usar el caballo.', 'España acabó aceptando una frontera en el sur durante más de dos siglos.', 'Un español escribió sobre ellos un poema épico, La Araucana, que los chilenos leen en la escuela.', ['araucana'], ['e:Chile']],
[1883, 'expulsiones', 'Salitre al norte, tierra al sur', 'El Estado quería crecer. Venció a Perú y Bolivia por el desierto del salitre y ocupó el sur mapuche.', 'El salitre dio riqueza a unos pocos y nacieron los sindicatos. Los mapuches quedaron en reservas pequeñas y llegaron colonos alemanes y suizos.', 'El conflicto por la tierra en la Araucanía sigue abierto.', ['salitre'], ['e:Chile']],
[1973, 'dictaduras', 'Allende y Pinochet', 'Salvador Allende quiso llegar al socialismo con votos. El país se partió y Estados Unidos ayudó a desestabilizarlo.', 'El 11 de septiembre de 1973 el ejército dio un golpe. Hubo miles de muertos y desaparecidos y decenas de miles de torturados.', 'Unos lo recuerdan por la economía y otros, por los muertos.', ['golpechile', 'condor', 'neruda'], ['e:Chile', 'e:Operation Condor']],
[1981, '', 'Un país de mercado', 'Los economistas de Pinochet quisieron que la empresa privada lo hiciera casi todo.', 'Pensiones, sanidad y universidad pasaron en gran parte a manos privadas. La democracia, desde 1990, lo cambió poco a poco.', 'Bajó mucho la pobreza y creció el endeudamiento de las familias. En 2019 una subida del metro sacó a millones a la calle.', [], ['e:Chile']]
],
debate: 'Se discute si el crecimiento vino gracias a la dictadura o sobre todo con la democracia. Cincuenta años después, el país todavía no comparte un relato sobre 1973.' },

{ id: 'argentina', region: SUR, name: 'Argentina', code: 'ARG', polity: 'Argentine Republic', at: [-64.5, -36.5, 2.6],
today: 'La mayoría desciende de europeos, sobre todo italianos y españoles. Tiene gran vida cultural y crisis económicas repetidas. Javier Milei gobierna desde diciembre de 2023 con fuertes recortes.',
sources: ['e:Argentina'],
steps: [
[1810, 'nacion', 'Buenos Aires contra las provincias', 'El puerto vivía del comercio y el interior, de sus talleres y su ganado.', 'Tras 1810 hubo décadas de guerra entre quienes querían un centro fuerte y los caudillos de provincias.', 'Un tercio de la gente vive en el área de Buenos Aires, y las provincias se quejan de ello.', ['bolivar'], ['e:Argentina']],
[1879, 'expulsiones', 'La «Conquista del Desierto»', 'La Pampa y la Patagonia no estaban vacías: vivían allí pueblos indígenas.', 'El ejército los mató, los expulsó o los repartió como criados. La tierra pasó a pocas familias que habían pagado la campaña.', 'De ahí viene el poder de los grandes ganaderos. Hoy varias comunidades reclaman tierras.', ['desierto'], ['e:Argentina']],
[1900, 'inmigracion', 'Llegan los barcos', 'La Constitución animaba a la inmigración europea para poblar el país.', 'Italianos, españoles, judíos, sirios y muchos más multiplicaron la población por cinco. Trajeron sindicatos, pizza y palabras italianas, y en el puerto nació el tango.', 'Se dice que los argentinos «bajaron de los barcos», lo que esconde a indígenas y afroargentinos.', ['tango'], ['e:Argentina']],
[1946, 'estado', 'Perón y Evita', 'Los obreros no se sentían representados. Juan Perón les dio derechos desde el gobierno.', 'Hubo vacaciones pagadas, voto femenino y mucho gasto. También persecución a los opositores.', 'Ser peronista o antiperonista es casi una identidad, y hay peronistas de izquierda y de derecha.', [], ['e:Argentina']],
[1976, 'dictaduras', 'Los desaparecidos', 'Entre guerrillas y crisis, el ejército tomó el poder en 1976.', 'Secuestró, torturó e hizo desaparecer a entre 15.000 y 30.000 personas, y robó a sus bebés. Cayó tras perder la guerra de las Malvinas en 1982.', 'Las Madres de Plaza de Mayo son un símbolo mundial. A diferencia de sus vecinos, juzgó a los jefes militares.', ['madres', 'condor'], ['e:Argentina', 'e:Mothers of the Plaza de Mayo']],
[2001, '', 'La crisis que vuelve', 'El país se endeudó y ató su moneda al dólar.', 'En diciembre de 2001 se bloquearon los ahorros, hubo muertos en las protestas y cayó el presidente.', 'Los argentinos ahorran en dólares y desconfían de los bancos y de los políticos.', [], ['e:Argentina']]
],
debate: '¿Por qué un país tan rico hacia 1910 se quedó atrás? Unos culpan al peronismo, otros a los terratenientes, a los militares o a la deuda. También se discute la cifra de desaparecidos, que las organizaciones fijan en 30.000.' },

{ id: 'uruguay', region: SUR, name: 'Uruguay', code: 'URY', polity: 'Oriental Republic of Uruguay', at: [-56, -32.8, 9],
today: 'Es de los países más laicos y estables de América: cerca del 47 % no se identifica con ninguna religión. El 86 % se declara blanco. Fue el primero en legalizar del todo la marihuana, en 2013.',
sources: ['e:Uruguay'],
steps: [
[1831, 'expulsiones', 'Un país sin indígenas', 'Nació en 1828 como Estado intermedio entre Argentina y Brasil. Los charrúas eran pocos y estorbaban a los ganaderos.', 'El primer gobierno los atacó a traición en 1831 y casi acabó con ellos.', 'Durante mucho tiempo se presumió de ser un país europeo. Hoy hay quien recupera ese origen.', [], ['e:Uruguay']],
[1903, 'estado', 'Batlle y el Estado protector', 'Había muchos inmigrantes, buena carne que vender y una Iglesia débil.', 'El presidente Batlle amplió derechos laborales y el papel del Estado. La Constitución de 1918 separó la Iglesia. La Navidad se llama oficialmente Día de la Familia.', 'Queda la confianza en el Estado y en las leyes, rara en la región.', [], ['e:Uruguay']],
[1973, 'dictaduras', 'También hubo dictadura', 'La economía se paró en los sesenta y surgió la guerrilla tupamara.', 'Entre 1973 y 1985 fue uno de los países con más presos políticos por habitante.', 'Un antiguo guerrillero preso, José Mujica, fue presidente en 2010.', ['condor'], ['e:Uruguay', 'e:Operation Condor']]
],
debate: 'Dos votaciones mantuvieron la ley que impedía juzgar a los militares. Se discute si fue prudencia o injusticia.' },

{ id: 'brasil', region: SUR, name: 'Brasil', code: 'BRA', polity: 'Federated Republic of Brazil', at: [-52.5, -11.5, 1.9],
today: 'Es el único país de América de lengua portuguesa. El 45 % se declara pardo, el 43,5 % blanco y el 10 % negro. El 57 % es católico y el 27 %, protestante, casi siempre evangélico. Es una democracia muy desigual.',
sources: ['e:Brazil'],
steps: [
[1550, 'trata', 'El mayor destino de la trata', 'Portugal quería azúcar, y los indígenas morían o huían.', 'Llegaron unos cinco millones de africanos, más que a ningún otro país. Algunos escaparon y crearon pueblos libres, los quilombos.', 'Fuera de África hay pocos países con tanta población de origen africano. El candomblé, la samba y la capoeira vienen de ahí.', ['trata', 'palmares', 'nzinga'], ['e:Slavery in Brazil', 'e:Brazil']],
[1822, 'nacion', 'Un imperio en América', 'La corte portuguesa huyó de Napoleón a Río en 1808. El príncipe Pedro se quedó y declaró la independencia en 1822.', 'No hubo gran guerra ni se rompió el territorio. Los dueños de esclavos siguieron igual.', 'Explica que sea un solo país enorme y no muchos, como la América española.', ['napoleon'], ['e:Brazil']],
[1888, 'mestizaje', 'La última abolición', 'Fue el último país de América en abolir la esclavitud, en 1888. Un año después cayó el imperio.', 'Los liberados no recibieron tierra ni escuela. El Estado prefirió pagar el viaje a italianos, alemanes y japoneses.', 'Se habló de «democracia racial». Desde 2012 hay plazas reservadas en la universidad porque los datos dicen otra cosa.', ['abolicion'], ['e:Slavery in Brazil', 'e:Brazil']],
[1930, 'estado', 'Vargas y la nación', 'Mandaban los dueños del café. La crisis de 1929 hundió los precios.', 'Getúlio Vargas creó leyes laborales, industria y dictadura. Convirtió la samba y el fútbol en símbolos de todos.', 'Buena parte de los derechos de los trabajadores viene de aquella época.', [], ['e:Brazil']],
[1964, 'dictaduras', 'La dictadura', 'El ejército dio un golpe en 1964 por miedo al comunismo y a las reformas.', 'Hubo crecimiento, censura y tortura. Se abrieron carreteras en la Amazonia y millones de campesinos acabaron en favelas.', 'Una ley de amnistía impidió los juicios. Hay quien añora aquel tiempo.', ['condor'], ['e:Brazil', 'e:Operation Condor']],
[2000, 'mision', 'El país evangélico', 'La Iglesia católica llegaba mal a las periferias, y las iglesias pentecostales abrieron un local en cada calle.', 'Ofrecen ayuda, disciplina y ascenso. Tienen cadenas de televisión y muchos diputados.', 'El catolicismo ha perdido terreno muy deprisa, y la religión decide elecciones.', [], ['e:Brazil']]
],
debate: 'La «democracia racial» se discute desde hace décadas: hubo mezcla sin leyes de segregación, y también un racismo que se nota en salarios y muertes por la policía. El papel de los militares sigue siendo tema sensible.' }
);
})(window.PAISES);
