import fs from 'fs';
import { D, fig, P, torLagen, GRID, motes } from './compose.mjs';
import { centerline } from './weg.mjs';
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = fs.existsSync(D + 'quelle/assets.json') ? JSON.parse(fs.readFileSync(D + 'quelle/assets.json')) : { scene: 'SCENE', tuerme: 'TUERME' };
const M = JSON.parse(fs.readFileSync(D + 'orogas-klopft-motion.json'));
const FOES = JSON.parse(fs.readFileSync(D + 'shots/foes.json'));
const K = M.grossesKlopfen, A = M.leisesKlopfen, T = A.alleS;
const at = (n, x, y, s, cls, delay) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}" style="animation-delay:${-delay}s">${fig(n)}</g></g>`;
const stimm = P.stimmung.map(([n, x, y, cls, dl, s]) => at(n, x, y, s, cls, dl)).join('') + P.lampen.map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="lampe" style="animation-delay:${-i * 0.3}s"><circle r="22" fill="#ffd469" opacity=".3"/><circle r="11" fill="#fff0b0" opacity=".4"/></g></g>`).join('');
let strahlen = '', tore = '';
for (let n = 5; n >= 0; n--) {
  strahlen += `<sc-if value="{{ z${n} }}" hint-placeholder-val="{{ ${n === 4} }}"><g class="strahl">${fig('strahlen-' + n)}</g></sc-if>`;
  const parts = torLagen(n).map((f) => {
    if (f.startsWith('ritzen')) return `<g class="ritzen">${fig(f)}</g>`;
    if (f.startsWith('auge')) return `${fig(f)}<g class="lid">${fig('lid-' + n)}</g>`;
    if (f === 'gesicht') return `${fig(f)}<g class="lid">${fig('lid-0')}</g>`;
    return fig(f);
  }).join('');
  tore += `<sc-if value="{{ z${n} }}" hint-placeholder-val="{{ ${n === 4} }}"><g class="{{ beuleKlasse }}" style="transform-origin:858px 296px"><g class="r${n}">${parts}</g></g></sc-if>`;
}
let leise = ''; [1, 4, 3].forEach((j, i) => { const [x, y] = P.staubfall[j]; leise += at('staubwolke', x, y + 6, 0.7, 'leisestaub', -i * 0.08) + at('kiesel', x + 6, y + 14, 1.1, 'leisekiesel', -i * 0.12); });
let gross = [1, 2, 3, 4, 5, 6].map((i) => `<g class="welle" style="animation-delay:${(i * K.wellenVerzugS).toFixed(2)}s">${fig('welle-' + i)}</g>`).join('');
P.staubfall.forEach(([x, y], i) => { gross += at('staubwolke', x, y + 10, 1.5, 'staubgross', -i * 0.05) + at('kiesel', x - 8, y + 18, 1.6, 'kieselgross', -i * 0.09) + at('kiesel', x + 12, y + 8, 1.2, 'kieselgross', -i * 0.14); });
const cl = centerline(); const pts = cl.filter((p, i) => i % 3 === 0 || i === cl.length - 1);
const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
const total = len[len.length - 1], dauer = total / 34;
const kf = pts.map((p, i) => `${(len[i] / total * 100).toFixed(2)}%{transform:translate(${p[0].toFixed(0)}px,${p[1].toFixed(0)}px)}`).join('');
const names = ['hoplit', 'hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'hoplit', 'satyr', 'talos', 'amazone', 'zyklop', 'cerberus', 'hoplit', 'orakel', 'medusa', 'zentaur'];
let gegner = '';
names.forEach((n, i) => {
  const f = FOES[n], k = 0.68, w = f.w * k, h = f.h * k;
  gegner += `<g class="lauf" style="animation-delay:${(-dauer * i / names.length).toFixed(2)}s"><g class="wipp" style="animation-delay:${(-i * 0.13).toFixed(2)}s"><g class="{{ taumelKlasse }}"><svg x="${(-w / 2).toFixed(1)}" y="${(14 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg></g><sc-if value="{{ knock }}" hint-placeholder-val="{{ false }}"><g class="sterne" transform="translate(0 ${(8 - h).toFixed(0)})">${fig('taumel')}</g></sc-if></g></g>`;
});
const G = M.goldstaub;
const staub = motes(M).map(([x, y, r, d]) => `<circle class="mote" style="animation-delay:${d.toFixed(1)}s" cx="${x}" cy="${y}" r="${r}" fill="${G.farbe}" stroke="#d99a2b" stroke-width=".7"/>`).join('');
const amp = A.ausschlagPxJeZustand;
const css = `
body{margin:0;background:#2b1a10}
.ziehen{animation:ziehen ${M.ziehen.periodeS / 2}s ease-in-out infinite alternate}
.schweben{animation:schweben ${M.schweben.periodeS / 2}s ease-in-out infinite alternate}
.halt .lauf{}
.hoch .schweben{animation:hoch ${K.stolpernS}s ease-out}
.lampe{animation:lampe ${M.lampen.periodeS}s ease-in-out infinite alternate}
@keyframes ziehen{from{transform:translate(${-M.ziehen.wegPx / 2}px,0)}to{transform:translate(${M.ziehen.wegPx / 2}px,-3px)}}
@keyframes schweben{from{transform:translateY(${M.schweben.hubPx / 2}px)}to{transform:translateY(${-M.schweben.hubPx / 2}px)}}
@keyframes hoch{0%,100%{transform:translateY(0)}30%{transform:translateY(${-M.schweben.klopfHubPx}px)}}
@keyframes lampe{from{opacity:${M.lampen.deckkraft[0]}}to{opacity:1}}
.wimpel{animation:wimpel ${M.wimpel.periodeS / 2}s ease-in-out infinite alternate}
.funkel{animation:funkel ${M.funkel.periodeS}s ease-in-out infinite;opacity:0}
.strahl{animation:strahl ${M.strahlen.periodeS / 2}s ease-in-out infinite alternate}
.ritzen{animation:ritzen ${M.ritzen.periodeS / 2}s ease-in-out infinite alternate}
.mote{animation:mote ${G.lebenS}s linear infinite;opacity:0}
.lid{animation:lid ${M.lidschlag.periodeS}s linear infinite;opacity:0}
${[5, 4, 3, 2, 1].map((n) => `.r${n}{animation:r${n} ${T}s ease-out infinite}@keyframes r${n}{0%,100%{transform:translate(0,0)}3%{transform:translate(${-amp[n]}px,1px)}7%{transform:translate(1px,0)}10%{transform:translate(${-amp[n] * 0.7}px,0)}15%{transform:translate(0,0)}}`).join('')}
.leisestaub{animation:leisestaub ${T}s ease-out infinite;opacity:0}
.leisekiesel{animation:leisekiesel ${T}s ease-in infinite;opacity:0}
.beule{animation:beule ${K.beuleS}s ease-out}
.welle{animation:welle ${K.welleSichtbarS}s ease-out both;opacity:0}
.staubgross{animation:staubgross ${K.nachklangS}s ease-out both;opacity:0}
.kieselgross{animation:kiesel 1.2s ease-in both;opacity:0}
.lauf{animation:lauf ${dauer.toFixed(1)}s linear infinite}
.halt .lauf,.halt .wipp{animation-play-state:paused}
.wipp{animation:wipp .34s ease-in-out infinite alternate}
.taumel{animation:taumel ${K.stolpernS}s ease-in-out .15s}
.sterne{animation:sterne ${K.stolpernS}s linear .15s both}
.bereit{animation:bereit 1.6s ease-in-out infinite alternate}
.laden{animation:laden 8s linear both}
@keyframes lauf{${kf}}
@keyframes wipp{from{transform:translateY(0)}to{transform:translateY(-2.5px)}}
@keyframes wimpel{from{transform:scaleX(1) skewY(0deg)}to{transform:scaleX(${M.wimpel.stauchung}) skewY(${M.wimpel.neigungGrad}deg)}}
@keyframes funkel{0%,70%,100%{opacity:0;transform:scale(.4)}80%{opacity:1;transform:scale(1.2)}90%{opacity:.4;transform:scale(.8)}}
@keyframes strahl{from{opacity:${M.strahlen.deckkraft[0]}}to{opacity:${M.strahlen.deckkraft[1]}}}
@keyframes ritzen{from{opacity:${M.ritzen.deckkraft[0]}}to{opacity:${M.ritzen.deckkraft[1]}}}
@keyframes mote{0%{opacity:0;transform:translate(0,0)}30%{opacity:.9}70%{opacity:.6}100%{opacity:0;transform:translate(${G.driftPx[0]}px,${G.driftPx[1]}px)}}
@keyframes lid{0%,93%{opacity:0}94%,97%{opacity:1}98%,100%{opacity:0}}
@keyframes leisestaub{0%{opacity:0;transform:translate(0,0)}6%{opacity:.85}35%{opacity:0;transform:translate(-8px,16px)}100%{opacity:0}}
@keyframes leisekiesel{0%{opacity:0;transform:translate(0,0)}4%{opacity:1}28%{opacity:1;transform:translate(-6px,44px)}34%,100%{opacity:0;transform:translate(-9px,44px)}}
@keyframes beule{0%{transform:translate(0,0) scale(1)}14%{transform:translate(${-K.beulePx}px,0) scale(1.035)}30%{transform:translate(3px,0) scale(.99)}46%{transform:translate(${-K.beulePx * 0.55}px,0) scale(1.015)}100%{transform:translate(0,0) scale(1)}}
@keyframes welle{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
@keyframes staubgross{0%{opacity:0;transform:translate(0,0)}12%{opacity:1}100%{opacity:0;transform:translate(-16px,34px)}}
@keyframes kiesel{0%{opacity:0;transform:translate(0,0)}8%{opacity:1}70%{opacity:1;transform:translate(-20px,66px)}82%{transform:translate(-26px,56px)}100%{opacity:0;transform:translate(-30px,68px)}}
@keyframes taumel{0%,100%{transform:translate(0,0) rotate(0)}20%{transform:translate(0,${-K.stolpernHuepfPx}px) rotate(-${K.stolpernGrad}deg)}45%{transform:translate(0,0) rotate(${K.stolpernGrad}deg)}70%{transform:translate(0,-3px) rotate(-10deg)}}
@keyframes sterne{0%{opacity:0}12%,80%{opacity:1}100%{opacity:0}}
@keyframes bereit{from{opacity:.45;transform:scale(.9)}to{opacity:1;transform:scale(1.15)}}
@keyframes laden{from{stroke-dashoffset:145}to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.wimpel,.ziehen,.schweben,.hoch .schweben,.lampe,.strahl,.ritzen,.r1,.r2,.r3,.r4,.r5,.beule,.lauf,.wipp,.taumel,.bereit,.laden{animation:none}.funkel,.mote,.lid,.leisestaub,.leisekiesel,.welle,.staubgross,.kieselgross,.sterne{display:none}}
.lauf{transform:translate(${pts[0][0].toFixed(0)}px,${pts[0][1].toFixed(0)}px)}`;
const btn = 'min-width:56px;height:48px;padding:0 14px;border:3px solid #2b1a10;border-radius:10px;font:700 16px system-ui,sans-serif;color:#2b1a10;cursor:pointer';
const [sx, sy] = P.schlussstein;
// Schlussstein-Knopf liegt am oberen Bildrand, deshalb leicht nach unten
const ky = sy;
const main = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Orogas klopft, Runde 3</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:{{ W }}px;height:{{ H }}px;position:relative;overflow:hidden;background:#b7a0cf">
<div style="position:absolute;left:0;top:0;width:{{ W }}px;height:{{ SH }}px;overflow:hidden">
<div style="position:absolute;left:{{ ox }}px;top:{{ oy }}px;width:1580px;height:680px;transform-origin:0 0;transform:scale({{ k }})">
<img src="${ID.scene}" alt="Fliederfarbene Hochebene am Götterberg über den Wolken: rechts das Lichttor mit Petrolkuppel, Goldflügeln und langer Treppe, gestürzte Säulen, ein Tempelflügel, der sechste Stuhl und ein Reiselager" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" overflow="hidden" style="position:absolute;left:0;top:0" aria-hidden="true">
${strahlen}
${tore}
<g class="{{ hochKlasse }}">${stimm}</g>
${leise}
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><g class="{{ haltKlasse }}">${gegner}</g></sc-if>
<sc-if value="{{ knock }}" hint-placeholder-val="{{ false }}"><g>${gross}</g></sc-if>
<sc-if value="{{ bereit }}" hint-placeholder-val="{{ true }}"><g transform="translate(${sx} ${ky})"><g class="bereit">${fig('bereit-ring')}${fig('klopfstern')}</g></g></sc-if>
<sc-if value="{{ laedt }}" hint-placeholder-val="{{ false }}"><g><circle cx="${sx}" cy="${ky}" r="23" fill="#2b1a10" opacity=".6"/><circle class="laden" cx="${sx}" cy="${ky}" r="23" fill="none" stroke="#ffe08a" stroke-width="6" stroke-dasharray="145 145"/></g></sc-if>
${staub}
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><path d="${GRID}" stroke="#000" stroke-opacity=".4" stroke-width="1" fill="none"/></sc-if>
</svg>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Türme rund um alle Bauten" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<button type="button" onClick="{{ klopf }}" aria-label="Tor antippen: großes Klopfen" style="position:absolute;left:1076px;top:10px;width:240px;height:300px;background:transparent;border:0;cursor:pointer"></button>
</div>
</div>
<sc-if value="{{ leiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:0;top:800px;width:1280px;height:80px;display:flex;align-items:center;gap:8px;padding:0 16px;box-sizing:border-box;background:#f3e6f4;border-top:4px solid #2b1a10">
<button type="button" onClick="{{ klopf }}" style="${btn};background:#ffd23f">{{ klopfText }}</button>
<button type="button" onClick="{{ fallen }}" style="${btn};background:#fff5e0">{{ riegelText }}</button>
<sc-for list="{{ stufen }}" as="st" hint-placeholder-count="6"><button type="button" onClick="{{ st.pick }}" aria-pressed="{{ st.an }}" style="${btn};background:{{ st.farbe }}">{{ st.text }}</button></sc-for>
<button type="button" onClick="{{ togGegner }}" style="${btn};background:#fff5e0">Gegner</button>
<button type="button" onClick="{{ togTuerme }}" style="${btn};background:#fff5e0">Türme</button>
<button type="button" onClick="{{ togRaster }}" style="${btn};background:#fff5e0">Raster</button>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["desktop","quer","gross","riesig"],"default":"desktop"},"$preview":{"width":1280,"height":880}}'>
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { n: null, knock: false, bereit: true, gegner: true, tuerme: false, raster: false }; this.timer = []; }
  componentWillUnmount() { this.timer.forEach(clearTimeout); }
  klopfen() {
    if (!this.state.bereit) return;
    this.setState({ knock: true, bereit: false });
    this.timer.push(setTimeout(() => this.setState({ knock: false }), 2600));
    this.timer.push(setTimeout(() => this.setState({ bereit: true }), 8000));
  }
  renderVals() {
    const a = this.props.ansicht ?? 'desktop';
    const view = { desktop: [1280, 880, 800], quer: [844, 390, 390], gross: [1920, 1080, 1080], riesig: [2560, 1440, 1440] }[a] || [1280, 880, 800];
    const W = view[0], H = view[1], SH = view[2], k = SH / 660;
    const st = this.state, n = st.n === null ? 4 : st.n;
    const namen = { 5: '5 Riegel', 4: '4', 3: '3', 2: '2', 1: '1', 0: 'Offen' };
    const out = {
      W, H, SH, k: k.toFixed(5), ox: (-((450 - W / k / 2) + 340) * k).toFixed(1), oy: (-10 * k).toFixed(1),
      leiste: a === 'desktop', knock: st.knock, bereit: st.bereit, laedt: !st.bereit,
      beuleKlasse: st.knock ? 'beule' : '', taumelKlasse: st.knock ? 'taumel' : '', haltKlasse: st.knock ? 'halt' : '', hochKlasse: st.knock ? 'hoch' : '',
      showGegner: st.gegner, showTuerme: st.tuerme, showRaster: st.raster,
      klopfText: st.bereit ? 'Großes Klopfen' : 'lädt neu …',
      riegelText: n === 0 ? 'Riegel zurück' : 'Riegel fällt',
      klopf: () => this.klopfen(),
      fallen: () => this.setState({ n: n === 0 ? 5 : n - 1 }),
      togGegner: () => this.setState({ gegner: !st.gegner }), togTuerme: () => this.setState({ tuerme: !st.tuerme }), togRaster: () => this.setState({ raster: !st.raster }),
      stufen: [5, 4, 3, 2, 1, 0].map((v) => ({ text: namen[v], an: v === n, farbe: v === n ? '#8fd6c8' : '#fff5e0', pick: () => this.setState({ n: v }) })),
    };
    for (let v = 0; v <= 5; v++) out['z' + v] = v === n;
    return out;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', main);
const wrap = (a, w, h) => `<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<title>${a}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet><style>body{margin:0}</style></helmet>\n<div style="width:${w}px;height:${h}px"><dc-import name="Main" ansicht="${a}" hint-size="${w}px,${h}px"></dc-import></div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>\nclass Component extends DCLogic { renderVals(){ return {}; } }\n</script>\n</body>\n</html>\n`;
const boards = { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 880, title: 'Desktop 1280x800, antippbar', is_interactive: true } };
let x = 1360;
for (const [f, a, w, h, t] of [['Handy844', 'quer', 844, 390, 'Handy quer 844x390'], ['A1920', 'gross', 1920, 1080, 'Breit 1920x1080'], ['A2560', 'riesig', 2560, 1440, 'Breit 2560x1440']]) { fs.writeFileSync(OUT + f + '.dc.html', wrap(a, w, h)); boards[f + '.dc.html'] = { x, y: 0, w, h, title: t, is_interactive: true }; x += w + 80; }
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Akt III: Orogas klopft (Runde 3)', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards), notes: {}, designSystems: [] }, null, 1));
console.log('Main', main.length, (main.match(/NaN|undefined/g) || []).length);
