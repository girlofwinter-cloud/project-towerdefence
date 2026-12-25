// Belebte Teile in eine fertige Flaeche einsetzen: node volk/inject.mjs <Datei.dc.html>  (aus quelle/)
import fs from 'fs';
import { A, FIG } from '../dorf.mjs';
import { pose } from './gemein.mjs';
const file = process.argv[2];
const laenge = (p) => p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
const periode = (a) => (a.pts ? laenge(a.pts) / a.v : a.art === 'atmen' || a.art === 'huepfen' || a.art === 'wiegen' || a.art === 'wehen' || a.art === 'nicken' || a.art === 'treiben' || a.art === 'kreisen' || a.art === 'flattern' || a.art === 'flackern' || a.art === 'glitzern' || a.art === 'wehtfort' || a.art === 'steigen' || a.art === 'ring' || a.art === 'aufflug' || a.art === 'aufflug-flug' || a.art === 'schwarm' ? a.p : 4);
const RATE = { atmen: 3, wiegen: 3, nicken: 4, treiben: 1.2, kreisen: 2.5, glitzern: 6, ring: 5, steigen: 4, wehen: 6, huepfen: 8, flackern: 12, flattern: 7, wehtfort: 4, aufflug: 3, 'aufflug-flug': 14, schwarm: 8, gehen: .8, fliessen: 1.5 };
let leCss = '';
const stufe = (a, i) => {
  const T = periode(a), n = Math.max(8, Math.min(200, Math.ceil(T * (RATE[a.art] || 4))));
  let k = '';
  for (let j = 0; j <= n; j++) { const q = pose(a, (T * j) / n % T + (j === n ? T - 1e-4 : 0)); k += `${+(100 * j / n).toFixed(2)}%{transform:translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)${Math.abs(q.rot) > .2 ? ` rotate(${q.rot.toFixed(0)}deg)` : ' rotate(0deg)'} scale(${(q.s * q.sx).toFixed(2)},${(q.s * q.sy).toFixed(2)});opacity:${+q.al.toFixed(2)}}`; }
  leCss += `@keyframes a${i}{${k}}.a${i}{animation:a${i} ${T.toFixed(2)}s linear infinite}`;
  const q = pose(a, 0);
  return `<g class="le a${i}${a.hide ? ' rueck' : ''}" transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s})"><use href="#v-${a.fig}"/></g>`;
};
const defs = '<defs>' + [...new Set(A.map((a) => a.fig))].map((n) => `<g id="v-${n}">${FIG[n]}</g>`).join('') + '</defs>';
const sortiert = A.map((a, i) => [a, i]).sort((x, y) => !!x[0].luft - !!y[0].luft || x[0].y - y[0].y);
const teil = (hide) => sortiert.filter(([a]) => !!a.hide === hide).map(([a, i]) => stufe(a, i)).join('');
const layer = `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none;overflow:hidden" aria-hidden="true">${defs}${teil(false)}<g style="opacity:{{ ruhe }};transition:opacity 1.2s">${teil(true)}</g></svg>`;
let s = fs.readFileSync(file, 'utf8');
s = s.replace(/(<img src="\/_blob\/[^"]*" alt="(?:Riesentheater|Das Echo)[^>]*>)/, (m) => m + '\n' + layer);
s = s.replace("data-props='{", () => 'data-props=\'{"welle":{"editor":"boolean","default":false},');
s = s.replace('</style>', () => `g{transform-box:view-box}\n${leCss}\n@media (prefers-reduced-motion:reduce){.le{animation:none!important}}\n</style>`);
s = s.replace('renderVals() {', 'renderVals() { const o = this.basis(); const w = this.props.welle; o.ruhe = (w === true || w === \'true\') ? 0 : 1; return o; }\n  basis() {');
if (!s.includes('v-herdfeuer') && !s.includes('id="v-')) throw new Error('nicht eingesetzt');
fs.writeFileSync(file, s);
console.log(file.split('/').pop(), Math.round(s.length / 1024), 'KB', (s.match(/NaN|undefined/g) || []).length);
