// Zeichnen der Gegner (nur Darstellung, keine Spiel-Logik).
// Stil 1 (G7): Figuren aus dem Entwurf (Goblin Z.110, Flitzer Z.112, Troll Z.113, eingefroren Z.111), übrige
// Typen auf Goblin-Basis (src/figures.js). Je Typ x Frost x Pixeldichte ein Sprite, pro Frame nur drawImage
// mit Wippen, Schwanken und Spiegelung. Fußpunkt FIGURE_STYLE.enemyFoot unter der Wegmitte. Lebensbalken nur bei Schaden.
import { stumblePose, drawStumbleStars } from './painted-orogas.js'; // B-399
import { ENEMY_TYPES, ENEMY_STYLE, FIGURE_STYLE as S, TILE, ABILITIES, isBoss, NM_ENEMY_STYLE, NM_STYLE_OF_MAP, MASTER_FX, POISON_FX, AKT3_STYLE, CASTER_BOSSES } from './config.js';
import { skinKey } from './skins.js';
import { enemyFigure, drawScaleOf, shellStage, NECRO_VARIANT_P2 } from './figures.js';
import { drawAkt3Boss, drawAkt3Change, drawHarpyShadow, drawShieldRing, drawCerberusFire } from './render-akt3.js';
import { drawNecroBack, drawNecroSkulls, drawNecroShield, necroGlowOverflow } from './render-necro.js';
import { drawEliteRing, drawEliteBadge, drawEliteTrait, eliteBadgeSize, eliteGlyph } from './render-elite.js';
import { drawElements } from './svg-figure.js';
import { sprite, drawSprite, dprOf, drawHalo } from './sprites.js';
import { walkPhase, animSpeedFactor, facingFor, facingFlip, facingTilt } from './enemy-fx.js';
import { wailPulseLift } from './render-wail.js';
import { poisonDoses, drawPoisonRing, drawPoisonDrops, drawPoisonBubbles, netRest, netAlpha, drawNetRing, drawNetDome } from './render-poison.js';
import { diggerShovelAngle, diggerLean, drawDigClock, drawShovel, drawDigClod, digFlip, riseProgress } from './render-digger.js';

const TWO_PI = Math.PI * 2;
const U = TILE / S.unit; // Entwurfs-px -> Spiel-px
const FOOT = S.enemyFoot * U;
const HP = S.hp;

// Heil-Aura (deutlich dezenter als der Frost-Ring)
const HEAL_AURA_FILL = 'rgba(90,230,150,0.07)';
const HEAL_AURA_RING = 'rgba(120,240,170,0.28)';
const HEAL_AURA_WIDTH = 1.5;
const HEAL_AURA_PULSE = 0.04; // relative Radius-Schwankung
const HEAL_AURA_SPEED = 2; // Bogenmass pro Sekunde

// B-190: Albtraum-Stil der Gegner ('A' | 'B' | 'C') je Karte, wenn der Albtraum- oder Nacht-Look an ist, sonst null
export function nmEnemyStyle(mapId, on) {
  if (!on) return null;
  return Object.hasOwn(NM_STYLE_OF_MAP, mapId ?? '') ? NM_STYLE_OF_MAP[mapId] : 'A';
}

// Fußpunkt (y in Spiel-px) für die Tiefen-Sortierung
export function enemyFootY(e) {
  return e.y + FOOT;
}

// Heil-Aura: pulsierender, halbtransparenter Kreis mit Radius healRadius * TILE um einen Healer.
// Wird von render.js VOR den Figuren gezeichnet (liegt unter den Figuren). Andere Typen: nichts.
export function drawHealAura(ctx, e, time) {
  const def = ENEMY_TYPES[e.type];
  if (!def || !def.healRadius) return;
  const r = def.healRadius * TILE * (1 + Math.sin(time * HEAL_AURA_SPEED) * HEAL_AURA_PULSE);
  ctx.fillStyle = HEAL_AURA_FILL;
  ctx.beginPath();
  ctx.arc(e.x, e.y, r, 0, TWO_PI);
  ctx.fill();
  ctx.strokeStyle = HEAL_AURA_RING;
  ctx.lineWidth = HEAL_AURA_WIDTH;
  ctx.stroke();
}

// B-126: Schild-Blase um Gegner mit ward > 0 (Weltkoordinaten); Stärke = Anteil am Höchstschild
export function drawWardBubble(ctx, e, time) {
  if (!(e.ward > 0)) return;
  const c = ENEMY_STYLE.mage;
  const frac = Math.min(1, e.ward / (ENEMY_TYPES.mage.wardShare * e.maxHp));
  const r = e.radius + c.wardPad + Math.sin(time * c.wardSpeed + e.id) * c.wardPulse;
  ctx.save();
  ctx.globalAlpha = c.wardMinAlpha + (1 - c.wardMinAlpha) * frac;
  ctx.fillStyle = c.wardFill;
  ctx.beginPath();
  ctx.arc(e.x, e.y, r, 0, TWO_PI);
  ctx.fill();
  ctx.strokeStyle = c.wardInk; // dunkle Kante, damit die Blase auch auf Schnee und Sand steht
  ctx.lineWidth = c.wardRingWidth + 2;
  ctx.stroke();
  ctx.strokeStyle = c.wardRing;
  ctx.lineWidth = c.wardRingWidth;
  ctx.stroke();
  ctx.restore();
}

// B-317: ruhendes Gegner-Zeichen für Ankündigungen: Figur in ein Quadrat der Kantenlänge size eingepasst (Fußpunkt unten).
export function drawEnemyIcon(ctx, type, size) {
  const f = enemyFigure(type, false);
  if (!f) return;
  const k = size / Math.max(f.w, f.h);
  ctx.save();
  ctx.translate(size / 2, size);
  ctx.scale(k, k);
  ctx.translate(-f.w / 2, -f.h);
  paintFigure(ctx, f);
  ctx.restore();
}

// Figur zeichnen (Sprite, sonst direkt); eingefroren: Eis-Überzug über der Figur (Z.111)
function paintFigure(c, f) {
  if (f.glow) iceLayer(c, f, f.glow);
  drawElements(c, f.cloak ? f.front : f.still || f.els); // B-213: Schaufel (f.shovel) zeichnet drawEnemy live // B-180: Schatten und Umhang zeichnet drawNecroBack live
  if (f.shell) iceLayer(c, f, f.shell);
}
// Eis-Teile im 54 x 56-Rahmen des Entwurfs auf die Figur gestreckt (Fußpunkt unten mittig, Maße in figures.js)
function iceLayer(c, f, els) {
  const { origin, scale, size } = f.ice;
  c.save();
  c.translate(origin[0], origin[1]);
  c.scale(scale[0], scale[1]);
  c.translate(-size[0] / 2, -size[1]);
  drawElements(c, els);
  c.restore();
}

// B-190 Bildrate: Albtraum-Figur als Randlicht (ungedreht, schneller Blit) + ein Sprite (Eis-Schein, Fußaura, Körper,
// Eis-Hülle). Das Randlicht liegt damit unter der Fußaura statt darüber (am Fuß Deckkraft ~0,1, kaum sichtbar).
// Nekromantin: Randlicht, Fußaura, Live-Teil ohne Randlicht, Rest. false = ohne Sprites, Aufrufer zeichnet wie bisher.
const unionBox = (a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
function drawNmSplit(ctx, f, key, scale, e, time, still, dpr = 1) {
  const n = f.nm;
  const box = f.cloak ? n.underBox : unionBox(n.underBox, f.body);
  const sp = sprite(`enemy-nm:${key}`, box, scale, (c) => {
    if (f.glow) iceLayer(c, f, f.glow);
    drawElements(c, n.under);
    if (f.cloak) return;
    drawElements(c, n.still || n.els); // B-213: Schaufel live
    if (f.shell) iceLayer(c, f, f.shell);
  });
  if (!sp) return false;
  drawRim(ctx, n.rim, key, scale);
  drawHalo(ctx, sp, `enemy-nm:${key}`, dpr); // B-280: Randschein (nur wenn gesetzt)
  drawSprite(ctx, sp);
  if (!f.cloak) return true;
  drawNecroBack(ctx, n.live, e, time, still);
  const front = sprite(`enemy-nm-front:${key}`, f.body, scale, (c) => drawElements(c, f.front));
  if (front) drawSprite(ctx, front);
  return true;
}
// Randlicht (Kreis mit radialem Verlauf, dreh- und spiegelgleich): bei gleichmäßiger Skalierung ungedreht auf ganze
// Geräte-px (schneller Blit ohne Neuabtastung), sonst (Lodern des Glutlings) als Sprite in Figur-Koordinaten
function drawRim(ctx, rim, key, scale) {
  const m = typeof ctx.getTransform === 'function' ? ctx.getTransform() : null;
  const sx = m ? Math.hypot(m.a, m.b) : 0, sy = m ? Math.hypot(m.c, m.d) : 0;
  if (!(sx > 0) || Math.abs(sx - sy) > 1e-3 * sx || Math.abs(m.a * m.c + m.b * m.d) > 1e-3 * sx * sx) {
    const sp = sprite(`enemy-nm-rim:${key}`, rim.box, scale, (c) => drawElements(c, [rim]));
    if (sp) drawSprite(ctx, sp);
    return;
  }
  const ds = Math.round(sx * 100) / 100;
  const [x0, y0, x1, y1] = rim.box;
  const sp = sprite(`enemy-nm-rimd:${rim.grad}:${x1 - x0}:${ds}`, rim.box, ds, (c) => drawElements(c, [rim]));
  if (!sp) return;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const X = m.a * cx + m.c * cy + m.e, Y = m.b * cx + m.d * cy + m.f;
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(sp.canvas, Math.round(X - (cx - x0) * ds), Math.round(Y - (cy - y0) * ds));
  ctx.restore();
}

// Lebensbalken (Z.113) in Weltkoordinaten über der Figur: dunkle Kapsel, farbige Füllung
function capsule(ctx, x, y, w, h) {
  const r = h / 2;
  ctx.beginPath();
  ctx.arc(x + r, y + r, r, Math.PI / 2, Math.PI * 1.5);
  ctx.arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2);
  ctx.closePath();
}
// Lage des Lebensbalkens: [x, y, w] (y = Oberkante); auch für die Gifttropfen daneben (B-257)
const bar = [0, 0, 0];
function hpBarAt(e, f, k, rise) {
  bar[2] = Math.max(HP.minW, HP.share * f.w) * k;
  const top = enemyFootY(e) + ((f.body || f.box)[1] - f.h) * k - rise; // B-190: ohne Randlicht (f.body) // oberster Punkt der Figur (rise: Wippen, Lodern)
  bar[1] = top - (HP.gap + HP.h) * U;
  bar[0] = e.x - bar[2] / 2;
  return bar;
}
function drawHpBar(ctx, e, f, k, rise = 0) {
  if (!(e.hp < e.maxHp)) return; // nur bei Schaden
  const frac = Math.max(0, Math.min(1, e.hp / e.maxHp));
  if (!Number.isFinite(frac)) return;
  const [x, y, w] = hpBarAt(e, f, k, rise);
  ctx.fillStyle = HP.back;
  capsule(ctx, x, y, w, HP.h * U);
  ctx.fill();
  if (frac <= 0) return;
  const p = HP.pad * U;
  const iw = Math.max(HP.inner * U, (w - 2 * p) * frac);
  ctx.fillStyle = frac > 0.5 ? HP.good : frac > 0.25 ? HP.mid : HP.low;
  capsule(ctx, x + p, y + p, iw, HP.inner * U);
  ctx.fill();
}

// eingefärbtes, durchscheinendes Bild der ruhenden Figur
function drawVeiled(ctx, f, key, res, dpr, { tint, mix, alpha }) {
  ctx.save();
  ctx.globalAlpha *= alpha;
  const sp = sprite(`veil:${tint}:${key}`, f.box, res, (cx) => {
    paintFigure(cx, f);
    cx.globalCompositeOperation = 'source-atop';
    cx.globalAlpha = mix;
    cx.fillStyle = tint;
    cx.fillRect(f.box[0], f.box[1], f.box[2] - f.box[0], f.box[3] - f.box[1]);
  });
  if (sp) drawSprite(ctx, sp);
  else paintFigure(ctx, f);
  ctx.restore();
}

const frac = (v) => v - Math.floor(v);
// fester Zufallswert in [0, 1) aus zwei Zahlen (Flackern), ohne Math.random
const hash01 = (a, b) => frac(Math.sin(a * 12.9898 + b * 78.233) * 43758.5453);

// Heilende Hydra: pulsierender Ring am Boden (unter der Figur)
function drawHealRing(ctx, x, y, time, still) {
  const C = AKT3_STYLE.hydra.heal;
  const grow = still ? 1 : 1 + C.ringGrow * (0.5 - 0.5 * Math.cos((TWO_PI * time) / C.period));
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(x, y, C.ringRx * grow, C.ringRx * C.ringFlat * grow, 0, 0, TWO_PI);
  ctx.strokeStyle = C.ink;
  ctx.lineWidth = C.ringInkW;
  ctx.stroke();
  ctx.strokeStyle = C.color;
  ctx.lineWidth = C.ringW;
  ctx.stroke();
  ctx.restore();
}

// Aufsteigende Plus über der heilenden Hydra; bei reduzierter Bewegung oder Frost stehen sie
function drawHealRise(ctx, x, y, time, still, seed) {
  const C = AKT3_STYLE.hydra.heal;
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < C.count; i++) {
    const u = still ? (i + 0.5) / C.count : frac(time / C.period + i / C.count + seed);
    const px = x + (i - (C.count - 1) / 2) * C.spread;
    const py = y - C.start - u * C.rise;
    ctx.globalAlpha = still ? 1 : Math.min(1, 3 * (1 - u));
    ctx.beginPath();
    ctx.moveTo(px - C.arm, py);
    ctx.lineTo(px + C.arm, py);
    ctx.moveTo(px, py - C.arm);
    ctx.lineTo(px, py + C.arm);
    ctx.strokeStyle = C.ink;
    ctx.lineWidth = C.inkW;
    ctx.stroke();
    ctx.strokeStyle = C.color;
    ctx.lineWidth = C.w;
    ctx.stroke();
  }
  ctx.restore();
}

// Zusatzbild: Fledermaus Flügel oben/unten (steht bei Frost und reduzierter Bewegung), Panzerkäfer nach Schichten
function variantOf(e, type, time, still) {
  if (type === 'minotaur') return e.charging ? 1 : 0; // Akt III: Sturm-Bild
  if (type === 'medusa') return time - (e.castAt ?? -Infinity) < AKT3_STYLE.cast ? 1 : 0; // Akt III: wirkt
  if (type === 'hydra') return e.mending ? (still ? 1 : Math.floor(time / AKT3_STYLE.hydra.swap) % 2) : 0; // Akt III: heilt
  if (type === 'harpy') return still || !Number.isFinite(time) ? 0 : Math.floor(Math.abs(time) / AKT3_STYLE.harpy.flap) % 2;
  if (type === 'talos') return e.heelBroken && !(time - e.stageAt < AKT3_STYLE.talos.burst.swapAt) ? 1 : 0;
  if (type === 'cerberus') return 3 - (e.heads ?? 3); // verlorene Köpfe
  if (type === 'beetle') return shellStage(e.shell);
  if (type === 'bat' && !still && Number.isFinite(time)) return Math.floor(Math.abs(time) * ENEMY_STYLE.bat.flapHz) % 2;
  if (type === 'necro' && e.phase === 2) return NECRO_VARIANT_P2; // B-180: Phase 2 leuchtet magenta
  return 0;
}

// path ist optional (state.path); ohne Weg blickt die Figur nach rechts. reduced: prefers-reduced-motion
// (Fledermaus/Irrlicht wippen nicht, Glutling lodert nicht und sprüht keine Funken, Flügelschlag steht).
// bossBar (B-180): die Boss-Leiste im HUD ist sichtbar, dann kein kleiner Lebensbalken über Bossen.
// nm (B-190): Albtraum-Stil der Karte (nmEnemyStyle), null = heutige Figuren
// veil (Kartenmodule, z. B. Mondspiegel): { tint, mix, alpha } = Figur als Schattenbild, Balken und Zeichen bleiben klar
export function drawEnemy(ctx, e, time, path, reduced = false, bossBar = false, nm = null, veil = null) {
  const known = Object.hasOwn(ENEMY_TYPES, e.type) && enemyFigure(e.type, false);
  const type = known ? e.type : 'grunt'; // unbekannte Typen: Goblin
  const slowed = type !== 'ember' && time < e.slowUntil; // Glutling: nie Eis-Fassung
  const still = slowed || reduced;
  const fig = e.look && enemyFigure(e.look, false) ? e.look : type; // Akt III: Aussehen der Karte
  const variant = variantOf(e, fig, time, still);
  const style = nm && Object.hasOwn(NM_ENEMY_STYLE, nm) ? nm : null;
  const f = enemyFigure(fig, slowed, variant, style);
  const big = drawScaleOf(fig, f);
  const k = U * big * (AKT3_STYLE.size[fig] ?? 1);
  const angle = facingFor(path, e.dist);
  const flip = digFlip(e, facingFlip(angle)); // B-213: Totengräber blickt beim Graben zum Hügel
  const up = riseProgress(e, time, reduced); // B-213: ausgegrabene Gegner steigen aus der Grube
  if (!(up > 0)) return;
  const phase = walkPhase(time, e.id, animSpeedFactor(e, time));
  const s = Math.sin(phase);
  const dpr = dprOf(ctx);
  const c = ENEMY_STYLE[type];
  const floats = type === 'harpy' || type === 'bat' || type === 'wisp' || type === 'ember' || type === 'wail'; // eigenes Wippen/Lodern statt Gehen
  const wave = (hz) => (still || !Number.isFinite(time) ? 0 : Math.sin(TWO_PI * hz * time + (e.id || 0)));
  // B-214: Klagegeist schwebt hover ± hover Entwurfs-px und hebt sich kurz beim Puls
  // B-257: im Fangnetz (nie Boss) am Boden: Fledermaus und Irrlicht schweben nicht
  const rest = isBoss(e) ? 0 : netRest(e, time);
  const H = AKT3_STYLE.harpy;
  const lift = rest > 0 && (type === 'bat' || type === 'wisp' || type === 'harpy') ? 0
    : type === 'harpy' ? H.height + H.hover * wave(H.hoverHz)
    : type === 'bat' || type === 'wisp' ? c.hover * wave(c.hoverHz)
    : type === 'wail' ? c.hover + c.hover * wave(c.hoverHz) + wailPulseLift(e, time, reduced) : 0;
  let stretch = type === 'ember' && !still ? 1 + c.flameStretch * (0.5 + 0.5 * wave(c.flameHz)) : 1;
  let sway = slowed || floats ? 0 : s * S.sway;
  let bob = slowed || floats ? 0 : Math.abs(s) * S.bob;
  // Akt III: eigener Gang je Figur; steht bei Frost und reduzierter Bewegung. Sturm: schnellerer Gang mit Anlauf
  const charging = fig === 'minotaur' && e.charging;
  const gait = charging ? AKT3_STYLE.charge
    : fig === 'talos' && e.heelBroken ? AKT3_STYLE.talosHeel
    : (fig === 'cerberus' && AKT3_STYLE.cerberusHeads[e.heads]) || AKT3_STYLE.gait[fig];
  const seed = (e.id || 0) * 0.37;
  let back = 0;
  if (gait) {
    const p = Math.PI * (time / gait.step + seed);
    sway = still ? 0 : (Math.sin(p) * gait.sway * Math.PI) / 180;
    bob = still ? 0 : Math.abs(Math.sin(p)) * gait.bob;
    if (gait.lean) sway += (gait.lean * Math.PI) / 180; // nach vorn geneigt
    if (fig === 'hydra' && !still) { // atmet; heilend pulst sie als Ganzes
      const Y = AKT3_STYLE.hydra;
      stretch = 1 + (Y.breathe - 1) * (0.5 - 0.5 * Math.cos((TWO_PI * time) / Y.breathPeriod + seed));
    }
    const age = time - (e.chargeAt ?? -Infinity);
    if (charging && !still && age < gait.windup) back = Math.sin((Math.PI * age) / gait.windup) * gait.back * U;
  }

  // B-399: ins Stolpern geraten (Orogas klopft): kurzer Hüpfer und Taumeln statt Gehen
  const stumbling = time < e.stumbleUntil;
  if (stumbling) ({ tilt: sway, hop: bob } = stumblePose(e, time, reduced));

  const elite = e.elite && !isBoss(e) ? e.elite : null; // B-179: Bosse tragen nie ein Abzeichen
  if (elite) drawEliteRing(ctx, e, enemyFootY(e), f.w * k, time, still, style ? NM_ENEMY_STYLE[style].eye : null);
  if (type === 'bat') drawBatShadow(ctx, e, flip, lift);
  if (type === 'harpy') {
    const g = enemyFigure(fig, false);
    ctx.save();
    ctx.translate(e.x, enemyFootY(e));
    ctx.scale(flip * k, k);
    ctx.translate(-g.w / 2, -g.h);
    drawHarpyShadow(ctx, g, time, still);
    ctx.restore();
  }
  if (type === 'wisp' && !slowed) drawWispGlow(ctx, e, time, reduced, lift, rest > 0 ? MASTER_FX.net.wispDim : 1);
  const doses = poisonDoses(e, time);
  drawPoisonRing(ctx, e.x, enemyFootY(e), doses, big); // B-257: Giftdosen als Drittel am Boden
  if (rest > 0) drawNetRing(ctx, e.x, enemyFootY(e), rest, big, type === 'ember');
  const healing = fig === 'hydra' && e.mending;
  if (healing) drawHealRing(ctx, e.x, enemyFootY(e), time, still);
  if (type === 'necro') drawNecroSkulls(ctx, e, time, reduced, false); // hintere Schädel (Phase 2)
  if (f.shovel) drawDigClock(ctx, e, enemyFootY(e)); // B-213: Grab-Uhr unter der Figur

  ctx.save();
  if (up < 1) { // nur oberhalb des Fußpunkts sichtbar, Figur schiebt sich nach oben
    ctx.beginPath();
    ctx.rect(e.x - f.w * k, enemyFootY(e) - 2 * f.h * k, 2 * f.w * k, 2 * f.h * k);
    ctx.clip();
    ctx.translate(0, (1 - up) * f.h * k);
  }
  ctx.translate(e.x - flip * back, enemyFootY(e));
  ctx.scale(flip, 1);
  ctx.rotate(facingTilt(angle) * S.tilt + sway + (f.shovel ? diggerLean(e, slowed, reduced) * Math.PI / 180 : 0));
  const Y = AKT3_STYLE.hydra;
  const pulse = fig === 'hydra' && e.mending && !still ? 1 + (Y.pulse - 1) * (0.5 - 0.5 * Math.cos((TWO_PI * time) / Y.pulsePeriod)) : 1;
  ctx.scale(k * pulse, k * stretch * pulse);
  ctx.translate(-f.w / 2, -f.h - bob - lift);
  const key = `${fig}:${variant}:${slowed ? 1 : 0}:${style || ''}${skinKey(fig, slowed && fig === 'grunt' && !style ? 'gruntIced' : fig, variant)}:${dpr}`; // B-213: Schaufel nie im Sprite (f.still)
  if (veil) drawVeiled(ctx, f, key, k * dpr, dpr, veil);
  else if (f.live && !still) drawAkt3Boss(ctx, f, fig, time, { bob, sway, seed });
  else if (!(f.nm && drawNmSplit(ctx, f, key, k * dpr, e, time, still, dpr))) {
    if (f.cloak) drawNecroBack(ctx, f, e, time, still); // B-180: Schatten, Kugelschein und Umhang live, Rest als Sprite
    const sp = sprite(`enemy:${key}`, f.box, k * dpr, (cx) => paintFigure(cx, f));
    drawHalo(ctx, sp, `enemy:${key}`, dpr); // B-280: Randschein (nur wenn gesetzt)
    if (sp) drawSprite(ctx, sp);
    else paintFigure(ctx, f);
  }
  if (!still) drawAkt3Change(ctx, e, fig, time); // Akt III: Kopf verloren, Ferse geplatzt
  if (!still && fig === 'cerberus') drawCerberusFire(ctx, e, time);
  if (f.shovel) { // B-213: Schaufel live, Erdklumpen beim Wurf
    drawShovel(ctx, f, diggerShovelAngle(e, s, still, reduced));
    if (!still) drawDigClod(ctx, e);
  }
  ctx.restore();
  if (healing) drawHealRise(ctx, e.x, enemyFootY(e) - (f.h * k) / 2, time, still, (e.id || 0) * 0.37);
  if (rest > 0) drawNetDome(ctx, e.x, enemyFootY(e), f.w * k, netAlpha(e, time), type === 'ember', time, reduced); // B-257
  if (type === 'necro') drawNecroSkulls(ctx, e, time, reduced, true);
  if (CASTER_BOSSES.includes(type) || type === 'boss') drawNecroShield(ctx, e, time); // Albtraum: auch Oger-König Phase 2

  if (type === 'ember') {
    if (!reduced) drawEmberSparks(ctx, e, time);
    drawEmberSteam(ctx, e, time, reduced);
  }
  // Akt III: Amazone mit Schild-Kreis, bis der Blitz die Rüstung bricht
  if (fig === 'amazone' && e.armor > 0 && !(e.armorBrokenUntil > time)) drawShieldRing(ctx, e.x, enemyFootY(e) - (f.h * k) / 2, f.h * k * AKT3_STYLE.shield.radius);
  drawWardBubble(ctx, e, time);
  const rise = Math.max(0, lift) * k + (stretch - 1) * (f.h - f.box[1]) * k + (f.cloak ? necroGlowOverflow(f) * k : 0);
  if (!(bossBar && isBoss(e))) drawHpBar(ctx, e, f, k, rise);
  drawTraitMarks(ctx, e, hpBarAt(e, f, k, rise), time); // B-393
  if (stumbling) drawStumbleStars(ctx, e, hpBarAt(e, f, k, rise), time, reduced, traitMarks(e, time).length > 0); // B-399
  if (doses > 0) { // B-257: Tropfen rechts neben dem Lebensbalken, Blasen steigen vom Bauch
    const [bx, by, bw] = hpBarAt(e, f, k, rise);
    drawPoisonDrops(ctx, bx + bw + POISON_FX.dropGap, by + HP.h * U, Math.floor(e.poisonStacks)); // alle Dosen, Ring und Blasen bleiben bei 3
    drawPoisonBubbles(ctx, e.x, enemyFootY(e), f.h * k, doses, time, e.id || 0, reduced);
  }
  if (elite) {
    const top = enemyFootY(e) - (f.h + lift) * k;
    const kind = eliteGlyph(elite);
    if (kind) drawEliteTrait(ctx, e, kind, flip, top, enemyFootY(e), f.w * k, time, still);
    const size = eliteBadgeSize(big);
    drawEliteBadge(ctx, e.x + 0.28 * f.w * k, top - ENEMY_STYLE.elite.lift * size, size, elite);
  }
}

// B-393: Welche Zeichen trägt der Gegner? shield = brechbarer Schutz (Rüstung, Schild, Schale; weg, sobald gebrochen),
// blast = sprengfest ohne Schild, frost = kältefest.
export function traitMarks(e, time) {
  const broken = e.armorBrokenUntil > time;
  const shield = (e.armor > 0 && !broken) || e.ward > 0 || e.shell > 0;
  return [shield && 'shield', e.blastResist && !(e.armor > 0) && 'blast', e.frostproof && 'frost'].filter(Boolean);
}

// Zeichen mittig über dem Lebensbalken
function drawTraitMarks(ctx, e, [, by], time) {
  const marks = traitMarks(e, time);
  if (!marks.length) return;
  const M = ENEMY_STYLE.traitMark, r = M.r;
  const step = 2 * r + M.gap;
  let x = e.x - (step * (marks.length - 1)) / 2;
  const y = by - r - M.gap;
  for (const kind of marks) {
    ctx.fillStyle = M.ink;
    ctx.beginPath();
    ctx.arc(x, y, r + 1, 0, TWO_PI);
    ctx.fill();
    ctx.strokeStyle = ctx.fillStyle = M[kind];
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (kind === 'frost') {
      for (let i = 0; i < 3; i++) {
        const a = (Math.PI / 3) * i + Math.PI / 2;
        ctx.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r);
        ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
      }
      ctx.stroke();
    } else if (kind === 'shield') {
      ctx.moveTo(x - r * 0.75, y - r * 0.75);
      ctx.lineTo(x + r * 0.75, y - r * 0.75);
      ctx.lineTo(x + r * 0.6, y + r * 0.2);
      ctx.lineTo(x, y + r * 0.9);
      ctx.lineTo(x - r * 0.6, y + r * 0.2);
      ctx.closePath();
      ctx.fill();
    } else { // Bombe, durchgestrichen
      ctx.arc(x - r * 0.1, y + r * 0.15, r * 0.55, 0, TWO_PI);
      ctx.fill();
      ctx.beginPath();
      ctx.strokeStyle = M.strike;
      ctx.moveTo(x - r * 0.75, y - r * 0.75);
      ctx.lineTo(x + r * 0.75, y + r * 0.75);
      ctx.stroke();
    }
    x += step;
  }
}

// B-167: ruhender Bodenschatten der Fledermaus, versetzt in Blickrichtung; kleiner, wenn der Körper oben ist
export function drawBatShadow(ctx, e, flip = 1, lift = 0) {
  const c = ENEMY_STYLE.bat;
  const h01 = Number.isFinite(lift) && c.hover > 0 ? Math.max(0, Math.min(1, (lift / c.hover + 1) / 2)) : 0.5;
  const rx = c.shadowRx * U * (1 - c.shadowShrink * h01);
  ctx.fillStyle = c.shadow;
  ctx.beginPath();
  ctx.ellipse(e.x + (flip < 0 ? -1 : 1) * c.shadowDx * U, enemyFootY(e), rx, c.shadowRy * U, 0, 0, TWO_PI);
  ctx.fill();
}

// B-168: flackernder Lichthof hinter dem Irrlicht (Alpha springt je Bild im Bereich flicker; reduziert: fest)
// dim (B-257): Lichthof gedämpft, solange das Irrlicht im Fangnetz steckt
export function drawWispGlow(ctx, e, time, reduced = false, lift = 0, dim = 1) {
  const c = ENEMY_STYLE.wisp;
  const step = Number.isFinite(time) ? Math.floor(time * c.flickerHz) : 0;
  const f = reduced ? c.reducedFlicker : c.flicker[0] + (c.flicker[1] - c.flicker[0]) * hash01(e.id || 0, step);
  const y = enemyFootY(e) - (c.glowY + (Number.isFinite(lift) ? lift : 0)) * U;
  ctx.fillStyle = `rgba(${c.glowRgb},${(c.glowAlpha * f * (dim >= 0 && dim <= 1 ? dim : 1)).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(e.x, y, c.glowR * U, 0, TWO_PI);
  ctx.fill();
}

// B-170: Funken steigen aus der Flammenspitze; höchstens sparkMax je Glutling, je Funke feste Phase (kein Zustand)
export function drawEmberSparks(ctx, e, time) {
  const c = ENEMY_STYLE.ember;
  if (!Number.isFinite(time) || !(c.sparkRate > 0)) return;
  const n = Math.min(c.sparkMax, Math.ceil(c.sparkRate * c.sparkLife));
  const period = n / c.sparkRate;
  const tipY = enemyFootY(e) - c.sparkTop * U;
  ctx.fillStyle = c.sparkColor;
  for (let i = 0; i < n; i++) {
    const age = frac((time + i / c.sparkRate + (e.id || 0) * 0.37) / period) * period;
    if (age >= c.sparkLife) continue;
    const u = age / c.sparkLife;
    const r = c.sparkSize[i % 2] * (1 - 0.5 * u);
    ctx.beginPath();
    ctx.arc(e.x + Math.sin(u * Math.PI + i * 2) * c.sparkDrift, tipY - u * c.sparkRise, r, 0, TWO_PI);
    ctx.fill();
  }
}

// B-170: Dampf statt Eis. Aus dem Zustand ablesbar ist nur der Kälteschock (setzt slowUntil = Beginn + Dauer):
// in den ersten steamLife Sekunden danach steigen Dampfwölkchen auf. reduced: am Ort, ohne Steigen.
export function drawEmberSteam(ctx, e, time, reduced = false) {
  const c = ENEMY_STYLE.ember;
  const age = time - (e.slowUntil - ABILITIES.freeze.duration);
  if (!(age >= 0 && age < c.steamLife)) return;
  const u = age / c.steamLife;
  const foot = enemyFootY(e);
  ctx.fillStyle = `rgba(${c.steamRgb},${(c.steamAlpha * (1 - u)).toFixed(3)})`;
  ctx.strokeStyle = c.steamInk;
  ctx.lineWidth = c.steamLine;
  for (const [dx, dy] of c.steamPuffs) {
    const r = (c.steamR[0] + (c.steamR[1] - c.steamR[0]) * u) * U;
    ctx.beginPath();
    ctx.arc(e.x + dx * U, foot + (dy - (reduced ? 0 : u * c.steamRise)) * U, r, 0, TWO_PI);
    ctx.fill();
    ctx.stroke();
  }
}
