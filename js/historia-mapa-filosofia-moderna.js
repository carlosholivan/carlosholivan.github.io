/* European philosophy from Descartes to Nietzsche. The format is explained in js/historia-mapa-espana.js and js/historia-mapa.js. */
(function () {
'use strict';
var ROJO = '#a3271b', AZUL = '#1f5fa8', VERDE = '#17573a', MORADO = '#6d3f94', OCRE = '#8a4a10', GRIS = '#8a94a0';
var FRA = '#5a78c4', ING = '#c9709a', HOL = '#d08a1e', PRU = '#6f7f8f', AUS = '#c9a24a';
var NORTE = [-9, 42, 22, 58], EUROPA = [-10, 37, 30, 60];
(window.RELATOS = window.RELATOS || {})['filosofia-moderna'] = {
title: 'De Descartes a Nietzsche', maps: ['mundo', 'europa'], rank: 2,
lead: 'Una estufa, una manzana prohibida en Ámsterdam, un paseo a las tres y media y un caballo en Turín. Cinco mapas.',
towns: [
[2.35, 48.86, [[1500, 'París', 5]], 'paris'], [4.9, 52.37, [[1500, 'Ámsterdam', 5]], 'ams'], [4.3, 52.08, [[1500, 'La Haya', 3]], 'haya'], [18.07, 59.33, [[1500, 'Estocolmo', 4]], 'estoc'], [9.99, 48.4, [[1500, 'Ulm', 2]], 'ulm'], [-0.12, 51.5, [[1500, 'Londres', 5]], 'londres'], [9.73, 52.37, [[1500, 'Hannover', 3]], 'hann'], [0.69, 44.9, [[1560, 'castillo de Montaigne', 1], [1700, '', 0]], 'mont'], [11.26, 43.77, [[1500, 'Florencia', 4]], 'flor'], [-5.66, 40.96, [[1500, 'Salamanca', 3]], 'sala'], [3.08, 45.78, [[1500, 'Clermont', 3]], 'cler'],
[-1.26, 51.75, [[1500, 'Oxford', 3]], 'oxford'], [-3.19, 55.95, [[1500, 'Edimburgo', 4]], 'edim'], [-4.25, 55.86, [[1700, 'Glasgow', 3]], 'glas'], [-7.2, 52.6, [[1650, 'Kilkenny', 2]], 'kil'],
[6.14, 46.2, [[1500, 'Ginebra', 4]], 'gine'], [6.1, 46.26, [[1755, 'Ferney', 2], [1900, '', 0]], 'ferney'], [13.06, 52.4, [[1740, 'Potsdam', 3]], 'pots'], [30.3, 59.94, [[1703, 'San Petersburgo', 5]], 'sanpe'], [20.5, 54.71, [[1500, 'Königsberg', 4], [1946, '', 0]], 'konig'], [9.19, 45.46, [[1500, 'Milán', 4]], 'milan'],
[11.59, 50.93, [[1558, 'Jena', 3]], 'jena'], [13.4, 52.52, [[1500, 'Berlín', 5]], 'berlin'], [8.68, 50.11, [[1500, 'Fráncfort', 4]], 'fran'], [12.57, 55.68, [[1500, 'Copenhague', 4]], 'cope'], [11.33, 50.98, [[1500, 'Weimar', 3]], 'weimar'],
[6.64, 49.75, [[1500, 'Tréveris', 3]], 'trev'], [4.35, 50.85, [[1500, 'Bruselas', 4]], 'bru'], [-2.24, 53.48, [[1750, 'Mánchester', 4]], 'man'], [7.59, 47.56, [[1500, 'Basilea', 3]], 'basi'], [9.74, 46.43, [[1880, 'Sils Maria', 2]], 'sils'], [7.69, 45.07, [[1500, 'Turín', 4]], 'turin'], [16.37, 48.21, [[1500, 'Viena', 5]], 'viena'], [37.62, 55.75, [[1500, 'Moscú', 5]], 'moscu']
],
scenes: [
{ short: 'Dudar de todo', title: 'Descartes, Spinoza, Leibniz', towns: ['paris', 'ams', 'haya', 'estoc', 'ulm', 'hann', 'mont', 'flor', 'sala', 'londres', 'cler'],
polities: { 'Kingdom of France': ['Francia', FRA, []], 'Dutch Republic': ['Holanda', HOL, []], 'Holy Roman Empire': ['Sacro Imperio', AUS, []], 'Spanish Empire': ['España', '#d9b310', []], 'Kingdom of Sweden': ['Suecia', '#7aa0b0', []], 'Swedish Empire': ['Suecia', '#7aa0b0', []], 'Kingdom of England': ['Inglaterra', ING, []], 'Commonwealth of England': ['Inglaterra', ING, []], 'Denmark-Norway': ['Dinamarca', '#8f9c6a', []], 'Polish-Lithuanian Commonwealth': ['Polonia-Lituania', '#a07a9a', []] },
moves: [
{ path: [[2.3, 48.5, 1618], [5, 51.5, 1618.5], [9.9, 48.5, 1619.8]], label: 'Descartes, soldado', color: ROJO, icon: 'ejercito', width: 5, until: 1628 },
{ path: [[2.4, 49, 1628], [3.5, 51, 1628.5], [4.8, 52.2, 1629]], label: 'Descartes, a Holanda', color: ROJO, icon: 'gente', width: 5, until: 1655 },
{ path: [[5, 52.6, 1649.6], [10.5, 57.5, 1649.8], [17.8, 59.1, 1650]], label: 'y a morir de frío', color: ROJO, icon: 'barco', width: 5, until: 1672 },
{ path: [[2.5, 49, 1676.2], [0, 51.3, 1676.6], [4.2, 52, 1676.8], [9.6, 52.4, 1676.95]], label: 'Leibniz visita a Spinoza', color: AZUL, icon: 'gente', width: 5 }
],
events: [{ year: 1580, at: [0.69, 44.9], text: 'Montaigne: ¿qué sé yo?', kind: 'lugar', until: 1612, pulse: 8 }, { year: 1656.6, at: [4.9, 52.37], text: 'expulsan a Spinoza, 1656', kind: 'batalla', until: 1700, pulse: 5 }, { year: 1662, at: [3.08, 45.78], text: 'Pascal: la apuesta', kind: 'lugar', until: 1700, pulse: 6 }],
key: [['area', HOL, 'Holanda, el sitio más libre'], ['line', ROJO, 'Descartes'], ['line', AZUL, 'Leibniz']],
sure: 'Hechos y fechas bien documentados. El encuentro de Leibniz y Spinoza en 1676 es seguro; de qué hablaron lo sabemos solo por unas notas de Leibniz, que luego prefirió no contarlo mucho.',
sources: ['René Descartes', 'Michel de Montaigne', 'Baruch Spinoza', 'Gottfried Wilhelm Leibniz', 'Blaise Pascal', 'Rationalism', 'Cogito, ergo sum', 'School of Salamanca'],
beats: [
{ from: 1575, to: 1650, seconds: 14, box: NORTE, text: 'Europa se mata por la religión. ¿Queda algo seguro? Un soldado francés se encierra junto a una estufa y decide dudar de todo. Puede que lo engañe un demonio, pero si duda, piensa, y si piensa, existe. Sobre ese clavo cuelga todo lo demás.' },
{ from: 1651, to: 1716, seconds: 14, text: 'Spinoza pule lentes en Holanda y dice que Dios y la naturaleza son lo mismo. Lo expulsan de la sinagoga con 23 años. Leibniz va a verlo en secreto, y después escribe que este es el mejor de los mundos posibles. Voltaire se reirá de esa frase un siglo entero.' }
] },
{ short: 'Los británicos', title: 'Todo entra por los sentidos', towns: ['londres', 'oxford', 'edim', 'glas', 'kil', 'paris', 'ams', 'konig'],
polities: { 'Kingdom of England': ['Inglaterra', ING, []], 'Kingdom of Great Britain': ['Gran Bretaña', ING, []], 'United Kingdom': ['Reino Unido', ING, []], 'Kingdom of Scotland': ['Escocia', '#a0b0d0', []], 'Kingdom of France': ['Francia', FRA, []], 'Dutch Republic': ['Holanda', HOL, []], 'British Empire': ['Reino Unido', ING, []] },
moves: [
{ path: [[2.2, 49, 1651.5], [1.3, 50.6, 1651.8], [0, 51.4, 1652]], label: 'Hobbes vuelve', color: OCRE, icon: 'barco', width: 5, until: 1679 },
{ path: [[0, 51.6, 1683.6], [2.5, 52, 1683.8], [4.7, 52.3, 1684]], label: 'Locke huye', color: AZUL, icon: 'barco', width: 5, until: 1688 },
{ path: [[4.6, 52.1, 1688.9], [2.5, 51.9, 1689], [0.1, 51.6, 1689.1]], label: 'y vuelve con la revolución', color: AZUL, icon: 'barco', width: 5, until: 1715 }
],
events: [{ year: 1739, at: [-3.19, 55.95], text: 'Hume, 1739', kind: 'lugar', until: 1800, pulse: 8 }, { year: 1776, at: [-4.25, 55.86], text: 'Adam Smith, 1776', kind: 'lugar', until: 1800, pulse: 8 }, { year: 1789, at: [-0.5, 50.9], text: 'Bentham: la felicidad del mayor número', kind: 'lugar', until: 1835, pulse: 8 }],
key: [['line', OCRE, 'Hobbes'], ['line', AZUL, 'Locke']],
sure: 'Hechos bien documentados. Locke defendió la libertad y a la vez tuvo acciones en una compañía que vendía esclavos, y Hume escribió una nota racista que hoy se le reprocha.',
sources: ['Empiricism', 'Thomas Hobbes', 'John Locke', 'George Berkeley', 'David Hume', 'Scottish Enlightenment', 'Utilitarianism', 'Jeremy Bentham'],
beats: [
{ from: 1648, to: 1715, seconds: 13, box: [-11, 47, 10, 59], text: 'Hobbes ha visto la guerra civil: sin un poder fuerte, la vida es «solitaria, pobre, sucia, bruta y corta». Locke contesta: nacemos libres y el Gobierno es un encargo que se puede retirar. Un siglo después, esas palabras están en la independencia de Estados Unidos.' },
{ from: 1720, to: 1835, seconds: 14, text: 'Hume, gordo y simpático, hace la pregunta que más molesta: que el sol haya salido siempre, ¿prueba que saldrá mañana? No, es costumbre. Busca su «yo» y solo encuentra un desfile de sensaciones. Buda había dicho lo mismo.' }
] },
{ short: 'La Ilustración', title: 'Atrévete a saber', towns: ['paris', 'gine', 'ferney', 'pots', 'sanpe', 'konig', 'milan', 'edim', 'londres', 'berlin', 'ams'],
polities: { 'Kingdom of France': ['Francia', FRA, []], 'Kingdom of Prussia': ['Prusia', PRU, []], 'Russian Empire': ['Imperio ruso', '#7a9a6a', []], 'Kingdom of Great Britain': ['Gran Bretaña', ING, []], 'Austrian Empire': ['Austria', AUS, []], 'Habsburg Monarchy': ['Austria', AUS, []], 'Holy Roman Empire': ['Sacro Imperio', '#d9c9a0', []], 'British Empire': ['Gran Bretaña', ING, []], 'Polish-Lithuanian Commonwealth': ['Polonia-Lituania', '#a07a9a', []], 'French First Republic': ['Francia', FRA, []] },
moves: [
{ path: [[2.5, 49, 1750.3], [7, 51.5, 1750.4], [12.9, 52.4, 1750.5]], label: 'Voltaire, con Federico', color: ROJO, icon: 'gente', width: 5, until: 1757 },
{ path: [[2.6, 49, 1773.4], [13, 53, 1773.6], [22, 56.5, 1773.7], [30, 59.7, 1773.8]], label: 'Diderot, con Catalina', color: AZUL, icon: 'gente', width: 5, until: 1786 },
{ path: [[2.2, 49.1, 1766], [1, 50.6, 1766.05], [-0.2, 51.4, 1766.1]], label: 'Rousseau huye con Hume', color: OCRE, icon: 'barco', width: 5, until: 1775 }
],
events: [{ year: 1751.5, at: [2.35, 48.86], text: 'la Enciclopedia, 1751', kind: 'lugar', until: 1772, pulse: 5 }, { year: 1764, at: [9.19, 45.46], text: 'Beccaria contra la tortura', kind: 'lugar', until: 1790, pulse: 5 }, { year: 1781, at: [20.5, 54.71], text: 'Kant: Crítica de la razón pura', kind: 'lugar', pulse: 5 }, { year: 1792, at: [-0.12, 51.5], text: 'Wollstonecraft: ¿y las mujeres?', kind: 'lugar', pulse: 3 }],
key: [['line', ROJO, 'Voltaire'], ['line', AZUL, 'Diderot'], ['line', OCRE, 'Rousseau']],
sure: 'Hechos documentados. Los ilustrados hablaban de todos los hombres, y casi ninguno incluía a mujeres ni a esclavos. Kant escribió páginas racistas al mismo tiempo que su ética universal.',
sources: ['Age of Enlightenment', 'Encyclopédie', 'Voltaire', 'Jean-Jacques Rousseau', 'Denis Diderot', 'Immanuel Kant', 'Cesare Beccaria', 'Émilie du Châtelet'],
beats: [
{ from: 1732, to: 1772, seconds: 14, box: EUROPA, text: 'En los cafés y salones de París, una mujer suele presidir la charla. Diderot dirige una Enciclopedia que explica a Dios y también cómo se hace un zapato, y el rey la prohíbe. Voltaire defiende a un padre protestante ejecutado sin pruebas. Rousseau dice que la civilización nos ha estropeado.' },
{ from: 1773, to: 1804, seconds: 15, text: 'Kant no salió casi nunca de Königsberg, y sus vecinos ponían el reloj en hora con su paseo. Dice que no vemos las cosas como son, sino con las gafas de nuestra mente. Y da una regla: haz solo lo que querrías que hiciera todo el mundo. Trata a cada persona como un fin, nunca solo como un medio.' }
] },
{ short: 'Alemania', title: 'El espíritu a caballo', towns: ['jena', 'berlin', 'fran', 'weimar', 'konig', 'cope', 'paris', 'londres', 'viena', 'trev'],
polities: { 'First French Empire': ['Imperio de Napoleón', FRA, []], 'Kingdom of Prussia': ['Prusia', PRU, []], 'Austrian Empire': ['Imperio austríaco', AUS, []], 'Confederation of the Rhine': ['Confederación del Rin', '#9fb0d8', []], 'German Confederation': ['Confederación Germánica', '#b0b8b0', []], 'Kingdom of France': ['Francia', FRA, []], 'Russian Empire': ['Imperio ruso', '#7a9a6a', []], 'Kingdom of Bavaria': ['Baviera', '#7ab0c9', []] },
moves: [
{ path: [[2.5, 48.9, 1805.5], [8.5, 49.8, 1806], [11.5, 50.9, 1806.8], [13.2, 52.4, 1806.95]], label: 'Napoleón', color: ROJO, icon: 'ejercito', width: 6, until: 1813 },
{ path: [[11.5, 50.8, 1807], [11, 49.6, 1809], [8.8, 49.5, 1816], [13.2, 52.3, 1818]], label: 'Hegel', color: AZUL, icon: 'gente', width: 5, until: 1832 }
],
events: [{ year: 1819, at: [8.68, 50.11], text: 'Schopenhauer', kind: 'lugar', until: 1850, pulse: 5 }, { year: 1843, at: [12.57, 55.68], text: 'Kierkegaard: Temor y temblor', kind: 'lugar', pulse: 5 }],
key: [['line', ROJO, 'Napoleón'], ['line', AZUL, 'Hegel']],
sure: 'Que Hegel vio a Napoleón en Jena lo cuenta él en una carta, el día antes de la batalla. Schopenhauer puso sus clases a la misma hora que las de Hegel y no fue casi nadie.',
sources: ['German idealism', 'Georg Wilhelm Friedrich Hegel', 'Johann Gottlieb Fichte', 'Arthur Schopenhauer', 'Søren Kierkegaard', 'Jena Romanticism'],
beats: [
{ from: 1795, to: 1818, seconds: 13, box: [-3, 44, 25, 58], text: 'Jena, 1806. Hegel acaba su libro mientras entran los franceses, y ve pasar a Napoleón: «el alma del mundo, a caballo». Piensa que la historia avanza chocando: una idea, su contraria, y una tercera que guarda lo mejor de las dos.' },
{ from: 1819, to: 1856, seconds: 14, text: 'A su lado, dos que no aplauden. Schopenhauer lee los Upanishads y dice que por debajo de todo hay un deseo ciego que nunca se sacia; solo descansamos con la música y la compasión. En Copenhague, Kierkegaard rompe con su novia y escribe: la vida se entiende hacia atrás, pero se vive hacia delante.' }
] },
{ short: 'Los que sospechan', title: 'Marx, Mill y Nietzsche', towns: ['trev', 'paris', 'bru', 'londres', 'man', 'berlin', 'basi', 'sils', 'turin', 'weimar', 'viena', 'moscu', 'sanpe', 'jena'],
polities: { 'German Empire': ['Imperio alemán', PRU, []], 'Kingdom of Prussia': ['Prusia', PRU, []], 'French Third Republic': ['Francia', FRA, []], 'Second French Empire': ['Francia', FRA, []], 'Austria-Hungary': ['Austria-Hungría', AUS, []], 'Austrian Empire': ['Imperio austríaco', AUS, []], 'Russian Empire': ['Imperio ruso', '#7a9a6a', []], 'Kingdom of Italy': ['Italia', '#7aa06a', []], 'British Empire': ['Reino Unido', ING, []], 'Kingdom of France': ['Francia', FRA, []] },
moves: [
{ path: [[6.8, 49.9, 1843], [2.5, 48.9, 1843.8], [4.2, 50.7, 1845], [6.8, 50.8, 1848.4], [2.6, 49.1, 1849.5], [0, 51.4, 1849.7]], label: 'Marx, expulsado de tres países', color: ROJO, icon: 'gente', width: 6, until: 1875 },
{ path: [[11.9, 51.2, 1869], [7.7, 47.7, 1869.3], [9.6, 46.5, 1881], [7.7, 45.2, 1888.6]], label: 'Nietzsche', color: MORADO, icon: 'gente', width: 6, until: 1900 }
],
events: [{ year: 1859, at: [-0.12, 51.5], text: 'Mill: Sobre la libertad; Darwin', kind: 'lugar', until: 1885, pulse: 6 }, { year: 1889, at: [7.69, 45.07], text: 'Turín, enero de 1889', kind: 'lugar', pulse: 5 }, { year: 1899.9, at: [16.37, 48.21], text: 'Freud: los sueños', kind: 'lugar', pulse: 4 }],
key: [['line', ROJO, 'Marx'], ['line', MORADO, 'Nietzsche']],
sure: 'Hechos documentados. La escena de Nietzsche abrazado a un caballo azotado en Turín es famosa, pero se contó años después y no está probada. Su hermana retocó sus papeles y se los acercó a los nazis.',
sources: ['Karl Marx', 'Friedrich Engels', 'John Stuart Mill', 'Harriet Taylor Mill', 'Friedrich Nietzsche', 'Sigmund Freud', 'Hermeneutics of suspicion'],
beats: [
{ from: 1841, to: 1872, seconds: 14, box: [-7, 42, 22, 57], text: '«Los filósofos solo han interpretado el mundo; se trata de cambiarlo». Marx lo escribe con 26 años. Lo echan de Francia, de Bélgica y de Alemania, y en Londres empeña el abrigo mientras escribe «El capital». Mill, con las ideas de su mujer, Harriet, pide libertad para el que piensa distinto y el voto para ellas.' },
{ from: 1873, to: 1904, seconds: 15, text: 'Nietzsche, casi ciego, camina por los Alpes ocho horas al día. Dios ha muerto, dice, y lo hemos matado nosotros: no es un grito de alegría, es un aviso. Si nadie nos dicta qué vale, ¿quién lo va a decidir? Freud añade que ni siquiera mandamos en nuestra propia casa.' }
] }
] };
})();
