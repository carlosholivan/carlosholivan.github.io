/* My trips: edit this file to add countries and trips.

   countries  key: ISO 3166-1 alpha-3 code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)
     name     text shown on the page
     es       the name in Spanish, for the trip pages
     at       [longitude, latitude] where the globe stops
     home     text for my home country, which has no trips
     small    true for places too small to see: a dot is drawn, and the globe zooms in more

   trips      one entry per trip; a trip through several countries lists them all.
              Two trips in the same month go in the order in which they are listed here
     countries  country codes
     when       'YYYY' or 'YYYY-MM'; for a trip across months, ['YYYY-MM', 'YYYY-MM']
     who        who I travelled with (optional); if it changed by country, { KOR: 'Friends', CHN: 'Solo' }
     note       optional short text next to the date
     living     true for a time living there, which does not count as a trip
     places     optional, the places seen in each country: { ITA: 'Venice' }
     page       the trip's own page: 'japan-2023' is trips/japan-2023.html

   lived      the places I have lived in, in order; 'now' ends the current one
     at       [longitude, latitude] of the city's dot (optional) */

window.MY_TRIPS = {
    countries: {
        ESP: { name: 'Spain',           es: 'España', at: [-3.6, 40.2], home: 'Home country' },
        GRC: { name: 'Greece',          es: 'Grecia', at: [22.5, 39] },
        TUR: { name: 'Turkey',          es: 'Turquía', at: [34.5, 39] },
        HRV: { name: 'Croatia',         es: 'Croacia', at: [16.2, 44.8] },
        ITA: { name: 'Italy',           es: 'Italia', at: [12.4, 42.6] },
        CHE: { name: 'Switzerland',     es: 'Suiza', at: [8.2, 46.8] },
        DNK: { name: 'Denmark',         es: 'Dinamarca', at: [10, 55.9] },
        SWE: { name: 'Sweden',          es: 'Suecia', at: [15.8, 61.5] },
        FIN: { name: 'Finland',         es: 'Finlandia', at: [26, 63.5] },
        DEU: { name: 'Germany',         es: 'Alemania', at: [10.3, 51.1] },
        EST: { name: 'Estonia',         es: 'Estonia', at: [25.7, 58.7] },
        RUS: { name: 'Russia',          es: 'Rusia', at: [45, 59] },
        USA: { name: 'United States',   es: 'Estados Unidos', at: [-98, 39] },
        GBR: { name: 'United Kingdom',  es: 'Reino Unido', at: [-3, 54.8] },
        PRT: { name: 'Portugal',        es: 'Portugal', at: [-8.2, 39.6] },
        CZE: { name: 'Czechia',         es: 'República Checa', at: [15.3, 49.8] },
        AUT: { name: 'Austria',         es: 'Austria', at: [14.2, 47.6] },
        NLD: { name: 'Netherlands',     es: 'Países Bajos', at: [5.5, 52.2] },
        FRA: { name: 'France',          es: 'Francia', at: [2.5, 46.6] },
        MCO: { name: 'Monaco',          es: 'Mónaco', at: [7.42, 43.74], small: true },

        MAR: { name: 'Morocco',     es: 'Marruecos', at: [-7.2, 31.7] },
        JPN: { name: 'Japan',       es: 'Japón', at: [138.4, 36.2] },
        CHN: { name: 'China',       es: 'China', at: [104, 34] },
        KOR: { name: 'South Korea', es: 'Corea del Sur', at: [128, 36.3] },
        THA: { name: 'Thailand',    es: 'Tailandia', at: [101, 15.5] },
        TWN: { name: 'Taiwan',      es: 'Taiwán', at: [120.9, 23.7] },
        HKG: { name: 'Hong Kong',   es: 'Hong Kong', at: [114.17, 22.35], small: true },
        IRL: { name: 'Ireland',     es: 'Irlanda', at: [-7.9, 53.1] },
        BEL: { name: 'Belgium',     es: 'Bélgica', at: [4.7, 50.7] },
        MAC: { name: 'Macao',       es: 'Macao', at: [113.55, 22.16], small: true },
        MEX: { name: 'Mexico',      es: 'México', at: [-102.3, 23.9] },
        CAN: { name: 'Canada',      es: 'Canadá', at: [-105, 57] },
        SGP: { name: 'Singapore',   es: 'Singapur', at: [103.82, 1.35], small: true },
        MYS: { name: 'Malaysia',    es: 'Malasia', at: [102.2, 4] },
        VNM: { name: 'Vietnam',     es: 'Vietnam', at: [108, 14.3] },
        KHM: { name: 'Cambodia',    es: 'Camboya', at: [104.9, 12.7] }
    },

    trips: [
        {
            countries: ['GRC', 'TUR', 'HRV', 'ITA'], when: '2011', who: 'Family', note: 'Cruise',
            places: { GRC: 'Athens, Rhodes, Santorini', TUR: 'Ephesus', HRV: 'Dubrovnik', ITA: 'Venice' },
            page: 'mediterranean-cruise-2011'
        },
        { countries: ['CHE'], when: '2011', who: 'Classmates', note: 'School trip', page: 'switzerland-2011' },
        {
            countries: ['DNK', 'SWE', 'FIN', 'DEU', 'EST', 'RUS'], when: '2012', who: 'Family', note: 'Cruise',
            places: {
                DNK: 'Copenhagen', SWE: 'Stockholm', FIN: 'Helsinki',
                DEU: 'Berlin', EST: 'Tallinn', RUS: 'Saint Petersburg'
            },
            page: 'baltic-cruise-2012'
        },
        { countries: ['GBR'], when: '2012-07', places: { GBR: 'Cambridge' }, page: 'united-kingdom-2012-07' },
        { countries: ['USA'], when: '2013-08', who: 'Family', places: { USA: 'New York' }, page: 'united-states-2013-08' },
        { countries: ['CZE'], when: '2013-10', who: 'Family', places: { CZE: 'Prague' }, page: 'czechia-2013-10' },
        { countries: ['ITA'], when: '2014-04', who: 'Family', note: 'Easter', places: { ITA: 'Rome' }, page: 'italy-2014-04' },
        { countries: ['GBR'], when: '2014-07', who: 'Family', places: { GBR: 'Scotland' }, page: 'united-kingdom-2014-07' },
        { countries: ['ITA'], when: '2014-10', who: 'Family', places: { ITA: 'Milan' }, page: 'italy-2014-10' },
        { countries: ['PRT'], when: '2016', who: 'Brother', page: 'portugal-2016' },
        { countries: ['AUT'], when: '2017', who: 'Brother', places: { AUT: 'Vienna' }, page: 'austria-2017' },
        { countries: ['NLD'], when: '2018', who: 'Erasmus friends', places: { NLD: 'Amsterdam' }, page: 'netherlands-2018' },
        { countries: ['ITA'], when: '2018-08', who: 'Family', places: { ITA: 'Milan, Florence' }, page: 'italy-2018-08' },
        { countries: ['ITA'], when: ['2018-09', '2019-06'], note: 'Erasmus', places: { ITA: 'Milan' }, page: 'italy-2018-09' },
        { countries: ['ITA'], when: '2019', who: 'Family', note: 'Carnival', places: { ITA: 'Venice, Milan, Como' }, page: 'italy-2019' },
        {
            countries: ['FRA', 'MCO'], when: '2019-04', who: 'Family',
            places: { FRA: 'Provence, Côte d\'Azur, Avignon, Saint-Paul-de-Vence' }, page: 'france-monaco-2019-04'
        },
        { countries: ['TUR'], when: '2019-07', who: 'Family', places: { TUR: 'Cappadocia, Pamukkale, Istanbul' }, page: 'turkey-2019-07' },
        { countries: ['PRT'], when: '2020-09', who: 'Brother and C', places: { PRT: 'Lisbon' }, page: 'portugal-2020-09' },
        {
            countries: ['FRA'], when: '2022-08', who: 'Family',
            places: { FRA: 'Toulouse, Albi, Grenoble, Lyon, Annecy, Mont Blanc' }, page: 'france-2022-08'
        },

        { countries: ['MAR'], when: '2023-03', who: 'Brother', page: 'morocco-2023-03' },
        { countries: ['MAR'], when: '2025-12', who: 'Family', places: { MAR: 'Tetouan, Chefchaouen, Fez, Volubilis, Meknes, Rabat, Casablanca, Marrakesh' }, page: 'morocco-2025-12' },

        { countries: ['JPN'], when: ['2023-04', '2024-08'], living: true, places: { JPN: 'Tokyo, Nara' }, page: 'japan-2023' },
        { countries: ['JPN'], when: '2025-09', living: true, places: { JPN: 'Osaka' }, page: 'japan-2025' },

        { countries: ['CHN'], when: '2023-12', who: 'D', places: { CHN: 'Beijing, Xi\'an, Shanghai' }, page: 'china-2023-12' },
        { countries: ['BEL'], when: '2025-04', who: 'Parents', page: 'belgium-2025' },
        { countries: ['CHN'], when: ['2025-04', '2025-05'], who: 'Brother and his girlfriend', places: { CHN: 'Chengdu, Zhangjiajie, Chongqing' }, page: 'china-2025-05' },

        { countries: ['KOR'], when: '2024-04', who: 'Solo', note: 'ICASSP', page: 'south-korea-2024-04' },
        {
            countries: ['KOR', 'CHN'], when: '2026-05', who: { KOR: 'Friends (B, R)', CHN: 'Solo' },
            places: { KOR: 'Seoul, Gyeongju, Busan', CHN: 'Shenzhen, Guangzhou' }, page: 'south-korea-china-2026-05'
        },

        { countries: ['THA'], when: '2024-05', who: 'Brother', page: 'thailand-2024' },
        {
            countries: ['TWN', 'HKG', 'CHN'], when: ['2024-08', '2024-09'], who: { TWN: 'M', HKG: 'D', CHN: 'D' },
            places: { CHN: 'Guilin' }, page: 'taiwan-hong-kong-china-2024'
        },
        { countries: ['HKG', 'MAC', 'CHN'], when: '2025-11', who: 'Solo', places: { CHN: 'Shenzhen' }, page: 'hong-kong-macao-china-2025-11' },
        {
            countries: ['IRL', 'GBR'], when: '2024-11', who: { IRL: 'Friends (A, D, N)', GBR: 'Brother' },
            places: { GBR: 'London' }, page: 'ireland-2024'
        },
        { countries: ['MEX'], when: '2024-12', who: 'Family', page: 'mexico-2024-12' },
        { countries: ['CAN'], when: '2026-08', who: 'Family', places: { CAN: 'Toronto, Niagara Falls, Ottawa, Quebec City, Tadoussac, Montreal' }, page: 'canada-2026-08' },
        { countries: ['ITA'], when: '2026-09', who: 'Parents', note: 'IWAENC', places: { ITA: 'Cremona' }, page: 'italy-2026-09' },
        { countries: ['SGP', 'MYS'], when: '2026-11', who: 'Solo', page: 'singapore-malaysia-2026-11' },
        { countries: ['VNM', 'KHM'], when: ['2026-12', '2027-01'], who: 'Family', page: 'vietnam-cambodia-2026' }
    ],

    lived: [
        { country: 'ESP', when: ['1993', '2012-06'], city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'GBR', when: '2012-07', city: 'Cambridge', at: [0.12, 52.2] },
        { country: 'ESP', when: ['2012-08', '2018-08'], city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'ITA', when: ['2018-09', '2019-06'], city: 'Milan', at: [9.19, 45.46] },
        { country: 'ESP', when: ['2019-07', '2023-04'], city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'JPN', when: ['2023-04', '2023-07'], city: 'Tokyo', at: [139.69, 35.69] },
        { country: 'ESP', when: '2023-08', city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'JPN', when: ['2023-09', '2023-12'], city: 'Tokyo', at: [139.69, 35.69] },
        { country: 'JPN', when: ['2024-01', '2024-08'], city: 'Nara', at: [135.83, 34.68] },
        { country: 'ESP', when: ['2024-09', '2024-12'], city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'GBR', when: ['2025-01', '2025-03'], city: 'London', at: [-0.13, 51.51] },
        { country: 'ESP', when: ['2025-04', '2025-08'], city: 'Zaragoza', at: [-0.88, 41.65] },
        { country: 'JPN', when: ['2025-09', 'now'], city: 'Osaka', at: [135.5, 34.69] }
    ],

    // Pages about a country where I live, not trips: first in Local trips, and in the blog by date
    living: [
        { country: 'JPN', when: '2026-12', title: 'Viviendo en Japón', text: 'Cultura, costumbres, momiji y escapadas desde donde vivo.', image: 'images/trips/japan/mapa-ruta.jpg', page: 'trips/japan.html' }
    ],

    // Outings in the country where I live: { when: '2026-11', title, text, image, page }
    local: [],

    // Personal news for the blog
    news: [
        { when: '2026-03', title: 'Mi experiencia como estudiante Vulcanus en Japón', text: 'Un año en Japón, entre 2023 y 2024. Cuento el dinero, las prácticas, consejos para la solicitud, y lo bueno y lo malo.', image: 'images/japan-flag.svg', page: 'vulcanus.html' },
        { when: '2023-08', title: 'Mis prácticas en Sony, en Tokio', text: 'De abril a julio de 2023 hice unas prácticas en Sony AI. ¡Una experiencia increíble, en lo técnico y en lo personal!', image: 'images/sony.png', page: 'sony-internship-2023.html' },
        { when: '2021-11', title: 'ISMIR 2021, mi primer congreso', text: 'Fui voluntario en ISMIR 2021, mi primer congreso académico. Cuento cómo fue y lo que más me gustó.', image: 'images/ismir2021.png', page: 'ismir2021.html' }
    ],

    // What the blog says about each trip, by page. The others show their places.
    blog: {
        'vietnam-cambodia-2026': { title: 'Vietnam 1.0 y Camboya 1.0 en familia', text: 'De Hanói a Hội An, entre barcas redondas, farolillos y café con huevo. ¡Y la gente, majísima!', image: 'hoi-an-noche-barco.jpg' },
        'canada-2026-08': { title: 'Canadá 1.0: el este en familia', text: 'De Toronto a Montreal en autobús, con las cataratas del Niágara y las ballenas de Tadoussac. Lo que más me gustó: los paisajes.' },
        'south-korea-china-2026-05': { title: 'Corea del Sur 2.0 con amigos y China 5.0 por mi cuenta', text: 'Seúl, Gyeongju y Busan en tren, y después tres noches entre Shenzhen y Guangzhou.' },
        'china-2025-05': { title: 'China 3.0 con mi hermano y su novia', text: 'Diez días entre Chengdu, Zhangjiajie y Chongqing. ¡Los pandas nos gustaron mucho más de lo que creíamos!' },
        'south-korea-2024-04': { title: 'Corea del Sur 1.0: Seúl en solitario', text: 'Fui por el congreso ICASSP y aproveché los ratos libres para ver la ciudad. También me dio tiempo a la frontera con Corea del Norte y a Suwon.' },
        'china-2023-12': { title: 'China 1.0 con D, mi primera vez', text: "Lo que más me sorprendió fue un show enorme en Xi'an, con camellos y lobos de verdad. ¡Una barbaridad!" }
    }
};

// "China 3.0": the name of a country with the number of the trip there. A trip without a month
// goes at the end of its year, and the times living in a country do not count.
window.MY_TRIPS.numbered = function (trip, code, name) {
    if (trip.living) return name;
    var order = function (t) { var d = [].concat(t.when)[0]; return d.length === 4 ? d + '-99' : d; };
    var before = window.MY_TRIPS.trips.filter(function (t, i, all) {
        if (t.living || t === trip || t.countries.indexOf(code) < 0) return false;
        return order(t) < order(trip) || order(t) === order(trip) && i < all.indexOf(trip);
    });
    return name + ' ' + (before.length + 1) + '.0';
};
