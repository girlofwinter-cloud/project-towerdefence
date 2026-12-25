s=open('flaeche.mjs').read()
def rep(a,b,c=1):
    global s
    assert s.count(a)>=1, a
    s=s.replace(a,b) if c==0 else s.replace(a,b,c)
a=s.index("import fs from 'fs';"); b=s.index("const M = JSON.parse")
s=s[:a]+"""import fs from 'fs';
import { POS, M } from './figs.mjs';
import { stats } from './hin.mjs';
import { CL } from './weg.mjs';
const D = new URL('../', import.meta.url).pathname;
const OUT = D + 'flaeche/project/'; fs.mkdirSync(OUT, { recursive: true });
const free = stats().free;
const SPINE = CL.filter((_, i) => i % 3 === 0 || i === CL.length - 1);
const B = (h) => '/_blob/' + h;
const ID = { scene: B('9ae1bd206e527f3b264e613607009569'), mech: B('05183ae2edec5fe4bdb1d786d1f05237'), turm: B('6036a87a733de09f12ea355478c17517'), orakel: B('ddf078f39757d07ccc1a46516a6e82a1'),
  arrow: B('f87b24328e586e143016bffca2d618d8'), cannon: B('42e61acb976747120edbc3014744b6e4'), frost: B('9664455f7807efa03df1ec3fe9d785ff'), sniper: B('d2605f977a7a0335e90f73d8f2c5f8fa'), lightning: B('1746bd53ff74b2a744efe2a721c508fb'),
  'echo-arrow': B('371974bd4b1115684d2d26675f30d2ba'), 'echo-cannon': B('448fba7b06e9059a7b0fd06c623a4471'), 'echo-frost': B('a96385cd62648d8e66a55093b5ca43ed'), 'echo-sniper': B('df2178529f7409397977dfc4b28685af'), 'echo-lightning': B('73ca5b64fbbf6c707048a0b4890f7498') };
"""+s[b:]
rep("const M = JSON.parse(fs.readFileSync(D + 'echo-motion.json'));\n","")
# Stimmung
a=s.index("// ---------- Stimmungseffekte"); b=s.index("// ---------- Gegner")
s=s[:a]+"""// ---------- Stimmungseffekte (unter den Tuermen) ----------
let o = '';
POS.tuch.forEach(([n, x, y]) => o += at(x, y, an('tuch', 0, fig(n))));
POS.tuchRechts.forEach(([n, x, y]) => o += at(x, y, an('tuch', 1.1, fig(n))));
POS.taube.forEach(([n, x, y], i) => { o += at(x, y, an('pick', i * .53, fig(n))) + `<g transform="translate(${900 - x} ${y}) scale(-1 1)" opacity="${M.echoTaube.deckkraft}">${an('pick', i * .53 - M.echoTaube.verzugS, fig(n))}</g>`; });
POS.wolke.forEach(([x, y, k], i) => o += `<g transform="translate(${x} ${y}) scale(${k})">${an('wolke', i * 9, fig('wolke'))}</g>`);
POS.stern.forEach(([x, y], i) => o += at(x, y, an('stern', i * .63, fig('stern'))));
o += at(POS.klangstein[0], POS.klangstein[1], an('glimm', 0, fig('klangglimmen')));
// Ambient: leiser Ring vom Klangstein, rechts blasser und spaeter
o += at(POS.klangstein[0], POS.klangstein[1], an('amb', 0, fig('welle-ring')) + `<g opacity=".55">${an('amb', -M.ambientRing.echoVerzugS, fig('welle-ring'))}</g>`);
for (let i = 0; i < 2; i++) o += at(POS.quelle[0], POS.quelle[1], an('kreis', i * 1.4, fig('kreis')));
POS.glanz.forEach(([x, y], i) => o += at(x, y, an('glanz', i * .7, fig('glanz'))));
POS.pollen.forEach(([x, y], i) => o += at(x, y, an('pollen', i * 1.3, fig('pollen'))));
POS.flirren.forEach(([x, y], i) => o += at(x, y, an('flirr', i * .9, fig('flirren'))));
POS.falter.forEach(([x, y], i) => o += at(x, y, an('falter', i * 1.6, an('fluegel', 0, fig('falter')))));

"""+s[b:]
rep("const wegL = toPath(SPINE_L), wegR = toPath(SPINE_L.map(([x, y]) => [900 - x, y]));","const wegL = toPath(SPINE), wegR = toPath(SPINE.map(([x, y]) => [900 - x, y]));")
rep(".kreis{opacity:0",""".stern{animation:stern ${M.stern.periodeS / 2}s ease-in-out infinite alternate}
@keyframes stern{from{opacity:.4;transform:scale(.7)}to{opacity:1;transform:scale(1.1)}}
.glimm{animation:glimm ${M.klangglimmen.periodeS / 2}s ease-in-out infinite alternate}
@keyframes glimm{from{opacity:.3}to{opacity:1}}
.amb{opacity:0;animation:amb ${M.ambientRing.periodeS}s ease-out infinite}
@keyframes amb{0%{opacity:.8;transform:scale(.9)}42%,100%{opacity:0;transform:scale(5)}}
.pollen{animation:pollen ${M.pollen.periodeS}s ease-in-out infinite}
@keyframes pollen{0%,100%{opacity:0;transform:translateY(0)}50%{opacity:1;transform:translateY(-${M.pollen.hubPx}px)}}
.wolke{animation:wolke ${M.wolke.periodeS / 2}s ease-in-out infinite alternate}
@keyframes wolke{from{transform:translateX(-${M.wolke.weg}px)}to{transform:translateX(${M.wolke.weg}px)}}
.sieg{opacity:0;animation:sieg ${M.mechanik.zyklusS}s linear infinite}
@keyframes sieg{0%,36%{opacity:0}42%{opacity:1}68%,100%{opacity:0}}
.ruf-s{opacity:0;animation:rufs 2.2s ease-out 1}
@keyframes rufs{10%{opacity:1}60%{opacity:1}100%{opacity:0}}
.kreis{opacity:0""",1)
# .ruf-Effekte aus Runde 1 entfallen
a=s.index(".ruf{opacity:0"); b=s.index(".kreis{opacity:0;animation",a) if False else None
rep("@keyframes stein{0%,35%{opacity:0;transform:scale(.5)}38%{opacity:1}62%{opacity:0;transform:scale(1.9)}100%{opacity:0;transform:scale(1.9)}}","@keyframes stein{0%,35%{opacity:0;transform:scale(.9)}39%{opacity:1}68%{opacity:0;transform:scale(5)}100%{opacity:0;transform:scale(5)}}")
rep("@keyframes taste{from{opacity:1;transform:scale(.6)}to{opacity:0;transform:scale(7)}}","@keyframes taste{from{opacity:1;transform:scale(.9)}to{opacity:0;transform:scale(6)}}")
rep("@media (prefers-reduced-motion:reduce){g,div,svg,img{animation:none!important}.fly,.ruf,.kreis,.stein{display:none}.ab{opacity:0}}","@media (prefers-reduced-motion:reduce){g,div,svg,img{animation:none!important}.fly,.amb,.kreis,.stein,.sieg,.ruf-s{display:none}.ab{opacity:0}}")
rep("animation:taste 1.4s","animation:taste 1.6s")
rep('background:#c5b76c"','background:#d9c6ac"',0)
rep('alt="Das Echo: gespiegeltes Theater im Mittagslicht mit zwei Riesenmasken, zwei Riesinnen, fuenf steinernen Zuschauern und Quelle. Links heil, rechts vom Alter gezeichnet."','alt="Das Echo: gespiegeltes Halbrund des Orakels am hellen Mittag, fuenf steinerne Zuschauer, Klangstein und Quelle. Links heil, rechts verfallen."')
# Klangstein-Position
rep("P0(450, 329)","P0(450, 305)",0)
rep("strahl(x, y - 16, 450, 329,","strahl(x, y - 16, 450, 305,")
rep("strahl(450, 329, mx, y - 16,","strahl(450, 305, mx, y - 16,")
rep('style="left:750px;top:300px;width:80px;height:80px;border-radius:40px"','style="left:739px;top:264px;width:102px;height:102px;border-radius:51px"')
rep("WEG = ${JSON.stringify([...SPINE_L, ...SPINE_L.map(([x, y]) => [900 - x, y])]","WEG = ${JSON.stringify([...SPINE, ...SPINE.map(([x, y]) => [900 - x, y])]")
rep("state = { tuerme: [[4, 7, 0], [13, 10, 2]]","state = { tuerme: [[6, 4, 0], [12, 8, 2]]")
# Siegel leuchten im Takt und beim Antippen
sg = """${POS.siegel.map(([x, y], i) => `<sc-for list="{{ blitze }}" as="b" hint-placeholder-count="1"><div style="${P0(x, y)}">${spr(`<g class="sieg" style="animation-delay:{{ b.d }}s">${fig('siegel-glimmen')}</g>`)}</div></sc-for>`).join('')}
<sc-if value="{{ ruftA }}" hint-placeholder-val="{{ false }}">${POS.siegel.slice().reverse().map(([x, y], i) => `<div style="${P0(x, y)}">${spr(`<g class="ruf-s" style="animation-delay:${(i * M.mechanik.klangstein.siegelNacheinanderS).toFixed(2)}s">${fig('siegel-glimmen')}</g>`)}</div>`).join('')}</sc-if>
<sc-if value="{{ ruftB }}" hint-placeholder-val="{{ false }}">${POS.siegel.slice().reverse().map(([x, y], i) => `<div style="${P0(x, y)}">${spr(`<g class="ruf-s" style="animation-delay:${(i * M.mechanik.klangstein.siegelNacheinanderS).toFixed(2)}s">${fig('siegel-glimmen')}</g>`)}</div>`).join('')}</sc-if>
"""
rep("<div style=\"${full};pointer-events:none\" aria-hidden=\"true\">${air}</div>", sg + "<div style=\"${full};pointer-events:none\" aria-hidden=\"true\">${air}</div>")
rep("'Mechanik: alle Zustaende', ID.mech","'Mechanik: alle Zustaende', ID.mech")
rep("1520, 1288, 0, 2120","1520, 1500, 0, 2120")
rep("1380, 1020, 1600, 2120","1380, 1020, 1600, 2120")
rep("bild('Referenz.dc.html', 'Referenz: Orakel auf der Insel', ID.orakel, 'Miniatur des Orakels: halbrundes Theater mit fuenf steinernen Zuschauern und Quelle', 420, 476, 3060, 2120);","bild('Referenz.dc.html', 'Vergleich: Orakel auf der Insel und Karte', ID.orakel, 'Links die Ortsansicht des Orakels, rechts die Karte Das Echo', 1520, 532, 1660, 3220);")
rep("title: 'Akt III: Das Echo',","title: 'Akt III: Das Echo (Runde 2)',")
rep("text: 'Akt III: Das Echo',","text: 'Akt III: Das Echo (Runde 2)',")
a=s.index("    idee: {"); b=s.index("  }, designSystems")
s=s[:a]+"""    idee: { x: 2260, y: 0, w: 520, text: 'Heller Mittag im Orakel, das ganze Halbrund gespiegelt: links heil, rechts verfallen. Kacheln exakt gespiegelt, Malerei nicht. In der Mitte der Klangstein.', fill: 'orange' },
    tipp: { x: 2260, y: 300, w: 520, text: 'Main auf Play: freie Kachel antippen = Turm, drueben erscheint sein Echo. Nochmal antippen (auch drueben) = weg. Klangstein antippen = der grosse Ruf.', fill: 'teal' },
"""+s[b:]
open('flaeche.mjs','w').write(s)
