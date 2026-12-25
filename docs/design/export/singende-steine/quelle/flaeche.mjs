// Flaeche in Claude Design: Szene-SVG als Asset, Figuren inline, Werte aus motion.json; Steine antippbar, Knopf "Naechste Welle"
import fs from 'fs'; import { createRequire } from 'module';
import { D, POS, fig, at } from './render.mjs';
import { MOTION as M, sample } from './gen.mjs';
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SCENE = '/_blob/ed980679079998c4c5a8c319c8934017', TUERME = '/_blob/8e9c53fcf5ee57e4b0e52f543a29f0bd';
const TW = JSON.parse(fs.readFileSync(D + 'quelle/tuerme.json'));
const { AKT3_SVG } = await import('/private/tmp/claude-501/s/470520097575/scratchpad/wt/src/figures-akt3.js');
const S = M.takt.schlagS;
const an = (cls, delay, body) => `<g class="${cls}" style="animation-delay:${(-delay).toFixed(2)}s">${body}</g>`;
const iff = (v, body) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ false }}">${body}</sc-if>`;
const mini = (s) => s.replace(/\n/g, '');
let under = '', over = '', fx = '';
// Kreise und Ringe am Boden
POS.steine.forEach((st, i) => {
  const [cx, cy] = st.mitte;
  under += iff(`singt${i}`, at(cx, cy, an('kreis', i * .4, fig('kreis'))));
  under += iff(`fest${i}`, at(cx, cy, fig('kreis-fest')));
  under += iff(`aktiv${i}`, at(cx, cy, an('ring', 0, fig('klangring')) + an('ring', 1.5 * S, fig('klangring'))));
  const inC = TW.filter(([x, y]) => Math.hypot(x - cx, y - cy) <= 104);
  under += iff(`schein${i}`, inC.map(([x, y]) => at(x, y + M.turmschein.versatzY, an('schein', 0, fig('turm-schein')))).join(''));
  over += iff(`aktiv${i}`, `<g class="hopp">${at(st.x, st.y, fig(`stein-${st.nr}-singt`))}</g>` + [0, 1, 2].map((k) => at(st.x + [22, -24, 8][k], st.kopf + [4, 14, -6][k], an('note', k * .87 + i * .2, fig('note-' + 'abc'[k])))).join(''));
  over += iff(`next${i}`, at(st.x, st.y, an('glimm', 0, fig(`stein-${st.nr}-glimm`))) + at(st.x + 18, st.kopf, an('funkel', 0, fig('lied-funke'))));
  over += iff(`fest${i}`, at(st.x, st.y + st.rune + 22, fig('fest-band')) + at(st.x, st.kopf - 18, an('siegel', 0, fig('fest-siegel'))));
});
// Lebendiges
for (const [n, x, y] of POS.blumen) fx += at(x, y, an('blume', Math.round(x) / 160 * S, fig(n)));
for (const [n, x, y] of POS.klangspiel) fx += at(x, y, an('chime', x % 3, fig(n)));
POS.baender.forEach(([n, x, y], i) => fx += at(x, y, an('band', i * .4, fig(n))));
POS.pilze.forEach(([n, x, y], i) => fx += at(x, y, an('pilz', M.pilze.phaseSchlaege[i] * S, fig(n))));
for (const [n, x, y] of POS.deckel) fx += at(x, y, an('deckel', 0, fig(n)));
const [bx, by] = POS.brunnenlicht;
fx += at(bx, by, an('welle', 0, fig('klopf-welle')) + an('staub', 0, fig('klopf')));
for (const st of POS.steine) fx += at(st.x, st.y - 4, an('staub', 0, fig('klopf')));
POS.saiten.forEach(([x, y], i) => fx += at(x, y, an('saite', 6 * S - i * S * .5, fig('saite-schwing'))));
POS.voegel.forEach(([n, x, y], i) => fx += at(x, y, an('vogel', -i * .07, fig(n))));
for (const [x, y] of POS.kroeteAugen) fx += at(x, y, an('augen', 0, fig('kroete-augen')));
for (const [x, y] of POS.seufzer) fx += at(x, y, an('seufz', 0, fig('seufzer')));
POS.wasser.forEach(([x, y], i) => fx += at(x, y, an('wasser', i * .8, fig('wasserring'))));
POS.licht.forEach(([x, y], i) => fx += at(x, y, an('licht', i * .8, fig('lichtfleck'))));
let luft = '';
POS.fall.forEach(([x, y], i) => luft += at(x, y, an('fall', i * .9, fig(i % 2 ? 'blueten-blatt' : 'blatt-weiss'))));
POS.falter.forEach(([n, x, y], i) => luft += at(x, y, an('falter', i * 1.6, an('fluegel', i * .1, fig(n)))));
// Gegner laufen auf dem Weg
const pts = sample().map((p) => p.map((v) => Math.round(v)));
const WEGD = 'M' + pts.map((p) => p.join(' ')).join('L');
const names = ['hoplit', 'amazone', 'zentaur', 'hoplit', 'golem', 'hoplit', 'amazone', 'minotaur', 'hoplit', 'talos', 'zentaur', 'hoplit', 'zyklop'];
const DAUER = 70;
const gegner = names.map((n, i) => { const g = AKT3_SVG[n], k = .68; return `<g class="lauf" style="animation-delay:${-(i * 3.4 + 8).toFixed(1)}s"><g class="gang" style="animation-delay:${-i * .13}s"><g transform="translate(${(-g.w * k / 2).toFixed(1)} ${(14 - g.h * k).toFixed(1)}) scale(${k})">${g.svg}</g></g></g>`; }).join('');
const lied = (v) => iff(v, Array.from({ length: 9 }, (_, i) => `<g class="lied" style="offset-path:path('{{ liedD }}');animation-delay:${(i * M.lied.versatzS).toFixed(2)}s">${fig('lied-funke')}</g>`).join(''));
const K = 8 * S; // Klopftakt
const css = `body{margin:0}
.kreis{animation:kreis ${2 * S}s ease-in-out infinite alternate}
.ring{animation:ring ${3 * S}s ease-out infinite}
.note{animation:note ${M.noten.periodeS}s ease-out infinite}
.hopp{animation:hopp ${S / 2}s ease-in-out infinite alternate}
.glimm{animation:glimm ${M.glimm.periodeS / 2}s ease-in-out infinite alternate}
.funkel{animation:funkel 1.2s ease-in-out infinite alternate}
.siegel{animation:siegel ${M.fest.siegelPeriodeS / 2}s ease-in-out infinite alternate}
.schein{animation:glimmw ${S}s ease-in-out infinite alternate}
.blume{animation:blume ${2 * S / 2}s ease-in-out infinite alternate}
.chime{animation:chime ${2 * S}s ease-in-out infinite alternate}
.band{animation:bandw ${1.5 * S}s ease-in-out infinite alternate}
.pilz{animation:pilz ${S}s ease-in-out infinite}
.deckel{animation:deckel ${K}s linear infinite}
.welle{animation:welle ${K}s ease-out infinite;opacity:0}
.staub{animation:staub ${K}s ease-out infinite;opacity:0}
.vogel{animation:vogel ${K}s ease-in-out infinite}
.saite{animation:saite ${7 * S}s linear infinite;opacity:0}
.augen{animation:augen ${M.kroete.augenPeriodeS}s steps(1) infinite;opacity:0}
.seufz{animation:seufz ${M.kroete.seufzerPeriodeS}s ease-out infinite;opacity:0}
.wasser{animation:wasser ${M.wasser.periodeS}s ease-out infinite}
.licht{animation:licht ${M.licht.periodeS / 2}s ease-in-out infinite alternate}
.fall{animation:fall ${M.fall.periodeS}s linear infinite}
.falter{animation:falter ${M.falter.periodeS}s linear infinite}
.fluegel{animation:fluegel ${M.falter.fluegelS / 2}s ease-in-out infinite alternate}
.lauf{offset-path:path('${WEGD}');offset-rotate:0deg;animation:lauf ${DAUER}s linear infinite}
.gang{animation:hopp .24s ease-in-out infinite alternate}
.lied{offset-rotate:0deg;animation:lied ${M.lied.dauerS}s ease-in-out both}
@keyframes kreis{from{opacity:${M.kreis.deckkraftVon}}to{opacity:1}}
@keyframes ring{from{transform:scale(${M.klangring.skalaVon});opacity:${M.klangring.deckkraftVon}}to{transform:scale(${M.klangring.skalaBis});opacity:0}}
@keyframes note{0%{transform:translate(0,8px);opacity:0}20%{opacity:1}50%{transform:translate(${M.noten.seitePx / 2}px,-18px)}100%{transform:translate(-${M.noten.seitePx / 2}px,-${M.noten.hubPx}px);opacity:0}}
@keyframes hopp{from{transform:translateY(0)}to{transform:translateY(-${M.singt.hubPx}px)}}
@keyframes glimm{from{opacity:${M.glimm.deckkraftVon}}to{opacity:${M.glimm.deckkraftBis}}}
@keyframes glimmw{from{opacity:${M.turmschein.deckkraftVon}}to{opacity:1}}
@keyframes funkel{from{transform:scale(.5);opacity:.3}to{transform:scale(1.1);opacity:1}}
@keyframes siegel{from{transform:translateY(0)}to{transform:translateY(-${M.fest.siegelHubPx}px)}}
@keyframes blume{from{transform:rotate(-${M.blumen.winkelGrad}deg)}to{transform:rotate(${M.blumen.winkelGrad}deg)}}
@keyframes chime{from{transform:rotate(-${M.klangspiel.winkelGrad}deg)}to{transform:rotate(${M.klangspiel.winkelGrad}deg)}}
@keyframes bandw{from{transform:rotate(-${M.baender.winkelGrad}deg)}to{transform:rotate(${M.baender.winkelGrad}deg)}}
@keyframes pilz{0%,60%,100%{transform:scale(1,1)}15%{transform:scale(${M.pilze.dehnungX},${M.pilze.stauchungY})}35%{transform:scale(.97,1.04)}}
@keyframes deckel{0%,9%,100%{transform:translate(0,0) rotate(0)}3%{transform:translate(0,-${M.deckel.hubPx}px) rotate(-${M.deckel.kippGrad}deg)}6%{transform:translate(0,2px) rotate(3deg)}}
@keyframes welle{0%{transform:scale(.4);opacity:1}14%{transform:scale(1.7);opacity:0}100%{opacity:0}}
@keyframes staub{0%{transform:translateY(0);opacity:1}4%{transform:translateY(-${M.klopfen.hubPx}px);opacity:1}11%{transform:translateY(1px);opacity:0}100%{opacity:0}}
@keyframes vogel{0%,14%,100%{transform:translateY(0)}6%{transform:translateY(-${M.voegel.hubPx}px)}}
@keyframes saite{0%{opacity:1}4%{opacity:.2}7%{opacity:.9}12%,100%{opacity:0}}
@keyframes augen{0%{opacity:0}78%{opacity:1}98%{opacity:0}}
@keyframes seufz{0%,60%{opacity:0;transform:translate(0,0) scale(.4)}70%{opacity:1}100%{opacity:0;transform:translate(16px,-18px) scale(1.2)}}
@keyframes wasser{from{transform:scale(.3);opacity:.9}to{transform:scale(1.8);opacity:0}}
@keyframes licht{from{opacity:.15;transform:translateX(-${M.licht.driftPx}px)}to{opacity:1;transform:translateX(${M.licht.driftPx}px)}}
@keyframes fall{0%{transform:translate(0,0) rotate(0);opacity:0}10%{opacity:1}85%{opacity:1}100%{transform:translate(${M.fall.driftPx}px,${M.fall.hubPx}px) rotate(360deg);opacity:0}}
@keyframes falter{0%,100%{transform:translate(0,0)}25%{transform:translate(${M.falter.radiusX}px,-${M.falter.radiusY}px)}50%{transform:translate(0,4px)}75%{transform:translate(-${M.falter.radiusX}px,-${M.falter.radiusY}px)}}
@keyframes fluegel{from{transform:scaleX(1)}to{transform:scaleX(${M.falter.fluegelSkalaXmin})}}
@keyframes lauf{from{offset-distance:0%}to{offset-distance:100%}}
@keyframes lied{0%{offset-distance:0%;opacity:0}10%{opacity:1}85%{opacity:1}100%{offset-distance:100%;opacity:0}}
button.stein{position:absolute;background:transparent;border:0;border-radius:36px;cursor:pointer;padding:0}
button.stein:focus-visible{outline:4px solid #fff2a0}
button.ui{min-height:44px;border-radius:14px;border:3px solid #2b1a10;background:#f2c14e;color:#2b1a10;font:700 16px system-ui,sans-serif;padding:0 16px;cursor:pointer}
button.ui.zwei{background:#f6e8c4}
@media (prefers-reduced-motion:reduce){g{animation:none!important}.fall,.ring,.note,.welle,.staub,.lauf,.lied{display:none}}`;
const NAMES = ['Die Alte', 'Der Lange', 'Das Kind', 'Die Zwillinge', 'Der Brummbär', 'Die Träumerin', 'Der Schalk'];
const script = (W, H) => `<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["Szene","Türme","Gegner","Türme und Gegner"],"default":"Gegner"},"$preview":{"width":${W},"height":${H}}}'>
class Component extends DCLogic {
  state = { k: 0, held: null, wave: 1, tuerme: null, lied: '', odd: null };
  aktiv(k, held) { const a = held === null ? [] : [held]; for (let j = 0; a.length < 3; j++) { const i = (k + j) % 7; if (i !== held) a.push(i); } return a; }
  naechster(k, held) { const a = this.aktiv(k, held); for (let j = 0; j < 14; j++) { const i = (k + j) % 7; if (!a.includes(i)) return i; } return 0; }
  welle() {
    const { k, held, wave } = this.state;
    const alt = this.aktiv(k, held), neu = this.aktiv((k + 1) % 7, held);
    const von = alt.find((i) => !neu.includes(i)), zu = neu.find((i) => !alt.includes(i));
    const P = ${JSON.stringify(POS.steine.map((s) => [s.x, s.y - 40]))};
    let d = '';
    if (von !== undefined && zu !== undefined) { const a = P[von], b = P[zu]; d = 'M' + a[0] + ' ' + a[1] + 'Q' + (a[0] + b[0]) / 2 + ' ' + (Math.min(a[1], b[1]) - ${M.lied.bogenHubPx}) + ' ' + b[0] + ' ' + b[1]; }
    this.setState({ k: (k + 1) % 7, wave: wave + 1, lied: d, odd: wave % 2 === 0 });
  }
  renderVals() {
    const a = this.props.ansicht ?? 'Gegner';
    const { k, held, wave, tuerme, lied, odd } = this.state;
    const akt = this.aktiv(k, held), nx = this.naechster(k, held);
    const N = ${JSON.stringify(NAMES)};
    const showT = tuerme === null ? (a === 'Türme' || a === 'Türme und Gegner') : tuerme;
    const v = {
      showTuerme: showT, showGegner: a === 'Gegner' || a === 'Türme und Gegner',
      liedD: lied || 'M0 0L1 1', liedA: lied !== '' && odd === false, liedB: lied !== '' && odd === true,
      status: 'Welle ' + wave + ' · Es singen: ' + akt.map((i) => N[i] + (i === held ? ' (fest)' : '')).join(', ') + ' · Als Nächstes: ' + N[nx],
      weiter: () => this.welle(), tt: () => this.setState({ tuerme: !showT }), turmText: showT ? 'Türme ausblenden' : 'Türme zeigen',
    };
    for (let i = 0; i < 7; i++) {
      const on = akt.includes(i);
      v['aktiv' + i] = on; v['fest' + i] = held === i; v['singt' + i] = on && held !== i; v['next' + i] = !on && nx === i; v['schein' + i] = on && showT;
      v['tap' + i] = () => this.setState({ held: held === i ? null : i });
    }
    return v;
  }
}
</script>
</body>
</html>
`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const layer = (body, extra = '') => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none${extra}" aria-hidden="true">${body}</svg>`;
const buttons = POS.steine.map((s, i) => `<button class="stein" aria-label="${NAMES[i]} festhalten oder lösen" onClick="{{ tap${i} }}" style="left:${s.x + 340 - 38}px;top:${s.kopf + 10 - 10}px;width:76px;height:${s.y - s.kopf + 16}px"></button>`).join('');
const page = (title, W, H) => {
  const k = H / 660, x0 = 450 - W / k / 2; const eng = W < 1000;
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#8fbe52">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<img src="${SCENE}" alt="Blühender Hain mit sieben singenden Runensteinen, Wurzelriese, Riesenleier, Uralter Schildkröte und gefallenem Sängerstein" style="${full}">
${layer(mini(under + fx + over))}
${iff('showGegner', layer(mini(gegner)))}
${iff('showTuerme', `<img src="${TUERME}" alt="Türme auf Bauplätzen" style="${full};pointer-events:none">`)}
${layer(mini(luft + lied('liedA') + lied('liedB')))}
${buttons}
</div>
<div style="position:absolute;left:${eng ? 8 : 16}px;bottom:${eng ? 6 : 14}px;display:flex;gap:${eng ? 4 : 8}px;flex-direction:${eng ? 'row' : 'column'};align-items:${eng ? 'center' : 'flex-start'};max-width:${eng ? W - 16 : 250}px">
<button class="ui" onClick="{{ weiter }}">Nächste Welle</button>
<button class="ui zwei" onClick="{{ tt }}">{{ turmText }}</button>
<div style="background:#f6e8c4;border:3px solid #2b1a10;border-radius:14px;padding:${eng ? 4 : 8}px 14px;color:#2b1a10;font:600 ${eng ? 12 : 15}px system-ui,sans-serif">{{ status }}<br>Stein antippen: Lied festhalten, erneut antippen: lösen.</div>
</div>
</div>
</x-dc>
${script(W, H)}`;
};
const boards = {};
for (const [n, t, W, H, x, y] of [['Main.dc.html', 'Desktop 1280x800: Steine antippen (Play)', 1280, 800, 0, 0], ['Handy844.dc.html', 'Handy quer 844x390', 844, 390, 1360, 0], ['A1920.dc.html', 'Desktop 1920x1080', 1920, 1080, 0, 920], ['A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 2000, 920]]) {
  fs.writeFileSync(OUT + n, page(t, W, H)); boards[n] = { x, y, w: W, h: H, title: t, is_interactive: true };
}
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Die singenden Steine', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -330, text: 'Akt III: Die singenden Steine', kind: 'title1', maxW: 2200 },
    story: { x: 2320, y: 0, w: 560, text: 'Sieben Steine singen Anemors alte Lieder, jeder mit eigenem Gesicht. Darum herum: der schlafende Wurzelriese, seine Riesenleier mit Vögeln als Noten, die Uralte Schildkröte mit Hain auf dem Rücken, ein gefallener Sängerstein und der Klopfbrunnen, unter dem Orogas klopft. Suchbild: der achte Stein.' },
  }, designSystems: [] }, null, 1));
console.log(Object.keys(boards).map((n) => [n, Math.round(fs.statSync(OUT + n).size / 1024) + ' kB']));
