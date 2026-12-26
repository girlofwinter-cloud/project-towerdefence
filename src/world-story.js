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
  runentore: {
    before: [
      { speaker: 'volk', mood: 'froh', text: 'Die Steinlauscher haben ihre alten Tore geweckt. Wer hineingeht, kommt jenseits des Abgrunds wieder heraus.' },
      { speaker: 'anemor', mood: 'froh', text: 'Auch die Horde! Tippe das geladene Tor an, dann schickst du sie auf eine Ehrenrunde.' },
    ],
    after: [
      { speaker: 'volk', mood: 'froh', text: 'Die Steine sagen danke. Und sie sagen, der Berg hinter den Wolken atmet im Takt des Klopfens.' },
      { speaker: 'alva', mood: 'olivenhain-staunend', text: 'Berge atmen nicht. Oder?' },
    ],
  },
  mondspiegel: {
    before: [
      { speaker: 'volk', mood: 'froh', text: 'Hier am Orakel wohnt das Quellenvolk. Es macht Krüge und deutet, was die Quelle zeigt. Aber sie ist trüb, seit es klopft.' },
      { speaker: 'volk', mood: 'froh', text: 'Halte die Horde von der Quelle fern, dann kann Selandra wieder hineinsehen.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Ich bin Selandra, ich sehe, was verborgen ist. Du sollst die Wahrheit erfahren, auch wenn Brontar mir das nie verzeiht.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Aber die Quelle spricht nur zu Siegern. Und Zerberus, der Hund mit drei Köpfen, bewacht sie gut.' },
    ],
    after: [
      { speaker: 'selandra', mood: 'ruhig', text: 'Du hast im Mondlicht nicht weggesehen. Im Spiegel saßen sechs an unserem Tisch.' },
      { speaker: 'alva', mood: 'olivenhain-staunend', text: 'Wie in Chioneas Wasser! Wer ist der sechste?' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Geh zu den drei Toren. Die Quelle ist fast wieder klar.' },
    ],
  },
  'drei-tore': {
    before: [
      { speaker: 'selandra', mood: 'ruhig', text: 'Zerberus bewacht drei Tore zur Quelle. Sie zeigt dir, wer woher kommt, und eines kannst du verschließen.' },
    ],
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
    after: [
      { speaker: 'brontar', mood: 'ernst', text: 'Genug. Ihr habt jede Prüfung bestanden.' },
      { speaker: 'selandra', mood: 'ruhig', text: 'Dann geh zum Tor, Alva. Hör dir an, wer dort klopft.' },
    ],
  },
  orogas: {
    before: [
      { speaker: 'brontar', mood: 'ernst', text: 'Die Riegel brechen, und die Horde will sie wieder vorschieben. Lasst das nicht zu.' },
    ],
    after: [
      { speaker: 'selandra', mood: 'ruhig', text: 'Es ist entschieden, Brontar. Mach auf. Wir haben lange genug Angst gehabt.' },
      { speaker: 'orogas', mood: 'gemuetlich', text: 'Oh. Ihr habt aufgemacht. Ich hatte mir so viele böse Sätze überlegt, und jetzt fällt mir keiner mehr ein.' },
      { speaker: 'brontar', mood: 'ernst', text: '… Dein Stuhl steht noch. Ich habe es nie geschafft, ihn wegzuräumen.' },
    ],
  },
  'sechster-stuhl': {
    before: [
      { speaker: 'alva', mood: 'olivenhain-besorgt', text: 'Die Horde will auf seinen Stuhl. Setz dich mit deinen Türmen an die Tafel und halte den Platz frei.' },
    ],
    after: [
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
      { speaker: 'alva', text: 'Schau, wer da ganz allein steht: die Karawanenführerin. Am Ende hat sie uns geholfen. Komm, mal uns eine neue Fahne, diesmal ohne Krähe!' },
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
