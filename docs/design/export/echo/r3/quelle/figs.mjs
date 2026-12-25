// Bewegliche Figuren (eigener Ursprung), positions.json, motion.json
import fs from 'fs';
import { P, L, E, Ci, f, star, halo } from './lib.mjs';
import { zeichen } from './teile.mjs';
export const D = new URL('../', import.meta.url).pathname;
const R1 = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/docs/design/export/echo/figures/';
const lade = (n) => fs.readFileSync(R1 + n + '.svg', 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '').trim();
export const figs = {};
for (const n of ['taube', 'taube-grau', 'taube-auf', 'taube-ab', 'tuch-rot', 'tuch-blau', 'echo-sockel', 'schuss', 'echo-schuss', 'falter', 'blatt']) figs[n] = lade(n);
const bog = (r) => `M${f(r * .5)} ${f(-r * .87)}C${f(r * 1.15)} ${f(-r * .4)} ${f(r * 1.15)} ${f(r * .4)} ${f(r * .5)} ${f(r * .87)}`;
// Schallwelle: drei weiche Lichtboegen, Richtung +x
figs['ruf-ring'] = [[10, 1], [17, .8], [24, .55]].map(([r, a]) => L(bog(r), '#8fe6d6', 9, { opacity: .3 * a }) + L(bog(r), '#2f8f93', 4.4, { opacity: .7 * a }) + L(bog(r), '#f4fffb', 2.2, { opacity: a })).join('');
figs['welle-ring'] = E(0, 0, 42, 24, 'none', 0, { stroke: '#8fe6d6', 'stroke-width': 12, opacity: .3 }) + E(0, 0, 42, 24, 'none', 0, { stroke: '#2f8f93', 'stroke-width': 4.6, opacity: .55 }) + E(0, 0, 42, 24, 'none', 0, { stroke: '#f4fffb', 'stroke-width': 2.4 }) + [0, 1.9, 3.6, 5].map((a) => star(Math.cos(a) * 42, Math.sin(a) * 24, 5, '#ffffff')).join('');
figs.klangglimmen = halo(0, 0, 40, 42, '#a8f4e4', .2) + star(-8, -10, 6, '#ffffff') + star(9, 6, 4, '#ffffff');
figs['siegel-glimmen'] = halo(0, 0, 17, 14, '#8fe6d6', .28) + zeichen(0, 0, 1.15, '#2f8f93') + zeichen(0, 0, 1.0, '#c6fff2') + star(9, -8, 4, '#ffffff');
figs.stern = halo(0, 0, 16, 16, '#fffbe0', .2) + star(0, 0, 10, '#fff6a1') + star(0, 0, 4, '#ffffff');
figs.glanz = star(0, 0, 8, '#ffffff') + Ci(10, 7, 1.6, '#fff6a1') + Ci(-9, -6, 1.3, '#ffffff');
figs.pollen = halo(0, 0, 6, 6, '#fff3b0', .25) + Ci(0, 0, 2.2, '#fffbe0') + Ci(9, -7, 1.3, '#fffbe0') + Ci(-8, 6, 1.1, '#fffbe0');
figs.flirren = L('M-24 0Q-12 -6 0 0T24 0', '#fff9e4', 3, { opacity: .7 }) + L('M-14 9Q-4 4 6 9T22 9', '#fff9e4', 2.2, { opacity: .5 });
figs.kreis = E(0, 0, 22, 11, 'none', 0, { stroke: '#f0fff8', 'stroke-width': 2, opacity: .9 });
figs.wolke = [[-34, 4, 26, 9], [0, -2, 34, 14], [32, 5, 28, 9], [6, 7, 52, 7]].map(([x, y, a, b]) => E(x, y, a, b, '#fffaec', 0, { opacity: .8 })).join('');
export const POS = {
  klangstein: [450, 305], quelle: [450, 548],
  stern: [[112, 34], [232, 4], [450, 18], [662, 6], [790, 36]],
  siegel: [[130, 106], [330, 108], [570, 108], [770, 106], [450, 473]],
  wolke: [[-250, 14, 1.1], [30, 2, .7], [870, 16, .9], [1140, 4, 1.2]],
  glanz: [[450, 500], [428, 560], [330, 70], [578, 70], [112, 60], [788, 60], [250, 185], [350, 180], [-90, 330], [990, 330], [450, 262]],
  pollen: [[120, 300], [320, 450], [220, 600], [580, 450], [690, 600], [780, 300], [360, 130], [540, 130], [-160, 460], [1060, 460], [450, 420]],
  flirren: [[-200, 300], [1090, 300], [70, 370], [830, 370], [300, 620], [600, 620]],
  falter: [[190, 440], [710, 440], [-60, 560], [960, 560]],
  taube: [['taube', 392, 76], ['taube-grau', 80, 350], ['taube', 340, 470], ['taube-grau', -100, 430]],
  flug: [[-340, 90, 450, -20, 13], [-300, 420, 330, 40, 17]],
  blatt: [[-280, 90], [-90, 250], [130, 40], [760, 70], [1000, 260], [1150, 120]],
  tuch: [['tuch-rot', -52, 232]], tuchRechts: [['tuch-blau', 952, 232]],
};
export const M = {
  ambientRing: { periodeS: 8, echoVerzugS: .6, scale: [.9, 5], deckkraft: [.8, 0], dauerS: 3.4, hinweis: 'weicher Ring vom Klangstein, rechts ein zweiter, blasser, spaeter' },
  klangglimmen: { periodeS: 3.2, deckkraft: [.3, 1] }, stern: { periodeS: 3 }, glanz: { periodeS: 3, scale: [.3, 1.15] }, pollen: { periodeS: 7, hubPx: 34 }, flirren: { periodeS: 2.6, dy: -10, deckkraft: [0, .8] },
  quelleKreis: { periodeS: 2.8, scale: [.3, 1.3], deckkraft: [.9, 0], anzahl: 2 }, wolke: { periodeS: 40, weg: 40 }, falter: { periodeS: 7, radius: [26, 14], fluegelS: .25 },
  taubePick: { periodeS: 3.2, nickenDeg: 22 }, echoTaube: { verzugS: .8, deckkraft: .4, hinweis: 'rechts jede Taube als blasses, verspaetetes Spiegelbild' }, taubeFlug: { fluegelschlagS: .36 },
  tuch: { periodeS: 2.6, skewDeg: 7, scaleX: [1, .86], ursprung: 'oben Mitte' }, blatt: { periodeS: 9, drift: [90, 60], drehungDeg: 540 },
  mechanik: {
    zyklusS: 2.6, schuss: { von: 0, bis: .4 }, schallZurBuehne: { von: .1, bis: .85, ringe: 3, abstandS: .12 },
    klangstein: { glimmen: 1, ringScale: [.9, 5], dauerS: .9, ringe: 2, abstandS: .18, siegelNacheinanderS: .09, hinweis: 'grosser Moment: zwei Ringe nach beiden Seiten, die fuenf Siegel leuchten von der Mitte nach aussen' },
    schallZumEcho: { von: .95, bis: 1.65 }, echoSchuss: { von: 1.65, bis: 2.1 },
    echoTurm: { erscheinenS: .5, deckkraft: [.82, .97], periodeS: 2.4, ton: '#4fb8e0', tonAnteil: .72, streifenAbstand: 5, streifenLuecke: 1.4, saum: '#1f6f9a' },
  },
  reducedMotion: 'alle Schleifen stehen; Echo-Turm und Sockelring bleiben, Schallweg als stehende gestrichelte Linie',
};
export const FIGS = figs;
if (process.argv[1]?.endsWith('figs.mjs')) {
  fs.mkdirSync(D + 'figures', { recursive: true });
  const box = { 'welle-ring': '-52 -34 104 68', 'ruf-ring': '0 -28 36 56', wolke: '-66 -18 138 36', klangglimmen: '-44 -46 88 92' };
  for (const [n, b] of Object.entries(figs)) { const alt = fs.existsSync(R1 + n + '.svg') && !box[n] ? fs.readFileSync(R1 + n + '.svg', 'utf8').match(/viewBox="([^"]*)"/)[1] : null; const v = box[n] || alt || '-32 -32 64 64', [, , w, h] = v.split(' '); fs.writeFileSync(D + `figures/${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${v}" width="${w}" height="${h}">\n${b}\n</svg>\n`); }
  fs.writeFileSync(D + 'echo-positions.json', JSON.stringify(POS, null, 1)); fs.writeFileSync(D + 'echo-motion.json', JSON.stringify(M, null, 1));
}
