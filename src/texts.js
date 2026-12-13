// B-329a: Texte des Einstiegs, aus docs/design/export/einstieg/einstieg-texte.json.
export const TUTORIAL_TEXTS = {
  name: 'Alva',
  skip: 'Überspringen',
  next: 'Weiter',
  schritt1a: { ausdruck: 'freundlich', text: 'Willkommen, Feldherr! Tippt auf die leuchtende Stelle.' },
  schritt1b: { ausdruck: 'freundlich', text: 'Sehr gut. Wählt nun den Pfeilturm.' },
  schritt2: { ausdruck: 'besorgt', text: 'Goblins voraus! Ruft sie herbei, wir sind bereit.' },
  schritt3a: { ausdruck: 'freundlich', text: 'Wohl gehalten! Tippt auf Euren Turm.' },
  schritt3b: { ausdruck: 'freundlich', text: 'Baut ihn aus. So schießt er härter.' },
  fertig: { ausdruck: 'jubelnd', text: 'Prächtig, Feldherr! Ab hier befehligt Ihr allein. Haltet das Lindentor!' },
  beispielLang: { ausdruck: 'besorgt', text: 'Feldherr, seht Euch vor: Schildträger rücken an. Ihre Schilde schlucken einen Teil jedes Treffers. Baut Eure Türme aus, ehe sie das Tor erreichen, sonst wird es eng für unser liebes Lindenbach.' },
};

// B-329b: Alvas Erklärung je neuem Gegnertyp (abgenommen 13.12.)
export const ENEMY_TEXTS = {
  runner: 'Seht, Flitzer! Sie sind schnell wie der Wind, doch der Frostturm bremst sie.',
  tank: 'Ein Panzer-Troll! Er hält viel aus, aber der Scharfschütze trifft ihn besonders hart.',
  boss: 'Der Oger-König selbst! Lasst Ihr ihn durch, kostet er sechs Leben. Baut Eure Türme aus und zielt mit dem Scharfschützen auf ihn.',
  healer: 'Ein Schamane heilt seine Gefährten. Die Giftpfeile des Pfeilturms verhindern das.',
  shielded: 'Schildträger rücken an. Der Blitzturm bricht ihre Schilde, der Scharfschütze schießt hindurch.',
  mage: 'Magier legen Zauberschilde um ihre Nachbarn. Ein Blitz löscht sie.',
  necro: 'Die Nekromantin ruft Skelette, und verwundet wird sie nur wilder. Haltet Kanone oder Blitzturm gegen ihr Gefolge bereit.',
  skeleton: 'Skelette! Einzeln schwach, in Scharen lästig. Kanone und Blitz räumen mit ihnen auf.',
  ember: 'Glutlinge! Frost kann sie nicht bremsen, verlasst Euch auf andere Türme.',
  wisp: 'Irrlichter weichen Kanone und Frost meist aus. Pfeile und Blitze treffen sie.',
  bat: 'Sie fliegen! Kanone und Frostturm reichen nicht hinauf, Pfeilturm, Blitzturm und Scharfschütze schon.',
  beetle: 'Panzerkäfer! Ihre Schale schluckt die ersten fünf Treffer. Ein Blitz knackt sie sofort.',
  wail: 'Der Klagegeist lähmt mit seinem Jammern nahe Türme. Stellt nicht alle dicht beisammen.',
  digger: 'Ein Totengräber! Erreicht er einen Grabhügel, holt er Skelette hervor. Trefft ihn, ehe er fertig ist.',
};
