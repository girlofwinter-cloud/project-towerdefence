// Leises Sandtreiben: Verfahren wie drawSand in src/painted-caravan.js (ohne Sturm, Schweif, Schwaden, Schleier),
// dazu ein Dichte-Verlauf von links (voll) nach rechts (null). Werte: motion.json "sandtreiben". Koordinaten Rahmen-px.
import fs from 'fs';
export const SAND = JSON.parse(fs.readFileSync(new URL('../strasse-der-riesen-motion.json', import.meta.url))).sandtreiben;
export const density = (x) => Math.max(0, Math.min(1, (SAND.auslauf.bisX - x) / (SAND.auslauf.bisX - SAND.auslauf.vollBisX)));
function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// Koerner im Szenenbereich x -340..1240, y -10..670; Anzahl je Ebene gilt je 900 px Breite (wie Karawanenrast)
export function grains() {
  const r = rng(388), lerp = (a, b, k) => a + (b - a) * k;
  return SAND.ebenen.map((L) => Array.from({ length: Math.round(L.anzahl * 1580 / 900) }, () => ({ x: -340 + r() * 1580, y: -10 + r() * 680, size: lerp(L.radiusPx[0], L.radiusPx[1], r()), phase: r() * 2 * Math.PI, thr: r(), keep: r() })).filter((g) => g.keep < density(g.x)));
}
// Standbild zur Zeit t (s) als SVG-Kreise
export function sandSvg(t) {
  const a = (SAND.richtungDeg * Math.PI) / 180, dx = Math.cos(a), dy = Math.sin(a), wrap = (v, n) => ((v % n) + n) % n;
  let o = '';
  SAND.ebenen.forEach((L, i) => {
    for (const g of grains()[i]) {
      const x = wrap(g.x + dx * L.tempoPxProS * t + 340, 1580) - 340, y = wrap(g.y + dy * L.tempoPxProS * t + L.wackelnPx * Math.sin(t * 1.3 + g.phase) + 10, 680) - 10;
      const gust = 0.5 + 0.5 * Math.sin((2 * Math.PI * (t - x / 400)) / SAND.boeS), al = L.deckkraft * (0.5 + 0.5 * gust) * Math.min(1, 4 * density(x));
      if (g.thr > 0.35 + 0.65 * gust || al <= 0.01) continue;
      o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${g.size.toFixed(2)}" fill="${L.farbe}" opacity="${al.toFixed(2)}"/>`;
    }
  });
  return o;
}
