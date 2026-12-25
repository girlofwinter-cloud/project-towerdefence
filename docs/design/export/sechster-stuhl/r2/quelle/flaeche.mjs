import fs from 'fs';
import { F, POS, MOTION as M, write } from './fig.mjs';
import { SEATS } from './geo.mjs';
import { centerline } from './weg.mjs';
write();
const D = new URL('../', import.meta.url).pathname, OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const ID = { scene: '/_blob/482ab319996d3f05e69d89c34cbf3783', tuerme: '/_blob/a9cc63f78e41f8c0f0b496e616c86902' };
const FOES = JSON.parse(fs.readFileSync(D + 'quelle/_gegner.json'));
const abs = 'position:absolute;pointer-events:none;overflow:visible';
// Ebene im Rahmen 1580x680 (Ursprung -340,-10)
const lage = (body) => `<svg style="${abs};left:0;top:0" width="1580" height="680" viewBox="-340 -10 1580 680" aria-hidden="true">${body}</svg>`;
const g = (n, x, y, k = 1, cls = '', delay = 0) => `<g transform="translate(${x} ${y}) scale(${k})">${cls ? `<g class="${cls}" style="animation-delay:${-delay}s">${F[n]}</g>` : F[n]}</g>`;
const cls = { nebel: 'ne', wolke: 'wo', stern: 'st', dampf: 'da', flamme: 'fl', funke: 'fu', sternschnuppe: 'ss' };
const deko = Object.entries(cls).map(([k, c]) => POS[k].map(([x, y, s, d]) => g(k, x, y, s, c, d)).join('')).join('');
const B = M.sternenbahn, ell = `M${B.cx + B.rx} ${B.cy}A${B.rx} ${B.ry} 0 1 1 ${B.cx - B.rx} ${B.cy}A${B.rx} ${B.ry} 0 1 1 ${B.cx + B.rx} ${B.cy}`;
let bahn = ''; for (let i = 0; i < B.anzahl; i++) { const t = i / B.anzahl; bahn += `<g class="orbit" style="offset-path:path('${ell}');animation-delay:${(-t * B.umlaufS).toFixed(2)}s"><g transform="scale(${(0.45 + 0.6 * Math.abs(Math.sin(i * 2.1))).toFixed(2)})"><g class="st" style="animation-delay:${(-i * 0.31).toFixed(2)}s">${F.glitzer}</g></g></g>`; }
const P = centerline().map(([x, y]) => [x, y + 14]);
const pathD = 'M' + P.filter((_, i) => i % 3 === 0 || i === P.length - 1).map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join('L');
const len = P.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0), dur = len / M.gegner.tempoPxProS;
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'harpy', 'medusa', 'talos', 'zyklop', 'orakel', 'hydra', 'heilpriesterin'].filter((n) => FOES[n]);
const gegner = names.map((n, i) => { const f = FOES[n], k = 0.68, w = Math.round(f.w * k), h = Math.round(f.h * k); return `<div class="lauf" style="animation-delay:${(-(dur - 3 - i * M.gegner.abstandS * 1.7)).toFixed(1)}s"><svg style="${abs};left:${-w / 2}px;top:${-h}px" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" aria-hidden="true">${f.svg}</svg></div>`; }).join('');
const TYP = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'], TN = ['Pfeilturm', 'Kanone', 'Frostturm', 'Scharfschütze', 'Blitzturm'];
const GN = ['Anemor', 'Pyrrheus', 'Chionea', 'Selandra', 'Brontar', 'leer'];
const turm = (i, x, y) => `<svg style="position:absolute;pointer-events:none;overflow:hidden;left:${x - 40}px;top:${y - 68}px" width="80" height="100" viewBox="${i * 80} 0 80 100" aria-hidden="true"><image href="${ID.tuerme}" x="0" y="0" width="400" height="100"/></svg>`;
const um = (n, x, y, c = '', d = 0) => `<svg style="${abs};left:${x - 140}px;top:${y - 200}px" width="280" height="280" viewBox="-140 -200 280 280" aria-hidden="true">${c ? `<g class="${c}" style="animation-delay:${-d}s">${F[n]}</g>` : F[n]}</svg>`;
const flaecheBahn = (n) => `<svg style="${abs};left:0;top:0" width="900" height="660" viewBox="0 0 900 660" aria-hidden="true"><g class="bp">${F[n]}</g></svg>`;
let unten = '', oben = '', tasten = '';
SEATS.forEach(([id, c, r], i) => {
  const x = 70 + c * 40, y = 70 + r * 40, zy = y - (y < 300 ? 60 : 14);
  unten += `<sc-if value="{{ s${i}.ok }}" hint-placeholder-val="{{ false }}">${um('ring-' + id, x, y + 4, 'puls')}${i < 5 ? flaecheBahn('bahn-' + id) : ''}</sc-if>`;
  oben += `<sc-if value="{{ s${i}.frei }}" hint-placeholder-val="{{ true }}">${um('frei-zeiger', x, zy, 'zeig')}</sc-if>`;
  TYP.forEach((t, ti) => { oben += `<sc-if value="{{ s${i}.t${ti} }}" hint-placeholder-val="{{ false }}">${turm(ti, x, y)}</sc-if>`; });
  oben += `<sc-if value="{{ s${i}.ok }}" hint-placeholder-val="{{ false }}">${um('fx-' + id, x, y, 'fx-' + id)}</sc-if><sc-if value="{{ s${i}.matt }}" hint-placeholder-val="{{ false }}">${um('matt', x, y)}</sc-if>`;
  tasten += `<button type="button" onClick="{{ s${i}.tap }}" aria-label="{{ s${i}.label }}" style="position:absolute;left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;background:transparent;border:0;border-radius:10px;cursor:pointer"></button>`;
});
const css = `body{margin:0}
.fl,.fu,.st,.da,.ne,.wo,.ss,.puls,.zeig,.fx-anemor,.fx-pyrrheus,.fx-chionea,.fx-selandra,.fx-brontar,.fx-orogas,.sitzt,.bp,.glanz{transform-box:fill-box;transform-origin:50% 50%}
.fl{transform-origin:50% 100%;animation:fl ${M.flamme.periodeS / 2}s ease-in-out infinite alternate}@keyframes fl{to{transform:scale(${M.flamme.skalaX[1]},${M.flamme.skalaY[1]}) skewX(4deg)}}
.fu{animation:fu ${M.funke.periodeS}s linear infinite;opacity:0}@keyframes fu{0%{opacity:0;transform:translate(0,0)}15%{opacity:1}100%{opacity:0;transform:translate(${M.funke.driftPx}px,-${M.funke.hubPx}px)}}
.st{animation:st ${M.stern.periodeS / 2}s ease-in-out infinite alternate}@keyframes st{from{opacity:${M.stern.deckkraft[0]};transform:scale(${M.stern.skala[0]})}to{opacity:1;transform:scale(${M.stern.skala[1]}) rotate(18deg)}}
.da{animation:da ${M.dampf.periodeS}s linear infinite;opacity:0}@keyframes da{0%{opacity:0;transform:translate(0,4px)}30%{opacity:${M.dampf.deckkraft}}100%{opacity:0;transform:translate(5px,-${M.dampf.hubPx}px) scale(1.3)}}
.ne{animation:ne ${M.nebel.periodeS / 2}s ease-in-out infinite alternate}@keyframes ne{from{transform:translateX(-${M.nebel.hubPx}px);opacity:${M.nebel.deckkraft[0]}}to{transform:translateX(${M.nebel.hubPx}px);opacity:1}}
.wo{animation:wo ${M.wolke.periodeS / 2}s ease-in-out infinite alternate}@keyframes wo{from{transform:translateX(-${M.wolke.hubPx}px)}to{transform:translateX(${M.wolke.hubPx}px)}}
.ss{animation:ss ${M.sternschnuppe.periodeS}s linear infinite;opacity:0}@keyframes ss{0%{opacity:0;transform:translate(0,0)}1%{opacity:1}${M.sternschnuppe.dauerAnteil * 100}%{opacity:0;transform:translate(${M.sternschnuppe.wegPx[0]}px,${M.sternschnuppe.wegPx[1]}px)}100%{opacity:0}}
.orbit{offset-rotate:0deg;animation:orbit ${B.umlaufS}s linear infinite}@keyframes orbit{from{offset-distance:0%}to{offset-distance:100%}}
.puls{animation:puls ${M.stuhl.ringPulsS / 2}s ease-in-out infinite alternate}@keyframes puls{from{opacity:.65;transform:scale(.95)}to{opacity:1;transform:scale(1.07)}}
.bp{animation:bp ${M.stuhl.bahnPulsS / 2}s ease-in-out infinite alternate}@keyframes bp{from{opacity:.55}to{opacity:1}}
.zeig{animation:zeig ${M.stuhl.zeigerS / 2}s ease-in-out infinite alternate}@keyframes zeig{to{transform:translateY(-${M.stuhl.zeigerHubPx}px)}}
.fx-anemor{animation:fxa ${M.stuhl.wirkungS / 2}s ease-in-out infinite alternate}@keyframes fxa{from{transform:rotate(-7deg) scale(.95)}to{transform:rotate(9deg) scale(1.07)}}
.fx-pyrrheus,.fx-brontar{animation:fxp ${M.stuhl.wirkungS / 3}s ease-in-out infinite alternate}@keyframes fxp{from{transform:translateY(2px);opacity:.75}to{transform:translateY(-4px);opacity:1}}
.fx-chionea{animation:fxc ${M.stuhl.wirkungS}s ease-in-out infinite alternate}@keyframes fxc{from{transform:translateY(-4px)}to{transform:translateY(5px)}}
.fx-selandra,.fx-orogas{animation:fxs ${M.stuhl.wirkungS}s ease-in-out infinite alternate}@keyframes fxs{from{opacity:.55}to{opacity:1}}
.sitzt{animation:sitzt ${M.finale.orogasEinblendenS}s ease-out both}@keyframes sitzt{from{opacity:0;transform:translateY(-40px)}to{opacity:1;transform:none}}
.glanz{animation:gl ${M.finale.glanzEinblendenS}s ease-out both}@keyframes gl{from{opacity:0}}
.lauf{position:absolute;left:0;top:0;offset-path:path('${pathD}');offset-rotate:0deg;offset-anchor:0 0;animation:lauf ${dur.toFixed(1)}s linear infinite}@keyframes lauf{from{offset-distance:0%}to{offset-distance:100%}}
button:focus-visible{outline:3px solid #fff0b0}
.wahl{min-width:44px;height:40px;padding:0 10px;border:2.5px solid #2b1a10;border-radius:10px;background:#f3dcc0;color:#2b1a10;font:700 13px system-ui,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.fu,.da,.ss,.lauf{display:none}}`;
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
const W = 'position:absolute;left:340px;top:10px;width:900px;height:660px';
const szene = `${head('Der sechste Stuhl: Szene', css)}
<div style="position:relative;width:1580px;height:680px;overflow:hidden;background:#4e5184">
<img src="${ID.scene}" alt="Festabend auf dem Götterberg: die Riesentafel mit fünf Götterstühlen und dem leeren sechsten auf einem Sternenspiegel vor dem Tempel, Feuerschalen und Wolken ringsum" style="position:absolute;left:0;top:0;width:1580px;height:680px">
${lage(bahn + deko)}
<div style="${W}">
<sc-if value="{{ ende }}" hint-placeholder-val="{{ false }}">${um('glanz', 522, 300, 'glanz')}<svg style="${abs};left:0;top:0" width="900" height="660" viewBox="0 0 900 660" aria-hidden="true"><g class="sitzt"><g transform="translate(522 160) scale(${M.finale.orogasSkala})">${F.orogas}</g></g>${F['tafel-vorn']}</svg></sc-if>
${unten}
<sc-if value="{{ sternbild }}" hint-placeholder-val="{{ false }}">${um('sternbild', 450, 250, 'bp')}</sc-if>
<sc-if value="{{ showGegner }}" hint-placeholder-val="{{ true }}"><div style="position:absolute;left:0;top:0">${gegner}</div></sc-if>
${oben}
${tasten}
</div>
<sc-if value="{{ showLeiste }}" hint-placeholder-val="{{ true }}">
<div style="position:absolute;left:340px;top:622px;width:900px;display:flex;gap:8px;justify-content:center;align-items:center">
<sc-for list="{{ wahl }}" as="w" hint-placeholder-count="6"><button type="button" class="wahl" onClick="{{ w.pick }}" aria-pressed="{{ w.an }}" style="{{ w.style }}">{{ w.label }}</button></sc-for>
<button type="button" class="wahl" onClick="{{ alle }}" style="margin-left:16px;background:#bfeaff">Alle passend</button>
<button type="button" class="wahl" onClick="{{ toggleEnde }}" style="background:#f2c14e">{{ endeText }}</button>
</div>
</sc-if>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"gegner":{"editor":"boolean","default":true},"leiste":{"editor":"boolean","default":true},"start":{"editor":"enum","options":["Spiel","Alle passend","Ende"],"default":"Spiel"},"$preview":{"width":1580,"height":680}}'>
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const start = props.start ?? 'Spiel';
    this.state = { sitz: start === 'Spiel' ? [0, 3, null, null, null, null] : [0, 1, 2, 3, 4, start === 'Ende' ? null : 3], hand: 0, ende: start === 'Ende' };
  }
  renderVals() {
    const NAMEN = ${JSON.stringify(TN)}, GOTT = ${JSON.stringify(GN)};
    const st = this.state, out = {};
    let voll = 0;
    for (let i = 0; i < 6; i++) {
      const t = (i === 5 && st.ende) ? null : st.sitz[i];
      const ok = t !== null && (i === 5 || t === i);
      if (ok && i < 5) voll++;
      const o = { frei: t === null && !st.ende, ok: ok, matt: t !== null && i !== 5 && t !== i };
      for (let k = 0; k < 5; k++) o['t' + k] = t === k;
      o.label = 'Stuhl ' + (i === 5 ? 'sechs, leer' : GOTT[i]) + ': ' + (t === null ? 'frei' : NAMEN[t]);
      o.tap = () => { const s = this.state.sitz.slice(); s[i] = (this.state.hand < 0 || s[i] === this.state.hand) ? null : this.state.hand; this.setState({ sitz: s, ende: false }); };
      out['s' + i] = o;
    }
    out.sternbild = voll === 5 && !st.ende;
    out.wahl = NAMEN.concat(['Abräumen']).map((label, k) => { const id = k === 5 ? -1 : k; return { label: label, an: st.hand === id ? 'true' : 'false', style: st.hand === id ? 'background:#fff0b0;box-shadow:0 0 0 3px #ffd23f' : '', pick: () => this.setState({ hand: id }) }; });
    out.ende = st.ende;
    out.endeText = st.ende ? 'Zurück zur Schlacht' : 'Sieg zeigen';
    out.alle = () => this.setState({ sitz: [0, 1, 2, 3, 4, 3], ende: false });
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
const view = (name, title, Wd, H, x, y, start) => {
  const k = H / 660, x0 = 450 - Wd / k / 2;
  fs.writeFileSync(OUT + name, `${head(title, 'body{margin:0}')}
<div style="position:relative;width:${Wd}px;height:${H}px;overflow:hidden;background:#4e5184">
<div style="position:absolute;left:${(-(x0 + 340) * k).toFixed(2)}px;top:${(-10 * k).toFixed(2)}px;width:1580px;height:680px;transform-origin:0 0;transform:scale(${k.toFixed(5)})">
<dc-import name="Szene" start="${start}" hint-size="1580px,680px"></dc-import>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${Wd},"height":${H}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`);
  boards[name] = { x, y, w: Wd, h: H, title, is_interactive: true };
};
view('Main.dc.html', 'Spielbild 1280x800: Stühle antippen', 1280, 800, 0, 0, 'Spiel');
view('Alle.dc.html', 'Alle Götter am Tisch', 1280, 800, 1360, 0, 'Alle passend');
view('Ende.dc.html', 'Sieg: Orogas setzt sich', 1280, 800, 2720, 0, 'Ende');
view('Handy844.dc.html', 'Handy quer 844x390', 844, 390, 0, 920, 'Spiel');
view('A2560.dc.html', 'Desktop 2560x1440 (Außenrand)', 2560, 1440, 0, 1430, 'Spiel');
boards['Szene.dc.html'] = { x: 2680, y: 1430, w: 1580, h: 680, title: 'Quelle: Szene mit ganzem Rand', is_interactive: true };
const canvas = { v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Der sechste Stuhl (Runde 2)', launch: { view: 'canvas' }, pages: [], boards, order: Object.keys(boards),
  notes: {
    titel: { x: 0, y: -300, text: 'Der sechste Stuhl: Festabend auf dem Götterberg', kind: 'title1', maxW: 2640 },
    bedienen: { x: 4080, y: 0, w: 520, text: 'Unten Turm wählen, dann einen Stuhl antippen. Passender Turm: Bodenring, Wirkung des Gottes, Lichtbahn zum sechsten Stuhl. Falscher Turm: matt mit Kreuz. Alle fünf passend: das Stuhl-Sternbild erscheint. "Sieg zeigen": Euer Turm geht, Orogas setzt sich.', fill: 'teal' },
    hinweis: { x: 4080, y: 330, w: 520, text: 'Lichtbahnen und Sternbild sind nur Optik, keine neue Spielregel. Wie stark der passende Turm wird, ist noch offen.', fill: 'orange' },
  },
  designSystems: [] };
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify(canvas, null, 1));
console.log('Szene.dc', szene.length);
