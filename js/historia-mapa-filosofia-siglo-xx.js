/* Philosophy since 1900. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var TIERRA = [-125, -45, 150, 62], EUROPA = [-10, 40, 32, 60];
(window.RELATOS = window.RELATOS || {})['filosofia-siglo-xx'] = {
title: 'La filosofía desde 1900', maps: ['mundo', 'europa'], rank: 2,
lead: 'El lenguaje, el exilio, un café de París, las mujeres y las máquinas. Cinco mapas.',
towns: [
[16.37, 48.21, [[1900, 'Viena', 5]], 'viena'], [0.12, 52.2, [[1900, 'Cambridge', 3]], 'camb'], [-1.26, 51.75, [[1900, 'Oxford', 3]], 'oxford'], [7.85, 48, [[1900, 'Friburgo', 3]], 'frib'], [8.68, 50.11, [[1900, 'Fráncfort', 4]], 'fran'], [13.4, 52.52, [[1900, 'Berlín', 5]], 'berlin'], [7.3, 61.4, [[1914, 'cabaña de Wittgenstein', 1], [1960, '', 0]], 'skjol'], [-3.7, 40.4, [[1900, 'Madrid', 4]], 'madrid'], [-5.66, 40.96, [[1900, 'Salamanca', 2]], 'sala'], [2.35, 48.86, [[1900, 'París', 5]], 'paris'], [14.42, 50.09, [[1900, 'Praga', 4]], 'praga'],
[-74, 40.7, [[1900, 'Nueva York', 5]], 'ny'], [-118.3, 34.05, [[1900, 'Los Ángeles', 4]], 'la'], [-87.6, 41.9, [[1900, 'Chicago', 4]], 'chicago'], [3.17, 42.43, [[1900, 'Portbou', 1]], 'port'], [-99.13, 19.43, [[1900, 'México', 5]], 'mexico'], [35.2, 31.78, [[1900, 'Jerusalén', 4]], 'jeru'], [174.8, -41.3, [[1900, 'Wellington', 3]], 'well'], [-58.4, -34.6, [[1900, 'Buenos Aires', 5]], 'ba'], [-71.1, 42.37, [[1900, 'Harvard', 3]], 'harvard'],
[3.06, 36.75, [[1900, 'Argel', 4]], 'argel'], [-61, 14.6, [[1900, 'Martinica', 2]], 'marti'], [-122.27, 37.87, [[1900, 'Berkeley', 3]], 'berk'], [10.4, 43.7, [[1900, 'Pisa', 2]], 'pisa'], [88.36, 22.57, [[1900, 'Calcuta', 5]], 'calcuta'], [144.96, -37.8, [[1900, 'Melbourne', 4]], 'melb'], [139.7, 35.7, [[1900, 'Tokio', 5]], 'tokio'], [126.98, 37.57, [[1900, 'Seúl', 5]], 'seul'], [-46.6, -23.5, [[1900, 'São Paulo', 5]], 'sp']
],
scenes: [
{ short: 'El lenguaje', title: 'De lo que no se puede hablar', towns: ['viena', 'camb', 'oxford', 'frib', 'berlin', 'skjol', 'madrid', 'sala', 'paris', 'praga', 'fran'],
polities: { 'Austria-Hungary': ['Austria-Hungría', '#c9a24a', []], 'German Empire': ['Alemania', '#6f7f8f', []], 'Weimar Republic': ['Alemania', '#6f7f8f', []], 'British Empire': ['Reino Unido', '#c9709a', []], 'United Kingdom': ['Reino Unido', '#c9709a', []], 'French Third Republic': ['Francia', '#5a78c4', []], 'Republic of Austria': ['Austria', '#c9a24a', []], 'Kingdom of Spain': ['España', '#d9b310', []] },
moves: [
{ path: [[16, 48.4, 1908], [8, 50.5, 1909], [0.3, 52.1, 1911]], label: 'Wittgenstein', color: ROJO, icon: 'gente', width: 6, until: 1913 },
{ path: [[0.5, 52.6, 1913.3], [4, 57.5, 1913.6], [7.2, 61.3, 1913.8]], label: '', color: ROJO, icon: 'barco', width: 5, until: 1922 },
{ path: [[15.5, 48.5, 1928.9], [7, 50.8, 1929], [0.4, 52.2, 1929.1]], label: 'Wittgenstein vuelve', color: ROJO, icon: 'gente', width: 6 }
],
events: [{ year: 1914.6, at: [-3.7, 40.4], text: 'Ortega: yo soy yo y mi circunstancia', kind: 'lugar', until: 1931, pulse: 4 }, { year: 1924, at: [16.37, 48.21], text: 'el Círculo de Viena', kind: 'lugar', pulse: 4 }, { year: 1927, at: [7.85, 48], text: 'Heidegger: Ser y tiempo', kind: 'lugar', pulse: 4 }],
key: [['line', ROJO, 'viajes de Wittgenstein']],
sure: 'Hechos bien documentados. Wittgenstein regaló su herencia, una de las mayores de Europa, y fue maestro de pueblo y jardinero antes de volver a la filosofía.',
sources: ['Ludwig Wittgenstein', 'Bertrand Russell', 'Analytic philosophy', 'Vienna Circle', 'Phenomenology (philosophy)', 'Martin Heidegger', 'José Ortega y Gasset', 'Miguel de Unamuno'],
beats: [
{ from: 1905, to: 1921, seconds: 13, box: [-10, 40, 24, 63], text: 'Un ingeniero vienés entra en el despacho de Russell en Cambridge: dígame si soy idiota; si no, seré filósofo. Escribe un libro de setenta páginas en las trincheras. Acaba así: de lo que no se puede hablar, hay que callar.' },
{ from: 1922, to: 1932, seconds: 13, box: EUROPA, text: 'En Viena, unos científicos quieren limpiar la filosofía de frases vacías: si no se puede comprobar, no dice nada. En Friburgo, Heidegger hace lo contrario y pregunta lo más viejo: por qué hay algo y no más bien nada. Las dos filosofías aún se entienden mal.' }
] },
{ short: 'El exilio', title: 'Hitler vacía las universidades', world: true, towns: ['viena', 'berlin', 'fran', 'frib', 'paris', 'port', 'ny', 'la', 'chicago', 'mexico', 'well', 'jeru', 'madrid', 'camb', 'ba', 'harvard'],
moves: [
{ path: [[8.5, 50, 1933.2], [6, 46.5, 1933.4], [-20, 47, 1934.4], [-73.5, 40.8, 1934.6]], label: 'Escuela de Fráncfort', color: AZUL, icon: 'barco', width: 6 },
{ path: [[13.2, 52.4, 1933.5], [2.5, 48.9, 1933.8], [-8.5, 39, 1941.2], [-40, 40, 1941.35], [-73.8, 40.6, 1941.5]], label: 'Hannah Arendt', color: MORADO, icon: 'barco', width: 5 },
{ path: [[2.4, 48.6, 1940.5], [3, 42.6, 1940.7]], label: 'Walter Benjamin', color: ROJO, icon: 'gente', width: 6 },
{ path: [[16.2, 48, 1937], [0, 35, 1937.1], [20, -38, 1937.3], [120, -44, 1937.5], [174, -41.5, 1937.6]], label: 'Popper, a Nueva Zelanda', color: VERDE, icon: 'barco', width: 5 },
{ path: [[2, 41.3, 1939.1], [-20, 32, 1939.3], [-70, 24, 1939.4], [-98.5, 19.5, 1939.5]], label: 'María Zambrano', color: OCRE, icon: 'barco', width: 5 }
],
events: [{ year: 1936.5, at: [16.37, 48.21], text: 'asesinan a Schlick', kind: 'batalla', until: 1941, pulse: 2 }, { year: 1940.74, at: [3.17, 42.43], text: 'Benjamin muere en Portbou', kind: 'batalla', pulse: 2 }],
key: [['line', AZUL, 'Adorno, Horkheimer y Marcuse'], ['line', MORADO, 'Arendt'], ['line', ROJO, 'Benjamin'], ['line', VERDE, 'Popper'], ['line', OCRE, 'exilio español']],
sure: 'Rutas y fechas documentadas. Heidegger se afilió al partido nazi en 1933 y nunca pidió perdón con claridad. Arendt, judía y antigua alumna y amante suya, volvió a tratarlo después de la guerra, y eso también se discute.',
sources: ['Frankfurt School', 'Hannah Arendt', 'Walter Benjamin', 'Karl Popper', 'María Zambrano', 'Martin Heidegger and Nazism', 'Simone Weil'],
beats: [
{ from: 1932.5, to: 1939, seconds: 13, box: TIERRA, text: 'En 1933 queman libros en Berlín. Los filósofos judíos y de izquierdas hacen la maleta. El centro del pensamiento cruza el océano, y las universidades de Estados Unidos reciben gratis lo mejor de Europa.' },
{ from: 1939.2, to: 1946, seconds: 14, text: 'Walter Benjamin cruza a pie los Pirineos con una maleta negra. En Portbou le dicen que mañana lo devuelven, y se mata esa noche. A los demás los dejan pasar al día siguiente. Había escrito que no hay documento de cultura que no lo sea también de barbarie.' }
] },
{ short: 'El café de París', title: 'Condenados a ser libres', world: true, towns: ['paris', 'argel', 'marti', 'ny', 'frib', 'oxford', 'berk', 'mexico', 'praga', 'harvard'],
moves: [
{ path: [[3, 37, 1942.5], [4, 42, 1942.6], [2.4, 48.6, 1943.2]], label: 'Camus', color: ROJO, icon: 'barco', width: 5, until: 1961 },
{ path: [[-60.5, 15, 1946], [-30, 35, 1946.4], [2, 47.5, 1946.8], [3, 37, 1953.8]], label: 'Fanon', color: VERDE, icon: 'barco', width: 6, until: 1968 }
],
events: [{ year: 1945.8, at: [2.35, 48.86], text: 'Sartre llena una sala, 1945', kind: 'lugar', until: 1953, pulse: 3 }, { year: 1949.5, at: [2.35, 48.86], text: 'Beauvoir: El segundo sexo, 1949', kind: 'lugar', until: 1967, pulse: 3 }, { year: 1968.35, at: [2.35, 48.86], text: 'mayo de 1968', kind: 'batalla', pulse: 2 }, { year: 1964.8, at: [-122.27, 37.87], text: 'Berkeley: libertad de palabra', kind: 'lugar', pulse: 3 }],
key: [['line', ROJO, 'Camus'], ['line', VERDE, 'Fanon']],
sure: 'Hechos documentados. Sartre y Camus eran amigos y rompieron en 1952 por la Unión Soviética: Camus no aceptaba que un fin bueno justificara los campos.',
sources: ['Existentialism', 'Jean-Paul Sartre', 'Simone de Beauvoir', 'Albert Camus', 'The Second Sex', 'Frantz Fanon', 'May 68', 'Michel Foucault'],
beats: [
{ from: 1942, to: 1955, seconds: 13, box: [-95, 2, 35, 60], text: 'Sartre escribe en el café porque allí hay estufa. Una tijera se piensa antes de fabricarse; una persona, no: primero existe y luego se hace. No hay excusas. Camus imagina a Sísifo empujando su piedra para siempre, y dice que hay que imaginárselo feliz.' },
{ from: 1956, to: 1972, seconds: 14, text: '«No se nace mujer: se llega a serlo», escribe Beauvoir, y el Vaticano prohíbe el libro. Fanon, psiquiatra negro en Argelia, cura por la mañana a torturados y por la tarde a torturadores. En mayo del 68, las paredes de París hacen filosofía: sed realistas, pedid lo imposible.' }
] },
{ short: 'Justicia y poder', title: '¿Qué le debemos a los demás?', world: true, towns: ['harvard', 'paris', 'fran', 'chicago', 'calcuta', 'melb', 'berk', 'ny', 'oxford', 'mexico', 'ba', 'sp'],
dots: [{ from: 1971, color: '#1f5fa8', at: [[-71.1, 42.37, 'Rawls']] }, { from: 1975, color: '#a3271b', at: [[2.35, 48.86, 'Foucault']] }, { from: 1976, color: '#17573a', at: [[144.96, -37.8, 'Singer']] }, { from: 1981, color: '#6d3f94', at: [[8.68, 50.11, 'Habermas']] }, { from: 1990, color: '#8a4a10', at: [[-122.27, 37.87, 'Butler']] }, { from: 1981.5, color: '#17573a', at: [[88.36, 22.57, 'Sen']] }, { from: 1977, color: '#8a4a10', at: [[-99.13, 19.43, 'Dussel']] }],
events: [{ year: 1971.5, at: [-50, 47], text: 'Una teoría de la justicia, 1971', kind: 'lugar', until: 1985, pulse: 3 }],
key: [['dot', '#1f5fa8', 'justicia'], ['dot', '#a3271b', 'poder'], ['dot', '#17573a', 'animales y pobreza'], ['dot', '#8a4a10', 'género y liberación']],
sure: 'Los puntos señalan dónde trabajaba o de dónde venía cada autor, no dónde influyó. Es una selección: hay muchos más, y quedan fuera casi todos los que no escriben en inglés o francés.',
sources: ['A Theory of Justice', 'Michel Foucault', 'Jürgen Habermas', 'Amartya Sen', 'Peter Singer', 'Judith Butler', 'Martha Nussbaum', 'Enrique Dussel'],
beats: [
{ from: 1970, to: 1982, seconds: 13, box: TIERRA, text: 'Rawls propone un juego: inventa las reglas de una sociedad sin saber si en ella serás rico o pobre, hombre o mujer, sano o enfermo. Las que elegirías así son las justas. Foucault mira en cambio la cárcel, la escuela y el hospital, y ve el mismo edificio.' },
{ from: 1983, to: 2000, seconds: 13, text: 'Amartya Sen vio de niño la hambruna de Bengala. Demuestra que casi ninguna hambruna viene de la falta de comida: viene de que los pobres no pueden pagarla, y no ocurren donde hay prensa libre y elecciones. Singer pregunta por qué importa la especie, si lo que importa es si sufre.' }
] },
{ short: 'Ahora', title: 'Preguntas viejas para máquinas nuevas', world: true, towns: ['berk', 'ny', 'oxford', 'paris', 'berlin', 'seul', 'tokio', 'calcuta', 'sp', 'mexico', 'melb', 'harvard'],
events: [{ year: 2001.7, at: [-74, 40.7], text: '11 de septiembre de 2001', kind: 'batalla', until: 2012, pulse: 2 }, { year: 2015.9, at: [2.35, 48.86], text: 'acuerdo del clima, 2015', kind: 'lugar', pulse: 2 }, { year: 2022.9, at: [-122.27, 37.87], text: 'máquinas que escriben, 2022', kind: 'lugar', pulse: 1 }, { year: 2010, at: [126.98, 37.57], text: 'Han: la sociedad del cansancio', kind: 'lugar', pulse: 2 }],
key: [['dot', '#17573a', 'acontecimientos que abrieron debates']],
sure: 'De lo que pasa ahora no hay todavía distancia para saber qué quedará. Los ejemplos son una elección, no un resumen.',
sources: ['Philosophy of artificial intelligence', 'Chinese room', 'Trolley problem', 'Environmental ethics', 'Byung-Chul Han', 'Effective altruism', 'Martha Nussbaum'],
beats: [
{ from: 2000, to: 2012, seconds: 12, box: TIERRA, text: 'Un coche sin conductor tiene que elegir entre dos accidentes. Un hospital tiene una sola cama. La filosofía vuelve a los comités, con preguntas que ya estaban en Aristóteles y en Kant.' },
{ from: 2013, to: 2026, seconds: 14, text: '¿Entiende algo una máquina que contesta bien? ¿Qué les debemos a los que aún no han nacido? ¿Puede tener derechos un río? Nueva Zelanda, la India y Ecuador han dicho que sí. Veintiséis siglos después de Tales, seguimos sin respuesta y con mejores preguntas.' }
] }
] };
})();
