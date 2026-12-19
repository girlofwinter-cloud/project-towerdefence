// Karte „Heute“ auf der Startseite (B-363/B-364): Tagesserie, Abholen, Tagesquests, Siegel.
// Zeigt nur Anerkennung, keinen Spielvorteil. Logik in daily.js, hier nur DOM.
import { MILESTONES } from './config.js';
import { emptyDaily, canClaim, claimDaily, questProgress } from './daily.js';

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

  function render() {
    const progress = opts.getProgress();
    const daily = (progress.daily ??= emptyDaily());
    const today = opts.today();
    const claimable = canClaim(daily, today);
    const next = MILESTONES.find((m) => m > daily.streak);
    const quests = questProgress(daily, today);
    el.innerHTML = `
      <h2 class="dc-title">Heute</h2>
      <p class="dc-streak">Tagesserie: <b>${daily.streak}</b> ${daily.streak === 1 ? 'Tag' : 'Tage'}${next ? ` · nächstes Abzeichen bei ${next}` : ''}</p>
      <p class="dc-badges">${MILESTONES.map((m) => `<span class="dc-badge${daily.badges.includes(m) ? ' on' : ''}">${m}</span>`).join('')}</p>
      <ul class="dc-quests">${quests.map((q) => `<li class="${q.done ? 'done' : ''}">${q.done ? '✔' : '○'} ${q.text}${q.goal > 1 ? ` (${q.count}/${q.goal})` : ''}</li>`).join('')}</ul>
      <p class="dc-seals">Tagessiegel: <b>${daily.seals}</b></p>
      <div class="dc-actions">
        ${claimable ? '<button type="button" class="wbtn wbtn-gold dc-claim">Abholen</button>' : '<span class="dc-done">Heute abgeholt</span>'}
        <button type="button" class="wbtn dc-close">Schließen</button>
      </div>`;
    el.querySelector('.dc-claim')?.addEventListener('click', () => {
      if (claimDaily(daily, today).ok) opts.save();
      render();
    });
    el.querySelector('.dc-close').addEventListener('click', () => { el.hidden = true; });
  }

  return {
    show() {
      if (shown) return;
      shown = true;
      render();
      el.hidden = false;
    },
  };
}
