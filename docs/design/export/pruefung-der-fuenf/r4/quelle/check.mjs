import fs from 'fs';
for (const f of ['Main', 'Freunde', 'Handy']) { const s = fs.readFileSync('../flaeche/project/' + f + '.dc.html', 'utf8'); const code = s.split('data-dc-script')[1].split('</script>')[0]; const js = code.slice(code.indexOf('class Component'));
class DCLogic { constructor(p) { this.props = p; this.state = null; } setState(o) { this.state = { ...this.state, ...(typeof o === 'function' ? o(this.state) : o) }; } }
globalThis.setTimeout = () => 0; const c = new (new Function('DCLogic', js + ';return Component;')(DCLogic))({}); const v = c.renderVals();
const tpl = s.split('<x-dc>')[1].split('</x-dc>')[0].replace(/<style>[\s\S]*?<\/style>/, '');
const miss = [...new Set([...tpl.matchAll(/\{\{\s*([\w.]+)\s*\}\}/g)].map((m) => m[1]))].filter((k) => k.split('.').reduce((o, p) => (o == null ? o : o[p]), v) === undefined);
console.log(f, s.length, 'fehlend', miss, 'NaN/undef', (s.match(/NaN|="[^"]*undefined[^"]*"/g) || []).length, 'g', (tpl.match(/<g[\s>]/g) || []).length, (tpl.match(/<\/g>/g) || []).length); }
