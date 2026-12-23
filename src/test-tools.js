// Werkzeuge der Testseite: reine Logik ohne DOM, verändern nur den Spielzustand.
// Nicht für das normale Spiel gedacht; die Testseite (src/test-page.js) ruft sie auf.
import { MAX_WAVES, maxWavesFor, TEST_TOOLS, waveFor, waveBonus, hordeSupply, WORLD_ROUTE, ENEMY_LOOKS } from './config.js';
import { maxLives, createGame, spawnEnemy } from './game.js';

// Gewünschte Welle auf 1..max (letzte Welle des Spiels) begrenzen (ungültige Eingaben ergeben Welle 1).
export function clampWave(n, max = MAX_WAVES) {
  const w = Math.floor(Number(n));
  if (!Number.isFinite(w)) return 1;
  return Math.max(1, Math.min(max, w));
}

// Entfernt alle Gegner, Geschosse und noch nicht gespawnte Gegner der laufenden Welle.
export function clearEnemies(state) {
  state.enemies = [];
  state.spawnQueue = [];
  state.projectiles = [];
}

// Setzt das Spiel direkt vor Welle n: der nächste Wellenstart startet Welle n. Türme bleiben stehen.
export function prepareWave(state, n) {
  const wave = clampWave(n, maxWavesFor(state.mapId, state.mode));
  clearEnemies(state);
  state.wave = wave - 1;
  state.waveActive = false;
  state.waveTime = 0;
  state.autoWaveIn = null; // B-121: Testseite startet die vorbereitete Welle nicht automatisch
  // Nach einem Spielende mit vollen Leben weiterspielen (sonst endet das Spiel beim ersten Leck).
  if (state.status !== 'playing') state.lives = maxLives(state);
  state.status = 'playing';
  return wave;
}

// Gold, das man bis zum Start von Welle n insgesamt eingenommen hätte: Startgold, Kopfgeld aller geplanten Gegner der
// Wellen davor (mit Modus-, Karten- und Elite-Faktoren wie im Spiel) und die Wellenboni. Beschworene Gegner
// (Nekromantin, Friedhof, Totengräber) und Frühstart-Boni zählen nicht mit, der Wert ist also eher etwas knapp.
export function waveGold(state, n) {
  const wave = clampWave(n, maxWavesFor(state.mapId, state.mode));
  const scratch = createGame({ mapId: state.mapId, mode: state.mode, curse: !!state.curse, seed: state.seed ?? state.hordeSeed });
  let gold = scratch.gold;
  for (let w = 1; w < wave; w++) {
    for (const e of waveFor(w, scratch.mapId, scratch.modifiers, scratch.hordeSeed)) gold += spawnEnemy(scratch, e.type, w, null, e.elite ?? null).reward;
    scratch.enemies = [];
    gold += waveBonus(w);
    gold += hordeSupply(w + 1, scratch.mapId); // B-317
  }
  return gold;
}

// Wird pro Frame aufgerufen: hält Gold bzw. Leben oben.
export function applyCheats(state, { infiniteGold = false, invincible = false } = {}) {
  if (infiniteGold && state.gold < TEST_TOOLS.gold) state.gold = TEST_TOOLS.gold;
  if (invincible && state.status === 'playing' && state.lives < maxLives(state)) state.lives = maxLives(state);
}

// Alle Fähigkeiten sofort wieder bereit (auch aufgebrauchte).
export function resetCooldowns(state) {
  for (const a of Object.values(state.abilities)) {
    a.readyAt = state.time;
    a.uses = 0;
  }
}

// Spielende erzwingen, um Overlay und Meldungen zu prüfen.
export function forceEnd(state, status) {
  if (status !== 'won' && status !== 'lost') return false;
  clearEnemies(state);
  state.waveActive = false;
  state.autoWaveIn = null; // B-121: kein Countdown nach Spielende
  state.status = status;
  return true;
}

// B-383: Weltzustände für die Testseite. Liefert die Siege je Karte und die Ansicht, die danach geöffnet wird.
// preview = Welten-Ebene im Zustand "Akt 3 entdeckt". Die Knöpfe nutzen den echten Stand, nicht "alles offen".
export const WORLD_PRESETS = [
  { id: 'leer', label: 'Nichts gewonnen' },
  { id: 'zwischen', label: 'Zwischenstand' },
  { id: 'fertig', label: 'Alles geschafft' },
  { id: 'entdeckt', label: 'Akt 3 entdeckt' },
];

export function worldPreset(id) {
  const route = WORLD_ROUTE.filter(({ type }) => type === 'route').map(({ map }) => map);
  const all = WORLD_ROUTE.map(({ map }) => map);
  const won = (ids) => Object.fromEntries(ids.map((m) => [m, { bestWave: maxWavesFor(m), stars: 1 }]));
  switch (id) {
    case 'leer': return { maps: {}, preview: false, view: 'insel' };
    case 'zwischen': return { maps: won(route.slice(0, Math.max(1, Math.ceil(route.length / 2)))), preview: false, view: 'insel' };
    case 'fertig': return { maps: won(route), preview: false, view: 'insel' };
    case 'entdeckt': return { maps: won(all), preview: true, view: 'welten' };
    default: return null;
  }
}

// Einen einzelnen Gegner an den Wegstart rufen (Typ oder Aussehen aus ENEMY_LOOKS), unabhängig von der Karte
export function callEnemy(state, key) {
  const look = ENEMY_LOOKS[key];
  const enemy = spawnEnemy(state, look?.type ?? key, Math.max(1, state.wave));
  if (look) enemy.look = key;
  else delete enemy.look;
  return enemy;
}
