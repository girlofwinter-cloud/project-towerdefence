// Haengt die Akteure an die vorhandene Flaeche (nach flaeche.mjs). node flaeche-leben.mjs <karte> <szene-url> <tuerme-url> <titel>
import fs from 'fs';
import { pose } from './pose.mjs';
import { F } from './volk.mjs';
const [id, szene, tuerme, titel] = process.argv.slice(2), D = `/private/tmp/claude-501/s/470520097575/scratchpad/designs/${id}-r3/`;
const { A } = await import(D + 'quelle/leben.mjs');
const P = D + 'flaeche/project/';
let h = fs.readFileSync(P + 'Main.dc.html', 'utf8');
const old = [...new Set(h.match(/\/_blob\/[0-9a-f]+/g))];
if (old.length !== 2) throw new Error('Blobs ' + old);
h = h.replace(old[0], szene).replace(old[1], tuerme).replace(/<title>.*<\/title>/, `<title>${titel}</title>`);
const layer = (b) => `<svg viewBox="-340 -10 1580 680" width="1580" height="680" style="position:absolute;left:0;top:0;width:1580px;height:680px;pointer-events:none" aria-hidden="true">${b}</svg>`;
const g = (a, i) => `<g transform="{{ w${i} }}" opacity="{{ z${i} }}">${F[a.fig]}</g>`;
const idx = A.map((a, i) => i), yv = (a) => (a.pts ? a.pts[0][1] : a.y);
const boden = idx.filter((i) => !A[i].luft).sort((i, j) => yv(A[i]) - yv(A[j])).map((i) => g(A[i], i)).join('');
const luft = idx.filter((i) => A[i].luft).map((i) => g(A[i], i)).join('');
// Bewohner-Ebene zwischen Spielobjekten und Gegnern: vor der zweiten Ebene
const starts = [...h.matchAll(/<svg viewBox="-340 -10 1580 680"/g)].map((m) => m.index);
h = h.slice(0, starts[1]) + layer(boden) + '\n' + h.slice(starts[1]);
h = h.replace('<button class="still" onClick="{{ tuerme }}">', '<button class="still" onClick="{{ rueckzug }}">{{ rueckzugText }}</button>\n<button class="still" onClick="{{ tuerme }}">');
h = h.replace('<sc-if value="{{ zeigRaster }}"', layer(luft) + '\n<sc-if value="{{ zeigRaster }}"');
// Bewegung: eigener Takt
const code = `const AKTEURE = ${JSON.stringify(A)};\n${pose.toString()}\nclass Component extends DCLogic {`;
h = h.replace('class Component extends DCLogic {', code);
h = h.replace('renderVals() {', `rueckzugVals(v) {
    const s = this.state, t = s.leben || 0;
    for (let i = 0; i < AKTEURE.length; i++) { const a = AKTEURE[i], q = pose(a, t), sicht = a.hide ? (s.heim === undefined ? 1 : s.heim) : 1;
      v['w' + i] = 'translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ') rotate(' + q.rot.toFixed(1) + ') scale(' + (q.s * q.sx).toFixed(3) + ' ' + (q.s * q.sy).toFixed(3) + ')'; v['z' + i] = (q.al * sicht).toFixed(2); }
    v.rueckzugText = s.welle2 ? 'Welle vorbei: Volk kommt zurück' : 'Welle starten: Volk zieht sich zurück';
    v.rueckzug = () => this.setState((o) => ({ welle2: !o.welle2 }));
  }
  renderVals() {`);
h = h.replace(/\n    return v;\n  }\n}\n<\/script>/, "\n    this.rueckzugVals(v);\n    return v;\n  }\n}\n</script>");
h = h.replace(/componentDidMount\(\) \{/, `componentDidMount() {
    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) this.volk = setInterval(() => this.setState((o) => { const ziel = o.welle2 ? 0 : 1, jetzt = o.heim === undefined ? 1 : o.heim; return { leben: (o.leben || 0) + .08, heim: Math.max(0, Math.min(1, jetzt + Math.sign(ziel - jetzt) * .13)) }; }), 80);`);
h = h.replace(/componentWillUnmount\(\) \{/, 'componentWillUnmount() { clearInterval(this.volk);');
for (const k of ['rueckzugVals(v)', 'this.volk = ', 'AKTEURE', '{{ w0 }}', 'onClick="{{ rueckzug }}"']) if (!h.includes(k)) throw new Error('fehlt ' + k);
if ((h.match(/this\.rueckzugVals\(v\)/g) || []).length !== 1) throw new Error('renderVals nicht angeschlossen');
fs.writeFileSync(P + 'Main.dc.html', h);
// Skript syntaktisch pruefen und einmal ausfuehren
const js = h.split('data-dc-script')[1].split('>').slice(1).join('>'); const src = h.slice(h.lastIndexOf('data-dc-script')); const body = src.slice(src.indexOf("}'>") + 3, src.lastIndexOf('</script>'));
const C = new Function('DCLogic', 'window', body + '\nreturn Component;')(class { setState(x) { Object.assign(this.state, typeof x === 'function' ? x(this.state) : x); } }, {});
const vals = new C({}).renderVals();
const miss = [...new Set([...h.matchAll(/\{\{ (\w+) \}\}/g)].map((m) => m[1]))].filter((k) => vals[k] === undefined && !/^(true|false)$/.test(k));
const cj = JSON.parse(fs.readFileSync(P + 'canvas.json')); cj.title = titel; fs.writeFileSync(P + 'canvas.json', JSON.stringify(cj));
console.log(id, 'HTML', Math.round(h.length / 1024), 'KB | offene Platzhalter', miss.length, miss.slice(0, 8));
