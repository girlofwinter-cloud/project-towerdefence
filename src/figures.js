// Stil 1 (G6, G7): Formen der Türme und Gegner, SVG unverändert aus docs/design/stil1-entwurf.dc.html.
// Türme Z.105–109, Gegner Z.110–113. <g data-part="turn"> markiert drehende Teile (Kanonenrohr, Gewehr).
// Gegnertypen ohne eigenen Entwurf entstehen aus dem Goblin (Plan G7). Nur Daten, keine Spiel-Logik.
import { parseFigure, boxOf } from './svg-figure.js';
import { NM_ENEMY_STYLE, NM_ENEMY_FX, TOWER_TYPES, FIGURE_STYLE } from './config.js';
import { skinSvg, skinKey } from './skins.js';
import { TOWER_SVG3_B } from './figures-branch.js';
import { AKT3_SVG, AKT3_FRAMES, AKT3_HEADS } from './figures-akt3.js';

const K = '#2b1a10'; // Kontur

// ---------- Türme ----------
// w, h: SVG-Box; pivot: Drehpunkt des drehenden Teils; muzzle: Mündung im ungedrehten Teil;
// trim: Goldbänder ab Stufe 2 (Stufe 3: beide); l2: Zusatz ab Stufe 2 (über dem Rest)
const TOWER_SVG = {
  arrow: {
    w: 68, h: 90, trim: ['M13 44 H55', 'M15 76 H53'],
    svg: `<ellipse cx="38" cy="84" rx="28" ry="7" fill="rgba(30,20,50,.35)"/><path d="M12 84 L17 46 H51 L56 84 Z" fill="url(#s1-stone)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M16 56 H52 M14 68 H54" stroke="#6b5a48" stroke-width="2"/><path d="M26 84 V68 a8 9 0 0 1 16 0 V84" fill="#4b3526" stroke="#2b1a10" stroke-width="2.5"/><rect x="10" y="38" width="48" height="12" rx="3" fill="url(#s1-wood)" stroke="#2b1a10" stroke-width="3"/><path d="M14 38 V26 H22 V30 H29 V26 H39 V30 H46 V26 H54 V38" fill="#a9703d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="34" cy="24" r="6" fill="#f2c9a0" stroke="#2b1a10" stroke-width="2.5"/><path d="M27 22 L34 8 L41 22 Z" fill="#3c9c52" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M45 20 V4 L58 9 L45 14" fill="#d6483a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 50 L23 82" stroke="#fff3d2" stroke-width="3" opacity=".5" stroke-linecap="round"/>`
    // B-257: Giftköcher rechts am Körper, Giftfläschchen links an der Zinne (docs/design/elemente/Tuerme-Koenigsjaeger.md)
    + `<path d="M56.8 52.4 L55.6 47.2 M59.2 52.4 L59.2 46.4 M61.6 52.4 L62.8 47.2" stroke-width="2" stroke="#2b1a10" stroke-linecap="round"/><path d="M56.8 52.4 L55.6 47.2 M59.2 52.4 L59.2 46.4 M61.6 52.4 L62.8 47.2" stroke="#e8c185" stroke-width="1" stroke-linecap="round"/><path d="M54 48.8 L55.6 46 L57.2 48.8 Z M57.6 48 L59.2 45.2 L60.8 48 Z M61.2 48.8 L62.8 46 L64.4 48.8 Z" fill="#a6e22e" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round"/><path d="M54.8 52 L63.6 52 L62.4 67.2 L56 67.2 Z" fill="#8a5326" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M55.2 55.6 L63.2 55.6 M55.6 62.8 L62.8 62.8" stroke="#c88a4c" stroke-width="1"/><path d="M57.6 58 Q59.2 60.4 60.8 58" fill="none" stroke="#a6e22e" stroke-width="1" stroke-linecap="round"/><path d="M10.3 48 L10.3 50.7" stroke="#2b1a10" stroke-width="0.9"/><rect x="8.5" y="50.25" width="3.6" height="2.7" rx="0.9" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.13"/><path d="M8.95 52.95 L8.95 54.75 A4.95 4.95 0 1 0 11.65 54.75 L11.65 52.95 Z" fill="#e8fbff" stroke="#2b1a10" stroke-width="1.35" stroke-linejoin="round"/><path d="M6.03 57.9 A4.5 4.5 0 0 0 14.58 57.9 Z" fill="#a6e22e"/><path d="M6.03 57.9 L14.58 57.9" stroke="#a6e22e" stroke-width="0.45"/><circle cx="8.5" cy="59.7" r="0.81" fill="#fff3d2"/><circle cx="11.65" cy="60.6" r="0.59" fill="#fff3d2" opacity=".8"/><path d="M7.6 55.65 Q7.15 57 7.6 57.9" stroke="#fff" stroke-width="0.9" fill="none" stroke-linecap="round"/>`,
    l2: `<path d="M19.04 54 L19.04 56.16" stroke="#2b1a10" stroke-width="0.72"/><rect x="17.6" y="55.8" width="2.88" height="2.16" rx="0.72" fill="#c88a4c" stroke="#2b1a10" stroke-width="0.9"/><path d="M17.96 57.96 L17.96 59.4 A3.96 3.96 0 1 0 20.12 59.4 L20.12 57.96 Z" fill="#e8fbff" stroke="#2b1a10" stroke-width="1.08" stroke-linejoin="round"/><path d="M15.62 61.92 A3.6 3.6 0 0 0 22.46 61.92 Z" fill="#a6e22e"/><path d="M15.62 61.92 L22.46 61.92" stroke="#a6e22e" stroke-width="0.36"/><circle cx="17.6" cy="63.36" r="0.65" fill="#fff3d2"/><circle cx="20.12" cy="64.08" r="0.47" fill="#fff3d2" opacity=".8"/><path d="M16.88 60.12 Q16.52 61.2 16.88 61.92" stroke="#fff" stroke-width="0.72" fill="none" stroke-linecap="round"/>`, // Stufe 2: zweites Fläschchen
  },
  cannon: {
    w: 72, h: 84, pivot: [36, 40], muzzle: [36, 2], flash: [14, 6, 6, 0.4, '#ffe266', 2.5], trim: ['M12 70 H60', 'M10 75 H62'],
    svg: `<ellipse cx="38" cy="78" rx="30" ry="7" fill="rgba(30,20,50,.35)"/><path d="M8 78 Q6 54 22 46 H50 Q66 54 64 78 Z" fill="url(#s1-stone)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M12 62 H60" stroke="#6b5a48" stroke-width="2"/><g data-part="turn"><rect x="27" y="6" width="18" height="46" rx="7" fill="#5d4a66" stroke="#2b1a10" stroke-width="3"/><rect x="24" y="2" width="24" height="11" rx="4" fill="#3a2d44" stroke="#2b1a10" stroke-width="3"/><path d="M32 14 V48" stroke="#a48fb8" stroke-width="3" stroke-linecap="round" opacity=".8"/><rect x="26" y="30" width="20" height="5" fill="#d79a2b" stroke="#2b1a10" stroke-width="2"/></g><circle cx="36" cy="50" r="13" fill="url(#s1-wood)" stroke="#2b1a10" stroke-width="3"/><circle cx="36" cy="50" r="4" fill="#3a2d44" stroke="#2b1a10" stroke-width="2"/><circle cx="14" cy="50" r="7" fill="#f2c9a0" stroke="#2b1a10" stroke-width="2.5"/><path d="M7 48 Q14 38 21 48 Z" fill="#c4452f" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>`,
  },
  frost: {
    w: 72, h: 92, glow: [36, 40], trim: ['M14 80 H58', 'M12 84 H60'],
    svg: `<circle cx="36" cy="40" r="34" fill="url(#s1-iceglow)" opacity=".7"/><ellipse cx="38" cy="86" rx="28" ry="6.5" fill="rgba(30,20,50,.35)"/><path d="M10 86 L16 62 H56 L62 86 Z" fill="url(#s1-stone)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M12 66 Q22 56 36 62 Q50 56 60 66 L58 72 Q36 66 14 72 Z" fill="#f4fcff" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 62 L10 30 L24 44 Z" fill="url(#s1-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M54 62 L62 34 L48 46 Z" fill="url(#s1-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M36 64 L22 36 L36 2 L50 36 Z" fill="url(#s1-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M36 6 L30 34 L36 58" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>`,
  },
  sniper: {
    w: 76, h: 104, pivot: [30, 22], muzzle: [74, 25], flash: [11, 4, 5, 0.2, '#fff6a8', 2], trim: ['M14 40 H58', 'M18 90 H54'],
    svg: `<ellipse cx="36" cy="98" rx="24" ry="6" fill="rgba(30,20,50,.35)"/><path d="M16 98 L21 42 H51 L56 98 Z" fill="url(#s1-stone)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M19 60 H53 M17 78 H55" stroke="#6b5a48" stroke-width="2"/><rect x="29" y="68" width="14" height="10" rx="2" fill="#3a2a1e" stroke="#2b1a10" stroke-width="2"/><rect x="12" y="34" width="48" height="12" rx="3" fill="url(#s1-wood)" stroke="#2b1a10" stroke-width="3"/><path d="M18 34 V20 H54 V34" fill="#a9703d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="22" r="6" fill="#f2c9a0" stroke="#2b1a10" stroke-width="2.5"/><path d="M22 20 Q30 8 38 20 Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><g data-part="turn"><rect x="34" y="22" width="40" height="6" rx="3" fill="#3a2d44" stroke="#2b1a10" stroke-width="2.5"/><circle cx="48" cy="19" r="4" fill="#9fd8f5" stroke="#2b1a10" stroke-width="2.5"/></g><path d="M22 46 L25 94" stroke="#fff3d2" stroke-width="3" opacity=".5" stroke-linecap="round"/>`,
  },
  lightning: {
    w: 72, h: 96, glow: [36, 16], trim: ['M14 84 H58', 'M12 88 H60'],
    svg: `<circle cx="36" cy="16" r="26" fill="url(#s1-glow)"/><ellipse cx="38" cy="90" rx="28" ry="6.5" fill="rgba(30,20,50,.35)"/><path d="M10 90 L16 66 H56 L62 90 Z" fill="url(#s1-stone)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><rect x="24" y="30" width="24" height="40" rx="6" fill="#c9794a" stroke="#2b1a10" stroke-width="3"/><path d="M24 40 H48 M24 50 H48 M24 60 H48" stroke="#7a3f1e" stroke-width="3"/><path d="M28 34 V66" stroke="#f3b78a" stroke-width="3" stroke-linecap="round"/><rect x="30" y="24" width="12" height="9" fill="#5d4a66" stroke="#2b1a10" stroke-width="2.5"/><circle cx="36" cy="16" r="11" fill="url(#s1-orb)" stroke="#2b1a10" stroke-width="3"/><path d="M10 14 L20 16 L14 22 M62 12 L52 16 L58 22" stroke="#fff6a8" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
  },
};

// B-173/B-174: Stufe 3 als eigenes Gebäude (Bauvorlagen docs/design/elemente/Tuerme-*.md), Box 80 x 140.
// <g data-part="..."> außer "turn" sind Teile mit Ruhe-Animation (FIGURE_STYLE.idle), trim: [] = keine Goldbänder.
const TOWER_SVG3 = {
  arrow: {
    w: 80, h: 140, trim: [],
    // B-257: Königsjäger (Bauvorlage Tuerme-Koenigsjaeger.md, Prototyp mit translate(-10 44) scale(0.6) umgerechnet)
    svg: `<ellipse cx="38" cy="134.6" rx="32.4" ry="4.8" fill="rgba(20,30,40,.4)"/><g data-part="banners"><path d="M11.6 76.4 L11.6 35.6" stroke="#2b1a10" stroke-width="3.6" stroke-linecap="round"/><path d="M11.6 76.4 L11.6 36.8" stroke="#b9851d" stroke-width="1.5"/><circle cx="11.6" cy="34.4" r="3" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.5"/><path d="M12.8 39.2 L32 39.2 Q29.6 45.2 32 51.2 Q29.6 57.2 32 63.2 L22.4 59.6 L12.8 63.2 Z" fill="#5fae48" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.1"/><path d="M14.6 41 L29 41 Q27.2 45.2 29 50.6 Q27.2 56 29 60.8 L22.4 57.8 L14.6 60.8 Z" fill="none" stroke="#f2c14e" stroke-width="1.2"/><path d="M14 40.4 L14 62" stroke="#3a8a3c" stroke-width="1.8"/><path d="M17 54.8 L26 45.8" stroke="#2b1a10" stroke-width="2.7" stroke-linecap="round"/><path d="M17 54.8 L26 45.8" stroke="#ffe27a" stroke-width="1.2" stroke-linecap="round"/><path d="M23 45.2 L27.8 44 L26.6 48.8 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.08" stroke-linejoin="round"/><path d="M15.8 53.6 L16.4 57.2 L18.8 56.6 M17.6 51.8 L18.2 55.4" fill="none" stroke="#ffe27a" stroke-width="0.96" stroke-linecap="round"/></g><path d="M14 134 L18.8 95.6 L57.2 95.6 L62 134 Z" fill="#e2d9c8" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.4"/><path d="M20 96.8 L16.4 132.8 L23.6 132.8 L26 96.8 Z" fill="#fbf7ef"/><path d="M50 96.8 L52.4 132.8 L59.6 132.8 L56 96.8 Z" fill="#b8ab95" opacity=".7"/><path d="M16.4 107.6 L59.6 107.6 M15.8 120.8 L60.2 120.8 M29.6 96.8 L29.6 107.6 M46.4 96.8 L46.4 107.6 M24.8 107.6 L24.8 120.8 M38 107.6 L38 113.6 M51.2 107.6 L51.2 120.8 M32 120.8 L32 134 M45.2 120.8 L45.2 134" stroke="#b8ab95" stroke-width="1.08"/><path d="M17.6 132.8 L21.8 96.8 M58.4 132.8 L54.2 96.8" stroke="#f2c14e" stroke-width="1.5" stroke-linecap="round"/><path d="M14 134 L18.8 95.6 L57.2 95.6 L62 134 Z" fill="none" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.4"/><path d="M17 102.8 L59 102.8 L59.6 107.6 L16.4 107.6 Z" fill="#f2c14e" stroke="#2b1a10" stroke-linejoin="round" stroke-width="1.8"/><circle cx="21.2" cy="105.2" r="1.2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="0.6"/><circle cx="29.6" cy="105.2" r="1.2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="0.6"/><circle cx="38" cy="105.2" r="1.2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="0.6"/><circle cx="46.4" cy="105.2" r="1.2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="0.6"/><circle cx="54.8" cy="105.2" r="1.2" fill="#e3d2b0" stroke="#2b1a10" stroke-width="0.6"/><path d="M32 134 L32 123.2 Q38 116 44 123.2 L44 134 Z" fill="#8a5326" stroke="#2b1a10" stroke-linejoin="round" stroke-width="1.8"/><path d="M30.8 134 L30.8 122.6 Q38 113.6 45.2 122.6 L45.2 134" fill="none" stroke="#f2c14e" stroke-width="1.5"/><path d="M38 118.4 L38 134 M33.2 126.8 L36.2 126.8 M39.8 126.8 L42.8 126.8" stroke="#2b1a10" stroke-width="1.2"/><path d="M33.2 110 L42.8 110 L42.8 114.2 Q42.8 118.4 38 120.2 Q33.2 118.4 33.2 114.2 Z" fill="#f2c14e" stroke="#2b1a10" stroke-linejoin="round" stroke-width="1.5"/><path d="M35.6 117.8 L40.4 111.8 M38.6 111.2 L41 111.2 L41 113.6" fill="none" stroke="#2b1a10" stroke-width="1.08" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12.8" cy="118.4" r="9" fill="#a6e22e" opacity=".35"/><path d="M4.4 123.8 L23.6 123.8" stroke="#2b1a10" stroke-width="4.2" stroke-linecap="round"/><path d="M4.4 123.8 L23.6 123.8" stroke="#c88a4c" stroke-width="2.1" stroke-linecap="round"/><path d="M6.8 125 Q8 129.2 11.6 128 M21.2 125 Q20 129.2 16.4 128" fill="none" stroke="#2b1a10" stroke-width="1.5"/><rect x="7.1" y="111.8" width="3" height="2.4" rx="0.9" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/><circle cx="8.6" cy="118.4" r="4.2" fill="#e8fbff" stroke="#2b1a10" stroke-width="1.2"/><rect x="13.1" y="110.6" width="3" height="2.4" rx="0.9" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/><circle cx="14.6" cy="117.2" r="4.8" fill="#e8fbff" stroke="#2b1a10" stroke-width="1.2"/><rect x="19.1" y="111.8" width="3" height="2.4" rx="0.9" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/><circle cx="20.6" cy="118.4" r="4.2" fill="#e8fbff" stroke="#2b1a10" stroke-width="1.2"/><path d="M4.7 119 A3.9 3.9 0 0 0 12.5 119 Z M10.1 117.8 A4.5 4.5 0 0 0 19.1 117.8 Z M16.7 119 A3.9 3.9 0 0 0 24.5 119 Z" fill="#a6e22e"/><circle cx="13.1" cy="115.4" r="1.08" fill="#fff"/><circle cx="28.4" cy="71.6" r="7.5" fill="#f2c9a0" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.1"/><path d="M24.2 69.8 L27.2 71 M32.6 69.8 L29.6 71" stroke="#2b1a10" stroke-width="1.44" stroke-linecap="round"/><circle cx="26" cy="72.5" r="1.08" fill="#2b1a10"/><circle cx="30.8" cy="72.5" r="1.08" fill="#2b1a10"/><path d="M26 75.8 Q28.4 77.3 30.8 75.8" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linecap="round"/><path d="M33.2 64.4 Q41.6 47.6 54.8 40.4 Q52.4 52.4 36.8 66.8 Z" fill="#c4452f" stroke="#2b1a10" stroke-linejoin="round" stroke-width="1.68"/><path d="M35 65.6 Q44 52.4 53.6 41.6" fill="none" stroke="#ffe27a" stroke-width="1.2"/><path d="M40.4 58.4 L45.2 59.6 M44 53.6 L48.8 54.8" stroke="#2b1a10" stroke-width="0.84"/><path d="M20 69.2 Q20 60.8 28.4 60.8 Q38 60.8 39.2 68 L44 69.2 Q36.8 71.6 20 69.2 Z" fill="#5fae48" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.1"/><path d="M21.2 68 Q29.6 69.8 39.2 68" fill="none" stroke="#f2c14e" stroke-width="1.32"/><circle cx="35.6" cy="66.2" r="1.56" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.78"/><path d="M46.76 80.69 L50.54 85.93 M56.07 78.37 L55.2 84.77" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/><path d="M40.51 72.98 L66.12 66.59 Q67.87 66.15 68.3 67.9 L69.03 70.81 Q69.46 72.56 67.72 72.99 L42.1 79.38 Q40.36 79.82 39.92 78.07 L39.19 75.16 Q38.76 73.41 40.51 72.98 Z" fill="#c88a4c" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.1"/><path d="M43.42 72.25 L45.01 78.65 M50.4 70.51 L52 76.91 M57.39 68.77 L58.99 75.17" stroke="#f2c14e" stroke-width="1.5"/><path d="M61.91 57.13 Q73.25 67.9 68.29 82.74" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M61.91 57.13 Q73.25 67.9 68.29 82.74" fill="none" stroke="#a9703d" stroke-width="3" stroke-linecap="round"/><circle cx="61.91" cy="57.13" r="2.7" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/><circle cx="68.29" cy="82.74" r="2.7" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/><circle cx="69.18" cy="68.92" r="1.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.78"/><path d="M62.2 58.29 L55.79 72.26 L68 81.58" fill="none" stroke="#fff3d2" stroke-width="0.96"/><rect x="8" y="82.4" width="60" height="12" rx="2.4" fill="#fbf7ef" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.4"/><path d="M10.4 84.2 L65.6 84.2" stroke="#f2c14e" stroke-width="1.8"/><path d="M10.4 92 L65.6 92" stroke="#b8ab95" stroke-width="1.2"/><path d="M8 82.4 L8 74 L16.4 74 L16.4 82.4 M59.6 82.4 L59.6 74 L68 74 L68 82.4" fill="#e2d9c8" stroke="#2b1a10" stroke-linejoin="round" stroke-width="2.1"/><path d="M8 74 L16.4 74 M59.6 74 L68 74" stroke="#f2c14e" stroke-width="2.4"/><path d="M8 72.5 L16.4 72.5 M59.6 72.5 L68 72.5" fill="none" stroke="#2b1a10" stroke-width="0.6"/><path d="M14 94.4 Q14 99.8 18.8 99.8 Q17.6 96.8 20 94.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.32"/><path d="M27.2 94.4 Q27.2 99.8 32 99.8 Q30.8 96.8 33.2 94.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.32"/><path d="M42.8 94.4 Q42.8 99.8 47.6 99.8 Q46.4 96.8 48.8 94.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.32"/><path d="M56 94.4 Q56 99.8 60.8 99.8 Q59.6 96.8 62 94.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.32"/><circle cx="23.6" cy="88.4" r="1.8" fill="#5fae48" stroke="#2b1a10" stroke-width="0.9"/><circle cx="38" cy="88.4" r="1.8" fill="#5fae48" stroke="#2b1a10" stroke-width="0.9"/><circle cx="52.4" cy="88.4" r="1.8" fill="#5fae48" stroke="#2b1a10" stroke-width="0.9"/><rect x="47.6" y="73.4" width="12" height="9" rx="4.2" fill="#e8c185" stroke="#2b1a10" stroke-linejoin="round" stroke-width="1.8"/><path d="M50 74 L52.4 81.8 M53.6 74 L56 81.8 M50 81.8 L52.4 74 M53.6 81.8 L56 74" stroke="#8a5326" stroke-width="0.9"/><ellipse cx="47.6" cy="77.9" rx="2.1" ry="4.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/><ellipse cx="59.6" cy="77.9" rx="2.1" ry="4.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/><path d="M53.6 73.4 L53.6 82.4" stroke="#5fae48" stroke-width="1.8"/>`,
  },
  cannon: {
    w: 80, h: 140, pivot: [40,80], muzzle: [40,26], trim: [],
    svg: `<ellipse cx="40" cy="130" rx="38" ry="9" fill="#ff7a1f" opacity=".35"/><ellipse cx="40" cy="134" rx="34" ry="7" fill="rgba(30,20,50,.35)"/><path d="M4 134 L8 104 H72 L76 134 Z" fill="url(#s3-basalt)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M14 104 L18 82 H62 L66 104 Z" fill="url(#s3-basalt)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M12 130 L20 120 L16 112 M68 130 L60 120 L66 110 M22 100 L28 92 M58 100 L52 90" fill="none" stroke="#ff7a1f" stroke-width="5" opacity=".55" stroke-linecap="round"/><path d="M12 130 L20 120 L16 112 M68 130 L60 120 L66 110 M22 100 L28 92 M58 100 L52 90" fill="none" stroke="#ffc23a" stroke-width="2" stroke-linecap="round"/><path d="M29 134 V121 a11 11 0 0 1 22 0 V134" fill="url(#s3-lava)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M34 134 V125 M40 134 V122 M46 134 V125" stroke="#2b1a10" stroke-width="2"/><rect x="5" y="80" width="11" height="24" fill="url(#s3-basalt)" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><rect x="64" y="80" width="11" height="24" fill="url(#s3-basalt)" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="10.5" cy="80" rx="5.5" ry="2" fill="#ffc23a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><ellipse cx="69.5" cy="80" rx="5.5" ry="2" fill="#ffc23a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><g data-part="smoke"><circle cx="10" cy="71" r="5" fill="#8a7560" opacity=".75" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7" cy="62" r="4" fill="#8a7560" opacity=".6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><circle cx="70" cy="71" r="5" fill="#8a7560" opacity=".75" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><circle cx="73" cy="62" r="4" fill="#8a7560" opacity=".6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/></g><g data-part="turn"><path d="M24 80 L27 34 H53 L56 80 Z" fill="#3a2d44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><rect x="22" y="26" width="36" height="13" rx="5" fill="#5d4a66" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><ellipse cx="40" cy="29" rx="13" ry="3.5" fill="#ffc23a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M26 52 H54 M25 66 H55" stroke="#b9851d" stroke-width="3"/><path d="M31 41 V76" stroke="#a48fb8" stroke-width="3" opacity=".6" stroke-linecap="round"/></g><circle cx="40" cy="80" r="11" fill="url(#s3-basalt)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="80" r="4" fill="#ffc23a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><circle cx="20" cy="114" r="2.2" fill="#b9851d" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/><circle cx="60" cy="114" r="2.2" fill="#b9851d" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/><circle cx="26" cy="94" r="2.2" fill="#b9851d" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/><circle cx="54" cy="94" r="2.2" fill="#b9851d" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>`,
  },
  frost: {
    w: 80, h: 140, glow: [40,40], trim: [],
    svg: `<circle cx="40" cy="40" r="40" fill="url(#s1-iceglow)" opacity=".7"/><ellipse cx="40" cy="134" rx="34" ry="7" fill="rgba(30,20,50,.35)"/><ellipse cx="40" cy="130" rx="38" ry="9" fill="#e8fbff" stroke="#3b8fcb" stroke-width="2"/><path d="M10 129 L18 132 M62 132 L71 128 M28 134 L34 131" stroke="#3b8fcb" stroke-width="1.5" stroke-linecap="round"/><path d="M8 130 L11 72 L17 56 L23 72 L26 130 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M72 130 L69 72 L63 56 L57 72 L54 130 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M14 64 L12 124 M66 64 L68 124" stroke="#ffffff" stroke-width="2" opacity=".7" stroke-linecap="round"/><path d="M20 130 L22 96 L27 86 L31 96 L32 130 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M60 130 L58 96 L53 86 L49 96 L48 130 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M24 130 L26 90 L40 78 L54 90 L56 130 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M31 92 L40 22 L49 92 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M40 26 L37 88" stroke="#ffffff" stroke-width="2.5" opacity=".85" stroke-linecap="round"/><path d="M34 130 V118 a6 7 0 0 1 12 0 V130" fill="#1f5d96" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 98 V110 M35 101 L45 107 M45 101 L35 107" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/><g data-part="crystal"><path d="M40 0 L47 9 L40 18 L33 9 Z" fill="url(#s3-ice)" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M40 2 L38 9 L40 16" stroke="#ffffff" stroke-width="1.5" fill="none"/></g>`,
  },
  sniper: {
    w: 80, h: 140, pivot: [40,30], muzzle: [79,30], trim: [],
    svg: `<ellipse cx="40" cy="134" rx="26" ry="6" fill="rgba(30,20,50,.35)"/><path d="M22 134 L26 56 H54 L58 134 Z" fill="url(#s3-brick)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M24 120 H56 M25 106 H55 M25 92 H55 M26 78 H54 M26 66 H54 M34 120 V106 M46 106 V92 M36 92 V78 M44 78 V66 M32 134 V120 M48 134 V120" stroke="#5a2016" stroke-width="1.5"/><rect x="36" y="94" width="8" height="12" rx="4" fill="#ffe27a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M34 134 V125 a6 6 0 0 1 12 0 V134" fill="#3a2414" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M18 46 V38 M28 46 V38 M52 46 V38 M62 46 V38 M16 38 H64" stroke="#3a2414" stroke-width="3" stroke-linecap="round"/><path d="M16 38 L6 34 L16 30 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M64 38 L74 34 L64 30 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="46" width="52" height="10" rx="2" fill="url(#s3-darkwood)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><g data-part="glow"><circle cx="40" cy="30" r="20" fill="#ff4f6e" opacity=".25"/></g><g data-part="turn"><rect x="50" y="26" width="29" height="8" rx="3" fill="url(#s3-brass)" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="40" cy="30" r="14" fill="url(#s3-brass)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="40" cy="30" r="8.5" fill="#ff4f6e" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="37" cy="27" r="2.5" fill="#ffffff"/></g><path d="M28 18 L40 8 L52 18 Z" fill="url(#s3-darkwood)" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 8 Q40 0 44 6 L48 6 L44 9 Q40 11 36 8 Z" fill="#5a3a22" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="42" cy="4.5" r="0.9" fill="#ffe27a"/>`,
  },
  lightning: {
    w: 80, h: 140, glow: [40,32], trim: [],
    svg: `<circle cx="40" cy="34" r="30" fill="#8fb8ff" opacity=".3"/><ellipse cx="40" cy="134" rx="32" ry="7" fill="rgba(30,20,50,.35)"/><path d="M40 132 L40 78" fill="none" stroke="#2b1a10" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 132 L40 78" fill="none" stroke="#3a3346" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 132 L32 76 M72 132 L48 76" fill="none" stroke="#2b1a10" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 132 L32 76 M72 132 L48 76" fill="none" stroke="#5d5470" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 110 H62" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 110 H62" fill="none" stroke="#5d5470" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="3" y="128" width="12" height="6" rx="2" fill="#3a3346" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><rect x="65" y="128" width="12" height="6" rx="2" fill="#3a3346" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><rect x="34" y="128" width="12" height="6" rx="2" fill="#3a3346" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><ellipse cx="40" cy="78" rx="17" ry="5" fill="#3a3346" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M29 78 L36 38 H44 L51 78 Z" fill="url(#s3-copper)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M30 72 Q40 76 50 72 M31.5 64 Q40 68 48.5 64 M33 56 Q40 60 47 56 M34.5 48 Q40 51 45.5 48" fill="none" stroke="#7a3f1e" stroke-width="2.5"/><ellipse cx="40" cy="58" rx="20" ry="5" fill="none" stroke="#2b1a10" stroke-width="4.5"/><ellipse cx="40" cy="58" rx="20" ry="5" fill="none" stroke="#f2c14e" stroke-width="2"/><ellipse cx="40" cy="44" rx="15" ry="4" fill="none" stroke="#2b1a10" stroke-width="4"/><ellipse cx="40" cy="44" rx="15" ry="4" fill="none" stroke="#f2c14e" stroke-width="1.8"/><circle cx="40" cy="32" r="9" fill="url(#s1-orb)" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><g data-part="cloud"><path d="M20 19 Q18 9 28 9 Q32 1 42 5 Q52 1 56 9 Q64 9 62 19 Z" fill="#4a4458" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/></g><g data-part="spark"><path d="M40 19 L36 23 L42 25 L39 30" fill="none" stroke="#fff6a8" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M31 34 L22 38 L26 42 L16 46 M49 34 L58 38 L54 42 L64 46" fill="none" stroke="#8fb8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
  },
};

// Goldbänder (Stufe 2: erstes, Stufe 3: beide, sofern vorhanden; leere Liste = keine), mit dunkler Kante darunter
function trimSvg(paths, level, color, ink, width, edge) {
  const n = Math.min(paths.length, level >= 3 ? 2 : level >= 2 ? 1 : 0);
  let s = '';
  for (let i = 0; i < n; i++) s += `<path d="${paths[i]}" stroke="${ink}" stroke-width="${edge}" stroke-linecap="round"/><path d="${paths[i]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
  return s;
}

// Gelesene Turmfiguren je Typ und Stufe: { w, h, back, turn, front, box, pivot, muzzle, flash, glow }
// back/front = feste Teile vor und nach dem drehenden Teil (Sprite), turn = live gezeichnet.
const towerCache = new Map();
// B-362: Pfad B ('b') der Stufe 3 hat je Turm eine eigene Figur (figures-branch.js); sonst (Pfad A, Stufe 1-2) unverändert
export function towerBranchFig(t, level = t.level) {
  return level >= 3 && t.branch === 'b' && TOWER_TYPES[t.type]?.branches && Object.hasOwn(TOWER_SVG3_B, t.type) ? 'b' : null;
}
export function towerFigure(type, level, trim, branch = null) {
  const b = branch === 'b' && level >= 3 && Object.hasOwn(TOWER_SVG3_B, type);
  const key = `${type}:${level}${b ? 'b' : ''}`;
  let f = towerCache.get(key);
  if (f) return f;
  const T = b ? TOWER_SVG3_B[type] : level >= 3 && Object.hasOwn(TOWER_SVG3, type) ? TOWER_SVG3[type] : Object.hasOwn(TOWER_SVG, type) ? TOWER_SVG[type] : null;
  if (!T) return null;
  const extra = trimSvg(T.trim, level, trim.color, trim.ink, trim.width, trim.edge) + (level >= 2 && T.l2 ? T.l2 : '');
  // Bänder gehören zum Sockel: vor dem drehenden Teil einfügen (bei festen Türmen ans Ende)
  const svg = T.svg.includes('<g data-part="turn">') ? T.svg.replace('<g data-part="turn">', `${extra}<g data-part="turn">`) : T.svg + extra;
  const parsed = parseFigure(svg);
  const gi = parsed.groups.findIndex((g) => g.name === 'turn');
  const back = gi < 0 ? parsed.all : parsed.groups.slice(0, gi).flatMap((g) => g.els);
  const turn = gi < 0 ? [] : parsed.groups[gi].els;
  const front = gi < 0 ? [] : parsed.groups.slice(gi + 1).flatMap((g) => g.els);
  // Ebenen in Zeichenreihenfolge: 'main' = fest (Sprite), 'turn' = drehend, sonst Teil mit Ruhe-Animation (Stufe 3)
  const layers = [];
  for (const g of parsed.groups) {
    const last = layers[layers.length - 1];
    if (g.name === 'main' && last?.name === 'main') last.els = last.els.concat(g.els);
    else layers.push({ name: g.name, els: g.els });
  }
  f = { type, level, id: key, branch: b ? 'b' : null, w: T.w, h: T.h, back, turn, front, layers, box: pad(boxOf(parsed.all), 2), pivot: T.pivot || null, muzzle: T.muzzle || null, flash: T.flash || null, glow: T.glow || null, follow: T.follow || null };
  towerCache.set(key, f);
  return f;
}

function pad(b, p) {
  return [Math.floor(b[0] - p), Math.floor(b[1] - p), Math.ceil(b[2] + p), Math.ceil(b[3] + p)];
}

// ---------- Gegner ----------
const GOBLIN = { legs: '#4f9a2e', body: '#6cc03a', belt: '#8a5326', ears: '#6cc03a', head: '#7fd048' };
// Goblin (Z.110) mit austauschbaren Farben und Zusätzen; behind = vor dem Körper gezeichnet, front = über dem Kopf
function goblinSvg(o = {}) {
  const c = { ...GOBLIN, ...o };
  const eyes = c.sockets
    ? `<circle cx="19" cy="16" r="3.6" fill="${K}"/><circle cx="29" cy="16" r="3.6" fill="${K}"/>`
    : `<circle cx="19" cy="16" r="3.6" fill="#fff" stroke="#2b1a10" stroke-width="1.5"/><circle cx="29" cy="16" r="3.6" fill="#fff" stroke="#2b1a10" stroke-width="1.5"/><circle cx="20" cy="17" r="1.6" fill="#2b1a10"/><circle cx="30" cy="17" r="1.6" fill="#2b1a10"/>`;
  return `<ellipse cx="24" cy="46" rx="15" ry="4" fill="rgba(20,30,40,.4)"/>${c.behind || ''}`
    + `<path d="M14 40 L12 46 H20 L20 38 M30 38 L30 46 H38 L34 40" fill="${c.legs}" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>`
    + `<path d="M12 24 Q12 40 24 40 Q36 40 36 24 Z" fill="${c.body}" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>`
    + (c.belt ? `<path d="M16 34 H32 L30 40 H18 Z" fill="${c.belt}" stroke="#2b1a10" stroke-width="2"/>` : '')
    + (c.body2 || '')
    + (c.ears ? `<path d="M6 14 L14 18 L12 24 Z M42 14 L34 18 L36 24 Z" fill="${c.ears}" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>` : '')
    + `<circle cx="24" cy="18" r="13" fill="${c.head}" stroke="#2b1a10" stroke-width="3"/>`
    + eyes
    + (c.mouth === false ? '' : `<path d="M18 23 Q24 28 30 23" stroke="#2b1a10" stroke-width="2.2" fill="${c.mouth || '#a53a2a'}" stroke-linecap="round"/>`)
    + (c.front || '')
    + (c.weapon === undefined ? `<path d="M38 24 L46 10" stroke="#8a5326" stroke-width="5" stroke-linecap="round"/>` : c.weapon);
}

// Stab mit Kopfstück (Schamane, Magier, Nekromantin)
const staff = (head) => `<path d="M40 42 L45 6" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M40 42 L45 6" stroke="#8a5326" stroke-width="3" stroke-linecap="round"/>${head}`;
// Kapuze über dem Kopf (Augen bleiben frei)
const hood = (fill) => `<path d="M9 18 Q9 -2 24 -6 Q39 -2 39 18 Q24 6 9 18 Z" fill="${fill}" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>`;

const TROLL = `<ellipse cx="48" cy="98" rx="34" ry="7" fill="rgba(20,30,40,.45)"/><path d="M26 76 L22 98 H42 L42 78 M56 78 L56 98 H76 L70 76" fill="#8a4a2e" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 44 Q10 84 48 86 Q86 84 82 44 Q70 28 48 28 Q26 28 14 44 Z" fill="#b5663e" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/><path d="M18 50 Q30 38 48 42 Q66 38 78 50 L74 62 Q48 54 22 62 Z" fill="#7d8896" stroke="#2b1a10" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 52 L30 60 M48 46 V56 M70 52 L66 60" stroke="#c7d0da" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="60" r="12" fill="#b5663e" stroke="#2b1a10" stroke-width="3.5"/><circle cx="82" cy="60" r="12" fill="#b5663e" stroke="#2b1a10" stroke-width="3.5"/><path d="M84 54 L92 20 L80 24 L76 54" fill="#7a5230" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M34 26 L28 8 L40 20 M62 26 L68 8 L56 20" fill="#f2e3b8" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="28" r="17" fill="#c6744a" stroke="#2b1a10" stroke-width="4"/><path d="M36 22 L44 26 M60 22 L52 26" stroke="#2b1a10" stroke-width="3.5" stroke-linecap="round"/><circle cx="41" cy="28" r="3" fill="#ffe266" stroke="#2b1a10" stroke-width="1.5"/><circle cx="55" cy="28" r="3" fill="#ffe266" stroke="#2b1a10" stroke-width="1.5"/><path d="M38 36 Q48 42 58 36 L56 41 H40 Z" fill="#7a2f22" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M41 37 L43 31 M55 37 L53 31" stroke="#f6edd0" stroke-width="3.5" stroke-linecap="round"/>`;

// w, h: SVG-Box (Fußpunkt unten mittig); scale: Zusatzgröße
// Panzerkäfer (B-169): Teile der Figur. Farben: Schale enemy-beetle-shell #b0703a, Kanten enemy-beetle-ridge #7a4a24,
// Glanz enemy-beetle-shine #e8b27a, Kopf enemy-beetle-head #3a2a3a, Leib enemy-beetle-soft #e9a98c / -soft-line #b8705a
const BEETLE_BASE = `<ellipse cx="28" cy="45" rx="22" ry="4" fill="rgba(20,30,40,.4)"/><path d="M14 30 L5 36 L4 42 M16 34 L10 42 M20 36 L17 44 M42 30 L51 36 L52 42 M40 34 L46 42 M36 36 L39 44" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const BEETLE_HEAD = `<path d="M20 36 Q28 30 36 36 Q34 44 28 44 Q22 44 20 36 Z" fill="#3a2a3a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="24.5" cy="38" r="1.6" fill="#ffe27a"/><circle cx="31.5" cy="38" r="1.6" fill="#ffe27a"/><path d="M23 43 L20 47 M33 43 L36 47" stroke="#2b1a10" stroke-width="2.5" stroke-linecap="round"/>`;
const BEETLE_SHELL_SVG = `<path d="M6 34 Q4 10 28 8 Q52 10 50 34 Q28 40 6 34 Z" fill="#b0703a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M10 28 Q28 20 46 28 M13 21 Q28 13 43 21 M18 15 Q28 9 38 15" fill="none" stroke="#7a4a24" stroke-width="2.5" stroke-linecap="round"/><path d="M28 9 V37" stroke="#2b1a10" stroke-width="2"/><path d="M13 19 Q18 13 24 11" fill="none" stroke="#e8b27a" stroke-width="3" stroke-linecap="round"/>`;
const CRACK_1 = `<path d="M20 14 L23 20 L19 25 M38 20 L35 26 L39 31" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const CRACK_2 = `<path d="M28 9 L25 16 L30 22 L26 30 M10 26 L16 27 L14 32 M44 14 L40 17 L45 22" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M40 11 Q46 13 48 20 L42 19 L41 14 Z" fill="#7a4a24" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>`;
const BEETLE_SOFT = `<path d="M11 34 Q10 16 28 14 Q46 16 45 34 Q28 39 11 34 Z" fill="#e9a98c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M14 28 Q28 23 42 28 M15 22 Q28 17 41 22" fill="none" stroke="#b8705a" stroke-width="2" stroke-linecap="round"/>`;

// B-180: Nekromantin als Endboss (SVG aus der Bauvorlage docs/design/elemente/Gegner-Nekromantin.md)
const NECRO_GLOW = '#7dff9a'; // necro-glow (Phase 1)
const NECRO_GLOW_2 = '#ff5fd0'; // necro-glow-2 (Phase 2)
const NECRO_SVG = `<ellipse cx="38" cy="88" rx="22" ry="5" fill="rgba(20,30,40,.4)"/><g data-part="cloak"><path d="M16 40 Q8 64 5 86 Q15 80 22 88 Q30 80 38 88 Q46 80 54 88 Q62 80 71 86 Q68 64 60 40 Z" fill="#2a1c40" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/></g><path d="M25 42 Q23 64 25 86 H51 Q53 64 51 42 Z" fill="#5b3d8a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M38 62 V86" stroke="#7dff9a" stroke-width="2" opacity=".8"/><path d="M25 56 H51 V62 H25 Z" fill="#3d2a5c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="38" cy="59" r="3" fill="#7dff9a" stroke="#2b1a10" stroke-width="1.5"/><path d="M50 42 Q60 44 62 52 L56 55 Q52 50 50 50 Z" fill="#5b3d8a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M26 42 Q16 44 14 52 L20 55 Q24 50 26 50 Z" fill="#5b3d8a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="16" cy="54" r="4" fill="#a8c8a0" stroke="#2b1a10" stroke-width="2"/><circle cx="14" cy="47" r="4" fill="#7dff9a" opacity=".55"/><path d="M18 42 L23 28 L30 38 L38 32 L46 38 L53 28 L58 42 Z" fill="#3d2a5c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 32 Q24 10 38 8 Q52 10 52 32 Q46 36 38 36 Q30 36 24 32 Z" fill="#3d2a5c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M38 8 Q46 2 52 7 Q45 7 43 11" fill="#3d2a5c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="38" cy="25" rx="9" ry="8" fill="#1a1226"/><circle cx="33" cy="24.5" r="5" fill="#7dff9a" opacity=".3"/><circle cx="43" cy="24.5" r="5" fill="#7dff9a" opacity=".3"/><path d="M31 24 L35 25.5 M45 24 L41 25.5" stroke="#7dff9a" stroke-width="3" stroke-linecap="round"/><path d="M62 88 L64 14" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M62 88 L64 14" stroke="#8a5326" stroke-width="3" stroke-linecap="round"/><circle cx="62" cy="52" r="4.5" fill="#a8c8a0" stroke="#2b1a10" stroke-width="2"/><circle cx="64" cy="10" r="12" fill="#7dff9a" opacity=".3"/><path d="M64 17 Q54 14 55 4 Q59 10 64 11 Q69 10 73 4 Q74 14 64 17 Z" fill="#8a5326" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="64" cy="9" r="5" fill="#7dff9a" stroke="#2b1a10" stroke-width="2"/><circle cx="62.5" cy="7.5" r="1.8" fill="#ffffff"/><circle cx="64" cy="22" r="4.5" fill="#f2e9d8" stroke="#2b1a10" stroke-width="2"/><circle cx="62.4" cy="21.6" r="1.2" fill="#2b1a10"/><circle cx="65.6" cy="21.6" r="1.2" fill="#2b1a10"/>`;
// Verlangsamt: Reif am Saum statt Eisblock (Boss ist immun gegen Einfrieren); Eisfarbe wie ICE_SHELL
const NECRO_RIME = `<path d="M7 84 L10 77 L14 82 L19 76 L23 83 L28 77 L33 83 L38 77 L43 83 L48 77 L53 83 L57 76 L62 82 L66 77 L69 84 Q38 90 7 84 Z" fill="#dff7ff" fill-opacity=".75" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M14 82 L19 78 M38 79 L43 83 M57 78 L62 82" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`;
// Phase 2: gleiche Figur, Leuchten magenta (Zeichen zusätzlich: kreisende Schädel in render-necro.js)
const NECRO_PHASE2 = { w: 76, h: 92, big: 'necroScale', svg: NECRO_SVG.replaceAll(NECRO_GLOW, NECRO_GLOW_2) };
export const NECRO_VARIANT_P2 = 2;

const ENEMY_SVG = {
  grunt: { w: 46, h: 50, svg: goblinSvg() },
  runner: {
    w: 56, h: 46,
    svg: `<ellipse cx="30" cy="42" rx="17" ry="3.5" fill="rgba(20,30,40,.4)"/><path d="M2 14 H14 M0 22 H12 M4 30 H14" stroke="#fff3d2" stroke-width="3" stroke-linecap="round" opacity=".85"/><path d="M18 30 L12 40 M30 32 L36 42" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"/><path d="M18 30 L12 40 M30 32 L36 42" stroke="#e8b928" stroke-width="2" stroke-linecap="round"/><path d="M16 18 Q18 34 32 34 Q44 32 42 20 Q34 12 16 18 Z" fill="#f4cf3a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M14 12 L22 6 L26 14 Z" fill="#f4cf3a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="38" cy="14" r="10" fill="#ffe266" stroke="#2b1a10" stroke-width="3"/><path d="M32 6 L26 0 L36 4 Z" fill="#ffe266" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="41" cy="13" r="3.4" fill="#fff" stroke="#2b1a10" stroke-width="1.5"/><circle cx="42" cy="13" r="1.5" fill="#2b1a10"/><path d="M46 17 L52 18" stroke="#2b1a10" stroke-width="3" stroke-linecap="round"/>`,
  },
  tank: { w: 96, h: 104, svg: TROLL },
  // Oger-König: Troll mit Krone (Größe über FIGURE_STYLE.bossScale)
  boss: {
    w: 96, h: 104, big: 'bossScale',
    svg: TROLL + `<path d="M33 16 L31 -2 L40 7 L48 -6 L56 7 L65 -2 L63 16 Q48 10 33 16 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="48" cy="6" r="3" fill="#d6483a" stroke="#2b1a10" stroke-width="1.5"/>`,
  },
  // Schamane: weiße Robe und Stab mit grünem Licht
  healer: {
    w: 46, h: 50,
    svg: goblinSvg({ legs: '#d9d2bf', body: '#f4f1e6', belt: '#3fbf8f', weapon: staff(`<circle cx="45" cy="6" r="5" fill="#7dff9a" stroke="#2b1a10" stroke-width="2.5"/>`) }),
  },
  // Schildträger: Helm und Rundschild
  shielded: {
    w: 46, h: 50,
    svg: goblinSvg({
      weapon: '',
      front: `<path d="M11 15 Q11 3 24 3 Q37 3 37 15 Z" fill="#9aa6b2" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="33" cy="31" r="11" fill="#8a5326" stroke="#2b1a10" stroke-width="3"/><circle cx="33" cy="31" r="6.5" fill="none" stroke="#c88a4c" stroke-width="2"/><circle cx="33" cy="31" r="3" fill="#d7dde0" stroke="#2b1a10" stroke-width="1.5"/>`,
    }),
  },
  // Magier: lila Kapuze und Robe, Stab mit blauer Kugel
  mage: {
    w: 46, h: 50,
    svg: goblinSvg({ legs: '#4b2a75', body: '#6b3fa0', belt: '#f2c14e', ears: null, front: hood('#7a4bb0'), weapon: staff(`<circle cx="45" cy="6" r="5" fill="#9fe8ff" stroke="#2b1a10" stroke-width="2.5"/>`) }),
  },
  // Skelett: Knochenfarbe, leere Augen, Rippen
  skeleton: {
    w: 46, h: 50,
    svg: goblinSvg({ legs: '#d9cfb8', body: '#e6dcc6', belt: null, ears: null, head: '#f2e9d8', sockets: true, mouth: false,
      body2: `<path d="M17 28 H31 M17 33 H31" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/>`,
      front: `<path d="M19 25 H29" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/>`,
      weapon: `<path d="M38 24 L46 10" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M38 24 L46 10" stroke="#f2e9d8" stroke-width="3" stroke-linecap="round"/>` }),
  },
  // Nekromantin (B-180, Bauvorlage Gegner-Nekromantin): Umhang (<g data-part="cloak">, weht live), Robe, Kapuze,
  // Leuchtstab mit Totenkopf. Farben: necro-cloak #2a1c40, necro-robe #5b3d8a, necro-robe-dark #3d2a5c, necro-face #1a1226,
  // necro-skin #a8c8a0, necro-glow #7dff9a (Phase 2: NECRO_PHASE2 mit necro-glow-2). Größe über FIGURE_STYLE.necroScale.
  necro: { w: 76, h: 92, big: 'necroScale', svg: NECRO_SVG },
  // Glutling (B-170): Flamme mit Gesicht, Bodenglühen; Lodern, Funken und Dampf in render-enemies.js. Nie mit Eis.
  ember: {
    w: 42, h: 52,
    svg: `<ellipse cx="21" cy="49" rx="14" ry="3.6" fill="#ff7a1f" opacity=".35"/><ellipse cx="21" cy="49" rx="8" ry="2" fill="rgba(20,30,40,.35)"/><path d="M21 2 Q25 12 31 14 Q30 8 34 6 Q40 20 37 32 Q34 46 21 46 Q8 46 5 32 Q3 22 10 14 Q12 20 15 20 Q14 10 21 2 Z" fill="#ff7a1f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M21 16 Q27 24 29 31 Q30 41 21 42 Q12 41 13 31 Q15 24 21 16 Z" fill="#ffc23a"/><ellipse cx="21" cy="37" rx="5" ry="4" fill="#ffe58a"/><ellipse cx="16.5" cy="30" rx="2.4" ry="3" fill="#2a1a17"/><ellipse cx="25.5" cy="30" rx="2.4" ry="3" fill="#2a1a17"/><circle cx="17" cy="29" r="0.9" fill="#ffe58a"/><circle cx="26" cy="29" r="0.9" fill="#ffe58a"/><path d="M13 25 L19 27 M29 25 L23 27" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/><path d="M12 47 L15 42 L18 47 Z M24 47 L27 43 L30 47 Z" fill="#4a2a22" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>`,
  },
  // Irrlicht (B-168): Lichttropfen mit Schweif, schwebt; Flackern in render-enemies.js, Ausweichen in render-fx.js
  wisp: {
    w: 40, h: 50,
    svg: `<ellipse cx="20" cy="47" rx="8" ry="2.2" fill="rgba(20,30,40,.25)"/><circle cx="20" cy="20" r="18" fill="#9effd9" opacity=".22"/><circle cx="20" cy="20" r="13" fill="#9effd9" opacity=".3"/><path d="M20 8 Q31 8 31 19 Q31 29 23 32 Q21 37 15 41 Q17 35 14 32 Q9 28 9 19 Q9 8 20 8 Z" fill="#c9fff0" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="20" cy="18" rx="6" ry="6.5" fill="#ffffff"/><ellipse cx="17.5" cy="19" rx="1.6" ry="2.4" fill="#2b1a10"/><ellipse cx="22.5" cy="19" rx="1.6" ry="2.4" fill="#2b1a10"/><circle cx="7" cy="30" r="1.8" fill="#ffffff" stroke="#2b1a10" stroke-width="1"/><circle cx="33" cy="35" r="1.4" fill="#ffffff" stroke="#2b1a10" stroke-width="1"/>`,
  },
  // Fledermaus (B-167): fliegt (Körper 17 px über dem Boden), Schatten zeichnet render-enemies.js
  // Farben: Flügel enemy-bat-wing #4a3560, Körper enemy-bat-body #6b4a80, Rippen enemy-bat-vein #8a6aa8
  bat: {
    w: 52, h: 50,
    svg: `<path d="M22 18 Q12 4 1 9 Q5 14 3 21 Q9 18 12 23 Q15 19 19 25 Z" fill="#4a3560" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 18 Q40 4 51 9 Q47 14 49 21 Q43 18 40 23 Q37 19 33 25 Z" fill="#4a3560" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 13 L6 11 M20 16 L10 19 M32 13 L46 11 M32 16 L42 19" stroke="#8a6aa8" stroke-width="1.5" stroke-linecap="round"/><path d="M19 13 L18 3 L24 10 Z M33 13 L34 3 L28 10 Z" fill="#6b4a80" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="26" cy="20" rx="9" ry="10" fill="#6b4a80" stroke="#2b1a10" stroke-width="3"/><circle cx="22.5" cy="18" r="2.6" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><circle cx="29.5" cy="18" r="2.6" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><path d="M23 25 L24.5 28.5 L26 25 L27.5 28.5 L29 25" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M23 30 L22 33 M29 30 L30 33" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/>`,
  },
  // Klagegeist (B-214): schwebendes Laken, Arme erhoben, O-Mund; Wippen und Lähm-Puls in render-enemies.js/render-fx.js
  // Farben: Laken enemy-wail-body #d6def5, Schatten enemy-wail-shade #8f9cc8, Augen/Mund enemy-wail-void #1c2030,
  // Lichthof enemy-wail-glow #b8c8ff
  wail: {
    w: 44, h: 56,
    svg: `<ellipse cx="22" cy="54" rx="9" ry="2.4" fill="rgba(20,30,40,.25)"/><circle cx="22" cy="24" r="20" fill="#b8c8ff" opacity=".2"/><path d="M8 22 Q1 18 3 8 Q9 10 12 17 Z M36 22 Q43 18 41 8 Q35 10 32 17 Z" fill="#d6def5" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 4 Q36 4 37 20 Q38 34 40 46 L35 42 L31 49 L26 43 L22 49 L18 43 L13 49 L9 42 L4 46 Q6 34 7 20 Q8 4 22 4 Z" fill="#d6def5" fill-opacity=".9" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M8 32 Q22 38 36 32 L38 42 L35 42 L31 49 L26 43 L22 49 L18 43 L13 49 L9 42 L6 42 Z" fill="#8f9cc8" opacity=".45"/><path d="M10 10 Q6 22 8 32 M34 10 Q38 22 36 32" fill="none" stroke="#8f9cc8" stroke-width="2.5" stroke-linecap="round"/><path d="M14 17 Q17 13 20 17 Q17 20 14 17 Z M24 17 Q27 13 30 17 Q27 20 24 17 Z" fill="#1c2030"/><path d="M13 14 L19 11 M31 14 L25 11" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/><ellipse data-part="mouth" cx="22" cy="28" rx="4" ry="6" fill="#1c2030"/>`,
  },
  // Panzerkäfer (B-169) mit voller Schale; Stufen in BEETLE_SHELL
  beetle: { w: 56, h: 48, svg: BEETLE_BASE + BEETLE_SHELL_SVG + BEETLE_HEAD },
  // Totengräber (B-213): Hut mit Krempe, langer Mantel, Schaufel; Grabhaltung in render-enemies.js
  digger: {
    w: 52, h: 58,
    svg: `<ellipse cx="26" cy="55" rx="16" ry="4" fill="rgba(20,30,40,.4)"/><path d="M17 46 L15 55 H23 L23 46 M29 46 L29 55 H37 L35 46" fill="#2e2420" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 28 Q11 44 13 50 H39 Q41 44 38 28 Q26 23 14 28 Z" fill="#7d6c58" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M18 32 H24 V38 H18 Z" fill="#2e2420" stroke="#2b1a10" stroke-width="1.5"/><path d="M14 41 Q26 44 38 41" fill="none" stroke="#c88a4c" stroke-width="2.5" stroke-linecap="round"/><circle cx="26" cy="20" r="11" fill="#a3ad8f" stroke="#2b1a10" stroke-width="3"/><circle cx="21.5" cy="18.5" r="2.4" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><circle cx="30.5" cy="18.5" r="2.4" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><path d="M26 19 Q31 23 27 25" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/><path d="M22 28 Q26 26 30 28" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/><path d="M15 12 L17 1 Q26 -1 35 1 L37 12 Z" fill="#4e4038" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M17 9 Q26 7 35 9" fill="none" stroke="#c88a4c" stroke-width="2"/><path d="M7 13 Q26 7 45 13 Q26 17 7 13 Z" fill="#4e4038" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><g data-part="shovel"><path d="M47 10 L44 44" stroke="#2b1a10" stroke-width="6" stroke-linecap="round"/><path d="M47 10 L44 44" stroke="#8a5326" stroke-width="3" stroke-linecap="round"/><path d="M43.5 10 H50.5" stroke="#2b1a10" stroke-width="5" stroke-linecap="round"/><path d="M38 43 Q44 40 50 43 L49 51 Q44 56 39 51 Z" fill="#9a9a90" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M41 45 V50" stroke="#d7dde0" stroke-width="2" stroke-linecap="round"/><circle cx="45.5" cy="30" r="3.5" fill="#a3ad8f" stroke="#2b1a10" stroke-width="2"/></g>`,
  },
};
// Eingefrorener Goblin (Z.111) und der Eiskristall daraus als Überzug für alle anderen Typen
const ICED = { w: 54, h: 56, svg: `<ellipse cx="27" cy="50" rx="17" ry="4" fill="rgba(20,30,40,.4)"/><path d="M14 28 Q14 44 27 44 Q40 44 40 28 Z" fill="#8fd0e8" stroke="#2b1a10" stroke-width="3"/><path d="M8 18 L16 22 L14 28 Z M46 18 L38 22 L40 28 Z" fill="#9fdcf0" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="27" cy="22" r="13" fill="#a8e2f5" stroke="#2b1a10" stroke-width="3"/><path d="M20 20 H25 M30 20 H35" stroke="#2b1a10" stroke-width="2.5" stroke-linecap="round"/><path d="M5 40 L12 8 L21 36 L28 2 L35 36 L44 10 L50 40 L44 52 H10 Z" fill="#dff7ff" fill-opacity=".55" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 12 L18 36" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` };
// Überzug für andere Typen: Lichthof (Z.139) dahinter, Kristall etwas durchsichtiger, damit die Figur erkennbar bleibt
const ICE_GLOW = `<circle cx="27" cy="30" r="30" fill="url(#s1-iceglow)" opacity=".8"/>`;
const ICE_SHELL = `<path d="M5 40 L12 8 L21 36 L28 2 L35 36 L44 10 L50 40 L44 52 H10 Z" fill="#dff7ff" fill-opacity=".4" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 12 L18 36" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

// Zusatzbilder (nicht in ENEMY_SVG, damit ENEMY_KINDS nur echte Gegnertypen enthält)
// Fledermaus, Flügel oben (Bild 1 des Flügelschlags)
const BAT_FRAMES = { 1: { w: 52, h: 50, svg: `<path d="M22 18 Q14 0 4 1 Q6 7 3 12 Q10 11 12 16 Q16 14 19 22 Z" fill="#4a3560" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 18 Q38 0 48 1 Q46 7 49 12 Q42 11 40 16 Q36 14 33 22 Z" fill="#4a3560" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 13 L8 4 M20 16 L8 11 M32 13 L44 4 M32 16 L44 11" stroke="#8a6aa8" stroke-width="1.5" stroke-linecap="round"/><path d="M19 13 L18 3 L24 10 Z M33 13 L34 3 L28 10 Z" fill="#6b4a80" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="26" cy="20" rx="9" ry="10" fill="#6b4a80" stroke="#2b1a10" stroke-width="3"/><circle cx="22.5" cy="18" r="2.6" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><circle cx="29.5" cy="18" r="2.6" fill="#ffe27a" stroke="#2b1a10" stroke-width="1.5"/><path d="M23 25 L24.5 28.5 L26 25 L27.5 28.5 L29 25" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M23 30 L22 33 M29 30 L30 33" stroke="#2b1a10" stroke-width="2" stroke-linecap="round"/>` } };
// Panzerkäfer nach Anzeige-Stufe (5 = ENEMY_SVG.beetle): 3 zwei Risse, 1 Loch, 0 ohne Schale
const BEETLE_SHELL = {
  3: { w: 56, h: 48, svg: BEETLE_BASE + BEETLE_SHELL_SVG + CRACK_1 + BEETLE_HEAD },
  1: { w: 56, h: 48, svg: BEETLE_BASE + BEETLE_SHELL_SVG + CRACK_1 + CRACK_2 + BEETLE_HEAD },
  0: { w: 56, h: 48, svg: BEETLE_BASE + BEETLE_SOFT + BEETLE_HEAD },
};
// Anzeige-Stufe aus den verbliebenen Schichten (5,4 -> 5; 3,2 -> 3; 1 -> 1; 0 -> 0); ohne Zahl: volle Schale
export function shellStage(n) {
  if (!Number.isFinite(n)) return 5;
  return n >= 4 ? 5 : n >= 2 ? 3 : n >= 1 ? 1 : 0;
}
function variantDef(type, variant) {
  if (variant === 1 && Object.hasOwn(AKT3_FRAMES, type)) return AKT3_FRAMES[type];
  if (type === 'cerberus' && Object.hasOwn(AKT3_HEADS, variant)) return AKT3_HEADS[variant];
  if (type === 'bat' && Object.hasOwn(BAT_FRAMES, variant)) return BAT_FRAMES[variant];
  if (type === 'beetle' && Object.hasOwn(BEETLE_SHELL, variant)) return BEETLE_SHELL[variant];
  if (type === 'necro' && variant === NECRO_VARIANT_P2) return NECRO_PHASE2;
  return null;
}

// ---------- B-190: Albtraum-Look (Bauvorlage docs/design/elemente/Gegner-Albtraum.md) ----------
const hexRgb = (hex) => {
  const h = hex.length === 4 ? hex.slice(1).split('').map((c) => c + c).join('') : hex.slice(1);
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const rgbHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mixRgb = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
// Richtung Grauwert L = 0.3 R + 0.59 G + 0.11 B
const desatRgb = (c, t) => { const L = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]; return c.map((v) => v + (L - v) * t); };
export function nmMix(a, b, t) { return rgbHex(mixRgb(hexRgb(a), hexRgb(b), t)); }
// Regel 1: Körperfarbe entsättigen und Richtung Schattenfarbe des Stils ziehen (gerundet erst am Ende)
export function nmColor(hex, shade) {
  return rgbHex(mixRgb(desatRgb(hexRgb(hex), NM_ENEMY_FX.desat), hexRgb(shade), NM_ENEMY_FX.shadeMix));
}
// Bleiben unverändert (Eigenlicht, Gold, Knochen, Kontur; #ff5fd0 = Leuchten der Nekromantin Phase 2)
export const NM_KEEP = new Set(['#2b1a10', '#ff7a1f', '#ffc23a', '#ffe58a', '#2a1a17', '#7dff9a', '#9fe8ff', '#f2c14e', '#d6483a',
  '#fff3d2', '#ffffff', '#fff', '#f6edd0', '#f2e3b8', '#a8c8a0', '#f2e9d8', NECRO_GLOW_2]);
const HEX_RE = /#(?:[0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z-])/g;
// Regel 2: Augen [x, y, s, d] in Box-Einheiten (d = -1 links, +1 rechts); wisp und necro ohne
const GOBLIN_EYES = [[19, 16.5, 1, -1], [29, 16.5, 1, 1]];
const TROLL_EYES = [[41, 28.5, 0.9, -1], [55, 28.5, 0.9, 1]];
export const NM_EYES = {
  grunt: GOBLIN_EYES, healer: GOBLIN_EYES, shielded: GOBLIN_EYES, mage: GOBLIN_EYES, skeleton: GOBLIN_EYES,
  runner: [[41, 13, 0.95, 1]], tank: TROLL_EYES, boss: TROLL_EYES,
  bat: [[22.5, 18, 0.72, -1], [29.5, 18, 0.72, 1]], beetle: [[24.5, 38, 0.55, -1], [31.5, 38, 0.55, 1]],
  ember: [[16.5, 30, 0.72, -1], [25.5, 30, 0.72, 1]],
  digger: [[21.5, 18.5, 0.75, -1], [30.5, 18.5, 0.75, 1]], // B-213
};
function nmEye(x, y, s, d, E) {
  const ix = x - 3 * s * d, iy = y + 0.8 * s, ox = x + 3.2 * s * d, oy = y - 1.4 * s;
  return `<circle cx="${x}" cy="${y}" r="${6.4 * s}" fill="${E}" opacity=".4"/>` // Schein
    + `<ellipse cx="${x}" cy="${y + 0.2 * s}" rx="${3.9 * s}" ry="${3.3 * s}" fill="${K}"/>` // Höhle (deckt alte Augen)
    + `<path d="M${ix} ${iy} L${ox} ${oy} Q${x + 1.2 * s * d} ${y + 3 * s} ${ix} ${iy} Z" fill="${E}"/>` // Schlitz
    + `<circle cx="${x + 0.6 * s * d}" cy="${y + 0.3 * s}" r="${0.8 * s}" fill="#ffffff" opacity=".9"/>` // Glanzpunkt
    + (s >= 0.85 ? `<path d="M${x - 4 * s * d} ${y - 2.6 * s} L${x + 3.8 * s * d} ${y - 5.4 * s}" stroke="${K}" stroke-width="${2.4 * s}" stroke-linecap="round"/>` : ''); // Braue
}
// Regel 3: Fußaura und Randlicht (vor dem Körper); Regel 4: Dornen an Troll und Oger-König (Box 96 x 104)
const nmBehind = (w, h, E, nm) =>
  `<ellipse cx="${w / 2}" cy="${h - 3}" rx="${0.44 * w}" ry="${0.12 * w}" fill="${E}" opacity="${NM_ENEMY_FX.auraAlpha}"/>`
  + `<circle cx="${w / 2}" cy="${0.52 * h}" r="${0.58 * Math.max(w, h)}" fill="url(#nm-rim-${nm.toLowerCase()})"/>`;
const NM_BEHIND_COUNT = 2; // Elemente aus nmBehind (gehören nicht zur Figur-Box für den Lebensbalken)
const NM_SPIKES = 'M6 54 L-2 44 L10 48 Z M90 54 L98 44 L86 48 Z M10 66 L0 66 L8 58 Z M86 66 L96 66 L88 58 Z';
// Albtraum-Fassung eines SVG: nmBehind -> Dornen -> umgefärbter Körper -> Augen -> Kronenstein
function nmSvg(type, def, nm) {
  const S = NM_ENEMY_STYLE[nm], E = S.eye;
  const body = type === 'wisp'
    ? def.svg.replaceAll('#c9fff0', nmMix('#c9fff0', E, NM_ENEMY_FX.wispMix)).replaceAll('#9effd9', E)
    : type === 'wail' // B-214: wie das Irrlicht (Laken zur Augenfarbe, Lichthof in Augenfarbe)
    ? def.svg.replaceAll('#d6def5', nmMix('#d6def5', E, NM_ENEMY_FX.wispMix)).replaceAll('#b8c8ff', E)
    : def.svg.replace(HEX_RE, (c) => (NM_KEEP.has(c.toLowerCase()) ? c : nmColor(c, S.shade)));
  const spikes = type === 'tank' || type === 'boss'
    ? `<path d="${NM_SPIKES}" fill="${NM_ENEMY_FX.bone}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` : '';
  const eyes = (Object.hasOwn(NM_EYES, type) ? NM_EYES[type] : []).map(([x, y, s, d]) => nmEye(x, y, s, d, E)).join('');
  const crown = type === 'boss' ? `<circle cx="48" cy="5" r="3" fill="${E}" stroke="${K}" stroke-width="1.5"/>` : '';
  return nmBehind(def.w, def.h, E, nm) + spikes + body + eyes + crown;
}

const enemyCache = new Map();
// Eis-Teile (Rahmen 54 x 56 des Entwurfs) auf die Figur gestreckt; Box der Figur wächst mit
function withIce(f, shell) {
  const glow = parseFigure(ICE_GLOW).all;
  const sh = shell ? parseFigure(ICE_SHELL).all : null;
  const sx = (f.w / ICED.w) * (shell ? 1.1 : 1), sy = (f.h / ICED.h) * (shell ? 1.05 : 1);
  const ice = { origin: [f.w / 2, f.h], scale: [sx, sy], size: [ICED.w, ICED.h] };
  const b = boxOf(sh ? glow.concat(sh) : glow);
  const tx = (x) => f.w / 2 + (x - ICED.w / 2) * sx, ty = (y) => f.h + (y - ICED.h) * sy;
  const grow = (r) => pad([Math.min(r[0], tx(b[0])), Math.min(r[1], ty(b[1])), Math.max(r[2], tx(b[2])), Math.max(r[3], ty(b[3]))], 1);
  const out = { ...f, box: grow(f.box), glow, shell: sh, ice };
  if (f.body) out.body = grow(f.body);
  return out;
}
const LIVE_PARTS = /^(risse|augeglut|aura|steine|schlange\d|zunge\d|kopf[LMR]|schwanz|tempo|stopfen|herz|lichtstrom)$/;
// nm (B-190): Albtraum-Stil 'A' | 'B' | 'C'; body = Box ohne Randlicht und Aura (Lage des Lebensbalkens)
function build(def, extra = '', type = '', nm = null) {
  const parsed = parseFigure((nm ? nmSvg(type, def, nm) : def.svg) + extra);
  const f = { w: def.w, h: def.h, big: def.big || null, els: parsed.all, box: pad(boxOf(parsed.all), 2) };
  if (nm) f.body = pad(boxOf(parsed.all.slice(NM_BEHIND_COUNT)), 2);
  // B-180: Umhang (<g data-part="cloak">) weht live: back = davor (Schatten), cloak, front = Rest (Sprite)
  const ci = parsed.groups.findIndex((g) => g.name === 'cloak');
  if (ci >= 0) {
    f.back = parsed.groups.slice(0, ci).flatMap((g) => g.els);
    f.cloak = parsed.groups[ci].els;
    f.front = parsed.groups.slice(ci + 1).flatMap((g) => g.els);
  }
  // Akt III: Figur mit bewegten Teilen (Zyklop, Medusa, Talos, Zerberus): Gruppen für render-akt3.js, still zeichnet er f.els
  if (parsed.groups.some((g) => LIVE_PARTS.test(g.name))) f.live = parsed.groups;
  // B-213: Schaufel (<g data-part="shovel">) dreht live um die Hand; still = alles andere (Sprite)
  const si = parsed.groups.findIndex((g) => g.name === 'shovel');
  if (si >= 0) {
    f.shovel = parsed.groups[si].els;
    f.still = parsed.groups.filter((_, i) => i !== si).flatMap((g) => g.els);
  }
  // Bildrate: Aura, Randlicht und Körper getrennt (render-enemies.js zeichnet das Randlicht ungedreht auf ganze Geräte-px,
  // die Nekromantin ohne Randlicht im Live-Teil). Reihenfolge bleibt: Aura, Randlicht, Körper.
  const rim = nm && parsed.all[1];
  if (rim && rim.grad === `nm-rim-${nm.toLowerCase()}` && (!f.back || f.back[1] === rim)) {
    const under = parsed.all.slice(0, 1);
    f.nm = { under, underBox: pad(boxOf(under), 2), rim, els: parsed.all.slice(NM_BEHIND_COUNT) };
    if (f.still) f.nm.still = f.still.slice(NM_BEHIND_COUNT); // B-213: Körper ohne Schaufel (Sprite)
    if (f.back) f.nm.live = { ...f, back: f.back.slice(NM_BEHIND_COUNT) };
  }
  return f;
}
// Figur eines Gegnertyps; frozen: eingefrorene Fassung (Goblin eigener Entwurf, sonst mit Eis-Überzug, Glutling nie).
// variant: Zusatzbild (Fledermaus 1 = Flügel oben, Panzerkäfer = Schalen-Stufe), sonst Grundbild
// nm (B-190): Albtraum-Stil 'A' | 'B' | 'C' (null = heutige Figur)
export function enemyFigure(type, frozen, variant, nm = null) {
  // Akt III (Anzeige-Schlüssel aus ENEMY_LOOKS, Minotaurus, Medusa): eigene Liste, nie im Albtraum-Look
  const akt3 = Object.hasOwn(AKT3_SVG, type);
  const base = akt3 ? AKT3_SVG[type] : Object.hasOwn(ENEMY_SVG, type) ? ENEMY_SVG[type] : null;
  if (!base) return null;
  const alt = variantDef(type, variant);
  const ice = !!frozen && type !== 'ember';
  const style = !akt3 && nm && Object.hasOwn(NM_ENEMY_STYLE, nm) ? nm : null;
  // B-300: eingefrorener Goblin (eigener Entwurf 54 x 56) hat eigene Anker (gruntIced), alle anderen die des Typs
  const ak = ice && type === 'grunt' && !style ? 'gruntIced' : type;
  // Die Box wächst mit dem Aufsatz: Lebensbalken und Kopfmarken (render-master/-elite/-necro/-digger) rutschen höher, gewollt.
  const skin = skinSvg(type, ak, variant); // Aufsätze des aktiven Skins ('' = keiner), nur Optik
  const key = `${type}:${ice ? 1 : 0}:${alt ? variant : ''}${style ? `:${style}` : ''}${skinKey(type, ak, variant)}`;
  let f = enemyCache.get(key);
  if (f) return f;
  const def = alt || base;
  if (!ice) f = build(def, skin, type, style);
  else if (type === 'necro') f = build(def, NECRO_RIME + skin, type, style); // B-180: nie Eisblock, nur Reif am Saum
  else if (type === 'grunt' && !style) f = withIce(build(ICED, skin), false); // eigener Entwurf (54 x 56)
  else f = withIce(build(def, skin, type, style), true); // Albtraum-Goblin: Eis-Überzug über der umgefärbten Figur
  enemyCache.set(key, f);
  return f;
}
export const ENEMY_KINDS = Object.keys(ENEMY_SVG);
// Zeichenmaßstab einer Figur auf dem Spielfeld: Boss-Maßstab (f.big) mal FIGURE_STYLE.drawScale (Talos als Riese)
export const drawScaleOf = (fig, f) => (f.big ? FIGURE_STYLE[f.big] : 1) * (FIGURE_STYLE.drawScale[fig] ?? 1);
