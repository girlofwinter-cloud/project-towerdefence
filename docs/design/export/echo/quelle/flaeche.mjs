// Flaeche in Claude Design: Szene-SVG als Asset, Figuren aus figures/ inline, Werte aus motion.json. Antippbar.
import fs from 'fs';
import { POS, free, SPINE_L } from './gen.mjs';
const D = new URL('../', import.meta.url).pathname;
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const B = (h) => '/_blob/' + h;
const ID = { scene: B('68900dc909a1d06a2deb606b92494cfe'), turm: B('7e6a2fb9eb41e055f1104e456cada7ae'), mech: B('dfdc8549fa14667588459d5cef280110'), orakel: B('5b088a985db1fb49fc538082da618c10'),
  arrow: B('6a53b368cd4a3129c0577cebc591ffc4'), cannon: B('a09bf4375a3d8c23b72bbbfdeb049301'), frost: B('4edb544329b85e129a24d446cdb8e95c'), sniper: B('693f1dc7689c5457b56f458acafe779c'), lightning: B('f6fc117b3161d1d657904fe84c68af7d'),
  'echo-arrow': B('6d33fb57863d8fa9f43b143063dc4350'), 'echo-cannon': B('2f9060e567e9315fb32acb9502604da1'), 'echo-frost': B('7141a3da638a10a3fa802438bbf41bf0'), 'echo-sniper': B('3eae56db24522e063d47e6b292d7a981'), 'echo-lightning': B('9dc24743676abf5252c48fe3117bc253') };
const M = JSON.parse(fs.readFileSync(D + 'echo-motion.json'));
const G = JSON.parse(fs.readFileSync(D + 'sprites/gegner.json'));
const fig = (n) => fs.readFileSync(D + `figures/${n}.svg`, 'utf8').replace(/^<svg[^>]*>\n?/, '').replace(/<\/svg>\s*$/, '').trim();
const VB = 'viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;overflow:hidden;pointer-events:none"';
const at = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const an = (cls, delay, body, extra = '') => `<g class="${cls}" style="animation-delay:${(-delay).toFixed(2)}s${extra}">${body}</g>`;
// HTML-Traeger mit Figur um den Ursprung (Rahmen-px -> Bild-px: +340, +10)
const spr = (body, cls = '', style = '') => `<svg class="${cls}" width="2" height="2" viewBox="0 0 2 2" style="position:absolute;left:0;top:0;overflow:visible;${style}">${body}</svg>`;
const P0 = (x, y) => `position:absolute;left:${x + 340}px;top:${y + 10}px;width:0;height:0`;

// ---------- Stimmungseffekte (unter den Tuermen) ----------
let o = '';
POS['tuch-rot'].forEach(([x, y]) => o += at(x, y, an('tuch', 0, fig('tuch-rot'))));
POS['tuch-blau'].forEach(([x, y]) => o += at(x, y, an('tuch', 1.1, fig('tuch-blau'))));
POS.taube.forEach(([n, x, y], i) => o += `<g transform="translate(${x} ${y}) scale(${i % 2 ? -1 : 1} 1)">${an('pick', i * .53, fig(n))}</g>`);
o += at(POS.eule[0], POS.eule[1], an('eule', 0, fig('eule-auge')));
// Ruf und Antwort: links ruft, rechts kommt es verspaetet an
const calls = [[...POS['ruf-ring'].maskeLinks, 1, 0], [...POS['ruf-ring'].maskeRechts, -1, M.rufRing.echoVerzugS], [...POS['ruf-ring'].riesinLinks, 1, 1.8]];
for (const [x, y, dir, d] of calls) for (let i = 0; i < M.rufRing.ringe; i++) o += `<g transform="translate(${x} ${y}) scale(${dir} 1)"><g class="ruf" style="animation-delay:${(d + i * M.rufRing.abstandS).toFixed(2)}s">${fig('ruf-ring')}</g></g>`;
for (let i = 0; i < 2; i++) o += `<g transform="translate(450 550)">${an('kreis', i * 1.4, fig('kreis'))}</g>`;
POS.glanz.forEach(([x, y], i) => o += at(x, y, an('glanz', i * .7, fig('glanz'))));
POS.flirren.forEach(([x, y], i) => o += at(x, y, an('flirr', i * .9, fig('flirren'))));
POS.falter.forEach(([x, y], i) => o += at(x, y, an('falter', i * 1.6, an('fluegel', 0, fig('falter')))));

// ---------- Gegner ----------
const toPath = (pts) => 'M' + pts.map(([x, y]) => `${(x + 340).toFixed(1)} ${(y + 10).toFixed(1)}`).join('L');
const wegL = toPath(SPINE_L), wegR = toPath(SPINE_L.map(([x, y]) => [900 - x, y]));
const enemy = (n) => { const g = G[n], k = .62, w = g.w * k, h = g.h * k; return `<svg x="${-w / 2}" y="${14 - h}" width="${w}" height="${h}" viewBox="0 0 ${g.w} ${g.h}" overflow="visible">${g.svg}</svg>`; };
const horde = [['hoplit', wegL, 0], ['hoplit', wegL, 1.4], ['golem', wegL, 8], ['amazone', wegL, 14], ['satyr', wegL, 21], ['minotaur', wegL, 27], ['hoplit', wegR, .7], ['zentaur', wegR, 6], ['harpy', wegR, 13], ['talos', wegR, 20], ['hoplit', wegR, 26], ['medusa', wegR, 31]];
const gegner = horde.map(([n, p, d]) => `<div class="lauf" style="position:absolute;left:0;top:0;width:0;height:0;offset-path:path('${p}');animation-delay:${d - 36}s">${spr(enemy(n))}</div>`).join('');

// ---------- Luft (ueber allem, ohne Flaechen) ----------
let air = '';
POS.flug.forEach(([x0, y0, x1, y1, s], i) => { for (let j = 0; j < 3; j++) air += `<div style="position:absolute;left:0;top:0;width:0;height:0;offset-rotate:0deg;offset-path:path('M${x0 + 340 - j * 26} ${y0 + 10 + j * 14}Q790 ${y0 - 60 + j * 14} ${x1 + 340} ${y1 + 10 + j * 14}');animation:zug ${s}s linear ${-i * 9 - j * .4}s infinite">${spr(`<g class="auf" style="animation-delay:${-j * .11}s">${fig('taube-auf')}</g><g class="ab" style="animation-delay:${-j * .11}s">${fig('taube-ab')}</g>`, '', i ? 'transform:scale(-1,1)' : '')}</div>`; });
POS.blatt.forEach(([x, y], i) => air += `<div style="${P0(x, y)}">${spr(an('blatt', i * 1.13, fig('blatt')))}</div>`);

const css = `body{margin:0}
.tuch{transform-box:fill-box;transform-origin:50% 0;animation:tuch ${M.tuch.periodeS / 2}s ease-in-out infinite alternate}
@keyframes tuch{from{transform:skewX(-${M.tuch.skewDeg}deg) scaleX(1)}to{transform:skewX(${M.tuch.skewDeg}deg) scaleX(.86)}}
.pick{animation:pick ${M.taubePick.periodeS}s ease-in-out infinite}
@keyframes pick{0%,60%,100%{transform:rotate(0)}68%,76%{transform:rotate(${M.taubePick.nickenDeg}deg)}72%{transform:rotate(4deg)}}
.eule{animation:eule ${M.eule.periodeS}s linear infinite}
@keyframes eule{0%,${M.eule.offen[0] * 100}%,${M.eule.offen[1] * 100 + 1}%,100%{opacity:0}${M.eule.offen[0] * 100 + 2}%,${M.eule.offen[1] * 100}%{opacity:1}}
.ruf{opacity:0;animation:ruf ${M.rufRing.periodeS}s ease-out infinite}
@keyframes ruf{0%{opacity:0;transform:translateX(0) scale(.5)}6%{opacity:1}34%{opacity:0;transform:translateX(${M.rufRing.weg}px) scale(1.8)}100%{opacity:0;transform:translateX(${M.rufRing.weg}px) scale(1.8)}}
.kreis{opacity:0;animation:kreis ${M.quelleKreis.periodeS}s ease-out infinite}
@keyframes kreis{from{opacity:.9;transform:scale(.25)}to{opacity:0;transform:scale(1)}}
.glanz{animation:glanz ${M.glanz.periodeS}s ease-in-out infinite}
@keyframes glanz{0%,60%,100%{opacity:0;transform:scale(.3)}80%{opacity:1;transform:scale(1.1)}}
.flirr{animation:flirr ${M.flirren.periodeS}s ease-in-out infinite}
@keyframes flirr{0%,100%{opacity:0;transform:translateY(0)}50%{opacity:.8;transform:translateY(${M.flirren.dy}px)}}
.falter{animation:falter ${M.falter.periodeS}s ease-in-out infinite}
@keyframes falter{0%,100%{transform:translate(-${M.falter.radius[0]}px,0)}25%{transform:translate(0,-${M.falter.radius[1]}px)}50%{transform:translate(${M.falter.radius[0]}px,4px)}75%{transform:translate(0,${M.falter.radius[1]}px)}}
.fluegel{animation:fluegel ${M.falter.fluegelS}s ease-in-out infinite alternate}
@keyframes fluegel{from{transform:scaleX(1)}to{transform:scaleX(.3)}}
.lauf{offset-rotate:0deg;animation:lauf 36s linear infinite}
@keyframes lauf{0%{offset-distance:0%;opacity:1}97%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes zug{from{offset-distance:0%}to{offset-distance:100%}}
.auf{animation:auf ${M.taubeFlug.fluegelschlagS}s steps(1) infinite}
.ab{animation:ab ${M.taubeFlug.fluegelschlagS}s steps(1) infinite}
@keyframes auf{0%{opacity:1}50%,100%{opacity:0}}
@keyframes ab{0%{opacity:0}50%,100%{opacity:1}}
.blatt{animation:blatt ${M.blatt.periodeS}s linear infinite}
@keyframes blatt{0%{transform:translate(0,0) rotate(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translate(${M.blatt.drift[0]}px,${M.blatt.drift[1]}px) rotate(${M.blatt.drehungDeg}deg);opacity:0}}
.neu{transform-origin:50% 75%;animation:neu ${M.mechanik.echoTurm.erscheinenS}s ease-out 1}
@keyframes neu{from{opacity:0;transform:scale(1.4)}to{opacity:1;transform:scale(1)}}
.geist{opacity:.82;animation:geist ${M.mechanik.echoTurm.periodeS}s ease-in-out infinite}
@keyframes geist{0%,62%,100%{opacity:${M.mechanik.echoTurm.deckkraft[0]}}72%{opacity:${M.mechanik.echoTurm.deckkraft[1]}}}
.fly{opacity:0;animation-duration:${M.mechanik.zyklusS}s;animation-timing-function:linear;animation-iteration-count:infinite}
.f-schuss{animation-name:fschuss}
@keyframes fschuss{0%{left:0;opacity:1}16%{left:100%;opacity:1}17%,100%{left:100%;opacity:0}}
.f-hin{animation-name:fhin}
@keyframes fhin{0%,4%{left:0;opacity:0}6%{opacity:1}34%{opacity:1}36%,100%{left:100%;opacity:0}}
.f-her{animation-name:fher}
@keyframes fher{0%,39%{left:0;opacity:0}41%{opacity:1}67%{opacity:1}69%,100%{left:100%;opacity:0}}
.f-echo{animation-name:fecho}
@keyframes fecho{0%,69%{left:0;opacity:0}70%{opacity:1}87%{left:100%;opacity:1}89%,100%{left:100%;opacity:0}}
.stein{opacity:0;animation:stein ${M.mechanik.zyklusS}s ease-out infinite}
@keyframes stein{0%,35%{opacity:0;transform:scale(.5)}38%{opacity:1}62%{opacity:0;transform:scale(1.9)}100%{opacity:0;transform:scale(1.9)}}
.ruftaste{opacity:0;animation:taste 1.4s ease-out 1}
@keyframes taste{from{opacity:1;transform:scale(.6)}to{opacity:0;transform:scale(7)}}
button.k{position:absolute;width:40px;height:40px;padding:0;border:0;background:transparent;cursor:pointer;border-radius:8px}
button.k:hover{background:rgba(255,255,255,.35);outline:2px dashed #1f6f9a}
button.k:focus-visible{outline:3px solid #2b1a10}
@media (prefers-reduced-motion:reduce){g,div,svg,img{animation:none!important}.fly,.ruf,.kreis,.stein{display:none}.ab{opacity:0}}`;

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
const beam = (cls, figName, k = 1) => `<div style="position:absolute;left:{{ b.x }}px;top:{{ b.y }}px;width:{{ b.l }}px;height:0;transform-origin:0 0;transform:rotate({{ b.a }}deg)"><div class="fly ${cls}" style="position:absolute;left:0;top:0;animation-delay:{{ b.d }}s">${spr(`<g transform="scale(${k})">${fig(figName)}</g>`)}</div></div>`;
const list = (v, body) => `<sc-for list="{{ ${v} }}" as="b" hint-placeholder-count="2">${body}</sc-for>`;
fs.writeFileSync(OUT + 'Szene.dc.html', `${head('Das Echo Szene', css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#c5b76c">
<img src="${ID.scene}" alt="Das Echo: gespiegeltes Theater im Mittagslicht mit zwei Riesenmasken, zwei Riesinnen, fuenf steinernen Zuschauern und Quelle. Links heil, rechts vom Alter gezeichnet." style="${full}">
<svg ${VB} aria-hidden="true">${o}</svg>
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><div style="${full};pointer-events:none" aria-hidden="true">${gegner}</div></sc-if>
<div style="${full};pointer-events:none">
<sc-for list="{{ tuerme }}" as="b" hint-placeholder-count="2"><svg width="44" height="22" viewBox="-22 -11 44 22" style="position:absolute;left:{{ b.sx }}px;top:{{ b.sy }}px">${fig('echo-sockel')}</svg><div style="position:absolute;left:{{ b.ex }}px;top:{{ b.ey }}px;width:80px;height:112px"><div class="neu" style="width:80px;height:112px"><img class="geist" src="{{ b.echo }}" alt="Echo-Turm" style="width:80px;height:112px"></div></div><img src="{{ b.src }}" alt="Turm" style="position:absolute;left:{{ b.x }}px;top:{{ b.y }}px;width:80px;height:112px"></sc-for>
</div>
<div style="${full};pointer-events:none" aria-hidden="true">
${list('schuesse', beam('f-schuss', 'schuss'))}
${list('hin', beam('f-hin', 'ruf-ring', .7))}
${list('her', beam('f-her', 'ruf-ring', .7))}
${list('echos', beam('f-echo', 'echo-schuss', 1.25))}
${list('blitze', `<div style="${P0(450, 329)}">${spr(`<g class="stein" style="animation-delay:{{ b.d }}s">${fig('welle-ring')}</g>`)}</div>`)}
<sc-if value="{{ ruftA }}" hint-placeholder-val="{{ false }}"><div style="${P0(450, 329)}">${spr(`<g class="ruftaste">${fig('welle-ring')}</g><g class="ruftaste" style="animation-delay:.35s">${fig('welle-ring')}</g>`)}</div></sc-if>
<sc-if value="{{ ruftB }}" hint-placeholder-val="{{ false }}"><div style="${P0(450, 329)}">${spr(`<g class="ruftaste">${fig('welle-ring')}</g><g class="ruftaste" style="animation-delay:.35s">${fig('welle-ring')}</g>`)}</div></sc-if>
</div>
<div style="${full};pointer-events:none" aria-hidden="true">${air}</div>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><svg ${VB} aria-hidden="true"><path d="${(() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })()}" stroke="#000" stroke-opacity=".45" stroke-width="1" fill="none"/></svg></sc-if>
<sc-for list="{{ felder }}" as="k" hint-placeholder-count="3"><button class="k" aria-label="{{ k.label }}" onClick="{{ k.tipp }}" style="left:{{ k.x }}px;top:{{ k.y }}px"></button></sc-for>
<button class="k" aria-label="Klangstein anrufen" onClick="{{ rufe }}" style="left:750px;top:300px;width:80px;height:80px;border-radius:40px"></button>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
const SPRITE = ${JSON.stringify(Object.fromEntries(Object.entries(ID).filter(([k]) => /arrow|cannon|frost|sniper|lightning/.test(k))))};
const TYPEN = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const FREI = ${JSON.stringify(free)};
const WEG = ${JSON.stringify([...SPINE_L, ...SPINE_L.map(([x, y]) => [900 - x, y])].map(([x, y]) => [Math.round(x), Math.round(y)]))};
function nah(x, y) {
  let best = null, m = 1e9;
  for (const a of [WEG]) for (let i = 1; i < a.length; i++) {
    const p = a[i - 1], q = a[i];
    if (Math.hypot(q[0] - p[0], q[1] - p[1]) > 260) continue;
    const dx = q[0] - p[0], dy = q[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (y - p[1]) * dy) / (dx * dx + dy * dy || 1)));
    const h = [p[0] + dx * t, p[1] + dy * t], d = Math.hypot(h[0] - x, h[1] - y);
    if (d < m) { m = d; best = h; }
  }
  return best;
}
function strahl(x0, y0, x1, y1, d) {
  return { x: x0 + 340, y: y0 + 10, l: Math.round(Math.hypot(x1 - x0, y1 - y0)), a: (Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI).toFixed(1), d: d.toFixed(2) };
}
class Component extends DCLogic {
  state = { tuerme: [[4, 7, 0], [13, 10, 2]], naechster: 1, ruf: 0 };
  componentWillUnmount() { clearTimeout(this.t); }
  tipp(c, r) {
    this.setState((s) => {
      const i = s.tuerme.findIndex((t) => (t[0] === c && t[1] === r) || (t[0] === 19 - c && t[1] === r));
      if (i >= 0) return { tuerme: s.tuerme.filter((t, j) => j !== i) };
      return { tuerme: s.tuerme.concat([[c, r, s.naechster % 5]]).slice(-8), naechster: s.naechster + 1 };
    });
  }
  renderVals() {
    const tuerme = [], schuesse = [], hin = [], her = [], echos = [], blitze = [];
    this.state.tuerme.forEach(([c, r, k], n) => {
      const typ = TYPEN[k], x = 70 + 40 * c, y = 70 + 40 * r, mx = 900 - x, ph = n * 0.55;
      tuerme.push({ x: x - 40 + 340, y: y - 84 + 10, ex: mx - 40 + 340, ey: y - 84 + 10, sx: mx - 22 + 340, sy: y + 2 + 10, src: SPRITE[typ], echo: SPRITE['echo-' + typ] });
      const z = nah(x, y), ez = nah(mx, y);
      schuesse.push(strahl(x, y - 46, z[0], z[1], ph - 2.4));
      echos.push(strahl(mx, y - 46, ez[0], ez[1], ph - 2.4));
      for (let i = 0; i < 3; i++) {
        hin.push(strahl(x, y - 16, 450, 329, ph + i * 0.11 - 2.4));
        her.push(strahl(450, 329, mx, y - 16, ph + i * 0.11 - 2.4));
      }
      blitze.push({ d: (ph - 2.4).toFixed(2) });
    });
    const felder = FREI.map(([c, r]) => ({ x: 50 + 40 * c + 340, y: 50 + 40 * r + 10, label: 'Feld ' + c + ', ' + r + ': Turm setzen oder entfernen', tipp: () => this.tipp(c, r) }));
    const g = this.props.gegner;
    return {
      tuerme, schuesse, hin, her, echos, blitze, felder,
      showGegner: !(g === false || g === 'false'),
      showRaster: this.props.raster === true || this.props.raster === 'true',
      ruftA: this.state.ruf % 2 === 1, ruftB: this.state.ruf > 0 && this.state.ruf % 2 === 0,
      rufe: () => this.setState((s) => ({ ruf: s.ruf + 1 })),
    };
  }
}
</script>
</body>
</html>
`);
const tail = (W, H) => `</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${W},"height":${H}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`;
const boards = {};
const view = (name, title, W, H, x, y, inter) => {
  const k = H / 660, x0 = 450 - W / k / 2;
  fs.writeFileSync(OUT + name, `${head(title)}
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#c5b76c">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<dc-import name="Szene" hint-size="1580px,680px"></dc-import>
</div>
</div>
${tail(W, H)}`);
  boards[name] = { x, y, w: W, h: H, title, ...(inter ? { is_interactive: true } : {}) };
};
const bild = (name, title, src, alt, W, H, x, y) => {
  fs.writeFileSync(OUT + name, `${head(title)}
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#2b1a10">
<img src="${src}" alt="${alt}" style="width:${W}px;height:${H}px">
</div>
${tail(W, H)}`);
  boards[name] = { x, y, w: W, h: H, title };
};
view('Main.dc.html', 'Desktop 1280x800: freie Kachel antippen (Play)', 1280, 800, 0, 0, true);
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 1360, 0, true);
boards['Szene.dc.html'] = { x: 0, y: 920, w: 1580, h: 680, title: 'Ganze Szene (Tweaks: Gegner, Raster)', is_interactive: true };
view('Breit.dc.html', 'Desktop 1920x1080', 1920, 1080, 1660, 920, true);
bild('Mechanik.dc.html', 'Mechanik: alle Zustaende', ID.mech, 'Acht Zustaende: bereit, Echo erscheint, Schallweg zum Stein, Stein wirkt, Welle kommt an, Echo-Schuss, reduzierte Bewegung, Turm verkauft', 1520, 1288, 0, 2120);
bild('TurmProbe.dc.html', 'Turm-Probe mit Raster', ID.turm, 'Echte Tuerme rund um alle grossen Bauten; keine Riesenfigur verschwindet darunter', 1380, 1020, 1600, 2120);
bild('Referenz.dc.html', 'Referenz: Orakel auf der Insel', ID.orakel, 'Miniatur des Orakels: halbrundes Theater mit fuenf steinernen Zuschauern und Quelle', 420, 476, 3060, 2120);
const at0 = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: at0 }, title: 'Akt III: Das Echo', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -330, text: 'Akt III: Das Echo', kind: 'title1', maxW: 2204 },
    idee: { x: 2260, y: 0, w: 520, text: 'Grosse Idee: Links ist der Ruf, rechts sein Echo. Dasselbe Theater, nur Jahrhunderte zu spaet angekommen: die Maske zerbrochen, das Tor eingewachsen, ein Zuschauer ohne Kopf. Kacheln exakt gespiegelt, Malerei nicht. Unten ruft die Riesin Echo links, rechts lauscht sie.', fill: 'orange' },
    tipp: { x: 2260, y: 330, w: 520, text: 'Main auf Play: freie Kachel antippen = Turm, drueben erscheint sein Echo. Nochmal antippen (auch drueben) = weg. Klangstein in der Mitte antippen = ein Ruf. Beim zweiten Hinsehen: das Auge der rechten Maske und der fuenfte Zuschauer.', fill: 'teal' },
  }, designSystems: [] }, null, 1));
console.log(fs.readdirSync(OUT), fs.statSync(OUT + 'Szene.dc.html').size);
