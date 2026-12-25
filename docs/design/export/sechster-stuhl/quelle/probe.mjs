// Turm-Blatt aus src/render-towers.js, Turm-Probe, Gegner-Probe, Vorschauen, Mechanik-Kontaktbogen
import fs from 'fs'; import http from 'http'; import path from 'path';
import { scene, wrap, D, HIND, WP, GOD, cx, cy } from './gen.mjs';
import { writeFigures, still, chairState, put } from './fig.mjs';
import { shots, view, chromium, REPO } from './shot.mjs';
writeFigures();
const sv = scene();
fs.writeFileSync(D + 'sechster-stuhl-scene.svg', wrap(sv));
// Kachel-Pruefung
const pathT = new Set(); for (let i = 1; i < WP.length; i++) { let [c, r] = WP[i - 1]; const [c1, r1] = WP[i]; const dc = Math.sign(c1 - c), dr = Math.sign(r1 - r); for (;;) { if (c >= 0 && c < 20 && r >= 0 && r < 14) pathT.add(c + ',' + r); if (c === c1 && r === r1) break; c += dc; r += dr; } }
const all = HIND.flatMap((n) => n.kacheln), obs = new Set(all.map((k) => k.join()));
const seats = Object.values(GOD).map((g) => g.tile.join());
if (obs.size !== all.length) throw new Error('Hindernis doppelt');
if (all.some(([c, r]) => c < 0 || c > 19 || r < 0 || r > 13 || pathT.has(c + ',' + r))) throw new Error('Hindernis auf Weg/ausserhalb');
if (seats.some((k) => obs.has(k) || pathT.has(k))) throw new Error('Stuhl gesperrt');
const info = { wegkacheln: pathT.size, hindernisKacheln: obs.size, freieBauplaetze: 280 - pathT.size - obs.size, davonStuehle: 6 };
console.log(info);
fs.writeFileSync(D + 'hindernisse.json', JSON.stringify({ ...info, gruppen: HIND }).replace(/\{"name"/g, '\n{"name"'));
// Tuerme
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8">'); } fs.readFile(path.join(REPO, u), (e, b) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': u.endsWith('.json') ? 'application/json' : 'text/javascript' }); r.end(b); } }); }).listen(0);
const b = await chromium.launch();
const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message));
await pg.goto(`http://localhost:${srv.address().port}/x.html`);
const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning'];
// Blatt: je Turm 80x100, Kachelmitte bei (40,68), 3-fach
const res = await pg.evaluate(async ({ types }) => {
  const m = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
  const one = (type, level) => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 300; const ctx = cv.getContext('2d'); ctx.scale(3, 3); m.drawTowerFigure(ctx, { type, level, branch: null, x: 40, y: 68, angle: 0 }, 0, 0, true); return cv.toDataURL('image/png'); };
  const sheet = document.createElement('canvas'); sheet.width = 1200; sheet.height = 300; const sc = sheet.getContext('2d'); sc.scale(3, 3);
  types.forEach((type, i) => m.drawTowerFigure(sc, { type, level: 2, branch: null, x: 40 + i * 80, y: 68, angle: 0 }, 0, 0, true));
  return { one: Object.fromEntries(types.flatMap((t) => [1, 2, 3].map((l) => [t + l, one(t, l)]))), sheet: sheet.toDataURL('image/png'), figs: AKT3_SVG };
}, { types });
srv.close();
fs.writeFileSync(D + 'quelle/_tuerme.png', Buffer.from(res.sheet.split(',')[1], 'base64'));
fs.writeFileSync(D + 'quelle/_gegner.json', JSON.stringify(res.figs));
const tw = (type, level, c, r) => `<image href="${res.one[type + level]}" x="${cx(c) - 40}" y="${cy(r) - 68}" width="80" height="100"/>`;
const around = new Map();
for (const [c, r] of all) for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) { const cc = c + dc, rr = r + dr, k = cc + ',' + rr; if (cc < 0 || cc > 19 || rr < 0 || rr > 13 || pathT.has(k) || obs.has(k)) continue; around.set(k, [cc, rr]); }
const list = [...around.values()].sort((a, b) => a[1] - b[1]);
const towers = list.map(([c, r], i) => { const s = Object.values(GOD).find((g) => g.tile[0] === c && g.tile[1] === r); return tw(s?.tower ?? types[(i * 7 + r) % 5], 1 + ((i + c) % 3), c, r); }).join('');
let grid = ''; for (let c = 0; c <= 20; c++) grid += `M${50 + c * 40} 50V610`; for (let r = 0; r <= 14; r++) grid += `M50 ${50 + r * 40}H850`;
const gridSvg = `<path d="${grid}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width="1"/>`;
const red = all.map(([c, r]) => `<rect x="${50 + c * 40 + 2}" y="${50 + r * 40 + 2}" width="36" height="36" fill="none" stroke="#ff3050" stroke-opacity=".75" stroke-width="1.5"/>`).join('');
// Gegner
const F = res.figs;
const at = (n, x, y) => { const f = F[n], k = .68, w = f.w * k, h = f.h * k; return `<svg x="${x - w / 2}" y="${y + 14 - h}" width="${w}" height="${h}" viewBox="0 0 ${f.w} ${f.h}" overflow="visible">${f.svg}</svg>`; };
const names = ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'medusa', 'zyklop', 'harpy', 'talos', 'hydra', 'orakel', 'heilpriesterin', 'cerberus'].filter((n) => F[n]?.svg);
const spots = []; for (let x = -10; x <= 690; x += 58) spots.push([x, cy(3)]); for (let y = 250; y <= 490; y += 56) spots.push([cx(16), y]); for (let x = 650; x >= 200; x -= 60) spots.push([x, cy(11)]); spots.push([cx(3), 450], [cx(3), 398], [cx(4), cy(7)], [cx(5), cy(7)]);
const enemies = spots.map(([x, y], i) => [names[i % names.length], x, y]).sort((a, b) => a[2] - b[2]).map((e) => at(...e)).join('');
const full = sv + still();
const mech = chairState('anemor', 'passend') + chairState('selandra', 'passend') + chairState('brontar', 'passend');
const demoT = tw('arrow', 2, 7, 5) + tw('frost', 1, 10, 5) + tw('sniper', 2, 7, 9) + tw('lightning', 2, 10, 9);
const demo = full + mech + chairState('pyrrheus', 'matt') + demoT + chairState('chionea', 'frei') + chairState('orogas', 'frei');
await shots([
  { svg: wrap(full), out: D + 'quelle/_voll.png' },
  { svg: wrap(demo + enemies.slice(0)), out: D + 'vorschau-1280.png', ...view(1280, 800) },
  { svg: wrap(demo + enemies), out: D + 'vorschau-844.png', ...view(844, 390) },
  { svg: wrap(demo), out: D + 'quelle/_v1920.png', ...view(1920, 1080) },
  { svg: wrap(demo), out: D + 'quelle/_v2560.png', ...view(2560, 1440) },
  { svg: wrap(full + towers + red + gridSvg), out: D + 'turm-probe.png', clip: [-10, -10, 920, 680], scale: 1.4 },
  { svg: wrap(full + enemies), out: D + 'gegner-probe.png', clip: [-20, -10, 920, 680], scale: 1.4 },
], b);
// Mechanik-Kontaktbogen
const ids = Object.keys(GOD);
const cell = (id, state0, turm) => { const state = id === 'orogas' && state0 === 'matt' ? 'passend' : state0; const [c, r] = GOD[id].tile, x = cx(c), y = cy(r); let over = state === 'ende' ? put('strahlen', x, y) + put('ring-orogas', x, y) + put('orogas', x, y) : state === 'frei' ? chairState(id, 'frei') : (state === 'passend' ? put('ring-' + id, x, y) : chairState(id, 'matt')) + tw(turm, 2, c, r) + (state === 'passend' ? put('fx-' + id, x, y) : ''); return { x, y, svg: wrap(sv + over) }; };
const other = (id) => types[(types.indexOf(GOD[id].tower) + 2) % 5];
const rows = [['frei'], ['passend'], ['matt']].map(([st]) => ids.map((id) => ({ ...cell(id, st, st === 'passend' ? GOD[id].tower ?? 'cannon' : id === 'orogas' ? 'sniper' : other(id)), label: `${GOD[id].name}: ${id === 'orogas' ? { frei: 'frei (staubig)', passend: 'jeder Turm', matt: 'jeder Turm' }[st] : st === 'matt' ? 'falscher Turm' : st}` })));
rows.push([{ ...cell('orogas', 'ende'), label: 'Ende: Turm weg, Orogas sitzt' }]);
const p2 = await b.newPage({ viewport: { width: 1440, height: 1040 } });
const crops = [];
for (const [ri, row] of rows.entries()) for (const [ci, c] of row.entries()) { const big = c.label.startsWith('Ende'); await p2.setViewportSize({ width: big ? 480 : 240, height: big ? 480 : 240 }); const w = big ? 200 : 100; await p2.setContent(`<body style="margin:0">${c.svg.replace(/viewBox="[^"]*" width="\d+" height="\d+"/, `viewBox="${c.x - w / 2} ${c.y - w * (big ? .65 : .56)} ${w} ${w}" width="${big ? 480 : 240}" height="${big ? 480 : 240}"`)}</body>`); crops.push({ x: ci * 240, y: ri * 270, big, label: c.label, png: (await p2.screenshot()).toString('base64') }); }
await p2.setViewportSize({ width: 1440, height: 1320 });
await p2.setContent(`<body style="margin:0;background:#1d1a40;width:1440px;height:1320px;position:relative;font:bold 14px sans-serif;color:#fff0d0">${crops.map((c) => `<div style="position:absolute;left:${c.x}px;top:${c.y}px;text-align:center;width:${c.big ? 480 : 240}px"><img src="data:image/png;base64,${c.png}" style="display:block;border:2px solid #000;box-sizing:border-box;width:100%">${c.label}</div>`).join('')}</body>`);
await p2.screenshot({ path: D + 'mechanik.png' });
await b.close();
