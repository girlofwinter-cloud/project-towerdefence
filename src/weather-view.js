// Eigene Leinwand fürs Wetter: über Spielfeld und Rand, unter der Bedienung; Klicks gehen hindurch. Nur DOM.
import { drawWeather, weatherFor } from './weather.js';

export function mountWeather(after) {
  const canvas = Object.assign(document.createElement('canvas'), { id: 'weather' });
  canvas.setAttribute('aria-hidden', 'true');
  after.after(canvas);
  const ctx = canvas.getContext('2d');
  let shown = false;
  return (state, { hidden, reduced, compact, t }) => {
    const layers = hidden ? [] : weatherFor(state.mapId, state.mode);
    if (!layers.length && !shown) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    drawWeather(ctx, layers, t, w, h, { reduced, compact });
    shown = layers.length > 0;
  };
}
