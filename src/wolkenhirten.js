// Wolkenhirten auf den drei Götterberg-Karten: ein gemeinsamer Figurensatz, je Karte eine Akteurliste (src/actors.js).
// Nur Zeichnen. Aufruf mit ctx in Rahmen-px.
import { figureSet } from './figure-sprites.js';
import { createActors } from './actors.js';
import { VOLK_FIGURES, VOLK_LEBEN } from './scenes/wolkenhirten.js';

const set = figureSet(VOLK_FIGURES, { step: 0.5, max: 3 });
export const volkFigures = set.figures;
const BACK = { delay: 1, back: 1.2 }; // Entwurf: 1 s nach Wellenende zurück, 1,2 s einblenden

export function wolkenFolk(id) {
  const folk = createActors(set, VOLK_LEBEN[id], BACK);
  return {
    draw(ctx, t, opts, shown) {
      set.setResolution(ctx);
      folk.draw(ctx, t, opts, shown);
    },
  };
}
