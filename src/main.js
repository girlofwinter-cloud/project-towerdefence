// Verbindet Spiel-Logik, Rendering und Bedienung (DOM, Maus, Tastatur).
import { PATH_SVG } from './path-icons.js';
import { MILESTONES, DAILY_BADGE_NAMES, BADGE_TIERS, NIGHTMARE, BOSS_BAR, TILE, mapText, AKT3_STYLE, FRAME_MARGIN, VIEW_WIDTH, VIEW_HEIGHT, PAINTED_STYLE, FIGURE_STYLE, SHOP_CARD, TOWER_TYPES, MAX_WAVES, maxWavesFor, MAPS, SPEED_STEPS, TARGET_MODES, MAX_SUBSTEP, LOW_LIVES, ABILITIES, ICON, VIEW_FIT, COIN_BURST, HUD_BAR, SOUND, meteorText, ALL_MAPS_OPEN, TUTORIAL, SKIN_SWITCH, MAP_SKINS, WORLD_ROUTE, TOP_BAR, RING_MENU, CURSES, CURSE_MEDALS } from './config.js';
import { tapMap, mapHit, mapNotice,
  createGame, stepGame, togglePause, buildTower, upgradeTower, sellTower, setTargetMode, startWave, setAutoWave,
  useAbility, abilityCooldownLeft, abilityMaxUses, canBuild, towerAt, towerStats, masterInfo, checkGoldCondition, maxLives, curseReachable, curseMedalFor, bowlAt, pourBowl, gateAt, knockGate,
} from './game.js';
import { renderView, drawTower, paintedStatus, paintedImage, setPaintedExtent, flagBoxes, drawSideMotion, setFlagCompact, loadingFill } from './render.js';
import { drawEnemyIcon } from './render-enemies.js';
import { abilityView, overheatNote, overheatReason, startButtonView, waveHudView, waveWarningView, wavePlaqueView, supplyText, topBarLayout, waveBannerStep, bannerSpot, bannerAreas, waveProgress, loadAutoWave, saveAutoWave, goldGoalView, goldMissedText, curseMissedText, curseNoteText, medusaNotice } from './hud.js';
import { drawIcon } from './render-icons.js';
import { buildTapStep, aimStep, fieldPoint, canvasSize, moveFocusTile, rotatePauseStep, fullscreenGate } from './input.js';
import { createSoundTracker, collectSounds, loadSoundOn, saveSoundOn, loadVolumes, saveVolumes } from './sound-events.js';
import { unlockAudio, setSoundOn, setVolumes, playSound, updateMusic } from './audio.js';
import { createKeyCode, createTapCode, loadSecretOpen, saveSecretOpen } from './secret.js';
import { setEnemySkin, skinSet } from './skins.js';
import { inSkinWindow, availableSkins, unlockSkinsForWin, nextSkin, chosenSkin, saveChosenSkin } from './skin-switch.js';
import { setNightmareOpenAll, loadProgress, saveProgress, reloadDaily, saveDaily, recordResult, isSiteOpen, isMapPlayable, newlyOpenedSites, isNightmareUnlocked, canEnterActTwo, actTwoTurnPending, markActTwoSeen, markVoyageSeen, nightmareResultLines, nightmareProgress, mapProgress, isMapWon, resultLines, siteStartMap, siteAfterResult, routeOfMap, MAP_ORDER, markPlayed, markTowerBuilt, towerHintVisible, markTutorialDone, tutorialPassed, markStorySeen, hasNightmareWin, curseOffered, curseMedal, markStoryDue, markEnemyEncountered, emptyProgress } from './progress.js';
import { mountEnemyBook } from './enemy-book.js';
import { dueStory } from './story-talk.js'; // B-311d
import { guideFor, guideTags } from './map-guide.js';
import { mountGuide } from './map-guide-view.js';
import { mountWeather } from './weather-view.js';
import { mountDailyCard } from './daily-card.js';
import { emptyDaily, todayString, recordQuestEvent } from './daily.js';
import { mountStartScreen, mountCosmeticsMenu, setWorldView, endView, doneSvg, nightmareWinView, nightmareLoseView, loseRingSvg, mapSelectOptions, curseSelectOptions, mapSelectValue, parseMapSelectValue, confirmLeaveText, curseSlotsHtml } from './screens.js';
import { activeCosmetics, activeDailyCosmetics } from './cosmetics.js';
import { badgeSvg, dailyBadgeSvg } from './badge-art.js';
import { fullscreenControl } from './fullscreen.js';
import { createBossBars } from './boss-bar.js';
import { nmWoodKind, nmWoodDeco, nmPlaquePlacement } from './nm-wood.js';
import { tutorialEligible, tutorialActive, startTutorial, endTutorial, advanceTutorial, tutorialAllows, tutorialLine, tutorialTarget } from './tutorial.js'; // B-329a
import { mountTutorialView, preloadFigures, endAlva } from './tutorial-view.js';
import { openTalk, nextTalkPage, closeTalk, talkLine, loadAlvaOn, saveAlvaOn, endLine, alvaAway, alvaVoice, dailyLine, markDailyLineSeen } from './alva-talk.js'; // B-329b
import { ringRadius, tileCenterPx, ringCenter, infoOnLeft, pickTower, buildRingView, towerRingView } from './ring-menu.js';

const canvas = document.getElementById('game');
canvas.width = VIEW_WIDTH; // Stil 1: Feld + Rand (Wald, Burg, Fahne); HiDPI-Größe setzt fitCanvas()
canvas.height = VIEW_HEIGHT;
const ctx = canvas.getContext('2d');

// C1: Vollbild. Die Lage rechnet style.css (--u) aus diesen Maßen; hier nur die Zahlen aus config.js setzen.
for (const [k, v] of Object.entries({ 'view-w': VIEW_WIDTH, 'view-h': VIEW_HEIGHT, 'field-w': VIEW_WIDTH - 2 * FRAME_MARGIN, 'field-h': VIEW_HEIGHT - 2 * FRAME_MARGIN, frame: FRAME_MARGIN })) {
  document.documentElement.style.setProperty(`--${k}`, String(v));
}

// ---------- HiDPI ----------
// Die Anzeigegröße des Canvas legt allein style.css fest (Vollbild und Handy quer: --cw x --ch).
// Hier nur der Backing-Store = Anzeigegröße x Pixeldichte (höchstens VIEW_FIT.maxDpr und maxSide je Seite, canvasSize in input.js);
// frame() zeichnet mit setTransform(view.sx, ...) weiter in Canvas-Einheiten (VIEW_WIDTH x VIEW_HEIGHT).
const view = { sx: 1, sy: 1 };
const compactQuery = window.matchMedia('(max-width: 759.98px), (max-height: 519.98px)'); // = Kompakt-Schwelle in style.css
// B-137: Handy quer (Feld mittig, Landschaft bis an den Rand) und Drehhinweis im Hochformat, gleiche Abfragen wie style.css
const landscapeQuery = window.matchMedia('(max-height: 519.98px) and (orientation: landscape)');
const rotateQuery = window.matchMedia('(orientation: portrait) and (pointer: coarse)');
// Gemalte Seitenzonen (scharf, deckungsgleich mit dem Canvas): Vollbild und Handy quer; sonst unscharfes Bild dahinter
const paintedSides = () => !compactQuery.matches || landscapeQuery.matches;
function fitCanvas() {
  const s = canvasSize(canvas.clientWidth, Infinity, window.devicePixelRatio || 1, compactQuery.matches ? VIEW_FIT.maxSide : Infinity);
  if (canvas.width !== s.width || canvas.height !== s.height) { canvas.width = s.width; canvas.height = s.height; }
  view.sx = s.sx;
  view.sy = s.sy;
  afterFit();
}
let afterFit = () => {}; // misst die Seitenzonen (unten gesetzt, sobald #backdrop bereit ist)
// Wechsel der Pixeldichte (Fenster auf anderen Monitor, Browser-Zoom): Abfrage gilt nur für den aktuellen Wert, daher neu anmelden
function watchDpr() {
  const q = window.matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`);
  q.addEventListener('change', () => { fitCanvas(); watchDpr(); }, { once: true });
}
window.addEventListener('resize', fitCanvas);
if (typeof ResizeObserver === 'function') new ResizeObserver(fitCanvas).observe(canvas);
fitCanvas();
watchDpr();
// Stil 1: Schrift der Stufenmarken früh laden (Canvas-Text löst das Laden selbst nicht aus)
if (document.fonts && document.fonts.load) document.fonts.load('14px "Lilita One"').catch(() => {});
// C-Abnahme 1: Seitenzonen. Im Vollbild ist #backdrop dieselbe gemalte Fläche wie der Canvas (render.js rastert Canvas plus
// Seitenzonen in einem Bild, der Canvas zeigt davon den Ausschnitt 1:1), daher keine Naht an der Canvas-Kante.
// Handy quer genauso (Landschaft bis an den Rand); nur das schmale Fenster (Kompakt) behält das unscharfe, verkleinerte Bild.
const backdrop = document.getElementById('backdrop');
const sideMotion = document.getElementById('backdrop-motion');
let backdropFor = null, sideFor = null; // sideFor: Lage der Bewegungsebene { l, t, w, h, W, H, dark } in Geräte-px
// Seitenzonen in Geräte-px messen und an render.js melden (auf PAINTED_STYLE.sideZone.quantum aufgerundet: seltener neu rastern)
function measureExtent() {
  setFlagCompact(compactQuery.matches); // B-282: Handy-Layout: Gong des Bergwerks im linken Rand (oben liegt der Rand außerhalb)
  if (!paintedSides()) { setPaintedExtent(null); return; }
  const r = canvas.getBoundingClientRect();
  if (!(r.width > 0)) return;
  const k = canvas.width / r.width, q = PAINTED_STYLE.sideZone.quantum;
  const up = (css) => Math.max(0, Math.ceil((css * k) / q) * q);
  setPaintedExtent({ l: up(r.left), t: up(r.top), r: up(window.innerWidth - r.right), b: up(window.innerHeight - r.bottom) });
}
function drawBackdrop() {
  const img = paintedImage(state.mapId);
  if (!img) {
    // Manta Bay lädt: Ränder in derselben Farbe, sonst bliebe die vorige Karte stehen
    const fill = loadingFill(state.mapId, paintedStatus(state.mapId));
    if (!fill || backdropFor === fill) return;
    backdropFor = fill;
    sideFor = null;
    sideMotion.width = sideMotion.width; // leert die Bewegung der vorigen Karte
    backdrop.removeAttribute('style');
    backdrop.width = backdrop.height = 1;
    const b = backdrop.getContext('2d');
    b.fillStyle = fill;
    b.fillRect(0, 0, 1, 1);
    return;
  }
  const compact = !paintedSides();
  const key = `${img.key}|${compact}|${window.innerWidth}x${window.innerHeight}`;
  if (backdropFor === key) { drawSideZoneMotion(); return; }
  backdropFor = key;
  sideFor = null;
  const b = backdrop.getContext('2d');
  if (compact) {
    const w = PAINTED_STYLE.sideZone.compactWidth, h = Math.round(w * window.innerHeight / window.innerWidth);
    backdrop.removeAttribute('style');
    backdrop.width = w; backdrop.height = h;
    const sc = Math.max(w / canvas.width, h / canvas.height);
    b.drawImage(canvas, (w - canvas.width * sc) / 2, (h - canvas.height * sc) / 2, canvas.width * sc, canvas.height * sc);
    return;
  }
  const W = img.canvas.width, H = img.canvas.height;
  backdrop.width = W; backdrop.height = H;
  b.drawImage(img.canvas, 0, 0);
  // Nach außen leicht dunkler: ab der Canvas-Kante von 0 bis sideZone.darken am Bildrand
  const dark = img.look === 'nightmare' ? 0 : PAINTED_STYLE.sideZone.darken; // B-194: im Albtraum keine Abdunklung
  const { l, t, w, h } = img;
  darkenSides(b, { l, t, w, h, W, H, dark });
  // Lage: Canvas-Ausschnitt genau über dem Canvas (CSS-px je Geräte-px wie beim Canvas)
  const cr = canvas.getBoundingClientRect(), k = cr.width / w;
  const css = { left: `${cr.left - l * k}px`, top: `${cr.top - t * (cr.height / h)}px`, width: `${W * k}px`, height: `${H * (cr.height / h)}px` };
  Object.assign(backdrop.style, css);
  // Bewegungsebene: gleiche Größe und Lage wie #backdrop
  sideMotion.width = W; sideMotion.height = H;
  Object.assign(sideMotion.style, css);
  sideFor = { l, t, w, h, W, H, dark };
  drawSideZoneMotion();
}
// Nach außen leicht dunkler: ab der Canvas-Kante von 0 bis dark am Bildrand (Hintergrund und, per source-atop, Bewegung)
function darkenSides(b, { l, t, w, h, W, H, dark }) {
  if (!dark) return;
  const { shade } = PAINTED_STYLE.sideZone;
  const side = (x0, y0, x1, y1, rx, ry, rw, rh) => {
    if (rw <= 0 || rh <= 0) return;
    const g = b.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, `rgba(${shade},0)`);
    g.addColorStop(1, `rgba(${shade},${dark})`);
    b.fillStyle = g;
    b.fillRect(rx, ry, rw, rh);
  };
  side(l, 0, 0, 0, 0, 0, l, H);
  side(l + w, 0, W, 0, l + w, 0, W - l - w, H);
  side(0, t, 0, 0, l, 0, w, t);
  side(0, t + h, 0, H, l, t + h, w, H - t - h);
}
// Bewegung (Fahnen, Publikum, Rotor …) auch in den Seitenzonen zeichnen. Die ganze Ebene leeren, auch unter dem Canvas:
// sonst summieren sich dort durchsichtige Figuren (Nebel) von Frame zu Frame und bluten an der Canvas-Kante als Naht durch
function drawSideZoneMotion() {
  const S = sideFor;
  if (!S) return;
  const b = sideMotion.getContext('2d');
  b.setTransform(1, 0, 0, 1, 0, 0);
  b.clearRect(0, 0, S.W, S.H);
  const k = S.w / VIEW_WIDTH; // Geräte-px je Canvas-Einheit
  b.setTransform(k, 0, 0, S.h / VIEW_HEIGHT, S.l + FRAME_MARGIN * k, S.t + FRAME_MARGIN * (S.h / VIEW_HEIGHT));
  b.save();
  const drawn = drawSideMotion(b, state, ui);
  b.restore();
  if (!drawn) return;
  b.setTransform(1, 0, 0, 1, 0, 0);
  b.globalCompositeOperation = 'source-atop';
  darkenSides(b, S);
  b.globalCompositeOperation = 'source-over';
}
afterFit = measureExtent;
measureExtent();
compactQuery.addEventListener('change', measureExtent);
landscapeQuery.addEventListener('change', measureExtent);

const $ = (id) => document.getElementById(id);
const ui = { hudDim: false, buildType: null, selectedTowerId: null, ring: null, ringPreview: null, upgradeHover: false, upgradePreview: null, hover: null, pending: null, aiming: false, hoverPx: null, speed: SPEED_STEPS[0], message: '', messageKind: 'error', messageTtl: 0, banner: null };
let mapId;
let mode = 'normal'; // B-182: Spielmodus ('normal' | 'nightmare'), bleibt beim Neustart erhalten
let curse = false; // B-394: Albtraum mit Fluch, bleibt beim Neustart erhalten
let state = createGame();

// prefers-reduced-motion (B-067): schaltet das Wackeln beim Boss-Auftritt aus (render liest ui.reducedMotion)
const motionQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
ui.reducedMotion = !!(motionQuery && motionQuery.matches);
// B-194: Handy (grober Zeiger) zeichnet weniger Albtraum-Teilchen (NM_MOTION.maxCompact)
ui.compactMotion = window.matchMedia('(pointer: coarse)').matches;
if (motionQuery && motionQuery.addEventListener) motionQuery.addEventListener('change', (ev) => { ui.reducedMotion = ev.matches; });

// Testseite (test.html bzw. index.html?test): alle Karten offen, nichts speichern, Werkzeug-Panel.
const TEST_MODE = new URLSearchParams(location.search).has('test');

// ---------- Fortschritt (B-093) ----------
// Schon der Zugriff auf window.localStorage kann werfen (privater Modus): dann ohne Speicher weiter.
function getStorage() {
  if (TEST_MODE) return null; // Testmodus: echter Fortschritt bleibt unberührt
  try { return window.localStorage; } catch { return null; }
}
const progress = loadProgress(getStorage());
function trackEncounter(type) {
  if (markEnemyEncountered(progress, type)) saveProgress(getStorage(), progress);
}
// Geheimer Code: alle Karten offen (gespeichert, Wirkung nach Neuladen)
const MAPS_OPEN = ALL_MAPS_OPEN || loadSecretOpen(getStorage());
setNightmareOpenAll(loadSecretOpen(getStorage())); // Code öffnet auch den Albtraum
const mapOpen = (id) => TEST_MODE || isMapPlayable(progress, id, MAPS_OPEN);
// Startkarte merken (B-101): zuletzt gewählte bzw. neueste freigeschaltete Karte. Testmodus bleibt bei der ersten.
if (!TEST_MODE) {
  mapId = siteStartMap(progress, MAPS_OPEN);
  state = createGame({ mapId, seed: Math.floor(Math.random() * 2 ** 31) }); // B-318: auch das erste Spiel zieht Sonderwellen
}
state.onEnemySpawn = trackEncounter;
// ---------- Ton (B-113) ----------
// Eigener Speicherzugriff: die Ton-Wahl gilt auch auf der Testseite (kein Spielfortschritt).
function soundStorage() {
  try { return window.localStorage; } catch { return null; }
}
ui.soundOn = loadSoundOn(soundStorage());
setSoundOn(ui.soundOn);
// B-188: Lautstärke Musik und Effekte (gespeichert wie der Ton)
ui.volume = loadVolumes(soundStorage());
ui.alvaOn = loadAlvaOn(soundStorage()); // B-329b
setVolumes(ui.volume);
// Schalter Auto-Start: Spieler-Wahl gilt für jedes neue Spiel (gespeichert wie der Ton)
ui.autoWave = loadAutoWave(soundStorage());
setAutoWave(state, ui.autoWave);
const soundTracker = createSoundTracker();
// AudioContext erst nach der ersten Nutzeraktion (Autoplay-Regeln)
for (const evName of ['pointerdown', 'keydown']) window.addEventListener(evName, unlockAudio, { capture: true });

// Merker: Ergebnis dieses Spiels schon gespeichert? (refreshUI läuft alle 0,1 s)
let resultSaved = false;
let skinReward = ''; // B-305: Hinweis „Skin freigeschaltet“ fürs Siegesoverlay
let resultText = []; // Zeilen fürs Overlay (resultLines)
let winView = null; // B-184: Albtraum-Sieg (nightmareWinView), sonst null
let loseView = null; // B-192: Albtraum-Niederlage (nightmareLoseView), sonst null
let endWords = null; // B-329: Alvas Satz zum Spielende (endLine, einmal je Spielende)
// B-184: Zeichen der Gold-Anzeige (erfüllt: Haken, verletzt: Kreuz), Bauvorlage Albtraum-Gold-Anzeige
const GG_MARK = {
  ok: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="var(--message-info)" stroke="var(--ink)" stroke-width="3"/><path d="M9 16.5 L14 21 L23 11" fill="none" stroke="var(--cream)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  broken: '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13" fill="var(--message-bad)" stroke="var(--ink)" stroke-width="3"/><path d="M11 11 L21 21 M21 11 L11 21" fill="none" stroke="var(--cream)" stroke-width="3.5" stroke-linecap="round"/></svg>',
};

const syncWeather = mountWeather(document.querySelector('.stage'));

// ---------- Erklärkarte der Sonderregeln (map-guide.js) ----------
let guidePaused = false;
let guideShownFor = null; // Spielstand, dem die Karte schon gezeigt wurde
const guideView = mountGuide(document.getElementById('app'), {
  reducedMotion: () => !!ui.reducedMotion,
  onOpen: () => {
    guidePaused = state.status === 'playing' && !state.paused && state.waveActive; // zwischen den Wellen läuft nichts
    if (guidePaused) togglePause(state);
  },
  onClose: () => {
    if (guidePaused && state.paused) togglePause(state);
    guidePaused = false;
    canvas.focus({ preventScroll: true });
  },
});
// Von selbst nur vor Welle 1 eines neuen Spiels; automatisierte Browser nur mit ?fuehrung
function syncGuide() {
  const covered = !$('start-screen').hidden || !$('overlay').hidden;
  guideView.set(covered ? null : guideFor(state.mapId));
  ui.mapTags = guideTags(state, ui);
  if (covered || guideShownFor === state || state.wave || (navigator.webdriver && !FORCE_TUTORIAL)) return;
  guideShownFor = state;
  guideView.open();
}

// ---------- B-329a: geführter Einstieg (Logik tutorial.js, DOM tutorial-view.js) ----------
// Im automatisierten Browser und auf der Testseite nur mit ?fuehrung
const FORCE_TUTORIAL = new URLSearchParams(location.search).has('fuehrung');
const [TUT_COL, TUT_ROW] = TUTORIAL.tile;
let tutorial = null;
let tutorialStep = ''; // zuletzt gezeigter Schritt (Fokus nur beim Wechsel)
const tutorialView = mountTutorialView(document.getElementById('app'), {
  onSkip: () => (talk ? endTalk() : finishTutorial()),
  onNext: () => {
    if (talk) { if (nextTalkPage(talk)) syncTutorial(); else endTalk(); return; }
    finishTutorial();
    if (!talk) canvas.focus({ preventScroll: true });
  },
  reducedMotion: () => !!ui.reducedMotion,
});
// B-329b: Alva erklärt neue Gegner zwischen den Wellen (wie die Führung: automatisiert und Testseite nur mit ?fuehrung)
const TALK_ALLOWED = FORCE_TUTORIAL || (!navigator.webdriver && !TEST_MODE);
// B-311d: Story-Tafeln auf der Weltkarte, gleiche Regel mit eigenem Schalter ?geschichte; „Alva aus“ schaltet sie ab
const STORY_ALLOWED = new URLSearchParams(location.search).has('geschichte') || (!navigator.webdriver && !TEST_MODE);
const storyAllowed = () => STORY_ALLOWED && ui.alvaOn;
let talk = null;
let talkWave = null; // Lücke, in der schon nachgesehen wurde
let talkFocus = false;
function syncTalk(covered) {
  if (talk && state.status !== 'playing') { closeTalk(talk, state, progress, false); talk = null; }
  if (talk || covered || !TALK_ALLOWED || !ui.alvaOn || tutorialActive(tutorial) || state.waveActive || talkWave === state.wave) return;
  talkWave = state.wave;
  talk = openTalk(state, progress);
  if (!talk) return;
  preloadFigures();
  closeRings();
  Object.assign(ui, { aiming: false, buildType: null, hover: null });
  talkFocus = true;
  refreshUI();
}
// „Weiter“ auf der letzten Seite, „Überspringen“ oder Esc: alle Seiten gelten als gesehen
function endTalk(seen = true) {
  if (!talk) return;
  if (closeTalk(talk, state, progress, seen)) saveProgress(getStorage(), progress);
  talk = null;
  syncTutorial();
  refreshUI();
  if (seen) canvas.focus({ preventScroll: true }); // beim Ausschalten bleibt der Fokus im Ton-Feld
}
function toggleAlva() {
  ui.alvaOn = !ui.alvaOn;
  saveAlvaOn(soundStorage(), ui.alvaOn);
  talkWave = null;
  if (!ui.alvaOn) endTalk(false);
  refreshUI();
}
// B-329: Alva neben der Ergebniskarte; ohne Spielende oder mit „Alva aus“ nicht im DOM
function syncEndAlva() {
  const over = $('overlay');
  const show = state.status !== 'playing' && !!endWords && ui.alvaOn && TALK_ALLOWED;
  over.classList.toggle('has-alva', show);
  const node = over.querySelector(':scope > .alva-end');
  if (!show) node?.remove();
  else if (!node) over.append(endAlva({ ...endWords, speaker: alvaVoice(alvaAway(progress, state.mode)) })); // B-332
}
// Neues Spiel: Einstieg starten, falls er zu Karte, Modus und Spielstand passt
function newTutorial() {
  tutorialView.hide();
  tutorialStep = '';
  talk = null;
  talkWave = null;
  const on = tutorialEligible({ mapId: state.mapId, mode: state.mode, progress, force: FORCE_TUTORIAL, automated: !!navigator.webdriver, testMode: TEST_MODE });
  tutorial = on ? startTutorial(state) : null;
  if (on) preloadFigures();
  document.body.classList.toggle('tut-aktiv', on);
}
function saveTutorialDone() {
  if (markTutorialDone(progress)) saveProgress(getStorage(), progress);
}
// Überspringen oder „Weiter“: Sperren und Marken sofort weg, als erledigt speichern
function finishTutorial() {
  if (!tutorialActive(tutorial)) return;
  endTutorial(tutorial, state, ui.autoWave);
  saveTutorialDone();
  syncTutorial();
  refreshUI();
}
// Vor jeder gesperrten Aktion: false = gesperrt, das Ziel stupst einmal
function allowed(action, detail) {
  if (talk) return false; // B-329b: Eingaben hinter dem Gespräch sind gesperrt
  if (tutorialAllows(tutorial, action, detail)) return true;
  tutorialView.nudge(targetElement());
  return false;
}
function targetElement() {
  const target = tutorialTarget(tutorial);
  if (target === 'build') return shop.querySelector(`.tower-btn[data-type="${TUTORIAL.tower}"]`);
  if (target === 'startWave') return $('start-wave');
  if (target === 'upgrade') return $('upgrade');
  return null;
}
// Gesperrte Knöpfe grau (.tut-locked); Auto-Start bleibt unverändert (sähe sonst aus wie „aus“)
function applyTutorialLocks() {
  const on = tutorialActive(tutorial);
  const lock = (node, action, detail) => node.classList.toggle('tut-locked', on && !tutorialAllows(tutorial, action, detail));
  for (const btn of shop.querySelectorAll('.tower-btn')) lock(btn, 'build', btn.dataset.type);
  for (const btn of Object.values(abilityBtns)) lock(btn, 'ability');
  lock($('start-wave'), 'startWave');
  lock($('upgrade'), 'upgrade');
  lock($('target-mode'), 'target');
  lock($('sell'), 'sell');
  lock($('ti-close'), 'close');
}
// Zielring und Pfeil an das Ziel legen (Kachel wie placeRing über das Canvas-Rechteck, Knöpfe über ihr Rechteck)
function tutorialMarks() {
  const target = tutorialTarget(tutorial);
  if (!target) return [null, null];
  if (target === 'tile') {
    const cr = canvas.getBoundingClientRect();
    if (!(cr.width > 0)) return [null, null];
    const tile = (cr.width / VIEW_WIDTH) * TILE, c = tileCenterPx(TUT_COL, TUT_ROW, cr.width);
    const x = cr.left + c.x, y = cr.top + c.y, d = Math.max(TUTORIAL.ringMin, TUTORIAL.ringTiles * tile);
    return [{ kind: 'tile', left: x - d / 2, top: y - d / 2, width: d, height: d }, { x, y: y - TUTORIAL.arrowTiles * tile }];
  }
  const node = targetElement();
  const r = node?.getBoundingClientRect();
  if (!r || !(r.width > 0)) return [null, null];
  const p = TUTORIAL.ringPad;
  const fromLeft = target === 'startWave' && landscapeQuery.matches; // Handy quer: Home und Auto-Start bleiben frei
  return [{ kind: 'round', left: r.left - p, top: r.top - p, width: r.width + 2 * p, height: r.height + 2 * p },
    fromLeft ? { x: r.left, y: r.top + r.height / 2, fromLeft } : { x: r.left + r.width / 2, y: r.top }];
}
// Tastatur: der Fokus liegt auf dem Ziel des Schritts
function focusTutorialTarget() {
  if (tutorialTarget(tutorial) === 'tile') {
    ui.hover = { col: TUT_COL, row: TUT_ROW, ok: true };
    canvas.focus({ preventScroll: true });
  } else if (tutorial.step === 'finish') tutorialView.nextButton()?.focus({ preventScroll: true });
  else targetElement()?.focus({ preventScroll: true });
}
// Jeden Frame: Schritt weiterschalten, Box, Marken und Sperren nachführen. Hinter Menü und Spielende unsichtbar.
function syncTutorial(dt = 0) {
  const covered = !$('start-screen').hidden || !$('overlay').hidden;
  // B-329: am Spielende endet der Einstieg auch hinter dem Endbild (sonst blieben Sperren und tut-aktiv stehen)
  if (tutorialActive(tutorial) && state.status !== 'playing') endTutorial(tutorial, state, ui.autoWave);
  if (tutorialActive(tutorial) && !covered) {
    if (advanceTutorial(tutorial, state, ui, dt)) {
      if (tutorial.step === 'finish') { closeRings(); saveTutorialDone(); }
      refreshUI();
    }
  }
  syncTalk(covered);
  const on = tutorialActive(tutorial);
  const visible = on && !covered;
  document.body.classList.toggle('tut-aktiv', on);
  ui.tutorialGhost = visible && tutorial.step === 'tile' ? { col: TUT_COL, row: TUT_ROW, type: TUTORIAL.tower } : null;
  if (!visible) {
    if (covered) tutorialView.hide();
    else { tutorialView.showLine(talk ? talkLine(talk, state.mapId) : null); tutorialView.showMarks(null, null); }
    if (talk && talkFocus && !covered) { talkFocus = false; tutorialView.nextButton()?.focus({ preventScroll: true }); }
    if (tutorialStep) { tutorialStep = ''; applyTutorialLocks(); }
    return;
  }
  tutorialView.showLine(tutorialLine(tutorial));
  tutorialView.showMarks(...tutorialMarks());
  if (tutorialStep !== tutorial.step) {
    tutorialStep = tutorial.step;
    applyTutorialLocks();
    focusTutorialTarget();
  }
}
// Tipp aufs Feld im Einstieg: nur die Zielkachel wirkt (Trefferzone mindestens TUTORIAL.hitMin px)
function tutorialTap(ev) {
  const cr = canvas.getBoundingClientRect();
  const c = tileCenterPx(TUT_COL, TUT_ROW, cr.width);
  const half = Math.max(TUTORIAL.hitMin, (cr.width / VIEW_WIDTH) * TILE) / 2;
  const hit = Math.abs(ev.clientX - cr.left - c.x) <= half && Math.abs(ev.clientY - cr.top - c.y) <= half;
  if (tutorialTarget(tutorial) && allowed('tile', hit)) openTarget();
}
// Zielkachel auslösen: Bau-Ring (1a) bzw. Turm-Ring (3a)
function openTarget() {
  const tower = towerAt(state, TUT_COL, TUT_ROW);
  if (tower) Object.assign(ui, { selectedTowerId: tower.id, buildType: null, pending: null, ring: null, ringPreview: null });
  else openBuildRing(TUT_COL, TUT_ROW);
  refreshUI();
  syncTutorial();
}

// Für Tests und Neugierige: im Browser-Konsole `__game` eintippen.
window.__game = () => state;
window.__ui = ui;
window.__painted = () => paintedStatus(state.mapId); // Stil 1: 'ready', sobald der gemalte Hintergrund gerastert ist

// ---------- Icons (B-069) ----------
// Icons werden einmal je Name und Größe auf ein Canvas gezeichnet und als Bild-URL wiederverwendet.
const ICON_DPR = Math.min(ICON.maxDpr, Math.max(1, Math.ceil(window.devicePixelRatio || 1)));
const iconCache = new Map();
function iconUrl(name, size) {
  const key = `${name}@${size}`;
  let url = iconCache.get(key);
  if (!url) {
    const px = size * ICON_DPR;
    const cv = document.createElement('canvas');
    cv.width = px;
    cv.height = px;
    drawIcon(cv.getContext('2d'), name, px / 2, px / 2, px);
    url = cv.toDataURL();
    iconCache.set(key, url);
  }
  return url;
}
// <img> eines Icons; alt leer = nur Schmuck (Text daneben trägt den Namen)
function iconHtml(name, sizeKey, alt = '') {
  const size = ICON.sizes[sizeKey];
  return `<img class="ico ico-${sizeKey}" src="${iconUrl(name, size)}" width="${size}" height="${size}" alt="${alt}">`;
}
function setIcon(img, name) {
  const sizeKey = Object.keys(ICON.sizes).find((k) => img.classList.contains(`ico-${k}`)) ?? 'inline';
  const size = ICON.sizes[sizeKey];
  img.width = size;
  img.height = size;
  img.dataset.icon = name;
  img.src = iconUrl(name, size);
}
// Statisches Markup (index.html): <img data-icon="..."> mit Bildern füllen
for (const img of document.querySelectorAll('img[data-icon]')) setIcon(img, img.dataset.icon);
// innerHTML nur bei Änderung neu setzen (refreshUI läuft alle 0,1 s)
function setHtml(el, html) {
  if (el.dataset.html === html) return;
  el.dataset.html = html;
  el.innerHTML = html;
}
const COIN = () => iconHtml('gold', 'inline', 'Gold');
// C4 Turm-Ring: Symbole der Knöpfe (40 x 40, Menue-Ring-Turm.md)
const RING_SVG = {
  upgrade: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 22 L20 11 L30 22 M10 31 L20 20 L30 31" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 22 L20 11 L30 22 M10 31 L20 20 L30 31" fill="none" stroke="#fff3d2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  max: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 5 L24.5 15 L35 16 L27 23 L29.5 34 L20 28.5 L10.5 34 L13 23 L5 16 L15.5 15 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/></svg>',
  sell: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="18" cy="22" r="12" fill="#f2c14e" stroke="#2b1a10" stroke-width="3"/><circle cx="18" cy="22" r="6.5" fill="none" stroke="#b9851d" stroke-width="2.5"/><path d="M26 9 H36" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/><path d="M26 9 H36" stroke="#fff3d2" stroke-width="3" stroke-linecap="round"/></svg>',
  target: '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="11" fill="none" stroke="#2b1a10" stroke-width="7"/><circle cx="20" cy="20" r="11" fill="none" stroke="#fff3d2" stroke-width="3"/><path d="M20 4 V12 M20 28 V36 M4 20 H12 M28 20 H36" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/><path d="M20 4 V12 M20 28 V36 M4 20 H12 M28 20 H36" stroke="#fff3d2" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="20" r="3" fill="#d6483a"/></svg>',
};

// ---------- C4 Bau-Ring (Knöpfe je Turmtyp) ----------
// Mini-Turm als Knopfbild: nutzt dieselbe Zeichenfunktion wie das Spielfeld (kein extra Grafik-Aufwand).
const ICON_SIZE = 48;
function drawTowerIcon(cv, type) {
  const c = cv.getContext('2d');
  // Die Türme sind unterschiedlich hoch: jeder Typ hat eigene Skalierung und Verschiebung nach unten
  const st = FIGURE_STYLE.icon[type];
  const k = st.scale;
  c.translate(ICON_SIZE / 2, ICON_SIZE / 2 + 2 + st.dy);
  c.scale(k, k);
  c.translate(-TILE / 2, -TILE / 2);
  drawTower(c, { type, x: TILE / 2, y: TILE / 2, level: 1, cooldown: 0, angle: -Math.PI / 4 }, false);
}
const shop = $('shop');
// Karten-Hinweise (Küstenwache): Zusatzzeile an der Turm-Beschreibung im Bauring und Meldung beim Kartenstart
function applyMapHints(announce = false) {
  const hints = MAPS[state.mapId]?.towerHint || {};
  for (const btn of shop.querySelectorAll('.ring-btn')) {
    const def = TOWER_TYPES[btn.dataset.type];
    const extra = hints[btn.dataset.type];
    btn.querySelector('.t-desc').textContent = extra ? `${def.description} ${extra}` : def.description;
    btn.title = mapText(`${def.name} (${def.cost} Gold): ${def.description}${def.special ? ` ${def.special.text}` : ''}${extra ? ` ${extra}` : ''}`, state.mapId);
  }
  const start = MAPS[state.mapId]?.startHint;
  if (announce && start) flash(start, 'info', 6);
}
// Kartenfarben aus config.js (B-070): camelCase -> --card-kebab-case
for (const [k, v] of Object.entries(SHOP_CARD)) {
  if (typeof v === 'string') shop.style.setProperty(`--card-${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`, v);
}
for (const v of buildRingView(0)) {
  const { type } = v;
  const def = TOWER_TYPES[type];
  const btn = document.createElement('button');
  btn.className = 'tower-btn ring-btn';
  btn.dataset.type = type;
  btn.setAttribute('role', 'menuitem');
  btn.style.setProperty('--a', `${v.angle}deg`);
  btn.innerHTML = `<canvas class="t-icon" width="${ICON_SIZE}" height="${ICON_SIZE}"></canvas>
    <span class="t-name">${def.name}</span>
    <span class="t-cost">${def.cost} ${COIN()}</span><kbd class="key">${def.key}</kbd>
    <span class="t-desc">${def.description}</span>`;
  // Tooltip mit Name, Preis und Fähigkeit (die runden Knöpfe zeigen nur Bild und Preis)
  btn.title = mapText(`${def.name} (${def.cost} Gold): ${def.description}${def.special ? ` ${def.special.text}` : ''}`, state.mapId);
  drawTowerIcon(btn.querySelector('.t-icon'), type);
  btn.addEventListener('click', () => buildFromRing(type));
  // Vorschau: Reichweite und Geistturm dieses Typs auf der Ringkachel (render.js liest ui.ringPreview)
  const preview = (on) => { ui.ringPreview = on ? type : (ui.ringPreview === type ? null : ui.ringPreview); };
  btn.addEventListener('pointerenter', () => preview(true));
  btn.addEventListener('pointerleave', () => preview(false));
  btn.addEventListener('focus', () => preview(true));
  btn.addEventListener('blur', () => preview(false));
  shop.appendChild(btn);
}
applyMapHints();

// ---------- Fähigkeiten ----------
// Symbole aus dem Entwurf Z.165–167 (46 x 46)
const ABILITY_SVG = {
  meteor: '<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><path d="M8 38 L26 20" stroke="#ffe266" stroke-width="8" stroke-linecap="round" opacity=".6"/><circle cx="29" cy="17" r="11" fill="#7a5a45" stroke="#2b1a10" stroke-width="3"/><path d="M24 12 L30 11" stroke="#d6bfa5" stroke-width="3" stroke-linecap="round"/><path d="M36 22 L42 28 M30 28 L34 36" stroke="#ffe266" stroke-width="3" stroke-linecap="round"/></svg>',
  freeze: '<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><path d="M23 6 V40 M8 14 L38 32 M38 14 L8 32" stroke="#2b1a10" stroke-width="7" stroke-linecap="round"/><path d="M23 6 V40 M8 14 L38 32 M38 14 L8 32" stroke="#f4fcff" stroke-width="3.5" stroke-linecap="round"/></svg>',
  repair: '<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true"><path d="M10 36 L28 18" stroke="#2b1a10" stroke-width="9" stroke-linecap="round"/><path d="M10 36 L28 18" stroke="#e8c185" stroke-width="4.5" stroke-linecap="round"/><path d="M26 8 Q38 6 38 16 L32 14 L28 20 L22 14 Z" fill="#d9dde2" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/></svg>',
};
const abilityBtns = {};
for (const [id, def] of Object.entries(ABILITIES)) {
  const btn = document.createElement('button');
  btn.className = 'ability-btn ab';
  btn.dataset.ability = id;
  btn.title = def.text;
  // C3: Symbol (SVG aus dem Entwurf), Abklingkuchen, Restsekunden, Ladungs-Abzeichen, Beschriftung darunter
  btn.innerHTML = `${ABILITY_SVG[id]}<span class="ab-cd" aria-hidden="true"></span><span class="ab-num" aria-hidden="true"></span>`
    + `<span class="ab-badge"></span><span class="cap">${def.short}</span><span class="key key-badge">${def.key.toUpperCase()}</span>`;
  btn.addEventListener('click', () => doAbility(id));
  $('abilities').appendChild(btn);
  abilityBtns[id] = btn;
}

// Meteor braucht ein Ziel (Zielmodus), die anderen lösen sofort aus.
function doAbility(id) {
  if (state.status !== 'playing' || !allowed('ability')) return;
  if (id === 'meteor') {
    ui.aiming = aimStep(ui.aiming, 'key').aiming;
    if (ui.aiming) { ui.buildType = null; ui.selectedTowerId = null; ui.pending = null; }
  } else {
    const res = useAbility(state, id);
    if (!res.ok) flash(res.reason);
  }
  refreshUI();
}

function selectBuild(type) {
  if (!allowed('select')) return;
  ui.aiming = false;
  ui.buildType = ui.buildType === type ? null : type;
  ui.selectedTowerId = null;
  ui.pending = null;
  ui.ring = null;
  refreshUI();
}

// ---------- C4 Ringmenü ----------
const stage = canvas.parentElement;
function closeRings() {
  Object.assign(ui, { ring: null, ringPreview: null, selectedTowerId: null, upgradeHover: false, upgradePreview: null, pending: null });
}
function openBuildRing(col, row) {
  Object.assign(ui, { ring: { col, row }, ringPreview: null, selectedTowerId: null, buildType: null, pending: null });
}
// B-313: erster Turm, Erststart-Hinweis nie wieder zeigen (Testseite: kein Speicher)
function rememberTower() {
  if (markTowerBuilt(progress)) saveProgress(getStorage(), progress);
}
// Bau-Ring: Turm des Typs auf der Ringkachel bauen. Zu teuer: Meldung, Ring bleibt offen.
function buildFromRing(type) {
  if (!ui.ring || !allowed('build', type)) return;
  const res = buildTower(state, type, ui.ring.col, ui.ring.row);
  if (!res.ok) flash(res.reason);
  else {
    if (res.tower.overheated) flash(`${overheatNote(res.tower)} (${overheatReason(res.tower, state.lava)})`, 'info'); // B-030
    rememberTower();
    ui.ring = null;
    ui.ringPreview = null;
    if (lastPointerType !== 'mouse') ui.hover = null;
  }
  refreshUI();
  keepFocus();
  syncTutorial();
}
// Ring an die Kachel (col,row) legen: ganz im sichtbaren Teil des Canvas, nicht über HUD-Leiste und runden Knöpfen.
function placeRing(el, col, row) {
  const cr = canvas.getBoundingClientRect();
  if (!(cr.width > 0)) return;
  const sr = stage.getBoundingClientRect();
  const clips = getComputedStyle(stage).overflow !== 'visible';
  const bounds = {
    left: Math.max(cr.left, clips ? sr.left : -Infinity, 0), top: Math.max(cr.top, clips ? sr.top : -Infinity, 0),
    right: Math.min(cr.right, clips ? sr.right : Infinity, window.innerWidth), bottom: Math.min(cr.bottom, clips ? sr.bottom : Infinity, window.innerHeight),
  };
  // B-137 Handy quer: Ring am Rand ins Feld schieben (nicht in den Baumrand unter der Bedienung in den Ecken)
  if (landscapeQuery.matches) {
    const k = cr.width / VIEW_WIDTH, m = FRAME_MARGIN * k;
    bounds.left = Math.max(bounds.left, cr.left + m); bounds.right = Math.min(bounds.right, cr.right - m);
    bounds.top = Math.max(bounds.top, cr.top + m); bounds.bottom = Math.min(bounds.bottom, cr.bottom - m);
  }
  const R = ringRadius((cr.width / VIEW_WIDTH) * TILE, compactQuery.matches);
  const t = tileCenterPx(col, row, cr.width);
  const p = { x: cr.left + t.x, y: cr.top + t.y };
  const avoid = [$('hud-bar'), document.querySelector('.top-buttons')].map((e) => e?.getBoundingClientRect()).filter((r) => r && r.width > 0);
  const c = ringCenter(p, R, bounds, avoid);
  const px = (v) => `${Math.round(v * 10) / 10}px`;
  el.style.setProperty('--rx', px(c.x - sr.left + stage.scrollLeft - stage.clientLeft));
  el.style.setProperty('--ry', px(c.y - sr.top + stage.scrollTop - stage.clientTop));
  el.style.setProperty('--R', px(R));
  if (ui.ring && ui.ring.col === col && ui.ring.row === row) { // B-334: Ringfläche in Feld-px, damit die Abdeckungs-Plakette ausweicht
    const k = cr.width / VIEW_WIDTH;
    ui.ringArea = { x: (c.x - cr.left) / k - FRAME_MARGIN, y: (c.y - cr.top) / k - FRAME_MARGIN, r: (R + RING_MENU.edge) / k };
  }
  el.style.setProperty('--dx', px(p.x - c.x));
  el.style.setProperty('--dy', px(p.y - c.y));
  el.classList.toggle('info-left', infoOnLeft(c.x, bounds.left, bounds.right));
}

const noticeSeen = new WeakSet();

function flash(msg, kind = 'error', ttl = 2) {
  ui.message = msg;
  ui.messageKind = kind;
  ui.messageTtl = ttl;
}

// ---------- Maus ----------
// Stil 1: Feldkoordinaten ohne den Rand (fieldPoint in input.js)
// B-399: Orogas klopft (Tor antippen, Maus, Finger oder Enter)
function knock() {
  const res = knockGate(state);
  if (!res.ok) flash(res.reason);
}

// Antippbares eines Kartenmoduls (Maus, Finger oder Enter); false = dort ist nichts
function tapModule(x, y) {
  const res = tapMap(state, x, y);
  if (res && !res.ok) flash(res.reason);
  return !!res;
}

function tileFromEvent(ev) {
  const p = fieldPoint(ev.clientX, ev.clientY, canvas.getBoundingClientRect());
  return { col: p.col, row: p.row, inField: p.inField };
}

function pointFromEvent(ev) {
  const p = fieldPoint(ev.clientX, ev.clientY, canvas.getBoundingClientRect());
  return { x: p.x, y: p.y };
}

// Pointer-Events statt nur Maus: so gibt es auch auf Touch eine Vorschau der Kachel.
let lastPointerType = 'mouse';
canvas.addEventListener('pointerdown', (ev) => { lastPointerType = ev.pointerType; });
canvas.addEventListener('pointermove', (ev) => {
  const { col, row, inField } = tileFromEvent(ev);
  // C2: Holzleiste blasst aus, wenn die Maus darunter steht; Fahne zeigt Hand-Zeiger
  const hr = $('hud-bar').getBoundingClientRect();
  const pad = HUD_BAR.dimPad;
  ui.hudDim = ev.clientX >= hr.left - pad && ev.clientX <= hr.right + pad && ev.clientY >= hr.top - pad && ev.clientY <= hr.bottom + pad;
  const flag = overFlag(ev);
  ui.hoverPx = pointFromEvent(ev);
  canvas.classList.toggle('over-flag', flag || mapHit(state, ui.hoverPx.x, ui.hoverPx.y));
  ui.hover = inField && !flag ? { col, row, ok: canBuild(state, col, row).ok } : null; // über der Fahne kein Bau-Rahmen
});
// Bei Touch feuert pointerleave direkt nach dem Loslassen: dort die Vorschau behalten.
canvas.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') { ui.hover = null; ui.hudDim = false; } });
// G5/C3: Klick auf die Wellenfahne startet die Welle (im Rand: Box in Entwurfs-px plus flagHitPad; im Feld: Fahnen-Kacheln)
function overFlag(ev) {
  // Fahnen-Kacheln im Feld (Tuch ragt hinein, nicht bebaubar) zählen ganz als Fahne
  const t = tileFromEvent(ev);
  if (t.inField && state.flagTiles?.has(`${t.col},${t.row}`)) return true;
  const p = pointFromEvent(ev);
  const K = TILE / PAINTED_STYLE.unit, pad = PAINTED_STYLE.flagHitPad;
  return !t.inField && flagBoxes(state).some((f) => p.x >= f.box[0] * K - pad && p.x <= f.box[2] * K + pad && p.y >= f.box[1] * K - pad && p.y <= f.box[3] * K + pad);
}
canvas.addEventListener('click', (ev) => {
  if (talk) return;
  if (tutorialActive(tutorial)) { tutorialTap(ev); return; }
  if (!ui.aiming && !ui.buildType && overFlag(ev)) { doStartWave(); return; }
  if (ui.aiming && !tileFromEvent(ev).inField) return; // Meteor nur aufs Feld, im Rand bleibt der Zielmodus
  const aim = aimStep(ui.aiming, 'click');
  if (aim.fire) {
    ui.aiming = false;
    const pt = pointFromEvent(ev);
    const res = useAbility(state, 'meteor', pt.x, pt.y);
    if (!res.ok) flash(res.reason); else dailyEvent('meteor');
    refreshUI();
    return;
  }
  const { col, row, inField } = tileFromEvent(ev);
  if (!inField) { // Klick in den Rand: nichts bauen, nur Auswahl und Ring schließen
    closeRings();
    const edge = pointFromEvent(ev);
    if (gateAt(state, edge.x, edge.y)) knock(); // B-399: das Tor ragt in den Rand
    else tapModule(edge.x, edge.y);
    refreshUI();
    return;
  }
  const touch = lastPointerType !== 'mouse';
  // C4: ohne Baumodus trifft der Klick auch die Turmfigur (ragt über die Kachel nach oben)
  const pt = pointFromEvent(ev);
  const check = state.status === 'playing' ? canBuild(state, col, row) : { ok: false, reason: '' };
  const existing = ui.buildType ? towerAt(state, col, row) : pickTower(state.towers, pt.x, pt.y, () => check.ok);
  if (existing) {
    ui.selectedTowerId = existing.id;
    ui.buildType = null;
    ui.pending = null;
    ui.ring = null;
    ui.ringPreview = null;
  } else if (bowlAt(state, col, row) >= 0) { // B-398: Götterschale antippen gießt
    closeRings();
    const res = pourBowl(state, bowlAt(state, col, row));
    if (!res.ok) flash(res.reason);
  } else if (gateAt(state, pt.x, pt.y)) { // B-399: Tor antippen, Orogas klopft
    closeRings();
    knock();
  } else if (mapHit(state, pt.x, pt.y)) {
    closeRings();
    tapModule(pt.x, pt.y);
  } else if (ui.buildType) {
    const step = buildTapStep(ui.pending, col, row, touch);
    ui.pending = step.pending;
    if (step.action === 'preview') {
      ui.hover = { col, row, ok: check.ok };
      if (check.ok) flash('Nochmal tippen zum Bauen', 'info');
      else { flash(check.reason); ui.pending = null; }
    } else {
      const res = buildTower(state, ui.buildType, col, row);
      if (!res.ok) flash(res.reason);
      else if (res.tower.overheated) flash(`${overheatNote(res.tower)} (${overheatReason(res.tower, state.lava)})`, 'info'); // B-030
      if (res.ok) rememberTower();
      if (touch) ui.hover = null;
    }
  } else if (check.ok && ui.selectedTowerId !== null) {
    openBuildRing(col, row);
  } else if (ui.selectedTowerId !== null) {
    closeRings(); // Turm-Ring offen: Klick daneben schließt
  } else if (ui.ring && (touch || (ui.ring.col === col && ui.ring.row === row))) {
    closeRings(); // Touch: Tipp daneben schließt; Maus: Klick auf dieselbe Kachel schließt
  } else {
    if (check.ok) openBuildRing(col, row); // Maus: anderer freier Platz -> Ring springt dorthin
    else {
      closeRings();
      if (check.reason) flash(check.reason);
    }
  }
  refreshUI();
});
canvas.addEventListener('contextmenu', (ev) => {
  ev.preventDefault();
  if (!allowed('close')) return;
  ui.aiming = false;
  ui.buildType = null;
  closeRings();
  refreshUI();
});
// Rechtsklick auf einen Ring schließt ihn ebenfalls; Tipp/Klick außerhalb von Ring und Spielfeld schließt
for (const el of [shop, $('tower-info')]) {
  el.addEventListener('contextmenu', (ev) => { ev.preventDefault(); if (!allowed('close')) return; closeRings(); refreshUI(); });
}
document.addEventListener('pointerdown', (ev) => {
  if (tutorialActive(tutorial) || (!ui.ring && ui.selectedTowerId === null)) return;
  if (ev.target === canvas || ev.target.closest?.('.ring, #test-panel')) return;
  closeRings();
  refreshUI();
});

// ---------- Buttons & Tastatur ----------
$('start-wave').addEventListener('click', doStartWave);

// Kartenauswahl: nur vor Welle 1 möglich
const mapSelect = $('map-select');
// Testmodus: zusätzlich je Karte ein Eintrag "<Karte> (Albtraum)"
for (const o of [...mapSelectOptions({ testMode: TEST_MODE }), ...(TEST_MODE ? curseSelectOptions() : [])]) {
  const opt = document.createElement('option');
  opt.value = o.value;
  mapSelect.appendChild(opt);
}
// Beschriftung mit Haken (geschafft), gesperrte Karten mit Zusatz "(gesperrt)" und nicht wählbar.
// <option> kann kein Bild zeigen, darum Text statt Schloss-Emoji (B-096).
function refreshMapOptions() {
  for (const opt of mapSelect.options) {
    const { mapId: id, mode: m, curse: c } = parseMapSelectValue(opt.value);
    const name = MAPS[id].name;
    if (c) { opt.textContent = `${name} (${m === 'nightmare' ? 'Akt II, ' : ''}Albtraum: ${CURSES[MAPS[id].curse].name})`; continue; } // nur Testmodus
    if (m === 'nightmare') { opt.textContent = `${name} (Akt II)`; continue; } // nur Testmodus, immer offen
    const open = mapOpen(id);
    opt.disabled = !open;
    opt.textContent = open ? `${name}${isMapWon(progress, id) ? ' ✓' : ''}` : `${name} (gesperrt)`;
  }
}
// Außerhalb des Testmodus zeigt die Auswahl wie bisher nur die Karte (Modus bleibt beim Wechsel erhalten).
function mapSelectCurrent() { return TEST_MODE ? mapSelectValue(state.mapId, state.mode, !!state.curse) : state.mapId; }
refreshMapOptions();
mapSelect.value = mapSelectCurrent();
mapSelect.addEventListener('change', () => {
  const picked = parseMapSelectValue(mapSelect.value);
  if (state.wave !== 0 || state.waveActive || !mapOpen(picked.mapId)
      || (mode === 'nightmare' && !TEST_MODE && !isNightmareUnlocked(progress, picked.mapId, WORLD_ROUTE, MAPS_OPEN))) { mapSelect.value = mapSelectCurrent(); return; }
  mapId = picked.mapId;
  if (TEST_MODE) mode = picked.mode;
  curse = TEST_MODE && !!picked.curse; // Kartenwechsel im Band beendet den Albtraum
  // Gewählte Karte merken (B-101); im Testmodus gibt es keinen Speicher.
  progress.lastMap = mapId;
  saveProgress(getStorage(), progress);
  restart();
});
$('speed').addEventListener('click', toggleSpeed);
$('pause').addEventListener('click', doTogglePause);
$('upgrade').addEventListener('click', () => doUpgrade('a'));
$('upgrade-b').addEventListener('click', () => doUpgrade('b'));
$('sell').addEventListener('click', doSell);
$('target-mode').addEventListener('click', doCycleTarget);
// C4: Maus über bzw. Fokus auf Verbessern -> Canvas zeigt die Reichweite der nächsten Stufe (refreshUI setzt ui.upgradePreview)
for (const [evName, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]]) {
  $('upgrade').addEventListener(evName, () => { ui.upgradeHover = on; refreshUI(); });
}
// B-362: Hover/Fokus auf einem Pfadknopf hebt die passende Zeile der Plakette hervor
for (const [id, b] of [['upgrade', 'a'], ['upgrade-b', 'b']]) {
  for (const [evName, on] of [['pointerenter', true], ['pointerleave', false], ['focus', true], ['blur', false]]) {
    $(id).addEventListener(evName, () => { if (on) $('tower-info').dataset.hl = b; else delete $('tower-info').dataset.hl; });
  }
}
$('ti-close').addEventListener('click', () => {
  if (!allowed('close')) return;
  closeRings();
  refreshUI();
  keepFocus(); // Fokus aufs Spielfeld, nicht verloren auf body
});
// Handy-Leiste (fest unten): echte Höhe als --tower-info-h, damit main genug Platz darunter lässt (auch bei großer Schrift)
const towerInfo = $('tower-info');
if (typeof ResizeObserver === 'function') {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty('--tower-info-h', `${Math.ceil(towerInfo.getBoundingClientRect().height)}px`);
  }).observe(towerInfo);
}
const enemyBook = $('enemy-book');
mountEnemyBook(enemyBook, $('enemy-book-open'), () => progress.encounteredEnemies ?? [],
  () => { if (ui.soundOn) playSound({ kind: 'bookOpen' }); });
const leaveDialog = $('leave-confirm');
$('leave-cancel').addEventListener('click', () => leaveDialog.close());
// ---------- C5: Startbildschirm (screens.js) ----------
// Bei jedem Laden (außer Testseite) und über "Karten" am Spielende. Wahl = Karte merken und neu starten.
let worldDemo = null;
const startScreen = mountStartScreen($('start-screen'), {
  getProgress: () => progress,
  allOpen: TEST_MODE,
  worldDemo: () => worldDemo, // B-383: Testseite zeigt echten Weltzustand
  mapsOpen: MAPS_OPEN,
  storyAllowed, // B-311d
  onStorySeen: (told) => { if (markStorySeen(progress, told.id, told.moment, told.act)) saveProgress(getStorage(), progress); },
  onActTwoSeen: () => { if (markActTwoSeen(progress)) saveProgress(getStorage(), progress); },
  onVoyageSeen: () => { if (markVoyageSeen(progress)) saveProgress(getStorage(), progress); }, // B-395
  dailyTalk: () => (TEST_MODE ? null : dailyLine(cosProgress, dailyToday())), // B-366b: Alvas Tageszeile (Belohnung 3 Tage)
  onDailyLineSeen: () => { if (markDailyLineSeen(cosProgress, dailyToday())) saveProgress(getStorage(), progress); },
  getDailyFx: () => ({ ...activeDailyCosmetics(cosProgress), compact: ui.compactMotion }), // B-366b: Glühwürmchen, Mondlicht auf der Weltkarte
  currentMap: (act) => (TEST_MODE || act === 2 ? state.mapId : siteStartMap(progress, MAPS_OPEN)),
  // Rückfrage nur, wenn schon gespielt wurde und das Spiel noch läuft
  // B-324: eigener Dialog statt window.confirm (der Browser-Dialog beendet das Vollbild)
  confirmLeave: (proceed) => {
    if (state.status !== 'playing' || state.wave === 0) { proceed(); return; }
    $('leave-text').textContent = confirmLeaveText(state.mode);
    $('leave-ok').onclick = () => { leaveDialog.close(); proceed(); };
    leaveDialog.showModal();
  },
  // Ort-Tafel aufschlagen bzw. Albtraum starten: eigener Klang
  onBookOpen: (v) => { if (ui.soundOn) playSound({ kind: v === 'nightmare' ? 'bookOpenNm' : 'bookOpen' }); },
  onPlaceSound: (kind) => { if (ui.soundOn) playSound({ kind }, { unlock: true }); },
  currentMode: () => mode, // B-184: nach einem Albtraum-Spiel öffnet die Kartenauswahl in der Albtraum-Ansicht
  onPick: (id, pickedMode = 'normal', pickedCurse = false) => {
    worldDemo = null;
    if (pickedMode === 'nightmare' && !TEST_MODE && !isNightmareUnlocked(progress, id, WORLD_ROUTE, MAPS_OPEN)) return;
    mapId = id;
    mode = pickedMode;
    curse = pickedCurse;
    progress.lastMap = id;
    saveProgress(getStorage(), progress);
    // Handy: Vollbild schon bei der Kartenwahl, damit Chromes Vollbild-Hinweis vor Welle 1 wieder verschwindet
    // nicht im automatisierten Browser (e2e prüft Drehen und Vollbild-Knopf ohne Vollbild)
    if (window.matchMedia('(pointer: coarse)').matches && !navigator.webdriver) fullscreen.enter(document.documentElement, true);
    restart();
  },
});
$('to-maps').addEventListener('click', () => startScreen.show(true));
// B-363/B-364: Tageskarte (Serie, Tagesquests) auf der Startseite; Testseite ohne.
// Browser-Tests zählen nicht (Kurzmeldung und Speicherstand würden stören), außer mit ?tageskarte
const FORCE_DAILY = new URLSearchParams(location.search).has('tageskarte');
let dailyChipRefresh = () => {};
let dailyArrive = () => {};
const dailyToday = () => todayString(new Date());
function dailyEvent(kind, value = 1) { // Tagesquest-Ereignis melden und speichern
  if (TEST_MODE) return;
  const r = recordQuestEvent((progress.daily ??= emptyDaily()), dailyToday(), kind, value);
  if (r.changed) { saveProgress(getStorage(), progress); dailyChipRefresh(); }
  if (r.sealed) flash('Tagessiegel erhalten!', 'info', 3);
}
if (!TEST_MODE) {
  const mayCount = () => tutorialPassed(progress) && (!navigator.webdriver || FORCE_DAILY); // neue Spieler erst nach dem Tutorial
  const dailyCard = mountDailyCard($('start-screen'), { getProgress: () => progress, reload: () => reloadDaily(getStorage(), progress), save: () => saveDaily(getStorage(), progress), today: dailyToday, mayCount });
  dailyChipRefresh = dailyCard.refreshChip;
  // gezählt wird nur, wenn die Startseite wirklich zu sehen ist: kein Hintergrund-Tab, kein Dreh-/Vollbildhinweis davor
  dailyArrive = () => {
    if (!$('start-screen').hidden && document.visibilityState === 'visible' && getComputedStyle($('rotate-hint')).display === 'none') dailyCard.arrive();
  };
  new MutationObserver(dailyArrive).observe($('start-screen'), { attributes: true, attributeFilter: ['hidden'] });
  document.addEventListener('visibilitychange', dailyArrive); // auch nach Tageswechsel bei offenem Tab
  window.addEventListener('focus', dailyArrive);
  dailyArrive();
}
// B-332: nach einem Albtraum-Sieg steht eine Tafel aus Akt II aus
const nightStoryWaits = () => state.mode === 'nightmare' && storyAllowed() && !!dueStory(progress, MAPS_OPEN, 2);
// B-311d: steht nach dem ersten Sieg eine Story-Tafel aus, führt „Weiter“ über die Weltkarte
$('restart').addEventListener('click', () => {
  if (state.status === 'won' && !state.curse && ((state.mode === 'normal'
      && ((!canEnterActTwo(progress, MAPS_OPEN) && actTwoTurnPending(progress)) || (storyAllowed() && dueStory(progress))))
      || nightStoryWaits())) startScreen.show(true);
  else restart();
});
// Kartenauswahl aus dem HUD (Home-Knopf, pausiert ein laufendes Spiel); „Zurück zum Spiel“ oder Esc kehrt ins pausierte Spiel zurück
// Öffnet die Weltkarte
$('menu-maps').addEventListener('click', () => {
  if (state.status === 'playing' && !state.paused) doTogglePause();
  startScreen.show(true, { atShelf: true });
});
// ---------- B-185: Menü „Aussehen“ (Kosmetik) ----------
// Testseite: echter Fortschritt fehlt, darum ein eigener Stand im Speicher mit allen Belohnungen frei, anfangs aus
// (sonst sähen alle Testseiten-Spiele golden aus). Normal: Auswahl im Spielfortschritt, gespeichert.
const cosProgress = TEST_MODE ? testCosmeticsProgress() : progress;
function testCosmeticsProgress() {
  const nightmare = Object.fromEntries(MAP_ORDER.map((id) => [id, { bestWave: MAX_WAVES, badge: BADGE_TIERS.length }]));
  return { maps: {}, nightmare, daily: { ...emptyDaily(), badges: [...MILESTONES] }, // B-366b: alle Serien-Abzeichen frei, Belohnungen anfangs aus
    cosmetics: { night: Object.fromEntries(MAP_ORDER.map((id) => [id, false])), goldTowers: false, daily: { alva: false, fireflies: false, pennant: false, moonlight: false } } };
}
// Nacht-Look und goldene Türme fürs Rendering (render.js liest ui.night und ui.goldTowers); reine Optik
function applyCosmetics() {
  const c = activeCosmetics(cosProgress, state.mapId);
  ui.night = c.night;
  ui.goldTowers = c.goldTowers;
  const d = activeDailyCosmetics(cosProgress); // B-366b
  ui.pennant = d.pennant; // Farbschlüssel oder null
  ui.fireflies = d.fireflies;
  applyDailyTitle(d);
}
// B-366b: Mondlicht-Belohnung (30 Tage): glimmendes Abzeichen links vom Titel „Das Lindenreich“
function applyDailyTitle(daily) {
  const box = document.querySelector('#start-screen .start-titles');
  if (!box) return;
  let el = box.querySelector('.title-moon');
  box.classList.toggle('has-moon', !!daily.moonlight);
  if (!daily.moonlight) { el?.remove(); return; }
  if (el) return;
  el = document.createElement('span');
  el.className = 'title-moon';
  el.innerHTML = dailyBadgeSvg(44, MILESTONES.length, 'reached', `${DAILY_BADGE_NAMES[MILESTONES.length - 1]}-Abzeichen`);
  box.prepend(el);
}
const cosMenu = mountCosmeticsMenu($('cosmetics'), {
  getProgress: () => cosProgress,
  onChange: () => { if (!TEST_MODE) saveProgress(getStorage(), progress); applyCosmetics(); },
  getSkin: () => ({ avail: skinAvail, choice: skinChoice }), // B-305: gleiche Wahl wie der Startknopf
  onSkin: () => cycleSkin(),
});
document.querySelector('#start-screen .cos-open')?.addEventListener('click', () => cosMenu.open());
$('end-look').addEventListener('click', () => cosMenu.open()); // B-192: Belohnung gleich ansehen
// ---------- B-301/B-305: Skin-Sätze (nur Optik), bedient nur im Menü „Aussehen“ ----------
// Wählbar: freigeschaltete Sätze (Sieg auf der Event-Karte im Zeitfenster, bleibt dauerhaft). Wahl im Speicher.
let skinChoice = null;
let skinAvail = [];
function cycleSkin() {
  refreshSkins();
  saveChosenSkin(getStorage(), nextSkin(skinChoice, skinAvail));
  refreshSkins();
}
function refreshSkins() {
  const st = TEST_MODE ? null : getStorage();
  skinAvail = TEST_MODE ? [] : availableSkins(progress);
  skinChoice = chosenSkin(st, skinAvail);
  if (!TEST_MODE) setEnemySkin(Object.hasOwn(MAP_SKINS, state.mapId) ? MAP_SKINS[state.mapId] : skinChoice); // feste Karten-Skins (MAP_SKINS) vor der Menüwahl; Testseite: ?skin=<id> (test-page.js)
  cosMenu.refresh(); // Zeile im Menü Aussehen mitziehen
}
refreshSkins();
if (!TEST_MODE) startScreen.show();
// B-137: Drehhinweis im Hochformat pausiert das Spiel; nach dem Drehen weiter, wenn die Pause vom Hinweis kam
let pausedByRotate = false;
let fsGate = false; // Pflicht-Knopf "Im Vollbild spielen" noch nicht angetippt (gesetzt unten beim Vollbild)
function applyRotateHint() {
  const hint = rotateQuery.matches || fsGate;
  const s = rotatePauseStep({ portrait: hint, paused: state.paused, playing: state.status === 'playing', byHint: pausedByRotate });
  if (s.pause !== null && s.pause !== state.paused) togglePause(state);
  pausedByRotate = s.byHint;
  document.body.classList.toggle('fs-gate', fsGate);
  $('app').inert = hint; // Tastaturfokus nicht unter dem Hinweis
  if (hint) {
    // Native Dialoge liegen sonst über dem Drehhinweis.
    if (enemyBook.open) enemyBook.close();
    if (leaveDialog.open) leaveDialog.close();
  }
  refreshUI();
  dailyArrive(); // Hinweis weg (gedreht oder Vollbild-Knopf): Startseite ist jetzt erst zu sehen
}
rotateQuery.addEventListener('change', applyRotateHint);
// B-188: Ton-Knopf öffnet das Feld mit Ton-Schalter und Schiebern (Taste M schaltet weiter direkt stumm)
const soundPop = $('sound-pop');
function setSoundPop(open) {
  soundPop.hidden = !open;
  $('sound').setAttribute('aria-expanded', String(open));
}
$('sound').addEventListener('click', () => setSoundPop(soundPop.hidden));
$('sound-toggle').addEventListener('click', toggleSound);
$('alva-toggle').addEventListener('click', toggleAlva);
for (const kind of ['music', 'sfx']) {
  const input = $(`vol-${kind}`);
  input.step = String(SOUND.volumeStep * 100);
  input.addEventListener('input', () => {
    ui.volume = saveVolumes(soundStorage(), { ...ui.volume, [kind]: Number(input.value) / 100 });
    setVolumes(ui.volume);
    refreshUI();
  });
}
// Schließen per Klick bzw. Tippen daneben (der Klick wirkt trotzdem, z. B. aufs Feld)
document.addEventListener('pointerdown', (ev) => {
  if (!soundPop.hidden && !ev.target.closest?.('#sound-pop, #sound')) setSoundPop(false);
}, { capture: true });
// Schließen, wenn der Fokus per Tab hinauswandert
for (const el of [soundPop, $('sound')]) {
  el.addEventListener('focusout', (ev) => {
    if (ev.relatedTarget && !ev.relatedTarget.closest?.('#sound-pop, #sound')) setSoundPop(false);
  });
}
// Schließen, sobald Startbildschirm oder Spielende-Plakette erscheint (Feld bliebe sonst verdeckt offen)
// (nur beim Erscheinen: auf dem Startbildschirm selbst darf das Feld offen sein)
const isCovered = () => !$('start-screen').hidden || !$('overlay').hidden;
let wasCovered = isCovered();
const closeOnCover = new MutationObserver(() => {
  const covered = isCovered();
  if (covered && !wasCovered) setSoundPop(false);
  wasCovered = covered;
});
for (const id of ['start-screen', 'overlay']) closeOnCover.observe($(id), { attributes: true, attributeFilter: ['hidden'] });
$('auto-wave').addEventListener('click', toggleAutoWave);

// B-178: Vollbild-Knopf (nur wo der Browser es kann). Auf Touch-Geräten zusätzlich Querformat festhalten.
const fullscreen = fullscreenControl(document, window.screen);
$('fullscreen').hidden = !fullscreen.supported;
$('fullscreen').addEventListener('click', () => fullscreen.toggle(document.documentElement, window.matchMedia('(pointer: coarse)').matches));
// Pflicht-Start: auf dem Handy erst "Im Vollbild spielen" antippen, dann Vollbild und Querformat festhalten (dreht von selbst).
// Im automatisierten Browser nur mit ?vollbild (e2e), sonst bleiben die übrigen Handy-Tests ohne Knopf.
fsGate = fullscreenGate({
  coarse: window.matchMedia('(pointer: coarse)').matches && (!navigator.webdriver || new URLSearchParams(location.search).has('vollbild')),
  supported: fullscreen.supported, tapped: false, fullscreenOn: fullscreen.isOn(),
  installed: window.matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches,
});
$('fs-start').addEventListener('click', () => {
  fullscreen.enter(document.documentElement, true); // sofort im Tipp-Ereignis, sonst lehnt der Browser ab
  fsGate = false; // auch wenn der Browser ablehnt: nie festhängen
  applyRotateHint();
});
fullscreen.onChange(() => {
  const on = fullscreen.isOn();
  $('fullscreen').setAttribute('aria-pressed', String(on));
  $('fullscreen-label').textContent = on ? 'Vollbild beenden' : 'Vollbild';
});

function toggleAutoWave() {
  if (!allowed('auto')) return;
  ui.autoWave = setAutoWave(state, !ui.autoWave);
  saveAutoWave(soundStorage(), ui.autoWave);
  flash(ui.autoWave ? 'Auto-Start an: nächste Welle startet von selbst' : 'Auto-Start aus: Welle selbst starten', 'info');
  refreshUI();
}
function toggleSound() {
  ui.soundOn = !ui.soundOn;
  setSoundOn(ui.soundOn);
  if (ui.soundOn) unlockAudio(); // Klick bzw. Taste ist die Nutzeraktion
  saveSoundOn(soundStorage(), ui.soundOn);
  refreshUI();
}

function doStartWave() {
  if (!allowed('startWave')) return;
  const res = startWave(state);
  if (!res.ok) flash(res.reason);
  // B-313 bis B-315: ab dem ersten Wellenstart gilt die Karte als gespielt (Auto-Start folgt erst danach)
  else if (state.mode !== 'nightmare' && markPlayed(progress, state.mapId)) saveProgress(getStorage(), progress);
  if (res.ok && res.bonus > 0) {
    coinBurst(res.bonus);
    flash(`Frühstart-Bonus: +${res.bonus} Gold`, 'info');
  }
  refreshUI();
  syncTutorial();
}
// B-123: Münzen explodieren aus der Goldanzeige in alle Richtungen und fallen, dazu „+Betrag“ und Münzklang.
// Bahnen per CSS-Variablen (Animation in style.css, ohne Bewegung bei reduced motion).
function coinBurst(amount) {
  const item = $('gold').closest('.hud-item');
  const pop = document.createElement('span');
  pop.className = 'gold-pop';
  pop.setAttribute('aria-hidden', 'true');
  const { count, minDist, maxDist, fall, duration, stagger } = COIN_BURST;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const dist = minDist + Math.random() * (maxDist - minDist);
    const coin = document.createElement('span');
    coin.className = 'gold-coin';
    coin.innerHTML = iconHtml('gold', 'inline');
    coin.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
    coin.style.setProperty('--dy', `${(Math.sin(angle) * dist * 0.8).toFixed(1)}px`);
    coin.style.setProperty('--fall', `${fall}px`);
    coin.style.setProperty('--spin', `${Math.random() < 0.5 ? -1 : 1}`);
    coin.style.animationDuration = `${duration}s`;
    coin.style.animationDelay = `${(Math.random() * stagger).toFixed(2)}s`;
    pop.appendChild(coin);
  }
  const text = document.createElement('b');
  text.textContent = `+${amount}`;
  pop.appendChild(text);
  item.appendChild(pop);
  setTimeout(() => pop.remove(), (duration + stagger) * 1000 + 400);
  item.classList.remove('gold-gain');
  void item.offsetWidth; // Animation neu starten, auch bei schnellen Folge-Starts
  item.classList.add('gold-gain');
  if (ui.soundOn) playSound({ kind: 'coinBurst' });
}
function doTogglePause() {
  togglePause(state);
  refreshUI();
}
function toggleSpeed() {
  ui.speed = SPEED_STEPS[(SPEED_STEPS.indexOf(ui.speed) + 1) % SPEED_STEPS.length];
  refreshUI();
}
function doUpgrade(branch) {
  if (!ui.selectedTowerId || !allowed('upgrade')) return;
  const res = upgradeTower(state, ui.selectedTowerId, typeof branch === 'string' ? branch : undefined); // B-362: Klick-Ereignis ist kein Pfad
  if (!res.ok) flash(res.reason);
  refreshUI();
  syncTutorial();
}
function doCycleTarget() {
  const t = state.towers.find((x) => x.id === ui.selectedTowerId);
  if (!t || !allowed('target')) return;
  const next = TARGET_MODES[(TARGET_MODES.indexOf(t.targetMode) + 1) % TARGET_MODES.length];
  const res = setTargetMode(state, t.id, next);
  if (!res.ok) flash(res.reason);
  refreshUI();
}
function doSell() {
  if (!ui.selectedTowerId || !allowed('sell')) return;
  sellTower(state, ui.selectedTowerId);
  ui.selectedTowerId = null;
  refreshUI();
  keepFocus();
}
function restart() {
  // Gesperrte Karte: auf die erste Karte zurückfallen.
  if (mapId !== undefined && !mapOpen(mapId)) mapId = MAP_ORDER[0];
  if (mode === 'nightmare' && !TEST_MODE && !isNightmareUnlocked(progress, mapId, WORLD_ROUTE, MAPS_OPEN)) mode = 'normal';
  if (curse && !curseOffered(progress, mapId, TEST_MODE)) curse = false;
  state = createGame({ mapId, mode, curse, autoWave: ui.autoWave, seed: Math.floor(Math.random() * 2 ** 31) }); // B-289: Zufall des Hais
  state.onEnemySpawn = trackEncounter;
  resultSaved = false;
  resultText = [];
  $('end-medal').innerHTML = '';
  skinReward = '';
  winView = null;
  loseView = null;
  endWords = null;
  refreshSkins(); // Karten mit festem Skin (Weihnachtsdorf)
  applyMapHints(true);
  Object.assign(ui, { buildType: null, selectedTowerId: null, pending: null, aiming: false, hoverPx: null, speed: SPEED_STEPS[0], ring: null, ringPreview: null, upgradeHover: false, upgradePreview: null });
  newTutorial();
  refreshUI();
}

// C4 Tastatur auf dem Spielfeld (Canvas hat tabindex): Pfeiltasten bewegen die Fokus-Kachel, Enter öffnet dort den Ring.
// Leertaste bleibt Wellenstart. Liefert true, wenn die Taste verbraucht ist.
function fieldKey(ev) {
  if (ev.target !== canvas || state.status !== 'playing') return false;
  if (talk && (ev.key === 'Enter' || moveFocusTile(null, ev.key))) { ev.preventDefault(); return true; }
  if (tutorialActive(tutorial)) { // Kachelcursor bleibt auf dem Ziel, Enter löst aus
    if (ev.key !== 'Enter' && !moveFocusTile(null, ev.key)) return false;
    ev.preventDefault();
    if (ev.key !== 'Enter' || tutorialTarget(tutorial) !== 'tile') { tutorialView.nudge(targetElement()); return true; }
    openTarget();
    (tutorial.step === 'upgrade' ? $('upgrade') : targetElement())?.focus({ preventScroll: true });
    return true;
  }
  const base = ui.hover ?? ui.ring ?? (ui.selectedTowerId !== null ? state.towers.find((x) => x.id === ui.selectedTowerId) : null);
  const next = moveFocusTile(base ? { col: base.col, row: base.row } : null, ev.key);
  if (next) {
    ev.preventDefault();
    closeRings();
    ui.hover = { ...next, ok: canBuild(state, next.col, next.row).ok };
    refreshUI();
    return true;
  }
  if (ev.key !== 'Enter' || !ui.hover) return false;
  ev.preventDefault();
  const { col, row } = ui.hover;
  const existing = towerAt(state, col, row);
  const check = existing ? { ok: true } : canBuild(state, col, row);
  if (existing) Object.assign(ui, { selectedTowerId: existing.id, buildType: null, pending: null, ring: null, ringPreview: null });
  else if (check.ok) openBuildRing(col, row);
  else if (bowlAt(state, col, row) >= 0) { const res = pourBowl(state, bowlAt(state, col, row)); if (!res.ok) flash(res.reason); } // B-398
  else if (gateAt(state, (col + 0.5) * TILE, (row + 0.5) * TILE)) knock(); // B-399
  else if (!tapModule((col + 0.5) * TILE, (row + 0.5) * TILE)) flash(check.reason);
  refreshUI();
  // Fokus auf den ersten Ring-Knopf
  const first = existing ? [...document.querySelectorAll('#tower-info .ring-acts .rbtn, #ti-close')].find((b) => !b.disabled) : shop.querySelector('.tower-btn');
  if (check.ok) first?.focus({ preventScroll: true });
  return true;
}
// Ring zu, Fokus lag darin (×, Esc, Bauen, Verkaufen): Fokus zurück aufs Spielfeld statt verloren auf body
function keepFocus() {
  const a = document.activeElement;
  if (!a || a === document.body || a.closest?.('.ring[hidden]')) canvas.focus({ preventScroll: true });
}

// Geheimer Code (nur auf dem Startbildschirm): Pfeiltasten-Folge oder Titel mehrfach antippen, schaltet um und lädt neu
const keyCode = createKeyCode();
const tapCode = createTapCode();
function toggleSecret() {
  if (TEST_MODE || !getStorage()) return;
  saveSecretOpen(getStorage(), !loadSecretOpen(getStorage()));
  location.reload();
}
$('start-screen').addEventListener('click', (ev) => {
  if (ev.target.closest?.('.start-title, .world-banner') && tapCode.tap(performance.now())) toggleSecret();
});
window.addEventListener('keydown', (ev) => {
  if (rotateQuery.matches || fsGate) return; // Auch globale Kürzel bleiben während der Drehsperre aus.
  if (leaveDialog.open || enemyBook.open || guideView.isOpen()) return; // B-324: der Dialog bedient Enter, Tab und Escape selbst
  if (startScreen.isOpen() && keyCode.feed(ev.key)) { toggleSecret(); return; }
  if (cosMenu.handleKey(ev)) return; // B-185: Menü „Aussehen“ offen
  if (ev.key === 'Escape' && !soundPop.hidden) { setSoundPop(false); $('sound').focus(); return; } // B-188
  if (startScreen.handleKey(ev)) return; // C5: Startbildschirm offen
  if (ev.key === 'Escape' && talk) { endTalk(); return; } // B-329b
  if (ev.key === 'Escape' && tutorialActive(tutorial)) { finishTutorial(); return; } // B-329a: Überspringen
  if (fieldKey(ev)) return;
  const key = String(ev.key ?? '').toLowerCase(); // manche Ereignisse (Autofill) haben kein key
  // Enter/Leertaste auf einem Ringknopf löst den Knopf aus (nicht den Wellenstart)
  if ((key === ' ' || key === 'enter') && ev.target.closest?.('.ring, .alva, #sound-pop')) return;
  const type = Object.keys(TOWER_TYPES).find((t) => TOWER_TYPES[t].key === key);
  const ability = Object.keys(ABILITIES).find((a) => ABILITIES[a].key === key);
  if (type && ui.ring) buildFromRing(type); // C4: Bau-Ring offen -> diesen Typ auf der Ringkachel bauen
  else if (type) selectBuild(type);
  else if (ability) doAbility(ability);
  else if (key === ' ') { ev.preventDefault(); if (!ev.repeat) doStartWave(); } // B-005: gehaltene Taste startet nicht mehrfach
  else if (key === 'escape') {
    const inRing = document.activeElement?.closest?.('.ring');
    ui.aiming = false; ui.buildType = null; closeRings(); refreshUI();
    if (inRing) keepFocus();
  }
  else if (key === 'u') doUpgrade();
  else if (key === 's') doSell();
  else if (key === 't') doCycleTarget();
  else if (key === 'f') toggleSpeed();
  else if (key === 'p') doTogglePause();
  else if (key === 'm' && !ev.repeat && !ev.ctrlKey && !ev.metaKey) toggleSound();
  else if (key === 'a' && !ev.repeat && !ev.ctrlKey && !ev.metaKey) toggleAutoWave();
});

// ---------- HUD ----------
const updateBossBars = createBossBars(); // B-180: Boss-Leiste im HUD

// ---------- B-193: HUD im Albtraum (Bauvorlage HUD-Albtraum-Holz) ----------
// Holz je Karte als Klasse nm-wood-<Art> an #app (style.css), Rand-Deko als erstes Kind der Plaketten, neu gebaut bei Größenänderung.
const NM_DECO_IDS = ['hud-bar', 'abilities', 'boss-bar', 'boss-bar-2', 'nm-plaque'];
let nmWood = null;
function buildNmDeco(el) {
  el.querySelector(':scope > .plq-deco')?.remove();
  const w = el.offsetWidth, h = el.offsetHeight;
  if (!nmWood || !w || !h) return;
  // Eisenbänder genau auf den sichtbaren Trennern (Mitte in px ab der Außenkante, Deko beginnt 3 px vor der Innenkante)
  const xs = nmWood === 'iron' ? [...el.querySelectorAll(':scope > .sep')].filter((sp) => sp.offsetParent).map((sp) => sp.offsetLeft + sp.offsetWidth / 2 + 3) : [];
  el.insertAdjacentHTML('afterbegin', nmWoodDeco(nmWood, w, h, xs));
}
const nmDecoObserver = typeof ResizeObserver === 'function' ? new ResizeObserver((entries) => { for (const en of entries) buildNmDeco(en.target); }) : null;
for (const id of NM_DECO_IDS) if ($(id)) nmDecoObserver?.observe($(id));
function applyNmWood(kind) {
  if (kind === nmWood) return;
  const app = $('app');
  if (nmWood) app.classList.remove(`nm-wood-${nmWood}`);
  nmWood = kind;
  if (kind) app.classList.add(`nm-wood-${kind}`);
  for (const id of NM_DECO_IDS) if ($(id)) buildNmDeco($(id));
}
// B-394: Fluch-Schild unter der HUD-Leiste (Handy quer: oben mittig, per CSS)
function refreshCurseNote() {
  const note = $('curse-note');
  const hud = $('hud-bar');
  note.hidden = !state.curse || !!ui.bossBarShown; // Boss-Leiste hat Vorrang
  if (note.hidden) return;
  const { title, text } = curseNoteText(state.curse, state.towers.length);
  if (note.dataset.text !== text) {
    note.innerHTML = `<b>${title}</b> ${text}`;
    note.dataset.text = text;
  }
  if (!hud.offsetParent) return;
  const hr = hud.getBoundingClientRect();
  const pr = note.offsetParent?.getBoundingClientRect();
  if (!pr) return;
  note.style.setProperty('--cn-left', `${Math.round(hr.left - pr.left)}px`);
  note.style.setProperty('--cn-top', `${Math.round(hr.bottom - pr.top + 10)}px`);
}
// Plakette „Akt II“, nur in Akt II und wenn neben dem HUD Platz ist
function refreshNmPlaque() {
  const plq = $('nm-plaque');
  const hud = $('hud-bar');
  const btn = document.querySelector('.top-buttons');
  let left = null;
  if (state.mode === 'nightmare' && hud.offsetParent && btn) {
    const hr = hud.getBoundingClientRect();
    const pr = hud.offsetParent.getBoundingClientRect();
    // Boss-Leiste hat Vorrang: während sie steht, braucht die Plakette zusätzlich Platz für eine volle Leiste
    const reserve = ui.bossBarShown ? BOSS_BAR.width + 2 * BOSS_BAR.gapPad : BOSS_BAR.gapPad;
    left = nmPlaquePlacement(hr.right, btn.getBoundingClientRect().left, reserve);
    if (left !== null) left -= pr.left;
  }
  if (plq.hidden !== (left === null)) plq.hidden = left === null;
  if (left === null) return;
  plq.style.setProperty('--nmp-left', `${Math.round(left)}px`);
}
// B-317: Gegner-Zeichen (CSS-Größe size) auf ein kleines Canvas malen, scharf auch auf HiDPI
function paintWaveIcon(canvasEl, type, size) {
  const dpr = window.devicePixelRatio || 1;
  canvasEl.width = canvasEl.height = Math.round(size * dpr);
  const c = canvasEl.getContext('2d');
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, size, size);
  drawEnemyIcon(c, type, size);
}

// B-317: Banner nur als Karte im Seitenrand außerhalb des Spielfelds (verdeckt weder Türme noch den Bauhinweis). Ist dort
// kein Platz (Handy), hebt stattdessen die Plakette kurz hervor.
const BANNER_BLOCKERS = ['#hud-bar', '#menu-maps', '#nm-plaque', '#gold-goal', '.top-buttons', '#fullscreen', '#abilities .ab', '#start-wave',
  '#auto-wave', '#wave-preview', '#boss-bars', '#message', '.map-pick', '#tower-info:not([hidden]) .ring-info'];

function fieldRect() {
  const r = canvas.getBoundingClientRect();
  const kx = r.width / VIEW_WIDTH, ky = r.height / VIEW_HEIGHT;
  return { left: r.left + FRAME_MARGIN * kx, top: r.top + FRAME_MARGIN * ky, right: r.right - FRAME_MARGIN * kx, bottom: r.bottom - FRAME_MARGIN * ky };
}

function placeBanner(el) {
  const blocked = BANNER_BLOCKERS.flatMap((sel) => [...document.querySelectorAll(sel)])
    .filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0);
  for (const area of bannerAreas(fieldRect(), { width: window.innerWidth, height: window.innerHeight })) {
    el.style.width = `${area.width}px`;
    // offsetWidth/Height statt getBoundingClientRect: unabhängig von der Einblende-Bewegung
    const spot = bannerSpot(area, { width: el.offsetWidth, height: el.offsetHeight }, blocked);
    if (spot) {
      el.style.left = `${Math.round(spot.left)}px`;
      el.style.top = `${Math.round(spot.top)}px`;
      return true;
    }
  }
  return false;
}

const span = (cls, text = '') => Object.assign(document.createElement('span'), { className: cls, textContent: text });

// Boss-Zeichen mit Anzahl (Plakette und Banner)
function bossChips(cls, bosses, size) {
  const box = span(cls);
  for (const b of bosses) {
    const item = span('boss-chip');
    item.append(waveIcon('boss-fig', b.type, size), `${b.count}×`);
    box.append(item);
  }
  return box;
}

function waveIcon(cls, type, size) {
  const el = Object.assign(document.createElement('canvas'), { className: cls });
  el.setAttribute('aria-hidden', 'true');
  paintWaveIcon(el, type, size);
  return el;
}

function refreshWavePlaque(warn) {
  const el = $('wave-preview');
  const view = wavePlaqueView(state, warn);
  el.hidden = !view;
  el.classList.toggle('heavy', Boolean(view?.heavy));
  el.classList.toggle('finale', Boolean(view?.finale));
  if (!view) { el.dataset.key = ''; return; }
  // neu aufbauen (und neu einpassen), wenn sich Inhalt oder verfügbarer Platz ändern
  const key = `${JSON.stringify(view)}|${window.innerWidth}x${window.innerHeight}|${el.parentElement.clientWidth}|${$('start-wave').offsetWidth}|${document.fonts?.status}|${landscapeQuery.matches}`;
  if (el.dataset.key === key) return;
  el.dataset.key = key;
  el.title = view.label;
  el.setAttribute('aria-label', view.label);
  el.classList.remove('noicon', 'tight');

  const head = span('ww-head');
  head.append(span('ww-label', view.when));
  if (view.name) head.append(span('ww-colon', ': '), span('ww-name', view.name));
  const row = span('ww-row');
  if (view.bosses.length) head.append(bossChips('ww-bosses', view.bosses, 18));
  if (view.supply) {
    // „Nachschub“ darf bei Platznot weg, „vor Welle N“ nicht (schmales Handy lässt dann „Gold“ weg)
    const supply = span('ww-supply', `+${view.supply}`);
    const rest = view.supplyText.replace(/^\+\d+ Gold /, '');
    supply.append(span('ww-gold', ' Gold'), span(rest === 'Nachschub' ? 'ww-word' : 'ww-later', ` ${rest}`));
    row.append(supply);
  }
  if (view.later) row.append(span('ww-next', 'Nächste:'));
  for (const foe of view.foes) {
    const item = span('ww-foe');
    item.dataset.n = foe.count;
    item.append(waveIcon('ww-fig', foe.type, 22), String(foe.count));
    row.append(item);
  }
  const more = span('ww-more');
  more.hidden = true;
  row.append(more);
  el.replaceChildren(...(view.icon ? [waveIcon('ww-icon', view.icon, 32)] : []), head, row);
  if (!landscapeQuery.matches) fitWavePlaque(el); // Handy quer: feste Seitenspalte, CSS bricht um
}

// nichts abschneiden: kleinste Gruppen wandern nach „+N“, dann fällt das große Zeichen weg, zuletzt kleinere Schrift
function fitWavePlaque(el) {
  const foes = [...el.querySelectorAll('.ww-foe')];
  const more = el.querySelector('.ww-more');
  let rest = 0;
  const over = () => el.scrollWidth > el.clientWidth;
  const drop = (keep) => {
    while (over() && foes.length > keep) {
      const item = foes.pop();
      rest += Number(item.dataset.n);
      item.remove();
      more.textContent = `+${rest}`;
      more.hidden = false;
    }
  };
  if (over()) el.querySelector('.ww-word')?.remove();
  drop(1);
  if (over()) el.classList.add('noicon');
  if (over()) el.classList.add('tight');
  const bosses = el.querySelector('.ww-bosses');
  if (bosses && over()) el.querySelector('.ww-row').prepend(bosses); // lange Überschrift: Boss-Zeichen in die zweite Zeile
  drop(0);
  if (over()) el.querySelector('.ww-next')?.remove();
}

// Leiste oben in schmalen Desktopfenstern: nichts überdeckt sich. Stufen: Kartenwahl ohne Beschriftung, Knöpfe und Leiste an
// den Rand, Holzleiste enger (Gold-Bedingung nur als Zeichen), zuletzt ohne Kartenwahl (Karten über den Home-Knopf)
const topBarQuery = window.matchMedia('(min-width: 760px) and (min-height: 520px), (min-width: 760px) and (orientation: portrait)');
const TOP_STEPS = [{ pick: 'full' }, { pick: 'compact' }, { pick: 'compact', tight: true }, { pick: 'none' }, { pick: 'none', tight: true }];
let topKey = '';
function fitTopBar() {
  const hud = $('hud-bar');
  const buttons = document.querySelector('.top-buttons');
  const pick = document.querySelector('.map-pick');
  const key = [window.innerWidth, window.innerHeight, hud.textContent, $('gold-goal').hidden, mapSelect.disabled, document.body.className,
    $('fullscreen').hidden, document.fonts?.status].join('|');
  if (key === topKey) return;
  topKey = key;
  const reset = () => { hud.style.left = buttons.style.right = pick.style.right = ''; hud.classList.remove('tight'); pick.classList.remove('compact', 'nofit'); };
  reset();
  // Startbildschirm: die Knöpfe haben dort eigene Plätze
  if (!topBarQuery.matches || document.body.classList.contains('on-start')) return;
  for (const [i, step] of TOP_STEPS.entries()) {
    reset();
    hud.classList.toggle('tight', Boolean(step.tight));
    pick.classList.toggle('compact', step.pick === 'compact');
    pick.classList.toggle('nofit', step.pick === 'none');
    const h = hud.getBoundingClientRect();
    const b = buttons.getBoundingClientRect();
    const p = pick.getBoundingClientRect();
    const inTop = p.width > 0 && p.top < b.bottom; // Testseite im Albtraum: Kartenwahl steht unten
    const width = document.documentElement.clientWidth;
    const start = { hudLeft: h.left, btnRight: width - b.right };
    const layout = topBarLayout({ width, ...start, hudW: h.width, btnW: b.width, pickW: inTop ? p.width : 0 });
    const moved = layout.hudLeft !== start.hudLeft || layout.btnRight !== start.btnRight;
    if (i < TOP_STEPS.length - 1 && (!layout.fits || (i === 0 && moved))) continue;
    if (moved) {
      hud.style.left = `${layout.hudLeft}px`;
      buttons.style.right = `${layout.btnRight}px`;
    }
    if (inTop) pick.style.right = `${layout.btnRight + b.width + TOP_BAR.pickGap}px`;
    return;
  }
}

function refreshWaveBanner(warn) {
  const el = $('wave-banner');
  const active = Boolean(warn) && ui.banner?.ttl > 0 && !state.paused;
  el.hidden = !active;
  let placed = false;
  if (active) {
    el.querySelector('.wb-when').textContent = warn.title.slice(0, warn.title.indexOf(':') + 1);
    el.querySelector('.wb-what').textContent = warn.name;
    el.querySelector('.wb-supply').textContent = warn.supply ? `${supplyText(warn)}${warn.supplyWave === warn.wave ? ' davor' : ''}` : '';
    el.classList.toggle('finale', warn.finale);
    el.querySelector('.wb-title').textContent = warn.finale ? 'Gleich geht\'s ums Ganze' : 'Bald wird\'s knifflig';
    const chips = el.querySelector('.wb-bosses');
    const bossKey = warn.bosses.map((b) => `${b.type}${b.count}`).join();
    if (chips.dataset.key !== bossKey) {
      chips.dataset.key = bossKey;
      chips.replaceChildren(...bossChips('', warn.bosses, 28).children);
    }
    el.querySelector('.wb-tip').textContent = warn.tip;
    if (el.dataset.icon !== warn.icon) {
      el.dataset.icon = warn.icon;
      paintWaveIcon(el.querySelector('.wb-icon'), warn.icon, 56);
    }
    placed = placeBanner(el);
    el.hidden = !placed;
  }
  $('wave-preview').classList.toggle('pulse', active && !placed);
}

// warn: in frame() schon berechnet, sonst hier
function refreshUI(warn = waveWarningView(state)) {
  applyCosmetics(); // B-185: folgt Karte und Auswahl
  if (state.status !== 'playing' || state.paused) ui.aiming = false; // Zielmodus nur im laufenden Spiel
  updateBossBars(state, ui, performance.now() / 1000);
  $('gold').textContent = state.gold.toLocaleString('de-DE');
  $('lives').textContent = state.lives;
  $('lives-box').classList.toggle('low', state.status === 'playing' && state.lives <= LOW_LIVES);
  const wv = waveHudView(state);
  setHtml($('wave'), `${wv.wave}<small>${wv.small}</small>`);
  $('speed-label').textContent = `×${ui.speed}`;
  $('speed').setAttribute('aria-label', `Tempo ×${ui.speed}`);
  $('pause').dataset.paused = String(state.paused);
  $('hud-bar').classList.toggle('dim', ui.hudDim);
  // Deutliches Banner über dem Spielfeld (nur Anzeige, Bauen bleibt möglich)
  $('pause-banner').hidden = !state.paused;
  $('pause-label').textContent = state.paused ? 'Weiter' : 'Pause';
  $('sound-label').textContent = ui.soundOn ? 'Ton an' : 'Ton aus';
  $('sound').dataset.on = String(ui.soundOn);
  $('sound-toggle').dataset.on = String(ui.soundOn);
  $('sound-toggle').setAttribute('aria-pressed', String(ui.soundOn));
  $('sound-toggle-label').textContent = ui.soundOn ? 'Ton an' : 'Ton aus';
  for (const kind of ['music', 'sfx']) {
    const pct = Math.round(ui.volume[kind] * 100);
    if (Number($(`vol-${kind}`).value) !== pct) $(`vol-${kind}`).value = String(pct);
    $(`vol-${kind}-out`).textContent = `${pct} %`;
  }
  $('alva-toggle').dataset.on = String(ui.alvaOn);
  $('alva-toggle').setAttribute('aria-pressed', String(ui.alvaOn));
  $('alva-toggle-label').textContent = ui.alvaOn ? 'Storymodus an' : 'Storymodus aus';
  $('auto-wave').setAttribute('aria-pressed', String(ui.autoWave));
  $('auto-wave-label').textContent = ui.autoWave ? 'Auto-Start an' : 'Auto-Start aus';
  mapSelect.disabled = state.wave !== 0 || state.waveActive;
  mapSelect.value = mapSelectCurrent();
  // B-005: Während einer Welle bleibt der Knopf bedienbar (vorzeitiger Start mit Bonus), bis zur letzten Welle
  const sb = startButtonView(state);
  $('start-wave').disabled = sb.disabled;
  $('start-label').textContent = sb.label;
  $('start-key').hidden = !sb.showKey;
  $('start-wave').classList.toggle('ready', sb.showKey && !state.waveActive);
  // C-Abnahme 5: schmale Füllung unten im Knopf = Anteil besiegter Gegner der laufenden Welle
  const wp = waveProgress(state, ui.wavePeak);
  ui.wavePeak = wp.peak;
  $('start-wave').classList.toggle('running', state.waveActive);
  $('start-wave').style.setProperty('--wave-fill', wp.fill.toFixed(3));

  // B-317: Wellen-Plakette (nächste Welle bzw. Ankündigung einer Sonderwelle, auch während der Welle davor)
  refreshWavePlaque(warn);
  refreshWaveBanner(warn);

  // B-183: Gold-Bedingung im Albtraum (erfüllt oder verletzt)
  // B-394: ruht, bis es den Albtraum als eigene Herausforderung gibt (Akt II hat keine Abzeichen mehr)
  // B-394: im Albtraum mit Fluch entfällt sie, dort steht grün der Fluch (#curse-note); gemeldet wird nur eine verpasste Medaille
  const tier = state.curse ? curseReachable(state) : 0;
  const gg = state.curse ? { hidden: true }
    : goldGoalView(NIGHTMARE.active ? state.mode : 'normal', checkGoldCondition(state, state.mapId));
  const ggEl = $('gold-goal');
  ggEl.hidden = gg.hidden;
  document.body.classList.toggle('mode-nightmare', state.mode === 'nightmare'); // B-184: Kartenwahl-Liste weicht dem Gold-Chip
  document.body.classList.toggle('mode-curse', !!state.curse); // B-394: ebenso im Albtraum mit Fluch
  // B-394: Meldung, wenn eine Medaille außer Reichweite gerät
  if (state.status === 'playing' && tier && tier < Number(ggEl.dataset.tier)) flash(curseMissedText(tier), 'error', 2.5);
  ggEl.dataset.tier = tier || '';
  if (gg.hidden) ggEl.dataset.key = '';
  else if (ggEl.dataset.key !== `${gg.text}|${gg.ok}`) {
    // B-184: Wechsel auf verletzt blitzt einmal auf; Handy quer (nur Zeichen): Meldung beim Start und beim Verletzen
    const wasOk = ggEl.dataset.key?.endsWith('|true');
    const first = !ggEl.dataset.key || !ggEl.dataset.key.startsWith(`${gg.text}|`);
    ggEl.dataset.key = `${gg.text}|${gg.ok}`;
    ggEl.classList.toggle('broken', !gg.ok);
    ggEl.classList.remove('flash');
    if (wasOk && !gg.ok && !ui.reducedMotion) { void ggEl.offsetWidth; ggEl.classList.add('flash'); }
    ggEl.title = gg.title;
    ggEl.setAttribute('aria-label', gg.title);
    setHtml(ggEl.querySelector('.gg-mark'), GG_MARK[gg.ok ? 'ok' : 'broken']);
    // B-193: verpasst = „Gold verpasst“ (.gg-state) + nur die Bedingung, kein Durchstreichen
    ggEl.querySelector('.gg-text').textContent = gg.ok ? gg.text : gg.text.replace(/^Gold: /, '');
    if (first) ggEl.dataset.told = ''; // neue Bedingung: Startmeldung nach fitTopBar
    if (state.status === 'playing' && wasOk && !gg.ok) flash(goldMissedText(state), 'error', 2.5); // B-193: Meldung auf allen Geräten, 2,5 s
  }
  refreshCurseNote();
  applyNmWood(nmWoodKind(state.mapId, state.mode === 'nightmare' || !!ui.night)); // B-193
  fitTopBar();
  // Ist die Bedingung nur ein Zeichen (Handy quer, enge Holzleiste), kommt ihr Text einmal als Meldung
  const iconOnly = landscapeQuery.matches || $('hud-bar').classList.contains('tight');
  if (!gg.hidden && iconOnly && state.status === 'playing' && ggEl.dataset.told !== gg.text && !document.body.classList.contains('on-start')) {
    ggEl.dataset.told = gg.text;
    flash(gg.text, 'info');
  }
  refreshNmPlaque();

  for (const [id, def] of Object.entries(ABILITIES)) {
    const btn = abilityBtns[id];
    const v = abilityView({ ...def, maxUses: abilityMaxUses(state, id), cooldown: def.cooldown }, state.abilities[id].uses, abilityCooldownLeft(state, id)); // B-182: Albtraum; B-236: Bonus „Schnelle Hände“
    btn.setAttribute('aria-label', v.aria);
    if (btn.dataset.state === 'charging' && v.state === 'ready') { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
    btn.dataset.state = v.state;
    btn.style.setProperty('--fill', v.fill.toFixed(3));
    btn.querySelector('.ab-badge').textContent = v.badge;
    btn.querySelector('.ab-num').textContent = v.state === 'charging' ? String(Math.ceil(abilityCooldownLeft(state, id))) : '';
    btn.disabled = v.state !== 'ready' || state.status !== 'playing';
    btn.classList.toggle('aiming', id === 'meteor' && ui.aiming);
    // B-112: Meteor-Schaden wächst mit der Welle, der Tooltip zeigt den aktuellen Wert
    if (id === 'meteor' && btn.dataset.wave !== String(state.wave)) {
      btn.dataset.wave = String(state.wave);
      btn.title = meteorText(state.wave, state.modifiers?.hpGrowthLate);
    }
  }

  // C4 Bau-Ring: nur im laufenden Spiel und solange die Kachel frei ist (z. B. nach Neustart zu)
  if (ui.ring && (state.status !== 'playing' || !canBuild(state, ui.ring.col, ui.ring.row).ok)) { ui.ring = null; ui.ringPreview = null; }
  shop.hidden = !ui.ring;
  for (const v of buildRingView(state.gold)) {
    const btn = shop.querySelector(`.tower-btn[data-type="${v.type}"]`);
    btn.classList.toggle('active', ui.buildType === v.type);
    btn.classList.toggle('poor', v.poor);
    btn.setAttribute('aria-disabled', String(v.poor));
    btn.setAttribute('aria-label', v.label);
  }
  if (ui.ring) placeRing(shop, ui.ring.col, ui.ring.row);

  // C4 Turm-Ring (Handy: feste Leiste unten)
  const t = state.towers.find((x) => x.id === ui.selectedTowerId);
  $('tower-info').hidden = !t;
  ui.upgradePreview = null;
  if (t) {
    const s = towerStats(t, state.modifiers);
    const v = towerRingView(t, state.gold, state.modifiers);
    $('ti-name').textContent = v.name;
    const heat = overheatNote(t); // B-030: steht in der Werte-Zeile, damit es auch auf dem Handy sichtbar bleibt
    $('ti-stats').textContent = `Schaden ${Math.round(s.damage)} · Reichweite ${s.range.toFixed(1)} · ${(1 / s.rate).toFixed(1)} Schuss/s${heat ? ` · ${heat}` : ''}`;
    $('ti-special').textContent = [s.special?.short, v.branches.length ? v.branches.map((c) => `${c.id.toUpperCase()}: ${c.short}`).join(' ') : masterInfo(t, true)].filter(Boolean).join(' '); // B-175: Stufe 3 (Vorschau ab Stufe 2)
    $('ti-special').title = mapText([s.special?.text, v.branches.length ? v.branches.map((c) => `Pfad ${c.id.toUpperCase()}: ${c.text}`).join(' ') : masterInfo(t)].filter(Boolean).join(' '), state.mapId); // B-323: Langtext beim Drüberfahren
    // Knöpfe: Symbol und Preis bzw. Regel; der zugängliche Name bleibt vollständig (aria-label mit Kürzel)
    if (!v.branches.length) setHtml($('upgrade'), v.upgrade.max ? `${RING_SVG.max}<span class="cap">Max.</span>` : `${RING_SVG.upgrade}<span class="cap act-cost">${v.upgrade.cost} ${COIN()}</span>`);
    $('upgrade').setAttribute('aria-label', v.upgrade.label);
    $('upgrade').disabled = v.upgrade.disabled; // (bei Pfadwahl setzt der Zweig unten Beschriftung und Inhalt, kein doppeltes innerHTML)
    // B-362: Pfadwahl auf Stufe 2: zwei Knöpfe (A links, B rechts) mit Pfadsymbol und Chip; Namen und Wirkung in der Plakette
    // (Desktop, Handy quer) bzw. auf den Pfadkarten (Handy hoch, siehe style.css)
    const [pa, pb] = v.branches;
    $('tower-info').classList.toggle('branching', !!pa);
    $('tower-info').dataset.type = t.type;
    $('upgrade-b').hidden = !pb;
    if (pa && pb) {
      const rows = [];
      for (const [btn, c] of [[$('upgrade'), pa], [$('upgrade-b'), pb]]) {
        const eff = c.short.slice(c.name.length + 2);
        setHtml(btn, `${PATH_SVG[t.type][c.id]}<span class="chip chip-${c.id}" aria-hidden="true">${c.id.toUpperCase()}</span><span class="cap act-cost">${v.upgrade.cost} ${COIN()}</span><span class="pc-name">${c.name}</span><span class="pc-eff">${eff}</span>`);
        btn.setAttribute('aria-label', c.label);
        btn.title = `${c.name}: ${eff}`;
        btn.disabled = v.upgrade.disabled;
        rows.push(`<div class="path-row path-row-${c.id}"><span class="chip chip-${c.id}" aria-hidden="true">${c.id.toUpperCase()}</span><b>${c.name}</b><span class="pr-eff">${eff}</span></div>`);
      }
      setHtml($('ti-paths'), rows.join(''));
    } else { $('upgrade').removeAttribute('title'); setHtml($('ti-paths'), ''); }
    setHtml($('target-mode'), `${RING_SVG.target}<span class="cap">${v.target.mode}</span>`);
    $('target-mode').setAttribute('aria-label', v.target.label);
    setHtml($('sell'), `${RING_SVG.sell}<span class="cap act-cost">+${v.sell.value} ${COIN()}</span>`);
    $('sell').setAttribute('aria-label', v.sell.label);
    if (ui.upgradeHover) ui.upgradePreview = v.upgradeRange;
    placeRing($('tower-info'), t.col, t.row);
  }

  $('message').textContent = ui.messageTtl > 0 ? ui.message : '';
  $('message').classList.toggle('info', ui.messageKind === 'info');
  $('message').classList.toggle('boss', ui.messageKind === 'boss');

  const over = $('overlay');
  over.hidden = state.status === 'playing' || holdWin();
  // C5: Plakette mit Band (Titel), bei Sieg mit Haken (B-394)
  if (state.status !== 'playing') {
    const end = endView(state.status);
    $('overlay-title').textContent = end.title;
    $('end-ribbon-band').setAttribute('fill', end.ribbon);
    setHtml($('end-done'), end.won ? doneSvg(true, 60) : '');
    $('end-done').setAttribute('aria-label', end.won ? 'Geschafft' : '');
  }
  $('overlay-stats').textContent = `Welle ${state.wave} · ${state.kills} Gegner besiegt`;
  if (state.status !== 'playing' && !resultSaved) saveResult();
  renderResultLines($('overlay-progress'), resultText);
  applyTutorialLocks();
  renderNightmareEnd(state.status !== 'playing' ? winView : null, state.status !== 'playing' ? loseView : null);
  syncEndAlva();
}

// Karten mit winPause (s): erst das Schlussbild im Feld, dann die Siegtafel
const wonSince = new WeakMap();
function holdWin() {
  const pause = MAPS[state.mapId]?.winPause;
  if (!pause || state.status !== 'won') return false;
  if (!wonSince.has(state)) wonSince.set(state, performance.now());
  return performance.now() - wonSince.get(state) < pause * 1000;
}

// B-184/B-192: Sieg- und Niederlagebildschirm im Albtraum (Bauvorlage Albtraum-Sieg). v = nightmareWinView, lose = nightmareLoseView, sonst null.
// Medaille fliegt nur bei neuem Abzeichen ein; Band mit Zipfeln, Plakette im Holz der Karte (Niederlage: Eisen, gedimmt).
const RIBBON_NORMAL = { box: '0 0 560 70', w: 560, h: 70, d: 'M20 10 H540 L524 35 L540 60 H20 L36 35 Z', x: 280, y: 37 };
const RIBBON_NM = { box: '0 0 700 76', w: 700, h: 76, d: 'M40 8 H660 V64 H40 Z', x: 350, y: 36 };
const SPARK = '<svg width="22" height="22" viewBox="0 0 22 22"><path d="M11 1 L13 9 L21 11 L13 13 L11 21 L9 13 L1 11 L9 9 Z" fill="var(--bolt)" stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round"/></svg>';
function setRibbon(r, band, tail) {
  const svg = document.querySelector('#overlay .end-ribbon');
  svg.setAttribute('viewBox', r.box);
  svg.setAttribute('width', r.w);
  svg.setAttribute('height', r.h);
  $('end-ribbon-band').setAttribute('d', r.d);
  $('overlay-title').setAttribute('x', r.x);
  $('overlay-title').setAttribute('y', r.y);
  if (band) $('end-ribbon-band').setAttribute('fill', band);
  for (const t of svg.querySelectorAll('.end-tail:not(.end-shine)')) t.setAttribute('fill', tail ?? 'none');
}
function renderNightmareEnd(v, lose) {
  const over = $('overlay');
  if (lose) v = null;
  const title = v ? 'Albtraum besiegt!' : lose ? 'Der Albtraum war stärker' : null;
  if (title) {
    $('overlay-title').textContent = title;
    $('end-ribbon-band').setAttribute('fill', v ? 'var(--flag-red)' : 'var(--nightmare-btn-a)');
  }
  const key = v ? `${v.title}|${v.fly}|${state.lives}|${skinReward}` : lose ? `lose|${lose.title}` : skinReward ? `skin|${skinReward}` : '';
  if (over.dataset.nmKey === key) return;
  over.dataset.nmKey = key;
  over.classList.toggle('nightmare-win', !!v);
  over.classList.toggle('nightmare-lose', !!lose);
  over.classList.toggle('fresh', !!v?.fly);
  $('end-nm').hidden = !v && !lose;
  const card = over.querySelector('.end-card');
  card.querySelector(':scope > .plq-deco')?.remove();
  $('end-look').hidden = !v?.reward;
  if (!v && !lose) {
    $('end-reward').hidden = !skinReward; // B-305: Normal-Sieg mit neuem Skin
    $('end-reward').querySelector('.er-title').textContent = skinReward;
    $('end-next').hidden = true;
    $('end-tip').hidden = true;
    setHtml($('end-badge'), '');
    delete card.dataset.wood;
    setRibbon(RIBBON_NORMAL);
    return;
  }
  setRibbon(RIBBON_NM, null, v ? 'var(--flag-red-dark)' : 'var(--nightmare-btn-b)');
  over.querySelector('.end-band-text').textContent = title;
  card.dataset.wood = v ? v.wood : 'iron';
  const pill = ([word, num]) => `<span><small>${word}</small> ${num}</span>`;
  $('end-reward').hidden = !v?.reward && !skinReward;
  $('end-next').hidden = !v?.next || !!v?.reward;
  $('end-tip').hidden = !lose;
  if (lose) {
    setHtml($('end-badge'), loseRingSvg(160));
    $('end-badge').classList.remove('fly');
    setHtml(over.querySelector('.end-sparks'), '');
    $('end-nm-title').textContent = lose.title;
    setHtml($('end-badges'), lose.slots.map((x) => badgeSvg(36, x.reached ? x.tier : 0, x.label)).join(''));
    $('end-cond').textContent = '';
    setHtml($('end-conds'), '');
    setHtml($('end-values'), lose.values.map(pill).join(''));
    over.querySelector('#end-tip .tip-text').textContent = lose.tip;
  } else {
    setHtml($('end-badge'), badgeSvg(200, v.tier, `${v.title}`));
    $('end-badge').classList.remove('fly');
    if (v.fly) { void $('end-badge').offsetWidth; $('end-badge').classList.add('fly'); }
    setHtml(over.querySelector('.end-sparks'), v.tier === BADGE_TIERS.length ? SPARK.repeat(6) : '');
    $('end-nm-title').textContent = v.title;
    setHtml($('end-badges'), v.slots.map((x) => badgeSvg(40, x.reached ? x.tier : 0, x.label)).join(''));
    $('end-cond').textContent = v.condition;
    setHtml($('end-conds'), v.conds.map((c) => `<li class="${c.ok ? 'ok' : 'miss'}">${c.ok ? GG_MARK.ok : GG_MARK.broken}`
      + `<span class="ec-text">${c.text}</span><span class="ec-tier">${c.tier}</span><span class="sr">${c.ok ? 'erreicht' : 'nicht erreicht'}</span></li>`).join(''));
    setHtml($('end-values'), [['Welle', `${state.wave} / ${maxWavesFor(state.mapId, state.mode)}`], ['Leben', `${Math.max(0, state.lives)} / ${maxLives(state)}`]].map(pill).join(''));
    $('end-reward').querySelector('.er-title').textContent = v.reward ?? skinReward;
    if (v.next) setHtml($('end-next'), `${badgeSvg(44, 0)}<span><b>Nächstes Ziel: ${v.next.name}</b>${v.next.text}</span>`);
    // Rand-Deko des Kartenstils oben auf der Plakette (Maß nach dem Füllen)
    card.insertAdjacentHTML('afterbegin', nmWoodDeco(v.wood, card.offsetWidth, card.offsetHeight));
  }
  $('restart').focus({ preventScroll: true });
}

// Erste Zeile normal, weitere als hervorgehobene Meldungen (nur neu bauen, wenn sich etwas ändert).
function renderResultLines(el, lines) {
  const key = lines.join('\n');
  if (el.dataset.key === key) return;
  el.dataset.key = key;
  el.replaceChildren(...lines.map((text, i) => {
    const span = document.createElement('span');
    span.className = i === 0 ? 'result-line' : 'result-line result-highlight';
    span.textContent = text;
    return span;
  }));
}

// B-394: Spielende im Albtraum mit Fluch: nur die Medaille zählt, die Karte bleibt
function saveCurseResult() {
  const medal = curseMedalFor(state);
  recordResult(progress, { mapId: state.mapId, status: state.status, wave: state.wave, mode: state.mode, curse: state.curse, medal });
  saveProgress(getStorage(), progress);
  skinReward = '';
  winView = null;
  loseView = null;
  const best = curseMedal(progress, state.mapId);
  const next = CURSE_MEDALS[best]; // nächstes Ziel: die erste noch offene Stufe
  resultText = [`Albtraum: ${CURSES[state.curse].name}`, ...(medal ? [`${CURSE_MEDALS[medal - 1].name} geholt!`] : []),
    ...(next ? [`Nächstes Ziel: ${next.name} – ${next.goal}`] : [])];
  $('end-medal').innerHTML = curseSlotsHtml(52, best);
  $('restart').textContent = state.status === 'lost' ? 'Nochmal versuchen' : 'Neues Spiel';
  $('to-maps').textContent = 'Karten';
}

// Genau einmal pro Spielende: Ergebnis eintragen, speichern und Overlay-Text bauen.
function saveResult() {
  resultSaved = true;
  endWords = endLine(state);
  dailyEvent('wave', state.wave); // B-364
  if (state.status === 'won') dailyEvent('win');
  if (state.curse) { saveCurseResult(); return; }
  const before = { ...mapProgress(progress, state.mapId) };
  const nightmareBefore = { ...nightmareProgress(progress, state.mapId) };
  // B-183/B-394: Abzeichen nur, wenn der Albtraum als Herausforderung an ist; Akt II zählt nur den Sieg
  const badgeInfo = NIGHTMARE.active && state.mode === 'nightmare'
    ? { goldOk: checkGoldCondition(state, state.mapId).ok, maxLives: maxLives(state), noLoss: !(state.track?.livesLost > 0) }
    : {};
  const firstNightWin = state.mode === 'nightmare' && state.status === 'won' && !hasNightmareWin(progress, state.mapId);
  const snapshot = structuredClone(progress); // B-311c: für „neu aufgegangene Orte“ (recordResult verändert progress)
  const res = recordResult(progress, { mapId: state.mapId, status: state.status, wave: state.wave, lives: state.lives, mode: state.mode, ...badgeInfo });
  skinReward = '';
  if (state.status === 'won') { // B-305: Skin-Satz freischalten (nur im Zeitfenster), danach für immer; gespeichert mit saveProgress unten
    const fresh = unlockSkinsForWin(progress, state.mapId, new Date());
    if (fresh.length) { skinReward = `Neue Belohnung freigeschaltet: Gegner-Skins${fresh.length === 1 ? ` „${skinSet(fresh[0])?.name ?? fresh[0]}“` : ''}`; refreshSkins(); }
  }
  if (state.mode === 'nightmare') { // B-182: Albtraum bleibt auf der Karte, Normal-Stand unberührt
    if (firstNightWin) markStoryDue(progress, state.mapId, 2); // B-332
    saveProgress(getStorage(), progress);
    resultText = nightmareResultLines(progress, state.mapId, res, nightmareBefore);
    winView = NIGHTMARE.active && state.status === 'won' ? nightmareWinView(progress, state.mapId, res) : null; // B-184
    loseView = NIGHTMARE.active && state.status === 'lost' ? nightmareLoseView(progress, state.mapId, { wave: state.wave, lives: state.lives, maxLives: maxLives(state) }) : null; // B-192
    $('restart').textContent = state.status === 'lost' ? 'Nochmal versuchen' : nightStoryWaits() ? 'Weiter' : 'Neues Spiel';
    $('to-maps').textContent = winView || loseView ? 'Kartenauswahl' : 'Karten';
    return;
  }
  // Nach einem Sieg die nächste Karte vorwählen: „Neues Spiel“ startet dort, gemerkt auch fürs nächste Öffnen.
  if (state.status === 'won' && !(before.stars > 0)) markStoryDue(progress, state.mapId); // B-311d: erster Sieg
  mapId = siteAfterResult(progress, state.mapId, state.status, MAPS_OPEN);
  if (mapId !== state.mapId) progress.lastMap = mapId;
  saveProgress(getStorage(), progress);
  refreshMapOptions();
  winView = null;
  loseView = null;
  $('to-maps').textContent = 'Karten';
  resultText = resultLines(progress, state.mapId, res, before, { mapsOpen: MAPS_OPEN, opened: newlyOpenedSites(snapshot, progress, routeOfMap(state.mapId), MAPS_OPEN) });
  const turn = state.status === 'won' && !canEnterActTwo(progress, MAPS_OPEN) && actTwoTurnPending(progress);
  $('restart').textContent = turn ? 'Weiter' : mapId !== state.mapId ? `Weiter: ${MAPS[mapId].name}` : 'Neues Spiel';
}

// ---------- Game Loop ----------
let last = performance.now();
let hudTimer = 0;
function frame(now) {
  const dt = Math.min(MAX_SUBSTEP, (now - last) / 1000);
  last = now;
  // Bei hoher Geschwindigkeit in kleinen Teilschritten simulieren.
  stepGame(state, dt, ui.speed);
  // Töne: Ereignisse immer erkennen (sonst käme nach dem Einschalten ein Schwall), nur bei Ton an abspielen
  for (const ev of collectSounds(soundTracker, state, now / 1000)) if (ui.soundOn) playSound(ev);
  // B-116/B-118: Musik der Karte laden/starten und je nach Spielstatus ein- oder ausblenden
  // Auf dem Startbildschirm bestimmt die Ansicht, welche Menümusik läuft.
  const menu = startScreen.isOpen() ? startScreen.view() : null;
  updateMusic({ status: state.status, paused: state.paused, mapId: state.mapId, mode: state.mode, menu, event: inSkinWindow('weihnacht') });
  ui.messageTtl -= dt;
  const notice = medusaNotice(state, noticeSeen); // Akt III
  if (notice) flash(notice, 'boss', AKT3_STYLE.notice.seconds);
  const mapNote = mapNotice(state);
  if (mapNote !== (state.shownNote ?? null)) {
    state.shownNote = mapNote;
    if (mapNote) flash(mapNote, 'info', AKT3_STYLE.notice.seconds);
  }
  const warn = waveWarningView(state);
  ui.banner = waveBannerStep(ui.banner, warn, state, dt); // B-317
  ctx.setTransform(view.sx, 0, 0, view.sy, 0, 0); // HiDPI: Canvas-Einheiten (VIEW_WIDTH x VIEW_HEIGHT) -> Geräte-px
  syncTutorial(dt); // B-329a
  syncGuide();
  syncWeather(state, { hidden: !$('start-screen').hidden, reduced: ui.reducedMotion, compact: compactQuery.matches, t: now / 1000 });
  ui.towerHint = !TEST_MODE && !tutorialActive(tutorial) && towerHintVisible(progress, state, ui); // B-313; Testseite hat immer leeren Spielstand
  renderView(ctx, state, ui);
  drawBackdrop();
  hudTimer -= dt;
  if (hudTimer <= 0) { refreshUI(warn); hudTimer = 0.1; }
  requestAnimationFrame(frame);
}
// Start im Hochformat: Hinweis erst hier anwenden, wenn alles initialisiert ist (vorher brach das Laden ab, z. B. ohne Vollbild-Knopf)
if (rotateQuery.matches || fsGate) applyRotateHint();
newTutorial(); // B-329a: erstes Spiel (auch Testseite ohne Startbildschirm)
refreshUI();
requestAnimationFrame(frame);

if (TEST_MODE) {
  import('./test-page.js').then((m) => m.mountTestPanel({
    getState: () => state,
    ui,
    restartOn: (id) => { mapId = id; restart(); },
    // Weiterspielen nach erzwungenem Spielende: Overlay-Text des alten Ergebnisses verwerfen.
    resume: () => { resultSaved = false; resultText = []; skinReward = ''; winView = null; loseView = null; mapId = state.mapId; },
    refresh: refreshUI,
    // B-383: Weltzustand setzen (Fortschritt im Speicher, nicht gespeichert) und Ansicht öffnen
    showWorld: (preset) => {
      if (!preset) return;
      for (const key of Object.keys(progress)) delete progress[key];
      Object.assign(progress, emptyProgress(), { maps: preset.maps });
      worldDemo = { preview: preset.preview };
      startScreen.show(true);
      setWorldView(preset.view);
    },
    playVoyage: () => startScreen.playVoyage(), // B-395
  }));
}
