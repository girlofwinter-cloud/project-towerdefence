// Behebt die zwei Mängel der Runde-1-Skins (Rentiernase deckt Stoßzähne, Oger-Mütze lässt Ohrenspitzen heraus)
// und schreibt weihnacht-skins.svg, weihnacht.js und weihnacht-skins-vorschau-1.svg aus den Runde-1-Dateien.
import fs from 'node:fs';
import { PARTS as OLD } from './skins-old.mjs';
const D = new URL('..', import.meta.url).pathname;
const INK = '#2b1a10', R = '#d6483a', RL = '#ec7365', RD = '#a8362d', W = '#ffffff', WD = '#d9e4ee';
const o = (w = 2.5) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const santaHat = (w, h, droop, bu = 1) => {
  const tipX = droop, tipY = -h;
  return `<path d="M${-w} 1 C${-w - bu} ${-h * 0.45} ${-w * 0.35} ${-h * 0.95} ${tipX * 0.6} ${tipY} C${tipX * 0.9} ${tipY + 1} ${tipX + 5} ${tipY + 4} ${tipX + 6} ${tipY + 9} C${w * 0.6} ${-h * 0.55} ${w + bu} ${-h * 0.2} ${w} 1 Z" fill="${R}" ${o(2.5)}/>`
    + `<path d="M${w * 0.2} ${-h * 0.5} C${w * 0.55} ${-h * 0.45} ${w * 0.8} ${-h * 0.25} ${w - 2} -2 C${w * 0.5} -6 ${w * 0.15} -8 ${w * 0.1} -10 Z" fill="${RD}"/>`
    + `<rect x="${-w - 3}" y="-5" width="${2 * w + 6}" height="11" rx="5.5" fill="${W}" ${o(2.5)}/><path d="M${-w + 2} 3 Q0 6 ${w - 2} 3" fill="none" stroke="${WD}" stroke-width="2" stroke-linecap="round"/>`
    + `<circle cx="${tipX + 6}" cy="${tipY + 10}" r="4.6" fill="${W}" ${o(2.2)}/>`;
};
const NEW = { ...OLD };
const noseOld = OLD.tank[1], hatOld = OLD.boss[0];
const noseNew = { anchor: 'head', dx: 0, dy: 20, scale: 1, svg: `<circle cx="0" cy="0" r="4.4" fill="${R}" ${o(2.2)}/><circle cx="-1.4" cy="-1.6" r="1.4" fill="${RL}"/>` };
// Mütze: breiterer Saum und bauchige Kappe, damit sie beide Ohrspitzen verdeckt; etwas tiefer sitzend
const hatNew = { anchor: 'head', dx: 1, dy: 24, scale: 1, svg: santaHat(28, 36, 16, 9) };
fs.writeFileSync(new URL('./patch-info.json', import.meta.url), JSON.stringify({ noseNew, hatNew }));
const swapAttr = (s, oldP, newP, typ) => { // ersetzt SVG-Inhalt und data-dy
  let out = s.split(oldP.svg).join(newP.svg);
  return out;
};
for (const f of ['weihnacht-skins.svg', 'weihnacht.js', 'weihnacht-skins-vorschau.svg']) {
  let s = fs.readFileSync(D + f, 'utf8');
  s = swapAttr(s, noseOld, noseNew); s = swapAttr(s, hatOld, hatNew);
  if (f === 'weihnacht-skins.svg') {
    s = s.replace(/(<g id="skin-tank-head2?"[^>]*data-dy=")24(")/, '$120$2');
    s = s.replace(/(<g id="skin-boss-head"[^>]*data-dy=")21(")/, '$124$2');
  }
  if (f === 'weihnacht.js') {
    s = s.replace("{ anchor: 'head', dx: 0, dy: 24, scale: 1, svg: `<circle cx=\"0\" cy=\"0\" r=\"4.4\"", "{ anchor: 'head', dx: 0, dy: 20, scale: 1, svg: `<circle cx=\"0\" cy=\"0\" r=\"4.4\"");
    s = s.replace("{ anchor: 'head', dx: 1, dy: 21, scale: 1, svg: `<path d=\"M-28", "{ anchor: 'head', dx: 1, dy: 24, scale: 1, svg: `<path d=\"M-28");
  }
  fs.writeFileSync(D + (f === 'weihnacht-skins-vorschau.svg' ? 'weihnacht-skins-vorschau-1.svg' : f), s);
}
