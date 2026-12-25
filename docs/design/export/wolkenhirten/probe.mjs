// Bilder mit den echten Zeichenfunktionen des Spiels: Szene, Volk, Kartenmodul, Türme, Gegner. Port 8230.
import fs from 'fs'; import http from 'http'; import path from 'path';
const R = '/private/tmp/claude-501/s/470520097575/scratchpad/bau7/', D = '/private/tmp/claude-501/s/470520097575/scratchpad/designs/';
const { chromium } = await import('/Users/yuki/project-towerdefence/node_modules/playwright/index.mjs');
const MAP = { stuhl: ['sechster-stuhl', 'sechster-stuhl', 'sechster-stuhl/r2', 'sechster-stuhl-r3'], pruefung: ['pruefung-der-fuenf', 'pruefung-der-fuenf', 'pruefung-der-fuenf/r4', 'pruefung-der-fuenf-r5'], orogas: ['orogas', 'orogas-klopft', 'orogas-klopft/r3', 'orogas-klopft-r4'] };
const only = process.argv[2] ? process.argv[2].split(',') : Object.keys(MAP);
const srv = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/x.html') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><meta charset="utf-8"><body style="margin:0;overflow:hidden">'); }
  const f = u.startsWith('/d/') ? path.join(D, u.slice(3)) : path.join(R, u); fs.readFile(f, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': /\.(m?js)$/.test(u) ? 'text/javascript' : u.endsWith('.svg') ? 'image/svg+xml' : 'application/json' }); r.end(b); }); }).listen(8230);
const b = await chromium.launch();
try {
  const pg = await b.newPage(); pg.on('pageerror', (e) => console.log('ERR', e.message)); pg.on('console', (m) => m.type() === 'error' && console.log('CON', m.text()));
  await pg.goto('http://localhost:8230/x.html');
  for (const k of only) {
    const [id, name, alt, out] = MAP[k];
    const res = await pg.evaluate(async ({ k, id, name, alt, out }) => {
      await import('/src/maps/index.js');
      const { createGame } = await import('/src/game.js'); const { MAPS, DRAFT_MAPS } = await import('/src/config.js');
      const { drawTowerFigure } = await import('/src/render-towers.js'); const { AKT3_SVG } = await import('/src/figures-akt3.js');
      const { figureSet } = await import('/src/figure-sprites.js'); const { pose } = await import('/d/wolkenhirten/akteure.mjs'); const { F } = await import('/d/wolkenhirten/volk.mjs');
      const art = k === 'orogas' ? await import('/src/painted-orogas.js') : (await import(`/src/painted-${id}.js`)).default;
      const load = async (u) => { const i = new Image(); i.src = u; await i.decode(); return i; };
      const neu = await load(`/d/${out}/${name}-scene.svg`), old = await load(`/docs/design/export/${alt}/${name}-scene.svg`);
      const A = (await (await fetch(`/d/${out}/${name}-positions.json`)).json()).leben;
      const foes = {}; for (const n of ['hoplit', 'zentaur', 'golem', 'amazone', 'minotaur', 'satyr', 'talos', 'cerberus', 'medusa', 'zyklop', 'harpyie', 'hydra']) { const f = AKT3_SVG[n]; if (f) foes[n] = [f, await load('data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f.w} ${f.h}" width="${f.w * 3}" height="${f.h * 3}">${f.svg}</svg>`))]; }
      const names = Object.keys(foes);
      const cfg = MAPS[id] ?? DRAFT_MAPS[id];
      const set = figureSet(F, { step: 0.5, max: 4 });
      const blocked = new Set((cfg.obstacles ?? []).map(String));
      const wege = cfg.paths ?? [cfg.waypoints]; const weg = new Set(); const punkte = [];
      for (const w of wege) { let rest = 20; for (let i = 1; i < w.length; i++) { const [a, c] = [w[i - 1], w[i]]; const len = Math.max(Math.abs(c[0] - a[0]), Math.abs(c[1] - a[1])); for (let n = 0; n <= len; n++) weg.add([a[0] + Math.sign(c[0] - a[0]) * n, a[1] + Math.sign(c[1] - a[1]) * n].join()); const px = len * 40; for (; rest < px; rest += 44) { const x = 70 + 40 * (a[0] + (c[0] - a[0]) * rest / px), y = 70 + 40 * (a[1] + (c[1] - a[1]) * rest / px); if (x > 40 && x < 860 && y > 40 && y < 620) punkte.push([x, y]); } rest -= px; } }
      const types = ['arrow', 'cannon', 'frost', 'sniper', 'lightning']; const towers = [];
      for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) { if (weg.has(c + ',' + r) || blocked.has(c + ',' + r)) continue; let nah = false; for (let dc = -1; dc <= 1; dc++) for (let dr = -1; dr <= 1; dr++) nah ||= weg.has(c + dc + ',' + (r + dr)); if (nah && (c * 3 + r * 5) % 4 !== 0) towers.push({ type: types[(c * 7 + r * 3) % 5], level: 1 + ((c + r) % 3), x: 70 + c * 40, y: 70 + r * 40, angle: 0, branch: null, stunned: 0 }); }
      const shot = (W, H, { neuJa = true, t = 3.4, wave = false, gegner = false, turm = false, clip = null, scale = 1, knockAge = Infinity, grid = false } = {}) => {
        const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d');
        if (clip) ctx.setTransform(scale, 0, 0, scale, -clip[0] * scale, -clip[1] * scale); else { const s = H / 660; ctx.setTransform(s, 0, 0, s, W / 2 - 450 * s, 0); }
        ctx.drawImage(neuJa ? neu : old, -340, -10, 1580, 680);
        const state = createGame({ mapId: id, mode: 'normal' }); state.status = 'running'; state.towers = []; state.ext ??= {}; if (wave) { state.waveActive = true; state.wave = 3; }
        const view = { t, reduced: false, compact: false, ui: {} };
        const below = () => { ctx.save(); ctx.translate(50, 50); if (k === 'orogas') art.drawOrogasMotion(ctx, state, t, false, false); else art.below(ctx, state, view); ctx.restore(); };
        const side = () => { ctx.save(); ctx.translate(50, 50); if (k === 'orogas') art.drawOrogasMotion(ctx, state, t, false, false, true); else art.side?.(ctx, state, view); ctx.restore(); };
        below(); side();
        if (neuJa) { set.setResolution(ctx); for (const a of A) { if (wave && a.hide) continue; const q = pose(a, t, knockAge); if (!(q.al > 0)) continue; set.draw(ctx, q.fig, q.x, q.y, { s: q.s, sx: q.s * q.sx, sy: q.s * q.sy, rot: q.rot * Math.PI / 180, alpha: q.al }, () => true); } }
        if (turm) { ctx.save(); for (const tw of [...towers].sort((p, q) => p.y - q.y)) drawTowerFigure(ctx, tw, 0, 0, true); ctx.restore(); }
        if (gegner) punkte.map(([x, y], i) => [names[(i * 5) % names.length], x, y]).sort((p, q) => p[2] - q[2]).forEach(([n, x, y]) => { const [f, img] = foes[n]; const w = f.w * .68, h = f.h * .68; ctx.drawImage(img, x - w / 2, y + 14 - h, w, h); });
        if (k !== 'orogas') { ctx.save(); ctx.translate(50, 50); art.above(ctx, state, view); ctx.restore(); } else { ctx.save(); ctx.translate(50, 50); art.drawOrogasOver(ctx, state, t, false, false); ctx.restore(); }
        if (grid) { ctx.strokeStyle = 'rgba(40,20,10,.35)'; ctx.lineWidth = 1; ctx.beginPath(); for (let c = 0; c <= 20; c++) { ctx.moveTo(50 + c * 40, 50); ctx.lineTo(50 + c * 40, 610); } for (let r = 0; r <= 14; r++) { ctx.moveTo(50, 50 + r * 40); ctx.lineTo(850, 50 + r * 40); } ctx.stroke(); }
        return cv.toDataURL('image/png');
      };
      const o = {};
      o['vorschau-1280'] = shot(1280, 800); o['vorschau-844'] = shot(844, 390);
      o['quelle/v1920'] = shot(1920, 1080); o['quelle/v2560'] = shot(2560, 1440);
      o['gegner-probe'] = shot(1512, 924, { clip: [-90, 0, 1080, 660], scale: 1.4, wave: true, gegner: true, turm: true });
      o['turm-probe'] = shot(1512, 924, { clip: [-90, 0, 1080, 660], scale: 1.4, turm: true, grid: true });
      o['quelle/z-links'] = shot(750, 1170, { clip: [-270, 120, 300, 468], scale: 2.5 });
      o['quelle/z-feld'] = shot(1800, 1320, { clip: [40, 40, 820, 600], scale: 2.2 });
      if (k === 'orogas') o['quelle/schreck'] = shot(1280, 800, { wave: true, knockAge: .25 });
      { const base = shot; const ov = (kampf) => { const cv = document.createElement('canvas'); cv.width = 1580; cv.height = 680; const ctx = cv.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 340, 10);
        const state = createGame({ mapId: id, mode: 'normal' }); state.status = 'running'; state.towers = []; state.ext ??= {}; const view = { t: 0, reduced: false, compact: false, ui: {} };
        if (!kampf) { ctx.translate(50, 50); if (k === 'orogas') { art.drawOrogasMotion(ctx, state, 0, false, false); art.drawOrogasMotion(ctx, state, 0, false, false, true); } else { art.below(ctx, state, view); art.side?.(ctx, state, view); art.above(ctx, state, view); } }
        else { for (const tw of [...towers].sort((p, q) => p.y - q.y)) drawTowerFigure(ctx, tw, 0, 0, true); punkte.map(([x, y], i) => [names[(i * 5) % names.length], x, y]).sort((p, q) => p[2] - q[2]).forEach(([n, x, y]) => { const [f, img] = foes[n]; const w = f.w * .68, h = f.h * .68; ctx.drawImage(img, x - w / 2, y + 14 - h, w, h); }); }
        return cv.toDataURL('image/png'); };
        o['quelle/ov-unten'] = ov(false); o['quelle/ov-kampf'] = ov(true); }
      const bisher = shot(960, 600, { neuJa: false }), jetzt = shot(960, 600);
      const c = document.createElement('canvas'); c.width = 1928; c.height = 632; const x = c.getContext('2d'); x.fillStyle = '#2b1a10'; x.fillRect(0, 0, 1928, 632); x.fillStyle = '#fff6e0'; x.font = '700 22px system-ui'; x.fillText('Bisher', 4, 24); x.fillText('Neu (Wolkenhirten)', 972, 24); x.drawImage(await load(bisher), 0, 32); x.drawImage(await load(jetzt), 968, 32);
      o.vergleich = c.toDataURL('image/png');
      return { o, tuerme: towers.length, gegner: punkte.length };
    }, { k, id, name, alt, out });
    for (const [n, u] of Object.entries(res.o)) fs.writeFileSync(D + out + '/' + n + '.png', Buffer.from(u.split(',')[1], 'base64'));
    console.log(out, 'Tuerme', res.tuerme, 'Gegner', res.gegner);
  }
} finally { await b.close(); srv.close(); }
