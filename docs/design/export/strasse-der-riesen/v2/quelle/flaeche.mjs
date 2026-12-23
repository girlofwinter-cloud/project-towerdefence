// Zeichenflächen für Claude Design: Szene (Asset) + Figuren inline mit denselben Werten wie motion.json
import fs from 'fs';
import { P } from './figuren.mjs';
const D = new URL('../', import.meta.url).pathname; const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const M = JSON.parse(fs.readFileSync(D + 'strasse-der-riesen-motion.json'));
const ID = { scene: '/_blob/a0b7ebc8316af9948ff430c9127bbddd', tuerme: '/_blob/0756f6ed0bced86053337d3a1a9a2519', gegner: '/_blob/57dc9bab5535bc398bcd70c3ed64c186' };
const inner = (n) => fs.readFileSync(D + `figures/${n}.svg`, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '').replace(/<!--[^>]*-->/g, '').trim();
let fig = '';
for (const list of Object.values(P)) for (const [n, x, y, cls, ph, fl] of list) {
  const k = M.skalierung[cls] || 1;
  let body = `<g class="${cls}" style="animation-delay:${-ph}s">${inner(n)}</g>`;
  if (cls === 'kreisen') body = `<g class="kx"><g class="ky">${body}</g></g>`;
  fig += `<g transform="translate(${x} ${y}) scale(${(fl ? -1 : 1) * k} ${k})">${body}</g>`;
}
const W = M.wolken;
const wolken = W.ellipsen.map(([x, y, rx, ry], i) => `<g class="wolke" style="animation-delay:${-i * 23}s"><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${W.farbe}" opacity="${W.deckkraft}"/><ellipse cx="${x + rx * 0.35}" cy="${y - ry * 0.3}" rx="${rx * 0.6}" ry="${ry * 0.7}" fill="${W.farbe}" opacity="${W.deckkraft * 0.7}"/></g>`).join('');
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const K = M.kreisen;
const css = `
body{margin:0}
.flackern{animation:flack ${M.flackern.periodeS / 2}s ease-in-out infinite alternate}
.glanz{animation:glanz ${M.glanz.periodeS / 2}s ease-in-out infinite alternate}
.ring{animation:ring ${M.ring.periodeS}s ease-out infinite}
.auge{animation:auge ${M.auge.periodeS / 2}s ease-in-out infinite alternate}
.rauch{animation:rauch ${M.rauch.periodeS}s linear infinite}
.funke{opacity:0;animation:funke ${M.funke.periodeS}s linear infinite}
.blitzen{opacity:0;animation:blitzen ${M.blitzen.periodeS}s ease-in-out infinite}
.pick{animation:pick ${M.pick.periodeS}s ease-in-out infinite}
.gluehen{animation:gluehen ${M.gluehen.periodeS / 2}s ease-in-out infinite alternate}
.kx{animation:kx ${K.periodeS / 2}s ease-in-out infinite alternate}
.ky{animation:ky ${K.periodeS / 2}s ease-in-out ${-K.periodeS / 4}s infinite alternate}
.kreisen{animation:fluegel ${K.fluegelPeriodeS / 2}s ease-in-out infinite alternate}
.wolke{animation:wolke 70s linear infinite}
@keyframes flack{from{transform:scale(1,1)}to{transform:scale(.9,1.14)}}
@keyframes glanz{from{opacity:.1}to{opacity:1}}
@keyframes ring{0%{transform:scale(.35);opacity:.8}100%{transform:scale(1.05);opacity:0}}
@keyframes auge{from{opacity:.55;transform:scale(.92)}to{opacity:1;transform:scale(1.08)}}
@keyframes rauch{0%{transform:translate(0,0) scale(.5);opacity:0}15%{opacity:.85}100%{transform:translate(-28px,-92px) scale(1.5);opacity:0}}
@keyframes funke{0%{opacity:1;transform:scale(.5)}8%{opacity:1;transform:translateY(-6px) scale(1.15)}16%,100%{opacity:0;transform:translateY(-6px) scale(.5)}}
@keyframes blitzen{0%,100%{opacity:0;transform:scale(.45)}11%{opacity:1;transform:scale(1.35)}22%{opacity:0;transform:scale(.45)}}
@keyframes pick{0%,30%,55%,100%{transform:rotate(0)}40%,70%{transform:rotate(24deg)}}
@keyframes gluehen{from{opacity:.1;transform:translate(-7px,-5px)}to{opacity:1;transform:translate(7px,5px)}}
@keyframes kx{from{transform:translateX(-${K.radiusPx[0] / K.scale}px)}to{transform:translateX(${K.radiusPx[0] / K.scale}px)}}
@keyframes ky{from{transform:translateY(-${K.radiusPx[1] / K.scale}px)}to{transform:translateY(${K.radiusPx[1] / K.scale}px)}}
@keyframes fluegel{from{transform:scaleX(1)}to{transform:scaleX(.82)}}
@keyframes wolke{from{transform:translate(-480px,160px)}to{transform:translate(630px,-210px)}}
@media (prefers-reduced-motion:reduce){.flackern,.glanz,.ring,.auge,.rauch,.funke,.blitzen,.pick,.gluehen,.kx,.ky,.kreisen,.wolke{animation:none}.ring,.rauch,.funke,.blitzen,.wolke,.kx{display:none}.auge{opacity:.6}}
`;
const head = (title, style) => `<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<title>${title}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n<style>${style}</style>\n</helmet>\n`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const layer = (body) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="${full}" aria-hidden="true">${body}</svg>`;
fs.writeFileSync(OUT + 'Szene.dc.html', head('Straße der Riesen Szene', css) + `<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#718140">
<img src="${ID.scene}" alt="Straße der Riesen: Riesenkopf mit erleuchtetem Auge, zwei Statuenfüße, Bronzeschild, goldener Blitz, Riesenhand und Helm" style="${full}">
${layer(fig + wolken)}
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ false }}"><img src="${ID.gegner}" alt="Gegner aus Akt III auf dem Weg" style="${full}"></sc-if>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Türme auf allen Bauplätzen rund um die Hindernisse" style="${full}"></sc-if>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}">${layer(`<path d="${grid}" stroke="#000" stroke-opacity=".4" stroke-width="1" fill="none"/>`)}</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["Szene","Türme","Gegner","Türme und Gegner"],"default":"Szene"},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  renderVals() {
    const a = this.props.ansicht ?? 'Szene';
    return { showRaster: this.props.raster === true || this.props.raster === 'true', showTuerme: a === 'Türme' || a === 'Türme und Gegner', showGegner: a === 'Gegner' || a === 'Türme und Gegner' };
  }
}
</script>
</body>
</html>
`);
const place = (W, H) => { const k = H / 660, x0 = 450 - W / k / 2; return `position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})`; };
const wrap = (file, title, W, H) => fs.writeFileSync(OUT + file, head(title, 'body{margin:0}') + `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#718140">
<div style="${place(W, H)}"><dc-import name="Szene" ansicht="Szene" raster="{{ false }}" hint-size="1580px,680px"></dc-import></div>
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
wrap('A1920.dc.html', 'Straße der Riesen 1920', 1920, 1080); wrap('A2560.dc.html', 'Straße der Riesen 2560', 2560, 1440); wrap('Handy844.dc.html', 'Straße der Riesen Handy', 844, 390);
// Main und Probe mit Umschaltern
const btn = 'min-width:120px;min-height:44px;padding:0 16px;border:3px solid #2b1a10;border-radius:12px;font:700 16px system-ui,sans-serif;cursor:pointer;color:#2b1a10';
const interaktiv = (file, title, start, raster) => fs.writeFileSync(OUT + file, head(title, 'body{margin:0}') + `<div style="position:relative;width:1280px;height:860px;overflow:hidden;background:#2b1a10">
<div style="position:relative;width:1280px;height:800px;overflow:hidden"><div style="${place(1280, 800)}"><dc-import name="Szene" ansicht="{{ ansicht }}" raster="{{ raster }}" hint-size="1580px,680px"></dc-import></div></div>
<div style="display:flex;gap:12px;justify-content:center;align-items:center;height:60px">
<sc-for list="{{ knoepfe }}" as="k" hint-placeholder-count="5"><button type="button" onClick="{{ k.pick }}" aria-pressed="{{ k.on }}" style="${btn};background:{{ k.bg }}">{{ k.name }}</button></sc-for>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":860}}'>
class Component extends DCLogic {
  renderVals() {
    const ansicht = this.state?.ansicht ?? '${start}';
    const raster = this.state?.raster ?? ${raster};
    const knoepfe = ['Szene', 'Türme', 'Gegner', 'Türme und Gegner'].map((name) => ({ name, on: name === ansicht, bg: name === ansicht ? '#f0d074' : '#f6e8cd', pick: () => this.setState({ ansicht: name }) }));
    knoepfe.push({ name: 'Raster', on: raster, bg: raster ? '#f0d074' : '#f6e8cd', pick: () => this.setState({ raster: !raster }) });
    return { ansicht, raster, knoepfe };
  }
}
</script>
</body>
</html>
`);
interaktiv('Main.dc.html', 'Straße der Riesen Fassung 2', 'Szene', false);
interaktiv('Probe.dc.html', 'Turm-Probe', 'Türme', true);
const boards = {
  'Main.dc.html': { x: 0, y: 0, w: 1280, h: 860, title: 'Fassung 2 (1280x800)', is_interactive: true },
  'Probe.dc.html': { x: 1360, y: 0, w: 1280, h: 860, title: 'Turm-Probe', is_interactive: true },
  'A1920.dc.html': { x: 0, y: 980, w: 1920, h: 1080, title: '1920x1080' },
  'Handy844.dc.html': { x: 2000, y: 980, w: 844, h: 390, title: 'Handy 844x390' },
  'A2560.dc.html': { x: 0, y: 2180, w: 2560, h: 1440, title: '2560x1440' },
  'Szene.dc.html': { x: 0, y: 3740, w: 1580, h: 680, title: 'Ganze Szene mit Außenrand' },
};
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: '2026-12-23T12:00:00Z' }, title: 'Straße der Riesen – Fassung 2', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards), notes: {}, designSystems: [] }));
