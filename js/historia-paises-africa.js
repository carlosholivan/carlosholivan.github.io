/* Countries of Africa south of the Sahara. Same format as js/historia-paises.js. */
(function (P) {
'use strict';
var ESTE = 'África oriental', OESTE = 'África occidental', SUR = 'África central y austral';
Object.assign(P.changes, {
trata: ['⛓️', 'La trata de personas', 'Unos 12,75 millones de africanos fueron embarcados hacia América, y otros muchos cruzaron el Sahara o el Índico. Hubo reinos que se enriquecieron vendiendo cautivos y pueblos que vivieron huyendo. A los dos lados del océano dejó sociedades marcadas por el color de la piel.', ['e:Atlantic slave trade']],
reparto: ['🗺️', 'Fronteras y etiquetas de la colonia', 'Hacia 1900 casi toda África había quedado repartida entre potencias europeas. Se juntaron pueblos sin historia común, se partieron otros y se anotó a la gente en grupos fijos para gobernarla mejor. Los Estados independientes heredaron esos límites.', ['e:Berlin Conference', 'e:Decolonisation of Africa']],
tierra: ['🌾', 'Quién se quedó con la tierra', 'Donde hubo colonos europeos, la ley les reservó las mejores tierras, y la población local tuvo que trabajar para ellos. La independencia cambió la bandera, pero no siempre los dueños. La desigualdad de hoy empieza muchas veces ahí.', ['e:South Africa', 'e:Kenya', 'e:Namibia']]
});
P.list.push(
{ id: 'etiopia', region: ESTE, name: 'Etiopía', code: 'ETH', polity: 'Ethiopia', at: [39.8, 9.2, 4],
today: 'Es un Estado federal con cinco lenguas oficiales y unos ochenta pueblos; los mayores son el oromo y el amhara. Dos tercios son cristianos, sobre todo ortodoxos, y casi un tercio, musulmanes. Usa su propia escritura.',
sources: ['e:Ethiopia'],
steps: [
[330, 'cristianismo', 'Aksum, un reino cristiano', 'Aksum comerciaba por el mar Rojo con Egipto y Roma. Su rey Ezana se bautizó hacia 330.', 'La Iglesia tradujo la Biblia al ge’ez y dio unidad a las tierras altas. Con el islam alrededor, siguió un camino propio.', 'La Iglesia ortodoxa etíope marca fiestas y ayunos. El ge’ez se usa en misa, como el latín en otro tiempo.', ['aksum'], ['e:Ethiopia', 'e:Christianity in Africa']],
[1270, 'estado', 'Los reyes de la casa de Salomón', 'Una nueva dinastía tomó el poder en 1270 y dijo venir del rey Salomón y la reina de Saba.', 'El relato hizo sagrado al emperador. La nobleza y la Iglesia vivían del trabajo de los campesinos.', 'La monarquía duró hasta 1974. Parte de la gente la recuerda con orgullo y otros pueblos, como un dominio amhara.', ['saba', 'aksum'], ['e:Ethiopia']],
[1896, 'reparto', 'Adua, la excepción', 'Italia quiso convertir el país en colonia. Menelik II reunió un gran ejército con armas modernas y venció en Adua.', 'Etiopía siguió independiente mientras el resto del continente era repartido. A la vez, Menelik conquistó pueblos del sur.', 'Es un símbolo para toda África. La Unión Africana tiene allí su sede. Los pueblos del sur recuerdan también su propia conquista.', ['adua', 'berlin'], ['e:Battle of Adwa', 'e:Ethiopia']],
[1974, 'partido', 'Del emperador a los militares', 'El hambre y la desigualdad en el campo hundieron a Haile Selassie en 1974.', 'La junta militar, el Derg, repartió la tierra y gobernó con el terror. La hambruna de los años ochenta dio la vuelta al mundo.', 'La tierra sigue siendo del Estado. Hay una gran diáspora en Estados Unidos y Europa.', [], ['e:Ethiopia']],
[1995, 'nacion', 'Un Estado de pueblos', 'Las guerrillas que ganaron en 1991 venían de pueblos distintos y no querían volver al centralismo.', 'La Constitución creó estados según la lengua y la etnia. Se pudo estudiar en oromo o en tigriña, y también creció la rivalidad por el territorio.', 'La guerra de Tigray, desde 2020, pudo causar hasta 500.000 muertos. Se discute si el sistema une o rompe el país.', [], ['e:Ethiopia']]
],
debate: 'Hay dos relatos enfrentados: el de un Estado de tres mil años y el de un imperio moderno que sometió a otros pueblos. Según cuál se elija, la solución es más centro o más autonomía.' },

{ id: 'sudan', region: ESTE, name: 'Sudán', code: 'SDN', polity: 'Republic of Sudan', at: [30, 15.8, 3],
today: 'El árabe es la lengua común y casi todos son musulmanes. Desde abril de 2023 dos ejércitos luchan por el país: más de ocho millones de personas dejaron su casa en el primer año. Es una de las mayores crisis humanitarias del mundo.',
sources: ['e:Sudan'],
steps: [
[[-730, 'Desde 1000 a. C.'], '', 'Los faraones de Kush', 'El Nilo unía Nubia con Egipto, a veces como colonia y a veces como rival.', 'Los reyes de Kush gobernaron Egipto casi un siglo. Después, en Meroe, crearon una escritura propia.', 'Hay más pirámides en Sudán que en Egipto. Muchos sudaneses las miran ahora como parte de su identidad.', ['meroe'], ['e:Sudan']],
[[1504, 'Siglos VI a XIX'], 'arabe', 'De la cruz al árabe', 'Los reinos nubios fueron cristianos desde el siglo VI y frenaron a los ejércitos árabes. Pactaron, y llegaron mercaderes y pastores.', 'Las familias se mezclaron y empezaron a contar su origen desde Arabia. El árabe dominó el valle hacia el siglo XIX.', 'Decirse árabe o africano es una cuestión de poder más que de aspecto.', [], ['e:Sudan']],
[1885, 'islam', 'El Mahdi', 'Los egipcios y los otomanos cobraban muchos impuestos. En 1881 Muhammad Ahmad se proclamó Mahdi, el guiado por Dios.', 'Tomó Jartum en 1885 y creó un Estado islámico, que los británicos destruyeron en 1898.', 'Los descendientes y seguidores del Mahdi formaron uno de los grandes partidos del país.', ['mahdi'], ['e:Mahdist War', 'e:Sudan']],
[1924, 'reparto', 'Norte y sur por separado', 'Los británicos administraron el norte árabe y musulmán y el sur, cristiano y de religiones africanas, como dos países.', 'La educación y el dinero se quedaron en Jartum. En 1956 la independencia dejó el poder a las élites del norte.', 'Hubo guerra casi seguida entre norte y sur, y Sudán del Sur se separó en 2011.', [], ['e:Sudan']],
[1983, 'estado', 'La ley islámica y Darfur', 'El presidente Nimeiry impuso la sharía en 1983 para ganar apoyos.', 'La guerra con el sur se reavivó. En 2003 el gobierno armó milicias árabes contra pueblos de Darfur, y el Tribunal Penal Internacional acusó al presidente de genocidio.', 'De aquellas milicias salieron las Fuerzas de Apoyo Rápido, uno de los dos bandos de la guerra actual.', [], ['e:Sudan']]
],
debate: 'Se suele explicar como un choque entre árabes y africanos. Muchos estudiosos señalan más bien a un centro rico que ha usado a las regiones pobres unas contra otras.' },

{ id: 'somalia', region: ESTE, name: 'Somalia', code: 'SOM', polity: 'Federal Republic of Somalia', at: [46.3, 5.8, 4],
today: 'Casi todos comparten lengua, el somalí, y religión, el islam suní, algo raro en África. Aun así el Estado se hundió en 1991 y no se ha recuperado del todo. El noroeste, Somalilandia, funciona como un país aparte.',
sources: ['e:Somalia'],
steps: [
[[1300, 'Desde la Edad Media'], 'islam', 'Pastores y puertos', 'La costa comerciaba con Arabia y la India, y el interior seco se prestaba al pastoreo.', 'El islam llegó pronto por mar. La seguridad de cada uno dependía de su clan, que respondía por él.', 'El clan sigue protegiendo donde no llega el Estado, y también divide.', ['battuta'], ['e:Somalia']],
[1884, 'reparto', 'Un pueblo en cinco territorios', 'Británicos, italianos, franceses y etíopes se repartieron las tierras de los somalíes.', 'En 1960 se unieron la zona británica y la italiana. Quedaron fuera los somalíes de Etiopía, Kenia y Yibuti.', 'Las cinco puntas de la estrella de la bandera los recuerdan a todos.', ['berlin'], ['e:Somalia']],
[1972, 'lenguas', 'Una lengua que se escribe por fin', 'Se discutía si escribir el somalí con letras árabes, latinas o propias.', 'El gobierno militar de Siad Barre eligió las latinas en 1972. La escuela dejó el inglés y el italiano.', 'Fue uno de los pocos logros que nadie discute. La poesía oral conserva un prestigio enorme.', ['somali1972'], ['e:Somali language', 'e:Somalia']],
[1977, '', 'Guerra, dictadura y hundimiento', 'Barre invadió en 1977 la región somalí de Etiopía y perdió. Para seguir, favoreció a unos clanes contra otros.', 'Cayó en 1991 sin que nadie lo sustituyera. Vinieron el hambre y los señores de la guerra.', 'El grupo Al Shabab controla parte del centro y del sur. Muchas familias viven del dinero que envían parientes desde fuera.', [], ['e:Somalia']]
],
debate: 'Se discute si los clanes causaron la caída o si fue la dictadura quien los enfrentó. También si debe reconocerse a Somalilandia, que lleva más de treinta años con gobierno propio.' },

{ id: 'kenia', region: ESTE, name: 'Kenia', code: 'KEN', polity: 'Republic of Kenya', at: [37.9, 0.3, 5],
today: 'Ningún pueblo llega a la quinta parte de la población: el mayor es el kikuyu, con un 17 %. El suajili es la lengua nacional y comparte oficialidad con el inglés. El 85 % es cristiano y un 11 %, musulmán.',
sources: ['e:Kenya'],
steps: [
[[1100, 'Siglos IX a XVI'], 'islam', 'La costa suajili', 'Los vientos del Índico traían cada año barcos de Arabia, Persia y la India.', 'En puertos como Mombasa y Lamu creció una cultura africana y musulmana. Su lengua, el suajili, es bantú con muchas palabras árabes.', 'La costa sigue siendo mayoritariamente musulmana, y el suajili une a todo el país.', ['suajili', 'bantu'], ['e:Swahili coast', 'e:Kenya']],
[1895, 'reparto', 'Un ferrocarril y un país', 'Los británicos querían llegar a Uganda y construyeron un ferrocarril con trabajadores de la India.', 'Muchos indios se quedaron y abrieron tiendas. La vía creó Nairobi y juntó a pueblos que no tenían gobierno común.', 'Los keniatas de origen indio pesan en el comercio, y en 2017 se los reconoció como un pueblo más del país.', ['berlin'], ['e:Kenya']],
[1952, 'tierra', 'Las tierras altas y los Mau Mau', 'Los colonos blancos tomaron las mejores tierras. Los kikuyus quedaron como peones o emigraron a la ciudad.', 'La rebelión Mau Mau empezó en 1952. Los británicos encerraron a decenas de miles de personas en campos y mataron a más de 11.000 combatientes.', 'Parte de la tierra pasó a políticos y a sus familias, no a los campesinos. Sigue siendo motivo de conflicto.', ['maumau'], ['e:Mau Mau rebellion', 'e:Kenya']],
[2007, 'nacion', 'Votar por pueblos', 'Desde 1963 cada presidente se rodeó de gente de su grupo, y perder unas elecciones significaba perder ayudas y tierras.', 'Tras las elecciones de 2007 murieron unas 1.500 personas y 600.000 dejaron su casa.', 'La Constitución de 2010 repartió poder entre 47 condados. Los jóvenes que protestan desde 2024 hablan más de impuestos y corrupción que de etnia.', [], ['e:Kenya']]
],
debate: 'La cifra de muertos bajo la represión británica se discute mucho, de unos 11.000 a varias decenas de miles o más. Durante años el propio Estado keniata prefirió no hablar de los Mau Mau.' },

{ id: 'tanzania', region: ESTE, name: 'Tanzania', code: 'TZA', polity: 'Tanzania', at: [34.8, -6.3, 4],
today: 'Tiene unos 120 pueblos y una identidad común fuerte gracias al suajili. Hay más cristianos que musulmanes en el continente, y Zanzíbar es casi toda musulmana. El mismo partido gobierna desde la independencia.',
sources: ['e:Tanzania'],
steps: [
[1837, 'trata', 'Zanzíbar, clavo y esclavos', 'Los sultanes de Omán se instalaron en la isla para dominar el comercio de la costa.', 'Caravanas llegaban hasta el Congo en busca de marfil y de personas. El suajili viajó con ellas hacia el interior.', 'La isla tiene autonomía y una historia distinta de la del continente.', ['zanzibar', 'suajili'], ['e:Tanzania', 'e:Oman']],
[1905, 'reparto', 'La rebelión Maji Maji', 'Los alemanes obligaban a cultivar algodón.', 'Muchos pueblos se levantaron juntos. La represión y el hambre mataron a unas 300.000 personas.', 'Se enseña como el primer momento en que lucharon unidos.', ['majimaji'], ['e:Tanzania']],
[1964, '', 'La revolución de Zanzíbar', 'En la isla mandaba una minoría de origen árabe sobre una mayoría africana.', 'Un levantamiento derribó al sultán en 1964 y mató a miles de árabes. Pocos meses después, isla y continente se unieron.', 'La unión todavía crea tensiones, sobre todo en época de elecciones.', [], ['e:Tanzania']],
[1967, 'lenguas', 'Nyerere y el suajili', 'Julius Nyerere quiso un socialismo africano, la ujamaa, y una nación por encima de las etnias.', 'La escuela primaria se dio en suajili. Unos once millones de personas fueron llevadas a aldeas nuevas, muchas a la fuerza, y la producción bajó.', 'El país se libró de guerras étnicas. Económicamente fue un fracaso, y Nyerere lo reconoció en parte.', ['ujamaa'], ['e:Ujamaa', 'e:Tanzania']]
],
debate: 'A Nyerere se lo recuerda como padre honrado de la nación y como autor de un error caro. En las elecciones de 2025 se excluyó a la oposición y murieron cientos de personas en las protestas, lo que ha roto la imagen de país tranquilo.' },

{ id: 'uganda', region: ESTE, name: 'Uganda', code: 'UGA', polity: 'Republic of Uganda', at: [32.4, 1.4, 7],
today: 'El 82 % es cristiano, casi mitad católico y mitad protestante, y un 13 %, musulmán. El inglés es oficial y el luganda se habla mucho en el sur. Yoweri Museveni gobierna desde 1986.',
sources: ['e:Uganda'],
steps: [
[1877, 'mision', 'Dos misiones y un reino', 'Buganda era un reino poderoso. Su rey invitó a misioneros en busca de aliados: llegaron anglicanos en 1877 y católicos en 1879.', 'Los cortesanos se dividieron por religión y hubo guerras entre ellos. Los británicos apoyaron a los protestantes.', 'Durante décadas los partidos coincidieron con las iglesias. La religión pesa mucho en las leyes, como las que persiguen la homosexualidad.', ['martires'], ['e:Uganda', 'e:Christianity in Africa']],
[1894, 'reparto', 'Un país con el nombre de un reino', 'Los británicos gobernaron a través de Buganda y le dieron trato especial. Reclutaron soldados en el norte.', 'El sur tuvo escuelas y dinero, y el norte, cuarteles.', 'Esa división alimentó golpes de Estado después de 1962. Los reinos fueron abolidos y han vuelto como símbolos.', [], ['e:Uganda']],
[1972, 'expulsiones', 'Idi Amin y los indios', 'Amin tomó el poder en 1971. Los ugandeses de origen indio dominaban el comercio, y en 1972 los expulsó.', 'La economía se hundió. Bajo su dictadura murieron entre 80.000 y 500.000 personas.', 'Muchas de aquellas familias viven en el Reino Unido. Algunas han vuelto.', [], ['e:Uganda']],
[1986, 'estado', 'Paz en el sur, guerra en el norte', 'Museveni venció con una guerrilla y prometió orden.', 'El sur creció, pero en el norte el Ejército de Resistencia del Señor secuestró a miles de niños durante unos veinte años.', 'Se quitaron los límites para que el presidente siguiera. Casi todos los ugandeses de hoy no han conocido otro.', [], ['e:Uganda']]
],
debate: 'Se discute cuánto debe Uganda a Museveni, que acabó con el caos anterior, y cuánto daño hace que no deje el poder. También si las leyes contra los homosexuales son «tradición» o herencia colonial y de iglesias extranjeras.' },

{ id: 'ruanda', region: ESTE, name: 'Ruanda', code: 'RWA', polity: 'Republic of Rwanda', at: [29.9, -2, 14],
today: 'Todos hablan la misma lengua, el kiñaruanda. El carné ya no dice si alguien es hutu o tutsi, y la política étnica está prohibida. Es uno de los países más ordenados de África, y Paul Kagame lo dirige sin rivales de peso.',
sources: ['e:Rwanda'],
steps: [
[[1800, 'Siglos XV a XIX'], '', 'Hutus y tutsis antes de la colonia', 'En el reino de Ruanda la riqueza eran las vacas y la tierra.', 'Hutu y tutsi compartían lengua, religión y colinas. La diferencia era en parte de rango: quien se enriquecía podía cambiar de grupo.', 'Los historiadores no se ponen de acuerdo sobre el origen de los dos grupos.', [], ['e:Rwanda']],
[1935, 'reparto', 'El carné que fijó la etnia', 'Los belgas creían que los tutsis eran una raza superior y gobernaron con ellos.', 'En 1935 cada carné indicó hutu, tutsi o twa. Una categoría flexible quedó cerrada y se heredó.', 'Esos carnés sirvieron en 1994 para decidir a quién matar.', ['ruanda'], ['e:Rwanda', 'e:Rwandan genocide']],
[1959, 'expulsiones', 'La revolución hutu', 'Al acercarse la independencia, los belgas cambiaron de aliado y la mayoría hutu tomó el poder.', 'Mataron a tutsis y más de 100.000 huyeron a países vecinos.', 'Los hijos de aquellos exiliados formaron el ejército que gobierna hoy.', [], ['e:Rwanda']],
[1994, '', 'El genocidio', 'El ejército de exiliados invadió en 1990. Un grupo de extremistas hutus preparó milicias y propaganda, y actuó cuando el avión del presidente fue derribado.', 'En unos cien días mataron a entre 500.000 y un millón de personas, tutsis y hutus que se oponían. A menudo los asesinos eran sus vecinos.', 'Los tribunales de aldea juzgaron a muchísimos implicados. Víctimas y culpables viven en las mismas colinas.', ['ruanda'], ['e:Rwandan genocide', 'e:Rwanda']],
[2003, 'nacion', 'Todos ruandeses', 'El nuevo gobierno vio en las etnias la raíz del mal.', 'La Constitución de 2003 prohibió los partidos étnicos y reservó puestos a las mujeres, que son mayoría en el Parlamento.', 'Hay seguridad y crecimiento. Las acusaciones de «división» sirven también para callar a los críticos.', [], ['e:Rwanda']]
],
debate: 'Las cifras de víctimas varían según la fuente. Se discuten asimismo las matanzas que cometió el bando vencedor y su papel en las guerras del Congo, temas casi prohibidos dentro del país.' },

{ id: 'nigeria', region: OESTE, name: 'Nigeria', code: 'NGA', polity: 'Federal Republic of Nigeria', at: [8, 9.3, 4.5],
today: 'Es el país más poblado de África, con más de 500 lenguas. Los tres pueblos mayores son el hausa, el yoruba y el igbo. El norte es sobre todo musulmán y el sur, cristiano. El inglés es la lengua oficial.',
sources: ['e:Nigeria'],
steps: [
[1804, 'islam', 'El califato de Sokoto', 'El sabio Usman dan Fodio acusó a los reyes hausas de ser malos musulmanes y de abusar de la gente.', 'Su guerra santa creó en 1804 el mayor Estado de la región. Fomentó el estudio, también entre mujeres como su hija Nana Asma’u, y vivía en gran parte del trabajo esclavo.', 'Sus emires conservan autoridad, y el sultán de Sokoto es la voz de los musulmanes del país.', ['sokoto'], ['e:Sokoto Caliphate', 'e:Nigeria']],
[[1750, 'Siglos XVI a XIX'], 'trata', 'La Costa de los Esclavos', 'Los europeos querían personas para sus plantaciones y pagaban con armas y telas.', 'Puertos como Calabar y Lagos vivieron de la venta de cautivos del interior, y las guerras se multiplicaron.', 'La religión yoruba sigue viva en Brasil y Cuba. En Nigeria aún se habla poco de quién vendía.', ['trata', 'benin'], ['e:Nigeria', 'e:Atlantic slave trade']],
[1914, 'reparto', 'Dos países en uno', 'Los británicos unieron en 1914 el norte y el sur, sobre todo para ahorrar.', 'En el norte mandaron a través de los emires y frenaron a los misioneros. En el sur hubo iglesias y escuelas en inglés.', 'La diferencia de estudios y de renta entre norte y sur viene en buena parte de ahí.', ['berlin', 'achebe'], ['e:Nigeria', 'e:Nigerian Civil War']],
[1967, 'nacion', 'La guerra de Biafra', 'Los golpes de 1966 y las matanzas de igbos en el norte llevaron al sureste a declararse independiente. Allí estaba el petróleo.', 'El bloqueo provocó una hambruna. Murieron entre medio millón y tres millones de personas.', 'Muchos igbos se sienten aún apartados, y el Estado reparte cargos por regiones para que nadie quede fuera.', ['biafra'], ['e:Nigerian Civil War', 'e:Nigeria']],
[1973, 'petroleo', 'Vivir del petróleo', 'La subida de precios de los años setenta llenó las cuentas del Estado.', 'Se abandonó el campo, los militares se repartieron el dinero y el delta del Níger quedó muy contaminado.', 'Es un gran productor con mucha gente pobre. A la vez, Lagos exporta música y cine a todo el continente.', [], ['e:Nigeria']],
[1999, 'estado', 'Sharía y Boko Haram', 'Con la vuelta de la democracia, en 1999, doce estados del norte ampliaron la ley islámica como respuesta a la corrupción.', 'No acabó con la pobreza. Boko Haram, que rechaza la escuela occidental, se alzó en 2009 y ha causado decenas de miles de muertos.', 'La inseguridad se extiende a otros grupos armados y a choques entre pastores y campesinos.', [], ['e:Nigeria']]
],
debate: 'Hay quien llama a Nigeria «el error de 1914». Otros responden que, tras más de un siglo, comparten humor, música, inglés callejero y fútbol. Ni siquiera el censo se acepta sin discusión, porque de él dependen el dinero y los votos.' },

{ id: 'ghana', region: OESTE, name: 'Ghana', code: 'GHA', polity: 'Ghana', at: [-1.2, 7.9, 6.5],
today: 'Es una democracia bastante estable desde 1992. El 71 % es cristiano y una quinta parte, musulmana. El inglés es oficial y el twi, muy hablado. Exporta oro y cacao. Los jefes tradicionales mantienen influencia.',
sources: ['e:Ghana'],
steps: [
[1701, '', 'El Imperio asante', 'Osei Tutu unió hacia 1701 a varios pueblos akan que comerciaban con oro. Un taburete de oro fue el símbolo de todos.', 'Hubo un Estado con capital en Kumasi, caminos y tributos. También vendía cautivos a los europeos.', 'El rey asante sigue teniendo palacio y corte, y se le consulta en conflictos de tierras.', ['asante'], ['e:Asante Empire', 'e:Ghana']],
[[1700, 'Siglos XV a XIX'], 'trata', 'Los castillos de la costa', 'Los portugueses llegaron por el oro. Después holandeses, daneses y británicos compraron personas.', 'Levantaron más de treinta fuertes. De Elmina y Cape Coast salieron miles de cautivos.', 'Descendientes de esclavizados viajan allí desde América en busca de sus raíces.', ['trata'], ['e:Ghana', 'e:Atlantic slave trade']],
[1957, 'nacion', 'La primera independencia', 'El cacao había creado campesinos con dinero e hijos con estudios. Nkrumah llenó las calles.', 'En 1957 fue la primera colonia al sur del Sahara en independizarse. El nombre se tomó de un antiguo imperio, que estaba más al norte.', 'Fue el espejo de los demás países. Nkrumah soñó con unir África.', ['descolonizacion'], ['e:Ghana', 'e:Decolonisation of Africa']],
[1992, 'estado', 'De los golpes a las urnas', 'Nkrumah se hizo autoritario y cayó en 1966. Siguieron golpes y crisis.', 'Jerry Rawlings, militar golpista, aceptó elecciones en 1992 y dejó el cargo a tiempo.', 'El poder ha cambiado de partido varias veces sin guerra, algo de lo que el país está orgulloso.', [], ['e:Ghana']]
],
debate: 'El papel de los reinos africanos en la venta de esclavos se discute cada vez más en público. También se debate si Nkrumah fue un visionario, un dictador o ambas cosas.' },

{ id: 'senegal', region: OESTE, name: 'Senegal', code: 'SEN', polity: 'Republic of Senegal', at: [-14.6, 14.5, 7.5],
today: 'Más del 90 % es musulmán, y casi todos pertenecen a una cofradía sufí. El francés es la lengua oficial, pero lo hablaba un 26 % en 2022; el 80 % usa el wólof. Es una de las democracias más estables de África.',
sources: ['e:Senegal'],
steps: [
[1677, 'trata', 'Gorea', 'Francia tomó la isla de Gorea en 1677 y la usó para comprar esclavos y goma.', 'Nació en la costa una sociedad mezclada, con mujeres comerciantes ricas, mientras el interior sufría guerras.', 'La isla es lugar de memoria, aunque se discute cuántas personas salieron realmente de ella.', ['trata'], ['e:Senegal']],
[1883, 'islam', 'Cofradías frente a la colonia', 'Los franceses acabaron con los reyes locales. La gente buscó guía en maestros sufíes.', 'Ahmadou Bamba fundó en 1883 la cofradía muride y predicó el trabajo y la resistencia pacífica. Los franceses lo desterraron y después pactaron con ella.', 'Los jefes religiosos, los marabúes, median entre el pueblo y los políticos. Eso ha ayudado a frenar el extremismo.', ['bamba'], ['e:Senegal']],
[1960, 'nacion', 'Un poeta presidente', 'Léopold Sédar Senghor había creado en París, con otros, el movimiento de la negritud.', 'Era católico y gobernó un país musulmán con apoyo de las cofradías. Mantuvo el francés y dejó el poder por voluntad propia.', 'Quedan un Estado laico aceptado por la mayoría y un gran peso de las artes.', ['negritud'], ['e:Négritude', 'e:Senegal']],
[2000, 'lenguas', 'El wólof gana la calle', 'El francés de la escuela no llegó a la mayoría. Las ciudades mezclaron a gente de muchos pueblos.', 'El wólof se hizo lengua común en la radio, el mercado y la música, y en 2000 la oposición ganó por primera vez.', 'Los políticos jóvenes hablan en wólof y piden menos dependencia de Francia.', [], ['e:Senegal']]
],
debate: 'La «casa de los esclavos» de Gorea es muy visitada, pero varios historiadores creen que por ella pasó poca gente comparada con otros puertos. Otros defienden su valor como símbolo.' },

{ id: 'mali', region: OESTE, name: 'Malí', code: 'MLI', polity: 'Republic of Mali', at: [-3.5, 17.2, 3.8],
today: 'Heredero de grandes imperios, es hoy uno de los países más pobres. Lo gobierna una junta militar que disolvió los partidos en 2025. El bambara es la lengua más hablada, y el francés dejó de ser oficial en 2023.',
sources: ['e:Mali'],
steps: [
[[1312, 'Siglos XIII a XVI'], 'islam', 'Oro, sal y libros', 'Malí controlaba el oro que cruzaba el Sahara.', 'Los reyes se hicieron musulmanes, y Tombuctú fue un centro de estudio. En el campo siguieron las creencias antiguas junto al islam.', 'Quedan miles de manuscritos y los griots, que cantan la historia de las familias.', ['sundiata', 'musa', 'battuta'], ['e:Mali', 'e:Mansa Musa', 'e:Epic of Sundiata']],
[1892, 'reparto', 'El Sudán francés', 'Francia conquistó la región a finales del siglo XIX.', 'La colonia juntó a los pueblos campesinos del sur con los tuaregs del desierto.', 'Los tuaregs se han rebelado varias veces: se sienten gobernados por un sur lejano.', [], ['e:Mali']],
[1960, 'nacion', 'Independencia con nombre antiguo', 'Malí y Senegal se unieron unos meses en 1960 y se separaron.', 'El nuevo país tomó el nombre del imperio medieval y buscó en él su unidad.', 'La epopeya de Sundiata se aprende como historia nacional.', ['sundiata', 'descolonizacion'], ['e:Mali', 'e:Epic of Sundiata']],
[2012, '', 'La guerra del norte', 'Tras la caída de Gadafi volvieron tuaregs armados de Libia y declararon independiente el norte.', 'Grupos islamistas los apartaron, destruyeron tumbas de santos en Tombuctú y llegaron tropas francesas.', 'La violencia bajó hacia el centro. Los militares dieron golpes en 2020 y 2021, echaron a Francia y llamaron a combatientes rusos.', ['primavera'], ['e:Mali']]
],
debate: 'Se discute si dejar el francés es liberarse o aislarse. También si los yihadistas crecen por fanatismo o porque ofrecen justicia y protección donde el Estado no llega.' },

{ id: 'liberia', region: OESTE, name: 'Liberia', code: 'LBR', polity: 'Republic of Liberia', at: [-9.4, 6.4, 9],
today: 'Fue fundada por afroamericanos libres. Su bandera y su Constitución recuerdan a las de Estados Unidos. El inglés es la lengua común, junto a más de veinte lenguas africanas. El 85 % es cristiano.',
sources: ['e:Liberia'],
steps: [
[1822, 'mision', 'Volver a un sitio desconocido', 'Una sociedad estadounidense quiso enviar a África a los negros libres. Unos lo veían como libertad y otros, como modo de librarse de ellos.', 'Desde 1822 llegaron miles de personas, cristianas y de habla inglesa. Declararon la independencia en 1847.', 'Es la república más antigua de África.', ['liberia'], ['e:Liberia']],
[1877, 'estado', 'Los que fueron esclavos mandan', 'Los recién llegados se sentían más civilizados que los pueblos locales.', 'Sus descendientes, un pequeño porcentaje, tuvieron el poder más de un siglo. Las concesiones a la empresa Firestone usaron trabajo forzado.', 'El resentimiento entre los «congo» y los demás pueblos explica lo que vino después.', [], ['e:Liberia']],
[1980, '', 'Golpe y guerras civiles', 'El sargento Samuel Doe mató al presidente en 1980 y favoreció a su propio grupo.', 'En dos guerras murieron unas 250.000 personas, el 8 % de la población. Se usaron niños soldado.', 'En 2005 fue elegida Ellen Johnson Sirleaf, primera presidenta de África. La paz se mantiene, con mucha pobreza.', [], ['e:Liberia']]
],
debate: 'Es un caso incómodo: víctimas del racismo que crearon una sociedad de casi colonos. Se discute si llamarla colonia, refugio o las dos cosas.' },

{ id: 'camerun', region: OESTE, name: 'Camerún', code: 'CMR', polity: 'Republic of Cameroon', at: [12.5, 6, 4.8],
today: 'Tiene entre 250 y 280 lenguas africanas y dos oficiales, francés e inglés. Dos tercios son cristianos y casi un tercio, musulmanes. Paul Biya es presidente desde 1982. En las regiones de habla inglesa hay un conflicto armado.',
sources: ['e:Cameroon'],
steps: [
[1884, 'reparto', 'Kamerun, colonia alemana', 'Alemania ocupó la costa en 1884 y creó plantaciones de cacao, plátano y caucho.', 'El trabajo era forzado. Juntó bajo un mismo nombre a pueblos del bosque y a emiratos musulmanes del norte.', 'El perfil general del país viene de entonces.', ['berlin'], ['e:Cameroon']],
[1919, 'lenguas', 'Un país para dos imperios', 'Tras la Primera Guerra Mundial, Francia se quedó con la mayor parte y el Reino Unido, con una franja al oeste.', 'Cada zona tuvo su lengua, su escuela y sus tribunales.', 'Hoy uno de cada cinco cameruneses, más o menos, se considera anglófono.', ['ww1'], ['e:Cameroon']],
[1961, 'nacion', 'Unión y centralismo', 'En 1961 el sur de la parte británica votó unirse, con la promesa de una federación.', 'En 1972 se abolió esa federación y el francés dominó la administración.', 'Los anglófonos sienten que se rompió un pacto.', ['descolonizacion'], ['e:Cameroon']],
[2016, '', 'La crisis anglófona', 'Abogados y maestros protestaron en 2016 porque les mandaban colegas que solo sabían francés.', 'La represión convirtió la queja en guerra: grupos armados piden un país propio y cientos de miles de personas han huido.', 'Es un conflicto por dos lenguas europeas en un país con más de 250 africanas.', [], ['e:Cameroon']]
],
debate: 'El gobierno habla de terroristas y los separatistas, de ocupación. Muchos anglófonos piden algo intermedio: volver a la federación.' },

{ id: 'congo', region: SUR, name: 'República Democrática del Congo', code: 'COD', polity: 'Democratic Republic of the Congo', at: [23.5, -2.9, 3],
today: 'Es un país inmenso con más de 200 lenguas; el francés es oficial. Cerca del 96 % es cristiano. Produce en torno al 70 % del cobalto del mundo, y casi toda su gente es pobre. En el este hay guerra desde hace treinta años.',
sources: ['e:Democratic Republic of the Congo'],
steps: [
[1509, 'mision', 'El reino de Kongo', 'Los portugueses llegaron a finales del siglo XV y el rey vio en ellos aliados.', 'Afonso I hizo del catolicismo la religión de la corte y aprendió portugués. El comercio de esclavos le trajo poder y después le vació el país.', 'El cristianismo congoleño tiene cinco siglos, y ha creado iglesias propias como la kimbanguista.', ['kongo', 'trata'], ['e:Afonso I of Kongo', 'e:Christianity in Africa']],
[1885, 'reparto', 'La finca del rey Leopoldo', 'El rey de Bélgica consiguió que las potencias le reconocieran el territorio como suyo.', 'Sus agentes obligaron a recoger caucho con rehenes, matanzas y manos cortadas. La población bajó en más de un millón de personas, y quizá en varios millones.', 'Dejó la idea de que el Estado existe para sacar riqueza de la gente.', ['caucho', 'berlin'], ['e:Atrocities in the Congo Free State', 'e:Democratic Republic of the Congo']],
[1960, 'nacion', 'Una independencia sin preparar', 'Bélgica dejó formar a poquísimos congoleños en estudios superiores y se fue con prisa en 1960.', 'La región minera intentó separarse. El primer ministro Lumumba fue asesinado en 1961, con participación belga.', 'Lumumba es un héroe en toda África. Bélgica pidió perdón en 2002.', ['lumumba'], ['e:Patrice Lumumba', 'e:Democratic Republic of the Congo']],
[1965, 'estado', 'Mobutu', 'Los países occidentales apoyaron a Mobutu como freno al comunismo.', 'Cambió el nombre del país a Zaire, prohibió los nombres cristianos y saqueó el Estado hasta 1997.', 'Funcionarios y soldados aprendieron a vivir de lo que cobran a la gente.', [], ['e:Democratic Republic of the Congo']],
[1996, '', 'Las guerras del este', 'Tras el genocidio de Ruanda cruzaron la frontera más de un millón de refugiados y también asesinos armados.', 'Ruanda y Uganda invadieron el país. Una estimación habla de 5,4 millones de muertos entre 1998 y 2003, casi todos por hambre y enfermedad.', 'Los minerales financian a grupos armados. El M23, apoyado por Ruanda, tomó Goma y Bukavu en 2025.', ['ruanda'], ['e:Democratic Republic of the Congo', 'e:Rwanda']]
],
debate: 'La cifra de muertos en tiempos de Leopoldo va de uno a diez millones, porque no hubo censo. También se discute la de 5,4 millones: otros cálculos dan cerca de tres.' },

{ id: 'angola', region: SUR, name: 'Angola', code: 'AGO', polity: "People's Republic of Angola", at: [17.6, -12.3, 4],
today: 'El portugués es la lengua materna del 45 % de la gente, algo raro en África. El 79 % es cristiano. Es un gran exportador de petróleo y diamantes, con enormes diferencias entre una élite y el resto.',
sources: ['e:Angola'],
steps: [
[[1624, 'Siglos XVI a XIX'], 'trata', 'El puerto de Brasil', 'Portugal fundó Luanda en 1576 y buscó esclavos para Brasil. La reina Nzinga le hizo frente durante décadas.', 'De la región salieron millones de cautivos. En Luanda creció una élite mestiza que hablaba portugués.', 'Hay palabras, música y religión de Angola en Brasil. El nombre del país viene de «ngola», el título de sus reyes.', ['nzinga', 'trata'], ['e:Angola', 'e:Atlantic slave trade']],
[1961, 'nacion', 'La última colonia', 'La dictadura portuguesa envió colonos cuando otros países se marchaban.', 'La guerra empezó en 1961 con tres movimientos rivales, cada uno fuerte en una región. En 1975 los portugueses se fueron de golpe.', 'Los colonos volvieron a Portugal y el país se quedó sin técnicos.', ['claveles', 'descolonizacion'], ['e:Angola']],
[1975, 'guerrafria', 'Una guerra con Cuba y Sudáfrica', 'La Unión Soviética y Cuba apoyaron al MPLA; Estados Unidos y Sudáfrica, a la UNITA.', 'La guerra duró hasta 2002. Vació el campo y sembró minas.', 'La gente huyó a Luanda, donde el portugués fue la lengua común. El MPLA gobierna desde entonces.', ['guerrafria'], ['e:Angola']],
[2002, 'petroleo', 'La paz del petróleo', 'Con la paz y el petróleo caro, la economía creció muy deprisa.', 'El dinero se quedó en familias cercanas al poder. Unos 32.000 millones de dólares desaparecieron de las cuentas públicas.', 'Rascacielos y barrios sin agua están uno junto a otro.', [], ['e:Angola']]
],
debate: 'Se discute cuánto fue una guerra por ideas de la Guerra Fría y cuánto por la rivalidad entre la costa mestiza y el interior. Las matanzas de 1977 dentro del propio partido fueron tabú mucho tiempo.' },

{ id: 'mozambique', region: SUR, name: 'Mozambique', code: 'MOZ', polity: 'Mozambique', at: [36, -17.8, 3.8],
today: 'El portugués es la única lengua oficial y lo habla la mitad de la gente. El 62 % es cristiano y un 19 %, musulmán, sobre todo en la costa norte. Es uno de los países más pobres, con grandes reservas de gas.',
sources: ['e:Mozambique'],
steps: [
[[900, 'Siglos VII a XV'], 'islam', 'La costa del Índico', 'Mercaderes suajilis y árabes buscaban el oro y el marfil del interior.', 'Los puertos del norte se hicieron musulmanes y miraron al mar.', 'El norte musulmán se siente lejos de la capital, que está en el extremo sur.', ['suajili', 'zimbabue'], ['e:Mozambique', 'e:Swahili coast']],
[1891, 'reparto', 'Alquilar un país', 'Portugal no tenía medios y cedió regiones enteras a compañías privadas.', 'Las compañías impusieron trabajo forzado y enviaron obreros a las minas sudafricanas.', 'Muchas familias dependen todavía del trabajo en Sudáfrica.', [], ['e:Mozambique']],
[1975, 'partido', 'Independencia y socialismo', 'El FRELIMO ganó tras diez años de guerrilla. Casi todos los portugueses, unos 250.000, se marcharon.', 'El nuevo Estado cerró misiones y despreció a los jefes locales. Rodesia y Sudáfrica armaron a la RENAMO.', 'El FRELIMO no ha dejado el poder.', ['claveles'], ['e:Mozambique']],
[1992, '', 'Un millón de muertos y una paz', 'La guerra civil se hizo contra los pueblos: se destruyeron escuelas, vías y hospitales.', 'Murió cerca de un millón de personas. El acuerdo de 1992 se firmó con ayuda de una comunidad católica.', 'En muchas aldeas la reconciliación se hizo con ritos tradicionales, sin tribunales.', [], ['e:Mozambique']],
[2017, 'petroleo', 'Gas e insurgentes', 'En Cabo Delgado, al norte, se halló gas, y la población siguió igual de pobre.', 'Jóvenes de la zona se unieron en 2017 a un grupo ligado al Estado Islámico.', 'El conflicto une dos olvidos: el del norte musulmán y el de quienes no ven el dinero del gas.', [], ['e:Mozambique']]
],
debate: 'Durante años se dijo que la RENAMO era solo un arma de Sudáfrica. Investigaciones posteriores muestran que también la apoyaron campesinos descontentos con el FRELIMO.' },

{ id: 'zimbabue', region: SUR, name: 'Zimbabue', code: 'ZWE', polity: 'Republic of Zimbabwe', at: [29.8, -19, 6],
today: 'Tiene 16 lenguas oficiales; el shona lo habla más del 75 %. El 84 % es cristiano. Hay mucha gente con estudios y muchos emigrados, sobre todo en Sudáfrica. El partido de la independencia sigue gobernando.',
sources: ['e:Zimbabwe'],
steps: [
[[1300, 'Siglos XI a XV'], '', 'Las casas de piedra', 'Antepasados de los shona se enriquecieron con el ganado y el oro que iba a la costa.', 'Levantaron la ciudad de Gran Zimbabue sin argamasa.', 'Los gobiernos blancos presionaron para negar que fuera obra de africanos. El país tomó de ella su nombre.', ['zimbabue'], ['e:Great Zimbabwe', 'e:Zimbabwe']],
[1890, 'tierra', 'La compañía de Rhodes', 'La empresa de Cecil Rhodes entró en 1890 en busca de oro.', 'Al no hallar tanto, repartió tierras a los blancos. La ley de 1930 limitó dónde podían tener tierra los negros.', 'Unos pocos miles de granjeros tenían la mejor tierra un siglo después.', [], ['e:Zimbabwe']],
[1965, 'nacion', 'Rodesia', 'La minoría blanca declaró la independencia en 1965 para no compartir el poder.', 'Siguieron sanciones y una guerra de guerrillas hasta 1979. En 1980 ganó Robert Mugabe.', 'Haber luchado en esa guerra fue durante décadas la llave del poder.', ['descolonizacion'], ['e:Zimbabwe']],
[1983, '', 'Las matanzas de Matabelelandia', 'Mugabe temía al partido rival, fuerte entre los ndebele.', 'Una brigada mató a miles de civiles; las cifras van de 3.750 a 80.000.', 'Nadie ha sido juzgado. La herida entre las dos comunidades sigue abierta.', [], ['e:Zimbabwe']],
[2000, 'tierra', 'La toma de las granjas', 'La tierra seguía mal repartida y Mugabe perdía apoyo.', 'Desde 2000 se ocuparon las granjas de los blancos. Unas pasaron a campesinos y otras, a jefes del partido. La producción se hundió y la moneda perdió todo su valor.', 'Millones de personas emigraron. Aun así, pocos piden volver al reparto anterior.', [], ['e:Zimbabwe']]
],
debate: 'La reforma de la tierra divide a todos: justicia necesaria para unos, saqueo para otros. Estudios de campo muestran resultados mejores de lo que se dijo en algunas zonas y desastrosos en otras.' },

{ id: 'namibia', region: SUR, name: 'Namibia', code: 'NAM', polity: 'Namibia', at: [17.3, -22.3, 4],
today: 'Es un país casi vacío y una democracia estable. El inglés es la única lengua oficial, aunque la mitad de los hogares habla oshiwambo. El 88 % es cristiano, sobre todo luterano. Es de los más desiguales del mundo.',
sources: ['e:Namibia'],
steps: [
[1904, 'tierra', 'El primer genocidio del siglo', 'Los colonos alemanes quitaron tierra y ganado a hereros y namas, que se rebelaron.', 'El ejército alemán los empujó al desierto y los encerró en campos entre 1904 y 1908. Murieron la mayoría de los hereros y la mitad de los namas.', 'Alemania lo reconoció y en 2021 ofreció 1.100 millones de euros. Muchos descendientes piden negociar ellos mismos y recuperar tierras.', ['herero'], ['e:Herero and Nama genocide', 'e:Namibia']],
[1948, 'reparto', 'Bajo el apartheid', 'Sudáfrica recibió el territorio tras la Primera Guerra Mundial y no lo soltó.', 'Aplicó la segregación: cada pueblo en su reserva y pases para moverse.', 'Las ciudades conservan el plano de aquella separación.', ['apartheid'], ['e:Namibia', 'e:Apartheid']],
[1990, 'lenguas', 'Independencia en inglés', 'La guerrilla SWAPO luchó desde los años sesenta. La independencia llegó en 1990.', 'Se eligió el inglés, que casi nadie tenía como propio, para no favorecer al afrikáans ni a ningún pueblo.', 'Hay paz y prensa libre. Unos 4.000 granjeros tienen cerca de la mitad de la tierra cultivable.', [], ['e:Namibia']]
],
debate: 'Alemania habla de genocidio «desde la mirada actual» y evita la palabra reparaciones. Se discute también si aquello anticipó métodos del nazismo o si la comparación es forzada.' },

{ id: 'sudafrica', region: SUR, name: 'Sudáfrica', code: 'ZAF', polity: 'South Africa', at: [25, -29, 3.4],
today: 'Tiene doce lenguas oficiales. El 81 % de la población es negra, un 8 % mestiza, un 7 % blanca y casi un 3 %, de origen indio. El 85 % es cristiano. Es una democracia desde 1994 y uno de los países más desiguales del mundo.',
sources: ['e:South Africa'],
steps: [
[1652, 'lenguas', 'El Cabo y el afrikáans', 'La Compañía holandesa puso en 1652 una escala para sus barcos.', 'Llegaron colonos y esclavos de Indonesia, Madagascar y África. De esa mezcla salieron la población mestiza del Cabo y una lengua nueva, el afrikáans.', 'Lo hablan más mestizos que blancos. Los primeros libros en afrikáans se escribieron con letras árabes.', ['voc'], ['e:Afrikaans', 'e:South Africa']],
[1816, '', 'Shaka y los zulúes', 'Las sequías y el comercio aumentaron la lucha por la tierra.', 'Shaka creó un reino militar. Las guerras movieron a pueblos enteros por todo el sur de África.', 'El zulú es la lengua materna más hablada y el rey zulú conserva influencia.', ['zulu'], ['e:Zulu Kingdom', 'e:South Africa']],
[1886, 'tierra', 'Oro, minas y la ley de 1913', 'Los diamantes y el oro necesitaban mano de obra barata.', 'Los hombres negros vivían en barracones lejos de sus familias. La ley de tierras de 1913 les dejó como propiedad un 7 % del país.', 'Todavía hay familias partidas por el trabajo lejano. La mayor parte de la tierra privada sigue en manos blancas.', [], ['e:South Africa']],
[1948, 'estado', 'El apartheid', 'El nacionalismo afrikáner ganó las elecciones de 1948 con el lema de la separación.', 'La ley clasificó a cada persona por raza y decidió dónde vivía, estudiaba y amaba. Se expulsó a unos 3,5 millones de personas de sus casas.', 'Las ciudades siguen divididas por clase y color.', ['apartheid'], ['e:Apartheid', 'e:South Africa']],
[1976, 'lenguas', 'Soweto', 'El gobierno quiso imponer el afrikáans en las clases.', 'Los estudiantes salieron a la calle y la policía disparó. Murieron al menos 176 personas.', 'El 16 de junio es fiesta nacional. El afrikáans cargó con la imagen de lengua del opresor.', ['apartheid', 'mandela'], ['e:Apartheid']],
[1994, 'nacion', 'El país del arcoíris', 'Las protestas, las sanciones y el fin de la Guerra Fría forzaron a negociar.', 'Mandela, tras 27 años de cárcel, ganó en 1994. Una comisión escuchó a víctimas y culpables a cambio de verdad.', 'La libertad política llegó antes que la económica: cerca de un tercio no tiene empleo.', ['mandela', 'king'], ['e:South Africa', 'e:Nelson Mandela', 'e:Apartheid']]
],
debate: 'Muchos jóvenes creen que la transición perdonó demasiado y no tocó el dinero. Otros recuerdan que evitó una guerra civil. La reforma de la tierra es el punto donde chocan las dos ideas.' },

{ id: 'madagascar', region: SUR, name: 'Madagascar', code: 'MDG', polity: 'Madagascar', at: [46.8, -19, 4],
today: 'Su lengua, el malgache, es pariente de las de Indonesia, al otro lado del océano. Es también oficial el francés. La mayoría es cristiana y honra a la vez a los antepasados. En octubre de 2025 los militares tomaron el poder tras semanas de protestas.',
sources: ['e:Madagascar'],
steps: [
[[600, 'Desde el siglo VI'], 'lenguas', 'Navegantes de Indonesia', 'Gente de lengua austronesia cruzó el Índico en canoas con balancín.', 'Llevaron el arroz y su lengua. Hacia el siglo IX se unieron pueblos bantúes de África, con sus vacas.', 'Casi todos entienden una misma lengua. La cultura mezcla Asia y África en la casa, la comida y la música.', ['malgache', 'bantu'], ['e:Madagascar']],
[1820, 'mision', 'El reino merina', 'Los reyes merina, de las tierras altas, unieron dos tercios de la isla con armas y apoyo británico.', 'Misioneros protestantes pusieron la lengua en letras latinas. La reina Ranavalona los expulsó, y en 1869 su sucesora se bautizó.', 'Quedan la tensión entre las tierras altas y la costa, y unas iglesias muy fuertes.', [], ['e:Madagascar']],
[1896, 'europa', 'Colonia francesa', 'Francia se anexionó la isla en 1896 y desterró a la familia real.', 'Impuso trabajo forzado y plantaciones. El levantamiento de 1947 fue aplastado: quizá murieron 30.000 personas o más.', 'El 29 de marzo es día de duelo. El francés separa a quien ha estudiado del resto.', ['malgache1947'], ['e:Malagasy Uprising', 'e:Madagascar']],
[[1900, 'Costumbre viva'], 'estado', 'Bailar con los antepasados', 'Se cree que los muertos siguen cuidando de la familia.', 'En la famadihana se saca a los difuntos, se los envuelve en seda nueva y se baila con ellos. Reúne a parientes que viven lejos.', 'La Iglesia católica la acepta, muchos evangélicos no, y su coste la hace menos frecuente.', [], ['e:Famadihana']]
],
debate: 'Las cifras de 1947 van de 11.000 a más de 100.000 muertos. Se investiga aún cuándo llegaron las primeras personas: algunos hallazgos parecen muy anteriores a los navegantes indonesios.' }
);
})(window.PAISES);
