import fs from 'fs';
const s = fs.readFileSync('../flaeche/project/Main.dc.html', 'utf8');
const code = s.split("data-dc-script")[1].split('</script>')[0]; const js = code.slice(code.indexOf('>\nclass') + 2);
class DCLogic { constructor(p) { this.props = p; } setState(o) { Object.assign(this.state, typeof o === 'function' ? o(this.state) : o); } }
globalThis.setTimeout = () => 0;
const C = new Function('DCLogic', js + ';return Component;')(DCLogic);
const c = new C({}); const v = c.renderVals();
const tpl = s.split('<x-dc>')[1].split('</x-dc>')[0].replace(/<style>[\s\S]*?<\/style>/, '');
const miss = [...new Set([...tpl.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)].map((m) => m[1]))].filter((k) => { const [a, b] = k.split('.'); if (a === 'g') return false; return !(a in v) || (b && !(b in v[a])); });
console.log('fehlend', miss); c.nachgeben(); c.tippen(0); console.log(c.renderVals().goetter.map((g) => g.text), c.renderVals().h0, c.renderVals().b2);
const open = (tpl.match(/<g[\s>]/g) || []).length, close = (tpl.match(/<\/g>/g) || []).length; console.log('g', open, close, 'sc-if', (tpl.match(/<sc-if/g) || []).length, (tpl.match(/<\/sc-if>/g) || []).length);
