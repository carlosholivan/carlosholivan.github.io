/* The cities in 3D of historia-ciudades.html: loads a city (js/historia-ciudad-<id>.js, format explained in -angkor.js),
   builds it once with js/historia-ciudad-formas.js and moves it through the years. Nothing is drawn while nothing changes. */
import * as T from './historia-three.js';
import { Pluma, FORMAS as FORMAS1, PIEZAS as PIEZAS1, muralla, AGUA } from './historia-ciudad-formas.js';
import { FORMAS2, PIEZAS2 } from './historia-ciudad-formas2.js';
import { FORMAS3, PIEZAS3 } from './historia-ciudad-formas3.js';
import { FORMAS4, PIEZAS4 } from './historia-ciudad-formas4.js';
import { FORMAS5, PIEZAS5 } from './historia-ciudad-formas5.js';
import { FORMAS6, PIEZAS6 } from './historia-ciudad-formas6.js';
import { FORMAS7, PIEZAS7 } from './historia-ciudad-formas7.js';
import { ruido, cielo, HORAS } from './historia-ciudad-detalle.js';
import { Cerca, relieves, ocupacion, conDetalle, esArbol } from './historia-ciudad-cerca.js';
import { Paseo } from './historia-ciudad-paseo.js';
const FORMAS = { ...FORMAS1, ...FORMAS2, ...FORMAS3, ...FORMAS4, ...FORMAS5, ...FORMAS6, ...FORMAS7 }, PIEZAS = { ...PIEZAS1, ...PIEZAS2, ...PIEZAS3, ...PIEZAS4, ...PIEZAS5, ...PIEZAS6, ...PIEZAS7 };

const App = window.HistoriaApp, el = App.el, $ = id => document.getElementById(id), LISTA = window.CIUDADES_INDICE;
const CERT = [['Seguro', 'El edificio existe o se ha excavado, y su sitio y su tamaño se conocen.'], ['Probable', 'Se sabe que existió. Parte del sitio, de la altura o de la forma es una deducción.'], ['Hipótesis', 'Colocado para dar una idea. Así pudo ser, pero no hay prueba de este detalle.']];
const CERT_COLOR = ['#3f8f6b', '#d9a13b', '#8f7fc0'], calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, smooth = t => t * t * (3 - 2 * t);
const yearText = y => { y = Math.round(y); return y <= 0 ? (1 - y) + ' a. C.' : y < 1000 ? y + ' d. C.' : String(y); };
window.añoCiudad = yearText;
const url = f => new URL('../' + f, import.meta.url).href;

/* ---------- The shader: height by year, patterns on the walls, colours of certainty ---------- */
const V3 = (...a) => ({ value: new T.Vector3(...a) }), uni = { uYear: { value: 0 }, uCert: { value: 0 }, uTime: { value: 0 }, uNoche: { value: 0 }, tNoise: { value: null }, uSol: V3(0, 1, 0), uLuz: V3(), uAlto: V3(), uBajo: V3(), uNiebla: { value: new T.Vector2(2000, 9000) }, uCerca: V3(0, 0, 0), uCercaA: V3(0, 0, 0), uNunca: V3(0, 0, 0), uArte: { value: 0 } };
const LIFE = `
uniform float uYear;
float hash2(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float alive(vec4 l, vec2 at){
    float up = l.y > l.x ? smoothstep(l.x, l.y, uYear) : step(l.x, uYear);
    float down = smoothstep(l.z, l.z + 12.0, uYear);
    float left = l.w * (0.55 + 0.75 * hash2(floor(at / 7.0)));
    return up * mix(1.0, min(left, 1.0), down);
}`;
/* Kinds of thing: `malla` the monuments, `lejos` the houses far away (hidden where the detailed ones stand), `cerca` the detailed ones,
   `gente` people who walk, `barca` boats, `aves` birds, `fijo` the traveller. */
const QUE = {
    malla: ['attribute vec4 aLife; attribute vec2 aBase;', 'float g = alive(aLife, position.xz); transformed.y = aBase.x + (transformed.y - aBase.x) * g; if (g < .004) transformed = vec3(0., -90000., 0.); alto = transformed.y - aBase.x;'],
    lejos: ['attribute vec4 aLife; uniform vec3 uLod;', 'vec2 spot = vec2(instanceMatrix[3].x, instanceMatrix[3].z); float g = alive(aLife, spot); alto = transformed.y * length(instanceMatrix[1].xyz); transformed.y *= g; if (g < .004 || distance(spot, uLod.xy) < uLod.z) transformed *= 0.;'],
    cerca: ['attribute vec4 aLife; attribute float aSuelo;', 'vec2 spot = vec2(instanceMatrix[3].x, instanceMatrix[3].z); float g = alive(aLife, spot), esc = length(instanceMatrix[1].xyz), y0 = instanceMatrix[3].y; alto = y0 + esc * transformed.y - aSuelo; transformed.y = (aSuelo - y0 + alto * g) / esc; if (g < .004) transformed *= 0.;'],
    barca: ['attribute vec4 aLife; attribute float aSuelo; uniform float uTime;', 'vec2 spot = vec2(instanceMatrix[3].x, instanceMatrix[3].z); float g = step(.5, alive(aLife, spot)), ph = uTime * .9 + spot.x; transformed.y += .07 * sin(ph) + position.x * .012 * sin(ph * .8 + 1.) + position.z * .03 * sin(ph * 1.1); transformed.xz += vec2(sin(uTime * .05 + spot.y) * 5., 0.); transformed *= g; alto = 2.;'],
    gente: ['attribute vec2 aLimb; attribute vec3 aSitio; attribute vec4 aRuta; attribute vec4 aPaso; attribute vec3 aPiel; uniform float uTime;', `transformed.xz *= aPaso.z; transformed.y *= aPaso.z; transformed = gira(transformed); float along = aRuta.w > 1. ? pasea() : 0.; transformed += aSitio + aRuta.xyz * along; alto = 2.;`],
    aves: ['attribute vec4 aVuelo; uniform float uTime;', 'float u = aVuelo.x + uTime * aVuelo.w * .3; transformed.y += abs(position.z) * sin(uTime * 9. * aVuelo.w + aVuelo.x * 5.) * .7; float cu = cos(u), su = sin(u); transformed = vec3(-transformed.x * su - transformed.z * cu, transformed.y, transformed.x * cu - transformed.z * su) + vec3(cu * aVuelo.y, aVuelo.z + 3. * sin(u * 2.), su * aVuelo.y); alto = 9.;'],
    fijo: ['', 'alto = 2.;']
};
const ANDA = `
float pasea(){ float f = fract((uTime * aPaso.y / aRuta.w + aPaso.x) * .5) * 2.; return f < 1. ? f : 2. - f; }
float hacia(){ return fract((uTime * aPaso.y / aRuta.w + aPaso.x) * .5) < .5 ? 1. : -1.; }
vec3 gira(vec3 v, float mover){
    float anda = step(1., aRuta.w), sw = anda * sin(uTime * aPaso.y * 4.4 + aPaso.w * 30.) * .52 + (1. - anda) * .1 * sin(uTime * (.7 + aPaso.w) + aPaso.w * 20.), l = aLimb.x;
    if (abs(l) > .5) { float py = abs(l) > 1.5 ? 1.42 : .86, a = abs(l) > 1.5 ? -sw * sign(l) * .8 - (1. - anda) * step(.6, aPaso.w) * step(0., l) * .9 : sw * sign(l) * anda; float c = cos(a), s = sin(a); v.y -= py * mover; v.yz = vec2(v.y * c - v.z * s, v.y * s + v.z * c); v.y += py * mover; }
    float r = anda > .5 ? atan(aRuta.x * hacia(), aRuta.z * hacia()) : aPaso.w * 6.283; float c = cos(r), s = sin(r); return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
}
vec3 gira(vec3 v){ return gira(v, 1.); }`;
const SUPERFICIE = `
uniform float uCert, uYear, uTime, uNoche, uArte; uniform sampler2D tNoise; uniform vec3 uSol, uLuz, uAlto, uBajo; uniform vec2 uNiebla;
varying vec4 vPat; varying float vCert, vFall, vAlto; varying vec3 vW, vNw;
float bulto = 0., brillo = 0.;
float hash1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 material(vec3 c){
    float k = vPat.z, x = vPat.x, y = vPat.y, fw = fwidth(x) + fwidth(y);
    if (k < 20.5) { float n = 1. - smoothstep(.1, .5, fw); vec2 q = vec2(x / .3, y / .42), i = floor(q); float u = fract(q.x), v = fract(q.y), r = sqrt(max(0., 1. - pow(abs(u - .5) * 2., 2.))); bulto = (r * .05 + (1. - v) * .035) * n; return c * mix(.92, (.62 + .46 * r) * (1. - .3 * step(v, .1)) * (.86 + .28 * hash1(i)), n); }
    if (k < 21.5) { vec4 t = texture2D(tNoise, vec2(x * .9, y * .07)); float v = fract(y / .8), n = 1. - smoothstep(.15, .8, fw); bulto = (t.b * .07 + (1. - v) * .05) * n; return c * (.66 + .62 * t.b) * mix(1., .78 + .3 * smoothstep(0., .25, v), n); }
    if (k < 22.5) { float u = fract(x / .24), n = 1. - smoothstep(.05, .25, fw); vec4 t = texture2D(tNoise, vec2(x * 1.3, y * .09) + hash1(vec2(floor(x / .24), 1.))); float j = step(u, .07); bulto = (t.b * .012 - j * .02) * n; return c * (.72 + .5 * t.b) * (1. - .45 * j * n); }
    if (k < 23.5) { vec4 t = texture2D(tNoise, vec2(x, y) * .11), s = texture2D(tNoise, vec2(x * .25, y * .03)); float sucio = smoothstep(1.5, 0., vAlto) * (.35 + .65 * t.g); c *= (.88 + .2 * t.g) * (.93 + .12 * s.b); float roto = smoothstep(.27, .22, t.g); bulto = t.r * .012 - roto * .02; return mix(mix(c, c * vec3(.74, .58, .44), roto * .8), c * vec3(.68, .6, .5), sucio * .6); }
    if (k < 24.5) { float n = 1. - smoothstep(.04, .2, fw); float f = floor(y / .1), v = fract(y / .1), u = fract(x / .3 + mod(f, 2.) * .5); float j = max(step(v, .14), step(u, .05)); bulto = (1. - j) * .012 * n; return c * mix(.96, (.84 + .3 * hash1(vec2(floor(x / .3 + mod(f, 2.) * .5), f))) * (1. - .28 * j), n); }
    if (k < 25.5) { vec4 t = texture2D(tNoise, vec2(x, y) * .3); return c * (.84 + .3 * t.g); }
    if (k < 26.5) { vec2 q = abs(vNw.y) > .6 ? vW.xz : abs(vNw.x) > abs(vNw.z) ? vW.zy : vW.xy; vec4 t = texture2D(tNoise, q * .42); bulto = t.a * .12; float d = length(vW - cameraPosition); if (d < 90. && t.r + t.a * .5 < .42) discard; return c * (.55 + .75 * t.a) * (.8 + .4 * t.g); }
    if (k < 28.5) { float L = k < 27.5 ? .8 : 1.05, H = k < 27.5 ? .8 : .46, n = 1. - smoothstep(.1, .5, fw), f = floor(y / H), s = mod(f, 2.) * .5 + hash1(vec2(f, 3.)) * .3, u = fract(x / L + s), v = fract(y / H); vec4 t = texture2D(tNoise, vec2(x, y) * .23); float j = max(smoothstep(.06, .02, min(v, 1. - v)), smoothstep(.03, .01, min(u, 1. - u))); bulto = ((1. - j) * .03 + t.r * .02) * n; return c * mix(.95, (.84 + .24 * hash1(vec2(floor(x / L + s), f)) + .1 * t.g) * (1. - .32 * j), n); }
    if (k < 29.5) { brillo = uNoche * step(.5, hash1(floor(vW.xz / 3.) + floor(vW.y / 3.))); return c * (.6 + .5 * smoothstep(0., 1., y)); }
    { vec4 t = texture2D(tNoise, vW.xz * .07), u = texture2D(tNoise, vW.xz * .31); bulto = u.a * .03 + u.r * .03; float h = smoothstep(.75, 1., abs(x)) ; return mix(c * (.82 + .3 * t.g) * (.9 + .2 * u.a), c * vec3(.8, .84, .66), h * .5 * t.g); }
}
vec3 pared(vec3 c){
    float k = vPat.z, cell = max(vPat.w, .5), x = vPat.x, y = vPat.y;
    if (k > 19.) return material(c);
    float fw = fwidth(x) + fwidth(y), near = 1. - smoothstep(cell * .25, cell * .7, fw), fino = 1. - smoothstep(.1, .5, fw);
    if (k < .5 || k > 6.5 && k < 7.5) return c;
    float u = fract(x / cell) - .5; float d = 0.;
    if (k < 1.5) { float v = fract(y / 3.3); d = step(abs(u), .16) * step(.35, v) * step(v, .78) * step(.6, y); brillo = d * near * uNoche * step(.45, hash1(floor(vec2(x / cell, y / 3.3)) + floor(vW.xz * .02))); return mix(c, c * .3, d * near + (1. - near) * .1); }
    if (k < 2.5) { float H = cell * 1.25, v = mod(y, H) / cell; if (y < 0.) return c; float r = .31; float in1 = step(abs(u), r) * step(v, .55) + step(length(vec2(u, v - .55)), r) * step(.55, v); brillo = min(in1, 1.) * near * uNoche * .5 * step(.6, hash1(floor(vec2(x / cell, y / H)))); return mix(c, c * .3, min(in1, 1.) * near + (1. - near) * .3); }
    if (k < 3.5) { float a = abs(u); float col = smoothstep(.3, .24, a); float round = .78 + .3 * sqrt(max(0., 1. - a * a * 11.)); vec3 hueco = c * .34; return mix(c * .66, mix(hueco, c * round, col), near); }
    if (k < 4.5) { float s = smoothstep(.2, .26, abs(u)); return c * mix(.93, mix(.84, 1.03, s), near); }
    if (k < 5.5) { float v = fract(y / 1.1), w = fract(x / 2.4 + floor(y / 1.1) * .5); float j = max(smoothstep(.07, .03, v), smoothstep(.035, .012, w)); bulto = (1. - j) * .05 * fino; return c * (.93 + .14 * hash1(floor(vec2(x / 2.4 + floor(y / 1.1) * .5, y / 1.1)))) * (1. - j * .26 * (1. - smoothstep(.15, .6, fw))); }
    if (k < 8.5) { float v = fract(y / 4.2); vec2 b = vec2(u, (v - .5) * 4.2 / cell); // A striding beast: body, neck, head, legs and tail.
        float gold = step(abs(v - .06), .03) + step(length(b * vec2(1., 2.3)), .24) + step(length((b - vec2(-.25, .13)) * vec2(1., .8)), .085) + step(abs(b.x + .33) + abs(b.y - .11), .07) + step(abs(b.x + .17 - b.y * .25), .028) * step(-.36, b.y) * step(b.y, 0.) + step(abs(b.x + .07 + b.y * .2), .026) * step(-.36, b.y) * step(b.y, 0.) + step(abs(b.x - .12 - b.y * .2), .026) * step(-.36, b.y) * step(b.y, 0.) + step(abs(b.x - .2 + b.y * .25), .028) * step(-.36, b.y) * step(b.y, 0.) + step(abs(b.x - .27 - .05 * sin(b.y * 16.)), .016) * step(-.12, b.y) * step(b.y, .2); return mix(mix(c, vec3(.55, .48, .25), .08), mix(c * (.93 + .12 * hash1(floor(vec2(x, y) * 2.))), vec3(.78, .58, .22), min(gold, 1.)), near); }
    return c;
}
// Signs and figures carved and painted in rows, for the stone of the Egyptian temples.
vec3 glifos(vec3 c, vec2 q){
    float fila = floor(q.y / 1.9), v = fract(q.y / 1.9), lin = step(v, .035), cerca = 1. - smoothstep(25., 130., length(vW - cameraPosition)); if (q.y < 1.1 || fila > 12.) return c;
    vec2 g = vec2(q.x / .46, (v - .06) / .235), i = floor(g), f = fract(g) - .5; float h = hash1(i + fila * 7.3), h2 = hash1(i.yx + fila * 3.1), d = 0.; f.x *= .95;
    if (h < .2) d = step(abs(length(f) - .24), .055); else if (h < .38) d = step(abs(f.y - .13 * sin(f.x * 20.)), .07) * step(abs(f.x), .4); else if (h < .55) d = step(abs(f.x), .06) * step(abs(f.y), .38) + step(length(f - vec2(0., .26)), .15); else if (h < .7) d = step(length(f * vec2(1., 2.2)), .34) * step(.0, f.y) + step(abs(f.x + .16), .05) * step(-.36, f.y) * step(f.y, .1); else if (h < .85) d = step(abs(f.y + f.x * .7), .1) * step(abs(f.x), .34) + step(length(f - vec2(.2, .2)), .11); else d = step(abs(f.y - .18), .06) * step(abs(f.x), .36) + step(abs(f.y + .14), .06) * step(abs(f.x), .36);
    d = min(d, 1.) * step(.0, g.y) * step(g.y, 4.) * step(.12, hash1(vec2(i.x, fila))); vec3 t = h2 < .4 ? vec3(.42, .13, .07) : h2 < .7 ? vec3(.1, .22, .3) : vec3(.36, .28, .1); bulto -= d * .02 * cerca; return mix(c, mix(c * .72, t, .55 * (1. - vFall)), max(d * .8, lin * .5) * cerca);
}
vec3 grano(vec3 c){ // Weather, dust at the foot of the walls and the grain of the stone.
    vec3 a = abs(vNw); vec2 q = a.y > .7 ? vW.xz : a.x > a.z ? vW.zy : vW.xy; vec4 t = texture2D(tNoise, q * .045), f = texture2D(tNoise, q * .37); float cerca = 1. - smoothstep(40., 260., length(vW - cameraPosition)); if (a.y > .7 && vPat.z > 26.5) bulto *= .15;
    if (uArte > .5 && a.y < .35 && (vPat.z < .5 || vPat.z > 4.5 && vPat.z < 5.5)) c = glifos(c, vec2(q.x, vAlto));
    if (vPat.z < 9.) { bulto += (f.r * .008 + f.a * .006) * cerca; c *= (.86 + .28 * t.g) * (.9 + .2 * f.r); if (a.y < .6) c *= .95 + .1 * texture2D(tNoise, vec2(q.x * .22, q.y * .02)).b; }
    return a.y < .7 ? c * mix(1., mix(.66, 1., smoothstep(0., 1.5, vAlto)), .35 + .65 * cerca) : c;
}`;
const RELIEVE = `#ifdef USE_BULTO
vec3 ax = dFdx(-vViewPosition), ay = dFdy(-vViewPosition), r1 = cross(ay, normal), r2 = cross(normal, ax); float det = dot(ax, r1) * faceDirection; float fuerza = .55 * (1. - smoothstep(12., 90., length(vViewPosition))), bx = clamp(dFdx(bulto), -.02, .02) * fuerza, by = clamp(dFdy(bulto), -.02, .02) * fuerza; normal = normalize(abs(det) * normal - sign(det) * (bx * r1 + by * r2));
#endif`;
const AIRE = `
vec3 alOjo = vW - cameraPosition; float lejos = length(alOjo); vec3 mira = alOjo / max(lejos, .001); float alSol = max(dot(mira, uSol), 0.);
AGUA_AQUI
outgoingLight += vec3(1., .62, .24) * brillo * 1.5;
float niebla = smoothstep(uNiebla.x, uNiebla.y, lejos); niebla = max(niebla, .42 * (1. - exp(-lejos / uNiebla.y * 1.6)));
outgoingLight = mix(outgoingLight, uBajo + uLuz * pow(alSol, 12.) * .16 * (1. - uNoche * .5), niebla);
#include <opaque_fragment>`;
const OLAS = `if (AGUA_SI) { float cer = 1. - smoothstep(60., 900., lejos); vec2 wq = vW.xz; vec2 o = (texture2D(tNoise, wq * .021 + uTime * vec2(.006, .004)).rg + texture2D(tNoise, wq * .083 - uTime * vec2(.011, .007)).rg - 1.) * mix(.12, .5, cer); vec3 wn = normalize(vec3(o.x, 1., o.y)); vec3 rf = reflect(mira, wn); rf.y = abs(rf.y); float fr = .05 + .85 * pow(1. - max(dot(-mira, wn), 0.), 4.); vec3 cl = mix(uBajo, uAlto, pow(smoothstep(0., .75, rf.y), .62)); outgoingLight = mix(outgoingLight * .72, cl, fr) + uLuz * pow(max(dot(rf, uSol), 0.), 220.) * 1.6; }`;
function vivo(que, mat, { depth = false, lod = 'uCerca' } = {}) {
    mat.defines = { ...mat.defines, USE_BULTO: '' };
    mat.onBeforeCompile = s => {
        Object.assign(s.uniforms, uni); if (que === 'lejos') s.uniforms.uLod = uni[lod]; const inst = que !== 'malla' && que !== 'fijo', [at, mueve] = QUE[que], gente = que === 'gente', pat = que === 'malla' || que === 'lejos' || que === 'cerca' || que === 'barca';
        s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
${LIFE}
${at} ${gente ? ANDA : ''}
${depth ? '' : 'attribute vec4 aUv; varying vec4 vPat; varying float vCert, vFall, vAlto; varying vec3 vW, vNw;'}`)
            .replace('#include <begin_vertex>', `#include <begin_vertex>
float alto = 0.; ${mueve}
${depth ? '' : `vPat = ${pat ? 'aUv' : 'vec4(0.)'}; vAlto = alto; vFall = ${pat ? 'smoothstep(aLife.z, aLife.z + 12.0, uYear)' : '0.'}; vCert = ${que === 'malla' ? 'aBase.y' : '2.'};
mat4 mw = modelMatrix${inst ? ' * instanceMatrix' : ''}; vW = (mw * vec4(transformed, 1.)).xyz; vNw = normalize(mat3(mw) * objectNormal);
${que === 'lejos' ? 'if (aUv.z > 8.5 && aUv.z < 9.5) { vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vPat = vec4((abs(normal.x) > .5 ? position.z * sc.z : position.x * sc.x) + 50., position.y * sc.y, 1., 3.4); } else if (aUv.z > 19.) vPat.xy *= length(instanceMatrix[0].xyz);' : ''}`}`);
        if (depth) return;
        if (gente) s.vertexShader = s.vertexShader.replace('#include <color_vertex>', 'vColor = vec4(color, 1.); if (aLimb.y > .5 && aLimb.y < 1.5) vColor.rgb *= instanceColor; else if (aLimb.y > 1.5 && aLimb.y < 2.5) vColor.rgb *= aPiel; else if (aLimb.y > 2.5) vColor.rgb *= vec3(.05, .035, .025);').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = gira(objectNormal, 0.);');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + SUPERFICIE).replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb = pared(diffuseColor.rgb); ${pat ? 'if (vPat.z < 6.5 || vPat.z > 7.5) diffuseColor.rgb = grano(diffuseColor.rgb);' : ''}
diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(.35, .5, .15))) * vec3(1.1, 1., .82), .72) * .86, vFall); brillo *= 1. - vFall;
if (uCert > .01 && !(vPat.z > 6.5 && vPat.z < 7.5)) { vec3 k = vCert < .5 ? vec3(.05, .27, .15) : vCert < 1.5 ? vec3(.69, .36, .045) : vec3(.27, .21, .53); diffuseColor.rgb = mix(diffuseColor.rgb, k * (.55 + dot(diffuseColor.rgb, vec3(.5))), uCert * .85); }`)
            .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + RELIEVE).replace('#include <opaque_fragment>', AIRE.replace('AGUA_AQUI', que === 'malla' ? OLAS.replace('AGUA_SI', 'vPat.z > 6.5 && vPat.z < 7.5') : '')).replace('#include <fog_fragment>', '');
    };
    mat.customProgramCacheKey = () => 'vivo' + que + depth;
    return mat;
}

/* ---------- The scene, shared by all the cities ---------- */
let R, scene, cam, ctl, sun, city = null, dirty = true, flying = null, shadowAt = null, running = false, lastError = '';
let horaN = 0, paseo = null, ultimo = 0, cercaAt = 0;
function setup() {
    const canvas = $('cityCanvas');
    R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.shadowMap.autoUpdate = false; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1; uni.tNoise.value = ruido(); paseo = new Paseo({ stage: $('cityStage'), canvas, get cam() { return cam; }, calm });
    cam = new T.PerspectiveCamera(38, 1, 5, 60000); paseo.cam = cam;
    ctl = new OrbitLimits(cam, canvas);
    ctl.addEventListener('change', () => { dirty = true; });
    ctl.addEventListener('start', () => { flying = null; });
    new ResizeObserver(size).observe($('cityStage'));
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); message('El 3D se ha parado. Recarga la página.'); });
    tap(canvas);
}
class OrbitLimits extends T.OrbitControls {
    constructor(c, d) { super(c, d); this.enableDamping = !calm; this.dampingFactor = .09; this.maxPolarAngle = 1.53; this.screenSpacePanning = false; this.zoomToCursor = true; this.rotateSpeed = .7; }
}
function size() {
    const c = $('cityCanvas'), w = c.clientWidth, h = c.clientHeight;
    if (!w || !h || !R) return;
    R.setSize(w, h, false); cam.aspect = w / h; cam.fov = paseo && paseo.on ? (w < h ? 72 : 58) : w < h ? 46 : 38; cam.updateProjectionMatrix(); dirty = true;
}
const world = (x, n, z = 0) => new T.Vector3(x, z, -n);

/* ---------- Build a city ---------- */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pairs = l => { const o = []; for (let i = 0; i < l.length; i += 2) o.push([l[i], l[i + 1]]); return o; };
function inside(p, poly) { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if (a[1] > p[1] !== b[1] > p[1] && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function toSeg(p, a, b) { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1), 0, 1); return Math.hypot(p[0] - a[0] - dx * t, p[1] - a[1] - dy * t); }
const boxOf = poly => poly.reduce((b, p) => [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])], [1e9, 1e9, -1e9, -1e9]);
const LL = d => (lon, lat) => [(lon - d.centro[0]) * d.escala[0], (lat - d.centro[1]) * d.escala[1]];

// Is a place in the water, or nearer than `pad` to it? The edges of the land are kept in squares of 30 m.
function costa(suelos) {
    const Q = 30, P = suelos.flatMap(s => s.polys.map(p => ({ p, b: boxOf(p[0]), de: s.de ?? -1e5 }))), E = new Map();
    for (const q of P) for (const l of q.p) l.forEach((a, i) => { const b = l[(i + 1) % l.length], e = [a, b, q.de]; for (let x = Math.floor(Math.min(a[0], b[0]) / Q); x <= Math.floor(Math.max(a[0], b[0]) / Q); x++) for (let y = Math.floor(Math.min(a[1], b[1]) / Q); y <= Math.floor(Math.max(a[1], b[1]) / Q); y++) { const k = x * 9999 + y; E.has(k) ? E.get(k).push(e) : E.set(k, [e]); } });
    return (x, y, pad = 0, year = 1e5) => {
        if (!P.some(({ p, b, de }) => de <= year && x > b[0] && x < b[2] && y > b[1] && y < b[3] && inside([x, y], p[0]) && !p.slice(1).some(h => inside([x, y], h)))) return true; if (!pad) return false;
        for (let i = Math.floor((x - pad) / Q); i <= Math.floor((x + pad) / Q); i++) for (let j = Math.floor((y - pad) / Q); j <= Math.floor((y + pad) / Q); j++) for (const [a, b, de] of E.get(i * 9999 + j) || []) if (de <= year && toSeg([x, y], a, b) < pad) return true; return false;
    };
}

function ground(C, D) {
    // Height of the ground at a place. Under each monument the ground is made flat, so that it stands level.
    const r = D.relieve, [w, s, e, n] = r ? r.caja : C.caja, nx = r ? r.nx : 150, ny = r ? r.ny : Math.round(150 * (n - s) / (e - w)), H = new Float32Array(nx * ny);
    if (r) r.dm.forEach((v, i) => { H[i] = v / 10; });
    const X = i => w + (e - w) * i / (nx - 1), Y = j => n - (n - s) * j / (ny - 1);
    const at = (x, y) => { const a = clamp((x - w) / (e - w), 0, 1) * (nx - 1), b = clamp((n - y) / (n - s), 0, 1) * (ny - 1), i = Math.min(nx - 2, Math.floor(a)), j = Math.min(ny - 2, Math.floor(b)), u = a - i, v = b - j; return (H[j * nx + i] * (1 - u) + H[j * nx + i + 1] * u) * (1 - v) + (H[(j + 1) * nx + i] * (1 - u) + H[(j + 1) * nx + i + 1] * u) * v; };
    return { w, s, e, n, nx, ny, H, X, Y, at };
}
async function build(id) {
    const [mod, D] = await Promise.all([import(`./historia-ciudad-${id}.js`), fetch(url(`data/ciudad-${id}.json`)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })]);
    const C = mod.default, geo = LL(D), ll = C.puntos === 'metros' ? (x, y) => [x, y] : geo, G = ground(C, D), rnd = mulberry(C.semilla || 7), pen = Object.assign(new Pluma(), { muros: [] }), water = new Pluma(), solids = [];
    await new Promise(r => setTimeout(r, 20));
    const place = m => m.ll ? geo(...m.ll) : m.en;
    const forma = n => (D.formas[n] || []).map(rings => rings.map(pairs));
    const linea = v => typeof v === 'string' ? (D.lineas[v] || []).map(pairs) : [v.map(p => Math.abs(p[0]) < 180 && Math.abs(p[1]) < 90 && C.puntos !== 'metros' ? ll(...p) : p)];
    // Rivers go down into the ground.
    const aguas = (C.agua || []).map(a => ({ ...a, polys: a.forma ? forma(a.forma).filter((p, i) => a.solo === undefined || i === a.solo) : a.linea ? linea(a.linea).map(l => [ribbon(l, a.ancho)]) : [[a.poli, ...a.huecos || []].map(l => l.map(p => ll(...p)))] }));
    aguas.forEach(a => { a.boxes = a.polys.map(p => boxOf(p[0])); });
    const islands = (C.islas || []).flatMap(n => forma(n).map(p => p[0]));
    // `tierra`: a city on islands. Its outline is the land, with quays; all the rest is water, and the bed of it lies under the ground.
    const suelos = (C.tierra || []).map(t => ({ ...t, polys: forma(t.forma) })), orillas = suelos.length && costa(suelos.filter(t => !t.z));
    const wet = orillas ? (x, y, pad = 0, year) => orillas(x, y, pad, year) : (x, y, pad = 0, year) => aguas.some(a => (year === undefined || year >= (a.de ?? -1e5) && year < (a.a ?? 1e5)) && a.polys.some((p, i) => { const b = a.boxes[i]; return x > b[0] - pad && x < b[2] + pad && y > b[1] - pad && y < b[3] + pad && (inside([x, y], p[0]) && !p.slice(1).some(h => inside([x, y], h)) || pad && p[0].some((q, k) => toSeg([x, y], q, p[0][(k + 1) % p[0].length]) < pad)); })) && !islands.some(p => inside([x, y], p));
    // `sigue`: a mountain river, whose water goes down with its valley instead of lying flat.
    const cuestas = aguas.filter(a => a.sigue), sigue = (x, y) => cuestas.some(a => a.polys.some((p, i) => { const b = a.boxes[i]; return x > b[0] && x < b[2] && y > b[1] && y < b[3] && inside([x, y], p[0]); }));
    cuestas.forEach(a => { a.orilla = a.polys.map(p => p.map(l => l.map(q => G.at(...q)))); });
    if (D.relieve) for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const x = G.X(i), y = G.Y(j); if (sigue(x, y)) G.H[j * G.nx + i] -= C.cauce ?? 7; else if (wet(x, y, 12)) G.H[j * G.nx + i] = C.rio - 7; else if (G.H[j * G.nx + i] < C.rio + 3) G.H[j * G.nx + i] = C.rio + 3; }
    // `cortes`: gorges too narrow for the relief. The ground goes down along a line; the rock on both sides is a monument that knows the old height (`cima`).
    const cima = C.cortes ? ground(C, D).at : G.at;
    (C.cortes || []).forEach(k => { const l = k.pts, L = [0]; l.forEach((p, i) => { if (i) L.push(L[i - 1] + Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1])); }); for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const x = G.X(i), y = G.Y(j); let d = 1e9, f = 0; for (let n = 1; n < l.length; n++) { const q = toSeg([x, y], l[n - 1], l[n]); if (q < d) { d = q; f = (L[n - 1] + clamp(Math.hypot(x - l[n - 1][0], y - l[n - 1][1]), 0, L[n] - L[n - 1])) / L[L.length - 1]; } } if (d < k.ancho) { const z = k.z, a = f * (z.length - 1), m = Math.min(z.length - 2, Math.floor(a)); G.H[j * G.nx + i] = Math.min(G.H[j * G.nx + i], mix(z[m], z[m + 1], a - m)); } } });
    const M = C.monumentos.map(m => {
        const at = place(m), [fw, fd] = m.planta || [30, 30], r = Math.hypot(fw, fd) / 2;
        let base = m.z !== undefined ? m.z : D.relieve ? G.at(...at) : 0;
        if (D.relieve && m.sube) base = Math.max(base, m.sube);
        if (D.relieve && !m.sinllano && m.planta) {
            const c = Math.cos(-(m.ang || 0) * Math.PI / 180), s = Math.sin(-(m.ang || 0) * Math.PI / 180), cw = (G.e - G.w) / (G.nx - 1);
            for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const dx = G.X(i) - at[0], dy = G.Y(j) - at[1]; if (Math.abs(dx) > r + 90 || Math.abs(dy) > r + 90) continue; const lx = Math.abs(dx * c - dy * s) - fw / 2, ly = Math.abs(dx * s + dy * c) - fd / 2, d = Math.hypot(Math.max(0, lx), Math.max(0, ly)), k = clamp(1 - (d - cw * .9) / (cw * 1.1), 0, 1), q = j * G.nx + i; if (k > 0 && G.H[q] > C.rio - 2) G.H[q] = mix(G.H[q], base - .3, k); }
        }
        return { ...m, at, r, base, life: [m.de, m.fin ?? m.de + 4, m.a ?? 1e5, m.ruina ?? .25], alto: m.alto || 20 };
    });
    for (const m of M) {
        if (m.tipo) {
            const args = { ...(m.con || {}) };
            if (args.pts) { const P = linea(args.pts); args.pts = null; for (const pts of P) { pen.start(0, 0, 0, m.z ?? 0, m.life, m.cert ?? 0); (m.tipo === 'muralla' ? muralla : FORMAS[m.tipo])(pen, { ...args, pts, cima, suelo: (x, y) => pen.base = G.at(x, y) }); } }
            else { pen.start(m.at[0], m.at[1], m.ang || 0, m.base, m.life, m.cert ?? 0); if (!FORMAS[m.tipo]) throw new Error('no shape ' + m.tipo); FORMAS[m.tipo](pen, { ...args, suelo: (x, y) => 0 }); }
        }
        if (m.planta) solids.push(m);
    }
    // Streets
    const roads = [];
    (C.calles || []).forEach(k => linea(k.linea).forEach(l => {
        for (let i = 0; i < l.length - 1; i++) roads.push({ a: l[i], b: l[i + 1], w: k.ancho || 8, k });
        pen.start(0, 0, 0, 0, [k.de ?? C.desde, (k.de ?? C.desde) + 5, k.a ?? 1e5, 0], k.cert ?? 1);
        for (let i = 0; i < l.length - 1; i++) { const a = l[i], b = l[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = D.relieve ? Math.ceil(L / 25) : 1, nx = -(b[1] - a[1]) / L * (k.ancho || 8) / 2, ny = (b[0] - a[0]) / L * (k.ancho || 8) / 2; for (let j = 0; j < n; j++) { const p = f => [mix(a[0], b[0], f), mix(a[1], b[1], f)], p0 = p(j / n), p1 = p((j + 1) / n); if (wet(...p0) || wet(...p1)) continue; const h = (x, y) => G.at(x, y) + (D.relieve ? .7 : .22); pen.face([[p0[0] - nx, p0[1] - ny, h(p0[0] - nx, p0[1] - ny)], [p1[0] - nx, p1[1] - ny, h(p1[0] - nx, p1[1] - ny)], [p1[0] + nx, p1[1] + ny, h(p1[0] + nx, p1[1] + ny)], [p0[0] + nx, p0[1] + ny, h(p0[0] + nx, p0[1] + ny)]], k.color || '#d3c19c', k.losas ?? C.losas ? 27 : 30, 1, [[-1, L * j / n], [-1, L * (j + 1) / n], [1, L * (j + 1) / n], [1, L * j / n]].map(q => k.losas ?? C.losas ? [q[0] * (k.ancho || 8) / 2, q[1]] : q)); } }
    }));
    cuestas.forEach(a => a.polys.forEach((p, i) => { water.start(0, 0, 0, 0, [-1e5, -1e5 + 5, 1e5, 0], 0); const pts = p[0], h = a.orilla[i][0]; for (const t of T.ShapeUtils.triangulateShape(pts.map(q => new T.Vector2(...q)), [])) { let [u, v, w] = t; if ((pts[v][0] - pts[u][0]) * (pts[w][1] - pts[u][1]) - (pts[v][1] - pts[u][1]) * (pts[w][0] - pts[u][0]) < 0) [v, w] = [w, v]; water.face([u, v, w].map(k => [...pts[k], h[k] - (C.cauce === undefined ? 2.5 : C.cauce ? C.cauce * .36 : -.8)]), a.color || '#6d98a0', AGUA, 1, [pts[u], pts[v], pts[w]]); } }));
    aguas.filter(a => !a.sigue).forEach(a => a.polys.forEach(p => { water.start(0, 0, 0, (a.z ?? (D.relieve ? C.rio : .3)) - 4, [a.de ?? -1e5, (a.de ?? -1e5) + 5, a.a ?? 1e5, 0], a.cert ?? 0); water.lid(p[0], 4, a.color || '#6d98a0', AGUA, p.slice(1)); }));
    const land = new Pluma(); suelos.forEach(t => { land.start(0, 0, 0, 0, [t.de ?? -1e5, (t.de ?? -1e5) + 5, t.a ?? 1e5, 0], 0); t.polys.forEach(P => { land.lid(P[0], t.z || 0, t.color || '#b9b0a0', t.pat ?? 27, P.slice(1)); if (!t.z) P.forEach((l, k) => { if (T.ShapeUtils.area(l.map(q => new T.Vector2(...q))) < 0 === !k) l = l.slice().reverse(); l.forEach((a, i) => { const b = l[(i + 1) % l.length]; land.wall(a, b, -C.hondo, C.hondo - .35, '#8f8878', 5, 1.1); land.wall(a, b, -.35, .35, '#e4ddca', 0, 1); }); }); }); });
    await new Promise(r => setTimeout(r, 10));

    const group = new T.Scene(), disposables = [];
    const cara = o => new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...o }), sombra = () => new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, side: T.DoubleSide });
    const mats = Object.fromEntries(['malla', 'cerca', 'gente', 'barca', 'aves', 'fijo'].flatMap(q => [[q, vivo(q, cara())], [q + 'Dep', vivo(q, sombra(), { depth: true })]])), mat = mats.malla, dep = mats.mallaDep; disposables.push(...Object.values(mats));
    group.add(cielo(uni));
    const add = (geo, cast) => { const m = new T.Mesh(geo, mat); m.castShadow = cast; m.receiveShadow = true; m.customDepthMaterial = dep; m.frustumCulled = false; group.add(m); disposables.push(geo); return m; };
    const relieve = relieves(pen.muros); pen.muros = null;
    let tris = pen.i.length / 3;
    const malla = pen.geometry(); trozos(malla, 260).forEach(g => { add(g, true).frustumCulled = true; }); disposables.push(malla); if (water.i.length) add(water.geometry(), false); if (land.i.length) add(land.geometry(), true);

    /* Ground */
    const gm = groundMesh(C, G, D, wet); gm.receiveShadow = true; group.add(gm); disposables.push(gm.geometry, gm.material);

    /* Houses and trees */
    const made = houses(C, G, D, { ll, linea, roads, solids, wet, rnd, aguas });
    const lejosMat = lod => [vivo('lejos', cara(), { lod }), vivo('lejos', sombra(), { depth: true, lod })], LEJOS = [lejosMat('uCerca'), lejosMat('uCercaA'), lejosMat('uNunca')]; disposables.push(...LEJOS.flat());
    const m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), col = new T.Color();
    for (const [kind, all] of Object.entries(made.sets)) {
        if (!all.length) continue;
        const [imat, idep] = LEJOS[!conDetalle(kind) ? 2 : esArbol(kind) ? 1 : 0], geo = PIEZAS[kind](), by = new Map(); tris += geo.index.count / 3 * all.length; disposables.push(geo);
        all.forEach(h => { const k = Math.floor(h.x / 700) + ',' + Math.floor(h.y / 700); by.has(k) ? by.get(k).push(h) : by.set(k, [h]); });
        for (const list of by.values()) {   // In squares, so that what is out of sight is not drawn.
            const g = new T.BufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); const mesh = new T.InstancedMesh(g, imat, list.length), life = new Float32Array(list.length * 4);
            list.forEach((h, i) => { m4.compose(new T.Vector3(h.x, h.z, -h.y), q.setFromAxisAngle(up, h.ang), new T.Vector3(h.w, h.h, h.d)); mesh.setMatrixAt(i, m4); mesh.setColorAt(i, col.set(h.c)); life.set([h.de, h.de + 6, h.a, h.ruina || 0], i * 4); });
            g.setAttribute('aLife', new T.InstancedBufferAttribute(life, 4)); mesh.castShadow = mesh.receiveShadow = true; mesh.customDepthMaterial = idep; mesh.computeBoundingSphere(); group.add(mesh); disposables.push(g);
        }
    }
    const hemi = new T.HemisphereLight('#ffffff', '#a99a78', 1.5), light = new T.DirectionalLight('#fff0d2', 2.6); light.castShadow = true; light.shadow.mapSize.set(2048, 2048); light.shadow.bias = -.0006; const fill = new T.DirectionalLight('#dfe6f2', .55); fill.position.set(.7, .35, -.6); group.add(hemi, light, light.target, fill);
    const caja = D.relieve ? [G.w, G.s, G.e, G.n] : C.caja, c = { id, C, D, G, M, group, light, hemi, fill, gm, tris, count: made.n, sets: made.sets, wet, malla, relieve, caja, mats, roads };
    c.ocupa = ocupacion(c); c.pueblo = (x, y, year) => gm.zones.reduce((v, z) => x > z.box[0] && x < z.box[2] && y > z.box[1] && y < z.box[3] && inside([x, y], z.poly) ? Math.max(v, density(z.b, year)) : v, 0);
    c.vivo = year => year > 1950 ? 0 : C.vida ? C.vida(year) : 1;   // Nobody in old clothes walks in the ruins of today.
    const Q = 40, cells = new Map(); roads.forEach(r => { const n = Math.ceil(Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]) / 20); for (let i = 0; i <= n; i++) { const k = Math.floor(mix(r.a[0], r.b[0], i / n) / Q) * 9999 + Math.floor(mix(r.a[1], r.b[1], i / n) / Q); const a = cells.get(k); if (!a) cells.set(k, [r]); else if (!a.includes(r)) a.push(r); } });
    // The street within `far` metres of its edge: its nearest point, its direction and the side we are on.
    c.calleCerca = (x, y, far, year) => { let best = null, at = far; const I = Math.floor(x / Q), J = Math.floor(y / Q); for (let i = I - 1; i <= I + 1; i++) for (let j = J - 1; j <= J + 1; j++) for (const r of cells.get(i * 9999 + j) || []) { if ((r.k.de ?? C.desde) > year || (r.k.a ?? 1e5) < year) continue; const d = toSeg([x, y], r.a, r.b) - r.w / 2; if (d < at) { at = d; best = r; } } if (!best) return null; const L = Math.hypot(best.b[0] - best.a[0], best.b[1] - best.a[1]) || 1, ux = (best.b[0] - best.a[0]) / L, uy = (best.b[1] - best.a[1]) / L, t = clamp((x - best.a[0]) * ux + (y - best.a[1]) * uy, 0, L); return { x: best.a[0] + ux * t, y: best.a[1] + uy * t, ux, uy, w: best.w, d: (y - best.a[1]) * ux - (x - best.a[0]) * uy }; };
    c.suelo = (x, y) => c.sol ? c.sol.suelo(x, y, G.at(x, y) + 3.4) : G.at(x, y) + (c.calleCerca(x, y, 0, uni.uYear.value) ? D.relieve ? .7 : .22 : 0);
    c.cerca = new Cerca(c, group, mats, uni, innerWidth < 800 || navigator.hardwareConcurrency < 5);
    const rios = aguas.filter(a => a.barcas !== false && !/foso/.test(a.forma || '') && !/estanque|baray|canal/.test(a.nombre || '') && (a.ancho ?? 99) > 40).flatMap(a => a.polys.map((p, i) => ({ box: orillas ? C.caja : a.boxes[i] }))); if (rios.length && C.barcas !== 0) c.cerca.barcas(rios, C.barcas ?? 22, D.relieve ? C.rio + .1 : orillas ? .1 - C.hondo * .5 : .4);
    c.aves = c.cerca.aves(mats.aves);
    c.dispose = () => { c.cerca.dispose(); disposables.forEach(d => d.dispose()); light.dispose(); group.children.forEach(q => q.isInstancedMesh && q.dispose()); };
    return c;
}
// The mesh of the monuments in squares that share their points.
function trozos(g, Q) {
    const P = g.attributes.position.array, I = g.index.array, by = new Map(); for (let t = 0; t < I.length; t += 3) { const a = I[t] * 3, k = Math.floor(P[a] / Q) * 9999 + Math.floor(P[a + 2] / Q); let l = by.get(k); if (!l) by.set(k, l = []); l.push(I[t], I[t + 1], I[t + 2]); }
    return [...by.values()].map(l => { const o = new T.BufferGeometry(); for (const k in g.attributes) o.setAttribute(k, g.attributes[k]); o.setIndex(new T.BufferAttribute(new Uint32Array(l), 1)); const b = new T.Box3(), v = new T.Vector3(); for (const i of l) b.expandByPoint(v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2])); o.boundingSphere = b.getBoundingSphere(new T.Sphere()); return o; });
}
function ribbon(l, w) { const L = [], Rr = []; l.forEach((p, i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / d * w / 2, ny = (b[0] - a[0]) / d * w / 2; L.push([p[0] + nx, p[1] + ny]); Rr.unshift([p[0] - nx, p[1] - ny]); }); return L.concat(Rr); }

// How full of houses a place is in a year, from 0 to 1.
function density(b, y) { const t = b.llena; if (y < t[0][0]) return 0; for (let i = 0; i < t.length - 1; i++) if (y < t[i + 1][0]) return mix(t[i][1], t[i + 1][1], (y - t[i][0]) / (t[i + 1][0] - t[i][0])); return t[t.length - 1][1]; }
function groundMesh(C, G, D, wet) {
    const g = new T.BufferGeometry(), N = G.nx * G.ny, P = new Float32Array(N * 3), K = new Float32Array(N * 3), F = new Float32Array(N), idx = [], big = Math.max(G.e - G.w, G.n - G.s);
    for (let j = 0; j < G.ny; j++) for (let i = 0; i < G.nx; i++) { const q = j * G.nx + i; P.set([G.X(i), G.H[q] - (C.hondo || 0), -G.Y(j)], q * 3); if (i && j) { const a = q - G.nx - 1, b = q - G.nx, c = q - 1; idx.push(a, c, b, b, c, q); } }
    // A wide skirt so that the plain goes on to the horizon.
    const S = [], k0 = N, far = big * 2.2, cx = (G.w + G.e) / 2, cy = (G.n + G.s) / 2, edge = []; for (let i = 0; i < G.nx; i++) edge.push(i); for (let j = 1; j < G.ny; j++) edge.push(j * G.nx + G.nx - 1); for (let i = G.nx - 2; i >= 0; i--) edge.push((G.ny - 1) * G.nx + i); for (let j = G.ny - 2; j > 0; j--) edge.push(j * G.nx);
    edge.forEach(q => { const x = P[q * 3] - cx, z = P[q * 3 + 2] + cy, l = Math.max(Math.abs(x), Math.abs(z)); S.push(cx + x / l * far, D.relieve ? C.borde ?? C.rio + 12 : -(C.hondo || 0), -cy + z / l * far); });
    const all = new Float32Array(N * 3 + S.length); all.set(P); all.set(S, N * 3); edge.forEach((q, i) => { const j = (i + 1) % edge.length; idx.push(q, edge[j], k0 + i, edge[j], k0 + j, k0 + i); });
    const colors = new Float32Array(all.length), field = new Float32Array(all.length / 3).fill(1);
    g.setAttribute('position', new T.BufferAttribute(all, 3)); g.setAttribute('color', new T.BufferAttribute(colors, 3)); g.setAttribute('aField', new T.BufferAttribute(field, 1)); g.setIndex(idx); g.computeVertexNormals();
    const nor = g.attributes.normal; for (let i = 0; i < nor.count; i++) if (nor.getY(i) < 0) nor.setXYZ(i, -nor.getX(i), -nor.getY(i), -nor.getZ(i));
    const campo = C.campo || {}, mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, polygonOffset: !D.relieve, polygonOffsetFactor: 1, polygonOffsetUnits: 60 });
    mat.onBeforeCompile = s => {
        Object.assign(s.uniforms, uni); s.uniforms.uPiso = { value: C.losas ? 1 : 0 }; s.uniforms.uCell = { value: new T.Vector2(...(campo.celda || [90, 55])) }; s.uniforms.uA = { value: new T.Color(campo.a || '#a9ad68') }; s.uniforms.uB = { value: new T.Color(campo.b || '#c2b878') }; s.uniforms.uAmt = { value: campo.fuerza ?? 1 };
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aField; varying float vField; varying vec2 vXZ; varying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvField = aField; vXZ = position.xz; vW = position;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform vec2 uCell, uNiebla; uniform vec3 uA, uB, uSol, uLuz, uAlto, uBajo; uniform float uAmt, uNoche, uTime; uniform sampler2D tNoise; varying float vField; varying vec2 vXZ; varying vec3 vW; float brillo = 0.; vec2 grad = vec2(0.); uniform float uPiso;
float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }`).replace('#include <color_fragment>', `#include <color_fragment>
float row = floor(vXZ.y / uCell.y); vec2 q = vec2(vXZ.x / uCell.x + h2(vec2(row, 3.)) * 7., vXZ.y / uCell.y); vec2 c = floor(q), f = fract(q);
float fw = fwidth(q.x) + fwidth(q.y), near = 1. - smoothstep(.25, .9, fw); float r = h2(c);
vec3 plot = mix(uA, uB, r) * (.94 + .12 * h2(c + 9.)); vec2 e = min(f, 1. - f) * uCell; float line = 1. - step(1.6, min(e.x, e.y));
plot = mix(mix(uA, uB, .5), plot * (1. - .22 * line), near);
diffuseColor.rgb = mix(diffuseColor.rgb, plot, vField * uAmt); vec4 n1 = texture2D(tNoise, vXZ * .011), n2 = texture2D(tNoise, vXZ * .13), n3 = texture2D(tNoise, vXZ * .61); float cerca = 1. - smoothstep(30., 260., length(vW - cameraPosition));
vec3 hierba = diffuseColor.rgb * (.74 + .34 * n2.g + .22 * n3.r), tierra = diffuseColor.rgb * (.8 + .26 * n2.g) * (.84 + .2 * n3.a + .14 * n3.r); float surco = .5 + .5 * sin(vXZ.x * 5.2 + h2(c) * 6.); hierba *= 1. - .16 * surco * cerca * step(.45, h2(c + 4.));
diffuseColor.rgb = mix(diffuseColor.rgb, mix(tierra, hierba, vField), .35 + .65 * cerca) * (.9 + .2 * n1.g); 
if (uPiso > .5) { vec4 p0 = texture2D(tNoise, vXZ * .052); float pisa = smoothstep(.35, .0, vField) * smoothstep(.2, .34, n1.g + .12 * n2.g); vec3 lo = vec3(.27, .245, .215) * (.75 + .5 * n2.g) * (.45 + .6 * smoothstep(.03, .2, p0.a)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * .8, lo, .35 + .65 * cerca), pisa * .85); grad = vec2(texture2D(tNoise, vXZ * .052 + vec2(.004, 0.)).a, texture2D(tNoise, vXZ * .052 + vec2(0., .004)).a) - p0.a; grad *= pisa * .8 * cerca; }
vec2 g3 = vec2(texture2D(tNoise, vXZ * .61 + vec2(.006, 0.)).a, texture2D(tNoise, vXZ * .61 + vec2(0., .006)).a) - n3.a; grad += g3 * .5 * cerca * (1. - smoothstep(8., 60., length(vW - cameraPosition)));`).replace('#include <normal_fragment_maps>', 'normal = normalize(normal - faceDirection * (viewMatrix * vec4(grad.x, 0., grad.y, 0.)).xyz);').replace('#include <opaque_fragment>', AIRE.replace('AGUA_AQUI', '')).replace('#include <fog_fragment>', '');
    };
    const mesh = new T.Mesh(g, mat); mesh.frustumCulled = false;
    const zones = (C.barrios || []).map(b => ({ b, poly: C.puntos === 'metros' ? b.zona : b.zona.map(p => LL(D)(...p)) })).map(z => ({ ...z, box: boxOf(z.poly) })), near = zones.map(z => { const l = []; for (let q = 0; q < N; q++) { const x = P[q * 3], y = -P[q * 3 + 2]; if (x > z.box[0] && x < z.box[2] && y > z.box[1] && y < z.box[3] && inside([x, y], z.poly)) l.push(q); } return l; });
    const tone = new T.Color(C.suelo || '#cdb98d'), hill = new T.Color(C.monte || '#a9a46c');
    // Desert: a share from 0 to 1 by place, height and year, with darker rock on the steep slopes.
    const dry = C.desierto && new Float32Array(all.length / 3), rock = new Float32Array(all.length / 3);
    mesh.zones = zones;
    mesh.paint = year => {
        if (dry) for (let q = 0; q < dry.length; q++) { dry[q] = clamp(C.desierto(all[q * 3], -all[q * 3 + 2], all[q * 3 + 1], year), 0, 1); rock[q] = D.relieve ? dry[q] * clamp((.985 - nor.getY(q)) / .2, 0, 1) : 0; }
        const town = new Float32Array(N); near.forEach((l, i) => { const d = Math.min(1, density(zones[i].b, year) * 1.6) * (zones[i].b.suelo ?? 1); if (d > 0) l.forEach(q => { town[q] = Math.max(town[q], d); }); });
        for (let q = 0; q < colors.length / 3; q++) { const t = Math.max(q < N ? town[q] : 0, dry ? dry[q] : 0); colors[q * 3] = mix(hill.r, tone.r, t); colors[q * 3 + 1] = mix(hill.g, tone.g, t); colors[q * 3 + 2] = mix(hill.b, tone.b, t); field[q] = 1 - t; if (rock[q]) { colors[q * 3] *= 1 - .24 * rock[q]; colors[q * 3 + 1] *= 1 - .32 * rock[q]; colors[q * 3 + 2] *= 1 - .4 * rock[q]; } }
        g.attributes.color.needsUpdate = g.attributes.aField.needsUpdate = true;
    };
    return mesh;
}

/* Houses follow the nearest street, or a grid; they give way to the monuments and to the water. */
function houses(C, G, D, { ll, linea, roads, solids, wet, rnd, aguas }) {
    const sets = {}, small = innerWidth < 800 || navigator.hardwareConcurrency < 5, share = small ? .85 : 1; let n = 0;
    const sol = solids.filter(m => m.planta).map(m => ({ m, c: Math.cos((m.ang || 0) * Math.PI / 180), s: Math.sin((m.ang || 0) * Math.PI / 180) }));
    function lives(b, x, y, pad, orilla = pad) {
        // The stretches of years in which a house stands here: a town can be emptied and built again.
        const u = rnd(), t = b.llena, out = []; let de = null;
        for (let i = 0; i < t.length; i++) { const v = t[i][1], p = i ? t[i - 1] : [t[0][0] - 1, 0]; if (de === null && v > u) de = p[1] === v ? p[0] : mix(p[0], t[i][0], clamp((u - p[1]) / (v - p[1]), 0, 1)); else if (de !== null && v <= u) { out.push([de, mix(p[0], t[i][0], clamp((p[1] - u) / (p[1] - v || 1), 0, 1))]); de = null; } }
        if (de !== null) out.push([de, 1e5]);
        const near = out.length ? sol.filter(({ m, c, s }) => { const dx = x - m.at[0], dy = y - m.at[1]; if (Math.abs(dx) > m.r + pad || Math.abs(dy) > m.r + pad || m.dentro && b.dentro === m.id) return false; const lx = Math.abs(dx * c + dy * s), ly = Math.abs(-dx * s + dy * c); return lx < m.planta[0] / 2 + pad && ly < m.planta[1] / 2 + pad && !(m.hueco && lx < m.hueco[0] / 2 - pad && ly < m.hueco[1] / 2 - pad); }) : [];
        return out.map(([d, a]) => {
            for (const { m } of near) { if (m.de > d + 1) a = Math.min(a, m.de); else if ((m.a ?? 1e5) > 9e4 || !m.libera) return null; else if (m.a < a) d = Math.max(d, m.a + 20); else return null; }
            return a - d > 5 && !wet(x, y, orilla, d + 1) && !wet(x, y, orilla, Math.min(a - 1, 2027)) ? [d, a] : null;
        }).filter(Boolean);
    }
    const put = (kind, h) => { (sets[kind] = sets[kind] || []).push(h); n++; };
    (C.barrios || []).filter(b => b.pieza).forEach(b => {
        const Z = b.zona.map(p => ll(...p)), [x0, y0, x1, y1] = boxOf(Z), sep = b.paso, [w, d, h] = b.casa || b.tallas[0], colors = b.colores || ['#e6d3ae', '#dcc39a', '#e9dcc0', '#d2b68c'];
        const lane = b.manzana || [5, 2], alley = b.calleja ?? sep * .45;
        const try1 = (x, y, ang) => { if (!inside([x, y], Z) || rnd() > share) return; for (const l of lives(b, x, y, sep * .42)) { const k = .82 + rnd() * .36; put(b.pieza, { casa: b.casa, x, y, z: G.at(x, y), ang: ang + (rnd() < .5 ? Math.PI / 2 : 0) * (Math.abs(w - d) < 2), w: w * (.85 + rnd() * .25), d: d * (.85 + rnd() * .25), h: h * (b.varia ? .55 + rnd() * b.varia : k), de: l[0], a: l[1], ruina: b.ruina, c: colors[Math.floor(rnd() * colors.length)] }); } };
        if (b.modo === 'lista') { // The outlines of the houses of today, as rectangles. `tallas`: the sizes of the houses drawn from near.
            const L = D.casas; for (let i = 0; i < L.length; i += 5) {
                const [x, y, a, c, g] = L.slice(i, i + 5); if (!inside([x, y], Z) || b.fuera && inside([x, y], b.fuera)) continue; const S = b.tallas.reduce((p, q) => Math.abs(Math.sqrt(a * c) - Math.sqrt(q[0] * q[1])) < Math.abs(Math.sqrt(a * c) - Math.sqrt(p[0] * p[1])) ? q : p), giro = a < c ? 1 : 0;
                for (const l of lives(b, x, y, Math.min(a, c) * .2, 0)) put(b.pieza, { casa: S, x, y, z: G.at(x, y), ang: (g + (giro ? 90 : 0) + (rnd() < .5 ? 180 : 0)) * Math.PI / 180, w: giro ? c : a, d: giro ? a : c, h: S[2] * (b.varia ? 1 - b.varia / 2 + rnd() * b.varia : .85 + rnd() * .3), de: l[0], a: l[1], ruina: b.ruina, c: colors[Math.floor(rnd() * colors.length)] });
            }
        } else if (b.modo === 'calles') {
            const near = roads.filter(r => toSeg([(x0 + x1) / 2, (y0 + y1) / 2], r.a, r.b) < Math.hypot(x1 - x0, y1 - y0) / 2 + 400), reach = b.alcance || 260;
            near.forEach(r => {
                const L = Math.hypot(r.b[0] - r.a[0], r.b[1] - r.a[1]), ux = (r.b[0] - r.a[0]) / L, uy = (r.b[1] - r.a[1]) / L, rows = Math.floor(reach / sep);
                for (const side of [-1, 1]) for (let j = 0; j < rows; j++) { const off = r.w / 2 + sep * (j + .55) + Math.floor(j / lane[1]) * alley; for (let i = 0; ; i++) { const t = sep * (i + .5) + Math.floor(i / lane[0]) * alley; if (t > L) break; const x = r.a[0] + ux * t - uy * off * side, y = r.a[1] + uy * t + ux * off * side; if (x < x0 || x > x1 || y < y0 || y > y1) continue; let ok = true; for (const o of near) if (o !== r) { const q = toSeg([x, y], o.a, o.b); if (q < off - .5 || q < o.w / 2 + sep * .5) { ok = false; break; } } if (ok) try1(x, y, Math.atan2(uy, ux)); } }
            });
        } else {
            const a = (b.ang || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, Rr = Math.hypot(x1 - x0, y1 - y0) / 2, j0 = b.modo === 'suelto' ? sep * .45 : 0;
            const N = Math.ceil(Rr / sep); for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { const u = i * sep + Math.floor(i / lane[0]) * alley + (rnd() - .5) * 2 * j0, v = j * sep + Math.floor(j / lane[1]) * alley + (rnd() - .5) * 2 * j0; try1(cx + u * c - v * s, cy + u * s + v * c, a + (j0 ? rnd() * 6 : 0)); }
        }
    });
    (C.arboles || []).forEach(t => {
        const Z = t.zona.map(p => ll(...p)), [x0, y0, x1, y1] = boxOf(Z), N = Math.round(t.n * share), lle = { llena: t.llena || [[-1e5, 1]], dentro: t.dentro };
        for (let i = 0, k = 0; i < N * 6 && k < N; i++) { const x = mix(x0, x1, rnd()), y = mix(y0, y1, rnd()); if (!inside([x, y], Z) || t.fuera && inside([x, y], t.fuera.map(p => ll(...p))) || roads.some(r => toSeg([x, y], r.a, r.b) < r.w / 2 + 3)) continue; k++; const l = lives(lle, x, y, 6)[0]; if (!l) continue; const H = t.alto * (.7 + rnd() * .6), W = H * (t.ancho || .9); put(t.pieza, { casa: [t.alto * (t.ancho || .9), t.alto * (t.ancho || .9), t.alto], x, y, z: G.at(x, y), ang: rnd() * 6, w: W, d: W, h: H, de: l[0], a: l[1], c: ['#ffffff', '#eef2dc', '#dfe8cf'][k % 3] }); }
    });
    return { sets, n };
}

/* ---------- Camera ---------- */
function pose(v) {
    const at = v.ll ? LL(city.D)(...v.ll) : v.en, az = v.az * Math.PI / 180, e = v.el * Math.PI / 180, narrow = cam.aspect < 1 ? Math.min(1.5, .55 / cam.aspect + .5) : 1, d = v.dist * (v.fijo ? 1 : narrow);
    const g = city.G.at(...at) + (v.z || 0), t = world(at[0], at[1], g);
    return { t, p: new T.Vector3(t.x + d * Math.cos(e) * Math.sin(az), t.y + d * Math.sin(e), t.z + d * Math.cos(e) * Math.cos(az)) };   // az 0: looking north, from the south
}
function fly(v, sec = 1.8) {
    const q = pose(v); if (calm || sec <= 0) { ctl.target.copy(q.t); cam.position.copy(q.p); flying = null; dirty = true; ctl.update(); return; }
    flying = { from: { t: ctl.target.clone(), p: cam.position.clone() }, to: q, at: performance.now(), ms: sec * 1000 };
}
function lens() {
    if (paseo.on) { cam.near = .12; cam.far = 24000; cam.updateProjectionMatrix(); uni.uNiebla.value.set(700, Math.max(5200, (city.C.niebla || 9000) * .8)); return; }
    const d = cam.position.distanceTo(ctl.target); cam.near = clamp(d * .012, .4, 200); cam.far = Math.max(22000, d * 6); cam.updateProjectionMatrix();
    uni.uNiebla.value.set(Math.max(1600, d * 1.9), Math.max(city.C.niebla || 9000, d * 5.2));
    const g = city.G.at(cam.position.x, -cam.position.z) + 1.7; if (cam.position.y < g) cam.position.y = g;
}
function shade() {
    const t = ctl.target, d = cam.position.distanceTo(t), r = paseo.on ? 125 : clamp(d * .85, 60, 5200), key = [Math.round(t.x / r * 6), Math.round(t.z / r * 6), Math.round(Math.log2(r) * 3), Math.round(uni.uYear.value * 2), horaN].join();
    if (key === shadowAt && !(paseo.on && performance.now() - sombraAt > 60)) return; shadowAt = key; sombraAt = performance.now();
    const l = city.light, c = l.shadow.camera, dir = uni.uSol.value, tx = r / 1024, x = Math.round(t.x / tx) * tx, z = Math.round(t.z / tx) * tx;
    l.target.position.set(x, t.y, z); l.position.copy(l.target.position).addScaledVector(dir, r * 2.4); l.target.updateMatrixWorld(); l.updateMatrixWorld();
    c.left = c.bottom = -r; c.right = c.top = r; c.near = r * .2; c.far = r * 4.6; c.updateProjectionMatrix(); l.shadow.normalBias = Math.max(.05, r * .0011); R.shadowMap.needsUpdate = true;
}
let sombraAt = 0;
function hora(i) {
    horaN = i; const h = HORAS[i], k = new T.Color(), put = (u, c, f = 1) => { k.set(c); u.value.set(k.r * f, k.g * f, k.b * f); }; uni.uSol.value.set(...h.sol).normalize(); put(uni.uLuz, h.luz); put(uni.uAlto, h.alto); put(uni.uBajo, h.bajo); uni.uNoche.value = h.noche;
    if (city) { city.light.color.set(h.luz); city.light.intensity = h.fuerza; city.hemi.color.set(h.cielo); city.hemi.groundColor.set(h.tierra); city.hemi.intensity = h.relleno; city.fill.intensity = h.relleno * .36; city.fill.color.set(h.cielo); city.fill.position.set(-h.sol[0], .35, -h.sol[2]); } shadowAt = null; dirty = true;
}
// The detail follows the traveller, or the place looked at from not too high.
function acerca(force) {
    const year = uni.uYear.value, d = cam.position.distanceTo(ctl.target), t = ctl.target; if (paseo.on) { const f = 45; return city.cerca.update(paseo.x - Math.sin(paseo.yaw) * f, paseo.y + Math.cos(paseo.yaw) * f, 210, year, true, force); }
    if (d > 1500 || anim || playing && !playing.hold) { if (uni.uCerca.value.z || uni.uCercaA.value.z) { uni.uCerca.value.z = uni.uCercaA.value.z = 0; for (const m of city.cerca.meshes.values()) if (m !== city.aves && !/^b:/.test(m.name)) m.visible = false; city.cerca.at = null; } return false; }
    return city.cerca.update(t.x, -t.z, clamp(d * .7, 90, 420), year, d < 620, force);
}

/* ---------- Years and phases ---------- */
let pos = 0, playing = null, phase = -1, speed = 1, certOn = false, labels = [], picked = null;
function yearAt(p) { const F = city.C.fases, i = clamp(Math.floor(p), 0, F.length - 2); return mix(F[i].año, F[i + 1].año, clamp(p - i, 0, 1)); }
function setPos(p, move) {
    const F = city.C.fases; pos = clamp(p, 0, F.length - 1); const y = yearAt(pos); uni.uYear.value = y; dirty = true; if (paseo) paseo.año(y);
    $('cityYear').textContent = yearText(y); $('cityScrub').value = pos / (F.length - 1) * 1000; $('cityScrub').style.setProperty('--done', pos / (F.length - 1) * 100 + '%'); $('cityScrub').setAttribute('aria-valuetext', yearText(y));
    const near = Math.round(pos); if (near !== phase) openPhase(near, move);
    document.querySelectorAll('#citySegments i').forEach((n, i) => { n.style.width = clamp(pos - i + 1, 0, 1) * 100 + '%'; });
}
function openPhase(i, move) {
    phase = i; const f = city.C.fases[i], list = $('cityPhases'); city.gm.paint(f.año); shadowAt = null;
    $('cityPhaseTitle').textContent = f.titulo; $('cityCaption').textContent = f.texto; $('cityStep').textContent = i + 1 + ' de ' + city.C.fases.length;
    Array.from(list.children).forEach((li, k) => { const b = li.firstChild; if (k === i) { b.setAttribute('aria-current', 'true'); list.scrollTo({ left: li.offsetLeft - list.clientWidth / 2 + li.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } else b.removeAttribute('aria-current'); });
    const read = $('cityRead'); read.textContent = ''; if (f.gente) { const p = el('p', 'people-line'); p.appendChild(el('strong', '', 'Habitantes: ')); p.appendChild(document.createTextNode(f.gente)); read.appendChild(p); } f.lee.split('\n').forEach(t => read.appendChild(el('p', '', t)));
    if (window.epocaDeCiudad) window.epocaDeCiudad(city.id, i);
    monumentRows(); if (move !== false && f.vista && !paseo.on) fly(f.vista, 2.4);
    history.replaceState(null, '', '#' + city.id + '-' + (i + 1));
    document.title = city.C.nombre + ', ' + yearText(f.año) + ' | Ciudades en 3D';
}
function play(on) {
    if (!on) { playing = null; $('cityPlay').classList.remove('on'); $('cityPlay').setAttribute('aria-label', 'Reproducir'); return; }
    const last = city.C.fases.length - 1; if (on && pos >= last - .001) { setPos(0); }
    playing = { from: pos, at: performance.now(), hold: 0 }; $('cityPlay').classList.add('on'); $('cityPlay').setAttribute('aria-label', 'Pausa');
}
function goPhase(i, move = true) { play(false); i = clamp(i, 0, city.C.fases.length - 1); phase = -1; animTo(i, move); }
let anim = null;
function animTo(i, move) { if (calm || Math.abs(i - pos) < .01) { setPos(i, move); return; } openPhase(i, move); anim = { from: pos, to: i, at: performance.now() }; }

// On a slow phone the picture gets coarser before the walk gets jerky.
let lento = 0, puntos = 0; function ritmo(dt) { if (!puntos) puntos = R.getPixelRatio(); lento = mix(lento, dt > .036 ? 1 : 0, .03); if (lento > .7 && R.getPixelRatio() > .8) { R.setPixelRatio(R.getPixelRatio() * .82); lento = 0; size(); } }
function frame(now) {
    if (!running) return; requestAnimationFrame(frame);
    if (!city || document.hidden) return; const dt = Math.min(.05, (now - ultimo) / 1000 || 0); ultimo = now;
    if (anim) { const t = clamp((now - anim.at) / 1800, 0, 1), p = mix(anim.from, anim.to, smooth(t)), keep = phase; phase = Math.round(p); setPos(p, false); phase = keep; if (t === 1) anim = null; }
    else if (playing) { const run = 7500 / speed, rest = 5200 / speed, t = now - playing.at; const i = Math.floor(playing.from + 1e-6), start = playing.from; if (playing.hold) { if (now > playing.hold) { if (pos >= city.C.fases.length - 1) play(false); else playing = { from: pos, at: now, hold: 0 }; } } else { const to = Math.min(i + 1, city.C.fases.length - 1), p = mix(start, to, clamp(t / (run * (to - start) || 1), 0, 1)); setPos(p); if (p >= to) playing.hold = now + rest; } }
    if (flying) { const t = clamp((now - flying.at) / flying.ms, 0, 1), k = smooth(t); ctl.target.lerpVectors(flying.from.t, flying.to.t, k); const a = flying.from.p.clone().sub(flying.from.t), b = flying.to.p.clone().sub(flying.to.t), r = Math.exp(mix(Math.log(a.length()), Math.log(b.length()), k)); const s = new T.Vector3().lerpVectors(a.normalize(), b.normalize(), k).normalize().multiplyScalar(r); cam.position.copy(ctl.target).add(s); cam.lookAt(ctl.target); dirty = true; if (t === 1) flying = null; }
    else if (paseo.on) { uni.uTime.value += dt; ritmo(dt); paseo.frame(dt); ctl.target.copy(paseo.pos); dirty = true; }
    else if (ctl.update()) dirty = true;
    const c = certOn ? 1 : 0; if (Math.abs(uni.uCert.value - c) > .004) { uni.uCert.value = calm ? c : mix(uni.uCert.value, c, .16); dirty = true; }
    // From near, water and people move, at half the pace of the screen.
    if (!dirty && !calm && !flying && cam.position.distanceTo(ctl.target) < 620 && now - cercaAt > 33) { uni.uTime.value += Math.min(.1, (now - cercaAt) / 1000); cercaAt = now; dirty = true; }
    if (dirty) { dirty = false; if (!flying || flying.ms < 1) acerca(); lens(); shade(); city.aves.position.set(ctl.target.x, ctl.target.y, ctl.target.z); R.render(city.group, cam); tags(); }
}

/* ---------- Names over the monuments, and touching them ---------- */
const alive = (m, y) => y >= m.de && y < (m.a ?? 1e5);
function tags() {
    const y = uni.uYear.value, w = $('cityCanvas').clientWidth, h = $('cityCanvas').clientHeight, used = [], v = new T.Vector3(), top = w < 560 ? 124 : 96, show = !$('cityNames').hidden;
    const order = labels.map(l => { const m = l.m; v.set(m.at[0], m.base + m.alto, -m.at[1]); const d = v.distanceTo(cam.position); v.project(cam); return { ...l, x: (v.x + 1) / 2 * w, y: (1 - v.y) / 2 * h, ok: show && v.z < 1 && !(paseo.on && (d > 420 || d < l.m.r * .5)) && (alive(m, y) || m.ruina > 0 && y > m.de && !m.calla), d, score: (m.peso || 1) * 1000 + m.r * 900 / d * 4 - (m === picked ? 1e6 : 0) * -1 }; }).sort((a, b) => b.score - a.score);
    let n = 0; const max = w < 600 ? 7 : 13;
    for (const l of order) {
        const s = l.w; let ok = l.ok && n < max && l.x > s / 2 && l.x < w - s / 2 && l.y > top && l.y < h - 60 && (l.m.r / l.d > .006 || l.m.peso >= 3 || l.m === picked || paseo.on);
        if (ok) for (const u of used) if (Math.abs(u.x - l.x) < (u.w + s) / 2 + 6 && Math.abs(u.y - l.y) < 30) { ok = false; break; }
        l.node.style.display = ok ? '' : 'none'; if (ok) { n++; used.push(l); l.node.style.transform = `translate(${l.x - s / 2}px, ${l.y - 30}px)`; }
    }
}
function makeTags() {
    const box = $('cityNames'); box.textContent = '';
    labels = city.M.filter(m => m.nombre && !m.mudo).map(m => { const b = el('button', 'tag', m.corto || m.nombre); b.type = 'button'; b.tabIndex = -1; b.addEventListener('click', () => openCard(m)); box.appendChild(b); return { m, node: b, w: b.offsetWidth || 90 }; });
}
function tap(canvas) {
    let down = null; canvas.addEventListener('pointerdown', e => { down = e.isPrimary ? [e.clientX, e.clientY, performance.now()] : null; });
    canvas.addEventListener('pointerup', e => {
        if (!down || !city || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8 || performance.now() - down[2] > 500) return;
        const r = canvas.getBoundingClientRect(), ray = new T.Raycaster(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam);
        const y = uni.uYear.value; let best = null, at = 1e9; const hit = new T.Vector3();
        for (const m of city.M) { if (!m.nombre || !m.planta || !(alive(m, y) || y > m.de && m.ruina > 0)) continue; const a = (m.ang || 0) * Math.PI / 180, o = ray.ray.clone(); o.origin.sub(world(m.at[0], m.at[1], m.base)).applyAxisAngle(new T.Vector3(0, 1, 0), -a); o.direction.applyAxisAngle(new T.Vector3(0, 1, 0), -a); const b = new T.Box3(new T.Vector3(-m.planta[0] / 2, -3, -m.planta[1] / 2), new T.Vector3(m.planta[0] / 2, m.alto, m.planta[1] / 2)); if (o.intersectBox(b, hit)) { const d = hit.distanceTo(o.origin) + m.r * .8; if (d < at) { at = d; best = m; } } }
        if (best) openCard(best);
    });
}
const era = m => { const a = m.fecha; if (a) return a; const f = m.fin ?? m.de; return yearText(m.de) + (f > m.de + 4 ? ' a ' + yearText(f) : ''); };
function openCard(m) {
    picked = m; play(false);
    const see = m.vista || { en: m.at, dist: Math.max(70, m.r * 3.1 + m.alto), az: (m.ang || 0) * -1 + 28, el: 24, z: m.alto * .3 };
    App.sheet(box => {
        const top = el('div', 'who'), names = el('div'), h = el('h2', '', m.nombre); h.tabIndex = -1; names.appendChild(h); names.appendChild(el('p', 'small', era(m))); top.appendChild(names); box.appendChild(top);
        const t = el('div', 'fact'); m.texto.split('\n').forEach(x => t.appendChild(el('p', '', x))); box.appendChild(t);
        const c = el('div', 'fact left'), k = el('h3', 'sure-' + (m.cert ?? 0), CERT[m.cert ?? 0][0]); c.appendChild(k); c.appendChild(el('p', '', m.seguro || CERT[m.cert ?? 0][1])); box.appendChild(c);
        if (m.medidas) { const q = el('div', 'fact left'); q.appendChild(el('h3', '', 'Medidas')); q.appendChild(el('p', '', m.medidas)); box.appendChild(q); }
        const b = el('button', 'btn wide', 'Acercarse'); b.type = 'button'; b.addEventListener('click', () => { App.shut(); if (!alive(m, uni.uYear.value)) { const F = city.C.fases, i = F.findIndex(f => f.año >= (m.fin ?? m.de) && f.año < (m.a ?? 1e5)); if (i >= 0) { phase = -1; animTo(i, false); } } fly(see, 2); $('cityStage').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); }); box.appendChild(b);
        const w = el('button', 'btn soft wide', 'Pasear por aquí'); w.type = 'button'; w.addEventListener('click', () => { App.shut(); pasear(m); }); box.appendChild(w);
        if (m.calle) { const s = el('button', 'btn soft wide', 'Verlo desde el suelo'); s.type = 'button'; s.addEventListener('click', () => { App.shut(); fly({ ...m.calle, fijo: true }, 2.4); $('cityStage').scrollIntoView({ block: 'start' }); }); box.appendChild(s); }
        if (m.fuentes) { const p = el('p', 'small from', 'Fuentes: '); m.fuentes.forEach((f, i) => { if (i) p.appendChild(document.createTextNode(' · ')); p.appendChild(source(f)); }); box.appendChild(p); }
    });
}
function source(f) { const a = el('a', '', Array.isArray(f) ? f[0] : f); a.href = Array.isArray(f) ? f[1] : 'https://en.wikipedia.org/wiki/' + encodeURIComponent(f.replace(/ /g, '_')); a.target = '_blank'; a.rel = 'noopener'; return a; }
function monumentRows() {
    const box = $('cityList'), y = city.C.fases[phase].año; box.textContent = '';
    const groups = [['En pie en ' + yearText(y), m => alive(m, y)], ['En ruinas o desaparecidos', m => y >= (m.a ?? 1e5)], ['Todavía no existen', m => y < m.de]];
    groups.forEach(([t, f]) => { const l = city.M.filter(m => m.nombre && f(m)); if (!l.length) return; box.appendChild(el('h3', 'rows-title', t)); const rows = el('div', 'rows'); l.sort((a, b) => a.de - b.de).forEach(m => { const b = el('button', 'row'), x = el('span', 'row-text'), d = el('span', 'sure-dot sure-' + (m.cert ?? 0)); d.title = CERT[m.cert ?? 0][0]; b.type = 'button'; b.appendChild(d); x.appendChild(el('strong', '', m.nombre)); x.appendChild(el('span', 'small', era(m) + ' · ' + CERT[m.cert ?? 0][0].toLowerCase())); b.appendChild(x); b.appendChild(App.icon('next')); b.addEventListener('click', () => openCard(m)); rows.appendChild(b); }); box.appendChild(rows); });
}
function docs() {
    const box = $('cityDocs'), C = city.C; box.textContent = '';
    const key = el('ul', 'key'); CERT.forEach((c, i) => { const li = el('li'), t = el('span'); li.appendChild(el('span', 'sure-dot sure-' + i)); t.appendChild(el('strong', '', c[0] + '. ')); t.appendChild(document.createTextNode(c[1])); li.appendChild(t); key.appendChild(li); }); box.appendChild(key);
    C.documento.forEach(([h, t]) => { box.appendChild(el('h3', '', h)); t.split('\n').forEach(x => box.appendChild(el('p', '', x))); });
    box.appendChild(el('h3', '', 'Lo que se ve de cerca')); box.appendChild(el('p', '', 'Al bajar a la calle aparecen puertas, ventanas, toldos, tejados, árboles, puestos, barcos y gente. Son inventados: siguen cómo eran las casas y la ropa de cada cultura, pero ninguno representa una casa o una persona concreta. Las columnas y los arcos de los monumentos se reparten según su tamaño, no uno por uno.')); box.appendChild(el('h3', '', 'Fuentes')); const ul = el('ul', 'sources'); C.fuentes.forEach(f => { const li = el('li'); li.appendChild(source(f)); if (f[2] && Array.isArray(f)) li.appendChild(document.createTextNode('. ' + f[2])); ul.appendChild(li); }); box.appendChild(ul);
    const p = el('p', 'small'); p.append('Contornos de ríos, fosos y murallas: © colaboradores de ', source(['OpenStreetMap', 'https://www.openstreetmap.org/copyright']), ', a través de ', source(['Overture Maps', 'https://overturemaps.org']), ', licencia ', source(['ODbL', 'https://opendatacommons.org/licenses/odbl/']), C.relieve ? '. Relieve: ' : '.'); if (C.relieve) p.append(source(['Terrain Tiles', 'https://registry.opendata.aws/terrain-tiles/']), ', actual.'); box.appendChild(p);
}
function message(t) { $('cityMessage').textContent = t || ''; $('cityMessage').hidden = !t; }

/* ---------- Walking ---------- */
function pasear(m) {
    const f = city.C.fases[phase], y = uni.uYear.value; play(false); flying = null;
    let at, to; if (m) { const a = ((m.ang || 0) - 90) * Math.PI / 180, r = (m.planta ? m.planta[1] / 2 : 10) + clamp(m.alto * 1.1, 14, 70); to = m.at; at = m.entra || [to[0] + Math.cos(a) * r, to[1] + Math.sin(a) * r]; }
    else { const v = f.paseo || {}, c = v.en || f.vista.en || LL(city.D)(...f.vista.ll), big = city.M.filter(q => q.nombre && alive(q, y)).sort((p, q) => ((q.peso || 1) * 900 - Math.hypot(q.at[0] - c[0], q.at[1] - c[1])) - ((p.peso || 1) * 900 - Math.hypot(p.at[0] - c[0], p.at[1] - c[1])))[0]; if (v.a) { at = c; to = v.a; } else if (big) return pasear(big); else { at = c; to = [c[0], c[1] + 50]; } }
    if (!document.body.classList.contains('city-full')) $('cityFull').click(); ctl.enabled = false; paseo.start(city, y, city.mats.fijo, city.mats.fijoDep, at[0], at[1], to[0], to[1], m && m.encima); document.body.classList.add('city-walk'); $('cityWalk').setAttribute('aria-pressed', 'true'); $('cityWalk').firstChild.data = 'Salir'; size(); shadowAt = null; city.sol = paseo.sol; city.cerca.rutas.clear(); acerca(true); dirty = true;
    aviso(matchMedia('(pointer: coarse)').matches ? 'Pulgar izquierdo para andar, derecho para mirar. Empuja contra un muro para treparlo.' : 'Flechas o WASD para andar, mayúsculas para correr, arrastra para mirar. Empuja contra un muro para treparlo.');
}
function salir() {
    if (!paseo || !paseo.on) return; paseo.stop(); ctl.enabled = true; if (puntos) R.setPixelRatio(puntos); $('cityHint').hidden = true; document.body.classList.remove('city-walk'); $('cityWalk').setAttribute('aria-pressed', 'false'); $('cityWalk').firstChild.data = 'Pasear'; size(); shadowAt = null;
    fly({ en: [paseo.x, paseo.y], dist: 320, az: -paseo.yaw * 180 / Math.PI, el: 30, fijo: true }, 1.4); if (document.body.classList.contains('city-full')) $('cityFull').click();
}
let avisoT = 0; function aviso(t) { const n = $('cityHint'); n.textContent = t; n.hidden = false; clearTimeout(avisoT); avisoT = setTimeout(() => { n.hidden = true; }, 7000); }

/* ---------- Open, close ---------- */
let wanted = null;
async function open(id, i) {
    const e = LISTA.find(c => c.id === id); wanted = id; $('cityTitle').textContent = e.nombre;
    if (city && city.id === id) { if (i !== phase && i !== undefined) goPhase(i); start(); return; }
    salir(); play(false); anim = flying = null; message('Construyendo la ciudad…'); $('cityStage').classList.add('loading');
    try {
        if (!R) setup();
        if (city) { city.dispose(); city = null; }
        const c = await build(id); if (wanted !== id) { c.dispose(); return; }
        city = c; phase = -1; picked = null; shadowAt = null; uni.uArte.value = c.C.glifos ? 1 : 0; hora(horaN);
    } catch (err) { lastError = String(err && err.stack || err); console.error(err); message(R ? 'No se ha podido cargar la ciudad. Comprueba la conexión y vuelve a intentarlo.' : 'Este navegador no puede mostrar 3D.'); return; }
    const C = city.C, seg = $('citySegments'), list = $('cityPhases'); seg.textContent = list.textContent = '';
    C.fases.forEach((f, k) => { const s = el('li'); s.appendChild(el('i')); seg.appendChild(s); const li = el('li'), b = el('button', 'chip', f.corto); b.type = 'button'; b.addEventListener('click', () => goPhase(k)); li.appendChild(b); list.appendChild(li); });
    makeTags(); docs(); size(); const at = clamp(i ?? C.empieza ?? 0, 0, C.fases.length - 1); setPos(at, false); fly(C.fases[at].vista, 0); ctl.minDistance = 12; ctl.maxDistance = C.lejos || 14000;
    message(''); $('cityStage').classList.remove('loading'); App.store('ciudad', [id, at]); start();
}
function start() { if (!running) { running = true; dirty = true; requestAnimationFrame(frame); } }
function stop() { salir(); running = false; if (city) play(false); wanted = null; }

$('cityScrub').addEventListener('input', function () { play(false); anim = null; setPos(this.value / 1000 * (city.C.fases.length - 1)); });
$('cityPlay').addEventListener('click', () => city && play(!playing));
$('cityPrev').addEventListener('click', () => city && goPhase(Math.ceil(pos - .001) - 1)); $('cityNext').addEventListener('click', () => city && goPhase(Math.floor(pos + .001) + 1));
$('citySpeed').addEventListener('click', function () { speed = speed === 1 ? 2 : speed === 2 ? .5 : 1; this.textContent = (speed === .5 ? '½' : speed) + '×'; this.setAttribute('aria-label', 'Velocidad: ' + (speed === 1 ? 'normal' : speed === 2 ? 'doble' : 'mitad')); });
$('citySure').addEventListener('click', function () { certOn = !certOn; this.setAttribute('aria-pressed', String(certOn)); $('cityKey').hidden = !certOn; dirty = true; });
$('cityTags').addEventListener('click', function () { const off = !$('cityNames').hidden; $('cityNames').hidden = off; this.setAttribute('aria-pressed', String(!off)); dirty = true; });
$('cityWalk').addEventListener('click', () => city && (paseo.on ? salir() : pasear()));
$('cityHour').addEventListener('click', function () { if (!city) return; hora((horaN + 1) % HORAS.length); aviso(HORAS[horaN].nombre); this.setAttribute('aria-label', 'Hora: ' + HORAS[horaN].nombre.toLowerCase()); });
$('cityFull').addEventListener('click', function () { const on = document.body.classList.toggle('city-full'); this.setAttribute('aria-pressed', String(on)); this.setAttribute('aria-label', on ? 'Salir de pantalla completa' : 'Pantalla completa'); size(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('city-full')) paseo && paseo.on ? salir() : $('cityFull').click(); });
App.tabs($('cityTabs'));
window.Ciudad3D = { open, stop, state: () => ({ id: city && city.id, tris: city && city.tris, count: city && city.count, year: uni.uYear.value, calls: R && R.info.render.calls, drawn: R && R.info.render.triangles, error: lastError, busy: !!(flying || anim) }), view: v => fly({ fijo: true, ...v }, 0), pasear: (id, o = {}) => { pasear(city.M.find(m => m.id === id)); Object.assign(paseo, o); }, hora, salir, paseo: () => paseo, ciudad: () => city, year: y => { const F = city.C.fases; let i = F.findIndex(f => f.año >= y); i = Math.max(1, i); setPos(i - 1 + (y - F[i - 1].año) / (F[i].año - F[i - 1].año), false); } };
