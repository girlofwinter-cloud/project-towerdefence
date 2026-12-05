// B-268/B-269: Grand-Prix-Ring, Normal-Look nach Bauvorlage docs/design/elemente/Karte-Rennstrecke.md.
// B-277: Albtraum auf dem Ring spielbar. B-278: Nacht-Boden mit Lichtinseln, Flutlichtmasten, Reflektoren und Zielbogen
// mit Lichterkette (Bauvorlage Karte-GrandPrixRing-Albtraum, Maße RACE_NIGHT, Zeichnen in src/painted-race.js).
// Rand-Deko (Tribünen, Ampel, Zielbogen, Rennleitung, Landeplatz, Posten) aus src/painted-race.js;
// die bewegten Teile (Fahnentücher, Rotor, Ampel-Lampen, Rotlicht, springende Köpfe, Grillrauch) fehlen dort und kommen hier.
import { MAPS, TILE, PAINTED_STYLE, RACE_DECO as RD, RACE_NIGHT } from '../config.js';
import { raceCrowd, raceDecoParts, raceDecoSvg, raceMarks, raceNightOverSvg, raceNightDecoSvg, raceReflectors, raceNightParts, raceNightMarks, raceIsland, raceCone, raceMastAngle } from '../painted-race.js';

const K = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Spiel-px
const r1 = (n) => Math.round(n * 10) / 10;
const g = ([x, y]) => [r1(x * K), r1(y * K)];
const C = MAPS.race.theme.painted.race;

// Springende Köpfe in Spiel-px mit Hemd und Haut (gleicher Zufall wie die Tribünen im Rasterbild)
const { heads, cheer } = raceCrowd();
const CHEER = cheer.map((i) => [...g([heads[i].x, heads[i].y]), C.shirts[heads[i].shirt], C.skins[heads[i].skin]]);
const MARSHALS = RD.marshals.map(([x, y]) => g([x + RD.marshalPivot[0], y + RD.marshalPivot[1]]));
const CONTROL_FLAG = [g([RD.control.x, RD.control.mastTop])];
const ROTOR = [g([RD.pad.heli[0], RD.pad.heli[1] - 30 * RD.pad.scale])]; // Nabe: Rumpfmitte + (0, -30) im Hubschrauber-Maßstab
const BEACON = [g(RD.control.beacon)];
const GRILL = [g([RD.grill.at[0], RD.grill.at[1] - RD.grill.size[1]])];
const S = RD.smoke, FF = RD.fanFlag, CF = RD.controlFlag;
const PENNANT = [14 * K, 11 * K]; // Tuch der Posten (Vorlage 14 x 11 Entwurfs-px)

// B-278: Boden wie die Wiese im Albtraum (nm-meadow-1..3, Flecken), kein Licht der Palette (lit/sun aus), Mähmuster wie Tag;
// Weg wie Tag bis auf die Rille (nm-meadow-path-groove), Curbs, Kies und Deko in Tag-Farben (die Dunkelheit liegt darüber).
// Nachtfarben: race-night-shade, -lamp, -lamp-glow, -bank, -bulb, necro-glow-2 (Neon), gold (Schein der Birnen)
const NIGHT = {
  ground: ['#6e927c', '#476a5e', '#34504e'],
  mottle: [0.05, 0.10, 0.14], mottleOpacity: 0.7,
  litOpacity: 0, sunAlpha: [0, 0],
  dotKind: 'tuft', dots: ['rgba(143,181,154,0.7)'], // race-night-tuft α 0,7
  path: ['#1f302c', '#2b1a10', '#f6f1e4', '#5a5e68', '#6c707a'],
  race: { ...C, night: { shade: '#0c1330', lamp: '#fffbe0', glow: '#fff1c0', bank: '#2e2c38', bulb: '#fff6c8', neon: '#ff5fd0', gold: '#f2c14e',
    // B-279 Rand: race-night-stand, -stand-line, -roof, -led, -screen, -crowd-shade, -figure, -pad-light, -lamp-hi;
    // nm-rim-a (Handy-Schein), nm-warm-light (Fenster), cream, race-line, race-lamp-red, ice-b, hp-good (Banden, Landeplatz)
    stand: '#2a2840', standLine: '#3a3858', roof: '#1c1b2a', led: '#14122a', screen: '#241a44', crowdShade: '#120f24', figure: '#3a3044',
    padLight: '#c8ffb0', lampHi: '#ffd0c8', rimA: '#e8f4ff', warm: '#ffe2a0', cream: '#fff3d2', line: '#f6f1e4', red: '#ff4a3a',
    iceB: '#8fd8f2', good: '#74d048' } },
};
const REFLECTORS = raceReflectors(MAPS.race.waypoints);

// B-280 Bewegung (Spiel-px): Mastköpfe, Flackermast 4 (Kegel als Sprite), Dachlampen links, Dunst über Inseln 1, 3, 4
const RN = RACE_NIGHT, N = NIGHT.race.night;
const HEADS = RN.masts.map((m) => g(m.head));
const M4 = RN.masts[4], I4 = raceIsland(M4.island);
const FLICKER_CONE = { pts: raceCone(M4).map(g), from: g(M4.head), to: g([I4.x, I4.y]), stops: RN.cone.stops, color: N.glow, blur: r1(RN.cone.blur * K) };
const ROOF = Array.from({ length: RN.stand.lamps[2] }, (_, i) => g([(RN.stand.roof[0] + RN.stand.roof[1]) / 2, RN.stand.lamps[0] + i * RN.stand.lamps[1]]));
const HAZE = RN.fog.islands.map((i) => { const t = raceIsland(i); return g([t.x, t.y]); });
// Farben des Rennwagens: necro-glow-2, race-night-bank, race-night-screen, cream, race-line, race-tire, race-lamp-red, race-night-lamp
const CAR = { neon: N.neon, bank: N.bank, screen: N.screen, cream: N.cream, line: N.line, tire: C.tire, red: C.lampRed, lamp: N.lamp };

export default {
  // B-278: Nacht-Boden; Tag-Deko liegt unter der Dunkelheit (svgOver), Rand nachts (B-279), Masten und Zielbogen darüber (svgDeco),
  // Hindernisse (Reifenstapel) stehen als Figuren ohnehin über beiden
  painted: NIGHT,
  mow: true,
  frame: { big: [], mid: [] },
  noCliffs: true,
  svgOver: (sc, c) => (sc.race ? raceNightOverSvg(c, REFLECTORS) : ''),
  svgDeco: (sc, c) => (sc.race ? raceNightDecoSvg(c) : ''),
  // B-279: Rand-Reserve ohne Tag-Tribüne, Posten und Grill, dazu Nacht-Tribüne, Videowand und Masten
  reserve: raceDecoParts().filter((p) => !['stand', 'marshal', 'grill'].includes(p.kind)).map((p) => p.box)
    .concat(RACE_NIGHT.reserve, raceNightParts().filter((p) => p.kind === 'mast').map((p) => p.box)),
  // Marken (Spiel-px) für die Bewegung (B-280): phone = Handys, lamp = Ampel, beacon = Rotlicht, masts = Mastköpfe
  marks: () => raceNightMarks(),
  // B-280: Bewegung nach Wichtigkeit, Summe Desktop 24, Handy 15 (Vorlage Teil B-280, dazu Karo-Fahne der Rennleitung). Wiederverwendet: lamp, beacon
  // (jetzt mit Schein), pulse, twinkle, fog (feste Mitten); neu: flicker, car (render-nightmare.js)
  motion: [
    { kind: 'lamp', count: [1, 1], color: C.lampRed, glow: RN.lampGlow, at: [raceMarks().lamp] },                       // Startampel
    { kind: 'beacon', count: [1, 1], color: C.lampRed, r: RN.beacon.r, glow: RN.beacon.glow, glowAlpha: RN.beacon.glowAlpha, at: BEACON }, // Rotlicht
    { kind: 'flutter', count: [1, 1], shape: 'karo', w: CF.w, h: CF.h, tip: CF.tip, color: [C.line, C.karoDark], at: CONTROL_FLAG }, // Karo-Fahne am Mast der Rennleitung (Mensch 05.12.)
    { kind: 'flicker', count: [1, 1], color: N.glow, bank: N.bank, spark: '#fff6a8', angle: r1(raceMastAngle(M4)), scale: r1(K * 1000) / 1000, cone: FLICKER_CONE, at: [HEADS[4]] }, // Mast 4, Funken bolt
    { kind: 'car', count: [1, 1], colors: CAR },                                                                                 // Neon-Rennwagen
    { kind: 'pulse', count: [1, 1], color: N.glow, r: RN.glow.r, base: RN.glow.base, alpha: RN.glow.alpha, period: RN.glow.period, at: [HEADS.slice(0, 4)] }, // Lampenschein Masten 0-3
    { kind: 'pulse', count: [1, 1], color: N.glow, r: RN.roofGlow.r, base: RN.roofGlow.base, alpha: RN.glow.alpha, period: RN.glow.period, at: [ROOF] },    // Dachlampen links
    { kind: 'twinkle', count: [14, 6], color: N.rimA, alpha: RN.phones.alpha, period: RN.phones.period, on: 'phone' },        // Handys, Blitzlicht
    { kind: 'fog', count: [3, 2], color: '#d8e0e8', rx: RN.fog.rx, ry: RN.fog.ry, alpha: RN.fog.alpha, at: HAZE },           // Dunst (race-night-haze)
  ],
  // B-280: Randschein um Türme und Gegner (race-night-halo), nur Albtraum-Look dieser Karte
  halo: RN.halo,
  // Bewegung im Normal-Look, Reihenfolge = Wichtigkeit; Summe Desktop 42, Handy 20 (Vorlage „Zustände“)
  day: [
    { kind: 'lamp', count: [1, 1], color: C.lampRed, at: [raceMarks().lamp] },                     // Startampel
    { kind: 'flutter', count: [4, 4], shape: 'pennant', w: r1(PENNANT[0]), h: r1(PENNANT[1]), colors: RD.marshalFlags, at: MARSHALS },
    { kind: 'flutter', count: [1, 1], shape: 'karo', w: CF.w, h: CF.h, tip: CF.tip, color: [C.line, C.karoDark], at: CONTROL_FLAG },
    { kind: 'spin', count: [1, 1], color: C.steel, blade: RD.pad.blade, at: ROTOR },                                     // Rotor (Blätter quer)
    { kind: 'beacon', count: [1, 1], color: C.lampRed, at: BEACON },                               // Rotlicht Rennleitung
    { kind: 'cheer', count: [24, 8], at: CHEER },                                                   // Publikum springt
    { kind: 'flutter', count: [8, 3], w: FF.w, h: FF.h, pole: FF.pole, colors: C.teams.concat(C.heart, C.ads[0], C.shirts[7]), at: RD.fanFlags.map(g) },
    { kind: 'smoke', count: [2, 1], color: S.color, alpha: S.alpha, r: S.r, lift: S.lift, period: S.period, hideStill: true, at: GRILL.concat(GRILL) },
  ],
  daySvgDeco: (sc, c) => (sc.race ? raceDecoSvg(c) : ''),
  // Rechtecke der Rand-Deko (Entwurfs-px): dort wachsen keine Randbäume
  dayReserve: raceDecoParts().map((p) => p.box),
  // Marken (Spiel-px): crowd = springende Köpfe (fehlen im Rasterbild), lamp = Lampen der Startampel
  dayMarks: () => raceMarks(),
};
