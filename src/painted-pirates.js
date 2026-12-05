// B-289 Pirateninseln (Bauvorlage docs/design/elemente/Karte-Pirateninseln.md): die Szene kommt als fertige SVG des
// designers (src/scenes/pirates-scene.js). Sie wird einmal mit parseFigure gelesen, je Größe einmal mit drawElements in
// ein Offscreen-Canvas gezeichnet (statt buildPaintedSvg + Bild); pro Frame kommen nur Hai, Strudel und Kringel dazu.
// Nur Zeichnen, keine Spiel-Logik (Hai und Strudel haben noch keine Wirkung). Koordinaten: Rahmen-px.
import { VIEW_WIDTH, VIEW_HEIGHT, FRAME_MARGIN, PIRATE_MOTION, TILE, PAINTED_STYLE } from './config.js';
import { parseFigure, drawElements, GRADIENTS } from './svg-figure.js';
import { FLAG } from './render-painted.js';
import { PIRATES_SCENE, PIRATES_SHARK, PIRATES_SHARK_BITE, PIRATES_WHIRL, PIRATES_CURL, PIRATES_CURLS } from './scenes/pirates-scene.js';

// Szenen, die als fertige SVG vorliegen (MAPS.<id>.theme.painted.scene)
const SCENES = { pirates: PIRATES_SCENE };
let parsed = null; // einmal beim ersten Gebrauch lesen
function figures() {
  if (!parsed) {
    const whirl = parseFigure(PIRATES_WHIRL);
    parsed = {
      scenes: {},
      shark: parseFigure(PIRATES_SHARK).all,
      sharkBite: parseFigure(PIRATES_SHARK_BITE).all,
      whirlBody: whirl.groups.filter((g) => g.name === 'main').flatMap((g) => g.els),
      eyes: [whirl.groups.find((g) => g.name === 'eye0').els, whirl.groups.find((g) => g.name === 'eye1').els],
      curl: parseFigure(PIRATES_CURL).all,
      flag: parseFigure(FLAG.svg).all,
    };
  }
  return parsed;
}
export function sceneElements(name) {
  const f = figures();
  if (!SCENES[name]) return null;
  return (f.scenes[name] ??= parseFigure(SCENES[name]).all);
}

// Szene zeichnen: ctx steht so, dass Rahmen-px passen (0,0 = Canvas-Ecke). Vorab das Meer über die ganze Fläche
// (gleicher Verlauf wie das erste rect der Szene, außerhalb geklemmt), damit bei hohen Fenstern kein Streifen bleibt.
// flags: Wellenfahnen der gebauten Szene (buildPaintedScene(...).flags, Entwurfs-px ab Feldecke), Tuch und Mast wie auf
// allen Karten (FLAG aus render-painted.js); die Zahl zeichnet render.js darüber.
export function drawSceneOn(ctx, name, box, flags = []) {
  const els = sceneElements(name);
  if (!els) return false;
  const sea = els[0];
  if (sea?.grad && GRADIENTS[sea.grad] && typeof ctx.createLinearGradient === 'function') {
    const [, y0, , y1] = sea.box;
    const g = ctx.createLinearGradient(0, y0, 0, y1);
    if (g) {
      for (const [o, c] of GRADIENTS[sea.grad].stops) g.addColorStop(o, c);
      ctx.fillStyle = g;
      ctx.fillRect(box[0], box[1], box[2] - box[0], box[3] - box[1]);
    }
  }
  drawElements(ctx, els);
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
  if (typeof document === 'undefined' || !SCENES[name]) return null;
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
export function drawSceneThumb(ctx, name) {
  if (!drawSceneOn(ctx, name, [0, 0, VIEW_WIDTH, VIEW_HEIGHT])) return false;
  ctx.save();
  ctx.translate(FRAME_MARGIN, FRAME_MARGIN);
  drawPirateMotion(ctx, 0, true);
  ctx.restore();
  return true;
}
// Vorschaubild rastern (nur Browser): ganzer Canvas VIEW_WIDTH x VIEW_HEIGHT mal scale, wie rasterizePainted
export async function rasterizeSceneThumb(name, scale) {
  if (typeof document === 'undefined' || !SCENES[name]) return null;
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
  const sea = SCENES[name] ? sceneElements(name)[0] : null;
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
// bite: laufender Biss des Hais (siehe sharkPose)
export function drawPirateMotion(ctx, t, reduced = false, bite = null) {
  const f = figures();
  const M = PIRATE_MOTION;
  const tt = reduced ? 0 : t;
  const wave = (ph) => (reduced ? 0 : swing(tt - (M.curl.phases[ph] ?? 0), M.curl.period, M.curl.swing)); // CSS: Verzögerung negativ
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  // Kringel: schwingen waagrecht, Versatz je Phase
  for (const [x, y, ph] of PIRATES_CURLS) {
    ctx.save();
    ctx.translate(x + wave(ph), y);
    drawElements(ctx, f.curl);
    ctx.restore();
  }
  // Strudel: Körper steht, Augen drehen um ihre Mitte
  const [wx, wy] = M.whirl.anchor;
  ctx.save();
  ctx.translate(wx, wy);
  drawElements(ctx, f.whirlBody);
  const a = (2 * Math.PI * ((tt / M.whirl.spin) % 1));
  M.whirl.eyes.forEach(([ex, ey], i) => {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(a);
    ctx.translate(-ex, -ey);
    drawElements(ctx, f.eyes[i]);
    ctx.restore();
  });
  ctx.restore();
  ctx.restore();
  // Hai in Ruhe unter den Figuren; springt er (Biss, ohne reduced motion), zeichnet ihn render.js über den Figuren
  if (!sharkLeaps(bite, reduced)) drawShark(ctx, t, reduced, bite);
}

// Springt der Hai gerade (dann liegt er über den Gegnern, damit das Zuschnappen sichtbar ist)?
export function sharkLeaps(bite, reduced = false) {
  return !!bite && !reduced;
}

// Hai: wippt nach oben und zurück, um den Anker auf scale vergrößert; beim Biss Sprung zum Gegner, Maul kurz offen.
// ctx steht im Feld wie bei drawPirateMotion.
export function drawShark(ctx, t, reduced = false, bite = null) {
  const f = figures(), S = PIRATE_MOTION.shark;
  const [px, py] = sharkPose(reduced ? 0 : t, reduced, bite);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  ctx.translate(px, py);
  ctx.scale(S.scale, S.scale);
  drawElements(ctx, biteOpen(bite, reduced) ? f.sharkBite : f.shark);
  ctx.restore();
}
