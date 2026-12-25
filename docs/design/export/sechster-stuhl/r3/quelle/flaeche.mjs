// Fläche je Karte: eingebundene Szene-SVG, Spiel-Zusätze als Bild, Akteure per pose(a,t) als CSS.
import fs from 'fs';
import { F } from './volk.mjs';
import { pose } from './akteure.mjs';
const D = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
const M = [
  ['pruefung-der-fuenf-r5', 'pruefung-der-fuenf', 'Prüfung der Fünf: Wolkenhirten', ['4d4af32696b5ef0c362df110085fa00e', '1a410a4c29b3fd440ad3a716f00199ba', '4be1edb02bedd33c479fbb0a737188e1'], '#7abce9', 'Götterberg am hellen Tag: die fünf Götter, rundherum Zelte, Gebetsfahnen, Pilger und Bergziegen der Wolkenhirten'],
  ['sechster-stuhl-r3', 'sechster-stuhl', 'Der sechste Stuhl: Wolkenhirten', ['1cdbe9e0bf32853125665514c2fa81ff', '8ed7a789613b23973611ac5ddd1bc20a', 'c9d963c53169720e54927c7585463321'], '#4e5184', 'Festabend am Götterberg: die Wolkenhirten decken die Göttertafel, tanzen im Olivenhain, Laternenketten am Rand'],
  ['orogas-klopft-r4', 'orogas-klopft', 'Orogas klopft: Wolkenhirten', ['ce075c6269565ff77200166f3b74c73f', '96928213da914865585be1599b786a73', '4ec62b6768a71dd0fb5f395768d9f33b'], '#b7a0cf', 'Abend vor dem Lichttor: die Wolkenhirten halten Wache, ihr Reiselager und ihre Ziegen'],
];
const laenge = (p) => p.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0), 0);
const RATE = { atmen: 2, huepfen: 7, wiegen: 3, wehen: 4, nicken: 3, steigen: 3, flackern: 10, gehen: .7, schwarm: 8 };
for (const [out, name, titel, [s, u, k], bg, alt] of M) {
  const A = JSON.parse(fs.readFileSync(D + out + '/' + name + '-positions.json')).leben;
  const knock = out.startsWith('orogas');
  let css = '', boden = '', luft = '';
  A.forEach((a, i) => {
    if (a.art === 'klopf') { luft += `<sc-if value="{{ schreck }}" hint-placeholder-val="{{ false }}"><g transform="translate(${a.x} ${a.y})"><use href="#v-${a.fig}"/></g></sc-if>`; return; }
    const T = a.pts ? laenge(a.pts) / a.v * (a.pendel ? 2 : 1) : (a.p || 4);
    const n = Math.max(6, Math.min(160, Math.ceil(T * (RATE[a.art] || 3))));
    let kf = '';
    for (let j = 0; j <= n; j++) { const q = pose(a, j === n ? T - 1e-4 : (T * j) / n); kf += `${+(100 * j / n).toFixed(1)}%{transform:translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) rotate(${q.rot.toFixed(0)}deg) scale(${(q.s * q.sx).toFixed(2)},${(q.s * q.sy).toFixed(2)});opacity:${+q.al.toFixed(2)}}`; }
    css += `@keyframes a${i}{${kf}}.a${i}{animation:a${i} ${T.toFixed(2)}s linear infinite}`;
    const q = pose(a, 0);
    const use = a.schreck ? `<sc-if value="{{ ruhig }}" hint-placeholder-val="{{ true }}"><use href="#v-${a.fig}"/></sc-if><sc-if value="{{ schreck }}" hint-placeholder-val="{{ false }}"><g class="hops"><use href="#v-${a.schreck}"/></g></sc-if>` : `<use href="#v-${a.fig}"/>`;
    let g = `<g class="a${i}" transform="translate(${q.x.toFixed(1)} ${q.y.toFixed(1)}) scale(${q.s})">${use}</g>`;
    if (a.hide) g = `<g style="{{ weg }}">${g}</g>`;
    if (a.luft) luft += g; else boden += g;
  });
  const defs = '<defs>' + [...new Set(A.flatMap((a) => [a.fig, a.schreck].filter(Boolean)))].map((n) => `<g id="v-${n}">${F[n]}</g>`).join('') + '</defs>';
  const btn = 'min-width:120px;height:48px;padding:0 16px;border:3px solid #2b1a10;border-radius:10px;font:700 16px system-ui,sans-serif;color:#2b1a10;cursor:pointer';
  const img = 'position:absolute;left:0;top:0;width:1580px;height:680px';
  const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${titel}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>body{margin:0;background:#2b1a10}g{transform-box:view-box}${css}.hops{animation:hops .45s ease-out 2}@keyframes hops{50%{transform:translateY(-6px)}}@media (prefers-reduced-motion:reduce){g{animation:none!important}}</style>
</helmet>
<div style="width:1280px;height:880px;position:relative;overflow:hidden;background:#f6e8cd">
<div style="position:absolute;left:0;top:0;width:1280px;height:800px;overflow:hidden;background:${bg}">
<div style="position:absolute;left:-309.1px;top:-12.1px;width:1580px;height:680px;transform-origin:0 0;transform:scale(1.21212)">
<img src="/_blob/${s}" alt="${alt}" style="${img}">
<img src="/_blob/${u}" alt="" style="${img}">
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${defs}${boden}</svg>
<sc-if value="{{ welle }}" hint-placeholder-val="{{ false }}"><img src="/_blob/${k}" alt="Tuerme und Gegner einer laufenden Welle" style="${img}"></sc-if>
<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0" aria-hidden="true">${luft}</svg>
</div>
</div>
<div style="position:absolute;left:0;top:800px;width:1280px;height:80px;display:flex;align-items:center;gap:12px;padding:0 16px;box-sizing:border-box;background:#f6e8cd;border-top:4px solid #2b1a10">
<button type="button" onClick="{{ toggle }}" style="${btn};background:#ffd23f">{{ knopf }}</button>
${knock ? `<button type="button" onClick="{{ klopfen }}" style="${btn};background:#a9f0e4">Klopfen</button>\n` : ''}<div style="font:600 15px system-ui,sans-serif;color:#2b1a10">{{ hinweis }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":880}}'>
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { welle: false, schreck: false }; this.timer = null; }
  componentWillUnmount() { clearTimeout(this.timer); }
  klopfe() { clearTimeout(this.timer); this.setState({ schreck: true }); this.timer = setTimeout(() => this.setState({ schreck: false }), 1100); }
  renderVals() {
    const w = this.state.welle;
    return {
      welle: w, schreck: this.state.schreck, ruhig: !this.state.schreck,
      weg: w ? 'opacity:0;transition:opacity .8s' : 'opacity:1;transition:opacity 1.2s',
      knopf: w ? 'Welle beenden' : 'Welle starten',
      hinweis: w ? '${knock ? 'Welle läuft: Die Wache bleibt, die Familien ziehen sich zurück.' : 'Welle läuft: Die Wolkenhirten ziehen sich zurück, Zelte, Fahnen und Ziegen bleiben.'}' : '${knock ? 'Ruhe vor der Welle. Klopfen lässt die Wache erschrecken.' : 'Zwischen den Wellen: Das Volk ist da.'}',
      toggle: () => this.setState({ welle: !w }), klopfen: () => this.klopfe(),
    };
  }
}
</script>
</body>
</html>
`;
  const dir = D + out + '/flaeche/project/'; fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(dir + 'Main.dc.html', html);
  fs.writeFileSync(dir + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: '2026-12-25T13:30:00Z' }, title: titel, launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 880, title: titel, is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
  fs.copyFileSync(D + 'wolkenhirten/flaeche.mjs', D + out + '/quelle/flaeche.mjs');
  console.log(out, Math.round(html.length / 1024), 'KB');
}
