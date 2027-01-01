/* The cities in 3D: id, name, years shown, number of periods, and the map stories from which each one opens ([story, map]).
   Each city is in js/historia-ciudad-<id>.js and data/ciudad-<id>.json; its cover, images/historia/ciudades/<id>.jpg. */
window.CIUDADES_INDICE = [
    { id: 'angkor', nombre: 'Angkor', años: '880 a hoy', epocas: 7, relatos: [['sudeste', 3], ['hinduismo', 4], ['budismo', 5]] },
    { id: 'roma', nombre: 'Roma', años: '753 a. C. a hoy', epocas: 9, relatos: [['grecia-roma', 4], ['cartago', 1], ['cristianismo', 2]] },
    { id: 'babilonia', nombre: 'Babilonia', años: '1755 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 2], ['persia-arabes-turcos', 1]] },
    { id: 'jerusalen', nombre: 'Jerusalén', años: '950 a. C. a hoy', epocas: 10, relatos: [['un-solo-dios', 3], ['diaspora', 1], ['cristianismo', 1], ['islam', 2]] },
    { id: 'atenas', nombre: 'Atenas', años: '1250 a. C. a hoy', epocas: 7, relatos: [['grecia-roma', 2], ['filosofia-griega', 2], ['cuentos-teatro', 2]] },
    { id: 'guiza', nombre: 'Guiza y las pirámides', años: '2570 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 1], ['africa', 1]] },
    { id: 'tebas', nombre: 'Tebas: Karnak y Luxor', años: '1950 a. C. a hoy', epocas: 7, relatos: [['mesopotamia', 3], ['africa', 1], ['mitos', 1]] },
    { id: 'ur', nombre: 'Ur', años: '3800 a. C. a hoy', epocas: 6, relatos: [['mesopotamia', 0]] },
    { id: 'pekin', nombre: 'Pekín y la Ciudad Prohibida', años: '1293 a hoy', epocas: 6, relatos: [['china', 5], ['china', 6], ['estepa', 4]] }
];
