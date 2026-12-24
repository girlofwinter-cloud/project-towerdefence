// Flaeche: Szene als Asset, Figuren inline mit den Werten aus motion.json/positions.json, Gegner laufen
import fs from 'fs';
import { FIG, WIND, laenge } from './figs.mjs';
import { P, D } from './compose.mjs';
import { HALF, ROUTE_A, ROUTE_B } from './weg.mjs';
import { rng, rr, f } from './lib.mjs';
const M = JSON.parse(fs.readFileSync(D + 'windkreis-motion.json'));
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SZENE = '/_blob/0792db9ded1084a3955f28ba5be2c9f9', TUERME = '/_blob/3562b7b4e6bec2edb0a89c6aed11136a';
const at = (n, x, y, rot = 0, sc = 1, extra = '') => `<g transform="translate(${x} ${y})${rot ? ` rotate(${rot})` : ''}${sc !== 1 ? ` scale(${sc})` : ''}"${extra}>${FIG[n]}</g>`;
const iff = (v, body, ph = false) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${ph} }}">${body}</sc-if>`;
const an = (cls, d, body, st = '') => `<g class="${cls}" style="animation-delay:-${f(d)}s;${st}">${body}</g>`;
const layer = (body) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;width:1580px;height:680px;pointer-events:none" aria-hidden="true">${body}</svg>`;
let o = iff('bereit', an('bereit', 0, at('bereit-ring', ...P.scheibe).replace(/^<g transform="translate\((\S+) (\S+)\)"/, '<g transform="translate($1 $2)"')), true);
P.boden.forEach(([x, y, k, op], i) => o += `<g transform="translate(${x} ${y})"><g class="{{ hebt }}">${an('zieht', i * 3.3, `<g transform="scale(${k})" opacity="${op}">${FIG['schwade-tief']}</g>`)}</g></g>`);
o += iff('dreht', `<g transform="translate(${P.scheibe})"><g class="runenbild">${FIG.runenbild}</g></g>`);
// ruhende und aktive Haelfte
o += iff('a', at('ruht-b', 0, 0) + iff('ruhig', at('glanz-a', 0, 0), true), true) + iff('b', at('ruht-a', 0, 0) + iff('ruhig', at('glanz-b', 0, 0)));
let fahnenDaten = {};
for (const k of ['a', 'b']) {
  let s = WIND[k].rand.map(([x, y, a, n], i) => at(n, x, y, a).replace(/>/, '>' + `<g class="halm" style="animation-delay:-${f((i % 13) * M.randhalme.versatzJeStueckS)}s">`) + '</g>').join('');
  WIND[k].fahnen.forEach(([, , , , , n, sc], i) => s += `<g transform="{{ w${k}${i} }}" opacity="{{ o${k}${i} }}"><g transform="scale(${sc})">${FIG[n]}</g></g>`);
  o += iff(k, iff('ruhig', s, k === 'a'), k === 'a');
  fahnenDaten[k] = WIND[k].fahnen.map(([li, d]) => [li, d]);
}
const pfeile = (k) => P.pfeile[k].map(([x, y, a]) => at('pfeilplatte', x, y, a) + `<g transform="translate(${x} ${y}) rotate(${a})">${an('puls', 0, FIG.pfeilrune)}</g>`).join('');
o += iff('a', pfeile('a'), true) + iff('b', pfeile('b'));
// Ansage: Geisterfahnen auf der ruhenden Haelfte
const geist = (k) => `<g class="blink">${WIND[k].fahnen.map(([, , x, y, a]) => at('windfahne-geist', x, y, a)).join('')}</g>`;
o += iff('ansageA', geist('a')) + iff('ansageB', geist('b'));
o += `<g transform="translate(${P.fuchs})">${iff('fuchsSchlaeft', an('atem', 0, FIG.fuchs), true)}${iff('fuchsWach', FIG['fuchs-wach'])}</g>`;
// Staubkranz: Teilchen auf zwei Bahnen, hinten/vorn je nach Winkel
const KN = M.kranz.teilchen;
const kranz = (ebene) => { let s = ''; for (let i = 0; i < KN; i++) s += `<g transform="{{ k${i} }}" opacity="{{ k${ebene}${i} }}">${i % 5 === 0 ? FIG['glanz-gold'] : i % 5 === 2 ? FIG.tau : `<circle r="${i % 3 ? 1.6 : 2.3}" fill="${i % 2 ? '#f2fffa' : '#fff6a1'}"/>`}</g>`; return s; };
// Steine: hinten nach vorn, schwebend
[...P.steine].sort((a, b) => a.boden - b.boden).forEach((s) => {
  const gross = s.id === 'gross', r = P.runde.indexOf(s.id);
  let body = iff(gross ? 'aurarest' : `voll`, an('atmet', 6 - (r + 1) * .9, `<g opacity="${gross ? .5 : .65}">${FIG['aura-' + s.id]}</g>`), true) + iff('dreht', `<g class="flamme" style="animation-delay:${f(gross ? 0 : (r + 1) * M.drehen.runenNacheinanderS)}s">${FIG['aura-' + s.id]}</g>`);
  body += FIG['stein-' + s.id]; if (!gross) body += iff('l' + r, FIG['rune-' + s.id], true);
  if (gross) body = iff('dreht', `<g class="wirbel">${body}</g>`) + iff('steht', `<g>${body}</g>`, true);
  o += `<g transform="translate(${s.x} ${s.boden - 2})${gross ? ' scale(1.55)' : ''}">${an('quillt', s.phase, FIG['schwade-fuss'])}</g>`;
  if (gross) o += kranz('h');
  o += `<g transform="translate(${s.x} ${s.y})">${an('schweb' + (gross ? ' gross' : ''), s.phase / 6.283 * M.steine.periodeS, body)}</g>`;
  if (gross) o += kranz('v');
});
o += `<g transform="translate(${P.stern})">${iff('bereit', an('stern', 0, `<g transform="scale(.8)">${FIG.stern}</g>`), true)}${iff('dreht', `<g class="sternstoss">${FIG.stern}</g>`)}</g>`;
o += iff('dreht', `<g transform="translate(${P.scheibe})"><g class="spirale">${FIG.spirale}</g></g>`);
P.glitzer.forEach(([x, y, n, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('glitz', (i * 0.61) % 3.4, FIG[n])}</g>`);
P.lichter.forEach(([x, y], i) => o += `<g transform="translate(${x} ${y})">${an('licht', (i * 1.37) % 7, FIG.leuchtpunkt)}</g>`);
P.lichtstaub.forEach(([x, y], i) => o += at('lichtstaub', x, y, 0, 1).replace(/>/, `><g class="staub" style="animation-delay:-${f(i * .7)}s">`) + '</g>');
P.funkel.forEach(([x, y], i) => o += at('funkel', x, y).replace(/>/, `><g class="funkel" style="animation-delay:-${f(i * .47)}s">`) + '</g>');
P.rauch.forEach(([x, y], i) => o += at('rauch', x, y).replace(/>/, `><g class="rauch" style="animation-delay:-${f(i * 2.1)}s">`) + '</g>');
// Blaetter kreisen mit dem Wind
const q = rng(9); let orbit = '';
for (let i = 0; i < M.blaetter.anzahl; i++) { const rx = rr(q, ...M.blaetter.radiusX), ry = rx * rr(q, .6, .72), dur = rr(q, ...M.blaetter.umlaufS); orbit += `<g transform="translate(${M.blaetter.mitte}) scale(1 ${f(ry / rx * 100) / 100})"><g class="orbit" style="animation-duration:${f(dur)}s;animation-delay:-${f(rr(q, 0, dur))}s"><g transform="translate(${f(rx)} 0) rotate(90)">${FIG[i % 3 ? 'blatt' : 'blatt-gold']}</g></g></g>`; }
o += `<g class="{{ richtung }}">${orbit}</g>`;
// Drehen: Windstoss um beide Ringe
let stoss = ''; const NS = 20; for (let i = 0; i < NS; i++) stoss += `<g transform="{{ s${i} }}">${FIG.stoss}</g>`;
o += iff('dreht', `<g class="stosswelle" transform="">${stoss}</g>`);
// Anemor
o += iff('anemorDa', `<g transform="translate(${P.anemor})">${an('anemorein', 0, an('wogen', 0, `<g transform="scale(1.2)">${iff('ansage', FIG['anemor-pustet'])}${iff('dreht', FIG.anemor)}</g>`))}</g>`);
o += iff('ansage', `<g transform="translate(${P.anemor[0] + 150} ${P.anemor[1] + 26}) rotate(10)">${an('atemstoss', 0, FIG.stoss)}</g>`);
P.nebel.forEach(([x, y, k], i) => o += `<g transform="translate(${x} ${y})">${an('nebel', i * 3.1, `<g transform="scale(${k})">${FIG.nebelbank}</g>`)}</g>`);
// Gegner
const gg = JSON.parse(fs.readFileSync(D + 'quelle/gegner.json'));
const namen = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'], N = 16;
let en = '';
for (let i = 0; i < N; i++) { const e = gg[namen[i % 6]], k = .68; en += `<g transform="{{ e${i} }}"><svg x="${f(-e.w * k / 2)}" y="${f(14 - e.h * k)}" width="${f(e.w * k)}" height="${f(e.h * k)}" viewBox="0 0 ${e.w} ${e.h}" overflow="visible">${e.svg}</svg></g>`; }
const thin = (l) => l.filter((_, i) => i % 2 === 0 || i === l.length - 1).map((p) => [Math.round(p[0]), Math.round(p[1])]);
const H = Object.fromEntries(['a', 'b'].map((k) => [k, HALF[k].map(thin)]));
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const css = `body{margin:0;font-family:system-ui,sans-serif;background:#1f333a}
.schweb{animation:sw ${M.steine.periodeS / 2}s ease-in-out infinite alternate}@keyframes sw{to{transform:translateY(-${M.steine.hubPx}px)}}.schweb.gross{animation-name:swg}@keyframes swg{to{transform:translateY(-${M.steine.hubPxGross}px)}}
.wirbel{animation:wi ${M.drehen.dauerS}s ease-in-out both}@keyframes wi{0%{transform:scaleX(1)}25%{transform:scaleX(.08)}50%{transform:scaleX(-1)}75%{transform:scaleX(-.08)}100%{transform:scaleX(1)}}
.flamme{animation:fm ${M.drehen.dauerS}s ease-out both}@keyframes fm{0%{opacity:0}25%{opacity:1}100%{opacity:.35}}
.halm{animation:hm ${M.randhalme.periodeS / 2}s ease-in-out infinite alternate}@keyframes hm{from{transform:rotate(-${M.randhalme.neigungGrad}deg)}to{transform:rotate(${M.randhalme.neigungGrad}deg)}}
.puls{animation:pu ${M.pfeile.pulsPeriodeS / 2}s ease-in-out infinite alternate}@keyframes pu{from{opacity:${M.pfeile.deckkraft[0]}}to{opacity:1}}
.zieht{animation:zi ${M.nebel.periodeS}s ease-in-out infinite alternate}@keyframes zi{from{transform:translate(-${M.nebel.wegPx}px,4px)}to{transform:translate(${M.nebel.wegPx}px,-4px)}}
.hebt{animation:he ${M.drehen.dauerS}s ease-in-out both}@keyframes he{45%{transform:translateY(-${M.drehen.nebelHebtPx}px);opacity:.4}}
.quillt{animation:qu ${M.nebel.fussPeriodeS}s ease-in-out infinite alternate}@keyframes qu{from{transform:scale(.9,.85)}to{transform:scale(1.14,1.12)}}
.atmet{animation:am ${M.runenAtem.periodeS / 2}s ease-in-out infinite alternate}@keyframes am{from{opacity:.3}to{opacity:1}}
.glitz{animation:gl ${M.glitzer.periodeS}s ease-in-out infinite}@keyframes gl{0%,100%{opacity:${M.glitzer.deckkraft[0]};transform:scale(${M.glitzer.skala[0]})}14%{opacity:1;transform:scale(${M.glitzer.skala[1]})}32%{opacity:.6;transform:scale(1)}}
.licht{animation:li ${M.leuchtpunkte.periodeS}s ease-in-out infinite}@keyframes li{0%,100%{opacity:.35;transform:translate(0,0)}50%{opacity:1;transform:translate(${M.leuchtpunkte.wegPx}px,-${M.leuchtpunkte.wegPx}px)}}
.runenbild{animation:rn ${M.drehen.dauerS}s ease-out both}@keyframes rn{0%{opacity:0;transform:scale(.6)}30%,70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.04)}}
.spirale{animation:sr ${M.drehen.dauerS}s ease-out both}@keyframes sr{0%{opacity:0;transform:rotate(-60deg) scale(.35)}35%{opacity:1}100%{opacity:0;transform:rotate(30deg) scale(1.12)}}
.bereit{animation:pu ${M.bereit.periodeS / 2}s ease-in-out infinite alternate}
.stern{animation:sn ${M.bereit.periodeS / 2}s ease-in-out infinite alternate}@keyframes sn{from{transform:scale(.82)}to{transform:scale(1.18)}}
.sternstoss{animation:ss ${M.drehen.dauerS}s ease-out both}@keyframes ss{from{transform:scale(${M.drehen.sternSkala[0]})}40%{transform:scale(${M.drehen.sternSkala[1]})}to{transform:scale(.8)}}
.staub{animation:st ${M.lichtstaub.periodeS}s linear infinite}@keyframes st{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(-${M.lichtstaub.steigPx}px)}}
.funkel{animation:fk ${M.funkel.periodeS}s ease-in-out infinite}@keyframes fk{0%,100%{opacity:0;transform:scale(${M.funkel.skala[0]})}50%{opacity:1;transform:scale(${M.funkel.skala[1]})}}
.rauch{animation:ra ${M.rauch.periodeS}s linear infinite}@keyframes ra{0%{opacity:0;transform:translateY(4px)}35%{opacity:.8}100%{opacity:0;transform:translate(6px,-${M.rauch.steigPx}px)}}
.atem{animation:at ${M.fuchs.atemPeriodeS / 2}s ease-in-out infinite alternate}@keyframes at{to{transform:scale(1,${M.fuchs.skalaY[1]})}}
.a .orbit{animation:sp linear infinite}.b .orbit{animation:sp linear infinite reverse}@keyframes sp{to{transform:rotate(360deg)}}
.nebel{animation:ne ${M.nebel.periodeS / 2}s ease-in-out infinite alternate}@keyframes ne{from{transform:translateX(-${M.nebel.wegPx / 2}px)}to{transform:translateX(${M.nebel.wegPx / 2}px)}}
.blink{animation:bl ${M.ansage.geistBlinkS}s ease-in-out infinite alternate}@keyframes bl{from{opacity:${M.ansage.geistDeckkraft[0]}}to{opacity:${M.ansage.geistDeckkraft[1]}}}
.anemorein{animation:ai ${M.ansage.anemorEinS}s ease-out both}@keyframes ai{from{opacity:0;transform:translateX(-40px)}}
.wogen{animation:wg 1.8s ease-in-out infinite alternate}@keyframes wg{to{transform:translateY(-${M.ansage.anemorWogenPx}px)}}
.atemstoss{animation:as 1s ease-out infinite}@keyframes as{0%{opacity:0;transform:translateX(-30px) scale(.5)}35%{opacity:1}100%{opacity:0;transform:translateX(40px) scale(1)}}
button{font:600 16px system-ui,sans-serif;min-height:48px;padding:0 20px;border-radius:10px;border:3px solid #2b1a10;background:#f2c14e;color:#2b1a10;cursor:pointer;white-space:nowrap}
button.still{background:#cfe3da}
.stein{position:absolute;background:transparent;border:0;padding:0;border-radius:40px}
.stein:focus-visible,button:focus-visible{outline:4px solid #fff6a1}
@media (prefers-reduced-motion:reduce){*{animation:none !important;transition:none !important}.staub,.funkel,.rauch,.atemstoss,.orbit{display:none}}`;
const data = JSON.stringify({ A: thin(ROUTE_A), B: thin(ROUTE_B) });
const img = (src, alt) => `<img src="${src}" alt="${alt}" style="position:absolute;left:0;top:0;width:1580px;height:680px">`;
const k = P.antippen;
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Akt III: Der Windkreis (Runde 2)</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:1580px;height:760px;position:relative;overflow:hidden;background:#1f333a">
${img(SZENE, 'Der Windkreis im Runenhain: großer schwebender Runenstein über dunkler Steinscheibe, sechs kleinere Steine, zwei Wegringe, Zypressen und Berg')}
${layer(o)}
${layer(en)}
<sc-if value="{{ zeigTuerme }}" hint-placeholder-val="{{ false }}">${img(TUERME, 'Türme auf den Bauplätzen rund um die Steine und am Rand')}</sc-if>
<sc-if value="{{ zeigRaster }}" hint-placeholder-val="{{ false }}">${layer(`<path d="${grid}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>`)}</sc-if>
<button class="stein" style="left:${k.x + 340}px;top:${k.y + 10}px;width:${k.w}px;height:${k.h}px" aria-label="Großen Runenstein antippen: Wind drehen" onClick="{{ drehen }}"></button>
<div style="position:absolute;left:24px;top:696px;right:24px;display:flex;gap:16px;align-items:center;color:#fbf1d8">
<button class="{{ drehKlasse }}" onClick="{{ drehen }}">{{ drehText }}</button>
<button onClick="{{ sagAn }}">Anemor dreht selbst</button>
<button class="still" onClick="{{ tuerme }}">{{ tuermeText }}</button>
<button class="still" onClick="{{ raster }}">Raster</button>
<div style="font-size:17px;font-weight:600">{{ status }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1580,"height":760}}'>
const ROUTEN = ${data};
const HAELFTEN = ${JSON.stringify(H)};
const FAHNEN = ${JSON.stringify(fahnenDaten)};
const mass = (P) => { let s = 0; return P.map((p, i) => { if (i) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); return s; }); };
const LEN = { A: mass(ROUTEN.A), B: mass(ROUTEN.B) };
const HL = { a: HAELFTEN.a.map(mass), b: HAELFTEN.b.map(mass) };
const punkt = (P, L, d) => { let i = 1; while (i < L.length - 1 && L[i] < d) i++; const t = Math.max(0, Math.min(1, (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1))); const dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1]; return [P[i - 1][0] + dx * t, P[i - 1][1] + dy * t, Math.atan2(dy, dx) * 180 / Math.PI]; };
const N = ${N}, NS = ${NS}, GABEL = 535, START = 200, TEMPO = 55, WIND = ${M.windfahnen.tempoPxS}, RAND = ${M.windfahnen.einblendenPx}, LADEN = ${M.laden.dauerS}, DREH = ${M.drehen.dauerS}, ANSAGE = ${M.ansage.dauerS}, STOSS = ${M.drehen.stossTempoPxS};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const gegner = [];
    for (let i = 0; i < N; i++) { const d = START + i * 150; gegner.push({ d: d, r: d > GABEL ? 'A' : null }); }
    this.state = { wind: 'a', phase: 'bereit', t: 0, uhr: 0, tuerme: false, raster: false, gegner: gegner };
  }
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.still) this.timer = setInterval(() => this.takt(0.05), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  takt(dt) {
    let { wind, phase, t, uhr, gegner } = this.state;
    t += dt; uhr += dt;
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
    this.setState({ wind: wind, phase: phase, t: t, uhr: uhr, gegner: gegner });
  }
  renderVals() {
    const s = this.state, a = s.wind === 'a', ph = s.phase;
    const stufen = ph === 'bereit' || ph === 'ansage' ? 6 : ph === 'dreht' ? 0 : Math.floor(s.t / LADEN * 6);
    const v = {
      a: a, b: !a, richtung: a ? 'a' : 'b', bereit: ph === 'bereit', dreht: ph === 'dreht', steht: ph !== 'dreht', ansage: ph === 'ansage', ruhig: ph !== 'dreht',
      anemorDa: ph === 'ansage' || ph === 'dreht', ansageA: ph === 'ansage' && !a, ansageB: ph === 'ansage' && a,
      voll: ph === 'bereit', aurarest: ph !== 'dreht',
      fuchsWach: ph === 'ansage' || ph === 'dreht', fuchsSchlaeft: !(ph === 'ansage' || ph === 'dreht'),
      zeigTuerme: s.tuerme, zeigRaster: s.raster,
      tuermeText: s.tuerme ? 'Türme aus' : 'Türme zeigen',
      drehKlasse: ph === 'bereit' ? '' : 'still',
      drehText: ph === 'bereit' ? 'Runenstein antippen: Wind drehen' : ph === 'laedt' ? 'Runenstein lädt ' + stufen + ' von 6' : ph === 'dreht' ? 'Der Wind dreht' : 'Anemor holt Luft',
      status: (a ? 'Wind A: außen oben, innen unten.' : 'Wind B: außen unten, innen oben.') + ' Wer schon im Ring ist, läuft seinen Weg zu Ende.',
      drehen: () => { if (this.state.phase === 'bereit') { this.setState({ wind: this.state.wind === 'a' ? 'b' : 'a', phase: this.still ? 'bereit' : 'dreht', t: 0 }); } },
      sagAn: () => { if (this.state.phase !== 'ansage' && this.state.phase !== 'dreht') this.setState({ phase: 'ansage', t: 0 }); },
      tuerme: () => this.setState({ tuerme: !this.state.tuerme }),
      raster: () => this.setState({ raster: !this.state.raster }),
    };
    v.hebt = ph === 'dreht' ? 'hebt' : '';
    for (let i = 0; i < ${M.kranz.teilchen}; i++) {
      const aussen = i % 3 !== 0, rx = aussen ? ${M.kranz.radien[0][0]} : ${M.kranz.radien[1][0]}, ry = aussen ? ${M.kranz.radien[0][1]} : ${M.kranz.radien[1][1]};
      const w = i * 6.283 / ${M.kranz.teilchen} * 2.0 + s.uhr * 6.283 / (aussen ? ${M.kranz.umlaufS[0]} : ${M.kranz.umlaufS[1]}) * (a ? 1 : -1);
      v['k' + i] = 'translate(' + (${P.kranz[0]} + Math.cos(w) * rx).toFixed(1) + ' ' + (${P.kranz[1]} + Math.sin(w) * ry + Math.cos(w) * 7).toFixed(1) + ')';
      v['kv' + i] = Math.sin(w) > 0 ? 1 : 0; v['kh' + i] = Math.sin(w) > 0 ? 0 : 0.75;
    }
    for (let i = 0; i < 6; i++) v['l' + i] = i < stufen;
    for (const k of ['a', 'b']) FAHNEN[k].forEach((w, i) => {
      const li = w[0], P = HAELFTEN[k][li], L = HL[k][li], ges = L[L.length - 1];
      const d = 20 + ((w[1] - 20 + s.uhr * WIND) % (ges - 40));
      const p = punkt(P, L, d), wog = Math.sin(s.uhr * 3.7 + i) * 2.5, rad = p[2] * Math.PI / 180;
      v['w' + k + i] = 'translate(' + (p[0] - Math.sin(rad) * wog).toFixed(1) + ' ' + (p[1] + Math.cos(rad) * wog).toFixed(1) + ') rotate(' + p[2].toFixed(0) + ')';
      v['o' + k + i] = Math.max(0, Math.min(1, (d - 20) / RAND, (ges - 20 - d) / RAND)).toFixed(2);
    });
    const alle = [];
    for (const k of ['a', 'b']) HAELFTEN[k].forEach((P, li) => alle.push({ k: k, P: P, L: HL[k][li] }));
    for (let i = 0; i < NS; i++) {
      const h = alle[i % 4], ges = h.L[h.L.length - 1];
      const d = ((Math.floor(i / 4) / 5) * ges + s.t * STOSS) % ges;
      const rueck = h.k !== s.wind;
      const p = punkt(h.P, h.L, rueck ? ges - d : d);
      const blend = ph === 'dreht' ? Math.sin(Math.PI * Math.min(1, s.t / DREH)) : 0;
      v['s' + i] = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') rotate(' + (p[2] + (rueck ? 180 : 0)).toFixed(0) + ') scale(' + (0.35 + 0.45 * blend).toFixed(2) + ')';
    }
    s.gegner.forEach((e, i) => { const r = e.r || 'A', p = punkt(ROUTEN[r], LEN[r], e.d); v['e' + i] = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')'; });
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') }, title: 'Akt III: Der Windkreis (Runde 2)', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 760, title: 'Der Windkreis', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
console.log('Flaeche', Math.round(html.length / 1024), 'KB');
