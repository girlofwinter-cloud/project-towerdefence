// Reine, DOM-freie Partikel-Logik fuer die Grafik-Effekte (kein Canvas -> in Node testbar).
// Der Zustand lebt NUR hier im Render-Umfeld, nie in game.js. Er laeuft mit der Spielzeit
// (state.time), nicht mit echter Zeit: Pause (dt = 0) altert nichts, Tempo skaliert mit.
// Alles ist vorab allokiert (feste Pools, Typed Arrays); im Hotpath entstehen keine Objekte.
// Zufall ist deterministisch (tileRand mit Zaehler), niemals Math.random.
import { tileRand } from './decor.js';
import { BOSS_ENTRY, FX_STYLE, MASTER_FX, isBoss, TILE, FRAME_MARGIN, PIRATE_MOTION } from './config.js';

export const MAX_PARTICLES = 256; // feste Obergrenze, ist der Pool voll wird das Aelteste ueberschrieben
export const MAX_TRACKED = 256; // gleichzeitig verfolgte Projektile (Schweif-Richtung, Treffer-Erkennung)
export const MAX_STEP = 0.1; // groesster Zeitschritt pro Frame (Tab im Hintergrund -> kein Ausbruch)

// Partikelarten (0 = frei)
export const K_NONE = 0;
export const K_SMOKE = 1;
export const K_ICE = 2;
export const K_SPARK = 3;
export const K_FLASH = 4;
export const K_COIN = 5;
export const K_DUST = 6; // Staub beim Boss-Auftritt (B-095), liegt unter den Gegnern
export const K_ROCK = 7; // Gesteinsbrocken beim Meteor-Einschlag (B-112), fliegen im Bogen
export const K_SUMMON = 8; // B-127: grüne Lichtfunken bei der Beschwörung der Nekromantin, steigen auf
export const K_LASER = 9; // B-259: Einschlag-Blitz des Falkenauges (Scharfschütze Stufe 3)

// Projektil-Typcodes (0 = unbekannt)
const TYPE_CODE = { arrow: 1, cannon: 2, frost: 3, sniper: 4 };
export const T_ARROW = 1;
export const T_CANNON = 2;
export const T_FROST = 3;
export const T_SNIPER = 4;

// Physik je Partikelart (Index = Art): Schwerkraft in px/s^2 (negativ = steigt), Daempfung pro Sekunde.
// Muenzen haben keine Schwerkraft: ihr Hopser kommt aus coinHop (B-068), die Physik treibt sie nur seitlich.
const GRAVITY = new Float32Array([0, -14, 40, 160, 0, 0, -10, 520, -30, 0]);
const DRAG = new Float32Array([0, 1.5, 2, 3, 0, 4, 3, 1, 2, 0]);

// Screen-Shake
export const SHAKE_MAX = 3; // Pixel, harte Obergrenze
export const SHAKE_DURATION = 0.3; // Sekunden Spielzeit
const SHAKE_FREQ = 55; // rad/s
export const BIG_EXPLOSION_RADIUS = 36; // ab diesem Radius (px) wackelt der Bildschirm (Kanone)
const SHAKE_STRENGTH = 2.5;
// Sperrzeit (Sekunden Spielzeit) nach einem ausgeloesten Shake: Der Kanonen-Splash ist immer gleich gross
// (die Radius-Schwelle filtert also nichts), bei mehreren Kanonen wuerde das Bild sonst dauernd wackeln.
// Explosionen waehrend der Sperre erzeugen weiter Funken und Rauch, nur keinen Shake.
export const SHAKE_COOLDOWN = 1.2;

// ---------- Aufbau und Reset ----------
export function createFx() {
  return {
    // Partikel-Pool
    px: new Float32Array(MAX_PARTICLES),
    py: new Float32Array(MAX_PARTICLES),
    pvx: new Float32Array(MAX_PARTICLES),
    pvy: new Float32Array(MAX_PARTICLES),
    page: new Float32Array(MAX_PARTICLES),
    plife: new Float32Array(MAX_PARTICLES),
    psize: new Float32Array(MAX_PARTICLES),
    pkind: new Uint8Array(MAX_PARTICLES),
    head: 0,
    seq: 0, // Zaehler fuer den deterministischen Zufall
    // Projektil-Verfolgung
    slotOf: new WeakMap(),
    sActive: new Uint8Array(MAX_TRACKED),
    sType: new Uint8Array(MAX_TRACKED),
    sLaser: new Uint8Array(MAX_TRACKED), // 1 = Falkenauge-Geschoss (Einschlag-Blitz statt Treffer-Stern)
    sStamp: new Int32Array(MAX_TRACKED),
    sX: new Float32Array(MAX_TRACKED),
    sY: new Float32Array(MAX_TRACKED),
    sTx: new Float32Array(MAX_TRACKED),
    sTy: new Float32Array(MAX_TRACKED),
    sDx: new Float32Array(MAX_TRACKED),
    sDy: new Float32Array(MAX_TRACKED),
    sOx: new Float32Array(MAX_TRACKED), // B-257: Abschussort (Spur des Giftpfeils)
    sOy: new Float32Array(MAX_TRACKED),
    frame: 0,
    // bereits gesehene Effekte
    seenEffects: new WeakSet(),
    // Zeit und Herkunft
    pathRef: null,
    lastTime: 0,
    // Shake
    shakeStart: 0,
    shakeStrength: 0,
    shakeLock: -Infinity, // Spielzeit des letzten ausgeloesten Shakes (fuer SHAKE_COOLDOWN)
    // Boss-Auftritt (B-067): bereits gesehene Gegner, letzter Bodenschlag
    seenEnemies: new WeakSet(),
    // B-112: Meteore, deren Einschlag (Partikel, Wackeln) schon ausgeloest wurde
    meteorHits: new WeakSet(),
    entryStart: -Infinity,
    entryX: 0,
    entryY: 0,
    entryR: 0,
    entryReduced: false,
    // reduzierte Bewegung (B-068): zuletzt von syncFx gesetzt, die Zeichnung liest es
    reduced: false,
    // B-095: letzter Reset kam von einem Zeitsprung rueckwaerts bei gleichem Weg (kein neues Spiel)
    timeJump: false,
  };
}

// Leert alles; es bleibt kein Zustand eines frueheren Spiels uebrig.
export function resetFx(fx) {
  fx.pkind.fill(0);
  fx.page.fill(0);
  fx.head = 0;
  fx.seq = 0;
  fx.sActive.fill(0);
  fx.sStamp.fill(0);
  fx.slotOf = new WeakMap();
  fx.seenEffects = new WeakSet();
  fx.frame = 0;
  fx.shakeStart = 0;
  fx.shakeStrength = 0;
  fx.shakeLock = -Infinity; // Sperre leeren
  fx.seenEnemies = new WeakSet();
  fx.meteorHits = new WeakSet();
  fx.entryStart = -Infinity;
  fx.entryReduced = false;
}

// Gleicht mit der Spielzeit ab. Neuer Weg (= neues Spiel) oder Zeit rueckwaerts -> Reset.
// Rueckgabe: Zeitschritt in Sekunden, 0 bei Pause/Reset, hoechstens MAX_STEP.
export function syncTime(fx, time, pathRef) {
  const t = Number.isFinite(time) ? time : 0;
  fx.timeJump = false;
  if (fx.pathRef !== pathRef || t < fx.lastTime) {
    const jump = fx.pathRef === pathRef;
    resetFx(fx);
    fx.timeJump = jump;
    fx.pathRef = pathRef;
    fx.lastTime = t;
    return 0;
  }
  let dt = t - fx.lastTime;
  fx.lastTime = t;
  if (!(dt > 0)) return 0;
  return dt > MAX_STEP ? MAX_STEP : dt;
}

// ---------- Zufall ----------
export function nextRand(fx) {
  return tileRand(fx.seq++, 17, 99);
}

// ---------- Partikel ----------
export function spawnParticle(fx, kind, x, y, vx, vy, life, size) {
  const i = fx.head;
  fx.head = (i + 1) % MAX_PARTICLES; // Ringpuffer: ueberschreibt das Aelteste
  fx.px[i] = x;
  fx.py[i] = y;
  fx.pvx[i] = vx;
  fx.pvy[i] = vy;
  fx.page[i] = 0;
  fx.plife[i] = life;
  fx.psize[i] = size;
  fx.pkind[i] = kind;
  return i;
}

export function liveParticles(fx) {
  let n = 0;
  for (let i = 0; i < MAX_PARTICLES; i++) if (fx.pkind[i] !== K_NONE) n++;
  return n;
}

// Altert und bewegt alle Partikel; bei dt <= 0 passiert nichts.
export function updateParticles(fx, dt) {
  if (!(dt > 0)) return;
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const k = fx.pkind[i];
    if (k === K_NONE) continue;
    const age = fx.page[i] + dt;
    if (age >= fx.plife[i]) {
      fx.pkind[i] = K_NONE;
      continue;
    }
    fx.page[i] = age;
    const damp = Math.max(0, 1 - DRAG[k] * dt);
    fx.pvx[i] *= damp;
    fx.pvy[i] = fx.pvy[i] * damp + GRAVITY[k] * dt;
    fx.px[i] += fx.pvx[i] * dt;
    fx.py[i] += fx.pvy[i] * dt;
  }
}

// ---------- Verfolgung der Projektile ----------
// Projektile haben in game.js eine id, in Tests aber nicht immer: darum Referenz-Zuordnung (WeakMap).
// Liefert den Slot (oder -1, wenn alle belegt sind). Richtung kommt aus der Bewegung seit dem letzten Frame.
export function trackProjectile(fx, p) {
  let s = fx.slotOf.get(p);
  const x = Number.isFinite(p.x) ? p.x : 0;
  const y = Number.isFinite(p.y) ? p.y : 0;
  const tx = Number.isFinite(p.tx) ? p.tx : x;
  const ty = Number.isFinite(p.ty) ? p.ty : y;
  if (s === undefined || !fx.sActive[s]) {
    s = -1;
    for (let i = 0; i < MAX_TRACKED; i++) {
      if (!fx.sActive[i]) { s = i; break; }
    }
    if (s < 0) return -1;
    fx.slotOf.set(p, s);
    fx.sActive[s] = 1;
    fx.sType[s] = Object.hasOwn(TYPE_CODE, p.towerType) ? TYPE_CODE[p.towerType] : 0;
    fx.sOx[s] = x;
    fx.sOy[s] = y;
    fx.sLaser[s] = p.master && p.master.markDuration ? 1 : 0;
    // Startrichtung: zum Ziel
    const dx = tx - x;
    const dy = ty - y;
    const len = Math.hypot(dx, dy);
    fx.sDx[s] = len > 0.01 ? dx / len : 1;
    fx.sDy[s] = len > 0.01 ? dy / len : 0;
  } else {
    const dx = x - fx.sX[s];
    const dy = y - fx.sY[s];
    const len = Math.hypot(dx, dy);
    if (len > 0.01) { // bei Stillstand (Pause) bleibt die alte Richtung
      fx.sDx[s] = dx / len;
      fx.sDy[s] = dy / len;
    }
  }
  fx.sX[s] = x;
  fx.sY[s] = y;
  fx.sTx[s] = tx;
  fx.sTy[s] = ty;
  fx.sStamp[s] = fx.frame;
  return s;
}

// Spuren je Frame (nur bei dt > 0): Kanone raucht, Frost verliert Eiskristalle.
export function trailParticles(fx, s) {
  const t = fx.sType[s];
  if (t === T_CANNON) {
    const r = nextRand(fx);
    spawnParticle(fx, K_SMOKE, fx.sX[s], fx.sY[s], (r - 0.5) * 16, (nextRand(fx) - 0.5) * 16, 0.35, 3 + r * 2);
  } else if (t === T_FROST) {
    const a = nextRand(fx) * Math.PI * 2;
    const v = 15 + nextRand(fx) * 25;
    spawnParticle(fx, K_ICE, fx.sX[s], fx.sY[s], Math.cos(a) * v, Math.sin(a) * v, 0.4, 1.2 + nextRand(fx));
  }
}

// Alles, was seit dem letzten Frame nicht mehr gemeldet wurde, ist verschwunden = Treffer.
export function sweepProjectiles(fx) {
  for (let s = 0; s < MAX_TRACKED; s++) {
    if (!fx.sActive[s] || fx.sStamp[s] === fx.frame) continue;
    fx.sActive[s] = 0;
    spawnHit(fx, fx.sType[s], fx.sTx[s], fx.sTy[s], fx.sLaser[s] === 1);
  }
}

// Treffer-Blitz plus Funken bzw. Eis. Kanonentreffer zeigt die Explosion (kind 'explosion').
// laser: Falkenauge (Stufe 3) zeigt statt des kleinen Sterns den Einschlag-Blitz (B-259).
export function spawnHit(fx, type, x, y, laser = false) {
  if (type === T_CANNON) return;
  if (laser) spawnParticle(fx, K_LASER, x, y, 0, 0, MASTER_FX.mark.traceLife, MASTER_FX.mark.flashR);
  else spawnParticle(fx, K_FLASH, x, y, 0, 0, FX_STYLE.hit.flashLife, 6); // Dauer rein optisch (STIL.md: 0,08 s)
  const n = type === T_FROST ? 5 : 3;
  const kind = type === T_FROST ? K_ICE : K_SPARK;
  for (let i = 0; i < n; i++) {
    const a = nextRand(fx) * Math.PI * 2;
    const v = 50 + nextRand(fx) * 90;
    spawnParticle(fx, kind, x, y, Math.cos(a) * v, Math.sin(a) * v, 0.22 + nextRand(fx) * 0.15, 1.5);
  }
}

// ---------- Effekte aus dem Spielzustand ----------
// Erkennt neue Effekte (Referenz-Merker) und leitet Partikel ab.
// reducedMotion (B-068): kein Wackeln bei Explosionen, Muenzen treiben nicht seitlich.
export function observeEffect(fx, e, time, reducedMotion = false) {
  if (!e || fx.seenEffects.has(e)) return;
  fx.seenEffects.add(e);
  const x = Number.isFinite(e.x) ? e.x : 0;
  const y = Number.isFinite(e.y) ? e.y : 0;
  if (e.kind === 'explosion' && e.meteor) return; // Meteor: Partikel erst beim Einschlag (meteorStep)
  if (e.kind === 'explosion') {
    const r = Number.isFinite(e.r) ? e.r : 0;
    const n = Math.min(14, 6 + Math.floor(r / 8));
    for (let i = 0; i < n; i++) {
      const a = ((i + nextRand(fx) * 0.8) / n) * Math.PI * 2;
      const v = 100 + nextRand(fx) * 130;
      spawnParticle(fx, K_SPARK, x, y, Math.cos(a) * v, Math.sin(a) * v, 0.25 + nextRand(fx) * 0.2, 1.5);
    }
    for (let i = 0; i < 3; i++) {
      spawnParticle(fx, K_SMOKE, x + (nextRand(fx) - 0.5) * r * 0.6, y + (nextRand(fx) - 0.5) * r * 0.6, 0, 0, 0.5, 5 + nextRand(fx) * 3);
    }
    if (!reducedMotion && r >= BIG_EXPLOSION_RADIUS && time - fx.shakeLock >= SHAKE_COOLDOWN) {
      fx.shakeLock = time;
      triggerShake(fx, time, SHAKE_STRENGTH);
    }
  } else if (e.kind === 'coin') {
    const drift = reducedMotion ? 0 : (nextRand(fx) - 0.5) * FX_STYLE.coin.drift;
    spawnParticle(fx, K_COIN, x, y - 6, drift, 0, 0.7, 3.5);
  } else if (e.kind === 'phase2') {
    triggerShake(fx, time, bossEntryShake(reducedMotion)); // B-180: Phasenwechsel wackelt wie der Boss-Auftritt
  } else if (e.kind === 'graveyardGlow' && Array.isArray(e.area)) {
    // B-212: je Grabstein (Ecken der Friedhoffläche) Erdklumpen; bei reduzierter Bewegung liegen sie still
    const G = FX_STYLE.graveyardGlow, [x0, y0, x1, y1] = e.area, d = G.inset * TILE;
    for (const [gx, gy] of [[x0 + d, y0 + d], [x1 - d, y0 + d], [x0 + d, y1 - d], [x1 - d, y1 - d]]) {
      for (let i = 0; i < G.clods; i++) {
        const a = nextRand(fx) * Math.PI * 2, v = reducedMotion ? 0 : G.clodSpeed * (0.5 + nextRand(fx) * 0.5);
        spawnParticle(fx, K_DUST, gx, gy, Math.cos(a) * v, Math.sin(a) * v * 0.5, G.clodLife, G.clodSize);
      }
    }
  } else if (e.kind === 'sharkBite') {
    // B-289: Wasserspritzer, wo der Hai aus dem Wasser schnellt (Tropfen = Partikel des Frost-Treffers);
    // reduzierte Bewegung: wenige Tropfen, die nicht fliegen
    const S = PIRATE_MOTION.shark, ax = S.anchor[0] - FRAME_MARGIN, ay = S.anchor[1] - FRAME_MARGIN;
    const n = reducedMotion ? S.splashStill : S.splash;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1.1 + 0.8 * ((i + nextRand(fx)) / n)); // nach oben gefächert
      const v = reducedMotion ? 0 : S.splashSpeed[0] + nextRand(fx) * (S.splashSpeed[1] - S.splashSpeed[0]);
      const dx = reducedMotion ? (i - (n - 1) / 2) * S.splashGap : (nextRand(fx) - 0.5) * S.splashSpread;
      spawnParticle(fx, K_ICE, ax + dx, ay,
        Math.cos(a) * v, Math.sin(a) * v, S.splashLife[0] + nextRand(fx) * (S.splashLife[1] - S.splashLife[0]), 1.5);
    }
  } else if (e.kind === 'summon') {
    // B-127: kleine grüne Lichtfunken; bei reduzierter Bewegung steigen sie nicht auf
    const S = FX_STYLE.summon;
    for (let i = 0; i < S.count; i++) {
      const a = ((i + nextRand(fx) * 0.6) / S.count) * Math.PI * 2;
      const vy = reducedMotion ? 0 : -S.speed * (0.5 + nextRand(fx) * 0.5);
      spawnParticle(fx, K_SUMMON, x + Math.cos(a) * S.spread, y + Math.sin(a) * S.spread * 0.5, 0, vy, S.life, S.size + nextRand(fx) * S.sizeVar);
    }
  }
}

// ---------- Meteor (B-112) ----------
// Phase eines Meteor-Effekts aus seinem Alter (max - ttl, Spielzeit): 'flight' (Anflug), 'blast' (Einschlag),
// 'crater' (Krater verblasst) oder 'none'. u = Fortschritt 0..1 innerhalb der Phase. Ergebnis in out
// (wiederverwendbar, keine Allokation pro Frame).
const PHASE = { phase: 'none', u: 0 };
export function meteorPhase(e, out = PHASE) {
  const M = FX_STYLE.meteor;
  out.phase = 'none';
  out.u = 0;
  if (!e || !Number.isFinite(e.ttl) || !Number.isFinite(e.max) || !(e.ttl > 0)) return out;
  const age = e.max - e.ttl;
  if (!(age >= 0)) return out;
  if (age < M.flight) { out.phase = 'flight'; out.u = age / M.flight; }
  else if (age < M.flight + M.blast) { out.phase = 'blast'; out.u = (age - M.flight) / M.blast; }
  else if (age < M.flight + M.blast + M.crater) { out.phase = 'crater'; out.u = (age - M.flight - M.blast) / M.crater; }
  return out;
}

// Loest beim ersten Frame nach dem Anflug den Einschlag aus (einmal pro Meteor): Funken, Gesteinsbrocken,
// Rauch und Wackeln. Ein schon lange vergangener Einschlag (z. B. nach Reset) wird nicht nachgeholt.
// reducedMotion: kein Wackeln, keine fliegenden Funken und Brocken, nur Rauch.
export function meteorStep(fx, e, time, reducedMotion = false) {
  if (!e || e.kind !== 'explosion' || !e.meteor || fx.meteorHits.has(e)) return false;
  const p = meteorPhase(e);
  if (p.phase === 'flight' || p.phase === 'none') return false;
  fx.meteorHits.add(e);
  if (p.phase !== 'blast' || p.u > 0.5) return false;
  const M = FX_STYLE.meteor;
  const x = Number.isFinite(e.x) ? e.x : 0;
  const y = Number.isFinite(e.y) ? e.y : 0;
  const r = Number.isFinite(e.r) && e.r > 0 ? e.r : 0;
  if (!reducedMotion) {
    for (let i = 0; i < M.sparks; i++) {
      const a = ((i + nextRand(fx) * 0.8) / M.sparks) * Math.PI * 2;
      const v = M.sparkSpeed + nextRand(fx) * M.sparkSpeedVar;
      spawnParticle(fx, K_SPARK, x, y, Math.cos(a) * v, Math.sin(a) * v, M.sparkLife * (0.6 + nextRand(fx) * 0.6), 1.5);
    }
    for (let i = 0; i < M.rocks; i++) {
      const a = ((i + nextRand(fx)) / M.rocks) * Math.PI * 2;
      const v = M.rockSpeed + nextRand(fx) * M.rockSpeedVar;
      // vy mit Auftrieb: Brocken fliegen hoch und fallen zurück (Schwerkraft K_ROCK)
      spawnParticle(fx, K_ROCK, x, y, Math.cos(a) * v, Math.sin(a) * v * 0.6 - M.rockLift, M.rockLife * (0.7 + nextRand(fx) * 0.5), M.rockSize * (0.7 + nextRand(fx) * 0.7));
    }
    fx.shakeLock = time;
    triggerShake(fx, time, M.shake);
  }
  for (let i = 0; i < M.smoke; i++) {
    const a = ((i + nextRand(fx) * 0.5) / M.smoke) * Math.PI * 2;
    const d = r * M.smokeSpread * (0.4 + nextRand(fx) * 0.6);
    spawnParticle(fx, K_SMOKE, x + Math.cos(a) * d, y + Math.sin(a) * d, Math.cos(a) * M.smokeSpeed, Math.sin(a) * M.smokeSpeed,
      M.smokeLife * (0.8 + nextRand(fx) * 0.4), M.smokeSize + nextRand(fx) * M.smokeSizeVar);
  }
  return true;
}

// ---------- Muenzen-Hopser (B-068) ----------
// Hoehenversatz (px, <= 0 = nach oben) einer Muenze beim Lebensanteil u (0..1): ein Sprung bis
// FX_STYLE.coin.hop, danach ein kleiner Nachhopser, dann liegt sie. Reduzierte Bewegung: immer 0.
export function coinHop(u, reducedMotion = false) {
  const c = FX_STYLE.coin;
  if (reducedMotion || !(u > 0) || u >= c.end) return 0;
  if (u < c.split) {
    const t = u / c.split;
    return 0 - c.hop * 4 * t * (1 - t); // 0 - ... vermeidet -0
  }
  const t = (u - c.split) / (c.end - c.split);
  return 0 - c.hop * c.bounce * 4 * t * (1 - t);
}

// Breitenfaktor (minWidth..1) einer sich drehenden Muenze; reduzierte Bewegung: 1 (keine Drehung).
export function coinSpin(u, reducedMotion = false) {
  const c = FX_STYLE.coin;
  if (reducedMotion || !Number.isFinite(u)) return 1;
  const w = Math.abs(Math.cos(u * Math.PI * c.spins));
  return w < c.minWidth ? c.minWidth : w;
}

// ---------- Boss-Auftritt (B-067) ----------
// Wackel-Staerke beim Erscheinen des Bosses: 0 bei prefers-reduced-motion, sonst unter SHAKE_MAX.
export function bossEntryShake(reducedMotion) {
  return reducedMotion ? 0 : Math.min(BOSS_ENTRY.shake, SHAKE_MAX);
}

// Fortschritt des Bodenschlag-Rings: 0..1 waehrend der Dauer, sonst -1 (nichts zeichnen).
export function bossEntryProgress(time, start) {
  const el = time - start;
  if (!(el >= 0) || el >= BOSS_ENTRY.ringDuration) return -1;
  return el / BOSS_ENTRY.ringDuration;
}

// Erkennt neue Gegner (Referenz-Merker); ein neuer Boss loest Bodenschlag (Ring) und Wackeln aus.
// reducedMotion: kein Wackeln, kein Staub, der Ring waechst nicht (bleibt als ruhiger Hinweis).
export function observeEnemy(fx, e, time, reducedMotion) {
  if (!e || fx.seenEnemies.has(e)) return;
  fx.seenEnemies.add(e);
  if (!isBoss(e)) return;
  const x = Number.isFinite(e.x) ? e.x : 0;
  const y = Number.isFinite(e.y) ? e.y : 0;
  const r = Number.isFinite(e.radius) ? e.radius : 0;
  fx.entryStart = time;
  fx.entryX = x;
  fx.entryY = y;
  fx.entryR = r;
  fx.entryReduced = !!reducedMotion;
  triggerShake(fx, time, bossEntryShake(reducedMotion));
  if (!reducedMotion) spawnBossDust(fx, x, y + r * BOSS_ENTRY.ringDrop, r);
}

// Staubwoelkchen am Boden rund um den Boss (B-095); fliegen flach nach aussen (Draufsicht).
export function spawnBossDust(fx, x, y, r) {
  const B = BOSS_ENTRY;
  const n = B.dustCount;
  for (let i = 0; i < n; i++) {
    const a = ((i + nextRand(fx) * 0.6) / n) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a) * B.ringFlat;
    const v = B.dustSpeed * (0.6 + nextRand(fx) * 0.4);
    spawnParticle(fx, K_DUST, x + c * r * B.dustStart, y + s * r * B.dustStart, c * v, s * v, B.dustLife, B.dustSize + nextRand(fx) * B.dustSizeVar);
  }
}

// Gesamter Ablauf pro Frame. Liest den Spielzustand nur, veraendert ihn nie.
// reducedMotion (prefers-reduced-motion, kommt aus main.js) schaltet Boss- und Explosions-Wackeln
// sowie Muenzen-Hopser aus.
export function syncFx(fx, state, reducedMotion = false) {
  const dt = syncTime(fx, state.time, state.path && state.path.points);
  fx.frame++;
  fx.reduced = !!reducedMotion;
  updateParticles(fx, dt);
  const projectiles = state.projectiles || [];
  for (let i = 0; i < projectiles.length; i++) {
    const s = trackProjectile(fx, projectiles[i]);
    if (s >= 0 && dt > 0) trailParticles(fx, s);
  }
  sweepProjectiles(fx);
  const effects = state.effects || [];
  for (let i = 0; i < effects.length; i++) {
    observeEffect(fx, effects[i], fx.lastTime, reducedMotion);
    if (effects[i] && effects[i].meteor) meteorStep(fx, effects[i], fx.lastTime, reducedMotion);
  }
  const enemies = state.enemies || [];
  if (fx.timeJump) {
    // Zeitsprung im selben Spiel (z. B. Testseite): schon vorhandene Gegner gelten als gesehen,
    // ein Boss auf dem Feld loest seinen Auftritt nicht noch einmal aus.
    for (let i = 0; i < enemies.length; i++) if (enemies[i] && typeof enemies[i] === 'object') fx.seenEnemies.add(enemies[i]);
  }
  for (let i = 0; i < enemies.length; i++) observeEnemy(fx, enemies[i], fx.lastTime, reducedMotion);
}

// ---------- Screen-Shake ----------
export function triggerShake(fx, time, strength) {
  const s = strength > SHAKE_MAX ? SHAKE_MAX : strength;
  if (!(s > 0)) return;
  if (s >= shakeAmplitude(time, fx.shakeStart, fx.shakeStrength)) {
    fx.shakeStart = time;
    fx.shakeStrength = s;
  }
}

// Amplitude (>= 0): 0 vor dem Start und nach dem Ende, dazwischen monoton fallend, nie ueber SHAKE_MAX.
export function shakeAmplitude(time, startTime, strength) {
  if (!(strength > 0)) return 0;
  const el = time - startTime;
  if (!(el >= 0) || el >= SHAKE_DURATION) return 0;
  const k = 1 - el / SHAKE_DURATION;
  return Math.min(strength, SHAKE_MAX) * k * k;
}

// Versatz in Pixel fuer eine Achse (0 = x, 1 = y); deterministisch, nur Zeichnung.
export function shakeOffset(time, startTime, strength, axis) {
  const a = shakeAmplitude(time, startTime, strength);
  if (a === 0) return 0;
  const phase = (time - startTime) * SHAKE_FREQ + (axis ? 1.7 : 0);
  return a * Math.sin(phase);
}
