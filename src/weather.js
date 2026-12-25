// Wetter über dem ganzen Bildschirm (reine Optik, kein Spielstand). Jede Lage ist aus der Zeit berechnet, ohne eigenen
// Zustand. Die Stärke schwillt langsam an und ab, damit es nicht wie ein Muster wirkt.

// Karte -> Schichten. wolken = ziehende Wolkenschatten, nebel = weiche Schwaden, wolkenzug = einzelne ziehende Wolken, sonst Teilchen (KINDS).
export const WEATHER = {
  meadow: ['wolken', 'schauer'], ice: ['wolken', 'schneeboeen'], fork: ['wolken', 'zugregen', 'herbstlaub'],
  volcano: ['dunst-rauch', 'asche', 'glut'], pirates: ['wolken', 'tropenregen'], xmas: ['dunst', 'schnee'],
  graveyard: ['nebel', 'niesel'], race: ['wolken'], mine: ['staub', 'tropfen'], coast: ['nebel', 'niesel'],
  manta: ['wolken', 'dunst'], caravan: ['sandwehen'],
  giants: ['wolkenzug-leicht', 'zugregen', 'olivenlaub'], hallen: ['wolkenzug', 'tropfen'],
  windkreis: ['wolkenzug-leicht', 'olivenlaub'], orogas: ['gipfelsand', 'sandkoerner', 'sandsturm', 'funkeln'],
  runentore: ['zugregen', 'olivenlaub'], 'singende-steine': ['wolkenzug', 'bluetenstaub'], mondspiegel: ['gluehwuermchen'],
  'drei-tore': ['wolkenzug', 'schauer'], echo: ['wolkenzug', 'blueten'], 'pruefung-der-fuenf': ['wolkenzug', 'schnee'],
  'sechster-stuhl': ['wolkenzug-nacht', 'zugregen', 'funkeln'],
};
// Akt II (mode 'nightmare') hat eigene Stimmung mit Sturm, Nebel usw.: kein zweites Wetter darüber
export const weatherFor = (mapId, mode) => (mode !== 'nightmare' && Object.hasOwn(WEATHER, mapId) ? WEATHER[mapId] : []);

// n = Teilchen auf 1280x800, v = Fall/Flug (px/s), wind = seitlich, size = [min, max], color = 'r,g,b'
const KINDS = {
  schauer: { draw: 'rain', n: 361, v: 640, wind: 120, size: [10.8, 24.0], color: '225,240,255', alpha: 0.55, gusty: true },
  tropenregen: { draw: 'rain', n: 570, v: 780, wind: 210, size: [14.4, 31.2], color: '220,240,250', alpha: 0.59, gusty: true },
  niesel: { draw: 'rain', n: 304, v: 330, wind: 50, size: [4.8, 9.6], color: '205,220,235', alpha: 0.52 },
  schnee: { draw: 'flake', n: 228, v: 42, wind: 14, size: [1.7, 4.3], color: '255,255,255', alpha: 0.95, sway: 26 },
  schneeboeen: { draw: 'flake', n: 266, v: 30, wind: 190, size: [1.4, 3.6], color: '255,255,255', alpha: 0.95, sway: 18, gusty: true },
  asche: { draw: 'flake', n: 171, v: 26, wind: 22, size: [1.4, 3.8], color: '82,70,66', alpha: 0.91, sway: 30 },
  glut: { draw: 'glow', n: 65, v: -38, wind: 16, size: [1.6, 3.1], color: '255,150,60', alpha: 0.95, sway: 22 },
  funkeln: { draw: 'glow', n: 76, v: -10, wind: 6, size: [1.2, 2.9], color: '255,235,170', alpha: 0.95, sway: 14 },
  gluehwuermchen: { draw: 'glow', n: 53, v: -4, wind: 5, size: [1.9, 3.6], color: '200,255,160', alpha: 0.95, sway: 40 },
  bluetenstaub: { draw: 'glow', n: 87, v: 6, wind: 18, size: [1.2, 2.6], color: '255,245,190', alpha: 0.95, sway: 30 },
  staub: { draw: 'glow', n: 114, v: 5, wind: 8, size: [1.0, 2.2], color: '230,200,150', alpha: 0.78, sway: 24 },
  herbstlaub: { draw: 'leaf', n: 57, v: 52, wind: 60, size: [6.0, 10.8], colors: ['#d9822b', '#c4532a', '#e3b23c'], alpha: 0.95, sway: 46, gusty: true },
  olivenlaub: { draw: 'leaf', n: 38, v: 40, wind: 95, size: [4.8, 8.4], colors: ['#7f9a52', '#a9b86a', '#c8b45a'], alpha: 0.95, sway: 40, gusty: true },
  blueten: { draw: 'leaf', n: 57, v: 34, wind: 55, size: [3.6, 6.6], colors: ['#ffd9e2', '#fff3ee', '#f5b8c8'], alpha: 0.95, sway: 44 },
  sandwehen: { draw: 'sand', n: 209, v: 8, wind: 340, size: [12.0, 40.8], color: '240,210,150', alpha: 0.52, gusty: true },
  // Schauer, der aufzieht und wieder abzieht (period/on in s)
  zugregen: { draw: 'rain', n: 340, v: 660, wind: 140, size: [10.8, 24.0], color: '225,240,255', alpha: 0.55, gusty: true, period: 60, on: 28 },
  // Sandsturm in Böen: zieht auf, fegt durch, legt sich (Mensch 25.12.: Orogas klopft)
  sandsturm: { draw: 'sand', n: 750, v: 20, wind: 520, size: [24, 72], width: 4, color: '184,118,62', alpha: 0.85, gusty: true, period: 36, on: 18 },
  gipfelsand: { draw: 'sand', n: 260, v: 10, wind: 300, size: [14, 44], width: 3, color: '176,120,74', alpha: 0.7, gusty: true },
  sandkoerner: { draw: 'flake', n: 320, v: 34, wind: 330, size: [1.2, 3.2], color: '168,112,68', alpha: 0.85, sway: 16, gusty: true },
  tropfen: { draw: 'drip', n: 34, v: 520, wind: 0, size: [6.0, 10.8], color: '170,215,235', alpha: 0.95 },
};
const HAZE = {
  nebel: { color: '232,238,240', alpha: 0.35, n: 9, r: 300, v: 11 },
  dunst: { color: '235,240,245', alpha: 0.2, n: 7, r: 340, v: 8 },
  'dunst-rauch': { color: '90,72,68', alpha: 0.23, n: 8, r: 280, v: 10 },
  nachtdunst: { color: '150,170,225', alpha: 0.24, n: 8, r: 300, v: 9 },
  wolken: { color: '20,30,55', alpha: 0.23, n: 5, r: 330, v: 16 }, // Schatten
};

// Akt III (Mensch 25.12.: kein Flächennebel, sondern Wolken, die vorüberziehen): n Wolken auf 1280 px Breite
const CLOUDS = {
  wolkenzug: { color: '244,247,252', alpha: 0.5, n: 4, r: 120, v: 34 },
  'wolkenzug-leicht': { color: '244,247,252', alpha: 0.42, n: 3, r: 105, v: 30 },
  'wolkenzug-nacht': { color: '170,186,232', alpha: 0.4, n: 3, r: 120, v: 28 },
};
// Bauschen einer Wolke: [x, y, Radius] in Wolkenradien, flache Unterseite
const PUFFS = [[-0.95, 0.12, 0.42], [-0.5, -0.1, 0.58], [0.05, -0.28, 0.72], [0.62, -0.06, 0.54], [1.05, 0.14, 0.36], [-0.2, 0.16, 0.56], [0.42, 0.18, 0.52]];

// Fester Zufall je Teilchen (steht in jedem Lauf gleich)
export const rand = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const wrap = (v, size) => ((v % size) + size) % size;

// Stärke 0.35..1: zwei langsame Wellen übereinander
export const strength = (t, seed = 0) => 0.675 + 0.22 * Math.sin((t * Math.PI * 2) / 47 + seed) + 0.105 * Math.sin((t * Math.PI * 2) / 17 + seed * 3);

// Anteil eines Schauers 0..1: 4 s aufziehen, voll, 4 s abziehen, dann trocken
export function shower(kind, t) {
  const { period, on } = KINDS[kind];
  if (!period) return 1;
  const u = wrap(t, period);
  return Math.max(0, Math.min(1, u / 4, (on - u) / 4));
}

// Lage von Teilchen i einer Art zur Zeit t (s) in einer Fläche w x h; depth 0.55..1 (fern..nah)
export function particle(kind, i, t, w, h) {
  const K = KINDS[kind], depth = 0.55 + 0.45 * rand(i, 1), margin = 60;
  const W = w + margin * 2, H = h + margin * 2;
  // Böen: der Seitenwind drückt zeitweise stärker (als Weg integriert, sonst sprängen die Teilchen)
  const gust = K.gusty ? K.wind * 1.4 * (1 - Math.cos(t * 0.55)) * 0.6 : 0;
  const sway = K.sway ? K.sway * depth * Math.sin(t * (0.6 + rand(i, 5)) + i) : 0;
  const x = wrap(rand(i, 2) * W + (K.wind * t + gust) * depth + sway, W) - margin;
  const y = wrap(rand(i, 3) * H + K.v * depth * t * (0.85 + 0.3 * rand(i, 4)), H) - margin;
  return { x, y, depth, size: K.size[0] + (K.size[1] - K.size[0]) * rand(i, 6) };
}

// Weiche Scheibe je Farbe einmal zeichnen
const blobs = new Map();
function blob(color) {
  let c = blobs.get(color);
  if (!c) {
    c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d'), fill = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    fill.addColorStop(0, `rgba(${color},1)`);
    fill.addColorStop(0.55, `rgba(${color},0.55)`);
    fill.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = fill;
    g.fillRect(0, 0, 128, 128);
    blobs.set(color, c);
  }
  return c;
}

function haze(ctx, name, t, w, h) {
  const H = HAZE[name], sprite = blob(H.color);
  for (let i = 0; i < H.n; i++) {
    const r = H.r * (0.6 + 0.8 * rand(i, 7)), span = w + r * 4;
    // drei Lappen je Schwade: unregelmäßiger als ein Kreis
    const x = wrap(rand(i, 8) * span + H.v * (0.6 + rand(i, 9)) * t, span) - r * 2;
    const y = rand(i, 10) * h + 18 * Math.sin(t * 0.09 + i);
    ctx.globalAlpha = H.alpha * (0.7 + 0.3 * Math.sin(t * 0.13 + i * 2)) * strength(t, i);
    for (let j = 0; j < 3; j++) {
      const rx = r * (1 - j * 0.22), ry = rx * (0.36 + 0.2 * rand(i, 11 + j));
      ctx.drawImage(sprite, x + (rand(i, 14 + j) - 0.5) * r * 1.2 - rx, y + (rand(i, 17 + j) - 0.5) * r * 0.4 - ry, rx * 2, ry * 2);
    }
  }
  ctx.globalAlpha = 1;
}

// Lage von Wolke i: gleichmäßig über den Weg verteilt, damit dazwischen immer freie Sicht bleibt
export function cloud(name, i, t, w, h) {
  const C = CLOUDS[name], count = Math.max(2, Math.round(C.n * (w / 1280)));
  const r = C.r * (0.75 + 0.5 * rand(i, 30)), span = w + C.r * 6;
  const x = wrap(((i + 0.5 * rand(i, 31)) / count) * span + C.v * t, span) - C.r * 3;
  const y = h * wrap(0.12 + i * 0.37 + 0.1 * rand(i, 32), 0.9) + 8 * Math.sin(t * 0.12 + i);
  return { x, y, r, count };
}

function clouds(ctx, name, t, w, h) {
  const C = CLOUDS[name], sprite = blob(C.color);
  for (let i = 0; i < cloud(name, 0, t, w, h).count; i++) {
    const c = cloud(name, i, t, w, h);
    ctx.globalAlpha = C.alpha * (0.85 + 0.15 * rand(i, 33));
    for (const [px, py, pr] of PUFFS) {
      const rx = c.r * pr * 1.25, ry = c.r * pr;
      ctx.drawImage(sprite, c.x + px * c.r - rx, c.y + py * c.r - ry, rx * 2, ry * 2);
    }
  }
  ctx.globalAlpha = 1;
}

function particles(ctx, kind, t, w, h, density) {
  const K = KINDS[kind], power = strength(t, kind.length);
  const wet = shower(kind, t);
  if (!wet) return;
  const n = Math.round(K.n * density * ((w * h) / (1280 * 800)) * (K.draw === 'rain' || K.draw === 'sand' ? power : 1) * wet);
  const slant = (K.wind * (K.gusty ? 1 + 0.84 * Math.sin(t * 0.55) : 1)) / Math.abs(K.v || 1);
  ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const p = particle(kind, i, t, w, h);
    ctx.globalAlpha = K.alpha * p.depth;
    if (K.draw === 'rain') {
      ctx.strokeStyle = `rgb(${K.color})`;
      ctx.lineWidth = 1.6 * p.depth;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - p.size * slant * p.depth, p.y - p.size * p.depth);
      ctx.stroke();
    } else if (K.draw === 'sand') {
      ctx.strokeStyle = `rgb(${K.color})`;
      ctx.lineWidth = (K.width ?? 2.2) * p.depth;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.quadraticCurveTo(p.x - p.size * 0.5, p.y - 3 * Math.sin(t * 2 + i), p.x - p.size, p.y);
      ctx.stroke();
    } else if (K.draw === 'flake') {
      ctx.fillStyle = `rgb(${K.color})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.depth, 0, Math.PI * 2);
      ctx.fill();
    } else if (K.draw === 'glow') {
      const pulse = 0.55 + 0.45 * Math.sin(t * (1 + 2 * rand(i, 20)) + i);
      ctx.globalAlpha = K.alpha * p.depth * pulse;
      const r = p.size * p.depth * 4;
      ctx.drawImage(blob(K.color), p.x - r, p.y - r, r * 2, r * 2);
    } else if (K.draw === 'leaf') {
      const turn = t * (1.2 + 2 * rand(i, 21)) + i;
      ctx.fillStyle = K.colors[i % K.colors.length];
      ctx.beginPath();
      // taumeln: die Breite kippt
      ctx.ellipse(p.x, p.y, p.size * p.depth, Math.max(0.6, p.size * 0.5 * p.depth * Math.abs(Math.cos(turn * 1.7))), turn, 0, Math.PI * 2);
      ctx.fill();
    } else { // drip: einzelner Tropfen fällt, unten ein Ring
      const fall = 90 + 60 * rand(i, 22), period = 2.2 + 3 * rand(i, 23);
      const u = wrap(t + rand(i, 24) * period, period);
      const x = rand(i, 2) * w, y = rand(i, 3) * h, drop = fall / K.v;
      ctx.strokeStyle = `rgb(${K.color})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      if (u < drop) { ctx.moveTo(x, y - fall + u * K.v); ctx.lineTo(x, y - fall + u * K.v - p.size); }
      else if (u < drop + 0.6) {
        const v = (u - drop) / 0.6;
        ctx.globalAlpha = K.alpha * (1 - v);
        ctx.ellipse(x, y, 3 + 11 * v, 1.2 + 4 * v, 0, 0, Math.PI * 2);
      }
      ctx.stroke();
    }
  }
  // Regen: Aufschläge als kleine Ringe
  if (K.draw === 'rain') {
    ctx.strokeStyle = `rgb(${K.color})`;
    ctx.lineWidth = 1;
    for (let i = 0; i < n / 5; i++) {
      const period = 0.7 + rand(i, 25), round = Math.floor((t + rand(i, 26) * period) / period);
      const v = wrap(t + rand(i, 26) * period, period) / 0.35;
      if (v > 1) continue;
      ctx.globalAlpha = K.alpha * (1 - v);
      ctx.beginPath();
      ctx.ellipse(rand(i + round, 27) * w, rand(i + round, 28) * h, 1 + 6 * v, 0.5 + 2.5 * v, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

// layers = weatherFor(...); reduced: nur stehende Schwaden; compact (Handy): halb so viele Teilchen
export function drawWeather(ctx, layers, t, w, h, { reduced = false, compact = false } = {}) {
  ctx.clearRect(0, 0, w, h);
  for (const name of layers) {
    if (Object.hasOwn(HAZE, name)) haze(ctx, name, reduced ? 0 : t, w, h);
    else if (Object.hasOwn(CLOUDS, name)) clouds(ctx, name, reduced ? 0 : t, w, h);
    else if (!reduced) particles(ctx, name, t, w, h, compact ? 0.6 : 1);
  }
}
export const WEATHER_LAYERS = [...Object.keys(HAZE), ...Object.keys(CLOUDS), ...Object.keys(KINDS)];
