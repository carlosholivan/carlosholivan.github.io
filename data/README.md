`historia.json` is an adaptation of [Cliopatria](https://github.com/Seshat-Global-History-Databank/cliopatria)
(Seshat Global History Databank, [doi:10.1038/s41597-025-04516-9](https://doi.org/10.1038/s41597-025-04516-9)),
licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: coordinates rounded, shared
borders stored once, alliances and vassalages left out, names translated into Spanish.
`.github/historia/build.js` makes it.

## Cities in 3D

`ciudad-<id>.json` holds the outlines of water and walls and the relief of each city of `historia-ciudades.html`.
`.github/historia/ciudad.py` makes them.

- Outlines: a derivative of [Overture Maps](https://overturemaps.org) (theme *base*, release 2026-12-16.0), which takes them from
  OpenStreetMap. © OpenStreetMap contributors. These files are available under the
  [Open Database License (ODbL)](https://opendatacommons.org/licenses/odbl/1-0/). Changes: cut to a box around each city,
  simplified and turned into metres from its centre. Positions of monuments in `js/historia-ciudad-<id>.js` also come from there.
- Relief: [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Mapzen, with data from SRTM, GMTED2010 and ETOPO1), smoothed.
- The buildings are our own models, made from published plans and measures. The sources are listed in each city and monument.

`node .github/historia/ciudades.js` checks them. `js/historia-three.js` is a reduced build of [three.js](https://threejs.org) r188 (MIT).
