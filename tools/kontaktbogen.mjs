// B-296: Rand-Kontaktbogen. Screenshots einer Karte (Normal und Albtraum) bei vier Fenstergrößen auf einer HTML-Seite.
// Aufruf: node tools/kontaktbogen.mjs <kartenId> [--out <Ordner>]   (npm run kontaktbogen -- pirates)
// Standard-Ordner: kontaktbogen/ (in .gitignore). Braucht Playwright (vorhanden, keine neue Abhängigkeit).
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { MAPS } from '../src/config.js';
import { mapSelectValue } from '../src/screens.js';

export const SIZES = [[844, 390], [1280, 800], [1920, 1080], [2560, 1440]];
export const DEFAULT_OUT = 'kontaktbogen';

// Argumente: Karten-Id und optional --out <Ordner>. Wirft bei fehlender oder unbekannter Karte.
export function parseArgs(argv, maps = MAPS) {
  let mapId = null, out = DEFAULT_OUT;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--out') {
      out = argv[++i];
      if (!out) throw new Error('--out braucht einen Ordner');
    } else if (!mapId) mapId = argv[i];
    else throw new Error(`Unerwartetes Argument: ${argv[i]}`);
  }
  if (!mapId) throw new Error(`Karten-Id fehlt. Möglich: ${Object.keys(maps).join(', ')}`);
  if (!maps[mapId]) throw new Error(`Unbekannte Karte "${mapId}". Möglich: ${Object.keys(maps).join(', ')}`);
  return { mapId, out };
}

// Modi je Karte: Albtraum nur, wenn die Karte einen hat (Flag noNightmare)
export const modesFor = (map) => (map.noNightmare ? ['normal'] : ['normal', 'nightmare']);
export const shotName = (mapId, mode, [w, h]) => `${mapId}-${mode}-${w}x${h}.png`;

// Bogen als HTML: je Modus eine Zeile, Bilder nebeneinander (auf ein Drittel verkleinert, Zeile scrollt seitwärts)
export function sheetHtml(mapId, modes, sizes = SIZES) {
  const rows = modes.map((mode) => `<h2>${mode === 'nightmare' ? 'Albtraum' : 'Normal'}</h2><div class="row">${sizes.map((s) =>
    `<figure><figcaption>${s[0]}x${s[1]}</figcaption><img src="${shotName(mapId, mode, s)}" width="${Math.round(s[0] / 3)}"></figure>`).join('')}</div>`).join('');
  return `<!doctype html><meta charset="utf-8"><title>Kontaktbogen ${mapId}</title><style>body{background:#222;color:#eee;font:14px sans-serif;margin:16px}.row{display:flex;gap:12px;align-items:flex-start;overflow-x:auto}figure{margin:0}img{display:block;border:1px solid #666}</style><h1>${mapId}</h1>${rows}`;
}

async function main() {
  const { mapId, out } = parseArgs(process.argv.slice(2));
  const { chromium } = createRequire(import.meta.url)('playwright');
  const { createServer } = await import('../scripts/serve.mjs');
  const dir = resolve(out);
  await mkdir(dir, { recursive: true });
  const server = createServer();
  await new Promise((r) => server.listen(0, r));
  const url = `http://localhost:${server.address().port}/?test`; // Testseite: alles frei, nichts gespeichert
  const browser = await chromium.launch();
  const modes = modesFor(MAPS[mapId]);
  try {
    for (const mode of modes) for (const size of SIZES) {
      const page = await browser.newPage({ viewport: { width: size[0], height: size[1] }, reducedMotion: 'reduce' });
      await page.goto(url);
      await page.waitForSelector('#test-panel');
      // Kartenauswahl im Band (Testmodus: je Karte auch "<Karte>:nightmare"), per Skript, weil sie bei kleinen Fenstern verdeckt sein kann
      await page.evaluate((v) => { const s = document.getElementById('map-select'); s.value = v; s.dispatchEvent(new Event('change')); }, mapSelectValue(mapId, mode));
      await page.waitForFunction(([id, m]) => window.__game().mapId === id && (window.__game().mode ?? m) === m, [mapId, mode]);
      await page.waitForTimeout(600);
      await page.screenshot({ path: join(dir, shotName(mapId, mode, size)) });
      await page.close();
    }
  } finally {
    await browser.close();
    server.close();
  }
  const file = join(dir, `bogen-${mapId}.html`);
  await writeFile(file, sheetHtml(mapId, modes));
  console.log(`Bogen: ${file}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main().catch((e) => { console.error(e.message); process.exit(1); });
