// Baut alle Exportdateien: node export.mjs <ausgabeordner>  (eiswelt/ und eiswelt-albtraum/)
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const out = process.argv[2];
for (const d of ['eiswelt', 'eiswelt-albtraum']) fs.mkdirSync(`${out}/${d}`, { recursive: true });
execFileSync('node', ['scene.mjs', `${out}/eiswelt/eiswelt-scene.svg`, `${out}/_a.json`], { stdio: 'inherit' });
execFileSync('node', ['scene.mjs', `${out}/eiswelt-albtraum/eiswelt-albtraum-scene.svg`, `${out}/_an.json`, 'nm'], { stdio: 'inherit' });
execFileSync('node', ['figuren.mjs', `${out}/_fig`], { stdio: 'inherit' });
fs.cpSync(`${out}/_fig/eiswelt-figures`, `${out}/eiswelt/eiswelt-figures`, { recursive: true });
fs.cpSync(`${out}/_fig/eiswelt-albtraum-figures`, `${out}/eiswelt-albtraum/eiswelt-albtraum-figures`, { recursive: true });
execFileSync('node', ['motion.mjs', `${out}/_m`], { stdio: 'inherit' });
fs.copyFileSync(`${out}/_m/eiswelt-motion.json`, `${out}/eiswelt/eiswelt-motion.json`);
fs.copyFileSync(`${out}/_m/eiswelt-albtraum-motion.json`, `${out}/eiswelt-albtraum/eiswelt-albtraum-motion.json`);

// ungenutzte Figuren entfernen (nur was die Positionsliste nennt)
for (const [d, p] of [['eiswelt', 'eiswelt'], ['eiswelt-albtraum', 'eiswelt-albtraum']]) {
  const m = JSON.parse(fs.readFileSync(`${out}/${d}/${p}-motion.json`, 'utf8')); const used = new Set(Object.keys(m.figuren));
  for (const f of fs.readdirSync(`${out}/${d}/${p}-figures`)) if (!used.has(f.replace('.svg', ''))) fs.rmSync(`${out}/${d}/${p}-figures/${f}`);
}
