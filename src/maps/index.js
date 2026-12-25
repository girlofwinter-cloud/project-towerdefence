// Registrierung der Kartenmodule (Logik, ohne DOM). null = noch nicht gebaut.
// Module importieren nur config.js und path.js; Spiel-Funktionen bekommen sie als letztes Argument `api`.
import { DRAFT_MAPS, MAPS } from '../config.js';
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
// Probestrecken (nur Testseite)
for (const [id, m] of Object.entries(MODULES)) if (m) DRAFT_MAPS[id] = m.map;

// Registrieren, bevor Fortschritt und Kartenauswahl ihre Listen anlegen.
Object.assign(MAPS, DRAFT_MAPS);
