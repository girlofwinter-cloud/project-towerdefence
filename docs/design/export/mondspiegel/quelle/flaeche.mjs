// Flaeche in Claude Design: Szene als Asset, Figuren inline, Werte aus motion.json. Zuschauer antippbar, Gegner laufen.
import fs from 'fs';
import { FIG, POS, MOTION, ROUTE, BILDER } from './gen.mjs';
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/a54479a15f741b6ee8ee24a129f4967e', tuerme: '/_blob/cc56dcbe6893823dc29f00051d3cb8b6', hoplit: '/_blob/22b89ea37cd7c3702a447a7969ba5f2b', zentaur: '/_blob/bf21aa445350cafb198a59f6805c85e2', golem: '/_blob/02d1bd190ecbc1109b7bbbc7c67dfaef', amazone: '/_blob/7d29a2eb61bfccc9a17bf956b005e832', minotaur: '/_blob/39ab659eaad7d84531204cc2f39421f2', talos: '/_blob/acc44bea41fb791d2a87e9852c8af836' };
const dim = {}; for (const n of ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos']) { const m = fs.readFileSync(D + `vorschau/g-${n}.svg`, 'utf8').match(/width="([\d.]+)" height="([\d.]+)"/); dim[n] = [+m[1] * .68, +m[2] * .68]; }
const at = (x, y, body, extra = '') => `<g transform="translate(${x} ${y})${extra}">${body}</g>`;
const an = (cls, delay, body) => `<g class="${cls}" style="animation-delay:-${delay.toFixed(2)}s">${body}</g>`;
const iff = (v, body) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ false }}">${body}</sc-if>`;
const W = (body, style = '') => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none${style}" aria-hidden="true">${body}</svg>`;
// Zuschauer und Tipp-Ringe
let st = '';
POS.zuschauer.forEach(([x, y], i) => st += at(x, y, `<ellipse cx="0" cy="-10" rx="46" ry="15" fill="none" stroke="#ffe6a6" stroke-width="3" stroke-dasharray="9 7" class="tipp" style="display:{{ ring${i} }}"/>` + iff(`schlaf${i}`, FIG[`zuschauer-${i + 1}`]) + iff(`wach${i}`, FIG[`zuschauer-${i + 1}-wach`])));
// Strahl
const S = MOTION.strahl;
let bm = S.lagen.map((l, k) => `<path d="{{ b${k} }}" fill="${S.farbe}" opacity="{{ a${k} }}"/>`).join('') + `<path d="{{ rand }}" fill="none" stroke="${S.farbe}" stroke-width="${S.rand.breite}" opacity="${S.rand.alpha}"/><ellipse cx="{{ ex }}" cy="{{ ey }}" rx="{{ erx }}" ry="{{ ery }}" fill="${S.farbe}" opacity="${S.endfleck.alpha}"/>`;
for (let i = 0; i < S.staub.anzahl; i++) { const r = S.staub.r[0] + ((i * .271) % 1) * (S.staub.r[1] - S.staub.r[0]); bm += `<circle cx="{{ d${i}x }}" cy="{{ d${i}y }}" r="${r.toFixed(1)}" fill="#ffffff" opacity="{{ d${i}a }}"/>`; }
for (let i = 0; i < 5; i++) bm += `<g transform="{{ bildT }}" opacity="{{ o${i} }}">${FIG[`bild-${i + 1}`]}</g>`;
// Gegner
const TYPES = ['hoplit', 'zentaur', 'hoplit', 'golem', 'amazone', 'hoplit', 'minotaur', 'talos', 'hoplit', 'zentaur', 'amazone', 'golem', 'hoplit', 'minotaur'];
const en = TYPES.map((n, i) => { const [w, h] = dim[n]; return `<div style="position:absolute;left:0;top:0;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;{{ e${i}s }}"><div style="position:absolute;left:${(w / 2 - 16).toFixed(1)}px;top:${(h - 8).toFixed(1)}px;width:28px;height:8px;border:2.2px solid #eef3ff;border-radius:50%;display:{{ e${i}r }}"></div><img src="${ID[n]}" alt="" style="position:absolute;left:0;top:0;width:100%;height:100%;filter:{{ e${i}f }}"></div>`; }).join('');
// Effekte
let fx = at(...POS.theatermond, `<g class="pendel">${FIG.theatermond}</g>`);
POS.flamme.forEach(([x, y, k], i) => fx += at(x, y, an('flamme', i * .13, FIG.flamme), ` scale(${k})`));
POS.stern.forEach(([x, y], i) => fx += at(x, y, an('stern', i * .41, FIG.stern)));
POS.glanz.forEach(([x, y], i) => fx += at(x, y, an('glanz', i * 1.7, FIG.glanz)));
POS.kringel.forEach(([x, y], i) => fx += at(x, y, an('kringel', i * 1.4, FIG.kringel)));
POS.motte.forEach(([x, y], i) => fx += at(x, y, an('motte', i * .7, FIG.motte)));
POS.nebel.forEach(([x, y], i) => fx += at(x, y, an('nebel', i * 1.9, FIG.nebel)));
POS.schnuppe.forEach(([x, y], i) => fx += at(x, y, an('schnuppe', i * 4.7, FIG.schnuppe)));
for (let i = 0; i < 4; i++) fx += at(...POS.rauch[0], an('rauch', i, FIG.rauch));
POS.lid.forEach(([x, y]) => fx += at(x, y - 19, `<g class="lid">${FIG.lid}</g>`));
for (let i = 0; i < 2; i++) fx += at(...POS.zzz[0], an('zzz', i * 1.7, FIG.zzz));
for (const [i, [x, y]] of POS.oellampen.entries()) fx += `<circle cx="${x}" cy="${y - 5}" r="5" fill="#ffd36b" class="oel" style="animation-delay:-${i * .17}s"/>`;
for (let i = 0; i < MOTION.mondstaub.anzahl; i++) fx += `<circle cx="${-200 + (i * 397) % 1300}" cy="${(i * 211) % 640}" r="${(.8 + (i % 3) * .5).toFixed(1)}" fill="#dfe8ff" class="staub" style="animation-delay:-${(i * .73 % 9).toFixed(2)}s"/>`;
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const M = MOTION;
const css = `body{margin:0}
button.z{position:absolute;background:transparent;border:0;border-radius:40px;cursor:pointer;padding:0;width:90px;height:118px}
button.z:focus-visible{outline:4px solid #ffe6a6}
.flamme{animation:flamme ${M.flamme.periodeS / 2}s ease-in-out infinite alternate}
.stern,.glanz,.kringel,.zzz{transform-box:fill-box;transform-origin:50% 50%}
.stern{animation:stern ${M.stern.periodeS / 2}s ease-in-out infinite alternate}
.glanz{animation:glanz ${M.glanz.periodeS}s linear infinite}
.kringel{animation:kringel ${M.kringel.periodeS}s linear infinite}
.motte{animation:motte ${M.motte.periodeS}s linear infinite}
.nebel{animation:nebel ${M.nebel.periodeS}s ease-in-out infinite alternate}
.schnuppe{opacity:0;animation:schnuppe 14s linear infinite}
.rauch{opacity:0;animation:rauch ${M.rauch.periodeS}s linear infinite}
.zzz{animation:zzz ${M.theatermond ? M.zzz.periodeS : 3}s linear infinite}
.lid{opacity:0;animation:lid ${M.lid.alleS}s linear infinite}
.oel{animation:oel ${M.oellampe.periodeS}s ease-in-out infinite alternate}
.staub{animation:staub 9s ease-in-out infinite}
.pendel{animation:pendel ${M.theatermond.periodeS / 2}s ease-in-out infinite alternate}
.tipp{animation:tipp ${M.zuschauer.tippRingPeriodeS}s linear infinite}
@keyframes flamme{from{transform:scaleY(.9)}to{transform:scaleY(1.14) scaleX(.94)}}
@keyframes stern{from{opacity:.25;transform:scale(.55)}to{opacity:1;transform:scale(1)}}
@keyframes glanz{0%,70%,100%{opacity:0;transform:scale(.3)}82%{opacity:1;transform:scale(1)}}
@keyframes kringel{from{transform:scale(.3);opacity:.9}to{transform:scale(1.5);opacity:0}}
@keyframes motte{0%,100%{transform:translate(18px,0)}25%{transform:translate(0,9px)}50%{transform:translate(-18px,0)}75%{transform:translate(0,-9px)}}
@keyframes nebel{from{transform:translateX(-40px);opacity:.5}to{transform:translateX(40px);opacity:1}}
@keyframes schnuppe{0%{opacity:0;transform:translate(-60px,-25px)}3%{opacity:1}8%{opacity:0;transform:translate(60px,25px)}100%{opacity:0;transform:translate(60px,25px)}}
@keyframes rauch{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(14px,-60px)}}
@keyframes zzz{0%{opacity:0;transform:translate(0,0) scale(.6)}30%{opacity:1}100%{opacity:0;transform:translate(10px,-22px) scale(1.1)}}
@keyframes lid{0%,94%{opacity:0}95%,98%{opacity:1}100%{opacity:0}}
@keyframes oel{from{opacity:.4}to{opacity:1}}
@keyframes staub{0%{transform:translate(0,0);opacity:0}50%{opacity:.7}100%{transform:translate(16px,-44px);opacity:0}}
@keyframes pendel{from{transform:rotate(-${M.theatermond.ausschlagGrad}deg)}to{transform:rotate(${M.theatermond.ausschlagGrad}deg)}}
@keyframes tipp{to{stroke-dashoffset:-32}}
@media (prefers-reduced-motion:reduce){g,circle,ellipse{animation:none!important}.schnuppe,.rauch,.staub,.lid{display:none}}`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const btn = POS.zuschauer.map(([x, y], i) => `<button class="z" aria-label="Mondstrahl auf Zuschauer ${i + 1} richten: ${BILDER[i][0]}" onClick="{{ tip${i} }}" style="left:${x + 340 - 45}px;top:${y + 10 - 115}px"></button>`).join('\n');
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Der Mondspiegel</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#17183b">
<img src="${ID.scene}" alt="Riesentheater in klarer Nacht: Mondspiegel an der Quelle, fuenf steinerne Zuschauer, Masken, Theaterkran mit Blechmond" style="${full}">
${W(st)}
${W(bm)}
<div style="position:absolute;left:0;top:0;pointer-events:none;display:{{ dGegner }}">${en}</div>
<img src="${ID.tuerme}" alt="" style="${full};pointer-events:none;display:{{ dTuerme }}">
${W(fx)}
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none;display:{{ dRaster }}" aria-hidden="true"><path d="${grid}" stroke="#ffffff" stroke-opacity=".35" fill="none"/></svg>
${btn}
<div style="position:absolute;left:356px;top:12px;padding:6px 14px;border-radius:14px;background:#17183b;border:2px solid #2b1a10;color:#f7ecdd;font:16px sans-serif">{{ hinweis }}</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"tuerme":{"editor":"boolean","default":false},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
const ROUTE = ${JSON.stringify(ROUTE.map((p) => [Math.round(p[0]), Math.round(p[1])]).filter((p, i, a) => i === 0 || p[0] !== a[i - 1][0] || p[1] !== a[i - 1][1]))};
const POS = ${JSON.stringify({ o: POS.spiegel, z: POS.ziel })};
const S = ${JSON.stringify(MOTION.strahl)};
const B = ${JSON.stringify(MOTION.bild)};
const DIM = ${JSON.stringify(TYPES.map((n) => dim[n].map((v) => Math.round(v * 10) / 10)))};
const NAMEN = ${JSON.stringify(BILDER.map((b) => b[0]))};
const pol = (i) => { const dx = POS.z[i][0] - POS.o[0], dy = POS.z[i][1] - POS.o[1]; return [Math.atan2(dy, dx), Math.hypot(dx, dy)]; };
const LEN = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const TOTAL = LEN.reduce((a, b) => a + b, 0);
const along = (d) => { let i = 0; while (i < LEN.length - 1 && d > LEN[i]) d -= LEN[i++]; const a = ROUTE[i], b = ROUTE[i + 1], t = LEN[i] ? d / LEN[i] : 0; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0]]; };
class Component extends DCLogic {
  state = { t: 0, ziel: 2, von: 2, start: -10, d: ${JSON.stringify(TYPES.map((n, i) => 120 + i * 135))} };
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.still) return;
    this.timer = setInterval(() => this.setState((s) => {
      const dt = 0.05, t = s.t + dt, age = t - s.start;
      const d = s.d.map((v) => { const [x, y] = along(v); const slow = age > S.schwenkS && this.drin(x, y, s.ziel) ? 0.7 : 1; return (v + 34 * slow * dt) % TOTAL; });
      return { t, d };
    }), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  drin(x, y, i) { const [a, l] = pol(i), dx = x - POS.o[0], dy = y - POS.o[1], along_ = dx * Math.cos(a) + dy * Math.sin(a), q = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return along_ > 10 && along_ < l + 20 && q < S.halbBreiteStart + (S.halbBreiteEnde - S.halbBreiteStart) * along_ / l + 6; }
  tip(i) {
    const s = this.state;
    if (i === s.ziel || (!this.still && s.t - s.start < S.ladenS)) return;
    this.setState({ von: s.ziel, ziel: i, start: this.still ? s.t - 2 : s.t });
  }
  renderVals() {
    const s = this.state, age = s.t - s.start, schwenk = age < S.schwenkS;
    const k = schwenk ? (age / S.schwenkS < 0.5 ? 4 * (age / S.schwenkS) ** 3 : 1 - (-2 * age / S.schwenkS + 2) ** 3 / 2) : 1;
    const [a0, l0] = pol(s.von), [a1, l1] = pol(s.ziel), ang = a0 + (a1 - a0) * k, len = l0 + (l1 - l0) * k;
    const wf = schwenk ? S.schwenkBreiteFaktor : 1, atem = 0.975 + 0.125 * Math.sin(s.t * 6.283 / S.atmen.periodeS);
    const ux = Math.cos(ang), uy = Math.sin(ang), o = POS.o, f = (n) => Math.round(n * 10) / 10;
    const pt = (d, w) => f(o[0] + ux * d - uy * w) + ' ' + f(o[1] + uy * d + ux * w);
    const w0 = S.halbBreiteStart, w1 = S.halbBreiteEnde * wf, v = {};
    S.lagen.forEach(([q, al], j) => { v['b' + j] = 'M' + pt(20, w0 * q) + 'L' + pt(len, w1 * q) + 'Q' + pt(len + 34 * q, 0) + ' ' + pt(len, -w1 * q) + 'L' + pt(20, -w0 * q) + 'Z'; v['a' + j] = f(al * atem * 100) / 100; });
    v.rand = 'M' + pt(22, w0) + 'L' + pt(len, w1) + 'M' + pt(22, -w0) + 'L' + pt(len, -w1);
    v.ex = f(o[0] + ux * len); v.ey = f(o[1] + uy * len); v.erx = S.endfleck.rx * wf; v.ery = S.endfleck.ry * wf;
    for (let i = 0; i < S.staub.anzahl; i++) { const p = (i * 0.618 + s.t * S.staub.tempoPxS / len) % 1, d = 26 + p * (len - 26), w = (w0 + (w1 - w0) * p) * (((i * 0.377) % 1) * 1.7 - 0.85); const [x, y] = pt(d, w).split(' '); v['d' + i + 'x'] = x; v['d' + i + 'y'] = y; v['d' + i + 'a'] = f((0.35 + ((i * 0.53) % 1) * 0.55) * Math.sin(p * 3.1)); }
    const nach = age - S.schwenkS, op = nach < 0 || nach > B.dauerS ? 0 : Math.min(1, nach / B.einS, (B.dauerS - nach) / B.ausS) * B.alpha;
    v.bildT = 'translate(' + f(o[0] + ux * len * B.anteilAufStrahl) + ' ' + f(o[1] + uy * len * B.anteilAufStrahl) + ') scale(' + B.skala + ')';
    for (let i = 0; i < 5; i++) { v['o' + i] = i === s.ziel ? f(op * 100) / 100 : 0; const wach = i === s.ziel && age > 0.9; v['wach' + i] = wach; v['schlaf' + i] = !wach; v['ring' + i] = i !== s.ziel && age >= S.ladenS ? 'inline' : 'none'; v['tip' + i] = () => this.tip(i); }
    s.d.forEach((d, i) => { const [x, y, dx] = along(d), [w, h] = DIM[i], in_ = !schwenk && this.drin(x, y, s.ziel); const bob = Math.abs(Math.sin(s.t * 8 + i)) * 2; v['e' + i + 's'] = 'transform:translate(' + f(x + 340 - w / 2) + 'px,' + f(y + 10 + 14 - h - bob) + 'px)' + (dx < 0 ? ' scaleX(-1)' : '') + ';z-index:' + Math.round(y) + ';display:' + (x < -340 ? 'none' : 'block'); v['e' + i + 'r'] = in_ ? 'block' : 'none'; v['e' + i + 'f'] = in_ ? 'grayscale(.6) brightness(1.35) drop-shadow(0 0 3px #eef3ff)' : 'none'; });
    v.dGegner = (this.props.gegner ?? true) ? 'block' : 'none'; v.dTuerme = (this.props.tuerme ?? false) ? 'block' : 'none'; v.dRaster = (this.props.raster ?? false) ? 'block' : 'none';
    v.hinweis = age < S.schwenkS ? 'Der Strahl schwenkt ...' : age < S.ladenS ? NAMEN[s.ziel] + ' (lädt ' + Math.ceil(S.ladenS - age) + ' s)' : 'Zuschauer antippen: Der Mondstrahl schwenkt';
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: '2026-12-24T18:00:00Z' }, title: 'Akt III: Der Mondspiegel', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 680, title: 'Der Mondspiegel (Zuschauer antippen)', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
console.log('kB', html.length / 1024 | 0, 'NaN', /NaN|undefined/.test(html.replace(/\?\? (true|false)/g, '')));
