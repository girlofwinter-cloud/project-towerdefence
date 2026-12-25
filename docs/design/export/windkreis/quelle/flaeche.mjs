// Fläche in Claude Design: Szene als Asset, Figuren inline mit den Werten aus motion.json, Gegner laufen
import fs from 'fs';
import { FIG, PFEILE, LADUNG, AMB, MOTION as M, at as atLine } from './figs.mjs';
import { HALF, ROUTE_A, ROUTE_B } from './weg.mjs';
import { rng, rr, f } from './lib.mjs';
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = JSON.parse(fs.readFileSync(D + 'quelle/assets.json'));
const g = (n) => FIG[n].body;
const pos = (x, y, body, extra = '') => `<g transform="translate(${x} ${y})${extra}">${body}</g>`;
const iff = (v, body) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${v === 'a' || v === 'bereit'} }}">${body}</sc-if>`;
const an = (cls, d, body) => `<g class="${cls}" style="animation-delay:-${f(d)}s">${body}</g>`;
let under = '';
for (const [k, o] of [['a', 'b'], ['b', 'a']]) {
  let s = g(`halb-${o}-ruht`) + g(`halb-${k}-aktiv`);
  [1, 2].forEach((n, i) => s += `<g class="strom${n}">${g(`strom-${k}${n}`)}</g>`);
  PFEILE[k].forEach(([x, y, a], i) => s += pos(x, y, an('pfeil', (100 - i) * M.pfeil.phaseJePfeilS, g('pfeil')), ` rotate(${a})`));
  under += iff(k, s);
}
let o = under;
AMB.weichen.forEach(([x, y], i) => o += pos(x, y, `<g style="transform: rotate({{ weiche${i} }}deg); transition: transform ${M.weiche.drehungS}s">${an('puls', i * .5, g('weiche'))}</g>`));
AMB.wimpel.forEach(([, x, y, a], i) => o += pos(x, y, `<g style="transform: rotate({{ wimpel${i} }}deg); transition: transform ${M.wimpel.wechselS}s">${an('flatter', i * .13, g('wimpel'))}</g>`));
o += pos(...AMB.schwebewiese, an('schweb', 0, g('schwebewiese')));
o += pos(...AMB.seilgoblin, an('pendel', 0, g('seilgoblin')));
o += pos(...AMB.flugschaf, an('flug', 0, g('flugschaf')));
o += pos(...AMB.brocken, an('brock', 0, g('brocken')), ' scale(1.12)');
o += pos(...AMB.windrad, `<g class="{{ radKlasse }}">${g('windrad')}</g>`);
o += iff('bereit', pos(...AMB.bereit, an('bereit', 0, g('bereit'))));
LADUNG.forEach(([x, y], i) => o += pos(x, y, iff(`l${i}`, g('ladung-an')) + iff(`n${i}`, g('ladung-aus'))));
const r = rng(3);
let orbit = '';
for (let i = 0; i < M.blatt.anzahl; i++) { const rx = rr(r, 150, 520), dur = rr(r, ...M.blatt.umlaufS); orbit += `<g transform="translate(450 368) scale(1 .6)"><g class="orbit" style="animation-duration:${f(dur)}s;animation-delay:-${f(rr(r, 0, dur))}s"><g transform="translate(${f(rx)} 0) rotate(90)">${g(i % 4 ? 'blatt' : 'blatt2')}</g></g></g>`; }
for (let i = 0; i < M.schnoerkel.anzahl; i++) { const rx = 190 + (i % 3) * 130, dur = rr(r, ...M.schnoerkel.umlaufS); orbit += `<g transform="translate(450 368) scale(1 .66)" opacity="${M.schnoerkel.deckkraftMax}"><g class="orbit" style="animation-duration:${f(dur)}s;animation-delay:-${f(i / 12 * dur)}s"><g transform="translate(${rx} 0) {{ schnoerkelDreh }}">${g('windschnoerkel')}</g></g></g>`; }
o += `<g class="{{ richtung }}">${orbit}</g>`;
AMB.nebel.forEach(([x, y], i) => o += pos(x, y, an('nebel', i * 2.6, g('nebel'))));
AMB.pfeifen.forEach(([x, y], i) => o += pos(x, y - 6, an('hauch', i * .4, g(i % 2 ? 'note' : 'pfeifenhauch'))));
AMB.wellen.forEach(([x, y], i) => o += pos(x, y, an('welle', i * .9, g('welle'))));
AMB.funken.forEach(([x, y], i) => o += pos(x, y, an('funke', i * .43, g('funke'))));
let gust = ''; for (const k of ['a', 'b']) HALF[k].forEach((l) => gust += `<path class="stoss" d="M${l.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}" fill="none" stroke="#f8fffb" stroke-width="${M.stoss.breite}" stroke-dasharray="${M.stoss.strichPx}" stroke-linecap="round"/>`);
AMB.funken.forEach(([x, y], i) => gust += pos(x, y + 24, `<g class="runeblitz" style="animation-delay:${f(i * M.stoss.runenNacheinanderS)}s">${g('glimmen')}</g>`));
o += iff('dreht', `<g class="{{ richtung }}">${gust}</g>`);
let ghost = (k) => PFEILE[k].map(([x, y, a]) => pos(x, y, an('blink', 0, g('pfeil-geist')), ` rotate(${a})`)).join('');
o += iff('ansageB', ghost('b')) + iff('ansageA', ghost('a'));
o += iff('ansage', pos(AMB.anemor[0] - 26, AMB.anemor[1] + 30, an('atem', 0, g('atem')), ' rotate(-22) scale(1.3)') + pos(...AMB.anemor, an('atmen', 0, g('anemor-pustet'))));
o += iff('ruhig', pos(...AMB.anemor, an('atmen', 0, g('anemor')), ' scale(.85)'));
// Gegner
const gg = JSON.parse(fs.readFileSync(D + 'quelle/gegner.json'));
const namen = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'], N = 16;
let en = '';
for (let i = 0; i < N; i++) { const e = gg[namen[i % 6]], k = .68; en += `<g transform="{{ e${i} }}"><svg x="${f(-e.w * k / 2)}" y="${f(14 - e.h * k)}" width="${f(e.w * k)}" height="${f(e.h * k)}" viewBox="0 0 ${e.w} ${e.h}" overflow="visible">${e.svg}</svg></g>`; }
const thin = (l) => l.filter((_, i) => i % 2 === 0 || i === l.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]);
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r2 = 0; r2 <= 14; r2++) grid += `M50 ${50 + r2 * 40}H850`;
const css = `body{margin:0;font-family:system-ui,sans-serif;background:#1f333a}
.strom1{animation:s1 ${M.strom.dauerS[0]}s linear infinite}.strom2{animation:s2 ${M.strom.dauerS[1]}s linear infinite}
@keyframes s1{to{stroke-dashoffset:-96px}}@keyframes s2{to{stroke-dashoffset:-72px}}
.strom1 path{animation:s1 ${M.strom.dauerS[0]}s linear infinite}.strom2 path{animation:s2 ${M.strom.dauerS[1]}s linear infinite}.strom1,.strom2{animation:none}
.pfeil{animation:pf ${M.pfeil.periodeS}s ease-in-out infinite}@keyframes pf{0%,100%{opacity:${M.pfeil.deckkraft[0]};transform:scale(${M.pfeil.skala[0]})}30%{opacity:1;transform:scale(${M.pfeil.skala[1]})}}
.puls{animation:pu ${M.weiche.puls.periodeS / 2}s ease-in-out infinite alternate}@keyframes pu{to{transform:scale(${M.weiche.puls.skala[1]})}}
.flatter{animation:fl ${M.wimpel.flatternS / 2}s ease-in-out infinite alternate}@keyframes fl{from{transform:scale(1,${M.wimpel.skalaY[0]})}to{transform:scale(.92,${M.wimpel.skalaY[1]}) rotate(8deg)}}
.cw{animation:sp ${M.windrad.umdrehungS}s linear infinite}.ccw{animation:sp ${M.windrad.umdrehungS}s linear infinite reverse}
.cwschnell{animation:sp ${M.windrad.beimDrehenS}s linear infinite}.ccwschnell{animation:sp ${M.windrad.beimDrehenS}s linear infinite reverse}@keyframes sp{to{transform:rotate(360deg)}}
.a .orbit{animation:sp linear infinite}.b .orbit{animation:sp linear infinite reverse}
.schweb{animation:sw ${M.schwebewiese.periodeS / 2}s ease-in-out infinite alternate}@keyframes sw{from{transform:translateY(0) rotate(-${M.schwebewiese.neigungGrad}deg)}to{transform:translateY(-${M.schwebewiese.hubPx}px) rotate(${M.schwebewiese.neigungGrad}deg)}}
.pendel{animation:pe ${M.seilgoblin.periodeS / 2}s ease-in-out infinite alternate}@keyframes pe{from{transform:rotate(-${M.seilgoblin.pendelGrad}deg)}to{transform:rotate(${M.seilgoblin.pendelGrad}deg)}}
.flug{animation:fg ${M.flugschaf.periodeS / 2}s ease-in-out infinite alternate}@keyframes fg{to{transform:translate(${M.flugschaf.wegPx[0]}px,-${M.flugschaf.wegPx[1]}px)}}
.brock{animation:br ${M.brocken.periodeS / 2}s ease-in-out infinite alternate}@keyframes br{to{transform:translateY(-${M.brocken.hubPx}px)}}
.bereit{animation:be ${M.bereit.periodeS / 2}s ease-in-out infinite alternate}@keyframes be{from{transform:scale(${M.bereit.skala[0]});opacity:${M.bereit.deckkraft[0]}}to{transform:scale(${M.bereit.skala[1]});opacity:1}}
.nebel{animation:ne ${M.nebel.periodeS / 2}s ease-in-out infinite alternate}@keyframes ne{from{transform:translateX(-${M.nebel.wegPx / 2}px)}to{transform:translateX(${M.nebel.wegPx / 2}px)}}
.hauch{animation:ha ${M.pfeifen.periodeS}s linear infinite;opacity:0}@keyframes ha{0%{opacity:0;transform:translateY(0) scale(.5)}20%{opacity:1}100%{opacity:0;transform:translateY(-${M.pfeifen.steigPx}px) scale(1.15)}}
.funke{animation:fu ${M.funken.periodeS}s ease-in-out infinite}@keyframes fu{0%,100%{opacity:.1;transform:scale(.5)}50%{opacity:1;transform:scale(1.2)}}
.welle{animation:we ${M.wellen.periodeS}s ease-in-out infinite}@keyframes we{0%,100%{opacity:0;transform:translateX(-10px)}50%{opacity:1;transform:translateX(10px)}}
.stoss{animation:st ${M.stoss.dauerS}s ease-out both}.b .stoss{animation-name:stb}@keyframes st{0%{stroke-dashoffset:600px;opacity:0}20%{opacity:.95}100%{stroke-dashoffset:0;opacity:0}}@keyframes stb{0%{stroke-dashoffset:-600px;opacity:0}20%{opacity:.95}100%{stroke-dashoffset:0;opacity:0}}
.runeblitz{animation:rb .7s ease-out both;opacity:0}@keyframes rb{0%{opacity:0;transform:scale(.4)}40%{opacity:1;transform:scale(2)}100%{opacity:0;transform:scale(1)}}
.blink{animation:bl ${M.ansage.geistPfeilBlinkS}s steps(2,start) infinite}@keyframes bl{to{visibility:hidden}}
.atem{animation:at ${M.ansage.atemS}s ease-out infinite}@keyframes at{0%{opacity:0;transform:translateX(30px) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translateX(-30px) scale(1.1)}}
.atmen{animation:am ${M.anemor.atmenS / 2}s ease-in-out infinite alternate}@keyframes am{to{transform:translateY(-${M.anemor.hubPx}px)}}
button{font:600 16px system-ui,sans-serif;min-height:48px;padding:0 20px;border-radius:10px;border:3px solid #2b1a10;background:#f2c14e;color:#2b1a10;cursor:pointer;white-space:nowrap}
button.still{background:#cfe3da}
.stein{position:absolute;background:transparent;border:0;padding:0}
.stein:focus-visible{outline:4px solid #fff6a1}
@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}.hauch,.funke,.runeblitz,.stoss,.nebel,.atem,.orbit{display:none}}`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const layer = (body, extra = '') => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="${full}${extra}" aria-hidden="true">${body}</svg>`;
const data = JSON.stringify({ A: thin(ROUTE_A), B: thin(ROUTE_B) });
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Akt III: Der Windkreis</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:1580px;height:760px;position:relative;overflow:hidden;background:#1f333a">
<img src="${ID.scene}" alt="Der Windkreis: Windstein in der Mitte zweier Wegringe, sechs windgeschliffene Steine, schwebende Wiese, Windorgel" style="${full}">
${layer(o)}
${layer(en)}
<sc-if value="{{ zeigTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Türme auf den Bauplätzen rund um die großen Bauten" style="${full}"></sc-if>
<sc-if value="{{ zeigRaster }}" hint-placeholder-val="{{ false }}">${layer(`<path d="${grid}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>`)}</sc-if>
<button class="stein" style="left:742px;top:240px;width:104px;height:178px" aria-label="Windstein antippen: Wind drehen" onClick="{{ drehen }}"></button>
<div style="position:absolute;left:24px;top:696px;right:24px;display:flex;gap:16px;align-items:center;color:#fbf1d8">
<button class="{{ drehKlasse }}" onClick="{{ drehen }}">{{ drehText }}</button>
<button onClick="{{ sagAn }}">Anemor dreht selbst (Ansage)</button>
<button class="still" onClick="{{ tuerme }}">{{ tuermeText }}</button>
<button class="still" onClick="{{ raster }}">Raster</button>
<div style="font-size:18px;font-weight:600">{{ status }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1580,"height":760}}'>
const ROUTEN = ${data};
const LEN = {};
for (const k of ['A', 'B']) { let s = 0; LEN[k] = ROUTEN[k].map((p, i) => { if (i) s += Math.hypot(p[0] - ROUTEN[k][i - 1][0], p[1] - ROUTEN[k][i - 1][1]); return s; }); }
const punkt = (k, d) => { const P = ROUTEN[k], L = LEN[k]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const t = Math.max(0, Math.min(1, (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1))); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; };
const N = ${N}, GABEL = 535, START = 200, TEMPO = 62, LADEN = 8, DREH = ${M.stoss.dauerS}, ANSAGE = ${M.ansage.dauerS};
const WINKEL = ${JSON.stringify(AMB.wimpel.map((w) => w[3]))};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const gegner = [];
    for (let i = 0; i < N; i++) { const d = START + i * 150; gegner.push({ d: d, r: d > GABEL ? 'A' : null }); }
    this.state = { wind: 'a', phase: 'bereit', t: 0, tuerme: false, raster: false, gegner: gegner };
  }
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.still) this.timer = setInterval(() => this.takt(0.05), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  takt(dt) {
    let { wind, phase, t, gegner } = this.state;
    t += dt;
    if (phase === 'ansage' && t >= ANSAGE) { wind = wind === 'a' ? 'b' : 'a'; phase = 'dreht'; t = 0; }
    else if (phase === 'dreht' && t >= DREH) { phase = 'laedt'; t = 0; }
    else if (phase === 'laedt' && t >= LADEN) { phase = 'bereit'; t = 0; }
    gegner = gegner.map((e) => {
      let d = e.d + TEMPO * dt, r = e.r;
      if (!r && d >= GABEL) r = wind.toUpperCase();
      const L = LEN[r || 'A'];
      if (d > L[L.length - 1]) { d = START; r = null; }
      return { d: d, r: r };
    });
    this.setState({ wind: wind, phase: phase, t: t, gegner: gegner });
  }
  renderVals() {
    const s = this.state, a = s.wind === 'a', ph = s.phase;
    const voll = ph === 'bereit' || ph === 'ansage' ? 5 : ph === 'dreht' ? 0 : Math.floor(s.t / LADEN * 5);
    const v = {
      a: a, b: !a, richtung: a ? 'a' : 'b', bereit: ph === 'bereit', dreht: ph === 'dreht', ansage: ph === 'ansage', ruhig: ph !== 'ansage',
      ansageA: ph === 'ansage' && !a, ansageB: ph === 'ansage' && a,
      weiche0: a ? 0 : 180, weiche1: a ? 180 : 0,
      radKlasse: (a ? 'cw' : 'ccw') + (ph === 'dreht' ? 'schnell' : ''),
      schnoerkelDreh: a ? 'rotate(90)' : 'rotate(-90) scale(-1 1) rotate(180)',
      zeigTuerme: s.tuerme, zeigRaster: s.raster,
      tuermeText: s.tuerme ? 'Türme aus' : 'Türme zeigen',
      drehKlasse: ph === 'bereit' ? '' : 'still',
      drehText: ph === 'bereit' ? 'Windstein antippen: Wind drehen' : ph === 'laedt' ? 'Windstein lädt ' + voll + ' von 5' : ph === 'dreht' ? 'Der Wind dreht' : 'Anemor holt Luft',
      status: (a ? 'Wind im Sonnenlauf: außen oben, innen unten.' : 'Wind gegen die Sonne: außen unten, innen oben.') + ' Wer schon im Ring ist, läuft seinen Weg zu Ende.',
      drehen: () => { if (this.state.phase === 'bereit') { this.setState({ wind: this.state.wind === 'a' ? 'b' : 'a', phase: this.still ? 'bereit' : 'dreht', t: 0 }); } },
      sagAn: () => { if (this.state.phase !== 'ansage' && this.state.phase !== 'dreht') this.setState({ phase: 'ansage', t: 0 }); },
      tuerme: () => this.setState({ tuerme: !this.state.tuerme }),
      raster: () => this.setState({ raster: !this.state.raster }),
    };
    WINKEL.forEach((w, i) => { v['wimpel' + i] = w + (a ? 90 : -90); });
    for (let i = 0; i < 5; i++) { v['l' + i] = i < voll; v['n' + i] = i >= voll; }
    s.gegner.forEach((e, i) => { const p = punkt(e.r || 'A', e.d); v['e' + i] = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'; });
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') }, title: 'Akt III: Der Windkreis', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 760, title: 'Der Windkreis', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
console.log('Fläche', Math.round(html.length / 1024), 'KB');
