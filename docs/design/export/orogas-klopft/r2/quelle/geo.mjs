// Torgeometrie (Rahmen-px), Szene und Figuren teilen sie.
export const G = { cx: 873, xL: 778, xR: 968, spring: 76, ry: 92, bottom: 292 };
export const yArch = (x) => G.spring - G.ry * Math.sqrt(Math.max(0, 1 - ((x - G.cx) / 95) ** 2));
export const GAP = [190, 100, 70, 48, 18, 5]; // Spaltbreite je Zahl liegender Riegel
export const BOLTS = [ // Fallreihenfolge Welle 4, 8, 12, 16, 20
  { god: 'anemor', y: 52, welle: 4 }, { god: 'pyrrheus', y: 262, welle: 8 }, { god: 'chionea', y: 104, welle: 12 },
  { god: 'selandra', y: 208, welle: 16 }, { god: 'brontar', y: 156, welle: 20 },
];
export const GODC = { anemor: '#7fd6ae', pyrrheus: '#ff8a48', chionea: '#bfeaff', selandra: '#c9a8f0', brontar: '#ffd23f' };
