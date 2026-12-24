// Torgeometrie (Rahmen-px), von Szene und Figuren gemeinsam benutzt.
export const G = { cx: 868, cy: 318, xL: 780, xR: 956, spring: 262, rx: 88, ry: 66, bottom: 440, outL: 754, outR: 982, outTop: 170, outBottom: 448 };
export const yArch = (x) => G.spring - G.ry * Math.sqrt(Math.max(0, 1 - ((x - G.cx) / G.rx) ** 2));
export const BOLTS = [ // Fallreihenfolge: Welle 4, 8, 12, 16, 20
  { god: 'anemor', y: 230, welle: 4 }, { god: 'pyrrheus', y: 390, welle: 8 }, { god: 'chionea', y: 270, welle: 12 },
  { god: 'selandra', y: 350, welle: 16 }, { god: 'brontar', y: 310, welle: 20 },
];
// Spaltbreite je Zustand (Index = Zahl der noch liegenden Riegel)
export const GAP = [150, 58, 40, 30, 12, 2];
