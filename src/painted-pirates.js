// B-289 Pirateninseln (Bauvorlage docs/design/elemente/Karte-Pirateninseln.md): die Szene kommt als fertige SVG des
// designers (src/scenes/pirates-scene.js). Sie wird einmal mit parseFigure gelesen, je Größe einmal mit drawElements in
// ein Offscreen-Canvas gezeichnet (statt buildPaintedSvg + Bild); pro Frame kommen nur Hai, Strudel und Kringel dazu.
// Nur Zeichnen, keine Spiel-Logik (Hai und Strudel haben noch keine Wirkung). Koordinaten: Rahmen-px.
import { restylePaths } from './path-style.js';
import { VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN, PIRATE_MOTION, TILE, PAINTED_STYLE } from './config.js';
import { parseFigure, drawElements, GRADIENTS } from './svg-figure.js';
import { FLAG } from './render-painted.js';
import { PIRATES_SCENE, PIRATES_SHARK, PIRATES_SHARK_BITE, PIRATES_WHIRL, PIRATES_CURL, PIRATES_CURLS } from './scenes/pirates-scene.js';
import { COAST_SCENE } from './scenes/coast-scene.js';
import { COAST_GHOST_SCENE } from './scenes/coast-ghost-scene.js';
import { drawCoastMotion, drawPlacements } from './painted-coast.js';
import { XMAS_SCENE } from './scenes/xmas-scene.js';
import { drawXmasMotion } from './painted-weihnacht.js';
import { FORK_SCENE } from './scenes/fork-scene.js';
import { FORK_NM_SCENE } from './scenes/fork-nightmare-scene.js';
import { drawForkMotion } from './painted-fork.js';
import { MEADOW_SCENE } from './scenes/meadow-scene.js';
import { MEADOW_NM_SCENE } from './scenes/meadow-nightmare-scene.js';
import { drawMeadowMotion } from './painted-meadow.js';
import { ICE_SCENE } from './scenes/ice-scene.js';
import { ICE_NM_SCENE } from './scenes/ice-nightmare-scene.js';
import { drawIceMotion } from './painted-ice.js';
import { VOLCANO_SCENE } from './scenes/volcano-scene.js';
import { VOLCANO_NM_SCENE } from './scenes/volcano-nightmare-scene.js';
import { drawVolcanoMotion } from './painted-volcano.js';
import { CARAVAN_SCENE } from './scenes/caravan-scene.js';
import { drawCaravanMotion } from './painted-caravan.js';
import { GIANTS_SCENE } from './scenes/giants-scene.js';
import { drawGiantsMotion } from './painted-giants.js';
import { HALLS_SCENE } from './scenes/hallen-scene.js';
import { drawHallsStill } from './painted-hallen.js';
import { WIND_SCENE } from './scenes/windkreis-scene.js';
import { drawWindStill } from './painted-windkreis.js';
import { OROGAS_SCENE } from './scenes/orogas-scene.js';
import { drawOrogasStill } from './painted-orogas.js';
import { artOf } from './painted-maps.js';
import { PIRATES_NM_SCENE, PIRATES_NM_FIGURES, PIRATES_NM_POSITIONS } from './scenes/pirates-nightmare-scene.js';

// Szenen, die als fertige SVG vorliegen (MAPS.<id>.theme.painted.scene); <name>-nm = Albtraum-Fassung (B-291)
const SCENES = { pirates: PIRATES_SCENE, 'pirates-nm': PIRATES_NM_SCENE, coast: COAST_SCENE, 'coast-nm': COAST_GHOST_SCENE, xmas: XMAS_SCENE, fork: FORK_SCENE, 'fork-nm': FORK_NM_SCENE, meadow: MEADOW_SCENE, 'meadow-nm': MEADOW_NM_SCENE, ice: ICE_SCENE, 'ice-nm': ICE_NM_SCENE, volcano: VOLCANO_SCENE, 'volcano-nm': VOLCANO_NM_SCENE, caravan: CARAVAN_SCENE, giants: GIANTS_SCENE, hallen: HALLS_SCENE, orogas: OROGAS_SCENE, windkreis: WIND_SCENE }; // B-299: coast-nm = Geisterflotte; B-298: coast = Küstenwache (Figuren in painted-coast.js)
// Fertige SVG einer Szene: feste Szenen oder Kartenmodul (Szenenname = Karten-Id)
// Windkreis und Mondspiegel: die fest gemalten Nebelschwaden (helle, fast durchsichtige Ellipsen) entfallen (Mensch 25.12.: zu viel Nebel)
const mist = (colors) => new RegExp(`<ellipse [^>]*fill="#(?:${colors})" opacity="0\\.[01]\\d*"\\/>`, 'g');
const MIST = { windkreis: mist('98d0c7|8dcbd3|95d1cf|92d0d3|9fd0c4|94ceca'), mondspiegel: mist('cfe4e0') };
const styled = new Map(); // Wege angepasst (path-style.js), je Szene einmal
const sceneSvg = (name) => {
  const raw = SCENES[name] ?? artOf(name)?.scene ?? null;
  if (raw && !styled.has(name)) styled.set(name, restylePaths(name, MIST[name] ? raw.replace(MIST[name], '') : raw));
  return raw && styled.get(name);
};
// Name der Szene für den Look ('normal' | 'nightmare'); ohne Albtraum-Fassung die normale Szene
export const sceneFor = (name, look = 'normal') => (look === 'nightmare' && SCENES[`${name}-nm`] ? `${name}-nm` : name);
const isNm = (look) => look === 'nightmare';
let parsed = null; // einmal beim ersten Gebrauch lesen
function whirlParts(svg) {
  const w = parseFigure(svg);
  return { body: w.groups.filter((g) => g.name === 'main').flatMap((g) => g.els), eyes: [w.groups.find((g) => g.name === 'eye0').els, w.groups.find((g) => g.name === 'eye1').els] };
}
function figures() {
  if (!parsed) {
    const whirl = whirlParts(PIRATES_WHIRL);
    const N = PIRATES_NM_FIGURES;
    const nmWhirl = whirlParts(N.seelenstrudel);
    const nmShark = parseFigure(N.knochenhai);
    parsed = {
      scenes: {},
      shark: parseFigure(PIRATES_SHARK).all,
      sharkBite: parseFigure(PIRATES_SHARK_BITE).all,
      whirlBody: whirl.body,
      eyes: whirl.eyes,
      curl: parseFigure(PIRATES_CURL).all,
      flag: parseFigure(FLAG.svg).all,
      // B-333 Albtraum: Knochenhai (ohne/mit Geisterhauch spout), Seelenstrudel, zerfetzte Fahne, bewegte Figuren der Szene
      nm: {
        shark: nmShark.groups.filter((g) => g.name !== 'spout').flatMap((g) => g.els),
        spout: nmShark.groups.filter((g) => g.name === 'spout').flatMap((g) => g.els),
        sharkBite: parseFigure(N['knochenhai-biss']).all,
        whirlBody: nmWhirl.body,
        eyes: nmWhirl.eyes,
        flag: parseFigure(N['fahne-nacht']).groups.map((g) => ({ cloth: g.name === 'cloth', els: g.els })), // Reihenfolge wie im SVG
        placed: Object.fromEntries(PIRATES_NM_POSITIONS.map(([name]) => [name, parseFigure(N[name]).all])),
      },
    };
  }
  return parsed;
}
export function sceneElements(name) {
  const f = figures();
  if (!sceneSvg(name)) return null;
  return (f.scenes[name] ??= parseFigure(sceneSvg(name)).all);
}
// Meer-Verlauf über die Fläche box [x0, y0, x1, y1] (Rahmen-px), außerhalb des Verlaufs geklemmt
function fillSea(ctx, sea, box) {
  if (!(sea?.grad && GRADIENTS[sea.grad] && typeof ctx.createLinearGradient === 'function')) return;
  const [, y0, , y1] = sea.box;
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  if (!g) return;
  for (const [o, c] of GRADIENTS[sea.grad].stops) g.addColorStop(o, c);
  ctx.fillStyle = g;
  ctx.fillRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
}

// Szene zeichnen: ctx steht so, dass Rahmen-px passen (0,0 = Canvas-Ecke). Vorab das Meer über die ganze Fläche
// (gleicher Verlauf wie das erste rect der Szene, außerhalb geklemmt), damit bei hohen Fenstern kein Streifen bleibt.
// flags: Wellenfahnen der gebauten Szene (buildPaintedScene(...).flags, Entwurfs-px ab Feldecke), Tuch und Mast wie auf
// allen Karten (FLAG aus render-painted.js); die Zahl zeichnet render.js darüber.
export function drawSceneOn(ctx, name, box, flags = []) {
  const els = sceneElements(name);
  if (!els) return false;
  fillSea(ctx, els[0], box);
  drawElements(ctx, els);
  if (name === 'pirates-nm') return true; // B-333: Akt II hat eine eigene Fahne, sie weht pro Frame (drawPirateMotion)
  const k = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Rahmen-px
  for (const fl of flags) {
    if (fl.kind !== 'flag') continue;
    ctx.save();
    ctx.translate(FRAME_MARGIN + fl.tx * k, FRAME_MARGIN + fl.ty * k);
    ctx.scale(fl.s * k, fl.s * k);
    drawElements(ctx, figures().flag);
    ctx.restore();
  }
  return true;
}

// Rasterung (nur Browser): Canvas width x height Geräte-px; der Spiel-Canvas (w x h Geräte-px) liegt darin ab (l, t).
export async function rasterizeScene(name, { width, height }, { w, h, l, t }, flags = []) {
  if (typeof document === 'undefined' || !sceneSvg(name)) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(width));
  cv.height = Math.max(1, Math.round(height));
  const ctx = cv.getContext('2d');
  const sx = w / VIEW_WIDTH, sy = h / VIEW_HEIGHT;
  ctx.setTransform(sx, 0, 0, sy, l, t);
  drawSceneOn(ctx, name, [-l / sx, -t / sy, (cv.width - l) / sx, (cv.height - t) / sy], flags);
  return cv;
}
// Vorschaubild (Startmenü): Szene plus Hai, Strudel und Kringel still in Ruhepose; ctx in Rahmen-px (0,0 = Canvas-Ecke)
// B-333: Akt II der Pirateninseln mit allen Figuren in Anfangslage
export function drawSceneThumb(ctx, name) {
  if (!drawSceneOn(ctx, name, [0, 0, VIEW_WIDTH, VIEW_HEIGHT])) return false;
  ctx.save();
  ctx.translate(FRAME_MARGIN, FRAME_MARGIN);
  if (name === 'coast' || name === 'coast-nm') drawCoastMotion(ctx, 0, true, name === 'coast-nm'); // B-298: Küstenwache, Figuren in Anfangslage
  else if (name === 'fork' || name === 'fork-nm') drawForkMotion(ctx, 0, true, name === 'fork-nm'); // Erntefest: Figuren in Anfangslage
  else if (name === 'meadow' || name === 'meadow-nm') drawMeadowMotion(ctx, 0, true, name === 'meadow-nm'); // Wiese neu: Figuren in Anfangslage
  else if (name === 'ice' || name === 'ice-nm') drawIceMotion(ctx, 0, true, name === 'ice-nm'); // Eiswelt neu: Figuren in Anfangslage
  else if (name === 'volcano' || name === 'volcano-nm') drawVolcanoMotion(ctx, 0, true, name === 'volcano-nm'); // Vulkan neu: Figuren in Anfangslage
  else if (name === 'caravan') drawCaravanMotion(ctx, 0, true); // Karawanenrast: Lichtkreise, Figuren in Grundstellung
  else if (name === 'giants') drawGiantsMotion(ctx, 0, true); // Straße der Riesen: Figuren in Grundstellung
  else if (name === 'hallen') drawHallsStill(ctx); // Versunkene Hallen: Wächter in Ruhe
  else if (name === 'windkreis') drawWindStill(ctx); // Windkreis: Wind A in Ruhe
  else if (name === 'orogas') drawOrogasStill(ctx); // Orogas klopft: verriegeltes Tor
  else if (artOf(name)) artOf(name).still?.(ctx);
  else if (name === 'xmas') drawXmasMotion(ctx, 0, true); // B-303b: Weihnachtsdorf, Lichter und Schnee in Ruhe
  else drawPirateMotion(ctx, 0, true, null, name === 'pirates-nm' ? 'nightmare' : 'normal');
  ctx.restore();
  return true;
}
// Vorschaubild rastern (nur Browser): ganzer Canvas VIEW_WIDTH x VIEW_HEIGHT mal scale, wie rasterizePainted
export async function rasterizeSceneThumb(name, scale) {
  if (typeof document === 'undefined' || !sceneSvg(name)) return null;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(VIEW_WIDTH * scale));
  cv.height = Math.max(1, Math.round(VIEW_HEIGHT * scale));
  const ctx = cv.getContext('2d');
  ctx.scale(scale, scale);
  drawSceneThumb(ctx, name);
  return cv;
}
// Grundfarbe einer Szene (erste Farbe des Meer-Verlaufs), z. B. bis ein Vorschaubild fertig ist; null ohne Szene
export function sceneGround(name) {
  const sea = sceneElements(name)?.[0];
  return sea?.grad ? GRADIENTS[sea.grad].stops[0][1] : sea?.fill ?? null;
}

// Hub einer Schwingung (0 -> amp -> 0) zur Zeit t in s, ease-in-out wie im Entwurf (Kosinus)
const swing = (t, period, amp) => (amp * (1 - Math.cos((2 * Math.PI * t) / period))) / 2;

// Fortschritt des Sprungs 0..1..0: bis zum Zuschnappen (snap s) hoch, danach bis life s zurück (je Viertel-Sinus)
export function biteLift(bite) {
  const t = bite.t ?? bite.u * (bite.life ?? 1), life = bite.life ?? 1, tp = bite.snap ?? life / 2;
  if (t <= 0 || t >= life) return 0;
  return t < tp ? Math.sin((Math.PI / 2) * (t / tp)) : Math.cos((Math.PI / 2) * ((t - tp) / (life - tp)));
}
// Maul offen: openLead s vor dem Zuschnappen bis zum Zuschnappen (danach normale Figur)
export function biteOpen(bite, reduced = false) {
  if (!bite || reduced) return false;
  const tp = bite.snap ?? (bite.life ?? 1) / 2;
  return bite.t >= tp - PIRATE_MOTION.shark.openLead && bite.t < tp;
}
// Lage des Hais (Rahmen-px) zur Zeit t; bite: laufender Biss { t, life, snap, x, y } (Gegner in Feld-px) oder null.
// Biss: vom Ruheplatz zum Gegner (Kopf biteDy unter ihm), Höhepunkt beim Zuschnappen, und zurück; reduced: kein Sprung.
export function sharkPose(t, reduced = false, bite = null) {
  const S = PIRATE_MOTION.shark;
  const [hx, hy] = S.anchor;
  const rest = [hx, hy - (reduced ? 0 : swing(t, S.period, S.bob))];
  if (!bite || reduced) return rest;
  const k = biteLift(bite);
  const tx = bite.x + FRAME_MARGIN, ty = bite.y + FRAME_MARGIN + S.biteDy;
  return [rest[0] + (tx - rest[0]) * k, rest[1] + (ty - rest[1]) * k];
}

// Hai, Strudel und Kringel; ctx steht im Feld (0,0 = Feldecke, Rahmen-px minus FRAME_MARGIN). reduced: Anfangslage.
// bite: laufender Biss des Hais (siehe sharkPose). B-333: look 'nightmare' = Akt II mit Seelenstrudel, den Figuren aus
// PIRATES_NM_POSITIONS (Nachtfähre, Lichtkäfig, Kringel, Hindernisse ...), zerfetzter Fahne und Knochenhai (gleiche
// Anker und Zeiten wie Akt I).
export function drawPirateMotion(ctx, t, reduced = false, bite = null, look = 'normal') {
  const f = figures();
  const F = isNm(look) ? f.nm : f;
  const M = PIRATE_MOTION;
  const tt = reduced ? 0 : t;
  const wave = (ph) => (reduced ? 0 : swing(tt - (M.curl.phases[ph] ?? 0), M.curl.period, M.curl.swing)); // CSS: Verzögerung negativ
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  // Kringel (Akt I): schwingen waagrecht, Versatz je Phase
  if (!isNm(look)) {
    for (const [x, y, ph] of PIRATES_CURLS) {
      ctx.save();
      ctx.translate(x + wave(ph), y);
      drawElements(ctx, F.curl);
      ctx.restore();
    }
  }
  // Strudel: Körper steht, Augen drehen um ihre Mitte
  const [wx, wy] = M.whirl.anchor;
  ctx.save();
  ctx.translate(wx, wy);
  drawElements(ctx, F.whirlBody);
  const a = (2 * Math.PI * ((tt / M.whirl.spin) % 1));
  M.whirl.eyes.forEach(([ex, ey], i) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(a);
    ctx.translate(-ex, -ey);
    drawElements(ctx, F.eyes[i]);
    ctx.restore();
  });
  ctx.restore();
  ctx.restore();
  if (isNm(look)) {
    drawPlacements(ctx, (name) => F.placed[name], PIRATES_NM_POSITIONS, t, reduced);
    ctx.save();
    ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
    drawNmFlag(ctx, tt, F.flag);
    ctx.restore();
  }
  // Hai in Ruhe unter den Figuren; springt er (Biss, ohne reduced motion), zeichnet ihn render.js über den Figuren
  if (!sharkLeaps(bite, reduced)) drawShark(ctx, t, reduced, bite, look);
}

// Springt der Hai gerade (dann liegt er über den Gegnern, damit das Zuschnappen sichtbar ist)?
export function sharkLeaps(bite, reduced = false) {
  return !!bite && !reduced;
}

// Hai: wippt nach oben und zurück, um den Anker auf scale vergrößert; beim Biss Sprung zum Gegner, Maul kurz offen.
// ctx steht im Feld wie bei drawPirateMotion. B-333 Albtraum: Knochenhai mit Geisterhauch (spoutPose) und eigener Biss-Pose.
export function drawShark(ctx, t, reduced = false, bite = null, look = 'normal') {
  const f = figures(), S = PIRATE_MOTION.shark;
  const F = isNm(look) ? f.nm : f;
  const [px, py] = sharkPose(reduced ? 0 : t, reduced, bite);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  ctx.translate(px, py);
  ctx.scale(S.scale, S.scale);
  const open = biteOpen(bite, reduced);
  drawElements(ctx, open ? F.sharkBite : F.shark);
  const sp = isNm(look) && !open ? spoutPose(t, reduced) : null;
  if (sp && sp.alpha > 0) {
    const [ox, oy] = PIRATE_MOTION.nm.spout.origin;
    ctx.globalAlpha *= sp.alpha;
    ctx.translate(ox, oy);
    ctx.scale(sp.sx, sp.sy);
    ctx.translate(-ox, -oy);
    drawElements(ctx, F.spout);
  }
  ctx.restore();
}

// ---------- B-333: Akt II (Fahne und Geisterhauch) ----------
// Maßstab des Fahnentuchs zur Zeit t: pendelt je period s pro Richtung (Sinus) von [1, 1] zu scale
export function flagClothScale(t) {
  const F = PIRATE_MOTION.nm.flag, k = swing(t, 2 * F.period, 1);
  return [1 + (F.scale[0] - 1) * k, 1 + (F.scale[1] - 1) * k];
}
// Zerfetzte Fahne am Fuß; ctx in Rahmen-px. Das Tuch weht um pivot, der Mast steht
function drawNmFlag(ctx, t, parts) {
  const F = PIRATE_MOTION.nm.flag, [sx, sy] = flagClothScale(t), [px, py] = F.pivot;
  ctx.save();
  ctx.translate(F.foot[0], F.foot[1]);
  for (const p of parts) {
    if (!p.cloth) { drawElements(ctx, p.els); continue; }
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(sx, sy);
    ctx.translate(-px, -py);
    drawElements(ctx, p.els);
    ctx.restore();
  }
  ctx.restore();
}
// Geisterhauch zur Zeit t (s): Schlüssel [Anteil, Deckkraft, Maßstab x, Maßstab y] linear, nach dem letzten unsichtbar;
// reduced: unsichtbar. Rückgabe { alpha, sx, sy }.
export function spoutPose(t, reduced = false) {
  const P = PIRATE_MOTION.nm.spout;
  if (reduced) return { alpha: 0, sx: P.keys[0][2], sy: P.keys[0][3] };
  const u = (((t / P.period) % 1) + 1) % 1;
  const last = P.keys[P.keys.length - 1];
  if (u >= last[0]) return { alpha: 0, sx: last[2], sy: last[3] };
  let i = 0;
  while (u >= P.keys[i + 1][0]) i++;
  const [u0, a0, x0, y0] = P.keys[i], [u1, a1, x1, y1] = P.keys[i + 1];
  const k = (u - u0) / (u1 - u0);
  return { alpha: a0 + (a1 - a0) * k, sx: x0 + (x1 - x0) * k, sy: y0 + (y1 - y0) * k };
}
