// Flaeche in Claude Design: bindet die Szene-SVG (Asset) ein, spielt die Werte aus motion.json ab.
import fs from 'fs';
import { D, inner, P, GRID } from './compose.mjs';
import { SAND, grains, density } from './sand.mjs';
const OUT = (process.env.FLAECHE || D + 'flaeche/') + 'project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/e4784f326c2d03dd987e699fa3fa6c90', tuerme: '/_blob/68857a8706acd61403f7f9dda0fd41aa', gegner: '/_blob/50607d372f09ec2701cf0629c27f9a6c' };
const M = JSON.parse(fs.readFileSync(D + 'strasse-der-riesen-motion.json'));
const fig = (n) => inner(D + `figures/${n}.svg`).trim();
let o = '';
for (const [k, list] of Object.entries(P())) {
  if (k === '_info') continue;
  for (const [i, [n, x, y, cls, delay = 0, sc = 1]] of list.entries()) {
    o += `<g transform="translate(${x} ${y}) scale(${sc})"><g class="${cls}${cls === 'kreisen' ? ' k' + i : ''}" style="animation-delay:${-delay}s">${cls === 'kreisen' ? `<g class="fluegel">${fig(n)}</g>` : fig(n)}</g></g>`;
  }
}
let rs = 7; const rnd = () => { rs = (rs * 1664525 + 1013904223) % 4294967296; return rs / 4294967296; };
const G = M.goldstaub;
for (let i = 0; i < G.anzahl; i++) o += `<circle class="staub" style="animation-delay:${-(rnd() * G.lebenS).toFixed(1)}s" cx="${(-300 + rnd() * 1500).toFixed(0)}" cy="${(20 + rnd() * 620).toFixed(0)}" r="${(G.radiusPx[0] + rnd()).toFixed(1)}" fill="${G.farbe}"/>`;
// Sandtreiben (CSS-Naeherung): jedes Korn treibt ein Stueck mit dem Wind, die Boee pulst als Deckkraft
const WEG = 240, rad = (SAND.richtungDeg * Math.PI) / 180;
let sand = '';
SAND.ebenen.forEach((L, i) => {
  for (const g of grains()[i]) {
    const dur = WEG / L.tempoPxProS, al = L.deckkraft;
    sand += `<g transform="translate(${(g.x - Math.cos(rad) * WEG / 2).toFixed(0)} ${(g.y - Math.sin(rad) * WEG / 2).toFixed(0)})" opacity="${al.toFixed(2)}"><g class="${g.thr > 0.35 ? 'boe2' : 'boe'}" style="animation-delay:${(g.x / 400 % SAND.boeS - SAND.boeS).toFixed(1)}s"><circle class="sand s${i}" style="animation-delay:${-((g.phase / 6.283) * dur).toFixed(1)}s" r="${g.size.toFixed(1)}" fill="${L.farbe}"/></g></g>`;
  }
});
const sandCss = SAND.ebenen.map((L, i) => `.s${i}{animation:sand ${(WEG / L.tempoPxProS).toFixed(1)}s linear infinite}`).join('') + `.boe{animation:boe ${SAND.boeS / 2}s ease-in-out infinite alternate}.boe2{animation:boe2 ${SAND.boeS / 2}s ease-in-out infinite alternate}
@keyframes sand{0%{transform:translate(0,0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translate(${(Math.cos(rad) * WEG).toFixed(0)}px,${(Math.sin(rad) * WEG).toFixed(0)}px);opacity:0}}
@keyframes boe{from{opacity:.5}to{opacity:1}}@keyframes boe2{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.sandschicht{display:none}.sand,.boe,.boe2{animation:none}}`;
const a = (cls, dur, extra = 'ease-in-out infinite alternate') => `.${cls}{animation:${cls} ${dur}s ${extra}}`;
const css = `
body{margin:0}
.flackern,.wimpel,.glut,.rauch,.funke,.wiegen,.fluegel{transform-box:fill-box}
.flackern{transform-origin:50% 100%}.wimpel{transform-origin:0% 100%}.glut,.rauch,.funke,.fluegel{transform-origin:50% 50%}.wiegen{transform-origin:50% 100%}
${a('flackern', M.flackern.periodeS / 1)}
${a('wimpel', M.wimpel.periodeS)}
${a('glut', M.glut.periodeS / 2)}
.rauch{animation:rauch ${M.rauch.periodeS}s linear infinite}
.funke{animation:funke ${M.funke.periodeS}s linear infinite;opacity:0}
.kreisen{animation:kreisen ${M.kreisen.periodeS}s linear infinite}
.fluegel{animation:fluegel ${M.kreisen.flugelPeriodeS / 2}s ease-in-out infinite alternate}
${a('wiegen', M.wiegen.periodeS / 2)}
.staub{animation:staub ${G.lebenS}s linear infinite;opacity:0}
@keyframes flackern{from{transform:scale(1,1)}to{transform:scale(.9,1.14)}}
@keyframes wimpel{from{transform:scaleX(1) skewY(0deg)}to{transform:scaleX(.86) skewY(3deg)}}
@keyframes glut{from{opacity:.55;transform:scale(.92)}to{opacity:1;transform:scale(1.08)}}
@keyframes rauch{0%{opacity:0;transform:translate(0,0) scale(.5)}30%{opacity:.85}100%{opacity:0;transform:translate(-14px,-44px) scale(1.4)}}
@keyframes funke{0%{opacity:0;transform:scale(.7)}8%{opacity:1;transform:scale(1.25)}18%,100%{opacity:0;transform:scale(.9)}}
@keyframes kreisen{0%{transform:translate(34px,0)}12.5%{transform:translate(24px,8.5px)}25%{transform:translate(0,12px)}37.5%{transform:translate(-24px,8.5px)}50%{transform:translate(-34px,0)}62.5%{transform:translate(-24px,-8.5px)}75%{transform:translate(0,-12px)}87.5%{transform:translate(24px,-8.5px)}100%{transform:translate(34px,0)}}
@keyframes fluegel{from{transform:scaleY(1)}to{transform:scaleY(.6)}}
@keyframes wiegen{from{transform:rotate(-${M.wiegen.winkelDeg}deg)}to{transform:rotate(${M.wiegen.winkelDeg}deg)}}
@keyframes staub{0%{opacity:0;transform:translate(0,0)}30%{opacity:.75}70%{opacity:.6}100%{opacity:0;transform:translate(-63px,27px)}}
@media (prefers-reduced-motion:reduce){.flackern,.wimpel,.glut,.rauch,.funke,.kreisen,.fluegel,.wiegen,.staub{animation:none}.rauch,.funke,.staub{display:none}}
${sandCss}
`;
const head = (title, extra = '') => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${extra || 'body{margin:0}'}</style>
</helmet>`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const szene = `${head('Strasse der Riesen Szene', css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#d8b45a">
<img src="${ID.scene}" alt="Strasse der Riesen: Wiese im spaeten Sonnenlicht mit zwei riesigen Fuessen des Heilers nebeneinander am oberen Bildrand, Steinkopf mit Licht, gestuerztem Rumpf, Saeulen und Bogen" style="${full}">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${o}<sc-if value="{{ showSand }}" hint-placeholder-val="{{ true }}"><g class="sandschicht">${sand}</g></sc-if></svg>
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ false }}"><img src="${ID.gegner}" alt="Gegner auf den Wegen" style="${full}"></sc-if>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Tuerme auf allen Bauplaetzen rund um die Hindernisse" style="${full}"></sc-if>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true"><path d="${GRID}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/></svg></sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["Szene","Türme","Gegner","Türme und Gegner"],"default":"Szene"},"raster":{"editor":"boolean","default":false},"sand":{"editor":"boolean","default":true},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  renderVals() {
    const a = this.props.ansicht ?? 'Szene';
    return {
      showSand: this.props.sand !== false && this.props.sand !== 'false',
      showRaster: this.props.raster === true || this.props.raster === 'true',
      showTuerme: a === 'Türme' || a === 'Türme und Gegner',
      showGegner: a === 'Gegner' || a === 'Türme und Gegner',
    };
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Szene.dc.html', szene);
const boards = {};
const view = (name, title, W, H, x, y, ansicht, raster) => {
  const k = H / 660, x0 = 450 - W / k / 2;
  fs.writeFileSync(OUT + name, `${head(title)}
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#d8b45a">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<dc-import name="Szene" ansicht="${ansicht}" raster="{{ ${raster} }}" sand="{{ ${name !== 'Handy844.dc.html'} }}" hint-size="1580px,680px"></dc-import>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${W},"height":${H}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`);
  boards[name] = { x, y, w: W, h: H, title };
};
view('Main.dc.html', 'Desktop 1280x800 (animiert)', 1280, 800, 0, 0, 'Szene', 'false');
view('Probe.dc.html', 'Turm-Probe mit Gegnern und Raster', 1280, 800, 1360, 0, 'Türme und Gegner', 'true');
view('Gegner.dc.html', 'Lesbarkeit: Gegner auf den Wegen', 1280, 800, 2720, 0, 'Gegner', 'false');
view('A1920.dc.html', 'Desktop 1920x1080', 1920, 1080, 0, 920, 'Szene', 'false');
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 2000, 920, 'Szene', 'false');
boards['Szene.dc.html'] = { x: 2000, y: 1430, w: 1580, h: 680, title: 'Quelle: Szene-SVG mit Figuren (Tweaks: Ansicht, Raster)' };
view('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 0, 2220, 'Szene', 'false');
const canvas = { v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Straße der Riesen – Fassung 1', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -320, text: 'Straße der Riesen: Akt III, Karte 2 (Fassung 1, brieftreu)', kind: 'title1', maxW: 2640 },
    story: { x: 4080, y: 0, w: 560, text: 'Geschichte: Der Heiler-Koloss ist so groß, dass nur seine Füße auf die Karte passen. Pilger haben sie sich zu eigen gemacht: Leiter und Gerüst am rechten Knöchel, Treppe auf die linke Sandale, Laternen, Opferschälchen, ein Nest zwischen den Zehen, eine schlafende Katze, Ranken und Moos. Unten liegt der Steinkopf mit Licht.', fill: 'orange' },
    teile: { x: 4080, y: 330, w: 560, text: '76 Hindernis-Kacheln (Füße 39, dazu wieder Steinkopf und Donnerschild), 151 Bauplätze. Details an den Füßen kosten keine Bauplätze. Weg unverändert.', fill: 'teal' },
  },
  designSystems: [] };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify(canvas, null, 1));
console.log('Szene.dc', szene.length);
