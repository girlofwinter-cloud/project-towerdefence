// Karte „Heute“ auf der Startseite (B-363/B-364): Tagesserie, Abholen, Tagesquests, Siegel.
// B-366b: Abzeichen (Laterne mit wachsendem Licht) statt Zahlen, Quest-Haken, Tagessiegel.
// Zeigt nur Anerkennung, keinen Spielvorteil. Logik in daily.js, hier nur DOM.
import { MILESTONES, DAILY_CARD, DAILY_BADGE_NAMES } from './config.js';
import { dailyBadgeSvg, sealSvg } from './badge-art.js';
import { emptyDaily, canClaim, claimDaily, questProgress, dailyStatus } from './daily.js';

// root = #start-screen; opts: getProgress, save(), today() -> "YYYY-MM-DD".
// Rückgabe: { show() } – öffnet die Karte höchstens einmal pro Sitzung.
export function mountDailyCard(root, opts) {
  const el = document.createElement('div');
  el.id = 'daily-card';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Tagesbelohnung');
  el.hidden = true;
  root.appendChild(el);
  let shown = false;
  // Dauerhafte Anzeige auf der Startseite (kein Knopf): Siegel gefüllt = heute erhalten, sonst Stand der Ziele
  const chip = document.createElement('button'); // Antippen öffnet die Karte (Serie, Abzeichen, Ziele)
  chip.type = 'button';
  chip.className = 'world-daily plq';
  chip.addEventListener('click', () => this_.open());
  const slot = root.querySelector?.('.wb-go'); // untere Leiste, vor den Sternen
  if (slot) slot.insertBefore(chip, slot.firstChild);
  // Motivation: offen = "abholen" (Serie in Gefahr), abgeholt = Serie und Ziele, Siegel = Haken
  function refreshChip() {
    const daily = (opts.getProgress().daily ??= emptyDaily());
    const st = dailyStatus(daily, opts.today());
    const days = (n) => `${n} ${n === 1 ? 'Tag' : 'Tage'}`;
    // Stand (Siegel, Ziele) steckt im Siegel-Bild und im Tooltip, kein Text
    const days_ = st.streak ? `<b class="dc-chip-n">${st.streak}</b><span class="dc-chip-u"> ${st.streak === 1 ? 'Tag' : 'Tage'}</span>` : '<span class="dc-chip-u">Abholen</span>';
    let label;
    if (st.claimable) {
      label = st.streak ? `Serie ${days(st.streak)}. Heute abholen, sonst reißt sie` : 'Tagesbelohnung heute abholen';
    } else if (st.sealed) {
      label = `Serie ${days(st.streak)}. Tagessiegel heute erhalten, morgen wiederkommen`;
    } else {
      label = `Serie ${days(st.streak)}. Tagesziele ${st.done}/${st.total}, Tagessiegel nur, wenn alle geschafft sind`;
    }
    chip.classList.toggle('todo', st.claimable);
    chip.setAttribute('aria-label', label);
    chip.title = label;
    chip.innerHTML = `${sealSvg(26, st.sealed)}<span class="dc-chip-d">${days_}</span>`;
  }
  refreshChip();

  // fresh = Stufe (1-4) des Abzeichens, das gerade abgeholt wurde (Banner)
  function render(fresh = 0) {
    const progress = opts.getProgress();
    const daily = (progress.daily ??= emptyDaily());
    const today = opts.today();
    const claimable = canClaim(daily, today);
    const next = MILESTONES.find((m) => m > daily.streak);
    const quests = questProgress(daily, today);
    const sealed = daily.quest?.date === today && daily.quest.sealed === true;
    const narrow = typeof matchMedia === 'function' && matchMedia(`(max-width: ${DAILY_CARD.narrowMax}px)`).matches;
    const k = narrow ? 1 : 0;
    const nextIdx = next ? MILESTONES.indexOf(next) : -1;
    const stateOf = (m) => (daily.badges.includes(m) ? 'reached' : m === next ? 'next' : 'locked');
    const stateText = { reached: 'erreicht', next: 'nächstes Abzeichen', locked: 'gesperrt' };
    const badge = (i, size) => dailyBadgeSvg(size, i + 1, stateOf(MILESTONES[i]), `${DAILY_BADGE_NAMES[i]}, ${stateText[stateOf(MILESTONES[i])]}`);
    const heroIdx = nextIdx >= 0 ? nextIdx : MILESTONES.length - 1;
    const left = next ? next - daily.streak : 0;
    const hint = next
      ? `Noch ${left} ${left === 1 ? 'Tag' : 'Tage'} bis zum Abzeichen ${DAILY_BADGE_NAMES[nextIdx]}.`
      : 'Alle Abzeichen gesammelt. Euer Licht brennt.';
    const hero = next ? badge(heroIdx, DAILY_CARD.hero[k])
      : dailyBadgeSvg(DAILY_CARD.hero[k], MILESTONES.length, 'reached', `${DAILY_BADGE_NAMES[heroIdx]}, erreicht`);
    el.innerHTML = `
      <h2 class="dc-title">Heute</h2>
      <p class="dc-seals">${sealSvg(DAILY_CARD.seal[k], daily.seals > 0)}<b>×${daily.seals}</b><span class="sr-only"> Tagessiegel</span></p>
      ${fresh ? `<p class="dc-new" role="status">Neues Abzeichen: ${DAILY_BADGE_NAMES[fresh - 1]}!</p>` : ''}
      <div class="dc-hero"><span class="dc-hero-badge">${hero}</span>
        <div class="dc-hero-text"><span class="dc-label">Tagesserie</span>
          <p class="dc-streak"><b>${daily.streak}</b> <span>${daily.streak === 1 ? 'Tag' : 'Tage'}</span></p>
          <p class="dc-hint">${hint}</p></div></div>
      <div class="dc-badges">${MILESTONES.map((m, i) => `<div class="dc-pill ${stateOf(m)}">${badge(i, DAILY_CARD.pill[k])}<span class="dc-days">${m} Tage</span><span class="dc-bname">${DAILY_BADGE_NAMES[i]}</span></div>`).join('')}</div>
      <div class="dc-qbox"><p class="dc-rule">${sealed ? 'Tagessiegel von heute erhalten.' : `Tagessiegel gibt es nur, wenn du alle ${quests.length} Tagesziele schaffst (${quests.filter((q) => q.done).length}/${quests.length}).`}</p>
      <ul class="dc-quests">${quests.map((q) => `<li class="${q.done ? 'done' : ''}"${q.done ? ' aria-label="erledigt: ' + q.text + '"' : ''}><span class="chk" aria-hidden="true">${q.done ? '✔' : ''}</span><span class="dc-qtext">${q.text}</span>${!q.done && q.goal > 1 ? `<span class="dc-qprog">${q.count}/${q.goal}</span>` : ''}</li>`).join('')}</ul></div>
      <div class="dc-actions">
        ${claimable ? '<button type="button" class="wbtn wbtn-gold dc-claim">Abholen</button>' : '<span class="dc-done">Heute abgeholt</span>'}
        <button type="button" class="wbtn dc-close">Schließen</button>
      </div>`;
    el.querySelector('.dc-claim')?.addEventListener('click', () => {
      const before = daily.badges.length;
      const ok = claimDaily(daily, today).ok;
      if (ok) { opts.save(); refreshChip(); }
      render(ok && daily.badges.length > before ? MILESTONES.indexOf(daily.badges[daily.badges.length - 1]) + 1 : 0);
    });
    el.querySelector('.dc-close').addEventListener('click', () => { el.hidden = true; });
  }

  // Klick/Tipp außerhalb der Karte schließt sie (der Chip öffnet sie selbst, also ausnehmen)
  root.addEventListener?.('pointerdown', (e) => {
    if (!el.hidden && !el.contains(e.target) && !chip.contains(e.target)) el.hidden = true;
  });

  const this_ = {
    refreshChip,
    // Vom Chip: immer öffnen, auch mehrfach pro Sitzung
    open() { shown = true; render(); el.hidden = false; },
    show() {
      if (shown) return;
      shown = true;
      render();
      el.hidden = false;
    },
    // Automatisch nur öffnen, wenn heute noch etwas abzuholen ist (sonst nervt die Karte bei jeder Rückkehr)
    showIfClaimable() {
      refreshChip();
      const daily = (opts.getProgress().daily ??= emptyDaily());
      if (canClaim(daily, opts.today())) this.show();
    },
  };
  return this_;
}
