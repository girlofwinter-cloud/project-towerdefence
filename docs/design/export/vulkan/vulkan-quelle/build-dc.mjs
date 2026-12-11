// Baut die Fläche (Main.dc.html + canvas.json) für Claude Design aus Szene, Positionen und Asset-URLs. node build-dc.mjs <ausgabeordner/project>
import fs from 'node:fs';
import { OBST, pathSet, blockedSet, lavaTiles } from './boden.mjs';
const outDir = process.argv[2];
const ids = { scene: '825ae7f4d0fb2a851ebcf8ff7d7351fb', bruecke: '0066f58bd71d9ad60e87899b1835eb61', ref: '71576b915161949cf9be690cccb5ddd0', 'drache-koerper': '67940e6f8067400f7ebfa52c3fa8214e', 'drache-kopf': 'da45eb3093b6bbed740f67801fd23488', 'drache-schwanz': 'ffa54115037f3e0b4c5d632452897a87', 'drache-fluegel': '80c58bb67559dfe8a0dd3669ad6dfcb9', 'feuer-stoss': '0dff900b6bde5fd8076c41d6bc2b20fe', 'rauch-puff': '79ed9740ea264bc4319b0558dc3ff387', 'rauch-faden': '66c2e5261e31e06f815e8fd0bca4ef4a', 'gold-glanz': '8dda575db76e287536ccf7ffd83f86c5', 'glut-funke': 'a90802292210ca36dcd28e66c092c356', 'glut-ring': 'a9bca1c3a1bbf33b22e3b035289fd9d0' };
const V = process.env.VARIANT === 'albtraum';
const A = { scene: '3d2d9dd61b59963297d3f581af5248db', bruecke: '0c92c7a575b17c97aa6949bbca1be573', 'asche-band': '90357dffa50767588f7c2f1f42994093', 'asche-flocke': '173e8b42c50f3bf3ec9a1e5b4959c69b', 'augenpaar-glut': '422d782dcc0b6a969713738e0bdc0a84', 'drache-albtraum-fluegel-fern': '71afe426fc57223072bd8549c951320f', 'drache-albtraum-fluegel': '173ca56bffdea6a1d744f3755c193018', 'drache-albtraum-koerper': 'e0f52901aa7505a68e9eeda913683a82', 'drache-albtraum-kopf': '10068c326b11224f19c6c7743ca97d05', 'drache-albtraum-schwanz': 'eb68220b25f6a9dcd7c6d9d43c960e43', 'feuer-stoss': '8674db2b7234e1d1c789ab6dce2db8b3', feuerball: 'ffe8eec225abb8267cb08b9666020696', 'flamme-glut': '038c6963cfc0c6f942ead933d59c29ad', funkenflug: 'f0581e890ac901d83c05a07fa26ac10c', glutwolke: '997c8a3d88f680435abfce5693cfd33e', 'maul-flamme': '6bd4a6eca5eff3bd04bfae0252d21f5b', 'glut-funke': 'b99b08f6f315f6b0023d47e74818cac5', 'glut-ring': 'a624cec732555ec529a0eb4d9b896b5d', 'gold-glanz': '1024527c17ecf7eaffa2a885ac0f654b', 'rauch-faden': '5b0e13742f0ff652db384146aa5aa297' };
if (V) { const nSc = ids.scene; Object.assign(ids, A, { ref: nSc }); }
const url = Object.fromEntries(Object.entries(ids).map(([k, v]) => [k, '/_blob/' + v]));
const P = pathSet(), B = blockedSet(), LV = lavaTiles().map((p) => p.join(',')), free = 280 - P.size - B.size - LV.length - 1;
const M = JSON.parse(fs.readFileSync(new URL(V ? '../../vulkan-albtraum/vulkan-albtraum-motion.json' : '../vulkan-motion.json', import.meta.url), 'utf8'));
const G = M.effekte.lavaGlint;
const glint = [...G.straehnen.map((s) => ({ pts: s.punkte, w: s.breite, c: s.farbe, o: s.deckkraft, da: s.strich, tempo: s.tempo_px_s })), ...G.lavaBaender.map((s) => ({ pts: s.punkte, w: s.breite_px, c: s.farbe, o: s.deckkraft, da: [s.laenge_px, s.abstand_px - s.laenge_px], tempo: s.tempo_px_s }))];
const D = { refScene: V, refLabel: V ? 'Referenz Normal' : 'Referenz heute', glint, path: [...P], obst: OBST, lava: LV, bridge: ['13,11'], flags: ['0,9'], url, pos: M.positionen.map((p) => ({ figur: p.figur, x: p.x, y: p.y, klasse: p.klasse, scale: p.scale, rot: p.rot, phase_s: p.phase_s, periode_s: p.periode_s })) };
const KEYF = `@keyframes rise{0%{opacity:0;transform:translate(0,0) scale(0.6)}15%{opacity:0.9}100%{opacity:0;transform:translate(40px,-60px) scale(1.5)}}
@keyframes glitzer{0%{opacity:0.1}50%{opacity:1}100%{opacity:0.1}}
@keyframes funke{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(10px,-34px)}}
@keyframes atmen{0%{transform:scale(1,1)}100%{transform:scale(0.99,1.035)}}
@keyframes kopf{0%{transform:rotate(0deg)}4%{transform:rotate(0deg)}8%{transform:rotate(-9deg)}28%{transform:rotate(-9deg)}38%{transform:rotate(1deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(2deg)}100%{transform:rotate(0deg)}}
@keyframes schwanz{0%{transform:rotate(-7deg)}100%{transform:rotate(7deg)}}
@keyframes fluegel{0%{transform:rotate(0deg)}40%{transform:rotate(-7deg)}75%{transform:rotate(3deg)}100%{transform:rotate(0deg)}}
@keyframes feuerstoss{0%,6%{opacity:0;transform:scale(0.2)}20%{opacity:1;transform:scale(1)}25%{transform:scale(1.06)}30%{opacity:1;transform:scale(1)}40%{opacity:0;transform:scale(0.8)}100%{opacity:0;transform:scale(0.8)}}
@keyframes ringe{0%{opacity:0.9;transform:scale(0.3)}100%{opacity:0;transform:scale(2.4)}}
@keyframes blink{0%,86%{opacity:1}89%,92%{opacity:0}95%,100%{opacity:1}}
@keyframes fall{0%{opacity:0;transform:translate(0,-34px) rotate(0deg)}12%{opacity:0.8}80%{opacity:0.8}100%{opacity:0;transform:translate(10px,52px) rotate(160deg)}}
@keyframes flacker{0%,100%{opacity:0.85;transform:scale(1,0.9)}30%{opacity:1;transform:scale(0.94,1.12)}60%{opacity:0.9;transform:scale(1.04,0.95)}}
@keyframes ball{0%,12%{opacity:0;transform:translate(0,0) scale(1)}13%{opacity:1}40%{opacity:0;transform:translate(85%,0) scale(1.4)}100%{opacity:0}}
@keyframes funkenflug{0%,10%{opacity:0;transform:translate(0,0)}14%{opacity:1}30%{opacity:1}55%{opacity:0;transform:translate(14%,-10%)}100%{opacity:0}}
@keyframes puff2{0%,18%{opacity:0;transform:translate(0,0) scale(0.8)}34%{opacity:0.85;transform:scale(1)}80%{opacity:0;transform:translate(0,-24px) scale(1.6)}100%{opacity:0}}
@keyframes drift{0%,100%{opacity:0.55;transform:translateX(-14px)}50%{opacity:1;transform:translateX(14px)}}
@keyframes dashmove{to{stroke-dashoffset:var(--per)}}
@keyframes puff{0%,5%{opacity:0;transform:translate(0,0) scale(0.6)}6%{opacity:0.9}45%{opacity:0;transform:translate(14px,-34px) scale(1.5)}100%{opacity:0}}
.a-rise{animation:rise 6s linear infinite}
.a-glitzer{animation:glitzer 3s ease-in-out infinite}
.a-funke{animation:funke 4s linear infinite}
.a-atmen{animation:atmen 3.6s ease-in-out infinite alternate;transform-origin:50% 69%}
.a-kopf{animation:kopf 10s ease-in-out infinite;transform-origin:50% 50%}
.a-schwanz{animation:schwanz 3.4s ease-in-out infinite alternate;transform-origin:50% 50%}
.a-fluegel{animation:fluegel 5s ease-in-out infinite;transform-origin:50% 50%}
.a-feuerstoss{animation:feuerstoss 10s linear infinite;transform-origin:50% 50%}
.a-ringe{animation:ringe 3s linear infinite;transform-origin:50% 50%}
.a-blink{animation:blink 5s linear infinite}
.a-fall{animation:fall 9s linear infinite}
.a-flacker{animation:flacker 0.9s ease-in-out infinite;transform-origin:50% 57%}
.a-ball{animation:ball 10s linear infinite}
.a-funkenflug{animation:funkenflug 10s linear infinite}
.a-puff2{animation:puff2 10s linear infinite}
.a-drift{animation:drift 26s ease-in-out infinite}
.a-dash{animation:dashmove 10s linear infinite}
.a-puff{animation:puff 10s linear infinite;transform-origin:50% 50%}
@media (prefers-reduced-motion: reduce){img{animation:none !important}}`;
const info = `Raster: blau = Weg (${P.size} Kacheln), rot = die ${B.size} Hindernis-Kacheln (Glutberg [5..8,0..1], Ruine der Aschenwacht [0..1,2..3], Drachenrippen [6..8,4..5], Alter Brandbaum [1,8], Basaltsäulen [14..15,5..6], Glutkristalle [11..12,9..10], Obsidianspitzen [17..18,0..1], Der Hort [18..19,4..5], Wächterfels [18,8], Drachennest [0..1,12..13], Ruine der Aschenesse [5..7,12..13]), orange = Lava (${LV.length} Kacheln: Fluss und 4 Tümpel, Brücke [13,11] ist Weg), magenta = Wellenfahne [0,9]. ${free} freie Bauplätze. Weg, Lava, Brücke und Fahne unverändert; die Hindernis-Kacheln sind ein Vorschlag, der Mensch entscheidet die Logik nach dem Spieltest.`;
const story = 'Der Drachenhort von Glutfels: Im Glutabend liegt der alte Feuerberg still, nur seine Lava rinnt. Hier hortet der Drache Glimmer seinen Schatz; er liegt auf dem Goldhaufen neben dem Tor in den Berg und speit alle zehn Sekunden Feuer und Rauch. Von Westen ziehen Plünderer über den Ascheweg heran, vorbei an den Resten einer alten Wachburg, den Rippen eines Urdrachen und einer eingestürzten Schmiede. Wo ein Drache wohnt, steht kein Haus: nur Ruinen. Wer den Hort hält, hält den Schatz.';
const storyA = 'Verbrannte Erde und Asche: Glimmer ist erwacht, richtet sich auf, brüllt und speit eine riesige Feuerzunge mit Feuerball, Funkenflug und Rauchwolke; die Ruinen brennen. Der Boden ist Asche und Ruß mit Aschehaufen und Glutnestern, verkohlte Stümpfe, Gerippe gefällter Ritter mit Ascheschicht, Aschewolken und Ascheregen im Rand, Fluchgold mit Asche bestäubt. Weg, Hindernisse, Brücke und Raster wie Normal.';
const infoA = info.replace(/^Raster:/, 'Albtraum (Delta auf Normal), Raster:');
let t = fs.readFileSync(new URL('./dc-template.html', import.meta.url), 'utf8');
const rep = (s, a, b) => { if (!s.includes(a)) throw new Error('fehlt: ' + a); return s.replace(a, b); };
t = rep(t, '__KEYF__', KEYF);
t = rep(t, '__STORY__', (V ? storyA : story).replace(/'/g, '&#39;'));
t = rep(t, '__INFO__', (V ? infoA : info).replace(/'/g, '&#39;'));
t = rep(t, '__DATA__', JSON.stringify(D));
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + (V ? '/Albtraum.dc.html' : '/Main.dc.html'), t);
fs.writeFileSync(outDir + '/canvas.json', JSON.stringify({ v: 3, createdOnFiles: { v: 1, at: new Date().toISOString() }, title: 'Karte-Vulkan-Neu', launch: { view: 'canvas' }, pages: [], boards: { 'Main.dc.html': { x: 0, y: 0, w: 1280, h: 1010, title: 'Vulkan neu, Variante 1: Der Drachenhort von Glutfels', is_interactive: true }, 'Albtraum.dc.html': { x: 1360, y: 0, w: 1280, h: 1010, title: 'Albtraum: Der Drache ist erwacht (Schalter Referenz Normal)', is_interactive: true } }, order: ['Main.dc.html', 'Albtraum.dc.html'], notes: {}, designSystems: [] }, null, 1));
console.log('Weg', P.size, 'Bauplätze', free, 'Pos', D.pos.length, 'bytes', t.length);
