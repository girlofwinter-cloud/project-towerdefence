// Flaeche in Claude Design: bindet Szene-SVG (Asset) und Turmblatt (Asset) ein, spielt motion.json ab.
import fs from 'fs';
import { D, GOD, cx, cy, WP, HIND } from './gen.mjs';
import { FIG, POS, MOTION as M } from './fig.mjs';
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = JSON.parse(fs.readFileSync(D + 'quelle/assets.json'));
const F = JSON.parse(fs.readFileSync(D + 'quelle/_gegner.json'));
const g = (n, x, y, k = 1, cls = '', delay = 0, style = '') => `<g transform="translate(${x} ${y}) scale(${k})"><g class="${cls}" style="animation-delay:${-delay}s;${style}">${FIG[n]}</g></g>`;
const cls = { flamme: 'fl', funke: 'fu', kerze: 'ke', dampf: 'da', wellenring: 'we', tropfen: 'tr', note: 'no', banner: 'ba', wolke: 'wo', sternbild: 'sb', stern: 'st', staub: 'sa', motte: 'mo', sternschnuppe: 'ss', fuchs: 'li' };
const layer = (keys) => keys.map((k) => POS[k].map(([n, x, y, s, d]) => g(n, x, y, s, cls[k], d)).join('')).join('');
const lines = (d) => d;
const back = layer(['wolke', 'sternbild', 'stern', 'sternschnuppe', 'banner', 'wellenring', 'tropfen', 'flamme', 'funke', 'kerze', 'dampf', 'note', 'motte', 'fuchs', 'staub']);
const kerzeGross = POS.kerze.slice(4).map(([n, x, y, s, d]) => g(n, x, y, +(s * 1.7).toFixed(2), 'ke', d)).join('');
// Gegner auf dem Weg
const pts = WP.map(([c, r]) => [cx(c), cy(r) + 14]); pts[0] = [-340, cy(3) + 14]; pts[pts.length - 1] = [272, cy(7) + 14];
const pathD = 'M' + pts.map((p) => p.join(' ')).join('L');
const len = pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const dur = len / M.gegner.tempoPxProS;
const names = ['hoplit', 'zentaur', 'amazone', 'satyr', 'golem', 'hoplit', 'minotaur', 'harpy', 'medusa', 'talos', 'zyklop', 'hydra', 'heilpriesterin', 'orakel'].filter((n) => F[n]?.svg);
const gegner = names.map((n, i) => { const f = F[n], k = .68, w = Math.round(f.w * k), h = Math.round(f.h * k); return `<div class="lauf" style="animation-delay:${(-(dur - i * M.gegner.abstandS * 1.6)).toFixed(1)}s"><svg style="position:absolute;left:${-w / 2}px;top:${-h}px;overflow:visible" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" aria-hidden="true">${f.svg}</svg></div>`; }).join('');
const TYP = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'], TN = ['Pfeilturm', 'Kanone', 'Frostturm', 'Scharfschütze', 'Blitzturm'];
const turm = (i, x, y) => `<svg style="position:absolute;left:${x - 40}px;top:${y - 68}px;pointer-events:none" width="80" height="100" viewBox="${i * 80} 0 80 100" aria-hidden="true"><image href="${ID.tuerme}" x="0" y="0" width="400" height="100"/></svg>`;
const fx = (n, id, x, y, c, d = 0) => `<svg style="position:absolute;left:${x - 140}px;top:${y - 140}px;pointer-events:none;overflow:visible" width="280" height="280" viewBox="-140 -140 280 280" aria-hidden="true"><g class="${c}">${FIG[n]}</g></svg>`;
const ids = Object.keys(GOD);
let seats = '';
ids.forEach((id, i) => {
  const [c, r] = GOD[id].tile, x = cx(c), y = cy(r);
  seats += `<sc-if value="{{ s${i}.ok }}" hint-placeholder-val="{{ false }}">${fx('ring-' + id, id, x, y, 'puls')}</sc-if>`;
  seats += `<sc-if value="{{ s${i}.frei }}" hint-placeholder-val="{{ true }}">${fx('frei-zeiger', id, x, y - 6, 'zeig')}</sc-if>`;
  TYP.forEach((t, ti) => { seats += `<sc-if value="{{ s${i}.t${ti} }}" hint-placeholder-val="{{ false }}">${turm(ti, x, y)}</sc-if>`; });
  seats += `<sc-if value="{{ s${i}.ok }}" hint-placeholder-val="{{ false }}">${fx('fx-' + id, id, x, y, 'fx-' + id)}</sc-if>`;
  seats += `<sc-if value="{{ s${i}.matt }}" hint-placeholder-val="{{ false }}">${fx('matt', id, x, y, '')}</sc-if>`;
  seats += `<button type="button" onClick="{{ s${i}.tap }}" aria-label="{{ s${i}.label }}" style="position:absolute;left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;background:transparent;border:0;border-radius:10px;cursor:pointer"></button>`;
});
const [ox, oy] = [cx(13), cy(9)];
const css = `
body{margin:0}
.fl,.fu,.ke,.da,.we,.tr,.no,.ba,.wo,.sb,.st,.sa,.mo,.ss,.li,.puls,.zeig,.fx-anemor,.fx-pyrrheus,.fx-chionea,.fx-selandra,.fx-brontar,.fx-orogas,.strahl,.sitzt{transform-box:fill-box;transform-origin:50% 50%}
.fl,.ke{transform-origin:50% 100%}.ba{transform-origin:50% 0}
.fl{animation:fl ${M.flamme.periodeS / 2}s ease-in-out infinite alternate}
@keyframes fl{from{transform:scale(1,1)}to{transform:scale(${M.flamme.skalaX[1]},${M.flamme.skalaY[1]}) skewX(3deg)}}
.ke{animation:ke ${M.kerze.periodeS / 2}s ease-in-out infinite alternate}
@keyframes ke{from{transform:scaleY(${M.kerze.skalaY[0]})}to{transform:scaleY(${M.kerze.skalaY[1]}) skewX(-5deg)}}
.fu{animation:fu ${M.funke.periodeS}s linear infinite;opacity:0}
@keyframes fu{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(${M.funke.driftPx}px,-${M.funke.hubPx}px)}}
.da{animation:da ${M.dampf.periodeS}s linear infinite;opacity:0}
@keyframes da{0%{opacity:0;transform:translate(0,4px) scale(${M.dampf.skala[0]})}30%{opacity:${M.dampf.deckkraft}}100%{opacity:0;transform:translate(6px,-${M.dampf.hubPx}px) scale(${M.dampf.skala[1]})}}
.we{animation:we ${M.wellenring.periodeS}s ease-out infinite}
@keyframes we{0%{transform:scale(${M.wellenring.skala[0]});opacity:1}100%{transform:scale(${M.wellenring.skala[1]});opacity:0}}
.tr{animation:tr ${M.tropfen.periodeS}s ease-in infinite}
@keyframes tr{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(${M.tropfen.fallPx}px);opacity:0}}
.no{animation:no ${M.note.periodeS}s ease-out infinite;opacity:0}
@keyframes no{0%{opacity:0;transform:translate(0,6px)}20%{opacity:1}50%{transform:translate(${M.note.driftPx}px,-${M.note.hubPx / 2}px) rotate(10deg)}100%{opacity:0;transform:translate(0,-${M.note.hubPx}px) rotate(-8deg)}}
.ba{animation:ba ${M.banner.periodeS / 2}s ease-in-out infinite alternate}
@keyframes ba{from{transform:skewX(-${M.banner.skewDeg}deg)}to{transform:skewX(${M.banner.skewDeg}deg) scaleX(.92)}}
.wo{animation:wo ${M.wolke.periodeS}s ease-in-out infinite alternate}
@keyframes wo{from{transform:translateX(-${M.wolke.wegPx / 2}px)}to{transform:translateX(${M.wolke.wegPx / 2}px)}}
.sb{animation:sb ${M.sternbild.periodeS / 2}s ease-in-out infinite alternate}
@keyframes sb{from{opacity:${M.sternbild.deckkraft[0]};transform:translate(0,0)}to{opacity:1;transform:translate(${M.sternbild.wegPx[0]}px,${M.sternbild.wegPx[1]}px)}}
.st{animation:st ${M.stern.periodeS / 2}s ease-in-out infinite alternate}
@keyframes st{from{opacity:${M.stern.deckkraft[0]};transform:scale(.6)}to{opacity:1;transform:scale(1.1) rotate(20deg)}}
.sa{animation:sa ${M.staub.periodeS}s linear infinite;opacity:0}
@keyframes sa{0%{opacity:0;transform:translate(0,0)}30%{opacity:1}100%{opacity:0;transform:translate(8px,-${M.staub.hubPx}px)}}
.mo{animation:mo ${M.motte.periodeS}s linear infinite}
@keyframes mo{0%{transform:translate(${M.motte.radiusPx}px,0)}25%{transform:translate(0,8px) scaleX(.5)}50%{transform:translate(-${M.motte.radiusPx}px,0)}75%{transform:translate(0,-10px) scaleX(.5)}100%{transform:translate(${M.motte.radiusPx}px,0)}}
.ss{animation:ss ${M.sternschnuppe.periodeS}s linear infinite;opacity:0}
@keyframes ss{0%{opacity:0;transform:translate(60px,-20px)}2%{opacity:1}${M.sternschnuppe.sichtbarAnteil * 100}%{opacity:0;transform:translate(${M.sternschnuppe.wegPx[0]}px,${M.sternschnuppe.wegPx[1]}px)}100%{opacity:0}}
.li{animation:li ${M.fuchs.periodeS}s steps(1) infinite;opacity:0}
@keyframes li{0%{opacity:0}${100 - M.fuchs.zuAnteil * 100}%{opacity:1}100%{opacity:0}}
.puls{animation:puls ${M.mechanik.ringPulsS / 2}s ease-in-out infinite alternate}
@keyframes puls{from{opacity:.65;transform:scale(.96)}to{opacity:1;transform:scale(1.08)}}
.zeig{animation:zeig ${M.mechanik.freiZeigerS / 2}s ease-in-out infinite alternate}
@keyframes zeig{from{transform:translateY(0)}to{transform:translateY(-6px)}}
.fx-anemor{animation:fxa ${M.mechanik.fxDrehungS.anemor / 2}s ease-in-out infinite alternate}@keyframes fxa{from{transform:rotate(-10deg) scale(.94)}to{transform:rotate(12deg) scale(1.08)}}
.fx-pyrrheus{animation:fxp ${M.mechanik.fxDrehungS.pyrrheus / 2}s ease-in-out infinite alternate}@keyframes fxp{from{transform:scale(1,.94)}to{transform:scale(1.03,1.08)}}
.fx-chionea{animation:fxc ${M.mechanik.fxDrehungS.chionea / 2}s ease-in-out infinite alternate}@keyframes fxc{from{transform:translateY(-5px)}to{transform:translateY(5px)}}
.fx-selandra{animation:fxs ${M.mechanik.fxDrehungS.selandra / 2}s ease-in-out infinite alternate}@keyframes fxs{from{opacity:.55}to{opacity:1}}
.fx-brontar{animation:fxb ${M.mechanik.fxDrehungS.brontar}s steps(1) infinite}@keyframes fxb{0%{opacity:1}30%{opacity:.15}45%{opacity:1;transform:scaleX(-1)}80%{opacity:.4}}
.fx-orogas{animation:st ${M.mechanik.fxDrehungS.orogas / 2}s ease-in-out infinite alternate}
.strahl{animation:dreh ${M.mechanik.endeStrahlenS}s linear infinite}@keyframes dreh{to{transform:rotate(360deg)}}
.sitzt{animation:sitzt ${M.mechanik.orogasEinblendenS}s ease-out both}@keyframes sitzt{from{opacity:0;transform:translateY(-34px) scale(.9)}to{opacity:1;transform:none}}
.lauf{position:absolute;left:0;top:0;offset-path:path('${pathD}');offset-rotate:0deg;offset-anchor:0 0;animation:lauf ${dur.toFixed(1)}s linear infinite}
@keyframes lauf{from{offset-distance:0%}to{offset-distance:100%}}
button:focus-visible{outline:3px solid #fff0b0}
.wahl{min-width:44px;height:40px;padding:0 10px;border:2.5px solid #2b1a10;border-radius:10px;background:#f3dcc0;color:#2b1a10;font:700 13px system-ui,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.fu,.da,.no,.sa,.ss,.li,.lauf{display:none}}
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
const full = 'position:absolute;left:0;top:0;width:1580px;height:680px';
const W = 'position:absolute;left:340px;top:10px';
const szene = `${head('Der sechste Stuhl Szene', css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#26346e">
<img src="${ID.scene}" alt="Festsaal der Götter unter Sternen: gedeckte Riesentafel mit sechs Stühlen, Kerzenberg, Nektarbrunnen, Goldapfelbaum, umgekippter Weinkrug und spielende Instrumente" style="${full}">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${back}<sc-if value="{{ ende }}" hint-placeholder-val="{{ false }}">${kerzeGross}<g transform="translate(1150 40) scale(1.6)"><g class="puls">${FIG['sternbild-5']}</g></g></sc-if></svg>
<div style="${W};width:900px;height:660px">
<sc-if value="{{ ende }}" hint-placeholder-val="{{ false }}">${fx('strahlen', 'orogas', ox, oy, 'strahl')}${fx('ring-orogas', 'orogas', ox, oy, 'puls')}</sc-if>
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><div style="position:absolute;left:0;top:0">${gegner}</div></sc-if>
${seats}
<sc-if value="{{ ende }}" hint-placeholder-val="{{ false }}">${fx('orogas', 'orogas', ox, oy, 'sitzt')}${fx('fx-orogas', 'orogas', ox, oy - 70, 'fx-orogas')}</sc-if>
</div>
<sc-if value="{{ showLeiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:340px;top:624px;width:900px;display:flex;gap:8px;justify-content:center;align-items:center">
<sc-for list="{{ wahl }}" as="w" hint-placeholder-count="6"><button type="button" class="wahl" onClick="{{ w.pick }}" aria-pressed="{{ w.an }}" style="{{ w.style }}">{{ w.label }}</button></sc-for>
<button type="button" class="wahl" onClick="{{ toggleEnde }}" style="margin-left:18px;background:#f2c14e">{{ endeText }}</button>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"leiste":{"editor":"boolean","default":true},"start":{"editor":"enum","options":["Spiel","Alle passend","Ende"],"default":"Spiel"},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const start = props.start ?? 'Spiel';
    const sitz = start === 'Spiel' ? [0, 3, null, 3, null, null] : [0, 1, 2, 3, 4, 1];
    this.state = { sitz: sitz, hand: 1, ende: start === 'Ende' };
  }
  renderVals() {
    const NAMEN = ${JSON.stringify(TN)}, GOTT = ${JSON.stringify(ids.map((i) => GOD[i].name))};
    const st = this.state, out = {};
    for (let i = 0; i < 6; i++) {
      const t = (i === 5 && st.ende) ? null : st.sitz[i];
      const o = { frei: t === null && !(i === 5 && st.ende), ok: t !== null && (i === 5 || t === i), matt: t !== null && i !== 5 && t !== i };
      for (let k = 0; k < 5; k++) o['t' + k] = t === k;
      o.label = 'Stuhl ' + (i === 5 ? 'sechs, leer' : GOTT[i]) + ': ' + (t === null ? 'frei' : NAMEN[t]);
      o.tap = () => { const s = this.state.sitz.slice(); s[i] = s[i] === this.state.hand ? null : this.state.hand; if (this.state.hand < 0) s[i] = null; this.setState({ sitz: s, ende: false }); };
      out['s' + i] = o;
    }
    out.wahl = NAMEN.concat(['Abräumen']).map((label, k) => { const id = k === 5 ? -1 : k; return { label: label, an: st.hand === id ? 'true' : 'false', style: st.hand === id ? 'background:#fff0b0;box-shadow:0 0 0 3px #ffd23f' : '', pick: () => this.setState({ hand: id }) }; });
    out.ende = st.ende;
    out.endeText = st.ende ? 'Zurück zur Schlacht' : 'Ende zeigen';
    out.toggleEnde = () => this.setState({ ende: !this.state.ende });
    out.showGegner = !st.ende && this.props.gegner !== false && this.props.gegner !== 'false';
    out.showLeiste = this.props.leiste !== false && this.props.leiste !== 'false';
    return out;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Szene.dc.html', szene);
const boards = {};
const view = (name, title, Wd, H, x, y, start, gegner, inter = true) => {
  const k = H / 660, x0 = 450 - Wd / k / 2;
  fs.writeFileSync(OUT + name, `${head(title, 'body{margin:0}')}
<div style="position:relative;width:${Wd}px;height:${H}px;overflow:hidden;background:#26346e">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<dc-import name="Szene" start="${start}" gegner="{{ gegner }}" leiste="{{ ja }}" hint-size="1580px,680px"></dc-import>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${Wd},"height":${H}}}'>
class Component extends DCLogic {
  renderVals() { return { gegner: ${gegner}, ja: true }; }
}
</script>
</body>
</html>
`);
  boards[name] = { x, y, w: Wd, h: H, title, is_interactive: inter };
};
view('Main.dc.html', 'Spielbild 1280x800: Stühle antippen', 1280, 800, 0, 0, 'Spiel', true);
view('Alle.dc.html', 'Alle Götter am Tisch (alle passend)', 1280, 800, 1360, 0, 'Alle passend', true);
view('Ende.dc.html', 'Das Ende: Orogas setzt sich', 1280, 800, 2720, 0, 'Ende', false);
view('A1920.dc.html', 'Desktop 1920x1080', 1920, 1080, 0, 920, 'Spiel', true);
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 2000, 920, 'Spiel', true);
view('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 0, 2220, 'Spiel', true);
boards['Szene.dc.html'] = { x: 2000, y: 1430, w: 1580, h: 680, title: 'Quelle: Szene mit ganzem Rand', is_interactive: true };
const canvas = { v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Der sechste Stuhl', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -320, text: 'Akt III: Der sechste Stuhl (Götterberg)', kind: 'title1', maxW: 2640 },
    story: { x: 4080, y: 0, w: 560, text: 'Seit tausend Jahren decken die Götter für sechs. Für jedes Jahr ohne Gast haben sie eine Kerze angezündet: daraus ist der Kerzenberg geworden. Die Instrumente spielen von allein, der Weinkrug ist längst umgekippt, und ein Fuchs stiehlt unter der Tischdecke Trauben.', fill: 'orange' },
    bedienen: { x: 4080, y: 300, w: 560, text: 'Unten einen Turm wählen, dann einen Stuhl antippen. Passender Turm: der Stuhl leuchtet mit dem Effekt seines Gottes. Falscher Turm: matt, mit Kreuz. Der sechste, staubige Stuhl nimmt jeden Turm. "Ende zeigen": der Turm geht, Orogas setzt sich, alle Kerzen lodern.', fill: 'teal' },
  },
  designSystems: [] };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify(canvas, null, 1));
console.log('Szene.dc', szene.length);
