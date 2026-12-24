// Story-Texte der Weltkarte (B-311a, Mensch-Freigabe 12.12.2026). Nur Daten, keine Logik.
// Rote Linie Akt 1: Die Nekromantin führt die Horde, lässt am Vulkan das Glutsiegel stehlen und sprengt es auf den
// Pirateninseln mit dem Pulver der Zwerge; der Fluch erwacht (Wende zu Akt 2). Jede Tafel sagt klar, wohin es geht.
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
    before: 'Das ist Lindenbach, unser Zuhause, und heute kommt die erste Karawane des Jahres. Aber aus dem Nebelmoor marschieren Kobolde an. Halte das Tor, damit ihnen nichts passiert!',
    after: 'Danke, meine Wagen sind sicher! Die Kobolde trugen Fahnen mit roten Krähen, die Horde hat also einen Anführer. Ihre Spur führt hinauf ins Eis.',
    voices: { after: { speaker: 'karawane' } },
  },
  ice: {
    before: 'Hallo, kleines Tor! König hat Hunger und will den Fisch von den Fischern. König holt nur bisschen, vielleicht alles.',
    after: 'Die Fischer sind gerettet! Ein Kobold verrät: Die Nekromantin führt die Horde. Sie will am Vulkan das Glutsiegel stehlen, das die Toten schlafen lässt.',
    voices: { before: { speaker: 'oger', mood: 'gemuetlich' } },
  },
  volcano: {
    before: 'Mmh … ich bin Glimmer, und ich bin sehr müde. Unter meinem Gold liegt das Glutsiegel. Halte die Plünderer davon fern, ja?',
    after: 'Mmh … während ihr gekämpft habt, hat jemand das Glutsiegel gestohlen! Sprengt man es, wachen die Toten auf. Die Diebe sind in den dunklen Wald gelaufen.',
    voices: { before: { speaker: 'glimmer' }, after: { speaker: 'glimmer' } },
  },
  graveyard: {
    before: 'Ein Gast, wie schön. Ich habe jetzt das Glutsiegel, und meine toten Freunde üben schon das Aufstehen. Bleib doch für immer bei ihnen.',
    after: 'Geschafft, aber die Nekromantin ist mit dem Siegel entkommen! Sie zieht mit der Horde nach Süden. Dort feiert gerade ein Dorf Erntefest.',
    voices: { before: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  fork: {
    before: 'Das Dorf feiert die Ernte, und die Horde will sich hier Vorräte holen. Sie kommt von zwei Seiten, oben schnell, unten schwer. Rette das Fest!',
    after: 'Das Fest geht weiter, danke! Ich habe die Kerle belauscht: Sie wollen zur Zwergenmine und Sprengpulver stehlen.',
    voices: { after: { speaker: 'bauer' } },
  },
  // Akt III: je Zeitpunkt eine Liste von Tafeln, wörtlich aus docs/design/briefs/akt-3-story.md.
  // Runenhain, Orakel und Götterberg (samt Götterlicht) kommen mit ihren Karten.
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
  mine: {
    before: 'Willkommen im Berg! Die Horde will unser Sprengpulver, denn damit kann man sogar ein Glutsiegel sprengen. Halt mit uns die Tore!',
    after: 'Du hast Könige Leute gehauen. König hat trotzdem Pulverkarren geklaut, ätsch. König bringt Pulver zur bösen Frau am Meer!',
    voices: { before: { speaker: 'zwergenmeister' }, after: { speaker: 'oger', mood: 'boese' } },
  },
  coast: {
    before: 'Die Horde will mit Siegel und Pulver auf ihre Schiffe. Die Burg der Küstenwache versperrt ihr den Weg zum Meer. Halte die Festung!',
    after: 'Deine Mauern stehen noch, wie nett. Aber mein Schiff ist längst vorbei, mit Siegel und Pulver. Komm zu den Pirateninseln, ich warte.',
    voices: { before: { mood: 'besorgt' }, after: { speaker: 'nekromantin', mood: 'hoeflich' } },
  },
  pirates: {
    before: 'Danke, dass du mir bis hierher gefolgt bist. Ich brauche nur noch ein wenig Zeit, um das Siegel zu sprengen. Meine Horde wird dich beschäftigen.',
    after: 'Du hast ihre Wachen besiegt, ich bin so stolz auf dich! Jetzt schnell zum Siegel. Warte … was war das für ein Knall?',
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
      { speaker: 'nekromantin', mood: 'hoeflich', text: 'Ich nehme Alva mit, ich brauche ihr Licht. Ihre Laterne darfst du behalten.' },
      { speaker: 'laterne', text: '… hörst du mich? Es ist so dunkel hier. Komm mich holen, bitte.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Ich bringe dich mit meinem Schiff nach Hause. Schau, ein Splitter vom Glutsiegel! Sammle alle Splitter, nur das ganze Siegel kann den Fluch brechen und Alva retten.' },
    ],
  },
  coast: {
    before: [
      { speaker: 'oger', mood: 'traurig', text: 'König hat seine Leute gerufen. Aber Leute sind jetzt tot und hören nicht mehr auf König. Böse Frau befiehlt ihnen.' },
    ],
    after: [
      { speaker: 'laterne', text: 'Zwei Splitter, ich spüre sie. Über dem Vulkan kreist Glimmer. Pass auf dich auf, von hier kann ich dich nicht warnen.' },
    ],
  },
  mine: {
    before: [
      { speaker: 'laterne', text: 'Kein einziger Zwerg mehr, oder? Trau dem tiefen Stollen nicht. Hörst du das Klopfen da unten?' },
    ],
    after: [
      { speaker: 'karawane', mood: 'ernst', text: 'Ich habe dich belogen: Die Krähenfahnen der Horde habe ich selbst gemalt. Die Nekromantin will mir dafür meinen toten Bruder zurückgeben. Darum sperre ich dich jetzt ein, es tut mir leid.' },
    ],
  },
  fork: {
    before: [
      { speaker: 'laterne', text: 'Sind alle Bauern fort? Dort habe ich immer getanzt. Vergiss nicht, wie es da geklungen hat.' },
    ],
    after: [
      { speaker: 'karawane', mood: 'reumuetig', text: 'Mein Bruder ist nur noch eine leere Hülle, er erkennt mich nicht. Dafür habe ich euch verraten! Ich habe dein Gitter wieder geöffnet.' },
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
      { speaker: 'karawane', mood: 'reumuetig', text: 'Ich habe dich verraten, und ich weiß, dass du mir nicht mehr traust. Aber ich will es wiedergutmachen. Lass mich dir helfen, Lindenbach und Alva zu retten.' },
    ],
    after: [
      { speaker: 'oger', mood: 'gemuetlich', text: 'Böse Frau ist am Feuerberg, kleine Alva auch. Kleine Alva hat König mal Suppe gegeben. König kommt mit.' },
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
      { speaker: 'karawane', mood: 'ernst', text: 'Die Nekromantin hält mich noch für ihre Dienerin, deshalb kann ich dir das Tor zum Berg öffnen. Ist das Siegel heil, stirbt mein Bruder ein zweites Mal. Ich öffne es trotzdem.' },
      { speaker: 'kastellanin', mood: 'bedrohlich', text: 'Du kennst mich als Nekromantin, doch einst war ich die Hüterin des Siegels. Alle haben mich verlassen. Alvas Licht bleibt bei mir!' },
    ],
    after: [
      { speaker: 'alva', text: 'Du bist wirklich gekommen. Sie hat gesagt, du hättest mich vergessen, aber ich habe jede Nacht auf deine Türme gehört. Schau, die Sonne geht auf.' },
      { speaker: 'glimmer', mood: 'schlaefrig', text: 'Mmh … danke, du hast alle Splitter gebracht. Das Siegel ist wieder heil, nur ein Riss ist geblieben. Hörst du das Klopfen auch, Alva?' },
      { speaker: 'bauer', mood: 'froh', text: 'Wir waren alle im Berg gefangen, und jetzt fehlt keiner mehr! Der Zwerg tanzt, der Oger frisst, und die Alva lacht. Komm, dein Platz ist frei.' },
      { speaker: 'alva', text: 'Karawanenführerin, warum stehst du allein da hinten? Du hast die Krähe gemalt, jetzt mal uns eine Fahne fürs Fest. Und setz dich zu uns.' },
    ],
  },
};

// Wende am Ende von Akt 1 (nach dem ersten Sieg auf den Pirateninseln), Bild: Glutfels bei Nacht
export const WORLD_TURN = {
  title: 'Der Fluch erwacht',
  text: 'Zu spät, das Glutsiegel ist zerbrochen. Glimmer gehört jetzt mir, und die Toten wachen auf. An jedem Ort, den du befreit hast, beginnt meine Nacht.',
  speaker: 'nekromantin',
  mood: 'bedrohlich',
};
