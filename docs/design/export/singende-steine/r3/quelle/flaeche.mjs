import fs from 'fs';
import { FIG } from './figs.mjs';
import { P, D } from './compose.mjs';
import { SIEBEN, MUTTER } from './stones.mjs';
import { ROUTE } from './weg.mjs';
import { f } from './lib.mjs';
const M = JSON.parse(fs.readFileSync(D + 'singende-steine-motion.json'));
const TU = JSON.parse(fs.readFileSync(D + 'quelle/tuerme.json'));
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SZENE = '/_blob/d098655d8509d0e1d160d98a3fbd6977', TUERME = '/_blob/ebcd25b31dd6933429b697075581b72f';
const at = (n, x, y, sc = 1, extra = '') => `<g transform="translate(${f(x)} ${f(y)})${sc !== 1 ? ` scale(${sc})` : ''}"${extra}>${FIG[n]}</g>`;
const iff = (v, body, ph = false) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${ph} }}">${body}</sc-if>`;
const an = (cls, d, body) => `<g class="${cls}" style="animation-delay:-${f(d)}s">${body}</g>`;
const layer = (body) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;width:1580px;height:680px;pointer-events:none" aria-hidden="true">${body}</svg>`;
// ---- Boden: Rillen, Wirkkreise, Klangringe, Turmschein, Mutterstein, Finger
let g = '';
for (let i = 0; i < 6; i++) g += iff('wandert', `<g class="rille" style="animation-delay:${f(i * M.liedWandert.rillen.nacheinanderS)}s">${FIG['rille-' + i]}</g>`);
SIEBEN.forEach((st, i) => {
  g += iff('s' + i + 'n', `<g transform="translate(${st.mitte})">${an('kreis', i * .3, FIG.kreis)}</g>`, i < 3);
  g += iff('s' + i + 'f', at('kreis-fest', ...st.mitte));
  g += iff('s' + i + 'on', `<g transform="translate(${st.x} ${st.y + 3})">${an('ring', 0, FIG.klangring)}${an('ring', 1.2, FIG.klangring)}</g>`, i < 3);
  const tu = TU.filter(([x, y]) => Math.hypot(x - st.mitte[0], y - st.mitte[1]) <= 104).map(([x, y], k) => `<g transform="translate(${x} ${y + 13})">${an('schein', k * .2, FIG['turm-schein'])}</g>`).join('');
  g += iff('s' + i + 't', tu);
});
g += `<g transform="translate(${MUTTER.x} ${MUTTER.tip})">${an('atmet', 0, FIG['mutter-glanz'])}</g>`;
g += iff('wandert', `<g transform="translate(${MUTTER.x} 176)">${an('welle', 0, FIG['mutter-welle'])}</g>`);
g += iff('klopft', `<g transform="translate(${MUTTER.x} 178)">${an('klopfwelle', 0, FIG['mutter-welle'])}</g>` + SIEBEN.map((s) => `<g transform="translate(${s.x} ${s.y + 8})">${an('staubst', 0, FIG.klopf)}</g>`).join(''));
g += `<g transform="translate(${P.finger})"><g class="{{ fingerKlasse }}">${FIG.finger}</g></g>`;
// ---- Steine
let oben = '';
SIEBEN.forEach((st, i) => {
  let b = iff('s' + i + 'on', an('atmet', i * .4, FIG['aura-' + st.nr]), i < 3) + iff('s' + i + 'x', an('glimm', 0, FIG['aura-' + st.nr]), i === 3);
  b += FIG['stein-' + st.nr] + iff('s' + i + 'on', an('puls', i * .3, FIG['rune-' + st.nr]), i < 3) + iff('s' + i + 'x', an('glimm', 0, FIG['rune-' + st.nr]), i === 3);
  oben += iff('s' + i + 'on', [[-30, -st.H + 8, 0], [28, -st.H - 4, 1], [8, -st.H - 22, 2]].map(([dx, dy, k]) => `<g transform="translate(${st.x + dx} ${Math.max(14, st.tip - 8 + dy)})">${an('splitter', k * .8 + i * .2, FIG['splitter-' + k])}</g>`).join(''), i < 3);
  g += `<g transform="translate(${st.x} ${st.tip})"><g class="heben" style="{{ h${i} }}">${an('schweb', i * .5, b)}</g></g>`;
  oben += iff('s' + i + 'x', `<g transform="translate(${st.x} ${Math.max(16, st.tip - st.H - 10)})">${an('funkeln', 0, FIG.funke)}</g>`, i === 3);
  g += iff('s' + i + 'f', at('halte-reif', st.x, st.y - 2));
  oben += iff('s' + i + 'f', `<g transform="translate(${st.x} ${Math.max(20, st.tip - st.H - 26)})">${an('siegel', 0, FIG.siegel)}</g>`);
});
let lied = ''; for (let k = 0; k < 11; k++) lied += `<g transform="{{ l${k} }}" opacity="{{ lo${k} }}">${FIG['lied-funke']}</g>`;
let luft = `<g transform="translate(1010 -30)">${an('atmet', 2, FIG.strahl)}</g>`;
P.dunst.forEach(([x, y, k], i) => luft += `<g transform="translate(${x} ${y})">${an('dunst', i * 3.4, `<g transform="scale(${k})">${FIG.dunst}</g>`)}</g>`);
P.glitzer.forEach(([x, y, n, k], i) => luft += `<g transform="translate(${x} ${y}) scale(${k})">${an(n === 'pollen' ? 'pollen' : 'glitz', (i * .61) % 3.4, FIG[n])}</g>`);
P.pollen.forEach(([x, y, k], i) => luft += `<g transform="translate(${x} ${y}) scale(${k})">${an('pollen', (i * .83) % 7, FIG.pollen)}</g>`);
P.falter.forEach(([x, y], i) => luft += `<g transform="translate(${x} ${y})">${an('falter', i * 1.7, an('flug', i * .1, FIG.falter))}</g>`);
P.blatt.forEach(([x, y], i) => luft += `<g transform="translate(${x} ${y})">${an('faellt', i * 1.13, FIG.blatt)}</g>`);
// ---- Gegner
const gg = JSON.parse(fs.readFileSync(D + 'quelle/gegner.json'));
const namen = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'], N = 14;
let en = ''; for (let i = 0; i < N; i++) { const e = gg[namen[i % 6]], k = .68; en += `<g transform="{{ e${i} }}"><svg x="${f(-e.w * k / 2)}" y="${f(14 - e.h * k)}" width="${f(e.w * k)}" height="${f(e.h * k)}" viewBox="0 0 ${e.w} ${e.h}" overflow="visible">${e.svg}</svg></g>`; }
const weg = ROUTE.filter((_, i) => i % 2 === 0 || i === ROUTE.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]);
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const img = (src, alt) => `<img src="${src}" alt="${alt}" style="position:absolute;left:0;top:0;width:1580px;height:680px">`;
const css = `body{margin:0;font-family:system-ui,sans-serif;background:#2c3626}
.schweb{animation:sw ${M.schweben.periodeS / 2}s ease-in-out infinite alternate}@keyframes sw{to{transform:translateY(-${M.schweben.hubPx}px)}}
.heben{transition:transform ${M.singt.anhebenS}s ease-out}
.puls{animation:pu ${M.singt.runePuls.periodeS / 2}s ease-in-out infinite alternate}@keyframes pu{from{opacity:${M.singt.runePuls.deckkraft[0]}}to{opacity:1}}
.atmet{animation:am ${M.singt.auraPuls.periodeS / 2}s ease-in-out infinite alternate}@keyframes am{from{opacity:${M.singt.auraPuls.deckkraft[0]}}to{opacity:1}}
.kreis{animation:pk ${M.kreis.puls.periodeS / 2}s ease-in-out infinite alternate}@keyframes pk{from{opacity:${M.kreis.puls.deckkraft[0]}}to{opacity:1}}
.schein{animation:am ${M.turmSchein.periodeS / 2}s ease-in-out infinite alternate}
.ring{animation:ri ${M.klangring.periodeS}s ease-out infinite}@keyframes ri{from{transform:scale(${M.klangring.skala[0]});opacity:${M.klangring.deckkraft[0]}}to{transform:scale(${M.klangring.skala[1]});opacity:0}}
.splitter{animation:sp ${M.splitter.periodeS}s linear infinite}@keyframes sp{0%{opacity:0;transform:translateY(8px)}30%{opacity:1}100%{opacity:0;transform:translateY(-${M.splitter.steigPx - 8}px)}}
.glimm{animation:gm ${M.glimm.periodeS / 2}s ease-in-out infinite alternate}@keyframes gm{from{opacity:${M.glimm.auraDeckkraft[0]}}to{opacity:${M.glimm.auraDeckkraft[1]}}}
.funkeln{animation:fu ${M.glimm.periodeS / 2}s ease-in-out infinite alternate}@keyframes fu{from{transform:scale(${M.glimm.funkeSkala[0]})}to{transform:scale(${M.glimm.funkeSkala[1]})}}
.siegel{animation:si ${M.fest.siegelPeriodeS / 2}s ease-in-out infinite alternate}@keyframes si{to{transform:translateY(-${M.fest.siegelHubPx}px)}}
.rille{opacity:0;animation:rl ${M.liedWandert.rillen.dauerS}s ease-out both}@keyframes rl{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
.welle{opacity:0;animation:we ${M.liedWandert.mutterWelle.dauerS}s ease-out both}@keyframes we{from{opacity:${M.liedWandert.mutterWelle.deckkraft[0]};transform:scale(${M.liedWandert.mutterWelle.skala[0]})}to{opacity:0;transform:scale(${M.liedWandert.mutterWelle.skala[1]})}}
.klopfwelle{opacity:0;animation:kw ${M.klopfen.dauerS}s ease-out both}@keyframes kw{from{opacity:.9;transform:scale(${M.klopfen.mutterWelleSkala[0]})}to{opacity:0;transform:scale(${M.klopfen.mutterWelleSkala[1]})}}
.staubst{opacity:0;animation:su ${M.klopfen.dauerS}s ease-out both}@keyframes su{0%{opacity:0;transform:translateY(4px)}25%{opacity:1}100%{opacity:0;transform:translateY(-6px)}}
.klopfFinger{animation:fi ${M.klopfen.dauerS}s ease-in both}@keyframes fi{40%{transform:rotate(${M.klopfen.fingerHebtGrad}deg)}60%{transform:rotate(-2deg)}}
.pollen{animation:po ${M.pollen.periodeS / 2}s ease-in-out infinite alternate}@keyframes po{from{opacity:${M.pollen.deckkraft[0]};translate:0 0}to{opacity:1;translate:${M.pollen.wegPx[0]}px ${M.pollen.wegPx[1]}px}}
.glitz{animation:gl ${M.glanz.periodeS}s ease-in-out infinite}@keyframes gl{0%,100%{opacity:${M.glanz.deckkraft[0]};transform:scale(${M.glanz.skala[0]})}20%{opacity:1;transform:scale(${M.glanz.skala[1]})}}
.falter{animation:fa ${M.falter.periodeS / 2}s ease-in-out infinite alternate}@keyframes fa{to{transform:translate(${M.falter.radius[0]}px,-${M.falter.radius[1]}px)}}
.flug{animation:fg ${M.falter.fluegelS}s linear infinite alternate}@keyframes fg{to{transform:scaleX(.3)}}
.faellt{animation:fl ${M.blatt.periodeS}s linear infinite}@keyframes fl{0%{opacity:0;transform:translate(0,0) rotate(0)}15%{opacity:1}100%{opacity:0;transform:translate(-${M.blatt.driftPx}px,${M.blatt.fallPx}px) rotate(${M.blatt.drehGrad}deg)}}
.dunst{animation:du ${M.dunst.periodeS / 2}s ease-in-out infinite alternate}@keyframes du{from{transform:translateX(-${M.dunst.wegPx / 2}px)}to{transform:translateX(${M.dunst.wegPx / 2}px)}}
button{font:600 16px system-ui,sans-serif;min-height:48px;padding:0 20px;border-radius:10px;border:3px solid #2b1a10;background:#f2c14e;color:#2b1a10;cursor:pointer;white-space:nowrap}
button.still{background:#e3edd3}
.stein{position:absolute;background:transparent;border:0;padding:0;width:76px;height:100px;border-radius:30px}
button:focus-visible{outline:4px solid #fff6a1}
@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}.ring,.splitter,.faellt{display:none}}`;
const taps = SIEBEN.map((st, i) => `<button class="stein" style="left:${st.x - 38 + 340}px;top:${st.y - 86 + 10}px" aria-label="Singenden Stein ${st.nr} festhalten oder lösen" onClick="{{ tap${i} }}"></button>`).join('');
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Akt III: Die singenden Steine (Runde 2)</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:1580px;height:760px;position:relative;overflow:hidden;background:#2c3626">
${img(SZENE, 'Die singenden Steine im Runenhain: großer Runenstein auf dunkler Scheibe, sieben kleinere Steine am Schlangenweg, Zypressenhaine')}
${layer(g)}
${layer(en)}
<sc-if value="{{ zeigTuerme }}" hint-placeholder-val="{{ false }}">${img(TUERME, 'Türme auf den Bauplaetzen neben den Bauten')}</sc-if>
${layer(oben + lied + luft)}
<sc-if value="{{ zeigRaster }}" hint-placeholder-val="{{ false }}">${layer(`<path d="${grid}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>`)}</sc-if>
${taps}
<div style="position:absolute;left:24px;top:696px;right:24px;display:flex;gap:16px;align-items:center;color:#fbf1d8">
<button onClick="{{ welle }}">Welle beenden: Lied wandert</button>
<button class="still" onClick="{{ klopf }}">Klopfen</button>
<button class="still" onClick="{{ tuerme }}">{{ tuermeText }}</button>
<button class="still" onClick="{{ raster }}">Raster</button>
<div style="font-size:17px;font-weight:600">{{ status }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1580,"height":760}}'>
const WEG = ${JSON.stringify(weg)};
const STEINE = ${JSON.stringify(SIEBEN.map((s) => [s.x, s.tip - 44]))};
const LEN = (() => { let s = 0; return WEG.map((p, i) => { if (i) s += Math.hypot(p[0] - WEG[i - 1][0], p[1] - WEG[i - 1][1]); return s; }); })();
const punkt = (d) => { let i = 1; while (i < LEN.length - 1 && LEN[i] < d) i++; const t = Math.max(0, Math.min(1, (d - LEN[i - 1]) / ((LEN[i] - LEN[i - 1]) || 1))); return [WEG[i - 1][0] + (WEG[i][0] - WEG[i - 1][0]) * t, WEG[i - 1][1] + (WEG[i][1] - WEG[i - 1][1]) * t]; };
const aktiv = (k, fest) => { const a = fest === null ? [] : [fest]; let j = k; while (a.length < 3) { if (a.indexOf(j % 7) < 0) a.push(j % 7); j++; } let n = j; while (a.indexOf(n % 7) >= 0) n++; return { a: a, next: n % 7 }; };
const N = ${N}, DAUER = ${M.liedWandert.dauerS}, KLOPF = ${M.klopfen.periodeS}, KD = ${M.klopfen.dauerS};
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { k: 0, fest: null, tuerme: false, raster: false, t: 0, wander: null, klopft: false, seit: 0, kz: 0 }; }
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.still) return;
    this.timer = setInterval(() => this.tick(.05), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  tick(dt) {
    this.setState((s) => { let w = s.wander, kz = s.kz + dt, klopft = s.klopft;
      if (w) { w = { von: w.von, nach: w.nach, t: w.t + dt }; if (w.t > DAUER) w = null; }
      if (klopft && kz > KD) klopft = false;
      if (!klopft && kz > KLOPF) { klopft = true; kz = 0; }
      return { t: s.t + dt, wander: w, kz: kz, klopft: klopft }; });
  }
  renderVals() {
    const s = this.state, z = aktiv(s.k, s.fest), v = {};
    for (let i = 0; i < 7; i++) {
      const fest = s.fest === i, an = z.a.indexOf(i) >= 0;
      v['s' + i + 'on'] = an; v['s' + i + 'f'] = fest; v['s' + i + 'n'] = an && !fest; v['s' + i + 'x'] = !an && z.next === i; v['s' + i + 't'] = an && s.tuerme;
      v['h' + i] = an ? 'transform:translateY(-8px)' : 'transform:translateY(0px)';
      v['tap' + i] = () => this.setState((o) => ({ fest: o.fest === i ? null : i }));
    }
    for (let i = 0; i < N; i++) { const d = (340 + i * 135 + s.t * 40) % LEN[LEN.length - 1], p = punkt(d); v['e' + i] = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'; }
    for (let k = 0; k < 11; k++) {
      let tr = 'translate(-900 -900)', op = 0;
      if (s.wander) { const t = s.wander.t / DAUER * 1.5 - k * .045; if (t > 0 && t < 1) { const a = STEINE[s.wander.von], b = STEINE[s.wander.nach], c = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - ${M.liedWandert.bogenHubPx}], m = 1 - t; tr = 'translate(' + (m * m * a[0] + 2 * m * t * c[0] + t * t * b[0]).toFixed(1) + ' ' + Math.max(6, m * m * a[1] + 2 * m * t * c[1] + t * t * b[1]).toFixed(1) + ') scale(' + (.55 + k * .06).toFixed(2) + ')'; op = 1; } }
      v['l' + k] = tr; v['lo' + k] = op;
    }
    v.wandert = !!s.wander; v.klopft = s.klopft; v.fingerKlasse = s.klopft ? 'klopfFinger' : '';
    v.zeigTuerme = s.tuerme; v.zeigRaster = s.raster; v.tuermeText = s.tuerme ? 'Türme ausblenden' : 'Türme zeigen';
    v.welle = () => this.setState((o) => { const alt = aktiv(o.k, o.fest), neu = aktiv(o.k + 1, o.fest); const von = alt.a.filter((i) => neu.a.indexOf(i) < 0)[0], nach = neu.a.filter((i) => alt.a.indexOf(i) < 0)[0]; return { k: o.k + 1, wander: nach === undefined || this.still ? null : { von: von === undefined ? o.k % 7 : von, nach: nach, t: 0 } }; });
    v.klopf = () => this.setState({ klopft: true, kz: 0 });
    v.tuerme = () => this.setState((o) => ({ tuerme: !o.tuerme }));
    v.raster = () => this.setState((o) => ({ raster: !o.raster }));
    v.status = 'Es singen die Steine ' + z.a.map((i) => i + 1).sort().join(', ') + (s.fest === null ? '. Tippe einen Stein an, um ihn festzuhalten.' : '. Stein ' + (s.fest + 1) + ' ist festgehalten.') + ' Als Nächstes: ' + (z.next + 1) + '.';
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().slice(0, 19) + 'Z' }, title: 'Akt III: Die singenden Steine (Runde 2)', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 760, title: 'Die singenden Steine', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
console.log('HTML', Math.round(html.length / 1024), 'KB');
