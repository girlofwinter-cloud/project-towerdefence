import fs from 'fs';
const B = '/private/tmp/claude-501/s/241141583913/scratchpad/weltkarte/v3/';
const M = JSON.parse(fs.readFileSync(B + 'out/weltkarte-motion.json', 'utf8'));
const SCENE = '/_blob/f058399b110a872ea0839238a0dadb1f', DELTA = '/_blob/7d02d590c92814dc31031af8904a0e36';
const SUB = { meadow: 'Lindenbach', ice: 'Eishafen Frostmark', volcano: 'Drachenhort von Glutfels', graveyard: 'Im Dunkelwald', fork: 'Dorf Goldähr', race: 'Auf der Weite', mine: 'Im Grauen Hochland', pirates: 'Vor der Westküste', coast: 'Burg am Kap', xmas: 'Insel Tannenlicht' };
const L = {
  meadow: ['Rauch über Lindenbach! Aus dem Süden ziehen Horden heran, und die Mühle steht als Erstes im Weg.', 'Lindenbach im Zwielicht: Die Linden tragen Augen, der Fluch ist schon hier.'],
  ice: ['Die Spur führt in den Eishafen Frostmark. Die Horden wollen die Schiffe im Eis kapern.', 'Das Eis ist schwarz geworden und knackt, als würde es atmen.'],
  volcano: ['Am Glutfels schläft der Drache Glimmer auf seinem Gold. Wecken ihn die Horden, brennt das Gebirge.', 'Glimmer ist erwacht. Glut und Fluch fließen von hier ins ganze Land.'],
  graveyard: ['Im Dunkelwald graben die Horden die Toten aus. Halte die Gräberallee bis zum Morgengrauen.', 'Die Toten stehen nicht mehr still. Der Fluch hat den Friedhof geweckt.'],
  fork: ['Mitten im Erntefest bricht die Horde ein. Rette Bühne, Kürbisse und Dorf!', 'Das Fest ist längst vorbei, nur die Lampions glimmen noch violett.'],
  race: ['Auf der Weite haben die Horden den Grand-Prix-Ring zur Bahn ihrer Streitwagen gemacht.', 'Der Ring leuchtet in der Nacht, doch die Boxen sind verflucht.'],
  mine: ['Die Zwerge halten den Stollen, doch tief unten rumort etwas.', 'Aus dem Stollen glimmt ein fremdes Licht. Die Zwerge sind verschwunden.'],
  coast: ['Von der Küstenwache sieht man Segel am Horizont: Die Spur führt aufs Meer.', 'Eine Geisterflotte kreuzt vor der Küste, das Leuchtfeuer brennt violett.'],
  pirates: ['Auf den Pirateninseln liegt die Quelle der Horden. Doch im Glutfels regt sich etwas.', 'Die Inseln versinken im kalten Licht des Fluchs.'],
  xmas: ['Auf der Insel Tannenlicht ist immer Weihnachten, und die Lichter brennen für jeden Gast.', 'Auf der Insel Tannenlicht ist immer Weihnachten, und die Lichter brennen für jeden Gast.'],
};
const orte = {}; for (const [id, o] of Object.entries(M.orte)) orte[id] = { ...o, line: L[id][0], line2: L[id][1], sub: SUB[id] };
const order = Object.keys(M.orte).filter((k) => k !== 'xmas');
const story = {
  fork: { kicker: 'ORT 5 · ERNTEFEST', title: 'Erntefest in Gefahr', focus: 'fork', pages: ['Die Trommeln der Horde hallen über die Felder, doch Goldähr feiert weiter, als wäre nichts. Erst als die Girlanden zittern, begreifen die Leute, wer da kommt.', 'Die Spielleute lassen ihre Fiedeln fallen, und der Bürgermeister drückt dir die Festlaterne in die Hand. Halte die Wege, bis der letzte Kürbis in Sicherheit ist!'] },
  wende: { kicker: 'ENDE VON AKT I', title: 'Der Fluch erwacht', focus: 'volcano', night: true, pages: ['Im Hort von Glutfels endet die Spur: Die Horde war nur der Anfang. Als die Pirateninseln fallen, reißt der Berg auf, und Glimmer erhebt sich in die Nacht.', 'Der Himmel wird violett, die Linden bekommen Augen. Du musst dein Land noch einmal durchqueren, diesmal im Dunkeln.'] },
};
order.concat('xmas').forEach((id, i) => { if (!story[id]) story[id] = { kicker: (id === 'xmas' ? 'EVENT' : 'ORT ' + (i + 1)) + ' · ' + orte[id].name.toUpperCase(), title: orte[id].name, focus: id, pages: [orte[id].line] }; });
const B2 = (k) => '/_blob/' + k;
const U = { fahne: B2('74d4c205fa6b50e2f72949b47b9f94bb'), wagen: B2('5601e0392a2483ba1ba5ed0c94529c6d'), feuer: B2('4c13c9074a92d5efcbc363e5379e739e'), drache: B2('5fb73b52639081a498fff643b09bd05b'), feuerstoss: B2('4779eeb005ff9fb854c03d7aa6b6bf52'),
  nebel: { ice: B2('1fde7a2e62ed8c51f49a3958143b9e4d'), volcano: B2('29987d9a0b8a1b3966034ad2a3de3306'), graveyard: B2('e201981d367a5390249053acb1c6ad2a'), fork: B2('0b740f5638d8b34029e3a1429d4c3f3d'), race: B2('cd533bf121b10dd784a1d4dea910fc3c'), mine: B2('f5abcbd2fb4215db0ccb9ab9e7f4d6f4'), coast: B2('e0ee0fc3a495a8088e1e9a2e8c718372'), pirates: B2('ebf105cad9742e21dee52124b27bd683') },
  fluch: { ice: B2('b3f27433fba23b94ec819ef03f07cd8f'), volcano: B2('a19371b0ff2ffe3beefd8074ff4db20a'), graveyard: B2('5d2e0d3ae8cb416537eddeb7b0396a0b'), fork: B2('ed3528e21c9037c9b9c95fbda23ec5ba'), race: B2('adc53acadc200cc3621b597dc2a85de5'), mine: B2('2b0b4f2664b513ce838b2aa1aba3752c'), coast: B2('204a211c3e6b01e96178e1d9a8cdb29e'), pirates: B2('33e842bb4987a75a84cdf2c7ed1de55b') } };
const route = M.route.map((r) => ({ d: r.d, von: r.wagen, nach: r.nach_punkt, fackeln: r.fackeln }));
const D = { order, orte, route, anim: M.animationen, story, U };
let t = fs.readFileSync(B + 'build/main.tpl.html', 'utf8');
t = t.replaceAll('__SCENE__', SCENE).replaceAll('__DELTA__', DELTA).replace('__DATA__', JSON.stringify(D));
fs.mkdirSync(B + 'canvas/project', { recursive: true });
fs.writeFileSync(B + 'canvas/project/V3-Weltkarte.dc.html', t);
// Hüllen
const shell = (name, title, w, h, props) => `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>${title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
<helmet>
<style>body{margin:0}</style>
</helmet>
<div style="width: ${w}px; height: ${h}px; position: relative; overflow: hidden">
  <dc-import name="V3-Weltkarte" ${props} hint-size="${w}px,${h}px"></dc-import>
</div>
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{"$preview":{"width":${w},"height":${h}}}'>
class Component extends DCLogic {
  renderVals() { return {}; }
}
</script>
</body>
</html>
`;
const S = [
  ['V3-Akt1-Quer', 'V3 · Akt 1 Handy quer', 844, 390, 'device="quer" act="1" story="{{ false }}" sel=""'],
  ['V3-Akt1-Klein', 'V3 · Akt 1 Handy klein', 667, 375, 'device="klein" act="1" story="{{ false }}" sel=""'],
  ['V3-Story', 'V3 · Story-Tafel', 1280, 800, 'device="desktop" act="1" story="{{ true }}" sel="fork"'],
  ['V3-Tafel', 'V3 · Ort-Tafel', 1280, 800, 'device="desktop" act="1" story="{{ false }}" sel="fork"'],
  ['V3-Akt2', 'V3 · Akt 2 verflucht bei Nacht', 1280, 800, 'device="desktop" act="2" story="{{ false }}" sel="volcano"'],
  ['V3-Breit', 'V3 · Breites Fenster 1920x1080', 1920, 1080, 'device="breit" act="1" story="{{ false }}" sel=""'],
];
for (const [n, ti, w, h, p] of S) fs.writeFileSync(B + `canvas/project/${n}.dc.html`, shell(n, ti, w, h, p));
console.log('ok', t.length);
