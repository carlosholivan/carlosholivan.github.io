/* The stories told with maps, by group: [id, name, number of maps]. Each one is in js/historia-mapa-<id>.js and data/mapa-<id>.json; its cover, images/historia/portadas/<id>.jpg. */
window.RELATOS_INDICE = [
    ['Primeras civilizaciones', [['mesopotamia', 'Mesopotamia y Egipto', 7]]],
    ['Oriente y Asia', [['persia-arabes-turcos', 'Persia, árabes y turcos', 7], ['india', 'La India', 6], ['china', 'China', 8], ['japon-corea', 'Japón y Corea', 7], ['estepa', 'Pueblos de la estepa', 7], ['sudeste', 'Sudeste asiático', 6]]],
    ['África', [['africa', 'África', 8]]],
    ['América', [['mesoamerica', 'Mesoamérica', 7], ['andes', 'Los Andes y Sudamérica', 7], ['norteamerica', 'Norteamérica y el Ártico', 7]]],
    ['El Pacífico', [['polinesia', 'Polinesia y el Pacífico', 6], ['australia', 'Australia y Nueva Guinea', 6]]],
    ['Mediterráneo y Europa', [['grecia-roma', 'Grecia y Roma', 7], ['cartago', 'Cartago y las guerras púnicas', 7], ['norte-europa', 'Celtas, germanos, eslavos y vikingos', 7], ['espana', 'España', 11], ['corona-espanola', 'La Corona española y su imperio', 8], ['corona-britanica', 'La Corona británica y su imperio', 7], ['diaspora', 'Judíos y romaníes', 7]]],
    ['El mundo entero', [['mundo-moderno', 'El mundo desde 1492', 9]]],
    ['Religiones y mitos', [['religiones', 'Las religiones del mundo', 6], ['mitos', 'Mitos del mundo', 8], ['un-solo-dios', 'El Dios único: Zoroastro, Israel y Mani', 5], ['hinduismo', 'Hinduismo, jainismo y sijismo', 6], ['budismo', 'El budismo', 7], ['tao', 'Confucio, el tao y los kami', 5], ['cristianismo', 'El cristianismo', 8], ['islam', 'El islam', 7]]],
    ['Lenguas y escrituras', [['lenguas', 'Las lenguas del mundo', 5], ['escrituras', 'La escritura', 6], ['romances', 'Del latín al español', 5], ['ingles', 'El inglés y las germánicas', 5], ['lenguas-africa', 'Árabe, hebreo y lenguas de África', 5], ['lenguas-asia', 'El chino y las lenguas de Asia', 5], ['lenguas-vivas', 'Lenguas de América, criollas y renacidas', 5]]],
    ['Filosofía', [['filosofia-griega', 'Grecia y Roma: la filosofía', 5], ['filosofia-asia', 'Pensar en la India, China y Japón', 5], ['filosofia-media', 'Filósofos del islam, judíos y cristianos', 5], ['filosofia-moderna', 'De Descartes a Nietzsche', 5], ['filosofia-siglo-xx', 'La filosofía desde 1900', 5], ['filosofia-sur', 'El pensamiento de África y América', 5]]],
    ['Literatura', [['epopeyas', 'Las grandes epopeyas', 6], ['poesia', 'La poesía del mundo', 5], ['cuentos-teatro', 'Cuentos que viajan y teatros', 5], ['novela', 'La novela, de Genji a hoy', 6]]]
];
/* The subjects, with their cards in js/historia-saber-<id>.js: [id, sign, groups of stories]. */
window.RELATOS_TEMAS = [
    ['religiones', '🛕', ['Religiones y mitos']],
    ['lenguas', '🗣️', ['Lenguas y escrituras']],
    ['filosofia', '💭', ['Filosofía']],
    ['literatura', '📚', ['Literatura']]
];
/* Relief maps of images/historia: west, south, east, north. */
window.RELATOS_MAPAS = {
    mundo: [-180, -58, 180, 74], oeste: [-14, 29.5, 20, 52.5], iberia: [-10.6, 34.6, 5.2, 44.6],
    asia: [42, -14, 150, 56], oriente: [22, 12, 66, 43], mediterraneo: [-11, 24, 46, 56], islam: [-12, 0, 92, 52], india: [60, 3, 102, 39], china: [72, 16, 137, 54],
    japon: [122, 28, 148, 46.5], sudeste: [88, -13, 156, 30], estepa: [-12, 18, 146, 64], africaancha: [-60, -39, 92, 41], africa: [-20, -36, 55, 38],
    sudamerica: [-130, -57, 5, 16], mexico: [-125, 5, -70, 36], mesoamerica: [-108, 11, -81, 26], andes: [-84, -42, -56, 12], norteamerica: [-170, 14, -50, 74], europa: [-26, 33, 62, 71], australia: [108, -47, 180, 2], oceania: [84, -48, 180, 4]
};
