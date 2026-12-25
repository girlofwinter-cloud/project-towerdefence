// Flaeche in Claude Design: Szene als Asset, Figuren inline, Werte aus motion.json und positions.json.
import fs from 'fs';
import { D, fig, P, torLagen, GRID, REPO } from './compose.mjs';
import { CL } from './weg.mjs';
import { G } from './geo.mjs';
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = fs.existsSync(D + 'quelle/assets.json') ? JSON.parse(fs.readFileSync(D + 'quelle/assets.json')) : { scene: 'SCENE', tuerme: 'TUERME' };
const M = JSON.parse(fs.readFileSync(D + 'orogas-klopft-motion.json'));
const { AKT3_SVG } = await import(REPO + 'src/figures-akt3.js');
const at = (n, x, y, s = 1, cls = '', delay = 0, inner) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}" style="animation-delay:${-delay}s">${inner ?? fig(n)}</g></g>`;
const [gx, gy] = P.tor;
const K = M.grossesKlopfen;
// ---- Stimmung ----
let stimm = '';
for (const [n, x, y, cls, delay = 0, s = 1] of [...P.gebaeude, ...P.stimmung]) {
  if (n === 'mausarm') stimm += at(n, x, y, s, 'mausarm');
  else if (n === 'falter') stimm += at(n, x, y, s, 'falter', delay, `<g class="fluegel">${fig(n)}</g>`);
  else stimm += at(n, x, y, s, cls, delay);
}
// ---- Tor je Zustand ----
let tore = '';
for (let n = 5; n >= 0; n--) {
  const parts = torLagen(n).map((f) => {
    if (f === 'winkhand') return `<g transform="translate(100 86)"><g class="wink"><g transform="translate(-100 -86)">${fig(f)}</g></g></g>`;
    if (f.startsWith('ritzen')) return `<g class="ritzen">${fig(f)}</g>`;
    if (f.startsWith('auge')) return `${fig(f)}<g class="lid">${fig('lid-' + n)}</g>`;
    if (f === 'gesicht') return `${fig(f)}<g class="lid">${fig('lid-0')}</g>`;
    return fig(f);
  }).join('');
  tore += `<sc-if value="{{ z${n} }}" hint-placeholder-val="{{ ${n === 3} }}"><g transform="translate(${gx} ${gy})"><g class="{{ beuleKlasse }}"><g class="ruhig r${n}">${parts}</g></g></g></sc-if>`;
}
// ---- leises Klopfen: Staub und Kiesel ----
let leise = '';
P.staubfall.slice(0, 3).forEach(([x, y], i) => { leise += at('staubwolke', x, y + 6, 0.65, 'leisestaub', -i * 0.08) + at('kiesel', x + 6, y + 10, 1, 'leisekiesel', -i * 0.12); });
// ---- grosses Klopfen ----
let gross = P.wellen.map((i) => `<g transform="translate(${gx} ${gy})"><g class="welle" style="animation-delay:${(i * K.wellenVerzugS).toFixed(2)}s">${fig('welle-' + i)}</g></g>`).join('');
P.staubfall.forEach(([x, y], i) => { gross += at('staubwolke', x, y, 1.4, 'staubgross', -i * 0.05) + at('kiesel', x - 8, y + 8, 1.5, 'kieselgross', -i * 0.09) + at('kiesel', x + 12, y, 1.1, 'kieselgross', -i * 0.14); });
gross += at('gong-klang', ...P.gong, 1, 'gongk', -0.5) + at('tee-ringe', ...P.tee, 1.2, 'tee', -0.4) + at('klopfstern', 868, 318, 3, 'knall');
// ---- Gegner auf dem Weg ----
const pts = CL.filter((p, i) => i % 3 === 0 || i === CL.length - 1); pts[pts.length - 1] = [752, pts[pts.length - 1][1]];
let len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
const total = len[len.length - 1], dauer = total / 34;
const kf = pts.map((p, i) => `${(len[i] / total * 100).toFixed(2)}%{transform:translate(${p[0].toFixed(0)}px,${p[1].toFixed(0)}px)}`).join('');
const names = ['hoplit', 'hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'hoplit', 'satyr', 'talos', 'amazone', 'zyklop', 'cerberus', 'hoplit', 'orakel', 'medusa', 'zentaur'];
let gegner = '';
names.forEach((n, i) => {
  const f = AKT3_SVG[n], k = 0.68, w = f.w * k, h = f.h * k, d = dauer * i / names.length;
  gegner += `<g class="lauf" style="animation-delay:${(-d).toFixed(2)}s"><g class="wipp" style="animation-delay:${(-i * 0.13).toFixed(2)}s"><g class="{{ taumelKlasse }}"><svg x="${(-w / 2).toFixed(1)}" y="${(14 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg></g><sc-if value="{{ knock }}" hint-placeholder-val="{{ false }}"><g class="sterne" transform="translate(0 ${(8 - h).toFixed(0)})">${fig('taumel')}</g></sc-if></g></g>`;
});
let staub = ''; let seed = 9; const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
for (let i = 0; i < M.goldstaub.anzahl; i++) staub += `<circle class="mote" style="animation-delay:${-(rnd() * M.goldstaub.lebenS).toFixed(1)}s" cx="${(-200 + rnd() * 1300).toFixed(0)}" cy="${(rnd() * 660).toFixed(0)}" r="${(M.goldstaub.radiusPx[0] + rnd() * 1.4).toFixed(1)}" fill="${M.goldstaub.farbe}"/>`;
const A = M.leisesKlopfen, T = A.alleS;
const amp = A.ausschlagPxJeZustand;
const css = `
body{margin:0;background:#2b1a10}
.wolke{animation:wolke ${M.wolke.periodeS}s ease-in-out infinite alternate}
.fahne{animation:fahne ${M.fahne.periodeS / 2}s ease-in-out infinite alternate}
.flackern{animation:flackern ${M.flackern.periodeS / 2}s ease-in-out infinite alternate}
.dampf{animation:dampf ${M.dampf.periodeS}s linear infinite;opacity:0}
.funkel{animation:funkel ${M.funkel.periodeS}s ease-in-out infinite;opacity:0}
.kreisen{animation:kreisen ${M.kreisen.periodeS}s linear infinite}
.falter{animation:falter ${M.falter.periodeS}s ease-in-out infinite}
.fluegel{animation:fluegel ${M.falter.flugelS / 2}s ease-in-out infinite alternate}
.ritzen{animation:ritzen ${M.ritzen.periodeS / 2}s ease-in-out infinite alternate}
.mote{animation:mote ${M.goldstaub.lebenS}s linear infinite;opacity:0}
.lid{animation:lid ${M.lidschlag.periodeS}s linear infinite;opacity:0}
.wink{animation:wink ${M.winken.periodeS / 2}s ease-in-out infinite alternate}
.mausarm{animation:mausarm ${T}s ease-in-out infinite;animation-delay:${M.maus.verzugS}s !important}
${[5, 4, 3, 2, 1].map((n) => `.r${n}{animation:r${n} ${T}s ease-out infinite}@keyframes r${n}{0%,100%{transform:translate(0,0)}3%{transform:translate(${-amp[n]}px,1px)}7%{transform:translate(1px,0)}10%{transform:translate(${-amp[n] * 0.7}px,0)}15%{transform:translate(0,0)}}`).join('')}
.r0{}
.leisestaub{animation:leisestaub ${T}s ease-out infinite;opacity:0}
.leisekiesel{animation:leisekiesel ${T}s ease-in infinite;opacity:0}
.beule{animation:beule ${K.beuleS}s ease-out}
.welle{animation:welle ${K.welleSichtbarS}s ease-out both;opacity:0}
.staubgross{animation:staubgross ${K.nachklangS}s ease-out both;opacity:0}
.kieselgross{animation:kiesel 1.2s ease-in both;opacity:0}
.gongk{animation:gongk ${K.nachklangS / 3}s ease-out .4s 3 both;opacity:0}
.tee{animation:tee .9s ease-out .5s 2 both;opacity:0}
.knall{animation:knall .45s ease-out both;opacity:0}
.lauf{animation:lauf ${dauer.toFixed(1)}s linear infinite}
.halt .lauf,.halt .wipp{animation-play-state:paused}
.wipp{animation:wipp .34s ease-in-out infinite alternate}
.taumel{animation:taumel ${K.stolpernS}s ease-in-out .15s}
.sterne{animation:sterne ${K.stolpernS}s linear .15s both}
.bereit{animation:bereit 1.6s ease-in-out infinite alternate}
.laden{animation:laden 8s linear both}
@keyframes lauf{${kf}}
@keyframes wipp{from{transform:translateY(0)}to{transform:translateY(-2.5px)}}
@keyframes wolke{from{transform:translateX(${-M.wolke.wegPx / 2}px)}to{transform:translateX(${M.wolke.wegPx / 2}px)}}
@keyframes fahne{from{transform:scaleX(1) skewY(0deg)}to{transform:scaleX(${M.fahne.stauchung}) skewY(${M.fahne.neigungGrad}deg)}}
@keyframes flackern{from{transform:scale(1,1)}to{transform:scale(.9,${M.flackern.skalaY})}}
@keyframes dampf{0%{opacity:0;transform:translate(0,4px)}30%{opacity:.9}100%{opacity:0;transform:translate(-8px,${-M.dampf.steigPx}px)}}
@keyframes funkel{0%,70%,100%{opacity:0;transform:scale(.4)}80%{opacity:1;transform:scale(1.2)}90%{opacity:.4;transform:scale(.8)}}
@keyframes kreisen{0%{transform:translate(${M.kreisen.rx}px,0)}25%{transform:translate(0,${M.kreisen.ry}px)}50%{transform:translate(${-M.kreisen.rx}px,0)}75%{transform:translate(0,${-M.kreisen.ry}px)}100%{transform:translate(${M.kreisen.rx}px,0)}}
@keyframes falter{0%,100%{transform:translate(0,0)}25%{transform:translate(${M.falter.wegPx}px,-12px)}50%{transform:translate(6px,-22px)}75%{transform:translate(${-M.falter.wegPx}px,-6px)}}
@keyframes fluegel{from{transform:scaleX(1)}to{transform:scaleX(.35)}}
@keyframes ritzen{from{opacity:${M.ritzen.deckkraft[0]}}to{opacity:${M.ritzen.deckkraft[1]}}}
@keyframes mote{0%{opacity:0;transform:translate(0,0)}30%{opacity:.85}70%{opacity:.6}100%{opacity:0;transform:translate(${M.goldstaub.driftPx[0]}px,${M.goldstaub.driftPx[1]}px)}}
@keyframes lid{0%,93%{opacity:0}94%,97%{opacity:1}98%,100%{opacity:0}}
@keyframes wink{from{transform:rotate(-${M.winken.grad}deg)}to{transform:rotate(${M.winken.grad}deg)}}
@keyframes mausarm{0%,100%{transform:rotate(0)}5%{transform:rotate(-40deg)}10%{transform:rotate(8deg)}15%{transform:rotate(-40deg)}20%{transform:rotate(0)}}
@keyframes leisestaub{0%{opacity:0;transform:translate(0,0) scale(.4)}6%{opacity:.85}35%{opacity:0;transform:translate(-8px,16px) scale(1.2)}100%{opacity:0}}
@keyframes leisekiesel{0%{opacity:0;transform:translate(0,0)}4%{opacity:1}28%{opacity:1;transform:translate(-6px,44px)}34%,100%{opacity:0;transform:translate(-9px,44px)}}
@keyframes beule{0%{transform:translate(0,0) scale(1)}14%{transform:translate(${-K.beulePx}px,0) scale(1.045)}30%{transform:translate(3px,0) scale(.99)}46%{transform:translate(${-K.beulePx * 0.55}px,0) scale(1.02)}100%{transform:translate(0,0) scale(1)}}
@keyframes welle{0%{opacity:0}20%{opacity:1}100%{opacity:0}}
@keyframes staubgross{0%{opacity:0;transform:translate(0,0) scale(.3)}12%{opacity:1}100%{opacity:0;transform:translate(-16px,26px) scale(1.7)}}
@keyframes kiesel{0%{opacity:0;transform:translate(0,0)}8%{opacity:1}70%{opacity:1;transform:translate(-20px,66px)}82%{transform:translate(-26px,56px)}100%{opacity:0;transform:translate(-30px,68px)}}
@keyframes gongk{0%{opacity:0;transform:scale(.7)}30%{opacity:1}100%{opacity:0;transform:scale(1.25)}}
@keyframes tee{0%{opacity:0;transform:scale(.3)}20%{opacity:1}100%{opacity:0;transform:scale(1.3)}}
@keyframes knall{0%{opacity:0;transform:scale(.3)}30%{opacity:1;transform:scale(1.2)}100%{opacity:0;transform:scale(1.6)}}
@keyframes taumel{0%,100%{transform:translate(0,0) rotate(0)}20%{transform:translate(0,${-K.stolpernHuepfPx}px) rotate(-${K.stolpernGrad}deg)}45%{transform:translate(0,0) rotate(${K.stolpernGrad}deg)}70%{transform:translate(0,-3px) rotate(-10deg)}}
@keyframes sterne{0%{opacity:0}12%,80%{opacity:1}100%{opacity:0}}
@keyframes bereit{from{opacity:.45;transform:scale(.9)}to{opacity:1;transform:scale(1.15)}}
@keyframes laden{from{stroke-dashoffset:132}to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.wolke,.fahne,.flackern,.kreisen,.falter,.fluegel,.ritzen,.wink,.mausarm,.ruhig,.beule,.lauf,.wipp,.taumel,.bereit,.laden{animation:none}.dampf,.funkel,.mote,.lid,.leisestaub,.leisekiesel,.welle,.staubgross,.kieselgross,.gongk,.tee,.knall,.sterne{display:none}}
`;
const lauf0 = `.lauf{transform:translate(${pts[0][0].toFixed(0)}px,${pts[0][1].toFixed(0)}px)}`;
const btn = 'min-width:56px;height:48px;padding:0 14px;border:3px solid #2b1a10;border-radius:10px;font:700 16px system-ui,sans-serif;color:#2b1a10;cursor:pointer';
const main = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Orogas klopft, spielbare Szene</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}${lauf0}</style>
</helmet>
<div style="width:{{ W }}px;height:{{ H }}px;position:relative;overflow:hidden;background:#4d376c">
<div style="position:absolute;left:0;top:0;width:{{ W }}px;height:{{ SH }}px;overflow:hidden">
<div style="position:absolute;left:{{ ox }}px;top:{{ oy }}px;width:1580px;height:680px;transform-origin:0 0;transform:scale({{ k }})">
<img src="${ID.scene}" alt="Gipfelterrasse im Abendlicht: rechts ein riesiges Tor in der Bergwand, davor aufgeworfene Pflasterwellen, umgestuerzte Saeulen, ein Gedeck und ein leerer Riesenstuhl" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" overflow="hidden" style="position:absolute;left:0;top:0" aria-hidden="true">
${stimm}
${tore}
${leise}
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><g class="{{ haltKlasse }}">${gegner}</g></sc-if>
<sc-if value="{{ knock }}" hint-placeholder-val="{{ false }}"><g>${gross}</g></sc-if>
<sc-if value="{{ bereit }}" hint-placeholder-val="{{ true }}"><g transform="translate(${P.schlussstein[0]} ${P.schlussstein[1]})"><g class="bereit">${fig('bereit-ring')}${fig('klopfstern')}</g></g></sc-if>
<sc-if value="{{ laedt }}" hint-placeholder-val="{{ false }}"><g><circle cx="${P.schlussstein[0]}" cy="${P.schlussstein[1]}" r="21" fill="#2b1a10" opacity=".55"/><circle class="laden" cx="${P.schlussstein[0]}" cy="${P.schlussstein[1]}" r="21" fill="none" stroke="#ffe08a" stroke-width="6" stroke-dasharray="132 132"/></g></sc-if>
${staub}
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><path d="${GRID}" stroke="#000" stroke-opacity=".4" stroke-width="1" fill="none"/></sc-if>
</svg>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Tuerme rund um alle Bauten" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<button type="button" onClick="{{ klopf }}" aria-label="Tor antippen: grosses Klopfen" style="position:absolute;left:1070px;top:180px;width:250px;height:280px;background:transparent;border:0;cursor:pointer"></button>
</div>
</div>
<sc-if value="{{ leiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:0;top:800px;width:1280px;height:80px;display:flex;align-items:center;gap:8px;padding:0 16px;box-sizing:border-box;background:#f3dcc0;border-top:4px solid #2b1a10">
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
    const n = this.state.n === null ? 3 : this.state.n;
    const st = this.state;
    const namen = { 5: '5 Riegel', 4: '4', 3: '3', 2: '2', 1: '1', 0: 'Offen' };
    const out = {
      W, H, SH, k: k.toFixed(5), ox: (-((450 - W / k / 2) + 340) * k).toFixed(1), oy: (-10 * k).toFixed(1),
      leiste: a === 'desktop',
      knock: st.knock, bereit: st.bereit, laedt: !st.bereit,
      beuleKlasse: st.knock ? 'beule' : '', taumelKlasse: st.knock ? 'taumel' : '', haltKlasse: st.knock ? 'halt' : '',
      showGegner: st.gegner, showTuerme: st.tuerme, showRaster: st.raster,
      klopfText: st.bereit ? 'Großes Klopfen' : 'lädt neu …',
      riegelText: n === 0 ? 'Riegel zurück' : 'Riegel fällt',
      klopf: () => this.klopfen(),
      fallen: () => this.setState({ n: n === 0 ? 5 : n - 1 }),
      togGegner: () => this.setState({ gegner: !st.gegner }), togTuerme: () => this.setState({ tuerme: !st.tuerme }), togRaster: () => this.setState({ raster: !st.raster }),
      stufen: [5, 4, 3, 2, 1, 0].map((v) => ({ text: namen[v], an: v === n, farbe: v === n ? '#7fc4b8' : '#fff5e0', pick: () => this.setState({ n: v }) })),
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
const boards = { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 880, title: 'Spielbar: klopfen, Riegel fallen lassen (1280x800)', is_interactive: true } };
const wrap = (name, title, ansicht, W, H, x, y) => {
  fs.writeFileSync(OUT + name, `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>body{margin:0}</style>
</helmet>
<div style="width:${W}px;height:${H}px;position:relative;overflow:hidden">
<dc-import name="Main" ansicht="${ansicht}" hint-size="${W}px,${H}px"></dc-import>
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
  boards[name] = { x, y, w: W, h: H, title, is_interactive: true };
};
wrap('Handy844.dc.html', 'Handy quer 844x390 (Tor antippen)', 'quer', 844, 390, 1360, 0);
wrap('A1920.dc.html', 'Desktop 1920x1080', 'gross', 1920, 1080, 0, 1000);
wrap('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 'riesig', 2560, 1440, 0, 2200);
const canvas = { v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Orogas klopft', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -300, text: 'Akt III: Orogas klopft (Götterberg, letzte Karte)', kind: 'title1', maxW: 2204 },
    story: { x: 2300, y: 0, w: 520, text: 'Tausend Jahre Klopfen haben den Gipfel geformt: Der Boden hat Wellen geschlagen (aufgeworfene Platten in zwei Ringen ums Tor), die Säulen sind vom Tor weg umgefallen. Vor der Tür liegen sein Stab, ein Gedeck für einen Berg und der sechste Stuhl mit fünf kleinen daneben. Zweiter Blick: die Maus klopft an ihrer eigenen Tür zurück, im Stuhl schläft ein Igel.', fill: 'orange' },
    probe: { x: 2300, y: 420, w: 520, text: '130 freie Bauplätze, 96 gesperrte Kacheln. Zahlen der Mechanik (Ladezeit, Stolpern) sind Platzhalter.', fill: 'teal' },
  },
  designSystems: [] };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify(canvas, null, 1));
console.log('Main.dc', main.length, 'NaN', (main.match(/NaN|undefined/g) || []).length);
