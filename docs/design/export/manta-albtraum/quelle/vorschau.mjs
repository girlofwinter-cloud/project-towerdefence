// Hintergründe für die Claude-Design-Fläche (dieselbe SVG, Ausschnitt 1280x800, ohne Standbild-Ebene nacht-fx;
// Design-Assets verlieren SMIL, die Bewegung liegt deshalb als CSS in der Fläche) und die Fläche selbst.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { scheinwerferEbene, KEGEL } from './nacht.mjs';
const OUT = new URL('../', import.meta.url).pathname;
const DIR = OUT + '../canvas/project/';
mkdirSync(DIR, { recursive: true });
const M = JSON.parse(readFileSync(OUT + 'manta-albtraum-motion.json', 'utf8'));
const K = 40 / 57, FM = 50, W = 798 * 1.6, X0 = 570 - W / 2, S = 800 / 798;
const crop = (src, dst) => writeFileSync(OUT + '../' + dst, readFileSync(OUT + src, 'utf8')
  .replace(/^<svg([^>]*?) width="[^"]*" height="[^"]*" viewBox="[^"]*"/, `<svg$1 width="1280" height="800" viewBox="${FM + X0 * K} ${FM} ${W * K} ${798 * K}"`));
crop('../ebene-grund.svg', 'bg-albtraum.svg'); crop('../ebene-hell.svg', 'bg-hell.svg'); crop('../ebene-licht.svg', 'bg-licht.svg'); crop('manta-normal-neu.svg', 'bg-normal.svg');
// Schatten und Kegel als Inline-SVG: die beweglichen Gruppen schwenken per CSS um ihre Lampe
function kegelInline(url) {
  const hell = { defs: '', koerper: `<image href="${url.hell}" x="${X0.toFixed(2)}" y="0" width="${W.toFixed(2)}" height="798"/>` };
  const svg = scheinwerferEbene({ pre: 'kb', hell, dreh: (k) => `class="kg-${k.id}"`, strecke: M.strecke });
  return `<svg width="1280" height="800" viewBox="${X0.toFixed(2)} 0 ${W.toFixed(2)} 798" style="position:absolute;left:0;top:0">${svg}</svg>`;
}
const kegelCss = KEGEL.filter((k) => k.sweep).map((k) => `.kg-${k.id}{transform-origin:${k.src[0]}px ${k.src[1]}px;animation:sw-${k.id} ${k.dur / 2}s ease-in-out infinite alternate}
@keyframes sw-${k.id}{from{transform:rotate(-${k.sweep}deg)}to{transform:rotate(${k.sweep}deg)}}`).join('\n');
export function flaeche(url) {
  const pos = (x, y, r) => `left:${((x - X0) * S - r * S).toFixed(1)}px;top:${(y * S - r * S).toFixed(1)}px;width:${(2 * r * S).toFixed(1)}px;height:${(2 * r * S).toFixed(1)}px`;
  const fx = [
    ...M.funkel.map(([x, y, ph]) => `<img alt="" src="${url.funkel}" class="fk" style="${pos(x, y, 16)};animation-delay:-${ph}s">`),
    ...M.blitze.map(([x, y, ph]) => `<img alt="" src="${url.blitz}" class="bl" style="${pos(x, y, 16 * 0.85)};animation-delay:-${ph}s">`),
    ...M.feuerwerk.map(([x, y, name, ph, k]) => `<img alt="" src="${url[name]}" class="fw" style="${pos(x, y, 64 * k)};animation-delay:-${ph}s">`),
  ].join('\n');
  const n = M.NB_MOTION;
  const views = [['nacht', 'Albtraum', url.nacht], ['tag', 'Referenz Normal (neu)', url.tag], ['probeN', 'Turm-Probe Nacht', url.probeN], ['probeT', 'Turm-Probe Tag', url.probeT]];
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Manta Bay Albtraum</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>
body{margin:0}
.fx img{position:absolute;pointer-events:none}
.fk{animation:fk ${n.funkel.dur}s linear infinite}
.bl{opacity:0;animation:bl ${n.blitz.dur}s linear infinite}
.fw{opacity:.8;animation:fw ${n.firework.dur}s ease-out infinite}
@keyframes fk{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes bl{0%{opacity:0}1.2%{opacity:1}3.5%,100%{opacity:0}}
@keyframes fw{0%{transform:scale(.15);opacity:0}12%{transform:scale(.8);opacity:1}45%{transform:scale(1);opacity:.85}70%,100%{transform:scale(1.08);opacity:0}}
${kegelCss}
@media (prefers-reduced-motion: reduce){.fx img,[class^=kg-]{animation:none}}
</style>
</helmet>
<div style="width:1280px;height:856px;position:relative;overflow:hidden;background:#0a1226;font-family:Arial,sans-serif">
<div style="display:flex;gap:10px;height:56px;align-items:center;padding:0 14px">
${views.map(([id, label]) => `<button onClick="{{ ${id}.pick }}" style="{{ ${id}.style }}">${label}</button>`).join('\n')}
</div>
<div style="position:absolute;left:0;top:56px;width:1280px;height:800px;overflow:hidden">
${views.map(([id, label, src]) => `<sc-if value="{{ ${id}.on }}" hint-placeholder-val="{{ ${id === 'nacht'} }}"><img src="${src}" alt="${label}" style="position:absolute;left:0;top:0;width:1280px;height:800px"></sc-if>`).join('\n')}
<sc-if value="{{ nacht.on }}" hint-placeholder-val="{{ true }}"><div class="fx" aria-hidden="true">
${kegelInline(url)}
<img alt="" src="${url.licht}" style="left:0;top:0;width:1280px;height:800px">
${fx}
</div></sc-if>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1280,"height":856}}'>
class Component extends DCLogic {
  renderVals() {
    const view = (this.state && this.state.view) || 'nacht';
    const make = (id) => ({ on: view === id, pick: () => this.setState({ view: id }),
      style: 'height:44px;padding:0 18px;border-radius:10px;border:2px solid #4de6cb;cursor:pointer;font:bold 15px Arial;' + (view === id ? 'background:#4de6cb;color:#0a1226' : 'background:#152a4a;color:#fff8dc') });
    return { ${views.map(([id]) => `${id}: make('${id}')`).join(', ')} };
  }
}
</script>
</body>
</html>`;
}
