// Zeichnet den Spielzustand auf ein Canvas. Keine Spiel-Logik hier!
import { GHOST_SHOT_ALPHA, HALLS_GREY, COAST_GREY, GREY_GRAVEL, GREY_PIT, COLS, ROWS, TILE, WIDTH, HEIGHT, FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, TOWER_TYPES, MAPS, maxWavesFor, PAINTED_STYLE, ABILITIES, RANGE_STYLE, COVERAGE_PREVIEW, PIRATE_MOTION, RING_MENU, TUTORIAL, SELECT_RING, WATER_STYLE, LAVA_STYLE, ENEMY_STYLE, NM_ENEMY_STYLE, TUNNEL_STYLE, TOWER_HINT, BUILD_MARKS } from './config.js';
import { towerHintTile } from './hud.js';
import { towerStats, coveredPathTiles, enemyPath, tunnelExitWarnings, inBoatWater, buildRange, canBuild } from './game.js';
import { shd } from './draw-utils.js';
import { buildPaintedSvg, buildPaintedScene, rasterizePainted, canRasterize, extentOf, paletteFor } from './render-painted.js';
import { drawPetrifiedTower, drawStoneSign, drawStoneLabel } from './render-akt3.js';
import { drawTowerFigure, drawTowerBadge, towerFootY } from './render-towers.js';
import { drawPennant, drawTowerFireflies } from './render-daily.js';
import { recoilOffset } from './tower-fx.js';
import { drawEnemy, drawHealAura, enemyFootY, nmEnemyStyle } from './render-enemies.js';
import { drawGraveMounds } from './render-digger.js';
import { drawNecroAura } from './render-necro.js';
import { drawWailCharge, drawTowerStun } from './render-wail.js';
import { updateFx, shakeX, shakeY, drawProjectileFx, drawParticles, drawBossEntry, drawEffectUnder, drawEffectOver } from './render-fx.js';
import { beginMasterFx, drawMasterUnder, drawMasterOver, drawMasterTrails, displayLevel } from './render-master.js';
import { drawNightmareMotion, drawWarmLights } from './render-nightmare.js';
import { nightmareOf } from './nm-maps/index.js';
import { setHalo } from './sprites.js';
import { lavaGeometry, lavaGlowSpots, drawLavaGlow } from './render-lava.js';
import { drawXmasMotion } from './painted-weihnacht.js';
import { drawForkMotion } from './painted-fork.js';
import { buildMantaSprites, drawMantaMotion } from './painted-manta-motion.js';
import { drawMeadowMotion } from './painted-meadow.js';
import { drawCurseAir, drawCurseUnder, drawCurseOver } from './render-curse.js';
import { drawIceMotion } from './painted-ice.js';
import { drawVolcanoMotion } from './painted-volcano.js';
import { drawCaravanMotion, drawSandWind } from './painted-caravan.js';
import { drawGiantsMotion } from './painted-giants.js';
import { drawHallsMotion, drawHallsOver, strokeStretch } from './painted-hallen.js';
import { drawWindMotion } from './painted-windkreis.js';
import { drawOrogasMotion, drawOrogasOver } from './painted-orogas.js';
import { artOf } from './painted-maps.js';
import { drawCoastMotion, setCoastGhost, trackBoats, drawLandedBoats, drawBoatUnder, trackSplashes, drawSplashes } from './painted-coast.js';
import { rasterizeScene, drawPirateMotion, drawShark, sharkLeaps, sceneFor } from './painted-pirates.js';

// Stil 1: ganzer Canvas (Feld + Rand). Zeichnet den Rand und verschiebt das Feld um FRAME_MARGIN;
// render() selbst rechnet weiter in Feldkoordinaten (Eingabe: main.js zieht den Rand ab).
export function renderView(ctx, state, ui) {
  paintLook = nightOn(state, ui) ? 'nightmare' : 'normal';
  setCoastGhost(paintLook === 'nightmare'); // B-299: Geisterflotte im Albtraum
  if (!paintedFor(state, ctx)) drawFramePlain(ctx, state);
  ctx.save();
  ctx.translate(FRAME_MARGIN, FRAME_MARGIN);
  render(ctx, state, ui);
  drawFlagNumbers(ctx, state);
  ctx.restore();
}

// G5: Fahnen am Eingang je Karte (Box in Entwurfs-px, Feld ab 0,0); main.js macht sie klickbar (Wellenstart)
const flagCache = new Map();
// B-282: Handy-Layout (main.js): der obere Rand liegt außerhalb des Bildschirms, der Gong des Bergwerks wandert in den
// linken Rand (theme.painted.gong.compact, Rahmen-px) und wird dort über dem Bild gezeichnet
let flagCompact = false;
export function setFlagCompact(on) {
  flagCompact = !!on;
}
export function flagBoxes(state) {
  if (!MAPS[state.mapId]?.theme?.painted) return [];
  if (!flagCache.has(state.mapId)) flagCache.set(state.mapId, buildPaintedScene(state).flags);
  const flags = flagCache.get(state.mapId);
  return flagCompact ? flags.map((fl) => (fl.kind === 'gong' ? compactGong(fl, MAPS[state.mapId].theme.painted.gong) : fl)) : flags;
}
// Gong-Box im Handy-Layout (Entwurfs-px wie die Fahnen-Boxen, Feld ab 0,0), cache je Karte
const gongCache = new Map();
function compactGong(fl, G) {
  if (!gongCache.has(G)) {
    const k = TILE / PAINTED_STYLE.unit, [x0, y0, x1, y1] = G.compact.box;
    gongCache.set(G, { ...fl, compact: true, box: [x0, y0, x1, y1].map((v) => (v - FRAME_MARGIN) / k) });
  }
  return gongCache.get(G);
}
// Zahl der kommenden bzw. laufenden Welle auf der Fahne (Entwurf Z.117: x 50, y 45, 30 px, Kontur 5)
function drawFlagNumbers(ctx, state) {
  if (!paintedFor(state, ctx)) return;
  const n = String(Math.min(state.waveActive ? state.wave : state.wave + 1, maxWavesFor(state.mapId, state.mode)));
  const k = TILE / PAINTED_STYLE.unit;
  const disc = MAPS[state.mapId]?.theme?.painted?.pathKind === 'asphalt';
  for (const fl of flagBoxes(state)) {
    if (fl.kind === 'gong') { drawGong(ctx, n, MAPS[state.mapId].theme.painted, fl.compact); continue; }
    // B-333: Pirateninseln in Akt II: Zahl auf dem Tuch der zerfetzten Fahne (PIRATE_MOTION.nm.flag)
    if (paintLook === 'nightmare' && MAPS[state.mapId]?.theme?.painted?.scene === 'pirates') {
      const F = PIRATE_MOTION.nm.flag, z = F.number[2] / PAINTED_STYLE.flagNumber;
      ctx.save();
      ctx.translate(F.foot[0] - FRAME_MARGIN + F.number[0], F.foot[1] - FRAME_MARGIN + F.number[1]);
      ctx.scale(z, z);
      ctx.translate(-FLAG_NUMBER_AT[0], -FLAG_NUMBER_AT[1]);
      drawFlagNumber(ctx, n);
      ctx.restore();
      continue;
    }
    ctx.save();
    ctx.scale(k, k);
    ctx.translate(fl.tx, fl.ty);
    ctx.scale(fl.s, fl.s);
    drawFlagNumber(ctx, n, disc);
    ctx.restore();
  }
}
// Eine Wellenzahl in Fahnen-Koordinaten. disc: Grand-Prix-Ring (Karo-Tuch), dahinter ein voller Kreis in ink (Bauvorlage
// Karte-Rennstrecke: "Kreis ink, Zahl cream"), damit die Zahl auf dem Karo lesbar bleibt
export function drawFlagNumber(ctx, n, disc = false) {
  if (disc) {
    const [cx, cy, r] = PAINTED_STYLE.flagNumberDisc;
    ctx.fillStyle = '#2b1a10';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.font = `${PAINTED_STYLE.flagNumber}px "Lilita One", sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#2b1a10';
  ctx.fillStyle = '#fff3d2';
  ctx.strokeText(n, ...FLAG_NUMBER_AT);
  ctx.fillText(n, ...FLAG_NUMBER_AT);
}
const FLAG_NUMBER_AT = [50, 45]; // Grundlinie der Zahl in Fahnen-Entwurfs-px

// B-282: Wellenzahl auf dem Bronzegong (Bergwerk), Lage in Rahmen-px (theme.painted.gong); ctx steht im Feld (ab Rand).
// Im Handy-Layout (compact) steht der Gong im linken Rand: dann zeichnet ihn diese Funktion ganz (gleiche Form wie im Bild,
// Farben aus der Palette der Karte), sonst nur die Zahl auf dem gemalten Gong
function drawGong(ctx, n, pal, compact) {
  const G = pal.gong, C = pal.gongColors ?? pal.mine; // B-298: Küstenwache hat eigene Palette (gongColors)
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  if (compact) ctx.translate(G.compact.box[0] - G.box[0], G.compact.box[1] - G.box[1]);
  const [x0, y0, x1, y1] = G.box, [cx, cy, r] = G.disc;
  if (compact) {
    ctx.lineCap = 'round';
    const line = (pts, w, color) => {
      ctx.lineWidth = w;
      ctx.strokeStyle = color;
      ctx.beginPath();
      for (const [ax, ay, bx, by] of pts) { ctx.moveTo(ax, ay); ctx.lineTo(bx, by); }
      ctx.stroke();
    };
    const posts = [[x0 + 4, y0 + 2, x0 + 4, y1 - 2], [x1 - 4, y0 + 2, x1 - 4, y1 - 2]], beam = [[x0, y0 + 4, x1, y0 + 4]];
    line(posts, 4, C.ink);
    line(posts, 2, C.wood[1]);
    line(beam, 4.5, C.ink);
    line(beam, 2.5, C.wood[2]);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = C.gong;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = C.ink;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r - 5, 0, Math.PI * 2);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = C.gold;
    ctx.stroke();
  }
  ctx.font = `${G.number}px "Lilita One", sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.lineWidth = G.outline;
  ctx.strokeStyle = C.ink;
  ctx.fillStyle = C.cream;
  ctx.strokeText(n, cx, G.numberY);
  ctx.fillText(n, cx, G.numberY);
  ctx.restore();
}

// Einfacher dunkler Rahmen in Kartenfarbe (Rückfall, solange das Bild lädt)
function drawFramePlain(ctx, state) {
  ctx.fillStyle = shd(paletteFor(state.mapId).ground[2], 0.4);
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
}

// ---------- HiDPI: Maßstab der Hintergrund-Caches ----------
// Maßstab Canvas-Einheit -> Geräte-px aus der aktuellen Transformation (main.js setzt sie je Frame), auf 1/100 gerundet.
// Ohne getTransform (Node, Mock) gilt 1. Die Caches werden in genau diesem Maßstab gerastert (scharf bei jeder Pixeldichte).
export function bgScaleOf(ctx) {
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const s = m ? Math.hypot(m.a, m.b) : 1;
  return Number.isFinite(s) && s > 0 ? Math.min(4, Math.max(0.25, Math.round(s * 100) / 100)) : 1;
}
// Schlüssel eines Hintergrund-Cache: Karte (bzw. Weg) x Maßstab
export function bgCacheKey(id, scale) {
  return `${id}@${scale}`;
}

// ---------- Gemalter Hintergrund (Stil 1, theme.painted) ----------
// Je Karte die Szene einmal bauen und im Browser genau in Geräte-px des Canvas rastern (plus Seitenzonen, C-Abnahme 1);
// bis dahin (und in Node) zeichnet drawGroundPlain schlichte Kacheln. Ändert sich die Größe (Fenster, Monitor), wird erst nach
// PAINTED_STYLE.rasterDelay ms Ruhe neu gerastert; bis das neue Bild fertig ist, bleibt das alte (skaliert) sichtbar.
// Nur die aktuelle Karte wird behalten (neuestes Bild); beim Kartenwechsel werden die Raster der anderen freigegeben.
// Gleiche Größe: Ausschnitt 1:1 ohne Skalierung (schnell, scharf).
const paintedCache = new Map(); // mapId -> { status, canvas, key, size, loading, wantKey, wantSince, scene, look, failedKey }
// B-194: Look des gemalten Bilds ('normal' oder 'nightmare' = Albtraum bzw. Nacht-Look), gesetzt von renderView/render
let paintLook = 'normal';
const NO_EYES = [], NO_MARKS = {}; // feste Leer-Werte (Schlüssel-Cache der Bewegungsschicht)
// Karten im Cache (Tests: nach einem Kartenwechsel nur noch die aktuelle)
export function paintedCacheIds() {
  return [...paintedCache.keys()];
}
// Raster aller anderen Karten freigeben (Canvas auf 0x0, damit der Browser den Speicher sofort abgibt)
function releasePaintedExcept(id) {
  for (const [k, e] of paintedCache) {
    if (k === id) continue;
    if (e.canvas) { e.canvas.width = 0; e.canvas.height = 0; }
    e.loading = null; // laufende Rasterung verwerfen
    paintedCache.delete(k);
  }
}
export function paintedStatus(mapId) {
  return paintedCache.get(mapId)?.status ?? (MAPS[mapId]?.theme?.painted ? 'none' : 'off');
}
// Seitenzonen in Geräte-px je Seite (main.js meldet sie im Vollbild-Layout, sonst 0)
let paintedExt = { l: 0, t: 0, r: 0, b: 0 };
let motionExt = { l: 0, t: 0, r: 0, b: 0 }; // Seitenzonen in Spiel-px (= Rahmen-px) für Zusätze im Außenrand
export function setPaintedExtent(ext) {
  const e = extentOf(ext);
  paintedExt = { l: Math.round(e.l), t: Math.round(e.t), r: Math.round(e.r), b: Math.round(e.b) };
}
// Bewegung der Karte in den Seitenzonen (außerhalb des Canvas): gleiche Teilchen wie im Canvas, auf einer eigenen Ebene.
// ctx ist schon so transformiert, dass Canvas-Einheiten (ohne FRAME_MARGIN-Versatz, Feld ab 0,0) passen. Nur Zeichnen.
export function drawSideMotion(ctx, state, ui) {
  const painted = paintedCache.get(state.mapId);
  const look = nightOn(state, ui) ? 'nightmare' : 'normal';
  if (look !== 'nightmare' && painted?.status !== 'ready') return false;
  const scene = painted?.scene;
  drawNightmareMotion(ctx, state, now() / 1000, !!(ui && ui.reducedMotion), !!ui?.compactMotion, scene?.eyes ?? NO_EYES, scene?.marks ?? NO_MARKS, look, motionExt);
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'pirates') {
    drawPirateMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), sharkBiteOf(state), look); // B-289: Kringel im Rand
  }
  if (painted?.status === 'ready' && painted.sprites) drawMantaMotion(ctx, painted.sprites, now() / 1000, !!(ui && ui.reducedMotion)); // Manta Bay im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'coast' && painted?.status === 'ready') drawCoastMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), look === 'nightmare'); // B-298: Boote, Möwen, Rauch im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'fork' && painted?.status === 'ready') drawForkMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), look === 'nightmare'); // Erntefest: Mühle, Rauch, Fahnen, Lampions im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'meadow' && painted?.status === 'ready') drawMeadowMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), look === 'nightmare', !!ui?.compactMotion); // Wiese neu: Mühlrad, Schaukel, Falter, Glitzer im Rand
  if (state.curse && painted?.status === 'ready') drawCurseAir(ctx, state.curse, now() / 1000, !!(ui && ui.reducedMotion), !!ui?.compactMotion); // B-394: Fluch auch im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'ice' && painted?.status === 'ready') drawIceMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), look === 'nightmare', !!ui?.compactMotion); // Eiswelt neu: Frostfeuer, Orcas, Glitzer, Schnee im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'volcano' && painted?.status === 'ready') drawVolcanoMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), look === 'nightmare', !!ui?.compactMotion); // Vulkan neu: Lava-Fließen, Brücke, Drache, Funken im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'caravan' && painted?.status === 'ready') drawCaravanMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), motionExt); // Karawanenrast: Lichtkreise, Figuren, Sandtreiben im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'giants' && painted?.status === 'ready') drawGiantsMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion), motionExt); // Straße der Riesen: Figuren, Goldstaub, Sandtreiben im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'hallen' && painted?.status === 'ready') drawHallsMotion(ctx, state, now() / 1000, !!(ui && ui.reducedMotion), !!ui?.compactMotion, true); // Versunkene Hallen: Nebel, Funken im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'windkreis' && painted?.status === 'ready') drawWindMotion(ctx, state, now() / 1000, !!(ui && ui.reducedMotion), !!ui?.compactMotion, true); // Windkreis: Nebel, Glitzer im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'orogas' && painted?.status === 'ready') drawOrogasMotion(ctx, state, now() / 1000, !!(ui && ui.reducedMotion), !!ui?.compactMotion, true); // Orogas: Tor, Wolken, Lichter im Rand
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'orogas' && painted?.status === 'ready' && !(ui && ui.reducedMotion)) drawSandWind(ctx, now() / 1000, motionExt); // Sand wie in der Karawanenrast
  if (painted?.status === 'ready') artOf(state.mapId)?.side?.(ctx, state, artView(ui));
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'xmas' && painted?.status === 'ready') drawXmasMotion(ctx, now() / 1000, !!(ui && ui.reducedMotion)); // B-303b: Lichter, Nebel und Schnee im Rand
  return true;
}
// Fertiges Bild einer Karte samt Lage des Canvas darin (Geräte-px), für #backdrop in main.js; null solange keins da ist
export function paintedImage(mapId) {
  const e = paintedCache.get(mapId);
  if (e?.status !== 'ready') return null;
  return { canvas: e.canvas, key: e.key, look: e.look, ...e.size };
}
// Größe des Canvas in Geräte-px aus der aktuellen Transformation (1 je Canvas-Einheit ohne getTransform)
export function deviceSizeOf(ctx) {
  const s = bgScaleOf(ctx);
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const sy = m ? Math.hypot(m.c, m.d) : s;
  return { w: Math.round(VIEW_WIDTH * (m ? Math.hypot(m.a, m.b) : s)), h: Math.round(VIEW_HEIGHT * (Number.isFinite(sy) && sy > 0 ? sy : s)) };
}
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());
function paintedFor(state, ctx) {
  const id = state.mapId;
  if (!MAPS[id]?.theme?.painted) return null;
  let e = paintedCache.get(id);
  if (!e) {
    if (!canRasterize()) return null;
    releasePaintedExcept(id);
    e = { status: 'loading', canvas: null, key: null, size: null, loading: null, wantKey: null, wantSince: 0, scene: buildPaintedScene(state, paintLook), look: paintLook, failedKey: null };
    paintedCache.set(id, e);
  }
  // B-194: Moduswechsel (Albtraum, Nacht-Look): neue Szene, neu rastern (Schlüssel hängt am Look); altes Bild bleibt bis dahin
  if (e.look !== paintLook) { e.look = paintLook; e.scene = buildPaintedScene(state, paintLook); e.failedKey = null; e.loading = null; if (e.status === 'failed') e.status = 'loading'; }
  const { w, h } = deviceSizeOf(ctx);
  const x = paintedExt;
  motionExt = { l: (x.l * VIEW_WIDTH) / w, t: (x.t * VIEW_HEIGHT) / h, r: (x.r * VIEW_WIDTH) / w, b: (x.b * VIEW_HEIGHT) / h }; // B-287b/c: Spiel-px
  const key = `${bgCacheKey(id, `${w}x${h}`)}+${x.l},${x.t},${x.r},${x.b}+${e.look}`;
  // failedKey: diese Größe ist schon einmal gescheitert, nicht jedes Frame neu versuchen (erst wieder bei anderer Größe)
  if (e.status !== 'failed' && e.key !== key && e.loading !== key && e.failedKey !== key) {
    // Entprellen: erst rastern, wenn der Wunsch PAINTED_STYLE.rasterDelay ms besteht (ohne Bild sofort)
    if (e.wantKey !== key) { e.wantKey = key; e.wantSince = now(); }
    if (!e.canvas || now() - e.wantSince >= PAINTED_STYLE.rasterDelay || !e.key?.endsWith(`+${e.look}`)) {
      e.loading = key;
      const size = { w, h, l: x.l, t: x.t, r: x.r, b: x.b };
      const kx = VIEW_WIDTH / w, ky = VIEW_HEIGHT / h; // Geräte-px -> Spiel-px
      // B-289: Karten mit fertiger Szene-SVG (theme.painted.scene) zeichnen diese direkt, sonst gebaute Szene als Bild
      const sceneName = MAPS[id].theme.painted.scene && sceneFor(MAPS[id].theme.painted.scene, e.look); // B-291: Albtraum-Szene
      const full = { width: w + x.l + x.r, height: h + x.t + x.b };
      const split = MAPS[id].theme.painted.builder === 'manta' ? { sprites: [], top: '', defs: '', shared: '' } : null; // Manta Bay: bewegliche Teile getrennt
      const svgExt = { l: x.l * kx, t: x.t * ky, r: x.r * kx, b: x.b * ky };
      let sprites = null;
      (sceneName ? rasterizeScene(sceneName, full, size, e.scene.flags)
        : rasterizePainted(buildPaintedSvg(state, { scene: e.scene, ext: svgExt, split }), full))
        .then(async (cv) => {
          if (split && cv) {
            const k = 57 / TILE; // Spiel-px -> Entwurfs-px
            const view = { x: -(FRAME_MARGIN + svgExt.l) * k, y: -(FRAME_MARGIN + svgExt.t) * k, w: (VIEW_WIDTH + svgExt.l + svgExt.r) * k, h: (VIEW_HEIGHT + svgExt.t + svgExt.b) * k };
            sprites = await buildMantaSprites(split, view, cv);
          }
          return cv;
        })
        .then((cv) => {
          if (e.loading !== key) return; // inzwischen andere Größe angefordert
          e.loading = null;
          if (cv) { e.sprites = sprites; e.canvas = cv; e.key = key; e.size = size; e.status = 'ready'; e.failedKey = null; } else { e.failedKey = key; if (!e.canvas) e.status = 'failed'; }
        })
        .catch(() => { if (e.loading !== key) return; e.loading = null; e.failedKey = key; if (!e.canvas) e.status = 'failed'; });
    }
  }
  return e.status === 'ready' ? e : null;
}
// Bild zeichnen: passt die Größe, Ausschnitt 1:1 auf ganze Geräte-px (ohne Skalierung), sonst skaliert (Übergang)
function drawPainted(ctx, e) {
  const { w, h, l, t } = e.size;
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const cur = deviceSizeOf(ctx);
  if (m && m.b === 0 && m.c === 0 && cur.w === w && cur.h === h && typeof ctx.setTransform === 'function') {
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(e.canvas, l, t, w, h, Math.round(m.e - FRAME_MARGIN * m.a), Math.round(m.f - FRAME_MARGIN * m.d), w, h);
    ctx.restore();
  } else ctx.drawImage(e.canvas, l, t, w, h, -FRAME_MARGIN, -FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT);
}

// Angaben fürs Zeichnen der Kartenmodule: t = Uhr in s
const artView = (ui) => ({ t: now() / 1000, reduced: !!ui?.reducedMotion, compact: !!ui?.compactMotion, ui });

// Schilder der Sonderregeln (map-guide.js): dunkles Schild, antippbare mit goldenem Rand
function drawTags(ctx, tags) {
  if (!tags?.length) return;
  ctx.save();
  ctx.font = '14px "Lilita One", "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (const { x, y, text, tap } of tags) {
    const w = ctx.measureText(text).width + 16;
    const left = Math.max(2 - FRAME_MARGIN, Math.min(WIDTH + FRAME_MARGIN - w - 2, x - w / 2));
    ctx.beginPath();
    ctx.roundRect(left, y - 10, w, 20, 10);
    ctx.fillStyle = 'rgba(43,26,16,0.88)';
    ctx.fill();
    ctx.lineWidth = tap ? 2.5 : 1.5;
    ctx.strokeStyle = tap ? '#ffd469' : '#c9a574';
    ctx.stroke();
    ctx.fillStyle = tap ? '#ffe7a8' : '#fff4dc';
    ctx.fillText(text, left + w / 2, y + 1);
  }
  ctx.restore();
}

export function render(ctx, state, ui) {
  const reduced = !!(ui && ui.reducedMotion);
  paintLook = nightOn(state, ui) ? 'nightmare' : 'normal';
  setCoastGhost(paintLook === 'nightmare'); // B-299: Geisterflotte im Albtraum
  // Partikel aus dem Zustand ableiten (nur lesen), danach Shake-Versatz bestimmen.
  updateFx(state, reduced);
  const sx = shakeX();
  const sy = shakeY();
  const shaking = sx !== 0 || sy !== 0;
  drawGround(ctx, state, reduced, !!ui?.compactMotion, ui); // unverschoben, damit am Rand nichts durchscheint
  if (shaking) {
    ctx.save();
    // Screen-Shake: verschiebt nur die Zeichnung der Welt (Hover-Rahmen und Reichweite werden
    // mitverschoben, bleiben relativ zu den Tuermen also korrekt). Mausziel/Eingabe in main.js
    // rechnet mit Canvas-Koordinaten und ist davon unabhaengig.
    ctx.translate(sx, sy);
    drawGround(ctx, state, reduced, !!ui?.compactMotion, ui);
  }
  drawTunnels(ctx, state, reduced); // B-282: Stollen-Öffnungen und Verbindung (grauer Bau), Hinweis am Ausgang
  // B-194: Albtraum-Bewegung statt Tönung und Vignette, über dem Boden, unter allen Figuren.
  // B-261: im Normal-Look die Tagesliste (freundlich, glänzend), ohne warmes Turmlicht, nur über dem gemalten Bild
  // (die Lagen passen zu dessen See, Fluss und Lava; die flache Ersatzzeichnung bleibt ruhig)
  const painted = paintedCache.get(state.mapId);
  if (paintLook === 'nightmare' || painted?.status === 'ready') {
    const scene = painted?.scene;
    drawNightmareMotion(ctx, state, now() / 1000, reduced, !!ui?.compactMotion, scene?.eyes ?? NO_EYES, scene?.marks ?? NO_MARKS, paintLook, motionExt);
    if (paintLook === 'nightmare') drawWarmLights(ctx, state.towers);
  }
  // B-287b: Albtraum: Grubenlaterne am warnenden Ausgang über dem grünen Laternen-Glow der Bewegung
  if (paintLook === 'nightmare' && MAPS[state.mapId]?.theme?.painted?.tunnelGates) {
    drawGateLanterns(ctx, tunnelExitWarnings(state), reduced, nightmareOf(state.mapId).gateLamps || []);
  }
  drawBuildMarks(ctx, state, ui);
  drawHover(ctx, state, ui);
  for (const e of state.enemies) if (!e.hidden) drawHealAura(ctx, e, state.time);
  for (const e of state.enemies) if (!e.hidden) drawNecroAura(ctx, e, state.time, reduced); // B-180: Boden-Aura unter allen Figuren
  // B-214: Klagegeist-Farbe (Albtraum: Augenfarbe des Gegner-Stils), Vorwarn-Ring unter den Figuren
  const nmStyle = nmEnemyStyle(state.mapId, nightOn(state, ui));
  const wailGlow = nmStyle && Object.hasOwn(NM_ENEMY_STYLE, nmStyle) ? NM_ENEMY_STYLE[nmStyle].eye : ENEMY_STYLE.wail.glow;
  for (const e of state.enemies) if (e.type === 'wail' && !e.hidden) drawWailCharge(ctx, e, state.time, wailGlow);
  if (!(state.bowls && painted?.status === 'ready')) drawBowls(ctx, state); // B-398: grauer Bau, solange die Szene lädt
  drawGraveMounds(ctx, state, reduced, nmEnemyStyle(state.mapId, nightOn(state, ui))); // B-213: Grabhügel über dem Weg
  drawBossEntry(ctx);
  // Explosionen und Rauch unter den Figuren, damit sie keine Figur verdecken (B-068)
  beginMasterFx(state);
  drawMasterUnder(ctx, state, reduced); // B-173/B-174: Eis- und Brandflächen, Gewitter-Ankündigung, Reif
  for (const fx of state.effects) drawEffectUnder(ctx, fx, reduced, wailGlow);
  drawCurseUnder(ctx, state, reduced); // B-394
  drawParticles(ctx, true);
  // Stil 1: Türme und Gegner nach Fußpunkt sortiert (weiter unten = davor), Stufenmarken danach
  drawFigures(ctx, state, ui);
  // B-289: springender Hai über den Gegnern (Zuschnappen sichtbar)
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'pirates' && sharkLeaps(sharkBiteOf(state), reduced)) drawShark(ctx, now() / 1000, reduced, sharkBiteOf(state), paintLook);
  for (const t of state.towers) drawTowerBadge(ctx, t, displayLevel(state, t));
  for (const t of state.towers) if (t.stunned > 0 && !t.petrified) drawTowerStun(ctx, t, state.time, reduced, displayLevel(state, t), wailGlow); // B-214
  drawCurseOver(ctx, state, reduced); // B-394
  if (state.curse && state.curse !== 'fog') drawCurseAir(ctx, state.curse, now() / 1000, reduced, !!ui?.compactMotion);
  drawMasterTrails(ctx, state, reduced);
  for (const p of state.projectiles) {
    if (p.ghost) { ctx.save(); ctx.globalAlpha = GHOST_SHOT_ALPHA; }
    drawProjectile(ctx, p);
    if (p.ghost) ctx.restore();
  }
  drawParticles(ctx);
  for (const fx of state.effects) drawEffectOver(ctx, fx, reduced, wailGlow);
  for (const t of state.towers) if (t.petrified) drawStoneLabel(ctx, t, state.time, reduced); // Akt III, über Figuren und Strahl
  if (painted?.status === 'ready' && MAPS[state.mapId]?.theme?.painted?.scene === 'hallen') drawHallsOver(ctx, state, now() / 1000, reduced); // Perlen, Bereit-Ring, Zeiger
  if (painted?.status === 'ready' && MAPS[state.mapId]?.theme?.painted?.scene === 'orogas') drawOrogasOver(ctx, state, now() / 1000, reduced, !!ui?.compactMotion); // Goldstaub, Druckwelle
  if (painted?.status === 'ready') artOf(state.mapId)?.above?.(ctx, state, artView(ui));
  drawTags(ctx, ui.mapTags);
  drawMasterOver(ctx, state, reduced); // Gewitter, Aufstieg, Treffer-Sterne, Zielstrahl, Marken
  if (ui?.towerHint) drawTowerHint(ctx, state, ui); // B-313: über allem, nur Zeichnung (blockiert nichts)
  if (shaking) ctx.restore();
}

// ---------- Hintergrund-Rückfall ----------
// Nur solange das gemalte Bild lädt, bei Rasterfehler und in Node: schlichte Kacheln in den Farben der Kartenpalette
// (Boden, Weg, Wasser, Lava, Hindernisse), damit Weg und Bauplätze immer erkennbar sind.

// Glühen der Lava über dem gemalten Bild: Flecken je Karte einmal berechnet
const glowCache = new Map();
function glowSpotsFor(state) {
  if (!glowCache.has(state.mapId)) glowCache.set(state.mapId, lavaGlowSpots(lavaGeometry(state.mapId, state.blocked)));
  return glowCache.get(state.mapId);
}

// Ruhige Fläche statt Ersatzzeichnung, solange das gemalte Bild lädt (nur Karten mit theme.painted.loading);
// schlägt das Laden fehl, zeichnet die Ersatzzeichnung, damit man Weg und Hindernisse sieht.
export function loadingFill(mapId, status) {
  return status === 'loading' ? MAPS[mapId]?.theme?.painted?.loading ?? null : null;
}

function drawGround(ctx, state, reduced = false, compact = false, ui = null) {
  const painted = paintedFor(state, ctx);
  if (painted) {
    drawPainted(ctx, painted); // Bild enthält Feld und Rand (HiDPI: in Geräte-px gerastert)
    if (!reduced && state.lava?.size && !MAPS[state.mapId]?.theme?.painted?.scene) drawLavaGlow(ctx, glowSpotsFor(state), (typeof performance !== 'undefined' ? performance.now() : 0) / 1000);
  } else {
    const fill = loadingFill(state.mapId, paintedStatus(state.mapId));
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(-FRAME_MARGIN, -FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT); }
    else if (MAPS[state.mapId]?.bowls) drawHallsGrey(ctx, state); // B-398
    else drawGroundPlain(ctx, state);
  }
  if (painted?.sprites) drawMantaMotion(ctx, painted.sprites, now() / 1000, reduced); // Manta Bay: Meer, Palmen, Fahnen
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'coast') { if (painted) drawCoastMotion(ctx, now() / 1000, reduced); else drawCoastGrey(ctx, state); } // B-298: Szene mit Figuren, solange sie lädt grauer Rückfall
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'fork' && painted) drawForkMotion(ctx, now() / 1000, reduced, paintLook === 'nightmare'); // Erntefest: Figuren über der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'meadow' && painted) drawMeadowMotion(ctx, now() / 1000, reduced, paintLook === 'nightmare', compact); // Wiese neu: Figuren über der Szene
  if (state.curse === 'fog' && painted) drawCurseAir(ctx, state.curse, now() / 1000, reduced, compact); // B-394: Nebel unter den späteren Figuren der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'ice' && painted) drawIceMotion(ctx, now() / 1000, reduced, paintLook === 'nightmare', compact); // Eiswelt neu: Figuren und Schnee über der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'volcano' && painted) drawVolcanoMotion(ctx, now() / 1000, reduced, paintLook === 'nightmare', compact); // Vulkan neu: Lava-Fließen, Brücke und Figuren über der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'caravan' && painted) drawCaravanMotion(ctx, now() / 1000, reduced); // Karawanenrast: Lichtkreise und Figuren über der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'giants' && painted) drawGiantsMotion(ctx, now() / 1000, reduced); // Straße der Riesen: Figuren, Goldstaub, Sandtreiben
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'hallen' && painted) drawHallsMotion(ctx, state, now() / 1000, reduced, compact); // Versunkene Hallen: Wächter, Nebel, Guss
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'windkreis' && painted) drawWindMotion(ctx, state, now() / 1000, reduced, compact); // Windkreis: Steine, Wind, Mystik
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'orogas' && painted) drawOrogasMotion(ctx, state, now() / 1000, reduced, compact); // Orogas klopft: Strahlen, Tor, Riegel, Stimmung
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'orogas' && painted && !reduced) drawSandWind(ctx, now() / 1000); // Sand wie in der Karawanenrast
  if (painted) artOf(state.mapId)?.below?.(ctx, state, { ...artView(ui), reduced, compact });
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'xmas' && painted) drawXmasMotion(ctx, now() / 1000, reduced); // B-303b: Lichter, Nebel, Schnee über der Szene
  if (MAPS[state.mapId]?.theme?.painted?.scene === 'pirates') drawPirateMotion(ctx, now() / 1000, reduced, sharkBiteOf(state), paintLook); // B-289: Hai, Strudel, Kringel (B-333: Akt II mit Nachtfähre und Figuren)
}

// B-298: grauer Weg der Küstenwache: Meer blau (auch links/oberhalb des Felds und die Wasserweg-Kacheln, leicht durchsichtig),
// Land hellgrau, dunkle Küstenlinie, Stege, Tore und Stadtfläche mit Beschriftung (Platzhalter bis Teil B)
function drawCoastGrey(ctx, state) {
  const G = COAST_GREY, m = MAPS[state.mapId];
  const sea = (c, r) => c < 0 || r < 0 || state.sea.has(`${c},${r}`);
  ctx.save();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const k = `${c},${r}`;
    if (sea(c, r)) {
      ctx.globalAlpha = state.blocked.has(k) ? G.seaPathAlpha : 1; // Wasserweg bleibt als Weg erkennbar
      ctx.fillStyle = G.sea;
      ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
    } else if (!state.blocked.has(k)) {
      ctx.globalAlpha = 1;
      ctx.fillStyle = G.land;
      ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
    }
  }
  ctx.globalAlpha = 1;
  // Küstenlinie: Kante zwischen Meer- und Landkachel
  ctx.strokeStyle = G.coastLine;
  ctx.lineWidth = G.coastWidth;
  ctx.beginPath();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    if (!sea(c, r)) continue;
    if (c + 1 < COLS && !sea(c + 1, r)) { ctx.moveTo((c + 1) * TILE, r * TILE); ctx.lineTo((c + 1) * TILE, (r + 1) * TILE); }
    if (r + 1 < ROWS && !sea(c, r + 1)) { ctx.moveTo(c * TILE, (r + 1) * TILE); ctx.lineTo((c + 1) * TILE, (r + 1) * TILE); }
  }
  ctx.stroke();
  // Stadtfläche
  if (m.city) {
    const [c0, r0, c1, r1] = [m.city[0], m.city[1], m.city[2], m.city[3]];
    ctx.fillStyle = G.city;
    ctx.fillRect(c0 * TILE, r0 * TILE, (c1 - c0 + 1) * TILE, (r1 - r0 + 1) * TILE);
    ctx.strokeStyle = G.cityEdge;
    ctx.lineWidth = 2;
    ctx.strokeRect(c0 * TILE, r0 * TILE, (c1 - c0 + 1) * TILE, (r1 - r0 + 1) * TILE);
  }
  ctx.font = `${Math.round(G.font * TILE)}px "Lilita One", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = (text, x, y) => { ctx.fillStyle = G.label; ctx.fillText(text, x, y); };
  if (m.city) label('Vorstadt', (m.city[0] + m.city[2] + 1) / 2 * TILE, (m.city[1] + m.city[3] + 1) / 2 * TILE);
  // Stege: brauner Balken an der Seite der Steg-Kachel, die zum Meer zeigt
  ctx.fillStyle = G.dock;
  for (const [c, r] of m.docks || []) {
    const t = G.dockThick * TILE;
    const x = c * TILE, y = r * TILE;
    if (sea(c, r - 1)) ctx.fillRect(x, y, TILE, t);
    else if (sea(c - 1, r)) ctx.fillRect(x, y, t, TILE);
    label('Steg', x + TILE / 2, y + TILE / 2);
  }
  // Tore: Kachel am Stadtrand, roter Balken auf der Stadtseite
  for (const [gc, gr] of m.gates || []) {
    const t = G.gateThick * TILE;
    ctx.fillStyle = G.gate;
    ctx.fillRect(gc * TILE, gr * TILE, t, TILE);
    label('Tor', (gc + 0.5) * TILE + t / 2, (gr + 0.5) * TILE);
  }
  ctx.restore();
}

// B-398: grauer Weg der Versunkenen Hallen: Land, Lagune, Stege, Sperrflächen, je Steg ein Strich in der Farbe seiner Schale
function drawHallsGrey(ctx, state) {
  const G = HALLS_GREY;
  ctx.save();
  ctx.fillStyle = G.land;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  for (const [set, color] of [[state.water, G.water], [state.blocked, G.path], [state.obstacles, G.obstacle]]) {
    ctx.fillStyle = color;
    for (const k of set || []) {
      const [c, r] = k.split(',').map(Number);
      ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
    }
  }
  ctx.lineWidth = G.stripe * TILE;
  ctx.globalAlpha = G.stripeAlpha;
  state.bowls?.forEach((b, i) => {
    ctx.strokeStyle = MAPS[state.mapId].bowls[i].color;
    strokeStretch(ctx, state.paths[b.lane], b.from, b.to);
  });
  ctx.restore();
}

// B-398: Figuren mit Schale (grauer Bau, Ladebild): Füllstand, Name, Zeiger auf den eigenen Steg; beim Guss der Schwall
export function drawBowls(ctx, state) {
  if (!state.bowls) return;
  const G = HALLS_GREY;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  state.bowls.forEach((b, i) => {
    const def = MAPS[state.mapId].bowls[i];
    const [c, r] = def.tile, [w, h] = def.size;
    const x = c * TILE, y = r * TILE, cx = x + (w * TILE) / 2;
    const below = def.aim[1] > r; // Steg liegt unter der Figur
    const lip = below ? y + h * TILE : y;
    const aim = { x: (def.aim[0] + 0.5) * TILE, y: (def.aim[1] + 0.5) * TILE };
    const ready = b.charge >= 1;
    // Zeiger von der Schale zum Steg; beim Guss ein breiter Strahl
    ctx.strokeStyle = b.pour ? G.water : def.color;
    ctx.lineWidth = (b.pour ? G.waveWidth : G.stripe) * TILE;
    ctx.beginPath();
    ctx.moveTo(cx, lip);
    ctx.lineTo(aim.x, aim.y);
    if (!b.pour) {
      const back = below ? -TILE / 3 : TILE / 3;
      ctx.moveTo(aim.x - TILE / 3, aim.y + back);
      ctx.lineTo(aim.x, aim.y);
      ctx.lineTo(aim.x + TILE / 3, aim.y + back);
    }
    ctx.stroke();
    if (b.pour) {
      ctx.strokeStyle = G.water;
      ctx.lineWidth = G.waveWidth * TILE;
      strokeStretch(ctx, state.paths[b.lane], b.pour.front, Math.min(b.to, b.pour.front + G.tail * TILE));
    }
    ctx.fillStyle = G.stone;
    ctx.fillRect(x, y, w * TILE, h * TILE);
    // Becken: füllt sich von unten
    const pad = TILE * 0.2, bw = w * TILE - 2 * pad, bh = h * TILE - 2 * pad;
    ctx.fillStyle = G.empty;
    ctx.fillRect(x + pad, y + pad, bw, bh);
    ctx.fillStyle = G.water;
    ctx.fillRect(x + pad, y + pad + bh * (1 - b.charge), bw, bh * b.charge);
    ctx.strokeStyle = ready ? def.color : G.ink;
    ctx.lineWidth = ready ? 5 : 2;
    ctx.strokeRect(x + 2, y + 2, w * TILE - 4, h * TILE - 4);
    ctx.font = `${Math.round(G.font * TILE)}px "Lilita One", sans-serif`;
    ctx.fillStyle = ready ? G.ready : G.land;
    ctx.fillText(def.name, cx, y + h * TILE * 0.36);
    ctx.fillText(ready ? 'Antippen!' : `${Math.floor(b.charge * 100)} %`, cx, y + h * TILE * 0.66);
  });
  ctx.restore();
}

// B-289: laufender Biss des Hais aus dem Logik-Ereignis sharkBite ({ u, x, y }) oder null
export function sharkBiteOf(state) {
  const e = (state.effects || []).find((fx) => fx.kind === 'sharkBite');
  return e ? { u: 1 - e.ttl / e.max, t: e.max - e.ttl, life: e.max, snap: e.snap, x: e.x, y: e.y } : null;
}

function drawGroundPlain(ctx, state) {
  const pal = paletteFor(state.mapId);
  ctx.fillStyle = pal.ground[1];
  ctx.fillRect(0, 0, WIDTH, HEIGHT);
  const tiles = (set, color) => {
    if (!set?.size) return;
    ctx.fillStyle = color;
    for (const k of set) {
      const [c, r] = k.split(',').map(Number);
      ctx.fillRect(c * TILE, r * TILE, TILE, TILE);
    }
  };
  tiles(state.water, WATER_STYLE.water);
  tiles(state.lava, LAVA_STYLE.lava);
  tiles(state.gravel, GREY_GRAVEL);
  tiles(state.blocked, MAPS[state.mapId]?.greyPath ?? pal.path[3]);
  tiles(state.obstacles, pal.rock[0]);
  const pit = MAPS[state.mapId]?.pit;
  if (pit) drawPitGrey(ctx, pit);
}

// Graue Boxengasse: Gasse parallel zur Geraden darüber mit schräger Ein- und Ausfahrt, darunter eine Box je Kachel
function drawPitGrey(ctx, { row, from, to }) {
  const x0 = from * TILE, x1 = (to + 1) * TILE, y = row * TILE;
  ctx.save();
  ctx.fillStyle = GREY_PIT.lane;
  ctx.beginPath();
  ctx.moveTo(x0 - TILE, y);
  ctx.lineTo(x1 + TILE, y);
  ctx.lineTo(x1, y + TILE);
  ctx.lineTo(x0, y + TILE);
  ctx.fill();
  ctx.strokeStyle = GREY_PIT.line;
  ctx.lineWidth = GREY_PIT.width;
  ctx.beginPath();
  ctx.moveTo(x0, y);
  ctx.lineTo(x1, y);
  ctx.stroke();
  ctx.fillStyle = GREY_PIT.box;
  for (let c = from; c <= to; c++) ctx.fillRect(c * TILE + TILE * 0.1, y + TILE * 1.15, TILE * 0.8, TILE * 0.7);
  ctx.fillStyle = GREY_PIT.line;
  ctx.font = `${Math.round(GREY_PIT.font * TILE)}px "Lilita One", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BOXENGASSE', (x0 + x1) / 2, y + TILE / 2);
  ctx.restore();
}

// ---------- B-282: Tunnel ----------
// Grauer Bau: Öffnungen als dunkle Kachel, Verbindung dezent gestrichelt, Staub am Ausgang kurz vor dem Austritt eines Gegners.
// Karten mit Stollentoren (theme.painted.tunnelGates, Bergwerk): Tore und Berg malt das Bild, Öffnungen und Verbindung nur
// solange es lädt; am Ausgang glühen die Augen des Tors (größer, gold-light, Glow, Flackern in 2 Stufen), dazu puffen
// Staubwolken aus dem Mund und die Helmlampe flackert (B-283, Entwurf des designers).
function drawTunnels(ctx, state, reduced = false) {
  const spans = (state.tunnels || []).flat();
  if (!spans.length) return;
  const s = TUNNEL_STYLE;
  if (MAPS[state.mapId]?.theme?.painted?.tunnelGates) {
    if (paintedCache.get(state.mapId)?.status !== 'ready') drawTunnelPlain(ctx, spans);
    const warn = tunnelExitWarnings(state), nm = paintLook === 'nightmare' ? TUNNEL_STYLE.nightmare : null;
    drawGateEyes(ctx, warn, reduced, nm ? { ...GATE_FACE, dust: nm } : GATE_FACE); // Laterne: nach der Bewegung (drawGateLanterns)
    // B-283: Profilkopf am Eingang im Takt (Schub, dann Ruhe); reduced motion: keine Schübe, Tor ruhig
    const k = reduced ? 0 : entryBurst(now() / 1000);
    if (k > 0) drawGateEyes(ctx, tunnelEntries(spans), false, TUNNEL_STYLE.entry, k);
    return;
  }
  drawTunnelPlain(ctx, spans);
  ctx.save();
  ctx.globalAlpha = s.dustAlpha;
  ctx.fillStyle = s.dust;
  for (const w of tunnelExitWarnings(state)) {
    ctx.beginPath();
    ctx.arc(w.x, w.y, s.dustR * TILE, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
// Leuchtende Augen am Ausgang (Spiel-px relativ zur Kachelmitte, TUNNEL_STYLE.eyes*); reduced motion: dauerhaft hell
// B-283: Stärke des Schubs am Eingang (0 … 1) zur Zeit t s: im Zyklus cycle s die ersten burst s an, an beiden Enden
// fade s weich ein- und ausgeblendet, sonst 0 (Ruhe: Auge wie im Bild, keine Lampe, kein Staub)
export function entryBurst(t, E = TUNNEL_STYLE.entry) {
  const u = ((t % E.cycle) + E.cycle) % E.cycle;
  return u >= E.burst ? 0 : Math.max(0, Math.min(1, u / E.fade, (E.burst - u) / E.fade));
}
// B-283: Eingänge der Stollen (je Lage einmal)
function tunnelEntries(spans) {
  const out = [];
  for (const t of spans) if (!out.some((w) => w.x === t.entry.x && w.y === t.entry.y)) out.push({ x: t.entry.x, y: t.entry.y });
  return out;
}
// B-283: gate = Lage der Teile je Torform (Gesicht am Ausgang, Profil am Eingang: TUNNEL_STYLE.entry)
const GATE_FACE = { eyes: TUNNEL_STYLE.eyes, eyeSize: TUNNEL_STYLE.eyeSize, glow: [0, TUNNEL_STYLE.eyeGlowY], puffs: TUNNEL_STYLE.puffs, lamp: TUNNEL_STYLE.lamp };
// fade: Deckkraft-Faktor für alles (Schub am Eingang), sonst 1
function drawGateEyes(ctx, warnings, reduced, gate, fade = 1) {
  if (!warnings.length) return;
  const s = TUNNEL_STYLE, [on, off] = s.eyeFlicker;
  const lit = reduced || (now() / 1000) % s.eyePeriod < s.eyePeriod / 2 ? on : off;
  ctx.save();
  for (const w of warnings) {
    drawGateDust(ctx, w, reduced, gate.puffs, fade, gate.dust);
    drawGateLamp(ctx, w, reduced, gate.lamp, fade);
    const gx = w.x + gate.glow[0], gy = w.y + gate.glow[1];
    const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, s.eyeGlowR);
    g.addColorStop(0, s.eyeColor);
    g.addColorStop(1, 'rgba(255,226,122,0)');
    ctx.globalAlpha = fade * lit * s.eyeGlowAlpha;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(gx, gy, s.eyeGlowR, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = fade * lit;
    ctx.fillStyle = s.eyeColor;
    for (const [ex, ey] of gate.eyes) ctx.fillRect(w.x + ex, w.y + ey, gate.eyeSize[0], gate.eyeSize[1]);
  }
  ctx.restore();
}
// B-283: Staubwolken aus dem Mund des warnenden Tors (Entwurf "puff"): Kreise wachsen um ihre Mitte und verblassen,
// drei Phasen-Gruppen versetzt; ease-out angenähert als 1 - (1 - u)^2. reduced motion: stehende Wolke
// B-287b: dust = Farben im Albtraum (TUNNEL_STYLE.nightmare), sonst TUNNEL_STYLE
function drawGateDust(ctx, w, reduced, puffs, fade = 1, dust = TUNNEL_STYLE) {
  const s = TUNNEL_STYLE, t = now() / 1000;
  ctx.fillStyle = dust.puffFill;
  ctx.strokeStyle = dust.puffLine;
  ctx.lineWidth = dust.puffLineWidth;
  puffs.forEach(([dx, dy, r], i) => {
    let k = 1, a = s.puffStill;
    if (!reduced) {
      const u = (((t + s.puffShift[i % s.puffShift.length]) / s.puffPeriod) % 1 + 1) % 1, e = 1 - (1 - u) ** 2;
      k = s.puffScale[0] + (s.puffScale[1] - s.puffScale[0]) * e;
      a = s.puffAlpha[0] + (s.puffAlpha[1] - s.puffAlpha[0]) * e;
    }
    ctx.globalAlpha = fade * a;
    ctx.beginPath();
    ctx.arc(w.x + dx, w.y + dy, r * k, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
}
// B-287b: Albtraum: Grubenlaterne am warnenden Ausgang (nächste Laterne der Liste lamps, Fuß in Spiel-px) wechselt auf
// gold-light und flackert (Stufen wie die Helmlampe); reduced motion: hell
function drawGateLanterns(ctx, warnings, reduced, lamps) {
  if (!warnings.length || !lamps.length) return;
  const s = TUNNEL_STYLE, n = s.nightmare, [hi, lo] = n.lampFlicker;
  const step = Math.floor((((now() / 1000) % n.lampPeriod) / n.lampPeriod) * s.lampSteps);
  ctx.save();
  for (const w of warnings) {
    const [x, y] = lamps.reduce((b, p) => (Math.hypot(p[0] - w.x, p[1] - w.y) < Math.hypot(b[0] - w.x, b[1] - w.y) ? p : b));
    const gy = y + n.lampGlowDy, [bw, bh] = n.lampBody;
    const g = ctx.createRadialGradient(x, gy, 0, x, gy, n.lampR);
    g.addColorStop(0, s.lampColor);
    g.addColorStop(1, s.lampEdge);
    ctx.globalAlpha = reduced ? hi : hi + ((lo - hi) * step) / s.lampSteps;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, gy, n.lampR, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = s.lampColor;
    ctx.strokeStyle = n.puffLine;
    ctx.lineWidth = n.lampLineWidth;
    ctx.fillRect(x - bw / 2, y - bh, bw, bh);
    ctx.strokeRect(x - bw / 2, y - bh, bw, bh);
  }
  ctx.restore();
}
// B-283: Helmlampe des warnenden Tors flackert hart (Stufen wie CSS steps(n)); reduced motion: hell
function drawGateLamp(ctx, w, reduced, lamp, fade = 1) {
  const s = TUNNEL_STYLE, [hi, lo] = s.lampFlicker;
  const step = Math.floor((((now() / 1000) % s.lampPeriod) / s.lampPeriod) * s.lampSteps);
  const lx = w.x + lamp[0], ly = w.y + lamp[1];
  const g = ctx.createRadialGradient(lx, ly, 0, lx, ly, s.lampR);
  g.addColorStop(0, s.lampColor);
  g.addColorStop(1, s.lampEdge);
  ctx.globalAlpha = fade * (reduced ? hi : hi + ((lo - hi) * step) / s.lampSteps);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(lx, ly, s.lampR, 0, Math.PI * 2);
  ctx.fill();
}
function drawTunnelPlain(ctx, spans) {
  const s = TUNNEL_STYLE;
  ctx.save();
  ctx.globalAlpha = s.lineAlpha;
  ctx.strokeStyle = s.line;
  ctx.lineWidth = s.lineWidth;
  ctx.setLineDash(s.dash.map((d) => d * TILE));
  for (const t of spans) {
    ctx.beginPath();
    t.points.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  ctx.fillStyle = s.opening;
  const half = TILE * (0.5 - s.inset);
  for (const t of spans) for (const p of [t.entry, t.exit]) ctx.fillRect(p.x - half, p.y - half, half * 2, half * 2);
  ctx.restore();
}

// ---------- B-184/B-194: Albtraum-Stimmung (eigene Palette je Karte, Bewegung in render-nightmare.js) ----------
// An im Albtraum oder mit ui.night (Nacht-Look, B-185 schaltet ihn im Normalmodus als Belohnung ein).
export function nightOn(state, ui) {
  return state?.mode === 'nightmare' || !!ui?.night;
}

// B-313: Erststart-Hinweis: pulsierender Bauplatz mit Pergament-Schild darüber (bei Platzmangel darunter)
export const TOWER_HINT_TEXT = 'Hier tippen und Turm bauen';
export function drawTowerHint(ctx, state, ui, time = now() / 1000) {
  const tile = towerHintTile(state);
  if (!tile) return;
  const H = TOWER_HINT;
  const x = (tile.col + 0.5) * TILE;
  const y = (tile.row + 0.5) * TILE;
  const wave = ui.reducedMotion ? 0 : (1 - Math.cos((time / H.period) * Math.PI * 2)) / 2;
  const size = TILE * (1 + H.pulse * wave);
  ctx.save();
  ctx.fillStyle = H.fill;
  ctx.fillRect(x - size / 2, y - size / 2, size, size);
  ctx.lineJoin = 'round';
  for (const [color, width] of [[H.ink, H.ring + 2 * H.line], [H.mark, H.ring]]) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.strokeRect(x - size / 2, y - size / 2, size, size);
  }
  const font = ui.compactMotion ? H.fontCompact : H.font;
  ctx.font = `${font}px "Lilita One", "Trebuchet MS", sans-serif`;
  const w = (ctx.measureText(TOWER_HINT_TEXT)?.width ?? TOWER_HINT_TEXT.length * font * 0.5) + 2 * H.pad;
  const h = font + 2 * H.pad;
  const above = y - TILE / 2 - H.gap - h >= 0;
  const top = above ? y - TILE / 2 - H.gap - h : y + TILE / 2 + H.gap;
  const left = Math.max(0, Math.min(WIDTH - w, x - w / 2));
  const edge = above ? top + h : top; // Kante zum Bauplatz hin, dort sitzt die Spitze
  const tip = edge + (above ? H.tail : -H.tail);
  ctx.fillStyle = H.paper;
  ctx.strokeStyle = H.ink;
  ctx.lineWidth = H.line;
  ctx.beginPath();
  ctx.roundRect(left, top, w, h, H.radius);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - H.tail, edge);
  ctx.lineTo(x, tip);
  ctx.lineTo(x + H.tail, edge);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = H.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(TOWER_HINT_TEXT, left + w / 2, top + h / 2);
  ctx.restore();
}

// Freie Bauplätze zeigen, damit man sie nicht durch Klicken suchen muss. Während einer Welle nur beim Bauen.
function drawBuildMarks(ctx, state, ui) {
  if (!MAPS[state.mapId]?.buildMarks || state.status !== 'playing') return;
  if (state.waveActive && !ui?.buildType && !ui?.ring) return;
  const M = BUILD_MARKS;
  ctx.save();
  ctx.fillStyle = M.fill;
  ctx.strokeStyle = M.line;
  ctx.lineWidth = M.lineWidth;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (!canBuild(state, col, row).ok) continue;
      ctx.beginPath();
      ctx.roundRect(col * TILE + M.inset, row * TILE + M.inset, TILE - 2 * M.inset, TILE - 2 * M.inset, M.radius);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawHover(ctx, state, ui) {
  const selected = state.towers.find((t) => t.id === ui.selectedTowerId);
  if (selected) rangeCircle(ctx, selected.x, selected.y, towerStats(selected, state.modifiers).range * TILE, RANGE_FILL);

  // C4: Reichweite der nächsten Stufe (Maus/Fokus auf Verbessern im Turm-Ring), gestrichelt
  if (selected && ui.upgradePreview > 0) {
    const P = RING_MENU.upgradePreview;
    ctx.save();
    ctx.setLineDash(P.dash);
    ctx.strokeStyle = P.color;
    ctx.lineWidth = P.width;
    ctx.beginPath();
    ctx.arc(selected.x, selected.y, ui.upgradePreview * TILE, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  if (ui.aiming && ui.hoverPx) rangeCircle(ctx, ui.hoverPx.x, ui.hoverPx.y, ABILITIES.meteor.radius * TILE, 'rgba(255,90,40,0.25)');
  // C4 Bau-Ring: Ringkachel markiert; Maus/Fokus auf einem Knopf zeigt Reichweite und Geistturm dieses Typs
  const ring = ui.ring;
  const ringType = ring && Object.hasOwn(TOWER_TYPES, ui.ringPreview) ? ui.ringPreview : null;
  const type = ringType || ui.buildType;
  const tile = ring ? { col: ring.col, row: ring.row, ok: true } : ui.hover;
  if (ui.tutorialGhost && !ring) drawTutorialGhost(ctx, state, ui);
  if (!tile || !(type || ring)) return;
  const { col, row, ok } = tile;
  const x = (col + 0.5) * TILE;
  const y = (row + 0.5) * TILE;
  ctx.fillStyle = ok ? 'rgba(255,255,255,0.25)' : 'rgba(255,60,60,0.35)';
  ctx.fillRect(col * TILE, row * TILE, TILE, TILE);
  if (!ok || !Object.hasOwn(TOWER_TYPES, type)) return;
  rangeCircle(ctx, x, y, buildRange(type, state.modifiers) * TILE, RANGE_FILL);
  drawCoverage(ctx, state, col, row, type, x, y, ui);
  if (ringType) {
    ctx.save();
    ctx.globalAlpha *= RING_MENU.ghostAlpha;
    drawTowerFigure(ctx, { type: ringType, x, y, level: 1, angle: -Math.PI / 4 }, 0, undefined, false, 1, ui.goldTowers ? GOLD_OPT : null);
    ctx.restore();
  }
}

// B-334: Wegkacheln in Reichweite golden und Plakette "<n> Wegfelder" am oberen Rand des Reichweitenkreises
// (geklemmt ins Feld; liegt nie unter dem Finger und nicht bei den Ringmenü-Knöpfen). Cache je Kachel/Typ/Zustand.
let coverageCache = { state: null, col: -1, row: -1, type: '', keys: [] };
function drawCoverage(ctx, state, col, row, type, x, y, ui) {
  const C = COVERAGE_PREVIEW;
  const c = coverageCache;
  if (c.state !== state || c.col !== col || c.row !== row || c.type !== type || c.blocked !== state.blocked.size) {
    coverageCache = { state, col, row, type, blocked: state.blocked.size, keys: coveredPathTiles(state, col, row, buildRange(type, state.modifiers)) };
  }
  const keys = coverageCache.keys;
  ctx.save();
  ctx.fillStyle = C.tileFill;
  ctx.strokeStyle = C.tileLine;
  ctx.lineWidth = C.tileLineWidth;
  for (const k of keys) {
    const [kc, kr] = k.split(',').map(Number);
    ctx.beginPath();
    ctx.roundRect(kc * TILE + C.tileInset, kr * TILE + C.tileInset, TILE - 2 * C.tileInset, TILE - 2 * C.tileInset, C.tileRadius);
    ctx.fill();
    ctx.stroke();
  }
  const text = keys.length === 1 ? C.textOne : C.textMany(keys.length);
  const font = ui.compactMotion ? C.fontCompact : C.font;
  ctx.font = `${font}px "Lilita One", "Trebuchet MS", sans-serif`;
  const w = (ctx.measureText(text)?.width ?? text.length * font * 0.5) + 2 * C.pad;
  const h = font + 2 * C.pad;
  // Platz außerhalb des Reichweitenkreises und, bei offenem Ringmenü, außerhalb des Rings (ui.ringArea, Feld-px):
  // erst oben, dann unten, dann rechts, dann links; der erste Platz im Feld ohne Überdeckung gewinnt
  const R = buildRange(type, state.modifiers) * TILE;
  const circles = [{ x, y, r: R }];
  if (ui.ring && ui.ringArea) circles.push(ui.ringArea);
  const clampX = (v) => Math.max(0, Math.min(WIDTH - w, v));
  const clampY = (v) => Math.max(0, Math.min(HEIGHT - h, v));
  const hit = (b, c) => Math.hypot(Math.max(b.left - c.x, 0, c.x - (b.left + w)), Math.max(b.top - c.y, 0, c.y - (b.top + h))) < c.r;
  const reachX = Math.max(...circles.map((c) => Math.abs(c.x - x) + c.r));
  const options = [
    { left: clampX(x - w / 2), top: Math.min(...circles.map((c) => c.y - c.r)) - C.gap - h },
    { left: clampX(x - w / 2), top: Math.max(...circles.map((c) => c.y + c.r)) + C.gap },
    { left: x + reachX + C.gap, top: clampY(y - h / 2) },
    { left: x - reachX - C.gap - w, top: clampY(y - h / 2) },
  ];
  const fits = (o) => o.left >= 0 && o.top >= 0 && o.left + w <= WIDTH && o.top + h <= HEIGHT && !circles.some((c) => hit(o, c));
  const { left, top } = options.find(fits) || { left: clampX(options[1].left), top: clampY(options[1].top) };
  ctx.fillStyle = C.plaqueFill;
  ctx.strokeStyle = C.plaqueLine;
  ctx.lineWidth = C.lineWidth;
  ctx.beginPath();
  ctx.roundRect(left, top, w, h, C.radius);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = C.plaqueText;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, left + w / 2, top + h / 2);
  ctx.restore();
}

// B-329a: Geistturm mit Reichweite auf der Zielkachel des Einstiegs (ohne offenes Ringmenü)
function drawTutorialGhost(ctx, state, ui) {
  const { col, row, type } = ui.tutorialGhost;
  const x = (col + 0.5) * TILE;
  const y = (row + 0.5) * TILE;
  rangeCircle(ctx, x, y, buildRange(type, state.modifiers) * TILE, RANGE_FILL);
  ctx.save();
  ctx.globalAlpha *= TUTORIAL.ghostAlpha;
  drawTowerFigure(ctx, { type, x, y, level: 1, angle: -Math.PI / 4 }, 0, undefined, false, 1, ui.goldTowers ? GOLD_OPT : null);
  ctx.restore();
}

const RANGE_FILL = `rgba(255,255,255,${RANGE_STYLE.fillAlpha})`;

function rangeCircle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.save();
  ctx.strokeStyle = `rgba(255,255,255,${RANGE_STYLE.ringAlpha})`;
  ctx.lineWidth = RANGE_STYLE.ringWidth;
  ctx.stroke();
  ctx.restore();
}

// ---------- Türme ----------
// Zeichnung je Typ: src/render-towers.js (Formen in src/figures.js, Maße in FIGURE_STYLE, config.js).

// Tiefen-Sortierung ohne Allokation pro Frame: eine Liste wird wiederverwendet
const figures = [];
const GOLD_OPT = { gold: true }; // B-185: goldene Türme (Kosmetik), ein Objekt statt einem je Frame
const footOf = (o) => (o.hp === undefined ? towerFootY(o) : enemyFootY(o));
const byFoot = (a, b) => footOf(a) - footOf(b);
function drawFigures(ctx, state, ui) {
  figures.length = 0;
  for (const t of state.towers) figures.push(t);
  for (const e of state.enemies) if (!e.hidden) figures.push(e); // B-282: im Tunnel unsichtbar (auch ohne Lebensleiste)
  figures.sort(byFoot);
  const nm = nmEnemyStyle(state.mapId, nightOn(state, ui)); // B-190: Gegner im Albtraum-Look
  // B-280: Randschein um Türme und Gegner nur im Albtraum-Look von Karten mit halo (Grand-Prix-Ring); nur Zeichnen
  setHalo(nightOn(state, ui) ? nightmareOf(state.mapId).halo : null);
  // B-298 Küstenwache: Boote unter den Gegnern im Wasser, gelandete Boote blenden am Steg aus
  const coast = MAPS[state.mapId]?.boatWater && MAPS[state.mapId]?.theme?.painted?.scene === 'coast' ? state : null;
  if (coast) { trackBoats(state, (e) => enemyPath(state, e)); drawLandedBoats(ctx, state, !!ui.reducedMotion); }
  for (const o of figures) {
    if (coast && o.hp !== undefined && !o.hidden && inBoatWater(state, o)) drawBoatUnder(ctx, o, enemyPath(state, o), state.time, !!ui.reducedMotion);
    if (o.hp === undefined) {
      const selected = ui.selectedTowerId === o.id, level = displayLevel(state, o), gold = ui.goldTowers ? GOLD_OPT : null;
      if (!o.petrified) drawTower(ctx, o, selected, state.time, !!ui.reducedMotion, level, gold);
      else { // Akt III: Medusa hat den Turm versteinert
        if (selected) drawSelectRing(ctx, o);
        drawPetrifiedTower(ctx, o, `${level}${o.branch ?? ''}${gold ? 'g' : ''}`, (c) => drawTower(c, o, false, state.time, true, level, gold));
        drawStoneSign(ctx, o, state.time, !!ui.reducedMotion);
      }
      if (ui.pennant) drawPennant(ctx, o, displayLevel(state, o), ui.pennant, state.time, !!ui.reducedMotion); // B-366b: Zierwimpel
    }
    else drawEnemy(ctx, o, state.time, enemyPath(state, o), !!ui.reducedMotion, !!ui.bossBarShown, nm, artOf(state.mapId)?.veil?.(state, o)); // B-180: Leiste im HUD
  }
  setHalo(null);
  figures.length = 0;
  if (ui.fireflies) drawTowerFireflies(ctx, state.towers, state.time, { reduced: !!ui.reducedMotion, compact: !!ui.compactMotion }); // B-366b
  if (coast) { trackSplashes(state, !!ui.reducedMotion); drawSplashes(ctx, state); } // B-298: Kanonentreffer im Wasser: Fontäne und Ring
}

// Exportiert, damit Tests einen einzelnen Turm gegen einen Mock-Kontext zeichnen koennen (ohne Stufenmarke).
// time/reduced: Ruhe-Animation der Stufe 3; level: angezeigte Stufe (Aufstieg), sonst t.level.
// opts.gold: goldene Türme (B-185, ui.goldTowers aus main.js); reine Optik.
export function drawTower(ctx, t, selected, time, reduced = false, level = t.level, opts = null) {
  const def = TOWER_TYPES[t.type];
  // Rückstoß aus der Abklingzeit (game.js setzt cooldown beim Schuss auf das Intervall)
  if (selected) drawSelectRing(ctx, t);
  drawTowerFigure(ctx, t, def ? recoilOffset(t.cooldown / def.rate) : 0, time, reduced, level, opts);
}

// C-Abnahme 8: Auswahl als Bodenellipse unter dem Turm (Maße und Farben in SELECT_RING, config.js)
export function drawSelectRing(ctx, t) {
  const R = SELECT_RING;
  ctx.beginPath();
  ctx.ellipse(t.x, towerFootY(t), (R.width * TILE) / 2, (R.height * TILE) / 2, 0, 0, Math.PI * 2);
  ctx.lineWidth = R.line + 2 * R.outline;
  ctx.strokeStyle = R.outlineColor;
  ctx.stroke();
  ctx.lineWidth = R.line;
  ctx.strokeStyle = R.color;
  ctx.stroke();
}

const PROJECTILE_COLORS = { arrow: '#f5e6c8', cannon: '#222', frost: '#bdf0ff', sniper: '#e6d1ff', lightning: '#fff7a8' };

function drawProjectile(ctx, p) {
  if (drawProjectileFx(ctx, p)) return; // Flat-Pop-Projektil je Typ (B-068)
  // Rueckfall: unbekannter Typ oder nicht verfolgt -> einfacher Kreis
  ctx.fillStyle = (Object.hasOwn(PROJECTILE_COLORS, p.towerType) && PROJECTILE_COLORS[p.towerType]) || '#fff';
  ctx.beginPath();
  ctx.arc(p.x, p.y, p.towerType === 'cannon' ? 5 : 3, 0, Math.PI * 2);
  ctx.fill();
}

export { WIDTH, HEIGHT };
