import fs from 'fs';
import { D, KOPF } from './compose.mjs';
import { FIG, POS } from './figs.mjs';
import { MOTION as M } from './motion-read.mjs';
import { CL } from './weg.mjs';
import { F as VF } from './volk.mjs';
import { A, pose } from './leben.mjs';
// Akteure als CSS: pose(a,t) wird ueber eine Periode abgetastet (gleiche Werte wie Vorschau und Spiel)
const laenge = (p) => p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
const periode = (a) => (a.pts ? laenge(a.pts) / a.v : a.art === 'atmen' || a.art === 'huepfen' || a.art === 'wiegen' || a.art === 'wehen' || a.art === 'nicken' || a.art === 'treiben' || a.art === 'kreisen' || a.art === 'flattern' || a.art === 'flackern' || a.art === 'glitzern' || a.art === 'wehtfort' || a.art === 'steigen' || a.art === 'ring' || a.art === 'aufflug' || a.art === 'aufflug-flug' || a.art === 'schwarm' ? a.p : 4);
const RATE = { atmen: 3, wiegen: 3, nicken: 4, treiben: 1.2, kreisen: 2.5, glitzern: 6, ring: 5, steigen: 4, wehen: 6, huepfen: 8, flackern: 12, flattern: 7, wehtfort: 4, aufflug: 3, 'aufflug-flug': 14, schwarm: 8, gehen: .8, fliessen: 1.5 };
let leCss = '';
const stufe = (a, i) => {
  const T = periode(a), n = Math.max(8, Math.min(200, Math.ceil(T * (RATE[a.art] || 4))));
  let k = '';
  for (let j = 0; j <= n; j++) { const q = pose(a, (T * j) / n % T + (j === n ? T - 1e-4 : 0)); k += `${+(100 * j / n).toFixed(2)}%{transform:translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)${Math.abs(q.rot) > .2 ? ` rotate(${q.rot.toFixed(0)}deg)` : ' rotate(0deg)'} scale(${(q.s * q.sx).toFixed(2)},${(q.s * q.sy).toFixed(2)});opacity:${+q.al.toFixed(2)}}`; }
  leCss += `@keyframes a${i}{${k}}.a${i}{animation:a${i} ${T.toFixed(2)}s linear infinite}`;
  const q = pose(a, 0);
  return `<g class="le a${i}${a.hide ? ' rueck' : ''}" transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s})"><use href="#v-${a.fig}"/></g>`;
};
const defs = '<defs>' + [...new Set(A.map((a) => a.fig))].map((n) => `<g id="v-${n}">${VF[n]}</g>`).join('') + '</defs>';
const sortiert = A.map((a, i) => [a, i]).sort((x, y) => x[0].y - y[0].y);
const boden = sortiert.filter(([a]) => !a.luft).map(([a, i]) => stufe(a, i)).join('');
const luft = sortiert.filter(([a]) => a.luft).map(([a, i]) => stufe(a, i)).join('');
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = fs.existsSync(D + 'quelle/assets.json') ? JSON.parse(fs.readFileSync(D + 'quelle/assets.json')) : { scene: 'SCENE', tuerme: 'TUERME' };
const FOES = JSON.parse(fs.readFileSync(D + 'tmp/foes.json'));
const KEYS = ['links', 'oben', 'rechts'];
const at = (n, x, y, s = 1, cls = '', delay = 0, op = 1) => `<g transform="translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ''}"${op < 1 ? ` opacity="${op}"` : ''}>${cls ? `<g class="${cls}" style="animation-delay:${(-delay).toFixed(2)}s">${FIG[n]}</g>` : FIG[n]}</g>`;
const linie = (l) => 'M' + l.map((p) => p.join(' ')).join('L');
// Koepfe
let koepfe = '';
for (const k of KEYS) {
  const K = KOPF[k], T = 'transition:transform .6s cubic-bezier(.6,0,.9,.6),opacity .6s';
  koepfe += `<g>${K.fels}${K.hinten}<g style="transform:translate(0px,{{ u_${k} }}px);opacity:{{ uo_${k} }};${T}">${K.unter}</g><g style="transform:translate(0px,{{ o_${k} }}px);${T}">${K.ober}<sc-if value="{{ offen_${k} }}" hint-placeholder-val="{{ true }}">${K.auge}</sc-if><sc-if value="{{ zu_${k} }}" hint-placeholder-val="{{ false }}">${K['auge-zu']}</sc-if></g></g>`;
}
let still = KEYS.map((k) => `<sc-if value="{{ zu_${k} }}" hint-placeholder-val="{{ false }}"><g class="still">${POS.aeste[k].map(([x, y], i) => at('still', x, y, i % 2 ? .95 : 1.1, '', 0, .9)).join('')}${POS.aeste[k].filter((_, i) => i % 5 === 2).map(([x, y], i) => at('punkt', x + (i % 2 ? 7 : -6), y - 4, .8, 'glanz', i * .7)).join('')}</g></sc-if>`).join('');
// Stimmung
let amb = POS.nebel.map(([n, x, y, k], i) => at(n, x, y, k, 'nebel', i * 2.7, .85)).join('');
const [qx, qy] = POS.quelle;
for (let i = 0; i < 2; i++) amb += at('welle', qx, qy + 4, 1, 'welle', i * 1.6);
amb += at('lichtbogen', qx, qy, 1, 'bogen');
for (let i = 0; i < 5; i++) amb += at('rauch', qx + (i % 2 ? 7 : -7), qy - 34, 1, 'rauch', i * 1.4);
amb += POS.flammen.map(([x, y], i) => at('flamme', x, y, .85, 'flamme', i * .3)).join('');
for (const k of KEYS) { const [mx, my] = POS.maul[k]; let f = ''; for (let j = 0; j < 9; j++) f += at('funke', mx + ((j * 23) % 56) - 28, my + 14, .9, 'funke', j * .29); amb += `<sc-if value="{{ offen_${k} }}" hint-placeholder-val="{{ true }}"><g>${f}</g></sc-if>`; }
amb += POS.glanz.map(([x, y, n, k], i) => at(n, x, y, k, 'glanz', 3.6 - (i % 14) * .26)).join('') + POS.motten.map(([x, y], i) => at('punkt', x, y, .8, 'motte', i * .9)).join('');
// Gegner je Arm
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'talos', 'zyklop', 'hoplit', 'cerberus'].filter((n) => FOES[n]);
let css2 = '', gegner = '', n = 0;
for (const k of KEYS) {
  const l = CL[k].filter(([x, y]) => (k === 'links' ? x > 66 || y > 172 : k === 'rechts' ? x < 834 || y > 172 : y > 104 || x < 446)).filter((p, i, a) => i % 3 === 0 || i === a.length - 1);
  const len = [0]; for (let i = 1; i < l.length; i++) len.push(len[i - 1] + Math.hypot(l[i][0] - l[i - 1][0], l[i][1] - l[i - 1][1]));
  const tot = len.at(-1), dauer = tot / 40;
  css2 += `@keyframes lauf-${k}{${l.map((p, i) => `${(len[i] / tot * 100).toFixed(2)}%{transform:translate(${p[0].toFixed(0)}px,${p[1].toFixed(0)}px);opacity:${i === 0 ? 0 : 1}}`).join('')}}`;
  let g = '';
  for (let i = 0; i < 7; i++) { const nm = names[n++ % names.length], f = FOES[nm], w = f.w * .68, h = f.h * .68; g += `<g style="animation:lauf-${k} ${dauer.toFixed(1)}s linear ${(-dauer * i / 7 - (k === 'oben' ? 2.3 : k === 'rechts' ? 4.1 : 0)).toFixed(2)}s infinite;opacity:0"><g class="wipp" style="animation-delay:${(-i * .13).toFixed(2)}s"><svg x="${(-w / 2).toFixed(1)}" y="${(14 - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg></g></g>`; }
  gegner += `<sc-if value="{{ offen_${k} }}" hint-placeholder-val="{{ true }}"><g>${g}</g></sc-if>`;
}
// Prophezeiung
const faden = (k) => { const l = POS.faeden[k]; let o = `<path d="${linie(l)}" fill="none" stroke="#2f9c98" stroke-width="9" stroke-linecap="round" opacity=".3"/><path class="einzug" d="${linie(l)}" fill="none" stroke="#a9f0e4" stroke-width="3.4" stroke-linecap="round" pathLength="100" stroke-dasharray="100 100"/>`; for (let i = 0; i < 9; i++) o += `<g class="perle" style="offset-path:path('${linie(l)}');animation-delay:${(-i * 1.6 / 9 * 1).toFixed(2)}s">${FIG[i % 3 ? 'punkt' : 'glanz-blau']}</g>`; return o; };
const [wx, wy] = POS.wolke;
const bilder = ['hoplit', 'zyklop', 'zentaur'].map((nm, i) => { const f = FOES[nm]; if (!f) return ''; const h = 54, w = f.w * h / f.h; return `<svg x="${(wx - 50 + i * 50 - w / 2).toFixed(0)}" y="${wy - 34}" width="${w.toFixed(0)}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible" opacity=".85">${f.svg}</svg>`; }).join('');
const proph = `<sc-if value="{{ proph }}" hint-placeholder-val="{{ false }}"><g class="ein">${KEYS.map((k) => `<sc-if value="{{ offen_${k} }}" hint-placeholder-val="{{ true }}"><g>${faden(k)}</g></sc-if>`).join('')}${at('rauch', 526, 428, .9, '', 0, .8)}${at('rauch', 512, 412, 1.2, '', 0, .85)}${at('wolke-bild', wx, wy)}${bilder}</g></sc-if>`;
let gross = KEYS.map((k) => { const [mx, my] = POS.maul[k]; return `<sc-if value="{{ kn_${k} }}" hint-placeholder-val="{{ false }}"><g>${faden(k)}<g transform="translate(${qx} ${qy})"><g class="stoss">${FIG.stoss}</g></g>${at('staub', mx - 26, my + 30, 1.1, 'staub')}${at('staub', mx + 30, my + 24, .9, 'staub', -.1)}${at('staub', mx + 4, my - 26, .8, 'staub', -.2)}</g></sc-if>`; }).join('');
const siegel = KEYS.map((k) => { const [x, y] = POS.siegel[k]; return `<sc-if value="{{ sb_${k} }}" hint-placeholder-val="{{ true }}">${at('siegel', x, y, 1, 'puls')}${at('siegel-ring', x, y, 1, 'puls')}</sc-if><sc-if value="{{ zu_${k} }}" hint-placeholder-val="{{ false }}">${at('siegel', x, y)}${at('siegel-ring', x, y)}</sc-if><sc-if value="{{ sl_${k} }}" hint-placeholder-val="{{ false }}">${at('siegel-leer', x, y)}</sc-if><sc-if value="{{ laedt }}" hint-placeholder-val="{{ false }}"><path class="laden" d="M${x} ${y - 23}A23 23 0 1 1 ${x - .1} ${y - 23}" fill="none" stroke="#a9f0e4" stroke-width="5" pathLength="100" stroke-dasharray="100 100"/></sc-if>`; }).join('');
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const css = `
body{margin:0;background:#2b1a10}
${leCss}
.rueck{transition:opacity 1.2s}.welle-an .rueck{animation:none!important;opacity:0}
g{transform-box:view-box}
.nebel{animation:nebel ${M.nebel.periodeS / 2}s ease-in-out infinite alternate}
@keyframes nebel{from{transform:translateX(${-M.nebel.wegPx / 2}px)}to{transform:translateX(${M.nebel.wegPx / 2}px)}}
.welle{animation:welle ${M.welle.periodeS}s ease-out infinite;opacity:0}
@keyframes welle{0%{opacity:1;transform:scale(${M.welle.skala[0]})}100%{opacity:0;transform:scale(${M.welle.skala[1]})}}
.bogen{animation:bogen ${M.lichtbogen.periodeS / 2}s ease-in-out infinite alternate}
@keyframes bogen{from{opacity:.7;transform:scaleY(.92)}to{opacity:1;transform:scaleY(1.08)}}
.rauch{animation:rauch ${M.rauch.periodeS}s linear infinite;opacity:0}
@keyframes rauch{0%{opacity:0;transform:translate(0,0) scale(.3)}15%{opacity:.55}100%{opacity:0;transform:translate(6px,-90px) scale(.9)}}
.flamme{animation:flamme ${M.flamme.periodeS / 2}s ease-in-out infinite alternate}
@keyframes flamme{from{transform:scaleY(.86)}to{transform:scaleY(1.12)}}
.funke{animation:funke ${M.funke.periodeS}s linear infinite;opacity:0}
@keyframes funke{0%{opacity:0;transform:translate(0,0) scale(1.1)}12%{opacity:1}100%{opacity:0;transform:translate(8px,-46px) scale(.5)}}
.glanz{animation:glanz ${M.glanz.periodeS}s ease-in-out infinite}
@keyframes glanz{0%,100%{opacity:.25;transform:scale(.6)}20%{opacity:1;transform:scale(1.25)}45%{opacity:.55;transform:scale(.9)}}
.motte{animation:motte ${M.motten.periodeS / 2}s ease-in-out infinite alternate}
@keyframes motte{from{transform:translate(-7px,5px);opacity:.3}to{transform:translate(7px,-9px);opacity:1}}
.still{animation:still ${M.stillerWeg.atemS / 2}s ease-in-out .8s infinite alternate}
@keyframes still{from{opacity:.95}to{opacity:.65}}
.wipp{animation:wipp .34s ease-in-out infinite alternate}
@keyframes wipp{from{transform:translateY(0)}to{transform:translateY(-2.5px)}}
.ein{animation:ein .6s ease-out}
@keyframes ein{from{opacity:0}to{opacity:1}}
.einzug{animation:einzug .5s ease-out both}
@keyframes einzug{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
.perle{offset-rotate:0deg;animation:perle 1.6s linear infinite;offset-distance:0%}
@keyframes perle{from{offset-distance:0%}to{offset-distance:100%}}
.stoss{animation:stoss ${M.stoss.dauerS}s ease-out both}
@keyframes stoss{from{transform:scale(.3);opacity:1}to{transform:scale(5.2);opacity:0}}
.staub{animation:staub ${M.staub.dauerS}s ease-out .35s both}
@keyframes staub{0%{opacity:0;transform:scale(.6)}25%{opacity:1}100%{opacity:0;transform:scale(1.5)}}
.puls{animation:puls ${M.siegel.pulsS / 2}s ease-in-out infinite alternate}
@keyframes puls{from{transform:scale(.94)}to{transform:scale(1.1)}}
.laden{animation:laden 3s linear both}
@keyframes laden{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
${css2}
@media (prefers-reduced-motion:reduce){.nebel,.bogen,.flamme,.glanz,.motte,.still,.wipp,.ein,.einzug,.puls{animation:none}.welle,.rauch,.funke,.perle,.stoss,.staub{display:none}.le{animation:none!important}}`;
const btn = 'min-width:56px;height:48px;padding:0 14px;border:3px solid #2b1a10;border-radius:10px;font:700 16px system-ui,sans-serif;color:#2b1a10;cursor:pointer';
const lbl = { links: 'Tor links', oben: 'Tor oben', rechts: 'Tor rechts' };
const hit = { links: [-90, 30, 210, 200], oben: [380, 0, 180, 126], rechts: [780, 30, 210, 200] };
const hits = KEYS.map((k) => { const [x, y, w, h] = hit[k]; return `<button type="button" onClick="{{ c_${k} }}" aria-label="${lbl[k]}: Maul schliessen" style="position:absolute;left:${x + 340}px;top:${y + 10}px;width:${w}px;height:${h}px;background:transparent;border:0;cursor:pointer"></button>`; }).join('');
const main = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Drei Tore, mehr Leben</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div class="{{ wk }}" style="width:{{ W }}px;height:{{ H }}px;position:relative;overflow:hidden;background:#8aa436">
<div style="position:absolute;left:0;top:0;width:{{ W }}px;height:{{ SH }}px;overflow:hidden">
<div style="position:absolute;left:{{ ox }}px;top:{{ oy }}px;width:1580px;height:680px;transform-origin:0 0;transform:scale({{ k }})">
<img src="${ID.scene}" alt="Halbrund des Orakels am Abend: ueberwachsene Sitzstufen, Meer, Quellrinne, Opfermarkt und Pilger auf Steinterrassen, tuerkise Quelle und drei steinerne Hundekoepfe" style="position:absolute;left:0;top:0;width:1580px;height:680px">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" overflow="hidden" style="position:absolute;left:0;top:0" aria-hidden="true">
${defs}
${still}
${koepfe}
${amb}
${boden}
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><g>${gegner}</g></sc-if>
${luft}
${gross}
${proph}
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}"><path d="${grid}" stroke="#000" stroke-opacity=".4" stroke-width="1" fill="none"/></sc-if>
</svg>
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Tuerme rund um alle Bauten" style="position:absolute;left:0;top:0;width:1580px;height:680px"></sc-if>
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${siegel}</svg>
${hits}
</div>
</div>
<sc-if value="{{ leiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:0;top:800px;width:1280px;height:80px;display:flex;align-items:center;gap:8px;padding:0 16px;box-sizing:border-box;background:#f6e8cd;border-top:4px solid #2b1a10">
<button type="button" onClick="{{ weissagen }}" style="${btn};background:#a9f0e4">Prophezeiung</button>
<button type="button" onClick="{{ c_links }}" style="${btn};background:{{ f_links }}">Links zu</button>
<button type="button" onClick="{{ c_oben }}" style="${btn};background:{{ f_oben }}">Oben zu</button>
<button type="button" onClick="{{ c_rechts }}" style="${btn};background:{{ f_rechts }}">Rechts zu</button>
<button type="button" onClick="{{ ende }}" style="${btn};background:#ffd23f">Welle vorbei</button>
<div style="flex:1;font:600 14px system-ui,sans-serif;color:#2b1a10">{{ hinweis }}</div>
<button type="button" onClick="{{ togGegner }}" style="${btn};background:#fff6e0">Welle an/aus</button>
<button type="button" onClick="{{ togTuerme }}" style="${btn};background:#fff6e0">Türme</button>
<button type="button" onClick="{{ togRaster }}" style="${btn};background:#fff6e0">Raster</button>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"ansicht":{"editor":"enum","options":["desktop","quer","gross","riesig"],"default":"desktop"},"$preview":{"width":1280,"height":880}}'>
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { zu: null, knall: null, laedt: false, proph: false, gegner: false, tuerme: false, raster: false }; this.timer = []; }
  componentWillUnmount() { this.timer.forEach(clearTimeout); }
  spaeter(fn, ms) { this.timer.push(setTimeout(fn, ms)); }
  schliessen(k) {
    if (this.state.zu || this.state.laedt) return;
    this.setState({ zu: k, knall: k, proph: false });
    this.spaeter(() => this.setState({ knall: null }), 1500);
  }
  welleVorbei() {
    if (!this.state.zu) return;
    this.setState({ zu: null, knall: null, laedt: true });
    this.spaeter(() => this.setState({ laedt: false }), 3000);
  }
  weissagen() {
    this.setState({ proph: true });
    this.spaeter(() => this.setState({ proph: false }), 5000);
  }
  renderVals() {
    const a = this.props.ansicht ?? 'desktop';
    const view = { desktop: [1280, 880, 800], quer: [844, 390, 390], gross: [1920, 1080, 1080], riesig: [2560, 1440, 1440] }[a] || [1280, 880, 800];
    const W = view[0], H = view[1], SH = view[2], k = SH / 660, st = this.state;
    const out = {
      W, H, SH, k: k.toFixed(5), ox: (-((450 - W / k / 2) + 340) * k).toFixed(1), oy: (-10 * k).toFixed(1),
      leiste: a === 'desktop', proph: st.proph, laedt: st.laedt,
      showGegner: st.gegner, wk: st.gegner ? 'welle-an' : '', showTuerme: st.tuerme, showRaster: st.raster,
      hinweis: st.zu ? 'Maul zu: Aus diesem Tor kommt in dieser Welle niemand.' : st.laedt ? 'Die Siegel laden neu.' : 'Ein Tor je Welle: Kopf, Siegel oder Knopf antippen.',
      weissagen: () => this.weissagen(), ende: () => this.welleVorbei(),
      togGegner: () => this.setState({ gegner: !st.gegner }), togTuerme: () => this.setState({ tuerme: !st.tuerme }), togRaster: () => this.setState({ raster: !st.raster }),
    };
    for (const key of ['links', 'oben', 'rechts']) {
      const zu = st.zu === key, oben = key === 'oben';
      out['zu_' + key] = zu; out['offen_' + key] = !zu; out['kn_' + key] = st.knall === key;
      out['o_' + key] = zu ? (oben ? 30 : 20) : 0;
      out['u_' + key] = oben ? (zu ? -14 : 14) : (zu ? -22 : 0);
      out['uo_' + key] = oben && !zu ? 0 : 1;
      out['sb_' + key] = !st.zu && !st.laedt; out['sl_' + key] = (!!st.zu && !zu) || st.laedt;
      out['c_' + key] = () => this.schliessen(key);
      out['f_' + key] = zu ? '#8fd6c8' : '#fff6e0';
    }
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
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Akt III: Drei Tore (mehr Leben)', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards), notes: {}, designSystems: [] }, null, 1));
console.log('Main', Math.round(main.length / 1024), 'KB, NaN/undefined', (main.match(/NaN|undefined/g) || []).length);
