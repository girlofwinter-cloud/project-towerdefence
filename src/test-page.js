// Testseite: Werkzeug-Panel für manuelles Testen (Karte, Welle, Gold, Tempo, Spielende).
// Wird von main.js nur im Testmodus geladen (test.html bzw. index.html?test).
import { previewStory, storyLine, nextStoryPage } from './story-talk.js';
import { mountTutorialView } from './tutorial-view.js';
import { MAPS, DRAFT_MAPS, MAX_WAVES, TEST_TOOLS, enemyCatalog } from './config.js';
import { setEnemySkin } from './skins.js';
import { prepareWave, callEnemy, clearEnemies, applyCheats, resetCooldowns, forceEnd, clampWave, waveGold, WORLD_PRESETS, worldPreset } from './test-tools.js';

// api: { getState, ui, restartOn(mapId), resume(), refresh, showWorld(preset) }
export function mountTestPanel(api) {
  setEnemySkin(new URLSearchParams(location.search).get('skin')); // B-300: ?skin=<id> zeigt einen Skin-Satz (nur Optik)
  const opts = { infiniteGold: false, invincible: false };
  document.body.classList.add('test-mode');
  document.title = "🧪 Test · Alva's Light";

  const panel = document.createElement('section');
  panel.id = 'test-panel';
  panel.innerHTML = `
    <div class="tp-row">
      <h3 title="Alle Karten offen · Fortschritt wird nicht gespeichert">🧪 Test</h3>
      <label>Karte <select id="tp-map"></select></label>
      <label>Welle <input id="tp-wave" type="number" min="1" max="${MAX_WAVES}" value="1" /></label>
      <button id="tp-new" title="Neues Spiel auf der Karte, direkt vor der gewählten Welle; ohne unbegrenztes Gold mit dem Gold, das man bis dahin eingenommen hätte">Neues Spiel ab Welle</button>
      <button id="tp-jump" title="Türme bleiben stehen, Gegner werden entfernt">Zu Welle springen</button>
    </div>
    <div class="tp-row">
      <label><input id="tp-gold" type="checkbox" /> Unbegrenztes Gold</label>
      <label><input id="tp-lives" type="checkbox" /> Unverwundbar</label>
      <span class="tp-speeds" id="tp-speeds">Tempo </span>
    </div>
    <div class="tp-row">
      <label>Gegner <select id="tp-enemy"></select></label>
      <button id="tp-call" title="Ruft einen einzelnen Gegner an den Wegstart">Rufen</button>
    </div>
    <div class="tp-row">
      <button id="tp-clear">Gegner entfernen</button>
      <button id="tp-cool">Fähigkeiten laden</button>
      <button id="tp-win">Sieg erzwingen</button>
      <button id="tp-lose">Niederlage erzwingen</button>
    </div>
    <div class="tp-row" id="tp-world">
      <span>Welt</span>
    </div>
    <div class="tp-row" id="tp-voyage"></div>
    <div class="tp-row" id="tp-story"><span>Story</span></div>`;
  // Unter dem Spielfeld statt in der Seitenleiste: dort ist Platz, und der Turm-Shop bleibt ohne Scrollen sichtbar.
  document.querySelector('.board').appendChild(panel);
  // Eingaben im Panel dürfen keine Spiel-Tasten auslösen (z. B. „5“ im Wellenfeld = Turm 5).
  panel.addEventListener('keydown', (ev) => ev.stopPropagation());

  const $ = (id) => panel.querySelector(`#${id}`);
  const mapSel = $('tp-map');
  Object.assign(MAPS, DRAFT_MAPS); // graue Probestrecken nur hier
  for (const [id, def] of Object.entries(MAPS)) mapSel.add(new Option(def.name, id));
  mapSel.value = api.getState().mapId;
  for (const [key, def] of Object.entries(enemyCatalog())) $('tp-enemy').add(new Option(def.name, key));

  for (const s of TEST_TOOLS.speeds) {
    const b = document.createElement('button');
    b.textContent = `×${s}`;
    b.dataset.speed = s;
    b.addEventListener('click', () => { api.ui.speed = s; api.refresh(); markSpeed(); });
    $('tp-speeds').appendChild(b);
  }
  function markSpeed() {
    for (const b of $('tp-speeds').querySelectorAll('button')) b.classList.toggle('active', Number(b.dataset.speed) === api.ui.speed);
  }

  for (const { id, label } of WORLD_PRESETS) {
    const b = document.createElement('button');
    b.textContent = label;
    b.dataset.world = id;
    b.title = 'Setzt den Weltzustand (wird nicht gespeichert) und öffnet die Ansicht';
    b.addEventListener('click', () => api.showWorld(worldPreset(id)));
    $('tp-world').appendChild(b);
  }
  // B-395: Übergang zu Akt III direkt ansehen
  const voyage = Object.assign(document.createElement('button'), { textContent: 'Aufbruch (Akt 3)', title: 'Spielt den Übergang von Akt II zu Akt III ab' });
  voyage.dataset.world = 'aufbruch';
  voyage.addEventListener('click', () => { api.showWorld(worldPreset('entdeckt')); api.playVoyage(); });
  $('tp-voyage').appendChild(voyage);

  // Story-Tafeln der gewählten Karte ansehen (gespeichert wird nichts)
  const storyRoot = document.getElementById('app').appendChild(Object.assign(document.createElement('div'), { id: 'tp-story-layer', hidden: true }));
  const storyView = mountTutorialView(storyRoot, {
    onSkip: () => closeStory(),
    onNext: () => { if (nextStoryPage(talk)) storyView.showLine(storyLine(talk)); else closeStory(); },
    reducedMotion: () => !!api.ui.reducedMotion,
  });
  let talk = null;
  const closeStory = () => { talk = null; storyView.hide(); storyRoot.hidden = true; };
  for (const [moment, label] of [['before', 'vor der Karte'], ['after', 'nach dem Sieg']]) {
    const b = Object.assign(document.createElement('button'), { textContent: label });
    b.addEventListener('click', () => {
      talk = previewStory(mapSel.value, moment);
      if (!talk) { b.textContent = 'keine Tafel'; setTimeout(() => { b.textContent = label; }, 1200); return; }
      storyRoot.hidden = false;
      storyView.showLine(storyLine(talk));
    });
    $('tp-story').appendChild(b);
  }

  const wave = () => { const w = clampWave($('tp-wave').value); $('tp-wave').value = w; return w; };
  const act = (fn) => () => { fn(api.getState()); api.refresh(); };

  $('tp-new').addEventListener('click', () => {
    const w = wave();
    api.restartOn(mapSel.value);
    prepareWave(api.getState(), w);
    // Ohne unbegrenztes Gold: so viel Gold, wie man bis zu dieser Welle eingenommen hätte (zum Bauen wie im echten Spiel)
    if (!opts.infiniteGold) api.getState().gold = waveGold(api.getState(), w);
    api.refresh();
  });
  $('tp-jump').addEventListener('click', act((s) => { prepareWave(s, wave()); api.resume(); }));
  $('tp-call').addEventListener('click', act((s) => { callEnemy(s, $('tp-enemy').value); api.resume(); }));
  $('tp-clear').addEventListener('click', act(clearEnemies));
  $('tp-cool').addEventListener('click', act(resetCooldowns));
  $('tp-win').addEventListener('click', act((s) => forceEnd(s, 'won')));
  $('tp-lose').addEventListener('click', act((s) => forceEnd(s, 'lost')));
  $('tp-gold').addEventListener('change', (ev) => { opts.infiniteGold = ev.target.checked; });
  $('tp-lives').addEventListener('change', (ev) => { opts.invincible = ev.target.checked; });

  // Cheats in jedem Frame anwenden; Tempo-Markierung mitführen (F-Taste ändert es auch).
  function tick() {
    applyCheats(api.getState(), opts);
    markSpeed();
    requestAnimationFrame(tick);
  }
  tick();
  api.refresh();
}
