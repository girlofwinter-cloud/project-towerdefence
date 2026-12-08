// zweiter Schritt: Oger-Mütze etwas kleiner und höher (Brauen frei), Ohrspitzen bleiben verdeckt
import fs from 'node:fs';
const D = new URL('..', import.meta.url).pathname;
const { hatNew: prev } = JSON.parse(fs.readFileSync(new URL('./patch-info.json', import.meta.url)));
const INK = '#2b1a10', R = '#d6483a', RD = '#a8362d', W = '#ffffff', WD = '#d9e4ee';
const o = (w = 2.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const santaHat = (w, h, droop, bu = 1) => { const tipX = droop, tipY = -h;
  return `<path d="M${-w} 1 C${-w - bu} ${-h * 0.45} ${-w * 0.35} ${-h * 0.95} ${tipX * 0.6} ${tipY} C${tipX * 0.9} ${tipY + 1} ${tipX + 5} ${tipY + 4} ${tipX + 6} ${tipY + 9} C${w * 0.6} ${-h * 0.55} ${w + bu} ${-h * 0.2} ${w} 1 Z" fill="${R}" ${o(2.5)}/>`
    + `<path d="M${w * 0.2} ${-h * 0.5} C${w * 0.55} ${-h * 0.45} ${w * 0.8} ${-h * 0.25} ${w - 2} -2 C${w * 0.5} -6 ${w * 0.15} -8 ${w * 0.1} -10 Z" fill="${RD}"/>`
    + `<rect x="${-w - 3}" y="-5" width="${2 * w + 6}" height="11" rx="5.5" fill="${W}" ${o(2.5)}/><path d="M${-w + 2} 3 Q0 6 ${w - 2} 3" fill="none" stroke="${WD}" stroke-width="2" stroke-linecap="round"/>`
    + `<circle cx="${tipX + 6}" cy="${tipY + 10}" r="4.6" fill="${W}" ${o(2.2)}/>`; };
const hat2 = { anchor: 'head', dx: 1, dy: 17, scale: 1, svg: santaHat(25, 32, 14, 8) };
for (const f of ['weihnacht-skins.svg', 'weihnacht.js', 'weihnacht-skins-vorschau-1.svg']) {
  let s = fs.readFileSync(D + f, 'utf8').split(prev.svg).join(hat2.svg);
  s = s.replace('data-dx="1" data-dy="24"', 'data-dx="1" data-dy="17"').replace("anchor: 'head', dx: 1, dy: 24,", "anchor: 'head', dx: 1, dy: 17,");
  fs.writeFileSync(D + f, s);
}
fs.writeFileSync(new URL('./patch-info.json', import.meta.url), JSON.stringify({ hatNew: hat2 }));
