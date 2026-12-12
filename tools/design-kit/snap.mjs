import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export function parseArgs(args) {
  const [svg, png, ...values] = args;
  if (!/\.svg$/i.test(svg) || !/\.png$/i.test(png) || ![0, 4, 5].includes(values.length)) {
    throw new Error('Aufruf: node tools/design-kit/snap.mjs bild.svg bild.png [x y breite höhe [faktor]]');
  }
  if (!values.length) return { svg, png };
  const [x, y, w, h, scale = 1] = values.map(Number);
  const width = Math.round(w * scale);
  const height = Math.round(h * scale);
  if (values.some(v => !v.trim() || !Number.isFinite(Number(v))) || scale <= 0 ||
      ![width, height].every(n => Number.isSafeInteger(n) && n > 0)) {
    throw new Error('Ungültiger Ausschnitt. Faktor und gerundete Pixelmaße müssen positiv sein.');
  }
  return { svg, png, crop: { viewBox: [x, y, w, h].join(' '), width, height } };
}

async function snap({ svg, png, crop }) {
  const source = await readFile(svg, 'utf8');
  const { chromium } = await import('playwright');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(`<body style="margin:0">${source}</body>`);
    const viewport = await page.evaluate(crop => {
      const root = document.querySelector('body > svg');
      if (!root) throw new Error('SVG-Wurzel fehlt.');
      if (crop) {
        for (const [key, value] of Object.entries(crop)) root.setAttribute(key, value);
      }
      const { width, height } = root.getBoundingClientRect();
      return { width: Math.round(width), height: Math.round(height) };
    }, crop);
    await page.setViewportSize(viewport);
    await page.screenshot({ path: png });
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await snap(parseArgs(process.argv.slice(2)));
}
