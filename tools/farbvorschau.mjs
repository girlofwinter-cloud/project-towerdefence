// Farbvorschau für Karten-Varianten ohne designer: färbt die SVG der Normal-Szene nach einem Preset um und rendert sie.
// Zweck: Stimmung und Lesbarkeit einer Richtung (z. B. Sturm/Nacht, Nebel) billig ansehen, bevor jemand zeichnet.
// Kein Entwurf und nie fürs Spiel. Aufruf: node tools/farbvorschau.mjs <szene.svg> <presets.json> [--out <Ordner>]
// Preset: { "name": "sturm-nacht", "hue": 200, "sat": 0.6, "light": 0.45, "map": { "#ffe08a": "#cfd8ff" }, "overlay": { "color": "#0a1030", "opacity": 0.35 } }
// Braucht Playwright (vorhanden, keine neue Abhängigkeit). Nur Sechser-Hexfarben (#rrggbb) werden umgefärbt.
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GRADIENTS } from '../src/svg-figure.js';

export const DEFAULT_OUT = 'farbvorschau';
const HEX = /#([0-9a-fA-F]{6})\b/g;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export function hexToHsl(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16 & 255) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h, s, l };
}

export function hslToHex({ h, s, l }) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  const to = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${to(r)}${to(g)}${to(b)}`;
}

// Eine Farbe nach Preset: erst exakte Zuordnung (map), sonst Farbton drehen, Sättigung und Helligkeit skalieren
export function gradeColor(hex, p) {
  const key = hex.toLowerCase();
  const mapped = p.map && Object.entries(p.map).find(([k]) => k.toLowerCase() === key);
  if (mapped) return mapped[1];
  const hue = p.hue ?? 0, sat = p.sat ?? 1, light = p.light ?? 1;
  if (!hue && sat === 1 && light === 1) return hex;
  const { h, s, l } = hexToHsl(hex);
  return hslToHex({ h: (h + hue + 360) % 360, s: clamp(s * sat), l: clamp(l * light) });
}

// Verläufe, die die SVG per url(#id) nennt, aber nur das Spiel kennt (GRADIENTS in svg-figure.js): als <defs> einsetzen,
// damit z. B. das Meer in der Vorschau nicht schwarz bleibt. Nur wenn die SVG nicht selbst <defs> hat.
export function withGradientDefs(svg, grads = GRADIENTS) {
  if (/<defs[\s>]/.test(svg)) return svg;
  const ids = [...new Set([...svg.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1]))].filter((id) => grads[id]);
  if (!ids.length) return svg;
  const defs = ids.map((id) => {
    const g = grads[id];
    const stops = g.stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('');
    return g.type === 'radial'
      ? `<radialGradient id="${id}" cx="${g.cx}" cy="${g.cy}" r="${g.r}">${stops}</radialGradient>`
      : `<linearGradient id="${id}" x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}">${stops}</linearGradient>`;
  }).join('');
  return svg.replace(/(<svg[^>]*>)/, `$1<defs>${defs}</defs>`);
}

// Ganze SVG umfärben; overlay legt eine getönte Fläche über den Viewbox-Bereich (nur für die Vorschau)
export function recolor(svg, p) {
  let out = withGradientDefs(svg).replace(HEX, (m) => gradeColor(m, p));
  if (p.overlay) {
    const vb = /viewBox="([-\d.\s]+)"/.exec(svg);
    if (!vb) throw new Error('SVG ohne viewBox, Overlay nicht möglich');
    const [x, y, w, h] = vb[1].trim().split(/\s+/).map(Number);
    const rect = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${p.overlay.color}" opacity="${p.overlay.opacity ?? 0.3}"/>`;
    out = out.replace(/<\/svg>\s*$/, `${rect}</svg>`);
  }
  return out;
}

export const previewName = (preset) => `${String(preset.name).replace(/[^a-z0-9-_]/gi, '-')}.png`;

export function validatePresets(list) {
  if (!Array.isArray(list) || !list.length) throw new Error('Presets: nicht-leere Liste erwartet');
  const names = new Set();
  for (const p of list) {
    if (!p || typeof p.name !== 'string' || !p.name) throw new Error('Preset ohne name');
    if (names.has(p.name)) throw new Error(`Preset-Name doppelt: ${p.name}`);
    names.add(p.name);
  }
  return list;
}

export function parseArgs(argv) {
  const pos = [];
  let out = DEFAULT_OUT;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') { out = argv[++i]; if (!out) throw new Error('--out braucht einen Ordner'); } else pos.push(argv[i]);
  }
  if (pos.length !== 2) throw new Error('Aufruf: <szene.svg> <presets.json> [--out <Ordner>]');
  return { svgPath: pos[0], presetsPath: pos[1], out };
}

async function main() {
  const { svgPath, presetsPath, out } = parseArgs(process.argv.slice(2));
  const svg = await readFile(svgPath, 'utf8');
  const presets = validatePresets(JSON.parse(await readFile(presetsPath, 'utf8')));
  const dir = resolve(out);
  await mkdir(dir, { recursive: true });
  const { chromium } = createRequire(import.meta.url)('playwright');
  const browser = await chromium.launch();
  try {
    for (const p of presets) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 680 } });
      await page.setContent(`<body style="margin:0;background:#000">${recolor(svg, p).replace(/<svg /, '<svg style="display:block;width:1280px;height:auto" ')}</body>`);
      await page.screenshot({ path: join(dir, previewName(p)) });
      await page.close();
    }
  } finally { await browser.close(); }
  await writeFile(join(dir, 'index.html'), `<!doctype html><meta charset="utf-8"><title>Farbvorschau</title><body style="background:#222;color:#eee;font:14px sans-serif">${presets.map((p) => `<h3>${p.name}</h3><img src="${previewName(p)}" width="640">`).join('')}`);
  console.log(`${presets.length} Vorschau(en) in ${dir}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
