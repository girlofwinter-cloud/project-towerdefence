// Kontaktbogen: sechs Torzustaende, Lidschlag, grosses Klopfen (Beule, Wellen, Staub, Stolpern), laedt.
import { compose, shots, D, at, fig, P, chromium } from './compose.mjs';
const clip = [690, 40, 340, 440];
const tmp = [];
const b = await chromium.launch();
const beule = (n) => compose({ n });
const jobs = [5, 4, 3, 2, 1, 0].map((n) => ({ svg: compose({ n }), out: D + `shots/z${n}.png`, clip, scale: 1.25 }));
// grosses Klopfen
const staub = P.staubfall.map(([x, y]) => at('staubwolke', x, y + 8, 1.2) + at('kiesel', x - 6, y + 30)).join('');
const wellen = [1, 2, 3, 4, 5].map((i) => at(`welle-${i}`, ...P.tor)).join('');
jobs.push({ svg: compose({ n: 3, over: wellen + staub + at('gong-klang', ...P.gong) + [[310, 110], [150, 250], [270, 420], [550, 400], [330, 160]].map(([x, y]) => at('taumel', x, y - 24)).join('') }), out: D + 'shots/klopfen.png', scale: 1, clip: [-10, -10, 1020, 660] });
jobs.push({ svg: compose({ n: 3, over: at('bereit-ring', ...P.schlussstein) + at('klopfstern', ...P.schlussstein) }), out: D + 'shots/bereit.png', clip, scale: 1.25 });
jobs.push({ svg: compose({ n: 3, over: `<circle cx="868" cy="180" r="21" fill="#2b1a10" opacity="0.55"/><path d="M868 159A21 21 0 1 1 847 180" fill="none" stroke="#ffe08a" stroke-width="6"/>` }), out: D + 'shots/laedt.png', clip, scale: 1.25 });
await shots(jobs, b);
// Bogen
const img = async (f) => 'data:image/png;base64,' + (await import('fs')).readFileSync(D + f).toString('base64');
const cells = [['5 Riegel: Licht in den Ritzen', 'z5'], ['4: die Tür gibt nach', 'z4'], ['3: ein Auge', 'z3'], ['2: Finger um die Kante', 'z2'], ['1: fast offen', 'z1'], ['offen: Orogas', 'z0'], ['bereit (antippen)', 'bereit'], ['lädt neu', 'laedt']];
let h = '<body style="margin:0;background:#2b1a10;font:700 17px system-ui;color:#fff5e0;width:1760px"><div style="display:grid;grid-template-columns:repeat(4,425px);gap:12px;padding:12px">';
for (const [t, f] of cells) h += `<figure style="margin:0"><img src="${await img(`shots/${f}.png`)}" width="425"><figcaption>${t}</figcaption></figure>`;
h += `</div><div style="padding:0 12px 12px">wirkt: großes Klopfen, Bodenwellen, Staub, Gong, Gegner taumeln<br><img src="${await img('shots/klopfen.png')}" width="1020"></div></body>`;
const p = await b.newPage({ viewport: { width: 1760, height: 800 } }); await p.setContent(h); await p.screenshot({ path: D + 'mechanik.png', fullPage: true }); await b.close();
