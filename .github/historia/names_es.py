"""Spanish names for the Cliopatria polities: exact names first, then patterns such as 'Kingdom of X'."""
import re

EXACT = dict(line.split('=', 1) for line in '''
British Empire=Imperio británico
Mongol Empire=Imperio mongol
Union of Soviet Socialist Republics=Unión Soviética
Russian Empire=Imperio ruso
Russian Republic=República Rusa
Republics of the Soviet Union=Repúblicas de la Unión Soviética
Russian State=Estado Ruso
Russian Federation=Federación Rusa
Tsardom of Russia=Zarato ruso
British Colonial Empire=Colonias británicas
French First Republic=Primera República francesa
French Second Republic=Segunda República francesa
French Third Republic=Tercera República francesa
French Fourth Republic=Cuarta República francesa
French Fifth Republic=Quinta República francesa
United States of America=Estados Unidos
Vichy France=Francia de Vichy
Spanish Empire=Imperio español
Umayyad Caliphate=Califato omeya
People's Republic of China=República Popular China
Brazilian Republic=República Brasileña
Unitary State of Brazil=Brasil (Estado Novo)
Federated Republic of Brazil=República Federativa de Brasil
Empire of China=Imperio de China
Commonwealth of Australia=Australia
Portuguese Empire=Imperio portugués
Abbasid Caliphate=Califato abasí
Abbasid Caliphate/Buyid Dynasty=Califato abasí / Dinastía búyida
Rashidun Caliphate=Califato ortodoxo
Empire of Japan=Imperio del Japón
Göktürk Khaganate=Kaganato köktürk
Eastern Göktürks=Köktürks orientales
Western Göktürks=Köktürks occidentales
Achaemenid Empire=Imperio aqueménida
Roman Empire=Imperio romano
Eastern Roman Empire=Imperio romano de Oriente
Western Roman Empire=Imperio romano de Occidente
Byzantine Empire=Imperio bizantino
Roman Republic=República romana
Roman Kingdom=Monarquía romana
Timurid Empire=Imperio timúrida
Northern Yuan=Yuan del Norte
Sasanian Empire=Imperio sasánida
Macedonian Empire=Imperio macedonio
British Raj=Raj británico
Golden Horde=Horda de Oro
White Horde=Horda Blanca
Blue Horde=Horda Azul
Nogai Horde=Horda de Nogái
Ptolemaic Kingdom=Reino ptolemaico
Ottoman Empire=Imperio otomano
British East India Company=Compañía Británica de las Indias Orientales
Dutch East India Company=Compañía Neerlandesa de las Indias Orientales
Great Seljuk Empire=Gran Imperio selyúcida
Seljuk Dynasty=Dinastía selyúcida
Khwarezmid Empire=Imperio jorezmita
Khwarezmid Dynasty=Dinastía jorezmita
Four Oirats=Cuatro Oirates
Oirat Confederation=Confederación oirate
Maurya Empire=Imperio maurya
Ilkhanate=Ilkanato
Uyghur Khaganate=Kaganato uigur
Rouran Khaganate=Kaganato rouran
Avar Khaganate=Kaganato ávaro
Tibetan Empire=Imperio tibetano
Tibetans=Tibetanos
Mughal Empire=Imperio mogol
Dzungar Khanate=Kanato zúngaro
First Mexican Empire=Primer Imperio mexicano
Second Mexican Empire=Segundo Imperio mexicano
Italian Africa=África italiana
British Africa=África británica
French Africa=África francesa
German Africa=África alemana
Portuguese Africa=África portuguesa
Afsharid Iran=Irán afsárida
Nazi Germany=Alemania nazi
Hephthalites=Heftalitas
Peru-Bolivian Confederation=Confederación Perú-Boliviana
Federated Republic of Mexico=Primera República Federal de México
Centralist Republic of Mexico=República Centralista de México
Second Federal Republic of Mexico=Segunda República Federal de México
Samanid Empire=Imperio samánida
Parthian Empire=Imperio parto
Kimek-Kipchak confederation=Confederación kimek-kipchak
Cuman-Kipchak Confederation=Confederación cumano-kipchak
Khedivate of Egypt=Jedivato de Egipto
Ghaznavid Empire=Imperio gaznávida
Five Dynasties and Ten Kingdoms=Cinco Dinastías y Diez Reinos
Seleucid Empire=Imperio seléucida
Safavid Dynasty=Dinastía safávida
Argentine Republic=Argentina
Argentine Confederation=Confederación Argentina
Communist Party of China=Partido Comunista de China
Chinese Communists=Comunistas chinos
Khalkha Mongols=Mongoles jalja
Muhammad Ali Dynasty=Dinastía de Mehmet Alí
East Africa Protectorate=Protectorado de África Oriental
Gupta Empire=Imperio gupta
Grand Principality of Moscow=Gran Principado de Moscú
Free French=Francia Libre
Belgian Congo=Congo Belga
Mahdist State=Estado mahdista
People's Democratic Republic of Algeria=Argelia
Democratic Republic of the Congo=República Democrática del Congo
Emirate of Diriyah=Emirato de Diriyah
Kushan Empire=Imperio kushán
Eastern Kushans=Kushanes orientales
Western Kushans=Kushanes occidentales
Median Kingdom=Reino medo
Estado Novo=Estado Novo (Portugal)
Portuguese Republic=República Portuguesa
Durrani Empire=Imperio durrani
Great Jin=Gran Jin
Inca Empire=Imperio inca
Netherlands=Países Bajos
Ayyubid Sultanate=Sultanato ayubí
Dutch East Indies=Indias Orientales Neerlandesas
Fatimid Caliphate=Califato fatimí
Almoravid Dynasty=Imperio almorávide
Almohad Caliphate=Califato almohade
Hunnic Empire=Imperio huno
Huns=Hunos
Mamluk Sultanate=Sultanato mameluco
Mamluk Dynasty=Dinastía mameluca de Delhi
Qajar Dynasty=Dinastía kayar
Shaybanids=Shaybánidas
Confederate States of America=Estados Confederados de América
Scythia=Escitia
Río de la Plata=Provincias Unidas del Río de la Plata
Eighteen Kingdoms=Dieciocho Reinos
Kingdom of Hejaz and Nejd=Reino del Hiyaz y Nejd
Warring States China=Reinos Combatientes de China
Warring States Japan=Japón Sengoku
Islamic Republic of Iran=República Islámica de Irán
Pahlavi Dynasty=Dinastía Pahlaví
Libyan Arab Republic=República Árabe Libia
Great Socialist People's Libyan Arab Jamahiriya=Yamahiriya Árabe Libia
State of Libya=Libia
Novgorod Republic=República de Nóvgorod
Pskov Republic=República de Pskov
Mongolian People's Republic=República Popular de Mongolia
Great Mongol State=Gran Estado Mongol
Moghulistan=Mogolistán
Eastern Moghulistan=Mogolistán Oriental
Western Moghulistan=Mogolistán Occidental
Indo-Scythians=Indoescitas
Indo-Greeks=Indogriegos
Indo-Parthians=Indopartos
Indo-Sasanian Empire=Imperio indosasánida
Mali Federation=Federación de Malí
Assyrian Egypt=Egipto asirio
German Empire=Imperio alemán
Republic of New Granada=República de la Nueva Granada
New Granada=Nueva Granada
Neo-Assyrian Empire=Imperio neoasirio
Neo-Babylonian Empire=Imperio neobabilónico
Neo-Hittite states=Estados neohititas
Greco-Bactrian Kingdom=Reino grecobactriano
Kingdom of the Franks=Reino de los francos
Carolingian Empire=Imperio carolingio
Merovingian Empire=Reino merovingio
Kara-Khanids=Qarajánidas
Eastern Kara-Khanids=Qarajánidas orientales
Western Karakhanid Khanate=Kanato qarajánida occidental
Kara-Khitans=Kara-Kitai
Buyid Dynasty=Dinastía búyida
First French Empire=Primer Imperio francés
Second French Empire=Segundo Imperio francés
First French colonial empire=Primer imperio colonial francés
Kalmar Union=Unión de Kalmar
Maratha Empire=Imperio maratha
People's Republic of Angola=Angola
Granadine Confederation=Confederación Granadina
United States of Colombia=Estados Unidos de Colombia
Holy Roman Empire=Sacro Imperio Romano Germánico
Holy Roman Empire Minor States=Estados menores del Sacro Imperio
United Arab Republic=República Árabe Unida
Kievan Rus'=Rus de Kiev
British Gold Coast=Costa de Oro británica
Dutch Gold Coast=Costa de Oro neerlandesa
Danish Gold Coast=Costa de Oro danesa
West Franks=Francia Occidental (francos)
East Franks=Francia Oriental (francos)
House of Oldenburg=Casa de Oldemburgo
Zengid Dynasty=Dinastía zanguí
Ethiopian Empire=Imperio etíope
Harsha's Empire=Imperio de Harsha
House of Jagiellon=Dinastía Jagellón
Third Saudi State=Tercer Estado saudí
Palmyrene Empire=Imperio de Palmira
Polish-Lithuania Kingdom=Mancomunidad polaco-lituana
Polish-Lithuanian Commonwealth=República de las Dos Naciones
Swedish Empire=Imperio sueco
Islamic Republic of Pakistan=Pakistán
Arab Republic of Egypt=República Árabe de Egipto
Spring and Autumn States=Estados de Primavera y Otoño
First Spanish Republic=Primera República Española
Second Spanish Republic=Segunda República Española
Francoist Spain=España franquista
Spanish Nationalists=Bando sublevado (España)
British Cape Colony=Colonia del Cabo británica
Dutch Cape Colony=Colonia del Cabo neerlandesa
Tulunids=Tuluníes
Kidarites=Kidaritas
Khmer Empire=Imperio jemer
Khmer Rouge=Jemeres Rojos
Austria-Hungary=Imperio austrohúngaro
Federal Republic of Nigeria=Nigeria
Ottoman Tripolitania=Tripolitania otomana
Kingdom of Germany=Reino de Alemania
Bourbon Kingdom of France=Reino de Francia (Borbones)
Western Satraps=Sátrapas occidentales
Saadi Sultanate=Sultanato saadí
Grand Duchy of Lithuania=Gran Ducado de Lituania
Iberian Union=Unión Ibérica
Austrian Empire=Imperio austríaco
United Kingdoms of Sweden and Norway=Reinos Unidos de Suecia y Noruega
Khazaria=Jazaria
Sokoto Caliphate=Califato de Sokoto
French Indochina=Indochina francesa
Pro-Swedish Poland=Polonia prosueca
French Directory=Directorio francés
French Consulate=Consulado francés
Indus Valley Civilization=Civilización del valle del Indo
Habsburg Monarchy=Monarquía de los Habsburgo
House of Habsburg=Casa de Habsburgo
Pro-Habsburg Spain=España austracista
Marinid Sultanate=Sultanato meriní
Uqaylid Dynasty=Dinastía uqaylí
Gallic Empire=Imperio galo
Jalayirid Sultanate=Sultanato yalayerí
New Kingdom of Egypt=Imperio Nuevo de Egipto
Middle Kingdom of Egypt=Imperio Medio de Egipto
Old Kingdom of Egypt=Imperio Antiguo de Egipto
Early Dynastic Period of Egypt=Período arcaico de Egipto
Lower Egypt=Bajo Egipto
Upper Egypt=Alto Egipto
Hyksos=Hicsos
Protectorate of the Western Regions=Protectorado de las Regiones Occidentales
Dutch Republic=República neerlandesa
Batavian Republic=República Bátava
Napoleonic Batavia Republic=República Bátava (napoleónica)
Visigothic Kingdom=Reino visigodo
Visigoths=Visigodos
Ostrogothic Kingdom=Reino ostrogodo
Ostrogoths=Ostrogodos
Goths=Godos
Gothia=Gotia
Emirate of Jabal Shammar=Emirato de Yebel Shammar
Union of Myanmar=Myanmar
Burma=Birmania
Songhai Empire=Imperio songhai
Mali Empire=Imperio de Malí
Ghana Empire=Imperio de Ghana
Federal Republic of Somalia=Somalia
Afghanistan Mujahideen=Muyahidines de Afganistán
Syrian Mujahideen=Muyahidines sirios
Denmark-Norway=Dinamarca-Noruega
Denmark-England=Dinamarca-Inglaterra
North Sea Empire=Imperio del mar del Norte
Central African Republic=República Centroafricana
South Sudan=Sudán del Sur
Federal League=Liga Federal (Artigas)
Haudenosaunee=Confederación iroquesa
Caliphate of Córdoba=Califato de Córdoba
Taliban=Talibanes
Anti-Kuomintang Coalition=Coalición contra el Kuomintang
Arab Federation=Federación Árabe
Crown of Castile=Corona de Castilla
Crown of Aragon=Corona de Aragón
Akkadian Empire=Imperio acadio
Ukrainian People's Republic=República Popular Ucraniana
Old Kingdom of Norway=Antiguo Reino de Noruega
Kingdom of Lysimachus=Reino de Lisímaco
Xionites=Xionitas
Weimar Republic=República de Weimar
Territory of Papua and New Guinea=Territorio de Papúa y Nueva Guinea
Western Xia=Xia occidental
Oghuz Turks=Turcos oguz
Tokugawa Shogunate=Shogunato Tokugawa
Ashikaga Shogunate=Shogunato Ashikaga
Kamakura Shogunate=Shogunato Kamakura
Kenmu Restoration=Restauración Kenmu
Iraqi Republic=República de Irak
Carthage=Cartago
North German Confederation=Confederación Alemana del Norte
German Confederation=Confederación Germánica
Confederation of the Rhine=Confederación del Rin
Emirate of Córdoba=Emirato de Córdoba
United Provinces of Central America=Provincias Unidas del Centro de América
First Bulgarian Empire=Primer Imperio búlgaro
Second Bulgarian Empire=Segundo Imperio búlgaro
Scandinavian minor kingdoms=Reinos menores escandinavos
Angevin Empire=Imperio angevino
Angevins=Angevinos
Yenisei Kyrgyz=Kirguises del Yeniséi
Vandals=Vándalos
Vandal Kingdom=Reino vándalo
Viking settlements=Asentamientos vikingos
Norse=Nórdicos
Norse Greenland=Groenlandia nórdica
Panthay Rebellion=Rebelión panthay
Halych-Volhynia occupation=Ocupación de Hálych-Volinia
Magyars=Magiares
Sikh Empire=Imperio sij
Sikh Confederacy=Confederación sij
Sikhs=Sijs
Zimbabwe Rhodesia=Zimbabue Rodesia
Sharifian Empire=Imperio jerifiano
Wattasid Dynasty=Dinastía watásida
Shan States=Estados Shan
Nawabs of Bengal=Nababs de Bengala
Nawab of Awadh=Nabab de Awadh
Lotharingia=Lotaringia
Mayan City-States=Ciudades-Estado mayas
Later Mayan City-States=Ciudades-Estado mayas tardías
Itza Mayans=Mayas itzáes
Rasulid Dynasty=Dinastía rasúlida
Second Polish Republic=Segunda República polaca
Taifas of Iberia=Reinos de taifas
Muzaffarids=Muzafáridas
Sultanate of Rum=Sultanato de Rum
Federated Republic of Germany=República Federal de Alemania
Federal Republic of Germany=Alemania Occidental (RFA)
German Democratic Republic=República Democrática Alemana
Taiping Heavenly Kingdom=Reino Celestial Taiping
Provisional Priamurye Government=Gobierno Provisional del Priamurie
Commonwealth of England=Mancomunidad de Inglaterra
Commonwealth of Nations=Mancomunidad de Naciones
United Kingdom=Reino Unido
Turk Shahis=Turk Shahi
Bornu Empire=Imperio de Bornu
Empire of Kanem=Imperio de Kanem
Socialist Republic of Vietnam=Vietnam
Democratic Republic of Vietnam=República Democrática de Vietnam
Republic of Vietnam=Vietnam del Sur
Himyarite Kingdom=Reino himyarita
Hittites=Hititas
Sultanate of Muscat and Oman=Sultanato de Mascate y Omán
South African Republic=República Sudafricana (Transvaal)
Free Orange State=Estado Libre de Orange
People's Democratic Republic of Yemen=Yemen del Sur
Yemen Arab Republic=República Árabe de Yemen
Mexicans=Mexicanos
Late Pallava Empire=Imperio pallava tardío
Old Great Bulgaria=Antigua Gran Bulgaria
Volga Bulgaria=Bulgaria del Volga
Riograndense Republic=República Riograndense
Nalyvaiko Uprising=Levantamiento de Nalyvaiko
Great Moravia=Gran Moravia
Salian Franks=Francos salios
Ripuarian Franks=Francos ripuarios
East Turkestan Republic=República del Turquestán Oriental
Hungarian Nationalists=Nacionalistas húngaros
Italian Nationalists=Nacionalistas italianos
Cuban Nationalists=Independentistas cubanos
Ghassanids=Gasánidas
Lakhmid Kingdom=Reino lájmida
Jesuit Reducciones=Reducciones jesuíticas
Lydia=Lidia
Kharijites=Jariyíes
Fihrids=Fihríes
Socialist Federal Republic of Yugoslavia=Yugoslavia socialista
New France=Nueva Francia
New Netherland=Nuevos Países Bajos
New Sweden=Nueva Suecia
Canada=Canadá
New Zealand=Nueva Zelanda
New Caledonia=Nueva Caledonia
New Hebrides=Nuevas Hébridas
Kingdom of the Suebi=Reino suevo
Heian Japan=Japón Heian
Asuka Japan=Japón Asuka
Nara Japan=Japón Nara
Water Chenla=Chenla de Agua
Land Chenla=Chenla de Tierra
Nicaean Empire=Imperio de Nicea
Latin Empire=Imperio latino
Empire of Trebizond=Imperio de Trebisonda
Empire of Thessalonica=Imperio de Tesalónica
State of Buenos Aires=Estado de Buenos Aires
Socialist Republic of Romania=República Socialista de Rumanía
Korean Empire=Imperio coreano
Korean Jin=Jin (Corea)
Communist Laos=Laos comunista
English Colonial Empire=Imperio colonial inglés
Babylonia=Babilonia
Alans=Alanos
Kingdom of the Lombards=Reino lombardo
Kingdoms of the Lombards=Reinos lombardos
Lombards=Lombardos
Kingdom of the Gepids=Reino de los gépidos
Mauretania=Mauritania (Antigüedad)
Minaeans=Mineos
Upper Burgundy=Alta Borgoña
Lower Burgundy=Baja Borgoña
Kingdom of Lower Burgundy=Reino de la Baja Borgoña
Burgundian Kingdom=Reino burgundio
Regency of Algiers=Regencia de Argel
French Algeria=Argelia francesa
Samo's Empire=Imperio de Samo
Aztec Triple Alliance=Triple Alianza azteca
French Mandate for Syria and Lebanon=Mandato francés de Siria y Líbano
Greek City-States=Ciudades-Estado griegas
Greek Colonies=Colonias griegas
Phoenician Colonies=Colonias fenicias
Phoenician Empire=Fenicia y sus colonias
Italian City-States=Ciudades-Estado italianas
Sumerian City-States=Ciudades-Estado sumerias
Pyu City-States=Ciudades-Estado pyu
Brythonic Kingdoms=Reinos britónicos
Brythons=Britanos
Breton Kingdoms=Reinos bretones
Khanates of the Caucasus=Kanatos del Cáucaso
Caucasian Imamate=Imanato del Cáucaso
Teutonic Order=Orden Teutónica
Mitanni=Mitani
Phrygia=Frigia
Syrian Arab Republic=República Árabe Siria
Second Syrian Republic=Segunda República siria
Serbian Empire=Imperio serbio
Ashanti Empire=Imperio asante
Omani Slave Coast=Costa omaní de África Oriental
People's Republic of Kampuchea=República Popular de Kampuchea
Kashmir and Jammu=Jammu y Cachemira
Kashmiri Sultanate=Sultanato de Cachemira
Oriental Republic of Uruguay=Uruguay
Ankhwennefer=Rebelión de Anjunnefer
Trịnh lords=Señores Trịnh
Nguyễn lords=Señores Nguyễn
Antigonid Macedonia=Macedonia antigónida
Unified Silla=Silla unificada
Netherlands Antilles=Antillas Neerlandesas
Serbia-Montenegro=Serbia y Montenegro
Atropatene=Atropatene
Czechoslovakia=Checoslovaquia
Eastern Hungarian Kingdom=Reino de Hungría Oriental
People's Republic of Bangladesh=Bangladés
Malaya=Malaca británica (Malaya)
Federation of Malaya=Federación Malaya
Anglo-Saxon England=Inglaterra anglosajona
Norman England=Inglaterra normanda
Norman Italy=Italia normanda
Guayaquil Junta=Junta de Guayaquil
Democratic People's Republic of Korea=Corea del Norte
Republic of Korea=Corea del Sur
United Principalities of Moldavia and Wallachia=Principados Unidos de Moldavia y Valaquia
State of Eritrea=Eritrea
Nabataeans=Nabateos
Don Cossacks=Cosacos del Don
Zaporozhian Cossacks=Cosacos de Zaporiyia
Brandenburg-Prussia=Brandeburgo-Prusia
Communist Cuba=Cuba socialista
Greek junta=Dictadura de los Coroneles (Grecia)
First Hellenic Republic=Primera República helénica
Second Hellenic Republic=Segunda República helénica
Third Hellenic Republic=Tercera República helénica
Bavarians=Bávaros
Laomedon=Laomedonte
Perdiccas=Pérdicas
Polyperchon=Poliperconte
Livonian Conference=Confederación livona
Livonian Brothers of the Sword=Hermanos Livonios de la Espada
Cyrenaica=Cirenaica
Poles=Polanos
Icelandic Commonwealth=Mancomunidad Islandesa
Kingdom of the Iberians=Reino de los íberos (Georgia)
Caucasian Iberia=Iberia caucásica
Caucasian Albania=Albania caucásica
People's Republic of Bulgaria=República Popular de Bulgaria
French Louisiana=Luisiana francesa
French India=India francesa
Danish India=India danesa
Odrysian Kingdom=Reino odrisio
Portuguese Colonies=Colonias portuguesas
Portuguese Ceylon=Ceilán portugués
Dutch Ceylon=Ceilán neerlandés
British Ceylon=Ceilán británico
Ceylon kingdoms=Reinos de Ceilán
Bagratid Armenia=Armenia bagrátida
Trưng sisters=Hermanas Trưng
Sloboda Ukraine=Ucrania Libre (Slobozhánshchina)
Chimu Empire=Imperio chimú
Independent State of Croatia=Estado Independiente de Croacia
Hungarian People's Republic=República Popular de Hungría
Kingdom of the Two Sicilies=Reino de las Dos Sicilias
Kingdom of Naples (Napoleonic)=Reino de Nápoles (napoleónico)
Kingdom of Italy (Napoleonic)=Reino de Italia (napoleónico)
Italian Republic (Napoleonic)=República Italiana (napoleónica)
Thracian Kingdom=Reino tracio
State of Israel=Israel
Azerbaijan Democratic Republic=República Democrática de Azerbaiyán
Galatia=Galacia (Anatolia)
Second Republic of Austria=Segunda República austríaca
Moravian Serbia=Serbia del Morava
Irish Free State=Estado Libre Irlandés
Éire=Irlanda
Irish Catholic Confederation=Confederación Católica Irlandesa
Serbian Despots=Despotado de Serbia
House of Bourbon=Casa de Borbón
Trucial States=Estados de la Tregua
United Arab Emirates=Emiratos Árabes Unidos
Mycenaean Greece=Grecia micénica
Minoan civilization=Civilización minoica
Greek Dark Ages=Edad Oscura griega
Zapotec Civilization=Civilización zapoteca
Olmec Civilization=Civilización olmeca
Classic Veracruz Culture=Cultura de Veracruz clásico
Toltec=Toltecas
Puebloans - Chaco Regional System=Pueblo ancestrales (Chaco)
Puebloans - Aztec Regional System=Pueblo ancestrales (Aztec)
Albanian Principalities=Principados albaneses
Etruscans=Etruscos
Sabaeans=Sabeos
Qarmatians=Cármatas
Danelaw=Danelaw
Armenian Kingdom of Cilicia=Reino armenio de Cilicia
House of Savoy=Casa de Saboya
House of Hohenstaufen=Casa de Hohenstaufen
House of Valois-Anjou=Casa de Valois-Anjou
Capetian House of Anjou=Casa capeta de Anjou
House of Anjou-Sicily=Casa de Anjou-Sicilia
House of Ascania=Casa de Ascania
House of Luxembourg=Casa de Luxemburgo
House of Wittelsbach=Casa de Wittelsbach
House of Tocco=Casa de Tocco
House of Khalifa=Casa de Jalifa
Polish Armed Forces=Fuerzas Armadas polacas
Duchies of Poland=Ducados de Polonia
Illyrian Kingdom=Reino ilirio
Nayaks of Madurai=Nayaks de Madurai
Nayaks of Thanjavur=Nayaks de Thanjavur
Swiss Confederation=Confederación Suiza
Helvetic Republic=República Helvética
Papal States=Estados Pontificios
Cimmerian Bosporus=Reino del Bósforo
Union of Utrecht=Unión de Utrecht
Theban Hegemony=Hegemonía tebana
Second Athenian League=Segunda Liga ateniense
Athenian Coalition=Coalición ateniense
Peloponnesian League=Liga del Peloponeso
Achaean League=Liga aquea
Aetolian League=Liga etolia
Boeotian League=Liga beocia
Yugoslav Partisans=Partisanos yugoslavos
Phoenicia=Fenicia
Sovereign Principality of the United Netherlands=Principado Soberano de los Países Bajos
Thuringian states=Estados turingios
Second Empire of Haiti=Segundo Imperio de Haití
Saint-Domingue=Saint-Domingue (Haití francés)
Revolutionary Roman Republic=República Romana (1798)
Vermont Republic=República de Vermont
California Republic=República de California
Corsican Republic=República Corsa
People's Socialist Republic of Albania=República Popular Socialista de Albania
Zululand=Zululandia
North West Company=Compañía del Noroeste
Former Yugoslav Republic of Macedonia=Macedonia del Norte
British Overseas Territories=Territorios británicos de ultramar
Free County of Burgundy=Condado libre de Borgoña
Commonwealth of The Bahamas=Bahamas
Commonwealth of Dominica=Dominica
Kingdom of the Isles=Reino de las Islas
Obotrites=Obodritas
France Antarctique=Francia Antártica
Philistia=Filistea
Catalan Company=Compañía Catalana
Republic of the Rif=República del Rif
Patriarchate of Aquileia=Patriarcado de Aquilea
Frisians=Frisones
Magna Frisia=Magna Frisia
Russian-occupied territories=Territorios ocupados por Rusia
Rajahnate of Cebu=Rajanato de Cebú
Cretan State=Estado de Creta
Emirate of Crete=Emirato de Creta
Palestinians=Palestinos
Gaza/Hamas=Gaza (Hamás)
Turkish Republic of Northern Cyprus=República Turca del Norte de Chipre
Cyprus Condominium=Condominio de Chipre
People's Republic of Zanzibar=República Popular de Zanzíbar
Sultan of Yogyakarta=Sultanato de Yogyakarta
Surakarta Sunanate=Sunanato de Surakarta
Huguenots=Hugonotes
Commune of the Zealots=Comuna de los Zelotes
Domain of Rhodes=Dominio de Rodas
Mamertines=Mamertinos
Isle of Man=Isla de Man
Tangier International Zone=Zona internacional de Tánger
Kingdom of England=Reino de Inglaterra
Kingdom of Great Britain=Reino de Gran Bretaña
Colony of Natal=Colonia de Natal
Freetown Colony=Colonia de Freetown
French Colony of Guiana=Guayana Francesa
Kingdom of Israel=Reino de Israel
Kingdom of Bosnia=Reino de Bosnia
Mahan confederacy=Confederación Mahan
Byeonhan confederacy=Confederación Byeonhan
Kaya confederacy=Confederación Gaya
Shang Dynasty=Dinastía Shang
Tây Sơn Dynasty=Dinastía Tây Sơn
Principality of Hungary=Principado de Hungría
Molossians=Molosos
Early Cholas=Primeros Chola
Early Cheras=Primeros Chera
Early Pandyas=Primeros Pandya
Early Balinese Kingdoms=Primeros reinos balineses
Zaydi Alid dynasties=Dinastías alíes zaidíes
Principality of Orange=Principado de Orange
Sultanate of Hobyo=Sultanato de Hobyo
Magadha - Shaishunaga Dynasty=Magadha (dinastía Shishunaga)
Magadha - Haryanka Dynasty=Magadha (dinastía Haryanka)
Kedah-Perlis District=Distrito de Kedah-Perlis
Barghawata Conference=Confederación Barghawata
Tuyuhun=Tuyuhun
Kuomintang=Kuomintang
Judea=Judea
Mosquito Kingdom=Reino Misquito
Principality of Upper Hungary=Principado de la Alta Hungría
Kingdom of Africa=Reino de África (normando)
Saint Vincent=San Vicente y las Granadinas
Saint Kitts=San Cristóbal y Nieves
Saint Lucia=Santa Lucía
Antigua and Barbuda=Antigua y Barbuda
Micronesia=Micronesia
Grenada=Granada (Caribe)
Kingdom of Syrmia=Reino de Sirmia
Duchy of the Archipelago=Ducado del Archipiélago
Kingdom of Hawaï'i=Reino de Hawái
Republic of Hawai'i=República de Hawái
Republic of the Rio Grande=República del Río Grande
Republic of Côte d'Ivoire=Costa de Marfil
Republic of the Congo=República del Congo
Republic of India=República de la India
Republic of Peru=República del Perú
Republic of the Niger=Níger
Republic of Chad=República del Chad
Republic of Ecuador=República del Ecuador
Republic of Sudan=República del Sudán
Kingdom of Hejaz=Reino del Hiyaz
Kingdom of Pontus=Reino del Ponto
Hamdanid Emirates=Emiratos hamdánidas
Eastern Ganga Kingdom=Reino Ganga oriental
Later Western Liang=Liang Occidental Posterior
Early Lý Dynasty=Dinastía Lý anterior
Hyderabad State=Estado de Hyderabad
Cisalpine Republic=República Cisalpina
Cispadane Republic=República Cispadana
Ambrosian Republic=República Ambrosiana
Septinsular Republic=República de las Siete Islas
Ligurian Republic=República Ligur
Chechen Republic=República Chechena
Natalia Republic=República de Natalia
Duchy of Courland=Ducado de Curlandia
Principality of Abkhazia=Principado de Abjasia
Electorate of Trier=Electorado de Tréveris
County of Auvergne=Condado de Auvernia
Qatar Dynasty=Dinastía de Catar
Duchy of Saint Sava=Ducado de San Sava
First Sealand Dynasty=Primera dinastía del País del Mar
Kingdom of East Anglia=Reino de Anglia Oriental
Comtat Venaissin=Condado Venaissin
São Tomé and Príncipe=Santo Tomé y Príncipe
Kamerun=Camerún alemán
Kingdom of Arles=Reino de Arlés
Kathmandu=Katmandú
Palau=Palaos
Curaçao=Curazao
Sur Empire=Imperio suri
Saxe-Coburg and Gotha=Sajonia-Coburgo y Gotha
Saxe-Altenburg=Sajonia-Altemburgo
Grand Duchy of Saxe-Weimar-Eisenach=Gran Ducado de Sajonia-Weimar-Eisenach
Thanjavur Maratha Kingdom=Reino maratha de Thanjavur
Ramadanid Emirate=Emirato ramadánida
Duchy of Mecklenburg=Ducado de Mecklemburgo
Duchy of Wrocław=Ducado de Breslavia
Bani Khalid Emirate=Emirato de los Bani Jálid
Vakataka Kingdom=Reino vakataka
Taifa of Santa Maria do Algarve=Taifa de Santa María del Algarve
Danishmendids=Danisméndidas
Idrisids=Idrisíes
Injuids=Inyuíes
Chobanids=Chobánidas
Chola Empire=Imperio chola
Pala Empire=Imperio pala
Nanda Empire=Imperio nanda
'''.strip().splitlines())

PLACES = dict(pair.split('=') for pair in (
    'Germany=Alemania|Spain=España|France=Francia|England=Inglaterra|Scotland=Escocia|Norway=Noruega|Sweden=Suecia|'
    'Denmark=Dinamarca|Greenland=Groenlandia|Iceland=Islandia|Finland=Finlandia|Poland=Polonia|Hungary=Hungría|'
    'Romania=Rumanía|Bulgaria=Bulgaria|Greece=Grecia|Italy=Italia|Naples=Nápoles|Sicily=Sicilia|Sardinia=Cerdeña|'
    'Croatia=Croacia|Slovenia=Eslovenia|Slovakia=Eslovaquia|Bohemia=Bohemia|Belgium=Bélgica|Turkey=Turquía|Egypt=Egipto|'
    'Syria=Siria|Iraq=Irak|Yemen=Yemen|Hejaz=Hiyaz|Nejd=Nejd|Saudi Arabia=Arabia Saudí|Jordan=Jordania|Lebanon=Líbano|'
    'Japan=Japón|Brazil=Brasil|Peru=Perú|Mexico=México|Panama=Panamá|Haiti=Haití|Dominican Republic=República Dominicana|'
    'Kazakhstan=Kazajistán|Uzbekistan=Uzbekistán|Turkmenistan=Turkmenistán|Tajikistan=Tayikistán|Kyrgyzstan=Kirguistán|'
    'Afghanistan=Afganistán|South Africa=Sudáfrica|Ethiopia=Etiopía|Kenya=Kenia|Botswana=Botsuana|Zimbabwe=Zimbabue|'
    'Rhodesia=Rodesia|Cameroon=Camerún|Tunisia=Túnez|Tunis=Túnez|Morocco=Marruecos|Algeria=Argelia|Libya=Libia|Mali=Malí|Chad=Chad|the Niger=Níger|'
    'Thailand=Tailandia|Cambodia=Camboya|Malaysia=Malasia|Singapore=Singapur|Singapura=Singapura|the Philippines=Filipinas|'
    'Cyprus=Chipre|Jerusalem=Jerusalén|Kush=Kush|Armenia=Armenia|Axum=Aksum|Khotan=Jotán|Nepal=Nepal|Bhutan=Bután|Bengal=Bengala|'
    'Castile=Castilla|Aragon=Aragón|León=León|Navarre=Navarra|Majorca=Mallorca|Catalonia=Cataluña|Barcelona=Barcelona|'
    'Seville=Sevilla|Zaragoza=Zaragoza|Córdoba=Córdoba|Aquitaine=Aquitania|Burgundy=Borgoña|Brittany=Bretaña|Normandy=Normandía|'
    'Gascony=Gascuña|Toulouse=Tolosa|Flanders=Flandes|Holland=Holanda|Brabant=Brabante|Luxembourg=Luxemburgo|Lorraine=Lorena|Savoy=Saboya|'
    'Milan=Milán|Venice=Venecia|Genoa=Génova|Florence=Florencia|Tuscany=Toscana|Amalfi=Amalfi|Ragusa=Ragusa|Benevento=Benevento|'
    'Bavaria=Baviera|Saxony=Sajonia|Prussia=Prusia|Hanover=Hannover|Brandenburg=Brandeburgo|Thuringia=Turingia|Hesse=Hesse|'
    'Silesia=Silesia|Pomerania=Pomerania|Moravia=Moravia|Styria=Estiria|Austria=Austria|Salzburg=Salzburgo|Masovia=Mazovia|'
    'Greater Poland=Gran Polonia|Warsaw=Varsovia|Kraków=Cracovia|Krakow=Cracovia|Danzig=Dánzig|Lübeck=Lübeck|Hamburg=Hamburgo|Bremen=Bremen|'
    'Frankfurt=Fráncfort|Kiev=Kiev|Ukraine=Ucrania|Belarus=Bielorrusia|Lithuania=Lituania|Latvia=Letonia|Moldavia=Moldavia|'
    'Moldova=Moldavia|Wallachia=Valaquia|Transylvania=Transilvania|Serbia=Serbia|Montenegro=Montenegro|Yugoslavia=Yugoslavia|'
    'Epirus=Epiro|Achaea=Acaya|Athens=Atenas|Antioch=Antioquía|Tripoli=Trípoli|Edessa=Edesa|Thessalonica=Tesalónica|'
    'Pontus=Ponto|Cappadocia=Capadocia|Bithynia=Bitinia|Pergamon=Pérgamo|Commagene=Comagene|Osroene=Osroene|Adiabene=Adiabene|'
    'Gordyene=Corduena|Sophene=Sofene|Numidia=Numidia|Urartu=Urartu|Judah=Judá|Kazan=Kazán|Astrakhan=Astracán|Khiva=Jiva|Bukhara=Bujará|Kokand=Kokand|'
    'Sibir=Sibir|Smolensk=Smolensk|Muscat=Mascate|Oman=Omán|Brunei=Brunéi|Johor=Johor|Malacca=Malaca|Aceh=Aceh|Zanzibar=Zanzíbar|'
    'Darfur=Darfur|Kongo=Kongo|Rwanda=Ruanda|Djibouti=Yibuti|Guinea-Bissau=Guinea-Bisáu|Equatorial Guinea=Guinea Ecuatorial|'
    'Trinidad and Tobago=Trinidad y Tobago|Papua New Guinea=Papúa Nueva Guinea|Solomon Islands=Islas Salomón|Fiji=Fiyi|'
    'Texas=Texas|Baja California=Baja California|Neustria=Neustria|Soissons=Soissons|Alamannia=Alamania|Westphalia=Westfalia|'
    'Etruria=Etruria|Alba=Alba|Granada=Granada|Toledo=Toledo|Badajoz=Badajoz|Kashmir=Cachemira|Tibet=Tíbet|'
    'The Gambia=Gambia|Cabo Verde=Cabo Verde|Benin=Benín|Gabon=Gabón|Azerbaijan=Azerbaiyán|East Timor=Timor Oriental|'
    'Netherlands=Países Bajos|Czech Republic=República Checa|Bosnia and Herzegovina=Bosnia y Herzegovina|Bahrain=Baréin|Qatar=Catar|'
    'Sierra Leone=Sierra Leona|Mauritius=Mauricio|Belize=Belice|Swaziland=Suazilandia|Eswatini=Esuatini|Lesotho=Lesoto|Malawi=Malaui|'
    'Rhodes=Rodas|Thessaly=Tesalia|Paphlagonia=Paflagonia|Colchis=Cólquida|Lazica=Lázica|Assyria=Asiria|Malta=Malta|Albania=Albania|'
    'Dauphiné=Delfinado|Bessarabia=Besarabia|Carantania=Carantania|Crimean=Crimea|Champagne=Champaña|Provence=Provenza|'
    'the Rhine=Rin|San Marino=San Marino|Andorra=Andorra|Monaco=Mónaco|Liechtenstein=Liechtenstein|Suriname=Surinam|'
    'Asturias=Asturias|Galicia=Galicia|Pamplona=Pamplona|Portugal=Portugal|Wessex=Wessex|Mann=Man|Parma and Piacenza=Parma y Plasencia|'
    'Modena and Reggio=Módena y Reggio|Volhynia=Volinia|Galicia-Volhynia=Galitzia-Volinia|Chernigov=Chernígov|Oldenburg=Oldemburgo|'
    'Saltés and Huelva=Saltés y Huelva|Valona and Kanina=Valona y Kanina|Turov and Pinsk=Túrov y Pinsk|Waldeck and Pyrmont=Waldeck y Pyrmont|'
    'Cirebon=Cirebón|Sarawak=Sarawak|Philippines=Filipinas|Mysore=Mysore|Cilicia=Cilicia|Artois=Artois|Lower Burgundy=Baja Borgoña'
).split('|'))

# Adjectives that Spanish does not keep in the English form: '<name> Empire', '<name> Dynasty'...
ADJECTIVES = dict(pair.split('=') for pair in (
    'Khalji=Jalyi|Saffarid=safárida|Ghurid=gúrida|Tahirid=tahírida|Hamdanid=hamdánida|Rustamid=rustamí|Aghlabid=aglabí|'
    'Hafsid=hafsí|Hammadid=hammadí|Zirid=zirí|Zayyanid=ziyánida|Ziyadid=ziyadí|Najahid=najahí|Sajid=sáyida|Ziyarid=ziyárida|'
    'Dabuyid=dabúyida|Sulayhid=sulayhí|Antigonid=antigónida|Uyunid=uyuní|Jarwanid=yarwánida|Yarubid=yarubí|Nabhani=nabhaní|'
    'Balinese=balinés|Zagwe=zagüe|Sayyid=sayyid|Gutian=guti|Burmese=birmano|Crimean=de Crimea|Astrakhan=de Astracán|Bijapur=de Bijapur|'
    'Bahmani=bahmaní|Golconda=de Golconda|Ahmadnagar=de Ahmadnagar|Jaunpur=de Jaunpur|Carnatic=del Carnatic|Berar=de Berar|Bidar=de Bidar|'
    'Delhi=de Delhi|Adal=de Adal|Ifat=de Ifat|Mataram=de Mataram|Demak=de Demak|Riau-Lingga=de Riau-Lingga|Majeerteen=majeerteen|'
    'Samudera Pasai=de Samudera Pasai|Pontianak Kadriyah=de Pontianak|Funj=funj|Kazakh=kazajo|Kalmyk=calmuco|Khoshut=khoshut|Chagatai=de Chagatai|'
    'Qasim=de Qasim|Sosso=sosso|Oyo=de Oyo|Wadai=de Wadai|Bamana=bambara|Massina=de Massina|Vijayanagara=de Vijayanagara|Ayutthaya=de Ayutthaya|'
    'Sukhothai=de Sukhothai|Makuria=de Makuria|Hoysala=hoysala|Ganzhou=de Ganzhou|Lavo=de Lavo|Hanthawaddy=de Hanthawaddy|Pagan=de Pagan|Ava=de Ava|'
    'Merina=merina|Tabal=de Tabal|Sagaing=de Sagaing|Ryukyu=de Ryukyu|Jaffna=de Jaffna|Pallava=pallava|Kadamba=kadamba'
).split('|'))

OF = [('Grand Principality', 'Gran Principado'), ('Great Principality', 'Gran Principado'), ('Grand Duchy', 'Gran Ducado'),
      ('Kingdom', 'Reino'), ('Republic', 'República'), ('Principality', 'Principado'), ('Duchy', 'Ducado'), ('County', 'Condado'),
      ('Taifa', 'Taifa'), ('Sultanate', 'Sultanato'), ('Khanate', 'Kanato'), ('Emirate', 'Emirato'), ('Beylik', 'Beylicato'),
      ('Janapada', 'Janapada'), ('Electorate', 'Electorado'), ('Empire', 'Imperio'), ('Earldom', 'Condado'),
      ('Margraviate', 'Margraviato'), ('Despotate', 'Despotado'), ('Giudicato', 'Juzgado'), ('Free City', 'Ciudad Libre'),
      ('Imamate', 'Imanato'), ('Banate', 'Banato'), ('State', 'Estado')]
KIND = [('Dynasty', 'Dinastía'), ('Empire', 'Imperio'), ('Kingdom', 'Reino'), ('Kingdoms', 'Reinos'), ('kingdom', 'Reino'),
        ('Khanate', 'Kanato'), ('Sultanate', 'Sultanato'), ('Republic', 'República'), ('Emirate', 'Emirato'),
        ('Emirates', 'Emiratos'), ('State', 'Estado')]
SIDES = {'Northern': 'del Norte', 'Southern': 'del Sur', 'Eastern': 'Oriental', 'Western': 'Occidental',
         'Later': 'Posterior', 'Former': 'Anterior'}
ORDINALS = {'Fifteenth': 'XV', 'Sixteenth': 'XVI', 'Seventeenth': 'XVII', 'Twenty-first': 'XXI', 'Twenty-second': 'XXII',
            'Twenty-third': 'XXIII', 'Twenty-sixth': 'XXVI', 'Thirtieth': 'XXX'}


def spanish(name):
    name = name[1:-1] if name.startswith('(') else name
    if name in EXACT:
        return EXACT[name]
    if name in PLACES:
        return PLACES[name]
    m = re.match(r'(\S+) Dynasty of Egypt$', name)
    if m:
        return 'Dinastía %s de Egipto' % ORDINALS[m[1]]
    for en, es in OF:
        if name.startswith(en + ' of '):
            place = name[len(en) + 4:]
            place = PLACES.get(place, place)
            return es + ' de ' + place
    first, _, rest = name.partition(' ')
    if first in SIDES and rest:
        rest = re.sub(r' Dynasty$', '', rest)
        return re.sub(r'^(.*) Empire$', r'Imperio \1', rest) + ' ' + SIDES[first]
    for en, es in KIND:
        if name.endswith(' ' + en):
            word = name[:-len(en) - 1]
            word = ADJECTIVES.get(word, PLACES.get(word, word))
            return es + ' ' + word
    return name


if __name__ == '__main__':
    import json
    import sys
    json.dump([spanish(name) for name in json.load(sys.stdin)], sys.stdout, ensure_ascii=False)
