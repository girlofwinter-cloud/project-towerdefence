import fs from 'fs';
const D = new URL('../', import.meta.url).pathname; const OUT = D + 'flaeche/project/';
const ID = { scene: '/_blob/414aade71a6ab07da8bcd95b8083d2b8', licht: '/_blob/7d7fac219a27fc934b5b13f3e979068b', tuerme: '/_blob/831c16d1cabeca0f653cf0f9d93c5c92', gegner: '/_blob/8fcd79a804a0f5024b56e5b1d79ea2ac' };
const inner = (n) => fs.readFileSync(D + `export/figures/${n}.svg`, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '').replace(/<g data-part="(\w+)">/g, '<g class="$1">').trim();
const P = JSON.parse(fs.readFileSync(D + 'export/karawanenrast-positions.json'));
const g = (cls, n, x, y, delay = 0, flip = false, extra = '') => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}"><g class="${cls}" style="animation-delay:${-delay}s${extra}">${inner(n)}</g></g>`;
let fig = '';
P.palmen.forEach(([n, x, y, c, d], i) => { fig += g('wedel', n, x, y, d, false, i === 1 ? ';animation-direction:alternate-reverse' : ''); });
fig += g('flackern', 'feuer-flamme', ...[P.feuer[0][1], P.feuer[0][2]]);
P.kamele.forEach(([n, x, y, c, d, fl], i) => { fig += g(`kamel k${i}`, n, x, y, 0, fl === 'flip'); });
P.laternen.forEach(([n, x, y, c, d]) => { fig += g('laterne', n, x, y, d); });
P.wimpel.forEach(([n, x, y]) => { fig += g('wimpel', n, x, y); });
P.wasserglanz.forEach(([n, x, y, c, d]) => { fig += g('glanz', n, x, y, d); });
P.sterne.forEach(([n, x, y, c, d]) => { fig += g('funkeln', n, x, y, d); });
P.dunst.forEach(([n, x, y, c, d]) => { fig += g('dunst', n, x, y, d); });
// Sandtreiben: Streifen in zwei Tiefen (Richtung rechts oben)
let rs = 7; const rnd = () => { rs = (rs * 1664525 + 1013904223) % 4294967296; return rs / 4294967296; };
let drift = '';
for (let i = 0; i < 22; i++) { const far = i < 14; const x = -300 + rnd() * 1450, y = 40 + rnd() * 620; const L = far ? 8 + rnd() * 6 : 14 + rnd() * 12; const dx = Math.cos(-36 * Math.PI / 180) * L, dy = Math.sin(-36 * Math.PI / 180) * L; drift += `<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><path class="${far ? 'sandh' : 'sandv'}" style="animation-delay:${-(rnd() * 12).toFixed(1)}s" d="M0 0l${dx.toFixed(1)} ${dy.toFixed(1)}" stroke="${far ? '#fff0c8' : '#ffe9a8'}" stroke-width="${far ? 1.4 : 1.8}" stroke-linecap="round" fill="none"/></g>`; }
const GRID = (() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })();
const css = `
body{margin:0}
.wedel,.flackern,.laterne,.wimpel,.kamel .kopf,.kamel .schwanz,.glanz,.funkeln,.dunst{transform-box:fill-box}
.wedel{transform-origin:50% 100%;animation:wedel 4.2s ease-in-out infinite alternate}
.flackern{transform-origin:50% 100%;animation:flack .5s ease-in-out infinite alternate}
.laterne{transform-origin:50% 0%;animation:schwing 3.4s ease-in-out infinite alternate}
.wimpel{transform-origin:0% 100%;animation:wehen 1.3s ease-in-out infinite alternate}
.kamel .kopf{transform-origin:20% 100%;animation:kauen 1.1s ease-in-out infinite alternate}
.kamel .schwanz{transform-origin:100% 0%;animation:wedeln 2.4s ease-in-out infinite alternate}
.kamel.k1 .kopf{animation-delay:-.8s}
.glanz{animation:glanz 3s ease-in-out infinite alternate}
.funkeln{transform-origin:50% 50%;animation:funkeln 2.4s ease-in-out infinite alternate}
.dunst{animation:dunst 8s ease-in-out infinite alternate}
.sandh{animation:sandh 12s linear infinite}
.sandv{animation:sandv 7s linear infinite}
@keyframes wedel{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}
@keyframes flack{from{transform:scale(1,1)}to{transform:scale(.9,1.14)}}
@keyframes schwing{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}
@keyframes wehen{from{transform:scaleX(1) skewY(0deg)}to{transform:scaleX(.86) skewY(3deg)}}
@keyframes kauen{from{transform:translateY(0) rotate(-1deg)}to{transform:translateY(-.9px) rotate(1.5deg)}}
@keyframes wedeln{from{transform:rotate(-5deg)}to{transform:rotate(9deg)}}
@keyframes glanz{from{opacity:.1}to{opacity:1}}
@keyframes funkeln{from{opacity:.25;transform:scale(.7)}to{opacity:1;transform:scale(1.15)}}
@keyframes dunst{from{transform:translateX(-14px) scaleX(1);opacity:.2}to{transform:translateX(14px) scaleX(1.5);opacity:.55}}
@keyframes sandh{0%{transform:translate(0,0);opacity:0}30%{opacity:.5}100%{transform:translate(168px,-122px);opacity:0}}
@keyframes sandv{0%{transform:translate(0,0);opacity:0}30%{opacity:.6}100%{transform:translate(210px,-152px);opacity:0}}
@media (prefers-reduced-motion:reduce){.wedel,.flackern,.laterne,.wimpel,.kamel .kopf,.kamel .schwanz,.glanz,.funkeln,.dunst,.sandh,.sandv{animation:none}.sandh,.sandv,.dunst{display:none}}
`;
const szene = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Karawanenrast Szene</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#e8954d">
<img src="${ID.scene}" alt="Karawanenrast: Wüste im Glutabend mit Steinhand, Oase, Lager, Felsbogen und Obelisk" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<sc-if value="{{ showLicht }}" hint-placeholder-val="{{ true }}"><img src="${ID.licht}" alt="Lichtkreise der sechs Laternen, Radius 2 Kacheln" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${fig}${drift}</svg>
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ false }}"><img src="${ID.gegner}" alt="Gegner Akt III auf dem Weg" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Türme auf allen Bauplätzen rund um die großen Bauten" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true"><path d="${GRID}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/></svg></sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["Szene","Türme","Gegner","Türme und Gegner"],"default":"Szene"},"raster":{"editor":"boolean","default":false},"lichtkreise":{"editor":"boolean","default":true},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  renderVals() {
    const a = this.props.ansicht ?? 'Szene';
    return {
      showLicht: (this.props.lichtkreise ?? true) !== false,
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
// Hüllen je Ansicht
const wrap = (name, title, W, H, left, top, k, ansicht, raster) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>body{margin:0}</style>
</helmet>
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#e8954d">
<div style="position:absolute;left:${left}px;top:${top}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k})">
<dc-import name="Szene" ansicht="${ansicht}" raster="{{ ${raster} }}" lichtkreise="{{ true }}" hint-size="1580px,680px"></dc-import>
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
`;
const V = (W, H) => { const k = H / 660, vw = W / k, x0 = 450 - vw / 2; return [-(x0 + 340) * k, -10 * k, k]; };
const out = (n, t, W, H, a, r) => { const [l, tp, k] = V(W, H); fs.writeFileSync(OUT + n, wrap(n, t, W, H, l.toFixed(2), tp.toFixed(2), k.toFixed(5), a, r)); };
out('Main.dc.html', 'Karawanenrast 1280x800', 1280, 800, 'Szene', 'false');
out('Probe.dc.html', 'Turm- und Gegner-Probe 1280x800', 1280, 800, 'Türme und Gegner', 'true');
out('A1920.dc.html', 'Karawanenrast 1920x1080', 1920, 1080, 'Szene', 'false');
out('A2560.dc.html', 'Karawanenrast 2560x1440', 2560, 1440, 'Szene', 'false');
out('Handy844.dc.html', 'Karawanenrast Handy 844x390', 844, 390, 'Szene', 'false');
const now = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
const canvas = { v: 3, createdOnFiles: { v: 1, at: now }, title: 'Karawanenrast · Akt III Karte 1', launch: { view: 'canvas' }, pages: [],
  boards: {
    'Main.dc.html': { x: 0, y: 0, w: 1280, h: 800, title: 'Desktop 1280x800 (Szene, animiert)' },
    'Probe.dc.html': { x: 1360, y: 0, w: 1280, h: 800, title: 'Probe: Türme (echt) und Gegner Akt III, Raster' },
    'A1920.dc.html': { x: 0, y: 920, w: 1920, h: 1080, title: 'Desktop 1920x1080' },
    'Handy844.dc.html': { x: 2000, y: 920, w: 844, h: 390, title: 'Handy quer 844x390' },
    'Szene.dc.html': { x: 2000, y: 1430, w: 1580, h: 680, title: 'Quelle: Szene-SVG + Figuren, Tweaks für Ansicht' },
    'A2560.dc.html': { x: 0, y: 2120, w: 2560, h: 1440, title: 'Desktop 2560x1440 (Außenrand)' },
  },
  order: ['Main.dc.html', 'Probe.dc.html', 'A1920.dc.html', 'Handy844.dc.html', 'Szene.dc.html', 'A2560.dc.html'],
  notes: {
    titel: { x: 0, y: -320, text: 'Karawanenrast: Akt III, Karte 1 (Variante 1, Glutabend)', kind: 'title1', maxW: 2640 },
    story: { x: 2700, y: 0, w: 560, text: 'Geschichte: Nyktar schickt sein Gefolge. Die Karawane rastet im Glutabend im Schatten zweier Riesenfinger; die Steinhand mit Unterarm ragt aus den Dünen. Sechs Laternen halten die Nacht in Schach, nur in ihren Lichtkreisen ist der Schattenläufer zu sehen.', fill: 'orange' },
    teile: { x: 2700, y: 330, w: 560, text: 'Neu gezeichnet: Dünen, Zelte, Kamele, Dattelpalmen, Steinhand mit Unterarm, Riesenfinger, Felsbogen, Obelisk, Riesenkrug, Riesentreppe, Händlerzelt, Krebspanzer, Säule, Kakteen. Übernommen: Lagerfeuer (Weihnachtsdorf), Laterne (Prop), Dunstband, Fußspuren. Erzählendes dazu: Riesenfinger mit Schatten, Karawane auf dem Kamm, Rippen eines Riesenkrebses, Runen auf der Steinhand.', fill: 'teal' },
  },
  designSystems: [] };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify(canvas, null, 1));
console.log('Szene', szene.length);
