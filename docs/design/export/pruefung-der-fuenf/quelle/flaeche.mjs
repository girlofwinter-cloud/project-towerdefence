// Flaeche in Claude Design: bindet die Szene-SVG (Asset) ein, Figuren und Bewegung aus denselben Daten wie die Vorschauen.
import fs from 'fs';
import { god } from './gods.mjs';
import { FIG, STIMMUNG, STOERUNG, HILFE, FREUND, ZONE, MOTION as M, fortschritt, faden } from './fx.mjs';
import { NAMES, GOTT, FARBE } from './layout.mjs';
import { ORDER } from './compose.mjs';
const D = new URL('../', import.meta.url).pathname;
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SCENE = '/_blob/c77852d6b8c6801f0660c5c8dfc00b50';
const r1 = (s) => s.replace(/\n/g, '');
const item = (e, i) => `<g transform="translate(${e.x} ${e.y}) scale(${e.sc})"><g class="${e.anim}" style="animation-delay:${(-e.delay - 0.01).toFixed(2)}s">${r1(FIG[e.fig])}</g></g>`;
const list = (a) => a.map(item).join('');
const show = (hole, body) => `<g style="display:{{ ${hole} }}">${body}</g>`;
let o = '';
for (const n of NAMES) o += show(`d.${n}F`, r1(fortschritt(n)) + `<path class="licht" d="${faden(n)}" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-dasharray="${M.faden.dash.join(' ')}" stroke-linecap="round"/>`);
for (const n of ORDER) {
  const [x, y, sc] = GOTT[n];
  o += show(`d.${n}F`, list([FREUND[n][0]]));
  for (const [st, k] of [['stein', 'S'], ['prueft', 'P'], ['freund', 'F']]) o += show(`d.${n}${k}`, `<g transform="translate(${x} ${y}) scale(${sc})"><g class="${st === 'stein' ? '' : 'atemfigur'}">${r1(god(n, st))}</g></g>`);
}
// Gegner laufen auf dem Weg
const WP = 'M150 646V462Q150 430 182 430H318Q350 430 350 462V518Q350 550 382 550H518Q550 550 550 518V422Q550 390 582 390H718Q750 390 750 358V262Q750 230 718 230H302Q270 230 270 198V142Q270 110 302 110H462';
const kinds = ['hoplit', 'zentaur', 'golem', 'amazone', 'talos', 'minotaur', 'hoplit', 'zyklop'];
const DUR = 46; let geg = '';
for (let i = 0; i < 10; i++) { const n = kinds[i % kinds.length]; const f = JSON.parse(fs.readFileSync(D + `tmp/gegner-${n}.json`)); const k = 0.68; geg += `<g><animateMotion dur="${DUR}s" begin="-${(i * 3.1 + 14).toFixed(1)}s" repeatCount="indefinite" path="${WP}"/><g transform="translate(${(-f.w * k / 2).toFixed(1)} ${(14 - f.h * k).toFixed(1)}) scale(${k})"><g class="hopsen" style="animation-delay:-${(i * 0.13).toFixed(2)}s">${r1(f.svg)}</g></g></g>`; }
o += show('d.gegner', geg);
o += list(STIMMUNG);
for (const n of NAMES) {
  const [x, y, r] = ZONE[n];
  o += show(`d.${n}P`, `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${Math.round(r * 0.66)}" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-dasharray="4 9" opacity="0.4"/>` + list(STOERUNG[n]));
  o += show(`d.${n}F`, list(FREUND[n].slice(1)));
  o += show(`d.${n}H`, list(HILFE[n]));
}

const kf = (n, body, dur, extra = 'ease-in-out infinite') => `.${n}{animation:${n} ${dur}s ${extra}}@keyframes ${n}{${body}}`;
const anims = ['ziehen', 'kreisen', 'treiben', 'steigen', 'fallen', 'funkeln', 'flackern', 'stuerzen', 'wiegen', 'wehen', 'nebeln', 'wehen2', 'flimmern', 'atmen', 'blitzen', 'schieben', 'schlag', 'ring', 'spriessen', 'aufscheinen', 'zucken', 'licht', 'hopsen', 'atemfigur'];
const css = 'body{margin:0;font-family:Georgia,serif}' + anims.map((a) => '.' + a).join(',') + '{transform-box:fill-box;transform-origin:50% 50%}' + [
  kf('ziehen', `0%,100%{transform:translateX(0)}50%{transform:translateX(${M.ziehen.dx}px)}`, M.ziehen.periodeS),
  kf('kreisen', `0%{transform:translate(40px,0)}25%{transform:translate(0,14px)}50%{transform:translate(-40px,0)}75%{transform:translate(0,-14px)}100%{transform:translate(40px,0)}`, M.kreisen.periodeS, 'linear infinite'),
  kf('treiben', `0%{opacity:0;transform:translate(0,0) rotate(0deg)}20%{opacity:1}100%{opacity:0;transform:translate(${M.treiben.dx}px,${M.treiben.dy}px) rotate(${M.treiben.drehenDeg}deg)}`, M.treiben.periodeS, 'linear infinite'),
  kf('steigen', `0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(${M.steigen.dy}px)}`, M.steigen.periodeS, 'linear infinite'),
  kf('fallen', `0%{opacity:0;transform:translate(0,-26px)}25%{opacity:1}100%{opacity:0;transform:translate(${M.fallen.dx}px,${M.fallen.dy - 26}px)}`, M.fallen.periodeS, 'linear infinite'),
  kf('funkeln', `0%,100%{transform:scale(${M.funkeln.skala[0]});opacity:.3}50%{transform:scale(${M.funkeln.skala[1]});opacity:1}`, M.funkeln.periodeS),
  kf('flackern', `0%,100%{transform:scale(1,${M.flackern.skalaY[0]})}50%{transform:scale(.9,${M.flackern.skalaY[1]})}`, M.flackern.periodeS),
  kf('stuerzen', `0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(${M.stuerzen.dy}px)}`, M.stuerzen.periodeS, 'ease-in infinite'),
  kf('wiegen', `0%,100%{transform:translateX(-${M.wiegen.dx / 2}px)}50%{transform:translateX(${M.wiegen.dx / 2}px)}`, M.wiegen.periodeS),
  kf('wehen', `0%,100%{transform:scaleX(1)}50%{transform:scaleX(${M.wehen.skalaX}) skewY(3deg)}`, M.wehen.periodeS),
  kf('nebeln', `0%,100%{opacity:${M.nebeln.deckkraft[0]};transform:translateX(-${M.nebeln.dx}px)}50%{opacity:1;transform:translateX(${M.nebeln.dx}px)}`, M.nebeln.periodeS),
  kf('wehen2', `0%{opacity:0;transform:translateX(-${M.wehen2.dx}px)}40%{opacity:1}100%{opacity:0;transform:translateX(${M.wehen2.dx}px)}`, M.wehen2.periodeS, 'linear infinite'),
  kf('flimmern', `0%{opacity:0;transform:translateY(6px)}40%{opacity:1}100%{opacity:0;transform:translateY(${M.flimmern.dy}px)}`, M.flimmern.periodeS, 'linear infinite'),
  kf('atmen', `0%,100%{opacity:${M.atmen.deckkraft[0]}}50%{opacity:1}`, M.atmen.periodeS),
  kf('blitzen', `0%,${M.blitzen.anteilSichtbar * 100}%{opacity:1}${M.blitzen.anteilSichtbar * 100 + 4}%,100%{opacity:0}`, M.blitzen.periodeS, 'linear infinite'),
  kf('schieben', `0%{opacity:0;transform:translateX(30px)}30%{opacity:.95}100%{opacity:0;transform:translateX(${M.schieben.dx}px)}`, M.schieben.periodeS, 'linear infinite'),
  kf('schlag', `0%{transform:rotate(${M.schlag.winkelDeg[0]}deg)}40%{transform:rotate(${M.schlag.winkelDeg[1]}deg)}55%{transform:rotate(${M.schlag.winkelDeg[1]}deg)}100%{transform:rotate(${M.schlag.winkelDeg[0]}deg)}`, M.schlag.periodeS),
  kf('ring', `0%{opacity:1;transform:scale(${M.ring.skala[0]})}100%{opacity:0;transform:scale(${M.ring.skala[1]})}`, M.ring.periodeS, 'ease-out infinite'),
  kf('spriessen', `0%{opacity:0;transform:scale(${M.spriessen.skala[0]})}25%{opacity:1;transform:scale(${M.spriessen.skala[1]})}70%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1)}`, M.spriessen.periodeS, 'ease-out infinite'),
  kf('aufscheinen', `0%,100%{opacity:.1}35%{opacity:1}`, M.aufscheinen.periodeS),
  kf('zucken', `0%,${M.zucken.anteilSichtbar * 100}%{opacity:1}${M.zucken.anteilSichtbar * 100 + 2}%,100%{opacity:0}`, M.zucken.periodeS, 'linear infinite'),
  kf('licht', `from{stroke-dashoffset:24}to{stroke-dashoffset:0}`, M.faden.periodeS, 'linear infinite'),
  kf('hopsen', `0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}`, 0.5),
  kf('atemfigur', `0%,100%{transform:translateY(0)}50%{transform:translateY(-2.4px)}`, 3.6),
].join('\n') + `
.gb{position:absolute;border:0;background:transparent;cursor:pointer;border-radius:40px;padding:0}.gb:focus-visible{outline:3px solid #2b1a10}
.tb{min-height:48px;padding:4px 14px;border:3px solid #2b1a10;border-radius:12px;background:#f7ebd2;color:#2b1a10;font:700 15px Georgia,serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){${anims.map((a) => '.' + a).join(',')}{animation:none}.treiben,.steigen,.fallen,.flimmern,.stuerzen{display:none}}`;

const W = 1280, H = 800, k = H / 660, vx = 450 - W / k / 2;
const NAME = { anemor: 'Anemor', pyrrheus: 'Pyrrheus', chionea: 'Chionea', selandra: 'Selandra', brontar: 'Brontar' };
const HILFSNAME = { anemor: 'Rückenwind', pyrrheus: 'Glutschlag', chionea: 'Eisblüten', selandra: 'Mondblick', brontar: 'Kettenblitz' };
const STOER = { anemor: 'Nebel', pyrrheus: 'Hitze', chionea: 'Frost', selandra: 'blendendes Mondlicht', brontar: 'Blitze' };
const hits = NAMES.map((n) => { const [x, y, sc] = GOTT[n]; return `<button class="gb" aria-label="{{ g.${n}.label }}" onClick="{{ g.${n}.tap }}" style="left:${((x - 60 * sc - vx) * k).toFixed(0)}px;top:${((y - 128 * sc) * k).toFixed(0)}px;width:${(120 * sc * k).toFixed(0)}px;height:${(128 * sc * k).toFixed(0)}px"></button>
<div style="position:absolute;left:${((x - vx) * k - 90).toFixed(0)}px;top:${(y * k - 6).toFixed(0)}px;width:180px;text-align:center;pointer-events:none;display:{{ g.${n}.tagShow }}"><span style="display:inline-block;background:#2b1a10;color:#ffe9a8;border-radius:9px;padding:2px 10px;font:700 13px Georgia,serif">{{ g.${n}.tag }}</span></div>`; }).join('\n');
const bar = NAMES.map((n) => `<button class="tb" onClick="{{ g.${n}.next }}" style="flex:1"><span style="display:inline-block;width:12px;height:12px;border-radius:6px;background:${FARBE[n][0]};border:2px solid #2b1a10;margin-right:6px"></span>${NAME[n]}: {{ g.${n}.wort }}</button>`).join('\n');
const page = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Die Prüfung der Fünf</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:${W}px;height:${H + 144}px;position:relative;overflow:hidden;background:#f7ebd2">
<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:#8ecbee">
<div style="position:absolute;left:${(-(vx + 340) * k).toFixed(1)}px;top:${(-10 * k).toFixed(1)}px;width:${(1580 * k).toFixed(1)}px;height:${(680 * k).toFixed(1)}px">
<img src="${SCENE}" alt="Marmorberg über den Wolken mit Tempel, fünf Götterplätzen und Himmelsrissen" style="position:absolute;left:0;top:0;width:100%;height:100%">
<svg viewBox="-340 -10 1580 680" width="${(1580 * k).toFixed(1)}" height="${(680 * k).toFixed(1)}" style="position:absolute;left:0;top:0" aria-hidden="true">${o}</svg>
</div>
${hits}
</div>
<div style="display:flex;gap:10px;padding:14px 16px 0">${bar}</div>
<div style="display:flex;gap:10px;padding:10px 16px 0;align-items:center">
<button class="tb" onClick="{{ alleS }}">Alle warten</button>
<button class="tb" onClick="{{ alleP }}">Alle prüfen</button>
<button class="tb" onClick="{{ alleF }}">Alle Freunde</button>
<button class="tb" onClick="{{ gegnerUm }}">Gegner {{ gegnerWort }}</button>
<div style="flex:1;color:#2b1a10;font:15px Georgia,serif;line-height:1.3">{{ hinweis }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"start":{"editor":"enum","options":["Mitten in der Prüfung","Alle warten","Alle prüfen","Alle Freunde"],"default":"Mitten in der Prüfung"},"$preview":{"width":${W},"height":${H + 144}}}'>
class Component extends DCLogic {
  start() {
    const s = this.props.start ?? 'Mitten in der Prüfung';
    const all = (v) => ({ anemor: v, pyrrheus: v, chionea: v, selandra: v, brontar: v });
    if (s === 'Alle warten') return all('stein');
    if (s === 'Alle prüfen') return all('prueft');
    if (s === 'Alle Freunde') return all('freund');
    return { anemor: 'freund', pyrrheus: 'prueft', chionea: 'stein', selandra: 'stein', brontar: 'stein' };
  }
  componentWillUnmount() { Object.values(this.timers || {}).forEach(clearTimeout); }
  renderVals() {
    const names = ${JSON.stringify(NAMES)}, NAME = ${JSON.stringify(NAME)}, HILFE = ${JSON.stringify(HILFSNAME)}, STOER = ${JSON.stringify(STOER)};
    const st = { ...this.start(), ...(this.state?.st || {}) }, hilfe = this.state?.hilfe || {}, gegner = this.state?.gegner ?? true;
    const set = (n, v) => this.setState((s) => ({ st: { ...(s?.st || {}), [n]: v }, hilfe: { ...(s?.hilfe || {}), [n]: null } }));
    const setH = (n, v) => this.setState((s) => ({ hilfe: { ...(s?.hilfe || {}), [n]: v } }));
    const on = (b) => (b ? 'inline' : 'none');
    const d = { gegner: on(gegner) }, g = {};
    const NEXT = { stein: 'prueft', prueft: 'freund', freund: 'stein' }, WORT = { stein: 'wartet', prueft: 'prüft', freund: 'Freund' };
    for (const n of names) {
      const z = st[n], h = hilfe[n];
      d[n + 'S'] = on(z === 'stein'); d[n + 'P'] = on(z === 'prueft'); d[n + 'F'] = on(z === 'freund'); d[n + 'H'] = on(z === 'freund' && h === 'wirkt');
      const tap = () => {
        if (z !== 'freund') return set(n, NEXT[z]);
        if (h) return;
        this.timers = this.timers || {};
        setH(n, 'wirkt');
        this.timers[n] = setTimeout(() => { setH(n, 'laedt'); this.timers[n] = setTimeout(() => setH(n, null), 5000); }, ${M.mechanik.hilfeWirktS * 1000});
      };
      const tag = z === 'freund' ? (h === 'wirkt' ? HILFE[n] + ' wirkt' : h === 'laedt' ? 'lädt neu' : 'Antippen: ' + HILFE[n]) : z === 'prueft' ? STOER[n] : 'wartet';
      g[n] = { tap, next: () => set(n, NEXT[z]), wort: WORT[z], tag, tagShow: z === 'stein' ? 'none' : 'block', label: NAME[n] + ' (' + WORT[z] + '): ' + tag };
    }
    const alle = (v) => () => this.setState({ st: Object.fromEntries(names.map((n) => [n, v])), hilfe: {} });
    return { d, g, alleS: alle('stein'), alleP: alle('prueft'), alleF: alle('freund'), gegnerUm: () => this.setState({ gegner: !gegner }), gegnerWort: gegner ? 'aus' : 'an',
      hinweis: 'Unten je Gott den Zustand durchschalten. Ein Gott als Freund: in der Szene antippen, dann wirkt seine Hilfe (Demo: 3 s wirken, 5 s laden).' };
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', page);
const wrap = (title, w, h, start, kk) => `<!doctype html>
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
<div style="width:${w}px;height:${h}px;position:relative;overflow:hidden;background:#8ecbee">
<div style="position:absolute;left:${((w - W * kk) / 2).toFixed(1)}px;top:0;transform-origin:0 0;transform:scale(${kk})">
<dc-import name="Main" start="${start}" hint-size="${W}px,${H + 144}px"></dc-import>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Freunde.dc.html', wrap('Alle Freunde', 1280, 800, 'Alle Freunde', 1));
fs.writeFileSync(OUT + 'Handy.dc.html', wrap('Handy quer 844x390', 844, 390, 'Mitten in der Prüfung', 0.4875));
const b = (x, y, w, h, title, i) => ({ x, y, w, h, title, ...(i ? { is_interactive: true } : {}) });
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z$/, 'Z') }, title: 'Akt III: Die Prüfung der Fünf', launch: { view: 'canvas' }, pages: [],
  boards: { 'Main.dc.html': b(0, 0, W, H + 144, 'Die Prüfung der Fünf (antippbar)', true), 'Freunde.dc.html': b(1360, 0, 1280, 800, 'Alle fünf sind Freunde', true), 'Handy.dc.html': b(1360, 920, 844, 390, 'Handy quer 844x390', false) },
  order: ['Main.dc.html', 'Freunde.dc.html', 'Handy.dc.html'],
  notes: { titel: { x: 0, y: -240, text: 'Akt III: Die Prüfung der Fünf', kind: 'title1', maxW: 1280 }, info: { x: 2720, y: 0, w: 480, text: 'Fünf Götter erwachen vom Stein. Wartet: graue Statue. Prüft: sein Wetter stört in der gestrichelten Zone. Freund: goldene Rinne zum Tempel leuchtet, ein Bogen am Götterreif, ein Stuhl und eine Schale werden bunt. Der sechste Stuhl bleibt leer. Suchbild: wer lauscht im Loch in der Bergmitte? 135 freie Bauplätze. Zahlen sind Platzhalter.', fill: 'orange' } },
  designSystems: [] }, null, 1));
console.log('Main', page.length);
