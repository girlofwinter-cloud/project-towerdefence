import re
def ed(p, pairs):
    s=open(p).read()
    for a,b in pairs:
        if a not in s: print('FEHLT',p,a[:70]); continue
        s=s.replace(a,b)
    open(p,'w').write(s)
# Boden gedaempfter, Horizont dunstig
ed('lib.mjs',[("g: '#dcae78', gL: '#ecc48a', gLL: '#fadfa6', gD: '#c6946e', gDD: '#a37a7a'","g: '#cfae8a', gL: '#ddc09c', gLL: '#edd8b4', gD: '#bc9880', gDD: '#9c8084'"),
 ("warm: '#ff9446', sun: '#ffc95e', cool: '#4f62ac'","warm: '#f4a066', sun: '#f6cc80', cool: '#66709c'"),
 ("sky1: '#35549c', sky2: '#7a66ae', sky3: '#e4707e', sky4: '#ffb45c'","sky1: '#8f98b8', sky2: '#a9a4bc', sky3: '#c9b0b4', sky4: '#e2c6ae'"),
 ("grass: '#8aa436', grassL: '#b6c648', grassD: '#5a7c34'","grass: '#93a058', grassL: '#adb56a', grassD: '#6e8250'")])
s=open('scene.mjs').read()
s=s.replace("weich(-120, 620, 640, 470, C.warm, .3, 3, 6);","weich(-120, 620, 640, 470, C.warm, .2, 3, 6);")
s=s.replace("i % 2 ? '#fbe3ba' : '#b98272', .66","i % 2 ? '#ecd6b4' : '#b28c7c', .5").replace("flat(s, taper(p, 4, 1, .28), C.gLL, .62)","flat(s, taper(p, 3, 1, .28), C.gLL, .35)").replace("C.grassD, .5); flat","C.grassD, .25); flat")
# Wiesen: wenige grosse am Rand, zwei leise Taschen
a=s.index("  wiese(330, 478"); b=s.index("  // die Sitzstufen laufen durch")
s=s[:a]+"""  wiese(-60, 470, 130, 190, 131, .9); wiese(960, 470, 130, 190, 133, .9);
  wiese(-230, 340, 150, 90, 139); wiese(-220, 600, 140, 80, 141); wiese(1120, 340, 150, 90, 143); wiese(1130, 610, 140, 80, 145);
  wiese(230, 644, 130, 22, 121, .7); wiese(660, 646, 150, 22, 123, .7); wiese(380, 484, 130, 40, 101, .5);
"""+s[b:]
s=s.replace("flat(s, blob(x - rx * .14, y - ry * .16, rx * .62, ry * .55, 14, .34, q), C.grassL, .65 * op);","flat(s, blob(x - rx * .1, y - ry * .12, rx * .7, ry * .62, 16, .14, q), C.grassL, .35 * op);").replace("pts + 6, .34, rng(seed + 1)","pts + 6, .14, rng(seed + 1)")
# Horizont
a=s.index("  for (const [x, y, w, col] of [[-250, 2, 70"); b=s.index("  // ---------- 4 Raenge im Rand")
s=s[:a]+"""  // ferne Ebene: dunstiges Meer, zwei grosse Inselformen, ruhige Mauer
  flat(s, 'M-340 17H1240V64H-340Z', '#93aeb6'); flat(s, 'M-340 17H1240V23H-340Z', '#e2cdb6', .7); flat(s, 'M-340 34H1240V64H-340Z', '#a8bcbc', .6);
  for (const [x, y, w] of [[-150, 20, 190], [1010, 20, 220]]) flat(s, `M${x - w / 2} ${y}q${w * .2} -15 ${w * .45} -12q${w * .2} -6 ${w * .55} 12Z`, '#a39cb4', .8);
  for (let i = 0; i < 22; i++) { const x = rr(R, -340, 1240), y = rr(R, 25, 42); ln(s, `M${f1(x)} ${f1(y)}h${f1(rr(R, 8, 22))}`, '#d8e0da', 1.5, .6); }
  const galerie = (x0, x1) => { flat(s, `M${x0} 46H${x1}V64H${x0}Z`, '#c2aea6'); flat(s, `M${x0 - 2} 43H${x1 + 2}V48H${x0 - 2}Z`, '#d6c4b4'); for (let x = x0 + 22; x < x1; x += 46) flat(s, `M${x} 50h5v14h-5Z`, '#a99298', .7); };
  galerie(-340, -96); galerie(84, 398); galerie(542, 818); galerie(996, 1240);
  for (const [x, y] of [[204, 46], [352, 46], [596, 46], [712, 46]]) { flat(s, `M${x - 6} ${y}C${x - 5} ${y - 9} ${x - 3} ${y - 12} ${x} ${y - 12}C${x + 3} ${y - 12} ${x + 5} ${y - 9} ${x + 6} ${y}Z`, '#8d7688'); s.circ(x, y - 15, 3.6, '#8d7688'); s.ell(x, y - 17, 8, 2.6, '#8d7688'); }
"""+s[b:]
# Haeuser und Staende: am Rand gebuendelt, nicht im Fernen
s=s.replace("haus(s, -196, 404, 56, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -256, 444, 46, 36, { segelCol: C.saff }); haus(s, -190, 564, 52, 40, { segelCol: C.terra });","haus(s, -196, 424, 56, 46, { segelCol: '#23899a', tuer: C.wine }); haus(s, -190, 564, 52, 40, { segelCol: C.terra });")
s=s.replace("haus(s, 1092, 392, 54, 46, { segelCol: C.wine }); haus(s, 1152, 438, 44, 36, { segelCol: C.saff }); haus(s, 1106, 566, 56, 42, { segelCol: C.terra });","haus(s, 1096, 424, 54, 46, { segelCol: C.wine }); haus(s, 1106, 566, 56, 42, { segelCol: C.terra });")
s=s.replace("stand(s, 916, 564, '#23899a', 'krug'); ","").replace("stand(s, -122, 584, C.terra, 'krug');","")
# Blumen: nur wenige Gruppen am Rand
a=s.index("  [[120, 560, 12, C.red]"); b=s.index("  return s;\n}")
s=s[:a]+"""  [[-34, 450, 8, C.saff], [36, 588, 8, C.red], [938, 620, 9, C.red], [-200, 300, 9, C.red], [1100, 320, 9, C.viol], [236, 644, 8, C.red], [700, 648, 7, C.saff], [340, 488, 5, C.white]].forEach(([x, y, n, c], i) => beet(x, y, n, c, 300 + i));
"""+s[b:]
s=re.sub(r"\[\[-6, 298, 1, C\.pink\].*?\]\.forEach\(\(\[x, y, k, c\], i\) => bluehbusch","[[-6, 300, .9, C.pink], [-70, 562, .9, C.wine], [906, 300, .8, C.pink], [972, 512, .8, C.pink], [-280, 520, 1.1, C.wine], [1180, 500, 1, C.wine]].forEach(([x, y, k, c], i) => bluehbusch",s)
# Geroell und Sternbild leiser
s=s.replace("for (let i = 0; i < 6; i++) { const x = cx + rr(R, -26, 26)","for (let i = 0; i < 3; i++) { const x = cx + rr(R, -26, 26)")
open('scene.mjs','w').write(s)
ed('figs.mjs',[("for (const [r, a0, a1, n] of [[412, 196, 226, 7], [338, 300, 338, 7], [486, 326, 352, 5]])","for (const [r, a0, a1, n] of [[338, 300, 338, 4]])")])
# Akteure ausduennen und Rueckzug kennzeichnen
s=open('leben.mjs').read()
i=s.index("// ---------- pose")
s=s[:i]+"""// Runde 4: ein Drittel weniger, Horizont ruhig; hide = zieht sich waehrend einer Welle zurueck
{
  const zaehler = {};
  const weg = (a) => {
    const n = (zaehler[a.fig.replace(/-(wein|terra|tuerkis|gelb|pink|blau|saffran)$/, '')] = (zaehler[a.fig.replace(/-(wein|terra|tuerkis|gelb|pink|blau|saffran)$/, '')] ?? -1) + 1);
    if (a.y > 0 && a.y < 60 && a.art !== 'kreisen') return true;          // Galerie, Boote, Fahnen am Horizont
    if (a.fig === 'moewe') return n % 2 === 1;
    if (a.fig.startsWith('falter') || a.fig === 'bluetenblatt') return a.x % 3 !== 0 && !(a.x > 700 && a.y < 320);
    if (a.fig.startsWith('wimpel')) return true;
    if (/^(sitzt|jubelt)-/.test(a.fig)) return n % 2 === 1;
    if (a.art === 'gehen') return a.ph > .2 && a.fig !== 'traeger';
    if (a.fig === 'wasserfunkel') return n % 2 === 1;
    if (a.art === 'schwarm') return a.i > 3;
    return false;
  };
  for (let k = A.length - 1; k >= 0; k--) if (weg(A[k])) A.splice(k, 1);
  const MENSCH = /^(steht|sitzt|jubelt)-|^(traegerin|traeger|pilger|hirte|deuterin|kind|toepfer|weberin)$/;
  for (const a of A) if (MENSCH.test(a.fig) || a.art === 'schwarm' || a.fig.startsWith('falter') || a.fig === 'bluetenblatt') a.hide = true;
}

"""+s[i:]
s=s.replace("export function pose(a, t) {","export function pose(a, t, welle = false) {").replace("  switch (a.art) {","  if (welle && a.hide) { q.al = 0; return q; }\n  switch (a.art) {")
open('leben.mjs','w').write(s)
ed('mech.mjs',[("export const akteur = (a, t) => { const q = pose(a, t);","export const akteur = (a, t, welle) => { const q = pose(a, t, welle);"),("export const leben = (t, luft) => A.filter((a) => !!a.luft === luft).sort((a, b) => a.y - b.y).map((a) => akteur(a, t)).join('');","export const leben = (t, luft, welle) => A.filter((a) => !!a.luft === luft).sort((a, b) => a.y - b.y).map((a) => akteur(a, t, welle)).join('');"),
 ("leben(zeit, false);","leben(zeit, false, !!gegner);"),("+ leben(zeit, true) +","+ leben(zeit, true, !!gegner) +")])
ed('flaeche.mjs',[("return `<g class=\"le a${i}\"","return `<g class=\"le a${i}${a.hide ? ' rueck' : ''}\""),
 ("body{margin:0;background:#2b1a10}\n${leCss}","body{margin:0;background:#2b1a10}\n${leCss}\n.rueck{transition:opacity 1.2s}.welle-an .rueck{opacity:0!important;animation-play-state:paused}"),
 ("<div style=\"width:{{ W }}px;height:{{ H }}px;","<div class=\"{{ wk }}\" style=\"width:{{ W }}px;height:{{ H }}px;"),
 ("showGegner: st.gegner,","showGegner: st.gegner, wk: st.gegner ? 'welle-an' : '',"),
 ("this.state = { zu: null, knall: null, laedt: false, proph: false, gegner: true,","this.state = { zu: null, knall: null, laedt: false, proph: false, gegner: false,"),
 ("background:#fff6e0\">Gegner</button>","background:#fff6e0\">Welle an/aus</button>"),
 ("title: 'Akt III: Drei Tore (mehr Leben)'","title: 'Akt III: Drei Tore (mehr Leben)'")])
# fuer .welle-an: Animation anhalten wuerde opacity ueberschreiben
ed('flaeche.mjs',[(".welle-an .rueck{opacity:0!important;animation-play-state:paused}",".welle-an .rueck{animation:none!important;opacity:0}")])
ed('probe.mjs',[("8210","8210")])
ed('views.mjs',[("docs/design/export/drei-tore/r2/vorschau-1280.png","../drei-tore-r3/vorschau-1280.png")])
s=open('views.mjs').read().replace("'/private/tmp/claude-501/s/470520097575/scratchpad/bau7/../drei-tore-r3/vorschau-1280.png'","'/private/tmp/claude-501/s/470520097575/scratchpad/designs/drei-tore-r3/vorschau-1280.png'").replace("Bisher (Runde 2)","Runde 3").replace("Neu (Runde 3, mehr Leben)","Runde 4, ruhiger")
open('views.mjs','w').write(s)
