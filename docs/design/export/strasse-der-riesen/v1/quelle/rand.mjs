// Aussenrand: Rumpf und Arm der gestuerzten Statue (links), Tempelfront mit Riesensaeulen und Bogen (rechts), Haine.
import { C, S, smooth, blob, rng, rr, f1 } from './lib.mjs';
import { flat, shadowPoly, glyphs, bolt, stein, tuft, busch, zypresse, olive, saeuleSteht, amphore, zelt, reisender } from './objekte.mjs';
const INK = C.ink, NO = { stroke: null, nostroke: true };
const fold = (s, d, w = 2.4, col = C.mLine) => s.line(d, col, w, { op: 0.85 });

export function rumpf(s) {
  shadowPoly(s, [[-290, 422], [30, 398], [-30, 444], [-340, 452]], 0.26);
  // liegender Oberkoerper: Huefte links (schmal), Brustkorb und Schultern rechts
  s.path('M-312 312Q-318 296 -296 290L-226 284Q-194 282 -168 254Q-134 208 -74 200Q-18 196 6 232Q22 256 24 292Q48 318 40 356Q34 388 6 398Q-22 420 -62 408Q-110 400 -152 396Q-196 394 -236 408L-304 410Q-326 380 -312 312Z', C.m, { sw: 4 });
  // Licht oben, Schatten unten
  flat(s, 'M-298 296L-228 290Q-190 288 -162 258Q-128 214 -76 207Q-40 205 -14 220Q-70 222 -110 248Q-150 284 -198 302Q-250 314 -306 318Z', C.mL);
  flat(s, 'M36 352Q32 384 4 394Q-22 416 -62 404Q-150 388 -236 402L-300 405Q-308 396 -310 384Q-230 388 -150 372Q-60 362 36 352Z', C.mD);
  // Gewandfalten: von der Schulterspange zur Huefte, gebuendelt
  const falten = [[-44, 252, -110, 262, -222, 312], [-46, 262, -108, 298, -226, 334], [-42, 272, -96, 334, -224, 358], [-34, 276, -74, 356, -200, 386], [-24, 272, -30, 342, -90, 384]];
  for (const [x0, y0, cx, cy, x1, y1] of falten) {
    flat(s, `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}Q${cx + 4} ${cy + 15} ${x0 + 4} ${y0 + 5}Z`, C.mD, 0.9);
    fold(s, `M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`, 2.6);
    s.line(`M${x0 - 4} ${y0 - 4}Q${cx - 2} ${cy - 7} ${x1 + 4} ${y1 - 7}`, C.mL, 3, { op: 0.9 });
  }
  // Halsausschnitt mit Goldsaum, Halsstumpf zeigt zum Kopf
  s.path('M12 306Q30 292 44 300Q58 330 48 366Q38 386 16 388Q-6 366 -4 340Q-2 318 12 306Z', C.m, { sw: 3.6 });
  s.path('M40 300Q58 306 52 330Q62 348 48 368Q36 378 34 366Q42 350 32 334Q40 320 30 308Z', C.mS, { sw: 2.8 });
  s.line('M4 262Q-18 290 -14 340Q-10 378 12 396', C.ink, 9); s.line('M4 262Q-18 290 -14 340Q-10 378 12 396', C.gold, 4.6);
  // Guertel (Bronze) an der Huefte mit Schnalle
  s.path('M-252 284L-222 283Q-208 340 -224 408L-256 410Q-240 344 -252 284Z', C.bronze, { sw: 3.4 });
  flat(s, 'M-249 288L-240 287Q-228 344 -244 404L-251 405Q-236 344 -249 288Z', C.bronzeL);
  s.circ(-231, 346, 17, C.gold, { stroke: INK, sw: 3 }); s.circ(-231, 346, 10, C.goldL, { stroke: INK, sw: 1.8 }); s.path(bolt(-231, 346, 0.75), C.bronzeD, NO);
  // Schurz-Lappen (Pteryges) links vom Guertel
  for (let i = 0; i < 5; i++) { const y = 290 + i * 23; s.path(`M-256 ${y}L-300 ${y - 2}Q-318 ${y + 10} -300 ${y + 20}L-254 ${y + 21}Z`, i % 2 ? C.m : C.mL, { sw: 2.8 }); s.circ(-298, y + 9, 3.4, C.gold, { stroke: INK, sw: 1.4 }); }
  // Schulterspange mit Donner
  s.circ(-36, 254, 22, C.gold, { stroke: INK, sw: 3.2 }); s.circ(-36, 254, 13, C.goldL, { stroke: INK, sw: 1.8 }); s.path(bolt(-36, 254, 0.95), C.bronzeD, NO);
  s.line('M-150 222l14 22l-8 18l16 18', INK, 2.4); s.line('M-90 400l-14 -16l4 -14', INK, 2);
  glyphs(s, [[-186, 386], [-168, 384], [-150, 382]], 1.2, C.mLine);
  for (const [x, y, rx] of [[-214, 286, 26], [-120, 208, 24], [-96, 402, 28]]) { flat(s, blob(x, y, rx, 7, 9, 0.25, rng(x + 500)), C.meadowD, 0.92); flat(s, blob(x + 4, y - 2, rx * 0.55, 3.6, 7, 0.25, rng(x + 9)), C.meadowL); }
  stein(s, -296, 428, 1.8); stein(s, -40, 428, 1.3); stein(s, -12, 424, 0.7);
  for (const [x, y] of [[-320, 420], [-246, 430], [-160, 418], [-58, 424], [8, 410], [24, 400]]) tuft(s, x, y, C.meadowD, 1.3);
  // Reisende lagern auf der Brust (Groessenmass)
  zelt(s, -122, 252, 30, 24, C.cream, '#3f78a8'); reisender(s, -98, 256, C.tent); reisender(s, -146, 256, '#3f78a8');
}
export function arm(s) {
  // Arm vom Rumpf zur Hand oben links (x 50, y 140)
  shadowPoly(s, [[-90, 236], [42, 168], [20, 196], [-120, 262]], 0.26);
  s.path('M-108 214Q-96 168 -50 136Q-10 108 38 112L46 158Q14 158 -18 178Q-48 200 -44 232Z', C.m, { sw: 4 });
  flat(s, 'M-100 210Q-88 170 -46 142Q-10 118 34 118Q-10 126 -40 148Q-76 176 -88 214Z', C.mL);
  flat(s, 'M44 154Q14 154 -16 174Q-46 196 -44 228L-56 226Q-56 190 -22 166Q10 146 42 144Z', C.mD);
  s.path('M-30 122L-6 112L14 162L-8 172Z', C.gold, { sw: 3 }); flat(s, 'M-26 122L-12 116L4 154L-4 158Z', C.goldL);
  glyphs(s, [[-16, 134], [-7, 150]], 0.9, C.bronzeD, 1);
  s.line('M-66 164l10 14l-4 14', INK, 2.2);
  tuft(s, -96, 240, C.meadowD, 1.2); stein(s, 14, 184, 1.1);
}
export function tempel(s) {
  // rechts: Sockel + drei Riesensaeulen, die oben aus dem Bild laufen
  shadowPoly(s, [[900, 214], [1070, 208], [960, 236], [860, 238]], 0.26);
  s.path('M884 194H1086L1094 214H876Z', C.m, { sw: 3.4 }); s.path('M896 180H1074L1086 194H884Z', C.mL, { sw: 3 });
  for (const [x, y, h] of [[920, 190, 230], [978, 192, 232], [1036, 190, 120]]) saeuleSteht(s, x, y, h, 34, h < 200);
  s.path('M1056 196L1098 176L1108 190L1068 214Z', C.m, { sw: 3 }); s.ell(1103, 183, 6, 10, C.mL, { sw: 2.4 });
  for (const [x, y] of [[880, 220], [1010, 224], [1094, 220]]) tuft(s, x, y, C.meadowD, 1.2);
  stein(s, 872, 208, 1.1); amphore(s, 952, 222, 1.1); amphore(s, 966, 226, 0.8);
}
export function bogen(s) {
  // rechts unten: eingestuerzter Riesenbogen
  shadowPoly(s, [[896, 462], [1120, 458], [1040, 492], [850, 494]], 0.26);
  s.path('M900 462V360Q904 322 946 304Q982 292 1006 306L998 324L1008 332Q978 326 958 340Q938 356 938 384V462Z', C.m, { sw: 3.6 });
  flat(s, 'M904 460V362Q908 326 946 310Q968 302 988 304Q950 316 930 340Q914 360 914 390V460Z', C.mL);
  s.path('M1052 462V382Q1052 360 1040 346L1056 340L1050 330L1070 322Q1098 350 1094 390V462Z', C.m, { sw: 3.6 });
  flat(s, 'M1074 458V386Q1074 356 1060 338L1070 332Q1090 356 1088 394V458Z', C.mD);
  for (const y of [380, 408, 436]) { s.line(`M902 ${y}H938`, C.mLine, 2); s.line(`M1054 ${y}H1094`, C.mLine, 2); }
  for (const d of ['M916 330l20 18', 'M942 310l10 24', 'M976 300l2 26']) s.line(d, C.mLine, 2);
  s.path('M892 462H946V474H892ZM1044 462H1102V474H1044Z', C.mD, { sw: 3 });
  // Keilstein am Boden
  s.path('M968 466L988 446L1014 450L1024 470L996 480Z', C.m, { sw: 3 }); flat(s, 'M972 464L989 449L1011 453L996 458Z', C.mL);
  glyphs(s, [[996, 466]], 1.4, C.mLine);
  for (const [x, y] of [[890, 478], [960, 482], [1040, 480], [1110, 476]]) tuft(s, x, y, C.meadowD, 1.3);
  stein(s, 1122, 470, 1.4);
}
export function hain(s) {
  // Zypressen- und Olivenhaine links/rechts/oben/unten
  const zy = [[-322, 190, 1.5], [-292, 172, 1.2], [-258, 186, 1.35], [-150, 96, 1.0], [-124, 104, 1.25], [-312, 66, 1.1], [-20, 56, 0.8],
    [1130, 140, 1.6], [1160, 158, 1.25], [1186, 134, 1.45], [1218, 300 - 80, 1.1], [1146, 390, 1.3], [1182, 404, 1.55], [1210, 396, 1.1], [1150, 640, 1.2], [-308, 640, 1.4], [-272, 652, 1.1], [1000, 640, 0.9]];
  for (const [x, y, k] of zy.sort((a, b) => a[1] - b[1])) zypresse(s, x, y, k);
  olive(s, -220, 108, 0.9); olive(s, -190, 596, 1.15); olive(s, -76, 640, 0.95); olive(s, 1070, 610, 1.15); olive(s, 1150, 66, 0.85); olive(s, 920, 62, 0.7);
  olive(s, -250, 460 - 0, 0.0001);
  for (const [x, y, k] of [[-40, 586, 1.2], [20, 600, 0.9], [-300, 470, 1.4], [-130, 466, 0.9], [888, 600, 1.1], [912, 612, 0.8], [1196, 560, 1.3], [1000, 560, 0.9], [-60, 70, 1.0], [886, 36, 0.8], [1090, 100, 0.9]]) busch(s, x, y, k);
}
// links unten: gebrochener Brunnen
export function brunnen(s) {
  s.ell(-176, 556 + 6, 56, 14, C.shade, { op: 0.28 });
  s.ell(-168, 552, 52, 20, C.m, { sw: 3.4 }); s.ell(-168, 548, 40, 13, C.water, { sw: 2.4 }); flat(s, smooth([[-196, 546], [-176, 540], [-150, 545], [-170, 550]]), C.waterL);
  saeuleSteht(s, -168, 548, 42, 14, false);
  s.ell(-168, 494, 18, 7, C.mL, { sw: 2.6 }); s.ell(-168, 493, 11, 3.6, C.water, { sw: 1.6 });
  amphore(s, -102, 566, 1.1); stein(s, -232, 566, 1.3);
}
