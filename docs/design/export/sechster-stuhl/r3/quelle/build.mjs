// Schreibt je Karte: Szene-SVG, figures/, motion, positions, hindernisse.json, quelle/; prüft Aufstellung.
import fs from 'fs';
import * as K from './karten.mjs';
import { F } from './volk.mjs';
import { pose, SCHRECK_S } from './akteure.mjs';
const R = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/';
const { parseFigure } = await import(R + 'src/svg-figure.js');
await import(R + 'src/maps/index.js'); const { DRAFT_MAPS, MAPS: M0 } = await import(R + 'src/config.js'); const MAPS = { ...DRAFT_MAPS, ...M0 };
export const D = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
export const MAP = [
  { key: 'pruefung', id: 'pruefung-der-fuenf', alt: 'pruefung-der-fuenf/r4', out: 'pruefung-der-fuenf-r5' },
  { key: 'stuhl', id: 'sechster-stuhl', alt: 'sechster-stuhl/r2', out: 'sechster-stuhl-r3' },
  { key: 'orogas', id: 'orogas', datei: 'orogas-klopft', alt: 'orogas-klopft/r3', out: 'orogas-klopft-r4' },
];
for (const m of MAP) {
  const name = m.datei ?? m.id, dir = D + m.out + '/';
  fs.mkdirSync(dir + 'figures', { recursive: true }); fs.mkdirSync(dir + 'quelle/sdr', { recursive: true }); fs.mkdirSync(dir + 'vorlagen', { recursive: true });
  let alt = fs.readFileSync(R + `docs/design/export/${m.alt}/${name}-scene.svg`, 'utf8');
  for (const [a, b] of Object.entries(K.HORIZONT[m.key] ?? {})) alt = alt.replaceAll(`fill="${a}"`, `fill="${b}"`).replaceAll(`stroke="${a}"`, `stroke="${b}"`);
  const { deco, L } = K[m.key]();
  const akteure = L.fertig();
  const svg = alt.replace(/<\/svg>\s*$/, `<!-- Wolkenhirten: feste Teile -->\n${deco}\n</svg>\n`);
  fs.writeFileSync(dir + name + '-scene.svg', svg);
  const used = [...new Set(akteure.flatMap((a) => [a.fig, a.schreck].filter(Boolean)))].sort();
  for (const f of fs.readdirSync(dir + 'figures')) fs.unlinkSync(dir + 'figures/' + f);
  for (const n of used) { if (!F[n]) throw new Error('Figur fehlt ' + n); fs.writeFileSync(dir + `figures/volk-${n}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -40 80 56" overflow="visible">\n${F[n]}\n</svg>\n`); }
  fs.writeFileSync(dir + name + '-positions.json', JSON.stringify({ hinweis: 'Rahmen-px, Liste in Malreihenfolge (leben). Figur = volk-<fig>.svg um (0,0). p Periode s, ph Phase, amp Weite, v px/s; hide: während einer Welle ausblenden.', leben: akteure }));
  fs.writeFileSync(dir + name + '-motion.json', JSON.stringify({ hinweis: 'Bewegung = pose(a, t, knockAge) aus quelle/akteure.mjs (für alle drei Karten gleich). rot in Grad.', akteure: akteure.length, rueckzug: { beginn: 'Welle startet', ausS: 0.8, zurueck: '1 s nach Wellenende', einS: 1.2, betrifft: 'Akteure mit hide: true' }, ...(m.key === 'orogas' ? { schreck: { dauerS: SCHRECK_S, hupfPx: 6, ausloeser: 'jedes Klopfen (orogasView(state).age)' } } : {}), reduzierteBewegung: 'pose(a, 0); Rückzug ohne Blende, kein Hüpfen beim Klopfen' }, null, 1));
  const h = JSON.parse(fs.readFileSync(R + `docs/design/export/${m.alt}/hindernisse.json`));
  fs.copyFileSync(R + `docs/design/export/${m.alt}/hindernisse.json`, dir + 'hindernisse.json');
  for (const f of ['volk.mjs', 'akteure.mjs', 'bauten.mjs', 'karten.mjs', 'build.mjs', 'probe.mjs', 'lib.mjs', 'sdr/lib.mjs']) if (fs.existsSync(D + 'wolkenhirten/' + f)) fs.copyFileSync(D + 'wolkenhirten/' + f, dir + 'quelle/' + f);
  // Prüfen: Menschen und Tiere nie auf dem Weg, nur auf Hindernissen oder neben dem Feld
  const blocked = new Set(h.gruppen.flatMap((g) => g.kacheln).map(String));
  const cfg = MAPS[m.id]; const wp = cfg.waypoints ?? (cfg.paths ?? [])[0]; const weg = new Set();
  for (const w of cfg.paths ?? [wp]) for (let i = 1; i < w.length; i++) { const [a, b] = [w[i - 1], w[i]]; const n = Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])); for (let k = 0; k <= n; k++) weg.add([a[0] + Math.sign(b[0] - a[0]) * k, a[1] + Math.sign(b[1] - a[1]) * k].join()); }
  const for_ = [...blocked, ...(cfg.obstacles ?? []).map(String)]; const bl = new Set(for_);
  const bad = {};
  for (const a of akteure) { if (a.luft || /^(rauch|flamme|fahne|laterne|schal|vogel)/.test(a.fig)) continue; for (let t = 0; t < 120; t += 1) { const q = pose(a, t); const c = Math.floor((q.x - 50) / 40), r = Math.floor((q.y - 1.6 - 50) / 40); if (c < 0 || c > 19 || r < 0 || r > 13) continue; const k = c + ',' + r; if (weg.has(k)) bad['WEG ' + a.fig + ' ' + k] = 1; else if (!bl.has(k)) bad['frei ' + a.fig + ' ' + k] = 1; } }
  let err = 0;
  for (const s of [svg, ...used.map((n) => F[n])]) { const body = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''); const n = (body.match(/<(path|circle|ellipse|rect|line)\b/g) || []).length; if (parseFigure(body).all.length !== n || /NaN|undefined/.test(body)) err++; }
  console.log(m.out, 'akteure', akteure.length, 'hide', akteure.filter((a) => a.hide).length, 'figuren', used.length, 'KB', Math.round(svg.length / 1024), 'parseFehler', err, Object.keys(bad));
}
