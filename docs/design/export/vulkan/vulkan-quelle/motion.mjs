// Bewegungsdaten Vulkan: Klassen, Figuren, Positionen, Lichter, Effekte, Hindernisse. node motion.mjs <ausgabeordner>
import fs from 'node:fs';
import { build } from './scene.mjs';
import { stromCl } from './rand.mjs';
import { OBST, LAVA_RIVER, LAVA_POOLS, BRIDGES, FLAGS, lavaTiles, blockedSet, pathSet } from './boden.mjs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true });
const K = JSON.parse(fs.readFileSync(new URL('../../kuestenwacht/animationen.json', import.meta.url), 'utf8'));
const re = (k) => ({ ...K[k], quelle: `wiederverwendet: Küstenwacht animationen.json, Klasse ${k}` });
const klassenAlle = {
  rise: re('rise'), glitzer: re('glitzer'),
  flacker: { periode: 0.55, bewegung: 'Maßstab (1,1) -> (0.94,1.16), hin und zurück, ease-in-out', pivot: 'Fuß der Figur (0,0)', quelle: 'wiederverwendet: Eiswelt motion.json Klasse flacker (hier nicht benutzt)' },
  funke: { periode: 4, bewegung: 'linear: Deckkraft 0 -> 1 (bei 20 %) -> 0; Verschiebung (0,0) -> (10,-34) px; leichtes Schwingen x +-3 px', pivot: 'Mitte', quelle: 'NEU: Glutfunke steigt von der Lava auf' },
  atmen: { periode: 3.6, bewegung: 'Maßstab y 1 -> 1.035 und x 1 -> 0.99, hin und zurück, ease-in-out', pivot: 'Unterkante der Figur (0,26)', quelle: 'NEU: Drache atmet' },
  kopf: { periode: 10, bewegung: 'Drehung um den Halsansatz (0,0): 0 % 0 Grad; 4 % 0; 8 % -9 (Kopf hebt sich); 28 % -9; 38 % +1; 60 % -2; 80 % +2; 100 % 0; ease-in-out', pivot: 'Halsansatz (0,0)', quelle: 'NEU: Kopf hebt sich vor dem Feuerstoss und senkt sich danach' },
  schwanz: { periode: 3.4, bewegung: 'Drehung um die Wurzel (0,0): -7 Grad -> +7 Grad, hin und zurück, ease-in-out', pivot: 'Schwanzwurzel (0,0)', quelle: 'NEU: Schwanz schwingt' },
  fluegel: { periode: 5, bewegung: 'Drehung um die Schulter (0,0): 0 -> -7 -> +3 -> 0 Grad (langsames Anheben und Falten), ease-in-out', pivot: 'Schulter (0,0)', quelle: 'NEU: Flügel hebt sich leicht' },
  feuerstoss: { periode: 10, bewegung: 'Schleife: 0-6 % Deckkraft 0, Maßstab 0.2; 6-20 % Deckkraft 1, Maßstab 0.2 -> 1; 20-30 % Maßstab 1 <-> 1.06 (flackern), Deckkraft 1; 30-40 % Deckkraft 1 -> 0, Maßstab 1 -> 0.8; 40-100 % Deckkraft 0. Figur wird um Winkel `rot` gedreht (Grad, im Uhrzeigersinn)', pivot: 'Mund (0,0)', quelle: 'NEU: Feuerstoss des Drachen alle 10 s, ca. 3 s sichtbar' },
  ringe: { periode: 3, bewegung: 'Schleife: Maßstab 0.3 -> 2.4 und Deckkraft 0.9 -> 0, linear; drei Ringe mit phase_s 0, 1, 2 (negative Verzögerung) ergeben ständig ausbreitende Ringe am Einlauf', pivot: 'Mitte (0,0)', quelle: 'NEU: Glutringe breiten sich am Stromeinlauf im See aus' },
  puff: { periode: 10, bewegung: 'Schleife: 0-5 % Deckkraft 0; 5 % Deckkraft 0.9; 5-45 % linear Verschiebung (0,0) -> (14,-34) px, Maßstab 0.6 -> 1.5, Deckkraft 0.9 -> 0; 45-100 % Deckkraft 0. phase_s versetzt zweite Wolke (4,5 s)', pivot: 'Nüster (0,0)', quelle: 'NEU: Rauchwölkchen aus den Nüstern nach dem Feuerstoss und dazwischen' },
};
const herkunft = {
  'rauch-faden': ['Index 2 (Küstenwacht figures/rauch-faden.svg)', 'Kraterrand / Schlot (0,0)', 'rise'],
  'gold-glanz': ['neu (gelber Vierzack, Hof, wie eisglitzer 2h in Gold)', 'Mitte', 'glitzer'],
  'glut-funke': ['neu (Glutpunkt mit Hof)', 'Mitte', 'funke'],
  'drache-koerper': ['neu', 'Körpermitte (0,0), Unterkante y 26', 'atmen'], 'drache-kopf': ['neu', 'Halsansatz (0,0)', 'kopf'], 'drache-schwanz': ['neu', 'Schwanzwurzel (0,0)', 'schwanz'], 'drache-fluegel': ['neu', 'Schulter (0,0)', 'fluegel'],
  'feuer-stoss': ['neu', 'Mund (0,0), Flamme zeigt nach +x', 'feuerstoss'], 'rauch-puff': ['neu', 'Nüster (0,0)', 'puff'], 'glut-ring': ['neu (Ellipse 14x6, Linie hell)', 'Mitte (0,0)', 'ringe'],
};
const S = build();
const used = [...new Set(S.anims.map((a) => a.figur))];
const figuren = Object.fromEntries(used.map((n) => [n, { datei: `vulkan-figures/${n}.svg`, herkunft: herkunft[n][0], anker: herkunft[n][1], klasse: herkunft[n][2] }]));
const klassen = Object.fromEntries(Object.entries(klassenAlle).filter(([k]) => S.anims.some((a) => a.klasse === k)));
// Lava träge: Glanzlinien (mehrere Strähnen) entlang des Flusses; der Renderer zeichnet gestrichelte helle Linien und schiebt den Strich-Versatz
const rc = S.river.filter((p) => p.y > 52 && p.y < 660);
const strang = (off, sw, dash, tempo, farbe, op) => {
  const pts = []; for (let i = 0; i < rc.length; i += 3) { const a = rc[Math.max(0, i - 1)], b = rc[Math.min(rc.length - 1, i + 1)]; const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1; pts.push([Math.round((rc[i].x - (b.y - a.y) / tl * off) * 10) / 10, Math.round((rc[i].y + (b.x - a.x) / tl * off) * 10) / 10]); }
  return { punkte: pts, breite: sw, strich: dash, tempo_px_s: tempo, farbe, deckkraft: op };
};
const sc = stromCl();
const strom = (off, sw, dash, tempo, farbe, op) => { const pts = []; for (let i = 0; i < sc.length; i += 3) { const a = sc[Math.max(0, i - 1)], b = sc[Math.min(sc.length - 1, i + 1)]; const tl = Math.hypot(b.x - a.x, b.y - a.y) || 1; pts.push([Math.round((sc[i].x - (b.y - a.y) / tl * off) * 10) / 10, Math.round((sc[i].y + (b.x - a.x) / tl * off) * 10) / 10]); } return { name: 'Lavastrom Feuerberg zum Glutsee', punkte: pts, breite: sw, strich: dash, tempo_px_s: tempo, farbe, deckkraft: op }; };
const strombahn = sc.filter((p) => p.y > -5).map((p) => [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10]);
const lavaGlint = {
  hinweis: 'Lava fließt träge, aber deutlich sichtbar. Zwei Schichten, beide Pfade offene Linien in Rahmen-px, Richtung = Punktreihenfolge. (1) straehnen: gestrichelte helle Linien, setLineDash(strich), lineDashOffset = -(t * tempo_px_s) mod (strich[0] + strich[1]) (Striche wandern in Punktrichtung), lineCap round. (2) lavaBaender: helle Bänder wandern als Köpfe entlang des Pfades: Kopfposition s_k = (t * tempo_px_s + k * abstand_px) mod Gesamtlänge; gezeichnet wird der Teilpfad von s_k - laenge_px bis s_k mit Breite breite_px; Deckkraft steigt zum Kopf linear von 0 auf deckkraft. Beim Strom (Name "Lavastrom Feuerberg zum Glutsee") laufen die Bänder vom Krater bis in den See hinein und beginnen dann wieder oben. Linien liegen innerhalb der Lavabreite (Versatz +-8 px), nie über Weg oder Nachbarkacheln. prefers-reduced-motion: Linien und Bänder stehen still (Bänder entfallen).',
  straehnen: [strom(0, 2.6, [14, 22], 26, '#fff0b0', 0.95), strom(2.4, 1.6, [8, 20], 34, '#ffe58a', 0.85), strang(-7, 2.4, [14, 26], 22, '#ffe58a', 0.9), strang(0, 3, [20, 40], 18, '#fff0b0', 0.95), strang(6, 2.2, [10, 30], 26, '#ffe58a', 0.9), strang(-2, 1.6, [7, 22], 32, '#ffffff', 0.7)],
  lavaBaender: [
    { name: 'Lavastrom Feuerberg zum Glutsee', punkte: strombahn, laenge_px: 56, abstand_px: 150, tempo_px_s: 30, breite_px: 4, farbe: '#fff4c0', deckkraft: 0.95, hinweis: 'ca. 6 Bänder gleichzeitig, bis in den See hinein' },
    { name: 'Lavafluss Spiel-Lava', punkte: rc.map((p) => [Math.round(p.x * 10) / 10, Math.round(p.y * 10) / 10]), laenge_px: 64, abstand_px: 170, tempo_px_s: 22, breite_px: 5, farbe: '#fff4c0', deckkraft: 0.85, hinweis: 'nur Optik auf der Lava, Logik unverändert' },
  ],
  einlauf: { mitte: [951, 558], hinweis: 'Stromeinlauf in den Glutsee: Figur glut-ring (3 Positionen, Klasse ringe) breitet Ringe aus; dazu leichtes Glutkräuseln durch die Bänder, die im See auslaufen' },
};
const bl = blockedSet(), P = pathSet();
const json = {
  hinweis: 'Vulkan neu, Variante 1 "Der Drachenhort von Glutfels" (Glutabend). Koordinaten in Rahmen-px des Spiels (Feldursprung 50,50; Kachel 40), Figur-Ursprung (0,0) = Anker, optional scale und rot (Grad); Figur-Kantenlänge 140 px bei scale 1. Phase = negative Verzögerung (phase_s). Klassen aus der Küstenwacht unverändert, neue Klassen stehen mit Bewegung dabei. Zeichenreihenfolge: Szene, Figuren (in Listenreihenfolge), dann Türme, Gegner, Lebensbalken, Bauvorschau. prefers-reduced-motion: Figuren stehen in der Anfangslage, Funken, Glitzer, Feuerstoss, Rauch entfallen. Handy 844: Funken und Glitzer jede zweite Position. Keine Häuser, keine Fenster- oder Laternenlichter (Mensch 11.12.).',
  szene: 'vulkan-scene.svg', bruecke: 'vulkan-bruecke.svg', ebenen: 'Zeichenreihenfolge von unten: (1) vulkan-scene.svg (Szene inkl. Lava, Brücke), (2) Fließanimation lavaGlint (straehnen, lavaBaender, einlauf), (3) vulkan-bruecke.svg (gleiche Viewbox und Lage, deckt die Brückenkachel [13,11] samt Geländern über der Animation: Bänder laufen sichtbar UNTER der Brücke durch), (4) Figuren (Drache, Funken, Ringe), (5) Türme, Gegner, Balken, Bauvorschau. Die Animation wird nirgends sonst ausgespart; Brücke immer als eigene Ebene über lavaGlint.', viewBox: '-340 -10 1580 680',
  klassen, figuren, positionen: S.anims,
  drache: { name: 'Glimmer', hinweis: 'Teile in dieser Reihenfolge zeichnen: schwanz, fluegel, koerper, kopf, feuer-stoss, rauch-puff (Positionen oben). Feuer-Takt 10 s: Kopf hebt sich (Klasse kopf), Feuerstoss 0,6 s bis 3 s (feuerstoss), Rauch (puff). Alles im Rand rechts neben dem Tor (x 825..1010, y 190..335), nie über Bauplätzen (Bauplatz [19,5] endet bei x 850, Hindernis Hort).', mundPunkt: [947, 249], feuerRichtungGrad: -80, feuerLaengePx: 56 },
  lichter: { fackeln: [], hinweis_fackeln: 'keine Fackeln, Fenster oder Laternen (Drachenhort, nur Ruinen)', lava: S.lights.lava, schatzGlanz: S.lights.glanz, feuer: S.lights.feuer, hinweis: 'Lichter nur als kleine Stimmung (Radius r in px, Deckkraft <= 0.12) um Lava und Schatz; kein Flächenlicht über Bauplätzen' },
  effekte: {
    lavaGlint,
    glut: { hinweis: 'Glut-Funken als Figur glut-funke an den Positionen (Klasse funke), zusätzlich optional Partikel aus fx-system (Funken) an den Kraterrändern', farbe: '#ffb02a' },
    asche: { hinweis: 'optional sehr wenig Ascheflocken: Farbe #8a7c78, Größe 2 bis 3,5, 8 bis 12 Stück, Tempo 6 bis 10 px/s, Deckkraft 0.35, nur im Außenrand-Bereich oben und rechts, entfällt bei reduced-motion' },
  },
  hindernisse: OBST, seeHindernis: { name: 'Glutsee (Hindernis-See, keine Spiel-Lava)', kacheln: OBST['Glutsee (Hindernis-See, keine Spiel-Lava)'], hinweis: 'nur Zeichnung und Hindernis, kein Lava-Schaden; Logik entscheidet der Mensch (evtl. später echte Lava)' }, lavaFlussKacheln: LAVA_RIVER, lavaTuempel: LAVA_POOLS, bruecken: BRIDGES, fahnenKacheln: FLAGS, bauplaetze: 280 - P.size - bl.size - lavaTiles().length - 1,
  hideReduced: ['funke', 'gold-glanz', 'glut-funke', 'feuer-stoss', 'rauch-puff'],
};
// Hindernis-Vorschlag: obstacleGroups = OBST, obstacles = Vereinigung (Heute: [1,8] [7,1] [18,8])
fs.writeFileSync(`${out}/vulkan-motion.json`, JSON.stringify(json, null, 1));
console.log('Positionen', S.anims.length, 'Figuren', used.length, 'Weg', P.size, 'Hindernisse', bl.size, 'Lava', lavaTiles().length, 'Bauplätze', json.bauplaetze);
