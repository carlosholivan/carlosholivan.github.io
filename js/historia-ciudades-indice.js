/* The cities in 3D: id, place on the map, name, years shown, number of periods, and the map stories from which each one opens ([story, map]).
   Each city is in js/historia-ciudad-<id>.js and data/ciudad-<id>.json; its cover, images/historia/ciudades/<id>.jpg. */
window.CIUDADES_INDICE = [
    { id: 'angkor', ll: [103.86, 13.43], nombre: 'Angkor', años: '880 a hoy', epocas: 7, relatos: [['sudeste', 1], ['sudeste', 2], ['hinduismo', 3], ['budismo', 4]] },
    { id: 'roma', ll: [12.4853, 41.8925], nombre: 'Roma', años: '753 a. C. a hoy', epocas: 9, relatos: [['grecia-roma', 3], ['grecia-roma', 4], ['cartago', 2], ['cristianismo', 1], ['un-solo-dios', 2], ['filosofia-griega', 3]] },
    { id: 'babilonia', ll: [44.4215, 32.5385], nombre: 'Babilonia', años: '1755 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 2], ['mesopotamia', 5], ['persia-arabes-turcos', 0], ['mitos', 0]] },
    { id: 'jerusalen', ll: [35.2345, 31.7767], nombre: 'Jerusalén', años: '950 a. C. a hoy', epocas: 10, relatos: [['mesopotamia', 5], ['cristianismo', 0], ['diaspora', 0], ['islam', 1], ['un-solo-dios', 1]] },
    { id: 'atenas', ll: [23.7262, 37.9715], nombre: 'Atenas', años: '1250 a. C. a hoy', epocas: 7, relatos: [['grecia-roma', 0], ['grecia-roma', 1], ['filosofia-griega', 1], ['filosofia-griega', 2], ['cuentos-teatro', 2], ['mitos', 1]] },
    { id: 'guiza', ll: [31.1325, 29.9765], nombre: 'Guiza y las pirámides', años: '2570 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 1], ['africa', 1]] },
    { id: 'tebas', ll: [32.64, 25.72], nombre: 'Tebas: Karnak y Luxor', años: '1950 a. C. a hoy', epocas: 7, relatos: [['mesopotamia', 3], ['africa', 1], ['un-solo-dios', 0]] },
    { id: 'ur', ll: [46.1031, 30.9625], nombre: 'Ur', años: '3800 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 1]] },
    { id: 'pekin', ll: [116.391, 39.9165], nombre: 'Pekín y la Ciudad Prohibida', años: '1293 a hoy', epocas: 6, relatos: [['china', 5], ['china', 6], ['estepa', 4], ['estepa', 5]] },
    { id: 'teotihuacan', ll: [-98.844, 19.6925], nombre: 'Teotihuacán', años: '100 a. C. a hoy', epocas: 6, relatos: [['mesoamerica', 1]] },
    { id: 'tikal', ll: [-89.6236, 17.222], nombre: 'Tikal', años: '350 a. C. a hoy', epocas: 6, relatos: [['mesoamerica', 2]] },
    { id: 'tenochtitlan', ll: [-99.1318, 19.435], nombre: 'Tenochtitlan', años: '1325 a hoy', epocas: 6, relatos: [['mesoamerica', 3], ['mesoamerica', 4], ['corona-espanola', 2]] },
    { id: 'constantinopla', ll: [28.976, 41.0085], nombre: 'Constantinopla', años: '320 a hoy', epocas: 8, relatos: [['grecia-roma', 5], ['cristianismo', 1], ['cristianismo', 3], ['persia-arabes-turcos', 5], ['islam', 4]] },
    { id: 'pompeya', ll: [14.487, 40.75], nombre: 'Pompeya', años: '300 a. C. a hoy', epocas: 6, relatos: [['grecia-roma', 3], ['romances', 0]] },
    { id: 'persepolis', ll: [52.8905, 29.9355], nombre: 'Persépolis', años: '505 a. C. a hoy', epocas: 6, relatos: [['persia-arabes-turcos', 0], ['grecia-roma', 1], ['grecia-roma', 2]] },
    { id: 'machupicchu', ll: [-72.545, -13.1631], nombre: 'Machu Picchu', años: '1430 a hoy', epocas: 6, relatos: [['andes', 2], ['andes', 3]] },
    { id: 'cartago', ll: [10.326, 36.8525], nombre: 'Cartago', años: '650 a. C. a hoy', epocas: 6, relatos: [['cartago', 1], ['cartago', 2], ['cartago', 5]] },
    { id: 'petra', ll: [35.444, 30.329], nombre: 'Petra', años: '250 a. C. a hoy', epocas: 6, relatos: [['grecia-roma', 3]] },
    { id: 'changan', ll: [108.9425, 34.26], nombre: 'Chang’an', años: '600 a hoy', epocas: 6, relatos: [['china', 4], ['budismo', 2], ['poesia', 1]] },
    { id: 'cordoba', ll: [-4.7794, 37.879], nombre: 'Córdoba', años: '100 a hoy', epocas: 6, relatos: [['espana', 4], ['filosofia-media', 2], ['islam', 2]] },
    { id: 'alejandria', ll: [29.905, 31.198], nombre: 'Alejandría', años: '240 a. C. a hoy', epocas: 6, relatos: [['grecia-roma', 2], ['filosofia-griega', 4], ['un-solo-dios', 2]] },
    { id: 'bagdad', ll: [44.35, 33.345], nombre: 'Bagdad', años: '766 a hoy', epocas: 6, relatos: [['islam', 2], ['persia-arabes-turcos', 3], ['filosofia-media', 0], ['estepa', 4]] },
    { id: 'chichen', ll: [-88.5686, 20.683], nombre: 'Chichén Itzá', años: '890 a hoy', epocas: 5, relatos: [['mesoamerica', 2]] },
    { id: 'zimbabue', ll: [30.9335, -20.27], nombre: 'Gran Zimbabue', años: '1150 a hoy', epocas: 5, relatos: [['africa', 4]] }
];
// The cities in 3D that belong to a map of a story, and the card that opens one.
window.CIUDADES_EN = function (story, map) { return window.CIUDADES_INDICE.filter(function (c) { return c.relatos.some(function (r) { return r[0] === story && r[1] === map; }); }); };
