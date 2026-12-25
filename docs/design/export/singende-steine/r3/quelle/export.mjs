import fs from 'fs';
import { parseFigure } from '/private/tmp/claude-501/s/470520097575/scratchpad/wt/src/svg-figure.js';
import { FIG } from './figs.mjs';
import { P, D } from './compose.mjs';
import { GRUPPEN, BLOCK, stats, PATH, score } from './plan.mjs';
import { RILLEN, BOGEN, RING } from './scene.mjs';
fs.rmSync(D + 'figures', { recursive: true, force: true }); fs.mkdirSync(D + 'figures');
for (const [n, body] of Object.entries(FIG)) fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-700 -600 1900 1400" overflow="visible">\n${body}\n</svg>\n`);
export const MOTION = {
  hinweis: 'Zeiten in s, Laengen in Rahmen-px. Regelwerte der Mechanik entscheidet der Mensch.',
  schweben: { periodeS: 3.6, hubPx: 3, versatzJeSteinS: 0.5 },
  singt: { anhebenPx: 8, anhebenS: 0.4, runePuls: { periodeS: 1.7, deckkraft: [0.7, 1] }, auraPuls: { periodeS: 1.7, deckkraft: [0.55, 1] } },
  kreis: { radiusPx: 104, mitte: 'positions.steine[].mitte', einblendenS: 0.4, puls: { periodeS: 1.7, deckkraft: [0.75, 1] } },
  klangring: { periodeS: 2.4, ringe: 2, skala: [0.2, 1.02], deckkraft: [0.95, 0], versatzUnterKreisPx: 3 },
  splitter: { jeStein: 3, periodeS: 2.4, steigPx: 30, versatzS: 0.8, deckkraft: [0, 1, 0] },
  glimm: { auraDeckkraft: [0.15, 0.55], periodeS: 2.2, funkeSkala: [0.6, 1.2] },
  fest: { reif: 'halte-reif am Sockel', siegelHubPx: 4, siegelPeriodeS: 1.6, siegelUeberSteinPx: 18, kreis: 'kreis-fest statt kreis' },
  liedWandert: { dauerS: 1.6, funken: 11, versatzS: 0.05, bogenHubPx: 150, rillen: { nacheinanderS: 0.14, dauerS: 0.8, richtung: 'von innen nach aussen' }, mutterWelle: { dauerS: 1.4, skala: [1, 3.2], deckkraft: [0.9, 0] } },
  klopfen: { periodeS: 6.7, dauerS: 0.8, fingerHebtGrad: 17, mutterWelleSkala: [0.9, 1.6], staub: 'klopf an jedem Steinfuss' },
  turmSchein: { periodeS: 1.7, deckkraft: [0.6, 1], versatzY: 13, ebene: 'unter dem Turm' },
  pollen: { periodeS: 7, wegPx: [8, -14], deckkraft: [0.3, 1] },
  glanz: { periodeS: 3.4, deckkraft: [0.2, 1], skala: [0.6, 1.25] },
  falter: { periodeS: 9, radius: [30, 16], fluegelS: 0.3 },
  blatt: { periodeS: 9, fallPx: 120, driftPx: 50, drehGrad: 300 },
  dunst: { periodeS: 18, wegPx: 40 },
  rillen: RILLEN, rillenBoegen: BOGEN, rillenMitte: [RING.x, RING.y],
  reduzierteBewegung: 'alles steht; Kreise, Siegel, helle Runen und Anheben bleiben; Lied springt ohne Funken',
};
fs.writeFileSync(D + 'singende-steine-motion.json', JSON.stringify(MOTION, null, 1));
fs.writeFileSync(D + 'singende-steine-positions.json', JSON.stringify(P));
const S = stats();
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ freieBauplaetze: S.frei, direktAmWeg: S.direktAmWeg, staerkste: S.staerkste.map(([c, r, n]) => ({ kachel: [c, r], wegkachelnInReichweite3: n })), gesperrt: BLOCK.size, wegkacheln: S.weg, gruppen: GRUPPEN }, null, 1));
let err = 0;
for (const f of ['singende-steine-scene.svg', ...fs.readdirSync(D + 'figures').map((n) => 'figures/' + n)]) {
  const s = fs.readFileSync(D + f, 'utf8'), body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length, got = parseFigure(body).all.length;
  if (n !== got || /NaN|undefined|filter=|class=|<use|url\(/.test(s)) { err++; console.log('FEHLER', f, n, got); }
  else if (f.endsWith('scene.svg')) console.log('Szene', n, 'Formen', Math.round(s.length / 1024), 'KB');
}
console.log('Figuren', Object.keys(FIG).length, 'Fehler', err, JSON.stringify(S));
