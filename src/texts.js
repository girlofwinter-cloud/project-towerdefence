// B-329a: Texte des Einstiegs, aus docs/design/export/einstieg/einstieg-texte.json.
export const TUTORIAL_TEXTS = {
  name: 'Alva',
  skip: 'Überspringen',
  next: 'Weiter',
  schritt1a: { ausdruck: 'freundlich', text: 'Willkommen, Feldherr! Tippt auf die leuchtende Stelle.' },
  schritt1b: { ausdruck: 'freundlich', text: 'Sehr gut. Wählt nun den Pfeilturm.' },
  schritt2: { ausdruck: 'freundlich', text: 'Goblins voraus! Ruft sie herbei, wir sind bereit.' },
  schritt3a: { ausdruck: 'freundlich', text: 'Wohl gehalten! Tippt auf Euren Turm.' },
  schritt3b: { ausdruck: 'freundlich', text: 'Baut ihn aus. So schießt er härter.' },
  fertig: { ausdruck: 'jubelnd', text: 'Prächtig, Feldherr! Ab hier befehligt Ihr allein. Haltet das Lindentor!' },
  beispielLang: { ausdruck: 'besorgt', text: 'Feldherr, seht Euch vor: Schildträger rücken an. Ihre Schilde schlucken einen Teil jedes Treffers. Baut Eure Türme aus, ehe sie das Tor erreichen, sonst wird es eng für unser liebes Lindenbach.' },
};

// B-329b: Alvas Erklärung je neuem Gegnertyp (abgenommen 13.12.)
export const ENEMY_TEXTS = {
  // Akt III, Sagenwesen der Karawanenrast
  hoplit: 'Hopliten! Ein Gott schickt seine Speerträger, um Euch zu prüfen. Stellt Eure Pfeiltürme an die Biegungen.',
  zentaur: 'Seht, Zentauren! Sie galoppieren geschwind. Bald spüren sie keinen Frost mehr: Setzt auf Blitz und Pfeile.',
  golem: 'Ein Golem! Er hält viel aus, aber der Scharfschütze trifft ihn besonders hart.',
  amazone: 'Amazonen rücken an. Ihr Schild trotzt Kälte und Kanonen, bis der Blitzturm ihn bricht.',
  minotaur: 'Ein Minotaurus! Trefft Ihr ihn, stürmt er doppelt so schnell los. Der Frostturm bremst ihn.',
  zyklop: 'Ein Zyklop! Lasst Ihr ihn durch, kostet er Euch sechs Leben. Zielt mit dem Scharfschützen auf ihn.',
  medusa: 'Medusa! Ihr Blick versteinert bis zu zwei Türme zugleich. Stellt nicht all Eure Stärke an eine Stelle.',
  satyr: 'Satyrn! Die Bocksfüßigen hüpfen voran. Allein sind sie schwach, Eure Pfeiltürme genügen.',
  heilpriesterin: 'Eine Heilpriesterin pflegt ihre Gefährten. Die Giftpfeile des Pfeilturms verhindern das.',
  orakel: 'Orakel-Priester weben Zauberschilde um ihre Nachbarn. Ein Blitz löscht sie.',
  hydra: 'Die Hydra! Ihre Wunden schließen sich von selbst. Vergiftet sie, dann heilt sie nicht.',
  harpy: 'Harpyien! Kanone und Frostturm reichen nicht hinauf, Pfeilturm, Blitzturm und Scharfschütze schon.',
  talos: 'Talos, der Riese aus Erz! Trefft Ihr ihn schwer, platzt seine Ferse: Die Rüstung fällt, doch er eilt los.',
  cerberus: 'Zerberus! Mit jedem Kopf, den er verliert, läuft er schneller. Haltet Frost nahe Eurem Tor bereit.',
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

// B-329: Alvas Satz am Spielende, aus docs/design/export/einstieg/ende-texte.json.
export const END_TEXTS = {
  sieg: {
    makellos: { ausdruck: 'jubelnd', text: 'Nicht einer kam durch! Davon wird man noch lange singen, Feldherr.' },
    normalA: { ausdruck: 'jubelnd', text: 'Der Sieg ist Euer! Gönnt Euch eine Rast, Ihr habt sie verdient.' },
    normalB: { ausdruck: 'jubelnd', text: 'Gut gefochten, Feldherr! Die Kobolde werden es sich zweimal überlegen.' },
    knapp: { ausdruck: 'jubelnd', text: 'Puh, das war knapp! Aber gewonnen ist gewonnen. Jetzt atme ich erst einmal aus.' },
    albtraum: { ausdruck: 'jubelnd', text: 'Selbst der Albtraum weicht vor Euch. Ich gestehe: Kurz hatte ich gezweifelt.' },
  },
  niederlage: {
    frueh: { ausdruck: 'freundlich', text: 'Kein Grund zu verzagen. Stellt die ersten Türme dorthin, wo der Weg oft an ihnen vorbeiführt.' },
    mitte: { ausdruck: 'besorgt', text: 'Sie sind durchgebrochen. Versucht andere Türme, jeder Gegner hat seine Schwäche.' },
    spaet: { ausdruck: 'freundlich', text: 'So nah am Ziel! Noch einmal, Feldherr, diesmal halten wir stand.' },
    boss: { ausdruck: 'besorgt', text: 'Der große Brocken kam durch. Baut früher aus und haltet einen Scharfschützen bereit.' },
    albtraum: { ausdruck: 'besorgt', text: 'Der Albtraum ist zäh. Atmet durch, und dann zahlen wir es ihm heim.' },
  },
};

// B-336: kurze Schwächen für Alvas Feldbuch.
export const ENEMY_BOOK_WEAKNESSES = {
  hoplit: 'Wenig Lebenspunkte',
  zentaur: 'Blitz und Pfeile, bald kältefest',
  golem: 'Präzisionsschüsse',
  amazone: 'Blitz bricht den Schild',
  minotaur: 'Frost bremst den Sturm',
  zyklop: 'Präzisionsschüsse',
  medusa: 'Türme außerhalb ihres Blicks',
  satyr: 'Wenig Lebenspunkte',
  heilpriesterin: 'Gift stoppt die Heilung',
  orakel: 'Blitz löscht Zauberschilde',
  hydra: 'Gift stoppt die Heilung',
  harpy: 'Pfeile und Blitz treffen sie',
  talos: 'Präzisionsschüsse',
  cerberus: 'Frost bremst ihn',
  grunt: 'Wenig Lebenspunkte',
  runner: 'Anfällig für Frost',
  tank: 'Präzisionsschüsse',
  boss: 'Präzisionsschüsse',
  healer: 'Gift stoppt die Heilung',
  shielded: 'Blitz bricht den Schild',
  mage: 'Blitz löscht Zauberschilde',
  necro: 'Gefolge anfällig für Kanonen',
  skeleton: 'Einzeln schwach',
  ember: 'Schnelle Pfeile und Blitze',
  wisp: 'Pfeile und Blitz treffen es',
  bat: 'Pfeile und Blitz treffen sie',
  beetle: 'Blitz knackt den Panzer',
  wail: 'Türme außerhalb seiner Reichweite',
  digger: 'Angreifbar beim Graben',
};

export const ENEMY_BOOK_TIPS = {
  grunt: 'Stellt Euren Pfeilturm an eine Biegung. So hat er die kleinen Kerle lange im Visier.',
  boss: 'Baut Eure Türme aus und zielt mit dem Scharfschützen auf ihn. Lasst ihn bloß nicht durch!',
  necro: 'Haltet Kanone oder Blitzturm bereit. Je schwächer die Nekromantin wird, desto mehr Skelette ruft sie.',
  ember: 'Frost bremst sie kaum. Haltet sie mit Pfeilen und Blitzen auf, Feldherr!',
};
