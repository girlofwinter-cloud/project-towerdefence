// Aufruf aus der Repo-Wurzel (oder REPO=...). Fläche in Claude Design: Szene als Asset, bewegte Figuren inline mit den Werten aus motion.json.
import fs from 'fs';
import { motion, positions } from './figuren.mjs';
import { lines } from './weg.mjs';
import { D, inner } from './compose.mjs';
const OUT = (process.env.FLAECHE || D + 'flaeche/') + 'project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/3d775b59722cbc894d759a81168980ac', tuerme: '/_blob/62ba94b0cdef3a8cce3548ca302c1d9e', probe: '/_blob/f00f60f6f8fe762941316cb4b2a17290', raster: '/_blob/5eb2b1bd24f234e9e0285ca576d94962', insel: '/_blob/d5687a48b8538ac8f2dc61fb09db904c' };
const fig = (n) => inner(D + `figures/${n}.svg`).trim().replace(/\n/g, '');
const f1 = (n) => Math.round(n * 10) / 10;
let o = '';
for (const [k, list] of Object.entries(positions)) {
  if (k === '_info' || k === 'spiegel') continue;
  for (const [n, x, y, cls, d = 0, sc = 1] of list) o += `<g transform="translate(${x} ${y}) scale(${sc})"><g class="${cls}" style="animation-delay:${-d}s">${fig(n)}</g></g>`;
}
// Spiegelbild in Streifen
const M = motion.spiegel, [vx, vy, vw, vh] = M.viewBox, sw = vw / M.streifen;
const [, px, py] = positions.spiegel[0];
let sp = `<g transform="translate(${px} ${py})">`;
for (let i = 0; i < M.streifen; i++) sp += `<clipPath id="st${i}"><rect x="${f1(vx + i * sw)}" y="${vy}" width="${f1(sw + 0.3)}" height="${vh}"/></clipPath><g class="strip ${i % 2 ? 'so' : 'se'}" style="animation-delay:${-i * M.phaseJeStreifenS}s"><g class="bruch ${i % 2 ? 'bo' : 'be'}"><g clip-path="url(#st${i})">${fig('spiegelbild')}</g></g></g>`;
for (let i = 0; i < 3; i++) sp += `<ellipse class="ring" style="animation-delay:${i * 0.25}s" rx="120" ry="36" fill="none" stroke="#eafff2" stroke-width="3"/>`;
sp += '</g>';
// Schalen
const W = motion.schalen.wasser, G = motion.schalen.fuellsteine;
const bowl = (key, p) => {
  const b = motion.schalen[key];
  let gems = '';
  G.orte.forEach(([x, y], i) => { gems += b.form === 'Raute' ? `<path d="M${x} ${y - 5.4}L${x + 4.6} ${y}L${x} ${y + 5.4}L${x - 4.6} ${y}Z" fill="{{ ${p}.g${i} }}" stroke="#2b1a10" stroke-width="1.6"/>` : `<circle cx="${x}" cy="${y}" r="4.6" fill="{{ ${p}.g${i} }}" stroke="#2b1a10" stroke-width="1.6"/>`; });
  const still = `<g transform="translate(${b.x} ${b.y})" style="display:{{ ${p}.stillD }}">${fig(`schale-${b.figur}`)}<g class="wasser"><ellipse cx="0" cy="{{ ${p}.wy }}" rx="{{ ${p}.wrx }}" ry="{{ ${p}.wry }}" fill="#59cfc6" stroke="#2b1a10" stroke-width="1.6"/></g>${fig(`schale-${b.figur}-vorn`)}</g>`;
  const kipp = `<g transform="translate(${b.x} ${b.y})" style="display:{{ ${p}.kippD }}">${fig(`schale-${b.figur}-kipp`)}<g class="guss ${key}">${fig(`guss-${b.figur}`)}</g></g>`;
  const ui = `<g transform="translate(${b.x} ${b.y})" style="display:{{ ${p}.stillD }}">${gems}<g style="display:{{ ${p}.vollD }}"><g class="vollring"><ellipse cy="10" rx="72" ry="39" fill="none" stroke="#2b1a10" stroke-width="7"/><ellipse cy="10" rx="72" ry="39" fill="none" stroke="${b.farbe}" stroke-width="4"/><ellipse cy="10" rx="72" ry="39" fill="none" stroke="#fffbe0" stroke-width="1.4"/></g><g transform="translate(0 ${b.figur === 'oben' ? 40 : -34})"><g class="tropf">${fig('tropfen')}</g></g>${motion.schalen.voll.glitzer.orte.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="funkeln" style="animation-delay:${-i * 0.7}s">${fig('glitzer')}</g></g>`).join('')}</g></g>`;
  return { body: still + kipp, ui };
};
// Schwallkrone entlang des Stegs vom Zusammentreffen (x 670) zur Gabelung (x 190)
const lanePath = (cl) => { const P = cl.filter(([x]) => x >= 190 && x <= 670).reverse(); return 'M' + P.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L'); };
let schwall = '';
lines.forEach((cl, i) => {
  const key = i ? 'unten' : 'oben';
  schwall += `<g style="display:{{ ${key}.kippD }}">`;
  for (let k = 5; k >= 0; k--) schwall += `<g class="schwall" style="offset-path:path('${lanePath(cl)}');animation-delay:${(0.12 + k * 0.05).toFixed(2)}s">${fig(k ? 'schwall-spur' : 'schwall-krone')}</g>`;
  schwall += '</g>';
});
const A = bowl('oben', 'oben'), B = bowl('unten', 'unten');
const css = `.kringel{animation:kr 3.2s ease-in-out infinite alternate}@keyframes kr{from{transform:translateX(-4px);opacity:.35}to{transform:translateX(4px);opacity:1}}
.funkeln{animation:fu 2.6s ease-in-out infinite}@keyframes fu{0%,60%,100%{transform:scale(.2);opacity:0}80%{transform:scale(1);opacity:1}}
.fisch{animation:fi 7s ease-in-out infinite alternate}@keyframes fi{from{transform:translateX(-22px)}to{transform:translateX(22px)}}
.strom{animation:st .9s linear infinite}@keyframes st{0%{transform:translateY(0);opacity:0}30%{opacity:1}100%{transform:translateY(62px);opacity:0}}
.flackern{animation:fl .25s ease-in-out infinite alternate}@keyframes fl{to{transform:scale(.9,1.18)}}
.wimpel{animation:wi .65s ease-in-out infinite alternate}@keyframes wi{to{transform:scaleX(.84)}}
.kreisen{animation:kz 9s linear infinite}@keyframes kz{0%{transform:translate(36px,0)}25%{transform:translate(0,12px)}50%{transform:translate(-36px,0)}75%{transform:translate(0,-12px)}100%{transform:translate(36px,0)}}
.strip{animation:sp 4s ease-in-out infinite alternate}@keyframes sp{from{transform:translateY(-1.2px)}to{transform:translateY(1.2px)}}
.ring{opacity:0;transform:scale(.08,.11)}.pouring .ring{animation:ri 1.4s ease-out}@keyframes ri{0%{transform:scale(.08,.11);opacity:1}100%{transform:scale(1,1);opacity:0}}
.pouring .be{animation:be 1.6s ease-in-out}.pouring .bo{animation:bo 1.6s ease-in-out}
@keyframes be{0%,100%{transform:translate(0,0);opacity:1}35%{transform:translate(7px,11px);opacity:.45}65%{transform:translate(-5px,-7px);opacity:.65}}
@keyframes bo{0%,100%{transform:translate(0,0);opacity:1}35%{transform:translate(-7px,-11px);opacity:.45}65%{transform:translate(5px,7px);opacity:.65}}
.wasser{animation:wa 1.6s ease-in-out infinite alternate}@keyframes wa{to{transform:translateY(1px)}}
.vollring{animation:vr 1.2s ease-in-out infinite alternate;transform-origin:0 10px}@keyframes vr{to{transform:scale(1.07)}}
.tropf{animation:tr 1.2s ease-in infinite}@keyframes tr{0%{opacity:0}30%{opacity:1}100%{transform:translateY(14px);opacity:0}}
.guss.oben{animation:go .14s ease-out both}@keyframes go{from{clip-path:inset(0 0 100% 0)}to{clip-path:inset(0)}}.guss.unten{animation:gu .14s ease-out both}@keyframes gu{from{clip-path:inset(100% 0 0 0)}to{clip-path:inset(0)}}
.schwall{offset-rotate:reverse;offset-distance:0%;opacity:0;animation:sw 1s linear both}@keyframes sw{0%{offset-distance:0%;opacity:1}85%{opacity:1}100%{offset-distance:100%;opacity:0}}
@media (prefers-reduced-motion: reduce){.kringel,.funkeln,.fisch,.strom,.flackern,.wimpel,.kreisen,.strip,.wasser,.vollring,.tropf{animation:none}}`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" role="img" aria-label="Versunkene Hallen: zwei Götterfiguren halten Schalen über zwei Stege">${o}${sp}${schwall}${A.body}${B.body}</svg>`;
const uiSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true">${A.ui}${B.ui}</svg>`;
const grid = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none;display:{{ rasterD }}" aria-hidden="true"><path d="${d}" fill="none" stroke="#000" stroke-opacity=".35"/></svg>`; })();
const btn = (h, label) => `<button onClick="{{ ${h} }}" style="min-height:44px;padding:0 18px;border:3px solid #2b1a10;border-radius:10px;background:#f3dcc0;color:#2b1a10;font:700 15px system-ui,sans-serif;cursor:pointer">${label}</button>`;
const hit = (p, label, y) => `<button onClick="{{ ${p}.pour }}" aria-label="${label}" style="position:absolute;left:750px;top:${y}px;width:120px;height:80px;background:transparent;border:0;cursor:pointer"></button>`;
const main = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Versunkene Hallen</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{margin:0}
${css}
</style>
</helmet>
<div style="width:1580px;height:790px;background:#1a7f8e;position:relative;overflow:hidden;font-family:system-ui,sans-serif">
<div class="{{ cls }}" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<img src="${ID.scene}" alt="Tempelterrasse in der türkisen Lagune mit zwei Stegen" style="position:absolute;left:0;top:0;width:1580px;height:680px">
${svg}
<img src="${ID.tuerme}" alt="" style="position:absolute;left:0;top:0;width:1580px;height:680px;pointer-events:none;display:{{ tuermeD }}">
${uiSvg}
${grid}
${hit('oben', 'Obere Schale kippen', 60)}
${hit('unten', 'Untere Schale kippen', 540)}
</div>
<div style="position:absolute;left:16px;top:698px;display:flex;gap:12px;flex-wrap:wrap;align-items:center">
${btn('oben.pour', 'Obere Schale kippen (Rauten, Gold)')}
${btn('unten.pour', 'Untere Schale kippen (Kreise, Koralle)')}
${btn('fill', 'Beide füllen')}
${btn('tuerme', 'Türme an/aus')}
${btn('raster', 'Raster an/aus')}
<span style="color:#fff;font-size:15px;font-weight:700">Antippen oder Knopf. Voll = Ring und Tropfen. Laden hier 10 s (Spiel 35 s).</span>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1580,"height":790}}'>
class Component extends DCLogic {
  constructor(p) { super(p); this.state = { o: 1, u: 0.5, po: false, pu: false, tuerme: false, raster: false }; }
  componentDidMount() { this.t = setInterval(() => this.setState((s) => ({ o: s.po ? s.o : Math.min(1, s.o + 0.01), u: s.pu ? s.u : Math.min(1, s.u + 0.01) })), 100); }
  componentWillUnmount() { clearInterval(this.t); }
  pour(key) {
    const c = key === 'o' ? 'po' : 'pu';
    if (this.state[key] < 1 || this.state[c]) return;
    this.setState({ [c]: true, [key]: 0 });
    setTimeout(() => this.setState({ [c]: false }), 1600);
  }
  bowl(key, color) {
    const q = this.state[key], p = this.state[key === 'o' ? 'po' : 'pu'];
    const lerp = (a, b) => Math.round((a + (b - a) * q) * 10) / 10;
    const out = { pour: () => this.pour(key), stillD: p ? 'none' : 'inline', kippD: p ? 'inline' : 'none', vollD: q >= 1 ? 'inline' : 'none', wy: lerp(10, 1), wrx: lerp(20, 47), wry: lerp(4, 16.5) };
    for (let i = 0; i < 6; i++) out['g' + i] = i < Math.floor(q * 6 + 1e-6) ? color : '#8a7a64';
    return out;
  }
  renderVals() {
    return { oben: this.bowl('o', '#f2c14e'), unten: this.bowl('u', '#d0603c'), cls: (this.state.po || this.state.pu) ? 'pouring' : 'still', tuermeD: this.state.tuerme ? 'block' : 'none', rasterD: this.state.raster ? 'block' : 'none',
      fill: () => this.setState({ o: 1, u: 1 }), tuerme: () => this.setState({ tuerme: !this.state.tuerme }), raster: () => this.setState({ raster: !this.state.raster }) };
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', main);
const page = (name, title, w, h, body) => fs.writeFileSync(OUT + name, `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{margin:0}
</style>
</helmet>
<div style="width:${w}px;height:${h}px;position:relative;overflow:hidden;background:#fdf6e3;color:#2b1a10;font-family:system-ui,sans-serif">
${body}
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`);
const cap = (t) => `<p style="position:absolute;left:16px;bottom:12px;margin:0;font-size:16px;font-weight:700">${t}</p>`;
const img = (src, alt, x, y, w, h) => `<img src="${src}" alt="${alt}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px">`;
page('Probe.dc.html', 'Turm- und Gegner-Probe', 1288, 1000, img(ID.probe, 'Szene mit Gegnern und Türmen rund um Schalen, Becken und Treppe', 0, 0, 1288, 952) + cap('163 Bauplätze. Füllsteine und Ring liegen über den Türmen.'));
page('Raster.dc.html', 'Turm-Probe mit Kachelraster', 1288, 1000, img(ID.raster, 'Kachelraster mit Türmen rund um die großen Bauten', 0, 0, 1288, 952) + cap('Kachelraster 20 x 14 mit Türmen in den Reihen um Schalen, Becken und Treppe.'));
page('Referenz.dc.html', 'Referenz Insel', 1200, 860, img(ID.insel, 'Ortsbild Versunkene Hallen auf der Insel', 0, 0, 1200, 800) + cap('Stimmungsbild: Versunkene Hallen auf der Insel der Alten Welt.'));
// 844x390 und 1280x800 als Ausschnitte der Szene mit Ruhestand
const view = (W, H) => { const k = H / 660, vw = W / k; return { left: -(450 - vw / 2 + 340) * k, top: -10 * k, w: 1580 * k, h: 680 * k }; };
for (const [name, W, H] of [['Handy844', 844, 390], ['Desktop1280', 1280, 800]]) { const v = view(W, H); page(name + '.dc.html', `${W} x ${H}`, W, H, `<img src="${ID.scene}" alt="Szene bei ${W} x ${H}" style="position:absolute;left:${f1(v.left)}px;top:${f1(v.top)}px;width:${f1(v.w)}px;height:${f1(v.h)}px"><svg viewBox="-340 -10 1580 680" width="${f1(v.w)}" height="${f1(v.h)}" style="position:absolute;left:${f1(v.left)}px;top:${f1(v.top)}px" aria-hidden="true">${o.replace(/class="[^"]*"/g, '')}<g transform="translate(${px} ${py})">${fig('spiegelbild')}</g>${staticBowl('oben', 1)}${staticBowl('unten', 0.5)}</svg>`); }
function staticBowl(key, q) {
  const b = motion.schalen[key], lerp = (a, z) => f1(a + (z - a) * q);
  let gems = ''; G.orte.forEach(([x, y], i) => { const c = i < Math.floor(q * 6 + 1e-6) ? b.farbe : G.aus; gems += b.form === 'Raute' ? `<path d="M${x} ${y - 5.4}L${x + 4.6} ${y}L${x} ${y + 5.4}L${x - 4.6} ${y}Z" fill="${c}" stroke="#2b1a10" stroke-width="1.6"/>` : `<circle cx="${x}" cy="${y}" r="4.6" fill="${c}" stroke="#2b1a10" stroke-width="1.6"/>`; });
  const ring = q >= 1 ? `<ellipse cy="10" rx="72" ry="39" fill="none" stroke="#2b1a10" stroke-width="7"/><ellipse cy="10" rx="72" ry="39" fill="none" stroke="${b.farbe}" stroke-width="4"/>` : '';
  return `<g transform="translate(${b.x} ${b.y})">${fig(`schale-${b.figur}`)}<ellipse cy="${lerp(W.leer.y, W.voll.y)}" rx="${lerp(W.leer.rx, W.voll.rx)}" ry="${lerp(W.leer.ry, W.voll.ry)}" fill="#59cfc6" stroke="#2b1a10" stroke-width="1.6"/>${fig(`schale-${b.figur}-vorn`)}${gems}${ring}</g>`;
}
const boards = { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 790, title: 'Spielbild mit Animation', is_interactive: true }, 'Desktop1280.dc.html': { x: 0, y: 880, w: 1280, h: 800, title: '1280 x 800' }, 'Handy844.dc.html': { x: 1360, y: 880, w: 844, h: 390, title: 'Handy quer 844 x 390' }, 'Probe.dc.html': { x: 0, y: 1800, w: 1288, h: 1000, title: 'Turm- und Gegner-Probe' }, 'Raster.dc.html': { x: 1368, y: 1800, w: 1288, h: 1000, title: 'Turm-Probe mit Raster' }, 'Referenz.dc.html': { x: 1660, y: 0, w: 1200, h: 860, title: 'Referenz: Ortsbild Insel' } };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().slice(0, 19) + 'Z' }, title: 'Versunkene Hallen V1', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards), notes: {}, designSystems: [] }));
console.log(fs.readdirSync(OUT).map((f) => f + ' ' + fs.statSync(OUT + f).size));
