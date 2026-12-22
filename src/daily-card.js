// Karte „Heute“ auf der Startseite (B-363/B-364): Tagesserie, Tagesquests, Siegel.
// Die Serie zählt von selbst beim ersten Anzeigen der Startseite am Tag (arrive), die Karte öffnet nur über den Chip.
// Zeigt nur Anerkennung, keinen Spielvorteil. Logik in daily.js, hier nur DOM.
import { MILESTONES, DAILY_CARD, DAILY_BADGE_NAMES } from './config.js';
import { dailyBadgeSvg, sealSvg } from './badge-art.js';
import { emptyDaily, canClaim, claimDaily, questProgress, dailyStatus } from './daily.js';

// root = #start-screen; opts: getProgress, reload() (frischer Stand aus dem Speicher), save() (nur daily), today() -> "YYYY-MM-DD", mayCount() (z. B. erst nach dem Tutorial).
// Rückgabe: { arrive(), open(), refreshChip() }. arrive() nur aufrufen, wenn die Startseite wirklich sichtbar ist.
export function mountDailyCard(root, opts) {
  const el = document.createElement('div');
  el.id = 'daily-card';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', 'Tagesbelohnung');
  el.hidden = true;
  root.appendChild(el);
  let fresh = null; // { date, tier }: heute neu verdientes Abzeichen
  let toastTimer = 0;
  // Dauerhafte Anzeige auf der Startseite (kein Knopf): Serie und Siegelstand getrennt
  const chip = document.createElement('button'); // Antippen öffnet die Karte (Serie, Abzeichen, Ziele)
  chip.type = 'button';
  chip.className = 'world-daily plq';
  chip.addEventListener('click', () => this_.open());
  const slot = root.querySelector?.('.wb-go'); // untere Leiste, vor den Sternen
  if (slot) slot.insertBefore(chip, slot.firstChild);
  // Kurzmeldung: liegt dauerhaft im Baum (leer = nur visuell versteckt), damit Vorleser den neuen Text ansagen
  const toast = document.createElement('p');
  toast.className = 'dc-toast';
  toast.setAttribute('role', 'status');
  root.appendChild(toast);
  const state = () => (opts.getProgress().daily ??= emptyDaily());
  const days = (n) => `${n} ${n === 1 ? 'Tag' : 'Tage'}`;

  function refreshChip() {
    const daily = state();
    const st = dailyStatus(daily, opts.today());
    const label = `Serie ${days(st.streak)}. ${st.sealed ? 'Tagessiegel heute erhalten' : `Tagesziele ${st.done}/${st.total}`}`;
    chip.setAttribute('aria-label', label);
    chip.title = label;
    // Abzeichen: das höchste verdiente, sonst das erste als nächstes Ziel
    const tier = daily.badges.length;
    chip.innerHTML = `${dailyBadgeSvg(DAILY_CARD.chipBadge, tier || 1, tier ? 'reached' : 'next')}<span class="dc-chip-d"><b class="dc-chip-n">${st.streak}</b><span class="dc-chip-u"> ${st.streak === 1 ? 'Tag' : 'Tage'}</span></span><i class="dc-chip-sep" aria-hidden="true"></i>${sealSvg(DAILY_CARD.chipSeal, st.sealed)}<span class="dc-chip-z">${st.sealed ? '✔' : `${st.done}/${st.total}`}</span>`;
  }
  refreshChip();

  function hideToast() {
    clearTimeout(toastTimer);
    toast.textContent = '';
  }
  function showToast(text) {
    hideToast();
    toast.textContent = text;
    toastTimer = setTimeout(hideToast, DAILY_CARD.toastMs);
  }

  // Zählt den heutigen Tag, falls erlaubt und noch offen. Rückgabe: Text der Kurzmeldung oder null.
  function count() {
    if (opts.mayCount?.() === false) return null;
    opts.reload?.(); // ein anderer Tab kann heute schon gezählt haben
    const daily = state();
    const today = opts.today();
    if (!canClaim(daily, today)) return null;
    const res = claimDaily(daily, today);
    if (!res.ok) return null;
    opts.save();
    const badge = res.milestones.at(-1);
    const tier = badge ? MILESTONES.indexOf(badge) + 1 : 0;
    fresh = tier ? { date: today, tier } : null;
    return `Tag ${res.streak} gezählt${tier ? ` · Abzeichen ${DAILY_BADGE_NAMES[tier - 1]}!` : ''}`;
  }

  function render() {
    const daily = state();
    const today = opts.today();
    const st = dailyStatus(daily, today);
    const next = MILESTONES.find((m) => m > st.streak);
    const quests = questProgress(daily, today);
    const stateOf = (m) => (daily.badges.includes(m) ? 'reached' : m === next ? 'next' : 'locked');
    const stateText = { reached: 'erreicht', next: 'nächstes Abzeichen', locked: 'gesperrt' };
    const badge = (i, size) => dailyBadgeSvg(size, i + 1, stateOf(MILESTONES[i]), `${DAILY_BADGE_NAMES[i]}, ${stateText[stateOf(MILESTONES[i])]}`);
    const heroIdx = next ? MILESTONES.indexOf(next) : MILESTONES.length - 1;
    const hint = fresh?.date === today ? `<span class="dc-new" role="status">Neues Abzeichen: ${DAILY_BADGE_NAMES[fresh.tier - 1]}!</span>`
      : next ? `${canClaim(daily, today) ? '' : 'Heute gezählt. '}Noch ${next - st.streak} bis ${DAILY_BADGE_NAMES[heroIdx]}.`
        : 'Alle Abzeichen gesammelt. Euer Licht brennt.';
    const siegel = st.sealed
      ? `Tagessiegel erhalten!<small>Morgen neue Ziele · Gesammelt: ${daily.seals}</small>`
      : `Schaffe ${st.total} Ziele = 1 Tagessiegel<small>${st.done} von ${st.total} geschafft · Gesammelt: ${daily.seals}</small>`;
    const list = st.sealed ? '' : `<ul class="dc-quests">${quests.map((q) => `<li class="${q.done ? 'done' : ''}"${q.done ? ' aria-label="erledigt: ' + q.text + '"' : ''}><span class="chk" aria-hidden="true">${q.done ? '✔' : ''}</span><span class="dc-qtext">${q.text}</span>${!q.done && q.goal > 1 ? `<span class="dc-qprog">${q.count}/${q.goal}</span>` : ''}</li>`).join('')}</ul>`;
    el.innerHTML = `
      <h2 class="dc-title">Heute</h2>
      <button type="button" class="dc-close" aria-label="Schließen">✕</button>
      <div class="dc-siegel">${sealSvg(DAILY_CARD.seal, st.sealed)}<div>${siegel}</div></div>
      ${list}
      <div class="dc-serie">${badge(heroIdx, DAILY_CARD.hero)}<div class="dc-st"><b>Tagesserie: ${days(st.streak)}</b>${hint}</div></div>
      <div class="dc-badges">${MILESTONES.map((m, i) => `<div class="dc-pill ${stateOf(m)}">${badge(i, DAILY_CARD.pill)}<span class="dc-days">${m} Tage</span></div>`).join('')}</div>`;
    el.querySelector('.dc-close').addEventListener('click', () => { el.hidden = true; });
  }

  // Klick/Tipp außerhalb der Karte schließt sie (der Chip öffnet sie selbst, also ausnehmen)
  root.addEventListener?.('pointerdown', (e) => {
    if (!el.hidden && !el.contains(e.target) && !chip.contains(e.target)) el.hidden = true;
  });

  const this_ = {
    refreshChip,
    // Startseite ist sichtbar: Tag zählen und kurz melden; die Karte öffnet dabei nie
    arrive() {
      const text = count();
      refreshChip();
      if (!el.hidden) render();
      else if (text) showToast(text);
    },
    // Vom Chip: immer öffnen (zählt vorher, falls der Tag bei offenem Tab gewechselt hat)
    open() { count(); hideToast(); refreshChip(); render(); el.hidden = false; },
  };
  return this_;
}
