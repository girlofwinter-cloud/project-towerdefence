// Flaeche in Claude Design: Szene-SVG als Asset, Figuren aus figures/ inline, Werte aus motion.json. Antippbar.
import fs from 'fs';
import { POS, M } from './figs.mjs';
import { stats } from './hin.mjs';
import { CL } from './weg.mjs';
const D = new URL('../', import.meta.url).pathname;
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const free = stats().free;
const SPINE = CL.filter((_, i) => i % 3 === 0 || i === CL.length - 1);
const B = (h) => '/_blob/' + h;
const ID = { scene: B('211ca2bc8c83884a90b83aa098f36ba0'), mech: B('5d101996f43d1f32bac685ab330bc148'), turm: B('e19f85b669cd693b025f9ee64e1baf6f'), orakel: B('9369f114f82c8b8ff1eca5642bfbe840'),
  arrow: B('f87b24328e586e143016bffca2d618d8'), cannon: B('42e61acb976747120edbc3014744b6e4'), frost: B('9664455f7807efa03df1ec3fe9d785ff'), sniper: B('d2605f977a7a0335e90f73d8f2c5f8fa'), lightning: B('1746bd53ff74b2a744efe2a721c508fb'),
  'echo-arrow': B('7b95daf6d7300defb205bc35b26147ab'), 'echo-cannon': B('8e90a0e3c6836b3498377b8d038f364f'), 'echo-frost': B('cc823e0b2fc9f9fba7f472baa5f1b64e'), 'echo-sniper': B('aaf24837227daea15dc4d1599ae99056'), 'echo-lightning': B('f54d605c3a80f9bee645149866a73899') };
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
POS.tuch.forEach(([n, x, y]) => o += at(x, y, an('tuch', 0, fig(n))));
POS.tuchRechts.forEach(([n, x, y]) => o += at(x, y, an('tuch', 1.1, fig(n))));
POS.taube.forEach(([n, x, y], i) => { o += at(x, y, an('pick', i * .53, fig(n))) + `<g transform="translate(${900 - x} ${y}) scale(-1 1)" opacity="${M.echoTaube.deckkraft}">${an('pick', i * .53 - M.echoTaube.verzugS, fig(n))}</g>`; });
POS.wolke.forEach(([x, y, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('wolke', i * 9, fig('wolke'))}</g>`);
POS.stern.forEach(([x, y], i) => o += at(x, y, an('stern', i * .63, fig('stern'))));
o += at(POS.klangstein[0], POS.klangstein[1], an('glimm', 0, fig('klangglimmen')));
// Ambient: leiser Ring vom Klangstein, rechts blasser und spaeter
o += at(POS.klangstein[0], POS.klangstein[1], an('amb', 0, fig('welle-ring')) + `<g opacity=".55">${an('amb', -M.ambientRing.echoVerzugS, fig('welle-ring'))}</g>`);
for (let i = 0; i < 2; i++) o += at(POS.quelle[0], POS.quelle[1], an('kreis', i * 1.4, fig('kreis')));
POS.glanz.forEach(([x, y], i) => o += at(x, y, an('glanz', i * .7, fig('glanz'))));
POS.pollen.forEach(([x, y], i) => o += at(x, y, an('pollen', i * 1.3, fig('pollen'))));
POS.flirren.forEach(([x, y], i) => o += at(x, y, an('flirr', i * .9, fig('flirren'))));
POS.falter.forEach(([x, y], i) => o += at(x, y, an('falter', i * 1.6, an('fluegel', 0, fig('falter')))));

// ---------- Gegner ----------
const toPath = (pts) => 'M' + pts.map(([x, y]) => `${(x + 340).toFixed(1)} ${(y + 10).toFixed(1)}`).join('L');
const wegL = toPath(SPINE), wegR = toPath(SPINE.map(([x, y]) => [900 - x, y]));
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
.stern{animation:stern ${M.stern.periodeS / 2}s ease-in-out infinite alternate}
@keyframes stern{from{opacity:.4;transform:scale(.7)}to{opacity:1;transform:scale(1.1)}}
.glimm{animation:glimm ${M.klangglimmen.periodeS / 2}s ease-in-out infinite alternate}
@keyframes glimm{from{opacity:.3}to{opacity:1}}
.amb{opacity:0;animation:amb ${M.ambientRing.periodeS}s ease-out infinite}
@keyframes amb{0%{opacity:.8;transform:scale(.9)}42%,100%{opacity:0;transform:scale(5)}}
.pollen{animation:pollen ${M.pollen.periodeS}s ease-in-out infinite}
@keyframes pollen{0%,100%{opacity:0;transform:translateY(0)}50%{opacity:1;transform:translateY(-${M.pollen.hubPx}px)}}
.wolke{animation:wolke ${M.wolke.periodeS / 2}s ease-in-out infinite alternate}
@keyframes wolke{from{transform:translateX(-${M.wolke.weg}px)}to{transform:translateX(${M.wolke.weg}px)}}
.sieg{opacity:0;animation:sieg ${M.mechanik.zyklusS}s linear infinite}
@keyframes sieg{0%,36%{opacity:0}42%{opacity:1}68%,100%{opacity:0}}
.ruf-s{opacity:0;animation:rufs 2.2s ease-out 1}
@keyframes rufs{10%{opacity:1}60%{opacity:1}100%{opacity:0}}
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
.geist{opacity:.9;animation:geist ${M.mechanik.echoTurm.periodeS}s ease-in-out infinite}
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
@keyframes stein{0%,35%{opacity:0;transform:scale(.9)}39%{opacity:1}68%{opacity:0;transform:scale(5)}100%{opacity:0;transform:scale(5)}}
.ruftaste{opacity:0;animation:taste 1.6s ease-out 1}
@keyframes taste{from{opacity:1;transform:scale(.9)}to{opacity:0;transform:scale(6)}}
button.k{position:absolute;width:40px;height:40px;padding:0;border:0;background:transparent;cursor:pointer;border-radius:8px}
button.k:hover{background:rgba(255,255,255,.35);outline:2px dashed #1f6f9a}
button.k:focus-visible{outline:3px solid #2b1a10}
@media (prefers-reduced-motion:reduce){g,div,svg,img{animation:none!important}.fly,.amb,.kreis,.stein,.sieg,.ruf-s{display:none}.ab{opacity:0}}`;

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
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#d9c6ac">
<img src="${ID.scene}" alt="Das Echo: gespiegeltes Halbrund des Orakels am hellen Mittag, fuenf steinerne Zuschauer, Klangstein und Quelle. Links heil, rechts verfallen." style="${full}">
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
${list('blitze', `<div style="${P0(450, 305)}">${spr(`<g class="stein" style="animation-delay:{{ b.d }}s">${fig('welle-ring')}</g>`)}</div>`)}
<sc-if value="{{ ruftA }}" hint-placeholder-val="{{ false }}"><div style="${P0(450, 305)}">${spr(`<g class="ruftaste">${fig('welle-ring')}</g><g class="ruftaste" style="animation-delay:.35s">${fig('welle-ring')}</g>`)}</div></sc-if>
<sc-if value="{{ ruftB }}" hint-placeholder-val="{{ false }}"><div style="${P0(450, 305)}">${spr(`<g class="ruftaste">${fig('welle-ring')}</g><g class="ruftaste" style="animation-delay:.35s">${fig('welle-ring')}</g>`)}</div></sc-if>
</div>
${POS.siegel.map(([x, y], i) => `<sc-for list="{{ blitze }}" as="b" hint-placeholder-count="1"><div style="${P0(x, y)}">${spr(`<g class="sieg" style="animation-delay:{{ b.d }}s">${fig('siegel-glimmen')}</g>`)}</div></sc-for>`).join('')}
<sc-if value="{{ ruftA }}" hint-placeholder-val="{{ false }}">${POS.siegel.slice().reverse().map(([x, y], i) => `<div style="${P0(x, y)}">${spr(`<g class="ruf-s" style="animation-delay:${(i * M.mechanik.klangstein.siegelNacheinanderS).toFixed(2)}s">${fig('siegel-glimmen')}</g>`)}</div>`).join('')}</sc-if>
<sc-if value="{{ ruftB }}" hint-placeholder-val="{{ false }}">${POS.siegel.slice().reverse().map(([x, y], i) => `<div style="${P0(x, y)}">${spr(`<g class="ruf-s" style="animation-delay:${(i * M.mechanik.klangstein.siegelNacheinanderS).toFixed(2)}s">${fig('siegel-glimmen')}</g>`)}</div>`).join('')}</sc-if>
<div style="${full};pointer-events:none" aria-hidden="true">${air}</div>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><svg ${VB} aria-hidden="true"><path d="${(() => { let d = ''; for (let c = 0; c <= 20; c++) d += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) d += `M50 ${50 + r * 40}H850`; return d; })()}" stroke="#000" stroke-opacity=".45" stroke-width="1" fill="none"/></svg></sc-if>
<sc-for list="{{ felder }}" as="k" hint-placeholder-count="3"><button class="k" aria-label="{{ k.label }}" onClick="{{ k.tipp }}" style="left:{{ k.x }}px;top:{{ k.y }}px"></button></sc-for>
<button class="k" aria-label="Klangstein anrufen" onClick="{{ rufe }}" style="left:739px;top:264px;width:102px;height:102px;border-radius:51px"></button>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
const SPRITE = ${JSON.stringify(Object.fromEntries(Object.entries(ID).filter(([k]) => /arrow|cannon|frost|sniper|lightning/.test(k))))};
const TYPEN = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
const FREI = ${JSON.stringify(free)};
const WEG = ${JSON.stringify([...SPINE, ...SPINE.map(([x, y]) => [900 - x, y])].map(([x, y]) => [Math.round(x), Math.round(y)]))};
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
  state = { tuerme: [[6, 4, 0], [12, 8, 2]], naechster: 1, ruf: 0 };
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
        hin.push(strahl(x, y - 16, 450, 305, ph + i * 0.11 - 2.4));
        her.push(strahl(450, 305, mx, y - 16, ph + i * 0.11 - 2.4));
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
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#d9c6ac">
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
bild('Mechanik.dc.html', 'Mechanik: alle Zustaende', ID.mech, 'Acht Zustaende: bereit, Echo erscheint, Schallweg zum Stein, Stein wirkt, Welle kommt an, Echo-Schuss, reduzierte Bewegung, Turm verkauft', 1520, 1500, 0, 2120);
bild('TurmProbe.dc.html', 'Turm-Probe mit Raster', ID.turm, 'Echte Tuerme rund um alle grossen Bauten; keine Riesenfigur verschwindet darunter', 1380, 1020, 1600, 2120);
bild('Referenz.dc.html', 'Vergleich: Orakel auf der Insel und Karte', ID.orakel, 'Links die Ortsansicht des Orakels, rechts die Karte Das Echo', 1520, 532, 1660, 3220);
const at0 = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: at0 }, title: 'Akt III: Das Echo (Runde 2)', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -330, text: 'Akt III: Das Echo (Runde 2)', kind: 'title1', maxW: 2204 },
    idee: { x: 2260, y: 0, w: 520, text: 'Heller Mittag im Orakel, das ganze Halbrund gespiegelt: links heil, rechts verfallen. Kacheln exakt gespiegelt, Malerei nicht. In der Mitte der Klangstein.', fill: 'orange' },
    tipp: { x: 2260, y: 300, w: 520, text: 'Main auf Play: freie Kachel antippen = Turm, drueben erscheint sein Echo. Nochmal antippen (auch drueben) = weg. Klangstein antippen = der grosse Ruf.', fill: 'teal' },
  }, designSystems: [] }, null, 1));
console.log(fs.readdirSync(OUT), fs.statSync(OUT + 'Szene.dc.html').size);
