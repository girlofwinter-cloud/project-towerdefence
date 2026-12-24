// Windschleier: fliessendes, durchscheinendes Band, folgt dem Weg (auch um Ecken). Schweif hinten duenn, vorn dicht.
// Reine Funktion, damit Standbild, Flaeche und Spiel dieselbe Form zeichnen (wird per toString in die Flaeche uebernommen).
// P = Punkte der Haelfte in Laufrichtung, L = Bogenlaengen, d = Lage des Kopfs, len, breite, phase
export function schleier(P, L, d, len, breite, phase) {
  const ges = L[L.length - 1];
  const at = (s) => { s = Math.max(0, Math.min(ges, s)); let i = 1; while (i < L.length - 1 && L[i] < s) i++; const t = (s - L[i - 1]) / ((L[i] - L[i - 1]) || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; };
  const N = 16, von = Math.max(0, d - len), bis = Math.min(ges, d);
  const linie = [];
  for (let i = 0; i <= N; i++) { const u = i / N, s = von + (bis - von) * u, p = at(s), a = at(s - 9), b = at(s + 9); let nx = -(b[1] - a[1]), ny = b[0] - a[0]; const m = Math.hypot(nx, ny) || 1; linie.push([p[0], p[1], nx / m, ny / m, u]); }
  const f = (n) => Math.round(n * 10) / 10;
  // Breite: vom Haar am Schweif zum vollen, rund auslaufenden Kopf
  const profil = (u) => Math.pow(u, 1.5) * Math.sqrt(Math.max(0, 1 - Math.pow(u, 7)));
  const welle = (u, v) => Math.sin(u * 4.6 + phase + v) * 4.2 * (1 - u * .6);
  const band = (w, versatz, kurz, v) => { const A = [], B = []; for (const [x, y, nx, ny, u] of linie) { if (u < kurz) continue; const q = (u - kurz) / (1 - kurz), h = profil(q) * w, o = welle(u, v) + versatz * (1 - q * .5); A.push([x + nx * (o + h), y + ny * (o + h)]); B.push([x + nx * (o - h), y + ny * (o - h)]); } return 'M' + A.concat(B.reverse()).map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z'; };
  const faden = (versatz, v) => 'M' + linie.filter((q) => q[4] > .12 && q[4] < .86).map(([x, y, nx, ny, u]) => { const o = welle(u, v) + versatz; return f(x + nx * o) + ' ' + f(y + ny * o); }).join('L');
  const staub = [];
  for (let i = 0; i < 9; i++) { const u = .38 + ((i * 0.618) % 1) * .66, s = von + (bis - von) * Math.min(1.06, u), p = at(s), a = at(s - 9), b = at(s + 9), m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, o = Math.sin(i * 2.4 + phase) * breite * 1.25; staub.push([f(p[0] - (b[1] - a[1]) / m * o), f(p[1] + (b[0] - a[0]) / m * o), f(.8 + u * 1.3)]); }
  const kopf = at(bis - 5);
  return { aussen: band(breite, 0, 0, 0), mitte: band(breite * .6, 2.2, .14, .5), kern: band(breite * .3, -2, .42, .9), f1: faden(breite * .95, 1.9), f2: faden(-breite * .8, -1.3), staub: staub, kopf: [f(kopf[0]), f(kopf[1])] };
}
// Ebenen: Fill und Deckkraft (tuerkis nach blassgelb)
export const FARBEN = { aktiv: { aussen: ['#64dcd0', .34], mitte: ['#d8fff0', .42], kern: ['#fff6a1', .88], faden: ['#d8fff0', .7], staub: ['#fff6a1', .95], kopf: ['#fff6a1', .22] },
  geist: { aussen: ['#64dcd0', .26], mitte: ['#84ead5', .28], kern: ['#84ead5', .5], faden: ['#84ead5', .55], staub: ['#84ead5', .9], kopf: ['#84ead5', .2] } };
