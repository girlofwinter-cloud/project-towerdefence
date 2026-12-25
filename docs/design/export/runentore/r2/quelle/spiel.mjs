// Spielszene aus der r2-Quelle erzeugen: node scene.mjs && node spiel.mjs
import fs from 'fs';
const D = new URL('../', import.meta.url).pathname;
const M = new URL('../../../../../../src/scenes/runentore-scene.js', import.meta.url).pathname;
let js = fs.readFileSync(M, 'utf8');
const svg = fs.readFileSync(D + 'runentore-scene.svg', 'utf8').trim();
js = js.replace(/export const RUNENTORE_SCENE = "(?:[^"\\]|\\.)*";/, () => `export const RUNENTORE_SCENE = ${JSON.stringify(svg)};`);
fs.writeFileSync(M, js);
