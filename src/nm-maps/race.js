// B-268/B-269: Grand-Prix-Ring, nur Normal-Look (kein Albtraum, MAPS.race.noNightmare). Bauvorlage docs/design/elemente/Karte-Rennstrecke.md.
// Rand-Deko (Tribünen, Ampel, Zielbogen, Rennleitung, Garagen, Boxengasse, Landeplatz, Posten) aus src/painted-race.js;
// die bewegten Teile (Fahnentücher, Rotor, Ampel-Lampen, Rotlicht, springende Köpfe, Grillrauch) fehlen dort und kommen hier.
import { MAPS, TILE, PAINTED_STYLE, RACE_DECO as RD } from '../config.js';
import { raceCrowd, raceDecoParts, raceDecoSvg, raceMarks } from '../painted-race.js';

const K = TILE / PAINTED_STYLE.unit; // Entwurfs-px -> Spiel-px
const r1 = (n) => Math.round(n * 10) / 10;
const g = ([x, y]) => [r1(x * K), r1(y * K)];
const C = MAPS.race.theme.painted.race;

// Springende Köpfe in Spiel-px mit Hemd und Haut (gleicher Zufall wie die Tribünen im Rasterbild)
const { heads, cheer } = raceCrowd();
const CHEER = cheer.map((i) => [...g([heads[i].x, heads[i].y]), C.shirts[heads[i].shirt], C.skins[heads[i].skin]]);
const MARSHALS = RD.marshals.map(([x, y]) => g([x + RD.marshalPivot[0], y + RD.marshalPivot[1]]));
const CONTROL_FLAG = [g([RD.control.mastX, RD.control.mastTop])];
const ROTOR = [g([RD.pad.heli[0], RD.pad.heli[1] - 30 * RD.pad.scale])]; // Nabe: Rumpfmitte + (0, -30) im Hubschrauber-Maßstab
const BEACON = [g(RD.control.beacon)];
const GRILL = [g([RD.grill.at[0], RD.grill.at[1] - RD.grill.size[1]])];
const S = RD.smoke, FF = RD.fanFlag, CF = RD.controlFlag;
const PENNANT = [14 * K, 11 * K]; // Tuch der Posten (Vorlage 14 x 11 Entwurfs-px)

export default {
  // Bewegung im Normal-Look, Reihenfolge = Wichtigkeit; Summe Desktop 42, Handy 20 (Vorlage „Zustände“)
  day: [
    { kind: 'lamp', count: [1, 1], color: C.lampRed, at: [raceMarks().lamp] },                     // Startampel
    { kind: 'flutter', count: [4, 4], shape: 'pennant', w: r1(PENNANT[0]), h: r1(PENNANT[1]), colors: RD.marshalFlags, at: MARSHALS },
    { kind: 'flutter', count: [1, 1], shape: 'karo', w: CF.w, h: CF.h, tip: CF.tip, color: [C.line, C.karoDark], at: CONTROL_FLAG },
    { kind: 'spin', count: [1, 1], color: C.steel, at: ROTOR },                                     // Rotor (Blätter quer)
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
