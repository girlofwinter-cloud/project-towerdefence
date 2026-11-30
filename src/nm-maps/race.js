// B-268: Grand-Prix-Ring, nur Normal-Look (kein Albtraum, MAPS.race.noNightmare). Bauvorlage docs/design/elemente/Karte-Rennstrecke.md.
// Rand-Deko (Tribünen, Ampel, Zielbogen, Rennleitung, Garagen, Boxengasse, Landeplatz, Posten) aus src/painted-race.js.
// Bewegung (Fahnentücher, Rotor, Ampel, Rotlicht, springende Köpfe, Grillrauch) folgt in B-269 über day.
import { raceDecoParts, raceDecoSvg, raceMarks } from '../painted-race.js';

export default {
  day: [],
  daySvgDeco: (sc, c) => (sc.race ? raceDecoSvg(c) : ''),
  // Rechtecke der Rand-Deko (Entwurfs-px): dort wachsen keine Randbäume
  dayReserve: raceDecoParts().map((p) => p.box),
  // Marken (Spiel-px): crowd = springende Köpfe (fehlen im Rasterbild), lamp = Lampen der Startampel
  dayMarks: () => raceMarks(),
};
