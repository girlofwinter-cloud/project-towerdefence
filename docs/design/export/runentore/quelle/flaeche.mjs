// Flaeche in Claude Design: bindet die vier Szenen-Ebenen (Assets) ein und spielt motion.json / positions.json ab.
import fs from 'fs';
import { inner, P, GRID } from './render.mjs';
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { himmel: '/_blob/04b36854908563618f425ad6c2b7f827', riese: '/_blob/3d94b9bbc05b5aec1179d5e948d3a959', wolken: '/_blob/3b42f983e4a697c0bdd3bc72d1c6348c', welt: '/_blob/e08de20252b890b1fe3f014c07da3974', tuerme: '/_blob/77cb0929af5f2c5eb9a915781ab984d8' };
const M = JSON.parse(fs.readFileSync(D + 'runentore-motion.json'));
const { AKT3_SVG } = await import(D + '../../wt/src/figures-akt3.js');
const fig = (n) => inner(D + `figures/${n}.svg`).trim().replace(/\n/g, '');
const n1 = (v) => +v.toFixed(2);
const at = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${fig(n)}</g>`;
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const svg = (c, extra = '') => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;overflow:hidden;pointer-events:none" aria-hidden="true"${extra}>${c}</svg>`;
let css = '';
const kf = (name, frames) => { css += `@keyframes ${name}{${frames}}\n`; return name; };
// Bahn-Element (HTML, offset-path in Rahmen-px)
const mv = (path, anim, child, extra = '') => `<div class="mv" style="offset-path:path('${path}');animation:${anim}${extra}">${child}</div>`;
const mini = (n, sc = 1) => `<svg viewBox="-12 -12 24 24" width="${n1(24 * sc)}" height="${n1(24 * sc)}" style="position:absolute;left:${n1(-12 * sc)}px;top:${n1(-12 * sc)}px;overflow:visible">${fig(n)}</svg>`;
kf('bahn', '0%{offset-distance:0%;opacity:0}12%{opacity:1}88%{opacity:1}100%{offset-distance:100%;opacity:0}');
const bogen = ([[x0, y0], [x1, y1]], h) => `M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 - h * 2} ${x1} ${y1}`;
const spur = (pair) => { const S = M.funkenSpur; return Array.from({ length: S.anzahlJePaar }, (_, i) => mv(bogen(P.spuren[pair], S.bogenPx), `bahn ${S.periodeS}s linear ${n1(-i * S.periodeS / S.anzahlJePaar)}s infinite`, mini(S.figuren[pair], .8))).join(''); };
const saft = (dur, sc) => P.spuren.saft.map((a) => Array.from({ length: 7 }, (_, i) => mv(bogen(a, M.saftfaden.bogenPx), `bahn ${dur}s linear ${n1(-i * dur / 7)}s infinite`, mini('saft', sc))).join('')).join('');
// Gegner
const V = 60;
const len = (d) => d.slice(1).split(' L').map((s) => s.split(' ').map(Number)).reduce((a, p, i, q) => a + (i ? Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0), 0);
const L = P.wege.map(len), dur = L.map((l) => l / V), T = dur.reduce((a, b) => a + b, 0);
const sparks = (col) => `<svg viewBox="-30 -30 60 60" width="60" height="60" style="position:absolute;left:-30px;top:-44px;overflow:visible">${[0, 1, 2, 3, 4, 5].map((i) => at('funke-' + col, Math.round(Math.cos(i * 1.05) * 17), Math.round(Math.sin(i * 1.05) * 20), i % 2 ? .9 : .6)).join('')}</svg>`;
const foe = (n) => { const f = AKT3_SVG[n], k = .68, w = f.w * k, h = f.h * k; return `<svg viewBox="0 0 ${f.w} ${f.h}" width="${n1(w)}" height="${n1(h)}" style="position:absolute;left:${n1(-w / 2)}px;top:${n1(14 - h)}px;overflow:visible">${f.svg.replace(/\n/g, '')}</svg>`; };
// Ein Wegstueck [a, b] (Sekunden im Zyklus C), Anteil from..100 %
let uid = 0;
function leg(seg, a, b, C, delay, n, { col, arrive, leave, from = 0, once = false }) {
  const id = 'l' + (uid++), pc = (s) => +(Math.max(0, Math.min(C, s)) / C * 100).toFixed(3), e = .01;
  const inS = arrive ? M.tor.zusammensetzenS : .02, outS = leave ? M.tor.aufloesenS : .02;
  kf(id, `0%{offset-distance:${from}%}${pc(a)}%{offset-distance:${from}%}${pc(b)}%{offset-distance:100%}100%{offset-distance:100%}`);
  kf(id + 'b', `0%{opacity:0;transform:scale(.15)}${pc(a) - e > 0 ? `${pc(a) - e}%{opacity:0;transform:scale(.15)}` : ''}${pc(a + inS)}%{opacity:1;transform:scale(1)}${pc(b - outS)}%{opacity:1;transform:scale(1)}${pc(b)}%{opacity:0;transform:scale(.15)}100%{opacity:0;transform:scale(.15)}`);
  let fx = '';
  for (const [on, s0, s1, c] of [[arrive, a, a + .6, arrive], [leave, b - .5, b + .15, leave]]) { if (!on) continue; const fi = 'l' + (uid++); kf(fi, `0%{opacity:0}${pc(s0)}%{opacity:0}${pc((s0 + s1) / 2)}%{opacity:1}${pc(s1)}%{opacity:0}100%{opacity:0}`); fx += `<div style="opacity:0;animation:${fi} ${n1(C)}s linear ${n1(delay)}s ${once ? '1 both' : 'infinite'}">${sparks(c)}</div>`; }
  const run = `${n1(C)}s linear ${n1(delay)}s ${once ? '1 both' : 'infinite'}`;
  return mv(P.wege[seg], `${id} ${run}`, `<div style="transform-origin:0 -16px;animation:${id}b ${run}">${foe(n)}</div>${fx}`);
}
const TYPES = ['hoplit', 'hoplit', 'zentaur', 'golem', 'hoplit', 'amazone', 'hoplit', 'minotaur', 'zentaur', 'hoplit', 'talos', 'amazone'];
let loop = '';
TYPES.forEach((n, i) => {
  const d = -i * T / TYPES.length + (i % 3) * .5;
  loop += leg(0, 0, dur[0], T, d, n, { leave: 'a' }) + leg(1, dur[0], dur[0] + dur[1], T, d, n, { arrive: 'a', leave: 'b' }) + leg(2, dur[0] + dur[1], T, T, d, n, { arrive: 'b' });
});
// Ehrenrunden-Gruppe: erreicht das Tor nach 4 s, kommt bei [8,3] wieder heraus
let demo = '';
const pre = 4, C = pre + dur[1] + dur[2] + .5;
['hoplit', 'golem', 'amazone', 'hoplit'].forEach((n, i) => {
  const d = i * .6;
  demo += leg(1, 0, pre, C, d, n, { leave: 'um', from: n1(100 * (1 - pre * V / L[1])), once: true }) + leg(1, pre, pre + dur[1], C, d, n, { arrive: 'um', leave: 'b', once: true }) + leg(2, pre + dur[1], pre + dur[1] + dur[2], C, d, n, { arrive: 'b', once: true });
});
// Umgebung
const zieh = P.wolken.map(([n, x, y, , d, sc]) => `<g class="zieh" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
const brocken = P.brocken.map(([n, x, y, , d, sc]) => `<g class="schweb" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
const wirbel = (n, x, y, d, cls = 'rot') => `<g transform="translate(${x} ${y}) scale(1 1.8)"><g class="${cls}" style="animation-delay:${-d}s"><g transform="scale(1 .5556)">${fig(n)}</g></g></g>`;
let env = P.wirbel.map(([n, x, y, , d]) => wirbel(n, x, y, d)).join('') + brocken;
env += [...P.runen, ...P.stammglut].map(([n, x, y, , d, sc]) => `<g class="puls" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
env += P.glanz.map(([n, x, y, , d]) => `<g class="fall" style="animation-delay:${-d}s">${at(n, x, y)}</g>`).join('');
env += P.voegel.map(([n, x, y, , d, sc]) => `<g class="flug" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
env += P.zzz.map(([n, x, y, , d, sc]) => `<g class="zzz" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
const blaetter = P.blaetter.map(([n, x, y, , d, sc]) => `<g class="wehen" style="animation-delay:${-d}s">${at(n, x, y, sc)}</g>`).join('');
const B = P.torB;
const ladung = Array.from({ length: 9 }, (_, i) => `<sc-if value="{{ l${i} }}" hint-placeholder-val="{{ ${i === 8} }}">${at('ladung-' + i, B.x, B.ladungY)}</sc-if>`).join('');
const torB = `<sc-if value="{{ blau }}" hint-placeholder-val="{{ true }}">${wirbel('wirbel-b', B.x, B.y, 0)}${at('zeichen-b', B.x, B.zeichenY)}</sc-if><sc-if value="{{ rosa }}" hint-placeholder-val="{{ false }}">${wirbel('wirbel-b-um', B.x, B.y, 0, 'rotum')}${at('tor-um-rand', B.x, B.y)}${at('zeichen-b-um', B.x, B.zeichenY)}</sc-if><sc-if value="{{ voll }}" hint-placeholder-val="{{ true }}"><g transform="translate(${B.x} ${B.y})"><g class="ring">${fig('tor-geladen')}</g></g></sc-if>${ladung}<sc-if value="{{ runde }}" hint-placeholder-val="{{ false }}"><g class="kranz">${at('kranz', B.x, B.kranzY, 1.2)}</g></sc-if>`;
const [tx, ty, tw, th] = B.tippflaeche;
const inf = (cls, s, extra) => `.${cls}{animation:${cls} ${s}s ${extra}}`;
const base = `
body{margin:0}
.fr{position:absolute;left:340px;top:10px;width:0;height:0}
.mv{position:absolute;left:0;top:0;width:0;height:0;offset-rotate:0deg}
.zieh,.schweb,.puls,.fall,.flug,.zzz,.wehen,.ring,.kranz{transform-box:fill-box;transform-origin:50% 50%}
${inf('rot', M.dreh.periodeS, 'linear infinite')}
${inf('rotum', M.drehUmgestellt.periodeS, 'linear infinite reverse')}
${inf('zieh', M.zieh.periodeS / 2, 'ease-in-out infinite alternate')}
${inf('schweb', M.schweben.periodeS / 2, 'ease-in-out infinite alternate')}
${inf('puls', M.puls.periodeS / 2, 'ease-in-out infinite alternate')}
${inf('fall', M.fall.periodeS, 'linear infinite')}
${inf('flug', M.flug.periodeS / 2, 'ease-in-out infinite alternate')}
${inf('zzz', M.zzz.periodeS, 'linear infinite')}
${inf('wehen', M.wehen.periodeS, 'linear infinite')}
${inf('ring', M.tor.geladenPulsS / 2, 'ease-in-out infinite alternate')}
${inf('kranz', M.tor.ehrenrundeKranzPeriodeS / 2, 'ease-in-out infinite alternate')}
.atem{transform-origin:${M.atem.drehpunkt[0] + 340}px ${M.atem.drehpunkt[1] + 10}px;animation:atem ${M.atem.periodeS}s ease-in-out infinite}
.tipp{position:absolute;left:${tx + 340 - 6}px;top:${ty + 10}px;width:${tw + 12}px;height:${th}px;border:0;background:transparent;border-radius:34px;cursor:pointer;padding:0}
.tipp:focus-visible{outline:4px solid #fff3d2}
@keyframes rot{to{transform:rotate(360deg)}}@keyframes rotum{to{transform:rotate(360deg)}}
@keyframes zieh{from{transform:translateX(-${M.zieh.wegPx / 2}px)}to{transform:translateX(${M.zieh.wegPx / 2}px)}}
@keyframes schweb{from{transform:translateY(-${M.schweben.hubPx}px)}to{transform:translateY(${M.schweben.hubPx}px)}}
@keyframes puls{from{opacity:${M.puls.deckkraft[0]}}to{opacity:1}}
@keyframes fall{from{transform:translateY(0);opacity:1}to{transform:translateY(${M.fall.wegPx}px);opacity:0}}
@keyframes flug{from{transform:translate(0,0)}to{transform:translate(${M.flug.wegPx}px,-${M.flug.hubPx}px)}}
@keyframes zzz{0%{opacity:0;transform:translate(0,0) scale(.5)}25%{opacity:.9}100%{opacity:0;transform:translate(${M.zzz.dx}px,${M.zzz.dy}px) scale(1.3)}}
@keyframes wehen{0%{opacity:0;transform:translate(0,0) rotate(0)}15%{opacity:1}85%{opacity:1}100%{opacity:0;transform:translate(${M.wehen.dx}px,${M.wehen.dy}px) rotate(${M.wehen.drehGrad}deg)}}
@keyframes ring{from{transform:scale(${M.tor.geladenSkala[0]});opacity:.65}to{transform:scale(${M.tor.geladenSkala[1]});opacity:1}}
@keyframes kranz{from{transform:translateY(-${M.tor.kranzHubPx}px)}to{transform:translateY(${M.tor.kranzHubPx}px)}}
@keyframes atem{0%{transform:scale(1) translateY(0)}4%{transform:scale(1) translateY(3px)}10%{transform:scale(1) translateY(0)}55%{transform:scale(${M.atem.skala[1]})}100%{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.wehen,.zzz,.mv{display:none}}
`;
const head = (title, style) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${style}</style>
</helmet>`;
const script = (props, body) => `</x-dc>
<script type="text/x-dc" data-dc-script data-props='${props}'>
${body}
</script>
</body>
</html>
`;
const szene = `${head('Die Runentore Szene', base + css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#c99ac6">
<img src="${ID.himmel}" alt="Morgenrot ueber einem Wolkenmeer" style="${full}">
<img src="${ID.riese}" alt="Der schlafende Orogas als Berg, er atmet" class="atem" style="${full}">
<img src="${ID.wolken}" alt="" style="${full}">
${svg(zieh)}
<img src="${ID.welt}" alt="Drei schwebende Terrassen mit Wurzel, hohlem Stamm und gefallener Krone des Hainbaums, verbunden durch vier Runentore" style="${full}">
${svg(env)}
<div class="fr">${spur('a')}<sc-if value="{{ blau }}" hint-placeholder-val="{{ true }}">${spur('b')}</sc-if><sc-if value="{{ rosa }}" hint-placeholder-val="{{ false }}">${spur('um')}</sc-if><sc-if value="{{ saftRuhe }}" hint-placeholder-val="{{ true }}">${saft(M.saftfaden.periodeS, M.saftfaden.massstab)}</sc-if><sc-if value="{{ runde }}" hint-placeholder-val="{{ false }}">${saft(M.saftfaden.ehrenrunde.periodeS, M.saftfaden.ehrenrunde.massstab)}</sc-if></div>
${svg(torB)}
<sc-if value="{{ showLoop }}" hint-placeholder-val="{{ true }}"><div class="fr">${loop}</div></sc-if>
<sc-if value="{{ showDemo }}" hint-placeholder-val="{{ false }}"><div class="fr">${demo}</div></sc-if>
${svg(blaetter)}
<sc-if value="{{ showTuerme }}" hint-placeholder-val="{{ false }}"><img src="${ID.tuerme}" alt="Tuerme auf allen Bauplaetzen rund um die Bauten" style="${full}"></sc-if>
<sc-if value="{{ showRaster }}" hint-placeholder-val="{{ false }}">${svg(`<path d="${GRID}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>`)}</sc-if>
<button class="tipp" type="button" aria-label="{{ tippText }}" onClick="{{ tippen }}"></button>
</div>
${script('{"ansicht":{"editor":"enum","options":["Szene","Türme"],"default":"Szene"},"raster":{"editor":"boolean","default":false},"tor":{"editor":"enum","options":["Spielen","Lädt","Geladen","Umgestellt","Ehrenrunde läuft"],"default":"Spielen"},"$preview":{"width":1580,"height":680}}', `class Component extends DCLogic {
  state = { zustand: 'geladen', ladung: 8, demo: false };
  uhren = [];
  nach(s, fn) { this.uhren.push(setTimeout(fn, s * 1000)); }
  componentWillUnmount() { this.uhren.forEach(clearTimeout); }
  starten() {
    if (this.state.zustand !== 'geladen') return;
    this.uhren.forEach(clearTimeout); this.uhren = [];
    this.setState({ zustand: 'um', demo: true });
    this.nach(${pre - .2}, () => this.setState({ zustand: 'runde', ladung: 0 }));
    this.nach(${pre + 2.6}, () => this.setState({ zustand: 'laedt' }));
    for (let i = 1; i <= 8; i++) this.nach(${pre + 2.6} + i * ${n1((C - pre - 1) / 8)}, () => this.setState({ ladung: i }));
    this.nach(${n1(C + 2)}, () => this.setState({ zustand: 'geladen', ladung: 8, demo: false }));
  }
  renderVals() {
    const fest = { 'Lädt': ['laedt', 3], 'Geladen': ['geladen', 8], 'Umgestellt': ['um', 8], 'Ehrenrunde läuft': ['runde', 0] }[this.props.tor];
    const z = fest ? fest[0] : this.state.zustand;
    const n = fest ? fest[1] : this.state.ladung;
    const rosa = z === 'um' || z === 'runde';
    const vals = {
      rosa: rosa, blau: !rosa, voll: z === 'geladen', runde: z === 'runde', saftRuhe: z !== 'runde',
      showLoop: fest ? fest[0] !== 'um' && fest[0] !== 'runde' : !this.state.demo,
      showDemo: fest ? rosa : this.state.demo,
      showTuerme: this.props.ansicht === 'Türme',
      showRaster: this.props.raster === true || this.props.raster === 'true',
      tippText: z === 'geladen' ? 'Tor geladen: antippen und die nächste Gruppe auf eine Ehrenrunde schicken' : z === 'laedt' ? 'Tor lädt' : 'Tor ist umgestellt',
      tippen: () => this.starten(),
    };
    for (let i = 0; i <= 8; i++) vals['l' + i] = i === n;
    return vals;
  }
}`)}`;
fs.writeFileSync(OUT + 'Szene.dc.html', szene);
const boards = {};
const imp = (ansicht, raster, tor) => `<dc-import name="Szene" ansicht="${ansicht}" raster="{{ ${raster} }}" tor="${tor}" hint-size="1580px,680px"></dc-import>`;
const crop = (W, H, x0, y0, k, ansicht, raster, tor) => `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#c99ac6"><div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-(y0 + 10) * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">${imp(ansicht, raster, tor)}</div></div>`;
const board = (name, title, W, H, x, y, body, live) => {
  fs.writeFileSync(OUT + name, `${head(title, 'body{margin:0}')}
${body}
${script(`{"$preview":{"width":${W},"height":${H}}}`, `class Component extends DCLogic {
  renderVals() { return {}; }
}`)}`);
  boards[name] = { x, y, w: W, h: H, title, ...(live ? { is_interactive: true } : {}) };
};
const view = (name, title, W, H, x, y, ansicht, raster, tor, live) => { const k = H / 660; board(name, title, W, H, x, y, crop(W, H, 450 - W / k / 2, 0, k, ansicht, raster, tor), live); };
view('Main.dc.html', 'Spielen: Tor unten in der Mitte antippen', 1280, 800, 0, 0, 'Szene', 'false', 'Spielen', true);
const zust = [['1 Lädt', 'Lädt'], ['2 Geladen: antippen', 'Geladen'], ['3 Umgestellt', 'Umgestellt'], ['4 Ehrenrunde läuft', 'Ehrenrunde läuft']];
board('Zustaende.dc.html', 'Die vier Zustände des Tors (laufend)', 1600, 700, 1360, 0, `<div style="width:1600px;height:700px;display:flex;gap:8px;background:#2b1a10">${zust.map(([t, z]) => `<div style="display:flex;flex-direction:column;gap:8px"><div style="font:700 22px system-ui;color:#fff3d2;padding:10px 8px 0">${t}</div>${crop(394, 650, 340, 20, 1.3, 'Szene', 'false', z)}</div>`).join('')}</div>`);
view('Probe.dc.html', 'Turm-Probe mit Raster', 1280, 800, 3040, 0, 'Türme', 'true', 'Spielen');
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 0, 920, 'Szene', 'false', 'Spielen', true);
view('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 940, 920, 'Szene', 'false', 'Spielen', true);
boards['Szene.dc.html'] = { x: 3600, y: 920, w: 1580, h: 680, title: 'Quelle: Szene mit Figuren (Tweaks: Ansicht, Raster, Tor)', is_interactive: true };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Die Runentore', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -320, text: 'Akt III: Die Runentore', kind: 'title1', maxW: 2900 },
    story: { x: 0, y: -200, w: 620, text: 'Der heilige Hainbaum ist zerrissen: links liegt seine Wurzel, in der Mitte der hohle Stamm, rechts die gefallene Krone. Goldene Adern suchen sich noch. Hinter den Wolken schläft Orogas und atmet im Takt.', fill: 'orange' },
    tore: { x: 660, y: -200, w: 620, text: 'Welches Tor wohin: Zeichen Sonne (grün) links nach Mitte, Zeichen Berg (blau) Mitte nach rechts. Umgestellt (rosa, dreht rückwärts) zeigt das untere Tor die Sonne: die Gruppe kommt wieder in der Mitte heraus.', fill: 'teal' },
    moment: { x: 1320, y: -200, w: 420, text: 'Zum zweiten Hinsehen: Jemand angelt in den Wolken.', fill: 'pink' },
  }, designSystems: [] }, null, 1));
console.log('Szene.dc KB', Math.round(szene.length / 1024), 'T', T.toFixed(1), 'C', C.toFixed(1));
