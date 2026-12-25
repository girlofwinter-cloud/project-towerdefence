// Zeichenzeit je Bild (Anhaltspunkt): Szene und Figuren als vorgerenderte Bitmaps, Schleier als Pfade je Bild
import { chromium } from './render.mjs'; import { compose, P } from './compose.mjs';
import { FIG, WIND, SCHLEIER } from './figs.mjs'; import { SCENE } from './scene.mjs'; import { HALF } from './weg.mjs'; import { schleier, FARBEN } from './schleier.mjs';
function stellen(svg) { const out = []; for (const [n, body] of Object.entries(FIG)) { let i = -1; while ((i = svg.indexOf('>' + body + '</g>', i + 1)) >= 0) { const a = svg.lastIndexOf('<g transform="', i), m = svg.slice(a, i + 1).match(/transform="([^"]*)"(?: opacity="([^"]*)")?>$/); if (m) out.push({ n, t: m[1], o: m[2] ? +m[2] : 1, i }); } } return out.sort((a, b) => a.i - b.i); }
const b = await chromium.launch();
try {
  const pg = await b.newPage(); await pg.setContent('<canvas id="c"></canvas>');
  for (const zustand of ['bereit', 'dreht']) {
    const inst = stellen(compose({ state: zustand }));
    for (const [w, h] of [[1280, 800], [844, 390]]) {
      const r = await pg.evaluate(async ({ scene, figs, inst, halb, fahnen, code, farben, w, h, zustand, len, br }) => {
        const k = Math.max(w / 1024, 0); const sc = w === 1280 ? 1.25 : h / 680; const ox = w === 1280 ? 62 : (w / sc - 800) / 2 - 50, oy = 10;
        const img = async (inner, vb, pw, ph) => { const i = new Image(); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${pw}" height="${ph}">${inner}</svg>`); await i.decode(); const c = new OffscreenCanvas(pw, ph); c.getContext('2d').drawImage(i, 0, 0); return c; };
        const bg = await img(scene, `${-ox} ${-oy} ${w / sc} ${h / sc}`, w, h);
        const cache = {}; const probe = document.body.appendChild(document.createElementNS('http://www.w3.org/2000/svg', 'svg'));
        for (const n of new Set(inst.map((q) => q.n))) { probe.innerHTML = `<g>${figs[n]}</g>`; const bb = probe.firstChild.getBBox(), x = bb.x - 6, y = bb.y - 6, bw = bb.width + 12, bh = bb.height + 12; cache[n] = { c: await img(figs[n], `${x} ${y} ${bw} ${bh}`, Math.ceil(bw * sc), Math.ceil(bh * sc)), x, y, bw, bh }; }
        probe.remove();
        const schl = new Function('return ' + code)();
        const L = halb.map((P) => { let s = 0; return P.map((p, i) => { if (i) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); return s; }); });
        const jobs = []; if (zustand === 'dreht') halb.forEach((_, i) => { for (let d = 170; d < L[i][L[i].length - 1]; d += 190) jobs.push([i, d, 180, 16]); }); else fahnen.forEach(([li, d]) => jobs.push([li, d, len, br]));
        const c = document.getElementById('c'); c.width = w; c.height = h; const x = c.getContext('2d');
        const mat = inst.map((q) => new DOMMatrix((q.t.match(/\w+\([^)]*\)/g) || []).map((t) => t.replace(/(translate)\(([^ ,]+)[ ,]+([^)]+)\)/, '$1($2px,$3px)').replace(/rotate\(([^)]+)\)/, 'rotate($1deg)')).join(' ')));
        const bild = (t) => { x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(bg, 0, 0); const base = new DOMMatrix().scale(sc).translate(ox, oy);
          inst.forEach((q, i) => { const e = cache[q.n]; x.setTransform(base.multiply(mat[i])); x.globalAlpha = q.o; x.drawImage(e.c, e.x, e.y, e.bw, e.bh); });
          x.setTransform(base);
          for (const [li, d, ln, b] of jobs) { const P = halb[li], Lg = L[li], ges = Lg[Lg.length - 1]; const g = schl(P, Lg, 40 + ((d + t * 58) % (ges - 40)), ln, b, t * -2.2);
            const fill = (p, f) => { x.fillStyle = f[0]; x.globalAlpha = f[1]; x.fill(new Path2D(p)); };
            x.fillStyle = farben.aktiv.kopf[0]; x.globalAlpha = farben.aktiv.kopf[1]; x.beginPath(); x.arc(g.kopf[0], g.kopf[1], b, 0, 7); x.fill();
            fill(g.aussen, farben.aktiv.aussen); fill(g.mitte, farben.aktiv.mitte); fill(g.kern, farben.aktiv.kern);
            x.strokeStyle = farben.aktiv.faden[0]; x.globalAlpha = farben.aktiv.faden[1]; x.lineWidth = 1.2; x.stroke(new Path2D(g.f1)); x.stroke(new Path2D(g.f2));
            x.fillStyle = farben.aktiv.staub[0]; x.globalAlpha = 1; for (const [a, bb, rr] of g.staub) { x.beginPath(); x.arc(a, bb, rr, 0, 7); x.fill(); } }
          x.globalAlpha = 1; };
        bild(0); x.getImageData(0, 0, 1, 1);
        const N = 120, t0 = performance.now(); for (let i = 0; i < N; i++) { bild(i / 60); if (i % 10 === 9) x.getImageData(0, 0, 1, 1); }
        x.getImageData(0, 0, 1, 1);
        return { ms: (performance.now() - t0) / N, sprites: inst.length, schleier: jobs.length };
      }, { scene: SCENE, figs: FIG, inst, halb: HALF.a, fahnen: WIND.a.fahnen, code: schleier.toString(), farben: FARBEN, w, h, zustand, len: SCHLEIER.len, br: SCHLEIER.breite });
      console.log(zustand, w, r.ms.toFixed(2) + ' ms', 'Sprites', r.sprites, 'Schleier', r.schleier);
    }
  }
} finally { await b.close(); }
