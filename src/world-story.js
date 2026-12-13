// Story-Texte der Weltkarte (B-311a, Mensch-Freigabe 12.12.2026). Nur Daten, keine Logik.
// Rote Linie Akt 1: Die Horde der Roten Krähen stiehlt am Glutfels das Glutsiegel und trägt es bis zu den
// Pirateninseln; dort zerbricht die Nekromantin das Siegel, der Fluch erwacht (Wende zu Akt 2).
// Schlüssel = Karten-IDs aus MAPS. before: vor dem ersten Start, after: nach dem ersten Sieg; je Tafel höchstens 3 Sätze.
// Specials (Weihnachtsdorf, Grand-Prix-Insel) liegen abseits der Route und haben eine eigene, abgeschlossene Geschichte.
// voices: wer eine Tafel spricht, wenn nicht Alva (mood = Ausdruck des Sprechers); Sprecher siehe SPEAKERS.
// Neue Orte bekommen hier einen eigenen Eintrag (Nebenweg oder Special), Akt 1 und die Wende bleiben unverändert.

export const WORLD_ACT1_TITLE = 'AKT I · DIE HORDE FÄLLT EIN';
export const WORLD_ACT2_TITLE = 'AKT II · DER FLUCH ERWACHT';

// Sprecher der Story-Tafeln. Ohne figures gäbe es nur Namensschild und Text.
const figures = (path, moods) => Object.fromEntries(moods.map((mood) => [mood, `assets/${path}-${mood}.svg`]));
export const SPEAKERS = {
  alva: { name: 'Alva', figures: figures('alva/alva', ['freundlich', 'besorgt', 'jubelnd']) },
  oger: { name: 'Oger-König', figures: figures('sprecher/oger', ['gemuetlich', 'boese']) },
  nekromantin: { name: 'Nekromantin', figures: figures('sprecher/nekromantin', ['hoeflich', 'bedrohlich']) },
  karawane: { name: 'Karawanenführerin', figures: figures('sprecher/karawanenfuehrerin', ['froh']) },
  glimmer: { name: 'Glimmer', figures: figures('sprecher/glimmer', ['schlaefrig']) },
  bauer: { name: 'Bauer', figures: figures('sprecher/bauer', ['froh']) },
  zwergenmeister: { name: 'Zwergenmeister', figures: figures('sprecher/zwergenmeister', ['herzlich']) },
};

export const WORLD_STORY = {
  meadow: {
    before: 'Frühling in Lindenbach, und am Lindentor wartet die erste Karawane des Jahres. Hörst du die Trommeln im Nebelmoor? Kobolde kommen, also halte das Tor, bis die Wagen rollen!',
    after: 'Die Wagen rollen, dank dir! Aber die Kerle trugen eine rote Krähe auf schwarzem Tuch, die habe ich noch nie gesehen. Ihre Spur führt hinauf ins Eis.',
    voices: { after: { speaker: 'karawane' } },
  },
  ice: {
    before: 'Hallo, kleines Tor! König hat gehört, hier gibt Fisch. König holt nur bisschen, vielleicht alles.',
    after: 'Frostmark ist gerettet, und die Fischer teilen ihren Fang mit dir! Ein gefangener Kobold hat geplaudert: Die Horde zieht zum Glutfels. Dort schläft der alte Drache Glimmer auf seinem Gold.',
    voices: { before: { speaker: 'oger', mood: 'gemuetlich' } },
  },
  volcano: {
    before: 'Mmh … wer trappelt da über meinen Ascheweg? Plünderer, und ich bin doch so müde. Halte sie von meinem Gold fern, ja?',
    after: 'Mmh … mein Gold ist noch da. Aber wo ist der Stein, der darunter lag? Wer das Glutsiegel in den dunklen Wald trägt, weckt, was besser schläft.',
    voices: { before: { speaker: 'glimmer' }, after: { speaker: 'glimmer' } },
  },
  graveyard: {
    before: 'Ein Gast, wie schön. Meine Freunde stehen gerade erst auf, sei also leise. Oder bleib für immer bei ihnen.',
    after: 'Die Sonne geht auf, und die Skelette zerfallen zu Staub. Du hast die ganze Nacht durchgehalten! Die Horde zieht nach Süden, wo gerade Erntefest gefeiert wird.',
    voices: { before: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  fork: {
    before: 'Kürbisse, Laternen, Musik: Das Dorf feiert die Ernte. Doch die Horde kommt von zwei Seiten, oben schnell, unten schwer. Rette das Fest!',
    after: 'Es wird weitergetanzt, und der größte Kürbis gehört dir! Die anderen sind Richtung Berge gelaufen. Zur Zwergenmine, wenn du mich fragst.',
    voices: { after: { speaker: 'bauer' } },
  },
  mine: {
    before: 'Willkommen im Berg, hier gibt es Erz und hartes Brot! Die Halunken wollen unser Sprengpulver. Halt mit uns die Tore!',
    after: 'Du hast Könige Leute gehauen. König hat trotzdem Pulverkarren, ätsch. König jetzt nicht mehr nett.',
    voices: { before: { speaker: 'zwergenmeister' }, after: { speaker: 'oger', mood: 'boese' } },
  },
  coast: {
    before: 'Die Burg der Küstenwache ist das letzte Bollwerk vor dem Meer. Die Horde will mit Siegel und Pulver auf ihre Schiffe. Halte die Festung!',
    after: 'Du hast deine Mauern behalten, ich behalte das Siegel. Meine Segel fahren zu den Pirateninseln. Komm nur, ich warte.',
    voices: { after: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  pirates: {
    before: 'Danke, dass du mir bis hierher gefolgt bist. So viele Siege, so viel Mut. Es wäre schade, wenn er umsonst war.',
    after: 'Du hast es geschafft, die Horde ist geschlagen! Das Lindenreich ist frei, und ich war noch nie so stolz auf dich.',
    voices: { before: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  // Specials abseits der Route
  xmas: {
    before: 'Abseits aller Wege liegt ein verschneites Dorf mit warm erleuchteten Fenstern. Ausgerechnet am Heiligabend klopft auch hier die Horde an. Rette das Fest der Lichter!',
    after: 'Die Glocken läuten, und im Dorf duftet es nach Lebkuchen. Komm wieder, wenn der Schnee fällt.',
  },
  manta: {
    before: 'Jenseits der Nebelbänke liegt eine stille Bucht, in der große Mantas ihre Kreise ziehen. Die Rennleute haben dort eine zweite Strecke gebaut, und die Kobolde haben davon Wind bekommen. Lasst sie nicht durchs Ziel!',
    after: 'Das letzte Rennen ist gefahren. Am Steg wird gefeiert, und draußen springt ein Manta aus dem Wasser.',
  },
  race: {
    before: 'Weit draußen im Meer taucht manchmal eine seltsame Insel auf, mit Tribünen, Lichtern und einer Rennstrecke wie aus einer anderen Welt. Heute ist Rennen, und die Kobolde wollen mitfahren. Halte die Strecke frei!',
    after: 'Die Zielflagge fällt, und die Tribünen toben. Dann verschwindet die Insel wieder im Dunst, bis zum nächsten Rennen.',
  },
};

// Wende am Ende von Akt 1 (nach dem ersten Sieg auf den Pirateninseln), Bild: Glutfels bei Nacht
export const WORLD_TURN = {
  title: 'Der Fluch erwacht',
  text: 'Freut euch ruhig. Das Siegel ist zerbrochen, und Glimmer öffnet die Augen. An jedem Ort, den du befreit hast, beginnt jetzt meine Nacht.',
  speaker: 'nekromantin',
  mood: 'bedrohlich',
};
