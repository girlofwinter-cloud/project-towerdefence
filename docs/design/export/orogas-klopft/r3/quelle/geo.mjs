// Torgeometrie Runde 3 (Rahmen-px): Lichttor vom Goetterberg, ganz im 1280-Bild (x 740..976).
export const G = { cx: 858, xL: 794, xR: 922, spring: 168, ry: 66, bottom: 296 };
export const yArch = (x) => G.spring - G.ry * Math.sqrt(Math.max(0, 1 - ((x - G.cx) / 64) ** 2));
export const GAP = [128, 80, 58, 40, 16, 5]; // Spaltbreite je Zahl liegender Riegel
export const BOLTS = [ // Fallreihenfolge Welle 4, 8, 12, 16, 20
  { god: 'anemor', y: 130, welle: 4 }, { god: 'pyrrheus', y: 166, welle: 8 }, { god: 'chionea', y: 272, welle: 12 },
  { god: 'selandra', y: 237, welle: 16 }, { god: 'brontar', y: 202, welle: 20 },
];
export const GODC = { anemor: '#7fd6ae', pyrrheus: '#ff8a48', chionea: '#bfeaff', selandra: '#c9a8f0', brontar: '#ffd23f' };
