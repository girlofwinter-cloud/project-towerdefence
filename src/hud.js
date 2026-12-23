// Reine Darstellungs-Helfer fürs HUD (kein DOM).
import { START_LIVES, maxWavesFor, ENEMY_TYPES, BOSS_BAR, AUTO_WAVE_SETTING, isBoss, waveSummary, waveLooks, enemyName, enemyType, hordeWave, formationNote, hordeSupply, WAVE_BANNER, HORDE, WIDTH, BOSS_ANNOUNCE, TOP_BAR, CURSE_MEDALS, CURSES, CASTER_BOSSES, AKT3_STYLE, MAPS } from './config.js';
import { earlyStartPreview, canBuild, nearLava } from './game.js';
import { COLS, ROWS } from './config.js'; // B-313

// Herzreihe als Liste: true = verbleibendes Leben, false = verlorenes (nie negativ, gekappt).
export function heartStates(lives, max = START_LIVES) {
  const full = Math.max(0, Math.min(max, Math.floor(lives)));
  return Array.from({ length: max }, (_, i) => i < full);
}

// Herzreihe als Text: gefüllte Herzen für verbleibende, schwarze für verlorene Leben (Emoji-Rückfall).
export function livesText(lives, max = START_LIVES) {
  return heartStates(lives, max).map((f) => (f ? '❤️' : '🖤')).join('');
}

// Anzeige eines Fähigkeitsknopfs (B-058): Zustand, Füllanteil des Abklingbalkens, Ladungs-Abzeichen
// und zugänglicher Name. def = Eintrag aus ABILITIES, uses = bisherige Einsätze, left = Rest-Abklingzeit in s.
// fill: 1 = voll geladen (bereit), 0 = gerade ausgelöst; wächst während des Ladens.
export function abilityView(def, uses, left) {
  // Härtung (B-096): fehlende/ungültige Einsätze zählen wie 0 (sonst Abzeichen "NaN×").
  const n = Number.isFinite(uses) ? uses : 0;
  const remaining = def.maxUses !== undefined ? Math.max(0, def.maxUses - n) : null;
  const used = remaining === 0;
  // Ungültige Restzeit (NaN, undefined, ±Infinity) nicht als "bereit" werten (sonst voller Balken):
  // Rückfall auf die volle Abklingzeit, also "lädt" mit leerem Balken.
  const wait = Math.max(0, Number.isFinite(left) ? left : def.cooldown);
  const charging = !used && wait > 0;
  const fill = used ? 0 : charging ? Math.max(0, Math.min(1, 1 - wait / def.cooldown)) : 1;
  const state = used ? 'used' : charging ? 'charging' : 'ready';
  const badge = remaining !== null && !used ? `${remaining}×` : '';
  const status = used ? 'aufgebraucht' : charging ? `lädt noch ${Math.ceil(wait)} s` : 'bereit';
  const charges = badge ? `, noch ${remaining} ${remaining === 1 ? 'Ladung' : 'Ladungen'}` : '';
  return { state, fill, badge, aria: `${def.name}, ${status}${charges}` };
}

// B-030: Hinweis für überhitzte Türme (neben Lava auf der Karte Vulkan); leer, wenn der Turm normal schießt.
export const OVERHEAT_NOTE = 'Überhitzt: schießt langsamer';
// Grund der Überhitzung: Lava der Karte oder (B-394 Gluthitze) ein Nachbarturm
export const overheatReason = (tower, lava) => (nearLava(lava, tower.col, tower.row) ? 'neben Lava' : 'Nachbarturm');
export function overheatNote(tower) {
  return tower && tower.overheated ? OVERHEAT_NOTE : '';
}

// Relative Leuchtdichte einer Hex-Farbe (#rrggbb oder #rgb) nach WCAG 2.x. Ungültige Eingaben ergeben NaN.
export function relativeLuminance(hex) {
  // Kurzform #rgb auf #rrggbb erweitern
  if (typeof hex === 'string' && /^#[0-9a-f]{3}$/i.test(hex)) hex = `#${[...hex.slice(1)].map((c) => c + c).join('')}`;
  if (typeof hex !== 'string' || !/^#[0-9a-f]{6}$/i.test(hex)) return NaN;
  const lin = (i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(1) + 0.7152 * lin(3) + 0.0722 * lin(5);
}

// Kontrastverhältnis zweier Hex-Farben (1 bis 21), Reihenfolge egal; NaN bei ungültiger Farbe.
export function contrastRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

// B-005: Zustand des Knopfs „Welle starten“. Während einer Welle wird er bedienbar, sobald alle ihre Gegner
// gespawnt sind (bis zur letzten Welle), und zeigt dann den Frühstart-Bonus (B-123: sinkt mit jedem besiegten Gegner).
export function startButtonView(state) {
  const spawning = state.waveActive && state.spawnQueue.length > 0;
  const canStart = state.status === 'playing' && state.wave < maxWavesFor(state.mapId, state.mode) && !spawning;
  const next = state.wave + 1;
  let label = `Welle ${next} starten`;
  if (state.waveActive) {
    if (state.wave >= maxWavesFor(state.mapId, state.mode)) label = 'Letzte Welle läuft…';
    else label = spawning ? 'Welle läuft…' : `Nächste Welle +${earlyStartPreview(state)}`;
  } else if (canStart && state.autoWaveIn != null) {
    // B-121: Countdown bis zum automatischen Start (ganze Sekunden, aufgerundet); Klick startet sofort
    label = `Welle ${next} in ${Math.max(1, Math.ceil(state.autoWaveIn))}…`;
  }
  return { disabled: !canStart, label, showKey: canStart };
}

// Wellenanzeige im HUD: Zahl und kleiner Zusatz („ / 20“).
export function waveHudView(state) {
  return { wave: state.wave, small: ` / ${maxWavesFor(state.mapId, state.mode)}` };
}

// B-235: Vorschau der nächsten Welle („Kommt: …“) oder null, solange eine Welle läuft bzw. keine mehr kommt.
// B-316: Sonderwellen der Karten-Horde mit Namen.
export function wavePreviewText(state) {
  if (state.waveActive || state.status !== 'playing' || state.wave >= maxWavesFor(state.mapId, state.mode)) return null;
  const n = state.wave + 1;
  const special = hordeWave(n, state.mapId, state.hordeSeed);
  const list = enemyList(waveLooks(n, state.mapId, state.modifiers, state.hordeSeed), Boolean(special));
  const note = formationNote(n, state.mapId, Object.keys(waveSummary(n, state.mapId, state.modifiers, state.hordeSeed))); // B-393
  return `${special ? `Sonderwelle ${special.name}` : 'Kommt'}: ${list}${note ? `. ${note}` : ''}`;
}

// „3× Goblin, …“; bySize: größte Gruppe zuerst (Sonderwellen: Schwerpunkt vorn)
function enemyList(summary, bySize) {
  const entries = Object.entries(summary);
  if (bySize) entries.sort((a, b) => b[1] - a[1]);
  return entries.map(([type, k]) => `${k}× ${enemyName(type)}`).join(', ');
}

// B-317: Ankündigung der nächsten noch nicht gestarteten schweren Welle (Sonderwelle der Karte oder Welle mit Boss laut
// Spawn-Liste), ab Start der Welle HORDE.warnAhead davor: { wave, ahead, when, name, title, finale, tip, icon,
// bosses (Liste wie foeList), supply (Gold-Nachschub oder 0), supplyWave (Welle, vor der er kommt) } oder null.
export function waveWarningView(state) {
  if (state.status !== 'playing') return null;
  const near = [];
  const last = maxWavesFor(state.mapId, state.mode);
  for (let w = state.wave + 1; w <= Math.min(last, state.wave + HORDE.warnAhead); w++) near.push(w);
  const specialOf = (w) => (HORDE.slots.includes(w) ? hordeWave(w, state.mapId, state.hordeSeed) : null);
  const bossesOf = (w) => foeList(waveLooks(w, state.mapId, state.modifiers, state.hordeSeed)).filter((f) => isBoss(enemyType(f.type)));
  const n = near.find((w) => specialOf(w) || bossesOf(w).length);
  if (n === undefined) return null;
  const special = specialOf(n);
  const bosses = bossesOf(n);
  const finale = n === last;
  const lead = bosses.find((f) => CASTER_BOSSES.includes(f.type)) ?? bosses[0];
  // der Nachschub gehört zur Sonderwelle im Vorlauf, auch wenn davor noch eine Boss-Welle angekündigt wird
  const supplyWave = near.find((w) => specialOf(w) && hordeSupply(w, state.mapId) > 0);
  const ahead = n - state.wave;
  const when = ahead === 1 ? 'Nächste Welle' : `In ${ahead} Wellen`;
  const name = special?.name ?? (finale ? BOSS_ANNOUNCE.finale : BOSS_ANNOUNCE.name);
  return {
    wave: n,
    ahead,
    when,
    name,
    title: `${when}: ${name}`,
    finale,
    tip: special?.tip ?? BOSS_ANNOUNCE.tips[lead?.type] ?? BOSS_ANNOUNCE.tips.boss,
    // Zeichen der Sonderwelle in der Besetzung der Karte
    icon: (special ? MAPS[state.mapId]?.looks?.[special.icon] ?? special.icon : null) ?? lead?.type ?? 'boss',
    bosses,
    supply: supplyWave ? hordeSupply(supplyWave, state.mapId) : 0,
    supplyWave: supplyWave ?? null,
  };
}

// Nachschub-Text: gehört er nicht zur angekündigten Welle, nennt er seine
export function supplyText(warn) {
  if (!warn?.supply) return '';
  return `+${warn.supply} Gold ${warn.supplyWave === warn.wave ? 'Nachschub' : `vor Welle ${warn.supplyWave}`}`;
}

// Gegner einer Zusammenfassung als Liste { type, count, name }, größte Gruppe zuerst
function foeList(summary) {
  return Object.entries(summary).sort((a, b) => b[1] - a[1]).map(([type, count]) => ({ type, count, name: enemyName(type) }));
}
const foeText = (foes) => foes.map((f) => `${f.count}× ${f.name}`).join(', ');

// B-317: Inhalt der Wellen-Plakette (jede Vorschau) oder null:
// { heavy, finale, when, name, icon, bosses, supply, supplyText, later, foes, label }. bosses stehen neben der Überschrift,
// foes sind die übrigen Gegner der nächsten Welle; later = die Ankündigung meint eine spätere. label = Volltext für title/aria-label.
export function wavePlaqueView(state, warn = waveWarningView(state)) {
  if (!warn && (state.waveActive || state.status !== 'playing' || state.wave >= maxWavesFor(state.mapId, state.mode))) return null;
  const n = state.wave + 1;
  const all = foeList(waveLooks(n, state.mapId, state.modifiers, state.hordeSeed));
  const when = warn ? warn.when : 'Nächste Welle';
  const name = warn ? warn.name : '';
  const later = Boolean(warn) && warn.ahead > 1;
  const supply = supplyText(warn);
  const note = formationNote(n, state.mapId, Object.keys(waveSummary(n, state.mapId, state.modifiers, state.hordeSeed))); // B-393
  const label = [
    name ? `${when}: ${name}` : `${when}: ${foeText(all)}`,
    later ? ` (${foeText(foeList(waveLooks(warn.wave, state.mapId, state.modifiers, state.hordeSeed)))}). Nächste Welle: ${foeText(all)}`
      : name ? `: ${foeText(all)}` : '',
    supply ? `. ${supply}${warn.supplyWave === warn.wave ? ' davor' : ''}` : '',
    warn?.tip ? `. ${warn.tip}` : '',
    note ? `. ${note}` : '',
  ].join('');
  return {
    heavy: Boolean(warn), finale: Boolean(warn?.finale), when, name, icon: warn?.icon ?? null, bosses: warn?.bosses ?? [],
    supply: warn?.supply ?? 0, supplyText: supply, later,
    foes: warn && !later ? all.filter((f) => !isBoss(f.type)) : all, label,
  };
}

// B-317: Anzeigedauer des großen Banners. prev = { state, wave, ttl } oder null, warn = waveWarningView, dt in s.
// Startet je Spiel und Sonderwelle einmal; während der Pause läuft die Zeit nicht ab.
export function waveBannerStep(prev, warn, state, dt) {
  if (!warn) return prev && { ...prev, ttl: 0 };
  if (!prev || prev.state !== state || prev.wave !== warn.wave) return { state, wave: warn.wave, ttl: WAVE_BANNER.seconds };
  return { ...prev, ttl: state.paused ? prev.ttl : Math.max(0, prev.ttl - dt) };
}

// B-317: Seitenränder, in denen die Banner-Karte liegen darf: neben dem Feld (Rechteck in Fenster-px), abzüglich des
// seitlichen Turm-Überstands. Zu schmale Ränder fallen weg; width = Kartenbreite.
export function bannerAreas(field, viewport) {
  const over = WAVE_BANNER.towerOverhang * (field.right - field.left) / WIDTH;
  return [
    { left: 0, top: 0, right: field.left - over, bottom: viewport.height },
    { left: field.right + over, top: 0, right: viewport.width, bottom: viewport.height },
  ].filter((a) => a.right - a.left >= WAVE_BANNER.minWidth)
    .map((a) => ({ ...a, width: Math.min(WAVE_BANNER.maxWidth, Math.floor(a.right - a.left) - 6) }));
}

// B-317: freier Platz für das Banner: erste Lage (von oben, je Höhe von der Mitte aus) innerhalb area, an der eine Fläche
// size = { width, height } keines der Rechtecke in blocked berührt; { left, top } oder null. Rechtecke in Fenster-px.
export function bannerSpot(area, size, blocked, pad = 2, step = 4) {
  const minX = area.left + pad;
  const maxX = area.right - pad - size.width;
  const maxY = area.bottom - pad - size.height;
  if (maxX < minX || maxY < area.top + pad) return null;
  const mid = (minX + maxX) / 2;
  const xs = [mid];
  for (let d = step; d <= mid - minX + step; d += step) xs.push(Math.max(minX, mid - d), Math.min(maxX, mid + d));
  const hits = (x, y) => blocked.some((r) => x < r.right + pad && r.left - pad < x + size.width && y < r.bottom + pad && r.top - pad < y + size.height);
  for (let y = area.top + pad; y <= maxY; y += step) {
    for (const x of xs) if (!hits(x, y)) return { left: x, top: y };
  }
  return null;
}

// C-Abnahme 5: Fortschritt der laufenden Welle für die Füllung im Wellenknopf (nur Anzeige).
// Offen = noch zu spawnende plus lebende Gegner; peak = größter bisher gesehener Wert dieser Welle (main.js merkt ihn sich).
// Liefert den neuen peak und fill 0..1 (Anteil besiegter bzw. durchgelaufener Gegner); ohne laufende Welle 0.
export function waveProgress(state, peak = 0) {
  if (!state.waveActive) return { peak: 0, fill: 0 };
  const open = (state.spawnQueue?.length || 0) + (state.enemies?.length || 0);
  const top = Math.max(Number.isFinite(peak) ? peak : 0, open);
  return { peak: top, fill: top > 0 ? Math.min(1, Math.max(0, 1 - open / top)) : 0 };
}

// Akt III: Ansage zu Medusa (neu erschienen oder Turm versteinert) oder null. seen: WeakSet der schon gemeldeten
// Gegner und Effekte, je Ereignis eine Meldung.
export function medusaNotice(state, seen) {
  let text = null;
  for (const e of state.enemies) {
    if (e.type !== 'medusa' || seen.has(e)) continue;
    seen.add(e);
    text = AKT3_STYLE.notice.appear;
  }
  for (const fx of state.effects) {
    if (fx.kind !== 'petrify' || seen.has(fx)) continue;
    seen.add(fx);
    text = AKT3_STYLE.notice.petrify;
  }
  return text;
}

// B-180: Boss-Leisten (nur Anzeige). Eine Ansicht je lebendem Boss, die Nekromantin zuerst; mehr als max Bosse
// zählen in der letzten Leiste zusammen. Ansicht: { name, frac 0..1, phase (0 = ohne Phasen, 1, 2), shielded }.
export function bossBarViews(state, max = BOSS_BAR.maxBars) {
  const time = Number.isFinite(state?.time) ? state.time : 0;
  const bosses = (state?.enemies || []).filter((e) => e && isBoss(e) && e.hp > 0);
  bosses.sort((a, b) => CASTER_BOSSES.includes(b.type) - CASTER_BOSSES.includes(a.type));
  const view = (list) => {
    const hp = list.reduce((s, e) => s + (Number.isFinite(e.hp) ? e.hp : 0), 0);
    const maxHp = list.reduce((s, e) => s + (Number.isFinite(e.maxHp) ? e.maxHp : 0), 0);
    const one = list.length === 1;
    const def = ENEMY_TYPES[list[0].type];
    const key = list[0].look ?? list[0].type;
    const same = list.every((e) => e.type === list[0].type);
    const name = enemyName(key);
    return {
      name: one ? name : `${same ? name : 'Bosse'} ×${list.length}`,
      ...(AKT3_STYLE.gait[key] ? { figure: key } : {}), // Akt III: Porträt in der Leiste
      frac: maxHp > 0 ? Math.max(0, Math.min(1, hp / maxHp)) : 0,
      phase: one && def.phase2 ? (list[0].phase === 2 ? 2 : 1) : 0,
      shielded: list.some((e) => e.shieldUntil > time),
    };
  };
  const n = Math.max(1, max);
  if (bosses.length <= n) return bosses.map((e) => view([e]));
  return [...bosses.slice(0, n - 1).map((e) => view([e])), view(bosses.slice(n - 1))];
}

// B-180: Lage der Boss-Leiste auf dem Desktop: mittig in der Lücke zwischen HUD-Leiste (rechter Rand) und runden
// Knöpfen (linker Rand), Breite BOSS_BAR.width; ist die Lücke schmaler als width + gapPad, Breite = Lücke - gapPad.
export function bossBarPlacement(hudRight, buttonsLeft, width = BOSS_BAR.width, pad = BOSS_BAR.gapPad) {
  const gap = buttonsLeft - hudRight;
  if (!Number.isFinite(gap)) return null;
  const w = Math.max(0, gap < width + pad ? gap - pad : width);
  return { left: hudRight + (gap - w) / 2, width: w };
}

// Lücke zu schmal (unter BOSS_BAR.minWidth, z. B. mit Albtraum-Plakette): Leiste in voller Breite unter die HUD-Leiste,
// rechtsbündig mit deren rechtem Rand (nie links aus dem Bild). Sonst die Lage aus bossBarPlacement mit top = BOSS_BAR.top.
export function bossBarLayout(hudLeft, hudRight, hudBottom, buttonsLeft) {
  const p = bossBarPlacement(hudRight, buttonsLeft);
  if (!p) return null;
  if (p.width >= BOSS_BAR.minWidth) return { ...p, top: BOSS_BAR.top };
  return { left: Math.max(hudLeft, hudRight - BOSS_BAR.width), width: BOSS_BAR.width, top: hudBottom + BOSS_BAR.gapPad };
}

// Schalter Auto-Start: gespeicherte Wahl lesen und schreiben (Speicher fehlt oder wirft: Standard bzw. nichts tun).
export function loadAutoWave(storage) {
  try {
    const v = storage?.getItem(AUTO_WAVE_SETTING.storageKey);
    if (v === '0') return false;
    if (v === '1') return true;
  } catch { /* Speicher nicht lesbar: Standard */ }
  return AUTO_WAVE_SETTING.defaultOn;
}
export function saveAutoWave(storage, on) {
  try { storage?.setItem(AUTO_WAVE_SETTING.storageKey, on ? '1' : '0'); } catch { /* Speicher voll oder gesperrt */ }
}

// B-183: kleine Gold-Anzeige im HUD (nur Albtraum). check = Ergebnis von checkGoldCondition ({ ok, label }).
// Zeichen statt Emoji: ✓ noch erfüllt, ✗ verletzt. Ohne Albtraum oder ohne Bedingung: hidden.
export function goldGoalView(mode, check) {
  if (mode !== 'nightmare' || !check?.label) return { hidden: true, ok: false, text: '', mark: '', title: '' };
  const ok = check.ok === true;
  return {
    hidden: false,
    ok,
    text: `Gold: ${check.label}`,
    mark: ok ? '✓' : '✗',
    title: `Gold-Bedingung ${ok ? 'noch erfüllt' : 'verletzt'}: ${check.label}`,
  };
}

// B-193: Meldung beim Verpassen der Gold-Bedingung (Bauvorlage Albtraum-Gold-Anzeige). Silber ist noch möglich,
// solange in diesem Spiel kein Leben verloren ging (state.track.livesLost).
export function goldMissedText(state) {
  return state?.track?.livesLost > 0 ? 'Gold verpasst' : 'Gold verpasst – Silber ist noch möglich';
}

// B-394: Meldung im Albtraum, wenn eine Medaille außer Reichweite gerät (tier = höchste noch erreichbare)
export const curseMissedText = (tier) => `${CURSE_MEDALS[tier].name} verpasst – ${CURSE_MEDALS[tier - 1].name} ist noch möglich`;

// B-394: Schild während des Spiels: was der Fluch bewirkt, mit den Zahlen aus CURSES
// Ein Text je Fluch; towers = Zahl der gebauten Türme (nur Wenige Hände zählt mit)
const CURSE_NOTES = {
  fog: (c) => `Reichweite −${Math.round((1 - c.towerRange) * 100)} %`,
  revive: (c) => `Gegner stehen einmal mit ${Math.round(c.hpShare * 100)} % Leben wieder auf`,
  frost: (c) => `Alle ${c.interval} s friert ein Turm ${c.duration} s ein`,
  heat: () => 'Türme nebeneinander schießen langsamer',
  limit: (c, towers) => `Türme ${towers}/${c.maxTowers}`,
};
export function curseNoteText(curse, towers = 0) {
  const c = CURSES[curse];
  const hp = Math.round((c.enemyHp - 1) * 100);
  return { title: `Fluch ${c.name}:`, text: `${CURSE_NOTES[curse](c, towers)}${hp ? `, Gegner +${hp} % Leben` : ''}` };
}

// B-313: Bauplatz für den Erststart-Hinweis: freie Wiese direkt am Weg, möglichst mittig. null, wenn nichts frei ist.
export function towerHintTile(state) {
  let best = null;
  let bestScore = Infinity;
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < COLS; col++) {
      if (!canBuild(state, col, row).ok) continue;
      const nearPath = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dc, dr]) => state.blocked.has(`${col + dc},${row + dr}`));
      const dist = Math.hypot(col - (COLS - 1) / 2, row - (ROWS - 1) / 2);
      const score = dist + (nearPath ? 0 : COLS + ROWS); // Plätze am Weg haben immer Vorrang
      if (score < bestScore) { best = { col, row }; bestScore = score; }
    }
  }
  return best;
}

// Leiste oben (Desktop): wohin Holzleiste (linke Kante) und Knöpfe (Abstand rechts) rücken müssen, damit sich samt
// Kartenwahl (pickW, 0 = keine) nichts überdeckt. Ausgangslage hudLeft/btnRight bleibt, solange sie reicht; sonst rücken
// erst die Knöpfe nach rechts, dann die Leiste nach links. fits = passt in width.
export function topBarLayout({ width, hudLeft, btnRight, hudW, btnW, pickW = 0 }) {
  const need = hudW + TOP_BAR.gap + (pickW ? pickW + TOP_BAR.pickGap : 0) + btnW;
  const start = Math.max(TOP_BAR.menuRoom, hudLeft);
  const right = Math.max(TOP_BAR.edge, Math.min(btnRight, width - start - need));
  const left = Math.max(TOP_BAR.menuRoom, Math.min(start, width - right - need));
  return { hudLeft: left, btnRight: right, fits: left + need + right <= width };
}
