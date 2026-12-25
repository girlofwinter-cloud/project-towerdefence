// Flaeche in Claude Design: Szene und Tuerme als Asset, Figuren inline, Werte aus motion.json. Zuschauer antippbar, Gegner laufen.
import fs from 'fs';
import { figs, POS, M, STAT, SK, BILDNAMEN } from './figs.mjs';
import { pathData } from './weg.mjs';
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/dc066c96e911f9ed60c8de16ad1dc744', tuerme: '/_blob/986b7f7ee8de1250f94493469e11fb14', hoplit: '/_blob/88abcb33341df3963d400158a48bdd29', zentaur: '/_blob/d58baef6ffa8376be344a7e55dc125c6', golem: '/_blob/405dadbe0cd1f919f838d88a2c534081', amazone: '/_blob/4fb820f77d2952ddebaac0fee5c90001', minotaur: '/_blob/896188ce8e762390281571fac4932a25', talos: '/_blob/232760bc05a1d20ae7c3a1f613ae89af' };
const NAMEN = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'];
const dim = Object.fromEntries(NAMEN.map((n) => { const m = fs.readFileSync(D + `shots/g-${n}.svg`, 'utf8').match(/width="([\d.]+)" height="([\d.]+)"/); return [n, [Math.round(m[1] * 6.8) / 10, Math.round(m[2] * 6.8) / 10]]; }));
const cl = pathData().cl; const ROUTE = cl.filter((_, i) => i % 3 === 0 || i === cl.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]);
const at = (x, y, body, k = 1) => `<g transform="translate(${x} ${y})${k !== 1 ? ` scale(${k})` : ''}">${body}</g>`;
const an = (cls, delay, body) => `<g class="${cls}" style="animation-delay:-${delay.toFixed(2)}s">${body}</g>`;
const W = (body) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none" aria-hidden="true">${body}</svg>`;
const iff = (v, body) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ false }}">${body}</sc-if>`;
// Schicht 1: Welle, Zuschauer
let a = '';
for (let k = 0; k < 8; k++) a += `<g opacity="{{ w${k} }}">${figs[`welle-${k}`]}</g>`;
STAT.forEach(([x, y], i) => a += at(x, y, `<g style="display:{{ ring${i} }}" class="tipp">${figs.ring}</g>` + iff(`schlaf${i}`, figs[`zuschauer-${i + 1}`]) + iff(`wach${i}`, figs[`zuschauer-${i + 1}-wach`]), SK));
// Schicht 2: Strahl
const S = M.strahl;
let b = S.lagen.map(([, al], j) => `<path d="{{ b${j} }}" fill="${j < 3 ? S.farbeAussen : S.farbe}" opacity="{{ a${j} }}"/>`).join('');
for (let j = 0; j < 7; j++) { const k = 1 - j * .12; b += `<ellipse cx="{{ ex }}" cy="{{ ey }}" rx="${(S.endfleck.rx * k).toFixed(1)}" ry="${(S.endfleck.ry * k).toFixed(1)}" fill="${S.farbeAussen}" opacity="{{ ea }}"/>`; }
for (let i = 0; i < S.staub.anzahl; i++) b += `<circle cx="{{ d${i}x }}" cy="{{ d${i}y }}" r="${(S.staub.r[0] + ((i * .271) % 1) * (S.staub.r[1] - S.staub.r[0])).toFixed(1)}" fill="#ffffff" opacity="{{ d${i}a }}"/>`;
STAT.forEach((_, i) => b += iff(`wach${i}`, at(...POS.sternbild[i], `<g opacity="{{ sa }}" transform="scale({{ sk }})">${figs.sternhell}</g>`) + at(...POS.ziel[i], `<g opacity="{{ auf }}" transform="translate(0 {{ aufy }})">${figs.aufgang}</g>`)));
// Schicht 3: Gegner
const TYPES = ['hoplit', 'zentaur', 'hoplit', 'golem', 'amazone', 'hoplit', 'minotaur', 'talos', 'hoplit', 'zentaur', 'amazone', 'golem', 'hoplit', 'minotaur', 'hoplit', 'amazone'];
const en = TYPES.map((n, i) => { const [w, h] = dim[n]; return `<div style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;{{ e${i}s }}"><div style="position:absolute;left:${(w / 2 - 16).toFixed(1)}px;top:${(h - 8).toFixed(1)}px;width:28px;height:8px;border:2.2px solid #e6fff6;border-radius:50%;display:{{ e${i}r }}"></div><img src="${ID[n]}" alt="" style="position:absolute;left:0;top:0;width:100%;height:100%;filter:{{ e${i}f }}"></div>`; }).join('');
// Schicht 4: Effekte, Bild im Spiegel, Ladering
let fx = at(...POS.mond, an('mondschein', 0, figs.mondschein));
POS.sternbild.forEach(([x, y], i) => fx += at(x, y, an('stern', i * .63, figs.stern), .7));
POS.funkel.forEach(([x, y], i) => fx += at(x, y, an('funkel', i * .47, figs.funkel), [1, .7, .85][i % 3]));
POS.nebel.forEach(([x, y, k], i) => fx += at(x, y, an('nebel', i * 3.1, figs.nebel), k));
POS.flamme.forEach(([x, y, k], i) => fx += at(x, y, an('flamme', i * .23, figs.flamme), k));
for (let i = 0; i < 3; i++) fx += at(...POS.dampf[0], an('dampf', i * 1.5, figs.dampf));
POS.kringel.forEach(([x, y], i) => fx += at(x, y, an('kringel', i * 1.4, figs.kringel)));
POS.motte.forEach(([x, y], i) => fx += at(x, y, an('motte', i * .9, figs.motte)));
for (let i = 0; i < 4; i++) fx += at(POS.rauch[0][0], POS.rauch[0][1] - 14, an('rauch', i, figs.rauch));
POS.schnuppe.forEach(([x, y], i) => fx += at(x, y, an('schnuppe', i * 5.5, figs.schnuppe)));
for (let i = 0; i < 3; i++) fx += at(...POS.nabel, an('nabelring', i * 1.2, figs.nabelring));
const bez = ([p, q, r], t) => [0, 1].map((j) => (1 - t) ** 2 * p[j] + 2 * (1 - t) * t * q[j] + t * t * r[j]);
const BAHNEN = [[[118, 62], [66, 200], [78, 370]], [[232, 24], [206, 48], [176, 66]], [[392, 38], [428, 80], [448, 122]], [[604, 20], [690, 36], [726, 62]], [[748, 46], [872, 180], [818, 372]]];
BAHNEN.forEach((B, j) => { for (let i = 0; i < M.staubBahn.jeBahn; i++) { const p0 = B[0], p1 = B[2]; fx += `<circle cx="${p0[0]}" cy="${p0[1]}" r="1.8" fill="#fff6c8" class="bahn" style="--x1:${(bez(B, .5)[0] - p0[0]).toFixed(0)}px;--y1:${(bez(B, .5)[1] - p0[1]).toFixed(0)}px;--x2:${p1[0] - p0[0]}px;--y2:${p1[1] - p0[1]}px;animation-delay:-${(i * M.staubBahn.periodeS / M.staubBahn.jeBahn + j * .4).toFixed(2)}s"/>`; } });
const [vx, vy] = POS.vision; let top = '';
for (let i = 0; i < 5; i++) top += `<g transform="translate(${vx} ${vy}) scale({{ vk }})" opacity="{{ o${i} }}">${figs[`bild-${i + 1}`]}</g>`;
top += `<g style="display:{{ dLade }}"><circle cx="${POS.spiegel[0]}" cy="${POS.spiegel[1]}" r="${M.laden.ringR}" fill="none" stroke="${M.laden.spur}" stroke-width="6"/><circle cx="${POS.spiegel[0]}" cy="${POS.spiegel[1]}" r="${M.laden.ringR}" fill="none" stroke="${M.laden.farbe}" stroke-width="${M.laden.breite}" stroke-linecap="round" stroke-dasharray="{{ lade }} 400" transform="rotate(-90 ${POS.spiegel.join(' ')})"/></g>`;
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const css = `body{margin:0}
button.z{position:absolute;background:transparent;border:0;border-radius:40px;cursor:pointer;padding:0;width:92px;height:122px}
button.z:focus-visible{outline:4px solid #ffe6a6}
.flamme,.stern,.funkel,.mondschein,.kringel,.nabelring,.tipp{transform-box:fill-box;transform-origin:50% 50%}
.flamme{transform-origin:50% 90%;animation:flamme ${M.flamme.periodeS / 2}s ease-in-out infinite alternate}
.stern{animation:stern ${M.stern.periodeS / 2}s ease-in-out infinite alternate}
.funkel{animation:funkel ${M.funkel.periodeS}s ease-in-out infinite}
.mondschein{animation:mond ${M.mondschein.periodeS / 2}s ease-in-out infinite alternate}
.kringel{opacity:0;animation:kringel ${M.kringel.periodeS}s linear infinite}
.nabelring{opacity:0;animation:nabel ${M.nabelring.periodeS}s ease-out infinite}
.motte{animation:motte ${M.motte.periodeS}s linear infinite}
.nebel{animation:nebel ${M.nebel.periodeS}s ease-in-out infinite alternate}
.dampf{opacity:0;animation:dampf ${M.dampf.periodeS}s linear infinite}
.rauch{opacity:0;animation:rauch ${M.rauch.periodeS}s linear infinite}
.schnuppe{opacity:0;animation:schnuppe ${M.schnuppe.alleS}s linear infinite}
.bahn{opacity:0;animation:bahn ${M.staubBahn.periodeS}s linear infinite}
.tipp{animation:tipp ${M.tippRing.periodeS / 2}s ease-in-out infinite alternate}
@keyframes flamme{from{transform:scaleY(.9)}to{transform:scale(.94,1.14)}}
@keyframes stern{from{opacity:.45;transform:scale(.7)}to{opacity:1;transform:scale(1.1)}}
@keyframes funkel{0%,100%{opacity:0;transform:scale(.3)}50%{opacity:1;transform:scale(1.1)}}
@keyframes mond{from{transform:scale(${M.mondschein.skala[0]});opacity:.7}to{transform:scale(${M.mondschein.skala[1]});opacity:1}}
@keyframes kringel{0%{opacity:.9;transform:scale(.3)}100%{opacity:0;transform:scale(1.5)}}
@keyframes nabel{0%{opacity:.9;transform:scale(${M.nabelring.skala[0]})}100%{opacity:0;transform:scale(${M.nabelring.skala[1]})}}
@keyframes motte{0%,100%{transform:translate(18px,0)}25%{transform:translate(0,9px)}50%{transform:translate(-18px,0)}75%{transform:translate(0,-9px)}}
@keyframes nebel{from{transform:translateX(-${M.nebel.weg}px);opacity:.6}to{transform:translateX(${M.nebel.weg}px);opacity:1}}
@keyframes dampf{0%{opacity:0;transform:translate(0,4px)}30%{opacity:1}100%{opacity:0;transform:translate(6px,-${M.dampf.hubPx}px)}}
@keyframes rauch{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(14px,-${M.rauch.hubPx}px)}}
@keyframes schnuppe{0%{opacity:0;transform:translate(0,0)}2%{opacity:1}8%{opacity:0;transform:translate(${M.schnuppe.weg[0]}px,${M.schnuppe.weg[1]}px)}100%{opacity:0;transform:translate(${M.schnuppe.weg[0]}px,${M.schnuppe.weg[1]}px)}}
@keyframes bahn{0%{opacity:0;transform:translate(0,0)}15%{opacity:.95}50%{transform:translate(var(--x1),var(--y1))}85%{opacity:.9}100%{opacity:0;transform:translate(var(--x2),var(--y2))}}
@keyframes tipp{from{transform:scale(${M.tippRing.skala[0]});opacity:.6}to{transform:scale(${M.tippRing.skala[1]});opacity:1}}
@media (prefers-reduced-motion:reduce){g,circle{animation:none!important}.schnuppe,.rauch,.dampf,.bahn,.kringel,.nabelring,.funkel{display:none}}`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const btn = STAT.map(([x, y], i) => `<button class="z" aria-label="Mondstrahl auf Zuschauer ${i + 1} richten: ${BILDNAMEN[i]}" onClick="{{ tip${i} }}" style="left:${x + 340 - 46}px;top:${y + 10 - 120}px"></button>`).join('\n');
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
<div style="width:1580px;height:680px;position:relative;overflow:hidden;background:#111f34">
<img src="${ID.scene}" alt="Riesentheater bei Nacht: Mondspiegel an der tuerkisen Quelle, fuenf steinerne Zuschauer, Sternbild" style="${full}">
${W(a)}
${W(b)}
<div style="position:absolute;left:0;top:0;pointer-events:none;display:{{ dGegner }}">${en}</div>
<img src="${ID.tuerme}" alt="" style="${full};pointer-events:none;display:{{ dTuerme }}">
${W(fx)}
${W(top)}
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;pointer-events:none;display:{{ dRaster }}" aria-hidden="true"><path d="${grid}" stroke="#ffffff" stroke-opacity=".35" fill="none"/></svg>
${btn}
<div style="position:absolute;left:12px;top:12px;padding:6px 14px;border-radius:14px;background:#111f34;border:2px solid #2b1a10;color:#f6e8cd;font:16px sans-serif">{{ hinweis }}</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"tuerme":{"editor":"boolean","default":false},"raster":{"editor":"boolean","default":false},"$preview":{"width":1580,"height":680}}'>
const ROUTE = ${JSON.stringify(ROUTE)};
const O = ${JSON.stringify(POS.spiegel)}, Z = ${JSON.stringify(POS.ziel)};
const M = ${JSON.stringify({ strahl: M.strahl, schwenk: M.schwenk, welle: M.welle, vision: M.vision, laden: M.laden })};
const DIM = ${JSON.stringify(TYPES.map((n) => dim[n]))};
const NAMEN = ${JSON.stringify(BILDNAMEN)};
const pol = (i) => [Math.atan2(Z[i][1] - O[1], Z[i][0] - O[0]), Math.hypot(Z[i][0] - O[0], Z[i][1] - O[1])];
const LEN = ROUTE.slice(1).map((p, i) => Math.hypot(p[0] - ROUTE[i][0], p[1] - ROUTE[i][1]));
const TOTAL = LEN.reduce((a, b) => a + b, 0);
const along = (d) => { let i = 0; while (i < LEN.length - 1 && d > LEN[i]) d -= LEN[i++]; const a = ROUTE[i], b = ROUTE[i + 1], t = LEN[i] ? d / LEN[i] : 0; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, b[0] - a[0]]; };
const f = (n) => Math.round(n * 100) / 100;
class Component extends DCLogic {
  state = { t: 0, ziel: 2, von: 2, start: -20, d: ${JSON.stringify(TYPES.map((n, i) => 360 + i * 120))} };
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (this.still) return;
    this.timer = setInterval(() => this.setState((s) => {
      const dt = 0.05, t = s.t + dt, age = t - s.start;
      const d = s.d.map((v) => { const [x, y] = along(v); const slow = age > M.schwenk.dauerS * M.schwenk.wirktAb && this.drin(x, y, s.ziel) ? 0.7 : 1; return (v + 34 * slow * dt) % TOTAL; });
      return { t, d };
    }), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  drin(x, y, i) { const [a, l] = pol(i), dx = x - O[0], dy = y - O[1], v = dx * Math.cos(a) + dy * Math.sin(a), q = Math.abs(-dx * Math.sin(a) + dy * Math.cos(a)); return v > 10 && v < l + 20 && q < M.strahl.start + (M.strahl.ende - M.strahl.start) * v / l + 8; }
  tip(i) {
    const s = this.state;
    if (i === s.ziel || (!this.still && s.t - s.start < M.laden.dauerS)) return;
    this.setState({ von: s.ziel, ziel: i, start: this.still ? s.t - 2 : s.t });
  }
  renderVals() {
    const s = this.state, S = M.strahl, age = s.t - s.start, sd = M.schwenk.dauerS, schwenk = age < sd;
    const p = Math.max(0, Math.min(1, age / sd)), k = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
    const [a0, l0] = pol(s.von), [a1, l1] = pol(s.ziel), ang = a0 + (a1 - a0) * k, len = l0 + (l1 - l0) * k;
    const wf = schwenk ? M.schwenk.breite : 1, atem = (schwenk ? M.schwenk.deckkraft : 1) * (0.94 + 0.06 * Math.sin(s.t * 6.283 / S.atmenS));
    const ux = Math.cos(ang), uy = Math.sin(ang), v = {};
    const pt = (d, w) => f(O[0] + ux * d - uy * w) + ' ' + f(O[1] + uy * d + ux * w);
    S.lagen.forEach(([q, al], j) => { const w0 = S.start * q, w1 = S.ende * q * wf, l = len + (1 - q) * 18; v['b' + j] = 'M' + pt(20, w0) + 'C' + pt(l * .4, w0 + (w1 - w0) * .45) + ' ' + pt(l * .75, w1) + ' ' + pt(l, w1) + 'C' + pt(l + 30 * q, w1) + ' ' + pt(l + 30 * q, -w1) + ' ' + pt(l, -w1) + 'C' + pt(l * .75, -w1) + ' ' + pt(l * .4, -(w0 + (w1 - w0) * .45)) + ' ' + pt(20, -w0) + 'Q' + pt(8, 0) + ' ' + pt(20, w0) + 'Z'; v['a' + j] = f(al * atem); });
    v.ex = f(O[0] + ux * len); v.ey = f(O[1] + uy * len); v.ea = f(S.endfleck.alpha / 7 * 1.3 * atem);
    for (let i = 0; i < S.staub.anzahl; i++) { const q = (i * 0.618 + s.t * S.staub.tempoPxS / len) % 1, d = 26 + q * (len - 20), w = (S.start + (S.ende * wf - S.start) * q) * (((i * 0.377) % 1) * 1.9 - 0.95); const [x, y] = pt(d, w).split(' '); v['d' + i + 'x'] = x; v['d' + i + 'y'] = y; v['d' + i + 'a'] = f((S.staub.alpha[0] + ((i * 0.53) % 1) * (S.staub.alpha[1] - S.staub.alpha[0])) * Math.min(1, Math.sin(q * 3.14) * 2)); }
    const nach = age - sd;
    for (let r = 0; r < 8; r++) { const q = (nach - r * M.welle.versatzS) / (M.welle.dauerS * 0.6); v['w' + r] = q > 0 && q < 1 ? f(Math.sin(q * Math.PI) * (1 - r * 0.07)) : 0; }
    const au = nach / 1.6; v.auf = au > 0 && au < 1 ? f(Math.sin(au * Math.PI)) : 0; v.aufy = f(-18 * Math.max(0, Math.min(1, au)));
    const fl = nach / 1.4; v.sa = nach < 0 ? 0 : fl < 1 ? f(Math.min(1, fl * 4)) : 0.85; v.sk = fl > 0 && fl < 1 ? f(0.4 + Math.sin(fl * Math.PI) * 0.85 + fl * 0.4) : 0.8;
    const V = M.vision, op = nach < 0 || nach > V.gesamtS ? 0 : Math.min(1, nach / V.einS, (V.gesamtS - nach) / V.ausS);
    v.vk = f(1.02 + 0.02 * Math.sin(s.t * 6.283 / V.periodeS));
    for (let i = 0; i < 5; i++) { v['o' + i] = i === s.ziel ? f(op) : 0; const wach = i === s.ziel && nach >= -0.3; v['wach' + i] = wach; v['schlaf' + i] = !wach; v['ring' + i] = i !== s.ziel && age >= M.laden.dauerS ? 'inline' : 'none'; v['tip' + i] = () => this.tip(i); }
    v.dLade = !schwenk && age < M.laden.dauerS ? 'inline' : 'none'; v.lade = f(Math.min(1, age / M.laden.dauerS) * 6.283 * M.laden.ringR);
    s.d.forEach((d, i) => { const [x, y, dx] = along(d), [w, h] = DIM[i], in_ = !schwenk && this.drin(x, y, s.ziel); const bob = Math.abs(Math.sin(s.t * 8 + i)) * 2; v['e' + i + 's'] = 'transform:translate(' + f(x + 340 - w / 2) + 'px,' + f(y + 10 + 14 - h - bob) + 'px)' + (dx < 0 ? ' scaleX(-1)' : '') + ';z-index:' + Math.round(y) + ';display:' + (x < -340 ? 'none' : 'block'); v['e' + i + 'r'] = in_ ? 'block' : 'none'; v['e' + i + 'f'] = in_ ? 'brightness(1.3) saturate(.6) drop-shadow(0 0 3px #e6fff6)' : 'none'; });
    v.dGegner = (this.props.gegner ?? true) ? 'block' : 'none'; v.dTuerme = (this.props.tuerme ?? false) ? 'block' : 'none'; v.dRaster = (this.props.raster ?? false) ? 'block' : 'none';
    v.hinweis = schwenk ? 'Der Strahl schwenkt ...' : age < M.laden.dauerS ? NAMEN[s.ziel] + ' (lädt ' + Math.ceil(M.laden.dauerS - age) + ' s)' : 'Zuschauer antippen: Der Mondstrahl schwenkt';
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: '2026-12-25T12:00:00Z' }, title: 'Akt III: Mondspiegel (Quellenvolk)', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 680, title: 'Der Mondspiegel (Zuschauer antippen)', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
// Selbstpruefung: jedes Loch wird von renderVals bedient
const js = html.split('data-dc-script')[1].split('>').slice(1).join('>').split('</script>')[0];
const Comp = new Function('DCLogic', 'window', js + '; return Component;')(class { constructor() { this.props = {}; } setState(u) { Object.assign(this.state, typeof u === 'function' ? u(this.state) : u); } }, {});
const c = new Comp(); c.tip(1); for (let i = 0; i < 60; i++) { c.state.t += .05; } const v = c.renderVals();
const holes = [...html.matchAll(/\{\{ (\w+) \}\}/g)].map((m) => m[1]); const fehlt = [...new Set(holes.filter((h) => !(h in v)))];
console.log('kB', html.length / 1024 | 0, 'fehlt', fehlt, 'NaN', Object.values(v).some((x) => /NaN|undefined/.test(String(x))), 'w', v.w2, v.sa, v.hinweis);
