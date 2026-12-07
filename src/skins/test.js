// Testsatz (B-300): Platzhalter-Aufsätze zum Prüfen des Baukastens, kein fertiges Design.
// Format: parts[gegnertyp] = [{ svg, anchor, dx, dy, scale }]; svg liegt um den Anker (0,0).
const INK = '#2b1a10';
export default {
  id: 'test',
  name: 'Testsatz',
  parts: {
    grunt: [{
      anchor: 'head', dx: 0, dy: 3, scale: 1,
      svg: `<path d="M-11 0 Q-9 -12 0 -16 Q9 -12 11 0 Z" fill="#d6483a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-16" r="3" fill="#f6edd0" stroke="${INK}" stroke-width="1.5"/>`,
    }],
    runner: [{
      anchor: 'neck', dx: 0, dy: 0, scale: 1,
      svg: `<path d="M-9 -2 Q0 4 9 -2 L9 3 Q0 9 -9 3 Z" fill="#d6483a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><path d="M5 3 L7 11" stroke="#d6483a" stroke-width="4" stroke-linecap="round"/>`,
    }],
    bat: [{
      anchor: 'head', dx: 0, dy: 2, scale: 0.8,
      svg: `<path d="M-11 0 Q-9 -12 0 -16 Q9 -12 11 0 Z" fill="#d6483a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-16" r="3" fill="#f6edd0" stroke="${INK}" stroke-width="1.5"/>`,
    }],
    beetle: [{
      anchor: 'head', dx: 0, dy: 3, scale: 0.9,
      svg: `<path d="M-11 0 Q-9 -12 0 -16 Q9 -12 11 0 Z" fill="#d6483a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="0" cy="-16" r="3" fill="#f6edd0" stroke="${INK}" stroke-width="1.5"/>`,
    }],
    tank: [{
      anchor: 'head', dx: 0, dy: 4, scale: 1,
      svg: `<path d="M-8 0 L-12 -12 M-12 -12 L-18 -14 M-12 -12 L-10 -20 M8 0 L12 -12 M12 -12 L18 -14 M12 -12 L10 -20" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 0 L-12 -12 M-12 -12 L-18 -14 M-12 -12 L-10 -20 M8 0 L12 -12 M12 -12 L18 -14 M12 -12 L10 -20" fill="none" stroke="#c88a4c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
    }],
  },
};
