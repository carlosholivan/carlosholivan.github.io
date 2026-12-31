/* The stories told with maps, by group: [id, name]. Each one is in js/historia-mapa-<id>.js and data/mapa-<id>.json. */
window.RELATOS_INDICE = [
    ['Primeras civilizaciones', [['mesopotamia', 'Mesopotamia y Egipto']]],
    ['Oriente y Asia', [['persia-arabes-turcos', 'Persia, árabes y turcos'], ['india', 'La India'], ['china', 'China'], ['japon-corea', 'Japón y Corea'], ['estepa', 'Pueblos de la estepa'], ['sudeste', 'Sudeste asiático']]],
    ['África', [['africa', 'África']]],
    ['América', [['mesoamerica', 'Mesoamérica'], ['andes', 'Los Andes y Sudamérica'], ['norteamerica', 'Norteamérica y el Ártico']]],
    ['El Pacífico', [['polinesia', 'Polinesia y el Pacífico'], ['australia', 'Australia y Nueva Guinea']]],
    ['Mediterráneo y Europa', [['grecia-roma', 'Grecia y Roma'], ['cartago', 'Cartago y las guerras púnicas'], ['norte-europa', 'Celtas, germanos, eslavos y vikingos'], ['espana', 'España'], ['corona-espanola', 'La Corona española y su imperio'], ['corona-britanica', 'La Corona británica y su imperio'], ['diaspora', 'Judíos y romaníes']]],
    ['El mundo entero', [['mundo-moderno', 'El mundo desde 1492']]]
];
/* Relief maps of images/historia: west, south, east, north. */
window.RELATOS_MAPAS = {
    mundo: [-180, -58, 180, 74], oeste: [-14, 29.5, 20, 52.5], iberia: [-10.6, 34.6, 5.2, 44.6],
    asia: [42, -14, 150, 56], oriente: [22, 12, 66, 43], mediterraneo: [-11, 24, 46, 56], islam: [-12, 0, 92, 52], india: [60, 3, 102, 39], china: [72, 16, 137, 54],
    japon: [122, 28, 148, 46.5], sudeste: [88, -13, 156, 30], estepa: [-12, 18, 146, 64], africaancha: [-60, -39, 92, 41], africa: [-20, -36, 55, 38],
    sudamerica: [-130, -57, 5, 16], mexico: [-125, 5, -70, 36], mesoamerica: [-108, 11, -81, 26], andes: [-84, -42, -56, 12], norteamerica: [-170, 14, -50, 74], europa: [-26, 33, 62, 71], australia: [108, -47, 180, 2], oceania: [84, -48, 180, 4]
};
