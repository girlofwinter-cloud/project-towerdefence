// B-306: Weihnachts-Start-Promo, Variante A „Lichterband und Wandschild“ (Bauvorlagen Start-Weihnachts-Regal und -Kartenhinweis).
// Reine HTML-Bausteine ohne DOM, Datum und Fortschritt werden übergeben (in Node testbar). Nur Optik, nie Spielwerte.
// Sichtbar nur im Modus Normal und im Zeitfenster SKIN_WINDOWS.weihnacht; „freigeschaltet“ aus progress.skins.unlocked.
import { XMAS_PROMO, SKIN_WINDOWS } from './config.js';
import { inSkinWindow, unlockedSkins } from './skin-switch.js';
import { HAUBE, KERZE, KUGEL, MUETZE, GESCHENKE, SCHILD_VOR, SCHILD_NACH, SIEGEL, BAND_VOR, BAND_NACH, PILLE_VOR, PILLE_NACH, XMAS_DEFS } from './xmas-promo-art.js';

const T = XMAS_PROMO.text;
const num = (v) => Math.round(v * 10) / 10;
const px = (v) => `${num(v)}px`;

// Zustand der Aktion: null (nicht anzeigen) oder { unlocked, until }. Nach dem Fensterende verschwindet alles, auch der Haken.
export function xmasPromoState(progress, mode = 'normal', now = new Date()) {
  if (mode !== 'normal' || !inSkinWindow(XMAS_PROMO.skin, now)) return null;
  const [m, d] = SKIN_WINDOWS[XMAS_PROMO.skin].to.split('-').map(Number);
  return { unlocked: unlockedSkins(progress).includes(XMAS_PROMO.skin), until: `${d}. ${XMAS_PROMO.months[m - 1]}` };
}

// Verläufe der SVG-Teile (einmal im Dokument, nicht in einem display:none-Baum)
export const xmasDefsHtml = () => `<svg id="xmas-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${XMAS_DEFS}</defs></svg>`;

// Einzelne Birne der Lichterkette (Fassung am Draht bei y 0, Glas darunter); Schein nur als Gruppe .gl (pulsiert per CSS)
function bulbSvg(x, y, s, i) {
  const c = XMAS_PROMO.bulbColors[i % XMAS_PROMO.bulbColors.length];
  return `<g transform="translate(${num(x)} ${num(y)}) scale(${s})"><g class="gl p${i % 3}"><circle cy="9" r="13" fill="${c}" opacity=".14"/><circle cy="9" r="8.5" fill="${c}" opacity=".22"/></g>`
    + `<path d="M-2.6 0h5.2l1.2 4.4h-7.6z" fill="#5a3a22" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>`
    + `<circle cy="9" r="5.2" fill="${c}" stroke="#2b1a10" stroke-width="1.8"/><circle cx="-1.6" cy="7.2" r="1.4" fill="#fff" opacity=".85"/></g>`;
}
// Lichterkette A: Draht oben an der Wand, Anker alle `span` px (Durchhang je Feld), Birnen im Abstand `step`
export function xmasLampHtml(L) {
  const c = XMAS_PROMO.size[L.size].lamp;
  const h = Math.round(c.wire + c.sag * 2 + (9 + 6) * c.s + 4);
  let wire = '', bulbs = '', i = 0;
  for (let x0 = 0; x0 < L.w; x0 += c.span) {
    const x1 = x0 + c.span, n = Math.max(1, Math.round(c.span / c.step));
    wire += `M${x0} ${c.wire}Q${(x0 + x1) / 2} ${c.wire + 2 * c.sag} ${x1} ${c.wire}`;
    for (let k = 0; k < n; k++, i++) {
      const t = (k + 0.5) / n, x = x0 + t * c.span;
      if (x < L.w) bulbs += bulbSvg(x, c.wire + 4 * c.sag * t * (1 - t), c.s, i);
    }
  }
  return `<svg class="xmas-lamp" width="${L.w}" height="${h}" viewBox="0 0 ${L.w} ${h}" aria-hidden="true"><path d="${wire}" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linecap="round"/>${bulbs}</svg>`;
}

// SVG-Teil mit gegebenem Fuß/Ursprung-Offset (viewBox-Ursprung relativ zur Ecke) und Skala als absolut positionierter Kasten
function part(cls, svg, left, top, s, extra = '') {
  const vb = svg.match(/viewBox="(-?[\d.]+) (-?[\d.]+) ([\d.]+) ([\d.]+)"/);
  const w = +vb[3] * s, h = +vb[4] * s;
  return `<span class="${cls}" style="left:${px(left)};top:${px(top)};width:${px(w)};height:${px(h)}${extra}">${svg}</span>`;
}

// Deko im Regal: Hauben, Kerze (Lücke 1), Schneekugel (Lücke 2), Mützchen, Geschenke, Lichterkette; plus Promo unten bzw. Siegel
export function xmasShelfHtml(promo, L) {
  if (!promo) return '';
  const c = XMAS_PROMO.size[L.size];
  const foot = L.board.y + 4;
  let html = '';
  html += xmasLampHtml(L);
  for (const b of L.books) {
    const w = b.w - c.cap.trim;
    html += `<span class="xmas-cap" style="left:${px(b.x + c.cap.dx - 0.02 * w)};top:${px(b.y - c.cap.depth * 0.55)};width:${px(w * 1.04)};height:${px(c.cap.depth * 1.5)}">${HAUBE.replace('<svg ', '<svg preserveAspectRatio="none" ')}</span>`;
  }
  const gaps = L.books.slice(0, -1).map((b, i) => (b.x + b.w + L.books[i + 1].x) / 2);
  if (gaps[0] !== undefined) html += part('xmas-deco xmas-candle', KERZE, gaps[0] - 26 * c.candle, foot - 66 * c.candle, c.candle);
  if (gaps[1] !== undefined) html += part('xmas-deco xmas-globe', KUGEL, gaps[1] - 24 * c.globe, foot - 46 * c.globe, c.globe);
  const cx = L.w / 2;
  html += part('xmas-hat', MUETZE, cx + c.hat.dx - 28 * c.hat.s, c.hat.y - 42 * c.hat.s, c.hat.s, `;transform-origin:${px(28 * c.hat.s)} ${px(42 * c.hat.s)};transform:rotate(${c.hat.rot}deg)`);
  if (c.gift) html += part('xmas-deco xmas-gift', GESCHENKE, L.w - c.gift.right - 22 * c.gift.s, L.board.y + c.gift.foot - 58 * c.gift.s, c.gift.s);
  // Promo: D ab 1280 breit das Wandschild (Maße 490 x 110 mit Schnee, Körper 470 x 84 bei x 485), sonst (Handy) das Siegel
  const t = promo.unlocked ? T.signAfter : T.signBefore;
  const label = promo.unlocked ? T.signLabelAfter : T.signLabel;
  html += `<div class="xmas-sign" style="top:${px(L.h - 110)}" aria-hidden="false">${promo.unlocked ? SCHILD_NACH : SCHILD_VOR}`
    + `<span class="xs-title">${T.sign}</span><span class="xs-line">${t}</span>`
    + `<button type="button" class="xs-go" data-xmas-go aria-label="${label}">${promo.unlocked ? T.goAfter : T.goBefore}</button>`
    + `<span class="xs-until">${T.until(promo.until)}</span></div>`;
  const check = promo.unlocked ? '<svg class="xseal-ok" viewBox="-18 -18 36 36" aria-hidden="true"><circle r="16" fill="url(#xpOk)" stroke="#2b1a10" stroke-width="2.4"/><path d="M-8 0L-2 6L9 -7" fill="none" stroke="#fff3d2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '';
  html += `<button type="button" class="xmas-seal${promo.unlocked ? ' done' : ''}" style="left:calc(50% + ${c.sealDx - 34}px)" data-xmas-go aria-label="${promo.unlocked ? T.sealLabelAfter : T.sealLabel}">${SIEGEL}${check}`
    + `<span class="xseal-band">${promo.unlocked ? T.sealAfter : T.sealBefore}</span></button>`;
  return html;
}

// Medaille mit rotem Stern am Lesezeichen Weihnachtsdorf (links oben)
export const XMAS_MEDAL_SVG = '<svg class="bm-xmas-medal" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="14.5" fill="url(#xpGold)" stroke="#2b1a10" stroke-width="3"/>'
  + '<circle cx="17" cy="17" r="10" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.6"/>'
  + '<path d="M17 9.2l2.2 5 5.4.5-4.1 3.6 1.2 5.3L17 20.8l-4.7 2.8 1.2-5.3-4.1-3.6 5.4-.5z" fill="#c4452f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/></svg>';

// Pille hinter dem Namen in der Zeile der Karte (nur für Karte xmas); lang/kurz je Handy-Stufe per CSS
export function xmasPillHtml(promo) {
  if (!promo) return '';
  const done = promo.unlocked;
  return `<span class="xmas-pill${done ? ' done' : ''}" aria-hidden="true">${(done ? PILLE_NACH : PILLE_VOR).replace('<svg ', '<svg preserveAspectRatio="none" ')}<span class="xp-text"><span class="long">${done ? T.pillAfter : T.pillBefore}</span><span class="short">${done ? T.pillShortAfter : T.pillBefore}</span></span></span>`;
}
// Band am Vorschaubild im offenen Buch (Karte xmas); aria-label der Zeile sagt den Zustand zusätzlich
export function xmasRibbonHtml(promo) {
  if (!promo) return '';
  const done = promo.unlocked;
  return `<div class="xmas-ribbon${done ? ' done' : ''}">${done ? BAND_NACH : BAND_VOR}<span class="xr-text"><span class="long">${done ? T.bandAfter : T.bandBefore}</span><span class="short">${done ? T.bandAfterShort : T.bandBeforeShort}</span></span></div>`;
}
export const xmasRowLabel = (promo) => (promo ? (promo.unlocked ? ', Weihnachts-Skin freigeschaltet' : ', Event: Sieg schaltet den Weihnachts-Skin frei') : '');
