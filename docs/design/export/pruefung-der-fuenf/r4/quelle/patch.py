import sys,re,pathlib
Q=pathlib.Path(sys.argv[1])
def sub(f,a,b,n=1):
    p=Q/f; t=p.read_text()
    assert t.count(a)>=1,(f,a)
    p.write_text(t.replace(a,b,n))
def cut(f,start,end,b):
    p=Q/f; t=p.read_text(); i=t.index(start); j=t.index(end)
    p.write_text(t[:i]+b+t[j:])
# Szene: Rinnen und Loecher weg
cut('scene.mjs','// ---- 4 Goetterlicht','// ---- 6 Weg','')
# Alter Tempel, Reif, Ratsbank weg; neuer Tempel und Bauten
cut('scene.mjs','// Tempel der Pruefung (10..14 / 0..1)','// ---- 8 Rand','''// Tempel der Pruefung aus Runde 3 (10..14 / 0..1) mit Treppe, Feuerschalen und fuenf Siegelfassungen
for (const teil of [tempel(), saeulentor(), obelisk(), schalen(), dreifuss()]) teil.forEach((e) => s.add(e));
export const SIEGEL = NAMES.map((n, i) => ({ n, x: 498 + i * 26, y: 139 }));
for (const t of SIEGEL) { s.c(t.x, t.y, 10.4, GOLD, 1.6); s.c(t.x, t.y, 7.4, M.d, 1.2); siegel({ path: (d, f) => s.f(d, f), line: (d, c, w) => s.l(d, c, w) }, t.n, t.x, t.y, 0.95, '#8a7450'); }

''')
sub('scene.mjs',"import { PATH,","import { tempel, saeulentor, obelisk, schalen, dreifuss } from './r3/tempel.mjs';\nimport { siegel } from './r3/gods.mjs';\nimport { PATH,")
sub('scene.mjs','[330, 44, 30], [350, 50, 22], [424, 44, 34]','[300, 46, 28], [316, 52, 20]')
# Layout
cut('layout.mjs',"  { name: 'Himmelsriss Gewitterseite'","  { name: 'Turm der fuenf Schalen'",'')
p=Q/'layout.mjs'; t=p.read_text()
i=t.index("  { name: 'Himmelsriss Morgenseite'"); j=t.index('];',i)
t=t[:i]+'''  { name: 'Saeulentor der alten Pruefung', kacheln: box(7, 8, 2, 3) },
  { name: 'Runenobelisk', kacheln: box(16, 16, 5, 7) },
  { name: 'Feuerschale links', kacheln: [[10, 3]] },
  { name: 'Feuerschale rechts', kacheln: [[14, 3]] },
  { name: 'Opferschale auf Dreifuss', kacheln: box(6, 6, 10, 11) },
'''+t[j:]
p.write_text(t)
# Fortschritt: nur noch Tempelsiegel (und Schale im Turm)
cut('fx.mjs','export function fortschritt(n)','const at = (fig, x, y','''export function fortschritt(n) {
  const [a, b] = FARBE[n]; const s = new S();
  const t = SIEGEL.find((q) => q.n === n);
  s.c(t.x, t.y, 15, b, 0, 0.55); s.c(t.x, t.y, 10.4, '#ffe59a', 1.6); s.c(t.x, t.y, 8, a, 1.2);
  siegel({ path: (d, f) => s.f(d, f), line: (d, c, w) => s.l(d, c, w) }, n, t.x, t.y, 1.05, '#fffaf0');
  s.p(star(t.x + 6, t.y - 9, 5), '#fffbe0', 0.8);
  return s.toString();
}

''')
sub('fx.mjs',"import { FAEDEN, REIF, THRONE, cl } from './scene.mjs';","import { SIEGEL } from './scene.mjs';\nimport { siegel } from './r3/gods.mjs';")
sub('fx.mjs',"at('woelkchen', 74, 100, 'wiegen', 0), at('woelkchen', 448, 317, 'wiegen', 2), at('woelkchen', 828, 436, 'wiegen', 1),\n  ",'')
sub('fx.mjs',"[560, 469, 560][i], [80, 96, 8][i]","[550, 550, 470][i], [17, 114, 108][i]")
sub('fx.mjs',"  faden: { dash: [10, 14], periodeS: 1.2 },\n",'')
# Runen statt Maeander/X
p=Q/'gods.mjs'; t=p.read_text()
t,n=re.subn(r"const meander = \(s, x0, x1, y, col, sw = 1\.2\) => \{.*\n","const meander = (s, x0, x1, y, col, sw = 1.2) => { let i = 0; for (let x = x0 + 4; x < x1 - 3; x += 9.5) rune(s, x, y, 0.55, i++, col, sw); };\n",t); assert n==1
a="s.l('M-3 -25l6 6M3 -25l-6 6', INK, 1.5);"; assert a in t
t=t.replace(a,"rune(s, 0, -22, 0.6, 1, INK, 1.4);")
t="import { rune } from './runen.mjs';\n"+t
p.write_text(t)
# compose/render
sub('render.mjs',".listen(0);",".listen(8143);")
sub('render.mjs',"D + 'tmp/v2560.png'","D + 'vorschau-2560.png'")
sub('render.mjs',"D + 'tmp/v1920.png'","D + 'vorschau-1920.png'")
