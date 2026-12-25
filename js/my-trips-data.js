/* My trips: edit this file to add countries, trips and descriptions.

   countries  key: ISO 3166-1 alpha-3 code (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3)
     name     text shown on the page
     at       [longitude, latitude] where the globe stops
     small    true for places too small to see: a dot is drawn, and the globe zooms in more

   trips      one entry per trip; a trip through several countries lists them all
     countries  country codes
     when       'YYYY' or 'YYYY-MM'; for a trip across months, ['YYYY-MM', 'YYYY-MM']
     who        who I travelled with
     note       optional short text next to the date
     description  the text shown when the trip is clicked; leave '' for the placeholder */

window.MY_TRIPS = {
    placeholder: 'Description coming soon.',

    countries: {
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
        { countries: ['MAR'], when: '2023-03', who: 'Brother', description: '' },
        { countries: ['MAR'], when: '2025-12', who: 'Family', description: '' },

        { countries: ['JPN'], when: '2023', who: 'Solo', description: '' },
        { countries: ['JPN'], when: '2025', who: 'Solo', description: '' },

        { countries: ['CHN'], when: '2023-12', who: 'Solo', description: '' },
        { countries: ['CHN'], when: '2024-09', who: 'Solo', description: '' },
        { countries: ['CHN'], when: '2025-05', who: 'Brother and his girlfriend', description: '' },
        { countries: ['CHN'], when: '2025-11', who: 'Solo', description: '' },
        { countries: ['CHN'], when: '2026-05', who: 'Solo', description: '' },

        { countries: ['KOR'], when: '2024-04', who: 'Solo', note: 'ICASSP', description: '' },
        { countries: ['KOR'], when: '2026-05', who: 'Friends (R, B)', description: '' },

        { countries: ['THA'], when: '2024', who: 'Brother', description: '' },
        { countries: ['TWN'], when: '2024', who: 'Solo', description: '' },
        { countries: ['HKG'], when: '2024', who: 'Solo', description: '' },
        { countries: ['HKG', 'MAC'], when: '2025', who: 'Solo', description: '' },
        { countries: ['IRL'], when: '2024', who: 'Friends (N, D, A)', description: '' },
        { countries: ['BEL'], when: '2025', who: 'Parents', description: '' },
        { countries: ['MEX'], when: '2025-12', who: 'Family', description: '' },
        { countries: ['CAN'], when: '2026-08', who: 'Family', description: '' },
        { countries: ['SGP', 'MYS'], when: '2026-11', who: 'Solo', description: '' },
        { countries: ['VNM', 'KHM'], when: ['2026-12', '2027-01'], who: 'Family', description: '' }
    ]
};
