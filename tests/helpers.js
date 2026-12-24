// Gemeinsame Hilfsfunktionen für die Unit-Tests
import assert from 'node:assert/strict';
import { update, canBuild, useAbility, meteorImpactStep } from '../src/game.js';
import { buildPath } from '../src/path.js';
import { WAYPOINTS, TILE, ENEMY_TYPES, FIGURE_STYLE, MAPS } from '../src/config.js';

// Testkarte mit allen MAX_WAVES Wellen: die Wiese ohne ihre Verkürzung (normalWaves), für Regeln zu den späten Wellen.
// Nur während fn angemeldet, damit Tests über alle Karten sie nicht sehen; fn bekommt die Karten-Id.
export const LONG_MAP = '__long';
export function onLongMap(fn) {
  MAPS[LONG_MAP] = { ...MAPS.meadow, normalWaves: undefined };
  try { return fn(LONG_MAP); } finally { delete MAPS[LONG_MAP]; }
}


// Hilfsfunktion: Spiel n Sekunden in kleinen Schritten laufen lassen
export function run(state, seconds, dt = 1 / 60) {
  for (let t = 0; t < seconds; t += dt) update(state, dt);
}

// Erstes freies Feld neben dem Weg finden
export function freeTileNearPath(state) {
  for (let r = 0; r < 14; r++) for (let c = 0; c < 20; c++) {
    if (canBuild(state, c, r).ok && (state.blocked.has(`${c},${r + 1}`) || state.blocked.has(`${c},${r - 1}`))) return [c, r];
  }
  throw new Error('kein Feld gefunden');
}

// ---------- Rendering mit Mock-Kontext (Tester) ----------
export function mockCtx(counts = {}) {
  const props = {};
  let depth = 0;
  return {
    counts,
    get depth() { return depth; },
    props,
    ctx: new Proxy({}, {
      get(_, k) {
        if (k in props) return props[k];
        return (...a) => {
          counts[k] = (counts[k] || 0) + 1;
          if (k === 'createLinearGradient' || k === 'createRadialGradient') return { addColorStop() {} };
          if (k === 'save') depth++;
          if (k === 'restore') { depth--; assert.ok(depth >= 0, 'restore ohne save'); }
        };
      },
      set(_, k, v) { props[k] = v; return true; },
    }),
  };
}

// Zeichnet einen Gegner auf einen Mock mit Matrix-Tracking; liefert Aufrufe, Weltpunkte und Grenzen.
export async function recordEnemy(over, time = 1, path = buildPath(WAYPOINTS, TILE), reduced = false) {
  const { drawEnemy } = await import('../src/render-enemies.js');
  const def = ENEMY_TYPES[over.type];
  const e = { id: 3, x: 200, y: 150, dist: 20, hp: 10, maxHp: 10, slowUntil: 0, slowFactor: 0.5, speed: def ? def.speed : 1, radius: def ? def.radius : 10, ...over };
  const props = {};
  const calls = [];
  const stack = [];
  const world = []; // { x, y, ext, hp }
  let m = [1, 0, 0, 1, 0, 0];
  let depth = 0;
  const HP = new Set([FIGURE_STYLE.hp.back, FIGURE_STYLE.hp.good, FIGURE_STYLE.hp.mid, FIGURE_STYLE.hp.low]); // Stil 1: Lebensbalken
  const tp = (x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  const scaleOf = () => Math.max(Math.hypot(m[0], m[1]), Math.hypot(m[2], m[3]));
  const add = (x, y, ext, box) => { const [wx, wy] = tp(x, y); world.push({ x: wx, y: wy, ext, box, hp: depth === 0 && HP.has(props.fillStyle), depth }); }; // Balken liegt außerhalb der Figur-Ebene
  const ctx = new Proxy({}, {
    get(_, k) {
      if (k in props) return props[k];
      return (...a) => {
        calls.push(k + ':' + a.map((v) => (typeof v === 'number' ? v.toFixed(2) : v)).join(',') + '|' + props.fillStyle + '|' + props.strokeStyle);
        if (k === 'save') { depth++; stack.push(m.slice()); }
        else if (k === 'restore') { depth--; assert.ok(depth >= 0); m = stack.pop(); }
        else if (k === 'translate') { m = [m[0], m[1], m[2], m[3], m[0] * a[0] + m[2] * a[1] + m[4], m[1] * a[0] + m[3] * a[1] + m[5]]; }
        else if (k === 'scale') { m = [m[0] * a[0], m[1] * a[0], m[2] * a[1], m[3] * a[1], m[4], m[5]]; }
        else if (k === 'rotate') {
          const c = Math.cos(a[0]), s = Math.sin(a[0]);
          m = [m[0] * c + m[2] * s, m[1] * c + m[3] * s, m[2] * c - m[0] * s, m[3] * c - m[1] * s, m[4], m[5]];
        }
        else if (k === 'fillRect' || k === 'strokeRect') { add(a[0], a[1], 0); add(a[0] + a[2], a[1] + a[3], 0); }
        else if (k === 'arc') add(a[0], a[1], a[2] * scaleOf());
        else if (k === 'ellipse') add(a[0], a[1], Math.max(a[2], a[3]) * scaleOf(), m[1] === 0 && m[2] === 0 && a[4] === 0 ? [a[2] * m[0], a[3] * m[3]] : undefined); // Box nur bei achsparalleler Ellipse
        else if (k === 'moveTo' || k === 'lineTo') add(a[0], a[1], 0);
      };
    },
    set(_, k, v) { props[k] = v; return true; },
  });
  drawEnemy(ctx, e, time, path, reduced);
  return { e, calls, depth, props, world, print: calls.join('\n'), figure: world.filter((p) => !p.hp) };
}

// Math.random darf in der Partikel-Logik nie benutzt werden
export async function withoutRandom(fn) {
  const orig = Math.random;
  Math.random = () => { throw new Error('Math.random verboten'); };
  try { return await fn(); } finally { Math.random = orig; }
}

// Stil 1: Ausdehnung der Figur (ohne Lebensbalken) aus recordEnemy, in Kacheln relativ zum Gegner
export function enemyExtent(r) {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const p of r.figure) {
    if (p.depth === 0) continue;
    const ex = p.box ? p.box[0] : p.ext, ey = p.box ? p.box[1] : p.ext;
    x0 = Math.min(x0, p.x - ex); x1 = Math.max(x1, p.x + ex);
    y0 = Math.min(y0, p.y - ey); y1 = Math.max(y1, p.y + ey);
  }
  return { w: (x1 - x0) / TILE, h: (y1 - y0) / TILE, top: (y0 - r.e.y) / TILE, bottom: (y1 - r.e.y) / TILE, left: (x0 - r.e.x) / TILE, right: (x1 - r.e.x) / TILE };
}

// Aufbau-Zeitmessung: n echte Neuaufbauten messen und die schnellste Zeit liefern.
// Last auf dem Rechner (parallele Testläufe, e2e) verfälscht einzelne Messungen nach oben,
// das Minimum misst die echte Aufbauzeit. prepare(i) bereitet außerhalb der Uhr einen frischen
// Aufbau vor (z. B. neuer Modul-Import, damit der Cache leer ist) und liefert die zu messende Funktion.
export async function minBuildMs(prepare, n = 3) {
  let best = Infinity;
  for (let i = 0; i < n; i++) {
    const build = await prepare(i);
    const t0 = performance.now();
    build();
    best = Math.min(best, performance.now() - t0);
  }
  return best;
}

// B-292: Liste auf die Karten beschränken, deren Reihenfolge/Inhalt ein Test festhält. Neue Karten in MAPS/MAP_BOOKS
// brechen so keine Reihenfolge-Prüfung der alten Karten; ihre Reihenfolge der alten untereinander bleibt geprüft.
export const onlyKnown = (list, known) => list.filter((id) => known.includes(id));

// B-292: die neun Karten, deren Werte in Tests eingefroren sind (Kartenreihenfolge siehe progress.test.js). Neue Karten
// stehen nicht hier: Prüfungen mit festen Zahlen je Karte überspringen sie, die allgemeinen Prüfungen über MAPS gelten für sie.
export const LEGACY_MAPS = ['meadow', 'ice', 'fork', 'volcano', 'pirates', 'graveyard', 'race', 'mine'];

// Meteor werfen und sofort aufschlagen lassen (ohne dass sich sonst etwas bewegt).
export function meteorHit(state, x, y) {
  const res = useAbility(state, 'meteor', x, y);
  for (const m of state.meteors) m.at = state.time;
  meteorImpactStep(state);
  return res;
}
