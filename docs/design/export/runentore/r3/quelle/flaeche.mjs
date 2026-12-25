// Flaeche: Szene als Asset, bewegte Teile inline nach motion.json/positions.json, Gegner laufen, Tor bedienbar
import fs from 'fs';
import { FIG } from './figs.mjs';
import { D, BAHNEN, P } from './compose.mjs';
import { taper, f, rng, rr } from './lib.mjs';
const M = JSON.parse(fs.readFileSync(D + 'runentore-motion.json')), Q = JSON.parse(fs.readFileSync(D + 'runentore-positions.json'));
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const SZENE = '/_blob/6a39936400fbe76e342e494bf0a9d0ad', TUERME = '/_blob/3511da10f9033f3b1b047dd15adef4cf';
const at = (n, x, y, sc = 1) => `<g transform="translate(${x} ${y})${sc !== 1 ? ` scale(${sc})` : ''}">${FIG[n]}</g>`;
const iff = (v, body, ph = false) => `<sc-if value="{{ ${v} }}" hint-placeholder-val="{{ ${ph} }}">${body}</sc-if>`;
const an = (cls, d, body) => `<g class="${cls}" style="animation-delay:-${f(d)}s">${body}</g>`;
const layer = (body) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;width:1580px;height:680px;pointer-events:none" aria-hidden="true">${body}</svg>`;
let o = '';
Q.schleier.forEach(([x, y, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('schleier', i * 2.3, FIG.schleier)}</g>`);
Q.wolken.forEach(([x, y, k, n], i) => o += `<g transform="translate(${x} ${y})">${an('zieht', i * 7.7, `<g transform="scale(${k})">${FIG[n]}</g>`)}</g>`);
const band = (id, col, k) => { const q = BAHNEN[id]; const pts = Array.from({ length: 9 }, (_, i) => [0, 1].map((j) => (1 - i / 8) ** 2 * q[0][j] + 2 * (1 - i / 8) * i / 8 * q[1][j] + (i / 8) ** 2 * q[2][j])); return [[9, .1], [4.5, .16], [1.4, .55]].map(([w, op]) => `<path d="${taper(pts, w * k, w * k, .8)}" fill="${col}" opacity="${Math.min(.9, op * k)}"/>`).join(''); };
const dots = (id, n) => Array.from({ length: n }, (_, i) => `<g transform="{{ ${id}t${i} }}" opacity="{{ ${id}o${i} }}">${FIG[i % 4 === 2 ? (id === 'u' ? 'funke-gold' : 'funke') : (id === 'u' ? 'punkt-gold' : 'punkt')]}</g>`).join('');
o += band('a', '#3fe0d0', 1) + dots('a', 9);
o += iff('nichtUm', band('b', '#3fe0d0', 1), true) + `<g opacity="{{ bDeck }}">${dots('b', 13)}</g>`;
o += iff('um', band('um', '#ffbf4d', 1.1)) + iff('runde', band('um', '#ffbf4d', 1.8)) + dots('u', 22);
for (const s of [...Q.steine].sort((a, b) => a.y - b.y)) {
  const gross = s.id === 'gross';
  o += `<g transform="translate(${s.x} ${s.y})">${an('schweb' + (gross ? ' gross' : ''), s.phase, FIG[s.figur] + (gross ? iff('runde', an('blitz', 0, `<g transform="translate(0 -74) scale(2.4)">${FIG.runenschein}</g>`)) : an('atmet', s.phase, `<g transform="translate(0 -40)">${FIG.runenschein}</g>`)))}</g>`;
}
const wirbel = (t, cls, fig, sc, op) => `<g transform="translate(${t.x} ${t.y - 6}) scale(${sc} ${f(sc * 1.8)})" opacity="${op}"><g class="${cls}"><g transform="scale(1 .55)">${FIG[fig]}</g></g></g>`;
const film = (t, fig) => `<g transform="translate(${t.x} ${t.y})">${an('film', t.x % 3, FIG[fig])}</g>`;
for (const t of [...Q.tore].sort((a, b) => a.y - b.y)) {
  const tipp = t.id === Q.tippTor, ziel = t.id === 'a-aus';
  if (tipp) { o += iff('geladen', `<g transform="translate(${t.x} ${t.y + 18})"><g class="ring"><g transform="translate(0 -18)">${FIG['ring-geladen']}</g></g></g>`); o += `<g transform="translate(${t.x} ${t.y})">` + Array.from({ length: 9 }, (_, n) => iff('l' + n, FIG['ladung-' + n])).join('') + '</g>'; }
  o += at(`tor-${t.id}-hinten`, t.x, t.y);
  if (tipp) o += iff('laedt', film(t, 'film-matt') + wirbel(t, 'dreh', 'wirbel', 1, .5), true) + iff('geladen', film(t, 'film') + wirbel(t, 'dreh', 'wirbel', 1, .9)) + iff('gold', film(t, 'film-um') + wirbel(t, 'rueck', 'wirbel-um', 1.15, .9));
  else if (ziel) o += iff('nichtGold', film(t, 'film') + wirbel(t, 'dreh', 'wirbel', 1, .9), true) + iff('gold', film(t, 'film-um') + wirbel(t, 'rueck', 'wirbel-um', 1.15, .9));
  else o += film(t, 'film') + wirbel(t, 'dreh', 'wirbel', 1, .9);
  o += at(`tor-${t.id}-vorn`, t.x, t.y);
}
o += `<g transform="translate(${Q.atem})">${an('odem', 0, FIG.atem)}</g>`;
Q.voegel.forEach(([x, y], i) => o += `<g transform="translate(${x} ${y})">${an('vogel', i * .4, FIG.vogel)}</g>`);
Q.glitzer.forEach(([x, y, n, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('glitz', (i * .61) % M.glitzer.periodeS, FIG[n])}</g>`);
// Gegner und Sprungfunken
const gg = JSON.parse(fs.readFileSync(D + 'quelle/gegner.json'));
const namen = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'talos'], N = 16;
let en = '';
for (let i = 0; i < N; i++) { const e = gg[namen[(i * 5 + Math.floor(i / 4)) % 6]], k = .68; en += `<g transform="{{ e${i} }}" opacity="{{ eo${i} }}"><svg x="${f(-e.w * k / 2)}" y="${f(14 - e.h * k)}" width="${f(e.w * k)}" height="${f(e.h * k)}" viewBox="0 0 ${e.w} ${e.h}" overflow="visible">${e.svg}</svg></g>`; }
for (let i = 0; i < N; i++) { const q = rng(i + 3); en += `<g transform="{{ f${i} }}" opacity="{{ fo${i} }}">` + Array.from({ length: M.tor.funkenJeGegner }, (_, k) => `<g transform="translate(${f(Math.cos(k * .9) * (10 + k * 2.6))} ${f(-14 + Math.sin(k * .9) * (9 + k * 2))}) scale(${f(1 - k * .08)})">${FIG.funke}</g>`).join('') + '</g>'; }
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const W = M.wirbel;
const css = `body{margin:0;font-family:system-ui,sans-serif;background:#2c4450}
.schweb{animation:sw ${M.steine.periodeS / 2}s ease-in-out infinite alternate}@keyframes sw{to{transform:translateY(-${M.steine.hubPx}px)}}.schweb.gross{animation-name:swg}@keyframes swg{to{transform:translateY(-${M.steine.hubPxGross}px)}}
.atmet{animation:am 3s ease-in-out infinite alternate}@keyframes am{from{opacity:.1}to{opacity:1}}
.blitz{animation:bz ${M.steinGross.rundeAufleuchtenS / 2}s ease-in-out infinite alternate}@keyframes bz{from{opacity:.3}to{opacity:1}}
.film{animation:fi ${M.film.pulsPeriodeS / 2}s ease-in-out infinite alternate}@keyframes fi{from{transform:scale(${M.film.skala[0]})}to{transform:scale(${M.film.skala[1]})}}
.dreh{animation:dr ${W.periodeS}s linear infinite}.rueck{animation:dr ${W.periodeUmgestelltS}s linear infinite reverse}@keyframes dr{to{transform:rotate(360deg)}}
.ring{animation:ri ${M.tor.geladenPulsS / 2}s ease-in-out infinite alternate}@keyframes ri{from{transform:scale(1)}to{transform:scale(${M.tor.geladenSkala[1]})}}
.zieht{animation:zi ${M.wolken.periodeS / 2}s ease-in-out infinite alternate}@keyframes zi{from{transform:translateX(-${M.wolken.wegPx / 2}px)}to{transform:translateX(${M.wolken.wegPx / 2}px)}}
.schleier{animation:sc ${M.schleier.periodeS / 2}s ease-in-out infinite alternate}@keyframes sc{from{transform:translateX(-${M.schleier.wegPx / 2}px);opacity:${M.schleier.deckkraft[0]}}to{transform:translateX(${M.schleier.wegPx / 2}px);opacity:1}}
.glitz{animation:gl ${M.glitzer.periodeS}s ease-in-out infinite}@keyframes gl{0%,100%{opacity:${M.glitzer.deckkraft[0]};transform:scale(${M.glitzer.skala[0]})}30%{opacity:1;transform:scale(${M.glitzer.skala[1]})}55%{opacity:.6;transform:scale(1)}}
.vogel{animation:vo ${M.voegel.periodeS}s ease-in-out infinite alternate}@keyframes vo{50%{transform:translate(${M.voegel.wegPx / 2}px,-${M.voegel.hubPx}px)}to{transform:translate(${M.voegel.wegPx}px,0)}}
button{font:600 16px system-ui,sans-serif;min-height:48px;padding:0 20px;border-radius:10px;border:3px solid #2b1a10;background:#f2c14e;color:#2b1a10;cursor:pointer;white-space:nowrap}
button.still{background:#cfe3da}
.tor{position:absolute;background:transparent;border:0;padding:0;border-radius:40px}
.tor:focus-visible,button:focus-visible{outline:4px solid #fff6a1}
.odem{animation:od ${M.riese.periodeS / 2}s ease-in-out infinite alternate}@keyframes od{from{opacity:${M.riese.deckkraft[0]};transform:scale(${M.riese.skala[0]})}to{opacity:1;transform:translate(${M.riese.wegPx[0]}px,${M.riese.wegPx[1]}px) scale(${M.riese.skala[1]})}}
@media (prefers-reduced-motion:reduce){*{animation:none !important}}`;
const img = (src, alt) => `<img src="${src}" alt="${alt}" style="position:absolute;left:0;top:0;width:1580px;height:680px">`;
const [tx, ty, tw, th] = Q.tippflaeche;
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Akt III: Die Runentore (Runde 2)</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>${css}</style>
</helmet>
<div style="width:1580px;height:760px;position:relative;overflow:hidden;background:#2c4450">
${img(SZENE, 'Drei Bergterrassen des Runenhains über dem Nebelmeer mit vier Runentoren, schwebenden Petrolsteinen und dem schlafenden Berg')}
${layer(o)}
${layer(en)}
<sc-if value="{{ zeigTuerme }}" hint-placeholder-val="{{ false }}">${img(TUERME, 'Türme auf den Bauplätzen')}</sc-if>
<sc-if value="{{ zeigRaster }}" hint-placeholder-val="{{ false }}">${layer(`<path d="${grid}" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>`)}</sc-if>
<button class="tor" style="left:${tx + 340}px;top:${ty + 10}px;width:${tw}px;height:${th}px" aria-label="Runentor antippen: nächste Gruppe auf Ehrenrunde" onClick="{{ tippen }}"></button>
<div style="position:absolute;left:24px;top:696px;right:24px;display:flex;gap:16px;align-items:center;color:#fbf1d8">
<button class="{{ torKlasse }}" onClick="{{ tippen }}">{{ torText }}</button>
<button class="still" onClick="{{ laden }}">Sofort laden</button>
<button class="still" onClick="{{ tuerme }}">{{ tuermeText }}</button>
<button class="still" onClick="{{ raster }}">Raster</button>
<div style="font-size:17px;font-weight:600">{{ status }}</div>
</div>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":1580,"height":760}}'>
const WEGE = ${JSON.stringify(Q.wege)};
const BAHNEN = ${JSON.stringify(BAHNEN)};
const mass = (P) => { let s = 0; return P.map((p, i) => { if (i) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); return s; }); };
const LEN = WEGE.map(mass);
const punkt = (s, d) => { const P = WEGE[s], L = LEN[s]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const t = Math.max(0, Math.min(1, (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1))); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; };
const auf = (q, t) => [0, 1].map((j) => (1 - t) * (1 - t) * q[0][j] + 2 * (1 - t) * t * q[1][j] + t * t * q[2][j]);
const N = ${N}, TEMPO = 62, LADEN = 8, AUF = ${M.tor.aufloesenS}, ZU = ${M.tor.zusammensetzenS}, LAUF = ${M.bahnen.laufS}, LAUFUM = ${M.bahnen.laufUmS}, ABSTAND = 40, LUECKE = 210;
class Component extends DCLogic {
  constructor(props) {
    super(props);
    const g = [];
    for (let i = 0; i < N; i++) { const grp = Math.floor(i / 4); g.push({ g: grp, s: 0, d: 420 - grp * LUECKE - (i % 4) * ABSTAND, aus: 0, ein: 0, ziel: 0, runde: false }); }
    // Gruppen verteilt ueber die drei Terrassen
    for (const e of g) { let d = e.d + 620, s = 0; while (d > LEN[s][LEN[s].length - 1] && s < 2) { d -= LEN[s][LEN[s].length - 1]; s++; } e.s = s; e.d = d; }
    this.state = { phase: 'laedt', t: 0, uhr: 0, gruppe: -1, tuerme: false, raster: false, gegner: g };
  }
  componentDidMount() {
    this.still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!this.still) this.timer = setInterval(() => this.takt(0.05), 50);
  }
  componentWillUnmount() { clearInterval(this.timer); }
  takt(dt) {
    let { phase, t, uhr, gruppe, gegner } = this.state;
    t += dt; uhr += dt;
    if (phase === 'laedt' && t >= LADEN) { phase = 'geladen'; t = 0; }
    const neu = gegner.map((e) => Object.assign({}, e));
    for (const e of neu) {
      if (e.aus > 0) { e.aus -= dt; if (e.aus <= 0) { e.s = e.ziel; e.d = 0; e.ein = ZU; e.aus = 0; } continue; }
      if (e.ein > 0) e.ein -= dt;
      e.d += TEMPO * dt;
      const lang = LEN[e.s][LEN[e.s].length - 1];
      if (e.s < 2 && e.d >= lang) {
        e.d = lang;
        let ziel = e.s + 1;
        if (e.s === 1) {
          if (phase === 'um' && !e.runde && neu.every((x) => x.g !== e.g || x.s !== 2)) { phase = 'runde'; t = 0; gruppe = e.g; }
          if (phase === 'runde' && e.g === gruppe && !e.runde) { ziel = 1; e.runde = true; }
        }
        e.aus = AUF; e.ziel = ziel;
      } else if (e.s === 2 && e.d >= lang) { e.s = 0; e.d = 0; e.runde = false; e.ein = ZU; }
    }
    if (phase === 'runde' && t > 1 && neu.filter((e) => e.g === gruppe).every((e) => (e.runde && e.aus <= 0) || e.s === 2 || e.s === 0)) { phase = 'laedt'; t = 0; gruppe = -1; }
    this.setState({ phase: phase, t: t, uhr: uhr, gruppe: gruppe, gegner: neu });
  }
  renderVals() {
    const s = this.state, ph = s.phase, um = ph === 'um' || ph === 'runde';
    const stufe = ph === 'laedt' ? Math.min(8, Math.floor(s.t / LADEN * 9)) : ph === 'runde' ? 0 : 8;
    const v = {
      laedt: ph === 'laedt', geladen: ph === 'geladen', um: ph === 'um', runde: ph === 'runde', gold: um, nichtGold: !um, nichtUm: !um,
      bDeck: um ? 0.3 : 1, zeigTuerme: s.tuerme, zeigRaster: s.raster,
      tuermeText: s.tuerme ? 'Türme aus' : 'Türme zeigen',
      torKlasse: ph === 'geladen' ? '' : 'still',
      torText: ph === 'geladen' ? 'Tor antippen: Ehrenrunde' : ph === 'laedt' ? 'Tor lädt ' + stufe + ' von 8' : ph === 'um' ? 'Tor ist umgestellt' : 'Ehrenrunde läuft',
      status: um ? 'Die nächste Gruppe kommt wieder auf der mittleren Terrasse heraus.' : 'Das Tor führt zur dritten Terrasse.',
      tippen: () => { if (this.state.phase === 'geladen') this.setState({ phase: 'um', t: 0 }); },
      laden: () => { if (this.state.phase === 'laedt') this.setState({ phase: 'geladen', t: 0 }); },
      tuerme: () => this.setState({ tuerme: !this.state.tuerme }),
      raster: () => this.setState({ raster: !this.state.raster }),
    };
    for (let i = 0; i <= 8; i++) v['l' + i] = i === stufe;
    const bahn = (pre, id, n, lauf, an) => { for (let i = 0; i < 22; i++) { if (i >= n) continue; const u = ((i + .5) / n + s.uhr / lauf) % 1, p = auf(BAHNEN[id], u), h = Math.sin(Math.PI * u); v[pre + 't' + i] = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ') scale(' + (.5 + h * .5).toFixed(2) + ')'; v[pre + 'o' + i] = an ? (.2 + .8 * h).toFixed(2) : 0; } };
    bahn('a', 'a', 9, LAUF, true); bahn('b', 'b', 13, LAUF, true);
    const nu = ph === 'runde' ? 22 : 13;
    bahn('u', 'um', nu, LAUFUM, um);
    for (let i = nu; i < 22; i++) { v['ut' + i] = 'translate(0 0)'; v['uo' + i] = 0; }
    s.gegner.forEach((e, i) => {
      const p = punkt(e.s, Math.max(0, e.d)), sicht = e.s === 0 && e.d < 0 ? 0 : 1;
      let k = 1, fk = 0;
      if (e.aus > 0) { k = e.aus / AUF; fk = 1 - k * .5; }
      else if (e.ein > 0) { k = 1 - e.ein / ZU; fk = 1 - k; }
      const tf = 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')';
      v['e' + i] = tf + ' scale(' + (.15 + .85 * Math.max(0, k)).toFixed(2) + ')'; v['eo' + i] = (sicht * Math.max(0, k)).toFixed(2);
      v['f' + i] = tf; v['fo' + i] = (sicht * fk).toFixed(2);
    });
    return v;
  }
}
</script>
</body>
</html>
`;
fs.writeFileSync(OUT + 'Main.dc.html', html);
fs.writeFileSync(OUT + 'canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString().replace(/\.\d+Z/, 'Z') }, title: 'Akt III: Die Runentore (Runde 2)', launch: { view: 'focused', file: 'Main.dc.html' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1580, h: 760, title: 'Die Runentore', is_interactive: true } }, order: ['Main.dc.html'], notes: {}, designSystems: [] }));
console.log('Flaeche', Math.round(html.length / 1024), 'KB');
