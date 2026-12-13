// Erzeugt manta-albtraum-scene.svg, -motion.json, -figures/, manta-normal-links-oben.svg und manta-normal-neu.svg.
import { writeFileSync } from 'node:fs';
import { lagerSvg, LAGER_DEFS, LAGER } from './links-oben.mjs';
import * as N from './nacht.mjs';
const WT = '/private/tmp/claude-501/s/220407900980/scratchpad/wt';
const { buildPaintedSvg, buildPaintedScene } = await import(WT + '/src/render-painted.js');
const { createGame } = await import(WT + '/src/game.js');
const { MANTA_TRACK, FRAME_MARGIN, TILE } = await import(WT + '/src/config.js');
const { COAST, MANTA_MOTION } = await import(WT + '/src/painted-manta-bucht.js');
const OUT = new URL('../', import.meta.url).pathname;
const st = createGame({ mapId: 'manta' });
const EXT = { l: 220, t: 90, r: 220, b: 90 };
const must = (s, at) => { const i = s.indexOf(at); if (i < 0) throw new Error('Anker fehlt: ' + at.slice(0, 60)); return i; };
const vor = (s, at, add) => { const i = must(s, at); return s.slice(0, i) + add + s.slice(i); };
const TARMAC = '<path d="M-3000 514H336L360 540L346 632H-3000Z"';

// Normal: Fahrerlager links oben unter der Boxengasse/Tribünen-Ebene
const normalAlt = buildPaintedSvg(st, { ext: EXT });
// Schildkröte aus den Palmen ins Wasser (Lagekorrektur: painted-manta.js anim('drift', -96, 142) -> (-124, 56))
const TURTLE = /<g transform="translate\(-96 142\)"><g class="mb-anim" data-mb="drift" data-x="-96" data-y="142"/;
if (!TURTLE.test(normalAlt)) throw new Error('Schildkröte fehlt');
const normalNeu = vor(normalAlt.replace(TURTLE, '<g transform="translate(-124 56)"><g class="mb-anim" data-mb="drift" data-x="-124" data-y="56"'), TARMAC, lagerSvg());
writeFileSync(OUT + '../normal-alt.svg', normalAlt);
writeFileSync(OUT + 'manta-normal-neu.svg', normalNeu);
writeFileSync(OUT + 'manta-normal-links-oben.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="300" viewBox="30 70 360 300">${LAGER_DEFS}${lagerSvg()}</svg>`);

// Küstenpunkte mit Außennormale (für Plankton)
const pts = [];
const nums = COAST.match(/-?[\d.]+/g).map(Number);
for (let i = 0, cur = [nums[0], nums[1]]; 2 + i + 6 <= nums.length; i += 6) {
  const [a, b, c2, d, e, f] = nums.slice(2 + i, 8 + i);
  if (Math.abs(cur[0]) < 1700 && Math.abs(cur[1]) < 1200) {
    const len = Math.hypot(e - cur[0], f - cur[1]), k = Math.max(2, Math.round(len / 11));
    for (let j = 0; j < k; j++) {
      const t = j / k, m = 1 - t;
      const at = (q) => m ** 3 * cur[q] + 3 * m * m * t * [a, b][q] + 3 * m * t * t * [c2, d][q] + t ** 3 * [e, f][q];
      const dv = (q) => 3 * m * m * ([a, b][q] - cur[q]) + 6 * m * t * ([c2, d][q] - [a, b][q]) + 3 * t * t * ([e, f][q] - [c2, d][q]);
      const l = Math.hypot(dv(0), dv(1)) || 1;
      pts.push([at(0), at(1), dv(1) / l, -dv(0) / l]); // Uhrzeigersinn-Kontur: (dy, -dx) zeigt nach außen
    }
  }
  cur = [e, f];
}

// Albtraum
let s = N.nachtFarben(normalNeu);
s = s.replace(/<rect [^>]*fill="url\(#p-sun\)"\/>/, ''); // kein Sonnenlicht und kein Flächenlicht
s = vor(s, `<path d="${COAST}" fill="url(#mb-meadow)"`, N.wasserEbene(COAST, pts));
const lane = must(s, '<path d="M-3000 543H352"'); const after = s.indexOf('/>', lane) + 2;
s = s.slice(0, after) + N.teppichEbene() + s.slice(after);
const wege = buildPaintedScene(st, 'normal').paths.map((p) => p.map((q) => [...q]));
wege[0][0][0] = -700; wege[0].at(-1)[1] = -700;
const grain = s.match(/<rect [^>]*filter="url\(#p-grain\)"[^>]*\/>/)[0];
const hell = N.hellTeile(normalNeu, lagerSvg());
const kegelSvg = N.scheinwerferEbene({ hell });
// Gäste auch im Schatten (umgefärbt), damit der Kegel nur aufhellt
s = vor(s, grain, N.nachtFarben(hell.gaeste));
// Reihenfolge: Gemaltes -> Schatten mit Kegeln -> alle Lichter (bleiben voll hell)
const licht = N.bodenEbene() + N.lichtEbene(wege, MANTA_TRACK.radius);
s = vor(s, grain, N.GALA.map(N.galaYacht).join('') + '<g id="nacht-kegel">' + kegelSvg + '</g>' + licht);
const boote = N.mitBootslicht(s); s = boote.svg;
// Bewegtes: Standbild-Ebene (im Spiel weglassen und aus den Figuren zeichnen)
const blitze = N.blitzPunkte().map(([x, y], k) => [x, y, Math.round((k * 0.37 % N.NB_MOTION.blitz.dur) * 100) / 100]);
let seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const funkel = pts.filter((_, k) => k % 7 === 0).map(([x, y, nx, ny]) => { const d = 24 + rnd() * 22; return [Math.round(x + nx * d), Math.round(y + ny * d), Math.round(rnd() * 30) / 10]; }).filter(([x, y]) => x > -420 && x < 1560 && y > -200 && y < 1000);
const use = (name, x, y, k = 1, o = 1, attr = '') => `<g transform="translate(${x} ${y}) scale(${k})" opacity="${o}"${attr}>${N.FIGUREN[name]}</g>`;
const fx = '<g id="nacht-fx">'
  + funkel.map(([x, y, ph]) => use('funkel', x, y, 1, 0.7, ` data-nb="funkel" data-phase="${ph}"`)).join('')
  + blitze.map(([x, y, ph], k) => use('blitz', x, y, 0.85, k % 5 === 0 ? 1 : 0, ` data-nb="blitz" data-phase="${ph}"`)).join('')
  + N.FEUERWERK.map(([x, y, name, ph, k]) => use(name, x, y, k, 0.9, ` data-nb="firework" data-phase="${ph}" data-k="${k}"`)).join('') + '</g>';
s = s.replace(/<\/g><\/svg>$/, fx + '</g></svg>');
writeFileSync(OUT + 'manta-albtraum-scene.svg', s);
// Ebenen für die Design-Fläche (gleiche Reihenfolge wie im Spiel): Gemaltes | Schatten + Leute im Licht | Lichter
const ohne = s.replace('<g id="nacht-kegel">' + kegelSvg + '</g>', '').replace(licht, '').replace(fx, '');
if (ohne.length > s.length - kegelSvg.length - licht.length) throw new Error('Ebenen nicht getrennt');
const kopf = s.slice(0, s.indexOf('>') + 1), rahmen = `<g transform="translate(${FRAME_MARGIN} ${FRAME_MARGIN}) scale(${40 / 57})">`;
writeFileSync(OUT + '../ebene-grund.svg', ohne);
writeFileSync(OUT + '../ebene-hell.svg', kopf + rahmen + hell.defs + hell.koerper + '</g></svg>');
writeFileSync(OUT + '../ebene-licht.svg', kopf + rahmen + licht + '</g></svg>');
for (const [name, body] of Object.entries(N.FIGUREN)) {
  const r = name.startsWith('feuer') ? 64 : 16;
  writeFileSync(`${OUT}manta-albtraum-figures/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${2 * r}" height="${2 * r}" viewBox="${-r} ${-r} ${2 * r} ${2 * r}">${body}</svg>`);
}
writeFileSync(OUT + 'manta-albtraum-motion.json', JSON.stringify({
  einheit: 'Entwurfs-px (Kachel 57, Feld ab 0,0), Sekunden', frameMargin: FRAME_MARGIN, tile: TILE,
  bestand: 'MANTA_MOTION unverändert (painted-manta-bucht.js)', MANTA_MOTION,
  NB_MOTION: N.NB_MOTION, KEGEL: N.KEGEL, SCHATTEN: N.SCHATTEN, feuerwerk: N.FEUERWERK, blitze, funkel, galaYachten: N.GALA,
}, null, 1));
console.log('boote', boote.count, 'blitze', blitze.length, 'funkel', funkel.length, 'bytes', s.length, /NaN|undefined/.test(s), /NaN|undefined/.test(normalNeu));
