// Belebte Teile einer Karte (Bewohner, Tiere, Stoff, Wasser): eine Liste „Akteure“ und eine Funktion pose(a, t).
// Nur Zeichnen, keine Spiel-Logik. Vorlage: docs/design/export/drei-tore/r3/quelle/leben.mjs;
// Schnittstelle: docs/design/briefs/akt-3-kartenmodule.md.
import { TWO_PI, wrap, clamp01 } from './figure-sprites.js';
import { COLS, ROWS, TILE, FRAME_MARGIN } from './config.js';

// Arten, die auf dem Handy nur zur Hälfte gezeichnet werden (Wasserstriche, Falter, Blüten im Wind)
const THINNED = ['fliessen', 'flattern', 'wehtfort'];
// Arten, die nur in Bewegung Sinn haben (fehlen bei reduzierter Bewegung)
const MOVING_ONLY = ['aufflug-flug', 'schwarm', 'zug'];
export const SCHRECK_S = 1.1; // s Schreck nach einem Klopfen (Akteure mit schreck, art 'klopf')
// Stoff, Rauch, Wasser und Licht bleiben während einer Welle stehen; alles Lebende im Spielfeld zieht sich zurück
const SCENERY = /^(rauch|wasser|seerosenring|wimpel|tuch|laterne|herdfeuer|flamme|boot|bluetenblatt)/;
export const FADE = 0.8; // s für Rückzug und Rückkehr

export function hides(a) {
  if (a.hide !== undefined) return a.hide;
  if (SCENERY.test(a.fig)) return false;
  if (a.art === 'schwarm') return true; // zieht quer übers Feld
  const [x, y] = a.pts?.[0] ?? [a.x, a.y];
  return x >= FRAME_MARGIN && x <= FRAME_MARGIN + COLS * TILE && y >= FRAME_MARGIN && y <= FRAME_MARGIN + ROWS * TILE;
}

// Punkt, Richtung und Gesamtlänge bei Anteil u (0..1) eines Wegs [[x, y], ...]
function along(points, u) {
  const l = [0];
  for (let i = 1; i < points.length; i++) l.push(l[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]));
  const d = u * l[l.length - 1];
  let i = 1;
  while (i < points.length - 1 && l[i] < d) i++;
  const k = (d - l[i - 1]) / (l[i] - l[i - 1]);
  const a = points[i - 1], b = points[i];
  return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, dx: b[0] - a[0], dy: b[1] - a[1], length: l[l.length - 1] };
}
// Anteil auf dem Gang: v px/s, ph = Startanteil
const progress = (a, t) => wrap((t * a.v) / along(a.pts, 0).length + a.ph, 1);

// Lage eines Akteurs zur Zeit t (s): x, y, sx, sy, s, rot (Grad), al; knockAge = s seit dem letzten Klopfen (mit
// schreck: fig = Ersatzfigur und Hüpfer; reduced: ohne Hüpfer)
export function pose(a, t, knockAge = Infinity, reduced = false) {
  const q = { x: a.x, y: a.y, sx: a.sx ?? 1, sy: 1, s: a.s ?? 1, rot: 0, al: a.al ?? 1 };
  const w = a.p ? (TWO_PI * t) / a.p + (a.ph ?? 0) : 0;
  const u = a.p ? wrap(t / a.p + (a.ph ?? 0), 1) : 0;
  switch (a.art) {
    case 'atmen': q.sy = 1 + a.amp * Math.sin(w); break;
    case 'huepfen': { const v = Math.max(0, Math.sin(w)); q.y -= a.amp * v * v; q.sy = 1 + 0.04 * Math.sin(w * 2); break; }
    case 'wiegen': q.rot = a.amp * Math.sin(w); break;
    case 'wehen': q.sx *= 1 + 0.16 * Math.sin(w); q.rot = 6 * Math.sin(w * 0.5 + 1) + (a.tilt ?? 0); break;
    case 'nicken': q.rot = -a.amp * Math.max(0, Math.sin(w)); break;
    case 'schlagen': q.rot = u < 0.72 ? -a.amp * Math.sin((u / 0.72) * (Math.PI / 2)) : u > 0.82 ? 0 : -a.amp * (1 - (u - 0.72) / 0.1); break; // Ausholen, Schlag, Ruhe
    case 'treiben': q.x += a.amp * Math.sin(w); q.rot = 3 * Math.sin(w * 7); break;
    case 'kreisen': q.x += a.rx * Math.cos(w); q.y += a.ry * Math.sin(w); if (a.dreh) q.sx = Math.sin(w) > 0 ? 1 : -1; break;
    case 'steigen':
      q.y -= a.h * u; q.x += a.drift * u + 3 * Math.sin(u * 7); q.s *= 0.35 + 0.75 * u; q.al = a.al * (1 - u) * clamp01(u * 6); break;
    case 'flackern': q.sy = 1 + 0.14 * Math.sin(w) + 0.06 * Math.sin(w * 2.7); break;
    case 'gehen': { // pendel: hin und zurück, sonst Schleife mit Ein- und Ausblenden
      let v = progress(a, t), back = false;
      if (a.pendel) { v = wrap((t * a.v) / along(a.pts, 0).length / 2 + a.ph, 1); back = v > 0.5; v = back ? 2 - 2 * v : 2 * v; }
      const p = along(a.pts, v);
      q.x = p.x; q.y = p.y - 1.6 * Math.abs(Math.sin(t * 6 + a.ph * 40)); q.sx = (back ? -p.dx : p.dx) < -2 ? -1 : 1;
      if (!a.pendel) q.al = clamp01(Math.min(v, 1 - v) * 16);
      break;
    }
    case 'fliessen': {
      const v = progress(a, t), p = along(a.pts, v);
      q.x = p.x; q.y = p.y; q.rot = (Math.atan2(p.dy, p.dx) * 180) / Math.PI; q.al *= clamp01(Math.min(v, 1 - v) * 7);
      break;
    }
    case 'glitzern': { const v = Math.max(0, Math.sin(w)); q.al = v * v; q.s *= 0.5 + 0.7 * v; break; }
    case 'ring': // mit al: Klangbogen (enger, blendet auch weich ein)
      if (a.al === undefined) { q.s *= 0.5 + 1.2 * u; q.al = 1 - u; } else { q.s *= 0.5 + 0.9 * u; q.al = a.al * (1 - u) * clamp01(u * 5); }
      break;
    case 'flattern':
      q.x += a.rx * Math.sin(w) + 6 * Math.sin(w * 3); q.y += a.ry * Math.sin(w * 2) - 3 * Math.abs(Math.sin(t * 9 + a.ph));
      q.sx = 0.25 + 0.75 * Math.abs(Math.sin(t * 13 + a.ph)); break;
    case 'wehtfort': q.x += a.dx * u; q.y += a.dy * u + 14 * Math.sin(u * 14); q.rot = 720 * u; q.al = clamp01(Math.min(u, 1 - u) * 6); break;
    case 'aufflug': if (u >= 0.72) q.al = 0; break; // sitzt, solange der Flug (aufflug-flug) ruht
    case 'aufflug-flug':
      if (u < 0.72) q.al = 0;
      else {
        const v = (u - 0.72) / 0.28;
        q.x += 46 * Math.sin(TWO_PI * v); q.y -= 8 + 58 * Math.sin(Math.PI * v);
        q.sy = 0.45 + 0.55 * Math.abs(Math.sin(t * 14)); q.sx = Math.cos(TWO_PI * v) < 0 ? -1 : 1;
      }
      break;
    case 'schwarm': {
      const v = wrap(t / a.p, 1) / 0.34;
      if (v > 1) q.al = 0;
      else {
        // mit dx/dy vom eigenen Startpunkt, sonst die Bahn von Drei Tore
        const [x0, y0, dx, dy] = a.dx === undefined ? [250, 400, 520, -410] : [a.x, a.y, a.dx, a.dy];
        q.x = x0 + dx * v - a.i * 19 - (a.i % 2) * 8; q.y = y0 + dy * v + (a.i % 3) * 17 - 60 * Math.sin(Math.PI * v);
        q.sy = 0.35 + 0.65 * Math.abs(Math.sin(t * 11 + a.i)); q.al = clamp01(Math.min(v, 1 - v) * 6); q.s = 0.75;
      }
      break;
    }
    case 'zug': { // kleiner Vogelzug waagrecht ab (x, y)
      const v = wrap(t / a.p + (a.ph ?? 0), 1) / 0.34;
      if (v > 1) q.al = 0;
      else {
        q.x += 620 * v - a.i * 19; q.y += (a.i % 3) * 11 - 30 * Math.sin(Math.PI * v);
        q.sy = 0.35 + 0.65 * Math.abs(Math.sin(t * 11 + a.i)); q.al = clamp01(Math.min(v, 1 - v) * 6); q.s = 0.7;
      }
      break;
    }
    case 'klopf': // Ausrufezeichen, nur kurz nach einem Klopfen
      q.al = knockAge < SCHRECK_S ? 1 - (knockAge / SCHRECK_S) ** 2 : 0;
      if (!reduced) q.y -= 4 * Math.min(1, knockAge / 0.2);
      break;
  }
  if (a.schreck && knockAge < SCHRECK_S) {
    q.fig = a.schreck;
    if (!reduced) q.y -= (a.hops ?? 6) * Math.abs(Math.sin((Math.PI * knockAge) / 0.45)) * (1 - knockAge / SCHRECK_S);
  }
  return q;
}

// Welche Akteure in diesem Bild dran sind (air: die Flieger über den Türmen)
export function actorsFor(list, { air = false, reduced = false, compact = false } = {}) {
  const seen = {};
  return list.filter((a) => {
    const n = THINNED.includes(a.art) ? (seen[a.art] = (seen[a.art] ?? 0) + 1) : 0;
    if (compact && n && n % 2 === 0) return false;
    if (reduced && MOVING_ONLY.includes(a.art)) return false;
    return !!a.luft === air;
  });
}

// Listen, die ihre Rückzügler selbst markieren (Quellenvolk ab Runde 4): ohne `hide` bleibt der Akteur
export const marked = (list) => list.map((a) => ({ ...a, hide: !!a.hide }));
export const MARKED_FADE = 1.2;

// set = figureSet(...) der Karte (Sprites werden mitbenutzt), list = Akteurliste, fade = s für den Rückzug;
// delay: s bis zur Rückkehr nach der Welle, back: s fürs Einblenden
export function createActors(set, list, { fade = FADE, delay = 0, back = fade } = {}) {
  const cache = new Map();
  const pick = (opts) => {
    const key = `${!!opts.air}${!!opts.reduced}${!!opts.compact}`;
    if (!cache.has(key)) cache.set(key, actorsFor(list, opts));
    return cache.get(key);
  };
  let busy = false, from = 0, since = 0;
  // Anteil des Rückzugs (0 = da, 1 = weg), weich ab dem Wechsel von busy
  const away = (now, t) => {
    const at = () => clamp01(from + (busy ? Math.max(0, t - since) / fade : -Math.max(0, t - since - delay) / back));
    if (!!now !== busy) { from = at(); since = t; busy = !!now; }
    return at();
  };
  return {
    away,
    // t in s; opts = { air, reduced, compact, busy (Welle läuft), knockAge }, shown = shownIn(...) aus figure-sprites.js
    draw(ctx, t, opts, shown) {
      const gone = opts.reduced ? Number(!!opts.busy) : away(opts.busy, t);
      const posed = pick(opts).map((a) => {
        const q = pose(a, opts.reduced ? 0 : t, opts.knockAge, opts.reduced);
        if (gone && hides(a)) q.al *= 1 - gone;
        return [q.fig ?? a.fig, q, a.z];
      });
      posed.sort((a, b) => (a[2] ?? a[1].y) - (b[2] ?? b[1].y)); // hintere zuerst (z geht vor)
      for (const [fig, q] of posed) {
        set.draw(ctx, fig, q.x, q.y, { sx: q.s * q.sx, sy: q.s * q.sy, rot: (q.rot * Math.PI) / 180, alpha: q.al }, shown);
      }
    },
  };
}
