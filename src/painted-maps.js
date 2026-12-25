// Registrierung der Kartenmodule (nur Zeichnen). null = noch nicht gebaut.
// Module nicht beim Laden auswerten (Importkreise), deshalb liest artOf erst beim Zeichnen.
import runentore from './painted-runentore.js';
import mondspiegel from './painted-mondspiegel.js';
import dreiTore from './painted-drei-tore.js';
import singendeSteine from './painted-singende-steine.js';
import echo from './painted-echo.js';
import pruefungDerFuenf from './painted-pruefung-der-fuenf.js';
import sechsterStuhl from './painted-sechster-stuhl.js';

export const artOf = (id) => ARTS()[id] ?? null;
function ARTS() {
  return {
    runentore: runentore,
    mondspiegel: mondspiegel,
    'drei-tore': dreiTore,
    'singende-steine': singendeSteine,
    echo: echo,
    'pruefung-der-fuenf': pruefungDerFuenf,
    'sechster-stuhl': sechsterStuhl,
  };
}
