// Mockup: baut Karte, Chip und Kurzmeldung mit den echten Zeichenfunktionen
async (o) => {
  const { dailyBadgeSvg, sealSvg } = await import('/src/badge-art.js');
  const chip = document.querySelector('.world-daily');
  const el = document.querySelector('#daily-card');
  const narrow = matchMedia('(max-height: 519.98px)').matches;
  const goals = [['Gewinne eine Karte', 1], ['Erreiche Welle 5', 5], ['Erreiche Welle 10', 10]];
  const done = o.sealed ? 3 : o.done;
  chip.classList.toggle('todo', !!o.claim);
  chip.style.gap = '6px';
  chip.innerHTML = `${dailyBadgeSvg(24, 1, o.streak >= 3 ? 'reached' : 'next', 'Serie')}<b class="dc-chip-n">${o.streak}</b><span class="dc-chip-u">Tage</span><i class="k-sep"></i>${sealSvg(22, o.sealed)}<span style="font-size:14px">${o.sealed ? '✔' : done + '/3'}</span>`;
  if (o.toast) { el.hidden = true; const t = document.createElement('p'); t.className = 'k-toast'; t.textContent = o.toast; document.querySelector('#start-screen').appendChild(t); return; }
  if (o.closed) { el.hidden = true; return; }
  el.className = 'k'; el.hidden = false;
  const stateOf = (m) => o.badges.includes(m) ? 'reached' : m === o.next ? 'next' : 'locked';
  const names = ['Funke', 'Flamme', 'Leuchtfeuer', 'Mondlicht'];
  const idx = Math.max(0, [3, 7, 14, 30].indexOf(o.next));
  const quests = o.sealed ? '' : `<ul class="dc-quests">${goals.map(([t, g], i) => `<li class="${i < done ? 'done' : ''}"><span class="chk">${i < done ? '✔' : ''}</span><span class="dc-qtext">${t}</span>${i >= done && g > 1 ? `<span class="dc-qprog">${i === done ? o.cur || 0 : 0}/${g}</span>` : ''}</li>`).join('')}</ul>`;
  el.innerHTML = `<div class="k-head"><h2 class="dc-title">Heute</h2></div><button type="button" class="dc-close" aria-label="Schließen">✕</button>
    <div class="k-siegel">${sealSvg(30, o.sealed)}<div>${o.sealed ? 'Tagessiegel erhalten!' : 'Schaffe 3 Ziele = 1 Tagessiegel'}<small>${o.sealed ? 'Morgen neue Ziele' : done + ' von 3 geschafft'} · Gesammelt: ${o.seals}</small></div></div>
    ${quests}
    <div class="k-serie">${dailyBadgeSvg(40, idx + 1, stateOf(o.next), names[idx])}<div class="k-st"><b>${o.claim ? 'Serie' : 'Tagesserie'}: ${o.streak} Tage</b>${o.fresh ? `<span class="k-new">Neues Abzeichen: ${o.fresh}!</span>` : o.claim ? 'Zählt nur die Serie, nicht das Siegel.' : `Heute gezählt. Noch ${o.next - o.streak} bis ${names[idx]}.`}</div>${o.claim ? '<button type="button" class="wbtn wbtn-gold dc-claim">Tag zählen</button>' : ''}</div>
    <div class="dc-badges">${[3, 7, 14, 30].map((m, i) => `<div class="dc-pill ${stateOf(m)}">${dailyBadgeSvg(28, i + 1, stateOf(m), names[i])}<span class="dc-days">${m} Tage</span></div>`).join('')}</div>`;
}
