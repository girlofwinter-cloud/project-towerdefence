// Geänderte/neue animierte Einzelteile des Albtraums "Fest verwüstet" (Ursprung (0,0) = Anker). Aufruf: node figuren.mjs <ausgabeordner>
// Unverändert aus -b-figures übernommen (nicht kopiert): flamme. Abgeleitet: lampion-nacht (aus lampion), muehlenfluegel-nacht (aus muehlenfluegel, ein Segel fehlt),
// kraehe (aus moewe/Index 2, dunkel, kräftiger), fahne-zerfetzt (aus fahne-2, Zackenkante), rauch-faden-nacht (aus rauch-faden, kühles Grau).
import fs from 'node:fs';
import { C, INK, LIGHT, f } from './lib-b.mjs';
import { nachtFarben } from './grade.mjs';
const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const B = new URL('../zangenangriff-b-figures/', import.meta.url).pathname;
const wrap = (name, body, box = 140) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-box / 2} ${-box / 2} ${box} ${box}" width="${box}" height="${box}"><!-- Ursprung (0,0) = Anker; ${name} -->\n${body}\n</svg>\n`;
// Mühlenflügel: aus der Tag-Figur (Nachtfarben), ein Segel abgerissen
{
  let s = fs.readFileSync(B + 'muehlenfluegel.svg', 'utf8');
  const body = s.replace(/^[\s\S]*?-->\n/, '').replace(/\n<\/svg>\s*$/, '');
  // Segel 3 (dritter Arm) entfernen: die Segel sind die Pfade mit fill="#f6e9c6"; Latten folgen. Wir lassen den Arm, nehmen das Segel (jeweils 3 Elemente: Segel + 3 Latten + Mittelstrich = 5 Pfade) heraus.
  const parts = body.match(/<[^>]+\/>/g);
  const keep = []; let seg = 0;
  parts.forEach((p, i) => { if (p.includes('#f6e9c6')) seg++; });
  let k = 0, drop = 0;
  const outParts = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i];
    if (p.includes('#f6e9c6')) { k++; if (k === 3) { drop = 5; } }
    if (drop > 0) { drop--; continue; }
    outParts.push(p.replace('#f6e9c6', '#a7aed2'));
  }
  fs.writeFileSync(`${out}/muehlenfluegel-nacht.svg`, wrap('muehlenfluegel-nacht', nachtFarben(outParts.join(''))));
}
// Lampion: leuchtend (Kerzenlicht von innen), kleine Höfe
fs.writeFileSync(`${out}/lampion-nacht.svg`, wrap('lampion-nacht', `<circle cx="0" cy="8.6" r="13" fill="${LIGHT.glow}" opacity="0.06"/><circle cx="0" cy="8.6" r="8.6" fill="${LIGHT.glow}" opacity="0.12"/><path d="M0 0 V4" fill="none" stroke="${INK}" stroke-width="1.4"/><path d="M-4.2 4 H4.2 L5.2 11 Q0 14.4 -5.2 11 Z" fill="${LIGHT.lamp}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-1.6 4.4 L-2.2 12.4 M1.6 4.4 L2.2 12.4" fill="none" stroke="${LIGHT.kb}" stroke-width="1" opacity="0.9"/><circle cx="0" cy="8.6" r="2" fill="${LIGHT.core}"/><path d="M-1.8 13.6 L-2.6 17 M1.8 13.6 L2.6 17" fill="none" stroke="${C.gelb}" stroke-width="1.2" stroke-linecap="round"/>`));
// Krähe (Index 2 moewe als Krähe): Flügelschlag-Kurve, kräftiger, mit heller Kante für Lesbarkeit
fs.writeFileSync(`${out}/kraehe.svg`, wrap('kraehe', `<path d="M-8 0Q-4 -6 0 0Q4 -6 8 0" fill="none" stroke="#c9cfec" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-8 0Q-4 -6 0 0Q4 -6 8 0" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>`));
// Fahne zerfetzt: Zackenkante, Fetzen fehlt
fs.writeFileSync(`${out}/fahne-zerfetzt.svg`, wrap('fahne-zerfetzt', `<path d="M0 0L16 1.4L11 3.6L15 5.4L10.5 7.2L12.5 10L0 10Z" fill="${C.red}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M0 4L9 4.8L0 6Z" fill="${C.gelb}"/>`));
// Rauch: dünner, kühles Grau
fs.writeFileSync(`${out}/rauch-faden-nacht.svg`, wrap('rauch-faden-nacht', `<circle cx="0" cy="0" r="3.4" fill="#8d95bd" stroke="${INK}" stroke-width="1.4"/><circle cx="2.6" cy="-6" r="4.2" fill="#8d95bd" stroke="${INK}" stroke-width="1.4"/><circle cx="-1" cy="-12.6" r="5" fill="#8d95bd" stroke="${INK}" stroke-width="1.4"/>`));
console.log('figuren ok');
