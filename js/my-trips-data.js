/* My trips: edit this file to add countries, trips and descriptions.

   countries  key: ISO 3166-1 alpha-3 code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)
     name     text shown on the page
     at       [longitude, latitude] where the globe stops
     home     text for my home country, which has no trips
     small    true for places too small to see: a dot is drawn, and the globe zooms in more

   trips      one entry per trip; a trip through several countries lists them all
     countries  country codes
     when       'YYYY' or 'YYYY-MM'; for a trip across months, ['YYYY-MM', 'YYYY-MM']
     who        who I travelled with (optional); if it changed by country, { KOR: 'Friends', CHN: 'Solo' }
     note       optional short text next to the date
     places     optional, the places seen in each country: { ITA: 'Venice' }
     description  the text shown when the trip is clicked; leave '' for the placeholder

   lived      the places I have lived in, in order; 'now' ends the current one
     at       [longitude, latitude] of the city's dot (optional) */

window.MY_TRIPS = {
    placeholder: 'Description coming soon.',

    countries: {
        ESP: { name: 'Spain',           at: [-3.6, 40.2], home: 'Home country' },
        GRC: { name: 'Greece',          at: [22.5, 39] },
        TUR: { name: 'Turkey',          at: [34.5, 39] },
        HRV: { name: 'Croatia',         at: [16.2, 44.8] },
        ITA: { name: 'Italy',           at: [12.4, 42.6] },
        CHE: { name: 'Switzerland',     at: [8.2, 46.8] },
        DNK: { name: 'Denmark',         at: [10, 55.9] },
        SWE: { name: 'Sweden',          at: [15.8, 61.5] },
        FIN: { name: 'Finland',         at: [26, 63.5] },
        DEU: { name: 'Germany',         at: [10.3, 51.1] },
        EST: { name: 'Estonia',         at: [25.7, 58.7] },
        RUS: { name: 'Russia',          at: [45, 59] },
        USA: { name: 'United States',   at: [-98, 39] },
        GBR: { name: 'United Kingdom',  at: [-3, 54.8] },
        PRT: { name: 'Portugal',        at: [-8.2, 39.6] },
        CZE: { name: 'Czechia',         at: [15.3, 49.8] },
        AUT: { name: 'Austria',         at: [14.2, 47.6] },
        NLD: { name: 'Netherlands',     at: [5.5, 52.2] },
        FRA: { name: 'France',          at: [2.5, 46.6] },
        MCO: { name: 'Monaco',          at: [7.42, 43.74], small: true },

        MAR: { name: 'Morocco',     at: [-7.2, 31.7] },
        JPN: { name: 'Japan',       at: [138.4, 36.2] },
        CHN: { name: 'China',       at: [104, 34] },
        KOR: { name: 'South Korea', at: [128, 36.3] },
        THA: { name: 'Thailand',    at: [101, 15.5] },
        TWN: { name: 'Taiwan',      at: [120.9, 23.7] },
        HKG: { name: 'Hong Kong',   at: [114.17, 22.35], small: true },
        IRL: { name: 'Ireland',     at: [-7.9, 53.1] },
        BEL: { name: 'Belgium',     at: [4.7, 50.7] },
        MAC: { name: 'Macao',       at: [113.55, 22.16], small: true },
        MEX: { name: 'Mexico',      at: [-102.3, 23.9] },
        CAN: { name: 'Canada',      at: [-105, 57] },
        SGP: { name: 'Singapore',   at: [103.82, 1.35], small: true },
        MYS: { name: 'Malaysia',    at: [102.2, 4] },
        VNM: { name: 'Vietnam',     at: [108, 14.3] },
        KHM: { name: 'Cambodia',    at: [104.9, 12.7] }
    },

    trips: [
        {
            countries: ['GRC', 'TUR', 'HRV', 'ITA'], when: '2011', who: 'Family', note: 'Cruise',
            places: { GRC: 'Athens, Rhodes, Santorini', TUR: 'Ephesus', HRV: 'Dubrovnik', ITA: 'Venice' },
            description: ''
        },
        { countries: ['CHE'], when: '2011', who: 'Classmates', note: 'School trip', description: '' },
        {
            countries: ['DNK', 'SWE', 'FIN', 'DEU', 'EST', 'RUS'], when: '2012', who: 'Family', note: 'Cruise',
            places: {
                DNK: 'Copenhagen', SWE: 'Stockholm', FIN: 'Helsinki',
                DEU: 'Berlin', EST: 'Tallinn', RUS: 'Saint Petersburg'
            },
            description: ''
        },
        { countries: ['GBR'], when: '2012-07', places: { GBR: 'Cambridge' }, description: '' },
        { countries: ['USA'], when: '2013-08', who: 'Family', places: { USA: 'New York' }, description: '' },
        { countries: ['CZE'], when: '2013-10', who: 'Family', places: { CZE: 'Prague' }, description: '' },
        { countries: ['ITA'], when: '2014-04', who: 'Family', note: 'Easter', places: { ITA: 'Rome' }, description: '' },
        { countries: ['GBR'], when: '2014-07', who: 'Family', places: { GBR: 'Scotland' }, description: '' },
        { countries: ['ITA'], when: '2014-10', who: 'Family', places: { ITA: 'Milan' }, description: '' },
        { countries: ['PRT'], when: '2016', who: 'Brother', description: '' },
        { countries: ['AUT'], when: '2017', who: 'Brother', places: { AUT: 'Vienna' }, description: '' },
        { countries: ['NLD'], when: '2018', who: 'Erasmus friends', places: { NLD: 'Amsterdam' }, description: '' },
        { countries: ['ITA'], when: '2018-08', who: 'Family', places: { ITA: 'Milan, Florence' }, description: '' },
        { countries: ['ITA'], when: ['2018-09', '2019-06'], note: 'Erasmus', places: { ITA: 'Milan' }, description: '' },
        { countries: ['ITA'], when: '2019', who: 'Family', note: 'Carnival', places: { ITA: 'Venice, Milan, Como' }, description: '' },
        {
            countries: ['FRA', 'MCO'], when: '2019-04', who: 'Family',
            places: { FRA: 'Provence, Côte d\'Azur, Avignon, Saint-Paul-de-Vence' }, description: ''
        },
        { countries: ['TUR'], when: '2019-07', who: 'Family', places: { TUR: 'Cappadocia, Pamukkale, Istanbul' }, description: '' },
        { countries: ['PRT'], when: '2020-09', who: 'Brother and C', places: { PRT: 'Lisbon' }, description: '' },
        {
            countries: ['FRA'], when: '2022-08', who: 'Family',
            places: { FRA: 'Toulouse, Albi, Grenoble, Lyon, Annecy, Mont Blanc' }, description: ''
        },

        { countries: ['MAR'], when: '2023-03', who: 'Brother', description: '' },
        { countries: ['MAR'], when: '2025-12', who: 'Family', description: '' },

        { countries: ['JPN'], when: '2023', who: 'Solo', description: '' },
        { countries: ['JPN'], when: '2025', who: 'Solo', description: '' },

        { countries: ['CHN'], when: '2023-12', who: 'Solo', description: '' },
        { countries: ['CHN'], when: '2024-09', who: 'Solo', description: '' },
        { countries: ['CHN'], when: '2025-05', who: 'Brother and his girlfriend', description: '' },

        { countries: ['KOR'], when: '2024-04', who: 'Solo', note: 'ICASSP', description: '' },
        {
            countries: ['KOR', 'CHN'], when: '2026-05', who: { KOR: 'Friends (B, R)', CHN: 'Solo' },
            places: { KOR: 'Seoul, Gyeongju, Busan', CHN: 'Guangzhou' }, description: ''
        },

        { countries: ['THA'], when: '2024', who: 'Brother', description: '' },
        { countries: ['TWN'], when: '2024', who: 'Solo', description: '' },
        { countries: ['HKG'], when: '2024', who: 'Solo', description: '' },
        { countries: ['HKG', 'MAC', 'CHN'], when: '2025-11', who: 'Solo', places: { CHN: 'Shenzhen' }, description: '' },
        { countries: ['IRL'], when: '2024', who: 'Friends (N, D, A)', description: '' },
        { countries: ['BEL'], when: '2025', who: 'Parents', description: '' },
        { countries: ['MEX'], when: '2024-12', who: 'Family', description: '' },
        { countries: ['CAN'], when: '2026-08', who: 'Family', description: '' },
        { countries: ['ITA'], when: '2026-09', who: 'Parents', note: 'IWAENC', places: { ITA: 'Cremona' }, description: '' },
        { countries: ['SGP', 'MYS'], when: '2026-11', who: 'Solo', description: '' },
        { countries: ['VNM', 'KHM'], when: ['2026-12', '2027-01'], who: 'Family', description: '' }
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
    ]
};
