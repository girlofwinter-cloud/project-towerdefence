// Registrierung der Kartenmodule (Logik, ohne DOM). null = noch nicht gebaut.
// Module importieren nur config.js und path.js; Spiel-Funktionen bekommen sie als letztes Argument `api`.
import { MAPS, DRAFT_MAPS } from '../config.js';
import runentore from './runentore.js';
import mondspiegel from './mondspiegel.js';
import dreiTore from './drei-tore.js';
import singendeSteine from './singende-steine.js';
import echo from './echo.js';
import pruefungDerFuenf from './pruefung-der-fuenf.js';
import sechsterStuhl from './sechster-stuhl.js';

export const MODULES = {
  runentore: runentore,
  mondspiegel: mondspiegel,
  'drei-tore': dreiTore,
  'singende-steine': singendeSteine,
  echo: echo,
  'pruefung-der-fuenf': pruefungDerFuenf,
  'sechster-stuhl': sechsterStuhl,
};
export const moduleOf = (id) => (Object.hasOwn(MODULES, id) ? MODULES[id] : null);
// Live-Karten stehen in MAPS (Mensch 25.12.), die übrigen sind Probestrecken (nur Testseite)
export const LIVE_MODULES = ['runentore', 'mondspiegel', 'drei-tore', 'pruefung-der-fuenf', 'sechster-stuhl'];
for (const [id, m] of Object.entries(MODULES)) if (m) (LIVE_MODULES.includes(id) ? MAPS : DRAFT_MAPS)[id] = m.map;
