// Story-Texte der Weltkarte (B-311a, Mensch-Freigabe 12.12.2026). Nur Daten, keine Logik.
// Rote Linie Akt 1: Die Horde der Roten Krähen stiehlt am Glutfels das Glutsiegel und trägt es bis zu den
// Pirateninseln; dort zerschlägt ihr Kapitän das Siegel, der Fluch erwacht (Wende zu Akt 2).
// Schlüssel = Karten-IDs aus MAPS. before: vor dem ersten Start, after: nach dem ersten Sieg; je Tafel höchstens 3 Sätze.
// Specials (Weihnachtsdorf, Grand-Prix-Insel) liegen abseits der Route und haben eine eigene, abgeschlossene Geschichte.
// Neue Orte bekommen hier einen eigenen Eintrag (Nebenweg oder Special), Akt 1 und die Wende bleiben unverändert.

export const WORLD_ACT1_TITLE = 'AKT I · DIE HORDE FÄLLT EIN';
export const WORLD_ACT2_TITLE = 'AKT II · DER FLUCH ERWACHT';

export const WORLD_STORY = {
  meadow: {
    before: 'Frühling im Lindenreich: In Lindenbach steht die erste Karawane des Jahres am Lindentor bereit. Da trommelt es im Nebelmoor, und Kobolde stürmen den Handelsweg herauf. Halte das Tor, bis die Wagen sicher losrollen!',
    after: 'Die Karawane rollt, Lindenbach jubelt. Doch die Kobolde trugen ein Zeichen, das hier niemand kennt: eine rote Krähe auf schwarzem Tuch. Ihre Spur führt nach Norden, hinauf ins Eis.',
  },
  ice: {
    before: 'Im Eishafen Frostmark steckt die Frostbrecher im Packeis fest. Über die Eisstraße schlittern Eiskobolde heran, sie wollen Fang und Flotte. Halte das Frostmark-Tor und lass das Frostfeuer nicht erlöschen!',
    after: 'Frostmark ist gerettet, und die Fischer teilen ihren Fang mit dir. Ein gefangener Kobold verrät, wohin die Horde zieht: zum Glutfels, wo der alte Drache Glimmer auf seinem Gold schläft.',
  },
  volcano: {
    before: 'Am Glutfels schläft Glimmer auf seinem Hort und schnaubt im Traum Funken. Über den Ascheweg schleichen Plünderer heran. Halte sie vom Drachenmaul-Tor fern, bevor der Drache erwacht!',
    after: 'Der Hort ist sicher, und Glimmer hat nicht einmal geblinzelt. Doch unter dem Gold klafft ein Loch: Das Glutsiegel ist fort, ein uralter Stein, der einst einen Fluch bannte. Die Spur der Diebe führt in den dunklen Wald.',
  },
  graveyard: {
    before: 'Im dunklen Wald stehen heute Nacht die Toten auf. Eine Nekromantin hat die Kraft des Siegels gespürt und ruft Skelett-Trupps aus den Gräbern. Halte den Moorpfad bis zum Morgen!',
    after: 'Mit dem ersten Sonnenstrahl zerfallen die Skelette zu Staub. Die Horde aber zieht mit dem Siegel weiter nach Süden, wo die Dörfer gerade Erntefest feiern.',
  },
  fork: {
    before: 'Kürbisse, Laternen, Musik: Das Dorf feiert die Ernte, als die Horde von zwei Seiten zugleich angreift. Oben stürmt ein flinker Schwarm heran, unten rollt eine schwere Kolonne. Rette das Fest!',
    after: 'Das Fest geht weiter, und als Dank bekommst du den größten Kürbis. Doch die Horde ist schon weitergezogen, in die Berge zur Zwergenmine.',
  },
  mine: {
    before: 'Tief im Berg schürfen die Zwerge Erz und mischen ihr berühmtes Sprengpulver. Genau darauf hat es die Horde abgesehen. Verteidige die Zwergentore!',
    after: 'Die Zwerge feiern dich mit Gesang und hartem Brot. Doch ein Pulverkarren fehlt, und der rollt schon zur Küste, wo Schiffe mit roten Krähensegeln warten.',
  },
  coast: {
    before: 'Die Burg der Küstenwache ist das letzte Bollwerk vor dem Meer. Hier will die Horde durchbrechen und mit Siegel und Pulver auf ihre Schiffe. Halte die Festung im Abendrot!',
    after: 'Die Burg hält, aber die letzten Schiffe entkommen mit dem Siegel. Vom Turm aus siehst du, wohin sie segeln: zu den Pirateninseln, der Quelle der Horde.',
  },
  pirates: {
    before: 'Hier liegt das Nest der Roten Krähen, wo Piraten, Kobolde und Oger unter einem Banner stehen. Ihr Kapitän hält das Glutsiegel in der Hand. Schlag die Horde ein letztes Mal zurück, denn der hungrige Hai in der Bucht ist auf deiner Seite!',
    after: 'Die Horde ist geschlagen, das Lindenreich ist frei! Doch der Kapitän lacht nur und schleudert das Glutsiegel gegen den Fels. Es zerspringt mit einem Donner, den man bis zum Glutfels hört.',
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
  text: 'Schwarzer Rauch steigt aus den Splittern und zieht über das ganze Land. Am Glutfels öffnet Glimmer die Augen, rot wie Glut, und steigt brüllend in den Himmel. Die Nacht bricht herein, und an jedem Ort, den du befreit hast, erwachen die Albträume.',
};
