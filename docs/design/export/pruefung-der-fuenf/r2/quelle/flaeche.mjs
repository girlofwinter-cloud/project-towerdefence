import fs from 'fs';
import { D, fig, GRID } from './compose.mjs';
import { centerline } from './weg.mjs';
import { GOTT } from './layout.mjs';
import { M } from './export.mjs';
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = fs.existsSync(D + 'quelle/assets.json') ? JSON.parse(fs.readFileSync(D + 'quelle/assets.json')) : { scene: 'SCENE', tuerme: 'TUERME' };
const F = JSON.parse(fs.readFileSync(D + 'figures/fx-positions.json'));
const FOES = JSON.parse(fs.readFileSync(D + 'shots/foes.json'));
const NAMES = ['anemor', 'pyrrheus', 'chionea', 'selandra', 'brontar'];
const TITEL = { anemor: 'Anemor', pyrrheus: 'Pyrrheus', chionea: 'Chionea', selandra: 'Selandra', brontar: 'Brontar' };
const HILFE = { anemor: 'Rückenwind', pyrrheus: 'Glutschlag', chionea: 'Eisblüten', selandra: 'Mondblick', brontar: 'Kettenblitz' };
const FARBE = { anemor: '#8fd6a8', pyrrheus: '#ffa45e', chionea: '#a8dcf5', selandra: '#cbbcf2', brontar: '#ffd95a' };
const one = ([f, x, y, sc, cls, dl]) => `<g transform="translate(${x} ${y}) scale(${sc})"><g class="${cls}" style="animation-delay:${cls === 'bahn' || cls === 'spriessen' || cls === 'aufscheinen' || cls === 'ring' || cls === 'schlag' ? dl : -dl}s">${fig(f)}</g></g>`;
const iff = (key, body, ph = false) => `<sc-if value="{{ ${key} }}" hint-placeholder-val="{{ ${ph} }}">${body}</sc-if>`;
let fort = '', boden = '', figuren = '', wetter = '', funken = '', hilfen = '', bahnen = '';
const order = [...NAMES].sort((a, b) => GOTT[a][1] - GOTT[b][1]);
NAMES.forEach((n, i) => {
  fort += iff('f' + i, `<g>${fig('fortschritt-' + n)}${one(F.freund[n][0])}</g>`, i < 2);
  boden += iff('p' + i, `<g>${F.boden[n].map(one).join('')}</g>`, i === 2);
  wetter += iff('p' + i, `<g>${F.wetter[n].map(one).join('')}</g>`, i === 2);
  funken += iff('f' + i, `<g>${F.freund[n].slice(1).map(one).join('')}</g>`, i < 2);
  hilfen += iff('h' + i, `<g>${F.hilfe[n].map(one).join('')}</g>`);
  bahnen += iff('b' + i, `<g>${F.bahn[n].map(one).join('')}</g>`);
});
for (const n of order) { const i = NAMES.indexOf(n), [x, y, sc] = GOTT[n]; figuren += `<g transform="translate(${x} ${y}) scale(${sc})">${iff('s' + i, fig(n + '-stein'), i > 2)}${iff('p' + i, fig(n + '-prueft'), i === 2)}${iff('f' + i, fig(n + '-freund'), i < 2)}</g>`; }
const stimm = F.stimmung.map(([f, x, y, cls, dl, sc]) => one([f, x, y, sc, cls, dl])).join('');
const cl = centerline(); const pts = cl.filter((p, i) => i % 3 === 0 || i === cl.length - 1);
const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
const total = len[len.length - 1], dauer = total / 34;
const kf = pts.map((p, i) => `${(len[i] / total * 100).toFixed(2)}%{transform:translate(${p[0].toFixed(0)}px,${p[1].toFixed(0)}px)}`).join('');
const names = ['hoplit', 'hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'hoplit', 'satyr', 'talos', 'amazone', 'zyklop', 'cerberus', 'hoplit', 'orakel', 'medusa', 'zentaur'];
let gegner = '';
names.forEach((n, i) => { const f = FOES[n], k = .68, w = f.w * k, h = f.h * k; gegner += `<g class="lauf" style="animation-delay:${(-dauer * i / names.length).toFixed(2)}s"><g class="wipp" style="animation-delay:${(-i * .13).toFixed(2)}s"><svg x="${(-w / 2).toFixed(1)}" y="${(14 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg></g></g>`; });
const a = (n, k) => M[n].periodeS;
const css = `
body{margin:0;background:#2b1a10}
.atmen{animation:atmen ${M.atmen.periodeS / 2}s ease-in-out infinite alternate}
.nebeln{animation:nebeln ${M.nebeln.periodeS / 2}s ease-in-out infinite alternate}
.wehen{animation:wehen ${M.wehen.periodeS}s ease-in-out infinite;opacity:0}
.treiben{animation:treiben ${M.treiben.periodeS}s linear infinite;opacity:0}
.steigen{animation:steigen ${M.steigen.periodeS}s linear infinite;opacity:0}
.fallen{animation:fallen ${M.fallen.periodeS}s linear infinite;opacity:0}
.funkeln{animation:funkeln ${M.funkeln.periodeS}s ease-in-out infinite;opacity:0}
.flimmern{animation:flimmern ${M.flimmern.periodeS}s ease-in-out infinite}
.wiegen{animation:wiegen ${M.wiegen.periodeS / 2}s ease-in-out infinite alternate}
.zucken{animation:zucken ${M.zucken.periodeS}s linear infinite}
.ziehen{animation:ziehen ${M.ziehen.periodeS / 2}s ease-in-out infinite alternate}
.schieben{animation:schieben ${M.schieben.periodeS}s linear infinite;opacity:0}
.ring{animation:ring ${M.ring.periodeS}s ease-out infinite}
.schlag{animation:schlag ${M.schlag.periodeS}s ease-in infinite}
.spriessen{animation:spriessen ${M.spriessen.periodeS}s ease-out infinite both}
.aufscheinen{animation:aufscheinen ${M.aufscheinen.periodeS}s ease-in-out infinite both}
.bahn{animation:bahn ${M.bahn.dauerS}s ease-out both}
.tor{animation:tor ${M.torlicht.dauerS}s ease-out both}
.lauf{animation:lauf ${dauer.toFixed(1)}s linear infinite}
.wipp{animation:wipp .34s ease-in-out infinite alternate}
@keyframes atmen{from{opacity:${M.atmen.deckkraft[0]}}to{opacity:1}}
@keyframes nebeln{from{opacity:${M.nebeln.deckkraft[0]};transform:translateX(${-M.nebeln.dx}px)}to{opacity:1;transform:translateX(${M.nebeln.dx}px)}}
@keyframes wehen{0%{opacity:0;transform:translateX(${-M.wehen.dx}px)}50%{opacity:1}100%{opacity:0;transform:translateX(${M.wehen.dx}px)}}
@keyframes treiben{0%{opacity:0;transform:translate(${-M.treiben.dx / 2}px,0) rotate(0)}20%,75%{opacity:1}100%{opacity:0;transform:translate(${M.treiben.dx / 2}px,${-M.treiben.dy}px) rotate(${M.treiben.drehenDeg}deg)}}
@keyframes steigen{0%{opacity:0;transform:translate(0,8px)}25%{opacity:1}100%{opacity:0;transform:translate(3px,${M.steigen.dy}px)}}
@keyframes fallen{0%{opacity:0;transform:translate(0,0)}20%,75%{opacity:1}100%{opacity:0;transform:translate(${M.fallen.dx}px,${M.fallen.dy}px)}}
@keyframes funkeln{0%,55%,100%{opacity:0;transform:scale(${M.funkeln.skala[0]})}72%{opacity:1;transform:scale(${M.funkeln.skala[1]})}86%{opacity:.5;transform:scale(.8)}}
@keyframes flimmern{0%,100%{opacity:${M.flimmern.deckkraft[0]};transform:translateY(4px)}50%{opacity:1;transform:translateY(${M.flimmern.dy}px)}}
@keyframes wiegen{from{transform:translate(${-M.wiegen.dx}px,0)}to{transform:translate(${M.wiegen.dx}px,${M.wiegen.dy}px)}}
@keyframes zucken{0%,100%{opacity:0}4%,${M.zucken.anteilSichtbar * 100}%{opacity:1}12%{opacity:.35}${M.zucken.anteilSichtbar * 100 + 8}%{opacity:0}}
@keyframes ziehen{from{transform:translate(${-M.ziehen.dx / 2}px,0)}to{transform:translate(${M.ziehen.dx / 2}px,-3px)}}
@keyframes schieben{0%{opacity:0;transform:translateX(${-M.schieben.dx / 2}px)}30%,70%{opacity:1}100%{opacity:0;transform:translateX(${M.schieben.dx / 2}px)}}
@keyframes ring{from{opacity:1;transform:scale(${M.ring.skala[0]})}to{opacity:0;transform:scale(${M.ring.skala[1]})}}
@keyframes schlag{0%{transform:translateY(-16px) rotate(${M.schlag.winkelDeg[0]}deg)}45%{transform:translateY(16px) rotate(${M.schlag.winkelDeg[1]}deg)}65%,100%{transform:translateY(8px) rotate(0)}}
@keyframes spriessen{0%{opacity:0;transform:scale(${M.spriessen.skala[0]})}30%{opacity:1;transform:scale(${M.spriessen.skala[1]})}80%{opacity:1;transform:scale(1)}100%{opacity:0}}
@keyframes aufscheinen{0%,100%{opacity:0}30%,70%{opacity:1}}
@keyframes bahn{0%{opacity:0;transform:scale(.2)}35%{opacity:1;transform:scale(1.3)}100%{opacity:0;transform:scale(.6)}}
@keyframes tor{0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1.05)}75%{opacity:1}100%{opacity:0;transform:scale(1.15)}}
@keyframes lauf{${kf}}
@keyframes wipp{from{transform:translateY(0)}to{transform:translateY(-2.5px)}}
@media (prefers-reduced-motion:reduce){.atmen,.nebeln,.flimmern,.wiegen,.ziehen,.ring,.schlag,.lauf,.wipp{animation:none}.wehen,.treiben,.steigen,.fallen,.funkeln,.schieben,.bahn,.tor{display:none}.zucken,.spriessen,.aufscheinen{animation:none;opacity:1}}
.lauf{transform:translate(${pts[0][0].toFixed(0)}px,${pts[0][1].toFixed(0)}px)}`;
const btn = 'min-width:56px;height:48px;padding:0 12px;border:3px solid #2b1a10;border-radius:10px;font:700 15px system-ui,sans-serif;color:#2b1a10;cursor:pointer';
const taps = NAMES.map((n, i) => { const [x, y, sc] = GOTT[n]; return `<button type="button" onClick="{{ g${i}.tap }}" aria-label="${TITEL[n]} antippen" style="position:absolute;left:${(x + 340 - 56 * sc).toFixed(0)}px;top:${(y + 10 - 140 * sc).toFixed(0)}px;width:${(112 * sc).toFixed(0)}px;height:${(146 * sc).toFixed(0)}px;background:transparent;border:0;cursor:pointer"></button>`; }).join('');
const main = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Die Prüfung der Fünf, Runde 2</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:{{ W }}px;height:{{ H }}px;position:relative;overflow:hidden;background:#98d4ee">
<div style="position:absolute;left:0;top:0;width:{{ W }}px;height:{{ SH }}px;overflow:hidden">
<div style="position:absolute;left:{{ ox }}px;top:{{ oy }}px;width:1580px;height:680px;transform-origin:0 0;transform:scale({{ k }})">
<img src="${ID.scene}" alt="Fliederfarbener Götterberg über den Wolken am hellen Tag: oben der Tempel mit petrolfarbener Kuppel und goldenen Flügeln, davor Treppe, Riesentafel mit fünf Stühlen und dem leeren sechsten, Felsstufen, Säulen und ein Pilgerlager" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" overflow="hidden" style="position:absolute;left:0;top:0" aria-hidden="true">
${fort}
${boden}
${figuren}
</svg>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Türme rund um alle Bauten" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<svg viewBox="-340 -10 1580 680" width="1580" height="680" overflow="hidden" style="position:absolute;left:0;top:0" aria-hidden="true">
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><g>${gegner}</g></sc-if>
${wetter}
${funken}
${stimm}
${hilfen}
${bahnen}
<sc-if value="{{ torauf }}" hint-placeholder-val="{{ false }}"><g transform="translate(550 108)"><g class="tor">${fig('fx-torlicht')}</g></g></sc-if>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><path d="${GRID}" stroke="#000" stroke-opacity=".4" stroke-width="1" fill="none"/></sc-if>
</svg>
${taps}
</div>
</div>
<sc-if value="{{ leiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:0;top:800px;width:1280px;height:128px;background:#f6e8cd;border-top:4px solid #2b1a10;box-sizing:border-box;padding:8px 14px">
<div style="display:flex;gap:8px;align-items:center;margin-bottom:8px">
<button type="button" onClick="{{ nachgeben }}" style="${btn};background:#ffd23f;min-width:250px">{{ nachText }}</button>
<button type="button" onClick="{{ zurueck }}" style="${btn};background:#fffaf0">Zurück</button>
<button type="button" onClick="{{ togAlle }}" style="${btn};background:#fffaf0">{{ alleText }}</button>
<button type="button" onClick="{{ torZeigen }}" style="${btn};background:#fffaf0">Lichttor</button>
<button type="button" onClick="{{ togGegner }}" style="${btn};background:#fffaf0">Gegner</button>
<button type="button" onClick="{{ togTuerme }}" style="${btn};background:#fffaf0">Türme</button>
<button type="button" onClick="{{ togRaster }}" style="${btn};background:#fffaf0">Raster</button>
</div>
<div style="display:flex;gap:8px;align-items:center">
<sc-for list="{{ goetter }}" as="g" hint-placeholder-count="5"><button type="button" onClick="{{ g.tap }}" style="${btn};background:{{ g.farbe }};width:240px">{{ g.text }}</button></sc-for>
</div>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["desktop","quer","gross","riesig"],"default":"desktop"},"$preview":{"width":1280,"height":928}}'>
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { freunde: 2, alle: false, gegner: true, tuerme: false, raster: false, hilfe: {}, laden: {}, bahn: -1, tor: false }; this.timer = []; }
  componentWillUnmount() { this.timer.forEach(clearTimeout); }
  spaeter(f, ms) { this.timer.push(setTimeout(f, ms)); }
  torAuf() { this.setState({ tor: true }); this.spaeter(() => this.setState({ tor: false }), 4000); }
  nachgeben() {
    const n = this.state.freunde;
    if (n >= 5) { this.setState({ freunde: 0, alle: false, hilfe: {}, laden: {} }); return; }
    this.setState({ freunde: n + 1, alle: false, bahn: n });
    this.spaeter(() => this.setState({ bahn: -1 }), 2800);
    if (n === 4) this.spaeter(() => this.torAuf(), 1700);
  }
  tippen(i) {
    const st = this.state;
    if (st.alle || i >= st.freunde) { if (!st.alle && i === st.freunde) this.nachgeben(); return; }
    if (st.laden[i]) return;
    this.setState({ hilfe: Object.assign({}, st.hilfe, { [i]: true }), laden: Object.assign({}, st.laden, { [i]: true }) });
    this.spaeter(() => this.setState((s) => ({ hilfe: Object.assign({}, s.hilfe, { [i]: false }) })), 3000);
    this.spaeter(() => this.setState((s) => ({ laden: Object.assign({}, s.laden, { [i]: false }) })), 20000);
  }
  renderVals() {
    const a = this.props.ansicht ?? 'desktop';
    const view = { desktop: [1280, 928, 800], quer: [844, 390, 390], gross: [1920, 1080, 1080], riesig: [2560, 1440, 1440] }[a] || [1280, 928, 800];
    const W = view[0], H = view[1], SH = view[2], k = SH / 660, st = this.state;
    const namen = ${JSON.stringify(Object.values(TITEL))}, hilfen = ${JSON.stringify(Object.values(HILFE))}, farben = ${JSON.stringify(Object.values(FARBE))};
    const out = {
      W, H, SH, k: k.toFixed(5), ox: (-((450 - W / k / 2) + 340) * k).toFixed(1), oy: (-10 * k).toFixed(1),
      leiste: a === 'desktop', showGegner: st.gegner, showTuerme: st.tuerme, showRaster: st.raster, torauf: st.tor,
      nachText: st.freunde >= 5 ? 'Von vorn beginnen' : namen[st.freunde] + ' gibt nach',
      alleText: st.alle ? 'Eine Prüfung' : 'Alle prüfen',
      nachgeben: () => this.nachgeben(), torZeigen: () => this.torAuf(),
      zurueck: () => this.setState({ freunde: Math.max(0, st.freunde - 1), alle: false, hilfe: {}, laden: {}, bahn: -1 }),
      togAlle: () => this.setState({ alle: !st.alle }),
      togGegner: () => this.setState({ gegner: !st.gegner }), togTuerme: () => this.setState({ tuerme: !st.tuerme }), togRaster: () => this.setState({ raster: !st.raster }),
    };
    out.goetter = namen.map((name, i) => {
      const freund = !st.alle && i < st.freunde, prueft = st.alle || i === st.freunde;
      out['f' + i] = freund; out['p' + i] = prueft; out['s' + i] = !freund && !prueft; out['h' + i] = !!st.hilfe[i]; out['b' + i] = st.bahn === i;
      const g = { farbe: freund ? farben[i] : prueft ? '#fffaf0' : '#d9cbb0', text: name + (freund ? (st.laden[i] ? ': lädt …' : ': ' + hilfen[i]) : prueft ? ': prüft Euch' : ': wartet'), tap: () => this.tippen(i) };
      out['g' + i] = g; return g;
    });
    return out;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', main);
const wrap = (a, w, h) => `<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n<title>${a}</title>\n<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet><style>body{margin:0}</style></helmet>\n<div style="width:${w}px;height:${h}px"><dc-import name="Main" ansicht="${a}" hint-size="${w}px,${h}px"></dc-import></div>\n</x-dc>\n<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>\nclass Component extends DCLogic { renderVals(){ return {}; } }\n</script>\n</body>\n</html>\n`;
const boards = { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 928, title: 'Desktop 1280x800, antippbar', is_interactive: true } };
let x = 1360;
for (const [f, a, w, h, t] of [['Handy844', 'quer', 844, 390, 'Handy quer 844x390'], ['A1920', 'gross', 1920, 1080, 'Breit 1920x1080'], ['A2560', 'riesig', 2560, 1440, 'Breit 2560x1440']]) { fs.writeFileSync(OUT + f + '.dc.html', wrap(a, w, h)); boards[f + '.dc.html'] = { x, y: 0, w, h, title: t, is_interactive: true }; x += w + 80; }
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Akt III: Die Prüfung der Fünf (Runde 2)', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards), notes: {}, designSystems: [] }, null, 1));
console.log('Main', main.length, (main.match(/NaN|undefined/g) || []).length, ID.scene);
