// Flaeche in Claude Design: Szene-SVG als Asset, Figuren inline, Werte aus motion.json. Tore antippbar.
import fs from 'fs';
import { POS, MOTION as M, C, SPINE, FIG } from './gen.mjs';
import { AKT3_SVG } from '/Users/yuki/project-towerdefence/src/figures-akt3.js';
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SCENE = process.argv[2] || '/_blob/SZENE';
const at = (x, y, b, tf = '') => `<g transform="translate(${x} ${y})${tf}">${b}</g>`;
const an = (cls, delay, b) => `<g class="${cls}" style="animation-delay:${-delay}s">${b}</g>`;
const F = (n) => FIG[n];
const KEYS = ['links', 'oben', 'rechts'];
// ---- Ebene unter den Gegnern
let u = '';
for (const k of KEYS) u += `<path d="${POS.aeste[k]}" fill="none" stroke="${M.stillerWeg.farbe}" stroke-width="${M.stillerWeg.breite}" stroke-linecap="round" stroke-linejoin="round" style="opacity: {{ still_${k} }}; transition: opacity .4s"/>`;
for (const k of KEYS) u += `<g style="opacity: {{ kette_${k} }}; transition: opacity .2s"><path d="${POS.ketten[k]}" fill="none" stroke="${C.qL}" stroke-width="12" stroke-linecap="round" opacity=".3"/><path class="zug" d="${POS.ketten[k]}" fill="none" stroke="${C.qLL}" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 12"/></g>`;
u += at(...POS.ruecken, `<g class="atemR">${F('ruecken')}</g>`) + at(...POS.schwanz, `<g class="wedel">${F('schwanz')}</g>`);
// Prophezeiung
const P = POS.prophezeiung;
let pr = '';
for (const k of KEYS) pr += `<g style="opacity: {{ faden_${k} }}"><path d="${P.faeden[k]}" fill="none" stroke="${C.qD}" stroke-width="8" stroke-linecap="round" opacity=".4"/><path class="faden" d="${P.faeden[k]}" fill="none" stroke="${C.qL}" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="10 12"/></g>`;
for (const [x, y, k] of P.wolken) pr += at(x, y, an('wog', x % 3, F('rauch')), ` scale(${k})`);
for (const [n, x, y, k] of P.bilder) pr += at(x, y, an('wog', y % 2, F(n)), ` scale(${k})`);
u += `<g style="opacity: {{ proph }}; transition: opacity .9s">${pr}</g>`;
for (const [k, h] of Object.entries(POS.koepfe)) {
  const g = F(`kopf-${k}-hinten`) + `<g style="transform: translateY({{ unter_${k} }}px); transition: transform .45s ease-in">${F(`kopf-${k}-unter`)}</g>`
    + `<g style="transform: translateY({{ ober_${k} }}px); transition: transform .45s ease-in"><g class="${k === 'links' ? 'atemS' : 'atem'}">${F(`kopf-${k}-ober`)}<g style="opacity: {{ auf_${k} }}"><g class="auge">${F(`kopf-${k}-auge`)}</g></g><g style="opacity: {{ zuA_${k} }}">${F(`kopf-${k}-auge-zu`)}</g></g></g>`;
  u += at(h.x, h.y, g, h.sx < 0 ? ' scale(-1 1)' : '');
}
// Quelle, Flammen, Glut, Runen
const Q = POS.quelle;
for (let i = 0; i < 3; i++) u += at(Q.x, Q.y, an('welle', i * .8, F('welle')));
for (let i = 0; i < 7; i++) u += at(Q.x, Q.y - 12, an('rauch', i * 6 / 7, F(i % 3 === 2 ? 'rauch' : 'rauch-tuerkis')));
POS.flammen.forEach(([x, y], i) => u += at(x, y, an('flamme', i * .13, F('flamme'))));
POS.runenschein.forEach(([x, y], i) => u += at(x, y, an('rune', i * .7, F('runenschein'))));
for (const [k, h] of Object.entries(POS.koepfe)) { let g = ''; for (let j = 0; j < 6; j++) g += at(k === 'oben' ? h.x - 18 + j * 7 : h.x + h.sx * (-30 + j * 14), Math.round(h.y + 8 + Math.sin(j * 3) * 8), an('glut', j * .4, F('glut'))); u += `<g style="opacity: {{ auf_${k} }}">${g}</g>`; }
for (const k of KEYS) { const h = POS.koepfe[k]; u += `<sc-if value="{{ staub_${k} }}" hint-placeholder-val="{{ false }}">` + [[-28, 14], [22, 18], [0, 40]].map(([dx, dy]) => at(h.x + dx * h.sx, h.y + dy, `<g class="staub">${F('staub')}</g>`)).join('') + '</sc-if>'; }
u += at(...POS.traum, an('traum', 0, F('traum'))) + at(...POS.traum, an('traum', 2, F('traum')));
// ---- Gegner
let e = '';
const ARTEN = ['hoplit', 'zentaur', 'satyr', 'minotaur'];
KEYS.forEach((k, ki) => {
  const pts = SPINE[k], d = 'M' + pts.map((p) => `${Math.round(p[0])} ${Math.round(p[1])}`).join('L');
  const len = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0), dur = +(len / 50).toFixed(1);
  let g = '';
  for (let j = 0; j < 4; j++) { const n = ARTEN[(ki + j) % 4], f = AKT3_SVG[n], s = .68; g += `<g class="geh" style="offset-path:path('${d}');animation-duration:${dur}s;animation-delay:${-(dur * j / 4 + ki * 1.3).toFixed(1)}s"><svg x="${-f.w * s / 2}" y="${14 - f.h * s}" width="${f.w * s}" height="${f.h * s}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg></g>`; }
  e += `<g style="opacity: {{ auf_${k} }}; transition: opacity .3s">${g}</g>`;
});
// ---- oben: Siegel, Voegel, Blaetter
let o = '';
for (const [k, h] of Object.entries(POS.koepfe)) {
  const [x, y] = h.siegel;
  o += at(x, y, `<sc-if value="{{ bereit_${k} }}" hint-placeholder-val="{{ true }}">${F('siegel')}<g class="puls">${F('siegel-ring')}</g></sc-if><sc-if value="{{ wirkt_${k} }}" hint-placeholder-val="{{ false }}">${F('siegel')}${F('siegel-ring')}</sc-if><sc-if value="{{ leer_${k} }}" hint-placeholder-val="{{ false }}">${F('siegel-leer')}</sc-if><sc-if value="{{ laedt_${k} }}" hint-placeholder-val="{{ false }}">${F('siegel-leer')}<circle class="lade" r="21" fill="none" stroke="${C.qL}" stroke-width="5" stroke-linecap="round" stroke-dasharray="132" transform="rotate(-90)"/></sc-if>`);
}
POS.raben.forEach(([x, y], i) => o += at(x, y, an('flug', i * 8, `<g class="schlag">${F('rabe-flug')}</g>`)));
POS.blaetter.forEach(([x, y], i) => o += at(x, y, an('blatt', i * 1.4, F('blatt'))));

const css = `body{margin:0}
.atemR{transform-origin:0px 46px;animation:atemR ${M.ruecken.periodeS}s ease-in-out infinite}
.wedel{animation:wedel ${M.schwanz.periodeS}s ease-in-out infinite}
.atem{animation:atem ${M.atmen.periodeS}s ease-in-out infinite}
.atemS{animation:atem ${M.atmen.schlaefrigPeriodeS}s ease-in-out infinite}
.auge{animation:auge ${M.augen.periodeS}s ease-in-out infinite}
.zug{animation:zug 1.2s linear infinite}
.faden{animation:faden 1.1s linear infinite}
.wog{animation:wog ${M.prophezeiung.bildWippeS}s ease-in-out infinite alternate}
.welle{animation:welle ${M.wasser.periodeS}s ease-out infinite}
.rauch{animation:rauch ${M.rauch.periodeS}s linear infinite;opacity:0}
.flamme{animation:flamme ${M.flamme.periodeS}s ease-in-out infinite alternate}
.rune{animation:rune ${M.runen.periodeS / 2}s ease-in-out infinite alternate}
.glut{animation:glut ${M.glut.periodeS}s linear infinite;opacity:0}
.staub{animation:staub .9s ease-out both}
.traum{animation:traum ${M.traum.periodeS}s ease-out infinite;opacity:0}
.geh{offset-rotate:0deg;animation-name:geh;animation-timing-function:linear;animation-iteration-count:infinite}
.puls{animation:puls ${M.siegel.pulsS}s ease-in-out infinite alternate}
.lade{animation:lade ${M.siegel.ladenS}s linear both}
.flug{animation:flug ${M.raben.periodeS}s linear infinite;opacity:0}
.schlag{animation:schlag ${M.raben.fluegelS}s ease-in-out infinite alternate}
.blatt{animation:blatt ${M.blaetter.periodeS}s linear infinite;opacity:0}
@keyframes atemR{0%,100%{transform:scaleY(1)}50%{transform:scaleY(${M.ruecken.skalaY[1]})}}
@keyframes wedel{0%,70%,100%{transform:rotate(0)}76%{transform:rotate(-${M.schwanz.gradAusschlag}deg)}83%{transform:rotate(5deg)}90%{transform:rotate(-4deg)}}
@keyframes atem{0%,100%{transform:translateY(0)}50%{transform:translateY(-${M.atmen.hubPx}px)}}
@keyframes auge{0%,100%{opacity:1}50%{opacity:${M.augen.alphaMin}}}
@keyframes zug{to{stroke-dashoffset:-144}}
@keyframes faden{to{stroke-dashoffset:-44}}
@keyframes wog{from{transform:translateY(${M.prophezeiung.bildHubPx}px)}to{transform:translateY(-${M.prophezeiung.bildHubPx}px)}}
@keyframes welle{from{transform:scale(.35);opacity:.9}to{transform:scale(1.55);opacity:0}}
@keyframes rauch{0%{transform:translate(0,0) scale(.45);opacity:0}15%{opacity:.85}50%{transform:translate(14px,-65px) scale(.85)}100%{transform:translate(-8px,-130px) scale(1.25);opacity:0}}
@keyframes flamme{from{transform:scale(1,.92)}to{transform:scale(.93,1.14)}}
@keyframes rune{from{opacity:.15}to{opacity:1}}
@keyframes glut{0%{transform:translate(0,0) scale(1.1);opacity:0}20%{opacity:1}100%{transform:translate(8px,-34px) scale(.4);opacity:0}}
@keyframes staub{from{transform:scale(.5);opacity:1}to{transform:scale(2);opacity:0}}
@keyframes traum{0%{transform:translate(0,0) scale(.6);opacity:0}30%{opacity:1}100%{transform:translate(20px,-34px) scale(1.2);opacity:0}}
@keyframes geh{from{offset-distance:0%}to{offset-distance:100%}}
@keyframes puls{from{transform:scale(1)}to{transform:scale(1.18)}}
@keyframes lade{from{stroke-dashoffset:132}to{stroke-dashoffset:0}}
@keyframes flug{0%{transform:translate(0,0);opacity:1}45%{transform:translate(620px,26px);opacity:1}46%,100%{transform:translate(640px,26px);opacity:0}}
@keyframes schlag{from{transform:scaleY(1)}to{transform:scaleY(-.3)}}
@keyframes blatt{0%{transform:translate(0,0) rotate(0);opacity:0}10%,80%{opacity:1}100%{transform:translate(90px,70px) rotate(540deg);opacity:0}}
@media (prefers-reduced-motion: reduce){*{animation:none!important;transition:none!important}.rauch,.traum,.flug,.blatt,.glut{opacity:.6}}`;

const svg = `<svg width="{{ w }}" height="{{ h }}" viewBox="{{ vb }}" style="position:absolute;left:0;top:0" aria-hidden="true">${u}${e}${o}</svg>`;
const btn = (label, handler, extra) => `<button type="button" onClick="{{ ${handler} }}" style="position:absolute;min-width:44px;min-height:44px;cursor:pointer;${extra}">${label}</button>`;
const B = 'padding:0 16px;font:700 15px Georgia,serif;color:#2b1a10;background:#f1dcab;border:3px solid #2b1a10;border-radius:10px';
let hit = '';
for (const k of KEYS) for (const t of ['kopf', 'siegel']) hit += `<button type="button" aria-label="Tor ${k} schließen" onClick="{{ zu_${k} }}" style="position:absolute;left:{{ ${t}_${k}_x }}px;top:{{ ${t}_${k}_y }}px;width:{{ ${t}_${k}_w }}px;height:{{ ${t}_${k}_h }}px;background:transparent;border:0;cursor:pointer"></button>`;
const rects = { links: { kopf: [-70, 40, 195, 200], siegel: [80, 208, 48, 48] }, oben: { kopf: [400, 20, 140, 130], siegel: [446, 152, 48, 48] }, rechts: { kopf: [775, 40, 195, 200], siegel: [772, 208, 48, 48] } };
const tpl = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Akt III: Drei Tore, eine Prophezeiung</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
${css}
</style>
</helmet>
<div style="width: {{ w }}px; height: {{ h }}px; position: relative; overflow: hidden; background: #c4704a">
<img src="${SCENE}" alt="Orakelplatz auf einem schlafenden Riesenhund" style="position:absolute;left:{{ ix }}px;top:{{ iy }}px;width:{{ iw }}px;height:{{ ih }}px">
${svg}
${hit}
${btn('Prophezeiung zeigen', 'zeigen', 'left:12px;bottom:8px;' + B)}
${btn('Nächste Welle', 'welle', 'right:12px;bottom:8px;' + B)}
<div style="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);padding:6px 12px;font:700 14px Georgia,serif;color:#fff6e4;background:#4a1a38;border:2px solid #2b1a10;border-radius:8px;white-space:nowrap">{{ text }}</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"device":{"editor":"enum","options":["desktop","quer"],"default":"desktop"},"$preview":{"width":1280,"height":800}}'>
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { zu: null, proph: false, laedt: false, staub: null }; }
  later(key, ms, patch) { clearTimeout(this[key]); this[key] = setTimeout(() => this.setState(patch), ms); }
  renderVals() {
    const quer = this.props.device === 'quer';
    const w = quer ? 844 : 1280, h = quer ? 390 : 800, k = h / 660, x0 = 450 - w / k / 2;
    const s = this.state, R = ${JSON.stringify(rects)};
    const v = { w, h, vb: x0 + ' 0 ' + (w / k) + ' 660', ix: (-340 - x0) * k, iy: -10 * k, iw: 1580 * k, ih: 680 * k, proph: s.proph ? 1 : 0 };
    for (const t of ['links', 'oben', 'rechts']) {
      const zu = s.zu === t, seite = t !== 'oben';
      v['still_' + t] = zu ? ${M.stillerWeg.alpha} : 0;
      v['kette_' + t] = zu ? 1 : 0;
      v['auf_' + t] = zu ? 0 : 1;
      v['zuA_' + t] = zu ? 1 : 0;
      v['ober_' + t] = zu ? (seite ? ${M.maul.spalt.seite.ober} : ${M.maul.spalt.oben.ober}) : 0;
      v['unter_' + t] = zu ? (seite ? ${M.maul.spalt.seite.unter} : ${M.maul.spalt.oben.unter}) : 0;
      v['faden_' + t] = zu ? 0 : 1;
      v['staub_' + t] = s.staub === t;
      v['laedt_' + t] = s.laedt;
      v['bereit_' + t] = !s.laedt && !s.zu;
      v['wirkt_' + t] = !s.laedt && zu;
      v['leer_' + t] = !s.laedt && !!s.zu && !zu;
      v['zu_' + t] = () => { if (this.state.zu || this.state.laedt) return; this.setState({ zu: t, staub: t }); this.later('st', 900, { staub: null }); };
      for (const n of ['kopf', 'siegel']) { const r = R[t][n]; v[n + '_' + t + '_x'] = (r[0] - x0) * k; v[n + '_' + t + '_y'] = r[1] * k; v[n + '_' + t + '_w'] = Math.max(44, r[2] * k); v[n + '_' + t + '_h'] = Math.max(44, r[3] * k); }
    }
    v.zeigen = () => { this.setState({ proph: true }); this.later('pr', ${M.prophezeiung.dauerS * 1000}, { proph: false }); };
    v.welle = () => { const open = this.state.zu; this.setState({ zu: null, laedt: true, proph: false, staub: open }); this.later('st', 900, { staub: null }); this.later('ld', ${M.siegel.ladenS * 1000}, { laedt: false }); };
    v.text = s.laedt ? 'Die Siegel laden' : s.zu ? 'Tor ' + s.zu + ' ist zu. Sein Weg ist still.' : 'Tippe ein Maul oder Siegel: ein Tor je Welle';
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', tpl);
fs.writeFileSync(OUT + 'Quer.dc.html', `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Handy quer</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet><style>body{margin:0}</style></helmet>
<div style="width: 844px; height: 390px"><dc-import name="Main" device="quer" hint-size="844px,390px"></dc-import></div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":844,"height":390}}'>
class Component extends DCLogic { renderVals(){ return {}; } }
</script>
</body>
</html>
`);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: '2026-12-24T23:00:00Z' }, title: 'Akt III: Drei Tore, eine Prophezeiung', launch: { view: 'canvas' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 800, title: 'Desktop', is_interactive: true }, 'Quer.dc.html': { x: 0, y: 920, w: 844, h: 390, title: 'Handy quer', is_interactive: true } }, order: ['Main.dc.html', 'Quer.dc.html'], notes: {}, designSystems: [] }));
console.log('Main', tpl.length, 'braces in figures', /\{\{[^ ]/.test(u + e + o));
