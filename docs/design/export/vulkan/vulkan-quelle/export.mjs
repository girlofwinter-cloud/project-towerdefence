// Baut alle Exportdateien: node export.mjs <ausgabeordner> (z. B. ../ = docs/design/export/vulkan)
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
execFileSync('node', ['scene.mjs', `${out}/vulkan-scene.svg`, `${out}/_a.json`, `${out}/vulkan-bruecke.svg`], { stdio: 'inherit' });
execFileSync('node', ['figuren.mjs', `${out}/_fig`], { stdio: 'inherit' });
fs.rmSync(`${out}/vulkan-figures`, { recursive: true, force: true }); fs.renameSync(`${out}/_fig`, `${out}/vulkan-figures`);
execFileSync('node', ['motion.mjs', `${out}/_m`], { stdio: 'inherit' });
fs.copyFileSync(`${out}/_m/vulkan-motion.json`, `${out}/vulkan-motion.json`);
const m = JSON.parse(fs.readFileSync(`${out}/vulkan-motion.json`, 'utf8')); const used = new Set(Object.keys(m.figuren));
for (const f of fs.readdirSync(`${out}/vulkan-figures`)) if (!used.has(f.replace('.svg', ''))) fs.rmSync(`${out}/vulkan-figures/${f}`);
fs.rmSync(`${out}/_m`, { recursive: true, force: true }); fs.rmSync(`${out}/_a.json`, { force: true });
