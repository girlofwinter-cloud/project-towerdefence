// Steinlauscher am Windkreis (Mensch 25.12.: „mehr Bewohner“): Figuren der Runentore, neu verteilt. Nur Daten.
// Koordinaten: Rahmen-px (Feld ab 50,50). Figuren stehen auf Hindernissen oder im Rand, nie auf Weg oder Bauplatz.
const foot = (col, row, dx = 0) => ({ x: 50 + col * 40 + 20 + dx, y: 50 + row * 40 + 36 });
let n = 0;
const who = (fig, pos, more = {}) => ({ fig, ...pos, art: 'atmen', p: 3 + (n % 5) * 0.55, ph: (n++ * 1.7) % 6, amp: 0.04, sx: n % 2 ? 1 : -1, hide: false, ...more });
const lauscht = (fig, col, row, dx) => who(fig, foot(col, row, dx), { hide: true });
const walk = (fig, pts, ph) => ({ fig, x: 0, y: 0, art: 'gehen', pts, v: 8, ph, pendel: true, hide: true });

export const WIND_FOLK = [
  // Lauschende an den Steinblöcken im Feld
  lauscht('lauscht-petrol', 9, 9, -6), lauscht('lauscht-ocker', 10, 9, 8), lauscht('lauscht-moos', 4, 7, 0),
  lauscht('lauscht-koralle', 15, 6, 0), lauscht('steht-petrol', 6, 3, 0), lauscht('steht-ocker', 13, 3, 0),
  who('hirtin', foot(6, 12, -8), { hide: true }), who('schaf', foot(6, 12, 12)), who('traegerin', foot(13, 12, -6), { hide: true }), who('hund', foot(13, 12, 14)),
  // Werkplatz links, Weide und Lager in den Ecken
  who('meissler', foot(0, 9, 6), { hide: true }), who('seilzieher', foot(2, 9, 0), { hide: true }), who('feuer', foot(1, 9, 2), { art: 'flackern', p: 0.7 }),
  who('spinnerin', foot(1, 6, 0), { hide: true }), who('katze', foot(2, 6, 4)),
  who('schaf-frisst', foot(0, 13, 0), { art: 'nicken', amp: 7, p: 4.6 }), who('lamm', foot(1, 13, 0), { art: 'huepfen', amp: 5, p: 2.3 }),
  who('widder', foot(2, 13, 2)), who('hirte', foot(1, 12, 0), { hide: true }),
  who('steht-petrol', foot(18, 2, -8)), who('lauscht-ocker', foot(19, 2, 4)), who('schaf-dunkel', foot(18, 6, 0), { art: 'nicken', amp: 7, p: 4.2 }),
  who('jubelt-koralle', foot(18, 12, -6), { art: 'huepfen', amp: 3, p: 2.8, hide: true }), who('feuer', foot(19, 12, -4), { art: 'flackern', p: 0.8 }),
  who('lamm', foot(17, 9, 4), { art: 'huepfen', amp: 4, p: 2.6 }), who('hirtin', foot(18, 9, 6), { hide: true }),
  // Rand breiter Fenster
  who('steht-ocker', { x: 18, y: 190 }), who('schaf', { x: 4, y: 214 }), who('traegerin', { x: -40, y: 330 }), who('schaf-frisst', { x: 884, y: 250 }, { art: 'nicken', amp: 7, p: 4.4 }),
  who('hirte', { x: 896, y: 270 }), who('lauscht-moos', { x: -90, y: 540 }), who('widder', { x: 960, y: 520 }), who('spinnerin', { x: 910, y: 610 }),
  who('rauch', { x: 24, y: 560 }, { art: 'steigen', p: 6, ph: 0, h: 46, drift: 14, al: 0.7, s: 0.7 }),
  walk('hirte', [[-16, 100], [20, 190], [-12, 290]], 0.2), walk('traegerin', [[884, 360], [870, 440], [900, 520]], 0.6),
  { fig: 'vogel-flug', x: -80, y: 240, art: 'schwarm', p: 23, i: 0, dx: 900, dy: -200, luft: true },
];
