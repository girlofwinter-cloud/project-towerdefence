import fs from 'fs';
import { WORLD_STORY, WORLD_TURN } from '../../../../../src/world-story.js';
const B = new URL('../', import.meta.url).pathname;
const M = JSON.parse(fs.readFileSync(B + 'weltkarte-motion.json', 'utf8'));
const NEU = fs.existsSync(B + 'weltkarte-quelle/assets-v3b.json') ? JSON.parse(fs.readFileSync(B + 'weltkarte-quelle/assets-v3b.json', 'utf8')) : {};
const url = (name) => NEU[name] ? '/_blob/' + NEU[name] : '/_blob/LOKAL:' + name;
const B2 = (k) => '/_blob/' + k;
// unveraenderte Assets aus V3
const ALT = { ice: ['1fde7a2e62ed8c51f49a3958143b9e4d', 'b3f27433fba23b94ec819ef03f07cd8f'], volcano: ['29987d9a0b8a1b3966034ad2a3de3306', 'a19371b0ff2ffe3beefd8074ff4db20a'], graveyard: ['e201981d367a5390249053acb1c6ad2a', '5d2e0d3ae8cb416537eddeb7b0396a0b'], fork: ['0b740f5638d8b34029e3a1429d4c3f3d', 'ed3528e21c9037c9b9c95fbda23ec5ba'], mine: ['f5abcbd2fb4215db0ccb9ab9e7f4d6f4', '2b0b4f2664b513ce838b2aa1aba3752c'], coast: ['e0ee0fc3a495a8088e1e9a2e8c718372', '204a211c3e6b01e96178e1d9a8cdb29e'], pirates: ['ebf105cad9742e21dee52124b27bd683', '33e842bb4987a75a84cdf2c7ed1de55b'] };
const SUB = { meadow: 'Lindenbach', ice: 'Eishafen Frostmark', volcano: 'Drachenhort von Glutfels', graveyard: 'Im Dunkelwald', fork: 'Dorf Goldähr', mine: 'Im Grauen Hochland', pirates: 'Vor der Westküste', coast: 'Burg am Kap', race: 'Bonus-Karte im Südmeer', xmas: 'Insel Tannenlicht' };
const L2 = { meadow: 'Lindenbach im Zwielicht: Die Linden tragen Augen, der Fluch ist schon hier.', ice: 'Das Eis ist schwarz geworden und knackt, als würde es atmen.', volcano: 'Glimmer ist erwacht. Glut und Fluch fließen von hier ins ganze Land.', graveyard: 'Die Toten stehen nicht mehr still. Der Fluch hat den Friedhof geweckt.', fork: 'Das Fest ist längst vorbei, nur die Lampions glimmen noch violett.', mine: 'Aus dem Stollen glimmt ein fremdes Licht. Die Zwerge sind verschwunden.', coast: 'Eine Geisterflotte kreuzt vor der Küste, das Leuchtfeuer brennt violett.', pirates: 'Die Inseln versinken im kalten Licht des Fluchs.' };
const satz = (t) => t.match(/^.*?[.!?](?=\s|$)/)[0];
const orte = {}, inseln = [];
for (const [id, o] of Object.entries(M.orte)) {
  const base = { x: o.x, y: o.y, massstab: o.massstab, patch: o.patch };
  if (o.typ === 'frei-insel') { inseln.push({ ...base, mini: 'frei-insel' }); continue; }
  orte[id] = { ...base, name: o.name, sub: SUB[id], line: satz(WORLD_STORY[id].before), line2: L2[id], anims: o.animationen };
}
const order = M.route.map((r) => r.von).concat('pirates');
const story = {};
order.concat('race', 'xmas').forEach((id, i) => { story[id] = { kicker: (id === 'xmas' ? 'EVENT' : id === 'race' ? 'BONUS' : 'ORT ' + (i + 1)) + ' · ' + orte[id].name.toUpperCase(), title: orte[id].name, focus: id, pages: [WORLD_STORY[id].before, WORLD_STORY[id].after] }; });
story.wende = { kicker: 'ENDE VON AKT I', title: WORLD_TURN.title, focus: 'volcano', night: true, pages: [WORLD_TURN.text] };
const freiLand = Object.entries(M.freieGebiete).map(([id, g]) => ({ id, x: g.x, y: g.y }));
const clouds = (i, pre) => Object.fromEntries([...order.slice(1), ...freiLand.map((g) => g.id)].map((id) => [id, ALT[id] ? B2(ALT[id][i]) : url(`${pre}-${id}.svg`)]));
const ids = [...order, 'race', 'xmas'];
const U = { fahne: B2('74d4c205fa6b50e2f72949b47b9f94bb'), wagen: B2('5601e0392a2483ba1ba5ed0c94529c6d'), feuer: B2('4c13c9074a92d5efcbc363e5379e739e'), drache: B2('5fb73b52639081a498fff643b09bd05b'), feuerstoss: B2('4779eeb005ff9fb854c03d7aa6b6bf52'),
  nebel: clouds(0, 'nebel'), fluch: clouds(1, 'fluch'), orte: Object.fromEntries([...ids, 'frei-insel'].map((id) => [id, url(`orte/${id}.svg`)])), nacht: Object.fromEntries(ids.map((id) => [id, url(`orte/${id}-nacht.svg`)])), dunst: [url('dunst-insel.svg'), url('dunst-insel-nacht.svg')] };
const route = M.route.map((r) => ({ d: r.d, von: r.wagen, nach: r.nach_punkt, fackeln: r.fackeln }));
const D = { order, orte, inseln, freiLand, vb: M.miniaturViewBox, route, anim: M.animationen, story, U };
let t = fs.readFileSync(B + 'weltkarte-quelle/main.tpl.html', 'utf8');
t = t.replaceAll('__SCENE__', url('weltkarte-scene.svg')).replaceAll('__DELTA__', url('weltkarte-akt2-delta.svg')).replace('__DATA__', () => JSON.stringify(D));
fs.writeFileSync(B + 'flaeche/V3b-Weltkarte.dc.html', t);
const shell = (title, w, h, props) => `<!doctype html>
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
  <dc-import name="V3b-Weltkarte" ${props} hint-size="${w}px,${h}px"></dc-import>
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
export const SHELLS = [
  ['V3b-Start', 'V3b · Anfang: Grand-Prix-Insel gesperrt', 1280, 800, 'device="desktop" act="1" siege="1" story="{{ false }}" sel=""'],
  ['V3b-Tafel', 'V3b · Tafel Grand-Prix-Insel (offen)', 1280, 800, 'device="desktop" act="1" siege="4" story="{{ false }}" sel="race"'],
  ['V3b-Akt2', 'V3b · Akt 2 verflucht bei Nacht', 1280, 800, 'device="desktop" act="2" siege="4" story="{{ false }}" sel=""'],
  ['V3b-Story', 'V3b · Story Grand-Prix-Insel', 1280, 800, 'device="desktop" act="1" siege="4" story="{{ true }}" sel="race"'],
  ['V3b-Quer', 'V3b · Handy quer, Insel offen', 844, 390, 'device="quer" act="1" siege="4" story="{{ false }}" sel=""'],
  ['V3b-Klein', 'V3b · Handy klein, Insel gesperrt', 667, 375, 'device="klein" act="1" siege="1" story="{{ false }}" sel=""'],
  ['V3b-Breit', 'V3b · Breites Fenster 1920x1080', 1920, 1080, 'device="breit" act="1" siege="4" story="{{ false }}" sel=""'],
];
for (const [n, ti, w, h, p] of SHELLS) fs.writeFileSync(B + `flaeche/${n}.dc.html`, shell(ti, w, h, p));
console.log('ok', t.length, Object.keys(NEU).length);
