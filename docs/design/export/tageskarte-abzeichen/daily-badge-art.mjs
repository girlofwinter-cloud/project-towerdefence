// B-366 (Entwurf): Serien-Abzeichen "Laterne mit wachsendem Licht". Bezugsbox 100 x 100, Band und Scheibe wie src/badge-art.js.
// tier 1 Funke (Bronze), 2 Flamme (Silber), 3 Leuchtfeuer (Gold), 4 Mondlicht-Laterne (Mondsilber).
// state: 'reached' | 'next' | 'locked'. size: Zielgroesse in px (steuert Linienstaerke und Detail).
export const DAILY_BADGE = {
  ink: '#2b1a10', ribbon: '#c4452f', cream: '#fff3d2', muted: '#e8d3a8',
  rim: [['#f0b47a', '#8a4f24'], ['#ffffff', '#8f9aa6'], ['#ffe27a', '#e08a1c'], ['#f4f8ff', '#7f93b8']], // badge-bronze/-silver, gold-light->gold-btn-b, badge-moon (neu)
  night: [['#4a2e1c', '#2b1a10'], ['#4a2e1c', '#2b1a10'], ['#523117', '#2b1a10'], ['#2f3d63', '#141c33']], // Innenscheibe: darkwood-nah, Mond: badge-moon-night (neu)
  flame: ['#ffb347', '#ff9a2a', '#ffd45a', '#cfe6ff'], core: ['#fff3c0', '#ffe27a', '#fff6a8', '#ffffff'],
  nextRing: '#ffd45a', lockedMetal: '#6f6050',
};
const D = DAILY_BADGE;
const RIBBON = 'M28 55 L18 98 L32 90 L42 100 L48 60 Z M72 55 L82 98 L68 90 L58 100 L52 60 Z';
const FLAME = 'M50 35 C55 42 58 47 56 51 C55 54 52 55 50 55 C48 55 45 54 44 51 C42 47 45 42 50 35 Z';
const SPARK = 'M11 1 L13 9 L21 11 L13 13 L11 21 L9 13 L1 11 L9 9 Z';
const MOON = 'M72 20 A8 8 0 1 0 77 33 A6.5 6.5 0 1 1 72 20 Z';
const FLAME_S = [0.38, 0.62, 0.85, 0.85];
const GLOW_R = [11, 17, 25, 27];
let uid = 0;

export function dailyBadgeSvg(size, tier, state = 'reached', label = '') {
  const t = Math.max(1, Math.min(4, tier)) - 1;
  const px = (v) => +(v * 100 / size).toFixed(2);
  const sm = size <= 44, big = size >= 100;
  const w = (v) => +(v * (sm ? 1.5 : 1)).toFixed(2); // Linien im Kleinen kraeftiger
  const id = `db${++uid}`;
  const reached = state === 'reached', next = state === 'next', locked = state === 'locked';
  const ink = `stroke="${D.ink}" stroke-linejoin="round" stroke-linecap="round"`;
  const [ra, rb] = D.rim[t], [na, nb] = D.night[t];
  const metal = reached ? `url(#${id}m)` : next ? '#9a8a76' : D.lockedMetal;
  let o = `<defs><radialGradient id="${id}r" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${ra}"/><stop offset="1" stop-color="${rb}"/></radialGradient>`
    + `<linearGradient id="${id}m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${ra}"/><stop offset="1" stop-color="${rb}"/></linearGradient>`
    + `<radialGradient id="${id}n" cx="50%" cy="55%" r="65%"><stop offset="0" stop-color="${na}"/><stop offset="1" stop-color="${nb}"/></radialGradient>`
    + `<radialGradient id="${id}g" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${D.flame[t]}" stop-opacity="0.75"/><stop offset="1" stop-color="${D.flame[t]}" stop-opacity="0"/></radialGradient>`
    + `<clipPath id="${id}c"><circle cx="50" cy="42" r="30"/></clipPath></defs>`;
  if (locked) {
    o += `<circle cx="50" cy="42" r="38" fill="${D.cream}" fill-opacity="0.05" stroke="${D.muted}" stroke-width="${px(3)}" stroke-dasharray="${px(6)} ${px(5)}"/>`;
    o += `<circle cx="50" cy="42" r="30" fill="${D.ink}" fill-opacity="0.28"/>`;
  } else {
    if (reached) o += `<path d="${RIBBON}" fill="${D.ribbon}" ${ink} stroke-width="${big ? 3 : 6}"/>`;
    if (next) o += `<circle class="dl-next" cx="50" cy="42" r="41" fill="none" stroke="${D.nextRing}" stroke-width="${px(2.5)}"/>`;
    o += `<circle cx="50" cy="42" r="38" fill="${reached ? `url(#${id}r)` : '#6e5a45'}" ${ink} stroke-width="${px(big ? 4 : sm ? 2 : 3)}"/>`;
    if (reached) o += `<path d="M24 30 A30 30 0 0 1 50 12" fill="none" stroke="#fff" stroke-opacity="0.45" stroke-width="${px(3)}" stroke-linecap="round"/>`;
    o += `<circle cx="50" cy="42" r="30" fill="url(#${id}n)" ${ink} stroke-width="${px(2)}"/>`;
  }
  if (!locked) { // Licht hinter der Laterne
    const gr = reached ? GLOW_R[t] : 8;
    o += `<g clip-path="url(#${id}c)">`;
    o += `<circle class="dl-glow" cx="50" cy="44" r="${gr + 6}" fill="url(#${id}g)" opacity="${reached ? 1 : 0.55}"/>`;
    if (reached && t >= 2 && !sm) { // Leuchtfeuer und Mondlicht: Strahlenkranz
      let rays = '';
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + 0.26, r1 = 21, r2 = t === 2 ? 31 : 28;
        rays += `M${(50 + r1 * Math.cos(a)).toFixed(1)} ${(44 + r1 * Math.sin(a)).toFixed(1)} L${(50 + r2 * Math.cos(a)).toFixed(1)} ${(44 + r2 * Math.sin(a)).toFixed(1)} `; }
      o += `<path d="${rays}" fill="none" stroke="${D.flame[t]}" stroke-opacity="0.7" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    o += '</g>';
  }
  if (reached && t === 3) { // Mond und Sterne
    o += `<path d="${MOON}" fill="#f4f8ff" ${ink} stroke-width="${w(1.4)}"/>`;
    if (!sm) o += `<path d="M31 25 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4 -3.6 -3.6 -1.4 3.6 -1.4z M70 56 l1 2.6 2.6 1 -2.6 1 -1 2.6 -1 -2.6 -2.6 -1 2.6 -1z" fill="#fff6a8"/>`;
  }
  // Laterne
  o += `<g transform="translate(50 42) scale(1.15) translate(-50 -42)">`;
  const sil = locked ? `fill="${D.ink}" fill-opacity="0.4" stroke="none"` : null;
  const handle = 'M43 27 Q43 17 50 17 Q57 17 57 27';
  const roof = 'M36 31 Q50 17 64 31 Z', body = 'M40 31 L60 31 L62 54 L38 54 Z', base = 'M36 54 L64 54 L61 62 L39 62 Z';
  if (locked) { // Silhouette: kraeftiger Henkel, Dach und Fuss voll, Glaskoerper als Rahmen mit Streben
    const sc = `stroke="${D.ink}" stroke-opacity="0.6" stroke-linejoin="round" stroke-linecap="round"`;
    o += `<path d="${handle}" fill="none" ${sc} stroke-width="${w(4.6)}"/><path d="${roof}" fill="${D.ink}" fill-opacity="0.6" ${sc} stroke-width="${w(1.5)}"/>`
      + `<path d="${body}" fill="${D.cream}" fill-opacity="0.14" ${sc} stroke-width="${w(2.8)}"/>`
      + (sm ? '' : `<path d="M45 31 L44 54 M55 31 L56 54" fill="none" ${sc} stroke-width="1.6"/>`)
      + `<path d="${base}" fill="${D.ink}" fill-opacity="0.6" ${sc} stroke-width="${w(1.5)}"/>`;
  } else {
    const glass = reached ? D.flame[t] : '#1d120a';
    o += `<path d="${handle}" fill="none" ${ink} stroke-width="${w(4.6)}"/><path d="${handle}" fill="none" stroke="${metal}" stroke-width="${w(2.2)}" stroke-linecap="round"/>`;
    o += `<path d="${body}" fill="${glass}" fill-opacity="${reached ? 0.5 : 0.85}" ${ink} stroke-width="${w(2.2)}"/>`;
    // Flamme
    const s = reached ? FLAME_S[t] : 0.3;
    const fl = `translate(50 54) scale(${s}) translate(-50 -54)`;
    o += `<g class="dl-flame"><path d="${FLAME}" transform="${fl}" fill="${D.flame[t]}" ${ink} stroke-width="${+(w(2.2) / s).toFixed(2)}"/>`
      + `<path d="${FLAME}" transform="translate(50 54) scale(${+(s * 0.5).toFixed(3)}) translate(-50 -54)" fill="${D.core[t]}"/></g>`;
    if (!sm) o += `<path d="M45 31 L44 54 M55 31 L56 54" stroke="${D.ink}" stroke-opacity="0.5" stroke-width="1.3" fill="none"/>`;
    o += `<path d="${roof}" fill="${metal}" ${ink} stroke-width="${w(2.2)}"/><path d="${base}" fill="${metal}" ${ink} stroke-width="${w(2.2)}"/>`;
    if (reached && t === 0 && !sm) o += `<g fill="${D.flame[0]}"><circle cx="33" cy="46" r="1.5"/><circle cx="68" cy="40" r="1.2"/><circle cx="61" cy="22" r="1.4"/></g>`; // Funken
  }
  o += `</g>`;
  if (reached && t === 3 && size >= 56) { // Glimmen (Mondsilber, ab Kartengroesse)
    [[15, 14], [87, 14], [10, 60], [91, 60]].forEach(([x, y], i) => {
      o += `<path class="dl-glim" style="animation-delay:${(i * 0.7).toFixed(1)}s" d="${SPARK}" transform="translate(${x - 11} ${y - 11})" fill="#f4f8ff" ${ink} stroke-width="${px(1.5)}"/>`; });
  }
  if (reached && t === 2 && size >= 56) { // Gold: Funken wie Albtraum-Gold
    [[15, 14], [87, 14]].forEach(([x, y], i) => {
      o += `<path class="dl-glim" style="animation-delay:${(i * 0.9).toFixed(1)}s" d="${SPARK}" transform="translate(${x - 11} ${y - 11})" fill="#fff6a8" ${ink} stroke-width="${px(1.5)}"/>`; });
  }
  const cls = `badge daily-badge t${t + 1} ${state}`;
  const a11y = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls}" width="${size}" height="${size}" viewBox="0 0 100 100" ${a11y}>${o}</svg>`;
}

// Tagessiegel: Wachssiegel mit Laterne. filled=false: leerer Abdruck (gestrichelt).
export function sealSvg(size, filled = true) {
  const id = `sl${++uid}`;
  let pts = '';
  for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2;
    const r = 38 + 2.6 * Math.sin(a * 11) + 1.6 * Math.sin(a * 5 + 1); pts += `${i ? 'L' : 'M'}${(50 + r * Math.cos(a)).toFixed(1)} ${(46 + r * Math.sin(a)).toFixed(1)} `; }
  pts += 'Z';
  const ink = `stroke="${D.ink}" stroke-linejoin="round"`;
  if (!filled) return `<svg xmlns="http://www.w3.org/2000/svg" class="seal empty" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><path d="${pts}" fill="${D.ink}" fill-opacity="0.08" stroke="#8a6a4a" stroke-width="3" stroke-dasharray="6 5" stroke-linejoin="round"/></svg>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="seal" width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#e8644a"/><stop offset="0.6" stop-color="#c4452f"/><stop offset="1" stop-color="#8a2a1a"/></radialGradient></defs>`
    + `<path d="${pts}" fill="url(#${id})" ${ink} stroke-width="3.5"/>`
    + `<circle cx="50" cy="46" r="28" fill="none" stroke="#8a2a1a" stroke-width="3"/><circle cx="50" cy="46" r="28" fill="none" stroke="#ff9a82" stroke-opacity="0.5" stroke-width="1.4" transform="translate(-1 -1)"/>`
    + `<g transform="translate(50 47) scale(0.55) translate(-50 -38)"><path d="M43 26 Q43 14 50 14 Q57 14 57 26" fill="none" stroke="#8a2a1a" stroke-width="5" stroke-linecap="round"/><path d="M36 31 Q50 17 64 31 Z M40 31 L60 31 L62 54 L38 54 Z M36 54 L64 54 L61 62 L39 62 Z" fill="#e8644a" stroke="#8a2a1a" stroke-width="3.4" stroke-linejoin="round"/><path d="${FLAME}" transform="translate(50 54) scale(.8) translate(-50 -54)" fill="#ffe27a"/></g>`
    + `<path d="M26 30 A28 28 0 0 1 48 20" fill="none" stroke="#fff" stroke-opacity="0.4" stroke-width="3" stroke-linecap="round"/></svg>`;
}
