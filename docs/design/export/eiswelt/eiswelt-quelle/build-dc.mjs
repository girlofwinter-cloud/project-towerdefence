// Baut die Zeichenflächen (Boards) Main.dc.html (Normal) und Albtraum.dc.html für Claude Design aus Szene, Positionen und Asset-URLs.
// Aufruf: node build-dc.mjs <ausgabeordner/project> ; die Asset-IDs stehen unten (Upload in die Fläche).
import fs from 'node:fs';
import { OBST, WATER_TILES, pathSet, blockedSet } from './boden.mjs';
const outDir = process.argv[2];
const ids = { scene: '3402dde8fac3ba89ea160f461444724b', 'scene-nm': '69ab88f94002259b31c9e40217073732', eisglitzer: '4b01ca760eceb27aa8394fdb2790ff2e', 'fahne-frost': '210a1bad8e4c2f1e88e42f520c2337d7', flamme: '80f457783fefc4815c89dbde5a9919f8', moewe: '598aaff267a308757180dc27746baf4b', orca: '2f9ae0a94987d65d5db5dfb30b56b912', 'rauch-faden': 'b12d1c5da85c02f4d1495b0ce4d729e1', 'augenpaar-eis': '6e9a802899852fcf050bec56e0947285', eisgeist: 'cb52805523c79c109328eb902a748a17', 'flamme-kalt': 'a58930d65f0a79e7633b2e5d5f20581f', 'fledermaus-eis': 'aab71858fdae652369d9e77737db624d', frostfunke: '3557073cab27d50fe95675fe673bc7d3', 'nebel-band-eis': 'c98a1871d447cac17263934982661bba', 'rauch-faden-nacht': 'f67c7cb2d74fb8e48cdd4989c9b4511d' };
const url = Object.fromEntries(Object.entries(ids).map(([k, v]) => [k, '/_blob/' + v]));
const P = pathSet(), free = 280 - P.size - blockedSet().size - 1;
const rep = (s, a, b) => { if (!s.includes(a)) throw new Error('Ersetzung fehlt: ' + a.slice(0, 60)); return s.replace(a, b); };
const KEYF = '@keyframes flacker{0%{transform:scale(1,1)}100%{transform:scale(0.94,1.16)}}\n@keyframes tauchen{0%{opacity:0;transform:translate(-30px,12px)}10%{opacity:1;transform:translate(-24px,0)}70%{opacity:1;transform:translate(16px,-1px)}82%{opacity:0;transform:translate(22px,12px)}100%{opacity:0;transform:translate(30px,12px)}}\n.a-flacker{animation:flacker 0.55s ease-in-out infinite alternate}\n.a-tauchen{animation:tauchen 12s linear infinite}\n';
function build(nm) {
  const M = JSON.parse(fs.readFileSync(new URL(nm ? '../../eiswelt-albtraum/eiswelt-albtraum-motion.json' : '../eiswelt-motion.json', import.meta.url), 'utf8'));
  const D = { path: [...P], obst: OBST, water: WATER_TILES.map((p) => p.join(',')), flags: ['0,10'], pos: M.positionen.map((p) => ({ figur: p.figur, x: p.x, y: p.y, klasse: p.klasse, scale: p.scale, phase_s: p.phase_s, periode_s: p.periode_s })), url };
  let t = fs.readFileSync(nm ? 'dc-template-a.html' : 'dc-template-n.html', 'utf8');
  t = rep(t, '<title>' + (nm ? 'Wiese Albtraum, Variante 1' : 'Wiese neu, Variante 1') + '</title>', '<title>' + (nm ? 'Eiswelt Albtraum, Variante 1' : 'Eiswelt neu, Variante 1') + '</title>');
  t = rep(t, '.a-wave{', KEYF + '.a-wave{');
  t = rep(t, '>' + (nm ? 'Wiese Albtraum, Variante 1: Der Fluch von Lindenbach' : 'Wiese neu, Variante 1: Aufbruch in Lindenbach') + '<', '>' + (nm ? 'Eiswelt Albtraum, Variante 1: Die Ewige Nacht von Frostmark' : 'Eiswelt neu, Variante 1: Eishafen Frostmark') + '<');
  t = rep(t, 'alt="Szene ' + (nm ? 'Wiese Albtraum' : 'Wiese neu') + '"', 'alt="Szene Eiswelt' + (nm ? ' Albtraum' : '') + '"');
  t = rep(t, nm ? 'background: #4d7468;' : 'background: #86c64c;', nm ? 'background: #59689f;' : 'background: #e6f2f9;');
  if (nm) t = rep(t, 'background: #1f2a36; font-family: system-ui, sans-serif; color: #e6efe9', 'background: #1c2440; font-family: system-ui, sans-serif; color: #e6efe9');
  else t = rep(t, 'background: #f3ead2;', 'background: #e9f1f7;');
  t = rep(t, "const periods = {", "const periods = { flacker: 0.55, tauchen: 12, ");
  // Info-Text und Geschichte
  const info = `Raster: blau = Weg (${P.size} Kacheln), rot = die ${blockedSet().size} Hindernis-Kacheln (Der Alte Berg [1..2,0..1]+[2,2], Kristallgrotte [0..1,4..5], Tannenhain [6..7,3]+[6,4], Käptns Loch [11..12,3..4], Robbenfelsen [15..16,5], Hundeschlitten [11..12,9], Frostbrecher [6..8,11..12], Fasslager [9,12], Eisernte [16,12], Frostfeuer [19,3], Wachhütte [19,5]), türkis = Hafenbucht (offenes Wasser, 8 Kacheln [17..19,11..13]), magenta = Wellenfahne [0,10]. ${free} freie Bauplätze. Weg und Fahnenkachel unverändert; die Hindernis-Kacheln sind ein Vorschlag, der Mensch entscheidet die Logik nach dem Spieltest.${nm ? ' Albtraum: gleiche Hindernisse, gleicher Weg; Schalter Referenz Normal zeigt die Normal-Szene an derselben Stelle (ohne Bewegung).' : ''}`;
  t = t.replace(/info: '[^']*'/, () => "info: '" + info.replace(/'/g, '&#39;') + "'");
  const story = nm
    ? 'Die Ewige Nacht von Frostmark: Die Polarnacht ist nicht mehr gewichen. Das Frostfeuer am Tor brennt nur noch kalt und blau, die Mannschaft der Frostbrecher, ein Eisfischer und halb Frostmark stehen im Eis. Über die Eisstraße kommen die Eiskobolde aus einem Frostportal im Packeis; Eisaugen blinzeln im Alten Berg, Eisgeister treiben durch den Schneesturm, nur wenige Fenster sind noch warm. Wer das Tor hält, hält die letzte Wärme der Küste.'
    : 'Eishafen Frostmark: Der Winter hat die Bucht zugefroren, die Frostbrecher steckt im Packeis fest und die Fischer laden den Fang auf Schlitten. Über die Eisstraße im Westen rutschen die Eiskobolde heran, denen das Glatteis noch mehr Tempo gibt; ein umgekippter Schlitten, verstreuter Fang, ein warnendes Schild und der fliehende Fischer zeigen den Eingang. Wer das Frostmark-Tor hält und das Frostfeuer am Brennen hält, rettet Fang und Flotte.';
  t = rep(t, '__STORY__', story.replace(/'/g, '&#39;'));
  t = rep(t, '__DATA__', JSON.stringify(D));
  if (nm) {
    t = rep(t, "'nebel-band': [[0, 0, 150, 15, '#d8fff0', 0.074], [-34, -4, 104, 11, '#bdf3df', 0.081], [46, 4, 88, 10, '#d8fff0', 0.074], [-6, 1, 58, 7, '#eafff6', 0.066]], 'nebel-band-duenn': [[0, 0, 150, 15, '#d8fff0', 0.027], [-34, -4, 104, 11, '#bdf3df', 0.029], [46, 4, 88, 10, '#d8fff0', 0.027], [-6, 1, 58, 7, '#eafff6', 0.024]]", "'nebel-band-eis': [[0, 0, 150, 15, '#c6dcff', 0.074], [-34, -4, 104, 11, '#b4cdf8', 0.081], [46, 4, 88, 10, '#c6dcff', 0.074], [-6, 1, 58, 7, '#dde9ff', 0.066]]");
    t = t.replace(/label: 'Referenz Normal \(Wiese neu\)'/, "label: 'Referenz Normal (Eiswelt neu)'");
    t = t.replace("D.url.normal", "D.url.scene").replace("D.url.scene : D.url.scene", "D.url.scene : D.url['scene-nm']");
  }
  return { t, D };
}
fs.mkdirSync(outDir, { recursive: true });
const N = build(false), A = build(true);
fs.writeFileSync(outDir + '/Main.dc.html', N.t);
fs.writeFileSync(outDir + '/Albtraum.dc.html', A.t);
fs.writeFileSync(outDir + '/canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Eiswelt neu – Variante 1', launch: { view: 'canvas' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 1010, title: 'Eiswelt neu, Variante 1: Eishafen Frostmark', is_interactive: true }, 'Albtraum.dc.html': { x: 1360, y: 0, w: 1280, h: 1010, title: 'Eiswelt Albtraum: Die Ewige Nacht von Frostmark', is_interactive: true } }, order: ['Main.dc.html', 'Albtraum.dc.html'], notes: {}, designSystems: [] }, null, 1));
console.log('Weg', P.size, 'Bauplätze', free, 'Pos N/A', N.D.pos.length, A.D.pos.length, 'bytes', N.t.length, A.t.length);
