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
  selandra: { name: 'Selandra', figures: { ruhig: 'assets/sprecher/selandra-ruhig.webp' } },
  orogas: { name: 'Orogas', figures: { gemuetlich: 'assets/sprecher/orogas-gemuetlich.webp' } },
  volk: { name: 'Ione', figures: { froh: 'assets/sprecher/volk-froh.svg' } }, // spricht für die drei Völker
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
  // Akt III: je Zeitpunkt eine Liste von Tafeln, wörtlich aus docs/design/briefs/akt-3-story.md.
  caravan: {
    before: [
      { speaker: 'hermion', mood: 'froh', text: 'Willkommen in der Alten Welt! Ich bin Hermion, der Bote der Götter. Sie wollen prüfen, wie gut du dich verteidigst.' },
      { speaker: 'alva', mood: 'olivenhain-freundlich', text: 'Wir sollen geprüft werden? Wozu denn?' },
      { speaker: 'hermion', mood: 'froh', text: 'Das … darf ich nicht sagen. Ich habe es versprochen.' },
      { speaker: 'pyrrheus', mood: 'froh', text: 'Ich bin Pyrrheus, der Schmied! Meine Stiere und mein Zyklop kommen zuerst. Und hütet euch vor Medusa, ihr Blick macht Türme zu Stein.' },
    ],
    after: [
      { speaker: 'pyrrheus', mood: 'froh', text: 'Ha! Brontar, hast du das gesehen? So jemand kann ein Tor halten!' },
      { speaker: 'brontar', mood: 'ernst', text: 'Schweig, Schmied! Du redest zu viel.' },
      { speaker: 'alva', mood: 'olivenhain-nachdenklich', text: 'Ein Tor halten? Welches Tor? Und hör mal, tief unter uns: Bumm, bumm.' },
    ],
  },
  giants: {
    before: [
      { speaker: 'brontar', mood: 'ernst', text: 'Ich bin Brontar, der Anführer der Götter. Stell keine Fragen. Besiege Talos, meinen Riesen aus Erz, oder geh nach Hause.' },
      { speaker: 'anemor', mood: 'froh', text: 'Keine Sorge, er knurrt immer so. Vor allem, wenn er Angst hat.' },
    ],
    after: [
      { speaker: 'brontar', mood: 'ernst', text: 'Du hast bestanden, nimm meinen Blitz als Geschenk. Und das Beben eben? Das war nur Donner.' },
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Am Himmel ist keine einzige Wolke. Das war kein Donner, da klopft jemand.' },
    ],
  },
  hallen: {
    before: [
      { speaker: 'chionea', mood: 'ruhig', text: 'Ich bin Chionea, die Hüterin der Hallen. Besiege die Hydra, meine Schlange mit vielen Köpfen. Und sieh nicht ins Wasser.' },
      { speaker: 'chionea', mood: 'ruhig', text: 'Meine Wächter leihen dir ihre Schalen. Tippe sie an, wenn Gegner auf dem Steg sind, dann spült das Wasser sie zurück.' },
    ],
    after: [
      { speaker: 'alva', mood: 'olivenhain-staunend', text: 'Ich habe doch hingesehen! Oben stehen fünf Throne, aber im Spiegelbild sind es sechs. Wer saß auf dem sechsten?' },
      { speaker: 'chionea', mood: 'ruhig', text: 'Jemand, den ich selbst ausgesperrt habe. Frag nie wieder.' },
      { speaker: 'hermion', mood: 'froh', text: 'Er hat tausend Jahre lang Briefe geschrieben. Ich habe alle aufgehoben. Geöffnet hat keiner einen.' },
    ],
  },
  windkreis: {
    before: [
      { speaker: 'volk', mood: 'froh', text: 'Ich bin Ione, ich spreche für die Völker hier. Im Runenhain leben die Steinlauscher. Seit Tagen erzählen ihre Steine nur noch von einem Klopfen.' },
      { speaker: 'volk', mood: 'froh', text: 'Die Götter sagen, wir sollen nicht hinhören. Bitte beschütze unsere Steine, sie vergessen nichts.' },
      { speaker: 'anemor', mood: 'froh', text: 'Da bist du ja! Ich bin Anemor, der Wind gehört mir. Meine Harpyien können fliegen, also halt Türme bereit, die hoch treffen.' },
      { speaker: 'anemor', mood: 'froh', text: 'Und verlier bloß nicht! Ich habe mit Pyrrheus um meine Sandalen gewettet.' },
    ],
    after: [
      { speaker: 'anemor', mood: 'froh', text: 'Gewonnen! Orogas wird Augen machen, wenn du am Tor stehst. Oh, das sollte ich nicht sagen.' },
      { speaker: 'brontar', mood: 'ernst', text: 'Anemor!' },
      { speaker: 'volk', mood: 'froh', text: 'Orogas. So nennen auch die Steine den, der klopft. Er war einmal einer von den Göttern.' },
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Jetzt verstehe ich. Sie prüfen uns gar nicht, sie suchen jemanden, der ihr Tor bewacht.' },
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

// Akt III, Orte, deren Karten erst auf der Testseite liegen (noch nicht in MAPS): erste Karte „before“, letzte „after“
export const WORLD_STORY_DRAFT = {
  'drei-tore': {
    before: [
      { speaker: 'volk', mood: 'froh', text: 'Hier am Orakel wohnt das Quellenvolk. Es macht Krüge und deutet, was die Quelle zeigt. Aber sie ist trüb, seit es klopft.' },
      { speaker: 'volk', mood: 'froh', text: 'Halte die Horde von der Quelle fern, dann kann Selandra wieder hineinsehen.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Ich bin Selandra, ich sehe, was verborgen ist. Du sollst die Wahrheit erfahren, auch wenn Brontar mir das nie verzeiht.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Aber die Quelle spricht nur zu Siegern. Und Zerberus, der Hund mit drei Köpfen, bewacht sie gut.' },
    ],
  },
  echo: {
    after: [
      { speaker: 'selandra', mood: 'ruhig', text: 'Orogas war größer als wir alle, und wir bekamen Angst. Er hat uns nie etwas getan. Wir haben ihn trotzdem ausgesperrt.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Heute Nacht bricht der Riegel am Tor. Brontar will, dass du Orogas zurückschlägst.' },
      { speaker: 'alva', mood: 'olivenhain-nachdenklich', text: 'Und was willst du, Selandra?' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Dass du selbst entscheidest.' },
    ],
  },
  'pruefung-der-fuenf': {
    before: [
      { speaker: 'volk', mood: 'froh', text: 'Die Wolkenhirten leben gleich unter dem Tor. Nachts hören sie das Klopfen. Es klingt nicht wütend, es klingt einsam.' },
      { speaker: 'volk', mood: 'froh', text: 'Ihre Kinder klopfen manchmal zurück. Verrate das bitte nicht Brontar.' },
      { speaker: 'brontar', mood: 'ernst', text: 'Du hast unsere Geschenke genommen. Jetzt halte das Tor, für immer.' },
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Nein. Er will doch nur nach Hause. Gegen ihn bauen wir keinen einzigen Turm.' },
      { speaker: 'chionea', mood: 'ruhig', text: 'Dann seid ihr unsere Gegner. Es tut mir leid, Kind.' },
      { speaker: 'pyrrheus', mood: 'froh', text: 'Na gut, dann wird gekämpft! Besiegt unsere Wesen, dann dürft ihr den Riegel selbst öffnen.' },
    ],
  },
  orogas: {
    after: [
      { speaker: 'selandra', mood: 'ruhig', text: 'Es ist entschieden, Brontar. Mach auf. Wir haben lange genug Angst gehabt.' },
      { speaker: 'orogas', mood: 'gemuetlich', text: 'Oh. Ihr habt aufgemacht. Ich hatte mir so viele böse Sätze überlegt, und jetzt fällt mir keiner mehr ein.' },
      { speaker: 'brontar', mood: 'ernst', text: '… Dein Stuhl steht noch. Ich habe es nie geschafft, ihn wegzuräumen.' },
      { speaker: 'anemor', mood: 'froh', text: 'Er weint! Brontar weint! Schnell, Hermion, schreib das auf!' },
      { speaker: 'hermion', mood: 'froh', text: 'Endlich eine Nachricht, die ich gern überbringe: Sechs Götter sitzen wieder an einem Tisch.' },
      { speaker: 'volk', mood: 'froh', text: 'Die Steine sind still, die Quelle ist klar, und heute wird gefeiert!' },
      { speaker: 'volk', mood: 'froh', text: 'Und die Kinder haben einen neuen Nachbarn. Er ist sehr groß und sehr schüchtern.' },
      { speaker: 'alva', mood: 'olivenhain-jubelnd', text: 'Deine Türme haben das Tor nicht bewacht, du hast es geöffnet. Ich bin so stolz auf dich.' },
      { speaker: 'brontar', mood: 'ernst', text: 'Wir haben dich benutzt, und du hast uns trotzdem geholfen. Dafür bekommst du, was noch kein Mensch bekam.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Alva, halte deine Laterne hoch. Jeder von uns gibt einen Funken hinein. Dieses Götterlicht zeigt Wege, die sonst niemand findet.' },
      { speaker: 'orogas', mood: 'gemuetlich', text: 'Von mir auch einen. Als ich draußen stand, hat manchmal jemand zurückgeklopft. Von weit hinter dem Meer.' },
      { speaker: 'alva', mood: 'olivenhain-staunend', text: 'Schau, die Flamme neigt sich nach Westen, ganz ohne Wind. Ich glaube, da wartet jemand auf uns.' },
    ],
  },
};

// Tafeln eines Zeitpunkts in Akt I und III: ein einzelner Text (mit voices) oder schon eine Liste.
export function storyTiles(id, moment) {
  const entry = WORLD_STORY[id] ?? WORLD_STORY_DRAFT[id];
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
      { speaker: 'glimmer', mood: 'schlaefrig', text: 'Mmh … danke, kleines Tor, das war ein böser Traum. Das Siegel ist heil, nur ein kleiner Riss ist geblieben. Hörst du das Klopfen auch, Alva?' },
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
