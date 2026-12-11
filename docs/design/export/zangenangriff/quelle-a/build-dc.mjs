import fs from 'node:fs';
const M = JSON.parse(fs.readFileSync('/Users/yuki/project-towerdefence/docs/design/export/zangenangriff/zangenangriff-a-motion.json', 'utf8'));
const urls = { scene: 'a1e49d5a3159509c6d0d6af1a8e63b89', 'muehle-fluegel': '7c2732a14cf2ec7f57f215e613109616', 'dorfbewohner-1': '4eec15029855fc966ba8538e5dce435c', 'dorfbewohner-2': 'd4419888a96a8b5fd9d36982f55a2b4f', 'laub-1': 'b140a8f2fbf932fefbdedb615171a4c5', 'laub-2': '078d38ab35dcd02744db184395a46223', 'laub-3': '916151aab072b6905f4fd867f8f1dfbd', 'licht-lampion': '7535d38e55081d19ae9b3ba48fddbd05', 'fahne-1': '70d050b0a0c2789013ab2c478eb496dd', 'fahne-2': '9cd171b31f29bbb18648a74bd4ebb05e', 'fahne-3': '559a0181ea28936f839de81fc2536f01', 'fahne-4': '75f4ff4120910e7bddf2cb8dd663dbd6', 'rauch-faden': '668aef1d3796c890f7264d8f33bd0c05', 'rauch-faden-2': '6f6840c8a75c16dc84d925070e6b2ab3', glitzer: '2aa7d869e1aebd2a227f0835bd2e9cc2', 'flamme-2': '14603225183e3c20871e5660377ab728', 'flamme-3': '90672de30536ca9ddceb279893a8f72a' };
const url = Object.fromEntries(Object.entries(urls).map(([k, v]) => [k, '/_blob/' + v]));
const wps = [[[-1, 2], [5, 2], [5, 5], [10, 5], [10, 7], [15, 7], [15, 2], [18, 2], [18, 12], [20, 12]], [[-1, 12], [3, 12], [3, 9], [10, 9], [10, 7]]];
const P = new Set();
for (const w of wps) for (let i = 1; i < w.length; i++) { const [a, b] = w[i - 1], [c, d] = w[i]; for (let x = Math.min(a, c); x <= Math.max(a, c); x++) for (let y = Math.min(b, d); y <= Math.max(b, d); y++) if (x >= 0 && x < 20 && y >= 0 && y < 14) P.add(x + ',' + y); }
const D = { path: [...P], obst: { 'Festbaum (Linde mit Girlanden, Erntekranz)': [[10, 1]], 'Dorfbrunnen': [[11, 2]], 'Umgestürzter Heuwagen': [[15, 11]], 'Strohmann im Festschmuck': [[1, 6]] }, pos: M.positionen, flags: ['0,0', '0,10'], url };
const tpl = fs.readFileSync('dc-template.html', 'utf8');
fs.writeFileSync('art/project/Zangenangriff-A.dc.html', tpl.replace('__DATA__', JSON.stringify(D)).replace('__NPATH__', String(P.size)));
console.log('Weg', P.size, 'Positionen', D.pos.length);
