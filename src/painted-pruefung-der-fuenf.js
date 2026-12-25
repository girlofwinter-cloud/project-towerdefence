// Die Prüfung der Fünf (Akt III; Bauvorlage docs/design/export/pruefung-der-fuenf/r4/): Götter in drei Zuständen, ihr
// Wetter, Freund-Zeichen, Siegel am Tempel und die Hilfen über der gemalten Szene. Nur Zeichnen, der Spielstand wird
// nur gelesen. Koordinaten: Rahmen-px; ctx steht beim Aufruf im Feld (0,0 = Feldecke).
import { FRAME_MARGIN } from './config.js';
import { figureSet, shownIn, lerp, wrap, swing01, TWO_PI } from './figure-sprites.js';
import { GODS, HELP_SECONDS, ZONE_FLAT, godState, helpReady, testingGod } from './maps/pruefung-der-fuenf.js';
import { wolkenFolk } from './wolkenhirten.js';
import { FUENF_SCENE, FUENF_FIGURES, FUENF_POSITIONS as POS } from './scenes/pruefung-der-fuenf-scene.js';

const folk = wolkenFolk('pruefung-der-fuenf');
const set = figureSet(FUENF_FIGURES, { step: 0.5, max: 3 });
export const fuenfFigures = set.figures;

// Zeiten (s), Strecken (Rahmen-px), Winkel (Grad) aus pruefung-der-fuenf-motion.json
const M = {
  ziehen: [24, 46], kreisen: [14, 40, 14], treiben: [5, 70, 18, 200], steigen: [2.6, -46], fallen: [4.5, -12, 52],
  funkeln: [2.4, 0.4, 1.15], flackern: [0.7, 0.92, 1.12], stuerzen: [1.3, 62], wiegen: [7, 6], wehen: [1.4, 0.84],
  nebeln: [9, 26, 0.4], wehen2: [3.2, 40], flimmern: [1.6, -16], atmen: [3.4, 0.55], blitzen: [3.2, 0.14],
  schieben: [1.1, -48], schlag: [1.4, -55, 25], ring: [1.4, 0.3, 2.4], spriessen: [1.8, 0.1, 1.15], aufscheinen: [1.8], zucken: [0.9, 0.55],
};
const MOVING = new Set(['steigen', 'fallen', 'treiben', 'stuerzen', 'wehen2', 'schieben']); // bei reduced motion aus
const ZONE_LINE = { color: '#2b1a10', width: 1.4, dash: [4, 9], alpha: 0.4 };
const READY_STAR = { above: 150, scale: 1.8 }; // Funkelstern über dem Freund: Hilfe kann gerufen werden

// Lage eines Teils zur Zeit t (s): { x, y, o } oder null (gerade unsichtbar)
export function motionOf(part, t, reduced = false) {
  const { anim, x, y, sc: s = 1, delay = 0 } = part;
  const p = M[anim];
  if (reduced) return MOVING.has(anim) ? null : { x, y, o: { s } };
  const u = wrap((t + delay) / p[0], 1), k = swing01(t + delay, p[0]);
  const fade = Math.min(1, 4 * u, 4 * (1 - u)); // weich ein- und ausblenden
  switch (anim) {
    case 'ziehen': case 'wiegen': return { x: x + p[1] * (k - 0.5), y, o: { s } };
    case 'kreisen': return { x: x + p[1] * Math.cos(TWO_PI * u), y: y + p[2] * Math.sin(TWO_PI * u), o: { s } };
    case 'treiben': return { x: x + p[1] * u, y: y + p[2] * u, o: { s, rot: (p[3] * u * Math.PI) / 180, alpha: fade } };
    case 'steigen': case 'stuerzen': case 'flimmern': return { x, y: y + p[1] * u, o: { s, alpha: fade } };
    case 'fallen': return { x: x + p[1] * u, y: y + p[2] * u, o: { s, alpha: fade } };
    case 'wehen2': case 'schieben': return { x: x + p[1] * u, y, o: { s, alpha: fade } };
    case 'funkeln': return { x, y, o: { s: s * lerp(p[1], p[2], k) } };
    case 'flackern': return { x, y, o: { sx: s, sy: s * lerp(p[1], p[2], k) } };
    case 'wehen': return { x, y, o: { sx: s * lerp(1, p[1], k), sy: s } };
    case 'nebeln': return { x: x + p[1] * (k - 0.5), y, o: { s, alpha: lerp(p[2], 1, k) } };
    case 'atmen': return { x, y, o: { s, alpha: lerp(p[1], 1, k) } };
    case 'blitzen': case 'zucken': return u < p[1] ? { x, y, o: { s } } : null;
    case 'schlag': return { x, y, o: { s, rot: (lerp(p[1], p[2], u * u) * Math.PI) / 180 } };
    case 'ring': return { x, y, o: { s: s * lerp(p[1], p[2], u), alpha: 1 - u } };
    case 'spriessen': return { x, y, o: { s: s * lerp(p[1], p[2], Math.min(1, 2 * u)), alpha: fade } };
    default: return { x, y, o: { s, alpha: Math.sin(Math.PI * u) } }; // aufscheinen
  }
}

function paint(ctx, side, draw) {
  set.setResolution(ctx);
  const shown = shownIn(side);
  const fig = (name, x, y, o = {}) => set.draw(ctx, name, x, y, o, shown);
  ctx.save();
  ctx.translate(-FRAME_MARGIN, -FRAME_MARGIN);
  draw(fig, shown);
  ctx.restore();
}

const play = (fig, list, t, reduced, compact = false) => list.forEach((part, i) => {
  if (compact && i % 2) return;
  const at = motionOf(part, t, reduced);
  if (at) fig(`fx-${part.fig}`, at.x, at.y, at.o);
});

// Götter von hinten nach vorn
const ORDER = GODS.map((g, i) => i).sort((a, b) => POS.goetter[GODS[a].id][1] - POS.goetter[GODS[b].id][1]);

// Unter Türmen und Gegnern: Siegel am Tempel, Freundring, Götterfiguren
function figures(fig, moods, ready, t, reduced) {
  GODS.forEach((g, i) => { if (moods[i] === 'freund') fig(`fortschritt-${g.id}`, 0, 0); });
  for (const i of ORDER) {
    const id = GODS[i].id, [x, y, s] = POS.goetter[id];
    if (moods[i] === 'freund') {
      const ring = POS.freund[id][0];
      fig(`fx-${ring.fig}`, ring.x, ring.y, ready ? motionOf(ring, t, reduced).o : { s: ring.sc, alpha: M.atmen[1] });
    }
    fig(`${id}-${moods[i]}`, x, y, { s });
  }
}

const moodsOf = (state) => GODS.map((_, i) => godState(state, i));

export function drawFuenfBelow(ctx, state, view) {
  paint(ctx, false, (fig, shown) => {
    figures(fig, moodsOf(state), helpReady(state), view.t, view.reduced);
    folk.draw(ctx, view.t, { ...view, air: false, busy: state.waveActive }, shown);
  });
}

// Über Türmen und Gegnern: Stimmung, Störung, Freund-Funken, Hilfe und die Zeichen an gelähmten Türmen
export function drawFuenfAbove(ctx, state, view) {
  const { t, reduced, compact } = view;
  const moods = moodsOf(state);
  paint(ctx, false, (fig, shown) => {
    folk.draw(ctx, t, { ...view, air: true, busy: state.waveActive }, shown);
    play(fig, POS.stimmung, t, reduced, compact);
    GODS.forEach((g, i) => {
      if (moods[i] === 'prueft') {
        const [x, y, r] = g.zone;
        ctx.save();
        ctx.strokeStyle = ZONE_LINE.color;
        ctx.lineWidth = ZONE_LINE.width;
        ctx.globalAlpha *= ZONE_LINE.alpha;
        ctx.setLineDash(ZONE_LINE.dash);
        ctx.beginPath();
        ctx.ellipse(x, y, r, Math.round(r * ZONE_FLAT), 0, 0, TWO_PI);
        ctx.stroke();
        ctx.restore();
        play(fig, POS.stoerung[g.id], t, reduced, compact);
      }
      if (moods[i] !== 'freund') return;
      play(fig, POS.freund[g.id].slice(1), t, reduced, compact);
      const [x, y, s] = POS.goetter[g.id];
      if (helpReady(state)) play(fig, [{ fig: 'glanz', x, y: y - READY_STAR.above * s, sc: READY_STAR.scale, anim: 'funkeln' }], t, reduced);
    });
    const help = state.ext.help;
    if (help && state.time < help.at + HELP_SECONDS) {
      // Hilfen laufen in Spielzeit; bei reduced motion stehen sie still
      for (const part of POS.hilfe[GODS[help.god].id]) {
        const at = motionOf(part, state.time - help.at, reduced) ?? (reduced ? { x: part.x, y: part.y, o: { s: part.sc } } : null);
        if (at) fig(`fx-${part.fig}`, at.x, at.y, at.o);
      }
    }
    for (const tower of state.towers) {
      if (tower.frosted && tower.stunned > 0) fig('fx-flocke', tower.x + FRAME_MARGIN, tower.y + FRAME_MARGIN - 12, { s: 2 });
    }
    const strike = state.ext.strike;
    if (strike && state.time - strike.at < 0.5) fig('fx-blitz', strike.x + FRAME_MARGIN, strike.y + FRAME_MARGIN - 30);
  });
}

// Seitenzonen breiter Fenster: Wolken, Adler, Wasserfälle und was vom Wetter der Prüfung hinausragt
export function drawFuenfSide(ctx, state, view) {
  const god = testingGod(state);
  paint(ctx, true, (fig, shown) => {
    for (const air of [false, true]) folk.draw(ctx, view.t, { ...view, air, busy: state.waveActive }, shown);
    play(fig, POS.stimmung, view.t, view.reduced, view.compact);
    if (god) play(fig, POS.stoerung[god.id], view.t, view.reduced, view.compact);
  });
}

// Vorschaubild: Anemor ist Freund, Pyrrheus prüft, die anderen warten
export function drawFuenfStill(ctx) {
  const moods = ['freund', 'prueft', 'stein', 'stein', 'stein'];
  paint(ctx, false, (fig, shown) => {
    figures(fig, moods, false, 0, true);
    for (const air of [false, true]) folk.draw(ctx, 0, { air, reduced: true }, shown);
    play(fig, POS.stimmung, 0, true);
  });
}

export default { scene: FUENF_SCENE, still: drawFuenfStill, below: drawFuenfBelow, above: drawFuenfAbove, side: drawFuenfSide };
