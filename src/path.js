// Geometrie des Gegner-Pfades (reine Funktionen, ohne DOM -> gut testbar).

// jumps: Indizes i, deren Abschnitt i..i+1 ein Sprung ist (Länge 0, keine Wegkacheln, auch schräg erlaubt)
export function buildPath(waypoints, tile, jumps = []) {
  const points = waypoints.map(([c, r]) => ({ x: (c + 0.5) * tile, y: (r + 0.5) * tile }));
  const segments = [];
  let length = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    const len = jumps.includes(i) ? 0 : Math.hypot(b.x - a.x, b.y - a.y);
    segments.push({ a, b, len, start: length });
    length += len;
  }
  return { points, segments, length };
}

// Position auf dem Pfad nach Strecke d (in Pixeln).
export function pointAt(path, d) {
  if (d <= 0) return { ...path.points[0] };
  for (const s of path.segments) {
    if (s.len > 0 && d <= s.start + s.len) {
      const t = (d - s.start) / s.len;
      return { x: s.a.x + (s.b.x - s.a.x) * t, y: s.a.y + (s.b.y - s.a.y) * t };
    }
  }
  return { ...path.points[path.points.length - 1] };
}

// B-282: sichtbare Wegkacheln bei Tunneln ([[i, j], ...] Wegpunkt-Indizes, Strecke i..j unter der Erde):
// alle Abschnitte außerhalb der Tunnel plus Ein- und Ausgangskachel jedes Tunnels. Ohne Tunnel = pathTiles.
export function visiblePathTiles(waypoints, tunnels = [], jumps = []) {
  if (!tunnels.length) return pathTiles(waypoints, jumps);
  const tiles = new Set();
  const under = (i) => tunnels.some(([a, b]) => i >= a && i < b); // Abschnitt i..i+1 liegt im Tunnel
  for (let i = 0; i < waypoints.length - 1; i++) {
    if (!under(i) && !jumps.includes(i)) for (const k of pathTiles([waypoints[i], waypoints[i + 1]])) tiles.add(k);
  }
  for (const [a, b] of tunnels) for (const [c, r] of [waypoints[a], waypoints[b]]) tiles.add(`${c},${r}`);
  return tiles;
}

// B-282: Tunnelstrecken als Wegstrecke (px) [{ from, to, entry, exit, points }]: entry/exit = Mitte der Öffnungen,
// points = Wegpunkte von Eingang bis Ausgang (für die Zeichnung der Verbindung).
export function tunnelSpans(path, tunnels = []) {
  return tunnels.map(([a, b]) => ({
    from: path.segments[a].start,
    to: b < path.segments.length ? path.segments[b].start : path.length,
    entry: { ...path.points[a] },
    exit: { ...path.points[b] },
    points: path.points.slice(a, b + 1).map((p) => ({ ...p })),
  }));
}

// Alle Kacheln, über die der Pfad läuft, als Set von "spalte,zeile".
// Erwartet achsenparallele Segmente.
export function pathTiles(waypoints, jumps) {
  const skip = Array.isArray(jumps) ? jumps : []; // auch als .map(pathTiles) nutzbar
  const tiles = new Set();
  for (let i = 0; i < waypoints.length - 1; i++) {
    if (skip.includes(i)) continue;
    const [c1, r1] = waypoints[i];
    const [c2, r2] = waypoints[i + 1];
    const dc = Math.sign(c2 - c1);
    const dr = Math.sign(r2 - r1);
    let c = c1;
    let r = r1;
    tiles.add(`${c},${r}`);
    while (c !== c2 || r !== r2) {
      c += dc;
      r += dr;
      tiles.add(`${c},${r}`);
    }
  }
  return tiles;
}

// B-213: Strecke (px), an der der Pfad zuerst durch den Punkt (x, y) läuft (Abstand höchstens tol); sonst null.
export function distanceAt(path, x, y, tol = 1) {
  for (const s of path.segments) {
    if (!(s.len > 0)) continue;
    const dx = (s.b.x - s.a.x) / s.len, dy = (s.b.y - s.a.y) / s.len;
    const t = Math.max(0, Math.min(s.len, (x - s.a.x) * dx + (y - s.a.y) * dy));
    if (Math.hypot(s.a.x + dx * t - x, s.a.y + dy * t - y) <= tol) return s.start + t;
  }
  return null;
}
