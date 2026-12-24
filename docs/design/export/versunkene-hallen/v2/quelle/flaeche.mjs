// Flaeche in Claude Design: Szene-SVG als Asset, Figuren aus figures/ inline, Werte aus motion.json. Schalen antippbar.
import fs from 'fs';
import { POS, STEG } from './gen.mjs';
import { GRID } from './render.mjs';
const D = new URL('../', import.meta.url).pathname;
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/c35b9a70a038ab4d808b78c4f4854fd4', tuerme: '/_blob/a164c3ad0e1e4e7b0921003c6b90b8fa', gegner: '/_blob/a312b58908c1a9e62b27cd2e0c854035', insel: '/_blob/9a950eec92c559cd589f7da0ba21e90c' };
const M = JSON.parse(fs.readFileSync(D + 'hallen-v2-motion.json'));
const fig = (n) => fs.readFileSync(D + `figures/${n}.svg`, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '').trim();
const at = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const an = (cls, delay, body) => `<g class="${cls}" style="animation-delay:${-delay}s">${body}</g>`;
const iff = (v, body) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ true }}">${body}</sc-if>`;
let o = '';
// Spiegelbild in 7 Streifen
for (let i = 0; i < 7; i++) { const y = 286 + i * 12; o += `<svg x="286" y="${y}" width="248" height="12" viewBox="286 ${y} 248 12"><g class="{{ mirrorClass }}" style="animation-delay:${-(i * .45).toFixed(2)}s">${fig('spiegel')}</g></svg>`; }
POS.ring.forEach(([n, x, y], i) => o += at(x, y, an('ring', i * .5, fig(n))));
POS.schimmer.forEach(([n, x, y], i) => o += at(x, y, an('schimmer', i * .8, fig(n))));
// Waechter: Kopf, Arme, Schale in Steinhaenden
for (const [i, k] of ['oben', 'unten'].entries()) {
  const [, hx, hy] = POS.kopf[i], [, bx, by] = POS.schalen[i];
  const head = at(hx, hy, iff(`wach${i}`, fig(`kopf-${k}-wach`)) + iff(`zu${i}`, fig(`kopf-${k}`))), arms = fig(`arme-${k}`);
  let g = i ? arms + head : head + arms;
  g += iff(`still${i}`, at(bx, by, fig(`schale-${k}`)) + at(bx, by, `<g transform="{{ fill${i} }}">${fig('schale-wasser')}</g>`) + at(bx, by, fig(`schale-${k}-vorn`)));
  g += iff(`tilt${i}`, at(bx, by, fig(`schale-${k}-kipp`)));
  o += `<g class="wippe" style="animation-delay:${-i * 2.1}s">${g}</g>`;
}
POS.nebel.forEach(([n, x, y], i) => o += at(x, y, an('nebel', i * 1.7, fig(n))));
POS.rune.forEach(([n, x, y, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('rune', i * .6, fig(n))}</g>`);
// Stegwasser, Strahl
for (const [i, k] of ['oben', 'unten'].entries()) {
  const { d, len } = STEG[i], L = Math.ceil(len);
  const water = [['#1b5a6b', 29, .9], ['#2fc3bb', 25, .93], ['#8ff0dc', 11, .85]].map(([c, w, op]) => `<path class="flut" style="--l:${L}px;stroke-dasharray:${L} ${L + 60}" d="${d}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" fill="none" opacity="${op}"/>`).join('');
  const [n, gx, gy] = POS.guss[i];
  o += iff(`pour${i}`, `<g class="nass">${water}<path class="glanzlauf" d="${d}" stroke="#fff" stroke-width="2.4" stroke-dasharray="14 20" stroke-linecap="round" fill="none" opacity=".75"/><g class="kamm" style="offset-path:path('${d}')">${fig('schwall')}</g></g>`);
  o += iff(`tilt${i}`, at(gx, gy, `<g class="strahl">${fig(n)}<path class="fliess" d="M-4 ${i ? -8 : 8}V${i ? -84 : 98}M6 ${i ? -14 : 14}V${i ? -78 : 92}" stroke="#fff" stroke-width="2.6" stroke-dasharray="14 12" stroke-linecap="round" fill="none"/></g>`));
}
for (const [n, x, y] of POS.fall) o += at(x, y, an('fall', 0, fig(n)) + at(-10, 20, an('fall', .4, fig(n))) + at(9, 8, an('fall', .25, fig(n))));
POS.flamme.forEach(([n, x, y], i) => o += at(x, y, an('flamme', i * .17, fig(n))));
POS.feuer.forEach(([n, x, y], i) => o += at(x, y, an('feuer', i * .2, fig(n))));
POS.geist.forEach(([n, x, y]) => o += at(x, y, an('geist', 0, fig(n))));
POS.schlaefer.forEach(([n, x, y]) => o += at(x, y, an('traum', 0, fig(n))));
POS.glanz.forEach(([n, x, y], i) => o += at(x, y, an('glanz', i * .7, fig(n))));
POS.irrfunke.forEach(([n, x, y], i) => o += at(x, y, an('irr', i * .9, fig(n))));
POS.funken.forEach(([x, y], i) => { for (let j = 0; j < 3; j++) o += at(x + Math.round(Math.sin(i + j * 2) * 9), y, an('funke', (i * .37 + j / 3) % 1 * 3.4, fig(i % 2 ? 'funke-gold' : 'funke-tuerkis'))); });
// nach den Tuermen: Perlen, Bereit-Ring, Zeiger
let top = '';
for (const [i, k] of ['oben', 'unten'].entries()) {
  const [, bx, by] = POS.schalen[i];
  POS.perlen[k].forEach(([px, py], j) => top += at(px, py, iff(`p${i}${j}`, an('perle', 0, fig('perle-' + k))) + iff(`q${i}${j}`, fig('perle-aus'))));
  top += iff(`ready${i}`, at(bx, by, an('bereit', 0, fig('ring'))) + POS.tropfen[k].map(([x, y, a], j) => at(x, y, `<g class="zeig${i}" style="animation-delay:${-(2 - j) * .15}s">${a ? `<g transform="rotate(180)">${fig('zeiger-' + k)}</g>` : fig('zeiger-' + k)}</g>`)).join(''));
}
const css = `body{margin:0}
.ring,.bereit,.flamme,.feuer,.glanz,.perle{transform-box:fill-box;transform-origin:50% 50%}
.flamme,.feuer{transform-origin:50% 100%}
.wippe{animation:wippe ${M.waechter.periodeS / 2}s ease-in-out infinite alternate}
.ruhe{animation:ruhe ${M.spiegel.ruhe.P}s ease-in-out infinite}
.bruch{animation:bruch ${M.spiegel.bruch.P}s ease-in-out infinite}
.schimmer{animation:schimmer ${M.spiegel.schimmer.periodeS / 2}s ease-in-out infinite alternate}
.ring{animation:ring ${M.ring.periodeS}s ease-out infinite}
.bereit{animation:bereit ${M.ladung.bereitRing.periodeS}s ease-out infinite}
.zeig0{animation:zeig0 ${M.zeiger.periodeS}s ease-in-out infinite}
.zeig1{animation:zeig1 ${M.zeiger.periodeS}s ease-in-out infinite}
.perle{animation:perle .3s ease-out 1}
.flamme{animation:flamme ${M.laternen.periodeS}s ease-in-out infinite alternate}
.feuer{animation:feuer ${M.feuer.periodeS}s ease-in-out infinite alternate}
.glanz{animation:glanz ${M.glanz.periodeS}s linear infinite}
.irr{animation:irr ${M.irrfunke.periodeS}s linear infinite}
.fall{animation:fall ${M.fall.periodeS}s linear infinite}
.strahl{animation:strahl 1s linear both}
.fliess{animation:fliess .12s linear infinite}
.flut{animation:flut 1s linear both}
.nass{animation:nass 2.8s linear both}
.glanzlauf{animation:glanzlauf .28s linear infinite}
.kamm{offset-rotate:auto;animation:kamm 1s linear both}
.nebel{animation:nebel 9s ease-in-out infinite alternate}
.rune{animation:rune 2.25s ease-in-out infinite alternate}
.geist{animation:geist 1.6s ease-in-out infinite alternate}
.traum{animation:traum 14s ease-in-out infinite;opacity:0}
.funke{animation:funke 3.4s linear infinite;opacity:0}
@keyframes wippe{from{transform:translateY(0)}to{transform:translateY(2px)}}
@keyframes ruhe{0%,100%{transform:translateX(-${M.spiegel.ruhe.A}px)}50%{transform:translateX(${M.spiegel.ruhe.A}px)}}
@keyframes bruch{0%,100%{transform:translateX(-${M.spiegel.bruch.A}px)}50%{transform:translateX(${M.spiegel.bruch.A}px)}}
@keyframes schimmer{from{transform:translateX(-10px);opacity:.3}to{transform:translateX(10px);opacity:1}}
@keyframes ring{from{transform:scale(.7);opacity:.7}to{transform:scale(1.5);opacity:0}}
@keyframes bereit{from{transform:scale(1.6,2.4);opacity:.9}to{transform:scale(2.4,3.4);opacity:0}}
@keyframes zeig0{0%,100%{transform:translateY(0)}50%{transform:translateY(7px)}}
@keyframes zeig1{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes perle{from{transform:scale(1.6)}to{transform:scale(1)}}
@keyframes flamme{from{transform:scale(1)}to{transform:scale(1.15)}}
@keyframes feuer{from{transform:scale(1,1)}to{transform:scale(.92,1.16)}}
@keyframes glanz{0%,70%,100%{opacity:0;transform:scale(.4)}85%{opacity:1;transform:scale(1.1)}}
@keyframes irr{0%,100%{transform:translate(14px,0);opacity:.3}25%{transform:translate(0,8px);opacity:1}50%{transform:translate(-14px,0);opacity:.3}75%{transform:translate(0,-8px);opacity:1}}
@keyframes fall{0%{transform:translateY(0);opacity:0}30%{opacity:.9}100%{transform:translateY(40px);opacity:0}}
@keyframes strahl{0%{transform:scaleY(0)}12%,75%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}
@keyframes fliess{to{stroke-dashoffset:-26}}
@keyframes flut{from{stroke-dashoffset:var(--l)}to{stroke-dashoffset:0}}
@keyframes nass{0%,45%{opacity:1}100%{opacity:0}}
@keyframes glanzlauf{to{stroke-dashoffset:-34}}
@keyframes kamm{0%{offset-distance:0%;opacity:1}92%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes nebel{from{transform:translate(-36px,-3px);opacity:.6}to{transform:translate(36px,3px);opacity:1}}
@keyframes rune{from{opacity:.15}to{opacity:.85}}
@keyframes geist{from{opacity:.35;transform:translateY(0)}to{opacity:1;transform:translateY(-3px)}}
@keyframes traum{0%,70%,100%{opacity:0}80%,90%{opacity:1}}
@keyframes funke{0%{opacity:0;transform:translate(0,0) scale(1.15)}20%{opacity:1}100%{opacity:0;transform:translate(6px,-58px) scale(.55)}}
button.guss{position:absolute;background:transparent;border:0;border-radius:40px;cursor:pointer;padding:0}
button.guss:focus-visible{outline:4px solid #ffe8a0}
@media (prefers-reduced-motion:reduce){g,path{animation:none!important}.irr,.fall,.ring,.glanz,.bereit,.funke{display:none}.rune{opacity:.6}}`;
const head = (title, style = 'body{margin:0}') => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${style}</style>
</helmet>`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
fs.writeFileSync(OUT + 'Szene.dc.html', `${head('Mondwache Szene', css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#0f3a57">
<img src="${ID.scene}" alt="Versunkene Hallen bei Nacht: Tempelinsel in leuchtender Lagune, zwei Waechter, die ihre Schalen in riesigen Steinhaenden halten, Nebel und Funken, Spiegelbecken mit sechs Thronen, Tempeltor rechts" style="${full}">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${o}</svg>
${iff('showGegner', `<img src="${ID.gegner}" alt="Gegner auf den Stegen" style="${full};pointer-events:none">`)}
${iff('showTuerme', `<img src="${ID.tuerme}" alt="Tuerme auf Bauplaetzen rund um Waechter, Spiegel, Tempel und Buchten" style="${full};pointer-events:none">`)}
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true">${top}</svg>
${iff('showRaster', `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true"><path d="${GRID}" stroke="#000" stroke-opacity=".45" stroke-width="1" fill="none"/></svg>`)}
<button class="guss" aria-label="Obere Schale kippen" onClick="{{ tip0 }}" style="left:744px;top:10px;width:132px;height:126px"></button>
<button class="guss" aria-label="Untere Schale kippen" onClick="{{ tip1 }}" style="left:744px;top:536px;width:132px;height:126px"></button>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["Szene","Türme","Gegner","Türme und Gegner"],"default":"Szene"},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  state = { charge: [1, 1], pour: [false, false], tilt: [false, false] };
  componentDidMount() {
    this.timer = setInterval(() => {
      if (this.state.charge[0] >= 1 && this.state.charge[1] >= 1) return;
      this.setState({ charge: this.state.charge.map((c, i) => this.state.pour[i] ? c : Math.min(1, c + 0.025)) });
    }, 200);
  }
  componentWillUnmount() { clearInterval(this.timer); (this.ts || []).forEach(clearTimeout); }
  set(key, i, v) { this.setState((s) => { const a = s[key].slice(); a[i] = v; return { [key]: a }; }); }
  tip(i) {
    if (this.state.charge[i] < 1 || this.state.pour[i]) return;
    this.set('charge', i, 0); this.set('pour', i, true); this.set('tilt', i, true);
    (this.ts = this.ts || []).push(setTimeout(() => this.set('tilt', i, false), 1000), setTimeout(() => this.set('pour', i, false), 2800));
  }
  renderVals() {
    const a = this.props.ansicht ?? 'Szene';
    const { charge, pour, tilt } = this.state;
    const v = {
      showRaster: this.props.raster === true || this.props.raster === 'true',
      showTuerme: a === 'Türme' || a === 'Türme und Gegner',
      showGegner: a === 'Gegner' || a === 'Türme und Gegner',
      mirrorClass: pour[0] || pour[1] ? 'bruch' : 'ruhe',
      tip0: () => this.tip(0), tip1: () => this.tip(1),
    };
    for (let i = 0; i < 2; i++) {
      const c = charge[i];
      v['wach' + i] = c >= 1; v['zu' + i] = c < 1; v['ready' + i] = c >= 1;
      v['pour' + i] = pour[i]; v['tilt' + i] = tilt[i]; v['still' + i] = !tilt[i];
      v['fill' + i] = 'translate(0 ' + ((9 - 8 * c) * .9).toFixed(1) + ') scale(' + (c > 0 ? (.45 + .55 * c) * .9 : 0).toFixed(3) + ')';
      for (let j = 0; j < 5; j++) { v['p' + i + j] = c >= (j + 1) / 5 - 0.001; v['q' + i + j] = !v['p' + i + j]; }
    }
    return v;
  }
}
</script>
</body>
</html>
`);
const boards = {};
const view = (name, title, W, H, x, y, ansicht, raster, inter) => {
  const k = H / 660, x0 = 450 - W / k / 2;
  fs.writeFileSync(OUT + name, `${head(title)}
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#0f3a57">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<dc-import name="Szene" ansicht="${ansicht}" raster="{{ ${raster} }}" hint-size="1580px,680px"></dc-import>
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
  boards[name] = { x, y, w: W, h: H, title, ...(inter ? { is_interactive: true } : {}) };
};
view('Main.dc.html', 'Desktop 1280x800: Schalen antippen (Play)', 1280, 800, 0, 0, 'Szene', 'false', true);
view('Probe.dc.html', 'Turm-Probe mit Raster (153 Bauplätze)', 1280, 800, 1360, 0, 'Türme', 'true', true);
view('Gegner.dc.html', 'Lesbarkeit: Gegner auf den Stegen', 1280, 800, 2720, 0, 'Gegner', 'false', true);
view('A1920.dc.html', 'Desktop 1920x1080', 1920, 1080, 0, 920, 'Szene', 'false', true);
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 2000, 920, 'Szene', 'false', true);
fs.writeFileSync(OUT + 'Referenz.dc.html', `${head('Referenz Inselbild')}
<div style="position:relative;width:880px;height:640px;overflow:hidden">
<img src="${ID.insel}" alt="Versunkene Hallen auf der Insel Die Alte Welt" style="width:880px;height:640px">
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":880,"height":640}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`);
boards['Referenz.dc.html'] = { x: 2924, y: 920, w: 880, h: 640, title: 'Referenz: Ortsbild auf der Insel' };
boards['Szene.dc.html'] = { x: 2000, y: 1680, w: 1580, h: 680, title: 'Quelle: Szene-SVG mit Figuren (Tweaks: Ansicht, Raster)', is_interactive: true };
view('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 0, 2480, 'Szene', 'false', false);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Versunkene Hallen V2 – Die Mondwache', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -330, text: 'Versunkene Hallen V2: Die Mondwache', kind: 'title1', maxW: 2640 },
    story: { x: 4080, y: 0, w: 560, text: 'Geschichte: Über der Lagune ist Nacht, im Spiegel ist noch Tag. Dort steht der Tempel heil und alle sechs Throne sind besetzt, oben warten nur fünf neben einem leeren Sockel. Zwei Wächter stehen bis zum Kinn im Wasser und tragen die Schalen auf dem Kopf. Ist eine Schale voll, schlagen sie die Augen auf.', fill: 'orange' },
    bedienung: { x: 4080, y: 340, w: 560, text: 'Runde 2. Main auf Play: Waechter antippen. Die Steinhaende kippen die Schale, ein Strahl faellt auf den Steg, das Wasser fuellt den ganzen Steg zwischen Gabelung und Treffpunkt (Front laeuft von rechts nach links), das Spiegelbild zerbricht. Neu: Nebel, Funken, leuchtende Runen, Geisterthron auf dem leeren Sockel.', fill: 'teal' },
  }, designSystems: [] }, null, 1));
