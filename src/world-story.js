// Story-Texte der Weltkarte (B-311a, Mensch-Freigabe 12.12.2026). Nur Daten, keine Logik.
// Rote Linie Akt 1: Das Glutsiegel hält die ewige Nacht gefangen. Die Horde stiehlt es für die Nekromantin,
// die es auf den Pirateninseln zerbricht (Wende zu Akt 2: Alva retten, acht Splitter sammeln).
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
    before: 'Ich bin Alva, und das ist Lindenbach. Kobolde greifen an, und die Karawane ist noch nicht in Sicherheit. Bau Türme und halte sie auf!',
    after: 'Danke, meine Wagen sind heil! Die Kobolde trugen Fahnen mit einer roten Krähe. Das ist eine ganze Horde, und sie zieht nach Norden ins Eis.',
    voices: { after: { speaker: 'karawane' } },
  },
  ice: {
    before: 'Hallo, kleiner Mensch! Ich bin König von Horde. König holt nur bisschen Fisch, vielleicht alles.',
    after: 'Die Fischer sind gerettet! Ein Kobold hat geplaudert: Der Oger-König soll für jemanden das Glutsiegel stehlen. Es liegt beim Drachen Glimmer im Vulkan, schnell hin!',
    voices: { before: { speaker: 'oger', mood: 'gemuetlich' } },
  },
  volcano: {
    before: 'Mmh … ich bin Glimmer, und ich bewache das Glutsiegel. Es hält einen alten Fluch gefangen, aber ich bin so müde. Hilfst du mir?',
    after: 'Mmh … du hast sie besiegt, aber einer ist mit dem Siegel entwischt. Zerbricht es, kommt die ewige Nacht. Er lief zum Friedhof, hol es zurück!',
    voices: { before: { speaker: 'glimmer' }, after: { speaker: 'glimmer' } },
  },
  graveyard: {
    before: 'Ein Gast, wie schön, ich bin die Nekromantin, und die Toten sind meine Freunde. Du suchst das Siegel? Ach, die Horde bringt es mir gerade.',
    after: 'Für sie stiehlt die Horde also! Als ihre Skelette kamen, hat meine Laterne ganz hell geleuchtet, und sie sind zurückgewichen. Komm, die Horde flieht zum Erntefest.',
    voices: { before: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  fork: {
    before: 'Hier feiert das ganze Dorf, und die Horde will mitten hindurch. Sie kommt von zwei Seiten. Beschütze das Fest!',
    after: 'Das Fest ist gerettet, der größte Kürbis gehört dir! Die Kerle haben nach Sprengpulver gefragt. Das gibt es nur in der Zwergenmine.',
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
    before: 'Willkommen in der Mine! Die Horde will unser Sprengpulver. Damit kann man sogar ein Glutsiegel zerbrechen, also halt mit uns die Tore!',
    after: 'Du hast Königs Leute gehauen. König hat trotzdem einen Karren Pulver, ätsch. König bringt jetzt alles zum Schiff.',
    voices: { before: { speaker: 'zwergenmeister' }, after: { speaker: 'oger', mood: 'boese' } },
  },
  coast: {
    before: 'Die Horde hat das Siegel und das Pulver, und am Hafen wartet ihr Schiff. Halte die Burg, sonst fahren sie zur Nekromantin!',
    after: 'Deine Burg steht noch, aber ein Schiff kam durch. Jetzt habe ich das Siegel und das Pulver. Komm zu den Pirateninseln, wenn du dich traust.',
    voices: { before: { mood: 'besorgt' }, after: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  pirates: {
    before: 'Du bist wirklich gekommen. Heute Nacht zerbreche ich das Siegel. Dann schläft keiner meiner Freunde mehr, und keiner lässt mich je wieder allein.',
    after: 'Die Horde ist geschlagen, und ich bin so stolz auf dich! Aber wo ist die Nekromantin? Und wo ist das Siegel?',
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

// B-332: Akt II (Albtraum), Texte wörtlich aus docs/design/briefs/story-verstaendlich.md. Je Zeitpunkt eine Liste von Tafeln,
// nacheinander gezeigt. before: vor dem ersten Albtraum-Start, after: nach dem ersten Albtraum-Sieg.
export const WORLD_STORY_ACT2 = {
  pirates: {
    before: [
      { speaker: 'nekromantin', mood: 'hoeflich', text: 'Nur Alvas Licht kann das Siegel wieder heilen. Darum nehme ich sie mit. Ihre Laterne darfst du behalten.' },
      { speaker: 'laterne', text: 'Ich bin es, Alva, und ich spreche durch die Laterne! Das Siegel ist in acht Splitter zerbrochen. Finde sie, dann kann ich es heilen.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Hier am Strand lag der erste Splitter! Die anderen liegen an den Orten, die du schon kennst. Ich habe ein Schiff und bringe dich zurück.' },
    ],
  },
  coast: {
    before: [
      { speaker: 'oger', mood: 'traurig', text: 'Böse Frau hat König reingelegt. Königs Leute sind verflucht und hören nicht mehr auf König. Haben ganz kalte Augen.' },
    ],
    after: [
      { speaker: 'laterne', text: 'Das ist der zweite Splitter! Ich sehe Glimmer am Himmel kreisen, der Fluch hat ihn böse gemacht. Such weiter, in der Zwergenmine.' },
    ],
  },
  mine: {
    before: [
      { speaker: 'laterne', text: 'Die Zwerge sind weg, die Nekromantin hat sie gefangen. Der dritte Splitter muss hier sein. Hörst du auch das Klopfen, tief unten?' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Den dritten Splitter hast du, aber hier endet dein Weg. Ich helfe der Nekromantin, sie gibt mir dafür meinen toten Bruder zurück. Es tut mir leid.' },
      { speaker: 'laterne', text: 'Sie hat uns verraten! Dann hat sie auch die Krähen-Fahnen für die Horde gemalt. Komm, es gibt noch einen anderen Stollen hinaus.' },
    ],
  },
  fork: {
    before: [
      { speaker: 'laterne', text: 'Auch die Bauern sind gefangen. Hier habe ich früher getanzt. Hol den vierten Splitter, dann holen wir auch sie zurück.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'reumuetig', text: 'Mein Bruder ist wieder da, aber er kennt nicht einmal meinen Namen. Die Nekromantin hat mich belogen. Was habe ich nur getan?' },
    ],
  },
  graveyard: {
    before: [
      { speaker: 'laterne', text: 'Vier Splitter haben wir, der fünfte liegt hier bei den Gräbern. Beeil dich, mein Licht wird schwächer.' },
    ],
    after: [
      { speaker: 'nekromantin', mood: 'hoeflich', text: 'Fünf Splitter, wie fleißig. Aber ohne Alvas Licht sind sie nur Scherben. Und bald ist es erloschen.' },
    ],
  },
  meadow: {
    before: [
      { speaker: 'karawane', mood: 'reumuetig', text: 'Ich habe dich verraten, und es tut mir leid. Jetzt ist auch Lindenbach verflucht. Der sechste Splitter ist hier, lass mich dir helfen.' },
    ],
    after: [
      { speaker: 'oger', mood: 'gemuetlich', text: 'König weiß, wo Alva ist! Böse Frau hat sie im Vulkan eingesperrt. Alva hat König mal Suppe gegeben, also hilft König jetzt.' },
    ],
  },
  ice: {
    before: [
      { speaker: 'oger', mood: 'traurig', text: 'König kennt Eis. Hier ist Splitter Nummer sieben. Danach gehen wir zum Vulkan und holen Alva.' },
    ],
    after: [
      { speaker: 'glimmer', mood: 'verflucht', text: 'Du hast sieben Splitter, du Dieb! Die Stimme in meinem Kopf sagt, du willst mein Gold. Komm nur zum Vulkan, dann verbrenne ich dich.' },
    ],
  },
  volcano: {
    before: [
      { speaker: 'karawane', mood: 'ernst', text: 'Die Nekromantin glaubt noch, ich gehöre zu ihr. Darum kann ich dir den Berg öffnen. Den achten Splitter trägt sie in ihrer Krone.' },
      { speaker: 'kastellanin', mood: 'bedrohlich', text: 'Erkennst du mich nicht? Früher war ich die Hüterin des Siegels, und alle ließen mich hier allein. Alva bleibt bei mir, für immer!' },
    ],
    after: [
      { speaker: 'alva', text: 'Du hast mich gefunden! Mit allen acht Splittern kann mein Licht das Siegel heilen. Schau, die Nacht ist vorbei, und die Sonne geht auf.' },
      { speaker: 'glimmer', mood: 'schlaefrig', text: 'Mmh … danke, mein Freund, das war ein böser Traum. Der Fluch ist weg, nur ein kleiner Riss ist im Siegel geblieben. Hörst du das Klopfen auch, Alva?' },
      { speaker: 'bauer', mood: 'froh', text: 'Alle Gefangenen sind frei! Der Zwerg tanzt, der Oger isst, und Alva lacht. Komm zum Fest, dein Platz ist frei.' },
      { speaker: 'karawane', mood: 'ernst', text: 'Darf ich auch kommen, nach allem, was ich getan habe? Mein Bruder schläft jetzt in Frieden.' },
      { speaker: 'alva', text: 'Natürlich darfst du, du hast uns am Ende geholfen. Mal uns eine neue Fahne, diesmal ohne Krähe. Und dann setz dich zu uns!' },
    ],
  },
};

// Wende am Ende von Akt 1 (nach dem ersten Sieg auf den Pirateninseln), Bild: Glutfels bei Nacht
export const WORLD_TURN = {
  title: 'Der Fluch erwacht',
  text: 'Zu spät, das Siegel ist zerbrochen! Der Fluch ist frei, und sogar Glimmer gehorcht mir. Alle, die du besiegt hast, stehen jetzt in meiner Nacht wieder auf.',
  speaker: 'nekromantin',
  mood: 'bedrohlich',
};
