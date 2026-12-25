// Story-Texte der Weltkarte (B-311a, Mensch-Freigabe 12.12.2026). Nur Daten, keine Logik.
// Rote Linie Akt 1: Die Horde der Roten Krähen stiehlt am Glutfels das Glutsiegel und trägt es bis zu den
// Pirateninseln; dort zerbricht die Nekromantin das Siegel, der Fluch erwacht (Wende zu Akt 2).
// Schlüssel = Karten-IDs aus MAPS. before/after ist ein Text oder eine Liste von Tafeln (siehe storyTiles). before: vor dem ersten Start, after: nach dem ersten Sieg; je Tafel höchstens 3 Sätze.
// Specials (Weihnachtsdorf, Grand-Prix-Insel) liegen abseits der Route und haben eine eigene, abgeschlossene Geschichte.
// voices: wer eine Tafel spricht, wenn nicht Alva (mood = Ausdruck des Sprechers); Sprecher siehe SPEAKERS.
// Neue Orte bekommen hier einen eigenen Eintrag (Nebenweg oder Special), Akt 1 und die Wende bleiben unverändert.

import { OLD_WORLD_ROUTE } from './config.js';

export const WORLD_ACT1_TITLE = 'AKT I · DIE HORDE FÄLLT EIN';
export const WORLD_ACT2_TITLE = 'AKT II · DER FLUCH ERWACHT';
export const WORLD_ACT3_TITLE = 'Akt III · Das Klopfen am Götterberg';
// B-332: ausdrücklicher Ausdruck „kein Bild“: nur Namensschild und Text
export const NO_FIGURE = 'ohne-bild';

export const usesOlivenhain = (mapId) => OLD_WORLD_ROUTE.some(({ map }) => map === mapId);

// Sprecher der Story-Tafeln. Ohne figures gäbe es nur Namensschild und Text.
const figures = (path, moods, extension = 'svg') => Object.fromEntries(moods.map((mood) => [mood, `assets/${path}-${mood}.${extension}`]));
export const SPEAKERS = {
  alva: {
    name: 'Alva',
    figures: {
      ...Object.fromEntries(['freundlich', 'besorgt', 'jubelnd'].map((mood) => [mood, `assets/alva/alva-lindenpfad-${mood}.webp`])),
      ...figures('alva/alva', [
        'olivenhain-freundlich', 'olivenhain-staunend', 'olivenhain-besorgt',
        'olivenhain-nachdenklich', 'olivenhain-erleichtert', 'olivenhain-jubelnd',
      ], 'webp'),
    },
  },
  oger: { name: 'Oger-König', figures: figures('sprecher/oger', ['gemuetlich', 'boese', 'traurig']) },
  nekromantin: { name: 'Nekromantin', figures: figures('sprecher/nekromantin', ['hoeflich', 'bedrohlich']) },
  karawane: {
    name: 'Karawanenführerin',
    figures: figures('sprecher/karawanenfuehrerin', ['froh', 'ernst', 'reumuetig'], 'webp'),
  },
  glimmer: { name: 'Glimmer', figures: figures('sprecher/glimmer', ['schlaefrig', 'verflucht']) },
  // B-332: Endboss, wahre Gestalt der Nekromantin
  kastellanin: { name: 'Nachtkastellanin', figures: { bedrohlich: 'assets/sprecher/nachtkastellanin.svg' } },
  hermion: { name: 'Hermion', figures: { froh: 'assets/sprecher/hermion-froh.webp' } }, // Akt III: Bote der Götter
  pyrrheus: { name: 'Pyrrheus', figures: { froh: 'assets/sprecher/pyrrheus-froh.webp' } },
  brontar: { name: 'Brontar', figures: { ernst: 'assets/sprecher/brontar-ernst.webp' } },
  chionea: { name: 'Chionea', figures: { ruhig: 'assets/sprecher/chionea-ruhig.webp' } },
  anemor: { name: 'Anemor', figures: { froh: 'assets/sprecher/anemor-froh.webp' } },
  laterne: { name: 'Alvas Laterne', figures: { verlassen: 'assets/sprecher/alva-laterne.svg' } }, // B-332: spricht in Akt II mit Alvas Stimme
  bauer: { name: 'Bauer', figures: figures('sprecher/bauer', ['froh']) },
  zwergenmeister: { name: 'Zwergenmeister', figures: figures('sprecher/zwergenmeister', ['herzlich']) },
};

// B-395: Aufbruch in die Alte Welt (voyage.js), nach dem Vulkan in Akt II. map = Schiffsfahrt auf der Karte der Welten.
export const VOYAGE_TEXTS = {
  title: 'Aufbruch in die Alte Welt', replay: 'Aufbruch ansehen', skip: 'Überspringen', sail: 'Segel setzen', land: 'An Land gehen',
  target: 'Karawanenrast', map: 'Karte der Welten: Das Schiff fährt vom Vulkan zur Karawanenrast in der Alten Welt',
};
export const VOYAGE_STORY = [
  { picture: 'seekarte', alt: 'Alva steht vor dem Siegel im Vulkan und zeigt dir eine uralte Seekarte.',
    text: 'Da steckt etwas im Riss! Eine Seekarte, uralt, mit einer Insel, die keiner kennt. Und hör mal: Das Klopfen kommt von dort.' },
  { picture: 'hafen', alt: 'Alva steht auf einem Segelschiff und streckt dir die Hand hin, am Steg winken die Freunde.', next: 'An Bord gehen',
    text: 'Alle sind gekommen, um uns zu winken. Deine Fahne hängt schon am Mast. Kommst du? Ohne dich fahre ich nicht.' },
  { map: true },
  { picture: 'ankunft', alt: 'Vom Bug aus ragt die Alte Welt aus dem Nebel, mit Steinhand, Tempel und riesiger Statue.', next: 'Zur Karawanenrast',
    text: 'Schau nur, wie groß das alles ist! Wer hat hier gewohnt? Komm, da vorn rastet eine Karawane.' },
];

export const WORLD_STORY = {
  meadow: {
    before: 'Frühling in Lindenbach, und am Lindentor wartet die erste Karawane des Jahres. Hörst du die Trommeln im Nebelmoor? Kobolde kommen, also halte das Tor, bis die Wagen rollen!',
    after: 'Die Wagen rollen, dank dir! Aber die Kerle trugen eine rote Krähe auf schwarzem Tuch, die habe ich noch nie gesehen. Ihre Spur führt hinauf ins Eis.',
    voices: { after: { speaker: 'karawane' } },
  },
  ice: {
    before: 'Hallo, kleiner Mensch! König hat gehört, hier gibt Fisch. König holt nur bisschen, vielleicht alles.',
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
  // Akt III: je Zeitpunkt eine Liste von Tafeln, wörtlich aus docs/design/briefs/akt-3-story.md.
  // Orakel und Götterberg (samt Götterlicht) kommen mit ihren Karten.
  caravan: {
    before: [
      { speaker: 'hermion', mood: 'froh', text: 'Willkommen in der Alten Welt, ich bin Hermion, Bote der Götter. Fünf von ihnen wollen dich prüfen. Warum gerade jetzt, das … darf ich nicht sagen.' },
      { speaker: 'pyrrheus', mood: 'froh', text: 'Genug geschwatzt! Ich schicke meine Stiere und den Zyklopen. Und falls das nicht reicht, kennt Medusa noch ein paar ganz stille Spiele.' },
    ],
    after: [
      { speaker: 'pyrrheus', mood: 'froh', text: 'Ha! Brontar, hast du das gesehen? Das ist jemand, der ein Tor halten kann!' },
      { speaker: 'brontar', mood: 'ernst', text: 'Schweig, Schmied. Noch eine Silbe, und du hämmerst ein Jahr lang ohne Feuer.' },
      { speaker: 'alva', mood: 'olivenhain-nachdenklich', text: 'Ein Tor halten, welches Tor? Und hast du das gehört, tief unter uns: Bumm, bumm.' },
    ],
  },
  giants: {
    before: [
      { speaker: 'brontar', mood: 'ernst', text: 'Du stellst keine Fragen, du bestehst oder du gehst. Talos hat noch jeden heimgeschickt, der zu neugierig war.' },
      { speaker: 'anemor', mood: 'froh', text: 'Keine Sorge, er knurrt immer so. Meistens, wenn er Angst hat.' },
    ],
    after: [
      { speaker: 'brontar', mood: 'ernst', text: 'Nimm meinen Blitz, du hast ihn verdient. Das Beben? Donner, nur Donner.' },
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Am Himmel ist keine einzige Wolke. Und der Riesenkopf dort hat eben erst einen Riss bekommen.' },
    ],
  },
  hallen: {
    before: [
      { speaker: 'chionea', mood: 'ruhig', text: 'Meine Wächter leihen dir ihre Schalen, tippe sie an, wenn die Horde auf dem Steg ist. Besiege die Hydra und geh. Sieh nicht ins Wasser.' },
    ],
    after: [
      { speaker: 'alva', mood: 'olivenhain-staunend', text: 'Ich habe doch hingesehen! Im Spiegelbild stehen sechs Throne, oben nur fünf. Chionea, wer saß auf dem sechsten?' },
      { speaker: 'chionea', mood: 'ruhig', text: 'Jemand, vor dem ich eigenhändig den Riegel vorgeschoben habe. Frag nie wieder.' },
      { speaker: 'hermion', mood: 'froh', text: 'Ich habe geschworen zu schweigen. Aber seine Briefe habe ich alle aufgehoben. Tausend Jahre lang, und keinen hat jemand geöffnet.' },
    ],
  },
  windkreis: {
    before: [
      { speaker: 'anemor', mood: 'froh', text: 'Da bist du ja! Meine Harpyien sind frech, und den Wind drehe ich, wie es mir gefällt. Verlier nicht, ich habe mit Pyrrheus um meine Sandalen gewettet!' },
    ],
    after: [
      { speaker: 'anemor', mood: 'froh', text: 'Gewonnen! Orogas wird Augen machen, wenn du am Tor stehst. Oh, das sollte ich nicht sagen.' },
      { speaker: 'brontar', mood: 'ernst', text: 'Anemor!' },
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Ich am Tor? Gegen Orogas? Sie prüfen uns gar nicht, sie suchen einen Wächter.' },
    ],
  },
  mine: {
    before: 'Willkommen im Berg, hier gibt es Erz und hartes Brot! Die Halunken wollen unser Sprengpulver. Halt mit uns die Tore!',
    after: 'Du hast Könige Leute gehauen. König hat trotzdem Pulverkarren, ätsch. König jetzt nicht mehr nett.',
    voices: { before: { speaker: 'zwergenmeister' }, after: { speaker: 'oger', mood: 'boese' } },
  },
  coast: {
    before: 'Die Burg der Küstenwache ist das letzte Bollwerk vor dem Meer. Die Horde will mit Siegel und Pulver auf ihre Schiffe. Halte die Festung!',
    after: 'Du hast deine Mauern behalten, ich behalte das Siegel. Meine Segel fahren zu den Pirateninseln. Komm nur, ich warte.',
    voices: { before: { mood: 'besorgt' }, after: { speaker: 'nekromantin', mood: 'hoeflich' } },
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

// Tafeln eines Zeitpunkts in Akt I und III: ein einzelner Text (mit voices) oder schon eine Liste.
export function storyTiles(id, moment) {
  const entry = WORLD_STORY[id];
  const content = entry?.[moment];
  return Array.isArray(content) ? content : [{ speaker: 'alva', ...entry?.voices?.[moment], text: content }];
}

// B-332: Akt II (Albtraum), Texte wörtlich aus docs/design/briefs/akt-2-story.md. Je Zeitpunkt eine Liste von Tafeln,
// nacheinander gezeigt. before: vor dem ersten Albtraum-Start, after: nach dem ersten Albtraum-Sieg.
export const WORLD_STORY_ACT2 = {
  pirates: {
    before: [
      { speaker: 'nekromantin', mood: 'hoeflich', text: 'Deine kleine Freundin nehme ich mit, ich brauche ihr Licht. Die Laterne darfst du behalten.' },
      { speaker: 'laterne', text: '… hörst du mich? Es ist so dunkel hier. Komm mich holen, bitte.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Ich habe ein Schiff, ich bringe dich zurück. Hier, das lag am Strand: ein Stück vom Siegel. Such die anderen, bevor es für uns alle zu spät ist.' },
    ],
  },
  coast: {
    before: [
      { speaker: 'oger', mood: 'traurig', text: 'König hat gerufen, und Leute sind gekommen. Aber Leute hören nicht mehr. Leute haben kalte Augen.' },
    ],
    after: [
      { speaker: 'laterne', text: 'Zwei Splitter, ich spüre sie. Über dem Glutfels kreist Glimmer. Pass auf dich auf, von hier kann ich dich nicht warnen.' },
    ],
  },
  mine: {
    before: [
      { speaker: 'laterne', text: 'Kein einziger Zwerg mehr, oder? Trau dem tiefen Stollen nicht. Hörst du das Klopfen da unten?' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Es gab nie eine Krähe, die ich nicht selbst gemalt habe. Sie hat mir meinen Bruder versprochen. Hinter dir fällt jetzt das Gitter, es tut mir leid.' },
    ],
  },
  fork: {
    before: [
      { speaker: 'laterne', text: 'Sind alle Bauern fort? Dort habe ich immer getanzt. Vergiss nicht, wie es da geklungen hat.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'reumuetig', text: 'Er ist zurückgekommen, aber er kennt meinen Namen nicht. Das ist nicht mein Bruder. Was habe ich getan?' },
    ],
  },
  graveyard: {
    before: [
      { speaker: 'laterne', text: 'Ich glaube, du bist ganz nah. Sie sagt, ohne mein Licht wird das Siegel nie heil. Bleib nicht stehen.' },
    ],
    after: [
      { speaker: 'nekromantin', mood: 'hoeflich', text: 'Du hast ihr Flüstern gehört? Genieße es, ihr Licht wird schwächer. Bald hört sie nur noch mich.' },
    ],
  },
  meadow: {
    before: [
      { speaker: 'karawane', mood: 'reumuetig', text: 'Lindenbach ist leer, am Tor brennt ein grünes Feuer. Ich weiß, du traust mir nicht mehr. Lass mich trotzdem helfen.' },
    ],
    after: [
      { speaker: 'oger', mood: 'gemuetlich', text: 'Böse Frau ist am Feuerberg, kleine Freundin auch. Kleine Freundin hat König mal Suppe gegeben. König kommt mit.' },
    ],
  },
  ice: {
    before: [
      { speaker: 'oger', mood: 'traurig', text: 'König kennt Eis, König war hier. Fisch ist weg, Fischer sind weg. König friert, aber König geht weiter.' },
    ],
    after: [
      { speaker: 'glimmer', mood: 'verflucht', text: 'Alles brennt in meinem Kopf, und eine Stimme sagt, du bist der Dieb. Komm nur zu meinem Berg. Dann verbrennst du.' },
    ],
  },
  volcano: {
    before: [
      { speaker: 'karawane', mood: 'ernst', text: 'Sie glaubt noch, ich gehöre zu ihr, darum lässt mich der Berg ein. Wenn das Siegel heil wird, muss mein Bruder wieder gehen. Ich öffne trotzdem.' },
      { speaker: 'kastellanin', mood: 'bedrohlich', text: 'Ich blieb, als alle anderen gingen, und keiner kam zurück. Jetzt bleibt ihr Licht bei mir. Und du nimmst es mir nicht.' },
    ],
    after: [
      { speaker: 'alva', text: 'Du bist wirklich gekommen. Sie hat gesagt, du hättest mich vergessen, aber ich habe jede Nacht auf deine Türme gehört. Schau, die Sonne geht auf.' },
      { speaker: 'glimmer', mood: 'schlaefrig', text: 'Mmh … danke, mein Freund, das war ein böser Traum. Das Siegel ist heil, nur ein kleiner Riss ist geblieben. Hörst du das Klopfen auch, Alva?' },
      { speaker: 'bauer', mood: 'froh', text: 'Wir waren alle im Berg gefangen, und jetzt fehlt keiner mehr! Der Zwerg tanzt, der Oger frisst, und die Alva lacht. Komm, dein Platz ist frei.' },
      { speaker: 'alva', text: 'Du stehst ja ganz allein da hinten. Du hast die Krähe gemalt, jetzt mal uns eine Fahne fürs Fest. Und setz dich zu uns.' },
    ],
  },
};

// Wende am Ende von Akt 1 (nach dem ersten Sieg auf den Pirateninseln), Bild: Glutfels bei Nacht
export const WORLD_TURN = {
  title: 'Der Fluch erwacht',
  text: 'Freut euch ruhig. Das Siegel ist zerbrochen, und Glimmer öffnet die Augen. An jedem Ort, den du befreit hast, beginnt jetzt meine Nacht.',
  speaker: 'nekromantin',
  mood: 'bedrohlich',
};
