export const WC = [858, 312];
export const ringPunkt = (a, rad) => { const t = a * Math.PI / 180, w = 1 + Math.sin(a * 0.13 + rad * 0.05) * 0.018 + Math.sin(a * 0.41 + rad) * 0.008; return [WC[0] + Math.cos(t) * rad * w, WC[1] + Math.sin(t) * rad * w * 0.94]; };
