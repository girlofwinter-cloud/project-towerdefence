// Karawanenrast (Akt III, B-387; Bauvorlage docs/design/elemente/Karte-Karawanenrast.md): gemalte Szene (SVG), Lichtkreise der Laternen
// und bewegte Figuren vom designer. Quelle docs/design/export/karawanenrast/. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-karawane-scene.mjs, nicht von Hand ändern.
export const CARAVAN_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#e8954d"/>
<path d="M352.6 300C352.9 355.7 289.4 418.9 228.1 467.6C166.7 516.2 79.2 577.5 -15.5 591.7C-110.1 606 -262.7 587.5 -339.8 552.8C-416.9 518.2 -453.3 440.3 -478.1 383.8C-503 327.3 -511.1 270.9 -489 213.8C-466.8 156.8 -424.7 78.1 -345.1 41.6C-265.6 5 -106.7 -21 -11.5 -5.7C83.8 9.6 165.5 82.5 226.2 133.4C286.9 184.3 352.3 244.3 352.6 300Z" fill="#f5b565" opacity="0.5"/>
<path d="M567.4 120C552.5 160.6 537.1 190.5 495.7 223.1C454.2 255.6 390.2 306 318.8 315.2C247.5 324.3 130.3 301.2 67.6 278C4.9 254.8 -35.3 211.9 -57.5 176C-79.8 140.1 -87.4 97.6 -65.9 62.5C-44.4 27.4 8.3 -14 71.6 -34.5C134.8 -55.1 228.2 -63.1 313.8 -60.8C399.4 -58.5 542.9 -50.8 585.2 -20.6C627.5 9.5 582.4 79.4 567.4 120Z" fill="#f5b565" opacity="0.34"/>
<path d="M928.4 30C923.9 58 838.4 87.1 786.3 109.1C734.2 131.1 681.1 155.3 615.8 162C550.5 168.7 465.8 162 394.5 149.4C323.2 136.8 225.9 116.3 187.8 86.4C149.8 56.6 139.2 4.8 166.5 -29.7C193.7 -64.2 274.3 -103.6 351.3 -120.6C428.3 -137.6 551.4 -142.1 628.5 -131.8C705.6 -121.5 763.8 -85.7 813.8 -58.7C863.8 -31.8 933 2 928.4 30Z" fill="#f5b565" opacity="0.3"/>
<path d="M658.9 330C663.3 359 645.9 400.7 613 423.4C580.1 446.2 516.8 459 461.7 466.4C406.6 473.7 335 480.7 282.3 467.6C229.6 454.4 160.4 418.5 145.6 387.6C130.7 356.8 172.4 316.9 193.2 282.4C214 247.9 226.2 193.5 270.4 180.5C314.6 167.6 405.7 193.1 458.3 204.6C511 216.1 552.8 228.6 586.2 249.5C619.7 270.4 654.4 301 658.9 330Z" fill="#c9733a" opacity="0.26"/>
<path d="M1131 160C1142 201.3 1139.4 265.5 1099.3 301.2C1059.2 336.9 960.9 369.9 890.4 374.1C819.9 378.4 744.7 349 676.1 326.7C607.4 304.3 506.4 279.8 478.7 239.9C451.1 200 479.6 130.8 510.2 87.3C540.8 43.7 600.4 -2.2 662.6 -21.3C724.7 -40.4 821 -39.8 882.9 -27.4C944.7 -15 992.4 21.9 1033.8 53.1C1075.1 84.4 1120.1 118.7 1131 160Z" fill="#c9733a" opacity="0.3"/>
<path d="M1427.4 560C1420.1 601.2 1299.5 635.5 1237.8 673.9C1176.1 712.2 1135.5 776.7 1057.1 790C978.7 803.4 834.9 781.7 767.4 753.8C699.8 726 675.8 666.5 651.9 622.8C628 579.2 597.2 527.8 623.9 491.8C650.5 455.8 739.8 434 812.1 406.9C884.3 379.8 979 326 1057.3 329.3C1135.6 332.6 1219.9 388.3 1281.6 426.8C1343.3 465.3 1434.7 518.8 1427.4 560Z" fill="#c9733a" opacity="0.34"/>
<path d="M775.9 640C777.7 674.7 719.5 720.2 652.7 745.7C586 771.2 468.8 789.3 375.5 793C282.2 796.7 171.3 785.1 92.9 768.1C14.5 751.2 -56.8 722.1 -94.9 691.3C-133 660.5 -163.2 615.6 -135.8 583.4C-108.3 551.1 -15.4 513.4 69.8 497.6C154.9 481.7 279.6 481.6 374.9 488.2C470.3 494.9 575 512.3 641.8 537.6C708.6 562.9 774.1 605.3 775.9 640Z" fill="#c9733a" opacity="0.3"/>
<path d="M1017.1 520C1019.1 543.6 958.4 577.4 920.8 593.6C883.3 609.9 834.5 614.4 791.5 617.5C748.5 620.5 697.2 622.3 662.7 611.9C628.2 601.5 608.4 578.1 584.5 554.8C560.7 531.6 511.6 498.1 519.6 472.3C527.7 446.5 587.4 409.5 633.1 400.1C678.8 390.7 747.8 407.1 793.7 415.7C839.6 424.4 871.3 434.6 908.5 452C945.8 469.4 1015 496.4 1017.1 520Z" fill="#f5b565" opacity="0.34"/>
<path d="M418.4 520C414.3 550.2 398.9 586.5 357.2 606.2C315.4 625.9 236.7 630.8 168.1 638.3C99.6 645.7 7.6 662 -54.2 650.7C-116 639.5 -192.6 598.8 -202.4 570.9C-212.2 542.9 -137.3 513.7 -112.8 483.3C-88.3 452.9 -103.1 404.6 -55.3 388.4C-7.4 372.3 101.5 380.4 174.3 386.5C247.2 392.5 341 402.6 381.7 424.9C422.3 447.1 422.5 489.8 418.4 520Z" fill="#f5b565" opacity="0.3"/>
<path d="M1333.2 60C1340.6 92 1336 139.7 1302.1 166.5C1268.1 193.2 1185.8 219.2 1129.5 220.5C1073.2 221.9 1022.8 190.9 964.2 174.6C905.6 158.3 808.3 152.2 778 122.8C747.6 93.4 759.1 35.5 782.2 -1.9C805.4 -39.3 858.1 -83 916.6 -101.7C975.2 -120.4 1076.9 -126.9 1133.7 -114.1C1190.6 -101.4 1224.6 -54.3 1257.9 -25.3C1291.1 3.7 1325.8 28 1333.2 60Z" fill="#d27a6a" opacity="0.2"/>
<path d="M312.2 520C317.8 566.7 276.5 636.2 223.6 668.7C170.7 701.3 68.6 711.6 -4.9 715.2C-78.5 718.9 -167.5 714 -217.8 690.8C-268.1 667.6 -287.5 614.9 -306.7 576.1C-325.9 537.3 -344.1 499.6 -332.8 457.9C-321.5 416.3 -295 353.7 -238.9 326.3C-182.8 298.9 -67.6 283.2 3.9 293.6C75.4 304 138.8 351.1 190.2 388.8C241.5 426.5 306.6 473.3 312.2 520Z" fill="#ff6a2a" opacity="0.16"/>
<path d="M478 650C464.7 675.5 434.2 696.3 388.9 716C343.6 735.6 284.7 758.6 205.9 768C127.1 777.4 -5.9 784.4 -83.7 772.4C-161.5 760.4 -244.7 722.7 -261.1 696.1C-277.4 669.5 -218.9 636.9 -181.7 613C-144.5 589.1 -103.3 567.8 -37.8 552.7C27.6 537.7 126.6 521.1 211 522.8C295.4 524.5 423.9 541.8 468.4 563C512.9 584.2 491.2 624.5 478 650Z" fill="#ff7a30" opacity="0.14"/>
<path d="M-22 300C-18.3 353.8 -18.2 423.9 -41.2 473.3C-64.1 522.7 -119.4 593.8 -159.8 596.3C-200.2 598.9 -245.2 522.9 -283.8 488.6C-322.4 454.3 -378.2 434.9 -391.4 390.6C-404.6 346.3 -377.4 277.2 -363 222.9C-348.5 168.5 -337.8 95.9 -304.6 64.5C-271.4 33.1 -204.2 19.9 -164 34.3C-123.7 48.6 -86.8 106.4 -63.2 150.7C-39.5 195 -25.7 246.2 -22 300Z" fill="#ff7a30" opacity="0.1"/>
<circle cx="-45" cy="648" r="260" fill="#ff7a2e" opacity="0.12"/>
<circle cx="-45" cy="648" r="190" fill="#ff7a2e" opacity="0.18"/>
<circle cx="-45" cy="648" r="125" fill="#ff7a2e" opacity="0.26"/>
<circle cx="-45" cy="648" r="56" fill="#ffb347" opacity="0.98"/>
<circle cx="-45" cy="648" r="38" fill="#ffe9a0" opacity="0.95"/>
<path d="M1320.4 30C1315 65.2 1298.7 104.3 1259.9 128.4C1221.2 152.6 1151.9 165.9 1087.9 174.8C1023.8 183.7 929 197.2 875.6 181.9C822.1 166.6 781.8 116.4 767.2 83C752.6 49.5 766.9 12.4 788 -18.9C809 -50.3 843.2 -88 893.6 -105.2C944 -122.5 1023.9 -126.1 1090.4 -122.4C1156.9 -118.7 1254.3 -108.4 1292.6 -83C1330.9 -57.6 1325.9 -5.2 1320.4 30Z" fill="#8a4a96" opacity="0.3"/>
<path d="M1143.8 10C1146.6 28.7 1120 54.1 1094.6 69.8C1069.2 85.4 1027.4 101.3 991.3 103.9C955.1 106.5 908 96.2 877.8 85.4C847.5 74.6 822.6 56.6 809.9 38.9C797.1 21.3 789.4 -3.6 801.2 -20.6C813 -37.6 849.7 -54.8 880.5 -62.9C911.4 -71 953.5 -72.6 986.4 -69.2C1019.3 -65.7 1051.6 -55.5 1077.8 -42.3C1104.1 -29.2 1141 -8.7 1143.8 10Z" fill="#7a3e8e" opacity="0.22"/>
<path d="M1346 -40C1331.9 -22.8 1180.5 -6.3 1071.7 7.7C962.8 21.7 844 39 692.9 43.7C541.8 48.5 291.2 45.7 165.1 36C39 26.2 -24.2 2.1 -63.7 -14.8C-103.1 -31.7 -119.3 -50.5 -71.5 -65.5C-23.7 -80.6 97.6 -96.5 222.9 -104.9C348.2 -113.3 524.8 -117.4 680.4 -115.9C836 -114.3 1045.3 -108.2 1156.3 -95.6C1267.2 -82.9 1360.1 -57.2 1346 -40Z" fill="#8a4a96" opacity="0.22"/>
<path d="M1335.2 330C1333.8 401.6 1327.5 487.4 1308.8 537C1290.2 586.7 1254.1 612.2 1223.2 627.9C1192.3 643.5 1151.2 660.7 1123.4 630.8C1095.6 600.9 1069.9 520.3 1056.4 448.5C1042.9 376.7 1030.5 267.2 1042.4 200C1054.2 132.8 1096.8 79.6 1127.5 45.2C1158.1 10.9 1194.5 -16.3 1226.1 -5.9C1257.7 4.4 1299 51.2 1317.1 107.2C1335.3 163.2 1336.5 258.4 1335.2 330Z" fill="#8a4a96" opacity="0.2"/>
<path d="M-340 150Q-236.8 94.9 -120 90L-99.8 74.9Q-186.2 57.1 -319.8 134.9Z" fill="#7a4472" opacity="0.3"/>
<path d="M-342 152Q-238.8 96.9 -122 92" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-340 150Q-236.8 94.9 -120 90" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-300 460Q-203.7 449 -120 400L-103.4 387.6Q-162.3 418 -283.4 447.6Z" fill="#7a4472" opacity="0.28"/>
<path d="M-302 462Q-205.7 451 -122 402" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-300 460Q-203.7 449 -120 400" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-120 640Q-56.7 596.2 20 590L32.9 580.4Q-24.5 572.1 -107.1 630.4Z" fill="#7a4472" opacity="0.26"/>
<path d="M-122 642Q-58.7 598.2 18 592" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-120 640Q-56.7 596.2 20 590" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-340 620Q-260.5 612.1 -200 560L-186.2 549.7Q-226 586.3 -326.2 609.7Z" fill="#7a4472" opacity="0.24"/>
<path d="M-342 622Q-262.5 614.1 -202 562" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-340 620Q-260.5 612.1 -200 560" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M60 18Q179.4 -1 300 8L312 -0.9Q209.3 -23.3 72 9.1Z" fill="#7a4472" opacity="0.26"/>
<path d="M58 20Q177.4 1 298 10" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M60 18Q179.4 -1 300 8" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M600 22Q720.5 29 840 12L852 3.1Q750.4 6.6 612 13.1Z" fill="#7a4472" opacity="0.24"/>
<path d="M598 24Q718.5 31 838 14" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M600 22Q720.5 29 840 12" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M420 654Q528.6 629.1 640 632L650.1 624.4Q553.9 610.1 430.1 646.4Z" fill="#7a4472" opacity="0.26"/>
<path d="M418 656Q526.6 631.1 638 634" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M420 654Q528.6 629.1 640 632" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M800 648Q893.9 598.7 1000 600L1015.6 588.3Q933 569.5 815.6 636.3Z" fill="#7a4472" opacity="0.3"/>
<path d="M798 650Q891.9 600.7 998 602" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M800 648Q893.9 598.7 1000 600" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M880 120Q964.1 73.8 1060 70L1077.5 56.9Q1007.8 41.1 897.5 106.9Z" fill="#7a4472" opacity="0.3"/>
<path d="M878 122Q962.1 75.8 1058 72" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M880 120Q964.1 73.8 1060 70" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M900 360Q1002.8 354.8 1090 300L1108.4 286.2Q1048.8 320.4 918.4 346.2Z" fill="#7a4472" opacity="0.3"/>
<path d="M898 362Q1000.8 356.8 1088 302" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M900 360Q1002.8 354.8 1090 300" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M880 620Q1035.9 619.4 1180 560L1200.2 544.9Q1086.5 581.6 900.2 604.9Z" fill="#7a4472" opacity="0.3"/>
<path d="M878 622Q1033.9 621.4 1178 562" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M880 620Q1035.9 619.4 1180 560" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1040 460Q1131.4 401.3 1240 400L1260.2 384.9Q1182 363.4 1060.2 444.9Z" fill="#7a4472" opacity="0.28"/>
<path d="M1038 462Q1129.4 403.3 1238 402" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1040 460Q1131.4 401.3 1240 400" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M960 220Q1104.9 204.4 1240 150L1258.4 136.2Q1150.9 170 978.4 206.2Z" fill="#7a4472" opacity="0.26"/>
<path d="M958 222Q1102.9 206.4 1238 152" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M960 220Q1104.9 204.4 1240 150" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-340 330Q-281.7 304.9 -250 250L-236.2 239.7Q-247.2 279.1 -326.2 319.7Z" fill="#7a4472" opacity="0.2"/>
<path d="M-342 332Q-283.7 306.9 -252 252" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-340 330Q-281.7 304.9 -250 250" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-60 82Q37.8 70.7 130 36L141 27.7Q65.4 50 -49 73.7Z" fill="#7a4472" opacity="0.22"/>
<path d="M-62 84Q35.8 72.7 128 38" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-60 82Q37.8 70.7 130 36" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M220 650Q299.4 635 380 640L389.2 633.1Q322.4 617.8 229.2 643.1Z" fill="#7a4472" opacity="0.2"/>
<path d="M218 652Q297.4 637 378 642" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M220 650Q299.4 635 380 640" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M170 70Q253.4 46.1 340 50L349.2 43.1Q276.4 28.9 179.2 63.1Z" fill="#7a4472" opacity="0.1"/>
<path d="M168 72Q251.4 48.1 338 52" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M170 70Q253.4 46.1 340 50" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M430 80Q536.1 81.9 640 60L650.1 52.4Q561.4 63 440.1 72.4Z" fill="#7a4472" opacity="0.1"/>
<path d="M428 82Q534.1 83.9 638 62" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M430 80Q536.1 81.9 640 60" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M660 90Q738.8 70.1 820 70L828.3 63.8Q759.5 54.6 668.3 83.8Z" fill="#7a4472" opacity="0.1"/>
<path d="M658 92Q736.8 72.1 818 72" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M660 90Q738.8 70.1 820 70" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M90 380Q122.8 362.3 160 360L166.4 355.2Q138.9 350.3 96.4 375.2Z" fill="#7a4472" opacity="0.1"/>
<path d="M88 382Q120.8 364.3 158 362" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M90 380Q122.8 362.3 160 360" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M250 330Q292.8 337.5 330 360L336.4 355.2Q308.9 325.5 256.4 325.2Z" fill="#7a4472" opacity="0.1"/>
<path d="M248 332Q290.8 339.5 328 362" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M250 330Q292.8 337.5 330 360" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M420 340Q472 339.8 520 320L527.4 314.5Q490.4 326 427.4 334.5Z" fill="#7a4472" opacity="0.1"/>
<path d="M418 342Q470 341.8 518 322" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M420 340Q472 339.8 520 320" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M770 450Q793.9 490.2 830 520L837.4 514.5Q812.3 476.4 777.4 444.5Z" fill="#7a4472" opacity="0.1"/>
<path d="M768 452Q791.9 492.2 828 522" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M770 450Q793.9 490.2 830 520" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M610 560Q698.4 584.9 790 590L797.4 584.5Q716.8 571.1 617.4 554.5Z" fill="#7a4472" opacity="0.1"/>
<path d="M608 562Q696.4 586.9 788 592" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M610 560Q698.4 584.9 790 590" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M140 590Q235 576 330 590L338.3 583.8Q255.7 560.5 148.3 583.8Z" fill="#7a4472" opacity="0.1"/>
<path d="M138 592Q233 578 328 592" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M140 590Q235 576 330 590" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M600 500Q647.1 475.4 700 470L706.4 465.2Q663.2 463.4 606.4 495.2Z" fill="#7a4472" opacity="0.1"/>
<path d="M598 502Q645.1 477.4 698 472" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M600 500Q647.1 475.4 700 470" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M380 520Q382.2 561.9 400 600L406.4 595.2Q398.3 549.9 386.4 515.2Z" fill="#7a4472" opacity="0.1"/>
<path d="M378 522Q380.2 563.9 398 602" fill="none" stroke="#ffd593" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M380 520Q382.2 561.9 400 600" fill="none" stroke="#c9733a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M705.8 580.8q3.8 -3.2 7.5 0t7.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M328.4 78.6q2.9 -3.2 5.8 0t5.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-65 142q3.2 -3.2 6.3 0t6.3 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M157.5 68q3 -3.2 6.1 0t6.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1043.8 469.8q2.9 -3.2 5.8 0t5.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1206.1 370.7q3.3 -3.2 6.5 0t6.5 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M889.2 502.5q3 -3.2 6 0t6 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-177.1 224.6q2.8 -3.2 5.5 0t5.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M147.8 4.2q4.2 -3.2 8.4 0t8.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M583.8 36.4q3.4 -3.2 6.9 0t6.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M518 365.5q4.6 -3.2 9.3 0t9.3 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-120.4 495.1q4.5 -3.2 9 0t9 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M157.9 490.2q4.3 -3.2 8.7 0t8.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-136.5 654.2q3.8 -3.2 7.5 0t7.5 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M582.6 471.8q4.9 -3.2 9.7 0t9.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-307 663.6q3.9 -3.2 7.7 0t7.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1115.9 384.2q4.6 -3.2 9.2 0t9.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1092.3 170q3.4 -3.2 6.8 0t6.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M326.2 558.6q3.3 -3.2 6.7 0t6.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1008 511.6q3.1 -3.2 6.2 0t6.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M928.1 356.4q4.1 -3.2 8.2 0t8.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1166.3 620.9q4.7 -3.2 9.5 0t9.5 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1185 626.2q2.6 -3.2 5.2 0t5.2 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M13.1 69.8q3.6 -3.2 7.2 0t7.2 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M586 117.4q2.9 -3.2 5.8 0t5.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1044.7 542.7q3.5 -3.2 6.9 0t6.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M225.3 39.6q2.7 -3.2 5.4 0t5.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M108.7 168.6q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-259.1 413.4q4.1 -3.2 8.3 0t8.3 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M365.4 593.9q4.3 -3.2 8.5 0t8.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M903.8 497q4.7 -3.2 9.4 0t9.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-13.4 145.1q2.9 -3.2 5.8 0t5.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M449.6 286.2q2.6 -3.2 5.3 0t5.3 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M508.8 274q4.1 -3.2 8.2 0t8.2 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M972.8 637q3.6 -3.2 7.1 0t7.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1033.6 223q4.1 -3.2 8.1 0t8.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M327.5 474.9q4.4 -3.2 8.8 0t8.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1215.1 244.9q3.4 -3.2 6.7 0t6.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M987.2 498.2q4.3 -3.2 8.5 0t8.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M855.9 59.5q3.7 -3.2 7.5 0t7.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-263 49.6q3 -3.2 6.1 0t6.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1004.7 72.4q4.9 -3.2 9.7 0t9.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M273.8 33.9q2.9 -3.2 5.9 0t5.9 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M822.2 54.3q5 -3.2 10 0t10 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M388.7 500.9q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M989.1 274.8q4.4 -3.2 8.8 0t8.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-200.2 425.1q4.7 -3.2 9.4 0t9.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1053.8 248.2q2.7 -3.2 5.4 0t5.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-127.7 6q3.5 -3.2 7 0t7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1.1 586.4q4.6 -3.2 9.2 0t9.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M897.7 215.5q4.9 -3.2 9.7 0t9.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1088.9 632.4q3.3 -3.2 6.5 0t6.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1119.6 559.3q3.2 -3.2 6.5 0t6.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M440.4 316.3q3.4 -3.2 6.8 0t6.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M460.9 264.8q3.4 -3.2 6.8 0t6.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M799.8 391.6q4.8 -3.2 9.7 0t9.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M3 48.1q4.9 -3.2 9.7 0t9.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-26.9 592.7q2.8 -3.2 5.6 0t5.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M814.8 268.7q3.6 -3.2 7.1 0t7.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M816.5 288.4q4.1 -3.2 8.1 0t8.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M291.8 494q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M803.7 470.8q4.2 -3.2 8.5 0t8.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-10.2 432.5q4.8 -3.2 9.5 0t9.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-226.4 266.2q3.3 -3.2 6.6 0t6.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M973.7 390.9q4.2 -3.2 8.5 0t8.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1168.2 182.5q3.4 -3.2 6.9 0t6.9 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M811.6 264.9q2.7 -3.2 5.4 0t5.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1057.7 632.7q4.3 -3.2 8.6 0t8.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M378.3 632.9q3 -3.2 6.1 0t6.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1080.4 356.6q4.8 -3.2 9.6 0t9.6 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-86.4 54.7q4 -3.2 7.9 0t7.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1148.6 88q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1145.1 146.6q2.6 -3.2 5.2 0t5.2 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M312.5 83.2q3 -3.2 6.1 0t6.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1144 446.9q3.5 -3.2 6.9 0t6.9 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1213.2 128.7q3.1 -3.2 6.1 0t6.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M577.2 480.3q3.2 -3.2 6.5 0t6.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-212.3 638.8q4.3 -3.2 8.6 0t8.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M702.2 128.9q2.7 -3.2 5.4 0t5.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-119.6 45.2q4.2 -3.2 8.4 0t8.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M335.7 545.5q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M612.3 157q2.7 -3.2 5.3 0t5.3 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M675.5 648.2q4 -3.2 8 0t8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M489.7 228.7q4.6 -3.2 9.2 0t9.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M607 649.4q2.6 -3.2 5.1 0t5.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1033.9 142.2q4.1 -3.2 8.3 0t8.3 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1100.8 489.7q3.2 -3.2 6.4 0t6.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M50 472.9q2.8 -3.2 5.6 0t5.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M120.6 618.6q2.7 -3.2 5.5 0t5.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-64.8 514.2q3 -3.2 6 0t6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M455.6 30.2q3.5 -3.2 7 0t7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M579.6 110.3q4.1 -3.2 8.2 0t8.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M778.1 0.6q2.9 -3.2 5.8 0t5.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M248 498.9q3.3 -3.2 6.7 0t6.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1132.6 631.6q3.1 -3.2 6.2 0t6.2 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M12.7 32.4q4.9 -3.2 9.9 0t9.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1091.4 604.6q4.5 -3.2 9 0t9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1089.6 285.5q2.8 -3.2 5.7 0t5.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M771.7 204q4.1 -3.2 8.2 0t8.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1073.9 331.1q3.3 -3.2 6.7 0t6.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-237.3 86.8q3 -3.2 5.9 0t5.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M784.6 660.3q3.5 -3.2 7.1 0t7.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-288.3 454.5q4.8 -3.2 9.6 0t9.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M881.3 613.2q4.2 -3.2 8.4 0t8.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M826.7 69.9q3.1 -3.2 6.1 0t6.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M553 147.6q4.6 -3.2 9.1 0t9.1 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1087.6 324q3.3 -3.2 6.6 0t6.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1145.3 266.6q4.1 -3.2 8.1 0t8.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-308.4 255.9q2.7 -3.2 5.3 0t5.3 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M889.5 425.2q4 -3.2 8 0t8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M475.9 581.3q2.6 -3.2 5.1 0t5.1 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M294.1 14.9q4 -3.2 8 0t8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-324.2 375.4q3 -3.2 6 0t6 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M508.5 278.1q3.4 -3.2 6.7 0t6.7 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M999.2 307.9q4.8 -3.2 9.6 0t9.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M954.4 646.6q4.2 -3.2 8.4 0t8.4 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M106.9 632.9q4.1 -3.2 8.3 0t8.3 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M533.9 644.9q4.2 -3.2 8.5 0t8.5 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M797.9 369.8q3.5 -3.2 7 0t7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M645.8 70.4q2.6 -3.2 5.2 0t5.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M560.2 507.4q3.7 -3.2 7.4 0t7.4 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1101 120.7q3 -3.2 6 0t6 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1066.9 23.9q4.4 -3.2 8.8 0t8.8 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M548.9 554.3q3.9 -3.2 7.7 0t7.7 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M864 565.1q3.1 -3.2 6.2 0t6.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M821.3 653.2q4.9 -3.2 9.8 0t9.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-174 211.1q3.8 -3.2 7.6 0t7.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M960.8 71.8q3.9 -3.2 7.9 0t7.9 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M738 140.9q2.8 -3.2 5.6 0t5.6 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-60.2 619.6q4.6 -3.2 9.2 0t9.2 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1034.7 251.4q3.2 -3.2 6.5 0t6.5 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M482.9 273q3.1 -3.2 6.3 0t6.3 0" fill="none" stroke="#c9733a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M599.8 523.9q3.4 -3.2 6.8 0t6.8 0" fill="none" stroke="#ffd593" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M373 28L373 23Q375 20 378 22Q380 18 382 22Q385 22 386 20L387 15L389 15L388 22L388 28L386.4 28L386.4 24L383 24L383 28L381.6 28L381.6 24L377 24L377 28L375.4 28L375.4 24L374.6 28Z" fill="#8a5a58" opacity="0.9"/>
<path d="M397 26.433346180745033L397 21.433346180745033Q399 18.433346180745033 402 20.433346180745033Q404 16.433346180745033 406 20.433346180745033Q409 20.433346180745033 410 18.433346180745033L411 13.433346180745033L413 13.433346180745033L412 20.433346180745033L412 26.433346180745033L410.4 26.433346180745033L410.4 22.433346180745033L407 22.433346180745033L407 26.433346180745033L405.6 26.433346180745033L405.6 22.433346180745033L401 22.433346180745033L401 26.433346180745033L399.4 26.433346180745033L399.4 22.433346180745033L398.6 26.433346180745033Z" fill="#8a5a58" opacity="0.9"/>
<path d="M421 26.05230473824361L421 21.05230473824361Q423 18.05230473824361 426 20.05230473824361Q428 16.05230473824361 430 20.05230473824361Q433 20.05230473824361 434 18.05230473824361L435 13.05230473824361L437 13.05230473824361L436 20.05230473824361L436 26.05230473824361L434.4 26.05230473824361L434.4 22.05230473824361L431 22.05230473824361L431 26.05230473824361L429.6 26.05230473824361L429.6 22.05230473824361L425 22.05230473824361L425 26.05230473824361L423.4 26.05230473824361L423.4 22.05230473824361L422.6 26.05230473824361Z" fill="#8a5a58" opacity="0.9"/>
<path d="M445 27.14524023953234L445 22.14524023953234Q447 19.14524023953234 450 21.14524023953234Q452 17.14524023953234 454 21.14524023953234Q457 21.14524023953234 458 19.14524023953234L459 14.145240239532342L461 14.145240239532342L460 21.14524023953234L460 27.14524023953234L458.4 27.14524023953234L458.4 23.14524023953234L455 23.14524023953234L455 27.14524023953234L453.6 27.14524023953234L453.6 23.14524023953234L449 23.14524023953234L449 27.14524023953234L447.4 27.14524023953234L447.4 23.14524023953234L446.6 27.14524023953234Z" fill="#8a5a58" opacity="0.9"/>
<path d="M469 28.885040886589707L469 23.885040886589707Q471 20.885040886589707 474 22.885040886589707Q476 18.885040886589707 478 22.885040886589707Q481 22.885040886589707 482 20.885040886589707L483 15.885040886589707L485 15.885040886589707L484 22.885040886589707L484 28.885040886589707L482.4 28.885040886589707L482.4 24.885040886589707L479 24.885040886589707L479 28.885040886589707L477.6 28.885040886589707L477.6 24.885040886589707L473 24.885040886589707L473 28.885040886589707L471.4 28.885040886589707L471.4 24.885040886589707L470.6 28.885040886589707Z" fill="#8a5a58" opacity="0.9"/>
<path d="M493 29.955060235330194L493 24.955060235330194Q495 21.955060235330194 498 23.955060235330194Q500 19.955060235330194 502 23.955060235330194Q505 23.955060235330194 506 21.955060235330194L507 16.955060235330194L509 16.955060235330194L508 23.955060235330194L508 29.955060235330194L506.4 29.955060235330194L506.4 25.955060235330194L503 25.955060235330194L503 29.955060235330194L501.6 29.955060235330194L501.6 25.955060235330194L497 25.955060235330194L497 29.955060235330194L495.4 29.955060235330194L495.4 25.955060235330194L494.6 29.955060235330194Z" fill="#8a5a58" opacity="0.9"/>
<ellipse cx="941" cy="526" rx="62" ry="10" fill="#7a4472" opacity="0.22"/>
<path d="M885 524Q891 496 919 490Q955 486 973 512Q977 522 969 528Q925 534 885 524Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M887 522Q893 498 917 492Q901 502 899 524Z" fill="#fff6e0"/>
<path d="M897 528Q903 508 915 494" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M897 528Q903 508 915 494" fill="none" stroke="#f3dcc0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M913 528Q919 508 931 494" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M913 528Q919 508 931 494" fill="none" stroke="#f3dcc0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M929 528Q935 508 947 494" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M929 528Q935 508 947 494" fill="none" stroke="#f3dcc0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945 528Q951 508 963 494" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945 528Q951 508 963 494" fill="none" stroke="#f3dcc0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M961 528Q967 508 979 494" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M961 528Q967 508 979 494" fill="none" stroke="#f3dcc0" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M969 516Q989 506 999 514Q1005 519 995 522Q987 516 977 524Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M995 522Q1007 528 997 532Q989 530 983 528" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="894" cy="596" rx="20.4" ry="4.8" fill="#7a4472" opacity="0.26"/>
<path d="M870 596Q867.6 581.6 878.4 573.2Q888 566 898.8 574.4Q908.4 584 906 596Q888 599.6 870 596Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M872.4 593.6Q870 581.6 879.6 574.4Q885.6 570.8 890.4 570.8Q880.8 579.2 880.8 593.6Z" fill="#ffecd0"/>
<path d="M896.4 574.4Q907.2 584 904.8 594.8Q895.2 597.2 892.8 591.2Q900 584 896.4 574.4Z" fill="#a78a86"/>
<ellipse cx="1018" cy="420" rx="27.2" ry="6.4" fill="#7a4472" opacity="0.26"/>
<path d="M986 420Q982.8 400.8 997.2 389.6Q1010 380 1024.4 391.2Q1037.2 404 1034 420Q1010 424.8 986 420Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M989.2 416.8Q986 400.8 998.8 391.2Q1006.8 386.4 1013.2 386.4Q1000.4 397.6 1000.4 416.8Z" fill="#ffecd0"/>
<path d="M1021.2 391.2Q1035.6 404 1032.4 418.4Q1019.6 421.6 1016.4 413.6Q1026 404 1021.2 391.2Z" fill="#a78a86"/>
<ellipse cx="1080" cy="436" rx="17" ry="4" fill="#7a4472" opacity="0.26"/>
<path d="M1060 436Q1058 424 1067 417Q1075 411 1084 418Q1092 426 1090 436Q1075 439 1060 436Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1062 434Q1060 424 1068 418Q1073 415 1077 415Q1069 422 1069 434Z" fill="#ffecd0"/>
<path d="M1082 418Q1091 426 1089 435Q1081 437 1079 432Q1085 426 1082 418Z" fill="#a78a86"/>
<ellipse cx="1010" cy="250" rx="16.9" ry="4.4" fill="#7a4472" opacity="0.26"/>
<path d="M999.5 250V205.8Q999.5 192.8 1006 192.8Q1012.5 192.8 1012.5 205.8V250Q1006 253.9 999.5 250Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M999.5 247.4V205.8Q999.5 195.4 1003.4 194.1V247.4Z" fill="#9fc06a"/>
<path d="M999.5 231.8Q987.8 231.8 987.8 218.8V211Q987.8 204.5 993 204.5Q995.6 218.8 999.5 221.4Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1012.5 224Q1024.2 224 1024.2 212.3V207.1Q1024.2 200.6 1019 200.6Q1016.4 213.6 1012.5 214.9Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="1006" cy="192.8" r="2.9" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="1044" cy="262" rx="11.7" ry="3.1" fill="#7a4472" opacity="0.26"/>
<path d="M1035.5 262V231.4Q1035.5 222.4 1040 222.4Q1044.5 222.4 1044.5 231.4V262Q1040 264.7 1035.5 262Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1035.5 260.2V231.4Q1035.5 224.2 1038.2 223.3V260.2Z" fill="#9fc06a"/>
<path d="M1035.5 249.4Q1027.4 249.4 1027.4 240.4V235Q1027.4 230.5 1031 230.5Q1032.8 240.4 1035.5 242.2Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="1040" cy="222.4" r="2" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="962" cy="60" rx="13" ry="3.4" fill="#7a4472" opacity="0.26"/>
<path d="M953 60V26Q953 16 958 16Q963 16 963 26V60Q958 63 953 60Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M953 58V26Q953 18 956 17V58Z" fill="#9fc06a"/>
<path d="M953 46Q944 46 944 36V30Q944 25 948 25Q950 36 953 38Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M963 40Q972 40 972 31V27Q972 22 968 22Q966 32 963 33Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="958" cy="16" r="2.2" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="564" cy="662" rx="14.3" ry="3.7" fill="#7a4472" opacity="0.26"/>
<path d="M554.5 662V624.6Q554.5 613.6 560 613.6Q565.5 613.6 565.5 624.6V662Q560 665.3 554.5 662Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M554.5 659.8V624.6Q554.5 615.8 557.8 614.7V659.8Z" fill="#9fc06a"/>
<path d="M554.5 646.6Q544.6 646.6 544.6 635.6V629Q544.6 623.5 549 623.5Q551.2 635.6 554.5 637.8Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="560" cy="613.6" r="2.4" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="100" cy="645" rx="15.6" ry="4.1" fill="#7a4472" opacity="0.26"/>
<path d="M90 645V604.2Q90 592.2 96 592.2Q102 592.2 102 604.2V645Q96 648.6 90 645Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M90 642.6V604.2Q90 594.6 93.6 593.4V642.6Z" fill="#9fc06a"/>
<path d="M90 628.2Q79.2 628.2 79.2 616.2V609Q79.2 603 84 603Q86.4 616.2 90 618.6Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M102 621Q112.8 621 112.8 610.2V605.4Q112.8 599.4 108 599.4Q105.6 611.4 102 612.6Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="96" cy="592.2" r="2.6" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="305" cy="662" rx="17" ry="4" fill="#7a4472" opacity="0.26"/>
<path d="M285 662Q283 650 292 643Q300 637 309 644Q317 652 315 662Q300 665 285 662Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M287 660Q285 650 293 644Q298 641 302 641Q294 648 294 660Z" fill="#ffecd0"/>
<path d="M307 644Q316 652 314 661Q306 663 304 658Q310 652 307 644Z" fill="#a78a86"/>
<ellipse cx="-242.5" cy="480" rx="25.5" ry="6" fill="#7a4472" opacity="0.26"/>
<path d="M-272.5 480Q-275.5 462 -262 451.5Q-250 442.5 -236.5 453Q-224.5 465 -227.5 480Q-250 484.5 -272.5 480Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-269.5 477Q-272.5 462 -260.5 453Q-253 448.5 -247 448.5Q-259 459 -259 477Z" fill="#ffecd0"/>
<path d="M-239.5 453Q-226 465 -229 478.5Q-241 481.5 -244 474Q-235 465 -239.5 453Z" fill="#a78a86"/>
<ellipse cx="-196" cy="190" rx="18.2" ry="4.8" fill="#7a4472" opacity="0.26"/>
<path d="M-207 190V142.4Q-207 128.4 -200 128.4Q-193 128.4 -193 142.4V190Q-200 194.2 -207 190Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-207 187.2V142.4Q-207 131.2 -202.8 129.8V187.2Z" fill="#9fc06a"/>
<path d="M-207 170.4Q-219.6 170.4 -219.6 156.4V148Q-219.6 141 -214 141Q-211.2 156.4 -207 159.2Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-193 162Q-180.4 162 -180.4 149.4V143.8Q-180.4 136.8 -186 136.8Q-188.8 150.8 -193 152.2Z" fill="#6f9a4a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="-200" cy="128.4" r="3.1" fill="#f27a9a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="891" cy="330" rx="12" ry="3.6" fill="#7a4472" opacity="0.26"/>
<path d="M883.2 296.4Q871.2 308.4 874.8 321.6Q878.4 330 888 330Q897.6 330 901.2 321.6Q904.8 308.4 892.8 296.4Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M883.2 296.4Q871.2 308.4 874.8 319.2Q878.4 306 885.6 297.6Z" fill="#ecae78"/>
<path d="M880.8 294H895.2L892.8 297.6H883.2Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M874.8 312Q866.4 306 877.2 300M901.2 312Q909.6 306 898.8 300" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M876 313.2Q888 316.8 900 313.2" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="903" cy="338" rx="9" ry="2.7" fill="#7a4472" opacity="0.26"/>
<path d="M896.4 312.8Q887.4 321.8 890.1 331.7Q892.8 338 900 338Q907.2 338 909.9 331.7Q912.6 321.8 903.6 312.8Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M896.4 312.8Q887.4 321.8 890.1 329.9Q892.8 320 898.2 313.7Z" fill="#ecae78"/>
<path d="M894.6 311H905.4L903.6 313.7H896.4Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M890.1 324.5Q883.8 320 891.9 315.5M909.9 324.5Q916.2 320 908.1 315.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M891 325.4Q900 328.1 909 325.4" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-345 570.6L-340 569.9L-335 569.9L-330 570.1L-325 570.1L-319.9 569.8L-314.9 569.7L-309.9 570.1L-304.9 570.9L-299.9 571.2L-294.9 571L-289.9 570.4L-284.9 570.2L-279.9 570.5L-274.9 571L-269.8 571.1L-264.8 571L-259.8 571.2L-254.8 571.8L-249.8 572.7L-244.8 573.2L-239.8 573L-234.8 572.4L-229.8 571.9L-224.8 571.8L-219.7 571.7L-214.7 571.2L-209.7 570.4L-204.7 570L-199.7 570.2L-194.7 570.8L-189.7 571.1L-184.7 570.9L-179.7 570.4L-174.7 570.2L-169.6 570.4L-164.6 570.5L-159.6 570.1L-154.6 569.6L-149.6 569.4L-144.6 570L-139.6 570.9L-134.6 571.6L-129.6 571.8L-124.6 571.9L-119.5 572.2L-114.5 572.7L-109.5 572.9L-104.5 572.5L-99.5 571.7L-94.5 571.1L-89.5 571.2L-84.5 571.6L-79.5 571.7L-74.5 571.4L-69.4 571.1L-64.4 571.1L-59.4 571.5L-54.4 571.5L-49.4 570.9L-44.4 570L-39.4 569.4L-34.4 569.4L-29.4 569.7L-24.4 569.9L-19.4 569.8L-14.3 569.8L-9.3 570.5L-4.3 571.4L0.7 572.1L5.7 572.1L10.7 571.7L15.7 571.4L20.7 571.6L25.7 571.9L30.8 571.9L35.8 571.5L40.8 571.3L45.8 571.7L50.8 572.4L55.8 572.8L60.8 572.5L65.8 571.8L70.8 571.2L75.8 571L80.9 570.9L85.9 570.4L90.9 569.6L95.9 569.1L100.9 569.3L105.9 570L110.9 570.6L115.9 570.7L120.9 570.5L125.9 570.6L131 571L136 571.4L141 571.2L146 570.7L151 570.5L156.6 570.8L164.9 571.4L173.7 570.4L182.1 567.5L190.1 563.1L197.5 557.5L203.6 550.5L207.8 542.3L209.8 533.5L210.3 524.7L210.3 516.6L210.5 511L210.6 505.9L210.3 500.9L210 495.9L210.2 490.8L210.7 485.8L211.1 480.8L210.8 475.8L210.2 470.7L209.7 465.7L209.9 460.7L210.3 455.6L210.6 450.6L210.6 445.6L210.7 440.5L211.3 435.5L212.3 430.5L213 425.5L213 420.4L212.5 415.4L212 410.4L212 405.3L212.1 400.3L211.7 395.3L211.1 390.2L210.6 385.2L210.7 380.2L211.3 375.2L211.6 370.1L211.4 365.1L210.8 360.1L210.4 355L210.4 350L210.4 345L210 339.9L209.4 334.9L209 329.9L209.5 324.8L210.4 319.8L211.1 314.8L211.4 309.8L211.4 304.7L211.7 299.7L212.2 294.7L212.6 289.6L212.3 284.6L211.6 279.6L211.2 274.5L211.3 269.5L211.9 264.5L212.2 259.5L212 254.4L211.7 249.4L211.7 244.4L212 239.3L212 234.3L211.4 229.3L210.4 224.2L209.6 219.2L209.5 214.2L209.7 209.2L209.8 204.1L209.7 199.1L209.6 194.1L210.1 189L211 184.6L211.9 179.9L212.1 176.9L212.2 174.9L212.8 173.8L213.5 173.5L214.2 173.4L215.1 172.8L216.9 172L219.9 171.8L224.7 172.6L229.1 173.1L234.2 172.9L239.3 172.2L244.4 171.6L249.6 171.5L254.7 171.3L259.8 170.7L264.9 169.9L270 169.4L275.1 169.7L280.2 170.4L285.3 170.8L290.4 170.6L295.6 170.3L300.7 170.3L305.8 170.7L310.9 170.8L315.4 170.5L320.3 170.1L323.3 171L325 172.5L325.6 173.7L325.8 174.2L326.1 174.6L326.4 175.5L326.5 177.3L326.8 180.1L327.7 184.7L328.6 189L329.2 194.1L329.1 199.1L328.9 204.2L328.9 209.2L329.3 214.3L329.5 219.3L329.3 224.4L328.9 229.4L328.9 234.5L329.5 239.5L330.3 244.6L330.6 249.6L330.4 254.7L330 259.7L329.9 264.8L329.9 269.8L329.6 274.9L328.7 279.9L327.7 285L327.3 290L327.5 295L328 300.1L328.2 305.1L328 310.2L327.9 315.2L328.3 320.3L328.8 325.3L328.9 330.4L328.4 335.4L327.9 340.5L327.8 345.5L328.4 350.6L329.1 355.6L329.4 360.7L329.4 365.7L329.7 370.8L330.3 375.8L331 380.9L331 385.9L330.3 391L329.5 396.6L329.5 404.8L331.1 413.3L333.6 421.7L337.4 429.8L342.9 437.1L350.1 442.7L358.3 446.5L366.7 448.9L375.2 450.9L383.3 452.2L389.1 452.4L394.2 452.2L399.2 452.1L404.3 452.3L409.4 452.6L414.5 452.2L419.5 451.3L424.6 450.3L429.7 449.8L434.8 449.9L439.8 450.1L444.9 449.9L450 449.7L455.1 449.8L460.2 450.5L465.2 451.1L470.3 451.2L475.4 450.7L480.5 450.2L485.5 450.3L490.6 450.8L495.7 451.1L500.8 451.1L505.8 451L510.9 451.5L516.7 452.4L525 452.7L533.8 450.9L542.1 447.4L549.9 442.8L556.9 436.9L562.6 429.8L566.4 421.7L568.4 413.2L569.5 404.7L570.6 396.6L571.1 390.9L571 385.8L570.5 380.8L570.2 375.7L570.3 370.6L570.5 365.5L570.3 360.5L569.7 355.4L569.4 350.3L569.8 345.2L570.7 340.2L571.5 335.1L571.8 330L571.9 324.9L572.1 319.8L572.6 314.8L572.9 309.7L572.6 304.6L571.8 299.5L571.2 294.5L571.2 289.4L571.6 284.3L571.7 279.2L571.4 274.2L571.1 269.1L571.1 264.6L571.8 259.9L572.1 256.9L571.9 254.7L571.8 253.1L572.1 252.1L573.1 251.7L574.5 251.3L576.6 250.6L579.7 250L584.6 250.4L589.1 251.4L594.2 252.1L599.2 252.1L604.3 251.7L609.4 251.4L614.5 251.6L619.5 251.9L624.6 251.9L629.7 251.5L634.8 251.3L639.8 251.8L644.9 252.5L650 252.8L655.1 252.4L660.2 251.6L665.2 251.1L670.3 251L675.4 250.8L680.5 250.2L685.5 249.4L690.6 249.1L695.7 249.5L700.8 250.2L705.8 250.7L710.9 250.6L715.4 250.5L720.2 251.1L723.1 252.1L725 252.6L726.2 252.8L727 253L727.3 253.7L727.2 255.1L727.1 257.2L727.4 260L727.7 264.7L727.5 269L727.1 274L727.2 279L727.9 284L729 289.1L729.6 294.1L729.6 299.1L729.4 304.1L729.5 309.1L729.8 314.1L730 319.1L729.7 324.1L729.1 329.1L728.9 334.2L729.3 339.2L730 344.2L730.3 349.2L730 354.2L729.6 359.2L729.4 364.2L729.4 369.2L729.2 374.2L728.5 379.3L727.5 384.3L726.9 389.3L727.1 394.3L727.7 399.3L728 404.3L728 409.3L728 414.3L728.4 419.3L729.1 424.3L729.4 429.4L729.2 434.4L728.6 439.4L728.4 444.4L728.7 449.4L729.4 454.4L729.7 459.4L729.6 464.4L729.7 469.4L730.1 474.5L730.7 479.5L730.9 484.5L730.4 489.5L729.5 494.5L728.8 499.5L728.6 504.5L728.6 509.5L728.3 514.5L727.7 519.6L727.4 524.6L727.8 529.6L728.5 534.6L728.8 539.6L728.6 544.6L728.1 549.6L727.8 554.6L728.1 559.6L728.3 564.7L728.3 569.7L728 574.7L728 579.7L728.7 584.7L729.7 589.7L730.4 594.7L730.5 599.7L730.2 604.7L730.2 609.8L730.4 614.8L730.4 619.8L729.8 624.8L729 629.8L728.4 634.8L728.5 639.8L729 644.8L729.2 649.8L728.9 654.8L728.5 659.9L728.4 664.9L728.6 669.9L728.6 674.9L728.1 679.9L727.3 684.9L726.9 689.9L727.2 694.9L727.8 699.9L728.4 705L728.5 710L728.7 715L729.2 720L730 725L771.1 725L770.9 720L771.5 715L772 710L771.8 705L771.1 699.9L770.7 694.9L770.6 689.9L770.5 684.9L769.8 679.9L769 674.9L769 669.9L769.8 664.9L770.7 659.9L770.9 654.8L771 649.8L771.3 644.8L772 639.8L772.2 634.8L771.8 629.8L771.1 624.8L771.1 619.8L771.8 614.8L772.2 609.8L772.2 604.7L771.9 599.7L772.1 594.7L772.5 589.7L772.3 584.7L771.3 579.7L770.2 574.7L769.8 569.7L769.9 564.7L770 559.6L769.6 554.6L769.6 549.6L770.2 544.6L771 539.6L771.3 534.6L770.9 529.6L770.5 524.6L770.6 519.6L771.1 514.5L771.2 509.5L771.1 504.5L771.2 499.5L772 494.5L772.9 489.5L773.2 484.5L772.6 479.5L772 474.5L771.9 469.4L771.8 464.4L771.1 459.4L770.2 454.4L769.8 449.4L770.2 444.4L770.8 439.4L770.9 434.4L770.4 429.4L770.2 424.3L770.5 419.3L770.6 414.3L770.2 409.3L769.6 404.3L769.6 399.3L770.5 394.3L771.4 389.3L771.8 384.3L771.9 379.3L772.2 374.2L772.8 369.2L773 364.2L772.4 359.2L771.5 354.2L771.1 349.2L771.3 344.2L771.5 339.2L771.2 334.2L770.9 329.1L771 324.1L771.4 319.1L771.4 314.1L770.6 309.1L769.7 304.1L769.4 299.1L769.7 294.1L769.9 289.1L769.8 284L769.8 279L770.6 274L771.7 269L772.3 263.3L771.5 255.1L769.6 246.5L767.1 238L762.9 230L756.9 223.1L749.6 217.7L741.8 213.4L733.6 209.9L725 207.9L716.6 208.1L710.9 208.7L705.8 209L700.8 209.1L695.7 209.7L690.6 210.7L685.5 211L680.5 210.5L675.4 209.6L670.3 209.3L665.2 209.4L660.2 209.3L655.1 208.7L650 208.4L644.9 208.7L639.8 209.3L634.8 209.2L629.7 208.5L624.6 207.8L619.5 207.7L614.5 207.8L609.4 207.6L604.3 207.1L599.2 207.3L594.2 208.3L589.1 209.3L583.4 209.8L575.3 210L566.9 211.8L558.9 214.8L551.2 218.8L543.9 223.9L537.9 230.5L533.9 238.5L531.8 246.9L530.5 255.3L529.5 263.4L529.3 269.1L529.4 274.2L529.1 279.2L528.2 284.3L527.2 289.4L526.9 294.5L527.4 299.5L527.9 304.6L527.9 309.7L528 314.8L528.6 319.8L529.4 324.9L529.6 330L529.1 335.1L528.6 340.2L528.8 345.2L529.4 350.3L529.7 355.4L529.5 360.5L529.6 365.5L530.3 370.6L530.9 375.7L530.6 380.8L529.6 385.8L528.8 390.9L528.6 395.4L528.2 400.1L527 402.8L526 404.4L526 405.4L526.3 406.3L526 406.9L524.9 407.1L522.9 407.3L520.1 408L515.4 408.6L510.9 408.3L505.8 408L500.8 408.4L495.7 409.5L490.6 410.4L485.5 410.5L480.5 410.2L475.4 410.3L470.3 410.5L465.2 410.2L460.2 409.2L455.1 408.4L450 408.3L444.9 408.8L439.8 408.9L434.8 408.6L429.7 408.3L424.6 408.5L419.5 408.7L414.5 408.4L409.4 407.5L404.3 407L399.2 407.4L394.2 408.1L389.1 408.5L384.6 408.6L379.8 409.1L376.5 409.6L374.3 409.2L373.3 408L373 407L372.6 406.3L371.8 405.3L371.1 403.3L371.1 400.2L370.9 395.4L370.4 391L370.1 385.9L370.6 380.9L371.6 375.8L372.1 370.8L372.2 365.7L372.3 360.7L372.8 355.6L373.1 350.6L372.6 345.5L371.6 340.5L370.8 335.4L370.8 330.4L371 325.3L370.8 320.3L370.3 315.2L370.3 310.2L370.9 305.1L371.2 300.1L370.7 295L369.9 290L369.5 285L369.8 279.9L370.2 274.9L370.2 269.8L370.2 264.8L370.9 259.7L372 254.7L372.7 249.6L372.6 244.6L372.1 239.5L372 234.5L372.2 229.4L372 224.4L371.4 219.3L370.9 214.3L371.2 209.2L371.8 204.2L372 199.1L371.5 194.1L370.8 189L370.6 183.4L370.1 175.3L367.8 167L364.4 159.2L360.4 151.7L355.6 144.4L349.2 138.2L341.6 133.8L333.3 131L324.8 129L316.7 127.8L310.9 128L305.8 128.7L300.7 129L295.6 128.5L290.4 127.9L285.3 127.8L280.2 128L275.1 128L270 127.6L264.9 127.6L259.8 128.5L254.7 129.6L249.6 130.2L244.4 130.1L239.3 130L234.2 130.3L229.1 130.4L223.4 129.9L215.2 129.3L206.6 130.8L198.5 134.1L190.9 138.4L183.8 143.8L177.8 150.5L173.6 158.3L170.9 166.7L168.8 175.1L167.1 183.3L166.8 189L167.3 194.1L167.9 199.1L168.1 204.1L168.2 209.2L168.8 214.2L169.8 219.2L170.2 224.2L169.8 229.3L169.2 234.3L169.1 239.3L169.6 244.4L169.8 249.4L169.5 254.4L169.4 259.5L169.8 264.5L170.4 269.5L170.4 274.5L169.5 279.6L168.6 284.6L168.2 289.6L168.1 294.7L167.8 299.7L167.2 304.7L167 309.8L167.6 314.8L168.5 319.8L168.9 324.8L168.6 329.9L168.5 334.9L168.8 339.9L169.1 345L169 350L168.6 355L168.6 360.1L169.5 365.1L170.4 370.1L170.6 375.2L170.3 380.2L170.1 385.2L170.3 390.2L170.1 395.3L169.3 400.3L168.2 405.3L167.7 410.4L168 415.4L168.4 420.4L168.3 425.5L168 430.5L168.1 435.5L168.6 440.5L168.7 445.6L168.2 450.6L167.5 455.6L167.5 460.7L168.2 465.7L168.8 470.7L169 475.8L169.2 480.8L169.8 485.8L170.7 490.8L171 495.9L170.4 500.9L169.6 505.9L169.3 511L169.5 515.4L168.9 520.2L167.7 523L167.1 524.9L167.1 526.1L166.9 526.9L166.1 527.1L164.7 526.9L162.8 527L160 527.6L155.3 527.6L151 527.2L146 527.2L141 528.1L136 529.2L131 529.7L125.9 529.6L120.9 529.6L115.9 529.9L110.9 530.2L105.9 529.9L100.9 529.1L95.9 528.9L90.9 529.4L85.9 530L80.9 530L75.8 529.6L70.8 529.3L65.8 529.4L60.8 529.2L55.8 528.4L50.8 527.3L45.8 526.9L40.8 527.3L35.8 527.8L30.8 527.9L25.7 527.9L20.7 528.3L15.7 529.2L10.7 529.6L5.7 529.3L0.7 528.7L-4.3 528.6L-9.3 529.2L-14.3 529.6L-19.4 529.6L-24.4 529.5L-29.4 530L-34.4 530.7L-39.4 530.8L-44.4 530.1L-49.4 529.2L-54.4 528.7L-59.4 528.6L-64.4 528.3L-69.4 527.6L-74.5 527.2L-79.5 527.6L-84.5 528.4L-89.5 528.8L-94.5 528.4L-99.5 528L-104.5 528.1L-109.5 528.5L-114.5 528.5L-119.5 528.1L-124.6 528.1L-129.6 528.9L-134.6 530L-139.6 530.5L-144.6 530.4L-149.6 530.2L-154.6 530.4L-159.6 530.5L-164.6 529.9L-169.6 528.9L-174.7 528.3L-179.7 528.4L-184.7 528.9L-189.7 528.9L-194.7 528.4L-199.7 528.3L-204.7 528.6L-209.7 528.7L-214.7 528.2L-219.7 527.3L-224.8 527L-229.8 527.5L-234.8 528.2L-239.8 528.5L-244.8 528.6L-249.8 529.1L-254.8 530.1L-259.8 530.7L-264.8 530.4L-269.8 529.7L-274.9 529.4L-279.9 529.6L-284.9 529.7L-289.9 529.4L-294.9 529L-299.9 529.1L-304.9 529.7L-309.9 529.9L-314.9 529.3L-319.9 528.3L-325 527.9L-330 527.8L-335 527.7L-340 527.2L-345 526.9Z" fill="#46261a"/>
<path d="M-345 567.4L-340 566.7L-335 566.7L-330 566.9L-325 566.9L-319.9 566.6L-314.9 566.5L-309.9 566.9L-304.9 567.7L-299.9 568L-294.9 567.8L-289.9 567.2L-284.9 567L-279.9 567.3L-274.9 567.8L-269.8 567.9L-264.8 567.8L-259.8 568L-254.8 568.6L-249.8 569.5L-244.8 570L-239.8 569.8L-234.8 569.2L-229.8 568.7L-224.8 568.6L-219.7 568.5L-214.7 568L-209.7 567.2L-204.7 566.8L-199.7 567L-194.7 567.6L-189.7 567.9L-184.7 567.7L-179.7 567.2L-174.7 567L-169.6 567.2L-164.6 567.3L-159.6 566.9L-154.6 566.4L-149.6 566.2L-144.6 566.8L-139.6 567.7L-134.6 568.4L-129.6 568.6L-124.6 568.7L-119.5 569L-114.5 569.5L-109.5 569.7L-104.5 569.3L-99.5 568.5L-94.5 567.9L-89.5 568L-84.5 568.4L-79.5 568.5L-74.5 568.2L-69.4 567.9L-64.4 567.9L-59.4 568.3L-54.4 568.3L-49.4 567.7L-44.4 566.8L-39.4 566.2L-34.4 566.2L-29.4 566.5L-24.4 566.7L-19.4 566.6L-14.3 566.6L-9.3 567.3L-4.3 568.2L0.7 568.9L5.7 568.9L10.7 568.5L15.7 568.2L20.7 568.4L25.7 568.7L30.8 568.7L35.8 568.3L40.8 568.1L45.8 568.5L50.8 569.2L55.8 569.6L60.8 569.3L65.8 568.6L70.8 568L75.8 567.8L80.9 567.7L85.9 567.2L90.9 566.4L95.9 565.9L100.9 566.1L105.9 566.8L110.9 567.4L115.9 567.5L120.9 567.3L125.9 567.4L131 567.8L136 568.2L141 568L146 567.5L151 567.3L156.5 567.6L164.5 568.2L172.9 567.3L180.9 564.5L188.4 560.5L195.2 555.2L201 548.7L204.9 541L206.7 532.8L207.1 524.4L207.1 516.5L207.3 511L207.4 505.9L207.1 500.9L206.8 495.9L207 490.8L207.5 485.8L207.9 480.8L207.6 475.8L207 470.7L206.5 465.7L206.7 460.7L207.1 455.6L207.4 450.6L207.4 445.6L207.5 440.5L208.1 435.5L209.1 430.5L209.8 425.5L209.8 420.4L209.3 415.4L208.8 410.4L208.8 405.3L208.9 400.3L208.5 395.3L207.9 390.2L207.4 385.2L207.5 380.2L208.1 375.2L208.4 370.1L208.2 365.1L207.6 360.1L207.2 355L207.2 350L207.2 345L206.8 339.9L206.2 334.9L205.8 329.9L206.3 324.8L207.2 319.8L207.9 314.8L208.2 309.8L208.2 304.7L208.5 299.7L209 294.7L209.4 289.6L209.1 284.6L208.4 279.6L208 274.5L208.1 269.5L208.7 264.5L209 259.5L208.8 254.4L208.5 249.4L208.5 244.4L208.8 239.3L208.8 234.3L208.2 229.3L207.2 224.2L206.4 219.2L206.3 214.2L206.5 209.2L206.6 204.1L206.5 199.1L206.4 194.1L206.9 189L207.8 184.5L208.7 179.6L209 176.2L209.3 173.6L210.2 172.1L211.3 171.3L212.4 170.7L213.9 169.9L216.2 168.9L219.6 168.7L224.6 169.4L229.1 169.9L234.2 169.7L239.3 169L244.4 168.4L249.6 168.3L254.7 168.1L259.8 167.5L264.9 166.7L270 166.2L275.1 166.5L280.2 167.2L285.3 167.6L290.4 167.4L295.6 167.1L300.7 167.1L305.8 167.5L310.9 167.6L315.5 167.3L320.6 167L324.1 167.9L326.3 169.6L327.4 171L328.1 171.9L328.8 172.8L329.4 174.2L329.6 176.5L329.9 179.7L330.9 184.6L331.8 189L332.4 194.1L332.3 199.1L332.1 204.2L332.1 209.2L332.5 214.3L332.7 219.3L332.5 224.4L332.1 229.4L332.1 234.5L332.7 239.5L333.5 244.6L333.8 249.6L333.6 254.7L333.2 259.7L333.1 264.8L333.1 269.8L332.8 274.9L331.9 279.9L330.9 285L330.5 290L330.7 295L331.2 300.1L331.4 305.1L331.2 310.2L331.1 315.2L331.5 320.3L332 325.3L332.1 330.4L331.6 335.4L331.1 340.5L331 345.5L331.6 350.6L332.3 355.6L332.6 360.7L332.6 365.7L332.9 370.8L333.5 375.8L334.2 380.9L334.2 385.9L333.5 391L332.7 396.5L332.7 404.4L334.2 412.5L336.6 420.4L340.1 428L345.2 434.8L351.9 440.1L359.5 443.6L367.5 445.8L375.5 447.7L383.4 449L389.1 449.2L394.2 449L399.2 448.9L404.3 449.1L409.4 449.4L414.5 449L419.5 448.1L424.6 447.1L429.7 446.6L434.8 446.7L439.8 446.9L444.9 446.7L450 446.5L455.1 446.6L460.2 447.3L465.2 447.9L470.3 448L475.4 447.5L480.5 447L485.5 447.1L490.6 447.6L495.7 447.9L500.8 447.9L505.8 447.8L510.9 448.3L516.6 449.2L524.7 449.5L533 447.8L540.9 444.5L548.1 440.1L554.7 434.7L560 428L563.4 420.4L565.3 412.4L566.4 404.3L567.4 396.5L567.9 390.9L567.8 385.8L567.3 380.8L567 375.7L567.1 370.6L567.3 365.5L567.1 360.5L566.5 355.4L566.2 350.3L566.6 345.2L567.5 340.2L568.3 335.1L568.6 330L568.7 324.9L568.9 319.8L569.4 314.8L569.7 309.7L569.4 304.6L568.6 299.5L568 294.5L568 289.4L568.4 284.3L568.5 279.2L568.2 274.2L567.9 269.1L567.9 264.5L568.6 259.6L569 256.2L568.9 253.5L569.1 251.3L569.9 249.9L571.3 249L573.2 248.3L575.8 247.5L579.4 246.8L584.5 247.2L589.1 248.2L594.2 248.9L599.2 248.9L604.3 248.5L609.4 248.2L614.5 248.4L619.5 248.7L624.6 248.7L629.7 248.3L634.8 248.1L639.8 248.6L644.9 249.3L650 249.6L655.1 249.2L660.2 248.4L665.2 247.9L670.3 247.8L675.4 247.6L680.5 247L685.5 246.2L690.6 245.9L695.7 246.3L700.8 247L705.8 247.5L710.9 247.4L715.5 247.3L720.5 247.9L723.8 249L726.2 249.7L728 250.1L729.3 250.7L730 252L730.1 253.9L730.2 256.4L730.6 259.7L730.9 264.6L730.7 269L730.3 274L730.4 279L731.1 284L732.2 289.1L732.8 294.1L732.8 299.1L732.6 304.1L732.7 309.1L733 314.1L733.2 319.1L732.9 324.1L732.3 329.1L732.1 334.2L732.5 339.2L733.2 344.2L733.5 349.2L733.2 354.2L732.8 359.2L732.6 364.2L732.6 369.2L732.4 374.2L731.7 379.3L730.7 384.3L730.1 389.3L730.3 394.3L730.9 399.3L731.2 404.3L731.2 409.3L731.2 414.3L731.6 419.3L732.3 424.3L732.6 429.4L732.4 434.4L731.8 439.4L731.6 444.4L731.9 449.4L732.6 454.4L732.9 459.4L732.8 464.4L732.9 469.4L733.3 474.5L733.9 479.5L734.1 484.5L733.6 489.5L732.7 494.5L732 499.5L731.8 504.5L731.8 509.5L731.5 514.5L730.9 519.6L730.6 524.6L731 529.6L731.7 534.6L732 539.6L731.8 544.6L731.3 549.6L731 554.6L731.3 559.6L731.5 564.7L731.5 569.7L731.2 574.7L731.2 579.7L731.9 584.7L732.9 589.7L733.6 594.7L733.7 599.7L733.4 604.7L733.4 609.8L733.6 614.8L733.6 619.8L733 624.8L732.2 629.8L731.6 634.8L731.7 639.8L732.2 644.8L732.4 649.8L732.1 654.8L731.7 659.9L731.6 664.9L731.8 669.9L731.8 674.9L731.3 679.9L730.5 684.9L730.1 689.9L730.4 694.9L731 699.9L731.6 705L731.7 710L731.9 715L732.4 720L733.2 725L767.9 725L767.7 720L768.3 715L768.8 710L768.6 705L767.9 699.9L767.5 694.9L767.4 689.9L767.3 684.9L766.6 679.9L765.8 674.9L765.8 669.9L766.6 664.9L767.5 659.9L767.7 654.8L767.8 649.8L768.1 644.8L768.8 639.8L769 634.8L768.6 629.8L767.9 624.8L767.9 619.8L768.6 614.8L769 609.8L769 604.7L768.7 599.7L768.9 594.7L769.3 589.7L769.1 584.7L768.1 579.7L767 574.7L766.6 569.7L766.7 564.7L766.8 559.6L766.4 554.6L766.4 549.6L767 544.6L767.8 539.6L768.1 534.6L767.7 529.6L767.3 524.6L767.4 519.6L767.9 514.5L768 509.5L767.9 504.5L768 499.5L768.8 494.5L769.7 489.5L770 484.5L769.4 479.5L768.8 474.5L768.7 469.4L768.6 464.4L767.9 459.4L767 454.4L766.6 449.4L767 444.4L767.6 439.4L767.7 434.4L767.2 429.4L767 424.3L767.3 419.3L767.4 414.3L767 409.3L766.4 404.3L766.4 399.3L767.3 394.3L768.2 389.3L768.6 384.3L768.7 379.3L769 374.2L769.6 369.2L769.8 364.2L769.2 359.2L768.3 354.2L767.9 349.2L768.1 344.2L768.3 339.2L768 334.2L767.7 329.1L767.8 324.1L768.2 319.1L768.2 314.1L767.4 309.1L766.5 304.1L766.2 299.1L766.5 294.1L766.7 289.1L766.6 284L766.6 279L767.4 274L768.5 269L769.1 263.4L768.3 255.5L766.5 247.3L764.1 239.3L760.3 231.8L754.6 225.4L747.8 220.4L740.5 216.4L732.8 213L724.6 211.1L716.6 211.3L710.9 211.9L705.8 212.2L700.8 212.3L695.7 212.9L690.6 213.9L685.5 214.2L680.5 213.7L675.4 212.8L670.3 212.5L665.2 212.6L660.2 212.5L655.1 211.9L650 211.6L644.9 211.9L639.8 212.5L634.8 212.4L629.7 211.7L624.6 211L619.5 210.9L614.5 211L609.4 210.8L604.3 210.3L599.2 210.5L594.2 211.5L589.1 212.5L583.5 213L575.6 213.2L567.6 214.9L560.1 217.8L552.9 221.5L546.2 226.2L540.5 232.3L536.8 239.7L534.9 247.7L533.7 255.7L532.7 263.5L532.5 269.1L532.6 274.2L532.3 279.2L531.4 284.3L530.4 289.4L530.1 294.5L530.6 299.5L531.1 304.6L531.1 309.7L531.2 314.8L531.8 319.8L532.6 324.9L532.8 330L532.3 335.1L531.8 340.2L532 345.2L532.6 350.3L532.9 355.4L532.7 360.5L532.8 365.5L533.5 370.6L534.1 375.7L533.8 380.8L532.8 385.8L532 390.9L531.8 395.5L531.4 400.4L530.1 403.6L529 405.6L528.6 407.2L528.5 408.5L527.8 409.6L526.1 410.1L523.7 410.4L520.4 411.2L515.5 411.8L510.9 411.5L505.8 411.2L500.8 411.6L495.7 412.7L490.6 413.6L485.5 413.7L480.5 413.4L475.4 413.5L470.3 413.7L465.2 413.4L460.2 412.4L455.1 411.6L450 411.5L444.9 412L439.8 412.1L434.8 411.8L429.7 411.5L424.6 411.7L419.5 411.9L414.5 411.6L409.4 410.7L404.3 410.2L399.2 410.6L394.2 411.3L389.1 411.7L384.5 411.8L379.5 412.2L375.7 412.7L373 412.1L371.5 410.7L370.7 409.3L369.9 408.1L368.8 406.6L368 404.1L367.9 400.5L367.7 395.5L367.2 391L366.9 385.9L367.4 380.9L368.4 375.8L368.9 370.8L369 365.7L369.1 360.7L369.6 355.6L369.9 350.6L369.4 345.5L368.4 340.5L367.6 335.4L367.6 330.4L367.8 325.3L367.6 320.3L367.1 315.2L367.1 310.2L367.7 305.1L368 300.1L367.5 295L366.7 290L366.3 285L366.6 279.9L367 274.9L367 269.8L367 264.8L367.7 259.7L368.8 254.7L369.5 249.6L369.4 244.6L368.9 239.5L368.8 234.5L369 229.4L368.8 224.4L368.2 219.3L367.7 214.3L368 209.2L368.6 204.2L368.8 199.1L368.3 194.1L367.6 189L367.4 183.5L366.9 175.6L364.7 167.7L361.5 160.4L357.8 153.4L353.3 146.7L347.5 140.9L340.3 136.7L332.6 134.1L324.5 132.1L316.6 131L310.9 131.2L305.8 131.9L300.7 132.2L295.6 131.7L290.4 131.1L285.3 131L280.2 131.2L275.1 131.2L270 130.8L264.9 130.8L259.8 131.7L254.7 132.8L249.6 133.4L244.4 133.3L239.3 133.2L234.2 133.5L229.1 133.6L223.5 133.1L215.6 132.5L207.4 133.9L199.8 137L192.7 141.1L186 146L180.4 152.2L176.5 159.6L174 167.4L172 175.5L170.3 183.4L170 189L170.5 194.1L171.1 199.1L171.3 204.1L171.4 209.2L172 214.2L173 219.2L173.4 224.2L173 229.3L172.4 234.3L172.3 239.3L172.8 244.4L173 249.4L172.7 254.4L172.6 259.5L173 264.5L173.6 269.5L173.6 274.5L172.7 279.6L171.8 284.6L171.4 289.6L171.3 294.7L171 299.7L170.4 304.7L170.2 309.8L170.8 314.8L171.7 319.8L172.1 324.8L171.8 329.9L171.7 334.9L172 339.9L172.3 345L172.2 350L171.8 355L171.8 360.1L172.7 365.1L173.6 370.1L173.8 375.2L173.5 380.2L173.3 385.2L173.5 390.2L173.3 395.3L172.5 400.3L171.4 405.3L170.9 410.4L171.2 415.4L171.6 420.4L171.5 425.5L171.2 430.5L171.3 435.5L171.8 440.5L171.9 445.6L171.4 450.6L170.7 455.6L170.7 460.7L171.4 465.7L172 470.7L172.2 475.8L172.4 480.8L173 485.8L173.9 490.8L174.2 495.9L173.6 500.9L172.8 505.9L172.5 511L172.7 515.5L172.1 520.5L170.9 523.8L170.1 526.1L169.8 527.9L169.2 529.2L167.9 529.7L166 529.8L163.6 530.1L160.4 530.8L155.4 530.8L151 530.4L146 530.4L141 531.3L136 532.4L131 532.9L125.9 532.8L120.9 532.8L115.9 533.1L110.9 533.4L105.9 533.1L100.9 532.3L95.9 532.1L90.9 532.6L85.9 533.2L80.9 533.2L75.8 532.8L70.8 532.5L65.8 532.6L60.8 532.4L55.8 531.6L50.8 530.5L45.8 530.1L40.8 530.5L35.8 531L30.8 531.1L25.7 531.1L20.7 531.5L15.7 532.4L10.7 532.8L5.7 532.5L0.7 531.9L-4.3 531.8L-9.3 532.4L-14.3 532.8L-19.4 532.8L-24.4 532.7L-29.4 533.2L-34.4 533.9L-39.4 534L-44.4 533.3L-49.4 532.4L-54.4 531.9L-59.4 531.8L-64.4 531.5L-69.4 530.8L-74.5 530.4L-79.5 530.8L-84.5 531.6L-89.5 532L-94.5 531.6L-99.5 531.2L-104.5 531.3L-109.5 531.7L-114.5 531.7L-119.5 531.3L-124.6 531.3L-129.6 532.1L-134.6 533.2L-139.6 533.7L-144.6 533.6L-149.6 533.4L-154.6 533.6L-159.6 533.7L-164.6 533.1L-169.6 532.1L-174.7 531.5L-179.7 531.6L-184.7 532.1L-189.7 532.1L-194.7 531.6L-199.7 531.5L-204.7 531.8L-209.7 531.9L-214.7 531.4L-219.7 530.5L-224.8 530.2L-229.8 530.7L-234.8 531.4L-239.8 531.7L-244.8 531.8L-249.8 532.3L-254.8 533.3L-259.8 533.9L-264.8 533.6L-269.8 532.9L-274.9 532.6L-279.9 532.8L-284.9 532.9L-289.9 532.6L-294.9 532.2L-299.9 532.3L-304.9 532.9L-309.9 533.1L-314.9 532.5L-319.9 531.5L-325 531.1L-330 531L-335 530.9L-340 530.4L-345 530.1Z" fill="#64361f"/>
<path d="M-345 563.9L-340 563.6L-335 563.3L-330 563.6L-325 563.2L-319.9 563.3L-314.9 562.9L-309.9 563.2L-304.9 563.5L-299.9 564L-294.9 564.1L-289.9 563.7L-284.9 563.7L-279.9 563.7L-274.9 564.5L-269.8 564.6L-264.8 564.7L-259.8 564.3L-254.8 564.7L-249.8 565.5L-244.8 566.1L-239.8 566.2L-234.8 565.3L-229.8 565.1L-224.8 565L-219.7 565.5L-214.7 564.9L-209.7 563.9L-204.7 563.1L-199.7 563.1L-194.7 563.9L-189.7 564L-184.7 563.8L-179.7 563L-174.7 563.4L-169.6 563.8L-164.6 564.2L-159.6 563.6L-154.6 562.8L-149.6 562.7L-144.6 563.2L-139.6 564.2L-134.6 564.3L-129.6 564.6L-124.6 564.6L-119.5 565.5L-114.5 566.1L-109.5 566.3L-104.5 565.9L-99.5 565.1L-94.5 564.8L-89.5 564.5L-84.5 564.7L-79.5 564.3L-74.5 564.3L-69.4 564.1L-64.4 564.4L-59.4 564.6L-54.4 564.7L-49.4 564.5L-44.4 563.6L-39.4 563.1L-34.4 562.4L-29.4 562.7L-24.4 562.7L-19.4 562.9L-14.3 562.9L-9.3 563.3L-4.3 564.4L0.7 565.3L5.7 565.9L10.7 565.2L15.7 564.9L20.7 564.7L25.7 565.2L30.8 565.1L35.8 564.5L40.8 564.1L45.8 564.3L50.8 565.6L55.8 566.1L60.8 566.2L65.8 565.1L70.8 564.6L75.8 564.4L80.9 564.4L85.9 563.6L90.9 562.3L95.9 561.9L100.9 562.1L105.9 563.4L110.9 563.8L115.9 564L120.9 563.8L125.9 564.2L131 564.8L136 564.8L141 564.3L146 563.4L151 563.5L156.4 563.8L164.1 564.6L171.9 563.4L179.6 561.5L186.6 557.8L193.1 553.1L198.1 546.8L201.6 539.6L203.1 531.9L203.5 524L203.1 516.4L203.3 511L203.4 505.9L203.6 500.9L203.7 495.9L203.6 490.8L204.2 485.8L204.3 480.8L204.4 475.8L203.4 470.7L202.8 465.7L202.5 460.7L203.1 455.6L203.7 450.6L203.9 445.6L204.1 440.5L204.5 435.5L205.9 430.5L206.5 425.5L206.7 420.4L205.5 415.4L204.9 410.4L204.8 405.3L205 400.3L204.9 395.3L204 390.2L203.8 385.2L204 380.2L205.1 375.2L205.2 370.1L204.8 365.1L203.7 360.1L203.3 355L203.5 350L203.3 345L202.9 339.9L202 334.9L202.3 329.9L202.9 324.8L204.2 319.8L204.5 314.8L204.7 309.8L204.7 304.7L204.9 299.7L205.4 294.7L205.2 289.6L205.1 284.6L204.4 279.6L204.6 274.5L204.7 269.5L205.3 264.5L205.5 259.5L205.5 254.4L205.3 249.4L204.9 244.4L205 239.3L204.6 234.3L204.4 229.3L203.4 224.2L202.9 219.2L202.5 214.2L203 209.2L203.4 204.1L203.3 199.1L203.3 194.1L203.1 189L204 184.4L204.8 179.1L205.4 175.3L205.6 172L207 170L208.6 168.6L210.7 168.2L212.6 167L215.4 165.8L219.2 165L224.5 166L229.1 166.2L234.2 165.9L239.3 164.8L244.4 164.5L249.6 164.7L254.7 164.8L259.8 164.3L264.9 163.1L270 163L275.1 163.1L280.2 163.9L285.3 163.6L290.4 163.4L295.6 163L300.7 163.5L305.8 164L310.9 164L315.6 163.8L321 163.7L324.9 164.9L327.6 166.4L329.5 167.9L331 169L331.9 170.7L332.9 172.7L333.2 175.6L333.9 179.3L334.2 184.5L335.1 189L335.3 194.1L335.9 199.1L335.7 204.2L335.9 209.2L336.1 214.3L336.5 219.3L336.6 224.4L336 229.4L335.8 234.5L335.8 239.5L336.8 244.6L337.1 249.6L337.2 254.7L336.5 259.7L336.5 264.8L336.8 269.8L336.8 274.9L336.1 279.9L334.6 285L334.1 290L334 295L334.9 300.1L334.7 305.1L334.5 310.2L334.2 315.2L335 320.3L336 325.3L336.1 330.4L335.6 335.4L334.6 340.5L334.9 345.5L335.2 350.6L335.9 355.6L335.6 360.7L335.7 365.7L336.2 370.8L337.2 375.8L338.1 380.9L337.8 385.9L337.4 391L336.5 396.4L336.8 404L337.5 411.7L339.6 419.1L342.6 426.3L347.7 432.3L353.8 437.2L361 440.2L368.3 442.5L376 443.8L383.6 445L389.1 445.1L394.2 445.5L399.2 445.5L404.3 445.7L409.4 445.9L414.5 445.6L419.5 445L424.6 443.5L429.7 442.9L434.8 442.5L439.8 443L444.9 442.9L450 443L455.1 442.9L460.2 443.7L465.2 444.7L470.3 444.8L475.4 444.4L480.5 443.3L485.5 443.3L490.6 443.6L495.7 444.3L500.8 444L505.8 444L510.9 444.5L516.5 445.8L524.3 446.5L532.2 444.6L539.4 441.1L546.1 437.1L552.2 432.2L556.8 425.9L559.9 418.9L561.2 411.4L562.8 403.9L564 396.4L564.7 390.9L564.2 385.8L564 380.8L563.6 375.7L563.8 370.6L563.4 365.5L563 360.5L562.4 355.4L562.4 350.3L563.1 345.2L563.9 340.2L564.9 335.1L565.1 330L565.7 324.9L565.6 319.8L565.9 314.8L565.7 309.7L565.5 304.6L564.8 299.5L564.2 294.5L564.2 289.4L564.5 284.3L565.2 279.2L565 274.2L564.9 269.1L564.4 264.4L565 259.2L565.3 255.2L565.7 252.1L565.7 249.1L567.1 247.1L569.1 245.7L571.8 245.2L575 244.4L579 243.5L584.4 243.6L589.1 244.8L594.2 245.5L599.2 245.2L604.3 244.5L609.4 244L614.5 244.7L619.5 245.1L624.6 245.4L629.7 244.7L634.8 244.8L639.8 245.3L644.9 246.1L650 246.1L655.1 245.2L660.2 244.5L665.2 244L670.3 244.3L675.4 243.8L680.5 243.4L685.5 242.6L690.6 242.8L695.7 243.2L700.8 243.7L705.8 243.8L710.9 243.6L715.6 243.7L720.9 244.1L724.8 245.1L727.8 246.1L729.9 247.3L731.6 248.4L732.5 250.3L733.4 252.5L733.5 255.5L734.2 259.3L734.4 264.5L734.8 269L734.3 274L734.4 279L734.6 284L735.5 289.1L736.2 294.1L736.3 299.1L736.1 304.1L735.8 309.1L736.6 314.1L736.9 319.1L737.1 324.1L736.2 329.1L735.9 334.2L736.1 339.2L736.8 344.2L737.2 349.2L736.5 354.2L736 359.2L735.6 364.2L736.3 369.2L736.2 374.2L735.6 379.3L734.4 384.3L733.9 389.3L734.3 394.3L734.6 399.3L734.8 404.3L734.2 409.3L734.4 414.3L734.9 419.3L736 424.3L736.2 429.4L736 434.4L735.6 439.4L735.6 444.4L736.1 449.4L736.2 454.4L736.4 459.4L735.9 464.4L736.4 469.4L736.7 474.5L737.3 479.5L737.5 484.5L737.2 489.5L736.8 494.5L736 499.5L735.9 504.5L735.2 509.5L735.1 514.5L734.4 519.6L734.2 524.6L734.2 529.6L734.7 534.6L735.5 539.6L735.5 544.6L735.4 549.6L734.8 554.6L735.1 559.6L735.2 564.7L735.4 569.7L734.8 574.7L734.5 579.7L735 584.7L736.1 589.7L737.3 594.7L737.3 599.7L737.3 604.7L736.9 609.8L737.5 614.8L737.6 619.8L737 624.8L735.7 629.8L734.7 634.8L735 639.8L735.5 644.8L736 649.8L735.4 654.8L735.3 659.9L735.3 664.9L736 669.9L735.9 674.9L735 679.9L734.1 684.9L733.4 689.9L734 694.9L734.3 699.9L734.9 705L734.8 710L735.5 715L736.4 720L737.3 725L764.1 725L763.8 720L764.1 715L765 710L765 705L764.1 699.9L763.9 694.9L763.7 689.9L763.8 684.9L763.5 679.9L762.7 674.9L762.7 669.9L763.2 664.9L763.5 659.9L764 654.8L764 649.8L764.3 644.8L765.1 639.8L765 634.8L764.6 629.8L764.3 624.8L764.4 619.8L765.5 614.8L766 609.8L765.5 604.7L765.3 599.7L765.3 594.7L765.6 589.7L765.7 584.7L764.2 579.7L763 574.7L762.6 569.7L762.6 564.7L763.1 559.6L763.1 554.6L763 549.6L763.7 544.6L764.3 539.6L764.6 534.6L764.5 529.6L763.9 524.6L764 519.6L764.2 514.5L763.8 509.5L763.8 504.5L764.1 499.5L765 494.5L766.3 489.5L766.3 484.5L765.7 479.5L765.5 474.5L765.3 469.4L765.5 464.4L764.8 459.4L763.4 454.4L762.9 449.4L763.1 444.4L763.6 439.4L764 434.4L763.4 429.4L763.1 424.3L763.5 419.3L763.5 414.3L763.6 409.3L763.3 404.3L763.3 399.3L764.2 394.3L764.7 389.3L764.9 384.3L765.2 379.3L765.3 374.2L765.9 369.2L766 364.2L765 359.2L764.3 354.2L764.2 349.2L764.6 344.2L765.2 339.2L764.7 334.2L764.2 329.1L764.4 324.1L764.7 319.1L764.9 314.1L764.1 309.1L762.6 304.1L762.2 299.1L762.3 294.1L762.6 289.1L763 284L763.1 279L763.9 274L765.1 269L765.5 263.5L765.1 255.8L763.4 248.1L761.1 240.6L757.4 233.7L751.7 228.3L745.6 223.7L739 219.9L731.9 216.8L724.2 214.6L716.4 215.2L710.9 215.6L705.8 215.6L700.8 215.6L695.7 215.9L690.6 217.1L685.5 217.8L680.5 217.3L675.4 216.7L670.3 216.2L665.2 216.3L660.2 216.5L655.1 215.8L650 215.6L644.9 215.7L639.8 215.7L634.8 215.7L629.7 214.9L624.6 214.3L619.5 214.5L614.5 214.4L609.4 214.2L604.3 213.9L599.2 214.1L594.2 215.6L589.1 216.7L583.6 216.8L576 216.9L568.4 218L561.5 221L554.9 224.4L548.5 228.5L543.4 234.2L539.7 240.9L538.2 248.5L537.5 256.1L536.7 263.6L536.7 269.1L536.3 274.2L536 279.2L535.1 284.3L533.9 289.4L533.9 294.5L534.1 299.5L534.1 304.6L534.3 309.7L534.3 314.8L535.3 319.8L536.5 324.9L536.5 330L536.1 335.1L535.6 340.2L535.7 345.2L536.7 350.3L536.8 355.4L536.3 360.5L536.3 365.5L536.5 370.6L537.3 375.7L537.3 380.8L536.3 385.8L535.7 390.9L535.3 395.6L535 400.8L534 404.6L532.7 407.2L532.1 409.5L531.2 411.2L529.6 412.4L527.5 413.2L524.5 413.6L520.8 414.7L515.6 415.1L510.9 414.7L505.8 414.6L500.8 415.1L495.7 416.7L490.6 417.8L485.5 417.6L480.5 417.4L475.4 417.1L470.3 417.2L465.2 417.1L460.2 415.9L455.1 414.9L450 414.7L444.9 414.9L439.8 415.5L434.8 415.4L429.7 415.3L424.6 415.7L419.5 415.7L414.5 415.3L409.4 414.6L404.3 414L399.2 414.5L394.2 414.9L389.1 414.8L384.4 415L379.1 415.3L374.9 416.2L371.6 415.5L369.5 413.6L368.1 411.9L366.9 410.1L365.3 408.1L363.9 405.1L364.1 400.9L364.1 395.6L364 391L363.7 385.9L363.9 380.9L365 375.8L365.4 370.8L365.6 365.7L365.8 360.7L365.8 355.6L366 350.6L365.4 345.5L364.2 340.5L364 335.4L364 330.4L364.2 325.3L364.2 320.3L363.5 315.2L363.8 310.2L364.6 305.1L364.7 300.1L364.2 295L363 290L362.2 285L362.7 279.9L363.1 274.9L363.2 269.8L363.4 264.8L363.7 259.7L365.1 254.7L366.1 249.6L366.1 244.6L366 239.5L365.6 234.5L365.4 229.4L365.3 224.4L364.3 219.3L364 214.3L364.4 209.2L364.6 204.2L364.9 199.1L364.2 194.1L363.7 189L364.1 183.6L363.6 176L361.7 168.5L358.3 161.8L354.8 155.4L350.9 149.1L345.5 143.8L338.9 140L331.6 137.7L324 136.4L316.4 134.9L310.9 135L305.8 135.3L300.7 135.4L295.6 135.3L290.4 134.5L285.3 134.3L280.2 134.6L275.1 134.2L270 134.3L264.9 134.6L259.8 135.6L254.7 137L249.6 137.2L244.4 136.9L239.3 137L234.2 137.1L229.1 137.4L223.6 136.6L215.9 135.5L208.2 137L201.1 140L194.8 144.2L188.8 148.8L183.5 154.3L180.1 161.1L177.6 168.3L175.9 175.9L174.3 183.5L173.6 189L174.1 194.1L174.2 199.1L174.4 204.1L174.9 209.2L175.4 214.2L176.6 219.2L177 224.2L176.4 229.3L176.3 234.3L176.3 239.3L176.8 244.4L177.1 249.4L176.3 254.4L175.9 259.5L176.4 264.5L176.8 269.5L177.1 274.5L176.1 279.6L174.9 284.6L174.8 289.6L174.7 294.7L174.8 299.7L174.6 304.7L174.1 309.8L174.7 314.8L175.5 319.8L175.5 324.8L175.6 329.9L175.3 334.9L175.3 339.9L175.7 345L175.2 350L175 355L175.5 360.1L176.4 365.1L177.6 370.1L177.7 375.2L177.1 380.2L177.2 385.2L177.3 390.2L177.1 395.3L176.3 400.3L174.6 405.3L174 410.4L174.4 415.4L174.7 420.4L175.1 425.5L174.8 430.5L174.8 435.5L175.5 440.5L175.6 445.6L175.3 450.6L174.9 455.6L174.6 460.7L175.1 465.7L175.4 470.7L175.3 475.8L175.8 480.8L176.4 485.8L177.3 490.8L177.7 495.9L176.8 500.9L176.3 505.9L176.5 511L176.6 515.6L176.3 521L174.4 524.7L173.4 527.5L172.7 529.9L171.6 531.6L169.9 532.7L167.3 532.9L164.3 533.1L160.7 534L155.5 534.2L151 534.3L146 534.4L141 535.1L136 536.3L131 536.6L125.9 536.6L120.9 536.7L115.9 536.7L110.9 536.9L105.9 536.2L100.9 535.3L95.9 535.5L90.9 536.1L85.9 536.9L80.9 537.1L75.8 536.3L70.8 536.2L65.8 536.6L60.8 536.3L55.8 535.7L50.8 534.3L45.8 533.3L40.8 533.7L35.8 534.1L30.8 534.4L25.7 534.7L20.7 534.9L15.7 535.8L10.7 536.4L5.7 536.1L0.7 536.1L-4.3 536L-9.3 536.2L-14.3 536.6L-19.4 536.2L-24.4 536.1L-29.4 536.8L-34.4 537.2L-39.4 537.4L-44.4 536.6L-49.4 535.4L-54.4 535.4L-59.4 535.6L-64.4 535.5L-69.4 535L-74.5 534.2L-79.5 534.5L-84.5 535.4L-89.5 535.6L-94.5 535.4L-99.5 534.8L-104.5 534.4L-109.5 534.9L-114.5 534.9L-119.5 534.7L-124.6 535.2L-129.6 535.8L-134.6 537L-139.6 537.6L-144.6 537.3L-149.6 537.4L-154.6 537.6L-159.6 537.3L-164.6 536.6L-169.6 535.2L-174.7 534.5L-179.7 535.1L-184.7 535.5L-189.7 535.7L-194.7 535.3L-199.7 534.9L-204.7 535.6L-209.7 535.9L-214.7 535.4L-219.7 534.7L-224.8 533.8L-229.8 534L-234.8 534.8L-239.8 534.9L-244.8 535.3L-249.8 535.8L-254.8 536.4L-259.8 537.3L-264.8 537L-269.8 536.6L-274.9 536.8L-279.9 536.8L-284.9 536.8L-289.9 536.4L-294.9 535.6L-299.9 536L-304.9 536.6L-309.9 536.5L-314.9 535.9L-319.9 534.6L-325 534.1L-330 534.6L-335 534.6L-340 534.3L-345 534.1Z" fill="#80452a"/>
<path d="M-345 558.7L-335 558.6L-325 557.8L-314.9 557.5L-304.9 556.7L-294.9 558.5L-284.9 559L-274.9 560L-264.8 560.5L-254.8 558.4L-244.8 560L-234.8 559.3L-224.8 559.6L-214.7 560.6L-204.7 557.3L-194.7 558.4L-184.7 557.9L-174.7 558L-164.6 560.2L-154.6 557.6L-144.6 557.8L-134.6 557.7L-124.6 558.1L-114.5 561.3L-104.5 560.9L-94.5 560.6L-84.5 559.1L-74.5 558.2L-64.4 559L-54.4 559.1L-44.4 559.2L-34.4 556.8L-24.4 556.4L-14.3 557L-4.3 558.6L5.7 562L15.7 560.3L25.7 559.9L35.8 558.6L45.8 557.5L55.8 561L65.8 559.9L75.8 559.5L85.9 558.3L95.9 555.4L105.9 558.3L115.9 558.9L125.9 559.8L136 559.8L146 556.7L156.2 557.7L170.4 557.4L184 554L193.9 544L197.5 530.5L196.8 516.2L197.2 505.9L199.4 495.9L199.5 485.8L199.8 475.8L197.1 465.7L196.6 455.6L198.7 445.6L199 435.5L201.8 425.5L199.8 415.4L198.3 405.3L199.5 395.3L198.4 385.2L201.2 375.2L200.1 365.1L197.4 355L197.3 345L195.4 334.9L198.1 324.8L199.6 314.8L199.4 304.7L200 294.7L198.7 284.6L199.9 274.5L200.5 264.5L200.7 254.4L199.6 244.4L197.6 234.3L197.5 224.2L196.8 214.2L198.9 204.1L198.9 194.1L198.2 184.2L200 173.9L202.2 166.7L208.4 164.7L214.3 161.3L224.3 160.9L234.2 160L244.4 158.2L254.7 160.1L264.9 157.8L275.1 158.1L285.3 157.4L295.6 156.3L305.8 158.8L315.7 158.7L325.9 160.8L332.7 163L336.6 167.5L338.5 174.3L338.9 184.3L339.2 194.1L341.1 204.2L341.6 214.3L343.2 224.4L341.6 234.5L341.6 244.6L342.6 254.7L341.6 264.8L343.3 274.9L340.3 285L338.7 295L339.4 305.1L338.5 315.2L342.3 325.3L341.9 335.4L340.9 345.5L341.4 355.6L339.9 365.7L342.8 375.8L343.3 385.9L342.4 396.2L342.3 410.5L345.9 424.1L356.6 433L369.5 437.6L383.7 438.5L394.2 440.5L404.3 440.8L414.5 440.7L424.6 438.3L434.8 435.5L444.9 437.1L455.1 437.3L465.2 440.2L475.4 440.1L485.5 437.5L495.7 438.8L505.8 437.9L516.3 440.9L531.1 440.2L543.1 432.5L551.8 422.6L554.4 409.7L559.2 396.3L558.9 385.8L558.5 375.7L557.4 365.5L555.8 355.4L558 345.2L559.9 335.1L561.8 324.9L560.8 314.8L559.3 304.6L558.4 294.5L558.3 284.3L560.5 274.2L559.1 264.3L559.5 253.8L560.3 245.5L565.6 240.5L574 240.2L584.2 238.3L594.2 240.5L604.3 238.1L614.5 239L624.6 240.8L634.8 240.1L644.9 241.8L655.1 238.9L665.2 237.7L675.4 237.7L685.5 237.1L695.7 238.9L705.8 238.1L715.8 238.1L726.4 238.9L732.6 243.1L735.8 248.1L738.3 254.3L739.6 264.3L740.8 274L739.6 284L741.1 294.1L741.1 304.1L741.8 314.1L744.1 324.1L741.8 334.2L742.3 344.2L740.9 354.2L739.7 364.2L742 374.2L740.1 384.3L740.6 394.3L740.2 404.3L739 414.3L741.7 424.3L741.4 434.4L741.9 444.4L741.6 454.4L740.2 464.4L741.6 474.5L742.2 484.5L743.4 494.5L742.3 504.5L740.6 514.5L739.5 524.6L738.9 534.6L741.1 544.6L740.5 554.6L740.7 564.7L740.3 574.7L739.2 584.7L742.9 594.7L743.2 604.7L743.9 614.8L743.2 624.8L738.9 634.8L740.1 644.8L740 654.8L741 664.9L742.5 674.9L739.3 684.9L739.5 694.9L739.6 705L741.1 715L743.7 725L758.1 725L757.3 715L759.4 705L758.5 694.9L758.6 684.9L758.3 674.9L758.2 664.9L758.2 654.8L758.3 644.8L758.6 634.8L758.8 624.8L761.4 614.8L760.5 604.7L759.9 594.7L760.7 584.7L756.6 574.7L755.8 564.7L758.3 554.6L759.2 544.6L759.5 534.6L759 524.6L758.6 514.5L757.4 504.5L759.2 494.5L760.7 484.5L760.6 474.5L761.5 464.4L758 454.4L756.8 444.4L758.6 434.4L757.1 424.3L757.4 414.3L759.2 404.3L759.9 394.3L759.1 384.3L759.6 374.2L760.1 364.2L758 354.2L759.3 344.2L760.1 334.2L759.7 324.1L760.2 314.1L756.6 304.1L755.6 294.1L757.7 284L758.7 274L760 263.7L759.2 249.1L753.1 236.6L742.1 229L730.4 222.7L716.3 221.5L705.8 220.7L695.7 219.6L685.5 223L675.4 222.9L665.2 221.8L655.1 222L644.9 221.7L634.8 220.3L624.6 218.9L614.5 219.3L604.3 219.4L594.2 222.3L583.8 222.9L569.5 222.4L557.7 228.6L547.5 236.9L542.7 249.6L543 263.8L542.1 274.2L540.9 284.3L539.6 294.5L538.1 304.6L538.6 314.8L542.8 324.9L542.1 335.1L541.4 345.2L542.8 355.4L541.3 365.5L541.7 375.7L541.3 385.8L540.5 395.7L540.2 406.1L537.8 413.2L532.3 416.4L525.6 418L515.7 419.9L505.8 419.6L495.7 422.9L485.5 423.8L475.4 422.4L465.2 422.9L455.1 419.8L444.9 418.7L434.8 421L424.6 422.3L414.5 421L404.3 419.8L394.2 420.3L384.3 419.4L373.5 421.5L366.6 418L362.2 413.2L357.2 406.8L358.6 395.7L359.3 385.9L360.3 375.8L360.7 365.7L360 355.6L358.8 345.5L358.4 335.4L358.9 325.3L358 315.2L360.5 305.1L359.6 295L355.6 285L356.9 274.9L358 264.8L359.4 254.7L361.3 244.6L361.3 234.5L360 224.4L358.3 214.3L358.3 204.2L357.8 194.1L359.4 183.7L357.5 169.5L350.2 158.5L342.7 148.1L330.3 143.3L316.3 141.1L305.8 140.4L295.6 140.6L285.3 139.2L275.1 138.3L264.9 140.6L254.7 143.9L244.4 142.5L234.2 142.5L223.8 141.7L209.2 141.3L198 149.1L188.2 157.4L183.1 169.7L180.6 183.7L179.2 194.1L178.6 204.1L180.4 214.2L182.4 224.2L182.3 234.3L183.3 244.4L181.6 254.4L181.3 264.5L182.4 274.5L179.3 284.6L179.7 294.7L181.5 304.7L180.9 314.8L180.5 324.8L180.7 334.9L180.5 345L179.3 355L182 365.1L183.9 375.2L183.3 385.2L183.1 395.3L179.2 405.3L178.7 415.4L180.7 425.5L180.1 435.5L181.2 445.6L181.9 455.6L180.8 465.7L179.4 475.8L181.4 485.8L182.9 495.9L181.5 505.9L182.9 515.8L179.8 526L177.2 532.8L172.9 537.3L165.3 537L155.7 539.1L146 540.9L136 542.5L125.9 542.3L115.9 542L105.9 540.6L95.9 540.3L85.9 542.4L75.8 541.7L65.8 543L55.8 542.2L45.8 537.8L35.8 538.5L25.7 540.2L15.7 540.8L5.7 541.6L-4.3 542.8L-14.3 542.5L-24.4 540.8L-34.4 542L-44.4 541.2L-54.4 540.8L-64.4 541.7L-74.5 540L-84.5 541.3L-94.5 541.1L-104.5 538.4L-114.5 539.2L-124.6 541.4L-134.6 542.8L-144.6 542.8L-154.6 544L-164.6 541.8L-174.7 538.6L-184.7 540.4L-194.7 540.8L-204.7 541.5L-214.7 541.9L-224.8 539.4L-234.8 539.8L-244.8 540.4L-254.8 540.8L-264.8 542L-274.9 543.6L-284.9 542.9L-294.9 540.6L-304.9 542.2L-314.9 540.7L-325 538.2L-335 540.2L-345 540.5Z" fill="#985734"/>
<path d="M552.8 279.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-274.9" cy="552" rx="2.6" ry="1.4" fill="#64361f" opacity="0.75"/>
<path d="M-304.9 541.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="359.2" cy="340.5" rx="1.5" ry="1.8" fill="#b57648" opacity="0.75"/>
<ellipse cx="745.3" cy="579.7" rx="2.5" ry="1.5" fill="#b57648" opacity="0.75"/>
<path d="M50.8 545.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="753.7" cy="584.7" rx="5" ry="2" fill="#46261a" opacity="0.16"/>
<ellipse cx="470.3" cy="432.9" rx="2.1" ry="1.2" fill="#64361f" opacity="0.5"/>
<ellipse cx="329.9" cy="144.8" rx="2" ry="1.7" fill="#64361f" opacity="0.75"/>
<ellipse cx="-194.7" cy="539.7" rx="2.5" ry="1.7" fill="#64361f" opacity="0.75"/>
<path d="M187.9 249.4q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M189.1 395.3q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="745.6" cy="574.7" rx="1.9" ry="1.2" fill="#b57648" opacity="0.5"/>
<ellipse cx="543.3" cy="289.4" rx="4.8" ry="1.8" fill="#46261a" opacity="0.16"/>
<ellipse cx="35.8" cy="549.4" rx="2.3" ry="1.8" fill="#b57648" opacity="0.5"/>
<ellipse cx="754.3" cy="544.6" rx="1.6" ry="1.6" fill="#b57648" opacity="0.75"/>
<ellipse cx="695.7" cy="234.5" rx="2.1" ry="1.5" fill="#b57648" opacity="0.5"/>
<path d="M738.4 479.5q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="180" cy="526.1" rx="1.5" ry="1.1" fill="#64361f" opacity="0.5"/>
<ellipse cx="196.8" cy="304.7" rx="3.2" ry="1.9" fill="#46261a" opacity="0.16"/>
<ellipse cx="196.7" cy="470.7" rx="2.5" ry="1.7" fill="#64361f" opacity="0.75"/>
<ellipse cx="174.2" cy="539.2" rx="1.7" ry="1.4" fill="#b57648" opacity="0.75"/>
<path d="M-229.8 540.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="750.8" cy="349.2" rx="2.5" ry="1.6" fill="#64361f" opacity="0.75"/>
<ellipse cx="189.3" cy="329.9" rx="2" ry="1.2" fill="#64361f" opacity="0.75"/>
<ellipse cx="-209.7" cy="553.6" rx="2.1" ry="1.3" fill="#b57648" opacity="0.75"/>
<ellipse cx="745.2" cy="429.4" rx="3.9" ry="2.4" fill="#46261a" opacity="0.16"/>
<path d="M176.1 385.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="685.5" cy="222.2" rx="3.4" ry="1.8" fill="#46261a" opacity="0.16"/>
<path d="M619.6 220.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M191.5 385.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M419.6 420.8q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="347.1" cy="259.7" rx="1.5" ry="1.7" fill="#b57648" opacity="0.75"/>
<ellipse cx="584.2" cy="238" rx="2.6" ry="1.1" fill="#b57648" opacity="0.5"/>
<ellipse cx="244.4" cy="151.5" rx="2.5" ry="1.7" fill="#64361f" opacity="0.75"/>
<path d="M244.6 159.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="275.1" cy="158.2" rx="3.5" ry="1.8" fill="#46261a" opacity="0.16"/>
<ellipse cx="755.8" cy="584.7" rx="3.4" ry="1.9" fill="#46261a" opacity="0.16"/>
<path d="M-249.8 544.4q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="749.1" cy="379.3" rx="2.3" ry="1.2" fill="#b57648" opacity="0.5"/>
<ellipse cx="50.8" cy="544.1" rx="4.1" ry="2.3" fill="#46261a" opacity="0.16"/>
<path d="M-269.8 545.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="551.4" cy="304.6" rx="2" ry="1.7" fill="#b57648" opacity="0.75"/>
<ellipse cx="665.2" cy="229.1" rx="3.2" ry="2.3" fill="#46261a" opacity="0.16"/>
<ellipse cx="555" cy="365.5" rx="2.2" ry="1.1" fill="#b57648" opacity="0.75"/>
<path d="M-234.8 560.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="194.7" cy="460.7" rx="3.5" ry="2.4" fill="#46261a" opacity="0.16"/>
<ellipse cx="344.2" cy="335.4" rx="1.7" ry="1.4" fill="#b57648" opacity="0.5"/>
<path d="M219.2 157.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-119.5" cy="543.5" rx="1.9" ry="1.4" fill="#b57648" opacity="0.5"/>
<ellipse cx="198.3" cy="304.7" rx="4.5" ry="2.3" fill="#46261a" opacity="0.16"/>
<path d="M110.9 552.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-219.7" cy="545.2" rx="2" ry="1.6" fill="#64361f" opacity="0.5"/>
<ellipse cx="-139.6" cy="555.9" rx="2.2" ry="1.7" fill="#b57648" opacity="0.5"/>
<path d="M746.1 509.5q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="198" cy="450.6" rx="1.8" ry="1.2" fill="#64361f" opacity="0.75"/>
<path d="M290.6 151.5q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-49.4" cy="546.7" rx="3.5" ry="2.3" fill="#46261a" opacity="0.16"/>
<path d="M354.1 183.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="747.4" cy="549.6" rx="2.1" ry="1.6" fill="#64361f" opacity="0.5"/>
<ellipse cx="749.5" cy="720" rx="2.2" ry="1.2" fill="#64361f" opacity="0.5"/>
<path d="M748.9 329.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="190.6" cy="522.6" rx="1.5" ry="1.5" fill="#64361f" opacity="0.5"/>
<ellipse cx="-314.9" cy="539.2" rx="2.5" ry="1.7" fill="#64361f" opacity="0.75"/>
<ellipse cx="-69.4" cy="539.8" rx="2.1" ry="1.1" fill="#b57648" opacity="0.5"/>
<ellipse cx="548.1" cy="340.2" rx="1.8" ry="1.7" fill="#64361f" opacity="0.5"/>
<ellipse cx="183.3" cy="289.6" rx="2.6" ry="1.6" fill="#64361f" opacity="0.75"/>
<path d="M192.3 173.3q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="757.7" cy="344.2" rx="1.9" ry="1.2" fill="#b57648" opacity="0.75"/>
<ellipse cx="351.2" cy="214.3" rx="1.6" ry="1.7" fill="#b57648" opacity="0.75"/>
<ellipse cx="-294.9" cy="543.2" rx="2" ry="1.4" fill="#64361f" opacity="0.5"/>
<ellipse cx="394.2" cy="435.3" rx="3.5" ry="2" fill="#46261a" opacity="0.16"/>
<path d="M549.1 340.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="254.7" cy="147.3" rx="3.1" ry="2.1" fill="#46261a" opacity="0.16"/>
<path d="M185.2 219.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M743.2 659.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-229.8" cy="543.2" rx="3.5" ry="2" fill="#46261a" opacity="0.16"/>
<ellipse cx="185.4" cy="254.4" rx="2.6" ry="1.1" fill="#64361f" opacity="0.75"/>
<ellipse cx="434.8" cy="420.4" rx="2.5" ry="1.2" fill="#b57648" opacity="0.75"/>
<ellipse cx="182.5" cy="254.4" rx="1.9" ry="1.2" fill="#64361f" opacity="0.75"/>
<path d="M549 252.4q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="555" cy="241.9" rx="1.7" ry="1" fill="#64361f" opacity="0.75"/>
<ellipse cx="0.7" cy="544.9" rx="2.1" ry="1.7" fill="#b57648" opacity="0.5"/>
<ellipse cx="548" cy="314.8" rx="4.6" ry="2.6" fill="#46261a" opacity="0.16"/>
<ellipse cx="460.2" cy="433.4" rx="2.1" ry="1.5" fill="#64361f" opacity="0.5"/>
<path d="M192.5 339.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="270" cy="148.5" rx="3.5" ry="2.3" fill="#46261a" opacity="0.16"/>
<ellipse cx="340.9" cy="150.7" rx="1.9" ry="1" fill="#b57648" opacity="0.75"/>
<ellipse cx="347.7" cy="402.7" rx="2" ry="1.6" fill="#b57648" opacity="0.75"/>
<path d="M740.6 469.4q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="35.8" cy="558.2" rx="3.2" ry="2.2" fill="#46261a" opacity="0.16"/>
<path d="M-54.4 539.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="759.2" cy="689.9" rx="2.4" ry="1.4" fill="#64361f" opacity="0.5"/>
<ellipse cx="-159.6" cy="547.9" rx="1.9" ry="1.6" fill="#b57648" opacity="0.75"/>
<path d="M645 235.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="759.4" cy="469.4" rx="2.3" ry="1.4" fill="#64361f" opacity="0.75"/>
<ellipse cx="-24.4" cy="555.2" rx="1.6" ry="1.2" fill="#b57648" opacity="0.5"/>
<ellipse cx="752.8" cy="389.3" rx="1.8" ry="1.4" fill="#b57648" opacity="0.5"/>
<ellipse cx="345.6" cy="274.9" rx="4.3" ry="2.6" fill="#46261a" opacity="0.16"/>
<path d="M745.8 494.5q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M181.5 355q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M710.8 235.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M311.3 141.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="756.6" cy="249.8" rx="1.4" ry="1" fill="#64361f" opacity="0.75"/>
<ellipse cx="55.8" cy="552.8" rx="1.7" ry="1.7" fill="#64361f" opacity="0.75"/>
<path d="M665.3 219.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M0.7 539.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="739.8" cy="249.7" rx="3.1" ry="2.6" fill="#46261a" opacity="0.16"/>
<ellipse cx="-44.4" cy="547.7" rx="3.6" ry="1.7" fill="#46261a" opacity="0.16"/>
<path d="M198.6 167.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M356.3 413.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="540.1" cy="420.1" rx="1.8" ry="1.3" fill="#b57648" opacity="0.75"/>
<ellipse cx="-164.6" cy="541" rx="2" ry="1.6" fill="#b57648" opacity="0.75"/>
<ellipse cx="665.2" cy="222.6" rx="2.5" ry="1.6" fill="#64361f" opacity="0.5"/>
<ellipse cx="270" cy="158.7" rx="1.9" ry="1.7" fill="#64361f" opacity="0.75"/>
<path d="M604.4 230.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M752.1 569.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="754.6" cy="629.8" rx="4.2" ry="2.4" fill="#46261a" opacity="0.16"/>
<ellipse cx="191" cy="345" rx="1.5" ry="1.3" fill="#64361f" opacity="0.5"/>
<ellipse cx="639.8" cy="226.7" rx="1.6" ry="1.4" fill="#b57648" opacity="0.75"/>
<ellipse cx="65.8" cy="547.9" rx="2.5" ry="1.4" fill="#b57648" opacity="0.75"/>
<path d="M540.4 395.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M337.1 168.7q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M545.8 257.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="185" cy="239.3" rx="1.7" ry="1.4" fill="#64361f" opacity="0.5"/>
<path d="M690.7 220q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="660.2" cy="236" rx="2.1" ry="1.3" fill="#b57648" opacity="0.5"/>
<ellipse cx="-129.6" cy="557.1" rx="3.8" ry="2.4" fill="#46261a" opacity="0.16"/>
<ellipse cx="741.3" cy="684.9" rx="3.7" ry="2.4" fill="#46261a" opacity="0.16"/>
<ellipse cx="259.8" cy="159.8" rx="1.7" ry="1" fill="#64361f" opacity="0.5"/>
<ellipse cx="715.7" cy="239.3" rx="1.7" ry="1.6" fill="#64361f" opacity="0.5"/>
<path d="M738.7 684.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M747.4 309.1q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="540" cy="330" rx="1.7" ry="1.7" fill="#64361f" opacity="0.75"/>
<ellipse cx="680.5" cy="239.7" rx="2.4" ry="1.7" fill="#64361f" opacity="0.75"/>
<ellipse cx="-84.5" cy="554.6" rx="2.6" ry="1.2" fill="#64361f" opacity="0.75"/>
<ellipse cx="690.6" cy="234.7" rx="2.3" ry="1.3" fill="#64361f" opacity="0.75"/>
<ellipse cx="760.1" cy="524.6" rx="2.6" ry="1.2" fill="#64361f" opacity="0.5"/>
<ellipse cx="-249.8" cy="549.5" rx="2.4" ry="1.3" fill="#64361f" opacity="0.5"/>
<path d="M95.9 539.2q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="183.4" cy="324.8" rx="2.2" ry="1.2" fill="#64361f" opacity="0.75"/>
<ellipse cx="305.8" cy="158.1" rx="2.1" ry="1.8" fill="#64361f" opacity="0.75"/>
<path d="M45.8 552.6q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="419.5" cy="438.3" rx="2.5" ry="1.3" fill="#b57648" opacity="0.5"/>
<ellipse cx="193.5" cy="475.8" rx="2" ry="1.1" fill="#64361f" opacity="0.75"/>
<path d="M445 435.5q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M193.6 495.9q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M186.6 395.3q5 -2.4 10 0" fill="none" stroke="#b57648" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="136" cy="552.1" rx="2.2" ry="1" fill="#64361f" opacity="0.5"/>
<ellipse cx="-219.7" cy="544.4" rx="4.6" ry="2.2" fill="#46261a" opacity="0.16"/>
<ellipse cx="-274.9" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="-189.7" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="-104.5" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="-19.4" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="65.8" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="151" cy="556" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="196" cy="485.8" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="196" cy="400.3" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="196" cy="314.8" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="196" cy="229.3" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="213.2" cy="157.2" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="300.7" cy="156" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="344" cy="204.2" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="344" cy="290" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="344" cy="375.8" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="399.2" cy="436" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="485.5" cy="436" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="556" cy="390.9" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="556" cy="304.6" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="578.2" cy="236.3" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="665.2" cy="236" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="741.4" cy="249" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="744" cy="334.2" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="744" cy="419.3" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="744" cy="504.5" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="744" cy="589.7" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<ellipse cx="744" cy="674.9" rx="2.4" ry="3.6" fill="#46261a" opacity="0.3"/>
<path d="M-48 396L-2 394L232.6 227.5L196.6 239.5Z" fill="#7a4472" opacity="0.2"/>
<path d="M-98 396L-56 394L128.7 264.7L96.7 276.7Z" fill="#7a4472" opacity="0.2"/>
<ellipse cx="-50" cy="398" rx="90" ry="13" fill="#7a4472" opacity="0.2"/>
<path d="M-106 400Q-108.8 326 -104 278Q-104 254 -84 252Q-64 254 -64 278Q-55.8 326 -58 400Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M-105 398Q-107.8 326 -103 279Q-103 258 -92 255Q-93.8 326 -91 398Z" fill="#ffecd0"/>
<path d="M-71 398Q-71.8 326 -71 260Q-63 262 -64 278Q-55.8 326 -58 398Z" fill="#c7ad88"/>
<path d="M-97 278Q-99 260 -84 258Q-69 260 -71 278Q-84 282 -97 278Z" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-92 274Q-93 264 -86 263" fill="none" stroke="#fff9ea" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-100 304Q-82 308 -63 303" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-100 310Q-82 313 -63 309" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-100 352Q-82 357 -63 351" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-100 359Q-82 362 -63 358" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-100 398Q-82 402 -63 397" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-74 318l-4 8l5 6l-3 9" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-56 400Q-57.2 306 -50 238Q-50 214 -28 212Q-6 214 -6 238Q-0.19999999999999996 306 -4 400Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M-55 398Q-56.2 306 -49 239Q-49 218 -38 215Q-42.2 306 -41 398Z" fill="#ffecd0"/>
<path d="M-17 398Q-16.2 306 -13 220Q-5 222 -6 238Q-0.19999999999999996 306 -4 398Z" fill="#c7ad88"/>
<path d="M-41 238Q-43 220 -28 218Q-13 220 -15 238Q-28 242 -41 238Z" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-36 234Q-37 224 -30 223" fill="none" stroke="#fff9ea" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-50 264Q-30 268 -9 263" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-50 270Q-30 273 -9 269" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-50 312Q-30 317 -9 311" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-50 319Q-30 322 -9 318" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-50 358Q-30 362 -9 357" fill="none" stroke="#7a5f66" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-22 278l-4 8l5 6l-3 9" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-36 310.5V321.5M-36 314.9L-31.6 311.6" fill="none" stroke="#7a5f66" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-27.3 341.6L-24 350.4L-20.7 341.6M-27.3 346H-20.7" fill="none" stroke="#7a5f66" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-130 412Q-100 386 -70 392Q-40 380 -6 392Q20 388 34 412Z" fill="#e8954d"/>
<path d="M-130 412Q-100 386 -70 392Q-40 380 -6 392Q20 388 34 412" fill="none" stroke="#c9733a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-90 396Q-70 389 -52 392" fill="none" stroke="#ffd593" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 304L47 303L81 284L38 275.2Z" fill="#7a4472" opacity="0.2"/>
<path d="M1 304L21 268L27 268L47 304Q24 309 1 304Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M14.799999999999999 306L22 269L27 269L22.16 307Z" fill="#c0503c"/>
<path d="M30 272L47 304Q37.8 307 28 307Z" fill="#7a4472" opacity="0.25"/>
<path d="M18 307L24 284.2L31 307Z" fill="#4a2a2c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M55 322L131 320L187 292L118 277.2Z" fill="#7a4472" opacity="0.2"/>
<path d="M49 322Q52 291.2 85 270Q90 264 95 270Q128 291.2 131 322Q90 329 49 322Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M85.54 269Q68.5 294 49 323Q55.83333333333333 328 62.7 323Q77.33333333333333 294 90.36 269Z" fill="#c0503c"/>
<path d="M87.18 269Q82.16666666666666 294 76.3 323Q83.16666666666666 328 90 323Q91 294 92 269Z" fill="#c0503c"/>
<path d="M88.82 269Q95.83333333333333 294 103.7 323Q110.5 328 117.3 323Q104.66666666666666 294 93.64 269Z" fill="#c0503c"/>
<path d="M49 322Q52 291.2 85 270Q90 264 95 270Q128 291.2 131 322Q90 329 49 322Z" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M94 270Q128 291.2 131 322Q108.03999999999999 327 99.84 325Q106.4 294 94 270Z" fill="#7a4472" opacity="0.25"/>
<path d="M81 325Q80 308 90 303Q100 308 99 325Z" fill="#4a2a2c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M81 325Q76 314 87 305Q82 314 86 325Z" fill="#d9755a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M86 270L90 258L94 270" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="90" cy="257" r="2.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="40" cy="266" rx="15" ry="4" fill="#7a4472" opacity="0.25"/>
<path d="M25 264Q24 252 34 251Q44 250 40 264Q33 267 25 264Z" fill="#e3b87c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M36 264Q35 254 44 253Q54 254 52 263Q44 267 36 264Z" fill="#d9755a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 252Q32 258 31 264M46 254Q45 259 46 264" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="12" cy="272" rx="15" ry="4" fill="#7a4472" opacity="0.25"/>
<path d="M-3 270Q-4 258 6 257Q16 256 12 270Q5 273 -3 270Z" fill="#e3b87c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M8 270Q7 260 16 259Q26 260 24 269Q16 273 8 270Z" fill="#d9755a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M2 258Q4 264 3 270M18 260Q17 265 18 270" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="7" cy="340" rx="10" ry="3" fill="#7a4472" opacity="0.26"/>
<path d="M0 312Q-10 322 -7 333Q-4 340 4 340Q12 340 15 333Q18 322 8 312Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M0 312Q-10 322 -7 331Q-4 320 2 313Z" fill="#ecae78"/>
<path d="M-2 310H10L8 313H0Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-7 325Q-14 320 -5 315M15 325Q22 320 13 315" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-6 326Q4 329 14 326" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="19" cy="346" rx="8" ry="2.4" fill="#7a4472" opacity="0.26"/>
<path d="M12.8 323.6Q4.799999999999999 331.6 7.199999999999999 340.4Q9.6 346 16 346Q22.4 346 24.8 340.4Q27.200000000000003 331.6 19.2 323.6Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M12.8 323.6Q4.799999999999999 331.6 7.199999999999999 338.8Q9.6 330 14.4 324.4Z" fill="#ecae78"/>
<path d="M11.2 322H20.8L19.2 324.4H12.8Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M7.199999999999999 334Q1.5999999999999996 330 8.8 326M24.8 334Q30.4 330 23.2 326" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M8 334.8Q16 337.2 24 334.8" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="22" cy="396" rx="100" ry="36" fill="#ff9f2e" opacity="0.1"/>
<ellipse cx="22" cy="396" rx="70" ry="26" fill="#ff9f2e" opacity="0.14"/>
<ellipse cx="22" cy="396" rx="42" ry="16" fill="#ff9f2e" opacity="0.2"/>
<ellipse cx="22" cy="400" rx="32" ry="6" fill="#7a4472" opacity="0.28"/>
<rect x="-24" y="390" width="24" height="11" rx="5" fill="#a4672f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="-2" cy="395.5" rx="3.4" ry="4.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<rect x="44" y="390" width="24" height="11" rx="5" fill="#a4672f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="46" cy="395.5" rx="3.4" ry="4.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="47" cy="392" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-3" cy="392" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1.8" cy="387" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="14.3" cy="383.9" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="29.7" cy="383.9" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="42.2" cy="387" rx="5.4" ry="3.4" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M4 394L38 384" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 394L38 384" fill="none" stroke="#a4672f" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 394L6 384" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 394L6 384" fill="none" stroke="#c88a4c" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M402 500C409.3 491.7 425 486.7 440 484C455 481.3 476.3 482.3 492 484C507.7 485.7 525.7 487.7 534 494C542.3 500.3 547 514.7 542 522C537 529.3 512 530.3 504 538C496 545.7 503 561 494 568C485 575 464.3 579.7 450 580C435.7 580.3 417 577.7 408 570C399 562.3 397 545.7 396 534C395 522.3 394.7 508.3 402 500Z" fill="#f5b565" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M408 504C414.3 496.8 428.3 493.2 442 491C455.7 488.8 475.7 489.5 490 491C504.3 492.5 520.7 495.2 528 500C535.3 504.8 539 514.5 534 520C529 525.5 505.7 526.3 498 533C490.3 539.7 496 553.7 488 560C480 566.3 462.7 570.7 450 571C437.3 571.3 419.7 568.2 412 562C404.3 555.8 404.7 543.7 404 534C403.3 524.3 401.7 511.2 408 504Z" fill="#adbd52" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M414 508C419.3 502.7 432 499.7 444 498C456 496.3 473.3 496.7 486 498C498.7 499.3 513.7 502.3 520 506C526.3 509.7 528.7 516.3 524 520C519.3 523.7 499.3 522.7 492 528C484.7 533.3 487 546.3 480 552C473 557.7 460.3 561.7 450 562C439.7 562.3 424.3 559.3 418 554C411.7 548.7 412.7 537.7 412 530C411.3 522.3 408.7 513.3 414 508Z" fill="#7f9a3a"/>
<path d="M424 516C430 512.7 444.3 508.7 456 508C467.7 507.3 486.3 509 494 512C501.7 515 505.3 521.7 502 526C498.7 530.3 482.3 534.3 474 538C465.7 541.7 459.7 547.3 452 548C444.3 548.7 433.3 545.3 428 542C422.7 538.7 420.7 532.3 420 528C419.3 523.7 418 519.3 424 516Z" fill="#35b8b0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M432 520C436.7 517.3 448.3 514.3 458 514C467.7 513.7 485.7 515.7 490 518C494.3 520.3 489 525 484 528C479 531 467.3 534.3 460 536C452.7 537.7 445 539 440 538C435 537 431.3 533 430 530C428.7 527 427.3 522.7 432 520Z" fill="#8fe6d6" opacity="0.55"/>
<path d="M444 530C447.3 527.3 461.3 526 468 526C474.7 526 484 527.5 484 530C484 532.5 474 539 468 541C462 543 452 543.8 448 542C444 540.2 440.7 532.7 444 530Z" fill="#1f8d94" opacity="0.55"/>
<path d="M414 556Q413 544 416 540" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M417 556Q416 544 419 540" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M420 556Q419 544 422 540" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M423 556Q422 544 425 540" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502 540Q501 528 504 524" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M505 540Q504 528 507 524" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508 540Q507 528 510 524" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M511 540Q510 528 513 524" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M482 566Q481 554 484 550" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M485 566Q484 554 487 550" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M488 566Q487 554 490 550" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M491 566Q490 554 493 550" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M530 504Q529 492 532 488" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M533 504Q532 492 535 488" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M536 504Q535 492 538 488" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539 504Q538 492 541 488" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M398 520Q397 508 400 504" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M401 520Q400 508 403 504" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M404 520Q403 508 406 504" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M407 520Q406 508 409 504" fill="none" stroke="#3f6a30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="524" cy="562" rx="13.6" ry="3.2" fill="#7a4472" opacity="0.26"/>
<path d="M508 562Q506.4 552.4 513.6 546.8Q520 542 527.2 547.6Q533.6 554 532 562Q520 564.4 508 562Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M509.6 560.4Q508 552.4 514.4 547.6Q518.4 545.2 521.6 545.2Q515.2 550.8 515.2 560.4Z" fill="#ffecd0"/>
<path d="M525.6 547.6Q532.8 554 531.2 561.2Q524.8 562.8 523.2 558.8Q528 554 525.6 547.6Z" fill="#a78a86"/>
<ellipse cx="407.5" cy="548" rx="11.9" ry="2.8" fill="#7a4472" opacity="0.26"/>
<path d="M393.5 548Q392.1 539.6 398.4 534.7Q404 530.5 410.3 535.4Q415.9 541 414.5 548Q404 550.1 393.5 548Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M394.9 546.6Q393.5 539.6 399.1 535.4Q402.6 533.3 405.4 533.3Q399.8 538.2 399.8 546.6Z" fill="#ffecd0"/>
<path d="M408.9 535.4Q415.2 541 413.8 547.3Q408.2 548.7 406.8 545.2Q411 541 408.9 535.4Z" fill="#a78a86"/>
<path d="M284.8 431.4Q285.8 426.4 283.8 423.4M288.8 431.4Q288.8 424.4 289.8 421.4M292.8 431.4Q291.8 426.4 294.8 423.4" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="315.5" cy="449" rx="2.4" ry="2.1" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M374.1 81.4Q375.1 76.4 373.1 73.4M378.1 81.4Q378.1 74.4 379.1 71.4M382.1 81.4Q381.1 76.4 384.1 73.4" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M492.8 276.4Q493.8 271.4 491.8 268.4M496.8 276.4Q496.8 269.4 497.8 266.4M500.8 276.4Q499.8 271.4 502.8 268.4" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="328.5" cy="445.4" rx="2.3" ry="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M714.2 558.9Q715.2 553.9 713.2 550.9M718.2 558.9Q718.2 551.9 719.2 548.9M722.2 558.9Q721.2 553.9 724.2 550.9" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="77.7" cy="237.1" rx="2.5" ry="2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<ellipse cx="400" cy="314.6" rx="3" ry="1.8" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<ellipse cx="449.7" cy="75.2" rx="2.9" ry="1.8" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<ellipse cx="399" cy="386.2" rx="3.3" ry="2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M422.6 378.5Q423.6 373.5 421.6 370.5M426.6 378.5Q426.6 371.5 427.6 368.5M430.6 378.5Q429.6 373.5 432.6 370.5" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836.6 490.8Q837.6 485.8 835.6 482.8M840.6 490.8Q840.6 483.8 841.6 480.8M844.6 490.8Q843.6 485.8 846.6 482.8" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M58.7 218Q59.7 213 57.7 210M62.7 218Q62.7 211 63.7 208M66.7 218Q65.7 213 68.7 210" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M695.6 552.4Q696.6 547.4 694.6 544.4M699.6 552.4Q699.6 545.4 700.6 542.4M703.6 552.4Q702.6 547.4 705.6 544.4" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M363.2 510.4Q364.2 505.4 362.2 502.4M367.2 510.4Q367.2 503.4 368.2 500.4M371.2 510.4Q370.2 505.4 373.2 502.4" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M489 57.8Q490 52.8 488 49.8M493 57.8Q493 50.8 494 47.8M497 57.8Q496 52.8 499 49.8" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="249.5" cy="490.1" rx="2.5" ry="1.6" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M603.6 112.6Q604.6 107.6 602.6 104.6M607.6 112.6Q607.6 105.6 608.6 102.6M611.6 112.6Q610.6 107.6 613.6 104.6" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="821" cy="195.6" rx="3.1" ry="1.7" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M181.2 578.5Q182.2 573.5 180.2 570.5M185.2 578.5Q185.2 571.5 186.2 568.5M189.2 578.5Q188.2 573.5 191.2 570.5" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="596.1" cy="166.7" rx="3" ry="1.7" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M336.1 446.9Q337.1 441.9 335.1 438.9M340.1 446.9Q340.1 439.9 341.1 436.9M344.1 446.9Q343.1 441.9 346.1 438.9" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="266.6" cy="516.6" rx="2.4" ry="1.6" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M150.3 487.6Q151.3 482.6 149.3 479.6M154.3 487.6Q154.3 480.6 155.3 477.6M158.3 487.6Q157.3 482.6 160.3 479.6" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M411.6 212.8Q412.6 207.8 410.6 204.8M415.6 212.8Q415.6 205.8 416.6 202.8M419.6 212.8Q418.6 207.8 421.6 204.8" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="516.7" cy="134.4" rx="2.4" ry="1.4" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<ellipse cx="821.6" cy="477.3" rx="2.3" ry="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<ellipse cx="694.8" cy="89" rx="2.5" ry="2.1" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M715.7 526.5Q716.7 521.5 714.7 518.5M719.7 526.5Q719.7 519.5 720.7 516.5M723.7 526.5Q722.7 521.5 725.7 518.5" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M524.8 203.9Q525.8 198.9 523.8 195.9M528.8 203.9Q528.8 196.9 529.8 193.9M532.8 203.9Q531.8 198.9 534.8 195.9" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M377.5 127.7Q378.5 122.7 376.5 119.7M381.5 127.7Q381.5 120.7 382.5 117.7M385.5 127.7Q384.5 122.7 387.5 119.7" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M697.2 562Q698.2 557 696.2 554M701.2 562Q701.2 555 702.2 552M705.2 562Q704.2 557 707.2 554" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M406.5 320.2Q407.5 315.2 405.5 312.2M410.5 320.2Q410.5 313.2 411.5 310.2M414.5 320.2Q413.5 315.2 416.5 312.2" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M142.1 335Q143.1 330 141.1 327M146.1 335Q146.1 328 147.1 325M150.1 335Q149.1 330 152.1 327" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M401.1 600.1Q402.1 595.1 400.1 592.1M405.1 600.1Q405.1 593.1 406.1 590.1M409.1 600.1Q408.1 595.1 411.1 592.1" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M143.7 582.1Q144.7 577.1 142.7 574.1M147.7 582.1Q147.7 575.1 148.7 572.1M151.7 582.1Q150.7 577.1 153.7 574.1" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="239.5" cy="458.4" rx="2.6" ry="1.8" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M95.3 212.8Q96.3 207.8 94.3 204.8M99.3 212.8Q99.3 205.8 100.3 202.8M103.3 212.8Q102.3 207.8 105.3 204.8" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M602.5 188.6Q603.5 183.6 601.5 180.6M606.5 188.6Q606.5 181.6 607.5 178.6M610.5 188.6Q609.5 183.6 612.5 180.6" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="83.6" cy="203.8" rx="2.2" ry="2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M174.7 121.7Q175.7 116.7 173.7 113.7M178.7 121.7Q178.7 114.7 179.7 111.7M182.7 121.7Q181.7 116.7 184.7 113.7" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352.7 592.9Q353.7 587.9 351.7 584.9M356.7 592.9Q356.7 585.9 357.7 582.9M360.7 592.9Q359.7 587.9 362.7 584.9" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M400 259.9Q401 254.9 399 251.9M404 259.9Q404 252.9 405 249.9M408 259.9Q407 254.9 410 251.9" fill="none" stroke="#a8742c" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="314.3" cy="465.1" rx="3" ry="1.6" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M240 300L304 300L384 236L334 192L304 194Z" fill="#7a4472" opacity="0.22"/>
<path d="M262 300Q262 270 270 262Q278 270 278 300Z" fill="#ffd593" opacity="0.6"/>
<path d="M236 301L240 268L238 244L244 226L250 214L256 208L262 214L264 240L263 270L266 301Z" fill="#d98a58" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M274 301L275 270L276 244L280 224L288 210L296 214L302 232L300 262L304 301Z" fill="#d98a58" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M246 224Q250 196 266 190L274 188Q292 190 298 214L290 224Q286 204 272 202Q258 202 256 226Z" fill="#d98a58" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M239 284H265L266 292H238Z" fill="#b96e4e"/>
<path d="M241 256L263 254L263 262L240 264Z" fill="#b96e4e"/>
<path d="M275 282H303L304 292H274Z" fill="#b96e4e"/>
<path d="M276 250L301 246L300 256L276 260Z" fill="#b96e4e"/>
<path d="M252 200Q262 194 272 194L274 198Q262 200 254 206Z" fill="#b96e4e"/>
<path d="M238 299L241 268L239 246L245 228L251 216L256 212Q250 230 249 250Q249 280 250 299Z" fill="#f2b887"/>
<path d="M276 298L277 270L278 246L282 226L289 214Q286 232 286 252Q286 278 288 298Z" fill="#f2b887"/>
<path d="M292 299L301 262L302 232L296 214Q300 238 296 264L294 299Z" fill="#9c5a62" opacity="0.8"/>
<path d="M247 224Q251 199 266 193Q258 204 257 224Z" fill="#f2b887"/>
<path d="M241 240Q249.5 243 258 239" fill="none" stroke="#9c5a62" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M243 272Q252.5 275 262 271" fill="none" stroke="#9c5a62" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M278 238Q288 241 298 237" fill="none" stroke="#9c5a62" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M277 268Q288.5 271 300 267" fill="none" stroke="#9c5a62" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M258 204l4 8l-3 6M284 200l3 8" fill="none" stroke="#7a5f66" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M222 301l8-8l11 3l-1 9l-15 1Z" fill="#d98a58" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M304 301l8-8l9 5l-3 7l-11 0Z" fill="#d98a58" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M230 304Q252 298 270 303Q300 298 316 305L224 307Z" fill="#e8954d"/>
<path d="M256 408L326 408L400 350L350 318L320 330Z" fill="#7a4472" opacity="0.2"/>
<ellipse cx="288" cy="408" rx="40" ry="7" fill="#7a4472" opacity="0.22"/>
<path d="M256 380Q252 352 276 340Q300 332 314 350L324 340Q330 334 326 346L320 360Q330 378 316 396Q290 414 264 402Q254 394 256 380Z" fill="#d98a58" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M258 378Q256 356 274 346Q262 358 264 380Q266 396 274 404Q260 398 258 378Z" fill="#f2b887"/>
<path d="M300 402Q318 394 322 372Q324 392 310 404Z" fill="#9c5a62" opacity="0.8"/>
<path d="M290 340Q316 348 318 372" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round"/>
<path d="M266 372Q288 380 316 366" fill="none" stroke="#9c5a62" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M268 388Q290 396 314 384" fill="none" stroke="#9c5a62" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M276 354Q296 356 314 356" fill="none" stroke="#9c5a62" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M314 350Q326 344 332 336L336 342Q330 352 320 360Z" fill="#d98a58" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="322" cy="345" rx="7" ry="10" fill="#4a2a2c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M258 366Q244 366 244 380Q244 392 258 392" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M258 366Q244 366 244 380Q244 392 258 392" fill="none" stroke="#d98a58" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="300" cy="412" r="3.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="312" cy="416" r="3.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="286" cy="418" r="3.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="326" cy="410" r="3.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M290 361.5V370.5M290 365.1L293.6 362.4" fill="none" stroke="#ffd593" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M414 168L490 168L556 130L506 100Z" fill="#7a4472" opacity="0.2"/>
<path d="M415 134Q418 112 446 90Q474 112 477 134Q446 140 415 134Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M446 92Q430.5 112 415 135Q420.16666666666663 140 425.3333333333333 135Q435.66666666666663 112 446 92Z" fill="#3f78a8"/>
<path d="M446 92Q440.83333333333337 112 435.6666666666667 135Q440.83333333333337 140 446 135Q446 112 446 92Z" fill="#3f78a8"/>
<path d="M446 92Q451.16666666666663 112 456.3333333333333 135Q461.5 140 466.6666666666667 135Q456.33333333333337 112 446 92Z" fill="#3f78a8"/>
<path d="M415 134Q418 112 446 90Q474 112 477 134Q446 140 415 134Z" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M438 136Q437 122 446 118Q455 122 454 136Z" fill="#4a2a2c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M460 152Q463 138 478 124Q493 138 496 152Q478 158 460 152Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M478 126Q469 138 460 153Q463 158 466 153Q472 138 478 126Z" fill="#f2c14e"/>
<path d="M478 126Q475 138 472 153Q475 158 478 153Q478 138 478 126Z" fill="#f2c14e"/>
<path d="M478 126Q481 138 484 153Q487 158 490 153Q484 138 478 126Z" fill="#f2c14e"/>
<path d="M460 152Q463 138 478 124Q493 138 496 152Q478 158 460 152Z" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M470 154Q469 140 478 136Q487 140 486 154Z" fill="#4a2a2c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="426" cy="164" rx="15" ry="4" fill="#7a4472" opacity="0.25"/>
<path d="M411 162Q410 150 420 149Q430 148 426 162Q419 165 411 162Z" fill="#e3b87c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M422 162Q421 152 430 151Q440 152 438 161Q430 165 422 162Z" fill="#d9755a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M416 150Q418 156 417 162M432 152Q431 157 432 162" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="443" cy="166" rx="9" ry="2.7" fill="#7a4472" opacity="0.26"/>
<path d="M436.4 140.8Q427.4 149.8 430.1 159.7Q432.8 166 440 166Q447.2 166 449.9 159.7Q452.6 149.8 443.6 140.8Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M436.4 140.8Q427.4 149.8 430.1 157.9Q432.8 148 438.2 141.7Z" fill="#ecae78"/>
<path d="M434.6 139H445.4L443.6 141.7H436.4Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M430.1 152.5Q423.8 148 431.9 143.5M449.9 152.5Q456.2 148 448.1 143.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M431 153.4Q440 156.1 449 153.4" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="459" cy="168" rx="7.5" ry="2.3" fill="#7a4472" opacity="0.26"/>
<path d="M453 147Q445.5 154.5 447.75 162.75Q450 168 456 168Q462 168 464.25 162.75Q466.5 154.5 459 147Z" fill="#d98a56" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M453 147Q445.5 154.5 447.75 161.25Q450 153 454.5 147.75Z" fill="#ecae78"/>
<path d="M451.5 145.5H460.5L459 147.75H453Z" fill="#b86a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M447.75 156.75Q442.5 153 449.25 149.25M464.25 156.75Q469.5 153 462.75 149.25" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M448.5 157.5Q456 159.75 463.5 157.5" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M418 100L418 120" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54 410L128 410L190 370L140 340Z" fill="#7a4472" opacity="0.18"/>
<path d="M52 470H128V490H52Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M54 472H126V478H54Z" fill="#ffecd0"/>
<path d="M128 470L137 462V482L128 490Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M52 470L61 462H137L128 470Z" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M58 484H122" fill="none" stroke="#7a5f66" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M58 450H126V470H58Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M60 452H124V458H60Z" fill="#ffecd0"/>
<path d="M126 450L135 442V462L126 470Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M58 450L67 442H135L126 450Z" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M64 464H120" fill="none" stroke="#7a5f66" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M64 430H124V450H64Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M66 432H122V438H66Z" fill="#ffecd0"/>
<path d="M124 430L133 422V442L124 450Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M64 430L73 422H133L124 430Z" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M70 444H118" fill="none" stroke="#7a5f66" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M70 473.5V482.5M70 477.1L73.6 474.4" fill="none" stroke="#e0662a" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M93.3 476.4L96 483.6L98.7 476.4M93.3 480H98.7" fill="none" stroke="#e0662a" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M606 372L635 372L777.3 266.2L754.3 258.2Z" fill="#7a4472" opacity="0.22"/>
<path d="M578 372L601 372L680.9 312.6L663.9 304.6Z" fill="#7a4472" opacity="0.22"/>
<path d="M641 372L672 372L826.8 256.9L801.8 248.9Z" fill="#7a4472" opacity="0.22"/>
<path d="M678 372L704 372L838.8 271.8L818.8 263.8Z" fill="#7a4472" opacity="0.22"/>
<path d="M572 430L706 432L800 360L700 350Z" fill="#7a4472" opacity="0.2"/>
<path d="M700 440L712 530L790 470L760 420Z" fill="#7a4472" opacity="0.18"/>
<path d="M608 428L696 428Q700 480 708 524Q690 544 662 538L648 504Q626 474 610 440Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M610 430L622 430Q630 470 650 504L660 536Q650 534 646 506Q628 476 612 442Z" fill="#ffecd0"/>
<path d="M690 430Q694 480 702 524Q696 534 686 538Q688 490 682 436Z" fill="#c7ad88"/>
<path d="M610 446Q650 456 696 442" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M610 446Q650 456 696 442" fill="none" stroke="#f2c14e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M622 478Q660 490 700 474" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M622 478Q660 490 700 474" fill="none" stroke="#f2c14e" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M640 457.5V466.5M640 461.1L643.6 458.4" fill="none" stroke="#e0662a" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M659.3 462.4L662 469.6L664.7 462.4M659.3 466H664.7" fill="none" stroke="#e0662a" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M681.3 456.4H686.7V463.6H681.3M681.3 460H684" fill="none" stroke="#e0662a" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M640 512l-3 8l5 5l-3 8" fill="none" stroke="#7a5f66" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M626 540Q650 524 676 538Q700 530 722 546L724 556L620 556Z" fill="#e8954d"/>
<path d="M626 540Q650 524 676 538Q700 530 722 546" fill="none" stroke="#c9733a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M569 370C573.8 362 588.2 363.7 600 362C611.8 360.3 626 360 640 360C654 360 673.8 360 684 362C694.2 364 697.3 366 701 372C704.7 378 707.2 388.7 706 398C704.8 407.3 705 422 694 428C683 434 657.3 433.7 640 434C622.7 434.3 601.5 434 590 430C578.5 426 574.5 420 571 410C567.5 400 564.2 378 569 370Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M600 388Q598 323 600 272Q599 258 614.5 257Q630 258 631 272Q633 323 631 388Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M602 386Q600 323 602 273Q603 263 609 261Q609 323 610 386Z" fill="#ffecd0"/>
<path d="M622 386Q621 323 622 266Q630 266 631 273Q633 323 630 386Z" fill="#c7ad88"/>
<path d="M604 298Q615 301 628 297" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M604 302Q615 305 628 301" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M604 328Q615 332 628 327" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M604 333Q615 336 628 332" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M604 360Q615 364 628 359" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M618 266l-3 6l4 5l-3 6" fill="none" stroke="#7a5f66" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M606 278Q615 264 626 278" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M635 388Q633 318 636 262Q635 248 651.5 247Q668 248 669 262Q670 318 668 388Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M637 386Q635 318 638 263Q639 253 645 251Q644 318 645 386Z" fill="#ffecd0"/>
<path d="M659 386Q659 318 660 256Q668 256 669 263Q670 318 667 386Z" fill="#c7ad88"/>
<path d="M639 288Q651.5 291 665 287" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M639 292Q651.5 295 665 291" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M639 318Q651.5 322 665 317" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M639 323Q651.5 326 665 322" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M639 350Q651.5 354 665 349" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M654.5 256l-3 6l4 5l-3 6" fill="none" stroke="#7a5f66" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M641 268Q651.5 254 663 268" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M672 388Q670 326 675 278Q674 264 688 263Q702 264 703 278Q702 326 700 388Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M674 386Q672 326 677 279Q678 269 684 267Q681 326 682 386Z" fill="#ffecd0"/>
<path d="M691 386Q693 326 694 272Q702 272 703 279Q702 326 699 386Z" fill="#c7ad88"/>
<path d="M676 304Q687 307 697 303" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M676 308Q687 311 697 307" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M676 334Q687 338 697 333" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M676 339Q687 342 697 338" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M676 366Q687 370 697 365" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M678 284Q687 270 695 284" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M572 388Q570 348 571 322Q570 308 582.5 307Q595 308 596 322Q599 348 597 388Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M574 386Q572 348 573 323Q574 313 580 311Q581 348 582 386Z" fill="#ffecd0"/>
<path d="M588 386Q586 348 587 316Q595 316 596 323Q599 348 596 386Z" fill="#c7ad88"/>
<path d="M576 348Q583.5 351 594 347" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M576 352Q583.5 355 594 351" fill="none" stroke="#7a5f66" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M575 380C578.8 373.7 589.2 373.5 600 372C610.8 370.5 626 370.8 640 371C654 371.2 674.3 371.2 684 373C693.7 374.8 695 377.5 698 382C701 386.5 703.3 393 702 400C700.7 407 700.3 419.3 690 424C679.7 428.7 656.3 427.8 640 428C623.7 428.2 602.5 428 592 425C581.5 422 579.8 417.5 577 410C574.2 402.5 571.2 386.3 575 380Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M575 388C578 384 589.8 380.7 596 380C602.2 379.3 610.3 381 612 384C613.7 387 610 393.7 606 398C602 402.3 592.7 409 588 410C583.3 411 580.2 407.7 578 404C575.8 400.3 572 392 575 388Z" fill="#ffecd0"/>
<path d="M662 398C666.7 392.3 683.7 390.7 690 392C696.3 393.3 700.3 400.7 700 406C699.7 411.3 694.3 420.7 688 424C681.7 427.3 666.3 430.3 662 426C657.7 421.7 657.3 403.7 662 398Z" fill="#c7ad88"/>
<path d="M594 398.5V409.5M594 402.9L598.4 399.6" fill="none" stroke="#e0662a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M608.7 403.6L612 412.4L615.3 403.6M608.7 408H615.3" fill="none" stroke="#e0662a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M626.7 399.6H633.3V408.4H626.7M626.7 404H630" fill="none" stroke="#e0662a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M643.6 413.4L648 403.5L652.4 413.4M648 407.9V413.4" fill="none" stroke="#e0662a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M662.7 401.7L669.3 408.3M669.3 401.7L662.7 408.3M666 399.5V410.5" fill="none" stroke="#e0662a" stroke-width="1.87" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M692 386Q708 372 720 356Q728 346 733 345Q739 349 736 359Q731 373 716 392Q708 404 702 420Q695 408 692 400Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M694 388Q708 374 719 360Q726 351 732 349Q725 360 714 375Q705 385 697 394Z" fill="#ffecd0"/>
<path d="M708 384Q716 380 724 384" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M556 436Q572 420 596 426Q618 415 644 424Q668 414 690 423Q712 418 728 436L730 446L552 446Z" fill="#e8954d"/>
<path d="M556 436Q572 420 596 426Q618 415 644 424Q668 414 690 423Q712 418 728 436" fill="none" stroke="#c9733a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M727 428l9-8l9 4l-2 9l-12 2Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M556 424l8-7l8 3l-1 8l-10 1Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="651" cy="286" r="1.6" fill="#e08a3c" opacity="0.9"/>
<circle cx="614" cy="312" r="1.6" fill="#e08a3c" opacity="0.9"/>
<circle cx="682" cy="300" r="1.6" fill="#e08a3c" opacity="0.9"/>
<circle cx="652" cy="346" r="1.6" fill="#e08a3c" opacity="0.9"/>
<circle cx="584" cy="352" r="1.6" fill="#e08a3c" opacity="0.9"/>
<path d="M776 172L848 172L900 120L860 84Z" fill="#7a4472" opacity="0.2"/>
<ellipse cx="812" cy="170" rx="42" ry="7" fill="#7a4472" opacity="0.22"/>
<path d="M790 118.8Q780 106 772 121.8" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 118.8Q780 106 772 121.8" fill="none" stroke="#f3dcc0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 128.4Q780 122 772 139.4" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 128.4Q780 122 772 139.4" fill="none" stroke="#f3dcc0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 138Q780 138 772 157" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 138Q780 138 772 157" fill="none" stroke="#f3dcc0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 146.4Q780 152 772 172.4" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 146.4Q780 152 772 172.4" fill="none" stroke="#f3dcc0" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M808 104Q830 92 846 98Q852 106 840 112Q830 110 826 116" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M808 160Q830 172 846 166Q852 158 840 154Q830 156 826 150" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M782 132C782 123.7 785 113.7 790 108C795 102.3 804.3 98 812 98C819.7 98 831 102 836 108C841 114 842.3 125.7 842 134C841.7 142.3 839 152.7 834 158C829 163.3 819.3 166 812 166C804.7 166 795 163.7 790 158C785 152.3 782 140.3 782 132Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M786 132C786.3 124.7 788.7 116.7 792 112C795.3 107.3 804.7 102.3 806 104C807.3 105.7 800.7 114.3 800 122C799.3 129.7 803.7 144.3 802 150C800.3 155.7 792.7 159 790 156C787.3 153 785.7 139.3 786 132Z" fill="#fff6e0"/>
<circle cx="800" cy="120" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="816" cy="116" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="830" cy="126" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="828" cy="144" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="812" cy="150" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="798" cy="142" r="2.2" fill="#c9733a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M796 112Q812 132 800 156M826 110Q812 132 832 154" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M774 590L846 590L900 540L860 510Z" fill="#7a4472" opacity="0.2"/>
<ellipse cx="812" cy="592" rx="44" ry="7" fill="#7a4472" opacity="0.22"/>
<path d="M772 556Q770 548 780 546L834 546Q842 548 842 560L842 582Q840 590 832 590L780 590Q770 588 772 578Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M774 556Q774 550 782 549L832 549L832 556L776 558Z" fill="#ffecd0"/>
<path d="M776 580L836 580L834 588L778 588Z" fill="#c7ad88"/>
<path d="M778 558H836" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M778 568H836" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M778 578H836" fill="none" stroke="#7a5f66" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<ellipse cx="842" cy="568" rx="9" ry="22" fill="#ffecd0"/>
<ellipse cx="842" cy="568" rx="4" ry="12" fill="#c7ad88"/>
<path d="M772 552l6 8l-5 6l5 8l-4 10" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M776 566a6 6 0 1 1 0 .1M790 560a8 8 0 1 0 -.1 0" fill="none" stroke="#7a5f66" stroke-width="0" stroke-linejoin="round"/>
<path d="M800 563V573M800 567L804 564" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M813 566L816 574L819 566M813 570H819" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M846 546Q858 540 862 550Q860 560 850 558" fill="#ffecd0" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M770 596l8-7l9 3l-1 8l-12 1Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M816 452L846 450L940 372L950 340L850 332Z" fill="#7a4472" opacity="0.2"/>
<ellipse cx="834" cy="452" rx="26" ry="7" fill="#7a4472" opacity="0.22"/>
<path d="M813 452L826 356L836 330L848 354L850 449Q832 456 813 452Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M815 450L827 358L836 333L835 452Q825 454 815 450Z" fill="#ffecd0"/>
<path d="M836 333L848 354L850 449Q843 452 836 452Z" fill="#c7ad88"/>
<path d="M826 356L848 354" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836 333L832 343L840 343Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M828 373V383M828 377L832 374" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M824 394L827 402L830 394M824 398H830" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M823 414H829V422H823M823 418H826" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M821 440L825 431L829 440M825 435V440" fill="none" stroke="#7a5f66" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M842 380l-3 8l4 6M841 410l3 7l-2 7" fill="none" stroke="#7a5f66" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M850 452l10 -8l11 4l-2 8l-14 2Z" fill="#e3c9a4" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M800 458Q820 448 840 456Q856 452 872 460L798 462Z" fill="#e8954d"/>
<ellipse cx="236" cy="483" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M222 483Q221 476 227 476H233Q239 476 238 483Q230 486 222 483Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M227.8 477V436Q227.8 434 230 434Q232.2 434 232.2 436V477Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M230 436Q234 428 242 429" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M230 436Q234 428 242 429" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M222 452L230 458L238 452" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M222 452L230 458L238 452" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="316" cy="243" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M302 243Q301 236 307 236H313Q319 236 318 243Q310 246 302 243Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M307.8 237V196Q307.8 194 310 194Q312.2 194 312.2 196V237Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M310 196Q314 188 322 189" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M310 196Q314 188 322 189" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302 212L310 218L318 212" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302 212L310 218L318 212" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="396" cy="363" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M382 363Q381 356 387 356H393Q399 356 398 363Q390 366 382 363Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M387.8 357V316Q387.8 314 390 314Q392.2 314 392.2 316V357Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M390 316Q394 308 402 309" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M390 316Q394 308 402 309" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382 332L390 338L398 332" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382 332L390 338L398 332" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="516" cy="403" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M502 403Q501 396 507 396H513Q519 396 518 403Q510 406 502 403Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M507.8 397V356Q507.8 354 510 354Q512.2 354 512.2 356V397Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M510 356Q514 348 522 349" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M510 356Q514 348 522 349" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502 372L510 378L518 372" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502 372L510 378L518 372" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="596" cy="203" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M582 203Q581 196 587 196H593Q599 196 598 203Q590 206 582 203Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M587.8 197V156Q587.8 154 590 154Q592.2 154 592.2 156V197Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M590 156Q594 148 602 149" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M590 156Q594 148 602 149" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M582 172L590 178L598 172" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M582 172L590 178L598 172" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="796" cy="483" rx="13" ry="3.6" fill="#7a4472" opacity="0.3"/>
<path d="M782 483Q781 476 787 476H793Q799 476 798 483Q790 486 782 483Z" fill="#c7ad88" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M787.8 477V436Q787.8 434 790 434Q792.2 434 792.2 436V477Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M790 436Q794 428 802 429" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 436Q794 428 802 429" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M782 452L790 458L798 452" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M782 452L790 458L798 452" fill="none" stroke="#7a4520" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`;

// 6 Lichtkreise der Laternen (eigene Ebene über dem Boden, unter den Figuren)
export const CARAVAN_LIGHT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<circle cx="230" cy="470" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="230" cy="470" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="230" cy="470" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="230" cy="470" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
<circle cx="310" cy="230" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="310" cy="230" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="310" cy="230" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="310" cy="230" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
<circle cx="390" cy="350" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="390" cy="350" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="390" cy="350" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="390" cy="350" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
<circle cx="510" cy="390" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="510" cy="390" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="510" cy="390" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="510" cy="390" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
<circle cx="590" cy="190" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="590" cy="190" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="590" cy="190" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="590" cy="190" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
<circle cx="790" cy="470" r="80" fill="rgba(255,236,150,.20)"/>
<circle cx="790" cy="470" r="49.6" fill="rgba(255,240,170,.17)"/>
<circle cx="790" cy="470" r="82" fill="none" stroke="rgba(120,52,70,.35)" stroke-width="2" stroke-dasharray="7 6"/>
<circle cx="790" cy="470" r="80" fill="none" stroke="rgba(255,250,222,.95)" stroke-width="2.2" stroke-dasharray="7 6"/>
</svg>`;

export const CARAVAN_FIGURES = {
  'dunst-flimmern': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 -5 32 10" width="32" height="10">
<ellipse cx="0" cy="0" rx="14" ry="3" fill="#fff0c8" opacity="0.5"/>
<ellipse cx="0" cy="0" rx="8" ry="1.6" fill="#fff0c8" opacity="0.6"/>
</svg>`,
  'feuer-flamme': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -52 48 56" width="48" height="56">
<path d="M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z" fill="#ff7a1f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z" fill="#ffb02e"/>
<path d="M-3 0Q-4 -8 1 -12Q5 -6 3 0Z" fill="#fff0a0"/>
</svg>`,
  'kamel-ruht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -64 90 74" width="90" height="74">
<ellipse cx="0" cy="1" rx="30" ry="5" fill="#7a4472" opacity="0.28"/>
<path d="M-26 -6Q-28 -22 -14 -26Q-8 -38 -2 -26Q8 -34 16 -24Q26 -18 24 -7Q10 0 -6 -1Q-18 1 -26 -6Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-24 -8Q-25 -20 -14 -24Q-9 -33 -5 -26Q-12 -20 -14 -10Z" fill="#e3b87c"/>
<path d="M-10 -3Q2 -2 20 -6L22 -2Q6 3 -12 1Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-12 -25Q-2 -36 8 -24L5 -14Q-4 -19 -12 -14Z" fill="#c0503c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-11 -19Q-2 -25 6 -18" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><g data-part="schwanz"><path d="M-26 -10Q-33 -10 -33 -3Q-30 -6 -25 -5Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/></g><g data-part="kopf"><path d="M14 -22Q24 -26 26 -38Q27 -45 30 -50L37 -50Q37 -44 34 -38Q32 -26 24 -16Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M30 -52Q34 -55 41 -53Q44 -51 43 -48Q42 -45 37 -45Q31 -44 29 -49Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M31 -54L29 -58L33 -55Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="35" cy="-50.8" r="1.1" fill="#2b1a10"/>
<path d="M41 -49q1.5 .5 2 -.5" fill="none" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31 -50Q34 -53 39 -52" fill="none" stroke="#e3b87c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g>
</svg>`,
  'kamel-steht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-50 -90 110 100" width="110" height="100">
<ellipse cx="0" cy="1" rx="32" ry="5" fill="#7a4472" opacity="0.28"/>
<path d="M-21 -26L-16 -13L-19 0L-13 0L-10 -13L-10 -26Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M9 -26L12 -13L10 0L16 0L17 -13L17 -26Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-27 -31Q-29 -42 -17 -44Q-12 -56 -6 -44Q4 -44 12 -43Q24 -42 26 -32Q24 -23 12 -23L-14 -23Q-26 -23 -27 -31Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-25 -32Q-26 -41 -17 -43Q-12 -52 -9 -45Q-16 -42 -17 -33Z" fill="#e3b87c"/>
<path d="M-16 -44Q-6 -57 4 -44L2 -33Q-6 -38 -16 -33Z" fill="#c0503c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-15 -38Q-6 -44 3 -38" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-9 -33L-10 -26" fill="none" stroke="#f2c14e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><g data-part="schwanz"><path d="M-27 -34Q-35 -34 -35 -25Q-32 -30 -27 -29Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/></g><g data-part="kopf"><path d="M16 -40Q26 -46 29 -58Q31 -68 35 -73L42 -73Q42 -66 39 -58Q36 -44 26 -32Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M35 -75Q39 -78 46 -76Q49 -74 48 -71Q47 -68 42 -68Q36 -67 34 -72Z" fill="#c98f55" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M36 -77L34 -81L38 -78Z" fill="#9a6a3e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="40" cy="-73.8" r="1.1" fill="#2b1a10"/>
<path d="M46 -72q1.5 .5 2 -.5" fill="none" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M36 -73Q39 -76 44 -75" fill="none" stroke="#e3b87c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></g>
</svg>`,
  'laterne-lampe': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -4 28 32" width="28" height="32">
<path d="M0 0V4" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-6 4H6L9 8V19Q0 24 -9 19V8Z" fill="#ffe9a0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-6 5H0V21Q-6 20 -8 18V9Z" fill="#fff9d2"/>
<path d="M-7 3Q0 -3 7 3Z" fill="#7a4520" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-2 17Q-4 13 0 9Q4 13 2 17Q0 19 -2 17Z" fill="#ffb02e"/>
<path d="M-0.6 16Q-1.6 13.6 0 11.4Q1.6 13.6 0.6 16Z" fill="#fff0a0"/>
</svg>`,
  'palme-a': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -100 88 106" width="88" height="106">
<ellipse cx="2" cy="0" rx="13" ry="3.6" fill="#7a4472" opacity="0.28"/>
<path d="M-3.4 0Q-1 -27.36 2 -54.72L8 -54.72Q6.5 -27.36 3.8 0Z" fill="#a0703e" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-3 0Q-0.6000000000000001 -27.36 2.4 -54.72L4.4 -54.72Q2.1 -27.36 0 0Z" fill="#c08a52"/>
<path d="M-2.7 -7.8Q0.3 -6 3.7 -7.8" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.5 -15.6Q0.5 -13.8 3.9 -15.6" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.3 -23.5Q0.7 -21.7 4.1 -23.5" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.3 -31.3Q0.7 -29.5 4.1 -31.3" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.4 -39.1Q0.6 -37.3 4 -39.1" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.6 -46.9Q0.4 -45.1 3.8 -46.9" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M5 -54.72Q-12.7 -71.4 -29.3 -51.9Q-15.1 -53.8 5 -54.72Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q-13.9 -63.1 -29.3 -51.9" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q-7.5 -80.1 -23.6 -61.4Q-13.9 -63.6 5 -54.72Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q-10.7 -72.3 -23.6 -61.4" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q1.6 -88.4 -10.1 -72.9Q-8.3 -74.7 5 -54.72Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q-3.3 -82 -10.1 -72.9" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q10.3 -87.9 4.9 -77Q-0.5 -76.9 5 -54.72Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q4.9 -82.9 4.9 -77" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q18.4 -85.9 20.5 -73Q8.6 -77.6 5 -54.72Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q13.5 -82.2 20.5 -73" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q23.4 -76.2 32 -63Q16.4 -70.4 5 -54.72Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q19.9 -73.8 32 -63" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -54.72Q26.3 -62.8 42.5 -49.5Q24.9 -58.5 5 -54.72Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -54.72Q25.6 -61.1 42.5 -49.5" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M0 -52.72Q-3 -42.72 2 -42.72Q5 -46.72 4 -52.72Z" fill="#e08a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="9" cy="-48.7" r="2.6" fill="#c9692c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  'palme-b': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -100 88 106" width="88" height="106">
<ellipse cx="2" cy="0" rx="13" ry="3.6" fill="#7a4472" opacity="0.28"/>
<path d="M-3.4 0Q-3 -24.48 -8 -48.96L-2 -48.96Q-0.5 -24.48 3.8 0Z" fill="#a0703e" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-3 0Q-2.6 -24.48 -7.6 -48.96L-5.6 -48.96Q-2.9 -24.48 0 0Z" fill="#c08a52"/>
<path d="M-3.3 -7Q-0.3 -5.2 3.1 -7" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-3.5 -14Q-0.5 -12.2 2.9 -14" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-3.7 -21Q-0.7 -19.2 2.7 -21" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-3.7 -28Q-0.7 -26.2 2.7 -28" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-3.6 -35Q-0.6 -33.2 2.8 -35" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-3.4 -42Q-0.4 -40.2 3 -42" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-5 -48.96Q-23.6 -62.9 -39.8 -43.5Q-24.7 -45.1 -5 -48.96Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q-24.2 -54.5 -39.8 -43.5" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q-18.1 -73.7 -34.3 -54.9Q-24.2 -57.1 -5 -48.96Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q-21.1 -65.9 -34.3 -54.9" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q-8.2 -79.9 -19.7 -64.7Q-18 -65.9 -5 -48.96Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q-13.1 -73.4 -19.7 -64.7" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q1.6 -79.6 -2.8 -68.7Q-9.2 -69 -5 -48.96Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q-3.8 -74.8 -2.8 -68.7" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q7.7 -75.2 9.2 -63.3Q-2 -67.3 -5 -48.96Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q2.8 -71.7 9.2 -63.3" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q12.2 -67.4 20.5 -55Q5.8 -61.9 -5 -48.96Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q9 -65.2 20.5 -55" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-5 -48.96Q13.6 -57.2 27.2 -45.1Q11.8 -53 -5 -48.96Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-5 -48.96Q12.7 -55.6 27.2 -45.1" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-10 -46.96Q-13 -36.96 -8 -36.96Q-5 -40.96 -6 -46.96Z" fill="#e08a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-1" cy="-43" r="2.6" fill="#c9692c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  'palme-c': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-44 -100 88 106" width="88" height="106">
<ellipse cx="2" cy="0" rx="13" ry="3.6" fill="#7a4472" opacity="0.28"/>
<path d="M-3.4 0Q-1 -20.16 2 -40.32L8 -40.32Q6.5 -20.16 3.8 0Z" fill="#a0703e" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-3 0Q-0.6000000000000001 -20.16 2.4 -40.32L4.4 -40.32Q2.1 -20.16 0 0Z" fill="#c08a52"/>
<path d="M-2.7 -5.8Q0.3 -4 3.7 -5.8" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.5 -11.5Q0.5 -9.7 3.9 -11.5" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.3 -17.3Q0.7 -15.5 4.1 -17.3" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.3 -23Q0.7 -21.2 4.1 -23" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.4 -28.8Q0.6 -27 4 -28.8" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-2.6 -34.6Q0.4 -32.8 3.8 -34.6" fill="none" stroke="#7a4f2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M5 -40.32Q-10.2 -56.2 -24.7 -37.8Q-12.5 -38.5 5 -40.32Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q-11.3 -47.8 -24.7 -37.8" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q-5.6 -62.5 -19.7 -44.9Q-11.5 -45.8 5 -40.32Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q-8.6 -54.7 -19.7 -44.9" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q1.1 -67.6 -10.4 -52.4Q-8.1 -53 5 -40.32Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q-3.5 -60.8 -10.4 -52.4" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q11.1 -68.1 6.3 -57.7Q0.3 -57.4 5 -40.32Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q5.7 -63.3 6.3 -57.7" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q17.4 -62.7 19.2 -51.5Q8.2 -55.3 5 -40.32Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q12.8 -59.5 19.2 -51.5" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q21.8 -57.1 30.2 -45.1Q15.9 -51.8 5 -40.32Z" fill="#5d8a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q18.9 -54.9 30.2 -45.1" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M5 -40.32Q19.8 -47.5 30.6 -36.9Q18.3 -43.2 5 -40.32Z" fill="#3f6a30" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M5 -40.32Q19.1 -45.9 30.6 -36.9" fill="none" stroke="#8fb04a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M0 -38.32Q-3 -28.32 2 -28.32Q5 -32.32 4 -38.32Z" fill="#e08a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="9" cy="-34.3" r="2.6" fill="#c9692c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
</svg>`,
  'stern': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 12 12" width="12" height="12">
<path d="M0 -5Q0.6 -0.6 5 0Q0.6 0.6 0 5Q-0.6 0.6 -5 0Q-0.6 -0.6 0 -5Z" fill="#fff3b8"/>
</svg>`,
  'wasserglanz': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 -6 28 12" width="28" height="12">
<path d="M-8 0Q-3 -4 2 0Q7 4 12 0" fill="none" stroke="#fff0c8" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'wimpel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -30 32 34" width="32" height="34">
<path d="M0 0L0 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 0L0 -22" fill="none" stroke="#7a4520" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z" fill="#c0503c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s, gespiegelt (1 = an Fuß gespiegelt)], Rahmen-px, in Malreihenfolge (Feuer, Wasserglanz, Palmen, Kamele, Laternen, Wimpel, Sterne, Dunst)
export const CARAVAN_POSITIONS = [
  ['feuer-flamme', 22, 392, 'flackern', 0, 0],
  ['wasserglanz', 444, 522, 'glanz', 0, 0],
  ['wasserglanz', 478, 520, 'glanz', 0.7, 0],
  ['wasserglanz', 462, 534, 'glanz', 1.4, 0],
  ['wasserglanz', 490, 526, 'glanz', 2.1, 0],
  ['wasserglanz', 436, 530, 'glanz', 2.8, 0],
  ['palme-a', 424, 524, 'wedel', 0, 0],
  ['palme-b', 510, 516, 'wedel', 1.1, 0],
  ['palme-c', 496, 566, 'wedel', 2.3, 0],
  ['kamel-ruht', 46, 372, 'kamel', 0, 1],
  ['kamel-steht', -2, 352, 'kamel', 0, 1],
  ['laterne-lampe', 242, 434, 'laterne', 0, 0],
  ['laterne-lampe', 322, 194, 'laterne', 0.37, 0],
  ['laterne-lampe', 402, 314, 'laterne', 0.74, 0],
  ['laterne-lampe', 522, 354, 'laterne', 1.11, 0],
  ['laterne-lampe', 602, 154, 'laterne', 1.48, 0],
  ['laterne-lampe', 802, 434, 'laterne', 1.85, 0],
  ['wimpel', 90, 258, 'wimpel', 0, 0],
  ['stern', 905, 12, 'funkeln', 0, 0],
  ['stern', 948, 34, 'funkeln', 0.5, 0],
  ['stern', 990, 8, 'funkeln', 1, 0],
  ['stern', 1030, 44, 'funkeln', 1.5, 0],
  ['stern', 1070, 18, 'funkeln', 2, 0],
  ['stern', 1110, 52, 'funkeln', 2.5, 0],
  ['stern', 930, 66, 'funkeln', 3, 0],
  ['dunst-flimmern', 260, 300, 'dunst', 0, 0],
  ['dunst-flimmern', 640, 250, 'dunst', 1.3, 0],
  ['dunst-flimmern', 820, 420, 'dunst', 2.6, 0],
  ['dunst-flimmern', 180, 460, 'dunst', 3.9, 0],
];
