// Orogas klopft (Akt III, B-399; Bauvorlage docs/design/export/orogas-klopft/r3/vorlagen/ und r4/):
// gemalte Szene (SVG), Figuren und ihre Plätze vom designer (Zeiten: OROGAS_MOTION in config.js). Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-orogas-scene.mjs, nicht von Hand ändern.
export const OROGAS_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<path d="M-700 -340H1500V760H-700Z" fill="#b7a0cf"/>
<path d="M-700 -340H1500V-6Q400 6 -700 -6Z" fill="#9a9cb6"/>
<path d="M-700 -40Q0 -22 500 -14T1500 -34V14Q900 4 400 16T-700 12Z" fill="#aea6c2"/>
<path d="M-700 4Q0 -2 400 10T1500 2V36Q1300 46 1100 38T700 44T300 40T-60 50T-340 42T-700 48Z" fill="#c6b5cc"/>
<path d="M-700 24Q0 14 420 28T1500 18V52Q1340 66 1180 56T860 58T520 54T180 62T-60 66Q-130 80 -200 66T-340 74T-700 60Z" fill="#d2c5d2"/>
<path d="M-60 -2q95 -7 190 0q-95 5 -190 0Z" fill="#ddd2da" opacity="0.8"/>
<path d="M330 6q130 -7 260 0q-130 5 -260 0Z" fill="#ddd2da" opacity="0.8"/>
<path d="M640 -6q60 -7 120 0q-60 5 -120 0Z" fill="#ddd2da" opacity="0.8"/>
<path d="M1180 4q85 -7 170 0q-85 5 -170 0Z" fill="#ddd2da" opacity="0.8"/>
<path d="M-325 46C-283.2 33 -260.4 -6 -230 -6C-199.6 -6 -176.8 30.4 -135 46Z" fill="#c9bade" stroke="#7b6796" stroke-width="2" stroke-linejoin="round"/>
<path d="M-228 -4C-201.5 -2 -178.7 30.4 -138.8 44L-199.6 44Q-192 20 -228 -4Z" fill="#a793c2"/>
<path d="M-266.1 11.68C-252.8 -3.9200000000000017 -237.6 -6 -230 -5" fill="none" stroke="#ddd3e0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-155 44C-126.4 35.5 -110.8 10 -90 10C-69.2 10 -53.599999999999994 33.8 -25 44Z" fill="#d6c9e6" stroke="#7b6796" stroke-width="2" stroke-linejoin="round"/>
<path d="M-88 12C-70.5 14 -54.9 33.8 -27.6 42L-69.2 42Q-64 27 -88 12Z" fill="#b5a3cf"/>
<path d="M-114.7 21.56C-105.6 11.36 -95.2 10 -90 11" fill="none" stroke="#ddd3e0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M65 40C102.4 30 122.8 0 150 0C177.2 0 197.6 28 235 40Z" fill="#d6c9e6" stroke="#7b6796" stroke-width="2" stroke-linejoin="round"/>
<path d="M152 2C175.5 4 195.9 28 231.6 38L177.2 38Q184 20 152 2Z" fill="#b5a3cf"/>
<path d="M117.7 13.599999999999998C129.6 1.6000000000000014 143.2 0 150 1" fill="none" stroke="#ddd3e0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M275 40C299.2 33.5 312.4 14 330 14C347.6 14 360.8 32.2 385 40Z" fill="#e2d6ec" stroke="#7b6796" stroke-width="2" stroke-linejoin="round"/>
<path d="M332 16C346.5 18 359.7 32.2 382.8 38L347.6 38Q352 27 332 16Z" fill="#c4b3d8"/>
<path d="M309.1 22.84C316.8 15.04 325.6 14 330 15" fill="none" stroke="#ddd3e0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1080 50C1128.4 34.5 1154.8 -12 1190 -12C1225.2 -12 1251.6 31.400000000000002 1300 50Z" fill="#c9bade" stroke="#7b6796" stroke-width="2" stroke-linejoin="round"/>
<path d="M1192 -10C1223 -8 1249.4 31.400000000000002 1295.6 48L1225.2 48Q1234 19 1192 -10Z" fill="#a793c2"/>
<path d="M1148.2 9.079999999999998C1163.6 -9.519999999999996 1181.2 -12 1190 -11" fill="none" stroke="#ddd3e0" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M392 40Q470 30 600 34L596 44Q500 52 420 48Z" fill="#9c88ba"/>
<path d="M424 34V22Q432 11 440 22V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M426 34L428 26H436L438 34Z" fill="#7fb8a8"/>
<circle cx="432" cy="22" r="4" fill="#fffaf0" stroke="#6b578a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M450 34V22Q458 11 466 22V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M452 34L454 26H462L464 34Z" fill="#d98a6c"/>
<circle cx="458" cy="22" r="4" fill="#fffaf0" stroke="#6b578a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M476 34V22Q484 11 492 22V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M478 34L480 26H488L490 34Z" fill="#a8cbe0"/>
<circle cx="484" cy="22" r="4" fill="#fffaf0" stroke="#6b578a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M502 34V22Q510 11 518 22V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M504 34L506 26H514L516 34Z" fill="#a993c4"/>
<circle cx="510" cy="22" r="4" fill="#fffaf0" stroke="#6b578a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M528 34V22Q536 11 544 22V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M530 34L532 26H540L542 34Z" fill="#e8b45a"/>
<circle cx="536" cy="22" r="4" fill="#fffaf0" stroke="#6b578a" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M560 34V16Q568 5 576 16V34Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M416 33H588L585 39H419Z" fill="#f6e8cd" stroke="#6b578a" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="432" cy="34.6" rx="6" ry="1.8" fill="#f2c14e"/>
<ellipse cx="458" cy="34.6" rx="6" ry="1.8" fill="#f2c14e"/>
<ellipse cx="484" cy="34.6" rx="6" ry="1.8" fill="#f2c14e"/>
<ellipse cx="510" cy="34.6" rx="6" ry="1.8" fill="#f2c14e"/>
<ellipse cx="536" cy="34.6" rx="6" ry="1.8" fill="#f2c14e"/>
<path d="M594 2.3999999999999995Q594.8 7.2 599.6 8Q594.8 8.8 594 13.600000000000001Q593.2 8.8 588.4 8Q593.2 7.2 594 2.3999999999999995Z" fill="#fff6a1"/>
<path d="M-420 120C-418 92.3 -384 74.2 -380 101.4C-378 76.6 -344 76 -340 100.8C-338 75.6 -304 67.8 -300 93.1C-298 68.2 -264 65.8 -260 90.6C-258 65.3 -224 73.5 -220 98.9C-218 70.9 -184 91.6 -180 119.5Q-168.6 120 -204 125.3Q-300 131.4 -396 125.3Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-410.4 120Q-348 107.1 -295.2 117.7Q-242.4 104.8 -187.2 120Q-276 129.1 -410.4 120Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-305 250C-303 221.1 -267 202.5 -263 231C-261 204.9 -225 202.6 -221 228.7C-219 202.6 -183 203 -179 229C-177 202.9 -141 206.3 -137 232.4C-135 204.3 -99 221.5 -95 249.6Q-84.8 250 -116 254.8Q-200 260.2 -284 254.8Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-296.6 250Q-242 238.4 -195.8 248Q-149.6 236.4 -101.3 250Q-179 258.2 -296.6 250Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-217 218.2C-213 205.2 -188 205.6 -182 221.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-175 218.6C-171 205.5 -146 208.9 -140 224.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-133 221.2C-129 207.1 -104 224.3 -98 241.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-420 400C-418 369.4 -380.7 347.6 -376.7 377.7C-374.7 350.8 -337.3 350.5 -333.3 377.4C-331.3 350.1 -294 342.5 -290 369.8C-288 342.5 -250.7 349.7 -246.7 376.9C-244.7 350.1 -207.3 350.5 -203.3 377.3C-201.3 347.1 -164 369.3 -160 399.5Q-146.8 400 -186 406.2Q-290 413.2 -394 406.2Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-409.6 400Q-342 385 -284.8 397.4Q-227.6 382.4 -167.8 400Q-264 410.6 -409.6 400Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-260 520C-258 491.5 -224 470.3 -220 498.4C-218 473.6 -184 472.5 -180 497.3C-178 472.5 -144 473.7 -140 498.5C-138 473.4 -104 479.8 -100 505C-98 478.6 -64 493.2 -60 519.6Q-49.2 520 -80 525Q-160 530.8 -240 525Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-252 520Q-200 507.8 -156 517.8Q-112 505.6 -66 520Q-140 528.6 -252 520Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-176 487.4C-172 475 -149 476.2 -143 491" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-136 488.4C-132 475.9 -109 482.4 -103 497.4" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-96 494.4C-92 481.2 -69 495.8 -63 511.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-410 650C-408 619.1 -371.1 595.7 -367.1 626C-365.1 598.5 -328.3 587.6 -324.3 615C-322.3 588.3 -285.4 591.8 -281.4 618.5C-279.4 591.6 -242.6 585.4 -238.6 612.3C-236.6 584.7 -199.7 596.7 -195.7 624.2C-193.7 597.6 -156.9 600.3 -152.9 626.9C-150.9 596.9 -114 619.4 -110 649.4Q-94.4 650 -140 657.3Q-260 665.6 -380 657.3Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-398 650Q-320 632.3 -254 646.9Q-188 629.2 -119 650Q-230 662.5 -398 650Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-70 668C-68 638.4 -30.7 620.1 -26.7 649.3C-24.7 622.4 12.7 620.9 16.7 647.8C18.7 620.3 56 610.5 60 638C62 610.8 99.3 618.4 103.3 645.6C105.3 618.7 142.7 622.2 146.7 649.1C148.7 620 186 638.3 190 667.5Q202 668 164 673.6Q60 680 -44 673.6Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-59.6 668Q8 654.4 65.2 665.6Q122.4 652 182.2 668Q86 677.6 -59.6 668Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M64 627.1C68 613.5 94.3 621.1 100.3 637.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M107.3 634.9C111.3 621.4 137.7 624.9 143.7 641.1" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M150.7 637.5C154.7 622.9 181 641.3 187 658.8" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M330 674C332 645.6 368.9 631.9 372.9 659.8C374.9 632.9 411.7 626.6 415.7 653.4C417.7 625.4 454.6 611.1 458.6 639.1C460.6 612.5 497.4 615.9 501.4 642.6C503.4 615.8 540.3 621.6 544.3 648.5C546.3 621.4 583.1 629.7 587.1 656.8C589.1 628.3 626 645 630 673.5Q642.6 674 600 679.9Q480 686.6 360 679.9Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M342 674Q420 659.7 486 671.5Q552 657.2 621 674Q510 684.1 342 674Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M1010 640C1012 610.2 1049.3 591.9 1053.3 621C1055.3 592.9 1092.7 579.4 1096.7 607.6C1098.7 580.7 1136 582.4 1140 609.3C1142 582.4 1179.3 579.7 1183.3 606.6C1185.3 579 1222.7 589.3 1226.7 617C1228.7 586.7 1266 609.2 1270 639.4Q1284.4 640 1244 646.7Q1140 654.4 1036 646.7Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1020.4 640Q1088 623.7 1145.2 637.1Q1202.4 620.8 1262.2 640Q1166 651.5 1020.4 640Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M1014 627.8C1018 613.2 1044.3 594.8 1050.3 612.3" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1057.3 609.8C1061.3 595.7 1087.7 582.3 1093.7 599.1" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1100.7 596.8C1104.7 583.4 1131 585.1 1137 601.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-62 74L-36 124L-74 194L-46 266L-90 334L-62 406L-86 486L-44 544L-66 600L-10 642L-22 662L74 668L194 658L314 674L434 660L574 676L704 664L844 682L974 668L1084 644L1244 634L1500 60L-62 74Z" fill="#7d679c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-48 43L-37 71L-49 99L-62 70Z" fill="#9a84b8"/>
<path d="M-37 73l-12 29.85586885549128" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-22 93L-43 131L-55 159L-36 120Z" fill="#9a84b8"/>
<path d="M-43 133l-12 24.20356345642358" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-60 163L-48 202L-60 230L-74 190Z" fill="#9a84b8"/>
<path d="M-48 204l-12 20.354375635273755" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 235L-56 272L-68 300L-46 262Z" fill="#9a84b8"/>
<path d="M-56 274l-12 22.947561183013022" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-76 303L-64 342L-76 370L-90 330Z" fill="#9a84b8"/>
<path d="M-64 344l-12 22.19824029877782" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-48 375L-62 418L-74 446L-62 402Z" fill="#9a84b8"/>
<path d="M-62 420l-12 23.234422903507948" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-72 455L-53 487L-65 515L-86 482Z" fill="#9a84b8"/>
<path d="M-53 489l-12 27.782726721838117" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-30 513L-43 544L-55 572L-44 540Z" fill="#9a84b8"/>
<path d="M-43 546l-12 25.740922613069415" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-52 569L-26 593L-38 621L-66 596Z" fill="#9a84b8"/>
<path d="M-26 595l-12 28.757927239872515" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 611L-4 624L-16 652L-10 638Z" fill="#9a84b8"/>
<path d="M-4 626l-12 25.956106496974826" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8 631L38 637L26 665L-22 658Z" fill="#9a84b8"/>
<path d="M38 639l-12 29.904021601192653" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M88 637L146 635L134 663L74 664Z" fill="#9a84b8"/>
<path d="M146 637l-12 22.77473708242178" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208 627L266 638L254 666L194 654Z" fill="#9a84b8"/>
<path d="M266 640l-12 20.204044547863305" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M328 643L386 639L374 667L314 670Z" fill="#9a84b8"/>
<path d="M386 641l-12 25.936877399683" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M448 629L516 640L504 668L434 656Z" fill="#9a84b8"/>
<path d="M516 642l-12 28.57316560484469" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M588 645L651 642L639 670L574 672Z" fill="#9a84b8"/>
<path d="M651 644l-12 26.26292482484132" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M718 633L786 645L774 673L704 660Z" fill="#9a84b8"/>
<path d="M786 647l-12 29.4664171859622" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 651L921 647L909 675L844 678Z" fill="#9a84b8"/>
<path d="M921 649l-12 23.403141651302576" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M988 637L1041 628L1029 656L974 664Z" fill="#9a84b8"/>
<path d="M1041 630l-12 25.465077462606132" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1098 613L1176 611L1164 639L1084 640Z" fill="#9a84b8"/>
<path d="M1176 613l-12 20.90978460945189" fill="none" stroke="#5d4a7c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-46 40Q120 22 260 36T520 34Q640 22 720 40T900 34Q980 48 1060 34T1220 40Q1340 26 1500 38V600L1260 600L1100 610L990 634L860 648L720 630L590 642L450 626L330 640L210 624L90 634L-6 628L6 608L-50 566L-28 510L-70 452L-46 372L-74 300L-30 232L-58 160L-20 90L-46 40Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-44 36L-18 86L-56 156L-28 228L-72 296L-44 368L-68 448L-26 506L-48 562L8 604L-4 624L92 630L212 620L332 636L452 622L592 638L722 626L862 644L992 630L1102 606" fill="none" stroke="#eee8f6" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M6 607L-6 627L90 633L210 623L330 639L450 625L590 641L720 629L860 647L990 633L1100 609" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M353.5 130C360.6 148.2 374.5 175.4 354.3 191.4C334 207.4 276.7 219.5 231.8 226.1C186.9 232.6 123.1 238.4 84.7 230.8C46.3 223.1 22.3 196.9 1.3 180.1C-19.8 163.3 -38.6 147.7 -41.7 130C-44.7 112.3 -40.4 87.7 -16.9 74.1C6.7 60.6 58.8 54.4 99.3 48.8C139.9 43.3 191.2 35.4 226.6 40.9C262 46.4 290.6 67.2 311.8 82.1C332.9 96.9 346.4 111.8 353.5 130Z" fill="#d8cce8" opacity="0.496"/>
<path d="M336.1 124C332 136.9 309 150 288.6 159.2C268.2 168.4 240.7 175.8 213.8 179C186.8 182.2 153.9 181.5 126.8 178.2C99.8 174.9 69.4 168.2 51.4 159.2C33.5 150.1 20.5 136.2 18.9 124C17.3 111.8 25.2 96.7 41.8 86C58.4 75.2 88.6 64.1 118.7 59.5C148.8 54.9 189.9 54.6 222.3 58.3C254.7 61.9 294.1 70.6 313 81.6C332 92.5 340.1 111.1 336.1 124Z" fill="#d8cce8" opacity="0.48"/>
<path d="M675.1 210C677.9 235.8 691 273.2 667 290.9C643 308.6 576.4 307.5 530.9 316C485.4 324.5 440.2 344.8 394.2 341.9C348.2 339 283.7 320.4 254.8 298.4C225.9 276.4 212.5 236.1 220.6 210C228.7 183.9 271.8 159 303.4 141.6C335 124.2 368.3 118.9 410.1 105.8C451.9 92.8 514.3 58.3 554.3 63.4C594.3 68.4 629.9 111.6 650 136.1C670.1 160.5 672.2 184.2 675.1 210Z" fill="#d8cce8" opacity="0.434"/>
<path d="M608.1 204C610.4 217.8 609 237.1 594.4 248.1C579.8 259.2 546.9 265.5 520.5 270.1C494 274.8 463.9 278.8 436 276C408 273.2 370.4 265.2 352.5 253.2C334.7 241.2 325.6 219.1 328.9 204C332.2 188.9 355.2 175.8 372.2 162.4C389.2 149 405.9 127.7 430.7 123.5C455.5 119.2 496 130 521 137C546 143.9 566.2 154 580.7 165.2C595.2 176.3 605.8 190.2 608.1 204Z" fill="#d8cce8" opacity="0.42"/>
<path d="M439.7 430C436 452.2 384.2 469.9 359.9 491.4C335.7 512.8 324.4 551.8 294.2 558.5C264.1 565.2 218 539.9 179.1 531.8C140.2 523.7 85.7 526.9 60.8 509.9C35.9 492.9 31.5 457.6 29.6 430C27.6 402.4 27.4 368.2 48.9 344.5C70.5 320.8 120 291.5 159 288C198.1 284.6 245.9 312 283.2 323.7C320.4 335.3 356.2 340.3 382.3 358.1C408.4 375.8 443.5 407.8 439.7 430Z" fill="#d8cce8" opacity="0.37200000000000005"/>
<path d="M364.7 424C361.6 439.9 352.7 455.8 338.2 467.5C323.6 479.3 300.5 489.6 277.6 494.7C254.7 499.7 224.3 502.1 200.6 498C176.9 494 153.1 482.7 135.6 470.3C118.1 458 96.4 439.8 95.6 424C94.8 408.2 112.4 386.4 130.7 375.5C149 364.7 180.4 363.4 205.4 358.9C230.3 354.3 255.1 346 280.3 348.2C305.6 350.4 342.8 359.5 356.9 372.1C371 384.8 367.9 408.1 364.7 424Z" fill="#d8cce8" opacity="0.36"/>
<path d="M825.4 500C822.4 522.8 823.3 548.3 802.2 564.8C781.1 581.4 735 594.5 698.7 599.4C662.4 604.2 623.6 598.7 584.6 593.8C545.6 589 482.3 585.7 464.7 570C447.1 554.4 479.6 523.7 478.9 500C478.1 476.3 443.5 445.5 460.1 428.1C476.7 410.8 538.3 401 578.4 395.8C618.6 390.6 660.7 391.4 701 396.8C741.3 402.1 799.6 410.7 820.4 427.9C841.1 445.1 828.4 477.2 825.4 500Z" fill="#efccde" opacity="0.31"/>
<path d="M780.2 494C779.7 509.5 787.8 529.9 772.4 540C757.1 550 714.3 552.2 687.9 554.2C661.4 556.2 638.9 554.7 613.7 551.7C588.6 548.7 555.8 546 537 536.4C518.1 526.8 499 507.5 500.7 494C502.4 480.5 528.1 464.7 547.2 455.4C566.3 446.2 592.3 441.3 615.2 438.6C638 435.9 657.6 438 684.4 439.4C711.1 440.8 759.4 437.8 775.4 446.9C791.4 456 780.7 478.5 780.2 494Z" fill="#efccde" opacity="0.3"/>
<path d="M897.5 250C905.3 287.8 875.3 351 836.7 375.7C798.2 400.4 718.7 389.4 665.9 398.3C613.2 407.3 567.4 435 520.2 429.5C473 424 405.7 395.2 382.9 365.3C360.1 335.3 383.4 288.4 383.5 250C383.6 211.6 360.8 165.1 383.5 135.1C406.3 105 469.1 83.7 519.9 69.8C570.6 56 643 38.7 688.1 51.9C733.1 65.2 755.2 116.1 790.1 149.1C825 182.1 889.7 212.2 897.5 250Z" fill="#dfaecb" opacity="0.341"/>
<path d="M750.3 244C753.2 268.9 782.9 303.4 768.9 323.3C754.9 343.1 703.2 354.6 666.4 363.1C629.6 371.6 578.7 383.8 548.3 374.5C517.8 365.1 507.3 328.9 483.4 307.1C459.5 285.4 404.9 265.1 404.8 244C404.6 222.9 456 196.3 482.7 180.5C509.4 164.7 534.1 159.2 565.1 149.1C596.1 139 637.7 115.8 668.7 119.9C699.7 124 737.5 153 751.1 173.6C764.7 194.3 747.3 219.1 750.3 244Z" fill="#dfaecb" opacity="0.33"/>
<path d="M958.3 330C955.4 363.9 936 398.9 913.2 426.1C890.4 453.4 860.6 473.8 821.6 493.6C782.5 513.5 713.9 557.1 679 545.3C644.1 533.5 642.2 458.7 612.1 422.8C581.9 386.9 501.2 363 498 330C494.7 297 559.6 253.2 592.6 225C625.7 196.8 656.5 175.2 696.4 160.8C736.2 146.4 793 128.2 832 138.6C871.1 148.9 909.7 191 930.7 222.9C951.8 254.8 961.2 296.1 958.3 330Z" fill="#efccde" opacity="0.496"/>
<path d="M914.5 324C916.9 345.4 903.2 375.1 886 392.4C868.9 409.7 838.9 419.3 811.6 427.9C784.2 436.5 751.2 448.2 721.9 444C692.7 439.9 656.7 423 636 403C615.2 383 593.9 348.3 597.4 324C600.9 299.7 636 276.8 656.9 257.4C677.9 237.9 698 212.1 723.2 207.2C748.5 202.3 783.8 218.5 808.5 228C833.2 237.5 853.8 248.2 871.5 264.2C889.2 280.2 912.1 302.6 914.5 324Z" fill="#efccde" opacity="0.48"/>
<path d="M693.3 380C688.6 401.1 661.9 421.6 640.6 436.7C619.3 451.8 594 463.2 565.5 470.6C536.9 477.9 500.9 484.8 469.3 481C437.7 477.2 398.5 464.5 376.1 447.7C353.7 430.8 333.2 401.7 335 380C336.9 358.3 366.7 338 387.3 317.6C407.8 297.1 428 263.3 458.4 257.3C488.7 251.3 534.3 273 569.3 281.8C604.3 290.7 647.7 293.9 668.4 310.2C689.1 326.6 697.9 358.9 693.3 380Z" fill="#dfaecb" opacity="0.217"/>
<path d="M636.5 374C636.7 388.2 640 407.2 627.6 417.1C615.1 427 583.2 431.3 561.9 433.6C540.6 435.8 521.2 433.4 499.8 430.6C478.4 427.7 448.3 426 433.5 416.6C418.7 407.2 412.8 388.9 411.2 374C409.6 359.1 409 336 424.1 327.2C439.2 318.4 478.7 323.4 501.8 321.2C524.8 318.9 541.5 312 562.2 313.7C582.9 315.5 613.7 321.5 626 331.6C638.4 341.6 636.2 359.8 636.5 374Z" fill="#dfaecb" opacity="0.21"/>
<path d="M192.3 300C189.9 338.1 176.2 378.2 160.4 406.7C144.7 435.1 120.6 461.8 98 470.8C75.3 479.7 48.4 470 24.3 460.4C0.3 450.8 -31.1 439.8 -46.5 413C-61.8 386.3 -64.9 340.6 -67.7 300C-70.5 259.4 -77.6 199.9 -63.1 169.3C-48.6 138.7 -7 120 19.2 116.3C45.3 112.6 68 137.1 93.9 147.4C119.9 157.6 158.5 152.5 174.9 178C191.3 203.4 194.7 261.9 192.3 300Z" fill="#a895c5" opacity="0.341"/>
<path d="M158.1 294C157.5 315.2 143 340.5 131.9 355.8C120.9 371.1 106 379.3 91.7 385.6C77.4 392 63.3 395.8 46.4 393.8C29.4 391.9 1.3 390.5 -10.1 373.9C-21.4 357.2 -25.2 317.1 -21.7 294C-18.2 270.9 0.8 256.6 11.1 235.2C21.3 213.8 24.8 176.8 39.6 165.5C54.4 154.1 84 156.8 100 167.3C116 177.8 126 207.4 135.7 228.5C145.3 249.6 158.7 272.8 158.1 294Z" fill="#a895c5" opacity="0.33"/>
<path d="M263.5 560C267.1 579.9 258.2 606 232.2 623C206.2 639.9 150.3 660.2 107.3 662C64.3 663.7 14.4 642.1 -25.8 633.6C-65.9 625.1 -109.2 623.2 -133.5 610.9C-157.8 598.7 -171.4 577 -171.5 560C-171.7 543 -158.2 521.8 -134.5 508.8C-110.8 495.7 -66.1 485.4 -29.4 481.7C7.3 478 45.7 482.8 85.7 486.5C125.7 490.2 181 491.5 210.6 503.8C240.2 516 259.9 540.1 263.5 560Z" fill="#a895c5" opacity="0.465"/>
<path d="M182.6 554C183.1 563.4 155.9 575 138.3 582.8C120.8 590.5 100.4 596.9 77.4 600.3C54.4 603.7 27.8 604.7 0.3 603.2C-27.1 601.6 -68.2 599.4 -87.3 591.2C-106.4 583 -119.2 565 -114.3 554C-109.3 543 -76.8 533.4 -57.5 525.5C-38.2 517.5 -21.5 509.7 1.5 506.2C24.4 502.7 57.7 501.1 80 504.5C102.3 507.8 118.3 517.8 135.4 526.1C152.5 534.4 182.1 544.6 182.6 554Z" fill="#a895c5" opacity="0.45"/>
<path d="M646.4 620C645.2 631 588.2 643.7 552.6 652.3C517 660.9 478.8 667.5 433 671.8C387.1 676.2 319.5 682.2 277.6 678.5C235.8 674.8 211.4 659.6 182 649.8C152.6 640.1 109.5 631.3 101.5 620C93.4 608.7 102.6 590.6 133.6 582C164.7 573.5 237.2 571.6 287.9 568.8C338.5 565.9 392.2 562 437.6 564.9C482.9 567.9 525 577.3 559.8 586.5C594.6 595.7 647.6 609 646.4 620Z" fill="#a895c5" opacity="0.37200000000000005"/>
<path d="M523.1 614C523.5 621.9 540.2 633 522.1 638C503.9 642.9 448.9 641.2 414.2 643.5C379.5 645.7 341 653.2 313.9 651.4C286.7 649.6 266.4 638.9 251.3 632.7C236.3 626.4 226.3 620.7 223.5 614C220.6 607.3 218.1 598.1 234.3 592.6C250.5 587.1 289 583.5 320.6 581.1C352.3 578.6 391 576.3 424.2 577.9C457.3 579.4 503.1 584.4 519.5 590.4C536 596.5 522.7 606.1 523.1 614Z" fill="#a895c5" opacity="0.36"/>
<path d="M566.2 60C564.6 67.9 517.8 76.6 489.1 83.1C460.4 89.7 430.5 97.1 394 99.4C357.4 101.7 310 99.3 269.8 97C229.7 94.8 176 91.9 153.3 85.7C130.5 79.5 125.4 67.4 133.2 60C140.9 52.6 175.5 46.3 199.7 41.1C224 35.8 247.8 30.9 278.7 28.4C309.6 25.9 348.7 24.8 385.3 26C421.9 27.1 468.4 29.8 498.5 35.5C528.7 41.2 567.8 52.1 566.2 60Z" fill="#a895c5" opacity="0.248"/>
<path d="M461.4 54C462.1 58.5 454.7 63.7 441.8 67.9C428.8 72.1 407.3 77.7 383.7 79.3C360.1 80.8 323.2 79.1 300.2 77C277.1 75 259.2 70.7 245.6 66.9C232 63 220 58.5 218.6 54C217.2 49.5 222.7 43.3 237.1 39.9C251.4 36.6 281.5 34.8 304.8 33.6C328.1 32.4 354.8 31.5 376.9 32.7C399 33.9 423.3 37.2 437.4 40.7C451.4 44.3 460.6 49.5 461.4 54Z" fill="#a895c5" opacity="0.24"/>
<path d="M1307.4 520C1305.6 544.4 1281.6 573.3 1255 590.8C1228.4 608.3 1188.5 612.8 1147.8 625C1107 637.3 1052.2 668.3 1010.5 664.5C968.8 660.8 915.1 626.7 897.6 602.6C880 578.5 900.3 545.5 905.1 520C909.9 494.5 904.8 466.5 926.5 449.8C948.1 433.1 995 430.9 1034.8 419.7C1074.7 408.4 1127.3 378.1 1165.8 382.2C1204.3 386.3 1242.2 421.5 1265.8 444.5C1289.4 467.5 1309.2 495.6 1307.4 520Z" fill="#a895c5" opacity="0.496"/>
<path d="M1239.7 514C1238.5 530.2 1232.6 548.3 1216.8 561.1C1201 573.9 1172.8 584.2 1144.9 590.7C1117.1 597.2 1074.7 605.7 1049.6 600C1024.5 594.4 1014.6 570.9 994.4 556.6C974.1 542.3 928.6 528.4 928 514C927.4 499.6 970.1 483.6 990.7 469.9C1011.4 456.3 1026.6 437.1 1052 432.1C1077.5 427 1114.9 434.3 1143.5 439.7C1172.1 445 1207.7 451.7 1223.7 464.1C1239.7 476.5 1240.8 497.8 1239.7 514Z" fill="#a895c5" opacity="0.48"/>
<path d="M996.7 560C993.1 580.9 978.5 603.6 961.2 616.5C943.9 629.5 916.2 631.7 892.8 637.7C869.5 643.7 841.2 657 821 652.3C800.8 647.6 786.2 624.9 771.4 609.5C756.7 594.1 737.3 579.1 732.7 560C728 540.9 727.5 507.6 743.3 494.8C759.1 481.9 802.5 484.9 827.4 482.9C852.3 480.9 866.7 481.3 892.6 482.7C918.6 484.1 965.9 478.2 983.3 491.1C1000.6 504 1000.4 539.1 996.7 560Z" fill="#dfaecb" opacity="0.217"/>
<path d="M959.5 554C963.4 566.4 962.3 585.7 952.6 597.4C943 609.1 919.9 621.3 901.5 624.2C883.2 627 858.3 620.9 842.7 614.6C827.2 608.3 818.7 596.5 808.3 586.4C798 576.3 782.2 565.6 780.6 554C779 542.4 788.5 527 798.7 516.6C809 506.2 825 496.8 842 491.7C858.9 486.7 885.8 481.1 900.5 486.3C915.1 491.4 919.8 511.4 929.6 522.7C939.5 534 955.7 541.6 959.5 554Z" fill="#dfaecb" opacity="0.21"/>
<path d="M220.7 90C223 102.8 227.3 123.4 214.8 131.3C202.3 139.2 166.8 134.4 145.7 137.4C124.5 140.4 106.2 151.1 87.8 149.4C69.4 147.6 43.8 136.8 35.3 126.9C26.8 117 38.3 103 36.7 90C35.2 77 16.6 57.2 26 49C35.4 40.8 72 44.6 93.4 40.8C114.8 37.1 136.4 24.3 154.3 26.6C172.2 28.9 189.7 44.2 200.8 54.8C211.8 65.4 218.3 77.2 220.7 90Z" fill="#a9bcae" opacity="0.174"/>
<path d="M204.2 84C203.5 92.3 197.8 102.1 188.9 108.1C180 114.2 164.4 117.6 150.8 120.1C137.2 122.7 118.1 126.3 107.4 123.3C96.6 120.2 91.6 108.3 86.5 101.8C81.5 95.2 79.1 90.8 76.9 84C74.8 77.2 67.5 65.7 73.7 60.9C79.8 56.2 101.4 56.7 113.6 55.6C125.9 54.6 133.7 54.2 146.9 54.6C160.2 55 183.4 53.3 193 58.2C202.5 63.1 204.8 75.7 204.2 84Z" fill="#a9bcae" opacity="0.168"/>
<path d="M216.1 480C217.3 490.5 187.6 502.3 172.9 512.9C158.2 523.4 148.3 537.8 127.8 543.5C107.4 549.2 70 552.1 50.1 547C30.2 541.8 18.8 523.6 8.3 512.4C-2.3 501.2 -10 492.1 -13.3 480C-16.6 467.9 -24 447.6 -11.4 439.8C1.2 432.1 39.1 437.2 62.3 433.4C85.4 429.7 110.1 414.5 127.4 417.2C144.7 419.9 151.3 439.4 166.1 449.8C180.9 460.3 215 469.5 216.1 480Z" fill="#a9bcae" opacity="0.18600000000000003"/>
<path d="M179.7 474C178.4 481.8 167.5 488.9 158.6 495.8C149.7 502.8 140.5 512.7 126.5 515.8C112.4 518.9 86.7 518.5 74.3 514.5C62 510.5 58.5 498.4 52.5 491.7C46.5 484.9 41.4 481 38.3 474C35.3 467 27.7 455.6 34.1 449.5C40.4 443.3 62 438.7 76.6 437.1C91.2 435.4 106.9 437.5 121.8 439.6C136.8 441.6 156.8 443.5 166.5 449.3C176.1 455 181 466.2 179.7 474Z" fill="#a9bcae" opacity="0.18"/>
<path d="M426.7 197L411 211.9L380.5 219L349 220.7L320.6 215L304.4 203.6L302.3 190.1L315.1 176.3L347.1 167.5L389.3 166.7L417.6 180.3Z" fill="#8d7aae" opacity="0.36"/>
<path d="M429.7 190L414 204.9L383.5 212L352 213.7L323.6 208L307.4 196.6L305.3 183.1L318.1 169.3L350.1 160.5L392.3 159.7L420.6 173.3Z" fill="#d8cce8" opacity="0.5"/>
<path d="M429.7 191L305.3 184.1L318.1 170.3L350.1 161.5L392.3 160.7L420.6 174.3" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M224.9 337L218.5 361.1L179.4 374.2L138.1 369.5L89.8 371.7L71.4 348.7L58.2 323.3L91.3 303.2L134.5 291.5L183.7 294.8L206 317.1Z" fill="#8d7aae" opacity="0.36"/>
<path d="M227.9 330L221.5 354.1L182.4 367.2L141.1 362.5L92.8 364.7L74.4 341.7L61.2 316.3L94.3 296.2L137.5 284.5L186.7 287.8L209 310.1Z" fill="#d8cce8" opacity="0.5"/>
<path d="M227.9 331L61.2 317.3L94.3 297.2L137.5 285.5L186.7 288.8L209 311.1" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M631.4 447L639.5 470.1L594.7 482.9L546.6 478.4L490.6 480.3L467.9 458.4L488 438.2L503.5 420.2L542.1 401.8L598.1 407.8L644.1 422.7Z" fill="#8d7aae" opacity="0.36"/>
<path d="M634.4 440L642.5 463.1L597.7 475.9L549.6 471.4L493.6 473.3L470.9 451.4L491 431.2L506.5 413.2L545.1 394.8L601.1 400.8L647.1 415.7Z" fill="#d8cce8" opacity="0.5"/>
<path d="M634.4 441L491 432.2L506.5 414.2L545.1 395.8L601.1 401.8L647.1 416.7" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M757.3 207L743 221.4L724.5 236.2L686.1 243.8L651.7 232.4L631.5 216.3L642.6 199.2L656 184L686.2 170.4L726.9 175.2L764.5 185.9Z" fill="#8d7aae" opacity="0.36"/>
<path d="M760.3 200L746 214.4L727.5 229.2L689.1 236.8L654.7 225.4L634.5 209.3L645.6 192.2L659 177L689.2 163.4L729.9 168.2L767.5 178.9Z" fill="#d8cce8" opacity="0.5"/>
<path d="M760.3 201L645.6 193.2L659 178L689.2 164.4L729.9 169.2L767.5 179.9" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M282.5 567L278.6 582L245.5 594.5L193.2 598.4L152.2 587.6L131.4 574.2L104.9 557.2L140.5 542L194 537.4L238.9 544.3L273.2 553.1Z" fill="#8d7aae" opacity="0.36"/>
<path d="M285.5 560L281.6 575L248.5 587.5L196.2 591.4L155.2 580.6L134.4 567.2L107.9 550.2L143.5 535L197 530.4L241.9 537.3L276.2 546.1Z" fill="#d8cce8" opacity="0.5"/>
<path d="M285.5 561L107.9 551.2L143.5 536L197 531.4L241.9 538.3L276.2 547.1" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M30.4 217L21.6 241.2L7.7 259.2L-12.5 267.2L-35.7 260.6L-48.9 233.2L-39.3 204.5L-31 180.6L-12.2 169.3L10.4 166.9L22.2 192.3Z" fill="#8d7aae" opacity="0.36"/>
<path d="M33.4 210L24.6 234.2L10.7 252.2L-9.5 260.2L-32.7 253.6L-45.9 226.2L-36.3 197.5L-28 173.6L-9.2 162.3L13.4 159.9L25.2 185.3Z" fill="#d8cce8" opacity="0.5"/>
<path d="M33.4 211L-36.3 198.5L-28 174.6L-9.2 163.3L13.4 160.9L25.2 186.3" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M499 567L476.9 578.1L465.7 594.2L428.9 591.3L402 584.5L375.1 574.9L381.8 560L403.9 550.4L429 543L459.2 546L495.5 550.7Z" fill="#8d7aae" opacity="0.36"/>
<path d="M502 560L479.9 571.1L468.7 587.2L431.9 584.3L405 577.5L378.1 567.9L384.8 553L406.9 543.4L432 536L462.2 539L498.5 543.7Z" fill="#d8cce8" opacity="0.5"/>
<path d="M502 561L384.8 554L406.9 544.4L432 537L462.2 540L498.5 544.7" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1078 567L1064.4 591.8L1027.8 605.5L988.4 601.3L953.6 595.6L943.6 576L922.7 554.5L952.4 537.6L988.5 533.2L1020.3 537.9L1064.4 542.2Z" fill="#8d7aae" opacity="0.36"/>
<path d="M1081 560L1067.4 584.8L1030.8 598.5L991.4 594.3L956.6 588.6L946.6 569L925.7 547.5L955.4 530.6L991.5 526.2L1023.3 530.9L1067.4 535.2Z" fill="#d8cce8" opacity="0.5"/>
<path d="M1081 561L925.7 548.5L955.4 531.6L991.5 527.2L1023.3 531.9L1067.4 536.2" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M679 97L679 114.1L649.8 127.8L608.6 122L570.1 120.2L541.8 106.5L539.1 87.2L565.3 71.4L606.8 66.5L642.5 73.1L675.4 80.9Z" fill="#8d7aae" opacity="0.36"/>
<path d="M682 90L682 107.1L652.8 120.8L611.6 115L573.1 113.2L544.8 99.5L542.1 80.2L568.3 64.4L609.8 59.5L645.5 66.1L678.4 73.9Z" fill="#d8cce8" opacity="0.5"/>
<path d="M682 91L542.1 81.2L568.3 65.4L609.8 60.5L645.5 67.1L678.4 74.9" fill="none" stroke="#eee8f6" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M828.3 470.1L811.7 468.2L797.6 459.1L783.5 451.5L770.2 443L753.5 438.8L740.5 429L725.7 420.6L717.5 406.4L711 391.8L711 391.8L713.4 409.1L721 424.4L731.8 437.7L745.1 449L763.2 453.4L778.1 461.5L793.9 468.2L810.4 472.8L828.3 470.1Z" fill="#907ab2" opacity="0.55"/>
<path d="M828.3 470.1L810.4 472.8L793.9 468.2L778.1 461.5L763.2 453.4L745.1 449L731.8 437.7L721 424.4L713.4 409.1L711 391.8" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M828.3 470.1L811.7 468.2L797.6 459.1L783.5 451.5L770.2 443L753.5 438.8L740.5 429L725.7 420.6L717.5 406.4L711 391.8" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M813.7 468.2L799.6 459.1L785.5 451.5L772.2 443L755.5 438.8L742.5 429L727.7 420.6L719.5 406.4" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M788.8 461.3L786 468.1L782.8 479.5L773.5 488.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M730.5 433.5L723.6 438.4L718.9 441L716.7 455.7" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M691.1 345.3L683.7 337.8L682.6 328.9L688.8 319.8L681.6 311.2L689.4 302.7L681.7 293.4L687 285.1L688.2 276.5L688.2 276.5L680.6 284.1L672.1 292.4L679.9 302.2L674.8 311.2L681.5 320.1L674.7 329.7L675.7 338.9L691.1 345.3Z" fill="#907ab2" opacity="0.55"/>
<path d="M691.1 345.3L675.7 338.9L674.7 329.7L681.5 320.1L674.8 311.2L679.9 302.2L672.1 292.4L680.6 284.1L688.2 276.5" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M691.1 345.3L683.7 337.8L682.6 328.9L688.8 319.8L681.6 311.2L689.4 302.7L681.7 293.4L687 285.1L688.2 276.5" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M685.7 337.8L684.6 328.9L690.8 319.8L683.6 311.2L691.4 302.7L683.7 293.4L689 285.1" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M680.5 326.9L667.2 326L653.4 327.1L651.4 333.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M678.9 290.4L665.3 293.2L659.9 293.4L655.1 291.4" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M682.2 269.5L682.2 258.7L692.3 251.2L698.1 242.7L700.6 232.6L704.5 223L709.8 214.1L714.1 204.2L721.8 196.7L721.8 196.7L708.8 200.2L701.9 208.9L697.6 219L694 229.3L688.9 238.7L688.6 249.9L679.7 258L682.2 269.5Z" fill="#907ab2" opacity="0.55"/>
<path d="M682.2 269.5L679.7 258L688.6 249.9L688.9 238.7L694 229.3L697.6 219L701.9 208.9L708.8 200.2L721.8 196.7" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M682.2 269.5L682.2 258.7L692.3 251.2L698.1 242.7L700.6 232.6L704.5 223L709.8 214.1L714.1 204.2L721.8 196.7" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M684.2 258.7L694.3 251.2L700.1 242.7L702.6 232.6L706.5 223L711.8 214.1L716.1 204.2" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M688.5 247L678.7 243.5L671.9 239.3L660.8 235.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M709.9 207.6L699 201.1L696.7 192.9L677.4 184.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M832.1 590.1L823.7 586.6L814.4 589.7L806.6 583.8L798.3 580.8L789.1 582.3L782.5 573.7L774.1 572.1L765.5 570.9L765.5 570.9L772 578.5L779.8 583L787 590.5L795.6 593.4L806.1 586.4L813.7 594.2L822.2 598.6L832.1 590.1Z" fill="#907ab2" opacity="0.55"/>
<path d="M832.1 590.1L822.2 598.6L813.7 594.2L806.1 586.4L795.6 593.4L787 590.5L779.8 583L772 578.5L765.5 570.9" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M832.1 590.1L823.7 586.6L814.4 589.7L806.6 583.8L798.3 580.8L789.1 582.3L782.5 573.7L774.1 572.1L765.5 570.9" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M825.7 586.6L816.4 589.7L808.6 583.8L800.3 580.8L791.1 582.3L784.5 573.7L776.1 572.1" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M811.5 590.7L805.6 596.7L814.5 603.2L802.8 610.9" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M776.1 580.9L776.6 590.1L772.6 593.1L772 594.2" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M757.1 577.5L747.8 569L735.9 566.9L726.2 560L712.3 560.8L701.4 555.7L695.5 543.5L681.2 543.2L670.7 537.3L670.7 537.3L675.6 550.6L690.5 550.6L693.3 568.4L703.9 575.1L718.9 573.7L733.7 571.4L744.4 576.9L757.1 577.5Z" fill="#907ab2" opacity="0.55"/>
<path d="M757.1 577.5L744.4 576.9L733.7 571.4L718.9 573.7L703.9 575.1L693.3 568.4L690.5 550.6L675.6 550.6L670.7 537.3" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M757.1 577.5L747.8 569L735.9 566.9L726.2 560L712.3 560.8L701.4 555.7L695.5 543.5L681.2 543.2L670.7 537.3" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M749.8 569L737.9 566.9L728.2 560L714.3 560.8L703.4 555.7L697.5 543.5L683.2 543.2" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M727.9 568.8L715.4 580.2L718.4 591.7L713.5 595.2" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M685 556.5L683.7 566.5L674.4 576.4L668.2 579.3" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M633 502.4L624.9 489.8L615.1 478.6L603.1 468.7L602.9 451.8L598.5 437.9L595 423.9L585.6 412.4L583.8 398.1L583.8 398.1L580.9 414.1L584.8 428.2L590.7 441.6L594.8 456.2L596.8 472.5L607.8 483.6L617.8 495.2L633 502.4Z" fill="#907ab2" opacity="0.55"/>
<path d="M633 502.4L617.8 495.2L607.8 483.6L596.8 472.5L594.8 456.2L590.7 441.6L584.8 428.2L580.9 414.1L583.8 398.1" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M633 502.4L624.9 489.8L615.1 478.6L603.1 468.7L602.9 451.8L598.5 437.9L595 423.9L585.6 412.4L583.8 398.1" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M626.9 489.8L617.1 478.6L605.1 468.7L604.9 451.8L600.5 437.9L597 423.9L587.6 412.4" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M605.6 477.2L599.2 480.1L589.4 482.2L581.8 486.4" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M585.7 425.8L572.4 427.7L570.6 437.8L553.7 433.7" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M569.2 397L558.7 384.6L554.3 370.3L551.9 355.6L548.6 341L548.1 326.1L541 311.2L544.1 296.1L543.5 280.9L543.5 280.9L534.3 295.6L531.8 311.2L532.1 326.8L533.3 342.4L536 357.9L538.7 373.3L550.1 386.7L569.2 397Z" fill="#907ab2" opacity="0.55"/>
<path d="M569.2 397L550.1 386.7L538.7 373.3L536 357.9L533.3 342.4L532.1 326.8L531.8 311.2L534.3 295.6L543.5 280.9" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M569.2 397L558.7 384.6L554.3 370.3L551.9 355.6L548.6 341L548.1 326.1L541 311.2L544.1 296.1L543.5 280.9" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M560.7 384.6L556.3 370.3L553.9 355.6L550.6 341L550.1 326.1L543 311.2L546.1 296.1" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M544.9 364.9L538 366.1L521.9 373.2L516.1 373.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M533.3 303.6L529.3 299.8L522.3 309.2L515.7 298.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M576.7 236.2L584.2 225.8L590.6 215.3L593.4 203.6L600 193.3L606.8 183.3L616.6 175L628.2 168.3L632.5 157.1L632.5 157.1L624.2 165.8L607.6 169.9L598.7 179.1L591.6 189.4L586.8 200.8L581.3 212L578.4 224L576.7 236.2Z" fill="#907ab2" opacity="0.55"/>
<path d="M576.7 236.2L578.4 224L581.3 212L586.8 200.8L591.6 189.4L598.7 179.1L607.6 169.9L624.2 165.8L632.5 157.1" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M576.7 236.2L584.2 225.8L590.6 215.3L593.4 203.6L600 193.3L606.8 183.3L616.6 175L628.2 168.3L632.5 157.1" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M586.2 225.8L592.6 215.3L595.4 203.6L602 193.3L608.8 183.3L618.6 175L630.2 168.3" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M586.8 212.7L579.7 210.1L575.9 204.8L555 203" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M613.7 168.5L606.6 169.2L593.6 150.1L576.8 150.8" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M623.5 144.3L626 131.5L632.8 121.7L642.5 114.4L650 105L654.4 92.1L668.9 90L674.6 77.6L686.5 73L686.5 73L670.9 72.9L665.2 85.6L650.7 88L640.4 95.4L638.3 110.5L623.3 113.7L620.1 126.9L623.5 144.3Z" fill="#907ab2" opacity="0.55"/>
<path d="M623.5 144.3L620.1 126.9L623.3 113.7L638.3 110.5L640.4 95.4L650.7 88L665.2 85.6L670.9 72.9L686.5 73" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M623.5 144.3L626 131.5L632.8 121.7L642.5 114.4L650 105L654.4 92.1L668.9 90L674.6 77.6L686.5 73" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M628 131.5L634.8 121.7L644.5 114.4L652 105L656.4 92.1L670.9 90L676.6 77.6" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M630.4 115.9L623 110.5L622.8 101.7L601.8 96.3" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M669.7 82.1L659.7 75.3L663.9 66L656.2 63.3" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M532.5 593.5L517.5 584L511.4 567.4L501.7 553.9L489.9 541.7L485.3 525.1L479 509.9L467.4 497.4L467.9 479.3L461.6 464.5L449.4 451.8L449.4 451.8L448.8 469.5L459.2 483L456.7 502.4L469.4 514.9L480 528.2L484.3 545.1L493 559.7L506.3 571.2L512.8 587.7L532.5 593.5Z" fill="#907ab2" opacity="0.55"/>
<path d="M532.5 593.5L512.8 587.7L506.3 571.2L493 559.7L484.3 545.1L480 528.2L469.4 514.9L456.7 502.4L459.2 483L448.8 469.5L449.4 451.8" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M532.5 593.5L517.5 584L511.4 567.4L501.7 553.9L489.9 541.7L485.3 525.1L479 509.9L467.4 497.4L467.9 479.3L461.6 464.5L449.4 451.8" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M519.5 584L513.4 567.4L503.7 553.9L491.9 541.7L487.3 525.1L481 509.9L469.4 497.4L469.9 479.3L463.6 464.5" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M501.8 566.7L499.7 567.5L491.4 571.5L488.8 579.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M470.6 508.4L463.8 507.5L451.4 522.1L452.5 517.8" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M428.9 397.7L427 382.4L415.2 368.4L423.2 351.9L410.9 337.2L413.5 321.4L409.6 305.8L412.5 290.1L412.8 274.4L416.1 259L417.9 243.4L417.9 243.4L404.4 257.6L396.7 273.1L404.7 289.8L393.1 305.5L387.5 322L396.5 338L401.1 353.9L409.2 369.2L413.4 384.6L428.9 397.7Z" fill="#907ab2" opacity="0.55"/>
<path d="M428.9 397.7L413.4 384.6L409.2 369.2L401.1 353.9L396.5 338L387.5 322L393.1 305.5L404.7 289.8L396.7 273.1L404.4 257.6L417.9 243.4" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M428.9 397.7L427 382.4L415.2 368.4L423.2 351.9L410.9 337.2L413.5 321.4L409.6 305.8L412.5 290.1L412.8 274.4L416.1 259L417.9 243.4" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M429 382.4L417.2 368.4L425.2 351.9L412.9 337.2L415.5 321.4L411.6 305.8L414.5 290.1L414.8 274.4L418.1 259" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M402.9 364.7L394.9 366.2L379.9 363.1L375.4 369.8" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M402.5 300.9L390.4 296.8L385.5 302.3L388.2 295.4" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M415.2 237.6L418.3 221.8L425.7 207.1L433.8 192.8L438 177.5L439 160.9L445.8 146.3L452.8 131.8L461 117.8L474.3 106.6L477.6 90L486.1 76.2L486.1 76.2L469.3 85.2L460.4 99.2L455.5 115.1L439.2 125.7L430.4 140.1L426.9 156.6L436.3 176.9L430.3 191.8L422.5 206.3L414.6 221.1L415.2 237.6Z" fill="#907ab2" opacity="0.55"/>
<path d="M415.2 237.6L414.6 221.1L422.5 206.3L430.3 191.8L436.3 176.9L426.9 156.6L430.4 140.1L439.2 125.7L455.5 115.1L460.4 99.2L469.3 85.2L486.1 76.2" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M415.2 237.6L418.3 221.8L425.7 207.1L433.8 192.8L438 177.5L439 160.9L445.8 146.3L452.8 131.8L461 117.8L474.3 106.6L477.6 90L486.1 76.2" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M420.3 221.8L427.7 207.1L435.8 192.8L440 177.5L441 160.9L447.8 146.3L454.8 131.8L463 117.8L476.3 106.6L479.6 90" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M425.9 202.7L415.9 194L395.6 199.8L398.4 200" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M440.1 140.7L437.1 135.1L419 134L402 128.7" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M364.1 591L345.3 583.6L338.2 569.7L331.5 555.7L333.5 538L313 529.8L305.7 515.8L299 501.6L297 485.9L277.4 475.3L285.3 456.9L280.8 441.9L280.8 441.9L277 459L262.3 479.5L275 492.7L275.6 509.6L289.1 522L300.2 534.9L307.8 549.1L311.2 565.1L320.4 578.6L337.5 587.7L364.1 591Z" fill="#907ab2" opacity="0.55"/>
<path d="M364.1 591L337.5 587.7L320.4 578.6L311.2 565.1L307.8 549.1L300.2 534.9L289.1 522L275.6 509.6L275 492.7L262.3 479.5L277 459L280.8 441.9" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M364.1 591L345.3 583.6L338.2 569.7L331.5 555.7L333.5 538L313 529.8L305.7 515.8L299 501.6L297 485.9L277.4 475.3L285.3 456.9L280.8 441.9" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M347.3 583.6L340.2 569.7L333.5 555.7L335.5 538L315 529.8L307.7 515.8L301 501.6L299 485.9L279.4 475.3L287.3 456.9" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M332.4 570.8L320 578.4L291.4 584.1L286.9 589.9" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M289.2 521.4L282.4 519.3L277.1 526.4L258.8 525.8" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M264.4 440L259.4 425.1L253.8 410.2L252.7 394.5L247.3 379.4L249.3 363.4L252.1 347.6L250.3 332.1L257.8 316.5L262.2 301.3L265.1 286.2L264.9 270.9L262.6 255.5L265.1 240.3L275 226.3L280.5 211.9L275.7 195.6L275.7 195.6L271 210.3L255.7 223.5L265.8 240.4L256.2 254.8L262.5 270.8L253.5 285.7L245.8 301L252.9 316.6L251.8 332.1L250.6 347.7L242.8 364L245.9 379.5L246.5 395.4L251 410.6L257.3 425.5L264.4 440Z" fill="#907ab2" opacity="0.55"/>
<path d="M264.4 440L257.3 425.5L251 410.6L246.5 395.4L245.9 379.5L242.8 364L250.6 347.7L251.8 332.1L252.9 316.6L245.8 301L253.5 285.7L262.5 270.8L256.2 254.8L265.8 240.4L255.7 223.5L271 210.3L275.7 195.6" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M264.4 440L259.4 425.1L253.8 410.2L252.7 394.5L247.3 379.4L249.3 363.4L252.1 347.6L250.3 332.1L257.8 316.5L262.2 301.3L265.1 286.2L264.9 270.9L262.6 255.5L265.1 240.3L275 226.3L280.5 211.9L275.7 195.6" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M261.4 425.1L255.8 410.2L254.7 394.5L249.3 379.4L251.3 363.4L254.1 347.6L252.3 332.1L259.8 316.5L264.2 301.3L267.1 286.2L266.9 270.9L264.6 255.5L267.1 240.3L277 226.3L282.5 211.9" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M244.9 407.4L237.7 404.9L238.2 414.3L235.2 404.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M254.2 343.6L245.7 349.6L234.2 339.9L233.3 340.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M252.3 281.3L251.5 277.8L234.7 277.7L227.5 283.1" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M267.4 224.2L262.1 222L239.6 215L234.2 217.2" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M330.9 121.8L338 115.8L337.9 107.1L340.1 99.2L348.2 93.9L351.7 86.6L345.1 74.6L348.5 67.1L359.4 63.4L359.4 63.4L342.2 64.1L340.5 72.5L333.1 78.3L332.9 87.3L320.6 91.3L327.1 102.9L329.7 112.7L330.9 121.8Z" fill="#907ab2" opacity="0.55"/>
<path d="M330.9 121.8L329.7 112.7L327.1 102.9L320.6 91.3L332.9 87.3L333.1 78.3L340.5 72.5L342.2 64.1L359.4 63.4" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M330.9 121.8L338 115.8L337.9 107.1L340.1 99.2L348.2 93.9L351.7 86.6L345.1 74.6L348.5 67.1L359.4 63.4" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M340 115.8L339.9 107.1L342.1 99.2L350.2 93.9L353.7 86.6L347.1 74.6L350.5 67.1" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M329 98.4L315.9 94.6L313.5 88.9L286.8 86.4" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M337.3 67.1L330 70.1L314.3 52.1L301.5 45.7" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M160.9 594.5L155.6 580.9L142.9 569.9L135.3 556.9L140.9 539.6L133.2 526.7L129.5 512.6L122 499.5L116.9 485.7L116.9 485.7L122 499.5L118.7 515.6L131.5 527.3L123.4 545.2L122.7 561.2L132.4 573.7L140.7 586.5L160.9 594.5Z" fill="#907ab2" opacity="0.55"/>
<path d="M160.9 594.5L140.7 586.5L132.4 573.7L122.7 561.2L123.4 545.2L131.5 527.3L118.7 515.6L122 499.5L116.9 485.7" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M160.9 594.5L155.6 580.9L142.9 569.9L135.3 556.9L140.9 539.6L133.2 526.7L129.5 512.6L122 499.5L116.9 485.7" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M157.6 580.9L144.9 569.9L137.3 556.9L142.9 539.6L135.2 526.7L131.5 512.6L124 499.5" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M135.3 571L128.4 576.2L133.9 568.7L121.2 573.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M128.3 509.2L123.9 510.2L117.9 509.1L119.5 514.5" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M117.8 397.4L112.7 381.9L111 365.9L121.2 349.4L121.4 333.6L121.9 317.8L113.5 302L116.5 286.2L117.7 270.3L120.5 254.6L123.4 239L124 223.2L123.5 207.1L123.5 207.1L106.8 221.1L92.5 236L96.5 252.8L95.7 269.1L100.2 285.6L92.8 301.7L93.6 318.1L110.6 333.9L111.2 349.9L114 365.7L105.4 382.6L117.8 397.4Z" fill="#907ab2" opacity="0.55"/>
<path d="M117.8 397.4L105.4 382.6L114 365.7L111.2 349.9L110.6 333.9L93.6 318.1L92.8 301.7L100.2 285.6L95.7 269.1L96.5 252.8L92.5 236L106.8 221.1L123.5 207.1" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M117.8 397.4L112.7 381.9L111 365.9L121.2 349.4L121.4 333.6L121.9 317.8L113.5 302L116.5 286.2L117.7 270.3L120.5 254.6L123.4 239L124 223.2L123.5 207.1" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M114.7 381.9L113 365.9L123.2 349.4L123.4 333.6L123.9 317.8L115.5 302L118.5 286.2L119.7 270.3L122.5 254.6L125.4 239L126 223.2" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M102.2 361.7L99 359L95.1 366L85.1 357.4" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M108.8 294.9L83.7 296.2L78.7 298.7L58.1 295.6" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M104.4 234.3L87.4 228.3L72.2 224.8L68 231.2" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M94.7 197.5L101.2 183L109.6 168.9L103.3 152L95.3 134.3L98.7 118.9L116.2 107.4L122.1 93L112.8 73.7L123.6 60.7L123.6 60.7L114.1 74.1L95 84.9L92 100.7L80.7 114.3L79.7 130.6L92.6 149.7L89.8 165.1L82.5 179.8L94.7 197.5Z" fill="#907ab2" opacity="0.55"/>
<path d="M94.7 197.5L82.5 179.8L89.8 165.1L92.6 149.7L79.7 130.6L80.7 114.3L92 100.7L95 84.9L114.1 74.1L123.6 60.7" fill="none" stroke="#5c467f" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M94.7 197.5L101.2 183L109.6 168.9L103.3 152L95.3 134.3L98.7 118.9L116.2 107.4L122.1 93L112.8 73.7L123.6 60.7" fill="none" stroke="#f4e8fa" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M103.2 183L111.6 168.9L105.3 152L97.3 134.3L100.7 118.9L118.2 107.4L124.1 93L114.8 73.7" fill="none" stroke="#ffd98a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M81 155.6L71 159.1L68.3 157.4L65 151.5" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M101.9 95.5L84.8 96.3L85.5 91.4L93.1 92.2" fill="none" stroke="#5c467f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="556.5" cy="108.3" rx="2.3" ry="1.6" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M591.4 62.1l11.3 -0.6l4.1 1.5" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="1144.5" cy="441.4" rx="2.3" ry="2" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="999.2" cy="457.9" rx="2.4" ry="2.3" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M851.9 446.4l11.8 -2.4l3 3.3" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M902.7 282.3l11.4 0.5l6.6 1.9" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M685 281.7l10.7 -2.7l6.7 2.1" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1047.9 423.1l10.1 -0.9l4.1 1.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="603.2" cy="420.8" rx="2.1" ry="2.2" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1218.6" cy="552.5" rx="2.3" ry="2.2" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="959.5" cy="68.1" rx="3.2" ry="1.8" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M521.8 382l7.4 0.3l3.9 3.1" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M480.1 437.3l7.3 0.8l6.3 3.8" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="25.7" cy="104.7" rx="3.5" ry="1.9" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M971.8 354l6.7 -2l4.1 3.8" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M686.1 279.4l6.4 -1.5l6.3 2.3" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="1210.3" cy="473.2" rx="2.3" ry="2" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="164.7" cy="326.1" rx="3.4" ry="2.2" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M1078 146l10.5 0.3l5.6 1.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M91.9 251.2l8.5 0.3l6.5 3.3" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="908.2" cy="241.9" rx="2.7" ry="2.3" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M629.3 209.9l12.8 -2.4l3.2 2" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M896.1 318.8l8.1 0.1l4 1.2" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M895.4 457.9l10.1 0l6.4 3.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M15.9 436.3l12.1 0.9l3.2 2.9" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M174.3 334.6l11.6 -2.1l3.7 1.9" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1075.1 78l10.7 -2.6l4.4 1.3" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M348.8 607.2l11 0.6l4.3 1.8" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="1056" cy="568.4" rx="2.5" ry="2.1" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M108 221.2l9 0.7l6.3 1.3" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="1051.3" cy="420.4" rx="2.7" ry="1.9" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="217.5" cy="601" rx="3.4" ry="1.9" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="474.1" cy="461.6" rx="3.3" ry="2.1" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1116.2" cy="525.7" rx="2.1" ry="1.9" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M848.8 566.3l11.1 -0.9l5.3 1.9" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M989.7 473.8l10.1 0.5l5.6 2.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M545.5 50.6l7.4 -0.6l3.6 1.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M850.7 172.1l11.7 0.3l5.7 2.7" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="999.8" cy="466.2" rx="2.8" ry="1.9" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M239 375.6l9.5 -2.4l5.2 1.9" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M23.7 359.7l10.4 0.6l4.8 3.3" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="934.4" cy="600.6" rx="2.7" ry="1.9" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M369.3 589.4l11.2 -0.1l3.7 2.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M507.5 441.2l6.1 0l4 1.9" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1172.8 509.9l10.4 0l3.5 1.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1129.6 480.3l11.7 0.4l4.7 2.9" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M574.2 51.4l10.3 -2.1l6.5 2" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1199.8 160.7l6.5 -2.5l5.5 2.7" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M833.6 567l6 0l6.9 2.5" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1137.1 185.1l11.3 -2.1l4.7 1.1" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="24" cy="452.2" rx="3.1" ry="1.5" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="961.6" cy="494.1" rx="3.4" ry="2.1" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M43.6 408.8l9.7 0.9l5.2 1.4" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="497.9" cy="337.9" rx="2.4" ry="1.7" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M544.4 329.3l11.6 -0.2l3.5 1.2" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="528" cy="371.2" rx="2.1" ry="2.2" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="650.9" cy="62.3" rx="2.6" ry="1.9" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="512.9" cy="324.2" rx="2.8" ry="1.8" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M985.7 492.2l12 -2.2l6.9 1.6" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M628.4 270.4l12.2 -2.1l6.5 4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M145.2 378l10.6 0l4.3 2.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1058.7 562.7l10.1 -2.9l5.2 3.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M519.3 96.9l9.2 -2.8l6 1.6" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="-12" cy="354.9" rx="3.1" ry="2.2" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M157.3 406.2l10.7 0.2l6.7 3.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M190.8 386.3l6.1 -0.2l6.4 3.3" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M591.2 222.9l12.8 -1l5 1.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M573.7 333.7l8.1 -0.1l7 2.5" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M22.7 134.6l12.7 -1.2l5.8 2.8" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M894 432.5l9.6 -3l4.7 1.9" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M715.7 245.3l12.4 0.9l6.6 3.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M929.4 483.1l7.1 0.8l5.2 1.1" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M380.1 590.7l6.5 -1.4l4.1 3.4" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M16.8 494.9l8.8 -2.5l6.6 1.5" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M880.6 137.9l9.1 -1.6l3.5 3.3" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M546.9 307.2l8.4 -1.4l4.6 2.1" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M540.4 608.7l6.1 0.1l4.7 3.7" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M106.7 207.2l10.9 -0.1l6.3 3.9" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1108.1 243.3l7.8 -2.2l5.9 2.4" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M167.4 379.6l11.3 0.4l3.9 3.2" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="546.3" cy="131.1" rx="3.1" ry="1.7" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M1058.3 486.3l12 -2.7l3.5 1.8" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M983.3 420.9l9.8 0.1l4.6 3.8" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M177.8 384.8l10.1 0.5l4 3.8" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1130.1 69.1l9.5 -1.2l3.6 1.2" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="197.7" cy="392.4" rx="2.8" ry="2" fill="#eee8f6" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M1006.5 522.6l8.5 0.9l3.6 2" fill="none" stroke="#eee8f6" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="1109" cy="306.3" rx="2.1" ry="1.8" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="613" cy="234.5" rx="2.5" ry="1.6" fill="#a895c5" stroke="#5c467f" stroke-width="1" stroke-linejoin="round"/>
<path d="M463.6 475.6l10.5 -1.4l4.5 3.4" fill="none" stroke="#8d7aae" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="862" cy="90" rx="210" ry="180.6" fill="#fff0c4" opacity="0.12"/>
<ellipse cx="862" cy="90" rx="165" ry="141.9" fill="#fff0c4" opacity="0.14"/>
<ellipse cx="862" cy="90" rx="122" ry="104.9" fill="#fff0c4" opacity="0.18"/>
<ellipse cx="862" cy="90" rx="86" ry="74" fill="#fff0c4" opacity="0.22"/>
<path d="M596 46Q622 30 640 8Q662 -26 700 -22Q736 -20 752 6L760 50Q700 36 668 44Z" fill="#d9cce8" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M700 -20Q734 -18 750 6L757 46L722 40Q730 8 700 -20Z" fill="#b7a6cd"/>
<path d="M620 30Q642 0 662 -14Q682 -26 704 -21" fill="none" stroke="#ddd3e0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060.5 535.6Q1104 502.9 1139.3 497Q1165 463.1 1168.7 401.5L1119.5 344.4Z" fill="#5c467f" opacity="0.3"/>
<path d="M668 44Q700 36 712 8Q730 -40 782 -34Q820 -66 884 -58Q940 -50 962 -12Q1000 -30 1036 6Q1066 40 1074 90Q1106 108 1120 160Q1160 190 1170 260Q1214 300 1226 382Q1262 430 1280 520L1180 530Q1140 470 1090 476Q1054 430 1010 440L976 330L976 300H760Q736 250 742 196Q716 170 724 130Q690 100 668 44Z" fill="#e4dbee" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M712 12Q730 -34 782 -28Q800 -20 790 20L760 60L762 130L742 196Q718 170 726 130Q692 96 672 46Q700 40 712 12Z" fill="#f4eef8"/>
<path d="M962 -8Q1000 -24 1032 8Q1062 40 1070 92Q1102 110 1116 162Q1156 192 1166 262Q1210 302 1222 384Q1258 430 1274 514L1184 522Q1150 440 1120 410Q1140 350 1092 300Q1106 230 1052 200Q1062 130 1010 104Q1018 50 962 -8Z" fill="#b7a6cd"/>
<path d="M1070 100Q1102 112 1114 162Q1150 190 1162 260Q1200 300 1214 380L1176 372Q1166 310 1128 280Q1134 220 1094 196Q1100 140 1070 100Z" fill="#9b86b9"/>
<path d="M988 120Q1040 140 1040 196Q1090 224 1080 300Q1120 350 1100 420Q1064 410 1046 370Q1060 300 1012 270Q1030 200 984 176Z" fill="#cdbfe0"/>
<path d="M1012 40Q1040 90 1036 130" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1076 130l-14 40l12 20" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1140 250Q1130 300 1150 330" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1110 380l20 26l-4 30" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M734 70l20 30l-6 30" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990 200l24 40" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1190 420q10 40 -6 70" fill="none" stroke="#8a74a6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M712 10Q730 -36 782 -32Q820 -62 884 -54Q940 -46 960 -10Q1000 -26 1034 8" fill="none" stroke="#ddd3e0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M668 46Q690 100 724 130" fill="none" stroke="#ddd3e0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M986 92Q1040 96 1086 130" fill="none" stroke="#9b86b9" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M986 89Q1040 96 1086 130" fill="none" stroke="#fbf6ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M990 232Q1060 236 1130 272" fill="none" stroke="#9b86b9" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M990 229Q1060 236 1130 272" fill="none" stroke="#fbf6ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M992 346Q1070 356 1180 372" fill="none" stroke="#9b86b9" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M992 343Q1070 356 1180 372" fill="none" stroke="#fbf6ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1010 440Q1100 436 1200 470" fill="none" stroke="#9b86b9" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1010 437Q1100 436 1200 470" fill="none" stroke="#fbf6ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M722 40Q740 20 752 34L742 70L766 104L748 150L762 200L750 240L770 300H750Q738 250 744 196Q718 170 728 130Q706 100 696 66Z" fill="#b7a6cd"/>
<path d="M790 -30Q772 6 788 26L764 52L776 96L756 112Q752 40 790 -30Z" fill="#cdbfe0"/>
<path d="M924 -46Q960 -40 962 -8Q1000 -24 1024 4L990 16L1000 58L972 84L974 40L946 22Z" fill="#b7a6cd"/>
<path d="M960 130L990 160L974 220L1000 268L976 300V330L962 290Z" fill="#9b86b9"/>
<path d="M742 70L766 104L748 150L762 200" fill="none" stroke="#6b578a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M962 -8Q986 14 1000 58L972 84" fill="none" stroke="#6b578a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990 160L974 220L1000 268" fill="none" stroke="#6b578a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M776 96L752 126" fill="none" stroke="#6b578a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 -30Q772 6 788 26L764 52" fill="none" stroke="#6b578a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M724 36Q742 -28 782 -30" fill="none" stroke="#fff6e0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1033 196C1035 170.3 1066.5 154.2 1070.5 179.5C1072.5 156.1 1104 152.1 1108 175.5C1110 152 1141.5 157.1 1145.5 180.6C1147.5 155.5 1179 170.6 1183 195.6Q1192 196 1168 200.2Q1108 205 1048 200.2Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1039 196Q1078 185.8 1111 194.2Q1144 184 1178.5 196Q1123 203.2 1039 196Z" fill="#cbb8da" opacity="0.85"/>
<path d="M1037 185.5C1041 172.9 1061.5 156.7 1067.5 171.9" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1074.5 170.1C1078.5 158.4 1099 154.4 1105 168.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1091 330C1093 300.5 1129.5 280.6 1133.5 309.7C1135.5 283.3 1172 282.5 1176 308.9C1178 282.4 1214.5 286.5 1218.5 313C1220.5 284.7 1257 301.3 1261 329.6Q1271.2 330 1244 334.8Q1176 340.2 1108 334.8Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1097.8 330Q1142 318.4 1179.4 328Q1216.8 316.4 1255.9 330Q1193 338.2 1097.8 330Z" fill="#cbb8da" opacity="0.85"/>
<path d="M1095 318C1099 303.4 1124.5 283.5 1130.5 301" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1137.5 299.2C1141.5 286 1167 285.2 1173 301" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M648 62C650 38.1 680 25.7 684 49.3C686 27 716 27.1 720 49.5C722 25.9 752 38.1 756 61.7Q763.2 62 745.2 65.4Q702 69.2 658.8 65.4Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M652.3 62Q680.4 53.8 704.2 60.6Q727.9 52.4 752.8 62Q712.8 67.8 652.3 62Z" fill="#cbb8da" opacity="0.85"/>
<path d="M688 40.4C692 29.2 711 29.4 717 42.8" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M724 40C728 28.2 747 40.5 753 54.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M129.4 -60L130.1 -55L130.1 -50L129.9 -44.9L129.9 -39.9L130.2 -34.9L130.3 -29.9L129.9 -24.9L129.1 -19.9L128.8 -14.8L129 -9.8L129.6 -4.8L129.8 0.2L129.5 5.2L129 10.2L128.9 15.3L129 20.3L128.8 25.3L128.2 30.3L127.2 35.3L126.8 40.3L127 45.4L127.7 50.4L128.1 55.4L128.2 60.4L128.3 65.4L128.8 70.4L129.6 75.5L130 80.5L129.8 85.5L129.2 90.5L128.9 95.5L129.2 100.5L129.6 105.6L129.8 110.6L129.6 115.6L129.5 120.6L129.9 125.6L130.4 130.6L130.6 135.7L130 140.7L129 145.7L128.3 150.7L128.2 155.7L128.1 160.7L127.8 165.8L127.3 170.8L127.1 175.8L127.5 180.8L128.4 185.8L128.9 190.8L128.8 195.9L128.4 200.9L128.3 205.9L128.6 210.9L128.9 215.9L128.8 220.9L128.5 226L128.5 231L129.1 236.6L130.8 244.6L132.7 252.9L135.1 261L138.9 268.8L144.5 275.5L151.3 281L158.7 285.4L166.7 289.1L175.1 291.5L183.4 292.1L189.2 291.6L194.4 291.4L199.6 291.7L204.8 291.9L210 291.8L215.2 291.4L220.4 291.4L225.6 292L230.8 292.6L236.7 292.7L244.9 291.5L253.4 289.2L261.6 286.3L269.3 281.9L275.9 275.9L280.9 268.6L284.5 260.9L287.4 252.9L289.7 244.7L290.7 236.6L290.6 230.8L290.5 225.6L290.8 220.4L291.3 215.2L291.4 210L290.9 204.8L290.5 199.6L290.7 194.4L291.5 189.2L292.2 184.6L292.6 180L293 177.2L293.8 175.5L294.5 174.9L294.6 174.6L294.5 173.8L295 172.4L296.7 171.1L299.8 170.6L304.6 170.6L309.1 170.3L314.2 170L319.2 170.1L324.3 170.6L329.4 171.1L334.5 170.9L339.5 170.2L344.6 169.7L349.7 169.8L354.8 170.3L359.8 170.6L364.9 170.6L370 170.7L375.1 171.3L380.2 172.3L385.2 173L390.3 173L395.4 172.5L400.5 172L405.5 172L410.6 172.1L415.7 171.7L420.8 171L425.8 170.6L430.9 170.8L435.4 171.3L440.1 171.8L443.1 171.8L445.3 171.9L446.5 172.3L447.1 172.9L447.7 173.5L448.9 174.4L450.1 176.4L450.5 179.7L449.6 184.6L448.8 189.1L448.6 194.2L448.6 199.3L448.3 204.4L447.7 209.6L447.4 214.7L447.8 219.8L448.5 224.9L448.8 230L448.6 235.1L448 240.2L447.9 245.3L448.1 250.4L448.4 255.6L448.2 260.7L447.9 265.8L448.1 270.9L449 275.4L450 280.3L449.8 283.5L448.8 285.6L448.1 286.8L447.6 287.6L446.9 288.3L445.5 288.6L443.2 288.4L440.1 288.2L435.4 288.6L430.8 289.1L425.6 289.1L420.4 288.8L415.2 288.4L410 288.5L404.8 288.7L399.6 288.5L394.4 287.7L389.2 287L383.3 287L375.1 288.2L366.5 290.4L358.2 293.3L350.4 297.7L343.9 303.9L338.9 311.2L335.2 319L332.2 327L330 335.3L329.3 343.4L329.6 349.2L329.7 354.4L329.5 359.6L329.2 364.8L329.3 370L329.8 375.2L330.1 380.4L329.6 385.6L328.7 390.8L328 395.4L327.6 400L327.1 402.8L326.1 404.4L325.4 405L325.3 405.3L325.5 406.1L325 407.4L323.2 408.5L320.1 408.8L315.4 408.9L310.9 409.2L305.8 409.5L300.7 409.4L295.6 409L290.4 408.8L285.3 409.3L280.2 410.1L275.1 410.6L270 410.5L264.9 410L259.8 409.9L254.7 409.9L249.6 409.7L244.4 408.9L239.3 407.9L234.2 407.3L229.1 407.5L223.4 408L215.1 408.6L206.4 409.9L198 412.8L190.3 417.5L183.6 423.6L177.8 430.5L173.1 438.1L169.8 446.4L168.5 455.1L169 463.4L169.3 469.2L169.4 474.4L169.6 479.6L170.3 484.8L170.9 490L171 495.2L170.3 500.4L169.5 505.6L169.1 510.8L169.1 516.6L169.4 524.8L170.3 533.5L172.8 542L177.4 549.8L183.5 556.5L190.6 562L198.3 566.5L206.4 570L215.1 571.9L223.3 572.2L229 572.1L234.1 572.4L239.1 572.6L244.1 572.2L249.2 571.2L254.2 570.2L259.2 569.8L264.3 570L269.3 570.1L274.3 569.9L279.4 569.7L284.4 569.8L289.4 570.5L294.5 571.1L299.5 571.2L304.6 570.7L309.6 570.3L314.6 570.3L319.7 570.8L324.7 571.1L329.7 571.1L334.8 571L339.8 571.4L344.8 572.3L349.9 573.1L354.9 573.2L359.9 572.7L365 572.1L370 571.9L375 571.8L380.1 571.5L385.1 570.8L390.1 570.1L395.2 570L400.2 570.5L405.2 571L410.3 571L415.3 570.6L420.3 570.2L425.4 570.3L430.4 570.5L435.4 570.3L440.5 569.8L445.5 569.4L450.6 569.7L455.6 570.6L460.6 571.4L465.7 571.8L470.7 571.9L475.7 572L480.8 572.5L485.8 572.9L490.8 572.7L495.9 572L500.9 571.3L505.9 571.1L511 571.5L516.6 571.7L524.8 571L533.4 569.1L541.7 566.4L549.7 562.5L556.7 556.7L561.9 549.3L565.2 541.2L567.4 532.9L569 524.6L569.8 516.6L569.8 510.9L569.8 505.8L570.2 500.7L571.2 495.6L572 490.4L572.1 485.3L571.7 480.2L571.4 475.1L571.5 470L571.9 464.9L571.9 459.8L571.6 454.7L571.3 449.6L571.7 444.4L572.4 439.3L572.8 434.2L572.5 429.1L571.7 424.6L571.3 419.9L571.7 416.8L572 414.8L572 413.3L572.1 412.1L572.8 411.3L574.4 411.1L576.7 411.2L579.8 410.9L584.6 410.5L589.2 410.6L594.4 411.1L599.6 411.4L604.8 411.2L610 410.6L615.2 410.5L620.4 411.1L625.6 411.9L630.8 412.4L636.7 412.3L644.9 411.9L653.8 410.7L662.4 408L670.2 403.2L676.7 396.7L681.7 389.2L685.6 381.3L688.5 373.2L690.1 364.7L690.1 356.5L690 350L690.6 344.6L691.3 339.9L691.4 336.8L691.4 334.5L691.8 333.2L692.6 332.6L693.6 332.4L694.8 332L696.7 331.3L699.8 331.1L704.7 332L708.8 332.9L713.7 333.1L718.5 332.7L723.3 332.2L728.2 332L733 332.1L737.8 332L742.7 331.5L747.5 330.8L752.3 330.6L757.2 330.9L762 331.5L762 289.2L757.2 289.1L752.3 289.5L747.5 289.8L742.7 289.6L737.8 289.4L733 289.6L728.2 290.2L723.3 290.5L718.5 289.9L713.7 288.9L708.8 288.3L703.3 288.2L695.1 288.4L686.2 289.2L677.6 291.9L669.8 296.8L663.3 303.3L657.9 310.5L653.5 318.3L650.5 326.5L649.3 335.2L649.2 343.4L648.7 350L648.6 355.4L649.4 360.2L649.7 363.5L649.1 365.7L648.1 366.8L647.5 367.5L646.8 368.1L645.4 368.5L643.1 368.2L640 367.6L635.4 367.9L630.8 368.3L625.6 368.3L620.4 368L615.2 368.1L610 368.6L604.8 368.7L599.6 368.2L594.4 367.5L589.2 367.6L583.4 368.3L575.2 369.4L566.7 371L558.6 374.3L551.4 379.2L545.1 385.1L539.4 391.6L534.6 398.7L531.3 406.8L529.9 415.3L529.2 423.4L528.6 429.1L528.4 434.2L528.8 439.3L529.3 444.4L529.2 449.6L528.4 454.7L527.7 459.8L527.7 464.9L527.8 470L527.5 475.1L527.1 480.2L527.4 485.3L528.5 490.4L529.5 495.6L529.7 500.7L529.6 505.8L529.7 510.9L530.1 515.4L529.8 520.3L528.5 523.2L527.6 525L527.4 526.3L527.4 527.4L526.7 528L525.3 528.2L523.2 528.5L520.2 529.2L515.4 529L511 527.9L505.9 527L500.9 527L495.9 527.5L490.8 527.9L485.8 527.9L480.8 528L475.7 528.7L470.7 529.5L465.7 529.5L460.6 529L455.6 528.6L450.6 528.9L445.5 529.5L440.5 529.7L435.4 529.5L430.4 529.7L425.4 530.4L420.3 530.9L415.3 530.5L410.3 529.6L405.2 528.8L400.2 528.6L395.2 528.5L390.1 527.9L385.1 527.3L380.1 527.4L375 528.1L370 528.7L365 528.6L359.9 528.2L354.9 528L349.9 528.4L344.8 528.6L339.8 528.3L334.8 528L329.7 528.5L324.7 529.6L319.7 530.4L314.6 530.5L309.6 530.2L304.6 530.3L299.5 530.5L294.5 530.2L289.4 529.2L284.4 528.4L279.4 528.3L274.3 528.8L269.3 528.9L264.3 528.6L259.2 528.3L254.2 528.4L249.2 528.7L244.1 528.4L239.1 527.6L234.1 527L229 527.3L224.6 528L219.9 528.3L216.9 527.9L214.8 528L213.2 528.2L212.1 527.9L211.8 526.8L211.8 525.3L211.4 523.2L210.5 520.2L210.5 515.4L211 510.8L211 505.6L210.4 500.4L210.1 495.2L210.7 490L211.6 484.8L212.1 479.6L212.2 474.4L212.3 469.2L212.9 464.7L213.2 460.1L212.7 457.1L212.3 454.9L212.7 453.7L213.3 453.3L213.8 452.8L214.7 451.9L216.7 451L219.8 451L224.6 451.2L229.1 450.6L234.2 449.8L239.3 449.5L244.4 449.9L249.6 450.2L254.7 450.1L259.8 450.3L264.9 451.1L270 452.2L275.1 452.8L280.2 452.5L285.3 452L290.4 452L295.6 452.2L300.7 451.9L305.8 451.2L310.9 450.9L316.6 451.4L324.9 451.5L333.5 449.6L341.6 446.1L349.2 441.7L356.1 436.1L361.4 429L364.9 421L367 412.8L369 404.6L370.6 396.6L370.9 390.8L371 385.6L371.3 380.4L372 375.2L372.2 370L371.7 364.8L371.1 359.6L371.2 354.4L371.9 349.2L372.3 344.6L372.2 340L372.7 337.1L373.7 335.5L374.1 334.7L373.7 333.7L373.6 332.5L374.5 331.3L376.6 330.7L379.7 330.2L384.6 329.6L389.2 329.7L394.4 330.5L399.6 331.2L404.8 331.2L410 330.7L415.2 330.5L420.4 330.9L425.6 331.2L430.8 331.1L436.6 331.1L444.9 331.5L453.8 331L462.4 328.2L470.2 323.3L477.1 317.1L482.8 309.9L486.9 301.9L489 293.3L489.5 284.7L490 276.6L490.6 270.9L490.9 265.8L490.6 260.7L490.2 255.6L490.4 250.4L490.6 245.3L490.4 240.2L489.7 235.1L489.6 230L490.3 224.9L491.3 219.8L491.8 214.7L491.9 209.6L492.2 204.4L492.8 199.3L493 194.2L492.4 189.1L491.5 183.4L490.6 175.2L489.5 166.6L486.6 158.2L482 150.6L476.2 143.8L469.5 137.8L461.8 133.3L453.3 130.9L444.7 130.5L436.6 130.6L430.9 130.3L425.8 130.1L420.8 130.2L415.7 130.1L410.6 129.3L405.5 128.2L400.5 127.7L395.4 128L390.3 128.4L385.2 128.2L380.2 128L375.1 128.1L370 128.6L364.9 128.7L359.8 128.2L354.8 127.5L349.7 127.6L344.6 128.3L339.5 128.8L334.5 129L329.4 129.2L324.3 130L319.2 130.8L314.2 131L309.1 130.3L303.4 129.5L295.3 129.8L286.8 131.4L278.3 133.7L270.3 137.5L263.3 143.3L258 150.6L254.1 158.5L250.8 166.6L248.4 175.1L247.7 183.4L247.8 189.2L247.5 194.4L247.1 199.6L247.4 204.8L248.5 210L249.5 215.2L249.7 220.4L249.6 225.6L249.7 230.8L250.2 235.4L249.7 240.2L248.4 243.2L247.6 245L247.5 246.4L247.4 247.4L246.7 247.9L245.3 248.1L243.2 248.5L240.2 249.2L235.4 248.9L230.8 247.8L225.6 247L220.4 247.1L215.2 247.7L210 247.9L204.8 247.9L199.6 248.2L194.4 249L189.2 249.6L184.6 249.4L179.9 248.4L176.9 248.1L174.8 248L173.5 247.6L173 247L172.4 246.5L171.2 245.6L169.9 243.6L169.7 240.3L170.8 235.4L171.3 231L171.4 226L171.7 220.9L172.3 215.9L172.7 210.9L172.4 205.9L171.6 200.9L171.2 195.9L171.5 190.8L171.9 185.8L171.9 180.8L171.5 175.8L171.5 170.8L171.9 165.8L171.9 160.7L171.2 155.7L170.1 150.7L169.5 145.7L169.6 140.7L169.8 135.7L169.6 130.6L169.5 125.6L170.1 120.6L171.1 115.6L171.7 110.6L171.6 105.6L171.1 100.5L171.1 95.5L171.5 90.5L171.7 85.5L171.5 80.5L171.3 75.5L171.8 70.4L172.6 65.4L173 60.4L172.5 55.4L171.8 50.4L171.5 45.4L171.4 40.3L170.9 35.3L169.9 30.3L169.3 25.3L169.6 20.3L170.3 15.3L170.6 10.2L170.4 5.2L170.3 0.2L170.6 -4.8L171 -9.8L170.9 -14.8L170.3 -19.9L170.1 -24.9L170.7 -29.9L171.7 -34.9L172.1 -39.9L172.2 -44.9L172.3 -50L172.8 -55L173.1 -60Z" fill="#4a2a2a"/>
<path d="M132.6 -60L133.3 -55L133.3 -50L133.1 -44.9L133.1 -39.9L133.4 -34.9L133.5 -29.9L133.1 -24.9L132.3 -19.9L132 -14.8L132.2 -9.8L132.8 -4.8L133 0.2L132.7 5.2L132.2 10.2L132.1 15.3L132.2 20.3L132 25.3L131.4 30.3L130.4 35.3L130 40.3L130.2 45.4L130.9 50.4L131.3 55.4L131.4 60.4L131.5 65.4L132 70.4L132.8 75.5L133.2 80.5L133 85.5L132.4 90.5L132.1 95.5L132.4 100.5L132.8 105.6L133 110.6L132.8 115.6L132.7 120.6L133.1 125.6L133.6 130.6L133.8 135.7L133.2 140.7L132.2 145.7L131.5 150.7L131.4 155.7L131.3 160.7L131 165.8L130.5 170.8L130.3 175.8L130.7 180.8L131.6 185.8L132.1 190.8L132 195.9L131.6 200.9L131.5 205.9L131.8 210.9L132.1 215.9L132 220.9L131.7 226L131.7 231L132.3 236.5L133.9 244.3L135.8 252.1L138 259.8L141.6 267L146.7 273.3L153.1 278.3L160 282.5L167.4 286L175.5 288.4L183.5 288.9L189.2 288.4L194.4 288.2L199.6 288.5L204.8 288.7L210 288.6L215.2 288.2L220.4 288.2L225.6 288.8L230.8 289.4L236.6 289.5L244.5 288.3L252.6 286.1L260.4 283.3L267.6 279.3L273.7 273.7L278.2 266.9L281.5 259.6L284.3 252.1L286.5 244.3L287.5 236.5L287.4 230.8L287.3 225.6L287.6 220.4L288.1 215.2L288.2 210L287.7 204.8L287.3 199.6L287.5 194.4L288.3 189.2L289 184.6L289.4 179.7L289.9 176.4L290.8 174.3L291.8 173.2L292.4 172.4L292.7 171.1L293.7 169.5L295.9 168L299.4 167.4L304.5 167.4L309.1 167.1L314.2 166.8L319.2 166.9L324.3 167.4L329.4 167.9L334.5 167.7L339.5 167L344.6 166.5L349.7 166.6L354.8 167.1L359.8 167.4L364.9 167.4L370 167.5L375.1 168.1L380.2 169.1L385.2 169.8L390.3 169.8L395.4 169.3L400.5 168.8L405.5 168.8L410.6 168.9L415.7 168.5L420.8 167.8L425.8 167.4L430.9 167.6L435.5 168.1L440.4 168.6L443.9 168.7L446.5 168.9L448.3 169.7L449.3 170.7L450.4 171.7L451.8 173.1L453.2 175.6L453.7 179.3L452.8 184.5L452 189.1L451.8 194.2L451.8 199.3L451.5 204.4L450.9 209.6L450.6 214.7L451 219.8L451.7 224.9L452 230L451.8 235.1L451.2 240.2L451.1 245.3L451.3 250.4L451.6 255.6L451.4 260.7L451.1 265.8L451.3 270.9L452.2 275.5L453.1 280.6L452.9 284.3L451.8 286.8L450.7 288.5L449.8 289.8L448.7 290.9L446.7 291.5L444 291.5L440.4 291.4L435.5 291.8L430.8 292.3L425.6 292.3L420.4 292L415.2 291.6L410 291.7L404.8 291.9L399.6 291.7L394.4 290.9L389.2 290.2L383.4 290.2L375.4 291.4L367.3 293.5L359.5 296.3L352.2 300.4L346.1 306.1L341.5 313L338.1 320.3L335.3 327.7L333.1 335.6L332.5 343.5L332.8 349.2L332.9 354.4L332.7 359.6L332.4 364.8L332.5 370L333 375.2L333.3 380.4L332.8 385.6L331.9 390.8L331.2 395.5L330.8 400.4L330.2 403.6L329.1 405.7L328.1 406.8L327.6 407.6L327.2 408.8L326.2 410.4L324 411.6L320.5 412L315.5 412.1L310.9 412.4L305.8 412.7L300.7 412.6L295.6 412.2L290.4 412L285.3 412.5L280.2 413.3L275.1 413.8L270 413.7L264.9 413.2L259.8 413.1L254.7 413.1L249.6 412.9L244.4 412.1L239.3 411.1L234.2 410.5L229.1 410.7L223.4 411.2L215.5 411.8L207.2 413L199.3 415.8L192.1 420.2L185.8 425.8L180.5 432.3L176 439.3L172.9 447.1L171.7 455.5L172.2 463.5L172.5 469.2L172.6 474.4L172.8 479.6L173.5 484.8L174.1 490L174.2 495.2L173.5 500.4L172.7 505.6L172.3 510.8L172.3 516.5L172.6 524.4L173.4 532.7L175.8 540.8L180 548L185.8 554.2L192.4 559.3L199.5 563.6L207.2 566.9L215.4 568.7L223.4 569L229 568.9L234.1 569.2L239.1 569.4L244.1 569L249.2 568L254.2 567L259.2 566.6L264.3 566.8L269.3 566.9L274.3 566.7L279.4 566.5L284.4 566.6L289.4 567.3L294.5 567.9L299.5 568L304.6 567.5L309.6 567.1L314.6 567.1L319.7 567.6L324.7 567.9L329.7 567.9L334.8 567.8L339.8 568.2L344.8 569.1L349.9 569.9L354.9 570L359.9 569.5L365 568.9L370 568.7L375 568.6L380.1 568.3L385.1 567.6L390.1 566.9L395.2 566.8L400.2 567.3L405.2 567.8L410.3 567.8L415.3 567.4L420.3 567L425.4 567.1L430.4 567.3L435.4 567.1L440.5 566.6L445.5 566.2L450.6 566.5L455.6 567.4L460.6 568.2L465.7 568.6L470.7 568.7L475.7 568.8L480.8 569.3L485.8 569.7L490.8 569.5L495.9 568.8L500.9 568.1L505.9 567.9L511 568.3L516.5 568.5L524.5 567.8L532.6 566L540.4 563.5L547.9 559.8L554.4 554.4L559.2 547.5L562.3 539.9L564.3 532.1L565.8 524.3L566.6 516.5L566.6 510.9L566.6 505.8L567 500.7L568 495.6L568.8 490.4L568.9 485.3L568.5 480.2L568.2 475.1L568.3 470L568.7 464.9L568.7 459.8L568.4 454.7L568.1 449.6L568.5 444.4L569.2 439.3L569.6 434.2L569.3 429.1L568.5 424.5L568.1 419.5L568.6 416.1L569.1 413.5L569.3 411.5L569.8 409.8L571.1 408.7L573.1 408.2L575.9 408.1L579.5 407.8L584.5 407.3L589.2 407.4L594.4 407.9L599.6 408.2L604.8 408L610 407.4L615.2 407.3L620.4 407.9L625.6 408.7L630.8 409.2L636.6 409.1L644.6 408.7L653 407.6L661.1 405.1L668.4 400.5L674.4 394.4L679 387.4L682.7 380.1L685.4 372.4L686.9 364.4L686.9 356.5L686.8 350L687.4 344.5L688.1 339.5L688.3 336L688.5 333.3L689.2 331.4L690.4 330.4L691.8 329.8L693.5 329.1L696 328.2L699.5 327.9L704.6 328.8L708.8 329.7L713.7 329.9L718.5 329.5L723.3 329L728.2 328.8L733 328.9L737.8 328.8L742.7 328.3L747.5 327.6L752.3 327.4L757.2 327.7L762 328.3L762 292.4L757.2 292.3L752.3 292.7L747.5 293L742.7 292.8L737.8 292.6L733 292.8L728.2 293.4L723.3 293.7L718.5 293.1L713.7 292.1L708.8 291.5L703.4 291.4L695.5 291.6L687 292.3L678.9 294.8L671.6 299.5L665.6 305.6L660.6 312.3L656.4 319.5L653.6 327.3L652.5 335.6L652.4 343.5L651.9 350L651.8 355.5L652.5 360.6L652.8 364.3L652 366.9L650.8 368.6L649.7 369.7L648.6 370.8L646.7 371.5L643.9 371.3L640.4 370.8L635.4 371.1L630.8 371.5L625.6 371.5L620.4 371.2L615.2 371.3L610 371.8L604.8 371.9L599.6 371.4L594.4 370.7L589.2 370.8L583.5 371.5L575.6 372.6L567.5 374.1L559.9 377.2L553.2 381.8L547.3 387.3L542.1 393.3L537.5 400L534.4 407.5L533.1 415.6L532.4 423.5L531.8 429.1L531.6 434.2L532 439.3L532.5 444.4L532.4 449.6L531.6 454.7L530.9 459.8L530.9 464.9L531 470L530.7 475.1L530.3 480.2L530.6 485.3L531.7 490.4L532.7 495.6L532.9 500.7L532.8 505.8L532.9 510.9L533.3 515.5L533 520.6L531.6 524L530.5 526.3L530.1 528.1L529.6 529.6L528.5 530.6L526.6 531.1L524 531.6L520.5 532.4L515.5 532.2L511 531.1L505.9 530.2L500.9 530.2L495.9 530.7L490.8 531.1L485.8 531.1L480.8 531.2L475.7 531.9L470.7 532.7L465.7 532.7L460.6 532.2L455.6 531.8L450.6 532.1L445.5 532.7L440.5 532.9L435.4 532.7L430.4 532.9L425.4 533.6L420.3 534.1L415.3 533.7L410.3 532.8L405.2 532L400.2 531.8L395.2 531.7L390.1 531.1L385.1 530.5L380.1 530.6L375 531.3L370 531.9L365 531.8L359.9 531.4L354.9 531.2L349.9 531.6L344.8 531.8L339.8 531.5L334.8 531.2L329.7 531.7L324.7 532.8L319.7 533.6L314.6 533.7L309.6 533.4L304.6 533.5L299.5 533.7L294.5 533.4L289.4 532.4L284.4 531.6L279.4 531.5L274.3 532L269.3 532.1L264.3 531.8L259.2 531.5L254.2 531.6L249.2 531.9L244.1 531.6L239.1 530.8L234.1 530.2L229 530.5L224.6 531.2L219.6 531.5L216.2 531L213.5 530.9L211.4 530.8L209.9 530.1L209.2 528.6L208.9 526.6L208.3 524L207.4 520.6L207.3 515.5L207.8 510.8L207.8 505.6L207.2 500.4L206.9 495.2L207.5 490L208.4 484.8L208.9 479.6L209 474.4L209.1 469.2L209.7 464.6L210 459.7L209.6 456.3L209.4 453.7L210 452L211 451L212.1 450.2L213.5 448.9L215.9 447.9L219.5 447.8L224.5 448L229.1 447.4L234.2 446.6L239.3 446.3L244.4 446.7L249.6 447L254.7 446.9L259.8 447.1L264.9 447.9L270 449L275.1 449.6L280.2 449.3L285.3 448.8L290.4 448.8L295.6 449L300.7 448.7L305.8 448L310.9 447.7L316.5 448.2L324.5 448.4L332.7 446.5L340.3 443.2L347.4 439.1L353.8 433.8L358.8 427.2L361.9 419.8L363.9 412.1L365.8 404.3L367.4 396.5L367.7 390.8L367.8 385.6L368.1 380.4L368.8 375.2L369 370L368.5 364.8L367.9 359.6L368 354.4L368.7 349.2L369.1 344.6L369 339.6L369.6 336.3L370.7 334.2L371.4 332.9L371.5 331.5L371.8 329.8L373.2 328.3L375.8 327.6L379.4 327L384.5 326.4L389.2 326.5L394.4 327.3L399.6 328L404.8 328L410 327.5L415.2 327.3L420.4 327.7L425.6 328L430.8 327.9L436.5 327.9L444.5 328.3L453 327.8L461.2 325.2L468.5 320.6L474.8 314.8L480.1 308.1L484 300.6L485.9 292.5L486.3 284.3L486.8 276.5L487.4 270.9L487.7 265.8L487.4 260.7L487 255.6L487.2 250.4L487.4 245.3L487.2 240.2L486.5 235.1L486.4 230L487.1 224.9L488.1 219.8L488.6 214.7L488.7 209.6L489 204.4L489.6 199.3L489.8 194.2L489.2 189.1L488.3 183.5L487.5 175.6L486.4 167.3L483.7 159.5L479.4 152.4L474 146L467.7 140.5L460.5 136.2L452.6 134L444.3 133.7L436.5 133.8L430.9 133.5L425.8 133.3L420.8 133.4L415.7 133.3L410.6 132.5L405.5 131.4L400.5 130.9L395.4 131.2L390.3 131.6L385.2 131.4L380.2 131.2L375.1 131.3L370 131.8L364.9 131.9L359.8 131.4L354.8 130.7L349.7 130.8L344.6 131.5L339.5 132L334.5 132.2L329.4 132.4L324.3 133.2L319.2 134L314.2 134.2L309.1 133.5L303.5 132.7L295.6 133L287.5 134.5L279.6 136.6L272 140.1L265.6 145.6L260.7 152.4L257 159.8L253.9 167.4L251.6 175.5L250.9 183.4L251 189.2L250.7 194.4L250.3 199.6L250.6 204.8L251.7 210L252.7 215.2L252.9 220.4L252.8 225.6L252.9 230.8L253.4 235.5L252.9 240.6L251.5 244L250.5 246.3L250.1 248.1L249.6 249.6L248.5 250.6L246.5 251.1L244 251.6L240.5 252.4L235.5 252.1L230.8 251L225.6 250.2L220.4 250.3L215.2 250.9L210 251.1L204.8 251.1L199.6 251.4L194.4 252.2L189.2 252.8L184.5 252.6L179.5 251.6L176.1 251.2L173.5 251L171.7 250.3L170.7 249.3L169.7 248.2L168.3 246.8L166.8 244.4L166.6 240.7L167.6 235.5L168.1 231L168.2 226L168.5 220.9L169.1 215.9L169.5 210.9L169.2 205.9L168.4 200.9L168 195.9L168.3 190.8L168.7 185.8L168.7 180.8L168.3 175.8L168.3 170.8L168.7 165.8L168.7 160.7L168 155.7L166.9 150.7L166.3 145.7L166.4 140.7L166.6 135.7L166.4 130.6L166.3 125.6L166.9 120.6L167.9 115.6L168.5 110.6L168.4 105.6L167.9 100.5L167.9 95.5L168.3 90.5L168.5 85.5L168.3 80.5L168.1 75.5L168.6 70.4L169.4 65.4L169.8 60.4L169.3 55.4L168.6 50.4L168.3 45.4L168.2 40.3L167.7 35.3L166.7 30.3L166.1 25.3L166.4 20.3L167.1 15.3L167.4 10.2L167.2 5.2L167.1 0.2L167.4 -4.8L167.8 -9.8L167.7 -14.8L167.1 -19.9L166.9 -24.9L167.5 -29.9L168.5 -34.9L168.9 -39.9L169 -44.9L169.1 -50L169.6 -55L169.9 -60Z" fill="#68402f"/>
<path d="M136.1 -60L136.4 -55L136.7 -50L136.4 -44.9L136.8 -39.9L136.7 -34.9L137.1 -29.9L136.8 -24.9L136.5 -19.9L136 -14.8L135.9 -9.8L136.3 -4.8L136.3 0.2L136.3 5.2L135.5 10.2L135.4 15.3L135.3 20.3L135.7 25.3L135.3 30.3L134.5 35.3L133.8 40.3L133.8 45.4L134.7 50.4L134.9 55.4L135 60.4L134.5 65.4L135.2 70.4L136.1 75.5L137 80.5L136.8 85.5L136 90.5L136 95.5L136.2 100.5L137 105.6L136.6 110.6L136.2 115.6L135.8 120.6L136.4 125.6L137.2 130.6L137.3 135.7L136.8 140.7L135.8 145.7L135.7 150.7L135.4 155.7L135.4 160.7L134.4 165.8L133.9 170.8L133.7 175.8L134.2 180.8L134.9 185.8L135.2 190.8L135.5 195.9L135.3 200.9L135.7 205.9L135.7 210.9L135.9 215.9L135.6 220.9L135.4 226L135.3 231L135.6 236.4L137 243.9L139 251.3L141.5 258.3L144.8 264.8L149.5 270.5L155.1 275.3L161.6 278.8L168.3 282.3L175.9 284.7L183.5 285.9L189.2 285.1L194.4 284.9L199.6 284.7L204.8 285.3L210 284.9L215.2 284.4L220.4 284L225.6 284.8L230.8 285.9L236.5 286.2L244.2 284.9L251.8 282.8L259 280.2L265.7 276.5L271.2 271.2L274.8 264.6L277.9 258L280.4 251.2L283.1 244L283.9 236.4L284 230.8L283.8 225.6L284.7 220.4L284.7 215.2L284.6 210L283.6 204.8L283.5 199.6L283.7 194.4L284.6 189.2L285.1 184.4L285.9 179.3L286.7 175.6L288.1 173.1L289 171.3L289.8 169.8L290.7 168.1L292.2 166L295 164.5L299 163.4L304.4 163.4L309.1 163.5L314.2 163.7L319.2 163.6L324.3 164.2L329.4 164.2L334.5 164.4L339.5 163.5L344.6 162.8L349.7 162.5L354.8 163L359.8 163.7L364.9 163.9L370 164.1L375.1 164.4L380.2 165.8L385.2 166.5L390.3 166.7L395.4 165.5L400.5 164.9L405.5 164.8L410.6 165L415.7 164.9L420.8 164L425.8 163.8L430.9 164L435.6 165.2L440.8 165.4L444.8 165.3L448.1 165.3L450.3 166.7L452.1 167.9L453.5 169.6L455.6 171.5L456.9 174.7L457 178.9L455.8 184.4L455.5 189.1L455.3 194.2L455.4 199.3L455 204.4L454.6 209.6L454.8 214.7L455 219.8L455.6 224.9L455.3 230L455.2 235.1L454.6 240.2L454.6 245.3L454.5 250.4L454.9 255.6L455 260.7L455.1 265.8L455.5 270.9L455.9 275.6L456.8 281L456.4 285.2L455.1 288.3L453.4 290.3L452.1 292.1L450.4 293.5L448.2 295L444.9 295.2L440.9 295.3L435.6 295.4L430.8 296.3L425.6 296.1L420.4 295.7L415.2 294.7L410 294.9L404.8 295.1L399.6 295.3L394.4 294.5L389.2 293.8L383.5 294L375.9 295.5L368.2 297.3L360.9 299.5L354 303.1L348.4 308.4L344.5 315L341.1 321.6L338.6 328.6L336.5 336L336.6 343.6L336.8 349.2L337 354.4L336.1 359.6L336 364.8L335.9 370L336.6 375.2L336.4 380.4L336 385.6L335.4 390.8L335.1 395.6L334.6 400.8L333.9 404.6L332.4 407.1L331.3 408.9L330.2 410.2L329.1 411.5L327.5 413.3L324.7 414.5L320.9 415.6L315.6 415.7L310.9 416.1L305.8 416.3L300.7 416.7L295.6 416.1L290.4 415.9L285.3 415.7L280.2 416.6L275.1 417.1L270 417.2L264.9 416.7L259.8 416.4L254.7 416.8L249.6 416.8L244.4 416.4L239.3 414.8L234.2 414.2L229.1 414L223.6 414.8L215.8 415L208 416.2L200.5 418.7L194.2 423.4L188.6 428.6L183.8 434.5L179.5 440.8L176.4 448L175.5 455.9L175.8 463.6L175.7 469.2L175.6 474.4L176.1 479.6L177.1 484.8L178.1 490L177.8 495.2L177.4 500.4L176.5 505.6L176.4 510.8L175.8 516.4L175.9 524.1L176.4 532L179 539.3L182.9 546.1L188.3 551.7L194.3 556.4L201.1 560L208.2 562.9L215.9 564.7L223.5 565.6L229 565.5L234.1 565.8L239.1 565.9L244.1 565.6L249.2 564.9L254.2 563.5L259.2 562.9L264.3 562.5L269.3 563.1L274.3 562.9L279.4 563L284.4 562.9L289.4 563.7L294.5 564.7L299.5 564.8L304.6 564.4L309.6 563.3L314.6 563.3L319.7 563.6L324.7 564.3L329.7 564L334.8 563.9L339.8 564.4L344.8 565.6L349.9 566.9L354.9 566.7L359.9 566.1L365 565.1L370 565.2L375 564.9L380.1 564.5L385.1 563.5L390.1 562.9L395.2 563.3L400.2 564L405.2 564.7L410.3 564.3L415.3 564.1L420.3 563.6L425.4 563.8L430.4 563.5L435.4 563.1L440.5 562.5L445.5 562.3L450.6 563L455.6 563.7L460.6 564.8L465.7 565.1L470.7 565.6L475.7 565.6L480.8 565.9L485.8 565.8L490.8 565.5L495.9 565L500.9 564.2L505.9 564.2L511 564.3L516.4 565.1L524.1 564.6L531.8 563L539 560.1L545.9 556.8L551.7 551.7L556.2 545.5L558.7 538.4L560.3 531.2L561.9 523.8L563.4 516.4L563.4 510.9L563.3 505.8L563.6 500.7L564.5 495.6L565.5 490.4L565.2 485.3L564.7 480.2L563.9 475.1L564.6 470L565 464.9L565.4 459.8L564.8 454.7L564.7 449.6L565.2 444.4L566 439.3L566.2 434.2L565.3 429.1L564.6 424.4L564.3 419.1L565.1 415.2L565.6 412L566.3 409.5L567.3 407.3L569.4 406.2L571.9 405.2L575.1 404.8L579 403.8L584.4 403.7L589.2 403.6L594.4 404.1L599.6 404.1L604.8 404.3L610 404L615.2 404.2L620.4 404.6L625.6 405.2L630.8 405.7L636.5 405.6L644.2 405L652 403.6L659.5 401.3L666.3 397.4L672.1 392.1L676.1 385.5L679.6 378.8L682 371.6L683.8 364L683.4 356.4L683 350L683.2 344.4L684.4 339.1L684.8 335.1L685.1 331.8L686.1 329.4L688.1 328.1L690 327.1L692.3 326.3L695.1 324.6L699.1 324.2L704.4 324.9L708.8 326.1L713.7 325.9L718.5 325.6L723.3 325.2L728.2 325.4L733 325.9L737.8 325.5L742.7 324.9L747.5 323.8L752.3 323.9L757.2 324L762 324.5L762 296.4L757.2 296L752.3 296.5L747.5 296.9L742.7 296.6L737.8 296.5L733 296.4L728.2 296.5L723.3 296.8L718.5 296.2L713.7 295.4L708.8 295.2L703.5 295L695.9 295.2L687.9 295.9L680.4 298.3L673.9 303L668.4 308.4L663.7 314.4L659.7 320.9L656.6 328.1L655.9 335.9L655.7 343.6L655.4 350L655.1 355.6L656 360.9L656.7 365.2L655.7 368.5L654.3 370.9L652.5 372.5L650.5 373.7L648.1 374.8L644.7 374.6L640.8 374.4L635.5 374.4L630.8 374.6L625.6 374.8L620.4 374.5L615.2 375.1L610 375.9L604.8 375.8L599.6 375.3L594.4 374.4L589.2 374.5L583.6 375.4L576 376L568.3 377.4L561 379.9L554.9 384.4L549.8 389.8L545 395.3L541 401.5L538.1 408.4L536.6 416L536.4 423.6L535.7 429.1L535.6 434.2L535.7 439.3L535.7 444.4L535.6 449.6L534.7 454.7L534.3 459.8L534.6 464.9L534.4 470L534.2 475.1L533.9 480.2L534.3 485.3L535.9 490.4L536.8 495.6L536.8 500.7L536.5 505.8L536.2 510.9L536.8 515.6L536.4 521L534.8 524.8L533.5 527.6L532.6 529.8L532.1 532.1L530.6 533.8L528.1 534.7L525 535.7L521 536.1L515.6 535.9L511 534.8L505.9 533.8L500.9 533.9L495.9 534.1L490.8 534.1L485.8 534.3L480.8 534.4L475.7 535.6L470.7 536.6L465.7 536.4L460.6 536L455.6 535.5L450.6 535.8L445.5 536.8L440.5 536.7L435.4 536.3L430.4 536.3L425.4 536.5L420.3 537.3L415.3 537.2L410.3 536.2L405.2 535.7L400.2 535.3L395.2 535.2L390.1 535.1L385.1 534.5L380.1 534.7L375 535.3L370 535.4L365 535.3L359.9 534.7L354.9 534.5L349.9 535.2L344.8 535.1L339.8 534.7L334.8 534.7L329.7 535.2L324.7 536.8L319.7 537.8L314.6 537.6L309.6 537.3L304.6 537.1L299.5 537.2L294.5 537.1L289.4 535.9L284.4 534.9L279.4 534.7L274.3 534.9L269.3 535.5L264.3 535.5L259.2 535.3L254.2 535.7L249.2 535.7L244.1 535.3L239.1 534.7L234.1 534L229 534.4L224.4 534.9L219.2 534.5L215.4 534.1L212.3 533.8L209.4 533.8L207.2 532.8L206.3 530.6L205.5 528L204.7 524.9L203.4 521L203.2 515.6L204 510.8L204.1 505.6L204 500.4L203.7 495.2L204 490L205.1 484.8L205.4 479.6L205.6 474.4L205.8 469.2L205.8 464.5L206.1 459.3L205.5 455.3L205.9 452.2L207.1 450L208.5 448.5L210.2 447.3L212.1 445.7L215 444.5L219.1 444.7L224.4 444.7L229.1 444.1L234.2 442.8L239.3 442.2L244.4 442.8L249.6 443.1L254.7 443.2L259.8 443.4L264.9 443.9L270 445.4L275.1 446.1L280.2 446.1L285.3 445.9L290.4 445.5L295.6 445.5L300.7 445L305.8 444.1L310.9 444.1L316.4 444.5L324.1 444.4L331.7 442.6L338.7 439.5L345.5 436.2L351.5 431.5L356.1 425.4L359 418.5L360.4 411.2L362.3 403.9L363.9 396.4L364.1 390.8L364.1 385.6L363.9 380.4L364.7 375.2L365.2 370L364.8 364.8L364.6 359.6L364.6 354.4L365.2 349.2L365.7 344.5L365.7 339.2L366.6 335.6L367.5 332.8L368.2 330.8L368.7 328.7L369.5 326.3L371.7 324.8L374.9 324L379 323.3L384.4 322.8L389.2 322.7L394.4 324L399.6 325L404.8 324.8L410 324.2L415.2 323.5L420.4 323.8L425.6 324.3L430.8 324.1L436.4 324.2L444.1 324.3L452.1 324.1L459.8 321.9L466.6 317.8L472.7 312.7L477.5 306.4L480.8 299.3L482.6 291.7L482.6 283.9L483.4 276.4L483.7 270.9L483.7 265.8L483.4 260.7L482.8 255.6L483.5 250.4L484.1 245.3L483.7 240.2L483.3 235.1L482.9 230L483.6 224.9L485 219.8L485.2 214.7L485.2 209.6L485.3 204.4L485.4 199.3L485.8 194.2L485.3 189.1L484.5 183.6L484 175.9L482.7 168.2L480.5 160.8L476.6 154.2L471.7 148.3L466.1 142.9L459.2 139.4L451.7 137.6L443.9 137.6L436.4 137.8L430.9 137.2L425.8 137.2L420.8 137.3L415.7 137.2L410.6 136.4L405.5 134.7L400.5 134L395.4 134.4L390.3 134.7L385.2 135.1L380.2 134.8L375.1 134.8L370 135.6L364.9 135.6L359.8 135.3L354.8 134.9L349.7 134.6L344.6 135.2L339.5 135.4L334.5 135.3L329.4 135.9L324.3 136.5L319.2 137.4L314.2 137.6L309.1 136.7L303.6 136.3L296.1 136.9L288.5 138.5L281.2 140.4L274 143.1L268.1 148.1L263.7 154.4L260.2 161.1L257.4 168.3L254.7 175.8L254.1 183.5L254.3 189.2L254.2 194.4L254.4 199.6L254.5 204.8L255.6 210L256.5 215.2L256.5 220.4L256.7 225.6L256.7 230.8L256.8 235.6L256.2 241L254.3 244.7L253.6 247.6L253.1 250.1L252.2 252.2L250.6 253.8L248 254.4L244.9 255.3L241 256.3L235.6 256.1L230.8 254.9L225.6 253.5L220.4 253.5L215.2 254.1L210 254.3L204.8 254.7L199.6 254.8L194.4 255.6L189.2 256.4L184.4 256.2L179.1 255.8L175.1 255.1L172 254.5L169.7 253.3L168.4 251.6L166.8 250.2L165 248.2L163.6 245.2L163.2 241L164.5 235.6L164.6 231L164.4 226L164.5 220.9L164.9 215.9L165.7 210.9L165.6 205.9L164.6 200.9L164.4 195.9L164.6 190.8L165.2 185.8L165.6 180.8L165.2 175.8L165.1 170.8L165.3 165.8L164.8 160.7L164.2 155.7L163.1 150.7L162.4 145.7L162.7 140.7L162.6 135.7L162.4 130.6L162.7 125.6L163.3 120.6L164.8 115.6L165.5 110.6L165 105.6L164.5 100.5L164.3 95.5L164.7 90.5L165.1 85.5L164.5 80.5L164.1 75.5L164.6 70.4L165.3 65.4L166.1 60.4L166 55.4L165.2 50.4L165.1 45.4L164.7 40.3L164.2 35.3L163.6 30.3L162.8 25.3L162.9 20.3L163.4 15.3L163.2 10.2L163.2 5.2L163.2 0.2L163.6 -4.8L164.4 -9.8L164 -14.8L163.4 -19.9L163.5 -24.9L164.1 -29.9L165.4 -34.9L165.9 -39.9L165.4 -44.9L165.4 -50L165.7 -55L165.9 -60Z" fill="#83543f"/>
<path d="M141.3 -60L141.4 -50L142.2 -39.9L142.5 -29.9L143.3 -19.9L141.5 -9.8L141.1 0.2L140 10.2L139.5 20.3L141.6 30.3L139.9 40.3L140.7 50.4L140.4 60.4L139.5 70.4L142.8 80.5L141.6 90.5L142.1 100.5L141.9 110.6L139.8 120.6L142.4 130.6L142.1 140.7L142.4 150.7L141.8 160.7L138.8 170.8L139.2 180.8L139.4 190.8L141 200.9L141.7 210.9L140.8 220.9L140.8 231L141.1 243.5L147 255.9L153.9 266.1L164.1 272.9L176.5 279L189.2 280.5L199.6 278.9L210 279.1L220.4 277.2L230.8 280.6L243.6 280L257.1 275.7L267.4 267.4L272 255.5L278.2 243.4L278.9 230.8L280.8 220.4L279.4 210L277.5 199.6L279 189.2L280.7 178.7L284.6 171.6L285.9 165.9L289.9 160.7L298.3 156.7L309.1 158L319.2 158.8L329.4 158.8L339.5 158.1L349.7 155.7L359.8 158.1L370 159.4L380.2 161.3L390.3 162.4L400.5 158.7L410.6 159.1L420.8 158L430.9 158.7L441.3 160.7L450.6 159.5L456.3 163.7L461.6 168.9L461.9 178.4L460.5 189.1L460.7 199.3L460.2 209.6L461.4 219.8L459.9 230L459.3 240.2L458.9 250.4L460.4 260.7L462.2 270.9L462.2 281.6L460.1 290.4L455.2 295.2L450.5 300.2L441.6 301.6L430.8 302.7L420.4 301.5L410 299.2L399.6 300.8L389.2 299.1L376.6 302.2L362.9 304.4L351.6 311.6L345.4 323.4L341.2 336.5L343.2 349.2L341.1 359.6L341 370L340.5 380.4L340.4 390.8L340.7 401.5L337.6 409.3L334.3 414.3L329.2 417.3L321.5 421.2L310.9 421.9L300.7 423.4L290.4 422L280.2 421.2L270 422.4L259.8 421.3L249.6 423L239.3 420.5L229.1 418.6L216.3 419.6L202.2 422.6L193 433L184.9 443.2L181.2 456.5L180.1 469.2L180.9 479.6L184.2 490L183.5 500.4L183.1 510.8L180.5 523.6L184 537.2L192.2 547.8L203.4 554.5L216.6 558.2L229 560.6L239.1 560.9L249.2 560.6L259.2 557.2L269.3 557L279.4 557.7L289.4 558.3L299.5 560.5L309.6 557.4L319.7 557.2L329.7 557.9L339.8 558.6L349.9 563L359.9 561.4L370 560.1L380.1 558.7L390.1 556.4L400.2 559.1L410.3 558.9L420.3 558.5L430.4 557.7L440.5 556L450.6 558L460.6 559.8L470.7 561.6L480.8 560.8L490.8 559.1L500.9 558.3L511 558L523.6 560.1L536.8 555L547.5 547.5L553.1 536L555.7 523.1L558.8 510.9L558.4 500.7L560.7 490.4L558.6 480.2L558.8 470L560.7 459.8L559.8 449.6L561.6 439.3L559 429.1L558.2 418.4L560.2 409.7L563.6 403.6L570.1 401.1L578.4 397.6L589.2 397.5L599.6 397.4L610 399.1L620.4 399.9L630.8 400.5L643.5 399.2L657 395.4L668.8 388.8L675.3 376.9L679.7 363.6L677 350L678.6 338.5L680.1 329.7L684.9 324.9L690.7 322.6L698.4 318.4L708.8 320.7L718.5 319.6L728.2 320.6L737.8 320.9L747.5 318L757.2 318.5L757.2 301.5L747.5 303L737.8 302.6L728.2 300.7L718.5 300.5L708.8 301L696.5 300.7L682.7 303.8L672.8 312.8L664.5 323L660.7 336.5L660.5 350L660.9 361.5L661.5 371L656.8 376.8L650.3 379.8L641.3 379.7L630.8 378.7L620.4 379.1L610 382.4L599.6 381.5L589.2 380.1L576.5 381.2L562.5 383.5L553.5 393.5L546.5 403.8L542 416.6L541.9 429.1L541.5 439.3L540.3 449.6L539.1 459.8L539.1 470L539.3 480.2L542.9 490.4L542.8 500.7L540.8 510.9L541.5 521.5L537.9 529.5L535.7 535.7L530.5 540.3L521.6 541.8L511 540.5L500.9 539.7L490.8 538.2L480.8 538.8L470.7 542.8L460.6 542.1L450.6 541.6L440.5 542.6L430.4 541.1L420.3 541.9L410.3 541.2L400.2 540.4L390.1 541.4L380.1 541.4L370 540.3L359.9 539.4L349.9 540.6L339.8 539.2L329.7 540.2L319.7 544.6L309.6 543.5L299.5 542.3L289.4 541L279.4 539.3L269.3 540.4L259.2 541.1L249.2 541.4L239.1 540.9L229 540.5L218.8 538.6L210.6 537.7L203.2 536.8L200.2 530.3L197.2 521.7L198.2 510.8L199.6 500.4L198.8 490L200.3 479.6L201.1 469.2L199.9 458.6L200.4 449.8L204.6 444.6L210 440.9L218.7 440.7L229.1 439.5L239.3 435.6L249.6 436.9L259.8 437.9L270 439.9L280.2 441.5L290.4 440.8L300.7 439.5L310.9 438.7L323.4 438.1L336.2 433.7L348.4 428.4L355.1 416.8L357.3 403.3L358.7 390.8L357.1 380.4L359.2 370L360 359.6L359.9 349.2L360.9 338.7L362.7 330.8L364.3 324.3L369.3 319.3L378.3 317.5L389.2 317L399.6 320.9L410 319.7L420.4 317.8L430.8 318L443.4 317.8L457.6 317L469.9 309.9L476.1 297.3L477 283.3L478.1 270.9L477 260.7L477.8 250.4L478.8 240.2L477.8 230L480.6 219.8L480.3 209.6L478.5 199.3L479.2 189.1L479 176.5L476 162.8L468.6 151.4L457.2 143.9L443.2 143.7L430.9 142.6L420.8 143.3L410.6 142.4L400.5 138.2L390.3 139.1L380.2 140.4L370 141.4L359.8 141.6L349.7 140.6L339.5 140.2L329.4 140.9L319.2 142.4L309.1 141.2L296.7 143.1L283.8 146.5L271.9 151.9L264.7 163.1L259.1 176.3L258.9 189.2L260.9 199.6L261.7 210L261.9 220.4L262.5 230.8L260.7 241.5L258.2 249.6L256.2 256.2L250.1 259.3L241.7 262.6L230.8 261.3L220.4 258L210 258.8L199.6 259.8L189.2 261.8L178.3 262.7L169.6 260L165.2 254.8L160.2 250.3L158.3 241.6L159.4 231L158.3 220.9L159.9 210.9L158.8 200.9L158.9 190.8L161.6 180.8L160.8 170.8L158.6 160.7L157.3 150.7L157.2 140.7L156 130.6L158.1 120.6L161.5 110.6L159.6 100.5L159.2 90.5L158.6 80.5L158.1 70.4L160.6 60.4L160.3 50.4L159.6 40.3L159.2 30.3L158 20.3L156.4 10.2L157.1 0.2L159.4 -9.8L157.8 -19.9L159.3 -29.9L161.8 -39.9L159.8 -50L159.5 -60Z" fill="#99694f"/>
<ellipse cx="762" cy="315.4" rx="4.1" ry="1.7" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="752.3" cy="302.9" rx="1.4" ry="1.2" fill="#68402f" opacity="0.8"/>
<path d="M631.3 401q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="274.1" cy="220.4" rx="1.5" ry="1.2" fill="#b78a72" opacity="0.55"/>
<path d="M667.6 383.1q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="410.6" cy="145.1" rx="2.6" ry="1.7" fill="#68402f" opacity="0.8"/>
<ellipse cx="485.8" cy="557" rx="1.7" ry="1" fill="#b78a72" opacity="0.8"/>
<path d="M344.7 140q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M718.3 309.9q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="762" cy="311" rx="2.5" ry="1.3" fill="#b78a72" opacity="0.8"/>
<ellipse cx="346.3" cy="390.8" rx="4.2" ry="2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="674" cy="314" rx="1.6" ry="1.3" fill="#68402f" opacity="0.8"/>
<path d="M440.5 553.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="183.6" cy="495.2" rx="3.8" ry="2.6" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="733" cy="319.2" rx="1.6" ry="1.6" fill="#68402f" opacity="0.8"/>
<path d="M553.7 424.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M230.7 261q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="350.9" cy="319.2" rx="3.8" ry="2.1" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="545.5" cy="454.7" rx="3.7" ry="2.2" fill="#4a2a2a" opacity="0.18"/>
<path d="M475.7 219.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="201.5" cy="545.7" rx="2.5" ry="1.2" fill="#b78a72" opacity="0.8"/>
<ellipse cx="140.5" cy="-29.9" rx="2.1" ry="1.5" fill="#b78a72" opacity="0.55"/>
<ellipse cx="155.1" cy="25.3" rx="2.2" ry="1.4" fill="#68402f" opacity="0.55"/>
<path d="M146.5 236q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M148.3 -19.9q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M142.9 205.9q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M674.8 319.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="163" cy="275.5" rx="2.5" ry="1.5" fill="#68402f" opacity="0.55"/>
<path d="M269.3 553.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M145.2 140.7q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M135.8 165.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="140.5" cy="165.8" rx="4.9" ry="1.9" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="425.4" cy="542.6" rx="1.8" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="455.6" cy="553.5" rx="2.3" ry="1.5" fill="#b78a72" opacity="0.8"/>
<ellipse cx="385.2" cy="144.4" rx="1.4" ry="1.8" fill="#68402f" opacity="0.8"/>
<path d="M455.6 557.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="334.5" cy="152.4" rx="2" ry="1.4" fill="#b78a72" opacity="0.8"/>
<ellipse cx="156.7" cy="95.5" rx="1.5" ry="1.1" fill="#b78a72" opacity="0.8"/>
<path d="M184.2 270.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="144.2" cy="25.3" rx="1.8" ry="1.4" fill="#68402f" opacity="0.8"/>
<path d="M278.6 167.7q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M589.4 393.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M673.3 344.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="604.8" cy="385.9" rx="2" ry="1.8" fill="#b78a72" opacity="0.55"/>
<ellipse cx="430.9" cy="154.4" rx="1.5" ry="1" fill="#68402f" opacity="0.55"/>
<path d="M669.1 369.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="656.5" cy="394.3" rx="3.9" ry="2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="324.7" cy="541" rx="2.4" ry="1.4" fill="#68402f" opacity="0.55"/>
<ellipse cx="157.4" cy="50.4" rx="2.2" ry="1.6" fill="#b78a72" opacity="0.55"/>
<ellipse cx="249.2" cy="542.1" rx="1.9" ry="1.1" fill="#68402f" opacity="0.55"/>
<ellipse cx="189.9" cy="469.2" rx="2.5" ry="1.2" fill="#68402f" opacity="0.8"/>
<ellipse cx="399.6" cy="307.2" rx="1.6" ry="1.3" fill="#68402f" opacity="0.55"/>
<ellipse cx="230.8" cy="278.8" rx="2.1" ry="1.7" fill="#b78a72" opacity="0.8"/>
<path d="M654.8 366q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="147.8" cy="140.7" rx="2.1" ry="1.6" fill="#b78a72" opacity="0.8"/>
<path d="M339.6 153.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="677.5" cy="323.6" rx="3.9" ry="2.5" fill="#4a2a2a" opacity="0.18"/>
<path d="M220.6 273.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M265.9 225.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="212.6" cy="545.1" rx="1.6" ry="1.3" fill="#68402f" opacity="0.55"/>
<ellipse cx="704.1" cy="312.8" rx="1.5" ry="1.2" fill="#68402f" opacity="0.55"/>
<ellipse cx="198.8" cy="495.2" rx="1.5" ry="1.3" fill="#b78a72" opacity="0.55"/>
<path d="M578.7 379.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M674.4 333.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M194.6 280.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="733" cy="313.3" rx="1.9" ry="1.6" fill="#68402f" opacity="0.8"/>
<path d="M294.5 542.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="194.6" cy="505.6" rx="1.9" ry="1.6" fill="#68402f" opacity="0.8"/>
<ellipse cx="395.4" cy="156" rx="3.7" ry="2.5" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="565.5" cy="390.3" rx="2.1" ry="1.8" fill="#b78a72" opacity="0.55"/>
<ellipse cx="319.2" cy="149.7" rx="2.5" ry="1.5" fill="#68402f" opacity="0.55"/>
<ellipse cx="466.9" cy="166.7" rx="2.3" ry="1.2" fill="#b78a72" opacity="0.55"/>
<ellipse cx="230.8" cy="266.8" rx="1.7" ry="1.8" fill="#b78a72" opacity="0.55"/>
<path d="M229.1 551.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="152.2" cy="70.4" rx="1.8" ry="1.2" fill="#b78a72" opacity="0.55"/>
<ellipse cx="149.2" cy="165.8" rx="4.3" ry="2.2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="263.3" cy="246.9" rx="2.4" ry="1.7" fill="#68402f" opacity="0.8"/>
<ellipse cx="194.4" cy="275.5" rx="4.7" ry="1.8" fill="#4a2a2a" opacity="0.18"/>
<path d="M138.6 -39.9q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="187.5" cy="516.1" rx="4.2" ry="2.1" fill="#4a2a2a" opacity="0.18"/>
<path d="M457.6 194.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="447.3" cy="304.8" rx="1.9" ry="1.4" fill="#68402f" opacity="0.8"/>
<ellipse cx="279.4" cy="548.2" rx="3.1" ry="2.5" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="309.1" cy="143.1" rx="2.5" ry="1.3" fill="#68402f" opacity="0.8"/>
<ellipse cx="347.8" cy="354.4" rx="1.6" ry="1.3" fill="#b78a72" opacity="0.55"/>
<ellipse cx="186.7" cy="516.1" rx="2.3" ry="1.7" fill="#68402f" opacity="0.8"/>
<ellipse cx="389.2" cy="302.2" rx="1.8" ry="1.8" fill="#68402f" opacity="0.8"/>
<path d="M285.4 432.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="557" cy="505.8" rx="1.7" ry="1.3" fill="#b78a72" opacity="0.55"/>
<ellipse cx="147.8" cy="100.5" rx="1.7" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="463.1" cy="291.7" rx="1.7" ry="1.2" fill="#68402f" opacity="0.8"/>
<ellipse cx="404.8" cy="318.9" rx="2.2" ry="1.3" fill="#b78a72" opacity="0.55"/>
<path d="M461.6 235.1q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M425.9 156.1q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M259.5 163q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="153.1" cy="160.7" rx="2.4" ry="1.5" fill="#68402f" opacity="0.55"/>
<ellipse cx="344.9" cy="385.6" rx="3.4" ry="2.4" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="694.4" cy="321.8" rx="4.1" ry="2.5" fill="#4a2a2a" opacity="0.18"/>
<path d="M136.9 20.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M184.4 438.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M354.8 156q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M545.9 411.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="310.9" cy="440.5" rx="2.6" ry="1.8" fill="#b78a72" opacity="0.55"/>
<ellipse cx="669.1" cy="337.4" rx="2.5" ry="1" fill="#b78a72" opacity="0.55"/>
<ellipse cx="350.3" cy="337.5" rx="2.1" ry="1.3" fill="#b78a72" opacity="0.55"/>
<ellipse cx="458.9" cy="174.2" rx="2.1" ry="1.5" fill="#b78a72" opacity="0.8"/>
<ellipse cx="551.3" cy="470" rx="4.1" ry="1.7" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="348.3" cy="420.3" rx="2.2" ry="1.3" fill="#68402f" opacity="0.8"/>
<path d="M187.5 484.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="194.7" cy="532.7" rx="1.9" ry="1.3" fill="#68402f" opacity="0.8"/>
<ellipse cx="395.4" cy="149.9" rx="1.8" ry="1.6" fill="#b78a72" opacity="0.8"/>
<ellipse cx="244.1" cy="545.9" rx="1.8" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="400.5" cy="148.8" rx="1.6" ry="1.4" fill="#b78a72" opacity="0.55"/>
<ellipse cx="178.3" cy="262.9" rx="2.4" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="505.9" cy="557" rx="2.6" ry="1.1" fill="#68402f" opacity="0.55"/>
<ellipse cx="270.3" cy="177.5" rx="3.5" ry="2.3" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="334.8" cy="546.8" rx="2.3" ry="1.5" fill="#68402f" opacity="0.8"/>
<ellipse cx="251.9" cy="255.8" rx="4.9" ry="1.9" fill="#4a2a2a" opacity="0.18"/>
<path d="M500.9 556.6q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="244.1" cy="542.2" rx="2.3" ry="1.5" fill="#68402f" opacity="0.55"/>
<ellipse cx="204.8" cy="262.2" rx="2.5" ry="1.1" fill="#68402f" opacity="0.8"/>
<ellipse cx="464.8" cy="287.3" rx="1.6" ry="1.7" fill="#68402f" opacity="0.8"/>
<path d="M546.6 516q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="155" cy="35.3" rx="1.6" ry="1.6" fill="#68402f" opacity="0.55"/>
<ellipse cx="658.2" cy="365.6" rx="1.8" ry="1.7" fill="#b78a72" opacity="0.55"/>
<path d="M370.1 146.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="180.5" cy="463.7" rx="3.9" ry="1.8" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="583.8" cy="382.8" rx="2.3" ry="1.1" fill="#68402f" opacity="0.8"/>
<path d="M249.7 425.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="718.5" cy="317" rx="3.7" ry="2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="752.3" cy="305.1" rx="2.5" ry="1.3" fill="#b78a72" opacity="0.8"/>
<ellipse cx="276.3" cy="225.6" rx="2.1" ry="1.1" fill="#b78a72" opacity="0.8"/>
<ellipse cx="490.8" cy="548.3" rx="3.2" ry="1.9" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="663.1" cy="366.8" rx="4.7" ry="1.9" fill="#4a2a2a" opacity="0.18"/>
<path d="M137.5 10.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="170.1" cy="275.2" rx="1.8" ry="1.4" fill="#b78a72" opacity="0.55"/>
<ellipse cx="399.6" cy="304" rx="2.3" ry="1.8" fill="#68402f" opacity="0.8"/>
<ellipse cx="217.1" cy="426" rx="4.6" ry="1.7" fill="#4a2a2a" opacity="0.18"/>
<path d="M275.5 160.5q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="474" cy="204.4" rx="4" ry="2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="276.6" cy="184.2" rx="1.9" ry="1.5" fill="#68402f" opacity="0.55"/>
<path d="M546.9 500.7q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M410.3 544.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="259.8" cy="426.5" rx="1.8" ry="1.5" fill="#b78a72" opacity="0.8"/>
<path d="M298.9 146.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="546.1" cy="527.6" rx="3.9" ry="2.2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="314.2" cy="148.6" rx="3.3" ry="1.8" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="536.7" cy="536.7" rx="3.5" ry="1.7" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="704" cy="309.9" rx="2.6" ry="1.5" fill="#b78a72" opacity="0.55"/>
<path d="M334.5 156.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="480.8" cy="546.8" rx="2.4" ry="1.6" fill="#68402f" opacity="0.55"/>
<path d="M548.5 470q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="264.9" cy="421.8" rx="1.5" ry="1.1" fill="#68402f" opacity="0.55"/>
<ellipse cx="206.8" cy="546.6" rx="2" ry="1.7" fill="#b78a72" opacity="0.55"/>
<path d="M256.9 230.8q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="324.7" cy="542.8" rx="2" ry="1.3" fill="#b78a72" opacity="0.55"/>
<ellipse cx="242.6" cy="270.9" rx="4.3" ry="2" fill="#4a2a2a" opacity="0.18"/>
<path d="M343.3 337.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M171.8 276.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="436.2" cy="317.3" rx="2.1" ry="1.4" fill="#b78a72" opacity="0.55"/>
<ellipse cx="635.8" cy="384.1" rx="1.9" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="459.8" cy="169.7" rx="3.2" ry="2.3" fill="#4a2a2a" opacity="0.18"/>
<path d="M335.3 406.2q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="196.4" cy="553.3" rx="1.8" ry="1.1" fill="#b78a72" opacity="0.8"/>
<ellipse cx="141.9" cy="85.5" rx="2.1" ry="1.1" fill="#68402f" opacity="0.8"/>
<ellipse cx="542" cy="500.7" rx="1.4" ry="1" fill="#68402f" opacity="0.8"/>
<ellipse cx="236.3" cy="279.5" rx="3.9" ry="2.4" fill="#4a2a2a" opacity="0.18"/>
<path d="M146.8 248.1q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M370 557.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="156.7" cy="135.7" rx="2.1" ry="1.1" fill="#b78a72" opacity="0.8"/>
<ellipse cx="314.2" cy="160.9" rx="2.3" ry="1.2" fill="#68402f" opacity="0.8"/>
<path d="M470.7 245.3q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="146.6" cy="95.5" rx="4.2" ry="2.3" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="469.9" cy="270.9" rx="1.5" ry="1.1" fill="#68402f" opacity="0.55"/>
<ellipse cx="455.6" cy="540.1" rx="5" ry="2.2" fill="#4a2a2a" opacity="0.18"/>
<path d="M655.8 343.7q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="259.9" cy="254.6" rx="1.9" ry="1.5" fill="#68402f" opacity="0.8"/>
<path d="M234.1 547.1q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="191.2" cy="474.4" rx="4.8" ry="1.7" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="385.2" cy="143.6" rx="1.6" ry="1.7" fill="#b78a72" opacity="0.55"/>
<path d="M545.1 500.7q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="339.8" cy="544.8" rx="2.5" ry="1.2" fill="#b78a72" opacity="0.8"/>
<ellipse cx="454" cy="298.9" rx="1.5" ry="1.4" fill="#b78a72" opacity="0.8"/>
<ellipse cx="272" cy="230.8" rx="2.6" ry="1.3" fill="#b78a72" opacity="0.8"/>
<ellipse cx="331.1" cy="421.7" rx="2.3" ry="1.3" fill="#68402f" opacity="0.8"/>
<ellipse cx="154.9" cy="70.4" rx="3.9" ry="2.2" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="344.8" cy="541.9" rx="4.6" ry="2.1" fill="#4a2a2a" opacity="0.18"/>
<ellipse cx="505.9" cy="540.5" rx="1.6" ry="1.7" fill="#68402f" opacity="0.55"/>
<ellipse cx="269.8" cy="261.2" rx="3.9" ry="2.4" fill="#4a2a2a" opacity="0.18"/>
<path d="M148.2 -34.9q5 -2.4 10 0" fill="none" stroke="#b78a72" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="144" cy="10.2" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="144" cy="95.5" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="144" cy="180.8" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="158.9" cy="269.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="255.7" cy="272.5" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="276" cy="184.2" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="339.5" cy="156" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="425.8" cy="156" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="464" cy="209.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="459.6" cy="294.4" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="376.9" cy="304.4" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="344" cy="385.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="290.4" cy="424" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="198.9" cy="430.4" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="184.4" cy="523.1" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="264.3" cy="556" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="349.9" cy="556" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="435.4" cy="556" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="523.1" cy="555.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="556" cy="475.1" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="569" cy="398.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="661.1" cy="389.6" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="698.2" cy="316.3" rx="2.4" ry="3.6" fill="#4a2a2a" opacity="0.3"/>
<ellipse cx="763.2" cy="306" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.591"/>
<ellipse cx="719.7" cy="306" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.5489999999999999"/>
<ellipse cx="679.1" cy="322.7" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.508"/>
<ellipse cx="670.6" cy="373.8" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.466"/>
<ellipse cx="626.4" cy="386" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.425"/>
<ellipse cx="577.8" cy="387.4" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.38299999999999995"/>
<ellipse cx="556" cy="425.1" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.342"/>
<ellipse cx="556" cy="471.1" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.3"/>
<ellipse cx="555.7" cy="518.5" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.258"/>
<ellipse cx="522" cy="546" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.217"/>
<ellipse cx="476.7" cy="546" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.175"/>
<ellipse cx="431.4" cy="546" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.134"/>
<ellipse cx="386.1" cy="546" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.092"/>
<ellipse cx="340.8" cy="546" rx="2.2" ry="1.6" fill="#ffd98a" opacity="0.051"/>
<path d="M377.6 222.7C378.9 228.7 379.3 236.5 375.7 241.8C372 247.1 362.5 250.4 356 254.6C349.5 258.7 343.5 265.4 336.7 266.6C329.9 267.7 322.3 263 314.9 261.4C307.7 259.9 298.6 260.3 293.2 256.9C287.6 253.6 282.8 247 282 241.3C281.1 235.7 285.3 229.2 288.1 223C290.8 216.9 292.6 208.3 298.5 204.7C304.5 201.1 315.7 202.6 324 201.2C332.3 199.7 340.9 195.2 348.3 196.1C355.7 197 363.4 201.7 368.4 206.1C373.2 210.5 376.4 216.8 377.6 222.7Z" fill="#5c467f" opacity="0.2"/>
<path d="M291.9 221.3L297.2 220.3L298.2 225.6L292.9 226.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M293.1 227.8L298.4 226.7L299.4 232L294.1 233.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M294.4 234.2L299.7 233.2L300.7 238.5L295.4 239.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M295.6 240.7L300.9 239.7L302 245L296.7 246Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M296.9 247.2L302.2 246.2L303.2 251.5L297.9 252.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M298.2 253.7L303.5 252.6L304.5 257.9L299.2 259Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M297.1 213.5L302.4 212.5L303.4 217.8L298.1 218.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M299.6 226.5L304.9 225.5L305.9 230.8L300.6 231.8Z" fill="#50777a" opacity="0.66"/>
<path d="M300.9 233L306.2 231.9L307.2 237.3L301.9 238.3Z" fill="#f2c14e" opacity="0.66"/>
<path d="M302.1 239.5L307.4 238.4L308.4 243.7L303.1 244.8Z" fill="#50777a" opacity="0.66"/>
<path d="M303.4 245.9L308.7 244.9L309.7 250.2L304.4 251.2Z" fill="#f2c14e" opacity="0.66"/>
<path d="M304.6 252.4L309.9 251.4L311 256.7L305.7 257.7Z" fill="#50777a" opacity="0.66"/>
<path d="M305.9 258.9L311.2 257.9L312.2 263.2L306.9 264.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M303.6 212.3L308.9 211.3L309.9 216.6L304.6 217.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M304.8 218.8L310.1 217.7L311.1 223L305.8 224.1Z" fill="#50777a" opacity="0.66"/>
<path d="M306.1 225.2L311.4 224.2L312.4 229.5L307.1 230.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M308.6 238.2L313.9 237.2L314.9 242.5L309.6 243.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M309.8 244.7L315.1 243.6L316.2 248.9L310.9 250Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M311.1 251.2L316.4 250.1L317.4 255.4L312.1 256.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M312.4 257.6L317.7 256.6L318.7 261.9L313.4 262.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M311.3 217.5L316.6 216.5L317.6 221.8L312.3 222.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M312.5 224L317.9 223L318.9 228.3L313.6 229.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M315.1 236.9L320.4 235.9L321.4 241.2L316.1 242.2Z" fill="#77a6a2" opacity="0.66"/>
<path d="M316.3 243.4L321.6 242.4L322.7 247.7L317.4 248.7Z" fill="#77a6a2" opacity="0.66"/>
<path d="M317.6 249.9L322.9 248.9L323.9 254.2L318.6 255.2Z" fill="#50777a" opacity="0.66"/>
<path d="M318.8 256.4L324.1 255.3L325.2 260.6L319.9 261.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M316.5 209.8L321.8 208.7L322.8 214L317.5 215.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M317.8 216.2L323.1 215.2L324.1 220.5L318.8 221.5Z" fill="#50777a" opacity="0.66"/>
<path d="M319 222.7L324.3 221.7L325.4 227L320.1 228Z" fill="#77a6a2" opacity="0.66"/>
<path d="M320.3 229.2L325.6 228.2L326.6 233.5L321.3 234.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M321.5 235.7L326.8 234.7L327.9 240L322.6 241Z" fill="#f2c14e" opacity="0.66"/>
<path d="M322.8 242.2L328.1 241.1L329.1 246.4L323.8 247.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M324.1 248.6L329.4 247.6L330.4 252.9L325.1 253.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M325.3 255.1L330.6 254.1L331.7 259.4L326.4 260.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M323 208.5L328.3 207.5L329.3 212.8L324 213.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M324.2 215L329.5 214L330.6 219.3L325.3 220.3Z" fill="#f2c14e" opacity="0.66"/>
<path d="M325.5 221.5L330.8 220.4L331.8 225.7L326.5 226.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M326.8 227.9L332.1 226.9L333.1 232.2L327.8 233.2Z" fill="#f2c14e" opacity="0.66"/>
<path d="M328 234.4L333.3 233.4L334.4 238.7L329.1 239.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M329.3 240.9L334.6 239.9L335.6 245.2L330.3 246.2Z" fill="#f2c14e" opacity="0.66"/>
<path d="M330.5 247.4L335.8 246.3L336.9 251.6L331.6 252.7Z" fill="#50777a" opacity="0.66"/>
<path d="M331.8 253.9L337.1 252.8L338.1 258.1L332.8 259.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M335.5 208.9L340.8 207.9L341.8 213.2L336.5 214.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M336.8 215.4L342.1 214.4L343.1 219.7L337.8 220.7Z" fill="#50777a" opacity="0.66"/>
<path d="M339.3 228.4L344.6 227.3L345.6 232.6L340.3 233.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M340.5 234.8L345.8 233.8L346.9 239.1L341.6 240.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M341.8 241.3L347.1 240.3L348.1 245.6L342.8 246.6Z" fill="#77a6a2" opacity="0.66"/>
<path d="M343.1 247.8L348.4 246.8L349.4 252.1L344.1 253.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M344.3 254.3L349.6 253.2L350.6 258.5L345.3 259.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M342 207.7L347.3 206.6L348.3 211.9L343 213Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M343.2 214.1L348.5 213.1L349.6 218.4L344.3 219.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M344.5 220.6L349.8 219.6L350.8 224.9L345.5 225.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M347 233.6L352.3 232.6L353.3 237.9L348 238.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M348.3 240.1L353.6 239L354.6 244.3L349.3 245.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M349.5 246.5L354.8 245.5L355.9 250.8L350.6 251.8Z" fill="#50777a" opacity="0.66"/>
<path d="M350.8 253L356.1 252L357.1 257.3L351.8 258.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M348.5 206.4L353.8 205.4L354.8 210.7L349.5 211.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M349.7 212.9L355 211.9L356 217.2L350.7 218.2Z" fill="#50777a" opacity="0.66"/>
<path d="M351 219.4L356.3 218.3L357.3 223.6L352 224.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M352.2 225.8L357.5 224.8L358.6 230.1L353.3 231.1Z" fill="#77a6a2" opacity="0.66"/>
<path d="M353.5 232.3L358.8 231.3L359.8 236.6L354.5 237.6Z" fill="#77a6a2" opacity="0.66"/>
<path d="M354.8 238.8L360.1 237.8L361.1 243.1L355.8 244.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M356 245.3L361.3 244.3L362.3 249.6L357 250.6Z" fill="#f2c14e" opacity="0.66"/>
<path d="M357.3 251.8L362.6 250.7L363.6 256L358.3 257.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M354.9 205.1L360.2 204.1L361.3 209.4L356 210.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M356.2 211.6L361.5 210.6L362.5 215.9L357.2 216.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M357.5 218.1L362.8 217.1L363.8 222.4L358.5 223.4Z" fill="#50777a" opacity="0.66"/>
<path d="M360 231.1L365.3 230L366.3 235.3L361 236.4Z" fill="#50777a" opacity="0.66"/>
<path d="M361.2 237.5L366.5 236.5L367.6 241.8L362.3 242.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M362.5 244L367.8 243L368.8 248.3L363.5 249.3Z" fill="#50777a" opacity="0.66"/>
<path d="M363.8 250.5L369.1 249.5L370.1 254.8L364.8 255.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M362.7 210.4L368 209.3L369 214.6L363.7 215.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M363.9 216.8L369.2 215.8L370.3 221.1L365 222.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M365.2 223.3L370.5 222.3L371.5 227.6L366.2 228.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M366.5 229.8L371.8 228.8L372.8 234.1L367.5 235.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M367.7 236.3L373 235.3L374 240.6L368.7 241.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M369 242.8L374.3 241.7L375.3 247L370 248.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M331.5 202.2L340.3 215.7L337.8 229L348.9 249.7" fill="none" stroke="#6b578a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M674.5 174.3C674.8 181.1 675.8 190.8 670.7 195.8C665.6 200.8 653.3 202 644.1 204.4C634.8 206.7 624.7 211 615 210C605.4 208.9 594 203.4 586.4 198.2C578.7 193 573.7 185.7 569.1 178.7C564.5 171.7 557.1 162.5 558.7 156C560.2 149.4 571.7 144.5 578.3 139.3C585 134.2 590.3 126.9 598.6 125.2C606.8 123.6 618.1 127.9 627.8 129.5C637.5 131 650 130.2 657 134.4C663.8 138.6 666.4 148 669.3 154.7C672.2 161.3 674.3 167.5 674.5 174.3Z" fill="#5c467f" opacity="0.2"/>
<path d="M580.9 135.4L586.2 136.2L585.4 141.6L580 140.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M579.8 141.9L585.2 142.8L584.3 148.1L579 147.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M578.8 148.4L584.2 149.3L583.3 154.6L578 153.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M577.8 154.9L583.1 155.8L582.3 161.1L576.9 160.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M576.8 161.5L582.1 162.3L581.2 167.6L575.9 166.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M574.7 174.5L580 175.3L579.2 180.7L573.8 179.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M587.4 136.4L592.7 137.3L591.9 142.6L586.6 141.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M586.4 142.9L591.7 143.8L590.9 149.1L585.5 148.3Z" fill="#50777a" opacity="0.66"/>
<path d="M585.3 149.5L590.7 150.3L589.8 155.6L584.5 154.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M584.3 156L589.6 156.8L588.8 162.2L583.5 161.3Z" fill="#50777a" opacity="0.66"/>
<path d="M583.3 162.5L588.6 163.3L587.8 168.7L582.4 167.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M582.2 169L587.6 169.9L586.7 175.2L581.4 174.4Z" fill="#50777a" opacity="0.66"/>
<path d="M581.2 175.5L586.5 176.4L585.7 181.7L580.4 180.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M580.2 182.1L585.5 182.9L584.7 188.2L579.3 187.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M593.9 137.5L599.3 138.3L598.4 143.6L593.1 142.8Z" fill="#50777a" opacity="0.66"/>
<path d="M592.9 144L598.2 144.8L597.4 150.2L592 149.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M590.8 157L596.2 157.9L595.3 163.2L590 162.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M589.8 163.5L595.1 164.4L594.3 169.7L588.9 168.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M588.8 170L594.1 170.9L593.2 176.2L587.9 175.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M587.7 176.6L593.1 177.4L592.2 182.7L586.9 181.9Z" fill="#50777a" opacity="0.66"/>
<path d="M601.5 132L606.8 132.8L606 138.1L600.6 137.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M600.4 138.5L605.8 139.3L604.9 144.7L599.6 143.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M598.4 151.5L603.7 152.4L602.9 157.7L597.5 156.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M596.3 164.6L601.6 165.4L600.8 170.7L595.5 169.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M595.3 171.1L600.6 171.9L599.8 177.3L594.4 176.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M594.2 177.6L599.6 178.4L598.7 183.8L593.4 182.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M593.2 184.1L598.5 185L597.7 190.3L592.4 189.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M608 133L613.3 133.8L612.5 139.2L607.1 138.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M607 139.5L612.3 140.4L611.4 145.7L606.1 144.9Z" fill="#50777a" opacity="0.66"/>
<path d="M605.9 146L611.3 146.9L610.4 152.2L605.1 151.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M604.9 152.6L610.2 153.4L609.4 158.7L604 157.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M603.9 159.1L609.2 159.9L608.3 165.3L603 164.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M602.8 165.6L608.2 166.4L607.3 171.8L602 170.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M601.8 172.1L607.1 173L606.3 178.3L600.9 177.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M600.8 178.6L606.1 179.5L605.3 184.8L599.9 184Z" fill="#50777a" opacity="0.66"/>
<path d="M599.7 185.2L605.1 186L604.2 191.3L598.9 190.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M614.5 134L619.8 134.9L619 140.2L613.7 139.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M613.5 140.6L618.8 141.4L618 146.7L612.6 145.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M612.4 147.1L617.8 147.9L616.9 153.3L611.6 152.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M610.4 160.1L615.7 161L614.9 166.3L609.5 165.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M609.3 166.6L614.7 167.5L613.8 172.8L608.5 172Z" fill="#f2c14e" opacity="0.66"/>
<path d="M608.3 173.1L613.6 174L612.8 179.3L607.5 178.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M607.3 179.7L612.6 180.5L611.8 185.8L606.4 185Z" fill="#f2c14e" opacity="0.66"/>
<path d="M606.2 186.2L611.6 187L610.7 192.4L605.4 191.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M621 135.1L626.4 135.9L625.5 141.2L620.2 140.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M620 141.6L625.3 142.4L624.5 147.8L619.1 146.9Z" fill="#50777a" opacity="0.66"/>
<path d="M619 148.1L624.3 148.9L623.5 154.3L618.1 153.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M617.9 154.6L623.3 155.5L622.4 160.8L617.1 160Z" fill="#f2c14e" opacity="0.66"/>
<path d="M616.9 161.1L622.2 162L621.4 167.3L616.1 166.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M613.8 180.7L619.1 181.5L618.3 186.9L613 186Z" fill="#50777a" opacity="0.66"/>
<path d="M612.8 187.2L618.1 188.1L617.3 193.4L611.9 192.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M627.5 136.1L632.9 136.9L632 142.3L626.7 141.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M626.5 142.6L631.8 143.5L631 148.8L625.7 148Z" fill="#f2c14e" opacity="0.66"/>
<path d="M625.5 149.1L630.8 150L630 155.3L624.6 154.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M624.4 155.7L629.8 156.5L628.9 161.8L623.6 161Z" fill="#f2c14e" opacity="0.66"/>
<path d="M623.4 162.2L628.7 163L627.9 168.4L622.6 167.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M622.4 168.7L627.7 169.5L626.9 174.9L621.5 174Z" fill="#f2c14e" opacity="0.66"/>
<path d="M621.4 175.2L626.7 176.1L625.8 181.4L620.5 180.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M620.3 181.7L625.7 182.6L624.8 187.9L619.5 187.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M619.3 188.2L624.6 189.1L623.8 194.4L618.4 193.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M640.6 141.8L645.9 142.7L645.1 148L639.8 147.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M639.6 148.3L644.9 149.2L644.1 154.5L638.7 153.7Z" fill="#50777a" opacity="0.66"/>
<path d="M638.5 154.9L643.9 155.7L643 161L637.7 160.2Z" fill="#77a6a2" opacity="0.66"/>
<path d="M637.5 161.4L642.8 162.2L642 167.5L636.7 166.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M636.5 167.9L641.8 168.7L641 174.1L635.6 173.2Z" fill="#f2c14e" opacity="0.66"/>
<path d="M634.4 180.9L639.8 181.8L638.9 187.1L633.6 186.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M633.4 187.4L638.7 188.3L637.9 193.6L632.5 192.8Z" fill="#50777a" opacity="0.66"/>
<path d="M647.1 142.8L652.5 143.7L651.6 149L646.3 148.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M646.1 149.4L651.4 150.2L650.6 155.5L645.3 154.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M645.1 155.9L650.4 156.7L649.6 162.1L644.2 161.2Z" fill="#77a6a2" opacity="0.66"/>
<path d="M644 162.4L649.4 163.2L648.5 168.6L643.2 167.7Z" fill="#77a6a2" opacity="0.66"/>
<path d="M642 175.4L647.3 176.3L646.5 181.6L641.1 180.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M640.9 182L646.3 182.8L645.4 188.1L640.1 187.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M639.9 188.5L645.2 189.3L644.4 194.7L639.1 193.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M638.9 195L644.2 195.8L643.4 201.2L638 200.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M653.7 143.9L659 144.7L658.1 150.1L652.8 149.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M652.6 150.4L658 151.2L657.1 156.6L651.8 155.7Z" fill="#50777a" opacity="0.66"/>
<path d="M651.6 156.9L656.9 157.8L656.1 163.1L650.7 162.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M650.6 163.4L655.9 164.3L655 169.6L649.7 168.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M649.5 170L654.9 170.8L654 176.1L648.7 175.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M648.5 176.5L653.8 177.3L653 182.7L647.6 181.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M647.5 183L652.8 183.8L651.9 189.2L646.6 188.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M646.4 189.5L651.8 190.4L650.9 195.7L645.6 194.8Z" fill="#50777a" opacity="0.66"/>
<path d="M645.4 196L650.7 196.9L649.9 202.2L644.5 201.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M660.2 144.9L665.5 145.8L664.7 151.1L659.3 150.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M659.1 151.4L664.5 152.3L663.6 157.6L658.3 156.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M658.1 157.9L663.4 158.8L662.6 164.1L657.3 163.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M657.1 164.5L662.4 165.3L661.6 170.6L656.2 169.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M655 177.5L660.3 178.3L659.5 183.7L654.2 182.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M654 184L659.3 184.9L658.5 190.2L653.1 189.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M652.9 190.5L658.3 191.4L657.4 196.7L652.1 195.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M651.9 197.1L657.2 197.9L656.4 203.2L651.1 202.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M665.7 152.5L671 153.3L670.1 158.6L664.8 157.8Z" fill="#50777a" opacity="0.66"/>
<path d="M664.6 159L670 159.8L669.1 165.2L663.8 164.3Z" fill="#f2c14e" opacity="0.66"/>
<path d="M663.6 165.5L668.9 166.3L668.1 171.7L662.7 170.8Z" fill="#50777a" opacity="0.66"/>
<path d="M662.6 172L667.9 172.9L667 178.2L661.7 177.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M661.5 178.5L666.9 179.4L666 184.7L660.7 183.9Z" fill="#50777a" opacity="0.66"/>
<path d="M660.5 185.1L665.8 185.9L665 191.2L659.6 190.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M658.4 198.1L663.8 198.9L662.9 204.3L657.6 203.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M670.1 166.5L675.4 167.4L674.6 172.7L669.3 171.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M669.1 173.1L674.4 173.9L673.6 179.2L668.2 178.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M668 179.6L673.4 180.4L672.5 185.7L667.2 184.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M667 186.1L672.3 186.9L671.5 192.3L666.2 191.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M666 192.6L671.3 193.5L670.5 198.8L665.1 197.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M636.6 132.9L639.6 152.2L632.2 166.7L634.8 195.4" fill="none" stroke="#6b578a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M625.7 488.3C626.2 493.3 622.9 499.2 620.2 504.1C617.5 508.9 614.1 513.5 609.5 517.4C605 521.2 599.4 524.4 592.8 527.3C586.3 530.2 576.5 535.6 570.3 535C564.1 534.4 559.5 527.5 555.4 523.6C551.3 519.6 546.9 515.8 545.9 511.2C544.8 506.6 547.2 501.1 549.1 495.8C550.9 490.7 552.2 484.4 556.8 480.1C561.4 475.8 569.5 471.7 576.3 469.8C583.2 468 591.3 468.1 598 468.9C604.8 469.8 612.4 471.2 617 474.5C621.7 477.7 625.2 483.4 625.7 488.3Z" fill="#5c467f" opacity="0.2"/>
<path d="M548.5 494L553.7 492.5L555.2 497.7L550 499.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M550.4 500.4L555.5 498.9L557 504.1L551.8 505.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M552.2 506.7L557.4 505.2L558.9 510.4L553.7 511.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M554 513.1L559.2 511.6L560.7 516.8L555.5 518.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M555.8 519.4L561 517.9L562.5 523.1L557.3 524.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M553.1 485.9L558.3 484.4L559.7 489.6L554.6 491Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M554.9 492.2L560.1 490.7L561.6 495.9L556.4 497.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M556.7 498.5L561.9 497.1L563.4 502.2L558.2 503.7Z" fill="#50777a" opacity="0.66"/>
<path d="M558.5 504.9L563.7 503.4L565.2 508.6L560 510.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M560.3 511.2L565.5 509.7L567 514.9L561.8 516.4Z" fill="#50777a" opacity="0.66"/>
<path d="M562.2 517.6L567.4 516.1L568.8 521.3L563.6 522.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M564 523.9L569.2 522.4L570.7 527.6L565.5 529.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M559.4 484L564.6 482.5L566.1 487.7L560.9 489.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M561.2 490.4L566.4 488.9L567.9 494.1L562.7 495.6Z" fill="#50777a" opacity="0.66"/>
<path d="M563 496.7L568.2 495.2L569.7 500.4L564.5 501.9Z" fill="#77a6a2" opacity="0.66"/>
<path d="M564.9 503.1L570.1 501.6L571.5 506.8L566.4 508.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M566.7 509.4L571.9 507.9L573.4 513.1L568.2 514.6Z" fill="#77a6a2" opacity="0.66"/>
<path d="M568.5 515.8L573.7 514.3L575.2 519.5L570 520.9Z" fill="#50777a" opacity="0.66"/>
<path d="M570.3 522.1L575.5 520.6L577 525.8L571.8 527.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M567.6 488.6L572.8 487.1L574.3 492.3L569.1 493.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M569.4 494.9L574.6 493.4L576.1 498.6L570.9 500.1Z" fill="#77a6a2" opacity="0.66"/>
<path d="M571.2 501.2L576.4 499.8L577.9 505L572.7 506.4Z" fill="#77a6a2" opacity="0.66"/>
<path d="M574.8 513.9L580 512.4L581.5 517.6L576.3 519.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M576.7 520.3L581.9 518.8L583.3 524L578.2 525.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M572.1 480.4L577.3 478.9L578.8 484.1L573.6 485.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M575.7 493.1L580.9 491.6L582.4 496.8L577.2 498.3Z" fill="#f2c14e" opacity="0.66"/>
<path d="M577.6 499.4L582.7 497.9L584.2 503.1L579 504.6Z" fill="#f2c14e" opacity="0.66"/>
<path d="M579.4 505.8L584.6 504.3L586.1 509.5L580.9 511Z" fill="#f2c14e" opacity="0.66"/>
<path d="M581.2 512.1L586.4 510.6L587.9 515.8L582.7 517.3Z" fill="#50777a" opacity="0.66"/>
<path d="M583 518.5L588.2 517L589.7 522.2L584.5 523.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M580.3 484.9L585.5 483.4L586.9 488.6L581.7 490.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M582.1 491.3L587.3 489.8L588.8 495L583.6 496.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M583.9 497.6L589.1 496.1L590.6 501.3L585.4 502.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M585.7 504L590.9 502.5L592.4 507.7L587.2 509.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M587.5 510.3L592.7 508.8L594.2 514L589 515.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M590.1 477.7L595.3 476.3L596.7 481.4L591.5 482.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M591.9 484.1L597.1 482.6L598.6 487.8L593.4 489.3Z" fill="#50777a" opacity="0.66"/>
<path d="M593.7 490.4L598.9 488.9L600.4 494.1L595.2 495.6Z" fill="#77a6a2" opacity="0.66"/>
<path d="M595.5 496.8L600.7 495.3L602.2 500.5L597 502Z" fill="#77a6a2" opacity="0.66"/>
<path d="M597.3 503.1L602.5 501.6L604 506.8L598.8 508.3Z" fill="#77a6a2" opacity="0.66"/>
<path d="M599.2 509.5L604.3 508L605.8 513.2L600.6 514.7Z" fill="#50777a" opacity="0.66"/>
<path d="M601 515.8L606.2 514.3L607.7 519.5L602.5 521Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M596.4 475.9L601.6 474.4L603.1 479.6L597.9 481.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M598.2 482.3L603.4 480.8L604.9 486L599.7 487.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M600 488.6L605.2 487.1L606.7 492.3L601.5 493.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M601.9 495L607.1 493.5L608.5 498.7L603.4 500.1Z" fill="#77a6a2" opacity="0.66"/>
<path d="M603.7 501.3L608.9 499.8L610.4 505L605.2 506.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M605.5 507.6L610.7 506.2L612.2 511.3L607 512.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M607.3 514L612.5 512.5L614 517.7L608.8 519.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M602.7 474.1L607.9 472.6L609.4 477.8L604.2 479.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M604.6 480.4L609.8 479L611.2 484.2L606.1 485.6Z" fill="#50777a" opacity="0.66"/>
<path d="M606.4 486.8L611.6 485.3L613.1 490.5L607.9 492Z" fill="#f2c14e" opacity="0.66"/>
<path d="M608.2 493.1L613.4 491.6L614.9 496.8L609.7 498.3Z" fill="#50777a" opacity="0.66"/>
<path d="M610 499.5L615.2 498L616.7 503.2L611.5 504.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M611.8 505.8L617 504.3L618.5 509.5L613.3 511Z" fill="#50777a" opacity="0.66"/>
<path d="M609.1 472.3L614.3 470.8L615.8 476L610.6 477.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M612.7 485L617.9 483.5L619.4 488.7L614.2 490.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M614.6 491.3L619.7 489.8L621.2 495L616 496.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M616.4 497.7L621.6 496.2L623.1 501.4L617.9 502.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M618.2 504L623.4 502.5L624.9 507.7L619.7 509.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M620 510.4L625.2 508.9L626.7 514.1L621.5 515.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M584.1 472.2L593.7 483.8L592 496.2L604.5 514.2" fill="none" stroke="#6b578a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M27 439.2C25.9 443.1 17.6 445.1 13.3 448C9.1 450.9 6.4 455.9 1.5 456.9C-3.3 457.7 -9.7 454.4 -15.8 453.3C-21.9 452.1 -30.2 452.8 -34.8 449.9C-39.4 447 -41.5 440.4 -43.2 435.6C-44.9 430.9 -46.2 425.4 -44.6 421.4C-43.1 417.3 -38.3 414.1 -34.3 411.3C-30.3 408.5 -26.1 406 -20.9 404.6C-15.7 403.3 -8.6 401.8 -3.3 403.2C2 404.6 7.3 409.5 11.1 413.1C14.9 416.7 16.9 420.6 19.5 425C22.1 429.3 27.9 435.3 27 439.2Z" fill="#5c467f" opacity="0.2"/>
<path d="M-31.9 404.5L-26.7 405.9L-28 411.1L-33.2 409.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-33.5 411L-28.2 412.3L-29.6 417.5L-34.8 416.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-35.1 417.4L-29.8 418.7L-31.2 423.9L-36.4 422.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-36.7 423.8L-31.4 425.1L-32.7 430.3L-38 429Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-38.3 430.2L-33 431.5L-34.3 436.7L-39.6 435.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-25.5 406.1L-20.2 407.5L-21.6 412.7L-26.8 411.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-27.1 412.5L-21.8 413.9L-23.2 419.1L-28.4 417.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-28.7 419L-23.4 420.3L-24.7 425.5L-30 424.2Z" fill="#50777a" opacity="0.66"/>
<path d="M-30.3 425.4L-25 426.7L-26.3 431.9L-31.6 430.6Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-33.5 438.2L-28.2 439.5L-29.5 444.7L-34.8 443.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-19.1 407.7L-13.8 409L-15.2 414.3L-20.4 413Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-20.7 414.1L-15.4 415.5L-16.7 420.7L-22 419.4Z" fill="#50777a" opacity="0.66"/>
<path d="M-22.3 420.5L-17 421.9L-18.3 427.1L-23.6 425.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M-23.9 427L-18.6 428.3L-19.9 433.5L-25.2 432.2Z" fill="#77a6a2" opacity="0.66"/>
<path d="M-25.5 433.4L-20.2 434.7L-21.5 439.9L-26.8 438.6Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-27.1 439.8L-21.8 441.1L-23.1 446.3L-28.4 445Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-12.7 409.3L-7.4 410.6L-8.7 415.9L-14 414.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-14.3 415.7L-9 417L-10.3 422.3L-15.6 421Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-15.9 422.1L-10.6 423.5L-11.9 428.7L-17.2 427.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-17.5 428.5L-12.2 429.9L-13.5 435.1L-18.8 433.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-19.1 435L-13.8 436.3L-15.1 441.5L-20.4 440.2Z" fill="#50777a" opacity="0.66"/>
<path d="M-20.7 441.4L-15.4 442.7L-16.7 447.9L-22 446.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-6.3 410.9L-1 412.2L-2.3 417.5L-7.6 416.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M-9.5 423.7L-4.2 425L-5.5 430.3L-10.8 429Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-11.1 430.1L-5.8 431.5L-7.1 436.7L-12.4 435.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-12.7 436.6L-7.4 437.9L-8.7 443.1L-14 441.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M-14.3 443L-9 444.3L-10.3 449.5L-15.6 448.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M4.2 416L9.4 417.3L8.1 422.6L2.9 421.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M2.6 422.4L7.8 423.7L6.5 429L1.3 427.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M1 428.8L6.2 430.1L4.9 435.4L-0.3 434.1Z" fill="#77a6a2" opacity="0.66"/>
<path d="M-0.6 435.2L4.7 436.5L3.3 441.8L-1.9 440.5Z" fill="#77a6a2" opacity="0.66"/>
<path d="M-2.2 441.6L3.1 442.9L1.8 448.2L-3.5 446.9Z" fill="#50777a" opacity="0.66"/>
<path d="M-3.8 448L1.5 449.3L0.2 454.6L-5.1 453.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M10.6 417.6L15.8 418.9L14.5 424.2L9.3 422.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M9 424L14.3 425.3L12.9 430.6L7.7 429.3Z" fill="#50777a" opacity="0.66"/>
<path d="M7.4 430.4L12.7 431.7L11.3 437L6.1 435.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M5.8 436.8L11.1 438.1L9.8 443.4L4.5 442.1Z" fill="#50777a" opacity="0.66"/>
<path d="M4.2 443.2L9.5 444.5L8.2 449.8L2.9 448.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M2.6 449.6L7.9 450.9L6.6 456.2L1.3 454.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M15.4 425.6L20.7 426.9L19.3 432.2L14.1 430.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M13.8 432L19.1 433.3L17.8 438.6L12.5 437.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M12.2 438.4L17.5 439.7L16.2 445L10.9 443.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M10.6 444.8L15.9 446.1L14.6 451.4L9.3 450.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M1.2 408.1L4.2 421.2L-3.1 429.7L-0.7 448.8" fill="none" stroke="#6b578a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M503.6 379.8C504.9 383.6 501.1 390.1 499 394.5C496.9 399 494.5 403.2 491 406.3C487.4 409.5 482.4 411.7 477.8 413.4C473.2 415.1 468.1 416.5 463.2 416.5C458.3 416.6 451.6 416.1 448.3 413.7C445.1 411.2 445.6 405.8 443.5 401.6C441.4 397.5 435 393.2 435.5 389C436 384.7 442.3 379.7 446.6 375.9C450.8 372.2 455.5 368.4 460.7 366.4C465.9 364.3 473 362.7 477.9 363.5C483 364.3 486.5 368.4 490.8 371.2C495.1 373.9 502.2 375.9 503.6 379.8Z" fill="#5c467f" opacity="0.2"/>
<path d="M440.8 383.1L445.9 381.2L447.7 386.3L442.6 388.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M443 389.3L448.1 387.4L450 392.5L444.9 394.3Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M445.3 395.5L450.4 393.6L452.2 398.7L447.1 400.5Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M447.6 401.7L452.6 399.8L454.5 404.9L449.4 406.7Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M449.8 407.9L454.9 406L456.7 411.1L451.7 412.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M447 380.8L452.1 379L453.9 384L448.8 385.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M449.2 387L454.3 385.2L456.2 390.2L451.1 392.1Z" fill="#f2c14e" opacity="0.66"/>
<path d="M451.5 393.2L456.6 391.4L458.4 396.4L453.3 398.3Z" fill="#50777a" opacity="0.66"/>
<path d="M453.8 399.4L458.8 397.6L460.7 402.6L455.6 404.5Z" fill="#f2c14e" opacity="0.66"/>
<path d="M456 405.6L461.1 403.8L462.9 408.8L457.9 410.7Z" fill="#50777a" opacity="0.66"/>
<path d="M458.3 411.8L463.3 410L465.2 415L460.1 416.9Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M453.2 378.5L458.3 376.7L460.1 381.8L455 383.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M457.7 390.9L462.8 389.1L464.6 394.2L459.5 396Z" fill="#77a6a2" opacity="0.66"/>
<path d="M460 397.1L465 395.3L466.9 400.4L461.8 402.2Z" fill="#77a6a2" opacity="0.66"/>
<path d="M462.2 403.3L467.3 401.5L469.1 406.6L464.1 408.4Z" fill="#f2c14e" opacity="0.66"/>
<path d="M464.5 409.6L469.5 407.7L471.4 412.8L466.3 414.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M459.4 376.3L464.5 374.4L466.3 379.5L461.2 381.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M463.9 388.7L469 386.8L470.8 391.9L465.7 393.8Z" fill="#f2c14e" opacity="0.66"/>
<path d="M466.2 394.9L471.2 393L473.1 398.1L468 400Z" fill="#f2c14e" opacity="0.66"/>
<path d="M468.4 401.1L473.5 399.2L475.3 404.3L470.3 406.2Z" fill="#50777a" opacity="0.66"/>
<path d="M470.7 407.3L475.7 405.4L477.6 410.5L472.5 412.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M465.6 374L470.7 372.2L472.5 377.3L467.4 379.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M467.8 380.2L472.9 378.4L474.8 383.5L469.7 385.3Z" fill="#50777a" opacity="0.66"/>
<path d="M472.4 392.6L477.4 390.8L479.3 395.9L474.2 397.7Z" fill="#f2c14e" opacity="0.66"/>
<path d="M474.6 398.8L479.7 397L481.5 402.1L476.5 403.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M476.9 405L481.9 403.2L483.8 408.3L478.7 410.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M476.2 372.3L481.3 370.4L483.2 375.5L478.1 377.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M478.5 378.5L483.6 376.6L485.4 381.7L480.3 383.6Z" fill="#f2c14e" opacity="0.66"/>
<path d="M480.7 384.7L485.8 382.8L487.7 387.9L482.6 389.8Z" fill="#77a6a2" opacity="0.66"/>
<path d="M483 390.9L488.1 389L489.9 394.1L484.8 396Z" fill="#77a6a2" opacity="0.66"/>
<path d="M485.3 397.1L490.3 395.2L492.2 400.3L487.1 402.2Z" fill="#50777a" opacity="0.66"/>
<path d="M487.5 403.3L492.6 401.4L494.4 406.5L489.4 408.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M482.4 370L487.5 368.2L489.4 373.2L484.3 375.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M484.7 376.2L489.8 374.4L491.6 379.5L486.5 381.3Z" fill="#50777a" opacity="0.66"/>
<path d="M489.2 388.6L494.3 386.8L496.1 391.9L491.1 393.7Z" fill="#50777a" opacity="0.66"/>
<path d="M491.5 394.8L496.5 393L498.4 398.1L493.3 399.9Z" fill="#f2c14e" opacity="0.66"/>
<path d="M493.7 401L498.8 399.2L500.6 404.3L495.6 406.1Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M490.9 374L496 372.1L497.8 377.2L492.7 379Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M493.1 380.2L498.2 378.3L500.1 383.4L495 385.2Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M495.4 386.4L500.5 384.5L502.3 389.6L497.3 391.4Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M497.7 392.6L502.7 390.7L504.6 395.8L499.5 397.6Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M499.9 398.8L505 396.9L506.8 402L501.8 403.8Z" fill="#f6e8cd" opacity="0.66"/>
<path d="M466.8 368.7L476.4 377.3L474.9 388L487.3 401.6" fill="none" stroke="#6b578a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M946.1 340C953.1 361.7 957.3 397.1 935.7 413.9C914.1 430.7 856.1 435.2 816.7 441C777.2 446.8 739 452.6 699.1 448.6C659.2 444.5 596.7 434.9 577.4 416.8C558 398.7 576.4 362.9 582.8 340C589.1 317.1 595.9 296.9 615.5 279.2C635.1 261.5 667.6 239.4 700.4 233.9C733.3 228.4 780.4 237.9 812.6 246.2C844.9 254.5 871.5 268.1 893.8 283.7C916 299.4 939.1 318.3 946.1 340Z" fill="#ffcf8a" opacity="0.14"/>
<path d="M910.2 320C909.2 333.6 902.9 348.3 890.5 359.5C878.2 370.6 856.6 383.5 836.2 386.8C815.7 390.1 788.1 384.1 768 379.1C747.8 374.1 728.4 366.8 715.3 356.9C702.1 347.1 688 331.9 689 320C690 308.1 709.1 297.3 721.3 285.7C733.5 274.1 743.5 254.9 762.2 250.3C780.9 245.7 811.2 253.5 833.5 258.2C855.8 262.8 883.2 267.8 896 278.1C908.8 288.4 911.1 306.4 910.2 320Z" fill="#ffcf8a" opacity="0.2"/>
<path d="M831.7 400C828.5 415.4 772.7 426.8 750.4 442.5C728.1 458.2 726.3 485 697.9 494.3C669.4 503.6 611.9 505.3 579.7 498.2C547.6 491.1 527.1 468.3 505.1 451.9C483 435.5 447.6 417.3 447.6 400C447.5 382.7 481 361.8 504.5 347.9C528.1 334 555.8 324.9 588.8 316.6C621.8 308.2 672.6 292.2 702.7 297.8C732.8 303.4 747.9 333.2 769.4 350.2C790.9 367.3 834.9 384.6 831.7 400Z" fill="#ffcf8a" opacity="0.1"/>
<path d="M12.8 180q-2.9 -7.2 -8.6 -10.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M15.2 180q-1.9 -7.2 -5.8 -15.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M17.6 180q-1 -7.2 -2.9 -13.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 180q0 -7.2 0 -14.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M22.4 180q1 -7.2 2.9 -11.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M24.8 180q1.9 -7.2 5.8 -13" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M27.2 180q2.9 -7.2 8.6 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="14.6" cy="166.5" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="26.6" cy="169.8" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="9.9" cy="163.8" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="29.4" cy="167.5" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M28.8 190q-2.9 -7.2 -8.6 -13.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31.2 190q-1.9 -7.2 -5.8 -11.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M33.6 190q-1 -7.2 -2.9 -11.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M36 190q0 -7.2 0 -15.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M38.4 190q1 -7.2 2.9 -16.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40.8 190q1.9 -7.2 5.8 -12.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M43.2 190q2.9 -7.2 8.6 -10.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="35" cy="173.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="40.2" cy="181.3" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="26.5" cy="179.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="27.1" cy="178.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M-21.2 196q-2.9 -7.2 -8.6 -13.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-18.8 196q-1.9 -7.2 -5.8 -10.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-16.4 196q-1 -7.2 -2.9 -15.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-14 196q0 -7.2 0 -15.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-11.6 196q1 -7.2 2.9 -10.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-9.2 196q1.9 -7.2 5.8 -14.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-6.8 196q2.9 -7.2 8.6 -14" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-11.2" cy="184.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-4.6" cy="184.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-13.5" cy="179.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-14.9" cy="180.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M494.6 262q-2.2 -5.4 -6.5 -6.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496.4 262q-1.4 -5.4 -4.3 -9.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M498.2 262q-0.7 -5.4 -2.2 -10.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500 262q0 -5.4 0 -13.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M501.8 262q0.7 -5.4 2.2 -8.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M503.6 262q1.4 -5.4 4.3 -8.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M505.4 262q2.2 -5.4 6.5 -10.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="498.1" cy="255.2" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="502.1" cy="249.7" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="494.8" cy="251" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="500.4" cy="254.9" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M506.6 270q-2.2 -5.4 -6.5 -8.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508.4 270q-1.4 -5.4 -4.3 -10.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M510.2 270q-0.7 -5.4 -2.2 -9.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M512 270q0 -5.4 0 -12.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M513.8 270q0.7 -5.4 2.2 -12.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M515.6 270q1.4 -5.4 4.3 -11.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M517.4 270q2.2 -5.4 6.5 -7.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="513" cy="258.4" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="508.7" cy="258.1" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="510.6" cy="261.1" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="508.1" cy="258.7" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M300.6 330q-2.2 -5.4 -6.5 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302.4 330q-1.4 -5.4 -4.3 -9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M304.2 330q-0.7 -5.4 -2.2 -10.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M306 330q0 -5.4 0 -12.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M307.8 330q0.7 -5.4 2.2 -11.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M309.6 330q1.4 -5.4 4.3 -10.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M311.4 330q2.2 -5.4 6.5 -7.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="309.9" cy="321.4" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="305.1" cy="318" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="310.3" cy="319" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="311.4" cy="323.2" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M694.6 236q-2.2 -5.4 -6.5 -8.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M696.4 236q-1.4 -5.4 -4.3 -9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M698.2 236q-0.7 -5.4 -2.2 -11.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M700 236q0 -5.4 0 -10.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M701.8 236q0.7 -5.4 2.2 -10.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M703.6 236q1.4 -5.4 4.3 -7.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M705.4 236q2.2 -5.4 6.5 -9.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="696.5" cy="226.9" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="697.4" cy="223.6" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="707.4" cy="227.6" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="705.2" cy="223.8" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M708.6 228q-2.2 -5.4 -6.5 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M710.4 228q-1.4 -5.4 -4.3 -11.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M712.2 228q-0.7 -5.4 -2.2 -10.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M714 228q0 -5.4 0 -12.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M715.8 228q0.7 -5.4 2.2 -8.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M717.6 228q1.4 -5.4 4.3 -7.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M719.4 228q2.2 -5.4 6.5 -9.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="717.9" cy="218.1" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="716" cy="218.8" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="714.3" cy="216.9" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="715.2" cy="217" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M464.6 596q-2.2 -5.4 -6.5 -7.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M466.4 596q-1.4 -5.4 -4.3 -10.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M468.2 596q-0.7 -5.4 -2.2 -12.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 596q0 -5.4 0 -9.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M471.8 596q0.7 -5.4 2.2 -10.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M473.6 596q1.4 -5.4 4.3 -10.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M475.4 596q2.2 -5.4 6.5 -8.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="462.6" cy="586" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="467.9" cy="584.2" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="476.8" cy="587.5" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="464.8" cy="587.3" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M482.6 590q-2.2 -5.4 -6.5 -10.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484.4 590q-1.4 -5.4 -4.3 -9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486.2 590q-0.7 -5.4 -2.2 -9.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M488 590q0 -5.4 0 -12.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M489.8 590q0.7 -5.4 2.2 -9.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M491.6 590q1.4 -5.4 4.3 -7.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M493.4 590q2.2 -5.4 6.5 -6.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="486.4" cy="578.5" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="481.2" cy="577.5" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="490.2" cy="582.6" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="482.6" cy="581.9" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M244.6 602q-2.2 -5.4 -6.5 -6.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M246.4 602q-1.4 -5.4 -4.3 -10.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M248.2 602q-0.7 -5.4 -2.2 -10.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M250 602q0 -5.4 0 -13" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M251.8 602q0.7 -5.4 2.2 -10.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M253.6 602q1.4 -5.4 4.3 -10.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M255.4 602q2.2 -5.4 6.5 -8.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="249.4" cy="595.4" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="252.2" cy="589.7" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="247.4" cy="592.9" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="251" cy="594.1" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M32.8 388q-2.9 -7.2 -8.6 -14.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M35.2 388q-1.9 -7.2 -5.8 -9.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M37.6 388q-1 -7.2 -2.9 -10.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 388q0 -7.2 0 -12.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42.4 388q1 -7.2 2.9 -11.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44.8 388q1.9 -7.2 5.8 -12" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M47.2 388q2.9 -7.2 8.6 -10.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="31.3" cy="377.8" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="39.3" cy="373.9" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="49.3" cy="374.1" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="45" cy="376.5" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M742.6 552q-2.2 -5.4 -6.5 -7.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M744.4 552q-1.4 -5.4 -4.3 -8.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M746.2 552q-0.7 -5.4 -2.2 -9.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M748 552q0 -5.4 0 -11.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M749.8 552q0.7 -5.4 2.2 -9.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M751.6 552q1.4 -5.4 4.3 -8.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M753.4 552q2.2 -5.4 6.5 -10.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="740.7" cy="543.9" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="747.6" cy="542.9" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="752.9" cy="539.7" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="742.4" cy="544.2" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M372.8 36q-2.9 -7.2 -8.6 -8.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M375.2 36q-1.9 -7.2 -5.8 -11" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M377.6 36q-1 -7.2 -2.9 -15.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M380 36q0 -7.2 0 -14.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382.4 36q1 -7.2 2.9 -16" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384.8 36q1.9 -7.2 5.8 -11.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M387.2 36q2.9 -7.2 8.6 -12.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="375.3" cy="27.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="381" cy="21" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="388.6" cy="21.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="381.1" cy="25.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M634.6 56q-2.2 -5.4 -6.5 -6.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M636.4 56q-1.4 -5.4 -4.3 -9.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M638.2 56q-0.7 -5.4 -2.2 -9.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M640 56q0 -5.4 0 -9.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M641.8 56q0.7 -5.4 2.2 -9.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M643.6 56q1.4 -5.4 4.3 -9.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M645.4 56q2.2 -5.4 6.5 -10.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="635.7" cy="48.4" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="638.5" cy="45.1" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="646.8" cy="44.9" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="633.8" cy="45" r="1.7" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M-27.2 580q-2.9 -7.2 -8.6 -12.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-24.8 580q-1.9 -7.2 -5.8 -11.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-22.4 580q-1 -7.2 -2.9 -11.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-20 580q0 -7.2 0 -14.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-17.6 580q1 -7.2 2.9 -12.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-15.2 580q1.9 -7.2 5.8 -9.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-12.8 580q2.9 -7.2 8.6 -9.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-14.9" cy="571.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-22.6" cy="568.2" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-15.3" cy="563.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-12.9" cy="566.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M992.8 610q-2.9 -7.2 -8.6 -10.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M995.2 610q-1.9 -7.2 -5.8 -12" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M997.6 610q-1 -7.2 -2.9 -13.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1000 610q0 -7.2 0 -12.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1002.4 610q1 -7.2 2.9 -12.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1004.8 610q1.9 -7.2 5.8 -14.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1007.2 610q2.9 -7.2 8.6 -9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1009.5" cy="594.3" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="998.5" cy="596.7" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="993.6" cy="596" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1000.6" cy="600.9" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M1032.8 500q-2.9 -7.2 -8.6 -10.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1035.2 500q-1.9 -7.2 -5.8 -14.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1037.6 500q-1 -7.2 -2.9 -14.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1040 500q0 -7.2 0 -16" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1042.4 500q1 -7.2 2.9 -14.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1044.8 500q1.9 -7.2 5.8 -11.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1047.2 500q2.9 -7.2 8.6 -13.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1034.2" cy="489.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1043.1" cy="483.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1039.6" cy="491.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1033.8" cy="489.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M1012.8 508q-2.9 -7.2 -8.6 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1015.2 508q-1.9 -7.2 -5.8 -9.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1017.6 508q-1 -7.2 -2.9 -12.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1020 508q0 -7.2 0 -12.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1022.4 508q1 -7.2 2.9 -11.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1024.8 508q1.9 -7.2 5.8 -9.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1027.2 508q2.9 -7.2 8.6 -14.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1014.9" cy="498.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1028.7" cy="494.1" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1014.6" cy="495.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1017.5" cy="499.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M674.6 590q-2.2 -5.4 -6.5 -7.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M676.4 590q-1.4 -5.4 -4.3 -10.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M678.2 590q-0.7 -5.4 -2.2 -12.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M680 590q0 -5.4 0 -12.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M681.8 590q0.7 -5.4 2.2 -9.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M683.6 590q1.4 -5.4 4.3 -10.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M685.4 590q2.2 -5.4 6.5 -8.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="679.4" cy="580.9" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="687.4" cy="578.7" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="684.3" cy="578.2" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="685.9" cy="582" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M122.8 620q-2.9 -7.2 -8.6 -11.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M125.2 620q-1.9 -7.2 -5.8 -11.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M127.6 620q-1 -7.2 -2.9 -13.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M130 620q0 -7.2 0 -13.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M132.4 620q1 -7.2 2.9 -11.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M134.8 620q1.9 -7.2 5.8 -14.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M137.2 620q2.9 -7.2 8.6 -10.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="140.1" cy="608.7" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="140.8" cy="609.5" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="119.5" cy="608.5" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="137.4" cy="605.7" r="2.3" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M970 330L976 372L986 410L994 450L1010 510L1028 590L1050 680L1090 696L1068 606L1050 526L1034 466L1026 426L1016 388L1010 346Z" fill="#5c467f" opacity="0.34"/>
<path d="M777.1 332L966.3 332L970.9 350L785.4 350Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M786.4 343.2L969.9 343.2L968.9 349L787.4 349Z" fill="#c7ad88"/>
<path d="M781.1 335H962.3" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M787.4 350L968.9 350L973.7 369.6L796.6 369.6Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M797.6 362.2L972.7 362.2L971.7 368.6L798.6 368.6Z" fill="#c7ad88"/>
<path d="M791.4 353H964.9" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M838.1 353l-4 10.8" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M798.6 369.6L971.7 369.6L978.9 390.8L810.9 390.8Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M811.9 382.7L977.9 382.7L976.9 389.8L812.9 389.8Z" fill="#c7ad88"/>
<path d="M802.6 372.6H967.7" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M812.9 390.8L976.9 390.8L984.7 413.6L826.3 413.6Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M827.3 404.9L983.7 404.9L982.7 412.6L828.3 412.6Z" fill="#c7ad88"/>
<path d="M816.9 393.8H972.9" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M928.3 393.8l-4 12.5" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M828.3 413.6L982.7 413.6L989.6 438L842.2 438Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M843.2 428.7L988.6 428.7L987.6 437L844.2 437Z" fill="#c7ad88"/>
<path d="M832.3 416.6H978.7" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M844.2 438L987.6 438L995.7 464L853.7 464Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M854.7 454.1L994.7 454.1L993.7 463L855.7 463Z" fill="#c7ad88"/>
<path d="M848.2 441H983.6" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M961.4 441l-4 14.3" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M855.7 464L993.7 464L1003.1 491.6L861.1 491.6Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M862.1 481.1L1002.1 481.1L1001.1 490.6L863.1 490.6Z" fill="#c7ad88"/>
<path d="M859.7 467H989.7" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 491.6L1001.1 491.6L1010.4 520.8L867.6 520.8Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M868.6 509.7L1009.4 509.7L1008.4 519.8L869.6 519.8Z" fill="#c7ad88"/>
<path d="M867.1 494.6H997.1" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M937.3 494.6l-4 16.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M869.6 520.8L1008.4 520.8L1017.4 551.6L872.2 551.6Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M873.2 539.9L1016.4 539.9L1015.4 550.6L874.2 550.6Z" fill="#c7ad88"/>
<path d="M873.6 523.8H1004.4" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M874.2 551.6L1015.4 551.6L1024.7 584L877.1 584Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M878.1 571.7L1023.7 571.7L1022.7 583L879.1 583Z" fill="#c7ad88"/>
<path d="M878.2 554.6H1011.4" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M919.6 554.6l-4 17.8" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M879.1 584L1022.7 584L1032.8 618L881.7 618Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M882.7 605.1L1031.8 605.1L1030.8 617L883.7 617Z" fill="#c7ad88"/>
<path d="M883.1 587H1018.7" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883.7 618L1030.8 618L1041.5 653.6L886.5 653.6Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M887.5 640.1L1040.5 640.1L1039.5 652.6L888.5 652.6Z" fill="#c7ad88"/>
<path d="M887.7 621H1026.8" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M995.5 621l-4 19.6" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888.5 653.6L1039.5 653.6L1050.6 690.8L891.4 690.8Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M892.4 676.7L1049.6 676.7L1048.6 689.8L893.4 689.8Z" fill="#c7ad88"/>
<path d="M892.5 656.6H1035.5" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 330L796 372L822 410L848 450L864 510L876 590L888 680" fill="none" stroke="#2b1a10" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 330L796 372L822 410L848 450L864 510L876 590L888 680" fill="none" stroke="#f6e8cd" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 330L796 372L822 410L848 450L864 510L876 590L888 680" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M788 376V360H804V376Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="796" cy="354" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="794" cy="352" r="1.8" fill="#fffaf0"/>
<path d="M840 454V438H856V454Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="848" cy="432" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="846" cy="430" r="1.8" fill="#fffaf0"/>
<path d="M868 594V578H884V594Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="876" cy="572" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="874" cy="570" r="1.8" fill="#fffaf0"/>
<path d="M970 330L976 372L986 410L994 450L1010 510L1028 590L1050 680" fill="none" stroke="#2b1a10" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M970 330L976 372L986 410L994 450L1010 510L1028 590L1050 680" fill="none" stroke="#f6e8cd" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M970 330L976 372L986 410L994 450L1010 510L1028 590L1050 680" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M968 376V360H984V376Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="976" cy="354" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="974" cy="352" r="1.8" fill="#fffaf0"/>
<path d="M986 454V438H1002V454Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="994" cy="432" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="992" cy="430" r="1.8" fill="#fffaf0"/>
<path d="M1020 594V578H1036V594Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="1028" cy="572" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="1026" cy="570" r="1.8" fill="#fffaf0"/>
<path d="M748 292H974L984 320H738Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M738 320H984L982 338H742Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M752 296H970L972 303H750Z" fill="#c7ad88" opacity="0.7"/>
<path d="M742 320H980" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 296l-6 22M910 296l6 22" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M792 173.1C754.8 169 730.8 111.6 732 46C748.8 87 768 87 792 93.6Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M792 173.1C765 173.1 750 144.4 740.4 110C760.8 129.6 777.6 126.4 792 124.7Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M792 173.1C774 177.2 763.2 164.9 754.8 147.7C770.4 152.6 781.2 148.5 792 144.4Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M781.2 100.1C762 101.8 746.4 95.2 736.8 67.3" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M766.8 123.1Q760.8 116.5 757.8 100.1" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M754.8 123.1Q748.8 116.5 745.8 100.1" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M924 173.1C956.2 169 977 111.6 976 46C961.4 87 944.8 87 924 93.6Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M924 173.1C947.4 173.1 960.4 144.4 968.7 110C951 129.6 936.5 126.4 924 124.7Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M924 173.1C939.6 177.2 949 164.9 956.2 147.7C942.7 152.6 933.4 148.5 924 144.4Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M933.4 100.1C950 101.8 963.5 95.2 971.8 67.3" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945.8 123.1Q951 116.5 953.6 100.1" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M956.2 123.1Q961.4 116.5 964 100.1" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M798 92Q798 26 858 14Q918 26 918 92Z" fill="#509996" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M806 86Q810 36 854 20Q830 42 828 86Z" fill="#64dcd0"/>
<path d="M876 24Q912 44 914 88H892Q894 46 876 24Z" fill="#50777a"/>
<path d="M858 16Q830 40 826 88" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 16V60" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 16Q886 40 890 88" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M812 50Q818 32 842 22" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="13" rx="11" ry="6" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="858" cy="4" rx="5" ry="9" fill="#fff6a1" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M782 100H934V294H782Z" fill="#50777a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M786 104H800V290H786Z" fill="#509996"/>
<path d="M916 104H930V290H916Z" fill="#35565c"/>
<path d="M794 296L794 168L798 145L802 136L806 129.5L810 124.3L814 120.1L818 116.5L822 113.4L826 110.8L830 108.7L834 106.8L838 105.3L842 104.1L846 103.2L850 102.5L854 102.1L858 102L862 102.1L866 102.5L870 103.2L874 104.1L878 105.3L882 106.8L886 108.7L890 110.8L894 113.4L898 116.5L902 120.1L906 124.3L910 129.5L914 136L918 145L922 168L922 296Z" fill="#4a3452"/>
<path d="M794 168L795 156.6L797.9 145.5L783.8 140.2L779.2 153.7L779 168Z" fill="#ead8b8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M797.9 145.5L802.6 135L809 125.6L797.5 115.7L788.7 126.8L783.8 140.2Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M809 125.6L816.9 117.5L826 110.9L818.5 97.5L806.6 104.9L797.5 115.7Z" fill="#ead8b8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M826 110.9L836.1 106.1L846.9 103.1L844.3 87.9L830.6 90.6L818.5 97.5Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M846.9 103.1L858 102.1L869.1 103.1L871.7 87.9L858 85.6L844.3 87.9Z" fill="#ead8b8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M869.1 103.1L879.9 106.1L890 110.9L897.5 97.5L885.4 90.6L871.7 87.9Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M890 110.9L899.1 117.5L907 125.6L918.5 115.7L909.4 104.9L897.5 97.5Z" fill="#ead8b8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M907 125.6L913.4 135L918.1 145.5L932.2 140.2L927.3 126.8L918.5 115.7Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M918.1 145.5L921 156.6L922 168L937 168L936.8 153.7L932.2 140.2Z" fill="#ead8b8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M848 86H868L865 108H851Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M858 92.5V101.5M858 96.1L861.6 93.4" fill="none" stroke="#c89430" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M761.5 296L762.5 287L797.5 287L798.5 296Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M766.5 287L768.39 132L791.61 132L793.5 287Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M783.375 286L782.7 138L790.53 138L792.15 286Z" fill="#c7ad88"/>
<path d="M773.3 283L773.9 140" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M778.7 283L778.8 140" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M769.47 284L771.09 138" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M767.85 218.6l13.5 2l-3.2399999999999998 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M765.5 136H794.5L795.5 129H764.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M760.5 121Q780 117 799.5 121L797.5 129H762.5Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="764.5" cy="128" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="764.5" cy="128" r="1.6" fill="#a89072"/>
<circle cx="795.5" cy="128" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="795.5" cy="128" r="1.6" fill="#a89072"/>
<path d="M917.5 296L918.5 287L953.5 287L954.5 296Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M922.5 287L924.39 132L947.61 132L949.5 287Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M939.375 286L938.7 138L946.53 138L948.15 286Z" fill="#c7ad88"/>
<path d="M929.3 283L929.9 140" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M934.7 283L934.8 140" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M925.47 284L927.09 138" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M923.85 218.6l13.5 2l-3.2399999999999998 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M921.5 136H950.5L951.5 129H920.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M916.5 121Q936 117 955.5 121L953.5 129H918.5Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="920.5" cy="128" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="920.5" cy="128" r="1.6" fill="#a89072"/>
<circle cx="951.5" cy="128" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="951.5" cy="128" r="1.6" fill="#a89072"/>
<path d="M768 290V140" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M762 112H954L952 126H764Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M766 120H950V124H766Z" fill="#c7ad88"/>
<path d="M756 112L858 46L960 112Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M780 105L858 56L936 105Z" fill="#50777a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M794 103L800 95L805 103Z" fill="#f2c14e"/>
<path d="M805 103L814 91L821.5 103Z" fill="#f2c14e"/>
<path d="M820 103L826 95L831 103Z" fill="#f2c14e"/>
<path d="M884 103L890 95L895 103Z" fill="#f2c14e"/>
<path d="M893 103L902 91L909.5 103Z" fill="#f2c14e"/>
<path d="M910 103L916 95L921 103Z" fill="#f2c14e"/>
<path d="M760 109L858 46L956 109" fill="none" stroke="#fffaf0" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M764 112L858 51" fill="none" stroke="#ffd469" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="858" cy="84" r="15" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="858" cy="84" r="9" fill="#e8813c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M858 76.3Q859.1 82.9 865.7 84Q859.1 85.1 858 91.7Q856.9 85.1 850.3 84Q856.9 82.9 858 76.3Z" fill="#fffaf0"/>
<path d="M858 28Q866 38 858 46Q850 38 858 28Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M758 94Q766 104 758 112Q750 104 758 94Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M958 94Q966 104 958 112Q950 104 958 94Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M786 292H930V300H786Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M988.5 311.7Q1000.2 311.3 1011.5 303.7Q1027.3 298.3 1011 292L987.5 288.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M971.8 300L973.6 289.2L982.6 281.6L995.2 280.2L1004.2 292.8L1003.3 300.9L988 303.6Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M973.6 289.2L982.6 281.6L995.2 280.2L989.8 291.9L977.2 292.8Z" fill="#eee8f6"/>
<path d="M989.8 291.9L995.2 280.2L1004.2 292.8L1003.3 300.9L988 303.6Z" fill="#a895c5" opacity="0.85"/>
<path d="M971.8 300L973.6 289.2L982.6 281.6" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1008.8 355Q1017.5 357.6 1027.2 351.9Q1043.3 350.3 1028.4 342.9L1011.2 337Z" fill="#5c467f" opacity="0.26"/>
<path d="M997.4 346L998.8 337.6L1005.8 331.4L1015.6 331.1L1022.6 340.4L1021.9 346.7L1010 348.8Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M998.8 337.6L1005.8 331.4L1015.6 331.1L1011.4 339.7L1001.6 340.4Z" fill="#eee8f6"/>
<path d="M1011.4 339.7L1015.6 331.1L1022.6 340.4L1021.9 346.7L1010 348.8Z" fill="#a895c5" opacity="0.85"/>
<path d="M997.4 346L998.8 337.6L1005.8 331.4" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M706.2 120.1Q698.6 115.1 687 116.4Q674 113.7 680.8 126.3L693.8 139.9Z" fill="#5c467f" opacity="0.26"/>
<path d="M683.8 130L685.6 119.2L694.6 110.5L707.2 111.2L716.2 122.8L715.3 130.9L700 133.6Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M685.6 119.2L694.6 110.5L707.2 111.2L701.8 121.9L689.2 122.8Z" fill="#eee8f6"/>
<path d="M701.8 121.9L707.2 111.2L716.2 122.8L715.3 130.9L700 133.6Z" fill="#a895c5" opacity="0.85"/>
<path d="M694.6 110.5L707.2 111.2L716.2 122.8L715.3 130.9" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M721 90Q718 84.8 709.4 86.4Q698.5 81.5 704.4 92.5L711 102Z" fill="#5c467f" opacity="0.26"/>
<path d="M705.2 96L706.4 88.8L712.4 81.9L720.8 83.5L726.8 91.2L726.2 96.6L716 98.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M706.4 88.8L712.4 81.9L720.8 83.5L717.2 90.6L708.8 91.2Z" fill="#eee8f6"/>
<path d="M717.2 90.6L720.8 83.5L726.8 91.2L726.2 96.6L716 98.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M712.4 81.9L720.8 83.5L726.8 91.2L726.2 96.6" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M744.4 380.9Q736.1 383.1 730.8 392.7Q719.3 401.5 734.4 401.7L751.6 399.1Z" fill="#5c467f" opacity="0.26"/>
<path d="M734.5 390L736 381L743.5 373.7L754 374.5L761.5 384L760.8 390.8L748 393Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M736 381L743.5 373.7L754 374.5L749.5 383.3L739 384Z" fill="#eee8f6"/>
<path d="M749.5 383.3L754 374.5L761.5 384L760.8 390.8L748 393Z" fill="#a895c5" opacity="0.85"/>
<path d="M743.5 373.7L754 374.5L761.5 384L760.8 390.8" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M745.2 425.7Q737.4 431 733.4 442.3Q725.8 453.1 740.2 452.6L758.8 446.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M734.9 436L736.8 424.6L746.3 416.2L759.6 415.3L769.1 428.4L768.2 437L752 439.8Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M736.8 424.6L746.3 416.2L759.6 415.3L753.9 427.5L740.6 428.4Z" fill="#eee8f6"/>
<path d="M753.9 427.5L759.6 415.3L769.1 428.4L768.2 437L752 439.8Z" fill="#a895c5" opacity="0.85"/>
<path d="M746.3 416.2L759.6 415.3L769.1 428.4L768.2 437" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M746 292L748 270H752L754 292Z" fill="#50777a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M739 262Q750 276 761 262Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="750" cy="255" r="17" fill="#ffd469" opacity="0.16"/>
<circle cx="750" cy="255" r="10" fill="#ffd469" opacity="0.25"/>
<path d="M750 246Q757 256 750 262Q743 256 750 246Z" fill="#fff6a1" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M968 292L970 270H974L976 292Z" fill="#50777a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M961 262Q972 276 983 262Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="972" cy="255" r="17" fill="#ffd469" opacity="0.16"/>
<circle cx="972" cy="255" r="10" fill="#ffd469" opacity="0.25"/>
<path d="M972 246Q979 256 972 262Q965 256 972 246Z" fill="#fff6a1" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1054 439.9Q1073.6 441.2 1094.1 438.9Q1110.6 435.2 1100.1 419L1066 400.1Z" fill="#5c467f" opacity="0.26"/>
<path d="M1031.2 420L1034.4 400.8L1050.4 381.1L1072.8 387.5L1088.8 407.2L1087.2 421.6L1060 426.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1034.4 400.8L1050.4 381.1L1072.8 387.5L1063.2 405.6L1040.8 407.2Z" fill="#eee8f6"/>
<path d="M1063.2 405.6L1072.8 387.5L1088.8 407.2L1087.2 421.6L1060 426.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M1031.2 420L1034.4 400.8L1050.4 381.1" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1039.9 483Q1051.3 487 1065.4 485.4Q1080 485.9 1071.4 472.4L1052.1 457Z" fill="#5c467f" opacity="0.26"/>
<path d="M1026.2 470L1028.4 456.8L1039.4 447.2L1054.8 449.6L1065.8 461.2L1064.7 471.1L1046 474.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1028.4 456.8L1039.4 447.2L1054.8 449.6L1048.2 460.1L1032.8 461.2Z" fill="#eee8f6"/>
<path d="M1048.2 460.1L1054.8 449.6L1065.8 461.2L1064.7 471.1L1046 474.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M1026.2 470L1028.4 456.8L1039.4 447.2" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1086.9 575.8Q1101 580.3 1117.5 580.8Q1132.1 580.9 1126.6 565L1105.1 544.2Z" fill="#5c467f" opacity="0.26"/>
<path d="M1070.8 560L1073.6 543.2L1087.6 528.8L1107.2 532.4L1121.2 548.8L1119.8 561.4L1096 565.6Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1073.6 543.2L1087.6 528.8L1107.2 532.4L1098.8 547.4L1079.2 548.8Z" fill="#eee8f6"/>
<path d="M1098.8 547.4L1107.2 532.4L1121.2 548.8L1119.8 561.4L1096 565.6Z" fill="#a895c5" opacity="0.85"/>
<path d="M1070.8 560L1073.6 543.2L1087.6 528.8" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1143.3 602.6Q1154.2 607.1 1168 605.9Q1182.2 607 1174.6 593.3L1156.7 577.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M1130.2 590L1132.4 576.8L1143.4 564.6L1158.8 568.2L1169.8 581.2L1168.7 591.1L1150 594.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1132.4 576.8L1143.4 564.6L1158.8 568.2L1152.2 580.1L1136.8 581.2Z" fill="#eee8f6"/>
<path d="M1152.2 580.1L1158.8 568.2L1169.8 581.2L1168.7 591.1L1150 594.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M1130.2 590L1132.4 576.8L1143.4 564.6" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1192.8 559.5Q1211.6 561.8 1231.6 560.6Q1247.8 557.7 1238.8 541.1L1207.2 520.5Z" fill="#5c467f" opacity="0.26"/>
<path d="M1171.2 540L1174.4 520.8L1190.4 501.1L1212.8 505.9L1228.8 527.2L1227.2 541.6L1200 546.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1174.4 520.8L1190.4 501.1L1212.8 505.9L1203.2 525.6L1180.8 527.2Z" fill="#eee8f6"/>
<path d="M1203.2 525.6L1212.8 505.9L1228.8 527.2L1227.2 541.6L1200 546.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M1171.2 540L1174.4 520.8L1190.4 501.1" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1029.9 259.7Q1058.1 255.3 1084.8 243Q1099.1 236.2 1082.9 233.3L1026.1 240.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M1028 177.39999999999998C1037.9 190.6 1043.4 217 1041.2 234.6Q1037.9 247.8 1028 247.8Q1017 246.7 1014.8 232.4C1013.7 212.6 1019.2 190.6 1028 177.39999999999998Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1029 186.2C1036.8 199.4 1040.1 221.4 1036.8 239Q1030.2 223.6 1029 186.2Z" fill="#769590"/>
<path d="M1025.8 181.8C1015.9 197.2 1013.7 214.8 1015.9 232.4" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1052.8 279.6Q1075.6 279.3 1097.4 270.2Q1112.7 265.5 1096.6 262.6L1051.2 264.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M1052 215.9C1059.65 226.1 1063.9 246.5 1062.2 260.1Q1059.65 270.3 1052 270.3Q1043.5 269.45 1041.8 258.4C1040.95 243.1 1045.2 226.1 1052 215.9Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1053 222.7C1058.8 232.9 1061.35 249.9 1058.8 263.5Q1053.7 251.6 1053 222.7Z" fill="#769590"/>
<path d="M1050.3 219.3C1042.65 231.2 1040.95 244.8 1042.65 258.4" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1063.5 575.7Q1085.8 590.7 1112.2 599.6Q1125 602.5 1118.7 589.9L1076.5 556.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M1070 480.2C1081.7 495.8 1088.2 527 1085.6 547.8Q1081.7 563.4 1070 563.4Q1057 562.1 1054.4 545.2C1053.1 521.8 1059.6 495.8 1070 480.2Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1071 490.6C1080.4 506.2 1084.3 532.2 1080.4 553Q1072.6 534.8 1071 490.6Z" fill="#769590"/>
<path d="M1067.4 485.4C1055.7 503.6 1053.1 524.4 1055.7 545.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1095.7 596.8Q1110.5 608.6 1130 613Q1142.2 616.9 1134.4 606.1L1104.3 583.2Z" fill="#5c467f" opacity="0.26"/>
<path d="M1100 530.6C1108.1 541.4 1112.6 563 1110.8 577.4Q1108.1 588.2 1100 588.2Q1091 587.3 1089.2 575.6C1088.3 559.4 1092.8 541.4 1100 530.6Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1101 537.8C1107.2 548.6 1109.9 566.6 1107.2 581Q1101.8 568.4 1101 537.8Z" fill="#769590"/>
<path d="M1098.2 534.2C1090.1 546.8 1088.3 561.2 1090.1 575.6" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1027.6 300q-3.4 -8.4 -10.1 -11.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1030.4 300q-2.2 -8.4 -6.7 -15.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1033.2 300q-1.1 -8.4 -3.4 -17.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1036 300q0 -8.4 0 -16" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1038.8 300q1.1 -8.4 3.4 -14.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1041.6 300q2.2 -8.4 6.7 -12" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1044.4 300q3.4 -8.4 10.1 -10.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1032.5" cy="288.4" r="2.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1030" cy="288.3" r="2.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1027" cy="286.8" r="2.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1024.9" cy="284.7" r="2.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M1054.2 610q-3.1 -7.8 -9.4 -12.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1056.8 610q-2.1 -7.8 -6.2 -14" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1059.4 610q-1 -7.8 -3.1 -12.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1062 610q0 -7.8 0 -14.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.6 610q1 -7.8 3.1 -15.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1067.2 610q2.1 -7.8 6.2 -15.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1069.8 610q3.1 -7.8 9.4 -15.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1064.2" cy="592.7" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1055.6" cy="599.3" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1070" cy="600.5" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1056.9" cy="599.9" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M237.5 125.3Q213 139 189.3 146.6Q171.5 162.6 183.8 191.3L226.5 214.7Z" fill="#5c467f" opacity="0.2"/>
<path d="M172 172H258L262 184H168Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M178 158H252L258 172H172Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M182 162H246" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M189 151.6Q170.5 147.5 150.8 152Q134.8 153.5 149.8 160.4L187 168.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M174.5 160L175.5 151L200.5 151L201.5 160Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M179.5 151L180.69 98L195.31 98L196.5 151Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M190.125 150L189.7 104L194.63 104L195.65 150Z" fill="#c7ad88"/>
<path d="M183.8 147L184.2 106" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M187.2 147L187.2 106" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181.37 148L182.39 104" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M180.35 128.5l8.5 2l-2.04 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M178.5 102H197.5L198.5 95H177.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M173.5 87Q188 83 202.5 87L200.5 95H175.5Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="177.5" cy="94" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="177.5" cy="94" r="1.6" fill="#a89072"/>
<circle cx="198.5" cy="94" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="198.5" cy="94" r="1.6" fill="#a89072"/>
<path d="M237.1 153.6Q224.5 150.2 210.8 155.3Q194.8 156.6 209.7 163.7L234.9 170.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M222.5 162L223.5 153L248.5 153L249.5 162Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M227.5 153L228.35 122L232.6 112L235.15 123L239.825 114L243.65 126L244.5 153Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M238.125 152L237.7 128L242.63 128L243.65 152Z" fill="#c7ad88"/>
<path d="M231.8 149L232.2 130" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M235.2 149L235.2 130" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M229.37 150L230.39 128" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M228.35 140.4l8.5 2l-2.04 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M209 176.1Q183.2 172.3 156.6 176.6Q140.4 178.9 155.5 186.5L207 195.9Z" fill="#5c467f" opacity="0.26"/>
<path d="M193 186L194 177L222 177L223 186Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M198 177L199.4 98L216.6 98L218 177Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M210.5 176L210 104L215.8 104L217 176Z" fill="#c7ad88"/>
<path d="M203 173L203.5 106" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M207 173L207.1 106" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M200.2 174L201.4 104" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M199 142.8l10 2l-2.4 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M197 102H219L220 95H196Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M192 87Q208 83 224 87L222 95H194Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="196" cy="94" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="196" cy="94" r="1.6" fill="#a89072"/>
<circle cx="220" cy="94" r="4.6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="220" cy="94" r="1.6" fill="#a89072"/>
<path d="M224 188L256 176L252 200L224 206Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M232 190L250 182L248 194L232 199Z" fill="#50777a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="240" cy="191" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M162 204Q187.76 192 213.52 196.8Q235.6 192 254 204Q208 210 162 204Z" fill="#d8cce8" opacity="0.97"/>
<path d="M171.2 200.64Q189.6 193.2 211.68 197.4" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M171.4 202q-2.6 -6.6 -7.9 -8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M173.6 202q-1.8 -6.6 -5.3 -13.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M175.8 202q-0.9 -6.6 -2.6 -10.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M178 202q0 -6.6 0 -13.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M180.2 202q0.9 -6.6 2.6 -15.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M182.4 202q1.8 -6.6 5.3 -13.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M184.6 202q2.6 -6.6 7.9 -8.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="181" cy="190.6" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="170.3" cy="191" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="179.8" cy="191.3" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="176.3" cy="190.8" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M246 208q-2.4 -6 -7.2 -9.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M248 208q-1.6 -6 -4.8 -12.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M250 208q-0.8 -6 -2.4 -13" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M252 208q0 -6 0 -14.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M254 208q0.8 -6 2.4 -12" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M256 208q1.6 -6 4.8 -10.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M258 208q2.4 -6 7.2 -10.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="245.4" cy="198.2" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="249.6" cy="194.9" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="246.9" cy="198.6" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="246" cy="198.4" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M59.3 102.6Q31.9 97.6 3.5 100.8Q-12.6 102.4 2.2 110.1L56.7 121.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M58 42.7C67.45 55.3 72.7 80.5 70.6 97.3Q67.45 109.9 58 109.9Q47.5 108.85 45.4 95.2C44.35 76.3 49.6 55.3 58 42.7Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M59 51.099999999999994C66.4 63.699999999999996 69.55 84.7 66.4 101.5Q60.1 86.8 59 51.099999999999994Z" fill="#769590"/>
<path d="M60.1 46.89999999999999C69.55 61.599999999999994 71.65 78.4 69.55 95.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M80.9 118.9Q60.2 113.7 38.3 117.7Q22.4 118.5 37.4 124.8L79.1 133.1Z" fill="#5c467f" opacity="0.26"/>
<path d="M80 73.19999999999999C87.2 82.8 91.2 102 89.6 114.8Q87.2 124.4 80 124.4Q72 123.6 70.4 113.2C69.6 98.8 73.6 82.8 80 73.19999999999999Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M81 79.6C86.4 89.19999999999999 88.8 105.2 86.4 118Q81.6 106.8 81 79.6Z" fill="#769590"/>
<path d="M81.6 76.4C88.8 87.6 90.4 100.4 88.8 113.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="95.6" cy="154" rx="26.6" ry="5.2" fill="#6b578a" opacity="0.26"/>
<path d="M97.1 154Q101.6 149.6 100.8 142.2Q95.6 136.2 89.7 130.3L94.9 127.4Q101.6 133.3 104.5 134.8Q106 127.4 110.4 122.9L115.6 125.9Q110.4 131.8 111.2 139.2Q110.4 148.1 115.6 154Q109.7 151.8 106.7 155.5Q103 151.8 97.1 154Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M103 151Q108.2 145.1 105.3 137.7" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M108.3 122.9C108.3 125 105.1 127.1 103.4 129C101.6 130.9 100.3 133.4 97.9 134.2C95.5 135.1 92.1 134.3 89.1 134.1C86.1 133.9 82.1 134.3 79.9 133C77.6 131.8 76.4 128.7 75.7 126.4C74.9 124.2 74.7 121.4 75.6 119.4C76.6 117.3 79.2 115.6 81.4 114.2C83.6 112.8 86.2 111.7 89 111.2C91.8 110.7 95.6 110.4 98 111.3C100.5 112.2 102.2 114.7 103.9 116.6C105.6 118.5 108.4 120.9 108.3 122.9Z" fill="#647d68" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M103.3 120.7C103.3 122.7 103.9 125.3 102.5 126.7C101 128.1 97.5 128.9 94.8 129.3C92 129.7 88.6 129.8 86.2 129C83.7 128.1 80.9 125.9 80.2 124C79.4 122.2 80.9 119.7 81.9 117.8C82.9 115.9 84.2 113.5 86.3 112.7C88.5 111.8 92 112.2 94.6 112.5C97.3 112.9 100.9 113.4 102.4 114.8C103.8 116.1 103.3 118.7 103.3 120.7Z" fill="#8fa67e"/>
<ellipse cx="79.8" cy="121.5" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="89.9" cy="122.7" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="96.3" cy="119.1" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="101.5" cy="119.6" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="81.8" cy="126.9" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="95.6" cy="127.8" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="91.1" cy="122.6" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="100" cy="123.3" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="97.6" cy="117.1" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="86.5" cy="115" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="82.8" cy="119.1" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="98.2" cy="125.5" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="79.8" cy="121.2" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="83.8" cy="126.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<path d="M136.3 120C136.3 122.5 135.7 125.7 133.9 127.6C132.1 129.5 128.5 130.3 125.6 131.3C122.8 132.2 119.6 133.9 116.9 133.5C114.3 133.2 112 130.6 109.7 129C107.5 127.4 104.5 126 103.4 123.8C102.2 121.6 102 118.3 102.9 116C103.8 113.7 106.4 111.7 108.8 110C111.1 108.2 114 105.7 116.8 105.5C119.6 105.3 122.8 107.5 125.6 108.6C128.5 109.8 132.2 110.4 133.9 112.3C135.7 114.2 136.3 117.4 136.3 120Z" fill="#647d68" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M133.7 117.7C133.6 119.8 132.3 122.7 130.4 124C128.6 125.3 125.2 125.4 122.6 125.7C120 126 116.9 126.6 114.8 125.7C112.8 124.9 111.2 122.7 110.1 120.8C109 118.8 107.4 116 108.2 114.2C109.1 112.4 112.7 111.2 115.1 110.1C117.6 109.1 120.5 107.7 123 107.9C125.6 108.1 128.8 109.7 130.6 111.4C132.4 113 133.7 115.6 133.7 117.7Z" fill="#8fa67e"/>
<ellipse cx="119.3" cy="121.4" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="120.9" cy="115.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="118.7" cy="123.6" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="106.9" cy="121.9" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="119.4" cy="122.9" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="123.5" cy="115.2" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="108.8" cy="125.6" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="118.2" cy="126.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="121.7" cy="129.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="117.2" cy="110.4" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="108" cy="119.3" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="116.5" cy="116.8" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="113" cy="114" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="114.9" cy="128.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<path d="M121 111.1C121.1 113.6 122.3 117 120.7 118.9C119.1 120.7 114.4 121.1 111.3 122.2C108.1 123.2 105 125.4 101.8 125.3C98.6 125.2 94.8 123.4 92.3 121.7C89.7 120 87.3 117.4 86.7 115C86.1 112.6 87.6 110 88.4 107.5C89.3 105 89.4 101.4 91.7 100C94 98.6 98.8 99.3 102.2 99.1C105.6 98.8 109.1 97.8 112.1 98.6C115.1 99.3 118.7 101.5 120.2 103.5C121.6 105.6 120.9 108.5 121 111.1Z" fill="#647d68" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M119.5 108.9C119.2 110.9 117.3 112.8 115.5 114.5C113.6 116.2 111.2 118.8 108.6 119.2C106 119.5 102.4 117.6 99.8 116.5C97.2 115.3 94 114.1 92.9 112.3C91.7 110.4 92 107.4 93.2 105.5C94.3 103.7 97.1 102.1 99.7 101.1C102.2 100.1 105.4 99.4 108.3 99.6C111.2 99.8 115.3 100.7 117.2 102.2C119 103.7 119.8 106.8 119.5 108.9Z" fill="#8fa67e"/>
<ellipse cx="110.7" cy="105.8" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="108.7" cy="107.8" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="101" cy="105.7" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="116.9" cy="114" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="107.4" cy="118.3" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="100.7" cy="111.2" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="110.4" cy="103.5" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="105.7" cy="113.6" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="96.8" cy="111.5" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="100.4" cy="106.4" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="91.7" cy="107.8" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="99.5" cy="109.4" rx="2.2" ry="1.1" fill="#bccb9c"/>
<ellipse cx="96.7" cy="110.4" rx="2.2" ry="1.1" fill="#324d2e"/>
<ellipse cx="92.5" cy="109" rx="2.2" ry="1.1" fill="#bccb9c"/>
<path d="M70.6 168C70.6 169.9 70.3 172.4 68.5 173.7C66.6 175 62 176.2 59.5 175.7C56.9 175.3 54.4 172.8 53.2 171C52.1 169.1 51.5 166.5 52.5 164.8C53.6 163.1 56.9 161.2 59.6 160.7C62.3 160.3 66.9 160.9 68.7 162.1C70.6 163.3 70.6 166.1 70.6 168Z" fill="#d8cce8" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M91.6 172C91.9 173.9 91.6 177.2 89.7 178.6C87.9 179.9 83 180.7 80.6 180.1C78.2 179.5 76.2 176.6 75.4 174.8C74.7 173 75 170.8 76 169.4C77 167.9 79.3 166.5 81.3 166.1C83.3 165.7 86.3 166.1 88.1 167.1C89.8 168 91.3 170.1 91.6 172Z" fill="#d8cce8" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M81.5 160C81.4 161.7 78.5 163.5 76.6 164.7C74.6 165.9 71.9 167.5 70 167.2C68.1 166.9 65.7 164.5 64.9 162.8C64.1 161.1 64.3 159 65.1 157.3C66 155.6 67.9 153 69.9 152.6C71.9 152.1 75.3 153.4 77.2 154.7C79.1 155.9 81.6 158.3 81.5 160Z" fill="#d8cce8" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M111.4 168q-2.6 -6.6 -7.9 -8.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M113.6 168q-1.8 -6.6 -5.3 -12.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M115.8 168q-0.9 -6.6 -2.6 -10.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M118 168q0 -6.6 0 -16.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M120.2 168q0.9 -6.6 2.6 -11.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M122.4 168q1.8 -6.6 5.3 -12.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124.6 168q2.6 -6.6 7.9 -7.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="110.4" cy="158.6" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="115.2" cy="159.6" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="116.5" cy="154.3" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="117.8" cy="155.7" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M46 140q-2.4 -6 -7.2 -8.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M48 140q-1.6 -6 -4.8 -11.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M50 140q-0.8 -6 -2.4 -10.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52 140q0 -6 0 -12.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54 140q0.8 -6 2.4 -13.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56 140q1.6 -6 4.8 -12.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M58 140q2.4 -6 7.2 -7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="49" cy="130.4" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="55.4" cy="131.4" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="46.8" cy="127.2" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="55.3" cy="132.3" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M346.6 68.7Q333.5 75 320.4 81.3Q303 89.7 313.8 110.6L333.4 127.3Z" fill="#5c467f" opacity="0.16"/>
<path d="M417.5 70.9Q404.4 76.9 391.3 82.8Q373.8 90.7 383.8 111.8L402.5 129.1Z" fill="#5c467f" opacity="0.16"/>
<path d="M303.3 48.4L326.1 47.9L320.5 109L297.7 109.5Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/>
<path d="M304.3 48.6C305.2 42.5 311 38.3 317.1 39.3C323.2 40.3 327.4 46 326.4 52.1C325.5 58.2 319.7 62.4 313.6 61.4C307.5 60.5 303.3 54.7 304.3 48.6Z" fill="#ead3ae" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/>
<path d="M321.4 51.3A6.1 6.1 9 1 1 316.3 44.3A3.1 3.1 9 1 1 314.7 48.2" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M297.7 103.3C298.6 97.2 304.4 93 310.5 94C316.6 95 320.8 100.7 319.8 106.8C318.9 113 313.1 117.1 307 116.2C300.9 115.2 296.7 109.4 297.7 103.3Z" fill="#ead3ae" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/>
<path d="M314.8 106A6.1 6.1 9 1 1 309.7 99A3.1 3.1 9 1 1 308.1 102.9" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M305.1 63.2L321.5 63.7L318.7 94.3L302.3 93.7Z" fill="#c7ad88"/>
<path d="M333.2 55.2L383.2 65.2Q393.3 92.7 375.2 115.6L325.2 105.6Q323.1 79.5 333.2 55.2Z" fill="#ead3ae" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/>
<path d="M334.7 58.6L380.7 67.9L379 79L332.9 69.7Z" fill="#f6e8cd"/>
<path d="M327.3 92.5L377.3 102.5L375.6 113.6L325.5 103.6Z" fill="#c7ad88"/>
<path d="M332.9 69.7L380 79.2" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M331.6 78.2L378.6 87.8" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M330.2 86.8L377.3 96.3" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M328.9 95.4L375.9 104.9" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M373.2 89.5C375.3 76.1 381.1 65.9 386.1 66.7C391.1 67.5 393.4 79 391.3 92.3C389.2 105.7 383.4 115.9 378.4 115.1C373.4 114.3 371.1 102.8 373.2 89.5Z" fill="#f6e8cd"/>
<path d="M378.2 90.3C379.3 83.3 382 78 384.2 78.3C386.5 78.7 387.4 84.6 386.3 91.5C385.2 98.5 382.5 103.9 380.3 103.5C378 103.1 377.1 97.2 378.2 90.3Z" fill="#c7ad88"/>
<path d="M400.4 74.2L445.2 78.2Q455.5 104.6 437.5 126.5L392.7 122.5Q390.5 97.4 400.4 74.2Z" fill="#ead3ae" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/>
<path d="M401.9 77.5L442.7 80.9L440.9 91.9L400.2 88.6Z" fill="#f6e8cd"/>
<path d="M394.8 109.4L439.6 113.4L437.9 124.5L393.1 120.5Z" fill="#c7ad88"/>
<path d="M400.3 88L442.1 91.5" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M399 96.2L440.7 99.8" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M397.7 104.5L439.4 108" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M396.4 112.7L438.1 116.2" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M435.3 101.4C437.4 88.6 443.1 78.9 448.1 79.6C453.1 80.4 455.5 91.5 453.5 104.3C451.4 117 445.7 126.8 440.7 126C435.7 125.2 433.3 114.2 435.3 101.4Z" fill="#f6e8cd"/>
<path d="M440.4 102.2C441.4 95.5 444.1 90.4 446.3 90.7C448.5 91.1 449.5 96.8 448.4 103.5C447.4 110.1 444.7 115.3 442.5 114.9C440.3 114.6 439.3 108.9 440.4 102.2Z" fill="#c7ad88"/>
<path d="M359 61.4L352.1 72.7L356.9 81.7L350.9 93.2" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M428.6 78.6L430 89.2L423.7 96.4" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M342.3 75.8L340.5 86.9M341.6 80.2L346.6 77.6" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M354.6 81L356.5 90.3L361.2 82M353.9 85.4L360.5 86.4" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M373.2 124.6C373.4 123.1 378.1 122.6 383.6 123.4C389.1 124.3 393.4 126.2 393.1 127.7C392.9 129.2 388.2 129.8 382.7 128.9C377.2 128 373 126.1 373.2 124.6Z" fill="#6b578a" opacity="0.24"/>
<path d="M377.9 124.3Q378.3 116 385.8 115.3Q395.6 117.8 395.1 127Q385.6 128.3 377.9 124.3Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M381 122Q381.9 116.6 389.2 117.7Q385.1 119.9 381 122Z" fill="#f6e8cd"/>
<path d="M432.8 132C432.9 130.8 436.6 130.4 440.8 131.1C445.1 131.7 448.5 133.2 448.3 134.4C448.1 135.6 444.5 136 440.2 135.3C435.9 134.6 432.6 133.1 432.8 132Z" fill="#6b578a" opacity="0.24"/>
<path d="M436.4 131.5Q436.7 125 442.6 124.5Q450.2 126.5 449.8 133.6Q442.5 134.6 436.4 131.5Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M438.9 129.7Q439.6 125.5 445.2 126.4Q442 128.1 438.9 129.7Z" fill="#f6e8cd"/>
<path d="M293.9 39.7C294.1 38.7 297.2 38.4 300.8 39C304.5 39.6 307.4 40.8 307.2 41.8C307 42.8 303.9 43.2 300.3 42.6C296.6 42 293.7 40.7 293.9 39.7Z" fill="#6b578a" opacity="0.24"/>
<path d="M297.1 39.2Q297.3 33.7 302.4 33.2Q308.9 34.9 308.6 41Q302.2 41.9 297.1 39.2Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M299.2 37.7Q299.8 34.1 304.6 34.8Q301.9 36.3 299.2 37.7Z" fill="#f6e8cd"/>
<path d="M325.6 116Q327.4 111.1 324.9 107.6M329.6 116.7Q330.8 109.6 332.2 106.7M333.7 117.3Q333.5 112.1 338 109.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M366.5 118.4Q368.3 113.5 365.8 110M370.6 119Q371.7 112 373.2 109.1M374.6 119.6Q374.4 114.4 378.9 112.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M430.1 134.6Q431.9 129.7 429.3 126.2M434.1 135.3Q435.2 128.2 436.7 125.3M438.1 135.9Q437.9 130.7 442.4 128.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M322 61q5 19 0 38" fill="none" stroke="#f2c14e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352 69q5 19 0 38" fill="none" stroke="#f2c14e" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M295 120Q314.6 110 334.2 114Q351 110 365 120Q330 125 295 120Z" fill="#d8cce8" opacity="0.97"/>
<path d="M302 117.2Q316 111 332.8 114.5" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M402 126Q418.8 117 435.6 120.6Q450 117 462 126Q432 130.5 402 126Z" fill="#d8cce8" opacity="0.97"/>
<path d="M408 123.48Q420 117.9 434.4 121.05" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M295.4 126q-2.6 -6.6 -7.9 -8.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M297.6 126q-1.8 -6.6 -5.3 -11.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M299.8 126q-0.9 -6.6 -2.6 -12.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302 126q0 -6.6 0 -16" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M304.2 126q0.9 -6.6 2.6 -11.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M306.4 126q1.8 -6.6 5.3 -10.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M308.6 126q2.6 -6.6 7.9 -12" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="307.9" cy="110.8" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="303.1" cy="113.9" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="304.1" cy="111.1" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="310.4" cy="114.4" r="2.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M444 122q-2.4 -6 -7.2 -10.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 122q-1.6 -6 -4.8 -10.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M448 122q-0.8 -6 -2.4 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M450 122q0 -6 0 -11.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M452 122q0.8 -6 2.4 -10.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M454 122q1.6 -6 4.8 -11.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M456 122q2.4 -6 7.2 -11.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="451.3" cy="113.4" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="456.8" cy="109.1" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="454.2" cy="109.8" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="456" cy="111.4" r="1.9" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M313 493.3Q299.4 497.6 286.9 507.7Q273.1 516.6 289.9 522.4L319 522.7Z" fill="#5c467f" opacity="0.26"/>
<path d="M296 508L297 499L335 499L336 508Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M301 499L302.5 462L310 452L314.5 463L322.75 454L329.5 466L331 499Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M319.75 498L319 468L327.7 468L329.5 498Z" fill="#c7ad88"/>
<path d="M308.5 495L309.3 470" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M314.5 495L314.7 470" fill="none" stroke="#c7ad88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M304.3 496L306.1 468" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302.5 483.7l15 2l-3.5999999999999996 7" fill="none" stroke="#a89072" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M354.9 484.5Q343.7 488.5 333.7 498.3Q319.9 507.3 336.8 513.1L361.1 514.3Z" fill="#5c467f" opacity="0.2"/>
<path d="M339 488C339 465.2 377 465.2 377 488L373 496C373 515 335 515 335 496Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="358" cy="488" rx="19" ry="17.1" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="358" cy="488" rx="12.5" ry="11.4" fill="none" stroke="#c7ad88" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="358" cy="488" rx="4.2" ry="3.8" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M371 483.1L374.5 481.7" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M371 492.7L374.6 494.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M363.5 499.5L365 502.9" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352.7 499.6L351.3 503" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M345.1 492.9L341.6 494.3" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M345 483.3L341.4 482" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352.5 476.5L351 473.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M363.2 476.4L364.7 473" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M342.8 480.4Q350.4 471.85 358 471.28" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M394.8 497Q384.9 500.2 376.5 509.8Q363.1 518.6 379.6 523L401.2 523.4Z" fill="#5c467f" opacity="0.2"/>
<path d="M381 500C381 479.6 415 479.6 415 500L420 508C420 525 386 525 386 508Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="398" cy="500" rx="17" ry="15.3" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="398" cy="500" rx="11.2" ry="10.2" fill="none" stroke="#c7ad88" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="398" cy="500" rx="3.7" ry="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M409 505.4L412 506.9" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M401.5 510.8L402.5 513.9" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M392 509.9L390.3 512.7" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M385.9 503.2L382.7 504.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M387 494.6L384 493.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M394.4 489.2L393.5 486.1" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M404 490.1L405.6 487.3" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M410.1 496.8L413.3 495.9" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384.4 493.2Q391.2 485.55 398 485.04" fill="none" stroke="#fffaf0" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M420 492Q434 484 448 490L446 500Q434 496 422 502Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M422 500H446L444 508H424Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="421" cy="500" r="6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="421" cy="500" r="2" fill="#a89072"/>
<circle cx="447" cy="500" r="6" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="447" cy="500" r="2" fill="#a89072"/>
<path d="M372 522L392 512L404 524L384 529Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M288 514Q304.8 504 321.6 508Q336 504 348 514Q318 519 288 514Z" fill="#d8cce8" opacity="0.97"/>
<path d="M294 511.2Q306 505 320.4 508.5" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M342 522Q364.4 513 386.8 516.6Q406 513 422 522Q382 526.5 342 522Z" fill="#d8cce8" opacity="0.97"/>
<path d="M350 519.48Q366 513.9 385.2 517.05" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M290 516q-2.4 -6 -7.2 -7.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292 516q-1.6 -6 -4.8 -9.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M294 516q-0.8 -6 -2.4 -10" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M296 516q0 -6 0 -12.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M298 516q0.8 -6 2.4 -11.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M300 516q1.6 -6 4.8 -9.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302 516q2.4 -6 7.2 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="292.9" cy="503.3" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="304.1" cy="506.8" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="292.7" cy="508.5" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="289.1" cy="503.6" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M425.4 522q-2.6 -6.6 -7.9 -9.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M427.6 522q-1.8 -6.6 -5.3 -10.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M429.8 522q-0.9 -6.6 -2.6 -11.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M432 522q0 -6.6 0 -12.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M434.2 522q0.9 -6.6 2.6 -10.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M436.4 522q1.8 -6.6 5.3 -12.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M438.6 522q2.6 -6.6 7.9 -11.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="437" cy="508.3" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="429.7" cy="510" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="433.3" cy="511" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="431.4" cy="511.5" r="2.1" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M86.3 408.2Q55.1 424.3 23.5 437.2Q9.3 453.9 27.2 475L93.7 483.8Z" fill="#5c467f" opacity="0.26"/>
<path d="M130.8 448.2C87.2 463 36.2 421.4 10.2 359.4C46.2 389.3 67.9 379.7 97.6 373.8Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M130.8 448.2C100.4 461.8 71.5 442.4 46.4 415C77.5 423.2 95 411.7 110.6 402.9Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M130.8 448.2C112.2 461.1 94.9 455 78.3 443.1C97.9 439.8 108.4 430.6 118.8 421.3Z" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M88.2 385.3C67.3 396.5 47 398.2 24.5 376.9" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M81.6 414.1Q72 410.9 61.8 397" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M68 420.1Q58.5 416.9 48.3 403.1" fill="none" stroke="#c89430" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M88.6 368.2Q114 361.3 128.8 389.7Q144.3 424.5 135.4 443.8L120.3 439.5Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M105.8 404.4C103.1 398.3 105.8 391.2 111.9 388.5C117.9 385.8 125 388.6 127.7 394.6C130.4 400.7 127.7 407.8 121.6 410.5C115.6 413.2 108.5 410.4 105.8 404.4Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M115.1 395.8L118.4 403.2M116.4 398.8L118.4 395.3" fill="none" stroke="#8a5a1e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.6 372.9L110.2 387.1L120.7 391.2L121.8 406" fill="none" stroke="#a89072" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44 452L58 432L74 440L88 424L108 436L128 428L142 448Q96 466 44 452Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M50 448L60 434L74 442L88 427L106 438Q80 442 50 448Z" fill="#eee8f6"/>
<path d="M44.8 452q-2.9 -7.2 -8.6 -13.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M47.2 452q-1.9 -7.2 -5.8 -10.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M49.6 452q-1 -7.2 -2.9 -16" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52 452q0 -7.2 0 -15.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54.4 452q1 -7.2 2.9 -15.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56.8 452q1.9 -7.2 5.8 -13" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M59.2 452q2.9 -7.2 8.6 -11.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="41.5" cy="440.2" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="59.5" cy="440.2" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="46" cy="439.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="49.5" cy="435.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M86.6 450q-2.2 -5.4 -6.5 -10" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M88.4 450q-1.4 -5.4 -4.3 -9.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90.2 450q-0.7 -5.4 -2.2 -10.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M92 450q0 -5.4 0 -12.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.8 450q0.7 -5.4 2.2 -12" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M95.6 450q1.4 -5.4 4.3 -9.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M97.4 450q2.2 -5.4 6.5 -8.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="91.6" cy="441.7" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="87.1" cy="437.5" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="91.8" cy="440.7" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="100" cy="441.1" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M126.8 450q-2.9 -7.2 -8.6 -12.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M129.2 450q-1.9 -7.2 -5.8 -14.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M131.6 450q-1 -7.2 -2.9 -13.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M134 450q0 -7.2 0 -12.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M136.4 450q1 -7.2 2.9 -14.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M138.8 450q1.9 -7.2 5.8 -13.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M141.2 450q2.9 -7.2 8.6 -14" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="141.6" cy="439.2" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="137.7" cy="441.2" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="128.2" cy="440.7" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="127.9" cy="440.1" r="2.3" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M656.2 553.1Q652.6 582.2 643.6 605.4Q648.8 627.7 677.3 642.3L723.8 626.9Z" fill="#5c467f" opacity="0.3"/>
<path d="M652.5 564.8L645.1 479.6Q644.2 447.3 678.1 442.4Q712.3 441.3 717 473.4L724.5 558.5Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M662.8 562L655.8 482.5Q655.6 457.8 679.1 454.7Q702.9 453.6 706.9 478.1L713.9 557.5Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M649.8 479.2Q650.3 452.5 676.6 447.3" fill="none" stroke="#fffaf0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M669.9 479.4C669.3 473.1 673.9 467.6 680.2 467C686.5 466.5 692 471.1 692.6 477.4C693.1 483.7 688.5 489.2 682.2 489.8C675.9 490.3 670.4 485.7 669.9 479.4Z" fill="#50777a" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M672.7 479.1C672.3 474.4 675.8 470.3 680.5 469.9C685.2 469.5 689.3 472.9 689.7 477.7C690.1 482.4 686.7 486.5 682 486.9C677.3 487.3 673.1 483.8 672.7 479.1Z" fill="none" stroke="#f2c14e" stroke-width="1.9" stroke-linejoin="round"/>
<path d="M681.2 470.6L683.3 475.8L689 478.4L683.3 481L681.2 486.2L679.1 481L673.4 478.4L679.1 475.8Z" fill="#fff0b0" stroke="#b98526" stroke-width="1" stroke-linejoin="round"/>
<path d="M644.8 563.6L731.9 556L736.2 572.8L643.4 580.9Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M647.2 580.5L732.4 573.1L734.1 592L648.9 599.5Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/>
<path d="M648.9 567L728.4 560.1" fill="none" stroke="#fffaf0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M648.8 532.7L633.6 534.1L637.4 598.6L652.5 597.3Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M652.7 522.9Q639.7 516.4 626.2 525.2L630 536.3L650.8 534.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M641.1 542.9L645.1 588.4" fill="none" stroke="#c7ad88" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M722.6 526.3L737.7 524.9L745.3 589.1L730.1 590.5Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M717 517.2Q728.7 508.6 743.5 514.9L741.7 526.5L720.9 528.3Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M731.9 535L735.9 580.4" fill="none" stroke="#c7ad88" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M680.5 579.5L675.7 589.5L681.1 596.7M705.5 516.3L714.2 528.9L711.4 540.6" fill="none" stroke="#a89072" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M604 596Q640.96 576 677.92 584Q709.6 576 736 596Q670 606 604 596Z" fill="#d8cce8" opacity="0.97"/>
<path d="M617.2 590.4Q643.6 578 675.28 585" fill="none" stroke="#eee8f6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M620.2 594q-3.1 -7.8 -9.4 -15.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M622.8 594q-2.1 -7.8 -6.2 -16.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M625.4 594q-1 -7.8 -3.1 -12.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M628 594q0 -7.8 0 -14.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M630.6 594q1 -7.8 3.1 -16.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M633.2 594q2.1 -7.8 6.2 -12.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M635.8 594q3.1 -7.8 9.4 -10.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="636.8" cy="581.3" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="617" cy="582.1" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="623.5" cy="576.7" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="624.4" cy="581" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M740.8 598q-2.9 -7.2 -8.6 -12.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M743.2 598q-1.9 -7.2 -5.8 -9.9" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M745.6 598q-1 -7.2 -2.9 -12.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M748 598q0 -7.2 0 -12.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M750.4 598q1 -7.2 2.9 -11.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M752.8 598q1.9 -7.2 5.8 -14.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M755.2 598q2.9 -7.2 8.6 -9.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="746.5" cy="586" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="742.6" cy="584.3" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="743.8" cy="582.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="741.3" cy="586.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M710.6 604q-2.2 -5.4 -6.5 -8.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M712.4 604q-1.4 -5.4 -4.3 -11.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M714.2 604q-0.7 -5.4 -2.2 -11.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M716 604q0 -5.4 0 -10.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M717.8 604q0.7 -5.4 2.2 -12.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M719.6 604q1.4 -5.4 4.3 -10.2" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M721.4 604q2.2 -5.4 6.5 -10.1" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="721.1" cy="594" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="708.9" cy="592.1" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="717.9" cy="593.8" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="711.3" cy="593.3" r="1.7" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M660 464.4Q660.8 469.2 665.6 470Q660.8 470.8 660 475.6Q659.2 470.8 654.4 470Q659.2 469.2 660 464.4Z" fill="#fff6a1" opacity="0.9"/>
<path d="M724 514.4Q724.8 519.2 729.6 520Q724.8 520.8 724 525.6Q723.2 520.8 718.4 520Q723.2 519.2 724 514.4Z" fill="#fff6a1" opacity="0.9"/>
<path d="M640 514.4Q640.8 519.2 645.6 520Q640.8 520.8 640 525.6Q639.2 520.8 634.4 520Q639.2 519.2 640 514.4Z" fill="#fff6a1" opacity="0.9"/>
<path d="M66.4 546.7Q50.2 564.1 33.2 577.6Q21.2 596.2 40.8 616.9L81.6 625.3Z" fill="#5c467f" opacity="0.2"/>
<path d="M40 590L94 590L66 596L26 595Z" fill="#6b578a" opacity="0.24"/>
<path d="M40 590L67 544L73 544L100 590Q70 594 40 590Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M58 591L68 545L73 545L68.8 592Z" fill="#b4493a"/>
<path d="M76 548L99 590Q88 592 75 592Z" fill="#6b578a" opacity="0.25"/>
<path d="M66 592L73 564.7L79 592Z" fill="#3f4a5c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M98 572L128 572L112 578L84 577Z" fill="#6b578a" opacity="0.24"/>
<path d="M98 572L113 542L119 542L134 572Q116 576 98 572Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M108.8 573L114 543L119 543L115.28 574Z" fill="#50777a"/>
<path d="M122 546L133 572Q126.8 574 121 574Z" fill="#6b578a" opacity="0.25"/>
<path d="M112 574L119 555.5L125 574Z" fill="#3f4a5c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="27" cy="598" rx="8" ry="2.4" fill="#6b578a" opacity="0.26"/>
<path d="M26.8 575.6Q18.799999999999997 583.6 21.2 592.4Q23.6 598 30 598Q36.4 598 38.8 592.4Q41.2 583.6 33.2 575.6Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M26.8 576.4Q20.4 583.6 22 590.8Q23.6 582 28.4 576.4Z" fill="#ecae78"/>
<path d="M25.2 573.2H34.8L33.2 576.4H26.8Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M21.2 586Q15.6 582 22.8 578M38.8 586Q44.4 582 37.2 578" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M22 586.8Q30 589.2 38 586.8" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="41" cy="602" rx="6.2" ry="1.9" fill="#6b578a" opacity="0.26"/>
<path d="M41.52 584.64Q35.32 590.84 37.18 597.66Q39.04 602 44 602Q48.96 602 50.82 597.66Q52.68 590.84 46.48 584.64Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M41.52 585.26Q36.56 590.84 37.8 596.42Q39.04 589.6 42.76 585.26Z" fill="#ecae78"/>
<path d="M40.28 582.78H47.72L46.48 585.26H41.52Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M37.18 592.7Q32.84 589.6 38.42 586.5M50.82 592.7Q55.16 589.6 49.58 586.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M37.8 593.32Q44 595.18 50.2 593.32" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="114" cy="603" rx="6" ry="2" fill="#6b578a" opacity="0.3"/>
<path d="M112 602Q111 593 116 592Q121 593 120 602Z" fill="#8a5fb0" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="116" cy="589" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="20" cy="571" rx="6" ry="2" fill="#6b578a" opacity="0.3"/>
<path d="M18 570Q17 561 22 560Q27 561 26 570Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="22" cy="557" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-238 196L-232.88 119L-216.24 86L-191.92 94.8L-176.56 135.5L-174 196Z" fill="#a895c5" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-231.6 121.19999999999999L-214.96 90.4L-206 130L-214.96 192L-235.44 192Z" fill="#d8cce8"/>
<path d="M-214.96 86L-191.92 94.8L-176.56 135.5" fill="none" stroke="#ffd469" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-201.2 87.4Q-219.4 82.5 -238.7 87Q-254.6 87.8 -239.4 93.3L-202.6 100Z" fill="#5c467f" opacity="0.26"/>
<path d="M-201.93292660731822 47.49999999999999C-195.6329266073182 55.89999999999999 -192.1329266073182 72.69999999999999 -193.53292660731822 83.89999999999999Q-195.6329266073182 92.29999999999998 -201.93292660731822 92.29999999999998Q-208.93292660731822 91.6 -210.33292660731823 82.49999999999999C-211.03292660731822 69.89999999999999 -207.53292660731822 55.89999999999999 -201.93292660731822 47.49999999999999Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-200.93292660731822 53.099999999999994C-196.33292660731823 61.49999999999999 -194.23292660731823 75.49999999999999 -196.33292660731823 86.69999999999999Q-200.53292660731822 76.89999999999999 -200.93292660731822 53.099999999999994Z" fill="#769590"/>
<path d="M-200.53292660731822 50.29999999999999C-194.23292660731823 60.099999999999994 -192.83292660731823 71.29999999999998 -194.23292660731823 82.49999999999999" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-266 200C-264 171.5 -227.3 156 -223.3 184.1C-221.3 157.6 -184.7 154.7 -180.7 181.2C-178.7 152.4 -142 170.9 -138 199.7Q-130.2 200 -150.8 203.6Q-202 207.8 -253.2 203.6Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-260.9 200Q-227.6 191.2 -199.4 198.4Q-171.3 189.6 -141.8 200Q-189.2 206.2 -260.9 200Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-311 560L-304.44 455L-283.12 410L-251.96 422L-232.28 477.5L-229 560Z" fill="#a895c5" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-302.8 458L-281.48 416L-270 470L-281.48 556L-307.72 556Z" fill="#d8cce8"/>
<path d="M-281.48 410L-251.96 422L-232.28 477.5" fill="none" stroke="#ffd469" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-267.7 414.2Q-286.7 412.4 -305.1 420Q-320.9 423.4 -304.8 426.3L-267.1 426.8Z" fill="#5c467f" opacity="0.26"/>
<path d="M-267.39077114965767 374.3C-261.09077114965766 382.7 -257.59077114965766 399.5 -258.9907711496577 410.7Q-261.09077114965766 419.1 -267.39077114965767 419.1Q-274.39077114965767 418.4 -275.79077114965764 409.3C-276.4907711496577 396.7 -272.9907711496577 382.7 -267.39077114965767 374.3Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-266.39077114965767 379.9C-261.79077114965764 388.3 -259.6907711496577 402.3 -261.79077114965764 413.5Q-265.9907711496577 403.7 -266.39077114965767 379.9Z" fill="#769590"/>
<path d="M-265.9907711496577 377.1C-259.6907711496577 386.9 -258.29077114965764 398.1 -259.6907711496577 409.3" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-348 564C-346 536.6 -311 521.5 -307 548.6C-305 522.9 -270 517.6 -266 543.3C-264 517.3 -229 525.7 -225 551.7C-223 525.2 -188 537.2 -184 563.7Q-176.2 564 -200.4 567.6Q-266 571.8 -331.6 567.6Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-341.4 564Q-298.8 555.2 -262.7 562.4Q-226.6 553.6 -188.9 564Q-249.6 570.2 -341.4 564Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-170 386L-166.8 339.8L-156.4 320L-141.2 325.28L-131.6 349.7L-130 386Z" fill="#a895c5" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-166 341.12L-155.6 322.64L-150 346.4L-155.6 382L-168.4 382Z" fill="#d8cce8"/>
<path d="M-155.6 320L-141.2 325.28L-131.6 349.7" fill="none" stroke="#ffd469" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-154 318.3Q-172.9 315.6 -191.7 322.4Q-207.7 325 -191.7 328.7L-153.9 330.9Z" fill="#5c467f" opacity="0.26"/>
<path d="M-153.91055505163968 278.42C-147.61055505163966 286.82 -144.11055505163966 303.62 -145.51055505163967 314.82Q-147.61055505163966 323.22 -153.91055505163968 323.22Q-160.91055505163968 322.52 -162.31055505163968 313.42C-163.01055505163967 300.82 -159.51055505163967 286.82 -153.91055505163968 278.42Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-152.91055505163968 284.02C-148.31055505163968 292.42 -146.2105550516397 306.42 -148.31055505163968 317.62Q-152.51055505163967 307.82 -152.91055505163968 284.02Z" fill="#769590"/>
<path d="M-152.51055505163967 281.22C-146.2105550516397 291.02 -144.81055505163968 302.22 -146.2105550516397 313.42" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-186 390C-184 369.2 -163.3 349.6 -159.3 370.1C-157.3 353.5 -136.7 353.6 -132.7 370.2C-130.7 349.7 -110 369.2 -106 389.7Q-98.2 390 -114 393.6Q-146 397.8 -178 393.6Z" fill="#ece0f0" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-182.8 390Q-162 381.2 -144.4 388.4Q-126.8 379.6 -108.4 390Q-138 396.2 -182.8 390Z" fill="#b7a2d0" opacity="0.85"/>
<path d="M-4.7 65.5Q-29.2 60.1 -55 63.2Q-70.9 64.2 -56.2 71.6L-7.3 82.5Z" fill="#5c467f" opacity="0.26"/>
<path d="M-6 11.300000000000004C2.549999999999999 22.700000000000003 7.299999999999999 45.5 5.399999999999999 60.7Q2.549999999999999 72.1 -6 72.1Q-15.5 71.15 -17.4 58.8C-18.35 41.7 -13.6 22.700000000000003 -6 11.300000000000004Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-5 18.900000000000006C1.5999999999999996 30.300000000000004 4.449999999999999 49.3 1.5999999999999996 64.5Q-4.1 51.2 -5 18.900000000000006Z" fill="#769590"/>
<path d="M-4.1 15.100000000000001C4.449999999999999 28.400000000000006 6.35 43.6 4.449999999999999 58.8" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M14.9 83.8Q-3 78.3 -22.2 82.3Q-38.1 82.5 -23.1 88.5L13.1 96.2Z" fill="#5c467f" opacity="0.26"/>
<path d="M14 43.800000000000004C20.3 52.2 23.799999999999997 69 22.4 80.2Q20.3 88.6 14 88.6Q7 87.9 5.600000000000001 78.8C4.9 66.2 8.4 52.2 14 43.800000000000004Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M15 49.400000000000006C19.6 57.800000000000004 21.7 71.8 19.6 83Q15.4 73.2 15 49.400000000000006Z" fill="#769590"/>
<path d="M15.4 46.6C21.7 56.400000000000006 23.1 67.6 21.7 78.8" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-29.7 244.8Q-51.2 241.6 -73 247.6Q-89.1 249.9 -73.3 254.8L-30.3 259.2Z" fill="#5c467f" opacity="0.26"/>
<path d="M-30 199.2C-22.8 208.8 -18.799999999999997 228 -20.4 240.8Q-22.8 250.4 -30 250.4Q-38 249.6 -39.6 239.2C-40.4 224.8 -36.4 208.8 -30 199.2Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-29 205.6C-23.6 215.2 -21.2 231.2 -23.6 244Q-28.4 232.8 -29 205.6Z" fill="#769590"/>
<path d="M-28.4 202.4C-21.2 213.6 -19.6 226.4 -21.2 239.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M6.2 265Q-20.7 262.9 -47.9 269.1Q-63.9 272.4 -48.1 278.1L5.8 283Z" fill="#5c467f" opacity="0.26"/>
<path d="M6 208C15 220 20 244 18 260Q15 272 6 272Q-4 271 -6 258C-7 240 -2 220 6 208Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M7 216C14 228 17 248 14 264Q8 250 7 216Z" fill="#769590"/>
<path d="M8 212C17 226 19 242 17 258" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-25 492Q-48.9 492.8 -71.9 502.4Q-87.2 507.5 -70.9 510.5L-23 508Z" fill="#5c467f" opacity="0.26"/>
<path d="M-24 440.6C-15.9 451.4 -11.4 473 -13.2 487.4Q-15.9 498.2 -24 498.2Q-33 497.3 -34.8 485.6C-35.7 469.4 -31.2 451.4 -24 440.6Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-23 447.8C-16.8 458.6 -14.1 476.6 -16.8 491Q-22.2 478.4 -23 447.8Z" fill="#769590"/>
<path d="M-22.2 444.2C-14.1 456.8 -12.299999999999999 471.2 -14.1 485.6" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M201.4 33.9Q184.5 27.1 165.6 29.6Q150.2 28.8 164.2 35.8L198.6 46.1Z" fill="#5c467f" opacity="0.26"/>
<path d="M200 -6.199999999999996C206.3 2.200000000000003 209.8 19 208.4 30.200000000000003Q206.3 38.6 200 38.6Q193 37.9 191.6 28.8C190.9 16.200000000000003 194.4 2.200000000000003 200 -6.199999999999996Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M201 -0.5999999999999943C205.6 7.800000000000004 207.7 21.8 205.6 33Q201.4 23.200000000000003 201 -0.5999999999999943Z" fill="#769590"/>
<path d="M201.4 -3.3999999999999986C207.7 6.400000000000006 209.1 17.6 207.7 28.8" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M225.2 29.2Q212.4 22.5 197.2 25.6Q182.1 24 196.1 30.4L222.8 38.8Z" fill="#5c467f" opacity="0.26"/>
<path d="M224 -2.3000000000000043C228.95 4.299999999999997 231.7 17.5 230.6 26.299999999999997Q228.95 32.9 224 32.9Q218.5 32.35 217.4 25.2C216.85 15.299999999999997 219.6 4.299999999999997 224 -2.3000000000000043Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M225 2.099999999999998C228.4 8.7 230.05 19.7 228.4 28.5Q225.1 20.799999999999997 225 2.099999999999998Z" fill="#769590"/>
<path d="M225.1 -0.10000000000000142C230.05 7.599999999999998 231.15 16.4 230.05 25.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M693.6 32Q687.3 21.9 674.5 19.2Q664.7 13.3 670.9 23.2L686.4 40Z" fill="#5c467f" opacity="0.26"/>
<path d="M690 -3.6000000000000014C695.4 3.6000000000000014 698.4 18 697.2 27.6Q695.4 34.8 690 34.8Q684 34.2 682.8 26.4C682.2 15.600000000000001 685.2 3.6000000000000014 690 -3.6000000000000014Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M691 1.2000000000000028C694.8 8.400000000000002 696.6 20.4 694.8 30Q691.2 21.6 691 1.2000000000000028Z" fill="#769590"/>
<path d="M691.2 -1.1999999999999957C696.6 7.200000000000003 697.8 16.8 696.6 26.4" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M157.8 625.3Q132.9 630.1 110.1 643Q96.5 650.2 112.4 651.7L162.2 642.7Z" fill="#5c467f" opacity="0.26"/>
<path d="M160 568C169 580 174 604 172 620Q169 632 160 632Q150 631 148 618C147 600 152 580 160 568Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M161 576C168 588 171 608 168 624Q162 610 161 576Z" fill="#769590"/>
<path d="M162 572C171 586 173 602 171 618" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M182.2 635.5Q163.4 637.9 147 649.2Q133.3 655.7 148.7 655.8L185.8 648.5Z" fill="#5c467f" opacity="0.26"/>
<path d="M184 592.5C190.75 601.5 194.5 619.5 193 631.5Q190.75 640.5 184 640.5Q176.5 639.75 175 630C174.25 616.5 178 601.5 184 592.5Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M185 598.5C190 607.5 192.25 622.5 190 634.5Q185.5 624 185 598.5Z" fill="#769590"/>
<path d="M185.5 595.5C192.25 606 193.75 618 192.25 630" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M555.5 638.7Q537.6 647.8 524.2 664.2Q515.3 673.7 528.7 671.5L564.5 653.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M560 583.3C568.55 594.7 573.3 617.5 571.4 632.7Q568.55 644.1 560 644.1Q550.5 643.15 548.6 630.8C547.65 613.7 552.4 594.7 560 583.3Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M561 590.9C567.6 602.3 570.45 621.3 567.6 636.5Q561.9 623.2 561 590.9Z" fill="#769590"/>
<path d="M561.9 587.1C570.45 600.4 572.35 615.6 570.45 630.8" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1143.1 128.4Q1166 121.5 1186 106.8Q1198.1 98.5 1182.9 98.3L1136.9 111.6Z" fill="#5c467f" opacity="0.26"/>
<path d="M1140 54C1149 66 1154 90 1152 106Q1149 118 1140 118Q1130 117 1128 104C1127 86 1132 66 1140 54Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1141 62C1148 74 1151 94 1148 110Q1142 96 1141 62Z" fill="#769590"/>
<path d="M1138 58C1129 72 1127 88 1129 104" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1168.2 140.9Q1187.6 137.3 1204.4 125Q1217.4 117.8 1202.2 118.1L1163.8 127.1Z" fill="#5c467f" opacity="0.26"/>
<path d="M1166 81.19999999999999C1173.2 90.8 1177.2 110 1175.6 122.8Q1173.2 132.4 1166 132.4Q1158 131.6 1156.4 121.2C1155.6 106.8 1159.6 90.8 1166 81.19999999999999Z" fill="#4f6f70" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1167 87.6C1172.4 97.19999999999999 1174.8 113.2 1172.4 126Q1167.6 114.8 1167 87.6Z" fill="#769590"/>
<path d="M1164.4 84.4C1157.2 95.6 1155.6 108.4 1157.2 121.2" fill="none" stroke="#ffd469" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M8 305.6Q-2.4 304.8 -12.8 311.9Q-28.8 316.1 -12.8 322.3L8 326.4Z" fill="#5c467f" opacity="0.26"/>
<path d="M-6.4 316L-4.8 306.4L3.2 299.8L14.4 300.6L22.4 309.6L21.6 316.8L8 319.2Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-4.8 306.4L3.2 299.8L14.4 300.6L9.6 308.8L-1.6 309.6Z" fill="#eee8f6"/>
<path d="M9.6 308.8L14.4 300.6L22.4 309.6L21.6 316.8L8 319.2Z" fill="#a895c5" opacity="0.85"/>
<path d="M3.2 299.8L14.4 300.6L22.4 309.6L21.6 316.8" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-22.9 111Q-31.7 108.5 -41.4 114.3Q-57.4 116 -42.4 123.3L-25.1 129Z" fill="#5c467f" opacity="0.26"/>
<path d="M-36.6 120L-35.2 111.6L-28.2 104.1L-18.4 106.2L-11.4 114.4L-12.1 120.7L-24 122.8Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-35.2 111.6L-28.2 104.1L-18.4 106.2L-22.6 113.7L-32.4 114.4Z" fill="#eee8f6"/>
<path d="M-22.6 113.7L-18.4 106.2L-11.4 114.4L-12.1 120.7L-24 122.8Z" fill="#a895c5" opacity="0.85"/>
<path d="M-28.2 104.1L-18.4 106.2L-11.4 114.4L-12.1 120.7" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M287 614Q277.6 616.1 270.6 625.6Q257.8 633.8 273.6 635.5L293 634Z" fill="#5c467f" opacity="0.26"/>
<path d="M275.6 624L277.2 614.4L285.2 606L296.4 608.7L304.4 617.6L303.6 624.8L290 627.2Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M277.2 614.4L285.2 606L296.4 608.7L291.6 616.8L280.4 617.6Z" fill="#eee8f6"/>
<path d="M291.6 616.8L296.4 608.7L304.4 617.6L303.6 624.8L290 627.2Z" fill="#a895c5" opacity="0.85"/>
<path d="M285.2 606L296.4 608.7L304.4 617.6L303.6 624.8" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M615.4 623.7Q609.5 625.5 608.8 634.4Q601.1 643.9 613.5 640.6L624.6 636.3Z" fill="#5c467f" opacity="0.26"/>
<path d="M609.2 630L610.4 622.8L616.4 616.7L624.8 618.6L630.8 625.2L630.2 630.6L620 632.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M610.4 622.8L616.4 616.7L624.8 618.6L621.2 624.6L612.8 625.2Z" fill="#eee8f6"/>
<path d="M621.2 624.6L624.8 618.6L630.8 625.2L630.2 630.6L620 632.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M616.4 616.7L624.8 618.6L630.8 625.2L630.2 630.6" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M562.9 34.2Q559.3 29.3 551.5 32.9Q538.5 29.3 548.6 38.7L557.1 45.8Z" fill="#5c467f" opacity="0.26"/>
<path d="M551 40L552 34L557 29.3L564 29.3L569 36L568.5 40.5L560 42Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M552 34L557 29.3L564 29.3L561 35.5L554 36Z" fill="#eee8f6"/>
<path d="M561 35.5L564 29.3L569 36L568.5 40.5L560 42Z" fill="#a895c5" opacity="0.85"/>
<path d="M557 29.3L564 29.3L569 36L568.5 40.5" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M131.6 28.4Q124.7 24.8 116 29.9Q100.4 29.9 114.5 37.6L128.4 43.6Z" fill="#5c467f" opacity="0.26"/>
<path d="M119.2 36L120.4 28.8L126.4 21.6L134.8 24.8L140.8 31.2L140.2 36.6L130 38.4Z" fill="#c6b7da" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M120.4 28.8L126.4 21.6L134.8 24.8L131.2 30.6L122.8 31.2Z" fill="#eee8f6"/>
<path d="M131.2 30.6L134.8 24.8L140.8 31.2L140.2 36.6L130 38.4Z" fill="#a895c5" opacity="0.85"/>
<path d="M126.4 21.6L134.8 24.8L140.8 31.2L140.2 36.6" fill="none" stroke="#ffd469" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M16.2 320q-3.1 -7.8 -9.4 -15.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M18.8 320q-2.1 -7.8 -6.2 -14.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M21.4 320q-1 -7.8 -3.1 -11.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M24 320q0 -7.8 0 -15.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M26.6 320q1 -7.8 3.1 -16.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M29.2 320q2.1 -7.8 6.2 -13.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31.8 320q3.1 -7.8 9.4 -13" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="23.8" cy="309.2" r="2.5" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="21" cy="310" r="2.5" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="29.8" cy="308.2" r="2.5" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="20" cy="302.1" r="2.5" fill="#ffd469" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M-15.8 540q-3.1 -7.8 -9.4 -11.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-13.2 540q-2.1 -7.8 -6.2 -13.5" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-10.6 540q-1 -7.8 -3.1 -13.7" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8 540q0 -7.8 0 -17" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-5.4 540q1 -7.8 3.1 -12.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2.8 540q2.1 -7.8 6.2 -11.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-0.2 540q3.1 -7.8 9.4 -13.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-5.1" cy="523.9" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-13.6" cy="526.8" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-11.7" cy="530.5" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="-11.1" cy="527.8" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M312.2 630q-3.1 -7.8 -9.4 -12.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M314.8 630q-2.1 -7.8 -6.2 -14.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M317.4 630q-1 -7.8 -3.1 -17.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M320 630q0 -7.8 0 -18" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M322.6 630q1 -7.8 3.1 -15.3" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M325.2 630q2.1 -7.8 6.2 -11.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M327.8 630q3.1 -7.8 9.4 -15.4" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="310.9" cy="612" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="320.8" cy="613.7" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="309.9" cy="617.1" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="323.7" cy="614.8" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M592.2 636q-3.1 -7.8 -9.4 -14.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M594.8 636q-2.1 -7.8 -6.2 -14.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M597.4 636q-1 -7.8 -3.1 -13.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M600 636q0 -7.8 0 -15.4" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M602.6 636q1 -7.8 3.1 -13.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M605.2 636q2.1 -7.8 6.2 -14.8" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M607.8 636q3.1 -7.8 9.4 -9.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="603.6" cy="622.6" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="593.1" cy="622.5" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="596" cy="618.6" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="593.8" cy="624.4" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M162.2 42q-3.1 -7.8 -9.4 -13.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M164.8 42q-2.1 -7.8 -6.2 -11.7" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M167.4 42q-1 -7.8 -3.1 -14.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M170 42q0 -7.8 0 -18.1" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M172.6 42q1 -7.8 3.1 -16.9" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M175.2 42q2.1 -7.8 6.2 -15.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M177.8 42q3.1 -7.8 9.4 -10.5" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="160.5" cy="25.6" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="179.4" cy="24.1" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="180.9" cy="31.3" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="172.5" cy="32.1" r="2.5" fill="#8a5fb0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M1122.2 150q-3.1 -7.8 -9.4 -15" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1124.8 150q-2.1 -7.8 -6.2 -13.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1127.4 150q-1 -7.8 -3.1 -17.6" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1130 150q0 -7.8 0 -13.6" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1132.6 150q1 -7.8 3.1 -11.8" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1135.2 150q2.1 -7.8 6.2 -14.3" fill="none" stroke="#7c9a8a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1137.8 150q3.1 -7.8 9.4 -15.2" fill="none" stroke="#5f7f78" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1121.5" cy="134.4" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1131.9" cy="131.9" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1133.7" cy="132.5" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<circle cx="1125.4" cy="136.8" r="2.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round"/>
<path d="M60 40C62 13.7 96 0.9 100 26.9C102 2.1 136 1.2 140 26C142 -0.2 176 13.5 180 39.8Q186 40 168 42.8Q120 46 72 42.8Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M64.8 40Q96 33.2 122.4 38.8Q148.8 32 176.4 40Q132 44.8 64.8 40Z" fill="#cbb8da" opacity="0.85"/>
<path d="M104 17C108 4.6 131 3.7 137 18.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M144 15.5C148 2.4 171 16.2 177 31.9" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M559 46C561 15.8 598.3 -5.1 602.3 24.7C604.3 -2.3 641.7 2.3 645.7 29.3C647.7 0.6 685 16.9 689 45.6Q698 46 676 50.2Q624 55 572 50.2Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M564.2 46Q598 35.8 626.6 44.2Q655.2 34 685.1 46Q637 53.2 564.2 46Z" fill="#cbb8da" opacity="0.85"/>
<path d="M606.3 13.9C610.3 0.4 636.7 5 642.7 21.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M649.7 17.8C653.7 3.4 680 19.8 686 37" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M652 74C654 54.5 676 41.1 680 60.3C682 43 704 44 708 61.4C710 42.4 732 54.7 736 73.7Q743.2 74 727.6 77.4Q694 81.2 660.4 77.4Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M655.4 74Q677.2 65.8 695.7 72.6Q714.2 64.4 733.5 74Q702.4 79.8 655.4 74Z" fill="#cbb8da" opacity="0.85"/>
<path d="M684 53.4C688 44.7 699 45.7 705 56.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M712 53.8C716 44.3 727 56.6 733 68" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-173 108C-171 77.6 -133.7 55.8 -129.7 85.9C-127.7 59 -90.3 61.8 -86.3 88.7C-84.3 59.4 -47 78.3 -43 107.6Q-34 108 -56 112.2Q-108 117 -160 112.2Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-167.8 108Q-134 97.8 -105.4 106.2Q-76.8 96 -46.9 108Q-95 115.2 -167.8 108Z" fill="#cbb8da" opacity="0.85"/>
<path d="M-125.7 75.1C-121.7 61.6 -95.3 64.5 -89.3 80.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-82.3 77C-78.3 62.3 -52 81.3 -46 98.8" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-187 322C-185 295 -153.5 274.1 -149.5 300.7C-147.5 277.4 -116 274 -112 297.4C-110 274.1 -78.5 275.2 -74.5 298.5C-72.5 271.2 -41 294.3 -37 321.6Q-26.2 322 -52 327Q-112 332.8 -172 327Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-181 322Q-142 309.8 -109 319.8Q-76 307.6 -41.5 322Q-97 330.6 -181 322Z" fill="#cbb8da" opacity="0.85"/>
<path d="M-108 288.1C-104 276.4 -83.5 277.6 -77.5 291.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-70.5 287.6C-66.5 273.9 -46 297 -40 313.4" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-181 620C-179 588.3 -142.5 561.2 -138.5 592.4C-136.5 566.1 -100 568.3 -96 594.7C-94 568.3 -57.5 570.6 -53.5 597C-51.5 567.2 -15 589.7 -11 619.5Q1 620 -28 625.6Q-96 632 -164 625.6Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-174.2 620Q-130 606.4 -92.6 617.6Q-55.2 604 -16.1 620Q-79 629.6 -174.2 620Z" fill="#cbb8da" opacity="0.85"/>
<path d="M-92 584.1C-88 570.9 -62.5 573.3 -56.5 589.1" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-49.5 585.1C-45.5 570.2 -20 592.7 -14 610.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M-75 684C-73 657.8 -41 640.7 -37 666.5C-35 643 -3 643 1 666.6C3 643 35 643.7 39 667.3C41 643.7 73 643.2 77 666.8C79 641 111 657.9 115 683.6Q124 684 96 688.2Q20 693 -56 688.2Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-67.4 684Q-18 673.8 23.8 682.2Q65.6 672 109.3 684Q39 691.2 -67.4 684Z" fill="#cbb8da" opacity="0.85"/>
<path d="M5 657.2C9 645.4 30 646.1 36 660.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M43 657.9C47 646.1 68 645.6 74 659.7" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M81 656.5C85 643.6 106 660.4 112 675.9" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M145 692C147 661.9 187 648.4 191 678.1C193 648.4 233 635.1 237 664.8C239 636.3 279 637.6 283 666.1C285 637 325 646.5 329 675.6C331 645.4 371 661.4 375 691.6Q385.2 692 352 696.8Q260 702.2 168 696.8Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M154.2 692Q214 680.4 264.6 690Q315.2 678.4 368.1 692Q283 700.2 154.2 692Z" fill="#cbb8da" opacity="0.85"/>
<path d="M241 653.4C245 639.2 274 640.4 280 657.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M287 654.4C291 639.9 320 649.4 326 666.9" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M333 663.6C337 648.5 366 664.4 372 682.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M365 680C367 655.5 398.5 644.8 402.5 669C404.5 645.1 436 636.3 440 660.2C442 636.6 473.5 643.1 477.5 666.7C479.5 642.1 511 655.1 515 679.7Q522.2 680 500 683.4Q440 687.2 380 683.4Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M371 680Q410 671.8 443 678.6Q476 670.4 510.5 680Q455 685.8 371 680Z" fill="#cbb8da" opacity="0.85"/>
<path d="M444 650.8C448 639 468.5 645.5 474.5 659.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M481.5 656.9C485.5 644.6 506 657.6 512 672.3" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M580 692C582 665.1 616 649.8 620 676.4C622 651.5 656 650.2 660 675C662 650 696 644.9 700 669.9C702 645.1 736 646.3 740 671.1C742 646 776 652.1 780 677.2C782 650.8 816 665.2 820 691.6Q829.6 692 796 696.5Q700 701.6 604 696.5Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M589.6 692Q652 681.1 704.8 690.1Q757.6 679.2 812.8 692Q724 699.7 589.6 692Z" fill="#cbb8da" opacity="0.85"/>
<path d="M704 659.9C708 647.5 731 648.8 737 663.7" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M744 661.1C748 648.5 771 654.6 777 669.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M784 666.6C788 653.4 811 667.9 817 683.7" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M825 682C827 655.5 858.5 636.3 862.5 662.5C864.5 639.2 896 637.4 900 660.7C902 637.1 933.5 643.2 937.5 666.8C939.5 641.8 971 656.6 975 681.6Q984 682 960 686.2Q900 691 840 686.2Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M831 682Q870 671.8 903 680.2Q936 670 970.5 682Q915 689.2 831 682Z" fill="#cbb8da" opacity="0.85"/>
<path d="M829 671.2C833 658.1 853.5 639 859.5 654.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M866.5 653.2C870.5 641.5 891 639.7 897 653.7" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M905 672C907 643 943 624.2 947 652.8C949 626.1 985 617 989 643.6C991 617.6 1027 615.5 1031 641.6C1033 614.3 1069 627.7 1073 655C1075 627 1111 643.5 1115 671.5Q1127 672 1094 677.6Q1010 684 926 677.6Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M913.4 672Q968 658.4 1014.2 669.6Q1060.4 656 1108.7 672Q1031 681.6 913.4 672Z" fill="#cbb8da" opacity="0.85"/>
<path d="M909 660.1C913 645.9 938 627.1 944 644.2" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M951 642.1C955 628.8 980 619.6 986 635.6" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M993 633.2C997 620.2 1022 618.2 1028 633.8" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1106 616C1108 584.3 1147 561.7 1151 592.9C1153 565 1192 564.8 1196 592.7C1198 564.8 1237 567 1241 594.9C1243 564.2 1282 584.8 1286 615.5Q1298 616 1268 621.6Q1196 628 1124 621.6Z" fill="#fbeadc" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1113.2 616Q1160 602.4 1199.6 613.6Q1239.2 600 1280.6 616Q1214 625.6 1113.2 616Z" fill="#cbb8da" opacity="0.85"/>
<path d="M1110 603C1114 587.4 1142 564.8 1148 583.5" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1155 581.7C1159 567.8 1187 567.6 1193 584.3" fill="none" stroke="#ffd469" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<!-- Wolkenhirten: feste Teile -->
<path d="M-99.1 252.1L-93.2 258.5" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-99.1 252.1L-93.2 258.5" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-91.4 260.4L-85.5 265.6" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-91.4 260.4L-85.5 265.6" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-83.6 267L-77.8 271" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-83.6 267L-77.8 271" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-75.9 272L-70.1 274.7" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-75.9 272L-70.1 274.7" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-68.2 275.4L-62.4 276.9" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-68.2 275.4L-62.4 276.9" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-60.5 277.1L-54.6 277.4" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-60.5 277.1L-54.6 277.4" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-52.8 277.3L-46.9 276.2" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-52.8 277.3L-46.9 276.2" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 238Q-73 270.5 -46 263" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 238Q-73 270.5 -46 263" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-92.3 259.5v-13" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-92.3 259.5v-13" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-76.9 271.5v-13" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-76.9 271.5v-13" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-61.4 277v-13" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-61.4 277v-13" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-98" cy="252" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M-100 252V235" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 252V235" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-100" cy="235" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-44" cy="277" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M-46 277V260" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-46 277V260" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-46" cy="260" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-198 252L-189.7 273.5L-173 278.3L-152.2 299.8L-137.7 285.5L-108.6 280.7L-94 252Z" fill="#b7a0a8" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-141.84 254L-97 253L-109.6 278.8L-137.7 283.6L-150.2 296Z" fill="#8d749a" opacity="0.8"/>
<path d="M-200 252Q-177.2 243 -146 244Q-114.8 243 -92 252Q-146 261 -200 252Z" fill="#f2e6d0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="-151.2" cy="252" rx="22.4" ry="4.1" fill="#46346e" opacity="0.34"/>
<path d="M-158 220.4L-185.9 254" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-158 220.4L-185.9 254" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-185.9 255v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-185.9 255v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-158 220.4L-130.1 254" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-158 220.4L-130.1 254" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-130.1 255v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-130.1 255v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-158 220.4Q-164.8 235.7 -175 251Q-158 255 -141 251Q-151.2 235.7 -158 220.4Z" fill="#eca81c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-158 222.4Q-155.96 235.7 -149.84 252.4L-145.42 251.8Q-153.24 235.7 -158 222.4Z" fill="#7a3fb0" opacity="0.95"/>
<path d="M-158 233.9L-163.44 252.6Q-158 254 -153.92 252.4Z" fill="#5a2f50" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-158 220.4l-4 -6M-158 220.4l4 -6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-6.3" cy="237" rx="32.6" ry="6.2" fill="#46346e" opacity="0.34"/>
<path d="M-35 217.7L-49.5 238" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-35 217.7L-49.5 238" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-49.5 239v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-49.5 239v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M7 217.7L21.5 238" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M7 217.7L21.5 238" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M21.5 239v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M21.5 239v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-38 218.72L-37 234Q-14 240 9 234L10 218.72Z" fill="#fff7ec" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-37 228.2Q-14 233.2 9 228.2" fill="none" stroke="#e8455c" stroke-width="3.3600000000000003" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-4.399999999999999 218.72L9.2 218.72L8.2 233.6L-4.399999999999999 236Z" fill="#46346e" opacity="0.2"/>
<path d="M-20.240000000000002 236.6V223.9Q-14 216.3 -7.76 223.9V236.6Z" fill="#5a2f50" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-20.240000000000002 236V223.9L-14.96 220.4Q-16.88 230.8 -20.240000000000002 236Z" fill="#eca81c" opacity="0.95"/>
<path d="M-42 219.72Q-23.6 204.8 -14 194.7Q-4.399999999999999 204.8 14 219.72Q-14 227.7 -42 219.72Z" fill="#7a3fb0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-14 196.7Q-21.3 206.7 -33.7 222.3L-27 222.3Q-23.8 206.7 -14 196.7Z" fill="#eca81c" opacity="0.95"/>
<path d="M-14 196.7Q-13.1 206.7 -15.4 222.3L-8.7 222.3Q-12.8 206.7 -14 196.7Z" fill="#eca81c" opacity="0.95"/>
<path d="M-14 196.7Q-6.7 206.7 -1 222.3L5.7 222.3Q-4.2 206.7 -14 196.7Z" fill="#eca81c" opacity="0.95"/>
<path d="M-42 219.72Q-14 227.7 14 219.72" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-14 194.7v-9" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-14 185.7l10 3l-10 3.6Z" fill="#e8455c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="-14" cy="194.7" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-32" cy="509" rx="26.4" ry="4.8" fill="#46346e" opacity="0.34"/>
<path d="M-40 472L-72.8 511" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-40 472L-72.8 511" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-72.8 512v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-72.8 512v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-40 472L-7.2 511" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-40 472L-7.2 511" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-7.2 512v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-7.2 512v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-40 472Q-48 490 -60 508Q-40 512 -20 508Q-32 490 -40 472Z" fill="#eca81c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-40 474Q-37.6 490 -30.4 509.4L-25.2 508.8Q-34.4 490 -40 474Z" fill="#7a3fb0" opacity="0.95"/>
<path d="M-40 487.8L-46.4 509.6Q-40 511 -35.2 509.4Z" fill="#5a2f50" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-40 472l-4 -6M-40 472l4 -6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1038.4" cy="447" rx="27.7" ry="5" fill="#46346e" opacity="0.34"/>
<path d="M1030 408.2L995.6 449" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1030 408.2L995.6 449" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M995.6 450v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M995.6 450v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1030 408.2L1064.4 449" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1030 408.2L1064.4 449" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.4 450v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.4 450v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1030 408.2Q1021.6 427.1 1009 446Q1030 450 1051 446Q1038.4 427.1 1030 408.2Z" fill="#7a3fb0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1030 410.2Q1032.52 427.1 1040.08 447.4L1045.54 446.8Q1035.88 427.1 1030 410.2Z" fill="#eca81c" opacity="0.95"/>
<path d="M1030 424.8L1023.28 447.6Q1030 449 1035.04 447.4Z" fill="#5a2f50" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1030 408.2l-4 -6M1030 408.2l4 -6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="97.4" cy="599" rx="31.3" ry="6" fill="#46346e" opacity="0.34"/>
<path d="M70 580.4L56 600" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M70 580.4L56 600" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56 601v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56 601v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 580.4L124 600" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 580.4L124 600" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124 601v-4.6" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124 601v-4.6" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M67 581.44L68 596Q90 602 112 596L113 581.44Z" fill="#fff7ec" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M68 590.5Q90 595.5 112 590.5" fill="none" stroke="#e8455c" stroke-width="3.22" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M99.2 581.44L112.2 581.44L111.2 595.6L99.2 598Z" fill="#46346e" opacity="0.2"/>
<path d="M84.02 598.6V586.4Q90 579.1 95.98 586.4V598.6Z" fill="#5a2f50" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M84.02 598V586.4L89.08 583.1Q87.24 593 84.02 598Z" fill="#eca81c" opacity="0.95"/>
<path d="M63 582.44Q80.8 568.1 90 558.4Q99.2 568.1 117 582.44Q90 590.4 63 582.44Z" fill="#7a3fb0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M90 560.4Q83 569.9 71.1 585L77.6 585Q80.6 569.9 90 560.4Z" fill="#eca81c" opacity="0.95"/>
<path d="M90 560.4Q90.8 569.9 88.6 585L95.1 585Q91.1 569.9 90 560.4Z" fill="#eca81c" opacity="0.95"/>
<path d="M90 560.4Q97 569.9 102.4 585L108.9 585Q99.4 569.9 90 560.4Z" fill="#eca81c" opacity="0.95"/>
<path d="M63 582.44Q90 590.4 117 582.44" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 558.4v-9" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 549.4l10 3l-10 3.6Z" fill="#e8455c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="90" cy="558.4" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="300" cy="64" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M298 64V30" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M298 64V30" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="298" cy="30" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="446" cy="60" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M444 60V26" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M444 60V26" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="444" cy="26" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-72" cy="200" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M-74 200V150" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-74 200V150" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-74" cy="150" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="44" cy="206" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M42 206V160" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42 206V160" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="42" cy="160" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-144" cy="240" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M-146 240V168" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-146 240V168" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-146" cy="168" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="990" cy="412" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M988 412V356" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M988 412V356" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="988" cy="356" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1088" cy="432" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M1086 432V372" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1086 432V372" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1086" cy="372" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="54" cy="586" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M52 586V546" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52 586V546" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="52" cy="546" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="130" cy="584" rx="5" ry="1.8" fill="#46346e" opacity="0.34"/>
<path d="M128 584V544" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M128 584V544" fill="none" stroke="#a4672f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="128" cy="544" r="2.6" fill="#ffd85a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M298 30Q371 44 444 26" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M298 30Q371 44 444 26" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-74 150Q-16 173 42 160" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-74 150Q-16 173 42 160" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-220 196Q-183 194 -146 168" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-220 196Q-183 194 -146 168" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M988 356Q1037 378 1086 372" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M988 356Q1037 378 1086 372" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52 546Q90 555 128 544" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52 546Q90 555 128 544" fill="none" stroke="#f4dfb4" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`;

export const OROGAS_FIGURES = {
  'auge-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="841.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M831 168Q843 158 855 168Q843 167.5 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="871.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M861 168Q873 158 885 168Q873 167.5 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 176q-3 14 0 18q9 4 12 -2" fill="none" stroke="#9c8478" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'auge-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="841.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M831 168Q843 158 855 168Q843 167.5 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="871.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M861 168Q873 158 885 168Q873 167.5 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 176q-3 14 0 18q9 4 12 -2" fill="none" stroke="#9c8478" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'auge-3': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M847.6 164Q858 157.4 868.5 164Q858 170.7 847.6 164Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="858" cy="165.3" r="3.4" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="858" cy="165.3" r="1.5" fill="#2b1a10"/>
<circle cx="856.7" cy="164.2" r="1" fill="#fffaf0"/>
<path d="M846.6 164Q858 154.5 869.5 164Q858 163.5 846.6 164Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M847.6 170.7q10.5 2.8 20.9 -0.9" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.6 153.6Q858 147.9 870.5 153.6Q874.7 157.4 875.8 162.1Q866.4 154.5 848.6 156.4Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M854.9 151.7q6.3 -1.9 10.5 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 176q-3 14 0 18q9 4 12 -2" fill="none" stroke="#9c8478" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'bereit-ring': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<circle cx="0" cy="0" r="24" fill="none" stroke="#ffc84a" stroke-width="8" stroke-linejoin="round" opacity="0.45"/>
<circle cx="0" cy="0" r="23" fill="none" stroke="#fff0b0" stroke-width="2.8" stroke-linejoin="round"/>
</svg>`,
  'finger-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M808 203.5Q825.7 200.5 835 203.5Q844 210 835 216.5Q825.7 218.5 808 216.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M810 205.5Q825.7 202.5 834 205.5Q825.7 208 810 208Z" fill="#d9c6b4"/>
<path d="M822.84 204.5q3 6.5 0 11M831.68 204.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M808 217.5Q828.85 214.5 842 217.5Q851 224 842 230.5Q828.85 232.5 808 230.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M810 219.5Q828.85 216.5 841 219.5Q828.85 222 810 222Z" fill="#d9c6b4"/>
<path d="M825.22 218.5q3 6.5 0 11M836.44 218.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M808 231.5Q829.75 228.5 844 231.5Q853 238 844 244.5Q829.75 246.5 808 244.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M810 233.5Q829.75 230.5 843 233.5Q829.75 236 810 236Z" fill="#d9c6b4"/>
<path d="M825.9 232.5q3 6.5 0 11M837.8 232.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M808 245.5Q826.6 242.5 837 245.5Q846 252 837 258.5Q826.6 260.5 808 258.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M810 247.5Q826.6 244.5 836 247.5Q826.6 250 810 250Z" fill="#d9c6b4"/>
<path d="M823.52 246.5q3 6.5 0 11M833.04 246.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'finger-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M819 209.5Q834.9 206.5 842 209.5Q851 216 842 222.5Q834.9 224.5 819 222.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M821 211.5Q834.9 208.5 841 211.5Q834.9 214 821 214Z" fill="#d9c6b4"/>
<path d="M832.48 210.5q3 6.5 0 11M839.96 210.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M819 223.5Q837.15 220.5 847 223.5Q856 230 847 236.5Q837.15 238.5 819 236.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M821 225.5Q837.15 222.5 846 225.5Q837.15 228 821 228Z" fill="#d9c6b4"/>
<path d="M834.18 224.5q3 6.5 0 11M843.36 224.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M819 237.5Q835.35 234.5 843 237.5Q852 244 843 250.5Q835.35 252.5 819 250.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M821 239.5Q835.35 236.5 842 239.5Q835.35 242 821 242Z" fill="#d9c6b4"/>
<path d="M832.82 238.5q3 6.5 0 11M840.64 238.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'flamme': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z" fill="#ff7a1f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z" fill="#ffb02e"/>
<path d="M-3 0Q-4 -8 1 -12Q5 -6 3 0Z" fill="#fff0a0"/>
</svg>`,
  'funkel': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M0 -6Q0.8 -0.8 6 0Q0.8 0.8 0 6Q-0.8 0.8 -6 0Q-0.8 -0.8 0 -6Z" fill="#fff3b8"/>
</svg>`,
  'gesicht': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M795 296V252Q806 226 832 220L886 220Q912 228 921 254V296Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M795 296V254Q804 234 828 224Q846 262 880 268Q902 262 914 244Q921 250 921 262V296Z" fill="#67743d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M836 296Q846 268 870 266Q896 272 900 296Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M828 227Q846 264 880 269Q902 264 913 246" fill="none" stroke="#f2c14e" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M826.1 240C825.8 241.5 819.6 242.5 817.4 244C815.1 245.4 814.4 248.3 812.4 248.6C810.3 248.9 808 246.4 805 245.5C802 244.7 795.8 245.1 794.5 243.6C793.2 242.2 795.6 238.9 797 237C798.4 235.1 800.6 232.9 803.1 232.3C805.5 231.6 809.2 232.7 811.9 233.2C814.5 233.7 816.6 234 819 235.1C821.4 236.3 826.4 238.5 826.1 240Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="810.9" cy="239.1" r="1.3" fill="#b0bd66"/>
<circle cx="813.6" cy="237.9" r="2" fill="#b0bd66"/>
<circle cx="816.4" cy="238.5" r="1.9" fill="#b0bd66"/>
<circle cx="806.4" cy="237" r="1.7" fill="#b0bd66"/>
<path d="M922.2 238C921.9 239.7 917.6 241.5 915.5 242.6C913.4 243.6 911.4 244.3 909.5 244.4C907.6 244.5 905.7 243.6 904.1 243C902.4 242.3 900.6 241.5 899.5 240.2C898.5 239 896.8 236.4 897.6 235.2C898.4 234.1 901.9 234.3 904.1 233.1C906.2 231.8 908.4 227.7 910.5 227.6C912.7 227.5 915.2 230.7 917.1 232.4C919.1 234.2 922.4 236.3 922.2 238Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="910.5" cy="234.9" r="1.6" fill="#b0bd66"/>
<circle cx="911.1" cy="234.5" r="1.7" fill="#b0bd66"/>
<circle cx="911.2" cy="236.3" r="1.7" fill="#b0bd66"/>
<circle cx="911.1" cy="234.3" r="2.2" fill="#b0bd66"/>
<path d="M839.3 144C839.6 147.4 838.2 152.2 836.1 154.6C833.9 157 829.7 157.8 826.4 158.3C823.1 158.9 819 159.6 816.3 158.1C813.6 156.5 811.4 152.5 810.2 149.3C809.1 146 808.3 141.6 809.3 138.4C810.3 135.2 813.5 131.6 816.3 130C819.2 128.5 823.4 128.6 826.5 129.3C829.5 130.1 832.6 132.1 834.7 134.5C836.9 137 839.1 140.6 839.3 144Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M833.3 147C831.5 132 813.5 134.3 816.5 145.5C819.5 153 827 148.5 824 144" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M815.8 136.5q6.8 -5.1 13.5 -1.2" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907.8 144C908 147.3 905.7 151.5 903.5 154.1C901.3 156.8 897.8 159.2 894.7 159.8C891.5 160.4 887.4 159.4 884.5 157.7C881.5 156 878.2 152.9 877.1 149.7C876 146.5 876.8 142 877.9 138.6C879.1 135.2 881.2 131.1 884 129.5C886.8 127.8 891.5 127.8 894.6 128.6C897.7 129.5 900.5 132 902.7 134.6C904.9 137.2 907.7 140.7 907.8 144Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M882.7 147C884.5 132 902.5 134.3 899.5 145.5C896.5 153 889 148.5 892 144" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883.8 136.5q6.8 -5.1 13.5 -1.2" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M827.2 166C827.1 169.2 825.6 172.8 823.6 175.4C821.7 177.9 818.5 180.7 815.6 181.3C812.6 181.9 808.3 180.8 805.8 179.1C803.3 177.3 801.5 173.8 800.5 170.8C799.5 167.7 798.8 163.8 799.8 161C800.7 158.1 803.6 155.4 806.3 153.7C808.9 152.1 812.5 150.9 815.5 151.2C818.5 151.6 822.4 153.5 824.4 156C826.3 158.5 827.3 162.8 827.2 166Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M821.7 168.8C820 154.8 803.2 156.9 806 167.4C808.8 174.4 815.8 170.2 813 166" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M805.3 159q6.3 -4.8 12.6 -1.1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M918.1 166C917.9 169.2 915.5 172.7 913.3 175.1C911.2 177.5 908.3 180.1 905.4 180.5C902.6 181 898.9 179.5 896.5 177.8C894 176.2 892 173.5 890.8 170.7C889.6 167.8 888.4 163.5 889.3 160.8C890.3 158 893.9 155.6 896.5 154.2C899.2 152.8 902.3 152.2 905.3 152.5C908.2 152.8 912.2 153.7 914.4 156C916.5 158.2 918.3 162.8 918.1 166Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M894.3 168.8C896 154.8 912.8 156.9 910 167.4C907.2 174.4 900.2 170.2 903 166" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M895.3 159q6.3 -4.8 12.6 -1.1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M821.7 190C821.6 192.9 819.3 196.2 817.4 198.3C815.5 200.4 812.8 201.9 810.1 202.5C807.4 203.2 803.6 203.7 801.2 202.4C798.8 201.1 796.4 197.6 795.5 194.8C794.6 191.9 794.8 188.1 795.8 185.3C796.8 182.6 799.1 179.5 801.5 178.1C803.9 176.7 807.4 176.3 810.2 176.8C813 177.3 816.2 178.9 818.1 181.1C820 183.3 821.8 187.1 821.7 190Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M816.1 192.6C814.5 179.6 798.9 181.6 801.5 191.3C804.1 197.8 810.6 193.9 808 190" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M800.9 183.5q5.9 -4.4 11.7 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M918 190C918.1 193 918.2 197 916.6 199.4C915 201.7 911.2 203.7 908.4 204.1C905.5 204.4 902 203.2 899.6 201.6C897.2 200 894.8 197.3 893.9 194.6C892.9 191.9 892.8 187.9 893.8 185.3C894.8 182.8 897.6 180.6 900 179.1C902.4 177.5 905.7 175.7 908.3 176.1C911 176.4 914.5 178.8 916.1 181.1C917.7 183.5 917.9 187 918 190Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M897.9 192.6C899.5 179.6 915.1 181.6 912.5 191.3C909.9 197.8 903.4 193.9 906 190" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898.9 183.5q5.9 -4.4 11.7 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M824.2 212C824.2 214.8 824.3 218.6 822.8 220.6C821.3 222.7 817.7 223.8 815.1 224.3C812.4 224.8 808.9 224.8 806.7 223.4C804.6 222.1 803 218.7 802.2 216.1C801.5 213.5 801.4 210.4 802.1 207.8C802.9 205.3 804.8 202.1 806.9 200.9C809 199.7 812.3 200.1 814.9 200.6C817.5 201 821 201.6 822.6 203.6C824.1 205.5 824.1 209.2 824.2 212Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M820.4 214.4C819 202.4 804.6 204.2 807 213.2C809.4 219.2 815.4 215.6 813 212" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806.4 206q5.4 -4.1 10.8 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857.3 128C857.3 131.1 854.9 134.9 852.7 137.5C850.6 140 847.6 142.7 844.6 143.4C841.5 144.2 837.2 143.4 834.4 141.7C831.7 140.1 829.1 136.6 827.9 133.4C826.8 130.2 826.5 125.7 827.6 122.5C828.6 119.2 831.4 115.7 834.3 114C837.1 112.3 841.6 111.5 844.6 112.2C847.7 113 850.5 116 852.6 118.6C854.7 121.3 857.3 124.9 857.3 128Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M851.3 131C849.5 116 831.5 118.3 834.5 129.5C837.5 137 845 132.5 842 128" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M833.8 120.5q6.8 -5.1 13.5 -1.2" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M889.8 128C889.8 131.5 887.8 135.7 885.6 138.2C883.3 140.7 879.6 142.5 876.5 142.9C873.4 143.3 869.8 142.3 867 140.7C864.3 139.1 861.3 136.4 860 133.4C858.7 130.3 858.1 125.4 859.2 122.4C860.4 119.3 864 116.8 866.9 115.1C869.8 113.5 873.4 112.3 876.6 112.7C879.8 113 883.8 114.9 886 117.4C888.2 120 889.9 124.5 889.8 128Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M864.7 131C866.5 116 884.5 118.3 881.5 129.5C878.5 137 871 132.5 874 128" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.8 120.5q6.8 -5.1 13.5 -1.2" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M825 162Q824 128 858 127Q892 128 891 162Q894 198 874 212H842Q822 198 825 162Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M829 156Q830 131 856 130Q872 132 878 138Q850 138 840 152Q834 170 830 188Q824 170 829 156Z" fill="#d9c6b4"/>
<path d="M844 143q14 -4 28 0M848 148q10 -3 20 0M880 138l4 8l-2 6" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="843" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="841.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M831 168Q843 158 855 168Q843 167.5 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#f6e8cd" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="3.6" fill="#718a3a" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="873" cy="169.4" r="1.6" fill="#2b1a10"/>
<circle cx="871.6" cy="168.2" r="1" fill="#fffaf0"/>
<path d="M861 168Q873 158 885 168Q873 167.5 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854 162Q853 176 847 185Q846 194 858 194Q870 194 869 185Q863 176 862 162" fill="#d9c6b4" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M860 168Q863 178 867 186Q866 191 859 192Q865 184 860 168Z" fill="#c4ae9d"/>
<path d="M824 190Q810 228 828 250Q828 276 852 278Q862 294 876 274Q900 266 892 244Q908 222 892 188Q858 208 824 190Z" fill="#bcab9d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M843.5 220C843.7 222.4 842.3 225.7 840.7 227.7C839.1 229.6 836.3 231.5 834 231.8C831.7 232.1 829 230.6 826.9 229.4C824.7 228.1 822.2 226.4 821.2 224.1C820.3 221.9 820.2 218.2 821 215.8C821.9 213.4 824.2 211 826.4 209.8C828.5 208.5 831.7 207.8 834 208.3C836.2 208.9 838.2 211.2 839.8 213.1C841.4 215.1 843.3 217.6 843.5 220Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M838.8 222.2C837.5 211.2 824.3 212.9 826.5 221.1C828.7 226.6 834.2 223.3 832 220" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M826 214.5q5 -3.7 9.9 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M895.6 220C895.6 222.4 893.8 225.3 892.2 227.2C890.6 229.1 888.2 230.7 885.9 231.1C883.6 231.6 880.4 231.3 878.5 230.1C876.6 228.8 875.2 225.9 874.5 223.6C873.8 221.3 873.6 218.6 874.2 216.2C874.8 213.8 876.1 210.6 878.1 209.3C880.1 207.9 883.7 207.4 886 208C888.4 208.6 890.5 210.9 892.1 212.9C893.7 214.9 895.6 217.6 895.6 220Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M877.2 222.2C878.5 211.2 891.7 212.9 889.5 221.1C887.3 226.6 881.8 223.3 884 220" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878 214.5q5 -3.7 9.9 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.5 228C861.6 230.7 860.4 234.5 858.7 236.5C857 238.6 853.7 240 851.1 240.5C848.5 240.9 845.1 240.5 842.9 239.2C840.6 237.8 838.5 234.9 837.7 232.3C836.9 229.8 837.2 226.4 838 223.8C838.8 221.1 840.4 217.7 842.6 216.3C844.8 215 848.5 215.2 851 215.8C853.6 216.4 856.2 218.1 858 220.1C859.7 222.1 861.4 225.3 861.5 228Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M856.4 230.4C855 218.4 840.6 220.2 843 229.2C845.4 235.2 851.4 231.6 849 228" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M842.4 222q5.4 -4.1 10.8 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M881.4 230C881.4 232.6 879.6 235.7 877.8 237.8C876.1 239.9 873.6 242 871.1 242.6C868.6 243.1 865.2 242.4 862.9 241.1C860.6 239.7 858.2 237 857.4 234.4C856.6 231.9 857 228.3 858 225.8C858.9 223.3 861.1 220.9 863.3 219.6C865.5 218.3 868.6 217.4 871 217.9C873.4 218.3 875.9 220.4 877.7 222.4C879.4 224.4 881.4 227.4 881.4 230Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M861.6 232.4C863 220.4 877.4 222.2 875 231.2C872.6 237.2 866.6 233.6 869 230" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862.4 224q5.4 -4.1 10.8 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M847.9 244C847.9 246.5 847 249.5 845.5 251.5C844 253.5 841.4 255.6 839 256C836.7 256.5 833.6 255.4 831.4 254.1C829.3 252.8 826.9 250.4 826.2 248.1C825.5 245.8 826.5 242.7 827.4 240.3C828.3 238 829.6 235.2 831.5 234C833.4 232.8 836.5 232.6 838.8 233C841.2 233.4 844.1 234.5 845.6 236.4C847.2 238.2 847.9 241.5 847.9 244Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M843.8 246.2C842.5 235.2 829.3 236.9 831.5 245.1C833.7 250.6 839.2 247.3 837 244" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M831 238.5q5 -3.7 9.9 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890.9 246C890.9 248.5 889.8 251.3 888.3 253.3C886.8 255.3 884.2 257.4 882 257.8C879.7 258.1 876.8 256.8 874.8 255.5C872.7 254.2 870.2 252.3 869.4 250C868.6 247.8 869 244.4 869.9 242.1C870.7 239.8 872.6 237.3 874.6 236.2C876.6 235.1 879.4 235 881.8 235.4C884.1 235.8 887.1 236.7 888.6 238.4C890.1 240.2 891 243.5 890.9 246Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M873.2 248.2C874.5 237.2 887.7 238.9 885.5 247.1C883.3 252.6 877.8 249.3 880 246" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M874 240.5q5 -3.7 9.9 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M869.1 252C869.2 254.8 869.3 258.5 867.9 260.7C866.4 262.8 862.9 264.5 860.2 265C857.5 265.4 853.9 264.9 851.7 263.5C849.5 262 847.5 258.9 846.8 256.3C846.1 253.7 846.7 250.5 847.6 248C848.5 245.5 850 242.7 852.1 241.2C854.2 239.8 857.6 238.6 860.2 239C862.7 239.4 866 241.5 867.5 243.6C869 245.8 869 249.2 869.1 252Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M850.6 254.4C852 242.4 866.4 244.2 864 253.2C861.6 259.2 855.6 255.6 858 252" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M851.4 246q5.4 -4.1 10.8 -1" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858.3 268C858.2 270.2 857.8 272.9 856.5 274.6C855.3 276.3 852.8 277.7 850.7 278.2C848.6 278.6 845.6 278.5 843.9 277.3C842.1 276.2 841 273.5 840.3 271.3C839.6 269.2 838.8 266.4 839.5 264.4C840.1 262.3 842.2 260.1 844.1 259C845.9 257.9 848.6 257.4 850.7 257.7C852.8 258.1 855.4 259.5 856.7 261.2C858 262.9 858.3 265.8 858.3 268Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M855.2 270C854 260 842 261.5 844 269C846 274 851 271 849 268" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.5 263q4.5 -3.4 9 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M877.5 268C877.6 270 876.4 272.7 875.1 274.3C873.8 275.8 871.5 276.9 869.5 277.2C867.6 277.4 865.2 277 863.6 276C862 275 860.3 273 859.7 271.2C859.1 269.3 859.3 266.8 860 264.9C860.6 263 861.9 260.8 863.5 259.8C865.1 258.8 867.7 258.5 869.5 258.9C871.4 259.3 873.3 260.7 874.6 262.2C875.9 263.7 877.4 266 877.5 268Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.4 269.8C863.5 260.8 874.3 262.2 872.5 268.9C870.7 273.4 866.2 270.7 868 268" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 263.5q4.1 -3.1 8.1 -0.7" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M864 258C864.1 259.6 866.1 261.9 864.8 262.9C863.5 263.9 859 263.6 856 264C852.9 264.3 849.1 265.4 846.6 264.9C844.2 264.3 841.8 262.1 841.1 260.5C840.3 259 841.4 257.3 842.2 255.7C843 254 843.8 251.2 846.1 250.6C848.4 250.1 852.9 251.9 855.9 252.3C858.8 252.8 862.7 252.5 864 253.5C865.4 254.4 863.8 256.4 864 258Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="847.1" cy="256.2" r="1.3" fill="#b0bd66"/>
<circle cx="855.1" cy="257.2" r="1.4" fill="#b0bd66"/>
<circle cx="861.1" cy="255.6" r="1.3" fill="#b0bd66"/>
<circle cx="848.2" cy="257.9" r="1.8" fill="#b0bd66"/>
<path d="M894.4 234C894.9 235.1 896.5 237.4 895.6 238C894.7 238.6 891.1 237.5 889.1 237.7C887 237.9 884.7 239.6 883.1 239.3C881.5 239 879.9 237.2 879.3 236C878.7 234.8 878.6 233 879.5 232.1C880.4 231.1 882.9 231.1 884.6 230.4C886.4 229.6 888.5 227.5 889.8 227.7C891.1 227.9 891.8 230.5 892.6 231.6C893.4 232.6 893.9 232.9 894.4 234Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="889.3" cy="232.3" r="1.8" fill="#b0bd66"/>
<circle cx="885.9" cy="231.7" r="1.5" fill="#b0bd66"/>
<circle cx="890.2" cy="232.4" r="1.6" fill="#b0bd66"/>
<circle cx="888.3" cy="231.8" r="2.1" fill="#b0bd66"/>
<path d="M836 210C836.6 211.1 836.9 213.2 835.9 214.1C834.8 215.1 831.7 215.4 829.6 215.6C827.5 215.7 824.7 215.9 823.2 215.2C821.7 214.6 821.1 212.8 820.7 211.7C820.3 210.5 820.1 209.2 820.7 208.3C821.4 207.5 823.4 206.9 824.8 206.5C826.2 206.2 827.8 206.3 829 206.5C830.2 206.7 831 207.2 832.2 207.8C833.4 208.4 835.4 208.9 836 210Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="832.8" cy="207.7" r="1.3" fill="#b0bd66"/>
<circle cx="827" cy="209" r="1.6" fill="#b0bd66"/>
<circle cx="832.1" cy="209.3" r="2" fill="#b0bd66"/>
<circle cx="832.2" cy="209.6" r="1.6" fill="#b0bd66"/>
<path d="M849 208Q858 213 867 208" fill="none" stroke="#5a3a30" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 195Q843 190 833 202Q825 210 816 200Q812 192 819 191Q806 194 812 209Q825 223 840 209Q849 205 858 205Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M854 199Q840 200 828 212" fill="none" stroke="#8a7469" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858 195Q873 190 883 202Q891 210 900 200Q904 192 897 191Q910 194 904 209Q891 223 876 209Q867 205 858 205Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M862 199Q876 200 888 212" fill="none" stroke="#8a7469" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M824 143Q858 126 892 143L891 134Q858 115 825 134Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="832.8" cy="137.7" r="1.7" fill="#a8761f"/>
<circle cx="841.2" cy="133.1" r="1.7" fill="#a8761f"/>
<circle cx="849.6" cy="130.3" r="1.7" fill="#a8761f"/>
<circle cx="858" cy="129.4" r="1.7" fill="#a8761f"/>
<circle cx="866.4" cy="130.3" r="1.7" fill="#a8761f"/>
<circle cx="874.8" cy="133.1" r="1.7" fill="#a8761f"/>
<circle cx="883.2" cy="137.7" r="1.7" fill="#a8761f"/>
<path d="M850 119q-2 -11 -12 -11q0 10 12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M843.6 119.8q-2 -11 -12 -11q0 10 12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M837.2 122.2q-2 -11 -12 -11q0 10 12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M830.8 126.2q-2 -11 -12 -11q0 10 12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M824.4 131.8q-2 -11 -12 -11q0 10 12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M818 139q-2 -11 -12 -11q0 10 12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M866 119q2 -11 12 -11q0 10 -12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M872.4 119.8q2 -11 12 -11q0 10 -12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M878.8 122.2q2 -11 12 -11q0 10 -12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M885.2 126.2q2 -11 12 -11q0 10 -12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M891.6 131.8q2 -11 12 -11q0 10 -12 11Z" fill="#8c9e4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M898 139q2 -11 12 -11q0 10 -12 11Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="834.6" cy="122" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="832.1" cy="125.4" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="828.1" cy="124.1" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="828.1" cy="119.9" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="832.1" cy="118.6" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="831" cy="122" r="2.1" fill="#f2c14e"/>
<circle cx="825.6" cy="135" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="823.1" cy="138.4" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="819.1" cy="137.1" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="819.1" cy="132.9" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="823.1" cy="131.6" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="822" cy="135" r="2.1" fill="#f2c14e"/>
<circle cx="894.6" cy="128" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="892.1" cy="131.4" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="888.1" cy="130.1" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="888.1" cy="125.9" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="892.1" cy="124.6" r="2.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="891" cy="128" r="2.1" fill="#f2c14e"/>
<circle cx="808" cy="252" r="9" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M805 257Q808 250 812 246M807 252l-3 -3M809 250l4 1" fill="none" stroke="#8a5a1e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 298Q906 240 908 176" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 298Q906 240 908 176" fill="none" stroke="#b39c8c" stroke-width="6.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 178C892 176 890 150 908 148C924 148 926 168 912 171C903 171 903 159 912 159" fill="none" stroke="#2b1a10" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 178C892 176 890 150 908 148C924 148 926 168 912 171C903 171 903 159 912 159" fill="none" stroke="#b39c8c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M914 280Q900 264 912 246Q920 232 904 220" fill="none" stroke="#8c9e4c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 262q4 -8 11 -6q-3 8 -11 6Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M916 236q4 -8 11 -6q-3 8 -11 6Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M902 218q4 -8 11 -6q-3 8 -11 6Z" fill="#b0bd66" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M913.7 151C913.3 151.7 911.9 152.1 910.9 152.8C909.9 153.5 909.4 154.7 907.6 155.2C905.9 155.6 901.5 156 900.1 155.5C898.8 155 899.5 152.9 899.5 152C899.6 151.1 900.1 150.9 900.3 150.1C900.6 149.3 899.7 147.6 900.9 147.1C902.1 146.5 905.7 146.5 907.7 146.7C909.8 146.9 912.2 147.6 913.2 148.3C914.1 149.1 914.1 150.3 913.7 151Z" fill="#8c9e4c" stroke="#56632c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="908.6" cy="150.9" r="2.1" fill="#b0bd66"/>
<circle cx="904.1" cy="150" r="1.9" fill="#b0bd66"/>
<circle cx="907.6" cy="149.9" r="2" fill="#b0bd66"/>
<circle cx="911.4" cy="150.5" r="1.5" fill="#b0bd66"/>
<path d="M920 232H904Q899.6 238 904 244H920Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M920 246H904Q899.2 252 904 258H920Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M920 260H904Q899.6 266 904 272H920Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M790 243.5Q807.7 240.5 817 243.5Q826 250 817 256.5Q807.7 258.5 790 256.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M792 245.5Q807.7 242.5 816 245.5Q807.7 248 792 248Z" fill="#d9c6b4"/>
<path d="M804.84 244.5q3 6.5 0 11M813.68 244.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 257.5Q809.5 254.5 821 257.5Q830 264 821 270.5Q809.5 272.5 790 270.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M792 259.5Q809.5 256.5 820 259.5Q809.5 262 792 262Z" fill="#d9c6b4"/>
<path d="M806.2 258.5q3 6.5 0 11M816.4 258.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 271.5Q808.15 268.5 818 271.5Q827 278 818 284.5Q808.15 286.5 790 284.5Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M792 273.5Q808.15 270.5 817 273.5Q808.15 276 792 276Z" fill="#d9c6b4"/>
<path d="M805.18 272.5q3 6.5 0 11M814.36 272.5q3 6.5 0 11" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'kiesel': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-4 1L-2 -4L4 -3L5 3L0 5Z" fill="#cdb9e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M7 -9l4 1l-1 4l-4 -1z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  'klopfstern': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M0 -15L4 -5L15 0L4 5L0 15L-4 5L-15 0L-4 -5Z" fill="#fff0b0" stroke="#b98526" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'lid-0': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M831 168Q843 158 855 168Q843 171 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M861 168Q873 158 885 168Q873 171 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'lid-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M831 168Q843 158 855 168Q843 171 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M861 168Q873 158 885 168Q873 171 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'lid-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M832 168Q843 161 854 168Q843 175 832 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M831 168Q843 158 855 168Q843 171 831 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M832 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.9 157Q843 151 829.8 157Q825.4 161 824.3 166Q834.2 158 852.9 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M846.3 155q-6.6 -2 -11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 168Q873 161 884 168Q873 175 862 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M861 168Q873 158 885 168Q873 171 861 168Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M862 175q11 3 22 -1" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.1 157Q873 151 886.2 157Q890.6 161 891.7 166Q881.8 158 863.1 160Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M869.7 155q6.6 -2 11 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'lid-3': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M847.6 164Q858 157.4 868.5 164Q858 170.7 847.6 164Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M846.6 164Q858 154.5 869.5 164Q858 166.9 846.6 164Z" fill="#d9c6b4" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M847.6 170.7q10.5 2.8 20.9 -0.9" fill="none" stroke="#9c8478" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.6 153.6Q858 147.9 870.5 153.6Q874.7 157.4 875.8 162.1Q866.4 154.5 848.6 156.4Z" fill="#d8cabb" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M854.9 151.7q6.3 -1.9 10.5 1" fill="none" stroke="#8c9e4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'liegt-anemor': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M803.3 364.3L921.3 374.1L938.5 384.6L816.4 376.4Z" fill="#7a4472" opacity="0.42"/>
<path d="M800.7 348L836.7 350L875 355.2L920.7 358L919.4 373L865.3 370.5L825.8 365.2L799.3 364Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M803.6 349.3L917.6 358.8L917.3 362.8L803.2 353.3Z" fill="#97685a"/>
<path d="M802.7 359.2L916.8 368.7L916.4 372.7L802.4 363.2Z" fill="#4a2e38"/>
<path d="M813.9516406154283 357.16263671795235Q835.7508635604388 361.98963727473466 850.4830454798537 359.2034542417551M869.4339090402925 363.79309151648977Q890.2491364395612 360.51036272526534 905.965313904718 365.83390904029255" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M801.9 345.1L817.9 346.4L816 368.4L800.1 367Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M803.7 347.3L815.7 348.3L815.4 351.3L803.5 350.3Z" fill="#fff6e0"/>
<path d="M811.5 350.9L815.4 351.3L814.2 366.2L810.2 365.9Z" fill="#c7ad88"/>
<path d="M904 353.6L919.9 355L918.1 376.9L902.1 375.6Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M905.8 355.8L917.8 356.8L917.5 359.8L905.6 358.8Z" fill="#fff6e0"/>
<path d="M913.5 359.4L917.5 359.8L916.3 374.7L912.3 374.4Z" fill="#c7ad88"/>
<circle cx="860" cy="361" r="17" fill="#7fd6ae" opacity="0.3"/>
<circle cx="860" cy="361" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="860" cy="361" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M853 358H862Q867 358 865 354M853 363H865Q869 364 866 367M855 353H859" fill="none" stroke="#7fd6ae" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M853 358H862Q867 358 865 354M853 363H865Q869 364 866 367M855 353H859" fill="none" stroke="#7fd6ae" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'liegt-brontar': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M852.9 393.6L957.1 346.5L977.2 347.2L870.2 397.9Z" fill="#7a4472" opacity="0.42"/>
<path d="M842.7 380.7L874.1 365.4L908.8 351.9L948.7 332.7L954.9 346.4L908 369.8L872.2 383.8L849.3 395.3Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M845.8 380.4L946.4 334.9L948 338.5L847.5 384Z" fill="#97685a"/>
<path d="M850 389.5L950.5 344L952.2 347.6L851.6 393.1Z" fill="#4a2e38"/>
<path d="M858.7533585231071 382.22489425368735Q879.0375226599241 376.3328625406658 890.1074924466919 366.929045819778M908.3050151066161 361.98190836044387Q924.2624773400759 349.2671374593342 939.659149030201 346.6860599265346" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M842.4 377.6L856.9 371L866 391L851.4 397.6Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M845 378.6L856 373.6L857.2 376.3L846.3 381.3Z" fill="#fff6e0"/>
<path d="M853.5 378L857.2 376.3L863.4 390L859.7 391.7Z" fill="#c7ad88"/>
<path d="M932 337L946.6 330.4L955.6 350.4L941.1 357Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M934.6 338L945.6 333L946.8 335.8L935.9 340.7Z" fill="#fff6e0"/>
<path d="M943.1 337.4L946.8 335.8L953 349.4L949.3 351.1Z" fill="#c7ad88"/>
<circle cx="899" cy="364" r="17" fill="#ffd23f" opacity="0.3"/>
<circle cx="899" cy="364" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="899" cy="364" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M902 355L894 365H899L896 373L905 362H900Z" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M902 355L894 365H899L896 373L905 362H900Z" fill="none" stroke="#ffd23f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'liegt-chionea': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M814.5 446.6L912.6 464.2L928.7 476.3L826.3 459.9Z" fill="#7a4472" opacity="0.42"/>
<path d="M813.4 430.1L843.6 434.5L875.2 442.3L913.4 448.1L910.8 462.9L865.4 456.8L832.8 448.8L810.6 445.9Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M816.2 431.6L910.3 448.6L909.6 452.5L815.5 435.6Z" fill="#97685a"/>
<path d="M814.4 441.5L908.5 458.4L907.8 462.4L813.7 445.4Z" fill="#4a2e38"/>
<path d="M825.7785665356317 440.48014197641373Q841.4685410050542 446.35254997192106 854.1771529983153 444.5758166760263M869.6456940033695 450.4083666479474Q887.5314589949458 448.5474500280789 898.044280466053 454.50404134755996" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M814.9 427.4L830.7 430.2L826.8 451.8L811 449Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M816.5 429.7L828.4 431.8L827.8 434.8L816 432.6Z" fill="#fff6e0"/>
<path d="M823.9 434L827.8 434.8L825.2 449.5L821.2 448.8Z" fill="#c7ad88"/>
<path d="M897.2 442.2L913 445L909.1 466.6L893.3 463.8Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M898.8 444.5L910.6 446.6L910.1 449.6L898.3 447.4Z" fill="#fff6e0"/>
<path d="M906.2 448.9L910.1 449.6L907.5 464.3L903.5 463.6Z" fill="#c7ad88"/>
<circle cx="862" cy="447" r="17" fill="#bfeaff" opacity="0.3"/>
<circle cx="862" cy="447" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="862" cy="447" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M862 439V455M855 443L869 451M869 443L855 451" fill="none" stroke="#bfeaff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M862 439V455M855 443L869 451M869 443L855 451" fill="none" stroke="#bfeaff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'liegt-pyrrheus': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M877.2 417.2L985.3 399.6L1004.5 405.5L892.8 425.8Z" fill="#7a4472" opacity="0.42"/>
<path d="M870.7 402.1L903.5 395.7L939.1 391.9L980.7 384.1L983.1 398.9L934 409L897.3 412.9L873.3 417.9Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M873.8 402.6L977.9 385.6L978.6 389.5L874.5 406.6Z" fill="#97685a"/>
<path d="M875.4 412.5L979.5 395.4L980.2 399.4L876.1 416.4Z" fill="#4a2e38"/>
<path d="M885.8162441605685 407.7391600464524Q905.4844657043316 407.5606237486933 918.0385114318896 401.4531254171022M936.122977136221 401.5337491657955Q954.0155342956684 393.53937625130675 968.3452444075419 395.24771453644536" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871.2 399L887 396.4L890.6 418.1L874.8 420.7Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M873.5 400.6L885.3 398.7L885.8 401.7L874 403.6Z" fill="#fff6e0"/>
<path d="M881.9 402.3L885.8 401.7L888.3 416.5L884.3 417.1Z" fill="#c7ad88"/>
<path d="M963.4 383.9L979.2 381.3L982.8 403L967 405.6Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M965.7 385.5L977.6 383.6L978.1 386.6L966.2 388.5Z" fill="#fff6e0"/>
<path d="M974.1 387.2L978.1 386.6L980.5 401.4L976.5 402Z" fill="#c7ad88"/>
<circle cx="927" cy="401" r="17" fill="#ff8a48" opacity="0.3"/>
<circle cx="927" cy="401" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="927" cy="401" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M927 393Q935 400 932 405Q930 409 927 409Q921 408 921 402Q924 403 925 399Q928 397 927 393Z" fill="none" stroke="#ff8a48" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M927 393Q935 400 932 405Q930 409 927 409Q921 408 921 402Q924 403 925 399Q928 397 927 393Z" fill="none" stroke="#ff8a48" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'liegt-selandra': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M886.7 508.5L986.7 524.2L1003.1 535.9L898.8 521.6Z" fill="#7a4472" opacity="0.42"/>
<path d="M885.2 492.1L916 495.9L948.3 503L987.2 508.1L984.9 522.9L938.7 517.7L905.4 510.4L882.8 507.9Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M888 493.5L984.1 508.6L983.5 512.6L887.4 497.5Z" fill="#97685a"/>
<path d="M886.5 503.4L982.6 518.5L982 522.5L885.9 507.4Z" fill="#4a2e38"/>
<path d="M897.8308733694352 502.16954876383295Q914.1350966934643 507.7637585791647 926.9949677688453 505.7320804736118M942.8500644623095 511.2558390527764Q960.9649033065357 509.0362414208353 972.0141588617196 514.8183707625553" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M886.7 489.3L902.5 491.8L899.1 513.5L883.3 511Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M888.4 491.6L900.2 493.4L899.7 496.4L887.9 494.5Z" fill="#fff6e0"/>
<path d="M895.8 495.8L899.7 496.4L897.4 511.2L893.5 510.6Z" fill="#c7ad88"/>
<path d="M970.9 502.5L986.7 505L983.3 526.7L967.5 524.2Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M972.6 504.8L984.4 506.6L984 509.6L972.1 507.7Z" fill="#fff6e0"/>
<path d="M980 509L984 509.6L981.6 524.4L977.7 523.8Z" fill="#c7ad88"/>
<circle cx="935" cy="508" r="17" fill="#c9a8f0" opacity="0.3"/>
<circle cx="935" cy="508" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="935" cy="508" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M938 500Q927 502 928 509Q930 517 940 515Q933 512 934 507Q934 503 938 500Z" fill="none" stroke="#c9a8f0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M938 500Q927 502 928 509Q930 517 940 515Q933 512 934 507Q934 503 938 500Z" fill="none" stroke="#c9a8f0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'riegel-anemor': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 138L928 138L946 147L808 149Z" fill="#7a4472" opacity="0.42"/>
<path d="M790 122L830.8 121L874.3 123L926 122L926 137L864.8 139L819.9 137L790 138Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M793 123L923 123L923 127L793 127Z" fill="#97685a"/>
<path d="M793 133L923 133L923 137L793 137Z" fill="#4a2e38"/>
<path d="M804 130Q830.8 133 847.12 129M868.88 132Q892 127 912 131" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M791 119L807 119L807 141L791 141Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M793 121L805 121L805 124L793 124Z" fill="#fff6e0"/>
<path d="M801 124L805 124L805 139L801 139Z" fill="#c7ad88"/>
<path d="M909 119L925 119L925 141L909 141Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M911 121L923 121L923 124L911 124Z" fill="#fff6e0"/>
<path d="M919 124L923 124L923 139L919 139Z" fill="#c7ad88"/>
<circle cx="858" cy="130" r="17" fill="#7fd6ae" opacity="0.3"/>
<circle cx="858" cy="130" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="858" cy="130" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M851 127H860Q865 127 863 123M851 132H863Q867 133 864 136M853 122H857" fill="none" stroke="#7fd6ae" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M851 127H860Q865 127 863 123M851 132H863Q867 133 864 136M853 122H857" fill="none" stroke="#7fd6ae" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'riegel-brontar': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 210L928 210L946 219L808 221Z" fill="#7a4472" opacity="0.42"/>
<path d="M790 194L830.8 193L874.3 195L926 194L926 209L864.8 211L819.9 209L790 210Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M793 195L923 195L923 199L793 199Z" fill="#97685a"/>
<path d="M793 205L923 205L923 209L793 209Z" fill="#4a2e38"/>
<path d="M804 202Q830.8 205 847.12 201M868.88 204Q892 199 912 203" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M791 191L807 191L807 213L791 213Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M793 193L805 193L805 196L793 196Z" fill="#fff6e0"/>
<path d="M801 196L805 196L805 211L801 211Z" fill="#c7ad88"/>
<path d="M909 191L925 191L925 213L909 213Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M911 193L923 193L923 196L911 196Z" fill="#fff6e0"/>
<path d="M919 196L923 196L923 211L919 211Z" fill="#c7ad88"/>
<circle cx="858" cy="202" r="17" fill="#ffd23f" opacity="0.3"/>
<circle cx="858" cy="202" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="858" cy="202" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M861 193L853 203H858L855 211L864 200H859Z" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M861 193L853 203H858L855 211L864 200H859Z" fill="none" stroke="#ffd23f" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'riegel-chionea': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 280L928 280L946 289L808 291Z" fill="#7a4472" opacity="0.42"/>
<path d="M790 264L830.8 263L874.3 265L926 264L926 279L864.8 281L819.9 279L790 280Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M793 265L923 265L923 269L793 269Z" fill="#97685a"/>
<path d="M793 275L923 275L923 279L793 279Z" fill="#4a2e38"/>
<path d="M804 272Q830.8 275 847.12 271M868.88 274Q892 269 912 273" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M791 261L807 261L807 283L791 283Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M793 263L805 263L805 266L793 266Z" fill="#fff6e0"/>
<path d="M801 266L805 266L805 281L801 281Z" fill="#c7ad88"/>
<path d="M909 261L925 261L925 283L909 283Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M911 263L923 263L923 266L911 266Z" fill="#fff6e0"/>
<path d="M919 266L923 266L923 281L919 281Z" fill="#c7ad88"/>
<circle cx="858" cy="272" r="17" fill="#bfeaff" opacity="0.3"/>
<circle cx="858" cy="272" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="858" cy="272" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M858 264V280M851 268L865 276M865 268L851 276" fill="none" stroke="#bfeaff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M858 264V280M851 268L865 276M865 268L851 276" fill="none" stroke="#bfeaff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'riegel-pyrrheus': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 174L928 174L946 183L808 185Z" fill="#7a4472" opacity="0.42"/>
<path d="M790 158L830.8 157L874.3 159L926 158L926 173L864.8 175L819.9 173L790 174Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M793 159L923 159L923 163L793 163Z" fill="#97685a"/>
<path d="M793 169L923 169L923 173L793 173Z" fill="#4a2e38"/>
<path d="M804 166Q830.8 169 847.12 165M868.88 168Q892 163 912 167" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M791 155L807 155L807 177L791 177Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M793 157L805 157L805 160L793 160Z" fill="#fff6e0"/>
<path d="M801 160L805 160L805 175L801 175Z" fill="#c7ad88"/>
<path d="M909 155L925 155L925 177L909 177Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M911 157L923 157L923 160L911 160Z" fill="#fff6e0"/>
<path d="M919 160L923 160L923 175L919 175Z" fill="#c7ad88"/>
<circle cx="858" cy="166" r="17" fill="#ff8a48" opacity="0.3"/>
<circle cx="858" cy="166" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="858" cy="166" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M858 158Q866 165 863 170Q861 174 858 174Q852 173 852 167Q855 168 856 164Q859 162 858 158Z" fill="none" stroke="#ff8a48" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M858 158Q866 165 863 170Q861 174 858 174Q852 173 852 167Q855 168 856 164Q859 162 858 158Z" fill="none" stroke="#ff8a48" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'riegel-selandra': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 245L928 245L946 254L808 256Z" fill="#7a4472" opacity="0.42"/>
<path d="M790 229L830.8 228L874.3 230L926 229L926 244L864.8 246L819.9 244L790 245Z" fill="#6e4a46" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M793 230L923 230L923 234L793 234Z" fill="#97685a"/>
<path d="M793 240L923 240L923 244L793 244Z" fill="#4a2e38"/>
<path d="M804 237Q830.8 240 847.12 236M868.88 239Q892 234 912 238" fill="none" stroke="#4a2e38" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M791 226L807 226L807 248L791 248Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M793 228L805 228L805 231L793 231Z" fill="#fff6e0"/>
<path d="M801 231L805 231L805 246L801 246Z" fill="#c7ad88"/>
<path d="M909 226L925 226L925 248L909 248Z" fill="#e3cba6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M911 228L923 228L923 231L911 231Z" fill="#fff6e0"/>
<path d="M919 231L923 231L923 246L919 246Z" fill="#c7ad88"/>
<circle cx="858" cy="237" r="17" fill="#c9a8f0" opacity="0.3"/>
<circle cx="858" cy="237" r="12" fill="#3a2030" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="858" cy="237" r="9.4" fill="#3a2030" stroke="#c7ad88" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M861 229Q850 231 851 238Q853 246 863 244Q856 241 857 236Q857 232 861 229Z" fill="none" stroke="#c9a8f0" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M861 229Q850 231 851 238Q853 246 863 244Q856 241 857 236Q857 232 861 229Z" fill="none" stroke="#c9a8f0" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'ritzen-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M818 296V116.5" fill="none" stroke="#ffc84a" stroke-width="15.600000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M818 296V116.5" fill="none" stroke="#ffd469" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M818 296V116.5" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898 296V116.5" fill="none" stroke="#ffc84a" stroke-width="15.600000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M898 296V116.5" fill="none" stroke="#ffd469" stroke-width="6.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M898 296V116.5" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.3"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#fff2bc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 296H922" fill="none" stroke="#ffc84a" stroke-width="11.700000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 296H916" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M800 226l3 12l-5 12" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M800 226l3 12l-5 12" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="206" rx="70" ry="112" fill="#ffd469" opacity="0.1"/>
<ellipse cx="858" cy="206" rx="57" ry="104" fill="#ffd469" opacity="0.14"/>
</svg>`,
  'ritzen-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M829 296V109.2" fill="none" stroke="#ffc84a" stroke-width="13.799999999999999" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M829 296V109.2" fill="none" stroke="#ffd469" stroke-width="5.75" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M829 296V109.2" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M887 296V109.2" fill="none" stroke="#ffc84a" stroke-width="13.799999999999999" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M887 296V109.2" fill="none" stroke="#ffd469" stroke-width="5.75" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M887 296V109.2" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.3"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#fff2bc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 296H922" fill="none" stroke="#ffc84a" stroke-width="10.35" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 296H916" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M894 130l3 17l-5 17" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M894 130l3 17l-5 17" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="206" rx="59" ry="112" fill="#ffd469" opacity="0.1"/>
<ellipse cx="858" cy="206" rx="46" ry="104" fill="#ffd469" opacity="0.14"/>
</svg>`,
  'ritzen-3': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M838 296V105.3" fill="none" stroke="#ffc84a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M838 296V105.3" fill="none" stroke="#ffd469" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M838 296V105.3" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878 296V105.3" fill="none" stroke="#ffc84a" stroke-width="12" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M878 296V105.3" fill="none" stroke="#ffd469" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M878 296V105.3" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.3"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#fff2bc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 296H922" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 296H916" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M824 236l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M824 236l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="206" rx="50" ry="112" fill="#ffd469" opacity="0.1"/>
<ellipse cx="858" cy="206" rx="37" ry="104" fill="#ffd469" opacity="0.14"/>
</svg>`,
  'ritzen-4': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M850 296V102.5" fill="none" stroke="#ffc84a" stroke-width="10.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M850 296V102.5" fill="none" stroke="#ffd469" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M850 296V102.5" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866 296V102.5" fill="none" stroke="#ffc84a" stroke-width="10.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M866 296V102.5" fill="none" stroke="#ffd469" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M866 296V102.5" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.3"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#fff2bc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 296H922" fill="none" stroke="#ffc84a" stroke-width="8.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 296H916" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M912 204l3 23l-5 23" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="206" rx="38" ry="112" fill="#ffd469" opacity="0.1"/>
<ellipse cx="858" cy="206" rx="25" ry="104" fill="#ffd469" opacity="0.14"/>
</svg>`,
  'ritzen-5': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M855.5 296V102.1" fill="none" stroke="#ffc84a" stroke-width="9.600000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M855.5 296V102.1" fill="none" stroke="#ffd469" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M855.5 296V102.1" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M860.5 296V102.1" fill="none" stroke="#ffc84a" stroke-width="9.600000000000001" stroke-linejoin="round" stroke-linecap="round" opacity="0.34"/>
<path d="M860.5 296V102.1" fill="none" stroke="#ffd469" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M860.5 296V102.1" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#ffc84a" stroke-width="9" stroke-linejoin="round" stroke-linecap="round" opacity="0.3"/>
<path d="M794 168L802 136L810 124.3L818 116.5L826 110.8L834 106.8L842 104.1L850 102.5L858 102L866 102.5L874 104.1L882 106.8L890 110.8L898 116.5L906 124.3L914 136L922 168" fill="none" stroke="#fff2bc" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794 296H922" fill="none" stroke="#ffc84a" stroke-width="7.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M800 296H916" fill="none" stroke="#fff6c8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffc84a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M806 150l3 20l-5 20" fill="none" stroke="#ffe9a0" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="858" cy="206" rx="32.5" ry="112" fill="#ffd469" opacity="0.1"/>
<ellipse cx="858" cy="206" rx="19.5" ry="104" fill="#ffd469" opacity="0.14"/>
</svg>`,
  'schwebstein': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<ellipse cx="0" cy="0" rx="13" ry="13" fill="#ffd469" opacity="0.18"/>
<path d="M-9 1L-5 -7L4 -8L10 -1L6 6L-3 7Z" fill="#cdb9e0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-8 0L-4 -6L3 -7L0 -1Z" fill="#e9def4"/>
<path d="M-3 7L6 6L10 -1" fill="none" stroke="#ffd469" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M9 -15.2Q9.6 -11.6 13.2 -11Q9.6 -10.4 9 -6.8Q8.4 -10.4 4.8 -11Q8.4 -11.6 9 -15.2Z" fill="#fff6a1"/>
</svg>`,
  'staubschleier': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-70 6Q-30 -8 6 0Q40 8 74 -4" fill="none" stroke="#ffd593" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M-40 14Q-6 6 30 12" fill="none" stroke="#fff0c8" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M-20 -8Q6 -14 28 -8" fill="none" stroke="#ffd593" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
</svg>`,
  'staubwolke': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-2.1 0C-1.8 1.7 -4.1 4.5 -6.1 5.7C-8.1 6.9 -11.4 6.9 -14.1 7.2C-16.8 7.5 -19.6 8 -22.3 7.4C-25.1 6.8 -29.5 5.4 -30.6 3.6C-31.6 1.8 -29.8 -1.1 -28.6 -3.1C-27.4 -5.2 -25.9 -7.5 -23.4 -8.7C-20.8 -9.9 -16 -10.9 -13.4 -10.2C-10.7 -9.5 -9.6 -6.4 -7.7 -4.7C-5.8 -3 -2.4 -1.7 -2.1 0Z" fill="#f4dde0" stroke="#a78ab0" stroke-width="1.4" stroke-linejoin="round" opacity="0.8"/>
<path d="M15.4 -5C15.1 -2.6 14 0.1 11.9 1.8C9.7 3.4 5.7 4.9 2.6 5C-0.5 5.2 -4.1 4 -6.6 2.8C-9.2 1.7 -11.5 0 -12.7 -1.9C-13.9 -3.7 -14.3 -6 -13.8 -8.4C-13.3 -10.8 -12.2 -15.2 -9.5 -16.2C-6.8 -17.1 -1.4 -14.8 2.4 -14.3C6.2 -13.7 11.2 -14.2 13.4 -12.6C15.5 -11.1 15.6 -7.4 15.4 -5Z" fill="#f4dde0" stroke="#a78ab0" stroke-width="1.4" stroke-linejoin="round" opacity="0.8"/>
<path d="M27.6 2C28 3.6 26.6 6.2 24.9 7.6C23.2 9.1 19.9 10.4 17.2 10.7C14.6 10.9 11.1 10.2 8.9 9.2C6.7 8.2 5 6.4 4.1 4.7C3.2 3 2.2 0.4 3.3 -0.9C4.4 -2.2 8.2 -2.3 10.5 -3.3C12.8 -4.3 15.3 -7 17.3 -6.8C19.3 -6.6 20.6 -3.7 22.3 -2.2C24.1 -0.7 27.2 0.4 27.6 2Z" fill="#f4dde0" stroke="#a78ab0" stroke-width="1.4" stroke-linejoin="round" opacity="0.8"/>
<path d="M12.4 7C12.4 8.4 11.7 10 10.4 11.2C9.2 12.5 7.1 14.2 5 14.6C2.8 15 -0.9 14.4 -2.5 13.4C-4.1 12.5 -3.7 10.4 -4.6 8.9C-5.6 7.3 -8.7 5.5 -8.2 4.2C-7.8 2.9 -4.1 1.8 -1.9 1.2C0.2 0.6 2.5 0.6 4.6 0.8C6.7 1.1 9.2 1.7 10.5 2.7C11.8 3.8 12.4 5.6 12.4 7Z" fill="#f4dde0" stroke="#a78ab0" stroke-width="1.4" stroke-linejoin="round" opacity="0.8"/>
</svg>`,
  'strahlen-0': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q519.3 451.9 280.1 535.3Q109.7 577.6 273.5 513.6Q146.8 546.1 263.7 495Q155.8 522.3 252.9 476.7Q151.9 502.1 256.2 454.5Q149.5 481.5 219 443.4Q500.8 384.7 847.1 319.8Z" fill="#ffc95c" opacity="0.156"/>
<path d="M849.8 329.4Q552.8 435.9 326.8 514.8Q185 547.9 311 497.7Q176.5 532.8 332.6 474.3Q185.1 513 316.7 461.2Q188.2 494.7 346.3 435.6Q174 481.1 328.4 423.1Q538.2 382.8 847.1 319.8Z" fill="#ffd065" opacity="0.156"/>
<path d="M849.8 329.4Q617.2 410 431.9 473.2Q344.7 495.1 449.2 454.2Q382.7 471 459.9 437.6Q367.9 461.4 434.5 430.9Q353 451.9 414.5 422.8Q363.1 435.5 417 408.5Q605.5 367.4 847.1 319.8Z" fill="#ffd870" opacity="0.168"/>
<path d="M849.8 329.4Q670.7 391.5 541 433.6Q440.2 460.3 545.6 422.4Q479.9 439.4 547.1 412Q433.6 442.1 512 411.6Q451.8 427.1 542.5 393.2Q454.2 416.4 516.9 390.3Q662.8 362.5 847.1 319.8Z" fill="#ffe288" opacity="0.204"/>
<path d="M849.8 329.4Q712.2 372.1 600.1 408.2Q543.8 423.8 602.7 401.8Q544.2 417.1 608.6 393.6Q572.2 402.8 610 386.6Q567 397.7 617.4 377.9Q557.3 393.7 607.3 374.1Q706.9 352.8 847.1 319.8Z" fill="#ffeca6" opacity="0.24"/>
<path d="M849.8 329.4Q752.7 356.8 684 378.5Q630.5 393.5 679.3 376.7Q638.5 387.5 684.7 371.4Q621.7 388.3 674.5 370.4Q636.3 380.5 679.4 365.2Q641.3 375.2 665.5 365.2Q749.7 346.1 847.1 319.8Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="251.2" cy="454.8" rx="11.9" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="217.8" cy="463.1" rx="4.6" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="83.6" cy="488.9" rx="10.6" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="182.4" cy="490.5" rx="11.9" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="88.8" cy="518.8" rx="10.7" ry="2.7" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q642.3 479.5 479.2 599.8Q396.1 647.6 462.7 590Q415.3 616.6 471.2 565.5Q399.4 606.9 480.5 540.4Q350.8 616.9 462.7 531.8Q394.2 571.2 444.9 523.2Q617.8 439.1 847.2 322.9Z" fill="#ffc95c" opacity="0.156"/>
<path d="M852.2 331.2Q671.2 462.2 547.3 550.1Q492.1 581.2 520 550.2Q444.4 594.3 527.7 529.6Q429.6 587.4 510.4 524.2Q425.8 573.8 528.7 497.1Q447.5 544.7 519.7 486.7Q647.7 423.7 847.2 322.9Z" fill="#ffd065" opacity="0.156"/>
<path d="M852.2 331.2Q703.5 431.4 584.5 518.2Q555.1 534.9 578.1 509.9Q546.7 527.5 584.5 493.5Q541.8 518.1 572.8 488.2Q527.8 514.2 560.6 483.2Q515 509.5 582.6 457.4Q687.9 405.6 847.2 322.9Z" fill="#ffd870" opacity="0.168"/>
<path d="M852.2 331.2Q744.1 403.1 658.7 463.5Q637.9 476.9 669.1 449.9Q631.7 471.5 650.1 452.3Q593.2 485.8 663.5 435Q601 471.9 640.2 440.1Q614.4 454.7 637.9 432.3Q733.1 385 847.2 322.9Z" fill="#ffe288" opacity="0.204"/>
<path d="M852.2 331.2Q762.7 387.5 687.8 441.4Q672.9 448.4 687.2 434.4Q666.1 446.5 682.2 431.4Q652.7 448.7 685.3 423.5Q652.2 443 683.8 418.4Q648.1 439.4 681.1 414Q755.6 375.9 847.2 322.9Z" fill="#ffeca6" opacity="0.24"/>
<path d="M852.2 331.2Q797.9 364.6 749.2 396Q740.4 401.5 751.5 391.7Q722.9 408.7 754 386.7Q731.2 400.1 753 383.8Q725 400.4 747.3 383.7Q722.7 398.3 741.1 384.1Q792.5 355.7 847.2 322.9Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="381.6" cy="559.3" rx="12.6" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="489.4" cy="553.9" rx="8.9" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="387.9" cy="641.3" rx="5" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="446.4" cy="605.6" rx="9.5" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="395.3" cy="569.4" rx="5" ry="1.4" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q562.5 313 342.9 309.6Q215.5 292.8 375.4 295.9Q219.6 279.7 337.9 278.8Q259.2 269.9 350.2 266.4Q264.2 256.8 341.4 252.1Q217.1 238.8 353.8 239.7Q566.6 270.6 848.5 316.1Z" fill="#ffc95c" opacity="0.156"/>
<path d="M847.6 326Q604 311.9 401.6 308.4Q334.3 298.4 419.3 296.5Q309.2 284.9 447.5 288.1Q313.7 274.2 451 277.3Q293.1 261.2 443 265.5Q340.2 254.5 441.4 254.2Q606.8 281.6 848.5 316.1Z" fill="#ffd065" opacity="0.156"/>
<path d="M847.6 326Q650.7 315.9 496 311.4Q399.6 298.9 505.1 301.1Q458.3 295.8 496.2 291.6Q431 284.5 488.5 282.2Q455.8 278.2 492.6 273.9Q453.2 269.3 504.6 266.4Q653.2 290 848.5 316.1Z" fill="#ffd870" opacity="0.168"/>
<path d="M847.6 326Q700.6 315.1 583.4 310.7Q509.9 303.9 583.6 305.2Q537.4 300.2 579.8 298.5Q528.8 293 592.4 293.3Q537.1 287.4 582.4 286Q535.2 280.9 597.8 281.1Q702.5 295.9 848.5 316.1Z" fill="#ffe288" opacity="0.204"/>
<path d="M847.6 326Q743.7 318.2 653.4 314.1Q612.8 308.6 671.5 310.4Q629.2 306 666.5 305.7Q607.3 299.7 674.7 302.3Q606.5 295.4 665.4 297.2Q620.5 292.5 663.1 292.8Q744.9 305.6 848.5 316.1Z" fill="#ffeca6" opacity="0.24"/>
<path d="M847.6 326Q771.2 317.6 715 314.5Q684.4 311.3 712.1 311.7Q684.3 308.8 704.3 308.5Q665.8 304.6 711.8 306.8Q684.3 303.9 707.5 304Q685.8 301.6 717.3 302.5Q771.9 309.9 848.5 316.1Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="370.5" cy="309.6" rx="8.2" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="319.8" cy="276.7" rx="10.6" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="274.5" cy="273.9" rx="5.8" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="344.8" cy="246.5" rx="7.1" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="249.6" cy="248.3" rx="12.9" ry="2.6" fill="#ffe288" opacity="0.55"/>
<path d="M856.1 332.3Q761.6 480.5 689.7 603Q645.6 660.9 681.3 592.2Q631 656.6 672.9 579.5Q645.1 613.9 657.5 576.3Q607.3 640.7 645.2 569Q612 610.5 641.2 550.5Q728.6 455.8 848.7 326.7Z" fill="#ffc95c" opacity="0.156"/>
<path d="M856.1 332.3Q762.6 480.1 690.3 592.5Q637 662.4 682.6 584.3Q658.1 614.7 671.4 579.7Q636.1 624.5 669.7 562.4Q621.3 624.8 654 563.9Q604.7 627.5 642.9 559.1Q734.2 458.9 848.7 326.7Z" fill="#ffd065" opacity="0.156"/>
<path d="M856.1 332.3Q783.2 447.8 726.8 539Q689 583.1 725.4 520.9Q690.4 565.9 716.5 517.5Q692.4 548 700.1 524.3Q676.5 554 696.6 513.6Q675.6 540 690.9 506Q759.2 429.8 848.7 326.7Z" fill="#ffd870" opacity="0.168"/>
<path d="M856.1 332.3Q793.9 425.2 751.4 491.7Q721 530.8 743.3 491.2Q715.3 527.3 741.4 482.6Q720.3 509.5 725.1 493.2Q694.6 532.5 727.8 478.3Q703.5 509.6 717.6 480.8Q776.4 412.1 848.7 326.7Z" fill="#ffe288" opacity="0.204"/>
<path d="M856.1 332.3Q812.6 394 777.7 447.3Q753.6 478.5 780.7 435.9Q753.3 471.6 769.8 443Q760.1 455 764.8 442.3Q747.1 465.1 767.2 431.6Q746.4 458.7 765.8 426.2Q800.8 385.1 848.7 326.7Z" fill="#ffeca6" opacity="0.24"/>
<path d="M856.1 332.3Q828.1 369.1 804.1 404.5Q797.2 413.2 806.2 397.3Q790.1 418.3 799.4 402.1Q789.4 415 798.3 399.3Q785.1 416.4 796.6 397.3Q783.4 414.4 796.6 393Q821.3 364 848.7 326.7Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="576.3" cy="636.8" rx="6.1" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="625.3" cy="694.5" rx="12.1" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="656.3" cy="594.1" rx="9.1" ry="2.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="642" cy="632.4" rx="11.1" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="610.6" cy="607.6" rx="4.2" ry="2.9" fill="#ffe288" opacity="0.55"/>
<path d="M860.1 331.9Q839.1 478.1 814.9 598Q798 663 807 587Q793.4 635 796 583.9Q783.5 627.6 786.3 576.1Q770 634.3 774 578.2Q759.1 630.9 765.1 566.8Q805.3 469.5 851.4 329.6Z" fill="#ffc95c" opacity="0.156"/>
<path d="M860.1 331.9Q834.7 463.8 818.6 565.4Q803.2 623.6 810.7 560.7Q792.8 626.4 801.6 558.5Q783.4 625.3 791.3 561Q777.5 610.6 782.3 558.6Q764.5 623.6 777.1 541.1Q809.9 457.4 851.4 329.6Z" fill="#ffd065" opacity="0.156"/>
<path d="M860.1 331.9Q836.9 448 819 546.7Q806 593.1 816.3 527.1Q797.8 596 807.1 533.6Q790.4 595.3 800.5 529.9Q785.4 585.4 790.1 540.8Q779.7 578.4 784.1 535.1Q816.1 442.7 851.4 329.6Z" fill="#ffd870" opacity="0.168"/>
<path d="M860.1 331.9Q842.7 409.9 832.4 473.8Q826.5 495.1 829.3 464.9Q819.5 500.9 823.8 465Q814.3 499.5 816.4 472.1Q809.4 496.9 812.8 464.6Q804.8 493.3 808.3 460.8Q827.1 405.9 851.4 329.6Z" fill="#ffe288" opacity="0.204"/>
<path d="M860.1 331.9Q846 391.8 835.3 446.2Q832.2 456 832.5 442Q825.8 466.6 829.8 438.4Q824.7 456.5 826.6 436.4Q820.1 460.1 824.2 431.6Q817.4 456.6 820.8 430.5Q835.7 389.2 851.4 329.6Z" fill="#ffeca6" opacity="0.24"/>
<path d="M860.1 331.9Q848.9 371.8 840.7 408.8Q838 419.3 840.8 401Q833.8 427.4 836.4 409.9Q830.9 430.4 836.2 402.5Q830.3 424.4 833.4 405Q830.1 417.1 832.3 400.9Q842.7 370.2 851.4 329.6Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="807.9" cy="639.9" rx="9" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="787" cy="676.1" rx="5.2" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="783.7" cy="651.2" rx="9.8" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="759.2" cy="654.2" rx="12.5" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="784.9" cy="614.1" rx="11.8" ry="2.1" fill="#ffe288" opacity="0.55"/>
<path d="M848.7 328.2Q340.5 407.8 2.6 460.7Q-251.4 494 -6.2 450.9Q-236.6 478.6 -74.5 446Q-281.5 470.7 3.7 422.5Q-296.6 459 -36.5 414Q-227.4 436.7 -12.9 397.4Q335.5 368.4 847.5 318.3Z" fill="#ffc95c" opacity="0.156"/>
<path d="M848.7 328.2Q399.3 395.3 97.8 445.3Q-45.5 462.3 62.8 438.7Q-149 464.2 108 421.8Q-106.3 447.7 45 418.7Q-92.6 434.8 73.4 403.9Q-144.4 430.2 115.1 387.5Q395.2 362.4 847.5 318.3Z" fill="#ffd065" opacity="0.156"/>
<path d="M848.7 328.2Q476.6 383 217.6 426.2Q11.6 449.3 204 417.3Q109.8 428.2 237.5 404.3Q57.6 426.1 195.4 401Q29 421.1 241.9 386.4Q18.8 413.7 205.1 382.4Q473.4 357.8 847.5 318.3Z" fill="#ffd870" opacity="0.168"/>
<path d="M848.7 328.2Q561.2 369 370.1 399.3Q233.9 415.8 353.9 395Q217.8 411.5 329.4 391.7Q220.1 404.8 380.8 378.8Q226.1 397.7 337.2 377.9Q211.4 393.2 378.8 366.3Q558.7 348.8 847.5 318.3Z" fill="#ffe288" opacity="0.204"/>
<path d="M848.7 328.2Q652.9 354.7 497.9 378.4Q459.7 382.2 508.7 372.3Q408.5 384.5 509 368Q437.9 376.5 503.6 364.5Q404.6 376.5 507.6 359.8Q419.5 370.5 523.5 353.6Q651.3 342.4 847.5 318.3Z" fill="#ffeca6" opacity="0.24"/>
<path d="M848.7 328.2Q707.1 344.8 601.6 361.1Q525.4 369.8 602.4 357.9Q528.3 367 596.7 356.1Q525.1 364.9 609.6 352.1Q563.5 357.6 605.4 350.1Q554.6 356.3 597.1 348.8Q706.1 336.9 847.5 318.3Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="-71.4" cy="467.8" rx="7.6" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-127.2" cy="479.7" rx="7.7" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-188.9" cy="489" rx="10.9" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-128.6" cy="436.5" rx="5.9" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-255.8" cy="480.2" rx="11.4" ry="1.5" fill="#ffe288" opacity="0.55"/>
<path d="M847.1 323.8Q674.4 285 542.1 251.6Q491.1 234.4 558.6 245.4Q478.4 219.3 542.9 229.3Q483.9 209.8 541.4 217.7Q496.7 202.6 550.9 209.4Q495.7 191.1 554 199.2Q685.6 249.1 850 314.3Z" fill="#ffc95c" opacity="0.156"/>
<path d="M847.1 323.8Q680 282.2 551.8 247.9Q469.3 223 568.3 245.5Q479.6 217 548.5 230.2Q498 213.5 564 225.8Q513.3 209.1 556.6 214.3Q516.5 200.9 558.1 205.6Q688.5 254.9 850 314.3Z" fill="#ffd065" opacity="0.156"/>
<path d="M847.1 323.8Q701.8 286.5 581.1 253.6Q545.9 242 603.9 253.6Q532.5 230.7 602.7 246.1Q552.5 229.7 601.6 238.6Q541.3 219.1 587.2 226.9Q547.3 213.8 591.1 221Q708.3 265.7 850 314.3Z" fill="#ffd870" opacity="0.168"/>
<path d="M847.1 323.8Q744 295.6 659.2 272.8Q613.4 258.5 665.9 270.1Q629.3 258.1 674.4 267.4Q613.7 248.1 670.1 260.9Q640.3 251 668.9 255.2Q643.3 246.7 667.4 249.5Q748.9 279.9 850 314.3Z" fill="#ffe288" opacity="0.204"/>
<path d="M847.1 323.8Q777.1 301.5 718.8 287Q692 278.7 728 286.7Q680 271.5 718.2 280.2Q698.2 273.6 720.5 277.5Q699.2 270.5 729.8 276.9Q687.5 263.4 718.4 269.9Q780.1 291.6 850 314.3Z" fill="#ffeca6" opacity="0.24"/>
<path d="M847.1 323.8Q803.8 308.7 767.5 299.5Q745.3 291.8 764.2 295.8Q740 288.1 769.1 295.4Q745.3 287.7 764 291.8Q745.1 285.7 765.4 290.2Q751.5 285.6 767 288.7Q805.5 303.1 850 314.3Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="493.2" cy="223.9" rx="10" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="529.3" cy="203.9" rx="7.6" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="493" cy="190.5" rx="10.1" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="482" cy="179.6" rx="4.2" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="519.1" cy="191.3" rx="6.1" ry="2" fill="#ffe288" opacity="0.55"/>
<path d="M851.3 330.6Q482.6 521.4 232.4 654.4Q67.2 734.6 201 657.6Q112.1 698.5 235.1 626.6Q54.5 711.4 191.6 632.8Q102.4 673.8 218.3 605.4Q30.8 693.4 210.3 594.5Q464.8 484.2 847.1 321.8Z" fill="#ffc95c" opacity="0.156"/>
<path d="M851.3 330.6Q524.2 497.7 284 623.5Q169.4 679.6 312.8 600.2Q123.5 689.5 261.2 612.9Q135.1 671.9 294 585.2Q120.2 667 300 570.3Q89.2 669.9 270.7 572.3Q509.6 467.2 847.1 321.8Z" fill="#ffd065" opacity="0.156"/>
<path d="M851.3 330.6Q563.5 476.3 367.1 580.9Q234.3 642.4 356 575.8Q275 613.5 337.1 575.5Q207.7 636.3 353.4 558.3Q201.6 629.9 317.7 566Q209.3 616.8 364.2 534.3Q552 452.2 847.1 321.8Z" fill="#ffd870" opacity="0.168"/>
<path d="M851.3 330.6Q634.5 439.6 476.6 523.4Q364 574.4 464.5 520.2Q372.1 563.7 455.6 517.6Q405.3 540.9 484.1 497.1Q402.1 535.6 449 507Q389.5 534.7 478.7 485.9Q626.8 423.5 847.1 321.8Z" fill="#ffe288" opacity="0.204"/>
<path d="M851.3 330.6Q682.4 414.1 568.6 470.8Q495.4 506.1 540.3 480.6Q482.5 507.8 550.3 471.3Q513.3 488.5 535.7 473.7Q507.8 486.5 535.5 469.3Q511.4 480.3 550.4 457.6Q676.8 402.4 847.1 321.8Z" fill="#ffeca6" opacity="0.24"/>
<path d="M851.3 330.6Q741.1 382.2 664.5 420.5Q623 440.6 660.3 420.4Q617.4 440.7 653.9 420.8Q596.9 447.8 663.7 413.5Q626.9 430.8 650.7 417.1Q594 443.9 657.9 411Q737.9 375.5 847.1 321.8Z" fill="#fff8d4" opacity="0.28800000000000003"/>
<ellipse cx="103.1" cy="701.6" rx="12.5" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="51.2" cy="691.7" rx="11.4" ry="1.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="126.3" cy="663.4" rx="8.8" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="4.8" cy="752.7" rx="5.1" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="113.3" cy="662.5" rx="8.3" ry="1.9" fill="#ffe288" opacity="0.55"/>
<path d="M1082.7 326C1082 332.7 1058.6 340.1 1041.7 346C1024.8 351.9 1005 357.2 981.3 361.5C957.6 365.8 929.9 369.1 899.6 371.6C869.2 374.2 827.8 378.7 799.1 376.8C770.3 374.9 747.7 365.7 726.9 360.4C706 355 684 350.5 674 344.8C663.9 339.1 664.7 332 666.7 326C668.7 320 680.8 315.5 686.2 308.5C691.7 301.5 681.2 290.2 699.5 284.1C717.8 278.1 761.3 274.1 796 272.2C830.6 270.3 873.4 270.5 907.6 272.6C941.8 274.7 978.1 279.6 1001.1 285C1024.2 290.5 1032.4 298.7 1046 305.5C1059.6 312.4 1083.4 319.3 1082.7 326Z" fill="#ffdc80" opacity="0.168"/>
<path d="M991 326C991.8 331.4 1007.3 338.2 998.7 342.5C990.2 346.8 958.3 348.4 939.8 351.7C921.3 355.1 909.4 359.7 887.7 362.6C866.1 365.4 834.4 369.7 809.9 369.1C785.5 368.4 762.7 362.5 741 358.5C719.3 354.6 691.5 350.8 679.5 345.4C667.6 340 660.5 331.5 669.3 326C678 320.5 718.1 317.3 732 312.5C746 307.7 737.9 299.8 752.9 297C767.9 294.2 800.9 295.7 822.3 295.6C843.7 295.4 860.8 295.5 881.3 296C901.8 296.5 926.5 296.4 945.3 298.7C964.1 301 986.4 305.5 994.1 310C1001.7 314.6 990.3 320.6 991 326Z" fill="#ffdc80" opacity="0.21600000000000003"/>
<path d="M982.8 326C981.6 330.5 964.1 334.5 956.1 339C948.2 343.5 947.3 349.3 935.1 352.9C922.8 356.5 900.8 360.1 882.5 360.6C864.3 361.1 841.2 358.2 825.7 355.8C810.1 353.5 803.2 349 789.3 346.3C775.5 343.6 747.4 343 742.5 339.6C737.6 336.2 758.5 330.4 760 326C761.5 321.6 747 317 751.4 313.5C755.8 309.9 774.4 308.2 786.2 304.7C797.9 301.1 806.9 293.4 822.1 292.1C837.4 290.9 863 294.4 877.7 296.9C892.3 299.4 895.7 304.6 910.1 307.2C924.4 309.7 951.5 309 963.7 312.1C975.8 315.2 984.1 321.5 982.8 326Z" fill="#ffdc80" opacity="0.28800000000000003"/>
<path d="M928.3 326C929 328.8 916 331.7 911.6 334.9C907.2 338.1 908.9 342.9 901.8 345.3C894.7 347.7 880 348.7 869.1 349.1C858.1 349.4 846.9 348.2 836.2 347.4C825.5 346.6 813.9 346.1 804.9 344.2C795.9 342.4 787.7 339.4 782.2 336.4C776.7 333.3 772.1 329.5 772 326C771.9 322.5 776.4 318.8 781.3 315.5C786.2 312.2 792.1 308.2 801.2 306.3C810.3 304.4 825.1 304.1 835.9 304.2C846.7 304.3 856 306.1 866.1 306.9C876.3 307.6 890.1 306.8 896.9 308.6C903.7 310.4 901.8 314.9 907 317.8C912.2 320.7 927.5 323.2 928.3 326Z" fill="#ffdc80" opacity="0.384"/>
</svg>`,
  'strahlen-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q576.7 433.6 358.9 504.9Q303 519.2 350.5 489.2Q290.1 503.7 361.1 467.2Q250.2 495.6 349.6 451.3Q228.4 482.5 362.6 428.6Q291.6 446.1 375.4 406Q561.8 379.3 847.1 319.8Z" fill="#ffc95c" opacity="0.146"/>
<path d="M849.8 329.4Q568.5 422.1 382.2 496.1Q292.4 514.1 372.3 478.2Q290 499.1 340.4 471.4Q239.8 497.3 366.1 448.7Q201.2 492.3 331.2 442.6Q247.7 463.8 357.8 419.6Q557.2 380.8 847.1 319.8Z" fill="#ffd065" opacity="0.146"/>
<path d="M849.8 329.4Q614.3 405.1 421.7 469.6Q331.9 495.3 429.3 457.6Q308.3 489.5 457.5 437.6Q341 468.3 459.1 425Q338 456.9 453.6 414.3Q336.2 445.2 441.5 405.4Q605.3 372.5 847.1 319.8Z" fill="#ffd870" opacity="0.157"/>
<path d="M849.8 329.4Q676.8 383.9 541.5 432Q496.5 442.4 554.8 418.4Q494 434.1 529.2 416.4Q498.7 423.9 561.7 398.5Q499.9 414.6 531.2 398Q477 411.9 555.8 382.2Q669.6 357.8 847.1 319.8Z" fill="#ffe288" opacity="0.19"/>
<path d="M849.8 329.4Q719.7 368.2 609.3 403.9Q559.3 418 610.2 398.7Q574.5 407.9 613.1 392Q568 403.8 606.3 388Q550.2 402.7 617 379.1Q550.5 396.8 624.8 371Q715.7 353.5 847.1 319.8Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M849.8 329.4Q766.8 351.9 696.7 374.2Q682.3 378.3 707.4 368.4Q668.4 378.7 704.3 365.8Q672.6 374.2 695.9 364.7Q666.8 372.3 702.1 359.6Q665.8 369.2 691.7 359Q764 341.7 847.1 319.8Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="214.5" cy="451" rx="4.4" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="259.9" cy="435.3" rx="6.9" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="224.2" cy="510.8" rx="7.4" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="287.8" cy="430.9" rx="6.8" ry="3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="309.6" cy="486.8" rx="7.5" ry="2.8" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q683.7 452.3 544.4 556.5Q500.3 579.7 569.6 522.2Q475 577.7 557 512.4Q467.9 564.6 552.7 497.7Q452.3 556.7 528.3 495.1Q466.9 530.4 526.2 479Q663.1 418.4 847.2 322.9Z" fill="#ffc95c" opacity="0.146"/>
<path d="M852.2 331.2Q681.1 449.9 559.1 536.1Q514.3 563.9 562.5 522Q471.6 575.6 536.5 523.5Q457.3 570 535.2 510Q484.3 539.4 536.8 494.8Q459.1 540.4 509.1 497.4Q661.3 417.2 847.2 322.9Z" fill="#ffd065" opacity="0.146"/>
<path d="M852.2 331.2Q704.4 432.6 585.8 515.2Q535.2 543.9 582.6 505.3Q523.5 539.9 575.7 498.3Q538.5 519.7 574.9 487.7Q508.3 526.9 568 480.7Q490.8 526.4 562.9 472.7Q688.1 405.7 847.2 322.9Z" fill="#ffd870" opacity="0.157"/>
<path d="M852.2 331.2Q747 400.6 667.5 456Q623 483.7 677.2 443.6Q624.9 474.4 651 451.3Q602.6 479.8 651.6 442.8Q597.8 474.5 665.7 426.1Q593.7 468.9 652.2 426Q736.4 383.3 847.2 322.9Z" fill="#ffe288" opacity="0.19"/>
<path d="M852.2 331.2Q768.3 383.9 700.5 430.1Q661.3 454 708.5 420.6Q671.1 442.6 709.8 414.4Q668.9 438.6 700.8 414.4Q654.2 442.1 693.3 413.6Q658 434.4 684.4 413.6Q761.8 373.3 847.2 322.9Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M852.2 331.2Q797.9 363.9 748.7 395.3Q736.1 403.3 751 391.5Q724.9 407 747.4 390.5Q731.5 399.9 751.7 384.8Q727.9 398.9 746.3 385Q715.8 403.1 745.5 382.3Q793.7 356.9 847.2 322.9Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="490.3" cy="563.4" rx="11.9" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="467.4" cy="602.6" rx="6.9" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="440" cy="569.1" rx="5.7" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="434.3" cy="552.9" rx="8.4" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="441.3" cy="591" rx="12.1" ry="2.2" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q597.1 312.9 391 310.7Q307 298.2 405.7 296.7Q294.4 284.9 424.4 286.4Q336.3 276.7 432.8 275Q349.3 265.8 428 262.4Q346 253.3 419.5 249.5Q600.5 276.5 848.5 316.1Z" fill="#ffc95c" opacity="0.146"/>
<path d="M847.6 326Q641.7 318.6 474 313.2Q441.3 305.8 498.6 302.4Q396.7 291.6 472.2 289.9Q442.5 286 492 281.9Q408.9 272.9 479.9 270.8Q384.8 260.6 493.9 262.1Q645 284.5 848.5 316.1Z" fill="#ffd065" opacity="0.146"/>
<path d="M847.6 326Q670.4 316 535.2 312Q483.3 304.7 526.8 301.9Q484.8 297.1 541.1 295.5Q454.2 286.4 539.9 287.6Q446.3 277.9 540.9 279.9Q483.4 273.6 545.2 272.6Q672.6 293.4 848.5 316.1Z" fill="#ffd870" opacity="0.157"/>
<path d="M847.6 326Q703.2 316.4 579.7 309.1Q536.6 304.9 596.9 305.5Q543.5 299.9 594.1 299.6Q552 295 603.5 294.8Q558.1 289.8 592 288Q520 280.5 583.6 281.5Q704.8 298.8 848.5 316.1Z" fill="#ffe288" opacity="0.19"/>
<path d="M847.6 326Q741.3 317.5 665 312.2Q627.4 309 653.6 308.1Q633 305.7 654.5 304.4Q634.5 302.1 662.8 301.4Q617.1 296.7 662.7 297.7Q610.7 292.3 670.7 294.7Q742.4 305.4 848.5 316.1Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M847.6 326Q778.2 317.3 716.5 314.3Q687.4 311 724.6 312.5Q691.4 309.2 723.7 310.3Q704.5 308.2 721.8 307.9Q698.8 305.5 729.3 306.4Q695.3 303 715.7 303Q778.7 311.6 848.5 316.1Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="359.3" cy="278.7" rx="10" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="375.1" cy="255.5" rx="8.6" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="352.2" cy="290.6" rx="5.3" ry="3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="326.7" cy="291.7" rx="11.9" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="390.1" cy="280" rx="10.4" ry="1.9" fill="#ffe288" opacity="0.55"/>
<path d="M856.1 332.3Q767.3 472.7 696 586.6Q678.3 611.5 688.1 579.5Q660.8 613.6 691.3 553.9Q645.2 613 665.5 567Q644.5 592.6 657.2 556.8Q637.2 581.1 645.2 551.4Q737 450 848.7 326.7Z" fill="#ffc95c" opacity="0.146"/>
<path d="M856.1 332.3Q766.1 472.3 691 587.4Q674.8 607.3 697.6 561.2Q642.8 632.4 677.1 571.1Q651.8 603 666.7 567.5Q619.5 628.6 665.3 551.9Q620.9 609.3 659.8 541.8Q741 453.5 848.7 326.7Z" fill="#ffd065" opacity="0.146"/>
<path d="M856.1 332.3Q785.4 438.7 739 515.5Q703 560.7 724.7 519.5Q690.5 563.7 720.8 511.2Q693.2 546.4 714.8 505.5Q673.4 559.3 712.6 494.8Q667.9 553 697.1 501.8Q767.5 425.3 848.7 326.7Z" fill="#ffd870" opacity="0.157"/>
<path d="M856.1 332.3Q798.4 416.9 754.3 486.3Q728.3 518.4 744.6 487.7Q714.9 526.3 742.6 480.5Q720.9 508.3 743.1 469.8Q709.7 513.2 734.7 470.9Q720.7 488.5 730.8 466.1Q784.2 406.2 848.7 326.7Z" fill="#ffe288" opacity="0.19"/>
<path d="M856.1 332.3Q813.7 392.2 782.2 440.1Q764.6 462.1 775.2 442Q759.5 462.2 773.2 438.1Q762.5 451.6 776.3 427.4Q757.5 451.7 764.2 436.9Q742.1 465.7 768.5 424.5Q804 385 848.7 326.7Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M856.1 332.3Q827.3 369.2 803 405Q793.1 417.6 802.3 401.9Q791.8 415.5 800.5 400.4Q792.1 411.2 800.5 396.5Q782.7 419.9 795.4 399.6Q789.6 406.9 795.4 395.7Q821.8 365.1 848.7 326.7Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="645" cy="614.4" rx="10.2" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="631.7" cy="661.2" rx="8.3" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="633.3" cy="646.8" rx="8.7" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="638.9" cy="637.2" rx="8.7" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="635.6" cy="563" rx="6.1" ry="3" fill="#ffe288" opacity="0.55"/>
<path d="M860.1 331.9Q837.9 467.4 824.3 562.6Q809.2 608.4 811.6 562.1Q801.5 597.1 800.6 564Q785.3 619.1 788.5 570.2Q775.6 615.9 783.9 547Q765.8 612.9 772.1 551.8Q805.2 459 851.4 329.6Z" fill="#ffc95c" opacity="0.146"/>
<path d="M860.1 331.9Q837.5 459 817.1 563.6Q801.4 621.3 814.5 540.1Q797.8 601.7 806 539.5Q793.2 585.9 792.4 559Q784.1 587.7 786.8 547Q769.9 609.4 777.5 549.5Q811.8 452.5 851.4 329.6Z" fill="#ffd065" opacity="0.146"/>
<path d="M860.1 331.9Q839.2 428.5 826.7 507.9Q818.5 537.4 819.7 509.2Q812.2 535.8 815 501.4Q800.2 556 808.1 502.1Q793.9 554.5 802.3 498.3Q794.9 524.3 794.3 503.1Q821.5 424 851.4 329.6Z" fill="#ffd870" opacity="0.157"/>
<path d="M860.1 331.9Q842.5 410 831.5 471.6Q824.8 496.4 828.2 465.9Q820.8 492.9 822.7 468.1Q811.5 509.9 817.3 470.1Q807.1 507.4 813.3 466.4Q806.2 491.8 809.2 462.7Q828.8 406.5 851.4 329.6Z" fill="#ffe288" opacity="0.19"/>
<path d="M860.1 331.9Q845.8 387.6 838.2 430.4Q830.5 459.1 833.7 435.2Q827.6 457.4 830.7 434.2Q825.1 454.3 827.1 435.3Q821.9 454 825 430.9Q816.3 463.1 820.4 436Q837.2 385.4 851.4 329.6Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M860.1 331.9Q850 363.6 844.8 391.1Q840.4 408 842.7 392.3Q837.5 411.8 840.1 395Q835.1 413.8 839 392Q834 410.8 838.4 386.9Q831.7 412.3 835.6 390.2Q844.5 362.2 851.4 329.6Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="752.4" cy="636.9" rx="7.2" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="799.8" cy="583" rx="10.4" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="780.9" cy="636.9" rx="6" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="789.4" cy="628" rx="12.9" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="771.9" cy="566.1" rx="4.5" ry="1.5" fill="#ffe288" opacity="0.55"/>
<path d="M848.7 328.2Q409.5 395.9 107.1 448.8Q-86.2 469.8 114.6 433.6Q-45.1 452.5 123.4 420.3Q-47.1 440.5 69.1 415Q-118.6 437.4 115 397Q-129.9 426.7 72.6 390.2Q405.3 362.9 847.5 318.3Z" fill="#ffc95c" opacity="0.146"/>
<path d="M848.7 328.2Q445.9 388.1 150.6 433.7Q-40.7 459 145.2 426.6Q-29.2 447.5 166.1 414Q-44.7 439.5 181.3 402.1Q59.8 416.3 125.2 399.2Q-1.5 414.1 184.6 381.7Q442.4 360.6 847.5 318.3Z" fill="#ffd065" opacity="0.146"/>
<path d="M848.7 328.2Q500.3 377.1 236.3 419.2Q168.9 427.3 284.5 405.8Q77.1 431.2 260 401.1Q117.4 418.3 234.4 396.6Q56.6 418.2 211.2 391.7Q123.1 402 229.4 381.6Q497.6 355.8 847.5 318.3Z" fill="#ffd870" opacity="0.157"/>
<path d="M848.7 328.2Q595.2 363.8 389.1 394.9Q320.4 403.3 431.5 384.2Q326.1 396.9 400.9 382.4Q292.3 395.5 391.9 377.8Q291.5 389.8 393.1 371.9Q305 382.4 431.7 361.3Q593.2 348.1 847.5 318.3Z" fill="#ffe288" opacity="0.19"/>
<path d="M848.7 328.2Q646 355.4 492 378.6Q437.8 383.9 507.5 371.8Q421.6 382.2 485.5 370.8Q399.7 381.2 496.9 365.6Q436.2 372.8 516.5 359.3Q424.4 370.6 488.1 359.1Q644.4 342.4 847.5 318.3Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M848.7 328.2Q713.5 343.6 617.3 357.6Q578 362.5 613.4 356.1Q563.9 362.1 604.3 355.1Q547 362.1 609.1 352.3Q571.8 356.7 597.7 351.5Q547.3 357.6 598 349.3Q712.7 337.1 847.5 318.3Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="-125" cy="417.4" rx="11.9" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-124.5" cy="432.2" rx="7.2" ry="2.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-147.5" cy="448.7" rx="7.8" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="18.2" cy="445.7" rx="10.2" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-38.9" cy="407.6" rx="4.7" ry="2.2" fill="#ffe288" opacity="0.55"/>
<path d="M847.1 323.8Q668.1 276.2 540.1 249.6Q438.6 215.4 526.5 233.7Q476.3 217.1 528.1 224.2Q482.7 209.1 529.4 214.6Q498.9 204 532.2 205.5Q499.7 194.3 535.4 196.4Q676.5 248.9 850 314.3Z" fill="#ffc95c" opacity="0.146"/>
<path d="M847.1 323.8Q707.2 289.1 591.5 260Q527 238.6 591.9 251.4Q570.7 243.9 596.9 244.7Q538.1 225.6 612.8 241.4Q554.6 222.5 606.4 231.2Q559.3 215.7 606.8 223.1Q715.1 263.8 850 314.3Z" fill="#ffd065" opacity="0.146"/>
<path d="M847.1 323.8Q718.8 290.4 628.7 266.9Q572 248.3 620.1 257.6Q557.4 237.4 627.9 253.6Q568.6 234.4 639.1 250.6Q569.4 228.3 631.6 241.9Q565.3 220.6 643.6 239.2Q724.7 271.6 850 314.3Z" fill="#ffd870" opacity="0.157"/>
<path d="M847.1 323.8Q744 293.2 655.2 270.9Q625.8 261 670.7 270.8Q620.2 254.6 676.6 267.9Q615.4 248.4 659.1 257.7Q623.8 246.3 665.3 254.9Q624 241.6 665 250.1Q747.7 281.2 850 314.3Z" fill="#ffe288" opacity="0.19"/>
<path d="M847.1 323.8Q776.3 302.1 720.5 287.1Q678.6 273.6 716.5 282.6Q690.3 274.2 714.9 279Q700.1 274.1 722.8 278.4Q685.3 266.4 728.2 276.9Q697.7 267.1 729.6 274.3Q779.3 292.4 850 314.3Z" fill="#ffeca6" opacity="0.22399999999999998"/>
<path d="M847.1 323.8Q803.8 307.7 765.4 298.2Q738.8 289.3 765.3 295.9Q741.9 288.4 765.1 294Q744.2 287.3 768.7 293.3Q753.3 288.4 765.5 290.5Q747.5 284.7 765.7 288.8Q805.2 303.1 850 314.3Z" fill="#fff8d4" opacity="0.26899999999999996"/>
<ellipse cx="538.6" cy="240.5" rx="11" ry="1.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="531.8" cy="225.2" rx="5.4" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="534.6" cy="209.5" rx="8.5" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="507.1" cy="234.4" rx="10.9" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="497.2" cy="193" rx="11.7" ry="2.6" fill="#ffe288" opacity="0.55"/>
<path d="M1069.6 326C1077.1 332.6 1069.7 343.1 1051.3 348.3C1033 353.6 986.1 354.4 959.3 357.3C932.6 360.2 916.6 363.2 891 365.8C865.5 368.4 833 373.5 806 372.9C779.1 372.2 746.2 366.9 729.4 361.8C712.6 356.7 716.2 348.4 705.2 342.5C694.2 336.5 662.7 331.4 663.3 326C663.9 320.6 701.1 316.8 709 310C716.9 303.1 693.5 288.8 710.7 284.7C727.9 280.7 781.2 286.4 812.4 285.6C843.5 284.7 870.3 278.8 897.6 279.5C924.8 280.2 957.7 285 975.9 289.8C994.1 294.7 990.9 302.6 1006.5 308.7C1022.2 314.7 1062.2 319.4 1069.6 326Z" fill="#ffdc80" opacity="0.157"/>
<path d="M987.4 326C986.5 331 984.4 336.5 974.9 340.5C965.4 344.6 946 347.3 930.4 350.2C914.8 353 899.3 356.1 881.2 357.5C863.2 358.8 841.7 359 821.9 358.4C802.1 357.7 777.1 356.7 762.3 353.6C747.5 350.6 738.9 344.7 733.2 340.1C727.4 335.5 726.9 330.6 727.9 326C728.9 321.4 733.2 317.2 739.1 312.6C745 308.1 749.7 302.2 763.2 298.6C776.6 295 799 292.7 819.6 291.1C840.1 289.5 866.5 287.6 886.4 288.9C906.3 290.3 923.3 295.6 939 299.2C954.6 302.9 972.1 306.4 980.2 310.8C988.3 315.3 988.3 321 987.4 326Z" fill="#ffdc80" opacity="0.20199999999999999"/>
<path d="M973.4 326C977.7 330 969 336.6 957.8 339.7C946.7 342.7 920.9 342.8 906.6 344.3C892.2 345.9 884.1 347.7 871.5 348.9C858.8 350 844.3 351.5 830.5 351.2C816.8 350.9 799 349.6 788.8 347.2C778.6 344.8 773.1 340.2 769.3 336.7C765.6 333.1 766.5 329.6 766.2 326C766 322.4 764.5 318.9 767.7 315.1C770.9 311.4 775.6 306.7 785.4 303.6C795.3 300.6 811.9 297.4 826.9 296.6C841.9 295.7 860.8 297.1 875.4 298.5C890 299.9 905.2 302.1 914.6 305C924 307.8 922 312.2 931.8 315.7C941.6 319.2 969.1 322 973.4 326Z" fill="#ffdc80" opacity="0.26899999999999996"/>
<path d="M908.9 326C908.6 329.4 921.4 333.3 918.9 336.1C916.4 338.8 902.8 340.8 894.1 342.5C885.4 344.2 876.2 345.8 866.8 346.3C857.4 346.7 847.1 346.1 837.9 345.3C828.7 344.6 820.4 343.4 811.7 341.8C803.1 340.2 788.6 338.5 786.1 335.9C783.6 333.3 796.4 329.3 796.7 326C797 322.7 785.6 319 787.9 316.4C790.3 313.7 802.7 311.5 811 309.9C819.3 308.3 828.2 307.8 837.9 306.6C847.5 305.5 860.5 302.2 868.7 303.1C876.9 304.1 878.3 310.2 887 312.3C895.6 314.4 916.9 313.4 920.6 315.7C924.2 318 909.2 322.6 908.9 326Z" fill="#ffdc80" opacity="0.358"/>
</svg>`,
  'strahlen-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q595.4 424.4 400.2 486.3Q338.6 504.7 389.7 475.5Q338.7 487.6 380.1 461.1Q272.3 488.8 400 438.6Q274.4 471.2 374.4 428.6Q283.3 451.7 373.6 411.7Q580.7 370.9 847.1 319.8Z" fill="#ffc95c" opacity="0.135"/>
<path d="M849.8 329.4Q612.4 411.6 418.1 480.4Q370.3 488.8 458.9 452Q360.9 477.4 430.4 445.9Q339.9 469.2 405.4 438.8Q367.4 447.7 428.9 418.4Q308.4 449.9 406.7 410.5Q600.7 369.1 847.1 319.8Z" fill="#ffd065" opacity="0.135"/>
<path d="M849.8 329.4Q637.5 400.3 475.1 455Q398 474 482.1 441.2Q383.7 467 458.8 436.7Q394 453.3 470.8 422.5Q373.5 448 458.4 415Q373.7 437.1 470.8 400.7Q628 366 847.1 319.8Z" fill="#ffd870" opacity="0.146"/>
<path d="M849.8 329.4Q698.7 376.3 576.1 421.3Q510 436.4 594.8 406Q507.3 429.2 581.9 401.5Q507.3 421.2 578.8 394.4Q506.6 413.4 572.7 388Q536.5 397.1 562.8 382.8Q692.7 354.6 847.1 319.8Z" fill="#ffe288" opacity="0.177"/>
<path d="M849.8 329.4Q732.4 365.5 649.2 394.1Q586.6 409 631.1 392.1Q611.6 396.9 644.3 383.1Q599.8 394.8 629.4 382Q596.1 390.5 628.4 377Q584.2 388.5 631.8 370.7Q728 349.6 847.1 319.8Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M849.8 329.4Q770.5 351.5 712.5 370.4Q680.3 378.1 701 369.6Q660.5 380.4 710.5 363.9Q672.4 374.1 708.2 361.5Q668.6 372.1 711.1 357.7Q658.5 371.8 708 355.4Q768 342.7 847.1 319.8Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="363.2" cy="492.3" rx="7.3" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="223.9" cy="505.7" rx="4.3" ry="1.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="293.8" cy="446.7" rx="11.3" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="311.7" cy="427.3" rx="10.7" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="205.1" cy="489.4" rx="5.6" ry="1.8" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q676.2 452.2 537 552.9Q492.9 579.8 535.8 540Q472.7 576.6 556 512.3Q493 548.8 516.9 520.5Q465.9 549.7 512.3 507.7Q471.4 530.8 515.9 490Q655.9 418.8 847.2 322.9Z" fill="#ffc95c" opacity="0.135"/>
<path d="M852.2 331.2Q693.4 443.8 564.7 528.3Q531.1 550.1 563.7 519Q482.4 567 578.2 497.5Q472 560.6 564.4 493.2Q467 550.9 569.3 477.5Q484.9 527.3 539.8 482.6Q675.1 413.7 847.2 322.9Z" fill="#ffd065" opacity="0.135"/>
<path d="M852.2 331.2Q723.7 418.2 636.9 483.1Q589.8 508 614.4 484.2Q575.4 506.8 630.3 464.6Q554.7 509.4 630.1 454.8Q541.4 507.6 613.3 455.1Q544.8 495.5 615.5 443.8Q709.8 395.3 847.2 322.9Z" fill="#ffd870" opacity="0.146"/>
<path d="M852.2 331.2Q749.2 398.5 678.7 450Q632 476.2 670.8 446.2Q633.5 468 665.8 441.9Q640.7 456.3 656.7 440.1Q633.8 453.3 653.7 434.7Q616.6 456.4 662.9 421.8Q739 381.7 847.2 322.9Z" fill="#ffe288" opacity="0.177"/>
<path d="M852.2 331.2Q777.4 377.2 720.6 416.1Q690.2 435.1 719.6 413Q685.2 433.3 711.8 412.9Q682.3 430.3 719 403.7Q694.1 418.3 713.4 402.3Q680.1 422 713.8 397.3Q771.1 366.9 847.2 322.9Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M852.2 331.2Q807.1 357.5 772 381.1Q747 395.9 773 377.7Q746.3 393.6 771 376Q740.7 394.1 770.9 373.3Q749.2 386.2 767.5 372.6Q742.6 387.4 759.8 374.5Q803.1 350.9 847.2 322.9Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="529.4" cy="544.2" rx="4.4" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="472.3" cy="516.4" rx="11.6" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="519.5" cy="493.6" rx="12" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="552.2" cy="541.4" rx="12.2" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="476.8" cy="567.6" rx="11.2" ry="2.9" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q610 315.1 442.3 308.2Q311 295.5 460.5 300.1Q312.8 284.9 459 289.1Q355.9 278.1 463.8 278.7Q336.4 265.4 464 267.9Q342.8 255.2 453.5 256Q613.3 280 848.5 316.1Z" fill="#ffc95c" opacity="0.135"/>
<path d="M847.6 326Q659.9 317.8 520.8 310.5Q425.9 301.9 524.7 303.3Q474.3 297.6 517.2 293.7Q472.7 288.5 540.9 287.1Q471.7 279.5 508 275.1Q479.8 271.4 516 266.9Q662.4 291.5 848.5 316.1Z" fill="#ffd065" opacity="0.135"/>
<path d="M847.6 326Q671.8 316.5 547.4 311.2Q484.9 302.9 550.1 302.9Q481.9 295.7 554.2 296.3Q455.8 286.3 538.1 287.9Q495.7 283.1 551.3 282.2Q490.1 275.6 548.9 275Q673.9 295.2 848.5 316.1Z" fill="#ffd870" opacity="0.146"/>
<path d="M847.6 326Q717.1 315.2 618.5 312.6Q576.3 307.2 617.4 306.6Q544.5 299.1 621.6 301.9Q562.4 295.7 607.5 295.5Q555.9 290 630 292.5Q547.2 284.1 630.6 287.5Q718.6 300.2 848.5 316.1Z" fill="#ffe288" opacity="0.177"/>
<path d="M847.6 326Q751.1 316.2 672.1 312.6Q639.5 309.2 678.7 309.9Q622.3 304.2 667.7 305.5Q651.9 303.6 685.1 303.8Q632.7 298.4 678.9 299.8Q641.9 296 669.6 295.6Q752 306.1 848.5 316.1Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M847.6 326Q787.4 318.7 742.2 316Q713.4 312.9 742.1 313.9Q706.4 310.3 745 312.2Q709.8 308.6 732.2 309Q715.8 307.2 734.3 307.3Q703.9 304.2 734.3 305.3Q788.1 312.1 848.5 316.1Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="398.9" cy="282.9" rx="11.9" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="433.6" cy="254" rx="9.7" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="437" cy="311.2" rx="4.3" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="383.2" cy="300.1" rx="12.4" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="384.4" cy="270.4" rx="5.2" ry="2.1" fill="#ffe288" opacity="0.55"/>
<path d="M856.1 332.3Q776.1 464.2 722.4 555.1Q683.1 599.8 697.3 563.9Q667.9 601.1 695.8 546.9Q662 589.9 679.5 549.6Q653.5 582.2 685.8 522.2Q652.8 564.1 676.9 515Q745.9 441.6 848.7 326.7Z" fill="#ffc95c" opacity="0.135"/>
<path d="M856.1 332.3Q783.4 445.3 727.1 538.2Q684.1 590.4 727.9 518.1Q698.8 555.2 722.1 510.2Q679.9 564.8 701.7 521.9Q671.1 561 698.9 510Q667.2 550.6 692 503.6Q758.9 427 848.7 326.7Z" fill="#ffd065" opacity="0.135"/>
<path d="M856.1 332.3Q785.9 436.9 730 525.8Q691.7 572.4 733.3 506Q694.9 555.9 717.6 514.7Q704.2 531.3 723.5 494.7Q674 559.4 714.2 494.9Q681 537.9 705 495Q769.2 424.4 848.7 326.7Z" fill="#ffd870" opacity="0.146"/>
<path d="M856.1 332.3Q802.1 411.4 757.2 480.7Q734.4 507.8 761.7 463.5Q729 506.1 755 463.4Q729.8 496 742.3 471.4Q719.3 501.1 741.2 464Q725 484.5 746 448.6Q788.2 401 848.7 326.7Z" fill="#ffe288" opacity="0.177"/>
<path d="M856.1 332.3Q819 381.5 792.8 422.6Q774.8 446.8 786.3 426.2Q772.9 443.5 787.9 418.1Q766.4 446.2 785.7 415.1Q762.8 445.1 782.7 413.3Q766.4 434.4 775.4 417.2Q810.7 375.3 848.7 326.7Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M856.1 332.3Q829 365.4 809.1 395.6Q801.7 405.1 805 397.6Q790.7 416.3 802.6 397.5Q798.4 402.7 804.1 392.1Q791.9 407.9 804.7 387.8Q787.6 410.2 798.9 392.1Q824.2 361.8 848.7 326.7Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="663.7" cy="556.1" rx="13" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="684.1" cy="592.9" rx="5.9" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="670.7" cy="550.5" rx="4.6" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="656.7" cy="599.5" rx="10" ry="3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="657.1" cy="600.1" rx="8.2" ry="1.7" fill="#ffe288" opacity="0.55"/>
<path d="M860.1 331.9Q835.8 456.1 820.6 558.7Q804 618.1 810.5 560.4Q800 597.1 807.3 536.1Q792 591.4 798.5 533.4Q777.3 611.9 788.5 535.7Q772.5 594.1 781.1 527.8Q811.1 449.8 851.4 329.6Z" fill="#ffc95c" opacity="0.135"/>
<path d="M860.1 331.9Q837 448.1 820.1 544.7Q811.3 574.3 816.8 525.9Q803.8 573.3 807.5 532.3Q793.2 584.5 798.2 538.4Q789.2 569.9 792.7 529.6Q776.2 590.6 783.1 537Q814.3 442.3 851.4 329.6Z" fill="#ffd065" opacity="0.135"/>
<path d="M860.1 331.9Q838.1 431.6 823.6 510Q816.1 540.3 821.9 496.6Q805.5 558 813.3 506.8Q804.5 538.6 809.5 498.1Q800.9 528.8 803.9 496.3Q790.7 545.1 797.3 498.7Q821.3 427.3 851.4 329.6Z" fill="#ffd870" opacity="0.146"/>
<path d="M860.1 331.9Q844.1 403.3 833.7 455.9Q827.9 479.7 830.3 454.9Q820.7 490.2 824 462.4Q816.4 490 820.5 458.4Q812 489.9 818.4 449.5Q811.7 473.8 812.9 453.6Q832.2 400.2 851.4 329.6Z" fill="#ffe288" opacity="0.177"/>
<path d="M860.1 331.9Q847.7 381 839.3 422.7Q832.6 447.6 836.2 423.4Q831.1 442 832.8 425.4Q826.8 447.5 830.2 423.9Q825.5 441.3 829.8 414.2Q821.5 445.3 825.2 420.7Q838.4 378.7 851.4 329.6Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M860.1 331.9Q849.9 361.9 845 390.4Q840.7 404.8 842.3 392.6Q839.7 402 841.3 390.1Q838.5 400.3 839.6 390.1Q837.2 398.7 837.8 390.6Q833.7 405.5 837.2 386Q845.5 360.8 851.4 329.6Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="810.8" cy="577.7" rx="4.7" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="771.3" cy="605.9" rx="8.1" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="794" cy="580.4" rx="7.1" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="792.3" cy="586.2" rx="5" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="790.4" cy="615.5" rx="7.8" ry="2.8" fill="#ffe288" opacity="0.55"/>
<path d="M848.7 328.2Q409.7 396.1 113 446Q-31.9 459.9 113.8 431.8Q-46 450.8 111.7 421.2Q-127.6 450.3 77.3 414.7Q-76.2 432.9 122.4 398.1Q-25.1 415.6 54 395.9Q405.8 365.4 847.5 318.3Z" fill="#ffc95c" opacity="0.135"/>
<path d="M848.7 328.2Q487.5 382.2 201.5 428.9Q40.6 446.2 254.5 411.2Q72.9 433.2 193.9 410Q107.5 419.9 228.6 396.7Q48 418.5 233.4 387.1Q36.3 411.1 217.6 380.2Q483.9 353.8 847.5 318.3Z" fill="#ffd065" opacity="0.135"/>
<path d="M848.7 328.2Q566.2 368.2 353.3 404.4Q286.3 410.5 389.1 391.4Q204.5 413.9 339.5 390.7Q215.4 405.6 372.1 379.6Q215.2 398.7 334.2 377.4Q279.1 383.6 379.8 364.7Q563.8 349 847.5 318.3Z" fill="#ffd870" opacity="0.146"/>
<path d="M848.7 328.2Q598.7 363.4 428.9 389.8Q311.4 403.1 420.4 384.7Q353.8 392.6 411.5 380.7Q276.1 397.3 429.1 373.4Q315.8 387.2 433.3 367.8Q296.5 384.5 414.6 365Q596.5 346.3 847.5 318.3Z" fill="#ffe288" opacity="0.177"/>
<path d="M848.7 328.2Q679.5 349.8 555.7 367.8Q493.7 375.9 570.5 363.2Q459.5 376.9 541.5 363.5Q479.6 371 544.4 359.8Q488.9 366.4 541.3 356.8Q475 364.8 548.9 352.5Q678.1 339.1 847.5 318.3Z" fill="#ffeca6" opacity="0.20800000000000002"/>
<path d="M848.7 328.2Q725.3 341.9 621 357.2Q579.7 361.8 630.3 353.6Q596.5 357.7 630.1 351.7Q573.7 358.6 638.7 348.6Q592.5 354.3 630.5 347.7Q561.5 356.2 619.2 347.2Q724.6 336.3 847.5 318.3Z" fill="#fff8d4" opacity="0.25"/>
<ellipse cx="-7.9" cy="438.4" rx="8.2" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="116.9" cy="444.8" rx="7.9" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="23.2" cy="418.2" rx="4.7" ry="1.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="-27.4" cy="407.9" rx="8.9" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="19.1" cy="416.7" rx="12.7" ry="2.9" fill="#ffe288" opacity="0.55"/>
<path d="M996.5 326C997.5 331.1 988.4 336 982.4 341.7C976.5 347.4 976 355.6 960.7 360.1C945.5 364.6 915.5 367.4 891 368.7C866.5 370.1 837.3 369.8 813.6 368C790 366.3 769.4 362 749.2 358.2C729 354.4 708.7 350.6 692.4 345.2C676.1 339.8 653.8 332.7 651.3 326C648.8 319.3 659.9 310 677.4 305C694.9 300 732.7 298.6 756.2 296C779.8 293.4 796.2 291.6 818.6 289.5C841.1 287.3 869.5 282.1 891.1 283.1C912.8 284.2 934.2 291.1 948.5 295.8C962.8 300.4 968.9 305.9 977 311C985 316 995.6 320.9 996.5 326Z" fill="#ffdc80" opacity="0.146"/>
<path d="M971.5 326C976.7 331.1 995.7 339 988.4 343.1C981.1 347.3 945.8 348.2 927.8 350.8C909.8 353.4 898.4 356.6 880.5 358.6C862.5 360.5 837.9 363.6 820.1 362.4C802.4 361.2 790.2 354.9 773.8 351.6C757.4 348.2 732.9 346.6 721.8 342.4C710.8 338.1 708.8 331.6 707.6 326C706.3 320.4 704.4 313.3 714.2 308.7C724.1 304 748 300.1 766.7 298.1C785.3 296.1 808.1 296.4 826.3 296.6C844.4 296.8 856.1 299.3 875.4 299.3C894.6 299.3 928.1 294.4 941.7 296.7C955.3 298.9 952 307.9 956.9 312.8C961.9 317.7 966.2 320.9 971.5 326Z" fill="#ffdc80" opacity="0.187"/>
<path d="M931.2 326C930 329.7 934.3 333.4 930 336.5C925.7 339.6 914.7 341.9 905.4 344.7C896.2 347.5 887.2 351.6 874.3 353.3C861.4 355.1 840.6 356.6 828.3 355.1C815.9 353.5 809 347.3 800.1 344.2C791.2 341.1 781.2 339.4 774.9 336.4C768.7 333.3 760.8 329.2 762.5 326C764.3 322.8 781.1 320.7 785.5 317C789.8 313.3 780.5 305.9 788.7 303.8C796.9 301.8 820.9 305.1 834.7 304.8C848.5 304.5 859 301.9 871.6 302C884.2 302.2 899.4 303.5 910.3 305.6C921.2 307.7 933.4 311.2 936.9 314.6C940.4 318 932.3 322.3 931.2 326Z" fill="#ffdc80" opacity="0.25"/>
<path d="M900.8 326C898.7 328.8 901.8 330.7 900.4 333.4C899 336.1 898.3 340.2 892.4 342.1C886.5 343.9 874.4 343.8 865.3 344.4C856.1 345.1 845.1 347.1 837.4 346.3C829.7 345.4 823.8 341.4 819 339.1C814.3 336.8 814.9 334.8 809 332.6C803.1 330.4 786.1 328.6 783.7 326C781.3 323.4 788.3 319.2 794.7 317.2C801.1 315.3 815.1 316 822.3 314.2C829.4 312.3 830.5 307.1 837.6 306C844.8 304.9 857.5 306.3 865.3 307.5C873.2 308.6 876.9 311.4 884.9 312.9C892.9 314.4 910.8 314.4 913.5 316.6C916.1 318.8 903 323.2 900.8 326Z" fill="#ffdc80" opacity="0.33299999999999996"/>
</svg>`,
  'strahlen-3': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q589.3 422.6 405.5 487.7Q262.1 521.7 385.9 474Q272.6 503.5 391.8 457.1Q247.1 495.2 392.6 441.5Q299.5 465.4 404.6 422.9Q241.3 466.1 358.2 420.3Q577.1 378.1 847.1 319.8Z" fill="#ffc95c" opacity="0.125"/>
<path d="M849.8 329.4Q647.2 401.5 490.7 455.6Q411.5 474.2 490.3 441.3Q433.1 455.7 496.1 427.2Q418 447.2 470.9 421.5Q433.4 430.5 469.4 409.4Q425.9 419.9 464.2 398.2Q636.6 363.1 847.1 319.8Z" fill="#ffd065" opacity="0.125"/>
<path d="M849.8 329.4Q653.6 393.2 509.1 441Q428.5 463.1 489.2 437.7Q401.9 460.6 499.8 424.9Q407.8 449.2 513.1 411.5Q429 433.5 501.2 404.9Q418.3 426.6 479.3 401.1Q645.3 363 847.1 319.8Z" fill="#ffd870" opacity="0.134"/>
<path d="M849.8 329.4Q715.6 370.3 608.5 409Q571 417.8 600.3 403.3Q573.4 409.9 599 396.5Q550.9 408.9 605 387.6Q545.4 403.2 621.5 375.9Q536.8 398.4 620.3 369Q710.9 353.3 847.1 319.8Z" fill="#ffe288" opacity="0.163"/>
<path d="M849.8 329.4Q739.6 361.4 661.3 388Q597.9 404.7 644.7 387.6Q612.4 395.9 662 378Q608.9 392.1 660.8 373.6Q596.3 390.8 648 372.4Q622.3 378.9 649.6 367.2Q735.9 348.2 847.1 319.8Z" fill="#ffeca6" opacity="0.192"/>
<path d="M849.8 329.4Q776.2 348.1 718 367.3Q694.4 373.5 712.7 366Q673.7 376.4 718 361.7Q695.3 367.7 724.1 357.3Q697.6 364.3 714.2 357.3Q691.5 363.2 708.3 356.1Q774.2 340.6 847.1 319.8Z" fill="#fff8d4" opacity="0.23"/>
<ellipse cx="369.8" cy="491.7" rx="11" ry="1.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="350" cy="474.8" rx="11.8" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="281.9" cy="477" rx="8.7" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="332.5" cy="425.9" rx="12.8" ry="3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="340" cy="456.1" rx="9.8" ry="1.9" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q709.6 436.9 602 513.1Q541.4 546.8 594.9 501.9Q533.9 537.4 577 498.8Q518.4 532.8 582.3 481.6Q498.7 530.8 587.4 464.5Q515.5 506.6 557.4 468.8Q690.4 405.2 847.2 322.9Z" fill="#ffc95c" opacity="0.125"/>
<path d="M852.2 331.2Q716.1 426 602.1 506.5Q549.5 536 608.7 489.9Q530.9 535.9 614 475.2Q567.2 502.4 607.2 467.9Q525 516.5 586.2 469.2Q519.8 508.2 592 454.2Q699.3 398.4 847.2 322.9Z" fill="#ffd065" opacity="0.125"/>
<path d="M852.2 331.2Q741.1 407.2 647.5 470.1Q594.7 502.7 644.2 464.7Q599.5 490.9 655.9 448.6Q620.6 469.1 647.4 444.9Q608.9 467.3 633.1 444.6Q605.9 460.2 630.2 437.4Q729.2 387.6 847.2 322.9Z" fill="#ffd870" opacity="0.134"/>
<path d="M852.2 331.2Q766.9 388.6 705.7 431Q672.1 450.2 696.5 429.5Q651.3 456.3 702.3 419.4Q646.8 452.4 690.9 419.8Q667 433.5 684.2 417.3Q641.8 442.3 684.9 410.3Q756.9 372.1 847.2 322.9Z" fill="#ffe288" opacity="0.163"/>
<path d="M852.2 331.2Q785.6 373.7 728.1 411.1Q693.7 431.9 729.5 406.2Q707.6 419 733.5 399.5Q694 423 721.1 402.7Q701.3 414.3 724.9 396.1Q690.2 416.7 721.6 393.7Q778.8 362.6 847.2 322.9Z" fill="#ffeca6" opacity="0.192"/>
<path d="M852.2 331.2Q811.6 353.8 781.4 375.2Q760.7 386.9 775.7 375.6Q765.8 381.3 779 371.1Q764.7 379.5 779.8 368.1Q761.5 378.9 777.3 367.1Q750.5 383.1 773.4 366.9Q808.2 348.3 847.2 322.9Z" fill="#fff8d4" opacity="0.23"/>
<ellipse cx="531.5" cy="529.1" rx="11.8" ry="1.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="581" cy="507.6" rx="11.5" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="547.4" cy="549.2" rx="6.4" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="518.7" cy="518.7" rx="10.4" ry="2.3" fill="#ffe288" opacity="0.55"/>
<ellipse cx="500.4" cy="524" rx="6" ry="1.6" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q659.4 318.2 530.5 313.4Q470.6 308.1 510.6 303.2Q467.2 298 518.7 294.2Q448.6 286.5 531 285.6Q445.8 276.5 518.5 274.7Q443.1 266.5 521 265.2Q662 291.2 848.5 316.1Z" fill="#ffc95c" opacity="0.125"/>
<path d="M847.6 326Q666 316.6 526.7 309Q454.2 302.5 521.6 301.7Q468.4 295.8 551.8 296.6Q438.2 285 533 286.8Q442.1 277.3 527.8 278.3Q441.8 269.3 528 270.3Q668.5 290.3 848.5 316.1Z" fill="#ffd065" opacity="0.125"/>
<path d="M847.6 326Q686.3 316.8 576 309.7Q519.5 304.5 581.2 304.8Q514.8 297.9 565.1 297.1Q501.5 290.4 554.1 289.8Q517.1 285.6 563.1 284.4Q522.4 279.9 554.1 277.3Q688.3 296.3 848.5 316.1Z" fill="#ffd870" opacity="0.134"/>
<path d="M847.6 326Q728.6 317.4 632 311.2Q600.4 308.3 646.8 308.6Q604.5 304.1 648.7 304.2Q599 299 634.2 298.3Q586.2 293.2 629.1 293.2Q610.2 290.9 627.4 288.5Q730 302 848.5 316.1Z" fill="#ffe288" opacity="0.163"/>
<path d="M847.6 326Q766.7 317.9 703.5 315.4Q667.3 311 711.8 312.5Q665.1 307.8 703.3 308.7Q660.9 304.4 708 306.1Q668.6 302.1 695.7 301.9Q655.2 297.8 697.6 299.1Q767.5 309.4 848.5 316.1Z" fill="#ffeca6" opacity="0.192"/>
<path d="M847.6 326Q799.3 319 754.4 316.1Q739.8 314.9 757.8 315.1Q741.2 313.3 764.1 313.9Q736.6 311.1 756.2 311.4Q731.2 308.8 763.5 310.3Q731.6 307.1 761.4 308.4Q799.8 314.1 848.5 316.1Z" fill="#fff8d4" opacity="0.23"/>
<ellipse cx="475.3" cy="310.1" rx="8.9" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="468.2" cy="289" rx="7.7" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="435.5" cy="304.3" rx="12.3" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="443.8" cy="295.5" rx="5.5" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="389.4" cy="295.3" rx="12.3" ry="2.8" fill="#ffe288" opacity="0.55"/>
<path d="M856.1 332.3Q777.9 454.4 720.8 543.9Q682.9 595.6 718.9 532.3Q664.7 602.8 699.6 541Q677.4 568.7 698.9 524.7Q648.8 589.7 682.4 529.6Q652.8 567.2 676.4 520.5Q750.9 434.1 848.7 326.7Z" fill="#ffc95c" opacity="0.125"/>
<path d="M856.1 332.3Q783.9 444.8 729.7 527.1Q705.5 558.3 728.4 515.2Q684.3 572.4 712.7 522.1Q676.8 568.4 711.3 509.9Q684.2 544.5 693.9 519.2Q661.1 561.3 691.5 508.2Q763.4 429.5 848.7 326.7Z" fill="#ffd065" opacity="0.125"/>
<path d="M856.1 332.3Q798.7 416.7 755.3 488Q734.5 512.3 757.4 472.1Q727.5 510.7 744 478.9Q719.2 510.9 743 469.3Q712.3 509.1 735.7 468.1Q700 514.6 731.9 462.2Q782.2 404.4 848.7 326.7Z" fill="#ffd870" opacity="0.134"/>
<path d="M856.1 332.3Q813.2 395.2 777.1 450Q753.8 479.8 780.5 437Q749.1 478.1 775.8 435.3Q744.8 475.8 770.4 434.4Q756.8 451.7 766.6 431.4Q746.2 457.8 763.9 426.9Q799.8 385.2 848.7 326.7Z" fill="#ffe288" opacity="0.163"/>
<path d="M856.1 332.3Q822.7 378.2 798.5 414Q785.8 430.7 797.5 410.4Q782.8 429.4 794 409.7Q775.7 433.6 791.6 407.7Q779.8 422.9 787.2 408.3Q767.3 434.1 785.1 405.8Q814.4 372 848.7 326.7Z" fill="#ffeca6" opacity="0.192"/>
<path d="M856.1 332.3Q834.4 358.3 818.4 382.3Q811 391.9 814 385.2Q808.5 392.1 813.3 383Q803.7 395.5 810.6 383.6Q800.5 396.7 810.8 380.2Q802.9 390.4 807.7 381.2Q830.2 355.2 848.7 326.7Z" fill="#fff8d4" opacity="0.23"/>
<ellipse cx="670" cy="536.5" rx="13" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="678.7" cy="559.6" rx="7.6" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="695.5" cy="523.3" rx="4.7" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="646.6" cy="576.5" rx="11.5" ry="2.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="694.2" cy="572" rx="5.5" ry="1.9" fill="#ffe288" opacity="0.55"/>
<path d="M860.1 331.9Q838 442.4 826 535.9Q811.5 580.2 819.3 520.5Q803 580.6 807.4 534.1Q797.1 570.3 804.3 512.9Q791.2 560.3 792.2 527.2Q785.3 550.3 789 506.6Q815.2 436.6 851.4 329.6Z" fill="#ffc95c" opacity="0.125"/>
<path d="M860.1 331.9Q840.5 435 827.2 507Q813.3 559.4 821.8 502.3Q810.3 544 812.2 512.5Q801.2 552.3 805.2 512.8Q790.6 566.7 801.2 501.3Q785.9 557.9 794.6 500.1Q820.4 429.8 851.4 329.6Z" fill="#ffd065" opacity="0.125"/>
<path d="M860.1 331.9Q843.2 411.9 831.6 475.6Q824.6 501.6 825.2 480.4Q820.1 497.9 823.4 466.1Q814.2 499.8 814.8 478.7Q805 514.6 810.1 475.9Q805.3 492.3 805.1 474.1Q826.8 407.7 851.4 329.6Z" fill="#ffd870" opacity="0.134"/>
<path d="M860.1 331.9Q844.3 395.4 835.3 452.1Q827 479.1 833.5 440Q824.4 473.8 826.4 452.1Q823.7 461 825.4 440.6Q814.6 480.6 820.5 444.1Q813.9 468.1 818.1 437.8Q832.9 392.5 851.4 329.6Z" fill="#ffe288" opacity="0.163"/>
<path d="M860.1 331.9Q849.4 371.7 842.3 406.2Q839.7 417.2 839.5 409Q834.4 427.8 837.4 406.7Q831.9 427.2 835.6 403.7Q831.6 418 833.3 402.5Q828.5 420 831.2 400.3Q842.2 369.8 851.4 329.6Z" fill="#ffeca6" opacity="0.192"/>
<path d="M860.1 331.9Q851.3 357.3 845.7 385Q843.2 393.7 844.8 382.1Q840.1 399.5 843.3 381.8Q840.1 393.7 842.6 378.5Q837.4 398.3 840.9 379.2Q836.6 395.4 838.5 382.7Q847.2 356.3 851.4 329.6Z" fill="#fff8d4" opacity="0.23"/>
<ellipse cx="810.9" cy="529.2" rx="4.2" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="781.4" cy="552.7" rx="6.2" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="809.8" cy="552.7" rx="7.7" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="796.9" cy="584.6" rx="9.4" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="824.5" cy="540.8" rx="6.6" ry="2.8" fill="#ffe288" opacity="0.55"/>
<path d="M982.1 326C986.8 331.5 1001 339.9 992.6 344.4C984.2 349 950.1 350.2 931.8 353.2C913.5 356.3 900.5 361.8 882.7 362.6C864.9 363.5 846.1 358.9 825 358.2C803.9 357.5 773.4 361.2 756.2 358.7C739 356.2 728.5 348.5 721.6 343.1C714.6 337.6 710.9 331.2 714.4 326C717.9 320.8 736.2 317.3 742.5 311.7C748.8 306 738.9 295.3 752.3 292C765.8 288.6 801.8 291.5 823.1 291.5C844.4 291.6 862.5 291 880.2 292.3C898 293.7 915.5 296.4 929.5 299.6C943.5 302.7 955.3 306.9 964.1 311.3C972.8 315.7 977.3 320.5 982.1 326Z" fill="#ffdc80" opacity="0.134"/>
<path d="M984 326C986.2 331.2 982.8 338.1 973 342.3C963.1 346.6 941.2 349.7 924.9 351.6C908.5 353.6 890.4 354.2 874.9 354.1C859.3 353.9 847.3 351.4 831.8 350.8C816.4 350.2 795.2 352.5 782.2 350.6C769.1 348.6 760.2 343.4 753.8 339.3C747.3 335.2 746.2 330.8 743.4 326C740.6 321.2 728.9 314 736.8 310.4C744.7 306.9 776.3 307.7 790.8 304.5C805.3 301.3 809.9 292.3 823.8 291.4C837.7 290.4 857.3 297.3 874.2 298.7C891.1 300.2 911 298.1 925.3 300.2C939.6 302.4 950.1 307.1 959.9 311.4C969.7 315.7 981.9 320.8 984 326Z" fill="#ffdc80" opacity="0.17300000000000001"/>
<path d="M945.8 326C945.5 329.9 942.1 334.8 934.3 337.7C926.6 340.6 909.5 341.1 899 343.4C888.5 345.6 881.8 350.9 871.5 351.2C861.2 351.5 850.3 345.7 837.2 345.1C824.1 344.6 803.8 349.1 793 347.8C782.2 346.5 775.1 340.9 772.2 337.3C769.4 333.7 776.2 329.8 775.7 326C775.2 322.2 765.7 317.6 769.3 314.3C772.9 310.9 786.2 307.2 797.4 305.8C808.6 304.4 823.9 307.2 836.5 306C849.1 304.8 862.8 298.2 873.2 298.6C883.6 299.1 888.5 306.1 898.9 308.7C909.4 311.2 928 311.2 935.8 314.1C943.6 317 946 322.1 945.8 326Z" fill="#ffdc80" opacity="0.23"/>
<path d="M902.4 326C900.9 328.2 893.4 330 889.5 331.8C885.7 333.7 883.6 335.2 879.4 337.1C875.1 339 870.4 342.7 864.2 343.2C857.9 343.8 849.8 340.9 841.9 340.4C833.9 339.9 823.4 341.4 816.7 340.3C810.1 339.2 802.9 336.2 801.9 333.8C800.9 331.4 810 328.5 810.8 326C811.5 323.5 805 321.1 806.4 318.9C807.8 316.7 812.9 313.7 818.9 312.6C824.9 311.5 834.7 313.3 842.4 312.4C850.1 311.6 858.7 307.1 865.1 307.4C871.5 307.7 875.3 312.4 880.8 314.3C886.4 316.2 894.8 316.8 898.4 318.8C902 320.7 903.9 323.8 902.4 326Z" fill="#ffdc80" opacity="0.307"/>
</svg>`,
  'strahlen-4': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q628.4 404.6 457.7 468.4Q360.2 490 458.3 451.2Q361.8 476.2 448.3 440.6Q336.2 470 480.6 418.5Q358 450.7 433.1 418.3Q342.8 441.6 448.7 400.7Q617.4 364.9 847.1 319.8Z" fill="#ffc95c" opacity="0.11699999999999999"/>
<path d="M849.8 329.4Q665 390.3 522.1 444.3Q430 465.2 515.4 432Q469.7 443.4 537.6 415Q446.4 438.9 504.2 413.3Q436 430.8 522.2 397.5Q428.2 422.1 518.9 387.5Q656.5 359.6 847.1 319.8Z" fill="#ffd065" opacity="0.11699999999999999"/>
<path d="M849.8 329.4Q696.6 378.7 587.4 417.5Q530.1 432.1 591.5 407.6Q499.2 432.1 586.8 400.4Q528.1 415.6 574.2 395.4Q510 412.1 574.3 386.8Q511.6 403.1 556.3 383.3Q690.5 356.3 847.1 319.8Z" fill="#ffd870" opacity="0.126"/>
<path d="M849.8 329.4Q721.4 370.2 629.7 401.2Q583.4 412.1 614.1 398.1Q556.4 413.3 631.5 387.1Q567.7 404 620.6 383.8Q563 399 630.8 374.8Q559.2 393.8 608.5 374.7Q716.4 352 847.1 319.8Z" fill="#ffe288" opacity="0.153"/>
<path d="M849.8 329.4Q763.4 353.9 688.2 378.3Q668.6 383.7 697.9 372Q658.1 382.5 688.8 370.4Q662.1 377.3 690.8 365.7Q655.5 375 695.7 360.3Q656.4 370.6 687.1 358.5Q760.5 343.3 847.1 319.8Z" fill="#ffeca6" opacity="0.18"/>
<path d="M849.8 329.4Q792.8 343.6 744.9 358.6Q715 366.9 743.9 356.9Q730.4 360.3 749.9 352.8Q714.9 362.2 739.6 353.3Q723.2 357.5 743.9 349.7Q726.6 354.2 748.3 346.1Q790.8 336.3 847.1 319.8Z" fill="#fff8d4" opacity="0.21600000000000003"/>
<ellipse cx="438.9" cy="467.6" rx="9.7" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="436" cy="412.3" rx="5.3" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="430.2" cy="450.4" rx="10.8" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="413.7" cy="442.9" rx="5.4" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="436.9" cy="403.2" rx="6.8" ry="2.6" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q735.1 415.7 634.9 486.3Q617.3 496.3 636.4 474Q593.2 498.9 633.3 463.8Q604.8 479.7 644.2 445Q588.6 477.5 618.5 448.6Q577.5 472.1 608.8 442.4Q719 389.2 847.2 322.9Z" fill="#ffc95c" opacity="0.11699999999999999"/>
<path d="M852.2 331.2Q746.1 402.6 659.8 466.7Q631.8 482.5 653.2 460.7Q634.3 471 665 443.6Q620.5 469.5 655.2 439.6Q605 469 647.5 434.3Q604.5 459.3 648.4 423.9Q733.7 382.2 847.2 322.9Z" fill="#ffd065" opacity="0.11699999999999999"/>
<path d="M852.2 331.2Q750.9 398.8 669.6 457Q646.2 468.7 665.7 449.9Q626.8 472.7 676.4 435.7Q630.5 462.7 654.2 441.4Q612.4 465.9 651.4 435.3Q616.6 455.6 664.4 419.7Q739.9 380.7 847.2 322.9Z" fill="#ffd870" opacity="0.126"/>
<path d="M852.2 331.2Q772 382.7 703.8 428.9Q668.1 450.6 706.1 422.5Q666.5 445.8 709.7 414.6Q661.9 442.9 710.6 408.3Q656.8 440.4 701.4 408.2Q657.7 434.1 690.4 409.2Q763.9 369.4 847.2 322.9Z" fill="#ffe288" opacity="0.153"/>
<path d="M852.2 331.2Q801.6 363 757.9 392.6Q737.1 404.2 762.1 385.6Q730.9 404.2 754 386.8Q728 402.1 757 381.2Q740.3 390.9 756 378.1Q730.8 393 748.3 379Q796.3 354.4 847.2 322.9Z" fill="#ffeca6" opacity="0.18"/>
<path d="M852.2 331.2Q815.9 350.6 783.5 372.9Q763.8 384.3 785.5 369.1Q775 375.3 782.4 368.9Q774.2 373.6 786.8 364Q772.1 372.7 786.1 362.2Q772.6 370.2 781.2 363.1Q813.1 346 847.2 322.9Z" fill="#fff8d4" opacity="0.21600000000000003"/>
<ellipse cx="603" cy="489.2" rx="4.4" ry="2.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="593.6" cy="477" rx="6.1" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="538.4" cy="498.1" rx="11.6" ry="2.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="599.4" cy="495.8" rx="8.2" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="551.8" cy="518.7" rx="5.2" ry="2.5" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q689.8 318.8 561.2 313.1Q503.9 308.2 564.1 306.4Q483.7 297.9 574.7 299Q519.1 292.8 582.7 291.3Q499.6 282.5 587.5 283.3Q533.4 277.2 578.8 274Q692.2 293.6 848.5 316.1Z" fill="#ffc95c" opacity="0.11699999999999999"/>
<path d="M847.6 326Q694 317.2 567.6 312.6Q531.4 307.3 570.4 304.8Q512.6 298.6 590.8 299.8Q519 292.2 569.8 290.9Q526 286 587.5 285.6Q531.1 279.5 567.4 276.8Q695.8 297.9 848.5 316.1Z" fill="#ffd065" opacity="0.11699999999999999"/>
<path d="M847.6 326Q714 317.2 606.4 310.8Q552.2 305.7 604.6 305.8Q576.2 302.6 600.7 300.1Q582.2 297.7 614.3 295.9Q558.3 290 626.4 291.7Q539 282.8 609.5 284.7Q715.7 299.5 848.5 316.1Z" fill="#ffd870" opacity="0.126"/>
<path d="M847.6 326Q756 317.7 682.4 314.4Q642.2 310.9 690.4 311.9Q655.8 308.2 693.5 308.2Q655.3 304.1 694.1 304.3Q661.2 300.7 690.9 300Q657.3 296.4 687.4 295.7Q757.1 306 848.5 316.1Z" fill="#ffe288" opacity="0.153"/>
<path d="M847.6 326Q782.3 319.2 731.6 316.2Q691.6 312.4 729.4 313.6Q691.4 309.7 728.8 310.9Q698.7 307.8 732.2 308.6Q704.4 305.7 733.8 306.2Q704 303.1 730.9 303.3Q783 311.5 848.5 316.1Z" fill="#ffeca6" opacity="0.18"/>
<path d="M847.6 326Q806.7 319.4 769 317.7Q756.6 316 772.7 316.1Q743.8 313.2 774.3 314.8Q753.4 312.6 769.5 312.8Q759.8 311.7 766.6 311Q748.7 309.1 769.3 309.7Q807.1 315 848.5 316.1Z" fill="#fff8d4" opacity="0.21600000000000003"/>
<ellipse cx="519.2" cy="301.5" rx="12.5" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="522.1" cy="302.2" rx="10" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="525.1" cy="297.2" rx="11.2" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="532.2" cy="283.9" rx="7.7" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="539.5" cy="312.5" rx="4.5" ry="2.8" fill="#ffe288" opacity="0.55"/>
<path d="M856.1 332.3Q791.4 435.2 744.5 506.7Q711.4 552.3 730 514.3Q694.8 559.6 730.5 498.7Q699.3 538.6 728.2 487Q701.3 521.3 708.2 498.7Q670.9 546.9 702.1 492Q767 416.9 848.7 326.7Z" fill="#ffc95c" opacity="0.11699999999999999"/>
<path d="M856.1 332.3Q800.2 414.8 761.3 478.3Q741.2 506.2 751 482.3Q723.4 517.9 747.1 475.4Q727.2 500.5 748.8 461Q723.9 492.8 733.6 469.1Q708.2 501.6 731.7 459.5Q782.3 401.4 848.7 326.7Z" fill="#ffd065" opacity="0.11699999999999999"/>
<path d="M856.1 332.3Q806.9 404.3 767.9 468.5Q753.7 483.3 766.4 457.9Q746 484.1 761 455.6Q743.3 478.2 751.5 458.8Q739.8 473.4 753.3 446.9Q724.8 483.9 745.5 447.8Q793.6 394.3 848.7 326.7Z" fill="#ffd870" opacity="0.126"/>
<path d="M856.1 332.3Q819.9 384.4 791.5 426.4Q770.6 454.9 786.9 426.9Q771.5 446.8 784.1 423.7Q774.1 436.3 777.9 424.9Q760.8 447.1 782.2 412.2Q765.8 433.3 778.5 410.2Q810 377 848.7 326.7Z" fill="#ffe288" opacity="0.153"/>
<path d="M856.1 332.3Q826.3 370.1 806.8 402Q794.6 417.3 800.6 405.2Q785.3 425.1 799.9 401.6Q791.3 412.5 800 396.8Q785.1 416.2 793.3 401.1Q781.5 416.4 791 399.6Q819.6 365.2 848.7 326.7Z" fill="#ffeca6" opacity="0.18"/>
<path d="M856.1 332.3Q835.2 356.3 820 379.3Q810.5 391.7 815.6 382.4Q810.3 389.3 818.4 376Q807.5 390.2 812.9 380.7Q803.1 393.5 812.8 378.1Q805.7 387.3 812.5 375.9Q831.1 353.2 848.7 326.7Z" fill="#fff8d4" opacity="0.21600000000000003"/>
<ellipse cx="708.8" cy="521.1" rx="11.2" ry="1.9" fill="#ffe288" opacity="0.55"/>
<ellipse cx="702.8" cy="533.9" rx="8.8" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="712.1" cy="557.1" rx="11.4" ry="1.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="699.2" cy="563.2" rx="5.7" ry="2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="707.9" cy="535.5" rx="8.2" ry="2.9" fill="#ffe288" opacity="0.55"/>
<path d="M1002 326C996.9 331.3 958.2 335 945.3 339.6C932.5 344.1 935.4 349.2 924.8 353.5C914.2 357.8 898.1 364.4 881.8 365.4C865.5 366.3 846 360.4 826.9 359.2C807.7 358 779.1 361.3 766.9 358.2C754.7 355 759 345.6 753.7 340.3C748.5 334.9 734.6 330.7 735.2 326C735.8 321.3 749.1 316.5 757.4 312.3C765.8 308.1 774.4 304.8 785.4 300.8C796.4 296.8 806.9 291.3 823.5 288.3C840.1 285.3 867.4 281.1 884.8 282.6C902.3 284.1 913.2 292.9 928.4 297.1C943.5 301.4 963.4 303.2 975.6 308C987.9 312.9 1007 320.7 1002 326Z" fill="#ffdc80" opacity="0.126"/>
<path d="M948.4 326C952.9 330.5 962.5 337.6 956.3 341.4C950.1 345.2 924.6 345.9 911.3 348.8C898 351.7 890.4 356.8 876.3 358.7C862.3 360.5 842.7 360.8 826.7 359.9C810.8 359.1 793.5 356.6 780.5 353.5C767.4 350.4 751.2 345.9 748.4 341.3C745.5 336.7 762.5 330.9 763.6 326C764.6 321.1 750.8 315.8 754.8 311.7C758.8 307.5 775.1 303.9 787.6 301.2C800 298.6 815.3 296.3 829.5 295.8C843.7 295.3 858.2 297.3 872.7 298.2C887.3 299.1 907.4 298.4 916.8 301.1C926.2 303.9 923.8 310.5 929.1 314.6C934.3 318.8 943.8 321.5 948.4 326Z" fill="#ffdc80" opacity="0.162"/>
<path d="M930.3 326C927.8 329.2 913.7 331.7 907.7 334.4C901.7 337.2 901.2 340.8 894.3 342.7C887.4 344.6 876 345.5 866.5 346C857.1 346.6 846.1 346.9 837.5 346C828.8 345.1 821.3 342.7 814.7 340.7C808.2 338.7 805.1 336.6 798.1 334.2C791.1 331.7 772.5 328.7 772.7 326C773 323.3 792.7 320.5 799.6 318.1C806.5 315.6 808.2 313.5 814.1 311.1C820.1 308.6 827 303.8 835.5 303.3C844 302.7 856.6 306.5 865.1 308C873.6 309.5 877 311.1 886.6 312.3C896.2 313.6 915.5 313 922.8 315.3C930.1 317.5 932.8 322.8 930.3 326Z" fill="#ffdc80" opacity="0.21600000000000003"/>
<path d="M904.2 326C903.7 328 893.6 330.2 889 331.9C884.4 333.6 881 334.5 876.7 336.3C872.4 338 868.9 342.3 863.4 342.5C857.9 342.8 850.4 338.8 843.7 338C837.1 337.2 829.9 338.6 823.6 337.8C817.3 337 808.8 335.3 806 333.3C803.1 331.4 804.6 328.1 806.6 326C808.5 323.9 814.9 322.5 817.7 320.5C820.4 318.5 819.2 315.8 823.1 314C827 312.2 834.4 310.4 840.9 309.9C847.5 309.4 855.8 310.1 862.5 310.8C869.1 311.5 875.8 312.6 880.7 314.1C885.6 315.6 887.9 317.7 891.8 319.6C895.7 321.6 904.6 324 904.2 326Z" fill="#ffdc80" opacity="0.28800000000000003"/>
</svg>`,
  'strahlen-5': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M849.8 329.4Q677.7 391.6 553.6 433.5Q469.2 455.2 535.6 426.9Q495.6 436.7 545.2 413.1Q459.3 435.4 530.1 406Q485.4 417 526 395.9Q450.2 415.5 536.7 381.7Q668.4 357.8 847.1 319.8Z" fill="#ffc95c" opacity="0.109"/>
<path d="M849.8 329.4Q695.5 379.2 567.3 424.5Q515.2 437.8 582.2 411.2Q520.4 427.2 580.1 402.6Q513.9 419.7 565.7 397.3Q531.2 405.8 580.2 384.1Q519.7 399.7 579.6 375Q688.9 355.2 847.1 319.8Z" fill="#ffd065" opacity="0.109"/>
<path d="M849.8 329.4Q710 373 604.3 411.3Q545.1 424.9 601.4 403Q557.4 414.3 616 391.8Q530.3 414.6 613.9 385.2Q532.1 406.9 612.4 378.4Q531.7 399.8 591.7 376.9Q704.7 353.5 847.1 319.8Z" fill="#ffd870" opacity="0.11800000000000001"/>
<path d="M849.8 329.4Q750.1 359.5 666.4 389.4Q631.3 396.7 680.9 378.4Q642.6 388.3 670.4 376Q638.2 384.2 673.8 369.8Q618.7 384.3 662.7 367.5Q615.3 380 669.3 360.4Q745.8 343.8 847.1 319.8Z" fill="#ffe288" opacity="0.14300000000000002"/>
<path d="M849.8 329.4Q776 349.7 722.2 368.2Q675.2 380.4 720.4 364.9Q698.6 370.5 710.5 364.1Q696.7 367.5 715.4 359.3Q681 368.4 714.6 356Q671 367.6 706.1 354.9Q773.5 340.6 847.1 319.8Z" fill="#ffeca6" opacity="0.168"/>
<path d="M849.8 329.4Q804.9 339.6 770 351.6Q742.3 358.6 769 349.4Q750.4 354.3 767.5 347.8Q743.9 354.1 763 347Q740.9 352.9 768.8 343.4Q752.6 347.6 762.6 343.1Q803.5 334.3 847.1 319.8Z" fill="#fff8d4" opacity="0.20199999999999999"/>
<ellipse cx="533.9" cy="393.7" rx="11.1" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="504.5" cy="420.5" rx="7.4" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="447" cy="413.6" rx="4.6" ry="2.1" fill="#ffe288" opacity="0.55"/>
<ellipse cx="527.2" cy="407.6" rx="11.5" ry="1.8" fill="#ffe288" opacity="0.55"/>
<ellipse cx="506.8" cy="405.1" rx="6.3" ry="2.3" fill="#ffe288" opacity="0.55"/>
<path d="M852.2 331.2Q744.1 405.6 655.9 469.1Q634.1 481.8 671.5 450Q601.5 491.4 660.1 446.7Q607.1 477.7 653.5 440.5Q594.8 474.9 651.4 431.5Q595.2 464.4 649.7 422.3Q731.7 385.3 847.2 322.9Z" fill="#ffc95c" opacity="0.109"/>
<path d="M852.2 331.2Q762.5 391.4 691.2 444.9Q644.2 471.4 692.6 434.5Q653.6 457.3 691.3 426.9Q638.7 457.9 685 422.4Q647 444.5 688.8 411.6Q632.4 445 670.9 414.1Q751.1 372.6 847.2 322.9Z" fill="#ffd065" opacity="0.109"/>
<path d="M852.2 331.2Q766.1 386.7 703.5 432.1Q653.9 461.2 705.5 424Q671.1 444.2 688.4 427.9Q644.7 453.7 696.9 416.2Q668.8 432.5 682.2 418.5Q641.3 442.6 688.8 407.9Q757 371.8 847.2 322.9Z" fill="#ffd870" opacity="0.11800000000000001"/>
<path d="M852.2 331.2Q788.5 371.7 740.9 405.1Q713.9 420.7 732.3 405.2Q709.9 418.3 734.1 399.3Q711.7 412.4 726.5 399.2Q716.6 404.6 726.9 394.1Q707.4 405.4 731.6 386.4Q781.5 360 847.2 322.9Z" fill="#ffe288" opacity="0.14300000000000002"/>
<path d="M852.2 331.2Q809.4 355.5 773.5 380.5Q757.5 390.4 777.7 375.3Q750.2 391.7 772.9 375.1Q755.8 385.1 769.3 374.1Q751.5 384.5 768.7 371.3Q749.3 382.7 773.8 365Q805.6 349.2 847.2 322.9Z" fill="#ffeca6" opacity="0.168"/>
<path d="M852.2 331.2Q822.7 346.3 794.6 365Q785.6 370.3 797.7 361.2Q778.8 372.5 794.8 361.2Q776.6 372 796.5 358.3Q777.7 369.5 793.9 358.1Q782.5 364.8 797.1 354.3Q820.2 342.2 847.2 322.9Z" fill="#fff8d4" opacity="0.20199999999999999"/>
<ellipse cx="645.7" cy="453.2" rx="9.4" ry="1.4" fill="#ffe288" opacity="0.55"/>
<ellipse cx="611.6" cy="473" rx="8.5" ry="2.7" fill="#ffe288" opacity="0.55"/>
<ellipse cx="601.2" cy="490.5" rx="5.7" ry="1.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="599.8" cy="465.5" rx="4.7" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="640.4" cy="481.9" rx="8.4" ry="2.1" fill="#ffe288" opacity="0.55"/>
<path d="M847.6 326Q705.1 319.3 591.1 314.6Q529.5 307.6 585.7 306.6Q542.7 301.7 603.8 301.1Q540.7 294.4 607.2 294.3Q556.1 288.7 590.9 285.6Q544.7 280.4 608.7 280.1Q707.4 295.2 848.5 316.1Z" fill="#ffc95c" opacity="0.109"/>
<path d="M847.6 326Q731.1 320.3 642.9 317.2Q579 309.3 654.8 311.3Q593.1 304.8 642.5 304.2Q580.2 297.7 634.3 297.6Q578.7 291.7 657.2 293.9Q586.8 286.6 644.9 286.9Q733 300.2 848.5 316.1Z" fill="#ffd065" opacity="0.109"/>
<path d="M847.6 326Q747.9 317.6 668 315.1Q636.3 311.7 663.4 310.2Q642.3 307.7 680.8 307.3Q625.1 301.5 667.6 301.4Q634.2 297.8 664.8 296.6Q634.2 293.2 672.7 292.8Q749.2 303.7 848.5 316.1Z" fill="#ffd870" opacity="0.11800000000000001"/>
<path d="M847.6 326Q763 318.8 698.3 315.8Q667.8 311.8 692 311.2Q671.6 308.9 693.3 307.9Q666.8 305 702 305.4Q669.8 302 691.5 301Q669.8 298.6 692.9 297.8Q764.1 307.1 848.5 316.1Z" fill="#ffe288" opacity="0.14300000000000002"/>
<path d="M847.6 326Q787.9 318.3 736.4 315.5Q719.4 314.1 745.7 314.6Q719.9 311.9 740.7 311.9Q722 309.9 746.1 310.2Q707.1 306.2 739.3 307.3Q715.4 304.8 738 305Q788.4 312.4 848.5 316.1Z" fill="#ffeca6" opacity="0.168"/>
<path d="M847.6 326Q816.4 320.1 785.4 318Q773.8 317 786.7 317.1Q771.8 315.6 785 315.7Q768.3 313.9 790.3 314.9Q776.7 313.5 789.3 313.5Q767.8 311.3 791.1 312.4Q816.8 316.2 848.5 316.1Z" fill="#fff8d4" opacity="0.20199999999999999"/>
<ellipse cx="564.9" cy="312.9" rx="5.2" ry="1.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="531.1" cy="277.8" rx="8.5" ry="2.2" fill="#ffe288" opacity="0.55"/>
<ellipse cx="583.3" cy="290.6" rx="8.2" ry="2.5" fill="#ffe288" opacity="0.55"/>
<ellipse cx="563.7" cy="283.2" rx="11" ry="2.6" fill="#ffe288" opacity="0.55"/>
<ellipse cx="519.8" cy="283.6" rx="9.1" ry="2.9" fill="#ffe288" opacity="0.55"/>
<path d="M958.2 326C959.2 331.5 960.6 337.9 954.7 343C948.8 348 936.8 354.5 922.8 356.5C908.9 358.4 886.1 355 871.1 354.8C856.1 354.5 844.7 355.9 832.8 354.8C820.9 353.8 809.5 351.2 799.6 348.5C789.7 345.9 780.5 342.7 773.4 339C766.4 335.2 757.2 330.3 757.2 326C757.2 321.7 768.9 317.9 773.4 313C777.8 308.1 774.9 300.5 784 296.8C793.2 293 813.6 290.6 828.3 290.4C843 290.2 856.4 294.7 872.3 295.5C888.2 296.3 910.8 292.8 923.6 295.2C936.3 297.6 943.1 304.9 948.9 310C954.7 315.1 957.3 320.5 958.2 326Z" fill="#ffdc80" opacity="0.11800000000000001"/>
<path d="M924.5 326C924.3 329.5 920.2 333.3 915.7 336.5C911.2 339.8 905.7 343.7 897.5 345.6C889.3 347.5 877 346.8 866.6 347.9C856.1 349 845.4 352.1 834.7 352C824 351.9 813.3 349.3 802.5 347.3C791.8 345.2 776 343 770.3 339.5C764.6 335.9 765.8 330.1 768.3 326C770.8 321.9 781.2 319.3 785.2 315C789.2 310.7 783.6 302.2 792.2 300.3C800.9 298.4 824.1 303.9 837.1 303.7C850.1 303.4 861 297.9 870.2 298.7C879.4 299.5 884.4 305.9 892.3 308.7C900.1 311.4 911.8 312.4 917.1 315.2C922.5 318.1 924.8 322.5 924.5 326Z" fill="#ffdc80" opacity="0.151"/>
<path d="M899 326C896.7 328.8 898.5 330.8 896.6 333.4C894.7 335.9 893 339.8 887.4 341.2C881.7 342.6 870.4 341.5 862.6 341.9C854.7 342.3 847.9 343.8 840.2 343.7C832.6 343.5 822.4 342.8 816.8 341.1C811.1 339.5 811.5 336.1 806.3 333.5C801.1 331 787.3 328.8 785.8 326C784.3 323.2 792.8 319.8 797.2 317C801.7 314.1 805.9 311.2 812.5 309C819.2 306.9 828.5 304.4 837.3 303.9C846.1 303.4 856.5 305.1 865.3 306.1C874.1 307 882.6 307.9 890.1 309.6C897.6 311.3 908.6 313.7 910.1 316.4C911.6 319.1 901.2 323.2 899 326Z" fill="#ffdc80" opacity="0.20199999999999999"/>
<path d="M883.3 326C883.9 327.6 885.2 329.7 883.5 331.2C881.7 332.7 876.7 333.9 872.8 334.9C868.8 336 864.7 336.5 859.6 337.4C854.6 338.3 847.7 340.6 842.4 340.4C837.2 340.2 832 337.8 828.1 336.3C824.2 334.8 820.2 333.1 819.2 331.4C818.3 329.7 822.5 327.8 822.2 326C822 324.2 816.3 321.8 817.8 320.4C819.3 318.9 826.7 318 831.2 317C835.6 316.1 839.4 315.3 844.4 314.6C849.3 313.8 856.2 312.2 860.9 312.7C865.5 313.1 869.1 315.9 872.2 317.3C875.4 318.8 877.9 320 879.8 321.4C881.6 322.9 882.7 324.4 883.3 326Z" fill="#ffdc80" opacity="0.26899999999999996"/>
</svg>`,
  'taumel': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-10 -2.8000000000000007L-8.56 0.3999999999999999L-5.199999999999999 2L-8.56 3.6L-10 6.800000000000001L-11.44 3.6L-14.8 2L-11.44 0.3999999999999999Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M0 -11L1.8 -7L6 -5L1.8 -3L0 1L-1.8 -3L-6 -5L-1.8 -7Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M11 -3.5L12.35 -0.5L15.5 1L12.35 2.5L11 5.5L9.65 2.5L6.5 1L9.65 -0.5Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  'tor-0': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L824 112.1L830 108.7L836 106L842 104.1L848 102.8L854 102.1L860 102L866 102.5L872 103.6L878 105.3L884 107.7L890 110.8L896 114.9L902 120.1L908 126.8L914 136L920 151.6L922 168L922 296Z" fill="#ffc24a"/>
<path d="M806.8 296L806.8 128.4L812.8 121.3L818.8 115.8L824.8 111.6L830.8 108.3L836.8 105.7L842.8 103.9L848.8 102.7L854.8 102.1L860.8 102.1L866.8 102.6L872.8 103.8L878.8 105.6L884.8 108.1L890.8 111.3L896.8 115.5L902.8 120.9L908.8 127.9L909.2 128.4L909.2 296Z" fill="#ffdc80"/>
<path d="M827.3 296L827.3 110.1L833.3 107.1L839.3 104.9L845.3 103.3L851.3 102.4L857.3 102L863.3 102.2L869.3 103L875.3 104.5L881.3 106.5L887.3 109.3L888.7 110.1L888.7 296Z" fill="#fff2bc" opacity="0.95"/>
</svg>`,
  'tor-1': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M818 296L818 116.5L824 112.1L830 108.7L836 106L842 104.1L848 102.8L854 102.1L860 102L866 102.5L872 103.6L878 105.3L884 107.7L890 110.8L896 114.9L898 116.5L898 296Z" fill="#ffc24a"/>
<path d="M826 296L826 110.8L832 107.7L838 105.3L844 103.6L850 102.5L856 102L862 102.1L868 102.8L874 104.1L880 106L886 108.7L890 110.8L890 296Z" fill="#ffdc80"/>
<path d="M838.8 296L838.8 105L844.8 103.4L850.8 102.4L856.8 102L862.8 102.2L868.8 102.9L874.8 104.3L877.2 105L877.2 296Z" fill="#fff2bc" opacity="0.95"/>
<path d="M820 296V142Q822 124 858 124Q894 124 896 142V296Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M822 148Q858 126 894 148V160Q858 148 822 160Z" fill="#d9c6b4" opacity="0.8"/>
<path d="M838.5 207C838.4 209.5 837.5 212.7 836 214.5C834.5 216.2 831.6 217.1 829.3 217.5C826.9 217.9 823.9 218 822.1 216.9C820.2 215.7 819 212.9 818.2 210.6C817.4 208.3 816.7 205.4 817.4 203.1C818 200.9 820 198.2 822 197C824 195.8 827 195.7 829.3 196.1C831.7 196.5 834.7 197.5 836.2 199.4C837.7 201.2 838.5 204.5 838.5 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M834.1 209.1C832.8 198.5 820.1 200.1 822.2 208.1C824.3 213.4 829.6 210.2 827.5 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M821.6 201.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857.2 207C857 209.4 855.5 211.7 854 213.6C852.5 215.5 850.5 217.9 848.4 218.3C846.3 218.7 843.4 217.5 841.4 216.2C839.4 215 837.1 213 836.4 210.8C835.7 208.7 836.3 205.6 837.2 203.4C838 201.3 839.7 199.5 841.6 198.1C843.5 196.7 846.2 195.1 848.5 195.3C850.7 195.5 853.8 197.3 855.3 199.3C856.7 201.2 857.4 204.6 857.2 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.1 209.1C851.8 198.5 839.1 200.1 841.2 208.1C843.3 213.4 848.6 210.2 846.5 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M840.6 201.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875.3 207C875.2 209.3 874.4 211.7 873.1 213.7C871.8 215.7 869.7 218.3 867.5 218.8C865.3 219.4 862 218.3 860 217C858 215.6 856.2 213.1 855.5 210.8C854.7 208.5 854.9 205.5 855.7 203.2C856.4 201 858.3 198.5 860.2 197.4C862.1 196.2 865 196.1 867.3 196.5C869.5 196.9 872.4 198 873.7 199.8C875.1 201.5 875.4 204.7 875.3 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M872.1 209.1C870.8 198.5 858.1 200.1 860.2 208.1C862.3 213.4 867.6 210.2 865.5 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.6 201.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M894.6 207C894.6 209.4 894.2 212.5 892.8 214.3C891.4 216.1 888.6 217.2 886.3 217.7C884 218.1 881 218.1 879 217C877 215.8 875.1 213.2 874.4 210.9C873.6 208.6 873.8 205.6 874.6 203.2C875.3 200.9 877 198 878.9 196.8C880.9 195.7 884 196 886.3 196.5C888.6 197 891.3 198.1 892.7 199.8C894 201.6 894.5 204.6 894.6 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M891.1 209.1C889.8 198.5 877.1 200.1 879.2 208.1C881.3 213.4 886.6 210.2 884.5 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.6 201.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M841.8 226C841.7 228.3 840.5 230.8 839.1 232.7C837.7 234.6 835.6 236.5 833.4 237.1C831.2 237.8 827.7 237.6 825.8 236.4C823.9 235.1 822.6 231.9 822.1 229.6C821.5 227.3 821.6 224.7 822.3 222.5C822.9 220.2 824.2 217.3 826 216C827.9 214.7 831.1 214.3 833.4 214.8C835.7 215.2 838.3 216.9 839.7 218.8C841.1 220.6 841.9 223.7 841.8 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M824.9 228.1C826.2 217.5 838.9 219.1 836.8 227.1C834.7 232.4 829.4 229.2 831.5 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M825.6 220.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.3 226C861.2 228.4 860 231.3 858.5 233C857 234.7 854.4 235.9 852.2 236.2C850.1 236.6 847.4 236.1 845.6 235C843.7 233.9 842 231.6 841.2 229.5C840.5 227.5 840.6 224.6 841.3 222.5C842 220.4 843.7 218.2 845.5 217C847.4 215.8 850.1 215 852.3 215.3C854.5 215.6 857.2 217 858.7 218.8C860.2 220.5 861.3 223.6 861.3 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M843.9 228.1C845.2 217.5 857.9 219.1 855.8 227.1C853.7 232.4 848.4 229.2 850.5 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M844.6 220.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M880.1 226C879.9 228.5 879 231.3 877.6 233.1C876.1 234.9 873.6 236.6 871.4 237C869.1 237.4 866.2 236.7 864.3 235.4C862.4 234.2 860.8 231.8 860 229.6C859.2 227.4 858.9 224.5 859.6 222.2C860.3 220 862.1 217.1 864 216.1C866 215 868.8 215.5 871.2 215.9C873.6 216.2 876.7 216.6 878.2 218.3C879.7 220 880.2 223.5 880.1 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.9 228.1C864.2 217.5 876.9 219.1 874.8 227.1C872.7 232.4 867.4 229.2 869.5 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.6 220.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898.7 226C898.8 228.3 897.9 231.3 896.5 233.1C895.1 234.9 892.5 236.4 890.3 236.8C888.1 237.3 885.1 236.8 883.2 235.6C881.3 234.4 879.8 231.9 878.9 229.7C878.1 227.4 877.6 224.4 878.2 222.1C878.9 219.7 880.8 216.8 882.8 215.6C884.8 214.5 888.1 214.7 890.3 215.3C892.5 216 894.7 217.5 896.1 219.3C897.5 221.1 898.6 223.7 898.7 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M881.9 228.1C883.2 217.5 895.9 219.1 893.8 227.1C891.7 232.4 886.4 229.2 888.5 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M882.6 220.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M837.4 245C837.3 247.4 836.8 250.2 835.4 252C834.1 253.8 831.6 255.4 829.3 255.9C827.1 256.4 824.1 256.2 822 255.1C819.9 253.9 817.4 251.4 816.7 249.1C816 246.8 816.9 243.6 817.8 241.3C818.7 238.9 820.1 236.3 822 235.1C824 233.9 827.1 233.5 829.4 233.9C831.6 234.4 834.4 235.9 835.7 237.8C837 239.6 837.4 242.6 837.4 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M834.1 247.1C832.8 236.5 820.1 238.1 822.2 246.1C824.3 251.4 829.6 248.2 827.5 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M821.6 239.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857.6 245C857.6 247.4 856 250.2 854.5 252C853 253.9 850.6 255.8 848.4 256.2C846.2 256.6 843.3 255.6 841.4 254.3C839.4 253.1 837.3 250.9 836.6 248.8C835.9 246.6 836.3 243.7 837 241.4C837.7 239.1 839.1 236.3 841 235C842.9 233.6 846.2 232.9 848.5 233.4C850.7 233.9 853 236 854.5 237.9C856.1 239.9 857.6 242.6 857.6 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.1 247.1C851.8 236.5 839.1 238.1 841.2 246.1C843.3 251.4 848.6 248.2 846.5 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M840.6 239.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M876 245C876 247.4 875 250.4 873.6 252.1C872.1 253.9 869.5 255.2 867.3 255.6C865.1 256 862.2 255.6 860.3 254.5C858.3 253.4 856.4 251.1 855.5 248.8C854.6 246.5 854.2 243.3 854.9 240.9C855.6 238.6 857.8 235.9 859.9 234.8C861.9 233.6 865 233.7 867.3 234.3C869.6 234.8 872.1 236.1 873.6 237.9C875 239.7 876 242.6 876 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M872.1 247.1C870.8 236.5 858.1 238.1 860.2 246.1C862.3 251.4 867.6 248.2 865.5 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.6 239.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M895.3 245C895.2 247.4 893.8 250.1 892.3 251.9C890.8 253.6 888.4 255.1 886.3 255.5C884.1 255.9 881.4 255.3 879.4 254.2C877.5 253.1 875.6 251 874.7 248.7C873.8 246.5 873.1 243.2 873.9 240.9C874.6 238.7 877.1 236.6 879.2 235.4C881.3 234.2 884.1 233.3 886.4 233.7C888.7 234 891.5 235.7 893 237.5C894.5 239.4 895.5 242.6 895.3 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M891.1 247.1C889.8 236.5 877.1 238.1 879.2 246.1C881.3 251.4 886.6 248.2 884.5 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.6 239.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M842.2 264C842.1 266.5 841.4 269.6 840 271.5C838.5 273.3 835.6 274.8 833.4 275C831.1 275.3 828.7 274.1 826.6 272.9C824.5 271.7 821.8 270.1 821 268C820.1 265.9 820.6 262.6 821.4 260.2C822.2 257.7 823.8 254.8 825.8 253.6C827.8 252.3 831 252.1 833.4 252.6C835.8 253 838.6 254.5 840.1 256.4C841.5 258.3 842.2 261.5 842.2 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M824.9 266.1C826.2 255.5 838.9 257.1 836.8 265.1C834.7 270.4 829.4 267.2 831.5 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M825.6 258.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861 264C860.9 266.3 859.5 268.9 858 270.6C856.6 272.3 854.3 273.7 852.2 274.2C850.1 274.6 847.5 274.2 845.5 273.2C843.4 272.1 840.7 270.2 840 268C839.2 265.9 840 262.6 840.9 260.3C841.8 258.1 843.5 255.8 845.4 254.7C847.3 253.6 850 253.4 852.2 253.7C854.4 254.1 857.2 255.1 858.6 256.8C860.1 258.6 861.1 261.7 861 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M843.9 266.1C845.2 255.5 857.9 257.1 855.8 265.1C853.7 270.4 848.4 267.2 850.5 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M844.6 258.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M880 264C880 266.5 879.4 269.5 877.9 271.4C876.5 273.3 873.7 275 871.4 275.4C869.1 275.9 865.9 275.3 864 274.1C862 272.8 860.5 270 859.9 267.7C859.2 265.4 859.1 262.5 859.8 260.3C860.6 258.1 862.3 255.5 864.2 254.4C866.1 253.3 868.9 253.4 871.2 253.7C873.6 254 876.8 254.6 878.3 256.3C879.7 258 880.1 261.5 880 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.9 266.1C864.2 255.5 876.9 257.1 874.8 265.1C872.7 270.4 867.4 267.2 869.5 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.6 258.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898.6 264C898.6 266.3 897.6 269 896.2 270.8C894.8 272.6 892.4 274.3 890.3 274.7C888.2 275.1 885.3 274.4 883.4 273.3C881.5 272.1 879.5 269.9 878.7 267.8C877.9 265.6 878 262.5 878.7 260.3C879.5 258.1 881.4 255.7 883.3 254.5C885.2 253.4 888.1 252.9 890.3 253.3C892.5 253.7 894.9 255.3 896.3 257.1C897.7 258.9 898.7 261.7 898.6 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M881.9 266.1C883.2 255.5 895.9 257.1 893.8 265.1C891.7 270.4 886.4 267.2 888.5 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M882.6 258.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M838.2 283C838.2 285.5 837.4 288.6 836 290.5C834.5 292.3 831.6 294 829.4 294.2C827.2 294.5 824.6 293.2 822.6 291.9C820.6 290.7 818.5 288.9 817.6 286.8C816.7 284.6 816.2 281.2 817 279C817.8 276.8 820.3 274.9 822.4 273.7C824.4 272.5 827.1 271.5 829.4 271.8C831.6 272.1 834.6 273.6 836 275.5C837.5 277.3 838.2 280.5 838.2 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M834.1 285.1C832.8 274.5 820.1 276.1 822.2 284.1C824.3 289.4 829.6 286.2 827.5 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M821.6 277.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857.3 283C857.5 285.4 856.6 288.8 855.1 290.6C853.6 292.3 850.5 293 848.2 293.3C845.9 293.6 843.1 293.6 841.3 292.5C839.4 291.4 838 288.8 837.1 286.6C836.2 284.4 835.4 281.2 836.1 279C836.8 276.8 839.2 274.6 841.2 273.4C843.3 272.2 846.2 271.1 848.4 271.6C850.6 272 852.8 274.2 854.3 276.2C855.7 278.1 857.2 280.6 857.3 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.1 285.1C851.8 274.5 839.1 276.1 841.2 284.1C843.3 289.4 848.6 286.2 846.5 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M840.6 277.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875.3 283C875.2 285.5 875 288.3 873.7 290.2C872.3 292.1 869.7 293.9 867.4 294.4C865.1 294.9 861.8 294.5 859.9 293.3C857.9 292 856.3 289.1 855.7 286.8C855 284.4 855.1 281.5 855.8 279.3C856.6 277.1 858.4 274.8 860.3 273.5C862.2 272.2 865.1 271.3 867.4 271.6C869.7 271.9 872.8 273.5 874.1 275.4C875.4 277.3 875.4 280.5 875.3 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M872.1 285.1C870.8 274.5 858.1 276.1 860.2 284.1C862.3 289.4 867.6 286.2 865.5 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.6 277.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M895.9 283C896 285.5 894.8 288.9 893.2 290.7C891.6 292.5 888.6 293.3 886.3 293.6C884 293.8 881.5 293.2 879.5 292.2C877.4 291.1 874.9 289.2 874 287C873.1 284.8 873.1 281.3 873.9 279C874.8 276.7 877 274.5 879.1 273.2C881.2 271.9 884.2 270.8 886.5 271.2C888.8 271.6 891.4 273.5 893 275.5C894.6 277.5 895.9 280.5 895.9 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M891.1 285.1C889.8 274.5 877.1 276.1 879.2 284.1C881.3 289.4 886.6 286.2 884.5 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.6 277.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M839.8 120C839.7 122.4 838.7 125.1 837.3 126.8C835.8 128.6 833.5 130 831.3 130.6C829.1 131.1 826.1 131 824.1 129.9C822.1 128.8 820.1 126.2 819.3 123.9C818.5 121.6 818.3 118.4 819.1 116C819.8 113.7 821.8 111.1 823.9 109.8C825.9 108.5 829.1 107.8 831.5 108.3C833.8 108.7 836.7 110.5 838.1 112.4C839.5 114.4 840 117.6 839.8 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M836.1 122.1C834.8 111.5 822.1 113.1 824.2 121.1C826.3 126.4 831.6 123.2 829.5 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M823.6 114.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.2 120C859.3 122.4 858.4 125.5 856.9 127.4C855.5 129.4 852.8 131.2 850.5 131.7C848.1 132.1 844.9 131.4 843 130C841.1 128.7 839.9 125.8 839.2 123.5C838.6 121.3 838.3 118.6 839 116.4C839.6 114.1 841.2 111.4 843.1 110.2C845 109 848.1 108.7 850.3 109.1C852.6 109.6 855 111.1 856.5 112.9C858 114.8 859.2 117.6 859.2 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M841.9 122.1C843.2 111.5 855.9 113.1 853.8 121.1C851.7 126.4 846.4 123.2 848.5 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M842.6 114.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.6 120C878.4 122.4 876.8 125.1 875.3 126.8C873.7 128.6 871.4 130 869.3 130.4C867.1 130.9 864.1 130.7 862.2 129.6C860.4 128.4 859 125.7 858.2 123.5C857.5 121.3 857.2 118.6 857.9 116.3C858.5 114 860 111.2 861.9 109.8C863.9 108.5 867.1 107.7 869.5 108.1C871.9 108.6 874.6 110.5 876.1 112.4C877.6 114.4 878.7 117.6 878.6 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M874.1 122.1C872.8 111.5 860.1 113.1 862.2 121.1C864.3 126.4 869.6 123.2 867.5 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.6 114.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M896.7 120C896.6 122.3 895.5 124.9 894.1 126.7C892.7 128.5 890.4 130.2 888.3 130.6C886.2 131 883.5 130.1 881.6 129C879.6 127.8 877.6 125.9 876.7 123.8C875.7 121.6 875.2 118.2 876 116C876.7 113.8 879.3 111.9 881.4 110.7C883.4 109.4 886.1 108.4 888.4 108.7C890.6 109 893.5 110.8 894.9 112.6C896.2 114.5 896.8 117.7 896.7 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M879.9 122.1C881.2 111.5 893.9 113.1 891.8 121.1C889.7 126.4 884.4 123.2 886.5 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M880.6 114.7q4.8 -3.6 9.6 -0.9" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M820 141Q858 127 896 141V133Q858 117 820 133Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L818 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M796 294L796 154.6L802 139L805 134L805 294Z" fill="#649092"/>
<path d="M797 149H815" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 152H813" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 185H815" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 188H813" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 221H815" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 224H813" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 255H815" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 258H813" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M811.3 170.9L805 173.5L799.6 177.6L799.6 214.4L805 218.5L811.3 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M811.3 170.9L805 173.5L799.6 177.6L799.6 214.4L805 218.5L811.3 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M818 295L818 116.5L825 121.5L825 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M898 296L898 116.5L904 122.1L910 129.5L916 140.1L922 168L922 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M900 294L900 121.2L906 127.3L909 131.1L909 294Z" fill="#649092"/>
<path d="M901 149H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 152H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M901 185H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 188H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M901 221H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 224H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M901 255H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 258H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M904.7 170.9L911 173.5L916.4 177.6L916.4 214.4L911 218.5L904.7 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M904.7 170.9L911 173.5L916.4 177.6L916.4 214.4L911 218.5L904.7 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898 295L898 116.5L891 121.5L891 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'tor-2': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M829 296L829 109.2L835 106.4L841 104.4L847 103L853 102.2L859 102L865 102.4L871 103.4L877 105L883 107.2L887 109.2L887 296Z" fill="#ffc24a"/>
<path d="M834.8 296L834.8 106.5L840.8 104.4L846.8 103L852.8 102.2L858.8 102L864.8 102.4L870.8 103.3L876.8 104.9L881.2 106.5L881.2 296Z" fill="#ffdc80"/>
<path d="M844.1 296L844.1 103.6L850.1 102.5L856.1 102L862.1 102.1L868.1 102.8L871.9 103.6L871.9 296Z" fill="#fff2bc" opacity="0.95"/>
<path d="M831 296V142Q833 124 858 124Q883 124 885 142V296Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M833 148Q858 126 883 148V160Q858 148 833 160Z" fill="#d9c6b4" opacity="0.8"/>
<path d="M848.4 207C848.4 209.4 847.5 212.4 846.1 214.1C844.6 215.8 841.9 216.6 839.7 217C837.5 217.3 834.6 217.4 832.9 216.3C831.1 215.3 829.9 212.5 829.2 210.4C828.4 208.2 827.8 205.5 828.4 203.3C829 201.2 830.9 198.6 832.8 197.5C834.7 196.4 837.5 196.3 839.7 196.6C842 197 844.8 198 846.2 199.8C847.7 201.5 848.4 204.6 848.4 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M844.2 209C843 198.9 830.9 200.4 833 208C835 213 840 210 838 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832.5 202q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866.1 207C865.9 209.3 864.5 211.5 863.1 213.3C861.7 215 859.8 217.3 857.8 217.7C855.8 218.1 853.1 216.9 851.2 215.7C849.3 214.6 847.1 212.7 846.5 210.6C845.8 208.6 846.4 205.6 847.2 203.6C848 201.6 849.6 199.9 851.4 198.6C853.1 197.3 855.7 195.7 857.9 195.9C860 196.1 862.9 197.8 864.3 199.7C865.7 201.5 866.3 204.7 866.1 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.2 209C861 198.9 848.9 200.4 851 208C853 213 858 210 856 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M850.5 202q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883.3 207C883.2 209.2 882.4 211.5 881.2 213.3C879.9 215.2 877.9 217.7 875.9 218.2C873.8 218.7 870.7 217.7 868.8 216.5C866.9 215.2 865.2 212.8 864.5 210.6C863.8 208.5 863.9 205.6 864.7 203.4C865.4 201.3 867.2 199 869 197.9C870.8 196.8 873.5 196.6 875.7 197C877.8 197.4 880.5 198.5 881.8 200.1C883.1 201.8 883.4 204.8 883.3 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M880.2 209C879 198.9 866.9 200.4 869 208C871 213 876 210 874 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868.5 202q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M851.7 226C851.6 228.2 850.5 230.6 849.2 232.3C847.9 234.1 845.9 236 843.8 236.6C841.7 237.1 838.4 237 836.6 235.8C834.8 234.6 833.6 231.6 833.1 229.4C832.5 227.2 832.6 224.8 833.3 222.7C833.9 220.5 835 217.8 836.8 216.5C838.6 215.3 841.6 214.9 843.8 215.3C846 215.8 848.5 217.4 849.8 219.1C851.1 220.9 851.8 223.8 851.7 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M835.8 228C837 217.9 849.1 219.4 847 227C845 232 840 229 842 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836.5 221q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M870.2 226C870.1 228.3 869 231 867.5 232.7C866.1 234.3 863.7 235.4 861.6 235.7C859.6 236 857.1 235.6 855.3 234.5C853.6 233.4 851.9 231.3 851.2 229.4C850.6 227.4 850.6 224.7 851.3 222.7C852 220.7 853.6 218.6 855.3 217.4C857 216.3 859.6 215.5 861.7 215.8C863.8 216.1 866.4 217.4 867.8 219.1C869.2 220.8 870.2 223.7 870.2 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.8 228C855 217.9 867.1 219.4 865 227C863 232 858 229 860 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854.5 221q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888 226C887.9 228.3 887 231 885.6 232.7C884.3 234.5 881.8 236.1 879.8 236.4C877.7 236.8 874.9 236.1 873.1 235C871.3 233.8 869.7 231.5 869 229.4C868.3 227.4 868 224.6 868.6 222.4C869.3 220.3 871 217.6 872.8 216.6C874.6 215.6 877.4 216 879.6 216.4C881.9 216.7 884.9 217.1 886.3 218.7C887.7 220.3 888.1 223.7 888 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M871.8 228C873 217.9 885.1 219.4 883 227C881 232 876 229 878 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.5 221q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M847.4 245C847.3 247.2 846.8 249.9 845.5 251.6C844.2 253.3 841.9 254.9 839.7 255.3C837.6 255.8 834.7 255.6 832.8 254.5C830.8 253.5 828.4 251.1 827.8 248.9C827.1 246.7 828 243.7 828.8 241.5C829.6 239.3 831 236.8 832.8 235.6C834.7 234.4 837.6 234.1 839.8 234.5C841.9 235 844.5 236.4 845.8 238.2C847 239.9 847.4 242.8 847.4 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M844.2 247C843 236.9 830.9 238.4 833 246C835 251 840 248 838 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832.5 240q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866.5 245C866.5 247.2 865 249.9 863.6 251.7C862.1 253.4 859.9 255.2 857.8 255.6C855.7 255.9 853 255 851.1 253.9C849.3 252.7 847.3 250.6 846.6 248.6C845.9 246.5 846.3 243.7 847 241.6C847.7 239.4 849 236.8 850.8 235.5C852.6 234.2 855.7 233.5 857.9 234C860 234.4 862.2 236.5 863.6 238.3C865.1 240.1 866.5 242.8 866.5 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.2 247C861 236.9 848.9 238.4 851 246C853 251 858 248 856 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M850.5 240q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M884 245C884 247.2 883 250.1 881.7 251.7C880.3 253.4 877.8 254.7 875.7 255.1C873.6 255.4 870.9 255.1 869.1 254C867.2 252.9 865.4 250.7 864.6 248.6C863.7 246.5 863.3 243.4 863.9 241.2C864.6 238.9 866.7 236.3 868.7 235.3C870.6 234.2 873.5 234.3 875.7 234.8C877.9 235.3 880.3 236.6 881.7 238.3C883 240 884 242.8 884 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M880.2 247C879 236.9 866.9 238.4 869 246C871 251 876 248 874 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868.5 240q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.1 264C852.1 266.4 851.4 269.3 850 271.1C848.6 272.8 845.9 274.2 843.8 274.4C841.6 274.7 839.3 273.5 837.4 272.4C835.4 271.3 832.9 269.8 832 267.8C831.2 265.8 831.7 262.6 832.5 260.4C833.2 258.1 834.7 255.3 836.6 254.1C838.5 252.9 841.6 252.7 843.8 253.2C846.1 253.6 848.7 255 850.1 256.8C851.5 258.6 852.1 261.6 852.1 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M835.8 266C837 255.9 849.1 257.4 847 265C845 270 840 267 842 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836.5 259q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M869.9 264C869.8 266.2 868.5 268.7 867.1 270.3C865.8 271.9 863.6 273.2 861.6 273.6C859.6 274 857.2 273.6 855.2 272.7C853.3 271.7 850.7 269.8 850 267.8C849.3 265.8 850.1 262.6 850.9 260.5C851.8 258.4 853.4 256.2 855.1 255.2C856.9 254.1 859.5 253.9 861.6 254.3C863.7 254.6 866.3 255.6 867.7 257.2C869.1 258.9 870 261.8 869.9 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.8 266C855 255.9 867.1 257.4 865 265C863 270 858 267 860 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854.5 259q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888 264C887.9 266.4 887.3 269.2 886 271C884.6 272.8 882 274.4 879.8 274.8C877.6 275.2 874.6 274.8 872.8 273.5C870.9 272.3 869.5 269.7 868.9 267.5C868.2 265.3 868.2 262.6 868.9 260.5C869.5 258.4 871.2 256 873 254.9C874.8 253.9 877.4 254 879.6 254.3C881.8 254.6 884.9 255.1 886.3 256.7C887.7 258.3 888 261.6 888 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M871.8 266C873 255.9 885.1 257.4 883 265C881 270 876 267 878 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.5 259q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.2 283C848.2 285.4 847.4 288.3 846 290.1C844.6 291.8 841.9 293.4 839.8 293.6C837.7 293.9 835.2 292.6 833.3 291.5C831.5 290.3 829.5 288.6 828.6 286.6C827.7 284.5 827.3 281.3 828 279.2C828.8 277.1 831.2 275.3 833.1 274.2C835.1 273 837.6 272.1 839.8 272.4C841.9 272.7 844.7 274.1 846.1 275.9C847.5 277.6 848.2 280.6 848.2 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M844.2 285C843 274.9 830.9 276.4 833 284C835 289 840 286 838 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832.5 278q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866.3 283C866.4 285.3 865.6 288.5 864.1 290.2C862.7 291.8 859.8 292.5 857.6 292.8C855.5 293.1 852.8 293 851.1 292C849.3 290.9 847.9 288.5 847.1 286.4C846.3 284.3 845.5 281.3 846.1 279.2C846.8 277.1 849.1 275.1 851 273.9C853 272.7 855.8 271.7 857.8 272.2C859.9 272.6 862 274.7 863.4 276.5C864.8 278.3 866.1 280.7 866.3 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.2 285C861 274.9 848.9 276.4 851 284C853 289 858 286 856 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M850.5 278q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883.3 283C883.2 285.3 883 288 881.7 289.8C880.5 291.6 878 293.3 875.8 293.8C873.6 294.3 870.5 293.9 868.7 292.7C866.8 291.5 865.3 288.8 864.7 286.6C864.1 284.4 864.1 281.6 864.9 279.5C865.6 277.4 867.2 275.2 869.1 274C870.9 272.8 873.6 271.9 875.8 272.2C878 272.5 880.9 274 882.2 275.8C883.4 277.6 883.4 280.7 883.3 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M880.2 285C879 274.9 866.9 276.4 869 284C871 289 876 286 874 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868.5 278q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M849.8 120C849.6 122.3 848.7 124.8 847.3 126.5C846 128.1 843.8 129.5 841.7 130C839.6 130.5 836.7 130.4 834.9 129.3C833 128.3 831.1 125.9 830.3 123.7C829.6 121.5 829.4 118.5 830.1 116.2C830.8 114 832.7 111.5 834.7 110.3C836.6 109.1 839.6 108.5 841.9 108.9C844.1 109.3 846.8 111 848.1 112.8C849.5 114.7 849.9 117.7 849.8 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M846.2 122C845 111.9 832.9 113.4 835 121C837 126 842 123 840 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M834.5 115q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868.2 120C868.2 122.3 867.4 125.2 866 127C864.6 128.9 862.1 130.6 859.9 131.1C857.7 131.5 854.5 130.8 852.8 129.5C851 128.2 849.9 125.5 849.2 123.4C848.6 121.2 848.4 118.7 849 116.6C849.6 114.4 851.1 111.9 852.9 110.7C854.7 109.6 857.6 109.3 859.7 109.7C861.8 110.1 864.2 111.6 865.6 113.3C867 115 868.1 117.7 868.2 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M851.8 122C853 111.9 865.1 113.4 863 121C861 126 856 123 858 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852.5 115q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M886.5 120C886.3 122.3 884.8 124.8 883.3 126.5C881.9 128.1 879.7 129.5 877.7 129.9C875.6 130.3 872.8 130.1 871 129C869.3 128 867.9 125.4 867.2 123.4C866.5 121.3 866.3 118.7 866.9 116.5C867.4 114.3 868.9 111.7 870.7 110.4C872.5 109.1 875.7 108.4 877.9 108.8C880.1 109.2 882.7 111 884.1 112.8C885.6 114.7 886.6 117.7 886.5 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M882.2 122C881 111.9 868.9 113.4 871 121C873 126 878 123 876 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M870.5 115q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M831 141Q858 127 885 141V133Q858 117 831 133Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L824 112.1L829 109.2L829 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M796 294L796 154.6L802 139L805 134L805 294Z" fill="#649092"/>
<path d="M819 294L819 118.7L825 114.5L827 113.3L827 294Z" fill="#38575e"/>
<path d="M797 149H826" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 152H824" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 185H826" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 188H824" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 221H826" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 224H824" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 255H826" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 258H824" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M817.1 151.6L806 156.2L806 235.8L817.1 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M817.1 151.6L806 156.2L806 235.8L817.1 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822.3 170.9L816 173.5L810.6 177.6L806.5 183L803.9 189.3L803 196L803.9 202.7L806.5 209L810.6 214.4L816 218.5L822.3 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822.3 170.9L816 173.5L810.6 177.6L806.5 183L803.9 189.3L803 196L803.9 202.7L806.5 209L810.6 214.4L816 218.5L822.3 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M811 158.3230854637602V171.3230854637602M811 163.5230854637602L816.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M811 220.6769145362398V233.6769145362398M811 225.87691453623978L816.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M829 295L829 109.2L836 114.2L836 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M887 296L887 109.2L893 112.7L899 117.3L905 123.2L911 131L917 142.4L922 168L922 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M889 294L889 113.3L895 117.1L898 119.5L898 294Z" fill="#649092"/>
<path d="M912 294L912 135.6L918 148L920 154.6L920 294Z" fill="#38575e"/>
<path d="M890 149H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 152H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M890 185H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 188H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M890 221H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 224H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M890 255H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 258H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M898.9 151.6L910 156.2L910 235.8L898.9 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898.9 151.6L910 156.2L910 235.8L898.9 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M893.7 170.9L900 173.5L905.4 177.6L909.5 183L912.1 189.3L913 196L912.1 202.7L909.5 209L905.4 214.4L900 218.5L893.7 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M893.7 170.9L900 173.5L905.4 177.6L909.5 183L912.1 189.3L913 196L912.1 202.7L909.5 209L905.4 214.4L900 218.5L893.7 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M905 158.3230854637602V171.3230854637602M905 163.5230854637602L910.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M905 220.6769145362398V233.6769145362398M905 225.87691453623978L910.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M887 295L887 109.2L880 114.2L880 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'tor-3': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M838 296L838 105.3L844 103.6L850 102.5L856 102L862 102.1L868 102.8L874 104.1L878 105.3L878 296Z" fill="#ffc24a"/>
<path d="M842 296L842 104.1L848 102.8L854 102.1L860 102L866 102.5L872 103.6L874 104.1L874 296Z" fill="#ffdc80"/>
<path d="M848.4 296L848.4 102.7L854.4 102.1L860.4 102L866.4 102.6L867.6 102.7L867.6 296Z" fill="#fff2bc" opacity="0.95"/>
<path d="M840 296V142Q842 124 858 124Q874 124 876 142V296Z" fill="#c4ae9d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M842 148Q858 126 874 148V160Q858 148 842 160Z" fill="#d9c6b4" opacity="0.8"/>
<path d="M857.4 207C857.4 209.4 856.5 212.4 855.1 214.1C853.6 215.8 850.9 216.6 848.7 217C846.5 217.3 843.6 217.4 841.9 216.3C840.1 215.3 838.9 212.5 838.2 210.4C837.4 208.2 836.8 205.5 837.4 203.3C838 201.2 839.9 198.6 841.8 197.5C843.7 196.4 846.5 196.3 848.7 196.6C851 197 853.8 198 855.2 199.8C856.7 201.5 857.4 204.6 857.4 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.2 209C852 198.9 839.9 200.4 842 208C844 213 849 210 847 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M841.5 202q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875.1 207C874.9 209.3 873.5 211.5 872.1 213.3C870.7 215 868.8 217.3 866.8 217.7C864.8 218.1 862.1 216.9 860.2 215.7C858.3 214.6 856.1 212.7 855.5 210.6C854.8 208.6 855.4 205.6 856.2 203.6C857 201.6 858.6 199.9 860.4 198.6C862.1 197.3 864.7 195.7 866.9 195.9C869 196.1 871.9 197.8 873.3 199.7C874.7 201.5 875.3 204.7 875.1 207Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M871.2 209C870 198.9 857.9 200.4 860 208C862 213 867 210 865 207" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.5 202q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M860.7 226C860.6 228.2 859.5 230.6 858.2 232.3C856.9 234.1 854.9 236 852.8 236.6C850.7 237.1 847.4 237 845.6 235.8C843.8 234.6 842.6 231.6 842.1 229.4C841.5 227.2 841.6 224.8 842.3 222.7C842.9 220.5 844 217.8 845.8 216.5C847.6 215.3 850.6 214.9 852.8 215.3C855 215.8 857.5 217.4 858.8 219.1C860.1 220.9 860.8 223.8 860.7 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M844.8 228C846 217.9 858.1 219.4 856 227C854 232 849 229 851 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M845.5 221q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M879.2 226C879.1 228.3 878 231 876.5 232.7C875.1 234.3 872.7 235.4 870.6 235.7C868.6 236 866.1 235.6 864.3 234.5C862.6 233.4 860.9 231.3 860.2 229.4C859.6 227.4 859.6 224.7 860.3 222.7C861 220.7 862.6 218.6 864.3 217.4C866 216.3 868.6 215.5 870.7 215.8C872.8 216.1 875.4 217.4 876.8 219.1C878.2 220.8 879.2 223.7 879.2 226Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.8 228C864 217.9 876.1 219.4 874 227C872 232 867 229 869 226" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.5 221q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M856.4 245C856.3 247.2 855.8 249.9 854.5 251.6C853.2 253.3 850.9 254.9 848.7 255.3C846.6 255.8 843.7 255.6 841.8 254.5C839.8 253.5 837.4 251.1 836.8 248.9C836.1 246.7 837 243.7 837.8 241.5C838.6 239.3 840 236.8 841.8 235.6C843.7 234.4 846.6 234.1 848.8 234.5C850.9 235 853.5 236.4 854.8 238.2C856 239.9 856.4 242.8 856.4 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.2 247C852 236.9 839.9 238.4 842 246C844 251 849 248 847 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M841.5 240q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875.5 245C875.5 247.2 874 249.9 872.6 251.7C871.1 253.4 868.9 255.2 866.8 255.6C864.7 255.9 862 255 860.1 253.9C858.3 252.7 856.3 250.6 855.6 248.6C854.9 246.5 855.3 243.7 856 241.6C856.7 239.4 858 236.8 859.8 235.5C861.6 234.2 864.7 233.5 866.9 234C869 234.4 871.2 236.5 872.6 238.3C874.1 240.1 875.5 242.8 875.5 245Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M871.2 247C870 236.9 857.9 238.4 860 246C862 251 867 248 865 245" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.5 240q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.1 264C861.1 266.4 860.4 269.3 859 271.1C857.6 272.8 854.9 274.2 852.8 274.4C850.6 274.7 848.3 273.5 846.4 272.4C844.4 271.3 841.9 269.8 841 267.8C840.2 265.8 840.7 262.6 841.5 260.4C842.2 258.1 843.7 255.3 845.6 254.1C847.5 252.9 850.6 252.7 852.8 253.2C855.1 253.6 857.7 255 859.1 256.8C860.5 258.6 861.1 261.6 861.1 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M844.8 266C846 255.9 858.1 257.4 856 265C854 270 849 267 851 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M845.5 259q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.9 264C878.8 266.2 877.5 268.7 876.1 270.3C874.8 271.9 872.6 273.2 870.6 273.6C868.6 274 866.2 273.6 864.2 272.7C862.3 271.7 859.7 269.8 859 267.8C858.3 265.8 859.1 262.6 859.9 260.5C860.8 258.4 862.4 256.2 864.1 255.2C865.9 254.1 868.5 253.9 870.6 254.3C872.7 254.6 875.3 255.6 876.7 257.2C878.1 258.9 879 261.8 878.9 264Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M862.8 266C864 255.9 876.1 257.4 874 265C872 270 867 267 869 264" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.5 259q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M857.2 283C857.2 285.4 856.4 288.3 855 290.1C853.6 291.8 850.9 293.4 848.8 293.6C846.7 293.9 844.2 292.6 842.3 291.5C840.5 290.3 838.5 288.6 837.6 286.6C836.7 284.5 836.3 281.3 837 279.2C837.8 277.1 840.2 275.3 842.1 274.2C844.1 273 846.6 272.1 848.8 272.4C850.9 272.7 853.7 274.1 855.1 275.9C856.5 277.6 857.2 280.6 857.2 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M853.2 285C852 274.9 839.9 276.4 842 284C844 289 849 286 847 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M841.5 278q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875.3 283C875.4 285.3 874.6 288.5 873.1 290.2C871.7 291.8 868.8 292.5 866.6 292.8C864.5 293.1 861.8 293 860.1 292C858.3 290.9 856.9 288.5 856.1 286.4C855.3 284.3 854.5 281.3 855.1 279.2C855.8 277.1 858.1 275.1 860 273.9C862 272.7 864.8 271.7 866.8 272.2C868.9 272.6 871 274.7 872.4 276.5C873.8 278.3 875.1 280.7 875.3 283Z" fill="#bcab9d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M871.2 285C870 274.9 857.9 276.4 860 284C862 289 867 286 865 283" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.5 278q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M858.8 120C858.6 122.3 857.7 124.8 856.3 126.5C855 128.1 852.8 129.5 850.7 130C848.6 130.5 845.7 130.4 843.9 129.3C842 128.3 840.1 125.9 839.3 123.7C838.6 121.5 838.4 118.5 839.1 116.2C839.8 114 841.7 111.5 843.7 110.3C845.6 109.1 848.6 108.5 850.9 108.9C853.1 109.3 855.8 111 857.1 112.8C858.5 114.7 858.9 117.7 858.8 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M855.2 122C854 111.9 841.9 113.4 844 121C846 126 851 123 849 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.5 115q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M877.2 120C877.2 122.3 876.4 125.2 875 127C873.6 128.9 871.1 130.6 868.9 131.1C866.7 131.5 863.5 130.8 861.8 129.5C860 128.2 858.9 125.5 858.2 123.4C857.6 121.2 857.4 118.7 858 116.6C858.6 114.4 860.1 111.9 861.9 110.7C863.7 109.6 866.6 109.3 868.7 109.7C870.8 110.1 873.2 111.6 874.6 113.3C876 115 877.1 117.7 877.2 120Z" fill="#ad9a8d" stroke="#4a372e" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M860.8 122C862 111.9 874.1 113.4 872 121C870 126 865 123 867 120" fill="none" stroke="#8a7469" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.5 115q4.5 -3.4 9.1 -0.8" fill="none" stroke="#d8cabb" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M840 141Q858 127 876 141V133Q858 117 840 133Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L824 112.1L830 108.7L836 106L838 105.3L838 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M796 294L796 154.6L802 139L805 134L805 294Z" fill="#649092"/>
<path d="M828 294L828 112.7L834 109.8L836 109L836 294Z" fill="#38575e"/>
<path d="M797 149H835" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 152H833" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 185H835" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 188H833" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 221H835" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 224H833" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 255H835" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 258H833" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M826.1 151.6L815 156.2L805.5 163.5L798.2 173L798.2 219L805.5 228.5L815 235.8L826.1 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M826.1 151.6L815 156.2L805.5 163.5L798.2 173L798.2 219L805.5 228.5L815 235.8L826.1 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M831.3 170.9L825 173.5L819.6 177.6L815.5 183L812.9 189.3L812 196L812.9 202.7L815.5 209L819.6 214.4L825 218.5L831.3 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M831.3 170.9L825 173.5L819.6 177.6L815.5 183L812.9 189.3L812 196L812.9 202.7L815.5 209L819.6 214.4L825 218.5L831.3 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M820 158.3230854637602V171.3230854637602M820 163.5230854637602L825.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M802 189.5V202.5M802 194.7L807.2 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M820 220.6769145362398V233.6769145362398M820 225.87691453623978L825.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M812 262.5V273.5M812 266.9L816.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M808.7 279.6L812 288.4L815.3 279.6M808.7 284H815.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M806 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M838 295L838 105.3L845 110.3L845 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M878 296L878 105.3L884 107.7L890 110.8L896 114.9L902 120.1L908 126.8L914 136L920 151.6L922 168L922 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M880 294L880 109L886 111.7L889 113.3L889 294Z" fill="#649092"/>
<path d="M912 294L912 135.6L918 148L920 154.6L920 294Z" fill="#38575e"/>
<path d="M881 149H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883 152H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M881 185H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883 188H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M881 221H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883 224H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M881 255H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M883 258H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M889.9 151.6L901 156.2L910.5 163.5L917.8 173L917.8 219L910.5 228.5L901 235.8L889.9 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M889.9 151.6L901 156.2L910.5 163.5L917.8 173L917.8 219L910.5 228.5L901 235.8L889.9 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M884.7 170.9L891 173.5L896.4 177.6L900.5 183L903.1 189.3L904 196L903.1 202.7L900.5 209L896.4 214.4L891 218.5L884.7 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M884.7 170.9L891 173.5L896.4 177.6L900.5 183L903.1 189.3L904 196L903.1 202.7L900.5 209L896.4 214.4L891 218.5L884.7 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M896 158.3230854637602V171.3230854637602M896 163.5230854637602L901.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M914 189.5V202.5M914 194.7L919.2 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M896 220.6769145362398V233.6769145362398M896 225.87691453623978L901.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M904 262.5V273.5M904 266.9L908.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M900.7 279.6L904 288.4L907.3 279.6M900.7 284H907.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M898 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878 295L878 105.3L871 110.3L871 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'tor-4': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M850 296L850 102.5L856 102L862 102.1L866 102.5L866 296Z" fill="#ffc24a"/>
<path d="M851.6 296L851.6 102.3L857.6 102L863.6 102.3L864.4 102.3L864.4 296Z" fill="#ffdc80"/>
<path d="M854.2 296L854.2 102.1L860.2 102L861.8 102.1L861.8 296Z" fill="#fff2bc" opacity="0.95"/>
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L824 112.1L830 108.7L836 106L842 104.1L848 102.8L850 102.5L850 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M796 294L796 154.6L802 139L805 134L805 294Z" fill="#649092"/>
<path d="M840 294L840 107.7L846 106.2L848 105.8L848 294Z" fill="#38575e"/>
<path d="M797 149H847" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 152H845" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 185H847" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 188H845" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 221H847" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 224H845" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 255H847" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 258H845" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M838.1 151.6L827 156.2L817.5 163.5L810.2 173L805.6 184.1L804 196L805.6 207.9L810.2 219L817.5 228.5L827 235.8L838.1 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M838.1 151.6L827 156.2L817.5 163.5L810.2 173L805.6 184.1L804 196L805.6 207.9L810.2 219L817.5 228.5L827 235.8L838.1 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.3 170.9L837 173.5L831.6 177.6L827.5 183L824.9 189.3L824 196L824.9 202.7L827.5 209L831.6 214.4L837 218.5L843.3 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.3 170.9L837 173.5L831.6 177.6L827.5 183L824.9 189.3L824 196L824.9 202.7L827.5 209L831.6 214.4L837 218.5L843.3 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832 158.3230854637602V171.3230854637602M832 163.5230854637602L837.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M814 189.5V202.5M814 194.7L819.2 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M832 220.6769145362398V233.6769145362398M832 225.87691453623978L837.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M812 262.5V273.5M812 266.9L816.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M808.7 279.6L812 288.4L815.3 279.6M808.7 284H815.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M806 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M850 295L850 102.5L857 107.5L857 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M866 296L866 102.5L872 103.6L878 105.3L884 107.7L890 110.8L896 114.9L902 120.1L908 126.8L914 136L920 151.6L922 168L922 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M868 294L868 105.8L874 107.1L877 108L877 294Z" fill="#649092"/>
<path d="M912 294L912 135.6L918 148L920 154.6L920 294Z" fill="#38575e"/>
<path d="M869 149H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 152H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M869 185H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 188H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M869 221H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 224H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M869 255H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 258H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M877.9 151.6L889 156.2L898.5 163.5L905.8 173L910.4 184.1L912 196L910.4 207.9L905.8 219L898.5 228.5L889 235.8L877.9 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M877.9 151.6L889 156.2L898.5 163.5L905.8 173L910.4 184.1L912 196L910.4 207.9L905.8 219L898.5 228.5L889 235.8L877.9 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.7 170.9L879 173.5L884.4 177.6L888.5 183L891.1 189.3L892 196L891.1 202.7L888.5 209L884.4 214.4L879 218.5L872.7 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.7 170.9L879 173.5L884.4 177.6L888.5 183L891.1 189.3L892 196L891.1 202.7L888.5 209L884.4 214.4L879 218.5L872.7 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M884 158.3230854637602V171.3230854637602M884 163.5230854637602L889.2 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M902 189.5V202.5M902 194.7L907.2 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M884 220.6769145362398V233.6769145362398M884 225.87691453623978L889.2 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M904 262.5V273.5M904 266.9L908.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M900.7 279.6L904 288.4L907.3 279.6M900.7 284H907.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M898 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866 295L866 102.5L859 107.5L859 295Z" fill="#d9a441" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'tor-5': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M855.5 296L855.5 102.1L860.5 102.1L860.5 296Z" fill="#ffc24a"/>
<path d="M794 296L794 168L800 140.1L806 129.5L812 122.1L818 116.5L824 112.1L830 108.7L836 106L842 104.1L848 102.8L854 102.1L855.5 102.1L855.5 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M796 294L796 154.6L802 139L805 134L805 294Z" fill="#649092"/>
<path d="M845.5 294L845.5 106.3L851.5 105.3L853.5 105.2L853.5 294Z" fill="#38575e"/>
<path d="M797 149H852.5" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 152H850.5" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 185H852.5" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 188H850.5" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 221H852.5" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 224H850.5" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M797 255H852.5" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799 258H850.5" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M843.6 151.6L832.5 156.2L823 163.5L815.7 173L811.1 184.1L809.5 196L811.1 207.9L815.7 219L823 228.5L832.5 235.8L843.6 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.6 151.6L832.5 156.2L823 163.5L815.7 173L811.1 184.1L809.5 196L811.1 207.9L815.7 219L823 228.5L832.5 235.8L843.6 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.8 170.9L842.5 173.5L837.1 177.6L833 183L830.4 189.3L829.5 196L830.4 202.7L833 209L837.1 214.4L842.5 218.5L848.8 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.8 170.9L842.5 173.5L837.1 177.6L833 183L830.4 189.3L829.5 196L830.4 202.7L833 209L837.1 214.4L842.5 218.5L848.8 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M837.5 158.3230854637602V171.3230854637602M837.5 163.5230854637602L842.7 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M819.5 189.5V202.5M819.5 194.7L824.7 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M837.5 220.6769145362398V233.6769145362398M837.5 225.87691453623978L842.7 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M812 262.5V273.5M812 266.9L816.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M808.7 279.6L812 288.4L815.3 279.6M808.7 284H815.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M806 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M860.5 296L860.5 102.1L866.5 102.6L872.5 103.7L878.5 105.5L884.5 107.9L890.5 111.1L896.5 115.3L902.5 120.6L908.5 127.5L914.5 137L920.5 153.8L922 168L922 296Z" fill="#4d7478" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M862.5 294L862.5 105.2L868.5 105.9L871.5 106.5L871.5 294Z" fill="#649092"/>
<path d="M912 294L912 135.6L918 148L920 154.6L920 294Z" fill="#38575e"/>
<path d="M863.5 149H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.5 152H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M863.5 185H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.5 188H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M863.5 221H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.5 224H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M863.5 255H919" fill="none" stroke="#243a42" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M865.5 258H917" fill="none" stroke="#649092" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M872.4 151.6L883.5 156.2L893 163.5L900.3 173L904.9 184.1L906.5 196L904.9 207.9L900.3 219L893 228.5L883.5 235.8L872.4 240.4" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.4 151.6L883.5 156.2L893 163.5L900.3 173L904.9 184.1L906.5 196L904.9 207.9L900.3 219L893 228.5L883.5 235.8L872.4 240.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M867.2 170.9L873.5 173.5L878.9 177.6L883 183L885.6 189.3L886.5 196L885.6 202.7L883 209L878.9 214.4L873.5 218.5L867.2 221.1" fill="none" stroke="#243a42" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M867.2 170.9L873.5 173.5L878.9 177.6L883 183L885.6 189.3L886.5 196L885.6 202.7L883 209L878.9 214.4L873.5 218.5L867.2 221.1" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M878.5 158.3230854637602V171.3230854637602M878.5 163.5230854637602L883.7 159.62308546376022" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M896.5 189.5V202.5M896.5 194.7L901.7 190.8" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M878.5 220.6769145362398V233.6769145362398M878.5 225.87691453623978L883.7 221.9769145362398" fill="none" stroke="#ffe2a0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M904 262.5V273.5M904 266.9L908.4 263.6" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M900.7 279.6L904 288.4L907.3 279.6M900.7 284H907.3" fill="none" stroke="#e9c47a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M898 116l5 14l-5 10l6 16" fill="none" stroke="#243a42" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'wimpel': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M0 0L0 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 0L0 -22" fill="none" stroke="#7a4520" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z" fill="#da5340" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
</svg>`,
  'wolke-a': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-85 0C-83 -30.8 -46.5 -55 -42.5 -24.7C-40.5 -51.1 -4 -52 0 -25.7C2 -52.5 38.5 -44.3 42.5 -17.5C44.5 -45.8 81 -28.8 85 -0.4Q95.8 0 68 5Q0 10.8 -68 5Z" fill="#fdeee4" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round" opacity="0.92"/>
<path d="M-78.2 0Q-34 -12.2 3.4 -2.2Q40.8 -14.4 79.9 0Q17 8.6 -78.2 0Z" fill="#cbb8da" opacity="0.782"/>
</svg>`,
  'wolke-b': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-60 0C-58 -28.4 -24 -49.4 -20 -21.4C-18 -46.6 16 -39.4 20 -14.2C22 -40.4 56 -26.6 60 -0.3Q68.4 0 48 3.9Q0 8.4 -48 3.9Z" fill="#fdeee4" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round" opacity="0.92"/>
<path d="M-55.2 0Q-24 -9.5 2.4 -1.7Q28.8 -11.2 56.4 0Q12 6.7 -55.2 0Z" fill="#cbb8da" opacity="0.782"/>
</svg>`,
  'wolke-c': `<svg xmlns="http://www.w3.org/2000/svg" overflow="visible">
<path d="M-115 0C-113 -31.6 -73 -51.6 -69 -20.5C-67 -49.1 -27 -53 -23 -24.4C-21 -53.3 19 -61.7 23 -32.7C25 -62.4 65 -49 69 -19.3C71 -50.1 111 -31.3 115 -0.5Q128.2 0 92 6.2Q0 13.2 -92 6.2Z" fill="#fdeee4" stroke="#8a74a6" stroke-width="1.8" stroke-linejoin="round" opacity="0.92"/>
<path d="M-105.8 0Q-46 -15 4.6 -2.6Q55.2 -17.6 108.1 0Q23 10.6 -105.8 0Z" fill="#cbb8da" opacity="0.782"/>
</svg>`,
};

// Plätze (Rahmen-px)
export const OROGAS_POSITIONS = {"stimmungFormat":"[Figur, x, y, Bewegung, VerzugS, Massstab]","stimmung":[["wimpel",70,544,"wimpel",0,1],["wimpel",116,542,"wimpel",0.7,0.7],["schwebstein",742,196,"schweben",0,1],["schwebstein",716,250,"schweben",1.1,0.7],["schwebstein",706,180,"schweben",2.3,0.6],["schwebstein",966,210,"schweben",0.6,0.8],["schwebstein",690,296,"schweben",1.8,0.5],["schwebstein",982,150,"schweben",2.9,0.55],["funkel",700,70,"funkel",0,1],["funkel",320,236,"funkel",1.4,0.9],["funkel",722,340,"funkel",2.6,1.3],["funkel",100,372,"funkel",3.3,0.8],["funkel",540,408,"funkel",0.9,0.9],["funkel",612,262,"funkel",2.1,1],["funkel",820,40,"funkel",3.9,1.2],["funkel",934,72,"funkel",1.8,0.9],["funkel",200,214,"funkel",4.2,0.7],["funkel",470,110,"funkel",2.9,0.7],["wolke-b",-30,196,"ziehen",0,1],["wolke-a",-90,452,"ziehen",9,1],["wolke-c",130,690,"ziehen",4,0.8],["wolke-a",580,692,"ziehen",17,0.9],["wolke-b",996,236,"ziehen",13,1],["wolke-b",300,22,"ziehen",6,0.8],["wolke-a",1010,560,"ziehen",21,1]],"staubfall":[[768,130],[800,50],[916,50],[952,130],[760,290],[956,290]],"lampen":[[750,252],[972,252]],"schlussstein":[858,84],"reihenfolge":{"0":["strahlen-0","tor-0","gesicht","liegt-anemor","liegt-pyrrheus","liegt-chionea","liegt-selandra","liegt-brontar"],"1":["strahlen-1","ritzen-1","tor-1","ritzen-1","auge-1","riegel-brontar","finger-1","liegt-anemor","liegt-pyrrheus","liegt-chionea","liegt-selandra"],"2":["strahlen-2","ritzen-2","tor-2","ritzen-2","auge-2","riegel-selandra","riegel-brontar","finger-2","liegt-anemor","liegt-pyrrheus","liegt-chionea"],"3":["strahlen-3","ritzen-3","tor-3","ritzen-3","auge-3","riegel-chionea","riegel-selandra","riegel-brontar","liegt-anemor","liegt-pyrrheus"],"4":["strahlen-4","ritzen-4","tor-4","ritzen-4","riegel-pyrrheus","riegel-chionea","riegel-selandra","riegel-brontar","liegt-anemor"],"5":["strahlen-5","ritzen-5","tor-5","ritzen-5","riegel-anemor","riegel-pyrrheus","riegel-chionea","riegel-selandra","riegel-brontar"]},"goldstaubFormat":"[x, y, Radius, VerzugS]","goldstaub":[[808,131,2.6,-0.011156100546941161],[679,306,1.3,-9.739534913329408],[446,320,2.4,-9.909626388689503],[757,430,1,-7.805685315979645],[777,209,1,-6.882754295831546],[774,339,1.6,-9.818116376874968],[441,348,1.5,-5.675052379956469],[838,478,2,-4.600777909858152],[768,294,1.9,-10.23043505451642],[663,334,1,-9.71901377174072],[665,318,2,-9.073077963432297],[784,371,2,-1.204171237302944],[955,265,2.4,-9.87577735609375],[672,323,1.2,-3.465710374293849],[452,413,2.2,-3.215809462359175],[897,515,1.1,-9.390813418431208],[838,154,2.3,-9.518289867555723],[628,282,2.4,-5.6314941484015435],[567,358,2.4,-0.18703288747929037],[693,538,2.5,-4.07920726086013],[907,156,1.8,-0.9229109433945268],[720,272,1,-2.526957745430991],[609,436,1.7,-3.2297139370348305],[664,499,2.2,-6.5189102597068995],[900,207,1.3,-3.1075086256023496],[802,315,1.4,-2.387498504249379],[598,301,2.4,-1.9334979967679828],[668,509,2.3,-2.478034597588703],[872,215,2.5,-2.5303806436713785],[732,271,2,-8.560818451223895],[473,385,1.6,-0.42221013992093503],[724,535,2,-3.4307471446227282],[851,292,1.6,-3.277754414593801],[716,371,1.8,-3.6944243002217263],[480,315,2.1,-1.5413551272358745],[851,418,1,-8.744769458426163],[905,116,0.9,-0.25128704286180437],[607,310,1.3,-10.92312745261006],[674,326,1.3,-2.045617406954989],[898,482,2.3,-0.8688777841161937],[803,252,1.4,-7.355565320467576],[768,296,1.1,-1.0565439972560853],[706,471,1.2,-9.786361114820465],[864,351,1.7,-6.520403054310009],[878,198,0.9,-8.685605726903304],[591,282,1.3,-8.766594710526988],[520,433,1.3,-5.899130074074492],[727,354,1.3,-3.872730889124796],[887,152,2.4,-8.714354429161176],[660,358,1.2,-6.775005056289956],[444,340,1.9,-5.991147795459256],[766,346,2.2,-5.742801596177742],[877,145,1.6,-5.480187281733379],[753,375,2.3,-0.04080518591217697],[689,378,1.7,-0.3288174772169441],[671,516,2.4,-10.778610170586035],[845,281,1.8,-7.7744098266121],[701,340,1.2,-9.947829938260838],[535,400,1.1,-4.025222005089745],[818,397,1.9,-9.646706294966862],[803,302,2.2,-8.328757293289527],[730,293,1.5,-3.4922188397031277],[533,341,2,-8.227623952319846],[668,486,2,-2.2196943394374102],[838,271,2.1,-1.0028945987578481],[763,320,1.1,-9.469916104106233],[494,429,2,-8.304965579649433],[757,448,2,-3.763733361614868],[776,139,2.5,-8.97191634750925],[761,294,2.3,-3.6641706328373402],[481,401,1.4,-10.035368835320696],[854,536,1.7,-7.1260371066164225],[842,200,1,-2.9138468315359205],[804,279,1.4,-3.0330360147636384],[607,311,2.2,-2.7936353550758213],[758,399,1.7,-10.922374007059261],[927,228,0.9,-6.197140030330047],[653,278,1.9,-5.8968705262523144],[529,344,1.7,-9.738746462156996],[847,493,1,-3.7245671830605716],[847,146,1.7,-2.068179610883817],[610,366,2.1,-9.125837131170556],[438,430,1.9,-6.001363167306408],[717,499,2,-3.247994442237541],[806,265,1.2,-5.838778927689418],[819,313,1.8,-3.3274034808855504],[553,455,1,-1.8713261687662452],[699,533,1.3,-7.539088279707357],[860,193,0.9,-5.073681022739038],[828,371,2,-1.0338419142644852]],"wellenMitte":[858,312]};
