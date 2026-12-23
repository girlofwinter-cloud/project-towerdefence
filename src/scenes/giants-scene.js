// Straße der Riesen (Akt III, Karte 2, Fassung 1; Bauvorlage docs/design/export/strasse-der-riesen/v1/vorlagen/):
// gemalte Szene (SVG) und bewegte Figuren vom designer. Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-riesen-scene.mjs, nicht von Hand ändern.
export const GIANTS_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#d8b45a"/>
<path d="M74.7 120C75.4 155 94.9 203.6 66.8 226.1C38.7 248.6 -44.5 242.4 -94 255.1C-143.6 267.7 -189.7 305.9 -230.7 302C-271.8 298.1 -304.3 253.8 -340.3 231.5C-376.3 209.3 -427.3 195.5 -446.8 168.5C-466.3 141.5 -474.1 96.9 -457.3 69.5C-440.6 42.2 -384.3 24.2 -346.1 4.2C-307.9 -15.9 -276.2 -39.2 -228.2 -50.8C-180.2 -62.4 -106.5 -76.7 -58.1 -65.6C-9.7 -54.5 40 -15.1 62.1 15.8C84.3 46.8 73.9 85 74.7 120Z" fill="#a5a64c" opacity="0.55"/>
<path d="M38.5 560C34.3 586.7 20.9 608.8 0.9 635.7C-19.2 662.6 -38.7 711.1 -81.7 721.5C-124.7 731.8 -195 700.5 -257.1 697.7C-319.2 694.8 -404.2 718.3 -454.2 704.2C-504.2 690 -547.7 644.4 -557.1 612.8C-566.6 581.2 -533.7 543.9 -511.1 514.4C-488.5 484.9 -462.2 457.3 -421.5 436C-380.7 414.7 -321.9 391.1 -266.7 386.6C-211.6 382.1 -139.4 394.1 -90.7 409C-41.9 423.8 4.2 450.6 25.8 475.8C47.3 500.9 42.6 533.3 38.5 560Z" fill="#a5a64c" opacity="0.62"/>
<path d="M1336.8 560C1329.7 595.1 1358.4 624.5 1343.3 656.4C1328.1 688.3 1291.6 737.2 1245.9 751.3C1200.3 765.5 1123.9 749.5 1069.5 741.2C1015 732.9 953.3 724 919.3 701.5C885.3 679 878.5 638.2 865.5 606.1C852.6 574.1 830.3 538.8 841.7 509.4C853.2 479.9 896.2 450.7 934.3 429.6C972.4 408.6 1021.3 389.1 1070.4 383C1119.5 376.8 1176.3 382.1 1229 392.6C1281.6 403.1 1368.1 418 1386.1 445.9C1404.1 473.8 1344 524.9 1336.8 560Z" fill="#a5a64c" opacity="0.6"/>
<path d="M1371.7 80C1363.8 105.8 1327.5 122.4 1306.9 148.2C1286.3 174.1 1283.8 220.2 1248 235C1212.2 249.9 1140.5 243.6 1092.2 237.6C1044 231.5 989.9 218.4 958.4 198.9C926.8 179.3 919.3 147.7 903.1 120C887 92.3 854.1 60.4 861.6 32.7C869.1 5.1 910.1 -25.5 948.1 -46C986 -66.4 1042 -88.8 1089.3 -90C1136.5 -91.3 1187.4 -67.4 1231.6 -53.5C1275.8 -39.6 1331.1 -28.8 1354.5 -6.6C1377.8 15.7 1379.6 54.2 1371.7 80Z" fill="#a5a64c" opacity="0.5"/>
<path d="M306.4 80C311.1 98.5 300.5 123 283.5 140.8C266.5 158.7 237 176.6 204.6 187.2C172.2 197.8 124.3 208.2 89.1 204.5C53.9 200.7 21.1 179.7 -6.4 164.5C-33.9 149.3 -63.4 133 -75.8 113.3C-88.1 93.5 -90.4 66.7 -80.5 45.9C-70.6 25.2 -45.4 1.1 -16.4 -11.1C12.6 -23.3 56.9 -25 93.4 -27.2C129.8 -29.4 175.4 -33.8 202.3 -24.3C229.2 -14.8 237.6 12.4 255 29.8C272.3 47.2 301.6 61.5 306.4 80Z" fill="#c2bc5e" opacity="0.5"/>
<path d="M477.1 220C473.8 240.8 481.4 259.5 470.1 278.3C458.8 297 437.4 320.9 409.3 332.4C381.2 343.8 333.9 351.7 301.7 347.1C269.6 342.6 239 320.8 216.4 304.8C193.8 288.8 174.3 270.4 166.2 251.1C158.1 231.8 162.4 210.8 167.7 189.2C173 167.5 174.2 131.5 197.9 121.3C221.5 111.2 276.5 127.4 309.6 128.2C342.7 128.9 366.4 121.7 396.4 125.9C426.5 130.1 476.5 137.8 490 153.5C503.4 169.2 480.5 199.2 477.1 220Z" fill="#e8c96e" opacity="0.55"/>
<path d="M911.2 130C905 150.3 881.6 162.3 867.1 184C852.6 205.8 854.2 248.6 824.4 260.6C794.6 272.6 729.3 262.2 688.3 256.1C647.2 249.9 607.8 238.8 578 223.6C548.2 208.5 522.1 187 509.4 165.3C496.8 143.6 493.8 117 502 93.4C510.3 69.8 527.5 37.8 558.7 23.7C590 9.5 646.1 11.6 689.5 8.7C732.9 5.8 783.1 -2.8 819 6.1C854.8 15.1 889.2 41.6 904.6 62.2C919.9 82.9 917.5 109.7 911.2 130Z" fill="#e8c96e" opacity="0.6"/>
<path d="M885.3 470C887.7 494.6 861.1 529.3 830.9 546.6C800.6 563.8 744.6 563.6 703.7 573.6C662.7 583.5 621.4 609.2 585.3 606.5C549.2 603.7 521.7 572.8 486.9 556.8C452.1 540.8 385.8 530.1 376.5 510.4C367.2 490.7 416.6 462.4 431.1 438.7C445.7 415 438.9 388.2 463.9 368.2C489 348.2 542.7 317.3 581.5 318.5C620.2 319.7 657.4 361.9 696.5 375.3C735.6 388.7 784.6 383 816.1 398.8C847.5 414.6 882.8 445.4 885.3 470Z" fill="#c2bc5e" opacity="0.45"/>
<path d="M503.9 560C503.5 576.8 473.1 594.1 450.3 610C427.4 626 403 651.2 366.8 655.7C330.6 660.1 276.3 640.7 233 636.8C189.7 632.9 144.8 639.9 107.2 632.1C69.6 624.4 11.8 606 7.4 590.3C2.9 574.7 57.7 552.7 80.4 538.4C103 524.2 119.5 518.7 143.3 504.9C167.1 491.1 185.8 462.6 223.3 455.6C260.8 448.6 330.3 453.9 368.5 462.8C406.7 471.8 430.1 493.1 452.7 509.3C475.2 525.5 504.3 543.2 503.9 560Z" fill="#a5a64c" opacity="0.4"/>
<path d="M974.1 560C968.4 577.5 935.3 589.4 917.9 606.6C900.5 623.9 897.3 655.2 869.9 663.6C842.5 672 787.4 662.8 753.5 657C719.6 651.2 687.6 641.1 666.7 628.8C645.8 616.6 643.3 600.2 628.2 583.5C613.1 566.7 574.9 547.2 575.9 528.5C576.8 509.7 603.6 480 633.7 471.2C663.9 462.3 720.9 473.6 756.8 475.2C792.7 476.7 816.7 475.8 849.2 480.2C881.8 484.6 931.5 488.4 952.3 501.7C973.1 515 979.9 542.5 974.1 560Z" fill="#a5a64c" opacity="0.45"/>
<path d="M835.5 640C842.3 654.1 887.6 676.1 848.3 684.8C808.9 693.5 670.2 689.8 599.4 692.2C528.7 694.6 483.6 699.8 423.7 699.3C363.8 698.7 284.7 696 240 688.9C195.3 681.9 172.9 668.2 155.5 657C138.1 645.8 130 634.7 135.6 621.9C141.2 609.1 142.2 588.7 189 580.3C235.8 571.9 342.3 572.6 416.6 571.5C490.8 570.4 569.4 568.9 634.5 573.6C699.7 578.4 773.8 589 807.3 600.1C840.8 611.1 828.6 625.9 835.5 640Z" fill="#c2bc5e" opacity="0.5"/>
<path d="M822.1 20C840.7 30.4 898.1 46.1 872.4 56.2C846.7 66.3 743.3 78.6 667.9 80.7C592.5 82.7 493.2 72.3 419.9 68.7C346.7 65.1 281.7 64.6 228.3 59C174.9 53.5 135.1 44.9 99.5 35.2C63.9 25.6 -3 10.9 14.9 1.3C32.8 -8.3 139.3 -17.8 207.2 -22.5C275 -27.1 348.7 -24.7 422 -26.7C495.4 -28.7 590.9 -37.8 647.4 -34.4C703.9 -31 732 -15.3 761.1 -6.2C790.2 2.9 803.6 9.6 822.1 20Z" fill="#a5a64c" opacity="0.45"/>
<path d="M761.5 250C762.3 272.2 792.5 299.2 783.7 317.7C775 336.3 737.3 351.2 709.2 361.1C681.1 371 642 382.5 615.1 377C588.2 371.5 570.5 343.5 547.7 328.1C524.9 312.8 490.5 303.8 478.3 284.8C466.1 265.9 465.2 235.1 474.4 214.3C483.7 193.6 509.5 170.9 533.8 160.1C558.2 149.4 590.3 155.1 620.4 150C650.6 145 688.2 124.3 714.7 130C741.2 135.8 771.4 164.4 779.2 184.4C787 204.4 760.8 227.8 761.5 250Z" fill="#f7df94" opacity="0.45"/>
<path d="M318.2 180C317 192.2 279.6 204.3 264.9 215C250.2 225.6 245.1 237.2 230.1 243.9C215.2 250.6 191.8 257.5 175.1 255.2C158.4 253 146.7 238.9 129.9 230.5C113 222 80.7 216.7 74.1 204.8C67.5 192.8 82.8 172.9 90.1 158.7C97.4 144.5 104.3 131 118 119.6C131.7 108.2 151.8 93.5 172.2 90.1C192.7 86.7 224.2 90.5 240.8 99.1C257.5 107.7 259.2 128.1 272.1 141.6C285 155.1 319.4 167.8 318.2 180Z" fill="#f7df94" opacity="0.45"/>
<path d="M673.7 500C668.4 512.6 640.1 520 628 530.6C616 541.2 615.3 557.7 601.6 563.8C588 569.9 563.1 569.6 546.3 566.9C529.4 564.3 512 556.3 500.7 547.9C489.5 539.5 484.3 527.9 478.7 516.7C473.1 505.6 465.6 493.3 467.2 480.9C468.8 468.5 475.2 449.5 488.5 442.2C501.8 434.9 527.7 438.9 547.1 437.1C566.5 435.3 585.9 428.4 604.8 431.4C623.6 434.4 648.5 443.6 660 455C671.5 466.4 679.1 487.4 673.7 500Z" fill="#bd9443" opacity="0.28"/>
<path d="M501.2 470C501.6 483.6 484 499.3 468.9 511.1C453.8 523 432.9 538.7 410.5 541.3C388.2 544 359.7 529.5 334.8 526.8C310 524.1 279.6 531.2 261.6 525C243.5 518.7 232.2 501.9 226.7 489.5C221.2 477.1 222.7 463.1 228.6 450.8C234.6 438.5 244.9 422.2 262.5 415.6C280.1 409 309.8 414 334.3 411.3C358.9 408.6 387.9 396.3 409.9 399.4C431.9 402.5 451.2 417.9 466.5 429.7C481.7 441.5 500.8 456.4 501.2 470Z" fill="#bd9443" opacity="0.22"/>
<circle cx="1215" cy="-40" r="300" fill="#ffc456" opacity="0.12"/>
<circle cx="1215" cy="-40" r="215" fill="#ffc456" opacity="0.16"/>
<circle cx="1215" cy="-40" r="140" fill="#ffc456" opacity="0.22"/>
<circle cx="1215" cy="-40" r="72" fill="#ffe08a"/>
<circle cx="1215" cy="-40" r="50" fill="#fff0b8"/>
<path d="M-340 232Q-270 209 -200 214L-208 228Q-270 225 -348 246Z" fill="#6b4470" opacity="0.22"/>
<path d="M-340 232Q-270 209 -200 214" fill="none" stroke="#f7df94" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-340 230Q-270 207 -200 212" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-340 474Q-260 477 -180 460L-188 474Q-260 493 -348 488Z" fill="#6b4470" opacity="0.22"/>
<path d="M-340 474Q-260 477 -180 460" fill="none" stroke="#f7df94" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-340 472Q-260 475 -180 458" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1100 260Q1170 234 1240 232L1232 246Q1170 250 1092 274Z" fill="#6b4470" opacity="0.22"/>
<path d="M1100 260Q1170 234 1240 232" fill="none" stroke="#f7df94" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1100 258Q1170 232 1240 230" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1080 520Q1160 524 1240 500L1232 514Q1160 540 1072 534Z" fill="#6b4470" opacity="0.22"/>
<path d="M1080 520Q1160 524 1240 500" fill="none" stroke="#f7df94" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1080 518Q1160 522 1240 498" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-200 36Q-120 21 -40 22L-48 36Q-120 37 -208 50Z" fill="#6b4470" opacity="0.22"/>
<path d="M-200 36Q-120 21 -40 22" fill="none" stroke="#f7df94" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-200 34Q-120 19 -40 20" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312.8 250C312.8 255.4 311.7 262.1 307.8 266.2C303.8 270.3 295.4 272 289.1 274.5C282.8 277 276.3 281.4 270 281.3C263.7 281.1 257.6 276.3 251.6 273.7C245.5 271.1 237.9 269.5 233.8 265.5C229.7 261.6 226.7 255.1 226.9 250C227.1 244.9 231.5 239.8 234.9 235C238.4 230.2 241.7 223.4 247.5 221.1C253.4 218.9 262.6 221.5 270 221.6C277.4 221.7 285.6 219.9 291.8 221.9C298.1 224 304 229.3 307.5 233.9C311 238.6 312.7 244.6 312.8 250Z" fill="#bd9443" opacity="0.3"/>
<rect x="237.6" y="233.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="237.6" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="237.6" y="246.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="237.6" y="258.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="243.8" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="243.8" y="233.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="243.8" y="240" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="243.8" y="246.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="243.8" y="252.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="243.8" y="258.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="243.8" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="250" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="250" y="233.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="250" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="250" y="246.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="250" y="252.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="250" y="258.6" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="250" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="256.2" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="256.2" y="233.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="256.2" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="256.2" y="246.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="256.2" y="252.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="256.2" y="258.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="256.2" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="262.4" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="262.4" y="240" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="262.4" y="246.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="262.4" y="252.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="262.4" y="258.6" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="262.4" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="268.6" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="268.6" y="233.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="268.6" y="240" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="268.6" y="246.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="268.6" y="252.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="268.6" y="258.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="268.6" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="274.8" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="274.8" y="233.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="274.8" y="240" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="274.8" y="246.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="274.8" y="252.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="274.8" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="281" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="281" y="233.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="281" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="281" y="246.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="281" y="252.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="281" y="258.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="281" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="287.2" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="287.2" y="233.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="287.2" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="287.2" y="246.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="287.2" y="258.6" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="287.2" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="293.4" y="227.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="293.4" y="233.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="293.4" y="240" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="293.4" y="252.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="293.4" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="299.6" y="233.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="299.6" y="240" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="299.6" y="246.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="299.6" y="252.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="299.6" y="264.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<path d="M273.45 237.35L261.95 252.3L268.85 252.3L265.4 263.8L279.2 246.55L271.15 246.55Z" fill="#f2c14e" stroke="#7a6350" stroke-width="1.2" stroke-linejoin="round" opacity="0.6"/>
<path d="M732.1 470C733 475.3 734.3 482.5 730.9 487C727.6 491.5 718.7 494.3 711.8 497.2C705 500.1 697.5 504.2 690 504.6C682.5 504.9 673.1 502.2 666.6 499.2C660.1 496.1 655.1 491.2 650.7 486.3C646.4 481.4 640.3 475.3 640.6 470C640.9 464.7 648.4 459.3 652.8 454.5C657.2 449.8 660.8 443.7 667 441.4C673.2 439 682.3 440.5 690 440.5C697.7 440.5 707.1 438.9 713 441.3C719 443.8 722.5 450.4 725.7 455.2C728.8 460 731.2 464.7 732.1 470Z" fill="#bd9443" opacity="0.3"/>
<rect x="653.6" y="451.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="653.6" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="653.6" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="653.6" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="653.6" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="659.8" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="659.8" y="451.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="659.8" y="458" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="659.8" y="464.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="659.8" y="470.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="659.8" y="476.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="659.8" y="482.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="659.8" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="451.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="666" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="666" y="482.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="666" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="451.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="672.2" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="672.2" y="482.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="672.2" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="678.4" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="678.4" y="451.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="678.4" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="678.4" y="464.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="678.4" y="470.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="678.4" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="678.4" y="482.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="678.4" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="684.6" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="684.6" y="451.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="684.6" y="458" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="684.6" y="464.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="684.6" y="470.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="684.6" y="482.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="684.6" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="690.8" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="690.8" y="451.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="690.8" y="458" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="690.8" y="464.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="690.8" y="470.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="690.8" y="476.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="690.8" y="482.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="690.8" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="697" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="697" y="451.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="697" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="697" y="464.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="697" y="470.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="697" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="697" y="482.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="697" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="451.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="703.2" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="703.2" y="482.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="703.2" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="709.4" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="709.4" y="451.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="709.4" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="709.4" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="709.4" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="709.4" y="482.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="709.4" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="715.6" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="715.6" y="451.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="715.6" y="458" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="715.6" y="464.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="715.6" y="470.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="715.6" y="476.6" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="715.6" y="482.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="715.6" y="489" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="445.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="451.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="458" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="464.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="470.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="476.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="721.8" y="482.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<path d="M693.75 456.25L681.25 472.5L688.75 472.5L685 485L700 466.25L691.25 466.25Z" fill="#f2c14e" stroke="#7a6350" stroke-width="1.2" stroke-linejoin="round" opacity="0.6"/>
<path d="M525.7 396C524.8 402.2 518.9 408.5 513.8 413.5C508.7 418.6 502.5 423.2 495.2 426.4C487.9 429.5 479.3 431.3 470 432.5C460.7 433.6 446.9 436 439.2 433C431.5 430 427.5 420.7 423.7 414.6C419.8 408.4 415.8 402.1 416.1 396C416.4 389.9 421.2 383.8 425.4 378.1C429.7 372.5 434.2 365.6 441.7 361.9C449.1 358.3 460.6 356.1 470 356.2C479.4 356.3 489.5 359.3 497.8 362.6C506 365.9 514.9 370.6 519.6 376.1C524.2 381.7 526.7 389.8 525.7 396Z" fill="#bd9443" opacity="0.3"/>
<rect x="424.6" y="372.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="424.6" y="416.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="430.8" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="430.8" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="430.8" y="379" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="430.8" y="385.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="430.8" y="391.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="430.8" y="397.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="430.8" y="403.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="430.8" y="410" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="430.8" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="430.8" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="437" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="437" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="443.2" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="443.2" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="443.2" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="449.4" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="449.4" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="455.6" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="391.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="455.6" y="397.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="455.6" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="455.6" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="455.6" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="461.8" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="461.8" y="372.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="461.8" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="461.8" y="385.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="461.8" y="397.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="461.8" y="403.8" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="461.8" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="461.8" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="461.8" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="468" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="468" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="468" y="379" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="385.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="391.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="397.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="403.8" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="410" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="468" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="468" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="474.2" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="474.2" y="372.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="474.2" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="474.2" y="385.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="474.2" y="391.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="474.2" y="397.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="474.2" y="403.8" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="474.2" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="474.2" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="474.2" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="480.4" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="391.4" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="480.4" y="397.6" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="480.4" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="480.4" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="486.6" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="372.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="486.6" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="486.6" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="486.6" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="492.8" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="492.8" y="416.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="492.8" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="397.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="499" y="416.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="499" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="505.2" y="366.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="505.2" y="372.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="505.2" y="379" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="505.2" y="385.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="505.2" y="391.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="505.2" y="397.6" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="505.2" y="403.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="505.2" y="410" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="505.2" y="422.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="379" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="385.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="391.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="403.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="410" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="511.4" y="416.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<path d="M474.5 379.5L459.5 399L468.5 399L464 414L482 391.5L471.5 391.5Z" fill="#f2c14e" stroke="#7a6350" stroke-width="1.2" stroke-linejoin="round" opacity="0.6"/>
<path d="M360.5 566C360.6 569.9 359.1 574.5 356.5 577.7C353.9 581 349.1 583.6 344.7 585.5C340.3 587.4 335 588.9 330 589.1C325 589.2 319.5 588.1 314.6 586.5C309.7 584.8 303.7 582.4 300.6 579C297.6 575.6 295.7 570.1 296.2 566C296.8 561.9 301.1 557.9 304.1 554.6C307.2 551.2 310.4 548 314.7 545.7C319 543.4 325.1 540.5 330 540.7C334.9 540.9 340 544.6 344.3 547C348.6 549.3 353.1 551.4 355.8 554.6C358.5 557.7 360.4 562.1 360.5 566Z" fill="#bd9443" opacity="0.3"/>
<rect x="305.6" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="305.6" y="554.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="305.6" y="561" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="305.6" y="573.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="305.6" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="311.8" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="311.8" y="554.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="311.8" y="561" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="311.8" y="567.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="311.8" y="573.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="311.8" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="318" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="318" y="554.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="318" y="561" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="318" y="567.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="318" y="573.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="324.2" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="324.2" y="554.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="324.2" y="561" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="324.2" y="567.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="324.2" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="330.4" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="330.4" y="554.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="330.4" y="561" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="330.4" y="567.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="330.4" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="336.6" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="336.6" y="554.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="336.6" y="561" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="336.6" y="567.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="336.6" y="573.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="336.6" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="342.8" y="548.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="342.8" y="554.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="342.8" y="561" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="342.8" y="567.2" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="342.8" y="573.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="342.8" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="349" y="567.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="349" y="573.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="349" y="579.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<path d="M332.7 556.1L323.7 567.8L329.1 567.8L326.4 576.8L337.2 563.3L330.9 563.3Z" fill="#f2c14e" stroke="#7a6350" stroke-width="1.2" stroke-linejoin="round" opacity="0.6"/>
<path d="M-25.7 246.8Q-24.6 241.3 -27.9 238M-21.3 246.8Q-21.3 239.1 -20.3 235.8M-16.9 246.8Q-18 241.3 -13.6 238" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1193.2" cy="659.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1200.2" cy="656.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1195.2" cy="653.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1202.2" cy="659.4" r="1.9" fill="#f6f0d2"/>
<path d="M961.3 621.1Q962.4 615.6 959.1 612.3M965.7 621.1Q965.7 613.4 966.7 610.1M970.1 621.1Q969 615.6 973.4 612.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-229.4 104.6Q-228.3 99.1 -231.6 95.8M-225 104.6Q-225 96.9 -224 93.6M-220.6 104.6Q-221.7 99.1 -217.3 95.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1231.7" cy="419.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1238.7" cy="416.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1233.7" cy="413.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1240.7" cy="419.9" r="1.9" fill="#f6f0d2"/>
<path d="M780.8 542.1Q781.5 538.4 779.3 536.1M783.8 542.1Q783.8 536.9 784.8 534.6M786.8 542.1Q786 538.4 789 536.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1079.9 602.1q5 -2 9.6 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-116.7" cy="618.6" rx="3.9" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M804.5 229.1Q805.3 225.4 803 223.1M807.5 229.1Q807.5 223.9 808.5 221.6M810.5 229.1Q809.8 225.4 812.8 223.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="710.5" cy="22.4" rx="2.4" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M931.3 556Q932.4 550.5 929.1 547.2M935.7 556Q935.7 548.3 936.7 545M940.1 556Q939 550.5 943.4 547.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-273 628.9Q-271.9 623.4 -275.2 620.1M-268.6 628.9Q-268.6 621.2 -267.6 617.9M-264.2 628.9Q-265.3 623.4 -260.9 620.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-143.9 338.1Q-142.8 332.6 -146.1 329.3M-139.5 338.1Q-139.5 330.4 -138.5 327.1M-135.1 338.1Q-136.2 332.6 -131.8 329.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822 458.3q5 -2 11.3 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-197.6" cy="165.8" r="1.9" fill="#d9624c"/>
<circle cx="-190.6" cy="162.8" r="1.9" fill="#d9624c"/>
<circle cx="-195.6" cy="159.8" r="1.9" fill="#d9624c"/>
<circle cx="-188.6" cy="165.8" r="1.9" fill="#d9624c"/>
<ellipse cx="1162.2" cy="331.7" rx="3.9" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-200.9 268.1Q-199.8 262.6 -203.1 259.3M-196.5 268.1Q-196.5 260.4 -195.5 257.1M-192.1 268.1Q-193.2 262.6 -188.8 259.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44.8 352.8Q45.9 347.3 42.6 344M49.2 352.8Q49.2 345.1 50.2 341.8M53.6 352.8Q52.5 347.3 56.9 344" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M395 574.2Q395.7 570.5 393.5 568.2M398 574.2Q398 569 399 566.7M401 574.2Q400.2 570.5 403.2 568.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1140.5" cy="610.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1147.5" cy="607.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1142.5" cy="604.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1149.5" cy="610.3" r="1.9" fill="#f6f0d2"/>
<path d="M-159.4 248.9Q-158.3 243.4 -161.6 240.1M-155 248.9Q-155 241.2 -154 237.9M-150.6 248.9Q-151.7 243.4 -147.3 240.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1059.9" cy="562" rx="3.6" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M208.1 645.6Q209.2 640.1 205.9 636.8M212.5 645.6Q212.5 637.9 213.5 634.6M216.9 645.6Q215.8 640.1 220.2 636.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M814.1 640.5Q815.2 635 811.9 631.7M818.5 640.5Q818.5 632.8 819.5 629.5M822.9 640.5Q821.8 635 826.2 631.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M183.4 331.3Q184.1 327.6 181.9 325.3M186.4 331.3Q186.4 326.1 187.4 323.8M189.4 331.3Q188.6 327.6 191.6 325.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1038.1 -1.3q5 -2 13.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M74.7 0.2Q75.8 -5.3 72.5 -8.6M79.1 0.2Q79.1 -7.5 80.1 -10.8M83.5 0.2Q82.4 -5.3 86.8 -8.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.4 546.1Q862.5 540.6 859.2 537.3M865.8 546.1Q865.8 538.4 866.8 535.1M870.2 546.1Q869.1 540.6 873.5 537.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M828.1 444.5Q828.8 440.7 826.6 438.5M831.1 444.5Q831.1 439.2 832.1 437M834.1 444.5Q833.3 440.7 836.3 438.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-248.6 310.1Q-247.5 304.6 -250.8 301.3M-244.2 310.1Q-244.2 302.4 -243.2 299.1M-239.8 310.1Q-240.9 304.6 -236.5 301.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-82.1 -2q5 -2 13.8 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1145 -1.9Q1146.1 -7.4 1142.8 -10.7M1149.4 -1.9Q1149.4 -9.6 1150.4 -12.9M1153.8 -1.9Q1152.7 -7.4 1157.1 -10.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-130.4 570.9Q-129.3 565.4 -132.6 562.1M-126 570.9Q-126 563.2 -125 559.9M-121.6 570.9Q-122.7 565.4 -118.3 562.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-293.1 372.2Q-292 366.7 -295.3 363.4M-288.7 372.2Q-288.7 364.5 -287.7 361.2M-284.3 372.2Q-285.4 366.7 -281 363.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-182.6" cy="429.7" rx="3.7" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1143.7 601Q1144.8 595.5 1141.5 592.2M1148.1 601Q1148.1 593.3 1149.1 590M1152.5 601Q1151.4 595.5 1155.8 592.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1125.8 531.4Q1126.9 525.9 1123.6 522.6M1130.2 531.4Q1130.2 523.7 1131.2 520.4M1134.6 531.4Q1133.5 525.9 1137.9 522.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181.4 380.1Q182.1 376.4 179.9 374.1M184.4 380.1Q184.4 374.9 185.4 372.6M187.4 380.1Q186.6 376.4 189.6 374.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-102.3 6.1Q-101.2 0.6 -104.5 -2.7M-97.9 6.1Q-97.9 -1.6 -96.9 -4.9M-93.5 6.1Q-94.6 0.6 -90.2 -2.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M653.4 629.1q5 -2 13.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-253.7 195.3Q-252.6 189.8 -255.9 186.5M-249.3 195.3Q-249.3 187.6 -248.3 184.3M-244.9 195.3Q-246 189.8 -241.6 186.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M752.1 61q5 -2 13.2 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M822.9 390.3Q823.7 386.5 821.4 384.3M825.9 390.3Q825.9 385 826.9 382.8M828.9 390.3Q828.2 386.5 831.2 384.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M276.3 126.5Q277.1 122.7 274.8 120.5M279.3 126.5Q279.3 121.2 280.3 119M282.3 126.5Q281.6 122.7 284.6 120.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-303.5 196.3Q-302.4 190.8 -305.7 187.5M-299.1 196.3Q-299.1 188.6 -298.1 185.3M-294.7 196.3Q-295.8 190.8 -291.4 187.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-144.7" cy="385.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-137.7" cy="382.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-142.7" cy="379.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-135.7" cy="385.2" r="1.9" fill="#f6f0d2"/>
<path d="M-313.9 109.5q5 -2 13 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M447.9 437Q448.6 433.2 446.4 431M450.9 437Q450.9 431.7 451.9 429.5M453.9 437Q453.1 433.2 456.1 431" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-203.3 318.3Q-202.2 312.8 -205.5 309.5M-198.9 318.3Q-198.9 310.6 -197.9 307.3M-194.5 318.3Q-195.6 312.8 -191.2 309.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1179.2" cy="133.3" rx="2.5" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-130.3 566.8Q-129.2 561.3 -132.5 558M-125.9 566.8Q-125.9 559.1 -124.9 555.8M-121.5 566.8Q-122.6 561.3 -118.2 558" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1036.2" cy="21.8" rx="3" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1092 201.7Q1093.1 196.2 1089.8 192.9M1096.4 201.7Q1096.4 194 1097.4 190.7M1100.8 201.7Q1099.7 196.2 1104.1 192.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-311.8 159.2Q-310.7 153.7 -314 150.4M-307.4 159.2Q-307.4 151.5 -306.4 148.2M-303 159.2Q-304.1 153.7 -299.7 150.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M918.7 373.7Q919.8 368.2 916.5 364.9M923.1 373.7Q923.1 366 924.1 362.7M927.5 373.7Q926.4 368.2 930.8 364.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M896.8 1.8Q897.9 -3.7 894.6 -7M901.2 1.8Q901.2 -5.9 902.2 -9.2M905.6 1.8Q904.5 -3.7 908.9 -7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1214.1 484.6q5 -2 11 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="266.9" cy="252.2" r="1.9" fill="#f6f0d2"/>
<circle cx="273.9" cy="249.2" r="1.9" fill="#f6f0d2"/>
<circle cx="268.9" cy="246.2" r="1.9" fill="#f6f0d2"/>
<circle cx="275.9" cy="252.2" r="1.9" fill="#f6f0d2"/>
<path d="M-132.3 591.3Q-131.2 585.8 -134.5 582.5M-127.9 591.3Q-127.9 583.6 -126.9 580.3M-123.5 591.3Q-124.6 585.8 -120.2 582.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1011.7 190.3Q1012.8 184.8 1009.5 181.5M1016.1 190.3Q1016.1 182.6 1017.1 179.3M1020.5 190.3Q1019.4 184.8 1023.8 181.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1168.9 75.5Q1170 70 1166.7 66.7M1173.3 75.5Q1173.3 67.8 1174.3 64.5M1177.7 75.5Q1176.6 70 1181 66.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M939.3 517.9Q940.4 512.4 937.1 509.1M943.7 517.9Q943.7 510.2 944.7 506.9M948.1 517.9Q947 512.4 951.4 509.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M561.4 510Q562.1 506.3 559.9 504M564.4 510Q564.4 504.8 565.4 502.5M567.4 510Q566.6 506.3 569.6 504" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1066.5" cy="358.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1073.5" cy="355.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1068.5" cy="352.9" r="1.9" fill="#f6f0d2"/>
<circle cx="1075.5" cy="358.9" r="1.9" fill="#f6f0d2"/>
<ellipse cx="1013.4" cy="23.6" rx="3.7" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1226.3 367.4Q1227.4 361.9 1224.1 358.6M1230.7 367.4Q1230.7 359.7 1231.7 356.4M1235.1 367.4Q1234 361.9 1238.4 358.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32.1 59.2Q-31 53.7 -34.3 50.4M-27.7 59.2Q-27.7 51.5 -26.7 48.2M-23.3 59.2Q-24.4 53.7 -20 50.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M288.2 79.5Q289 75.7 286.7 73.5M291.2 79.5Q291.2 74.2 292.2 72M294.2 79.5Q293.5 75.7 296.5 73.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873 484.4Q874.1 478.9 870.8 475.6M877.4 484.4Q877.4 476.7 878.4 473.4M881.8 484.4Q880.7 478.9 885.1 475.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-16.8 657Q-15.7 651.5 -19 648.2M-12.4 657Q-12.4 649.3 -11.4 646M-8 657Q-9.1 651.5 -4.7 648.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M944.1 492.9Q945.2 487.4 941.9 484.1M948.5 492.9Q948.5 485.2 949.5 481.9M952.9 492.9Q951.8 487.4 956.2 484.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-196.4" cy="574" rx="2.6" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-121.8 428.5Q-120.7 423 -124 419.7M-117.4 428.5Q-117.4 420.8 -116.4 417.5M-113 428.5Q-114.1 423 -109.7 419.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-49.9 394.8Q-48.8 389.3 -52.1 386M-45.5 394.8Q-45.5 387.1 -44.5 383.8M-41.1 394.8Q-42.2 389.3 -37.8 386" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1191.1 69Q1192.2 63.5 1188.9 60.2M1195.5 69Q1195.5 61.3 1196.5 58M1199.9 69Q1198.8 63.5 1203.2 60.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M769.8 322.9q5 -2 14.9 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="335" cy="660.1" rx="2.5" ry="2.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-305.4 457.1Q-304.3 451.6 -307.6 448.3M-301 457.1Q-301 449.4 -300 446.1M-296.6 457.1Q-297.7 451.6 -293.3 448.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M926 533Q927.1 527.5 923.8 524.2M930.4 533Q930.4 525.3 931.4 522M934.8 533Q933.7 527.5 938.1 524.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1000.2 590.5Q1001.3 585 998 581.7M1004.6 590.5Q1004.6 582.8 1005.6 579.5M1009 590.5Q1007.9 585 1012.3 581.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M657 262.9Q657.8 259.2 655.5 256.9M660 262.9Q660 257.7 661 255.4M663 262.9Q662.3 259.2 665.3 256.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M361 507.3q5 -2 14.2 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M635.5 454.8Q636.2 451 634 448.8M638.5 454.8Q638.5 449.5 639.5 447.3M641.5 454.8Q640.7 451 643.7 448.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-159.2 610.8Q-158.1 605.3 -161.4 602M-154.8 610.8Q-154.8 603.1 -153.8 599.8M-150.4 610.8Q-151.5 605.3 -147.1 602" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M633.4 567.8Q634.1 564 631.9 561.8M636.4 567.8Q636.4 562.5 637.4 560.3M639.4 567.8Q638.6 564 641.6 561.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-296.6 353.7Q-295.5 348.2 -298.8 344.9M-292.2 353.7Q-292.2 346 -291.2 342.7M-287.8 353.7Q-288.9 348.2 -284.5 344.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-33.6 648.6Q-32.5 643.1 -35.8 639.8M-29.2 648.6Q-29.2 640.9 -28.2 637.6M-24.8 648.6Q-25.9 643.1 -21.5 639.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-248.7 546.2q5 -2 13.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1086.7" cy="626.2" rx="3.1" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="-188" cy="123" r="1.9" fill="#f6f0d2"/>
<circle cx="-181" cy="120" r="1.9" fill="#f6f0d2"/>
<circle cx="-186" cy="117" r="1.9" fill="#f6f0d2"/>
<circle cx="-179" cy="123" r="1.9" fill="#f6f0d2"/>
<circle cx="939.7" cy="501.4" r="1.9" fill="#f6f0d2"/>
<circle cx="946.7" cy="498.4" r="1.9" fill="#f6f0d2"/>
<circle cx="941.7" cy="495.4" r="1.9" fill="#f6f0d2"/>
<circle cx="948.7" cy="501.4" r="1.9" fill="#f6f0d2"/>
<ellipse cx="942.2" cy="379.7" rx="2.7" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="706.2" cy="274.3" rx="3.2" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-115.6 420Q-114.5 414.5 -117.8 411.2M-111.2 420Q-111.2 412.3 -110.2 409M-106.8 420Q-107.9 414.5 -103.5 411.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1138.9 52.4Q1140 46.9 1136.7 43.6M1143.3 52.4Q1143.3 44.7 1144.3 41.4M1147.7 52.4Q1146.6 46.9 1151 43.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="797.4" cy="491.5" rx="3.2" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="1217" cy="226.8" rx="3.8" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="1231.5" cy="391.3" r="1.9" fill="#8f70b0"/>
<circle cx="1238.5" cy="388.3" r="1.9" fill="#8f70b0"/>
<circle cx="1233.5" cy="385.3" r="1.9" fill="#8f70b0"/>
<circle cx="1240.5" cy="391.3" r="1.9" fill="#8f70b0"/>
<path d="M240.5 17.8q5 -2 9.9 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1233.9" cy="132.7" rx="3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="981.3" cy="177.2" r="1.9" fill="#d9624c"/>
<circle cx="988.3" cy="174.2" r="1.9" fill="#d9624c"/>
<circle cx="983.3" cy="171.2" r="1.9" fill="#d9624c"/>
<circle cx="990.3" cy="177.2" r="1.9" fill="#d9624c"/>
<path d="M1074.2 91.4Q1075.3 85.9 1072 82.6M1078.6 91.4Q1078.6 83.7 1079.6 80.4M1083 91.4Q1081.9 85.9 1086.3 82.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M589 619.3Q590.1 613.8 586.8 610.5M593.4 619.3Q593.4 611.6 594.4 608.3M597.8 619.3Q596.7 613.8 601.1 610.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1174.4" cy="95.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1181.4" cy="92.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1176.4" cy="89.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1183.4" cy="95.8" r="1.9" fill="#f6f0d2"/>
<circle cx="637.2" cy="283" r="1.9" fill="#d9624c"/>
<circle cx="644.2" cy="280" r="1.9" fill="#d9624c"/>
<circle cx="639.2" cy="277" r="1.9" fill="#d9624c"/>
<circle cx="646.2" cy="283" r="1.9" fill="#d9624c"/>
<path d="M18.8 626.3Q19.9 620.8 16.6 617.5M23.2 626.3Q23.2 618.6 24.2 615.3M27.6 626.3Q26.5 620.8 30.9 617.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="158" cy="124.5" rx="3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1155.7 551.1Q1156.8 545.6 1153.5 542.3M1160.1 551.1Q1160.1 543.4 1161.1 540.1M1164.5 551.1Q1163.4 545.6 1167.8 542.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M299.1 151.8Q299.9 148 297.6 145.8M302.1 151.8Q302.1 146.5 303.1 144.3M305.1 151.8Q304.4 148 307.4 145.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M620.4 82.4q5 -2 12.8 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M741.1 100.1q5 -2 15.4 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-56" cy="193" r="1.9" fill="#f6f0d2"/>
<circle cx="-49" cy="190" r="1.9" fill="#f6f0d2"/>
<circle cx="-54" cy="187" r="1.9" fill="#f6f0d2"/>
<circle cx="-47" cy="193" r="1.9" fill="#f6f0d2"/>
<path d="M500.9 623.7q5 -2 14.2 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M270.7 380.4Q271.4 376.6 269.2 374.4M273.7 380.4Q273.7 375.1 274.7 372.9M276.7 380.4Q275.9 376.6 278.9 374.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="713" cy="201.5" r="1.9" fill="#d9624c"/>
<circle cx="720" cy="198.5" r="1.9" fill="#d9624c"/>
<circle cx="715" cy="195.5" r="1.9" fill="#d9624c"/>
<circle cx="722" cy="201.5" r="1.9" fill="#d9624c"/>
<path d="M1104.1 107.9q5 -2 9.6 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-264.5 407.7q5 -2 9.3 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1163.2 537.6Q1164.3 532.1 1161 528.8M1167.6 537.6Q1167.6 529.9 1168.6 526.6M1172 537.6Q1170.9 532.1 1175.3 528.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M856.4 437.2Q857.5 431.7 854.2 428.4M860.8 437.2Q860.8 429.5 861.8 426.2M865.2 437.2Q864.1 431.7 868.5 428.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M439.5 402.3Q440.2 398.5 438 396.3M442.5 402.3Q442.5 397 443.5 394.8M445.5 402.3Q444.7 398.5 447.7 396.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1146.4 617.6q5 -2 14.3 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M790.3 173.2Q791.1 169.4 788.8 167.2M793.3 173.2Q793.3 167.9 794.3 165.7M796.3 173.2Q795.6 169.4 798.6 167.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="423.1" cy="452.5" r="1.9" fill="#f6f0d2"/>
<circle cx="430.1" cy="449.5" r="1.9" fill="#f6f0d2"/>
<circle cx="425.1" cy="446.5" r="1.9" fill="#f6f0d2"/>
<circle cx="432.1" cy="452.5" r="1.9" fill="#f6f0d2"/>
<path d="M1192.1 345.3Q1193.2 339.8 1189.9 336.5M1196.5 345.3Q1196.5 337.6 1197.5 334.3M1200.9 345.3Q1199.8 339.8 1204.2 336.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M306.8 20.4Q307.9 14.9 304.6 11.6M311.2 20.4Q311.2 12.7 312.2 9.4M315.6 20.4Q314.5 14.9 318.9 11.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="756.8" cy="341.2" rx="2.4" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M990.6 156.1Q991.7 150.6 988.4 147.3M995 156.1Q995 148.4 996 145.1M999.4 156.1Q998.3 150.6 1002.7 147.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-265.6 90Q-264.5 84.5 -267.8 81.2M-261.2 90Q-261.2 82.3 -260.2 79M-256.8 90Q-257.9 84.5 -253.5 81.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-190 456.2q5 -2 13.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M649.5 618.1q5 -2 11.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-39.4" cy="562.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-32.4" cy="559.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-37.4" cy="556.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-30.4" cy="562.4" r="1.9" fill="#f6f0d2"/>
<path d="M778.4 163.3Q779.1 159.5 776.9 157.3M781.4 163.3Q781.4 158 782.4 155.8M784.4 163.3Q783.6 159.5 786.6 157.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="244.5" cy="398.8" r="1.9" fill="#f6f0d2"/>
<circle cx="251.5" cy="395.8" r="1.9" fill="#f6f0d2"/>
<circle cx="246.5" cy="392.8" r="1.9" fill="#f6f0d2"/>
<circle cx="253.5" cy="398.8" r="1.9" fill="#f6f0d2"/>
<circle cx="819" cy="340" r="1.9" fill="#d9624c"/>
<circle cx="826" cy="337" r="1.9" fill="#d9624c"/>
<circle cx="821" cy="334" r="1.9" fill="#d9624c"/>
<circle cx="828" cy="340" r="1.9" fill="#d9624c"/>
<path d="M913.8 319.9q5 -2 12.1 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="18.1" cy="388.4" rx="3.9" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="373.8" cy="447.1" r="1.9" fill="#8f70b0"/>
<circle cx="380.8" cy="444.1" r="1.9" fill="#8f70b0"/>
<circle cx="375.8" cy="441.1" r="1.9" fill="#8f70b0"/>
<circle cx="382.8" cy="447.1" r="1.9" fill="#8f70b0"/>
<circle cx="1092.6" cy="415.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1099.6" cy="412.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1094.6" cy="409.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1101.6" cy="415.2" r="1.9" fill="#f6f0d2"/>
<path d="M894.5 142.8Q895.6 137.3 892.3 134M898.9 142.8Q898.9 135.1 899.9 131.8M903.3 142.8Q902.2 137.3 906.6 134" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1104.9 426.3Q1106 420.8 1102.7 417.5M1109.3 426.3Q1109.3 418.6 1110.3 415.3M1113.7 426.3Q1112.6 420.8 1117 417.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="936" cy="528.9" rx="2.6" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1154.7 548.6Q1155.8 543.1 1152.5 539.8M1159.1 548.6Q1159.1 540.9 1160.1 537.6M1163.5 548.6Q1162.4 543.1 1166.8 539.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868 331.2Q869.1 325.7 865.8 322.4M872.4 331.2Q872.4 323.5 873.4 320.2M876.8 331.2Q875.7 325.7 880.1 322.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M702.4 278.2Q703.1 274.4 700.9 272.2M705.4 278.2Q705.4 272.9 706.4 270.7M708.4 278.2Q707.6 274.4 710.6 272.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="387" cy="78.6" r="1.9" fill="#d9624c"/>
<circle cx="394" cy="75.6" r="1.9" fill="#d9624c"/>
<circle cx="389" cy="72.6" r="1.9" fill="#d9624c"/>
<circle cx="396" cy="78.6" r="1.9" fill="#d9624c"/>
<path d="M-316.1 157.7Q-315 152.2 -318.3 148.9M-311.7 157.7Q-311.7 150 -310.7 146.7M-307.3 157.7Q-308.4 152.2 -304 148.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M641 279Q641.8 275.3 639.5 273M644 279Q644 273.8 645 271.5M647 279Q646.3 275.3 649.3 273" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="103.4" cy="15.1" r="1.9" fill="#f6f0d2"/>
<circle cx="110.4" cy="12.1" r="1.9" fill="#f6f0d2"/>
<circle cx="105.4" cy="9.1" r="1.9" fill="#f6f0d2"/>
<circle cx="112.4" cy="15.1" r="1.9" fill="#f6f0d2"/>
<path d="M944.9 332.3Q946 326.8 942.7 323.5M949.3 332.3Q949.3 324.6 950.3 321.3M953.7 332.3Q952.6 326.8 957 323.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M964.3 238q5 -2 15.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="286.3" cy="76.1" r="1.9" fill="#f6f0d2"/>
<circle cx="293.3" cy="73.1" r="1.9" fill="#f6f0d2"/>
<circle cx="288.3" cy="70.1" r="1.9" fill="#f6f0d2"/>
<circle cx="295.3" cy="76.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1091.4" cy="464.7" r="1.9" fill="#8f70b0"/>
<circle cx="1098.4" cy="461.7" r="1.9" fill="#8f70b0"/>
<circle cx="1093.4" cy="458.7" r="1.9" fill="#8f70b0"/>
<circle cx="1100.4" cy="464.7" r="1.9" fill="#8f70b0"/>
<path d="M363.9 81.9Q364.6 78.1 362.4 75.9M366.9 81.9Q366.9 76.6 367.9 74.4M369.9 81.9Q369.1 78.1 372.1 75.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M340.5 122.4Q341.2 118.6 339 116.4M343.5 122.4Q343.5 117.1 344.5 114.9M346.5 122.4Q345.7 118.6 348.7 116.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1162" cy="39.2" r="1.9" fill="#8f70b0"/>
<circle cx="1169" cy="36.2" r="1.9" fill="#8f70b0"/>
<circle cx="1164" cy="33.2" r="1.9" fill="#8f70b0"/>
<circle cx="1171" cy="39.2" r="1.9" fill="#8f70b0"/>
<circle cx="1128.9" cy="-0.5" r="1.9" fill="#f6f0d2"/>
<circle cx="1135.9" cy="-3.5" r="1.9" fill="#f6f0d2"/>
<circle cx="1130.9" cy="-6.5" r="1.9" fill="#f6f0d2"/>
<circle cx="1137.9" cy="-0.5" r="1.9" fill="#f6f0d2"/>
<circle cx="1227.3" cy="333.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1234.3" cy="330.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1229.3" cy="327.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1236.3" cy="333.3" r="1.9" fill="#f6f0d2"/>
<ellipse cx="324.3" cy="529" rx="2.5" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="888" cy="123.5" rx="2.6" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="488.2" cy="634.5" rx="3.1" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-289.4 78.3Q-288.3 72.8 -291.6 69.5M-285 78.3Q-285 70.6 -284 67.3M-280.6 78.3Q-281.7 72.8 -277.3 69.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1203.1 124.1q5 -2 11.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M991.5 458.3Q992.6 452.8 989.3 449.5M995.9 458.3Q995.9 450.6 996.9 447.3M1000.3 458.3Q999.2 452.8 1003.6 449.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-109.8" cy="297.6" r="1.9" fill="#8f70b0"/>
<circle cx="-102.8" cy="294.6" r="1.9" fill="#8f70b0"/>
<circle cx="-107.8" cy="291.6" r="1.9" fill="#8f70b0"/>
<circle cx="-100.8" cy="297.6" r="1.9" fill="#8f70b0"/>
<path d="M676 553.9Q676.8 550.1 674.5 547.9M679 553.9Q679 548.6 680 546.4M682 553.9Q681.3 550.1 684.3 547.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1027.8 392.5Q1028.9 387 1025.6 383.7M1032.2 392.5Q1032.2 384.8 1033.2 381.5M1036.6 392.5Q1035.5 387 1039.9 383.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M35.5 423.3q5 -2 12.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1219.1 406.3Q1220.2 400.8 1216.9 397.5M1223.5 406.3Q1223.5 398.6 1224.5 395.3M1227.9 406.3Q1226.8 400.8 1231.2 397.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-103.4 17.6Q-102.3 12.1 -105.6 8.8M-99 17.6Q-99 9.9 -98 6.6M-94.6 17.6Q-95.7 12.1 -91.3 8.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1163.1 151.6Q1164.2 146.1 1160.9 142.8M1167.5 151.6Q1167.5 143.9 1168.5 140.6M1171.9 151.6Q1170.8 146.1 1175.2 142.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-20.5 439.8Q-19.4 434.3 -22.7 431M-16.1 439.8Q-16.1 432.1 -15.1 428.8M-11.7 439.8Q-12.8 434.3 -8.4 431" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="287" cy="295.2" rx="3.2" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-30.7 437.4Q-29.6 431.9 -32.9 428.6M-26.3 437.4Q-26.3 429.7 -25.3 426.4M-21.9 437.4Q-23 431.9 -18.6 428.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M160.2 650.7q5 -2 13.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="929" cy="634.9" r="1.9" fill="#f6f0d2"/>
<circle cx="936" cy="631.9" r="1.9" fill="#f6f0d2"/>
<circle cx="931" cy="628.9" r="1.9" fill="#f6f0d2"/>
<circle cx="938" cy="634.9" r="1.9" fill="#f6f0d2"/>
<circle cx="609.3" cy="32.3" r="1.9" fill="#f6f0d2"/>
<circle cx="616.3" cy="29.3" r="1.9" fill="#f6f0d2"/>
<circle cx="611.3" cy="26.3" r="1.9" fill="#f6f0d2"/>
<circle cx="618.3" cy="32.3" r="1.9" fill="#f6f0d2"/>
<path d="M1142.7 379.9Q1143.8 374.4 1140.5 371.1M1147.1 379.9Q1147.1 372.2 1148.1 368.9M1151.5 379.9Q1150.4 374.4 1154.8 371.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="641.3" cy="30.5" r="1.9" fill="#8f70b0"/>
<circle cx="648.3" cy="27.5" r="1.9" fill="#8f70b0"/>
<circle cx="643.3" cy="24.5" r="1.9" fill="#8f70b0"/>
<circle cx="650.3" cy="30.5" r="1.9" fill="#8f70b0"/>
<path d="M838 434.4Q838.7 430.6 836.5 428.4M841 434.4Q841 429.1 842 426.9M844 434.4Q843.2 430.6 846.2 428.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M792.1 387.1Q792.9 383.4 790.6 381.1M795.1 387.1Q795.1 381.9 796.1 379.6M798.1 387.1Q797.4 383.4 800.4 381.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-248.3 50.9Q-247.2 45.4 -250.5 42.1M-243.9 50.9Q-243.9 43.2 -242.9 39.9M-239.5 50.9Q-240.6 45.4 -236.2 42.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="884" cy="472.5" r="1.9" fill="#8f70b0"/>
<circle cx="891" cy="469.5" r="1.9" fill="#8f70b0"/>
<circle cx="886" cy="466.5" r="1.9" fill="#8f70b0"/>
<circle cx="893" cy="472.5" r="1.9" fill="#8f70b0"/>
<ellipse cx="-252.2" cy="67.7" rx="2.6" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M180.5 406.9Q181.3 403.1 179 400.9M183.5 406.9Q183.5 401.6 184.5 399.4M186.5 406.9Q185.8 403.1 188.8 400.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M138.4 643.3Q139.5 637.8 136.2 634.5M142.8 643.3Q142.8 635.6 143.8 632.3M147.2 643.3Q146.1 637.8 150.5 634.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-142.6" cy="38.8" rx="3.9" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-324.6 543.2Q-323.5 537.7 -326.8 534.4M-320.2 543.2Q-320.2 535.5 -319.2 532.2M-315.8 543.2Q-316.9 537.7 -312.5 534.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1177.2 625.7Q1178.3 620.2 1175 616.9M1181.6 625.7Q1181.6 618 1182.6 614.7M1186 625.7Q1184.9 620.2 1189.3 616.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="769" cy="402.1" rx="3.6" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1150.9 407.4Q1152 401.9 1148.7 398.6M1155.3 407.4Q1155.3 399.7 1156.3 396.4M1159.7 407.4Q1158.6 401.9 1163 398.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1068.4" cy="172.4" rx="3.6" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-54.3 619.9q5 -2 12.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="953.4" cy="234.8" rx="3.5" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M170.7 658.8Q171.8 653.3 168.5 650M175.1 658.8Q175.1 651.1 176.1 647.8M179.5 658.8Q178.4 653.3 182.8 650" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1199.8" cy="352.6" rx="2.6" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="1122.2" cy="657.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1129.2" cy="654.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1124.2" cy="651.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1131.2" cy="657.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1016.3" cy="363.7" r="1.9" fill="#f6f0d2"/>
<circle cx="1023.3" cy="360.7" r="1.9" fill="#f6f0d2"/>
<circle cx="1018.3" cy="357.7" r="1.9" fill="#f6f0d2"/>
<circle cx="1025.3" cy="363.7" r="1.9" fill="#f6f0d2"/>
<path d="M399.6 477.2q5 -2 10.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="759.2" cy="309" rx="2.5" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-200.6 414.8Q-199.5 409.3 -202.8 406M-196.2 414.8Q-196.2 407.1 -195.2 403.8M-191.8 414.8Q-192.9 409.3 -188.5 406" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M314.2 481.3q5 -2 11.5 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1175.1 17.6q5 -2 12.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-95.6 142.5Q-94.5 137 -97.8 133.7M-91.2 142.5Q-91.2 134.8 -90.2 131.5M-86.8 142.5Q-87.9 137 -83.5 133.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="880.7" cy="457" rx="3.8" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M680 86.1Q680.7 82.4 678.5 80.1M683 86.1Q683 80.9 684 78.6M686 86.1Q685.2 82.4 688.2 80.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="473.3" cy="624.2" rx="3" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="333.4" cy="126.9" rx="4" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="25.4" cy="44.6" r="1.9" fill="#f6f0d2"/>
<circle cx="32.4" cy="41.6" r="1.9" fill="#f6f0d2"/>
<circle cx="27.4" cy="38.6" r="1.9" fill="#f6f0d2"/>
<circle cx="34.4" cy="44.6" r="1.9" fill="#f6f0d2"/>
<path d="M736 20.2Q737.1 14.7 733.8 11.4M740.4 20.2Q740.4 12.5 741.4 9.2M744.8 20.2Q743.7 14.7 748.1 11.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M839.2 323.8Q840 320 837.7 317.8M842.2 323.8Q842.2 318.5 843.2 316.3M845.2 323.8Q844.5 320 847.5 317.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1084.2 400.6Q1085.3 395.1 1082 391.8M1088.6 400.6Q1088.6 392.9 1089.6 389.6M1093 400.6Q1091.9 395.1 1096.3 391.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-60.4 607.3Q-59.3 601.8 -62.6 598.5M-56 607.3Q-56 599.6 -55 596.3M-51.6 607.3Q-52.7 601.8 -48.3 598.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="140.1" cy="139.9" r="1.9" fill="#f6f0d2"/>
<circle cx="147.1" cy="136.9" r="1.9" fill="#f6f0d2"/>
<circle cx="142.1" cy="133.9" r="1.9" fill="#f6f0d2"/>
<circle cx="149.1" cy="139.9" r="1.9" fill="#f6f0d2"/>
<path d="M834.5 303.3Q835.2 299.6 833 297.3M837.5 303.3Q837.5 298.1 838.5 295.8M840.5 303.3Q839.7 299.6 842.7 297.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M137.3 37.6Q138.4 32.1 135.1 28.8M141.7 37.6Q141.7 29.9 142.7 26.6M146.1 37.6Q145 32.1 149.4 28.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1058.9 32.3Q1060 26.8 1056.7 23.5M1063.3 32.3Q1063.3 24.6 1064.3 21.3M1067.7 32.3Q1066.6 26.8 1071 23.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-133.5 568.7Q-132.4 563.2 -135.7 559.9M-129.1 568.7Q-129.1 561 -128.1 557.7M-124.7 568.7Q-125.8 563.2 -121.4 559.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-52" cy="11.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-45" cy="8.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-50" cy="5.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-43" cy="11.4" r="1.9" fill="#f6f0d2"/>
<path d="M1040.4 559.6q5 -2 13.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1123.9 565.7q5 -2 14.1 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-139.9" cy="628.7" r="1.9" fill="#d9624c"/>
<circle cx="-132.9" cy="625.7" r="1.9" fill="#d9624c"/>
<circle cx="-137.9" cy="622.7" r="1.9" fill="#d9624c"/>
<circle cx="-130.9" cy="628.7" r="1.9" fill="#d9624c"/>
<circle cx="618.9" cy="562.9" r="1.9" fill="#8f70b0"/>
<circle cx="625.9" cy="559.9" r="1.9" fill="#8f70b0"/>
<circle cx="620.9" cy="556.9" r="1.9" fill="#8f70b0"/>
<circle cx="627.9" cy="562.9" r="1.9" fill="#8f70b0"/>
<path d="M594.6 24.8Q595.7 19.3 592.4 16M599 24.8Q599 17.1 600 13.8M603.4 24.8Q602.3 19.3 606.7 16" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-97 167.8q5 -2 12.9 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M966.6 406.9q5 -2 9.1 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="628.5" cy="299" rx="3.3" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M405.1 10q5 -2 15.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-125.3 571.9Q-124.2 566.4 -127.5 563.1M-120.9 571.9Q-120.9 564.2 -119.9 560.9M-116.5 571.9Q-117.6 566.4 -113.2 563.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1085.5 107.5Q1086.6 102 1083.3 98.7M1089.9 107.5Q1089.9 99.8 1090.9 96.5M1094.3 107.5Q1093.2 102 1097.6 98.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-183.3 460Q-182.2 454.5 -185.5 451.2M-178.9 460Q-178.9 452.3 -177.9 449M-174.5 460Q-175.6 454.5 -171.2 451.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854.9 641.9q5 -2 10.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1166.1" cy="361.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1173.1" cy="358.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1168.1" cy="355.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1175.1" cy="361.2" r="1.9" fill="#f6f0d2"/>
<path d="M677.2 471.7Q678 468 675.7 465.7M680.2 471.7Q680.2 466.5 681.2 464.2M683.2 471.7Q682.5 468 685.5 465.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-124.8" cy="134.4" rx="3.1" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="37" cy="290.1" r="1.9" fill="#f6f0d2"/>
<circle cx="44" cy="287.1" r="1.9" fill="#f6f0d2"/>
<circle cx="39" cy="284.1" r="1.9" fill="#f6f0d2"/>
<circle cx="46" cy="290.1" r="1.9" fill="#f6f0d2"/>
<path d="M1173.5 524.2Q1174.6 518.7 1171.3 515.4M1177.9 524.2Q1177.9 516.5 1178.9 513.2M1182.3 524.2Q1181.2 518.7 1185.6 515.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1039.8 358.4Q1040.9 352.9 1037.6 349.6M1044.2 358.4Q1044.2 350.7 1045.2 347.4M1048.6 358.4Q1047.5 352.9 1051.9 349.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-223.2 193.6q5 -2 12.5 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="931" cy="453.4" r="1.9" fill="#f6f0d2"/>
<circle cx="938" cy="450.4" r="1.9" fill="#f6f0d2"/>
<circle cx="933" cy="447.4" r="1.9" fill="#f6f0d2"/>
<circle cx="940" cy="453.4" r="1.9" fill="#f6f0d2"/>
<path d="M-12.4 146.9q5 -2 11.4 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1040.6" cy="109.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1047.6" cy="106.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1042.6" cy="103.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1049.6" cy="109.1" r="1.9" fill="#f6f0d2"/>
<path d="M580.5 570.6q5 -2 10.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1079.2" cy="580.7" rx="3.3" ry="2.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="-39.6" cy="438.8" r="1.9" fill="#f6f0d2"/>
<circle cx="-32.6" cy="435.8" r="1.9" fill="#f6f0d2"/>
<circle cx="-37.6" cy="432.8" r="1.9" fill="#f6f0d2"/>
<circle cx="-30.6" cy="438.8" r="1.9" fill="#f6f0d2"/>
<path d="M-219.6 318.7Q-218.5 313.2 -221.8 309.9M-215.2 318.7Q-215.2 311 -214.2 307.7M-210.8 318.7Q-211.9 313.2 -207.5 309.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920.9 26.1Q922 20.6 918.7 17.3M925.3 26.1Q925.3 18.4 926.3 15.1M929.7 26.1Q928.6 20.6 933 17.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M307.8 56.5Q308.6 52.8 306.3 50.5M310.8 56.5Q310.8 51.3 311.8 49M313.8 56.5Q313.1 52.8 316.1 50.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M522 411.1q5 -2 9.5 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M16.2 635.8Q17.3 630.3 14 627M20.6 635.8Q20.6 628.1 21.6 624.8M25 635.8Q23.9 630.3 28.3 627" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1223.3 653.7Q1224.4 648.2 1221.1 644.9M1227.7 653.7Q1227.7 646 1228.7 642.7M1232.1 653.7Q1231 648.2 1235.4 644.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1059.4 122.2Q1060.5 116.7 1057.2 113.4M1063.8 122.2Q1063.8 114.5 1064.8 111.2M1068.2 122.2Q1067.1 116.7 1071.5 113.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.6 42q5 -2 13 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="880.8" cy="53" rx="4" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M891.6 176.9q5 -2 10.1 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-312.7" cy="418.4" rx="3.2" ry="2.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="-77.3" cy="246.7" rx="2.6" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M949.7 427.6Q950.8 422.1 947.5 418.8M954.1 427.6Q954.1 419.9 955.1 416.6M958.5 427.6Q957.4 422.1 961.8 418.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M213.8 645.1Q214.9 639.6 211.6 636.3M218.2 645.1Q218.2 637.4 219.2 634.1M222.6 645.1Q221.5 639.6 225.9 636.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="785.8" cy="143.4" rx="3.2" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1006.9 607.3q5 -2 13.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1016.2" cy="495.6" r="1.9" fill="#8f70b0"/>
<circle cx="1023.2" cy="492.6" r="1.9" fill="#8f70b0"/>
<circle cx="1018.2" cy="489.6" r="1.9" fill="#8f70b0"/>
<circle cx="1025.2" cy="495.6" r="1.9" fill="#8f70b0"/>
<path d="M250.3 486.6Q251.1 482.9 248.8 480.6M253.3 486.6Q253.3 481.4 254.3 479.1M256.3 486.6Q255.6 482.9 258.6 480.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M955.1 468Q956.2 462.5 952.9 459.2M959.5 468Q959.5 460.3 960.5 457M963.9 468Q962.8 462.5 967.2 459.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1107.2 230.3q5 -2 14.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M973.4 153.4Q974.5 147.9 971.2 144.6M977.8 153.4Q977.8 145.7 978.8 142.4M982.2 153.4Q981.1 147.9 985.5 144.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1163.5" cy="327.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1170.5" cy="324.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1165.5" cy="321.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1172.5" cy="327.8" r="1.9" fill="#f6f0d2"/>
<path d="M-240.3 409.6Q-239.2 404.1 -242.5 400.8M-235.9 409.6Q-235.9 401.9 -234.9 398.6M-231.5 409.6Q-232.6 404.1 -228.2 400.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M942.5 171.1Q943.6 165.6 940.3 162.3M946.9 171.1Q946.9 163.4 947.9 160.1M951.3 171.1Q950.2 165.6 954.6 162.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1185.9 87Q1187 81.5 1183.7 78.2M1190.3 87Q1190.3 79.3 1191.3 76M1194.7 87Q1193.6 81.5 1198 78.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M370.2 11.5Q371.3 6 368 2.7M374.6 11.5Q374.6 3.8 375.6 0.5M379 11.5Q377.9 6 382.3 2.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-30.7" cy="278" r="1.9" fill="#d9624c"/>
<circle cx="-23.7" cy="275" r="1.9" fill="#d9624c"/>
<circle cx="-28.7" cy="272" r="1.9" fill="#d9624c"/>
<circle cx="-21.7" cy="278" r="1.9" fill="#d9624c"/>
<path d="M941.4 68.6Q942.5 63.1 939.2 59.8M945.8 68.6Q945.8 60.9 946.8 57.6M950.2 68.6Q949.1 63.1 953.5 59.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M8.8 103.9Q9.9 98.4 6.6 95.1M13.2 103.9Q13.2 96.2 14.2 92.9M17.6 103.9Q16.5 98.4 20.9 95.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1097.6 396Q1098.7 390.5 1095.4 387.2M1102 396Q1102 388.3 1103 385M1106.4 396Q1105.3 390.5 1109.7 387.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="809.4" cy="401.4" rx="2.4" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="578.9" cy="635.2" r="1.9" fill="#d9624c"/>
<circle cx="585.9" cy="632.2" r="1.9" fill="#d9624c"/>
<circle cx="580.9" cy="629.2" r="1.9" fill="#d9624c"/>
<circle cx="587.9" cy="635.2" r="1.9" fill="#d9624c"/>
<path d="M505.2 14.5Q506.3 9 503 5.7M509.6 14.5Q509.6 6.8 510.6 3.5M514 14.5Q512.9 9 517.3 5.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-230.1 422.2Q-229 416.7 -232.3 413.4M-225.7 422.2Q-225.7 414.5 -224.7 411.2M-221.3 422.2Q-222.4 416.7 -218 413.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1204.8" cy="182" r="1.9" fill="#f6f0d2"/>
<circle cx="1211.8" cy="179" r="1.9" fill="#f6f0d2"/>
<circle cx="1206.8" cy="176" r="1.9" fill="#f6f0d2"/>
<circle cx="1213.8" cy="182" r="1.9" fill="#f6f0d2"/>
<path d="M739.6 438.7q5 -2 9.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="570" cy="646.5" rx="3.3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-115.9 96.2Q-114.8 90.7 -118.1 87.4M-111.5 96.2Q-111.5 88.5 -110.5 85.2M-107.1 96.2Q-108.2 90.7 -103.8 87.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790.7 494Q791.4 490.2 789.2 488M793.7 494Q793.7 488.7 794.7 486.5M796.7 494Q795.9 490.2 798.9 488" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-223.9 57Q-222.8 51.5 -226.1 48.2M-219.5 57Q-219.5 49.3 -218.5 46M-215.1 57Q-216.2 51.5 -211.8 48.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="46.6" cy="93.2" rx="3.8" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="24.9" cy="454.9" rx="3.2" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-252 159.7q5 -2 13.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M870.9 480.5q5 -2 13.4 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M783 198.5q5 -2 10.9 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1090.5" cy="36.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1097.5" cy="33.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1092.5" cy="30.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1099.5" cy="36.8" r="1.9" fill="#f6f0d2"/>
<path d="M711.3 286.9Q712.1 283.2 709.8 280.9M714.3 286.9Q714.3 281.7 715.3 279.4M717.3 286.9Q716.6 283.2 719.6 280.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-67.3 595.4Q-66.2 589.9 -69.5 586.6M-62.9 595.4Q-62.9 587.7 -61.9 584.4M-58.5 595.4Q-59.6 589.9 -55.2 586.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="56.3" cy="649.9" r="1.9" fill="#f6f0d2"/>
<circle cx="63.3" cy="646.9" r="1.9" fill="#f6f0d2"/>
<circle cx="58.3" cy="643.9" r="1.9" fill="#f6f0d2"/>
<circle cx="65.3" cy="649.9" r="1.9" fill="#f6f0d2"/>
<path d="M552.4 58.3Q553.1 54.6 550.9 52.3M555.4 58.3Q555.4 53.1 556.4 50.8M558.4 58.3Q557.6 54.6 560.6 52.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1169.8" cy="596.7" rx="3.8" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M355.8 76.1Q356.5 72.4 354.3 70.1M358.8 76.1Q358.8 70.9 359.8 68.6M361.8 76.1Q361 72.4 364 70.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M691.9 550.2q5 -2 14.5 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M980.7 311.2Q981.8 305.7 978.5 302.4M985.1 311.2Q985.1 303.5 986.1 300.2M989.5 311.2Q988.4 305.7 992.8 302.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M916.7 520.4Q917.8 514.9 914.5 511.6M921.1 520.4Q921.1 512.7 922.1 509.4M925.5 520.4Q924.4 514.9 928.8 511.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1001.9" cy="544.8" rx="3.6" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="924.8" cy="484.9" rx="3.5" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="-180.1" cy="318" r="1.9" fill="#d9624c"/>
<circle cx="-173.1" cy="315" r="1.9" fill="#d9624c"/>
<circle cx="-178.1" cy="312" r="1.9" fill="#d9624c"/>
<circle cx="-171.1" cy="318" r="1.9" fill="#d9624c"/>
<path d="M-312.5 45.7Q-311.4 40.2 -314.7 36.9M-308.1 45.7Q-308.1 38 -307.1 34.7M-303.7 45.7Q-304.8 40.2 -300.4 36.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="194.3" cy="659" rx="3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1115 200.2Q1116.1 194.7 1112.8 191.4M1119.4 200.2Q1119.4 192.5 1120.4 189.2M1123.8 200.2Q1122.7 194.7 1127.1 191.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1148 559.6Q1149.1 554.1 1145.8 550.8M1152.4 559.6Q1152.4 551.9 1153.4 548.6M1156.8 559.6Q1155.7 554.1 1160.1 550.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M434.6 483.5Q435.4 479.7 433.1 477.5M437.6 483.5Q437.6 478.2 438.6 476M440.6 483.5Q439.9 479.7 442.9 477.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1011.6 472.5Q1012.7 467 1009.4 463.7M1016 472.5Q1016 464.8 1017 461.5M1020.4 472.5Q1019.3 467 1023.7 463.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="698.4" cy="260.1" r="1.9" fill="#8f70b0"/>
<circle cx="705.4" cy="257.1" r="1.9" fill="#8f70b0"/>
<circle cx="700.4" cy="254.1" r="1.9" fill="#8f70b0"/>
<circle cx="707.4" cy="260.1" r="1.9" fill="#8f70b0"/>
<path d="M996.6 365.7Q997.7 360.2 994.4 356.9M1001 365.7Q1001 358 1002 354.7M1005.4 365.7Q1004.3 360.2 1008.7 356.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-74.3 360.8Q-73.2 355.3 -76.5 352M-69.9 360.8Q-69.9 353.1 -68.9 349.8M-65.5 360.8Q-66.6 355.3 -62.2 352" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="171.8" cy="632.4" r="1.9" fill="#f6f0d2"/>
<circle cx="178.8" cy="629.4" r="1.9" fill="#f6f0d2"/>
<circle cx="173.8" cy="626.4" r="1.9" fill="#f6f0d2"/>
<circle cx="180.8" cy="632.4" r="1.9" fill="#f6f0d2"/>
<path d="M1009.3 371.2Q1010.4 365.7 1007.1 362.4M1013.7 371.2Q1013.7 363.5 1014.7 360.2M1018.1 371.2Q1017 365.7 1021.4 362.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M334.9 486.2Q335.6 482.4 333.4 480.2M337.9 486.2Q337.9 480.9 338.9 478.7M340.9 486.2Q340.1 482.4 343.1 480.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M830.9 183.5Q831.6 179.7 829.4 177.5M833.9 183.5Q833.9 178.2 834.9 176M836.9 183.5Q836.1 179.7 839.1 177.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1089.8 112.8Q1090.9 107.3 1087.6 104M1094.2 112.8Q1094.2 105.1 1095.2 101.8M1098.6 112.8Q1097.5 107.3 1101.9 104" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.5 42.3Q92.6 36.8 89.3 33.5M95.9 42.3Q95.9 34.6 96.9 31.3M100.3 42.3Q99.2 36.8 103.6 33.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1044.6" cy="455.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1051.6" cy="452.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1046.6" cy="449.4" r="1.9" fill="#f6f0d2"/>
<circle cx="1053.6" cy="455.4" r="1.9" fill="#f6f0d2"/>
<path d="M1197.5 146.5q5 -2 14.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1077.2" cy="654.2" r="1.9" fill="#d9624c"/>
<circle cx="1084.2" cy="651.2" r="1.9" fill="#d9624c"/>
<circle cx="1079.2" cy="648.2" r="1.9" fill="#d9624c"/>
<circle cx="1086.2" cy="654.2" r="1.9" fill="#d9624c"/>
<path d="M663.5 306.7Q664.3 303 662 300.7M666.5 306.7Q666.5 301.5 667.5 299.2M669.5 306.7Q668.8 303 671.8 300.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1159.8 150.4q5 -2 11.9 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="1066.2" cy="531.2" rx="3.4" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-315.5 372.9q5 -2 11.3 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-264.7 67.6Q-263.6 62.1 -266.9 58.8M-260.3 67.6Q-260.3 59.9 -259.3 56.6M-255.9 67.6Q-257 62.1 -252.6 58.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-305.9 461.3q5 -2 13.6 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="913.4" cy="322" r="1.9" fill="#f6f0d2"/>
<circle cx="920.4" cy="319" r="1.9" fill="#f6f0d2"/>
<circle cx="915.4" cy="316" r="1.9" fill="#f6f0d2"/>
<circle cx="922.4" cy="322" r="1.9" fill="#f6f0d2"/>
<path d="M948.6 427.2Q949.7 421.7 946.4 418.4M953 427.2Q953 419.5 954 416.2M957.4 427.2Q956.3 421.7 960.7 418.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="930.4" cy="449.5" rx="3.5" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M438.7 639.8Q439.8 634.3 436.5 631M443.1 639.8Q443.1 632.1 444.1 628.8M447.5 639.8Q446.4 634.3 450.8 631" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-12.2 412.5q5 -2 14.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-72.1" cy="3.5" rx="2.7" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-309 541.6Q-307.9 536.1 -311.2 532.8M-304.6 541.6Q-304.6 533.9 -303.6 530.6M-300.2 541.6Q-301.3 536.1 -296.9 532.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799.6 478.5Q800.4 474.8 798.1 472.5M802.6 478.5Q802.6 473.3 803.6 471M805.6 478.5Q804.9 474.8 807.9 472.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M353.7 612.2Q354.8 606.7 351.5 603.4M358.1 612.2Q358.1 604.5 359.1 601.2M362.5 612.2Q361.4 606.7 365.8 603.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M725.9 -0.7Q727 -6.2 723.7 -9.5M730.3 -0.7Q730.3 -8.4 731.3 -11.7M734.7 -0.7Q733.6 -6.2 738 -9.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M859.8 335.6Q860.9 330.1 857.6 326.8M864.2 335.6Q864.2 327.9 865.2 324.6M868.6 335.6Q867.5 330.1 871.9 326.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1074.6 377.1Q1075.7 371.6 1072.4 368.3M1079 377.1Q1079 369.4 1080 366.1M1083.4 377.1Q1082.3 371.6 1086.7 368.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M786.9 403.7q5 -2 11.6 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-69.4" cy="431.1" r="1.9" fill="#f6f0d2"/>
<circle cx="-62.4" cy="428.1" r="1.9" fill="#f6f0d2"/>
<circle cx="-67.4" cy="425.1" r="1.9" fill="#f6f0d2"/>
<circle cx="-60.4" cy="431.1" r="1.9" fill="#f6f0d2"/>
<circle cx="1174.5" cy="336" r="1.9" fill="#d9624c"/>
<circle cx="1181.5" cy="333" r="1.9" fill="#d9624c"/>
<circle cx="1176.5" cy="330" r="1.9" fill="#d9624c"/>
<circle cx="1183.5" cy="336" r="1.9" fill="#d9624c"/>
<path d="M876.1 345.2Q877.2 339.7 873.9 336.4M880.5 345.2Q880.5 337.5 881.5 334.2M884.9 345.2Q883.8 339.7 888.2 336.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="860.4" cy="338.7" rx="3.4" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-269.2 134.6q5 -2 15.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-225.5 101.2Q-224.4 95.7 -227.7 92.4M-221.1 101.2Q-221.1 93.5 -220.1 90.2M-216.7 101.2Q-217.8 95.7 -213.4 92.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M371.6 11.2Q372.7 5.7 369.4 2.4M376 11.2Q376 3.5 377 0.2M380.4 11.2Q379.3 5.7 383.7 2.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M941.9 55.7Q943 50.2 939.7 46.9M946.3 55.7Q946.3 48 947.3 44.7M950.7 55.7Q949.6 50.2 954 46.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1199.5 221.4Q1200.6 215.9 1197.3 212.6M1203.9 221.4Q1203.9 213.7 1204.9 210.4M1208.3 221.4Q1207.2 215.9 1211.6 212.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="24.9" cy="209.2" r="1.9" fill="#8f70b0"/>
<circle cx="31.9" cy="206.2" r="1.9" fill="#8f70b0"/>
<circle cx="26.9" cy="203.2" r="1.9" fill="#8f70b0"/>
<circle cx="33.9" cy="209.2" r="1.9" fill="#8f70b0"/>
<circle cx="856.6" cy="216.3" r="1.9" fill="#f6f0d2"/>
<circle cx="863.6" cy="213.3" r="1.9" fill="#f6f0d2"/>
<circle cx="858.6" cy="210.3" r="1.9" fill="#f6f0d2"/>
<circle cx="865.6" cy="216.3" r="1.9" fill="#f6f0d2"/>
<path d="M303.8 269.9q5 -2 9.5 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="494.9" cy="35.2" rx="3.1" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M118.8 611.4Q119.9 605.9 116.6 602.6M123.2 611.4Q123.2 603.7 124.2 600.4M127.6 611.4Q126.5 605.9 130.9 602.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M788.5 312.1Q789.2 308.4 787 306.1M791.5 312.1Q791.5 306.9 792.5 304.6M794.5 312.1Q793.7 308.4 796.7 306.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="34.9" cy="262.9" r="1.9" fill="#f6f0d2"/>
<circle cx="41.9" cy="259.9" r="1.9" fill="#f6f0d2"/>
<circle cx="36.9" cy="256.9" r="1.9" fill="#f6f0d2"/>
<circle cx="43.9" cy="262.9" r="1.9" fill="#f6f0d2"/>
<path d="M687.5 -1.4Q688.6 -6.9 685.3 -10.2M691.9 -1.4Q691.9 -9.1 692.9 -12.4M696.3 -1.4Q695.2 -6.9 699.6 -10.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M645.8 426.4Q646.6 422.6 644.3 420.4M648.8 426.4Q648.8 421.1 649.8 418.9M651.8 426.4Q651.1 422.6 654.1 420.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1196.2" cy="206" rx="2.7" ry="2.3" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-193.3 278.5Q-192.2 273 -195.5 269.7M-188.9 278.5Q-188.9 270.8 -187.9 267.5M-184.5 278.5Q-185.6 273 -181.2 269.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M327.3 485Q328 481.2 325.8 479M330.3 485Q330.3 479.7 331.3 477.5M333.3 485Q332.5 481.2 335.5 479" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="18.4" cy="627.5" rx="3.6" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M246.7 245.4Q247.5 241.6 245.2 239.4M249.7 245.4Q249.7 240.1 250.7 237.9M252.7 245.4Q252 241.6 255 239.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="618.7" cy="427.3" r="1.9" fill="#d9624c"/>
<circle cx="625.7" cy="424.3" r="1.9" fill="#d9624c"/>
<circle cx="620.7" cy="421.3" r="1.9" fill="#d9624c"/>
<circle cx="627.7" cy="427.3" r="1.9" fill="#d9624c"/>
<path d="M167.1 -70L166.4 -65L165.8 -60L165.7 -55L166 -50L166.7 -45L167.2 -40L167.3 -35L167.2 -30L167 -25L166.9 -20L167.1 -15L167.3 -10L167.1 -5L166.8 0L166.4 5L166.4 10L167 15L167.8 20L168.7 25L169.2 30L169.4 35L169.5 40L169.6 45L169.9 50L170.1 55L170 60L169.4 65L168.8 70L168.3 75L168.3 80L168.7 85L169.1 90L169.4 95L169.2 100L169 105L168.8 110L168.8 115L168.8 120L168.5 125L167.8 130L166.8 135L166 140L165.7 145L165.8 150L166.2 155L166.6 160.7L166.9 168.3L168.6 176.4L172.4 184L176.5 191.4L182.4 197.6L189.6 202L196.6 206.3L204.3 208.4L212 210.5L219.4 212L225 211.9L230 211.4L235 211.2L240 211.5L245 212L250 212.2L255 212.2L260 212.5L265 213.4L270 214.3L275 214.8L280 214.4L285 213.6L290 212.9L295 212.5L300 212.2L305 211.6L310 210.9L315 210.5L319.4 210.8L323.3 211.5L325.6 212.1L326.8 212.6L327.2 212.8L327.2 212.8L327.2 212.8L327.4 213.2L327.9 214.4L328.6 216.6L329.3 220.6L330 225L330.5 230L330.5 235L330.2 240L329.7 245L329.4 250L329.3 255L329 260L328.5 265L327.8 270L327.2 275L326.9 280.6L327.9 288.2L329.6 296.2L331.5 304.4L335.9 311.8L341.5 318.5L348 324.4L356 327.5L363.7 330.6L371.8 331.8L379.4 331.2L385 330.9L390 330.8L395 330.4L400 329.8L405 329.4L410 329.8L415 330.9L420 332L425 332.6L430 332.7L435 332.9L440 333.2L445 333.6L450 333.4L455 332.8L460 332.3L465 332.4L470 333L475 333.6L480 333.6L485 333.2L490 332.8L495 332.6L500 332.3L505 331.6L510 330.5L515 329.6L520 329.4L525 330L530 330.6L535 330.9L540 331L545 331.3L550 331.9L555 332.4L559.4 332.4L563.3 332.2L565.5 332.4L566.7 332.7L567.2 332.9L567.2 332.8L567.1 332.8L567.3 333.3L567.7 334.5L567.9 336.7L567.4 340.6L566.6 345L565.8 350L565.5 355L565.7 360L566.1 365L566.5 370L566.6 375L566.6 380L566.8 385L567.2 390L567.7 395L568 400L567.9 405L567.4 410L566.9 415L566.7 420L567.1 425L567.7 430L568.3 435L568.6 440L568.8 445L569.1 450L569.6 455L570.2 460L570.6 465L570.6 470L570 475L569.2 480.6L569 488.1L570.5 496L572.4 504L575.6 512L581.2 518.8L587.3 525.5L595.2 529.5L603.4 531.9L611.7 533L619.4 531.9L625 531.1L630 531.2L635 531.6L640 531.8L645 531.5L650 531.2L655 531.1L660 531.2L665 531.1L670 530.5L675 529.8L680 529.6L685 530.3L690 531.3L695 532.1L700 532.5L705 532.8L710 533.4L715 534L719.3 534.2L723.1 534.1L725.1 534.1L726.1 534.2L726.3 534.2L726 534L725.8 533.8L725.9 533.9L726.2 534.8L726.6 536.9L726.5 540.7L726.1 545L725.6 550L725.5 555L725.9 560L726.7 565L727.6 570L728.1 575L728.3 580L728.4 585L728.6 590L728.9 595L729.2 600L729.3 605L729 610L728.4 615L728.1 620L728.3 625L728.8 630L729.5 635L729.9 640L730 645L729.8 650L729.7 655L729.8 660L729.8 665L729.6 670L729 675L728 680L727.2 685L726.7 690L726.7 695L727 700L727.3 705L727.2 710L727 715L726.9 720L727.1 725L727.4 730L772 730L771.5 725L771.1 720L771.2 715L771.7 710L772.4 705L773 700L773.3 695L773.4 690L773.6 685L774 680L774.4 675L774.6 670L774.3 665L773.5 660L772.7 655L772.2 650L772.1 645L772.2 640L772.4 635L772.3 630L772 625L771.9 620L772 615L772.3 610L772.4 605L772.1 600L771.4 595L770.5 590L769.9 585L769.7 580L769.8 575L770 570L770.1 565L770.1 560L770.3 555L770.7 550L771.5 545L772.3 539.4L772.1 531.8L770.2 523.9L768.1 515.8L764.6 507.9L758.7 501.3L752.5 494.8L744.6 491L736.5 488.5L728.3 487.1L720.6 488.3L715 489.4L710 489.8L705 489.8L700 489.9L695 490.1L690 490L685 489.4L680 488.4L675 487.8L670 487.8L665 488.2L660 488.5L655 488.2L650 487.8L645 487.5L640 487.5L635 487.3L630 486.6L625 485.7L620.7 485.3L617 485.3L615.1 485.3L614.1 485.3L614.1 485.3L614.4 485.6L614.7 485.9L614.6 485.9L614.2 485L613.7 483.1L613.3 479.3L613.3 475L613.2 470L612.8 465L612 460L611.1 455L610.4 450L610.2 445L610.4 440L610.9 435L611.1 430L611.1 425L610.9 420L610.9 415L611.1 410L611.3 405L611.3 400L611 395L610.4 390L609.9 385L609.8 380L610.3 375L611 370L611.6 365L612 360L612.2 355L612.5 350L613.1 345L613.7 339.3L613.6 331.6L611.4 323.5L608.5 315.6L604.7 307.8L598.3 301.7L591.7 296.1L583.9 292.5L576 290.5L568.1 288.5L560.6 288.9L555 289.8L550 290.1L545 289.9L540 289.5L535 289.3L530 289.1L525 288.5L520 287.4L515 286.3L510 285.8L505 286.2L500 286.7L495 286.9L490 286.9L485 286.9L480 287.3L475 287.7L470 287.7L465 287.2L460 286.8L455 287L450 287.8L445 288.8L440 289.3L435 289.6L430 289.8L425 290.2L420 290.5L415 290.2L410 289.2L405 288.1L400 287.6L395 287.6L390 287.8L385 287.6L380.6 287.3L376.8 287L374.7 286.6L373.7 286.3L373.4 286.2L373.6 286.4L373.8 286.6L373.6 286.3L373.3 285.3L372.9 283.2L372.8 279.4L373.1 275L373.7 270L374.4 265L374.8 260L374.6 255L373.9 250L373.2 245L372.7 240L372.5 235L372.3 230L372.1 225L371.5 219.4L370.5 212L369.5 204L367.1 196.2L362.4 189.4L357.5 182.5L350.8 177.3L343.5 173.5L336.1 170.1L328.1 169L320.6 167.9L315 166.7L310 165.9L305 165.7L300 166L295 166.1L290 166.2L285 166.5L280 167.3L275 168.4L270 169.2L265 169.2L260 168.8L255 168.5L250 168.6L245 169L240 169L235 168.8L230 168.8L225 169.3L220.6 169.9L216.5 169.9L214 169.4L212.6 168.8L212 168.4L211.7 168.3L211.5 168L211.2 167.4L211 165.9L210.9 163.4L211.3 159.4L211.9 155L212.3 150L212.6 145L212.8 140L213.3 135L213.9 130L214.2 125L214.1 120L213.5 115L212.9 110L212.5 105L212.5 100L212.9 95L213.2 90L213.2 85L213.1 80L213 75L213.1 70L213.4 65L213.5 60L213.2 55L212.5 50L211.5 45L210.7 40L210.3 35L210.3 30L210.4 25L210.4 20L210.3 15L210.2 10L210.4 5L211 0L211.5 -5L211.8 -10L211.6 -15L211 -20L210.5 -25L210.4 -30L210.7 -35L211.1 -40L211.4 -45L211.5 -50L211.6 -55L212.1 -60L212.8 -65L213.7 -70Z" fill="#c8a352"/>
<path d="M-350 532.7L-345 533.1L-340 533L-335 532.9L-330 533.2L-325 533.8L-320 534.2L-315 533.8L-310 532.8L-305 531.7L-300 531.1L-295 530.8L-290 530.6L-285 530.1L-280 529.8L-275 530.1L-270 530.9L-265 531.7L-260 531.8L-255 531.5L-250 531.1L-245 531.2L-240 531.6L-235 531.9L-230 531.9L-225 532L-220 532.6L-215 533.6L-210 534.5L-205 534.7L-200 534.1L-195 533.5L-190 533.1L-185 532.8L-180 532.3L-175 531.5L-170 530.8L-165 530.8L-160 531.3L-155 531.8L-150 531.7L-145 531.2L-140 530.7L-135 530.6L-130 530.7L-125 530.6L-120 530.2L-115 530.1L-110 530.7L-105 531.9L-100 533.1L-95 533.6L-90 533.6L-85 533.6L-80 533.8L-75 533.9L-70 533.5L-65 532.7L-60 532.1L-55 532.1L-50 532.6L-45 533L-40 532.9L-35 532.3L-30 531.8L-25 531.6L-20 531.4L-15 530.8L-10 529.8L-5 529.2L0 529.4L5 530.3L10 531.1L15 531.6L20 531.8L25 532.2L30 532.8L35 533.2L40 533.1L45 532.5L50 532.1L55 532.4L60 533.1L65 533.7L70 533.8L75 533.6L80 533.5L85 533.5L90 533.3L95 532.5L100 531.3L105 530.3L110 530L115 530.3L120 530.6L125 530.6L130 530.6L135 530.9L140 531.5L145 531.9L150 531.8L155 531.2L160.6 530.9L168.1 531.2L176.3 531L184.6 529.1L192.4 525.1L198.9 518.9L203.8 511.6L207.9 504.1L211.5 496.5L213.8 488.4L214.1 480.7L213.3 475L212.6 470L212.2 465L212 460.6L212 456.7L212.2 454.5L212.5 453.2L212.7 452.8L212.7 452.7L212.8 452.7L213.2 452.5L214.4 452.1L216.7 451.7L220.6 451.5L225 451.8L230 452.6L235 453.8L240 454.5L245 454.5L250 454L255 453.5L260 453.2L265 453L270 452.4L275 451.6L280 451.1L285 451.3L290 451.8L295 452.1L300 451.8L305 451.2L310 450.7L315 450.6L320.6 450.5L327.9 449.6L335.7 448.2L343.7 447L351.8 444.2L358.6 438.6L363.4 431.3L366.9 423.7L369.5 416L371.1 408.1L372 400.6L372.2 395L371.9 390L371.2 385L370.4 380L369.7 375L369.6 370L369.8 365L370.1 360L370.2 355L370.3 350L370.4 345L370.8 340.6L371.6 336.7L372.3 334.5L372.8 333.3L373 332.9L373 333L372.9 333L373.3 332.8L374.5 332.3L376.7 331.7L380.6 331.1L385 330.9L390 330.8L395 330.4L400 329.8L405 329.4L410 329.8L415 330.9L420 332L425 332.6L430 332.7L435 332.9L440 333.2L445 333.6L450 333.4L455 332.8L460 332.3L465 332.4L470 333L475 333.6L480 333.6L485 333.2L490 332.8L495 332.6L500 332.3L505 331.6L510 330.5L515 329.6L520 329.4L525 330L530 330.6L535 330.9L540 331L545 331.3L550 331.9L555 332.4L560.6 332.3L568.1 331.1L576.1 329.9L584.4 328.6L592.8 325.6L599.9 319.9L604.9 312.3L608.5 304.4L611.1 296.4L612.6 288.2L613.3 280.7L613.6 275L613.8 270L613.5 265L612.8 260L611.8 255L611 250L610.6 245L610.6 240L610.6 235L610.6 230L610.3 225L610.2 220L610.5 215L611 210L611.5 205L611.7 200L611.5 195L610.9 190L610.4 185L610.2 180.6L610.5 176.5L611 174.1L611.5 172.7L611.8 172.1L611.9 171.9L612.1 171.8L612.7 171.4L614.1 170.8L616.5 170.1L620.5 169.6L625 169.8L630 170.6L635 171.3L640 171.5L645 171.2L650 171.2L655 171.4L660 171.7L665 171.7L670 171.3L675 171.3L680 172L685 173.1L690 174L695 174.3L700 174.1L705 173.9L710 173.9L715 173.7L719.4 173L723.2 172.4L725.5 172.3L726.8 172.4L727.3 172.6L727.4 172.6L727.4 172.7L727.7 173.1L728.2 174.4L728.7 176.6L728.6 180.6L728.2 185L727.8 190L727.7 195L728 200L728.5 205L728.9 210L729 215L729.1 220L729.3 225L729.9 230L730.4 235L730.7 240.5L730.5 247.9L730.7 255.9L733.1 263.7L736.2 271.6L741 279L748 284.3L755.4 289L763.7 290.8L771.9 291.5L779.4 292.5L785 292.5L790 292.2L795 291.9L800 291.8L805 291.9L810 291.5L815 290.6L820 289.6L825 289.3L830 289.8L835 290.5L840 291L845 291.3L850 291.8L855 292.6L860 293.4L865 293.6L870 293.2L875 292.5L880 292.4L885 292.7L890 293.2L895 293.3L900 293.2L905 293.2L910 293.4L915 293.7L920 293.2L925 292.2L930 290.9L935 290.2L940 290.2L945 290.3L950 290.2L955 290.1L960 290.4L965 291.1L970 291.9L975 292.2L980 291.8L985 291.4L990 291.3L995 291.8L1000 292.3L1005 292.5L1010 292.7L1015 293.1L1020 293.9L1025 294.6L1030 294.6L1035 293.9L1040 292.9L1045 292.3L1050 292L1055 291.7L1060 291.1L1065 290.6L1070 290.6L1075 291.1L1080 291.7L1085 291.7L1090 291.1L1095 290.5L1100 290.4L1105 290.6L1110 290.8L1115 290.8L1120 290.8L1125 291.5L1130 292.6L1135 293.8L1140 294.2L1145 294L1150 293.6L1155 293.5L1160 293.5L1165 293.2L1170 292.5L1175 291.9L1180 291.8L1185 292.3L1190 292.8L1195 292.7L1200 292L1205 291.3L1210 290.9L1215 290.7L1220 290.4L1225 289.8L1230 289.4L1235 289.7L1240 290.7L1245 291.8L1250 292.4L1250 250.2L1245 250.5L1240 250.1L1235 249.1L1230 247.9L1225 247.4L1220 247.4L1215 247.5L1210 247.3L1205 247L1200 246.9L1195 247.3L1190 247.6L1185 247.4L1180 246.7L1175 246L1170 245.9L1165 246.4L1160 247.1L1155 247.5L1150 247.8L1145 248.5L1140 249.5L1135 250.3L1130 250.4L1125 249.8L1120 249.1L1115 248.7L1110 248.8L1105 248.8L1100 248.5L1095 248.1L1090 248.2L1085 248.6L1080 248.8L1075 248.4L1070 247.4L1065 246.5L1060 246L1055 246L1050 246L1045 245.9L1040 245.9L1035 246.5L1030 247.7L1025 248.7L1020 249L1015 248.8L1010 248.5L1005 248.5L1000 248.9L995 249L990 248.8L985 248.6L980 249L975 249.7L970 250.2L965 250L960 249.2L955 248.3L950 247.8L945 247.4L940 246.9L935 246.1L930 245.6L925 245.8L920 246.6L915 247.4L910 247.6L905 247.4L900 247.2L895 247.4L890 247.7L885 247.8L880 247.5L875 247.5L870 248.1L865 249.2L860 250.2L855 250.4L850 250.2L845 249.8L840 249.6L835 249.4L830 248.8L825 247.7L820 246.9L815 246.8L810 247.3L805 247.7L800 247.6L795 247.2L790 246.9L785 247L780.6 247L776.9 246.7L774.9 246.2L773.9 245.7L773.8 245.6L774.1 245.9L774.4 246.2L774.3 246L774.1 245.1L773.7 243.1L773.3 239.3L772.8 235L772 230L771.3 225L771 220L771.2 215L771.6 210L771.9 205L771.9 200L771.6 195L771.3 190L771.2 185L771.2 179.4L770.6 172L768.2 164.4L765.5 156.9L762.5 149.3L757.1 142.9L751.4 136.5L744.3 131.7L736.5 128.6L728.4 125.8L720.7 125.7L715 126.6L710 127.3L705 127.6L700 128L695 128.7L690 129.4L685 129.6L680 129.2L675 128.6L670 128.3L665 128.7L660 129.2L655 129.4L650 129.3L645 129.2L640 129.3L635 129.4L630 129L625 128L619.3 126.6L611.6 126.3L603.5 128.2L595.6 131.5L588.2 135.8L581 141L574.6 147.3L570.3 155.1L568.3 163.5L567.7 171.8L567.3 179.4L567.1 185L567.1 190L567.2 195L567.4 200L567.3 205L567 210L566.7 215L566.7 220L567.2 225L568.1 230L569 235L569.5 240L569.7 245L569.7 250L569.8 255L570 260L570.1 265L570 270L569.4 275L568.8 279.4L568.2 283.3L567.6 285.5L567.2 286.7L567 287.1L567.1 287.1L567.1 287L566.7 287.2L565.5 287.7L563.3 288.3L559.4 289.1L555 289.8L550 290.1L545 289.9L540 289.5L535 289.3L530 289.1L525 288.5L520 287.4L515 286.3L510 285.8L505 286.2L500 286.7L495 286.9L490 286.9L485 286.9L480 287.3L475 287.7L470 287.7L465 287.2L460 286.8L455 287L450 287.8L445 288.8L440 289.3L435 289.6L430 289.8L425 290.2L420 290.5L415 290.2L410 289.2L405 288.1L400 287.6L395 287.6L390 287.8L385 287.6L379.4 287.3L371.8 287.8L363.8 289.4L355.5 291.3L347.3 294.6L340.5 300.5L335.6 308L331.9 315.8L329.1 323.7L326.9 331.7L325.6 339.3L325.3 345L325.7 350L326.5 355L327.3 360L327.8 365L328 370L328.1 375L328.3 380L328.7 385L329 390L329.1 395L328.8 399.4L328.2 403.3L327.6 405.5L327.2 406.7L327 407L327 407L327 407L326.7 407.1L325.5 407.5L323.3 407.9L319.4 408.2L315 408.1L310 407.8L305 407.5L300 407.7L295 408L290 407.8L285 407.1L280 406.1L275 405.6L270 405.7L265 406.3L260 406.7L255 406.9L250 407.4L245 408.3L240 409.3L235 409.9L230 409.6L225 409L219.4 408.7L212 409.4L204.2 411L196.6 413.8L189.4 417.8L182.6 422.6L176.4 428.5L172.2 435.9L170.5 444L170.4 452.1L170.6 459.5L170.3 465L169.8 470L169.5 475L169.4 479.4L169.2 483.4L168.7 485.8L168.2 487.1L167.9 487.6L167.8 487.8L167.6 487.9L167.1 488.1L165.7 488.4L163.4 488.6L159.4 488.4L155 488.4L150 489L145 489.7L140 489.9L135 489.5L130 488.8L125 488.3L120 488L115 487.5L110 486.6L105 485.7L100 485.4L95 485.9L90 486.7L85 487.3L80 487.3L75 487.3L70 487.6L65 488.1L60 488.2L55 487.9L50 487.5L45 487.6L40 488.5L35 489.4L30 490L25 490L20 489.9L15 489.9L10 490L5 489.5L0 488.5L-5 487.3L-10 486.7L-15 486.8L-20 487.2L-25 487.3L-30 487L-35 486.9L-40 487.1L-45 487.4L-50 487.3L-55 486.7L-60 486.1L-65 486.1L-70 486.8L-75 487.7L-80 488.4L-85 488.7L-90 489.2L-95 489.8L-100 490.4L-105 490.4L-110 489.7L-115 488.8L-120 488.3L-125 488.4L-130 488.5L-135 488.4L-140 488.1L-145 487.9L-150 488.1L-155 488.3L-160 487.9L-165 487L-170 486L-175 485.5L-180 485.8L-185 486.2L-190 486.5L-195 486.7L-200 487.2L-205 488.2L-210 489.2L-215 489.5L-220 489.2L-225 488.6L-230 488.5L-235 488.8L-240 489.1L-245 489.1L-250 488.9L-255 489L-260 489.5L-265 489.9L-270 489.6L-275 488.7L-280 487.5L-285 486.8L-290 486.6L-295 486.4L-300 486L-305 485.7L-310 486L-315 486.8L-320 487.7L-325 488L-330 487.8L-335 487.4L-340 487.4L-345 487.8L-350 488.1Z" fill="#c8a352"/>
<path d="M327.3 286L327.7 290L328 294L328.1 298L327.9 302L327.6 306L327.3 310L327 314L327 318L326.9 322L326.9 326L326.6 330L326.2 334L371.8 334L372.4 330L372.8 326L372.8 322L372.5 318L372.1 314L371.9 310L371.8 306L372 302L372.3 298L372.5 294L372.7 290L372.7 286Z" fill="#c8a352"/>
<path d="M568.2 286L568.2 290L568.4 294L568.8 298L569.1 302L569.2 306L569 310L568.8 314L568.6 318L568.5 322L568.5 326L568.5 330L568.3 334L614.1 334L613.9 330L613.6 326L613 322L612.6 318L612.4 314L612.5 310L612.8 306L613.1 302L613.3 298L613.3 294L613.2 290L613.1 286Z" fill="#c8a352"/>
<path d="M169.1 -70L168.4 -65L167.9 -60L167.9 -55L168.3 -50L168.8 -45L169.1 -40L169.2 -35L169.1 -30L169.1 -25L169.3 -20L169.6 -15L169.7 -10L169.4 -5L169 0L168.7 5L168.8 10L169.3 15L170 20L170.6 25L170.9 30L171 35L171.2 40L171.6 45L171.9 50L172.1 55L171.8 60L171.2 65L170.6 70L170.3 75L170.3 80L170.6 85L170.8 90L170.8 95L170.6 100L170.5 105L170.6 110L170.7 115L170.8 120L170.4 125L169.7 130L168.9 135L168.3 140L168.1 145L168.2 150L168.4 155L168.5 160.6L168.8 168.1L170.7 175.9L174.3 183.2L178.1 190.3L183.7 196.3L190.5 200.6L197.2 204.8L204.7 206.9L212.2 208.6L219.4 209.9L225 209.9L230 209.4L235 209.1L240 209.3L245 209.8L250 210.2L255 210.4L260 210.6L265 211.2L270 211.9L275 212.4L280 212.1L285 211.4L290 210.6L295 210.3L300 210.1L305 209.8L310 209.3L315 209L319.5 209.1L323.6 209.6L326 210.3L327.5 210.9L328.2 211.3L328.5 211.5L328.7 211.8L329.1 212.5L329.7 214L330.4 216.4L331.2 220.5L331.7 225L332 230L331.9 235L331.7 240L331.5 245L331.4 250L331.3 255L331 260L330.4 265L329.6 270L329.1 275L329 280.6L329.8 288L331.3 295.8L333.2 303.6L337.5 310.7L342.8 317.2L349.1 322.7L356.7 325.9L364.2 328.7L372 330L379.5 329.3L385 328.8L390 328.7L395 328.6L400 328.2L405 327.9L410 328.1L415 329L420 330L425 330.6L430 330.7L435 330.7L440 330.8L445 331.1L450 331.1L455 330.8L460 330.4L465 330.4L470 330.9L475 331.5L480 331.7L485 331.3L490 330.7L495 330.4L500 330.1L505 329.6L510 328.8L515 328L520 327.8L525 328.3L530 328.9L535 329.3L540 329.3L545 329.4L550 329.7L555 330L559.4 330.1L563.5 330.1L566 330.4L567.6 330.8L568.3 331.1L568.6 331.4L568.9 331.7L569.3 332.4L569.7 334L569.9 336.5L569.4 340.6L568.7 345L568.1 350L568 355L568.1 360L568.4 365L568.5 370L568.5 375L568.6 380L568.9 385L569.5 390L570 395L570.2 400L570 405L569.6 410L569.2 415L569.2 420L569.5 425L570 430L570.2 435L570.4 440L570.5 445L570.8 450L571.4 455L572 460L572.4 465L572.2 470L571.7 475L571.1 480.5L571.1 487.8L572.4 495.5L574.1 503.3L577.4 510.8L582.7 517.3L588.6 523.6L596.1 527.3L604 529.5L612 530.7L619.4 530.1L625 529.4L630 529.3L635 529.7L640 530.1L645 529.9L650 529.5L655 529.2L660 529.1L665 529.1L670 528.7L675 528.2L680 527.9L685 528.4L690 529.3L695 530.2L700 530.6L705 530.8L710 531.1L715 531.5L719.4 531.7L723.3 531.7L725.6 531.8L727 532.1L727.6 532.3L727.7 532.3L727.8 532.4L728.1 532.9L728.6 534.2L729 536.6L728.8 540.6L728.4 545L727.9 550L727.9 555L728.3 560L729 565L729.6 570L730 575L730.1 580L730.3 585L730.7 590L731.1 595L731.4 600L731.3 605L730.9 610L730.4 615L730.2 620L730.4 625L730.8 630L731.2 635L731.4 640L731.3 645L731.3 650L731.4 655L731.6 660L731.7 665L731.4 670L730.7 675L729.9 680L729.2 685L728.9 690L729 695L729.1 700L729.1 705L728.9 710L728.8 715L728.9 720L729.3 725L729.6 730L770.2 730L769.7 725L769.5 720L769.6 715L770 710L770.5 705L770.8 700L770.9 695L771 690L771.3 685L771.8 680L772.3 675L772.3 670L771.9 665L771.2 660L770.6 655L770.2 650L770.2 645L770.2 640L770.1 635L769.8 630L769.6 625L769.6 620L769.9 615L770.2 610L770.3 605L770 600L769.4 595L768.7 590L768.3 585L768.2 580L768.3 575L768.3 570L768.2 565L768.2 560L768.4 555L768.9 550L769.7 545L770.4 539.4L770.1 532L768.4 524.3L766.5 516.5L762.9 509L757.4 502.6L751.4 496.5L743.8 492.9L735.9 490.6L728 489.3L720.6 490.2L715 491.3L710 491.7L705 491.6L700 491.5L695 491.5L690 491.5L685 491.2L680 490.5L675 489.9L670 489.9L665 490.3L660 490.6L655 490.5L650 490L645 489.6L640 489.4L635 489.2L630 488.8L625 488.1L620.6 487.7L616.8 487.6L614.5 487.5L613.2 487.4L612.8 487.3L612.7 487.3L612.6 487.3L612.3 486.9L611.8 485.7L611.3 483.4L611.1 479.4L611.2 475L611.1 470L610.7 465L609.9 460L609.1 455L608.6 450L608.5 445L608.7 440L608.9 435L608.9 430L608.8 425L608.8 420L609 415L609.3 410L609.6 405L609.6 400L609.2 395L608.7 390L608.3 385L608.4 380L608.8 375L609.3 370L609.6 365L609.8 360L610 355L610.5 350L611.1 345L611.7 339.4L611.5 331.9L609.4 324L606.8 316.3L603 308.9L596.9 303.1L590.6 297.7L583.3 294.1L575.5 292.2L567.9 290.6L560.5 290.7L555 291.6L550 292L545 291.8L540 291.4L535 291L530 290.8L525 290.3L520 289.5L515 288.7L510 288.2L505 288.4L500 289L495 289.3L490 289.3L485 289.1L480 289.2L475 289.5L470 289.6L465 289.3L460 288.9L455 289L450 289.7L445 290.6L440 291.3L435 291.5L430 291.6L425 291.8L420 292L415 291.8L410 291.1L405 290.1L400 289.6L395 289.6L390 289.9L385 290L380.6 289.8L376.6 289.3L374.2 288.8L372.8 288.4L372.2 288.1L372.1 287.9L371.9 287.8L371.6 287.2L371.1 285.8L370.6 283.4L370.5 279.4L370.8 275L371.5 270L372.1 265L372.3 260L372 255L371.5 250L371.1 245L370.8 240L370.6 235L370.4 230L369.9 225L369.3 219.5L368.4 212.2L367.5 204.5L365.1 197.1L360.7 190.5L356 184L349.7 179L342.7 175.4L335.6 172.2L327.9 170.9L320.6 170L315 168.9L310 168.1L305 167.9L300 168.1L295 168.5L290 168.7L285 168.8L280 169.4L275 170.2L270 170.9L265 171L260 170.6L255 170.2L250 170.3L245 170.7L240 170.9L235 171L230 170.9L225 171.2L220.5 171.6L216.3 171.7L213.6 171.2L211.9 170.5L211 169.9L210.5 169.5L210.2 168.9L209.8 168L209.4 166.2L209.3 163.6L209.5 159.5L209.9 155L210.1 150L210.3 145L210.7 140L211.3 135L211.9 130L212.1 125L211.9 120L211.4 115L210.8 110L210.6 105L210.6 100L210.8 95L210.9 90L210.7 85L210.5 80L210.6 75L210.8 70L211.2 65L211.3 60L211 55L210.3 50L209.5 45L208.9 40L208.7 35L208.7 30L208.6 25L208.4 20L208.2 15L208.2 10L208.6 5L209.2 0L209.7 -5L209.8 -10L209.6 -15L209.2 -20L209 -25L209 -30L209.2 -35L209.4 -40L209.5 -45L209.4 -50L209.6 -55L210.1 -60L210.8 -65L211.6 -70Z" fill="#4f3222"/>
<path d="M-350 530.4L-345 530.9L-340 531.1L-335 531.1L-330 531.1L-325 531.5L-320 531.8L-315 531.6L-310 530.8L-305 529.8L-300 529.1L-295 528.9L-290 528.8L-285 528.6L-280 528.4L-275 528.5L-270 529L-265 529.7L-260 529.9L-255 529.6L-250 529.1L-245 529L-240 529.4L-235 529.8L-230 530L-225 530.1L-220 530.5L-215 531.4L-210 532.1L-205 532.4L-200 531.9L-195 531.2L-190 530.7L-185 530.5L-180 530.3L-175 529.8L-170 529.2L-165 529.1L-160 529.5L-155 529.9L-150 529.9L-145 529.4L-140 528.8L-135 528.6L-130 528.6L-125 528.7L-120 528.5L-115 528.4L-110 528.9L-105 529.9L-100 530.9L-95 531.5L-90 531.4L-85 531.2L-80 531.2L-75 531.3L-70 531.2L-65 530.7L-60 530.2L-55 530.2L-50 530.6L-45 531.1L-40 531L-35 530.5L-30 529.9L-25 529.5L-20 529.3L-15 528.9L-10 528.2L-5 527.7L0 527.8L5 528.5L10 529.3L15 529.8L20 529.9L25 530L30 530.4L35 530.7L40 530.8L45 530.4L50 530.1L55 530.2L60 530.9L65 531.6L70 531.8L75 531.6L80 531.3L85 531.2L90 531L95 530.5L100 529.5L105 528.6L110 528.2L115 528.5L120 528.9L125 529.1L130 529L135 529L140 529.4L145 529.7L150 529.7L155 529.2L160.5 528.9L167.8 529L175.8 528.9L183.8 527.1L191.2 523.3L197.4 517.4L202.2 510.5L206.1 503.4L209.4 495.9L211.4 488.1L211.5 480.6L211 475L210.6 470L210.3 465L210.2 460.6L210.1 456.5L210.3 454L210.7 452.4L211 451.6L211.3 451.3L211.6 451L212.4 450.6L213.9 450.1L216.5 449.8L220.6 449.7L225 449.9L230 450.5L235 451.4L240 452.2L245 452.3L250 451.8L255 451.2L260 450.8L265 450.7L270 450.4L275 449.9L280 449.4L285 449.5L290 449.9L295 450.2L300 450L305 449.4L310 448.8L315 448.5L320.5 448.6L327.7 447.9L335.3 446.6L342.9 445.1L350.5 442.1L356.9 436.9L361.5 430.1L364.8 422.8L367.3 415.4L369 407.8L370 400.6L370.1 395L369.9 390L369.2 385L368.6 380L368.2 375L368.2 370L368.3 365L368.4 360L368.3 355L368.3 350L368.5 345L369 340.5L369.8 336.5L370.6 334L371.2 332.6L371.6 332L371.8 331.8L372 331.6L372.7 331.3L374.1 330.7L376.5 329.9L380.5 329.2L385 328.8L390 328.7L395 328.6L400 328.2L405 327.9L410 328.1L415 329L420 330L425 330.6L430 330.7L435 330.7L440 330.8L445 331.1L450 331.1L455 330.8L460 330.4L465 330.4L470 330.9L475 331.5L480 331.7L485 331.3L490 330.7L495 330.4L500 330.1L505 329.6L510 328.8L515 328L520 327.8L525 328.3L530 328.9L535 329.3L540 329.3L545 329.4L550 329.7L555 330L560.6 330.1L567.9 329.2L575.6 327.9L583.5 326.4L591.4 323.5L598.2 318.2L603.1 311.1L606.4 303.5L608.7 295.8L610.2 288L611 280.6L611.4 275L611.5 270L611.2 265L610.5 260L609.7 255L609.2 250L608.9 245L608.9 240L608.7 235L608.5 230L608.2 225L608.2 220L608.6 215L609.2 210L609.6 205L609.8 200L609.5 195L609.1 190L608.8 185L608.8 180.5L609.2 176.4L609.6 173.8L610.2 172.2L610.6 171.3L610.9 170.9L611.3 170.6L612.1 170L613.7 169.3L616.3 168.6L620.5 168.1L625 168.2L630 168.8L635 169.5L640 169.7L645 169.4L650 169.1L655 169.2L660 169.5L665 169.6L670 169.5L675 169.4L680 169.9L685 170.9L690 171.8L695 172.1L700 171.9L705 171.6L710 171.4L715 171.3L719.4 170.9L723.5 170.4L726 170.4L727.6 170.7L728.4 171L728.8 171.2L729.1 171.5L729.6 172.3L730.2 173.8L730.7 176.4L730.6 180.5L730.3 185L730.1 190L730.1 195L730.4 200L730.6 205L730.7 210L730.6 215L730.7 220L731 225L731.6 230L732.1 235L732.3 240.5L732.1 247.7L732.6 255.5L735 262.9L738 270.4L742.6 277.4L749.3 282.4L756.3 286.8L764.2 288.8L772.1 289.6L779.4 290.5L785 290.7L790 290.5L795 290.1L800 289.8L805 289.8L810 289.5L815 288.8L820 288L825 287.6L830 288L835 288.7L840 289.3L845 289.6L850 289.9L855 290.3L860 290.9L865 291.2L870 290.9L875 290.4L880 290.2L885 290.5L890 291L895 291.4L900 291.3L905 291.2L910 291.2L915 291.4L920 291.1L925 290.2L930 289.1L935 288.4L940 288.3L945 288.5L950 288.7L955 288.6L960 288.7L965 289.2L970 289.8L975 290.1L980 289.8L985 289.3L990 289.2L995 289.6L1000 290.2L1005 290.6L1010 290.8L1015 291.1L1020 291.6L1025 292.2L1030 292.3L1035 291.7L1040 290.8L1045 290.1L1050 289.9L1055 289.8L1060 289.5L1065 289.1L1070 288.9L1075 289.3L1080 289.7L1085 289.8L1090 289.3L1095 288.7L1100 288.3L1105 288.5L1110 288.8L1115 289L1120 289.1L1125 289.6L1130 290.5L1135 291.4L1140 291.9L1145 291.8L1150 291.3L1155 291L1160 291L1165 291L1170 290.6L1175 290.1L1180 290L1185 290.3L1190 290.8L1195 290.8L1200 290.2L1205 289.4L1210 288.9L1215 288.7L1220 288.5L1225 288.2L1230 287.9L1235 288L1240 288.8L1245 289.8L1250 290.4L1250 251.8L1245 252L1240 251.8L1235 251L1230 250L1225 249.4L1220 249.4L1215 249.7L1210 249.7L1205 249.4L1200 249.2L1195 249.4L1190 249.6L1185 249.4L1180 248.8L1175 248.2L1170 248L1165 248.5L1160 249.2L1155 249.7L1150 250L1145 250.4L1140 251.1L1135 251.8L1130 252L1125 251.5L1120 250.8L1115 250.5L1110 250.6L1105 250.8L1100 250.7L1095 250.4L1090 250.3L1085 250.5L1080 250.7L1075 250.4L1070 249.6L1065 248.6L1060 248.1L1055 248.1L1050 248.3L1045 248.4L1040 248.4L1035 248.8L1030 249.6L1025 250.5L1020 250.8L1015 250.6L1010 250.2L1005 250.2L1000 250.5L995 250.8L990 250.8L985 250.7L980 250.9L975 251.5L970 252L965 251.9L960 251.2L955 250.3L950 249.6L945 249.4L940 249.1L935 248.6L930 248.2L925 248.2L920 248.8L915 249.5L910 249.8L905 249.5L900 249.2L895 249.1L890 249.4L885 249.7L880 249.6L875 249.6L870 250.1L865 251L860 251.9L855 252.2L850 252L845 251.5L840 251.2L835 251L830 250.6L825 249.9L820 249.3L815 249.1L810 249.5L805 249.9L800 249.9L795 249.5L790 249L785 248.9L780.6 248.9L776.6 248.7L774.4 248.2L773.1 247.6L772.7 247.4L772.7 247.3L772.7 247.3L772.5 246.8L772.1 245.6L771.7 243.3L771.2 239.4L770.6 235L769.8 230L769.2 225L769 220L769.2 215L769.5 210L769.6 205L769.5 200L769.3 195L769.3 190L769.4 185L769.6 179.5L768.9 172.2L766.6 164.7L764.2 157.5L761.1 150.2L755.9 144.1L750.4 138L743.6 133.4L735.9 130.6L728.2 128.2L720.6 127.9L715 128.8L710 129.5L705 129.9L700 130.1L695 130.4L690 130.9L685 131.2L680 131L675 130.5L670 130.2L665 130.5L660 131.1L655 131.4L650 131.4L645 131.2L640 131.1L635 131.1L630 130.9L625 130.1L619.4 128.9L611.9 128.5L604 130.4L596.5 133.6L589.4 137.8L582.7 142.7L576.7 148.7L572.6 156.1L570.5 164L569.6 172L569.2 179.4L569.2 185L569.4 190L569.7 195L569.8 200L569.6 205L569.2 210L568.9 215L569 220L569.5 225L570.2 230L570.8 235L571.1 240L571.2 245L571.4 250L571.7 255L572 260L572.1 265L571.8 270L571.2 275L570.6 279.5L570.1 283.5L569.5 286L569 287.5L568.6 288.2L568.4 288.4L568.2 288.6L567.5 289L566 289.6L563.5 290.2L559.5 290.9L555 291.6L550 292L545 291.8L540 291.4L535 291L530 290.8L525 290.3L520 289.5L515 288.7L510 288.2L505 288.4L500 289L495 289.3L490 289.3L485 289.1L480 289.2L475 289.5L470 289.6L465 289.3L460 288.9L455 289L450 289.7L445 290.6L440 291.3L435 291.5L430 291.6L425 291.8L420 292L415 291.8L410 291.1L405 290.1L400 289.6L395 289.6L390 289.9L385 290L379.4 289.7L372 289.9L364.2 291.3L356.4 293.3L348.7 296.7L342.2 302.2L337.5 309.2L334 316.7L331.3 324.2L329.1 331.9L327.9 339.4L327.8 345L328.2 350L328.8 355L329.4 360L329.7 365L329.9 370L330.1 375L330.5 380L330.9 385L331.2 390L331.2 395L330.8 399.5L330.2 403.5L329.6 406L329 407.5L328.6 408.1L328.4 408.4L328.1 408.6L327.4 408.9L325.9 409.3L323.5 409.8L319.4 410.2L315 410.4L310 410.2L305 409.9L300 409.8L295 409.9L290 409.8L285 409.2L280 408.4L275 407.8L270 407.9L265 408.4L260 409L255 409.3L250 409.6L245 410.2L240 411L235 411.5L230 411.4L225 410.8L219.5 410.4L212.2 411.1L204.6 413L197.4 415.7L190.5 419.4L184 424L178.2 429.7L174.3 436.8L172.5 444.5L172.2 452.3L172.1 459.5L171.8 465L171.6 470L171.5 475L171.5 479.5L171.2 483.6L170.6 486.2L169.9 487.9L169.4 488.7L169.1 489.1L168.7 489.4L167.8 489.8L166.2 490.3L163.6 490.6L159.5 490.5L155 490.5L150 490.9L145 491.5L140 491.8L135 491.5L130 490.8L125 490.2L120 489.8L115 489.5L110 488.9L105 488.2L100 487.9L95 488.2L90 488.9L85 489.5L80 489.6L75 489.4L70 489.4L65 489.7L60 490L55 489.8L50 489.6L45 489.6L40 490.3L35 491.2L30 491.9L25 492L20 491.7L15 491.6L10 491.5L5 491.2L0 490.5L-5 489.5L-10 488.9L-15 489L-20 489.4L-25 489.6L-30 489.5L-35 489.2L-40 489.1L-45 489.3L-50 489.3L-55 488.8L-60 488.3L-65 488.2L-70 488.8L-75 489.7L-80 490.5L-85 490.8L-90 491L-95 491.4L-100 491.9L-105 492L-110 491.4L-115 490.7L-120 490.2L-125 490.2L-130 490.5L-135 490.6L-140 490.4L-145 490.1L-150 490.1L-155 490.2L-160 489.9L-165 489.2L-170 488.2L-175 487.8L-180 487.9L-185 488.4L-190 488.8L-195 489.1L-200 489.4L-205 490.1L-210 490.8L-215 491.2L-220 490.9L-225 490.4L-230 490.2L-235 490.5L-240 490.9L-245 491.1L-250 491L-255 491L-260 491.3L-265 491.6L-270 491.5L-275 490.7L-280 489.6L-285 488.9L-290 488.7L-295 488.6L-300 488.5L-305 488.3L-310 488.4L-315 489L-320 489.7L-325 490L-330 489.8L-335 489.3L-340 489.2L-345 489.5L-350 490Z" fill="#4f3222"/>
<path d="M329.3 286L329.6 290L329.8 294L329.7 298L329.6 302L329.4 306L329.3 310L329.3 314L329.3 318L329.3 322L329.2 326L328.9 330L328.4 334L370 334L370.5 330L370.8 326L370.7 322L370.5 318L370.3 314L370.2 310L370.2 306L370.4 302L370.5 298L370.6 294L370.5 290L370.4 286Z" fill="#4f3222"/>
<path d="M570.1 286L570.2 290L570.4 294L570.6 298L570.7 302L570.6 306L570.5 310L570.3 314L570.3 318L570.4 322L570.5 326L570.5 330L570.3 334L612 334L611.8 330L611.4 326L611 322L610.7 318L610.6 314L610.7 310L610.8 306L610.9 302L610.9 298L610.8 294L610.7 290L610.7 286Z" fill="#4f3222"/>
<path d="M171.7 -70L171 -65L170.7 -60L170.7 -55L171.1 -50L171.4 -45L171.5 -40L171.5 -35L171.6 -30L171.9 -25L172.3 -20L172.6 -15L172.6 -10L172.2 -5L171.8 0L171.6 5L171.8 10L172.3 15L172.7 20L173 25L173.2 30L173.4 35L173.7 40L174.2 45L174.6 50L174.7 55L174.3 60L173.7 65L173.2 70L173 75L173 80L173.1 85L173.1 90L172.9 95L172.7 100L172.7 105L173 110L173.3 115L173.3 120L172.9 125L172.2 130L171.6 135L171.2 140L171.1 145L171.1 150L171.1 155L170.9 160.5L171.3 167.8L173.3 175.3L176.6 182.2L180.2 189L185.5 194.5L191.8 198.7L198.1 202.6L205.2 204.8L212.5 206.1L219.5 207.1L225 207.2L230 206.8L235 206.4L240 206.4L245 206.9L250 207.5L255 207.9L260 208.1L265 208.5L270 209.1L275 209.5L280 209.4L285 208.7L290 207.9L295 207.5L300 207.4L305 207.4L310 207.1L315 206.8L319.5 206.7L323.8 207.2L326.6 207.9L328.5 208.6L329.6 209.2L330.3 209.7L330.8 210.4L331.5 211.5L332.2 213.3L333 216.2L333.7 220.5L334 225L334.1 230L334 235L333.9 240L334 245L334.1 250L334 255L333.5 260L332.8 265L332.1 270L331.6 275L331.6 280.5L332.3 287.7L333.4 295.2L335.4 302.7L339.6 309.3L344.5 315.5L350.5 320.7L357.7 323.7L364.8 326.2L372.3 327.5L379.5 326.9L385 326.2L390 325.9L395 325.9L400 325.8L405 325.6L410 325.7L415 326.4L420 327.3L425 328L430 328.1L435 327.9L440 327.8L445 328L450 328.2L455 328.1L460 327.9L465 327.8L470 328.2L475 328.9L480 329.2L485 328.9L490 328.2L495 327.6L500 327.3L505 327L510 326.4L515 325.8L520 325.5L525 325.8L530 326.5L535 326.9L540 327L545 326.8L550 326.8L555 327.1L559.5 327.2L563.8 327.4L566.7 327.8L568.6 328.3L569.8 328.9L570.5 329.5L571.1 330.2L571.7 331.4L572.2 333.4L572.4 336.2L572 340.5L571.4 345L571 350L571 355L571 360L571.1 365L571 370L570.9 375L571.1 380L571.6 385L572.3 390L572.8 395L572.9 400L572.7 405L572.4 410L572.3 415L572.4 420L572.6 425L572.8 430L572.8 435L572.7 440L572.9 445L573.3 450L574 455L574.6 460L574.7 465L574.5 470L574.1 475L573.7 480.5L573.9 487.5L574.9 494.9L576.4 502.3L579.6 509.3L584.6 515.4L590.2 521.2L597.2 524.7L604.8 526.6L612.3 527.9L619.5 527.6L625 527L630 526.9L635 527.3L640 527.6L645 527.6L650 527.1L655 526.6L660 526.3L665 526.3L670 526.1L675 525.8L680 525.5L685 525.8L690 526.7L695 527.6L700 528.1L705 528.2L710 528.2L715 528.4L719.5 528.6L723.6 528.8L726.3 529.1L728.1 529.5L729.1 529.9L729.7 530.3L730.2 530.8L730.8 531.8L731.5 533.5L731.8 536.3L731.6 540.5L731.1 545L730.8 550L730.9 555L731.3 560L731.8 565L732.1 570L732.3 575L732.6 580L732.9 585L733.5 590L734 595L734.2 600L734 605L733.5 610L733.1 615L733 620L733.2 625L733.4 630L733.5 635L733.5 640L733.4 645L733.5 650L733.8 655L734.1 660L734.2 665L733.8 670L733.1 675L732.4 680L731.9 685L731.8 690L731.7 695L731.6 700L731.4 705L731.2 710L731.2 715L731.5 720L732 725L732.3 730L767.7 730L767.4 725L767.3 720L767.5 715L767.7 710L767.9 705L767.9 700L767.9 695L768.1 690L768.6 685L769.2 680L769.5 675L769.5 670L769 665L768.5 660L768.1 655L767.8 650L767.7 645L767.5 640L767.2 635L766.8 630L766.6 625L766.8 620L767.2 615L767.5 610L767.5 605L767.2 600L766.7 595L766.3 590L766.1 585L766.1 580L766 575L765.8 570L765.6 565L765.5 560L765.9 555L766.5 550L767.2 545L767.8 539.5L767.4 532.3L766.1 524.9L764.4 517.4L760.8 510.4L755.7 504.3L749.9 498.7L742.8 495.2L735.3 493.3L727.7 492.1L720.5 492.7L715 493.7L710 494.2L705 494.2L700 493.9L695 493.7L690 493.7L685 493.6L680 493.2L675 492.7L670 492.6L665 492.9L660 493.4L655 493.4L650 492.9L645 492.2L640 491.8L635 491.7L630 491.4L625 490.9L620.5 490.6L616.4 490.4L613.8 490.2L612.1 490L611.2 489.7L610.6 489.4L610.1 489L609.5 488.1L608.9 486.4L608.5 483.7L608.5 479.5L608.6 475L608.5 470L607.9 465L607.2 460L606.5 455L606.1 450L606.1 445L606.2 440L606.1 435L606 430L605.9 425L606.1 420L606.5 415L607 410L607.2 405L607.1 400L606.7 395L606.3 390L606.2 385L606.3 380L606.6 375L606.9 370L606.9 365L607 360L607.3 355L607.9 350L608.6 345L609.2 339.5L608.8 332.2L606.9 324.7L604.6 317.3L600.9 310.3L595.2 304.8L589.3 299.7L582.3 296.3L574.9 294.6L567.6 293.3L560.5 293.3L555 294.1L550 294.6L545 294.5L540 294L535 293.4L530 293.1L525 292.8L520 292.3L515 291.6L510 291.1L505 291.2L500 291.7L495 292.2L490 292.2L485 291.9L480 291.7L475 291.8L470 291.9L465 291.8L460 291.6L455 291.6L450 292.2L445 293.1L440 293.9L435 294.2L430 294.1L425 294.1L420 294.1L415 294.1L410 293.6L405 292.8L400 292.3L395 292.3L390 292.6L385 292.9L380.5 292.8L376.2 292.2L373.5 291.5L371.8 290.8L370.7 290.3L370.2 289.8L369.7 289.3L369.1 288.3L368.4 286.5L367.8 283.8L367.7 279.5L368.2 275L368.8 270L369.2 265L369.2 260L369 255L368.7 250L368.5 245L368.4 240L368.2 235L367.8 230L367.1 225L366.5 219.5L365.8 212.5L364.9 205.2L362.4 198.2L358.4 192L354.1 185.9L348.2 181.3L341.6 178L334.9 174.8L327.6 173.3L320.5 172.6L315 171.7L310 170.9L305 170.5L300 170.8L295 171.3L290 171.6L285 171.8L280 172L275 172.6L270 173.2L265 173.4L260 173L255 172.6L250 172.6L245 173L240 173.5L235 173.7L230 173.7L225 173.8L220.4 174.1L216 174.1L213 173.5L210.9 172.7L209.7 171.9L208.9 171.1L208.3 170.2L207.8 168.8L207.3 166.8L207.1 163.8L207.1 159.5L207.2 155L207.3 150L207.5 145L208.1 140L208.8 135L209.3 130L209.4 125L209.1 120L208.7 115L208.4 110L208.2 105L208.3 100L208.2 95L208 90L207.6 85L207.5 80L207.7 75L208 70L208.4 65L208.4 60L208 55L207.4 50L206.9 45L206.6 40L206.5 35L206.3 30L206 25L205.6 20L205.4 15L205.6 10L206.1 5L206.7 0L207.1 -5L207.2 -10L207 -15L206.8 -20L206.8 -25L207 -30L207.2 -35L207.1 -40L206.9 -45L206.8 -50L207 -55L207.6 -60L208.3 -65L208.9 -70Z" fill="#6e472f"/>
<path d="M-350 527.6L-345 528.1L-340 528.6L-335 528.7L-330 528.7L-325 528.8L-320 529L-315 528.9L-310 528.2L-305 527.2L-300 526.5L-295 526.2L-290 526.3L-285 526.4L-280 526.3L-275 526.2L-270 526.5L-265 527L-260 527.2L-255 527L-250 526.5L-245 526.2L-240 526.5L-235 527L-230 527.5L-225 527.7L-220 528L-215 528.6L-210 529.3L-205 529.6L-200 529.2L-195 528.5L-190 527.9L-185 527.7L-180 527.6L-175 527.4L-170 527L-165 526.8L-160 527L-155 527.4L-150 527.5L-145 527L-140 526.3L-135 525.8L-130 525.8L-125 526L-120 526.1L-115 526.1L-110 526.4L-105 527.2L-100 528.1L-95 528.7L-90 528.8L-85 528.4L-80 528.2L-75 528.3L-70 528.4L-65 528.2L-60 527.8L-55 527.7L-50 528L-45 528.5L-40 528.6L-35 528.1L-30 527.4L-25 526.8L-20 526.5L-15 526.3L-10 525.9L-5 525.4L0 525.4L5 525.9L10 526.8L15 527.4L20 527.5L25 527.3L30 527.4L35 527.7L40 527.9L45 527.7L50 527.5L55 527.6L60 528.2L65 528.9L70 529.3L75 529.1L80 528.7L85 528.4L90 528.2L95 527.8L100 527L105 526.2L110 525.8L115 526L120 526.5L125 526.8L130 526.7L135 526.6L140 526.6L145 526.8L150 526.9L155 526.6L160.5 526.3L167.5 526.2L175.1 526.2L182.8 524.7L189.8 521.1L195.6 515.6L200.1 509.2L203.8 502.4L206.7 495.3L208.3 487.8L208.4 480.5L208.1 475L208 470L207.9 465L207.7 460.5L207.5 456.2L207.7 453.3L208.1 451.3L208.7 450L209.2 449.2L210 448.6L211.3 448L213.3 447.5L216.2 447.2L220.5 447.3L225 447.5L230 447.9L235 448.6L240 449.3L245 449.5L250 449L255 448.4L260 448L265 447.9L270 447.9L275 447.6L280 447.2L285 447.1L290 447.4L295 447.7L300 447.6L305 447L310 446.2L315 445.8L320.4 445.8L327.5 445.5L334.7 444.4L341.9 442.6L348.8 439.6L354.7 434.7L359.1 428.4L362.2 421.7L364.5 414.7L366.3 407.5L367.3 400.5L367.4 395L367.1 390L366.6 385L366.2 380L366.1 375L366.1 370L366.1 365L365.9 360L365.7 355L365.7 350L366 345L366.6 340.5L367.5 336.2L368.3 333.5L369.1 331.7L369.7 330.7L370.2 330.2L370.7 329.7L371.7 329.1L373.5 328.4L376.2 327.6L380.5 326.7L385 326.2L390 325.9L395 325.9L400 325.8L405 325.6L410 325.7L415 326.4L420 327.3L425 328L430 328.1L435 327.9L440 327.8L445 328L450 328.2L455 328.1L460 327.9L465 327.8L470 328.2L475 328.9L480 329.2L485 328.9L490 328.2L495 327.6L500 327.3L505 327L510 326.4L515 325.8L520 325.5L525 325.8L530 326.5L535 326.9L540 327L545 326.8L550 326.8L555 327.1L560.5 327.3L567.6 326.6L574.9 325.3L582.4 323.8L589.7 321L596.1 316.1L600.7 309.5L603.8 302.4L605.8 295.1L607.2 287.6L608.2 280.5L608.6 275L608.6 270L608.2 265L607.6 260L607.1 255L606.8 250L606.7 245L606.5 240L606.1 235L605.7 230L605.4 225L605.6 220L606.1 215L606.6 210L607 205L607.1 200L606.9 195L606.7 190L606.7 185L606.8 180.5L607.1 176.2L607.6 173.3L608.2 171.3L608.7 170.1L609.3 169.3L610 168.7L611.2 167.9L613.2 167.2L616.1 166.5L620.4 166L625 165.9L630 166.3L635 166.9L640 167.2L645 166.9L650 166.5L655 166.3L660 166.5L665 166.8L670 166.9L675 167L680 167.3L685 168.1L690 169L695 169.4L700 169.3L705 168.8L710 168.4L715 168.3L719.5 168.1L723.7 167.9L726.6 168L728.6 168.4L729.8 168.8L730.6 169.4L731.3 170.1L732 171.2L732.8 173.2L733.2 176.1L733.3 180.5L733.1 185L733 190L733.2 195L733.3 200L733.3 205L733.1 210L732.9 215L733.1 220L733.5 225L734.1 230L734.5 235L734.5 240.4L734.3 247.5L735.2 254.8L737.5 261.8L740.3 268.9L744.7 275.3L750.9 280L757.5 284.1L764.8 286.3L772.4 287.1L779.5 287.9L785 288.3L790 288.2L795 287.7L800 287.2L805 287L810 286.8L815 286.3L820 285.6L825 285.2L830 285.4L835 286.1L840 286.9L845 287.2L850 287.3L855 287.5L860 287.9L865 288.2L870 288.1L875 287.7L880 287.5L885 287.7L890 288.3L895 288.9L900 288.9L905 288.7L910 288.5L915 288.5L920 288.3L925 287.7L930 286.7L935 286L940 285.8L945 286.1L950 286.4L955 286.5L960 286.4L965 286.6L970 287L975 287.3L980 287.1L985 286.7L990 286.4L995 286.7L1000 287.4L1005 288L1010 288.4L1015 288.5L1020 288.9L1025 289.3L1030 289.4L1035 289L1040 288.1L1045 287.4L1050 287.1L1055 287.2L1060 287.2L1065 287L1070 286.7L1075 286.8L1080 287.1L1085 287.2L1090 286.8L1095 286.1L1100 285.6L1105 285.7L1110 286.1L1115 286.5L1120 286.8L1125 287.1L1130 287.7L1135 288.6L1140 289.1L1145 289L1150 288.5L1155 288.1L1160 288.1L1165 288.2L1170 288.1L1175 287.9L1180 287.7L1185 287.8L1190 288.2L1195 288.3L1200 287.8L1205 286.9L1210 286.2L1215 285.9L1220 285.9L1225 285.8L1230 285.6L1235 285.7L1240 286.3L1245 287.2L1250 287.8L1250 254.1L1245 254.2L1240 254.1L1235 253.5L1230 252.7L1225 252.1L1220 252.1L1215 252.4L1210 252.6L1205 252.5L1200 252.1L1195 252L1190 252L1185 251.9L1180 251.5L1175 250.9L1170 250.6L1165 251L1160 251.7L1155 252.5L1150 252.8L1145 253.1L1140 253.5L1135 254L1130 254.2L1125 253.9L1120 253.3L1115 252.9L1110 253L1105 253.3L1100 253.5L1095 253.4L1090 253.2L1085 253.1L1080 253.2L1075 253L1070 252.3L1065 251.4L1060 250.7L1055 250.7L1050 251L1045 251.3L1040 251.4L1035 251.6L1030 252.1L1025 252.8L1020 253.2L1015 253.1L1010 252.7L1005 252.5L1000 252.7L995 253.2L990 253.5L985 253.6L980 253.6L975 254L970 254.4L965 254.4L960 253.8L955 252.9L950 252.1L945 251.8L940 251.8L935 251.6L930 251.3L925 251.2L920 251.5L915 252.1L910 252.4L905 252.2L900 251.7L895 251.5L890 251.7L885 252.1L880 252.3L875 252.4L870 252.7L865 253.4L860 254.3L855 254.7L850 254.5L845 254L840 253.5L835 253.3L830 253.1L825 252.7L820 252.2L815 252L810 252.2L805 252.6L800 252.8L795 252.4L790 251.7L785 251.3L780.5 251.3L776.4 251.1L773.7 250.7L772.1 250L771.3 249.5L770.9 249.1L770.6 248.7L770.2 247.8L769.7 246.2L769.1 243.6L768.5 239.5L767.8 235L767.1 230L766.7 225L766.6 220L766.7 215L766.7 210L766.6 205L766.5 200L766.4 195L766.6 190L767 185L767.2 179.5L766.4 172.4L764.4 165.3L762.3 158.3L759.2 151.5L754.3 145.7L749 140L742.6 135.7L735.3 133.1L727.8 131.1L720.5 130.6L715 131.4L710 132.2L705 132.7L700 132.7L695 132.8L690 133.1L685 133.4L680 133.4L675 133L670 132.7L665 132.9L660 133.5L655 134.1L650 134.2L645 134L640 133.6L635 133.5L630 133.3L625 132.7L619.5 131.7L612.2 131.3L604.6 133L597.6 136.2L591 140.1L584.7 144.7L579.2 150.4L575.3 157.2L573 164.7L571.9 172.3L571.7 179.5L572 185L572.4 190L572.7 195L572.7 200L572.4 205L572 210L571.8 215L572 220L572.5 225L572.9 230L573.2 235L573.4 240L573.5 245L573.9 250L574.3 255L574.7 260L574.7 265L574.3 270L573.7 275L573.2 279.5L572.7 283.8L572.1 286.6L571.5 288.5L570.9 289.6L570.3 290.3L569.6 290.9L568.5 291.5L566.6 292.1L563.8 292.8L559.5 293.4L555 294.1L550 294.6L545 294.5L540 294L535 293.4L530 293.1L525 292.8L520 292.3L515 291.6L510 291.1L505 291.2L500 291.7L495 292.2L490 292.2L485 291.9L480 291.7L475 291.8L470 291.9L465 291.8L460 291.6L455 291.6L450 292.2L445 293.1L440 293.9L435 294.2L430 294.1L425 294.1L420 294.1L415 294.1L410 293.6L405 292.8L400 292.3L395 292.3L390 292.6L385 292.9L379.5 292.7L372.3 292.6L364.8 293.6L357.4 295.7L350.3 299.1L344.3 304.3L339.8 310.8L336.5 317.8L333.9 324.9L331.8 332.2L330.8 339.5L330.8 345L331.2 350L331.6 355L331.9 360L332.1 365L332.3 370L332.7 375L333.3 380L333.8 385L334 390L333.8 395L333.4 399.5L332.9 403.8L332.2 406.7L331.5 408.5L330.8 409.6L330.3 410.3L329.6 410.8L328.4 411.3L326.6 411.8L323.8 412.4L319.5 412.9L315 413.2L310 413.1L305 412.8L300 412.5L295 412.4L290 412.3L285 411.9L280 411.2L275 410.5L270 410.5L265 411L260 411.7L255 412.1L250 412.4L245 412.7L240 413.2L235 413.7L230 413.7L225 413.3L219.5 412.8L212.4 413.4L205.3 415.5L198.5 418.3L192.1 421.7L186 426L180.7 431.4L177 438L175.1 445.2L174.5 452.5L174.3 459.6L174.2 465L174.2 470L174.2 475L174.3 479.6L173.8 483.9L173.1 486.9L172.2 488.8L171.4 490L170.8 490.8L170 491.4L168.7 492L166.8 492.6L163.9 493.2L159.5 493.3L155 493.2L150 493.5L145 494L140 494.4L135 494.2L130 493.5L125 492.7L120 492.2L115 492L110 491.7L105 491.2L100 490.8L95 491L90 491.6L85 492.2L80 492.4L75 492.1L70 491.9L65 492L60 492.2L55 492.3L50 492.3L45 492.3L40 492.8L35 493.7L30 494.4L25 494.6L20 494.3L15 493.9L10 493.7L5 493.5L0 493.1L-5 492.4L-10 491.8L-15 491.7L-20 492.1L-25 492.5L-30 492.4L-35 492L-40 491.7L-45 491.6L-50 491.7L-55 491.5L-60 491.1L-65 490.9L-70 491.3L-75 492.2L-80 493.1L-85 493.5L-90 493.6L-95 493.8L-100 494L-105 494.2L-110 493.9L-115 493.3L-120 492.8L-125 492.8L-130 493.2L-135 493.5L-140 493.4L-145 493L-150 492.7L-155 492.6L-160 492.4L-165 491.9L-170 491L-175 490.5L-180 490.5L-185 491.1L-190 491.7L-195 492L-200 492.2L-205 492.5L-210 493.1L-215 493.5L-220 493.4L-225 492.9L-230 492.6L-235 492.8L-240 493.4L-245 493.8L-250 493.9L-255 493.8L-260 493.9L-265 494L-270 493.9L-275 493.3L-280 492.3L-285 491.5L-290 491.2L-295 491.4L-300 491.5L-305 491.4L-310 491.3L-315 491.6L-320 492.2L-325 492.5L-330 492.4L-335 491.9L-340 491.6L-345 491.8L-350 492.4Z" fill="#6e472f"/>
<path d="M331.8 286L332 290L332 294L331.9 298L331.8 302L331.7 306L331.9 310L332 314L332.2 318L332.2 322L332 326L331.6 330L331.2 334L367.6 334L368 330L368.1 326L368.1 322L367.9 318L367.9 314L368 310L368.1 306L368.2 302L368.2 298L368.1 294L367.8 290L367.6 286Z" fill="#6e472f"/>
<path d="M572.9 286L572.9 290L573 294L573 298L572.8 302L572.7 306L572.5 310L572.5 314L572.7 318L572.9 322L573.1 326L573.1 330L572.8 334L609.3 334L609 330L608.7 326L608.4 322L608.3 318L608.3 314L608.3 310L608.3 306L608.2 302L607.9 298L607.7 294L607.6 290L607.8 286Z" fill="#6e472f"/>
<path d="M174.7 -70L174.7 -65L174.6 -60L174.6 -55L175 -50L175.8 -45L176.7 -40L177.3 -35L177.5 -30L177.3 -25L177 -20L176.8 -15L176.9 -10L176.8 -5L176.5 0L176.1 5L175.6 10L175.5 15L175.8 20L176.3 25L176.7 30L176.6 35L176.2 40L175.7 45L175.3 50L175.1 55L174.9 60L174.5 65L173.9 70L173.3 75L172.9 80L173.1 85L173.7 90L174.3 95L174.7 100L174.7 105L174.6 110L174.7 115L174.9 120L175.1 125L175.2 130L174.9 135L174.5 140L174.3 145L174.6 150L175.3 155L176.1 160.4L177.2 167.2L178.4 174L181 180.3L184.8 185.9L188.5 191.5L193.5 196.2L199.4 199.6L205.6 203.2L212.5 205.6L219.5 206.1L225 206.2L230 206.5L235 206.5L240 206L245 205.2L250 204.6L255 204.6L260 205L265 205.2L270 205L275 204.6L280 204.3L285 204.3L290 204.1L295 203.4L300 202.5L305 202.1L310 202.3L315 203.1L319.6 203.8L324.1 204.3L327.3 205L329.6 205.9L331.1 206.9L332.1 207.9L332.8 209.1L333.3 210.7L333.8 213L334.1 216L334.4 220.4L334.8 225L335.3 230L335.4 235L335.1 240L334.5 245L334 250L333.7 255L333.7 260L333.8 265L333.7 270L333.5 275L333.4 280.5L334.5 287.5L337 294.3L339.8 300.8L343.2 307L348.3 311.7L353.8 315.7L359.4 319.7L365.9 321.9L372.8 323.5L379.6 324.9L385 325.1L390 324.8L395 324.3L400 324.3L405 324.8L410 325.4L415 325.7L420 325.8L425 326L430 326.5L435 326.9L440 326.7L445 325.7L450 324.6L455 324L460 323.8L465 323.7L470 323.4L475 323.1L480 323.2L485 323.7L490 324.2L495 324.3L500 323.8L505 323.2L510 323.1L515 323.5L520 323.9L525 324.2L530 324.4L535 324.9L540 325.9L545 326.8L550 327L555 326.6L559.6 326L564 325.8L567 326.3L569.2 327L570.6 327.8L571.5 328.5L572.4 329.3L573.3 330.7L574.3 332.8L575.1 335.9L575.4 340.4L575.1 345L574.8 350L574.6 355L574.8 360L575.5 365L576.3 370L576.9 375L577.1 380L577.1 385L577.2 390L577.3 395L577.5 400L577.5 405L577 410L576.3 415L575.6 420L575.2 425L575.4 430L575.7 435L575.9 440L575.9 445L575.6 450L575.4 455L575.4 460L575.5 465L575.5 470L575 475L574.2 480.4L573.6 487.6L574.9 494.9L577.6 501.8L580.9 508.5L585.9 514.1L592.3 517.9L598.7 521.3L605.7 522.9L612.9 522.7L619.6 522.5L625 522.7L630 522.8L635 522.8L640 523L645 523.7L650 524.7L655 525.5L660 525.5L665 525.1L670 524.9L675 525L680 525.4L685 525.5L690 525.4L695 525.4L700 525.8L705 526.5L710 526.7L715 526.3L719.6 525.4L724.1 524.8L727.3 525.1L729.7 525.8L731.3 526.6L732.5 527.5L733.4 528.6L734.4 530.2L735.3 532.6L736.1 535.8L736.5 540.4L736.4 545L736.1 550L735.8 555L735.8 560L736.2 565L736.9 570L737.4 575L737.5 580L737.2 585L736.8 590L736.4 595L736.1 600L735.9 605L735.5 610L734.9 615L734.2 620L733.7 625L733.8 630L734.2 635L734.7 640L734.9 645L734.8 650L734.5 655L734.3 660L734.4 665L734.5 670L734.4 675L734.1 680L733.6 685L733.3 690L733.5 695L734.2 700L735 705L735.6 710L736 715L736.1 720L736.3 725L736.6 730L764.1 730L764.3 725L764.1 720L763.5 715L762.9 710L762.6 705L762.7 700L763.1 695L763.4 690L763.6 685L763.7 680L764 675L764.6 670L765.5 665L766.1 660L766.3 655L766.1 650L765.6 645L765.3 640L765.3 635L765.5 630L765.6 625L765.6 620L765.4 615L765.3 610L765.6 605L766.1 600L766.6 595L766.6 590L766.2 585L765.5 580L764.8 575L764.4 570L764.2 565L764 560L763.6 555L763.1 550L762.8 545L762.9 539.6L763.2 532.8L762.5 525.8L759.9 519.3L756.7 513.1L753 507L747.4 502.5L741.2 498.9L734.6 495.9L727.4 495.1L720.4 495.2L715 494.8L710 494.2L705 493.9L700 494L695 494.2L690 494.2L685 494.1L680 494.5L675 495.4L670 496.6L665 497.3L660 497.4L655 497L650 496.8L645 496.8L640 496.7L635 496.2L630 495.5L625 495.2L620.4 495.5L615.8 495.8L612.6 495.3L610.2 494.4L608.7 493.4L607.7 492.3L607 491L606.5 489.4L606.1 487.1L605.8 484L605.7 479.6L605.9 475L606.1 470L606.5 465L606.9 460L607 455L606.6 450L605.9 445L605.2 440L604.8 435L604.8 430L604.9 425L605 420L604.8 415L604.6 410L604.5 405L604.7 400L605 395L605.1 390L604.7 385L603.9 380L603.1 375L602.6 370L602.5 365L602.6 360L602.8 355L602.8 350L602.8 345L603 339.6L603.4 332.8L603.2 325.6L601.1 318.8L597.8 312.4L594 306L588.4 301L581.7 297.7L574.8 295L567.5 294.4L560.4 295.3L555 295.7L550 295.6L545 295.4L540 295.5L535 295.8L530 296L525 295.8L520 295.7L515 296.1L510 296.9L505 297.6L500 297.7L495 297.1L490 296.4L485 296L480 295.7L475 295.1L470 294.3L465 293.6L460 293.6L455 294.1L450 294.7L445 294.9L440 294.6L435 294.4L430 294.5L425 294.7L420 294.7L415 294.4L410 294.3L405 294.8L400 295.8L395 296.8L390 297.3L385 297.3L380.4 297.2L375.7 297L372.3 296.6L369.7 295.7L367.8 294.7L366.5 293.5L365.5 292L364.8 290.1L364.2 287.6L363.8 284.2L363.6 279.6L363.4 275L363.3 270L363.6 265L364.2 260L365.2 255L365.9 250L366.3 245L366.3 240L366.1 235L366 230L366.1 225L366.1 219.5L365.4 212.6L363.3 205.6L360.9 198.9L357.7 192.4L352.5 187.5L346.6 183.7L340.6 180.3L333.9 178.7L327.1 177.5L320.4 176.1L315 175.6L310 175.8L305 176.2L300 176.3L295 176.1L290 175.8L285 175.7L280 175.7L275 175.4L270 174.5L265 173.5L260 172.9L255 173.1L250 173.7L245 174.1L240 174.4L235 174.7L230 175.3L225 176.1L220.4 176.5L215.8 176.1L212.6 175.2L210.3 174.2L208.7 173.3L207.5 172.5L206.5 171.4L205.4 169.9L204.2 167.6L203.1 164.3L202.5 159.7L202.4 155L202.6 150L202.8 145L202.9 140L202.9 135L203.1 130L203.6 125L204.4 120L205 115L205.3 110L205.1 105L204.7 100L204.4 95L204.4 90L204.7 85L205 80L205.2 75L205.1 70L205.2 65L205.6 60L206.3 55L206.9 50L207.2 45L206.9 40L206.3 35L205.7 30L205.3 25L205.1 20L205 15L204.7 10L204.2 5L203.8 0L203.8 -5L204.1 -10L204.6 -15L204.9 -20L204.7 -25L204.2 -30L203.6 -35L203.2 -40L203.1 -45L203.1 -50L202.9 -55L202.6 -60L202.3 -65L202.4 -70Z" fill="#8d6041"/>
<path d="M-350 524.6L-345 523.7L-340 523.3L-335 523.6L-330 524.1L-325 524.2L-320 523.9L-315 523.6L-310 523.6L-305 523.7L-300 523.6L-295 523.1L-290 522.7L-285 522.9L-280 523.8L-275 524.8L-270 525.5L-265 525.8L-260 526L-255 526.3L-250 526.6L-245 526.5L-240 525.8L-235 525L-230 524.7L-225 524.9L-220 525.3L-215 525.3L-210 524.9L-205 524.6L-200 524.6L-195 524.6L-190 524.1L-185 523.2L-180 522.3L-175 522.1L-170 522.5L-165 523.2L-160 523.7L-155 523.9L-150 524.3L-145 525.1L-140 525.7L-135 525.9L-130 525.4L-125 524.9L-120 524.8L-115 525.3L-110 525.8L-105 525.9L-100 525.8L-95 525.8L-90 526.1L-85 526.3L-80 525.8L-75 524.7L-70 523.6L-65 523L-60 523L-55 523.1L-50 523L-45 522.9L-40 523.2L-35 523.8L-30 524.5L-25 524.6L-20 524.2L-15 523.8L-10 523.8L-5 524.3L0 524.8L5 525L10 525.2L15 525.7L20 526.5L25 527.1L30 527L35 526.3L40 525.4L45 524.9L50 524.7L55 524.4L60 523.9L65 523.5L70 523.5L75 524L80 524.4L85 524.3L90 523.7L95 523.1L100 523L105 523.2L110 523.3L115 523.3L120 523.4L125 524.1L130 525.2L135 526.2L140 526.6L145 526.3L150 526L155 525.9L160.4 525.9L167.4 525.1L174.4 523.2L181.2 521.1L187.9 518.2L193.6 513.6L197.7 507.5L200.4 500.9L202.4 494.2L204.2 487.3L205.8 480.4L206.5 475L206.7 470L206.6 465L206.4 460.5L206.5 456.1L207 453.1L207.6 451.1L208.1 449.7L208.7 448.7L209.5 447.9L210.8 446.9L212.9 445.9L215.9 445.1L220.4 444.9L225 445.3L230 445.6L235 445.5L240 445.2L245 445L250 444.9L255 444.8L260 444.1L265 443.1L270 442.3L275 442.2L280 442.7L285 443.2L290 443.5L295 443.7L300 444.2L305 444.9L310 445.5L315 445.4L320.4 444.9L327.3 444.2L334.5 443.5L341.6 442.1L348.5 439.2L354.6 434.6L359 428.4L362 421.6L364 414.6L365 407.4L365.3 400.4L365.5 395L366 390L366.4 385L366.4 380L366 375L365.2 370L364.5 365L364.1 360L363.9 355L363.7 350L363.4 345L363 340.4L362.9 335.7L363.5 332.3L364.5 329.8L365.7 328L366.8 326.8L368.2 325.9L370.1 325.2L372.6 324.7L375.9 324.6L380.4 325L385 325.1L390 324.8L395 324.3L400 324.3L405 324.8L410 325.4L415 325.7L420 325.8L425 326L430 326.5L435 326.9L440 326.7L445 325.7L450 324.6L455 324L460 323.8L465 323.7L470 323.4L475 323.1L480 323.2L485 323.7L490 324.2L495 324.3L500 323.8L505 323.2L510 323.1L515 323.5L520 323.9L525 324.2L530 324.4L535 324.9L540 325.9L545 326.8L550 327L555 326.6L560.4 325.9L567.4 325L574.5 323.6L581.3 321.2L587.7 318L593.5 313.5L598.1 307.8L601.1 301.2L603.2 294.4L604.5 287.3L604.9 280.4L605.1 275L605.5 270L606.2 265L606.9 260L607.2 255L607 250L606.4 245L605.8 240L605.5 235L605.4 230L605.2 225L604.9 220L604.4 215L604.1 210L604 205L604.4 200L604.8 195L605.1 190L604.9 185L604.4 180.4L604.1 175.8L604.3 172.5L604.9 169.9L605.7 168.1L606.7 166.7L607.9 165.5L609.7 164.4L612.3 163.4L615.7 163L620.4 163.4L625 164.1L630 164.6L635 164.9L640 165.5L645 166.3L650 166.8L655 166.7L660 166L665 165.3L670 165L675 165.2L680 165.3L685 165.1L690 164.8L695 164.8L700 165.1L705 165.2L710 164.7L715 163.7L719.6 162.8L724.3 162.7L727.8 163.4L730.3 164.4L732.1 165.5L733.4 166.6L734.5 167.9L735.6 169.7L736.6 172.3L737.2 175.7L737.2 180.4L736.6 185L735.7 190L735 195L734.7 200L734.7 205L734.9 210L735 215L734.9 220L734.7 225L734.6 230L734.9 235L735.1 240.4L735.4 247.4L735.7 254.7L737.7 261.7L741.8 267.9L746.5 273.5L752.4 277.8L759.3 279.9L766 281.5L772.9 282.6L779.6 282.5L785 282.6L790 283.2L795 284.1L800 284.7L805 284.6L810 284.3L815 284.2L820 284.4L825 284.8L830 284.9L835 284.8L840 285.1L845 285.8L850 286.7L855 287.1L860 286.8L865 286L870 285.5L875 285.1L880 284.8L885 284.1L890 283.3L895 283L900 283.4L905 284L910 284.3L915 284L920 283.5L925 283.4L930 283.5L935 283.6L940 283.4L945 283.2L950 283.5L955 284.4L960 285.5L965 286.3L970 286.4L975 286.3L980 286.3L985 286.4L990 286.2L995 285.5L1000 284.7L1005 284.3L1010 284.6L1015 285.1L1020 285.2L1025 284.8L1030 284.3L1035 284L1040 283.9L1045 283.6L1050 282.9L1055 282.2L1060 282.1L1065 282.8L1070 283.7L1075 284.4L1080 284.7L1085 285L1090 285.4L1095 285.9L1100 286L1105 285.6L1110 285L1115 284.9L1120 285.3L1125 285.9L1130 286.1L1135 285.9L1140 285.7L1145 285.6L1150 285.6L1155 285.1L1160 284.1L1165 283L1170 282.5L1175 282.6L1180 283L1185 283.3L1190 283.3L1195 283.5L1200 284.1L1205 284.7L1210 284.9L1215 284.5L1220 284L1225 284L1230 284.6L1235 285.3L1240 285.7L1245 285.8L1250 286.1L1250 255L1245 255L1240 254.6L1235 254.5L1230 255L1225 256L1220 256.9L1215 257.3L1210 257.3L1205 257.2L1200 257.3L1195 257.2L1190 256.7L1185 255.7L1180 254.8L1175 254.6L1170 254.9L1165 255.2L1160 255.1L1155 254.8L1150 254.6L1145 254.7L1140 254.7L1135 254.3L1130 253.6L1125 253.2L1120 253.4L1115 254.3L1110 255.1L1105 255.6L1100 255.9L1095 256.4L1090 257L1085 257.4L1080 257.2L1075 256.5L1070 255.9L1065 255.8L1060 256.1L1055 256.4L1050 256.2L1045 255.9L1040 255.9L1035 256L1030 255.9L1025 255.2L1020 254.2L1015 253.3L1010 253.1L1005 253.4L1000 253.8L995 253.9L990 254.1L985 254.7L980 255.6L975 256.2L970 256.2L965 255.8L960 255.4L955 255.6L950 256.1L945 256.4L940 256.5L935 256.5L930 256.8L925 257.4L920 257.5L915 257L910 255.9L905 255L900 254.5L895 254.3L890 254.1L885 253.8L880 253.6L875 253.9L870 254.7L865 255.2L860 255.1L855 254.6L850 254.3L845 254.4L840 254.8L835 255.1L830 255.2L825 255.5L820 256.2L815 257.2L810 257.9L805 257.8L800 257.2L795 256.6L790 256.3L785 256.1L780.4 255.7L776 254.8L772.9 253.8L770.9 252.9L769.5 252.1L768.6 251.4L767.8 250.5L767.1 249.1L766.4 247L765.9 244L766.1 239.5L766.5 235L766.7 230L766.5 225L766 220L765.3 215L765 210L765 205L765.4 200L765.7 195L765.7 190L765.6 185L765.4 179.6L765.1 172.6L764.1 165.4L761 158.8L756.8 153.1L752.5 147.5L747 143.1L740.7 140.2L734.3 137.3L727.3 135.9L720.4 136.2L715 136.2L710 135.7L705 135.1L700 134.7L695 134.5L690 134.1L685 133.5L680 132.9L675 133L670 133.8L665 134.8L660 135.4L655 135.6L650 135.7L645 136.1L640 136.5L635 136.5L630 136.1L625 135.6L619.6 135.7L612.8 137.1L606.1 139L599.7 141.1L593.4 143.7L587.4 147.4L582.4 152.5L579.2 158.9L577.9 165.9L577.7 172.9L577.7 179.7L577.4 185L577 190L576.8 195L576.8 200L576.7 205L576.5 210L575.9 215L575.5 220L575.3 225L575.6 230L576.1 235L576.4 240L576.4 245L576 250L575.5 255L575.1 260L574.9 265L574.7 270L574.3 275L573.8 279.5L573.1 283.9L572.3 286.7L571.7 288.6L571.1 289.8L570.6 290.6L569.9 291.3L568.8 292.2L566.9 293.3L564 294.4L559.6 295.4L555 295.7L550 295.6L545 295.4L540 295.5L535 295.8L530 296L525 295.8L520 295.7L515 296.1L510 296.9L505 297.6L500 297.7L495 297.1L490 296.4L485 296L480 295.7L475 295.1L470 294.3L465 293.6L460 293.6L455 294.1L450 294.7L445 294.9L440 294.6L435 294.4L430 294.5L425 294.7L420 294.7L415 294.4L410 294.3L405 294.8L400 295.8L395 296.8L390 297.3L385 297.3L379.6 297.2L372.9 297.6L366 298.4L359.2 299.8L352.8 302.8L347.6 307.6L343.6 313.4L340.5 319.5L338.2 325.9L336.8 332.8L336 339.6L335.7 345L335.8 350L336.2 355L336.9 360L337.5 365L337.6 370L337.4 375L336.9 380L336.6 385L336.4 390L336.2 395L335.9 399.6L335.1 404.1L334.1 407.1L333.2 409.3L332.4 410.7L331.7 411.7L330.8 412.5L329.4 413.6L327.3 414.7L324.2 415.9L319.6 416.7L315 416.9L310 417L305 417.2L300 417.4L295 417.2L290 416.5L285 415.7L280 415.2L275 415.4L270 415.8L265 415.9L260 415.6L255 415.2L250 415.1L245 415.1L240 414.7L235 413.9L230 413.1L225 412.9L219.5 413.5L212.6 414.9L205.6 416.9L199 419.4L192.7 422.7L186.9 426.9L181.9 432.2L178.5 438.6L176.7 445.6L176.1 452.7L176 459.6L175.7 465L175 470L174.3 475L173.8 479.5L173.4 483.9L172.8 486.8L172.1 488.8L171.4 490L170.8 490.8L170 491.4L168.8 492.1L166.8 492.8L163.9 493.4L159.6 494.1L155 495L150 496L145 496.5L140 496.3L135 495.9L130 495.9L125 496.1L120 496.3L115 496.2L110 496.1L105 496.2L100 496.9L95 497.4L90 497.3L85 496.6L80 495.6L75 495L70 494.7L65 494.3L60 493.7L55 493.2L50 493.3L45 494L40 494.8L35 495.1L30 494.9L25 494.7L20 494.8L15 495.1L10 495.2L5 495.1L0 495.1L-5 495.5L-10 496.5L-15 497.4L-20 497.8L-25 497.5L-30 497L-35 496.8L-40 496.6L-45 496.1L-50 495.2L-55 494.4L-60 494.2L-65 494.6L-70 495.1L-75 495.1L-80 494.7L-85 494.4L-90 494.3L-95 494.4L-100 494.2L-105 493.8L-110 493.5L-115 493.8L-120 494.8L-125 495.9L-130 496.5L-135 496.7L-140 496.8L-145 497.1L-150 497.4L-155 497.1L-160 496.3L-165 495.6L-170 495.5L-175 495.9L-180 496.2L-185 496.2L-190 495.8L-195 495.5L-200 495.4L-205 495.2L-210 494.7L-215 493.7L-220 493L-225 492.9L-230 493.5L-235 494.2L-240 494.6L-245 494.9L-250 495.3L-255 496L-260 496.5L-265 496.5L-270 496L-275 495.6L-280 495.6L-285 496.2L-290 496.7L-295 496.8L-300 496.7L-305 496.8L-310 497L-315 497L-320 496.4L-325 495.3L-330 494.2L-335 493.8L-340 493.8L-345 493.9L-350 493.9Z" fill="#8d6041"/>
<path d="M333.9 286L334.5 290L335.2 294L335.9 298L336.2 302L336.3 306L336.2 310L336.1 314L336 318L336.1 322L336.2 326L336.3 330L336.3 334L362.6 334L362.7 330L363.1 326L363.6 322L364 318L364.3 314L364.2 310L363.9 306L363.6 302L363.4 298L363.3 294L363.4 290L363.6 286Z" fill="#8d6041"/>
<path d="M573.1 286L572.9 290L573 294L573.4 298L574 302L574.5 306L574.8 310L574.9 314L574.8 318L574.8 322L574.9 326L575.1 330L575.3 334L603.6 334L604.2 330L604.7 326L605 322L605 318L604.7 314L604.4 310L604.2 306L604.1 302L604.3 298L604.6 294L604.8 290L604.9 286Z" fill="#8d6041"/>
<path d="M178.4 -70L178.2 -65L178.6 -60L179.5 -55L180.2 -50L180.5 -45L180.2 -40L179.7 -35L179.4 -30L179.4 -25L179.6 -20L179.6 -15L179.4 -10L179.1 -5L179.1 0L179.8 5L181 10L182.2 15L183 20L183.2 25L183.1 30L183 35L183.1 40L183.2 45L183.2 50L182.7 55L182 60L181.4 65L181.4 70L181.9 75L182.7 80L183.1 85L183 90L182.5 95L182 100L181.7 105L181.6 110L181.2 115L180.5 120L179.4 125L178.4 130L177.9 135L178.2 140L178.8 145L179.4 150L179.7 155L179.6 160.3L180 166.8L181.8 173.2L184.5 178.8L187.3 184.2L191.2 188.8L196.7 191.4L202.1 193.3L207.5 195.4L213.5 196.5L219.8 196.7L225 197.2L230 198.2L235 199L240 199L245 198.3L250 197.8L255 198L260 198.8L265 199.4L270 199.7L275 200L280 200.8L285 201.9L290 202.6L295 202.2L300 201L305 199.9L310 199.2L315 199L319.8 198.6L324.8 198.1L329.1 198.2L332.5 199.2L335.2 200.8L337.2 202.8L338.9 205L340.4 207.6L342 210.9L343.6 215L344.5 220.2L344.5 225L343.8 230L343 235L342.4 240L342.1 245L341.9 250L341.5 255L340.8 260L340.1 265L339.8 270L340.1 275L340.8 280.3L341.7 286.7L342.2 293L343.4 299.3L346.6 304.7L350.9 309.1L355.3 313.4L360.8 316.4L367.1 317.4L373.3 318.4L379.7 319.6L385 319.7L390 318.9L395 317.8L400 317.2L405 317L410 316.8L415 316.3L420 315.9L425 316.3L430 317.5L435 319.1L440 320.1L445 320.3L450 320.1L455 320.3L460 320.7L465 320.7L470 320.2L475 319.6L480 319.5L485 320.3L490 321.1L495 321.4L500 320.8L505 320L510 319.4L515 319L520 318.3L525 317.1L530 316L535 315.6L540 316.3L545 317.4L550 318L555 318.1L559.8 318.2L564.7 318.9L568.6 320.2L571.5 321.6L573.7 323L575.6 324.4L577.2 326.1L578.4 328.5L579 331.6L578.8 335.5L578.1 340.3L577.7 345L578 350L578.7 355L579.4 360L579.7 365L579.7 370L579.7 375L579.9 380L580.3 385L580.7 390L580.6 395L580.1 400L579.5 405L579.2 410L579.7 415L580.6 420L581.6 425L582.3 430L582.6 435L582.8 440L583.1 445L583.7 450L584.1 455L584.1 460L583.4 465L582.4 470L581.6 475L581.3 480.2L582 486.6L583.2 492.8L584.3 498.9L586.6 504.7L590.6 509.4L595 513.9L600 518.3L606.2 520.6L613 521.1L619.7 521.2L625 520.9L630 520.1L635 518.9L640 517.9L645 517.8L650 518.4L655 518.9L660 518.7L665 518.1L670 517.7L675 517.6L680 517.6L685 517.1L690 516.3L695 516L700 516.7L705 518.1L710 519.4L715 520.1L719.7 520.3L724.5 520.9L728.1 522.2L730.6 523.6L732.5 524.9L734 526L735.4 527.3L736.8 529.2L737.8 531.9L738.3 535.6L738 540.3L737.9 545L738.4 550L739.5 555L740.7 560L741.6 565L741.8 570L741.7 575L741.6 580L741.8 585L742.1 590L742.3 595L742.1 600L741.6 605L741.2 610L741.4 615L742.1 620L743.1 625L743.8 630L744 635L743.7 640L743.2 645L743 650L742.9 655L742.7 660L742 665L740.9 670L739.8 675L739.2 680L739.3 685L739.8 690L740.3 695L740.4 700L740.2 705L739.9 710L739.8 715L739.9 720L740 725L739.7 730L759.5 730L760.4 725L760.9 720L761.1 715L761.2 710L761.5 705L762 700L762.2 695L762 690L761.1 685L759.9 680L759.1 675L758.8 670L758.9 665L759.2 660L759.2 655L758.9 650L758.6 645L758.6 640L758.9 635L759.2 630L759 625L758.3 620L757.2 615L756.2 610L755.8 605L756 600L756.4 595L756.7 590L756.8 585L757 580L757.4 575L758.3 570L759.3 565L759.9 560L759.9 555L759.4 550L758.8 545L758.6 539.8L758.8 533.3L758.3 526.8L756.1 520.9L753 515.6L749.7 510.3L744.8 506.3L738.8 504.4L732.9 502.7L726.7 500.9L720.3 500.7L715 501.3L710 501.6L705 501.7L700 501.8L695 502.5L690 503.6L685 504.4L680 504.2L675 503.1L670 502L665 501.3L660 500.9L655 500.3L650 499.4L645 498.7L640 498.9L635 499.8L630 500.5L625 500.4L620.3 499.8L615.5 499.1L611.8 498.6L608.7 498L606.2 497.1L604.3 495.7L602.9 493.8L601.7 491.5L600.5 488.5L599.2 484.7L597.8 479.8L596.8 475L596.4 470L596.6 465L597.2 460L597.7 455L597.8 450L597.7 445L597.5 440L597.7 435L598 430L598.2 425L597.9 420L597.3 415L596.6 410L596.4 405L596.8 400L597.7 395L598.7 390L599.4 385L599.7 380L600 375L600.5 370L601.2 365L601.7 360L601.7 355L601.2 350L600.3 345L599.6 339.7L599.4 333.2L598.8 326.7L596.5 320.8L592.6 315.9L588.7 311.3L584 307.6L578.1 306.1L572.3 305.2L566.5 303.5L560.2 302.5L555 302.5L550 302.5L545 302.1L540 301.4L535 301.2L530 301.7L525 302.4L520 302.4L515 301.5L510 300.3L505 299.4L500 299.1L495 298.8L490 298.3L485 297.8L480 298L475 299.1L470 300.6L465 301.5L460 301.6L455 301.4L450 301.5L445 301.9L440 302.2L435 301.9L430 301.5L425 301.6L420 302.5L415 303.6L410 304L405 303.5L400 302.6L395 302L390 301.5L385 300.9L380.3 299.8L375.6 298.3L372.1 297.2L369.4 296.4L367.2 295.6L365.5 294.5L364.1 293L363.3 290.8L362.9 287.9L362.7 284.3L362.3 279.7L361.6 275L360.6 270L359.7 265L359.3 260L359.1 255L358.9 250L358.4 245L357.8 240L357.5 235L357.7 230L358.3 225L359 219.7L358.5 213.3L356.5 207.3L354.1 201.8L352 196.3L348.4 191.6L343.7 188L338.9 184.3L333.4 181L326.8 180L320.3 180.3L315 180.2L310 179.8L305 179.6L300 179.9L295 180L290 179.6L285 178.8L280 178.3L275 178.8L270 180.1L265 181.3L260 182L255 182.4L250 182.9L245 183.7L240 184.1L235 183.6L230 182.5L225 181.5L220.2 181.2L215.2 181.3L211.2 180.8L208.1 179.4L205.9 177.6L204.3 175.7L203.2 173.6L202.1 171.3L201.2 168.3L200.6 164.6L200.8 159.7L201.4 155L201.9 150L201.9 145L201.3 140L200.4 135L199.7 130L199.5 125L199.8 120L200.3 115L200.5 110L200.4 105L200.1 100L200.1 95L200.4 90L200.6 85L200.4 80L199.6 75L198.3 70L197.2 65L196.6 60L196.5 55L196.7 50L196.9 45L196.8 40L196.7 35L196.9 30L197.5 25L198.3 20L198.8 15L198.7 10L198.1 5L197.4 0L197.1 -5L197.4 -10L197.9 -15L198.4 -20L198.7 -25L198.9 -30L199.3 -35L200.1 -40L201.2 -45L202.1 -50L202.3 -55L201.9 -60L201.1 -65L200.5 -70Z" fill="#a3764f"/>
<path d="M-350 520.2L-345 519.5L-340 519.2L-335 519.7L-330 520.4L-325 520.7L-320 520.6L-315 520.7L-310 521.1L-305 521.6L-300 521.3L-295 520.1L-290 518.5L-285 517.5L-280 517.1L-275 517.1L-270 516.8L-265 516.5L-260 516.6L-255 517.5L-250 518.5L-245 518.9L-240 518.5L-235 517.8L-230 517.7L-225 518.2L-220 518.8L-215 519.1L-210 519.3L-205 519.9L-200 521.1L-195 522.2L-190 522.6L-185 521.9L-180 520.8L-175 520L-170 519.7L-165 519.3L-160 518.5L-155 517.7L-150 517.5L-145 518L-140 518.7L-135 518.8L-130 518.1L-125 517.2L-120 516.8L-115 517L-110 517.1L-105 516.9L-100 516.8L-95 517.5L-90 518.9L-85 520.5L-80 521.3L-75 521.3L-70 521L-65 520.9L-60 521L-55 520.8L-50 520.1L-45 519.3L-40 519.1L-35 519.7L-30 520.4L-25 520.4L-20 519.6L-15 518.7L-10 518.2L-5 517.9L0 517.3L5 516.3L10 515.5L15 515.7L20 516.7L25 518.1L30 518.9L35 519.1L40 519.2L45 519.7L50 520.2L55 520.3L60 519.8L65 519.2L70 519.4L75 520.3L80 521.3L85 521.6L90 521.3L95 520.8L100 520.6L105 520.4L110 519.6L115 518.1L120 516.7L125 516.2L130 516.6L135 517.3L140 517.6L145 517.5L150 517.6L155 518.1L160.2 518.7L166.6 518.1L172.6 516.2L178.2 514.1L183.7 511.9L189 509L193.6 504.8L196.5 499.2L197.9 493.1L198.4 486.7L198.3 480.2L197.9 475L197.2 470L196.6 465L196.4 460.2L197.1 455.1L198.4 451L200 447.8L201.7 445.4L203.5 443.5L205.5 441.8L207.9 440.2L211.1 438.7L215.1 437.6L220.2 437.3L225 437.9L230 438.5L235 438.7L240 439L245 439.9L250 441.2L255 442.3L260 442.4L265 441.7L270 440.7L275 440.2L280 440L285 439.5L290 438.7L295 438L300 438L305 438.7L310 439.2L315 439L320.2 438L326.5 436.6L332.4 435.1L337.9 433.3L343 430.9L347.9 427.9L352.3 423.9L355.5 418.8L357.1 412.9L357 406.5L356.1 400.2L355.8 395L356 390L356.5 385L356.9 380L357.1 375L357.2 370L357.7 365L358.6 360L359.6 355L360.3 350L360.3 345L359.8 340.3L359.4 335.3L359.7 331.3L360.5 328.1L361.7 325.4L363.3 323.3L365.3 321.6L367.9 320.2L371.2 319.4L375.3 319.2L380.3 319.6L385 319.7L390 318.9L395 317.8L400 317.2L405 317L410 316.8L415 316.3L420 315.9L425 316.3L430 317.5L435 319.1L440 320.1L445 320.3L450 320.1L455 320.3L460 320.7L465 320.7L470 320.2L475 319.6L480 319.5L485 320.3L490 321.1L495 321.4L500 320.8L505 320L510 319.4L515 319L520 318.3L525 317.1L530 316L535 315.6L540 316.3L545 317.4L550 318L555 318.1L560.2 318.2L566.7 318.4L573 317.6L578.8 315.4L583.9 312.3L588.8 308.8L593.4 304.7L597.2 299.5L599.4 293.5L599.9 286.8L598.8 280.2L597.5 275L596.9 270L596.8 265L597 260L597 255L596.9 250L596.7 245L596.9 240L597.5 235L598.2 230L598.7 225L598.5 220L597.9 215L597.2 210L596.9 205L597.1 200L597.6 195L598.1 190L598.3 185L598.5 180.2L599.1 175.3L600.4 171.5L601.9 168.6L603.4 166.5L604.9 164.9L606.5 163.3L608.6 161.8L611.5 160.2L615.3 158.9L620.2 158.2L625 157.7L630 156.8L635 156.1L640 156.2L645 157.2L650 158.2L655 158.6L660 158.2L665 157.8L670 157.9L675 158.3L680 158.5L685 158.4L690 158.3L695 159L700 160.4L705 161.7L710 162.2L715 161.9L719.7 161.3L724.5 161.3L728.1 161.9L731.1 162.6L733.5 163.3L735.7 164.3L737.7 165.8L739.4 168.1L740.5 171.3L740.8 175.3L740.5 180.3L740.4 185L740.8 190L741.6 195L742.4 200L742.8 205L742.9 210L743.1 215L743.5 220L744 225L744.3 230L744 235L743.1 240.2L742 246.6L742.4 253L744.4 258.8L746.6 264.7L749.6 270.4L754.5 274.6L760.4 277.3L766.4 279.8L773.1 280.7L779.7 279.7L785 278.9L790 279L795 279.6L800 280L805 279.6L810 279L815 278.6L820 278.5L825 278.1L830 277.2L835 276L840 275.4L845 275.9L850 277.1L855 278.1L860 278.6L865 278.9L870 279.6L875 280.5L880 280.9L885 280.5L890 279.7L895 279.3L900 279.7L905 280.5L910 281L915 280.9L920 280.7L925 280.7L930 280.9L935 280.5L940 279.2L945 277.6L950 276.5L955 276.3L960 276.7L965 277L970 276.9L975 277.1L980 277.8L985 278.8L990 279.2L995 278.9L1000 278.2L1005 277.9L1010 278.5L1015 279.4L1020 280L1025 280.3L1030 280.6L1035 281.4L1040 282.3L1045 282.4L1050 281.5L1055 280.1L1060 279L1065 278.6L1070 278.5L1075 278.1L1080 277.5L1085 277.3L1090 277.7L1095 278.5L1100 278.7L1105 278L1110 277L1115 276.6L1120 276.8L1125 277.4L1130 277.7L1135 277.9L1140 278.5L1145 279.8L1150 281.3L1155 282L1160 281.8L1165 281.1L1170 280.5L1175 280.5L1180 280.4L1185 279.8L1190 279.1L1195 278.9L1200 279.3L1205 280L1210 280L1215 279.2L1220 278L1225 277.2L1230 277L1235 276.8L1240 276.3L1245 275.9L1250 276.1L1250 261.6L1245 262.4L1240 263.4L1235 263.7L1230 263.2L1225 262.3L1220 261.7L1215 261.4L1210 260.6L1205 259.4L1200 258.2L1195 257.8L1190 258.4L1185 259.4L1180 260L1175 260L1170 259.9L1165 260.3L1160 260.8L1155 261L1150 260.5L1145 260L1140 260.3L1135 261.4L1130 262.7L1125 263.5L1120 263.6L1115 263.5L1110 263.6L1105 263.7L1100 263.2L1095 261.8L1090 260.4L1085 259.7L1080 259.8L1075 260.2L1070 260.3L1065 259.9L1060 259.7L1055 259.9L1050 260.2L1045 260L1040 259.2L1035 258.3L1030 258.3L1025 259.2L1020 260.3L1015 261.2L1010 261.6L1005 262.2L1000 263.2L995 264L990 264L985 263.1L980 262L975 261.5L970 261.7L965 262L960 261.8L955 261.4L950 261.2L945 261.4L940 261.7L935 261.1L930 259.8L925 258.5L920 257.9L915 258.1L910 258.6L905 258.8L900 259.1L895 259.7L890 261L885 262.2L880 262.6L875 262.2L870 261.6L865 261.5L860 261.9L855 262.4L850 262.4L845 262.2L840 262.5L835 263.2L830 263.7L825 263.4L820 262.1L815 260.7L810 259.8L805 259.5L800 259.2L795 258.6L790 258.2L785 258.4L780.3 259.4L775.4 260.2L771.4 259.9L768.4 258.7L766.1 257.2L764.3 255.7L762.5 254.1L760.7 251.9L758.9 248.9L757.7 244.9L757.5 239.8L758.1 235L758.6 230L758.8 225L758.5 220L758 215L757.8 210L757.8 205L757.8 200L757.5 195L756.9 190L756.1 185L755.6 179.8L755.8 173.6L756.1 167.4L754.8 161.5L751.9 156.3L748.9 151.1L744.8 146.4L739.1 143.7L733.1 142.1L726.8 140.2L720.3 139.2L715 139.4L710 139.6L705 139.5L700 139.2L695 139.5L690 140.6L685 142.2L680 143.4L675 143.7L670 143.4L665 143.2L660 143.3L655 143.1L650 142.3L645 141.2L640 140.6L635 140.8L630 141.5L625 141.8L619.8 141.3L613.2 140.7L606.7 141.3L600.4 142.7L594.5 145.3L589.4 149.4L585.8 154.8L583.5 160.7L581.8 166.8L580.3 173.2L579.5 179.7L579.6 185L579.8 190L579.9 195L579.7 200L579.4 205L579.5 210L580.2 215L581.3 220L582.6 225L583.3 230L583.5 235L583.3 240L583.1 245L583.2 250L583.3 255L583.2 260L582.7 265L581.9 270L581.3 275L581.2 279.8L581.4 284.8L581.3 288.9L580.7 292.5L579.6 295.4L577.9 297.9L575.7 300L572.8 301.5L569.2 302.4L564.9 302.6L559.8 302.4L555 302.5L550 302.5L545 302.1L540 301.4L535 301.2L530 301.7L525 302.4L520 302.4L515 301.5L510 300.3L505 299.4L500 299.1L495 298.8L490 298.3L485 297.8L480 298L475 299.1L470 300.6L465 301.5L460 301.6L455 301.4L450 301.5L445 301.9L440 302.2L435 301.9L430 301.5L425 301.6L420 302.5L415 303.6L410 304L405 303.5L400 302.6L395 302L390 301.5L385 300.9L379.7 299.6L373 298.6L366.4 299.9L360.5 303L355.5 306.8L350.8 310.8L346.4 315.2L342.6 320.4L339.7 326.3L338.1 332.9L338.2 339.7L339.2 345L340.4 350L341.2 355L341.5 360L341.4 365L341.3 370L341.5 375L341.9 380L342 385L341.8 390L341.3 395L341 399.7L340.9 404.7L340.7 408.8L340.2 412.3L339.2 415.2L337.6 417.6L335.5 419.6L332.7 421.2L329.1 422.1L324.9 422.5L319.8 422.5L315 422L310 421L305 419.6L300 418.6L295 418.7L290 419.4L285 420L280 420L275 419.7L270 419.6L265 420L260 420.2L255 419.9L250 419.2L245 419.1L240 419.9L235 421.3L230 422.5L225 423.1L219.8 423.2L213.6 423.9L207.7 425.1L202 426.4L196.5 428.4L191.9 431.9L188.8 436.8L186.9 442.2L185.7 447.8L184.5 453.7L183.2 459.8L182.5 465L182.3 470L182.3 475L182.2 479.8L181.7 484.8L180.8 488.8L179.7 492.1L178.5 494.8L177.1 497.1L175.3 499.3L172.7 501.3L169.4 503.1L165.1 504.1L159.8 503.9L155 502.9L150 502.1L145 501.9L140 501.9L135 501.6L130 501L125 500.6L120 500.9L115 501.5L110 501.5L105 500.7L100 499.5L95 498.6L90 498.4L85 498.5L80 498.5L75 498.5L70 498.8L65 500L60 501.6L55 502.6L50 502.7L45 502.3L40 502L35 502.2L30 502.5L25 502.3L20 501.8L15 501.7L10 502.4L5 503.2L0 503.5L-5 502.8L-10 501.6L-15 500.7L-20 500.1L-25 499.7L-30 498.8L-35 498L-40 497.7L-45 498.5L-50 499.7L-55 500.6L-60 500.6L-65 500.4L-70 500.5L-75 500.9L-80 501.2L-85 501.1L-90 500.7L-95 500.9L-100 502L-105 503.3L-110 504.1L-115 504L-120 503.4L-125 503L-130 502.8L-135 502.2L-140 501L-145 499.7L-150 499L-155 499.2L-160 499.9L-165 500.3L-170 500L-175 499.6L-180 499.6L-185 499.9L-190 499.9L-195 499.3L-200 498.7L-205 498.8L-210 499.8L-215 501.3L-220 502.3L-225 502.8L-230 503L-235 503.4L-240 503.9L-245 503.8L-250 502.9L-255 501.6L-260 501L-265 501.1L-270 501.6L-275 501.7L-280 501.3L-285 500.8L-290 500.8L-295 500.8L-300 500.4L-305 499.3L-310 498L-315 497.5L-320 498.1L-325 499L-330 499.7L-335 500.1L-340 500.7L-345 501.7L-350 502.7Z" fill="#a3764f"/>
<path d="M341.3 286L341.3 290L340.9 294L340.3 298L339.7 302L339.3 306L339.2 310L339.1 314L339 318L338.7 322L338.3 326L337.9 330L337.7 334L359.1 334L358.9 330L359.1 326L359.5 322L359.9 318L360.1 314L360.2 310L360.1 306L360.3 302L360.6 298L361.2 294L361.9 290L362.4 286Z" fill="#a3764f"/>
<path d="M581.9 286L582.4 290L582.8 294L582.8 298L582.6 302L582.1 306L581.7 310L581.4 314L581.2 318L581.1 322L580.8 326L580.1 330L579.3 334L599.6 334L600 330L600.4 326L600.6 322L600.6 318L600.5 314L600.4 310L600.4 306L600.6 302L600.8 298L601 294L600.8 290L600.1 286Z" fill="#a3764f"/>
<path d="M202.2 -39.7L195.9 -36.6L190.2 -38L188.7 -40.9L193.6 -42.9L199.3 -42.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M186.2 -10L183.5 -7.5L180 -8.2L178.7 -10.4L181.8 -12.7L185.1 -12Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M184.7 20.8L182.2 24.1L178.3 22.9L177.3 18.7L180.2 16.5L183 16.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M194.5 36.4L191.2 37.9L185.3 37.7L183.6 34.6L186.1 31.8L192 31.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M203.5 50.8L202 53.8L197.7 53.1L196.4 49.2L199.6 46.6L202.6 47.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M187.4 65.2L183.2 68L177.7 67.5L177.7 65L179.9 62.1L186.2 62.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M187 80.3L184.6 84.4L180 83.6L179.1 79.7L181.4 75.8L186.9 77.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M199.7 96L195 99.7L190.2 98L188.6 93.6L192.5 90.4L198.6 92.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M195.2 110.1L193.4 112.8L189.2 112.4L187.6 109.4L190.3 107.5L194.2 107.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M188.5 125.9L186.6 128.2L181.8 128.1L180.3 124.2L182.6 122.1L187.7 123Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M199.3 155.3L194.7 159L188.3 157.5L185.3 154.3L189.8 151L197.6 152.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M205.5 180.9L201.7 183.2L196.1 182.7L194.9 179.3L197.6 176.8L203.6 176.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M217.4 180.7L212.1 184.5L207.4 183.5L204.9 179L208.5 176.8L215.9 177.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M230.7 191.6L227.8 193.2L221.4 193.1L219.7 189.4L224.1 186.9L229.4 187.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M244.6 199L241.3 201.9L236.3 200.8L234.8 196.9L239.1 194.5L242.9 194.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M260 180.2L255.8 183L251.3 182.5L249.7 180L253.2 176.7L257.9 177.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M273.8 182.9L272 184.8L268.3 184.9L265.9 180.2L268.5 177.7L272.7 178.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M289 199L286.6 201.9L281.8 200.7L281 198.6L283.2 195.3L288.4 196.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M305.2 195.3L302.1 198L296.4 197L295.7 192.5L297.8 189.7L303.1 190.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M362.4 207.5L359.3 210.8L353.6 210.4L352.2 206.6L354 204.2L360.7 204Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M362.6 226.2L359.3 228.8L356 228.6L354.7 224.3L357.9 221L361.1 221.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M347.6 241.5L345 243.3L341.1 242.7L339.6 239.3L342.5 236.3L345.6 237.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M363.8 271.3L360.7 273.5L356.7 272.4L356.1 269.9L358.4 266.5L361.9 267.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M345.5 287.1L343.5 290.6L339.1 290.1L338.1 286L341.2 282.3L345.5 284.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M351.8 304L349.5 306.1L346.5 305.6L345.1 302.9L347.6 300.3L351.7 301.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M372.4 301.3L369.6 303.3L364.4 302.2L363.2 299.5L366.2 297.6L370.7 297.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M428.2 311.7L426 315.1L422.2 313.9L421.2 310.4L423.8 307.9L427.4 309.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M444.3 316.5L441.5 319.7L436.6 318.6L435.5 314L438.1 310.8L442.8 310.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M459.7 304.7L456.4 308.5L451.4 307.8L449.2 304.4L452.6 300.4L458.9 302Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M476.6 319.4L471.3 322.3L465.2 321L463.6 317.5L467.2 315L473.9 315.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M490.4 309.3L485.9 311.5L482 310.8L480.9 308.8L483.3 306.8L488.7 307Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M503.1 316.3L501.2 319L497.5 317.7L496.1 314.5L498.3 312.7L502.2 312.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M534.2 305.1L532.3 306.7L527.4 305.9L525.9 303.8L528.8 300.9L533.3 301.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M550.5 307.5L547.4 309.8L541.7 308.8L539.2 305.4L544.3 302.6L549.3 303.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M564.7 307L562.5 310L556.4 309.8L555.1 305.5L557.8 303.4L563.7 304.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M581.4 307.2L578.9 309.9L576.2 309.8L574.6 305.1L576.2 303.4L579.5 303.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M585.9 336.6L582.6 338.2L578.8 337.1L578.4 333.7L580.1 332.3L585.1 333.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M592.8 350.7L590.2 355.3L587.6 354.2L585.7 349.2L588 346.5L592 347.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M598.8 365.1L596.9 368.2L591 367.3L590.6 363.7L592.5 361.4L598.4 362.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M597.7 381.1L595.6 384.1L587.7 382.8L585.8 379.3L591.7 375.1L596.4 376.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M588 411.6L585.1 413L580.6 413.4L578.6 409.1L582 406.2L585.9 407Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M602 425.6L599.4 429.6L592.4 428L592.1 423.8L594.8 420.7L600.6 421.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M592.4 455.4L587.9 457.9L582.8 457.1L581.1 454.6L586.1 451.6L590.5 452.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M590.3 486.9L587.6 489.1L582.7 488.1L581.3 486.1L585.1 483.4L588.9 484.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M593.3 503.9L590.9 505.5L586.4 505.1L584.7 502.7L588.5 499.9L592.5 500.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M610.4 503.2L608.5 505L604.2 504.5L603.3 501.6L605.9 499.3L609.3 500Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M625.8 517.1L622.3 519.2L616 518.8L614.2 515.8L617.6 513.6L623.1 513.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M639.5 500.2L636 502.3L632 502.5L631.3 498.2L632.9 495.3L637.5 496.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M653.7 503.7L651.6 505.7L646.8 505.3L645.4 500.9L648.9 498L653.4 499.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M684.7 519.5L681.5 523.8L676.3 522.8L674.3 517.5L678.2 515.4L684.3 515.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M700.6 499.2L697.4 502.5L692.2 501.3L690 498.2L693.3 495.5L699 496.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M730.9 507.7L726.9 511.6L722.3 509.9L721 507.4L724.6 504L728.8 505Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M748.1 510.6L744.3 513.1L738.9 511.9L737.9 508.1L740.7 505.7L746.4 506.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M745.4 527.6L743.5 530.9L739.3 530.1L738.9 526.2L740.6 523.7L744.8 524.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M748.4 541L745 543.5L739 542.7L737.8 539.8L741.9 536.2L745.4 537Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M747.9 555.9L743.8 559.6L738.8 558.7L736.6 554.1L741.3 550.6L745.9 551.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M763.6 601.4L761.1 603.4L756.8 602.4L754.8 599L758.4 596.2L762.1 597.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M743.4 646L741.4 648L736.8 647.6L735.9 643.9L738.5 641.9L741.8 641.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M748.2 675.1L743.2 678.4L739.3 677.9L737.2 674L740.8 672L745.2 671.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M752.2 691.1L748.1 693.3L743.6 692.3L742.4 689.8L745 687.1L750 687.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-314.8 501.7L-317.9 506L-323.6 504.4L-324.8 499.9L-321.6 496.6L-316.7 497.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-254.7 511.1L-258.1 513.4L-262.9 513.8L-265.4 508.8L-261.3 506L-257.6 507.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-241 500.1L-243.8 502L-247.5 501.6L-249.3 499.2L-246.8 496.7L-243.1 496.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-226.3 505.5L-228.6 509.1L-232.6 507.3L-234 504.8L-231.9 501.7L-227.8 501.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-209.6 505.9L-213 507.5L-218.4 508L-220.8 504L-217.6 500.7L-211.1 501.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-180.9 516.2L-184.5 518.6L-187.6 518.6L-188.3 514.9L-186.6 513.1L-183.2 513.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-149.7 519.6L-153.7 523.3L-157.8 522.3L-160.5 519.1L-155.8 516L-150.9 516.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-134.2 503.3L-138.1 505L-143.5 504.9L-144.4 501.3L-141.6 499.4L-136.9 500.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-88.8 519.3L-94.3 522.3L-98.3 521.1L-101.7 518.2L-95.7 515.7L-90.9 516.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-59 516.2L-63 518.2L-68 517.9L-71.1 514.9L-65.7 511.4L-61.4 513Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-46.2 510.7L-49 512.9L-53.2 512.1L-54.9 508.5L-50.6 504.7L-47.8 505.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-30.2 506.7L-33.3 510.1L-37.9 509.2L-40.1 505.6L-35.9 503.1L-32 504Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-1.5 509.7L-4.2 513.1L-6.7 512.1L-8.4 508L-6.7 506.3L-2.2 506.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M29.1 511.6L26.9 513.5L22.1 512.7L21.5 509.2L23.6 506.7L27.4 507.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M45.5 517.6L42 520.8L35.5 520L33.5 515.4L38.9 512.5L43.8 513.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M59 513.5L55.6 517L52.8 515.8L51.3 512.9L54.5 509.8L57.4 510.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M76.2 507.9L71 509.5L65.9 509.1L63.9 506.1L67.2 504.9L74.4 505.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M89.8 519.7L87.7 522.6L81.6 522.5L78.4 518.7L82.6 515.6L87.5 514.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M105.1 502.9L102 504.8L96.4 504.1L94.4 501.5L98.2 498.7L102.8 499.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M117.9 519.3L116.5 520.7L112.4 520.9L111.8 517.6L113.4 515.1L117.2 515.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M134.2 514.5L131.1 517L127.1 516.2L125.9 513.4L128.9 510.2L133.1 511.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M150 515.6L147.1 517.2L142.5 517.7L139.4 513.2L144.3 511.2L149.3 512.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M164.6 503.5L160.5 506L156.9 504.3L154.8 500.9L158.6 497.8L163.5 499.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M181.4 509.2L178.2 511.5L173.2 511.3L170.8 507.9L174.8 506.1L179 506.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M186.5 470.1L181.9 473.6L178.1 472.9L174.1 469.9L179.4 466.9L183.9 467.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M205.2 444.9L202.3 446.6L196.3 447.1L194.2 443.4L197.6 441.5L203 440.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M225.2 437.7L223 439.3L216.1 438.9L215 436.3L219 433.8L223.5 434.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M240 431.7L236.5 434.9L231.5 434.5L229.7 430.5L233.3 426.7L239.6 428Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M269.8 427.3L266.4 430.5L261.5 429.8L261.4 426.4L263.4 422.5L268.6 423.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M286.8 426.2L282.3 428.8L275.7 428L274.1 425.1L277.5 423.4L284.5 424.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M300.3 436.7L297.6 438.7L292.2 438.6L289.3 434.5L292.4 431.4L297.8 432.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M315.2 423.4L311.4 425.1L305.7 424.7L305.1 422.2L308 419.7L313.2 420.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M351.1 433.5L347.1 437.2L341.5 436.8L338.7 432.5L342.2 429.6L348.4 430.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M344.5 413.1L340.2 415.8L336 414.8L333.3 411.2L337.4 408.4L344 408.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M347.5 400.6L344 403.3L339.7 403.1L338.4 398.1L342.1 395.1L346.3 396.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M351.9 370.6L349.1 374L346.4 373.2L344.4 368.7L346.4 366.6L350.2 367.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M353.4 355.1L348.1 358.2L343.4 356.9L342.6 354.5L345.7 351.8L350.7 352Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M352.9 340.7L351.4 342.8L346.2 342L345.5 339.9L348.3 337.1L352 337.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M368.8 322.1L367 323.4L363 323.6L361.5 320.2L364.2 318.8L368 319.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M396.6 303.8L390.9 307.9L385.9 306.7L384 302.6L389.4 299.9L394.3 300.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M408.9 307.1L406 309.8L401.4 309.4L400.9 306L403.3 303.6L406.8 304.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M439.3 304.5L435.9 308.1L433.3 307L431.2 303.4L434.5 301.1L436.7 301.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M602.9 294.5L601.4 296.1L595.4 295.3L593.8 293.3L598.6 290.1L602.4 291.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M587.7 276.3L584.8 278.2L581.2 277.6L579.8 274.2L583.1 271.4L586.6 272.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M585.3 260.9L583.2 263.4L578.7 262.8L577.6 259.3L579.8 255.9L584.3 256.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M586.6 245.5L583.3 248.3L578.6 246.8L578.1 244.7L581.5 241.6L584.6 242.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M598.2 230.7L595.5 234.5L591.2 234.1L590.1 229.4L593.1 225.9L598.5 226.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M603.3 215.1L601.4 219.4L596.9 217.5L596.1 214.6L598.5 210.5L601.3 211Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M594 200.7L591.9 203.1L587.9 202.7L586.7 199.1L589.5 196L592.3 197.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M595.7 186.2L591.1 187.6L584.8 187L583.5 184.3L587.4 181.5L594.9 183Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M602.3 157.5L599.4 161.1L594 160.3L592.5 156.9L594.8 153.7L600.6 154.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M629.3 160.6L626.7 163.9L623 162.9L620.5 159.4L623.5 155.7L627.4 156.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M644.8 155.7L641.3 158.1L637.3 156.9L636 154.7L638.2 152.3L642 152.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M661.5 158.8L658.2 160.5L650.3 159.9L649.4 157.1L653.7 155L659.3 155.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M689.3 145.4L686.8 148.1L681.4 147.8L679.3 144.2L682.4 141L688.1 141.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M704.7 161L702.1 163L696.3 161.9L695.1 159L698.3 157.4L702.4 157.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M719.6 155.1L715.7 157.9L712 158L710.5 153.7L713.9 150.7L717.1 150.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M738.2 142.8L735.4 144L729.1 143.4L728.7 140.9L730.8 139L736.2 139.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M760.1 200.7L756.3 204.6L752.7 203.8L750.7 199.7L754.3 196L758.1 197.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M753.3 215.7L751.3 218.2L747.6 218L745.9 214.8L748.1 211.7L752.8 212Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M755.7 245.7L752.3 248.9L747.6 248.5L745.9 244.8L749.5 242.2L753.9 242.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M767.4 255.1L764 257.7L758.7 256.5L756.7 253.7L761.9 250.1L767.1 252Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M767.3 271.9L765.2 274.4L760.6 273.6L758.9 270L762 266.5L765.3 267.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M798.8 279.7L796.4 281.6L792.2 280.9L791.7 278.3L793.5 276.1L797.3 277.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M816.3 260.3L811 262.8L805.6 261.9L804 257.8L808.9 255L813.6 256.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M843.2 261.7L840.7 264.3L837.9 264.2L836.3 260.9L839.4 256.8L842.7 258Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M859.4 263.2L856 266L851.4 264.7L851.3 261.8L853.7 259.9L857.2 260.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M876.2 264.1L871.9 266.2L866.2 266.3L864.8 261.9L868.9 259.3L872.9 260.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M891.2 262.8L886.9 265.4L882.3 265.1L878.8 261.3L882.5 259L888.4 259.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M919.9 260.5L916.2 264.3L911.3 263.2L910.3 259.1L912.9 255.7L918.9 256.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M964.8 270.3L960.6 274.1L957.6 273.7L955.1 268.7L958.3 264.8L962.1 265.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1026.7 266.1L1021.2 269.4L1016.4 268L1014.3 265.2L1017.3 261.5L1024.8 263.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1038.4 265.7L1036 268L1032.2 267.3L1030.9 264.5L1033.8 260.9L1038.1 262.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1055.6 268.8L1052 271.4L1046.4 271.7L1043.8 265.7L1047.4 262.6L1053.7 264Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1070.4 274.5L1066.9 278.6L1062.3 278L1059.6 273.2L1063.4 270.7L1068.3 270.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1099.5 276.3L1095.8 279.3L1092 277.5L1090.9 273.6L1093 271.2L1098.4 272.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1129.5 277L1125.9 279.7L1120.7 278.6L1120.3 275.9L1123.2 273.5L1127.4 274.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1174.9 267.7L1172.9 270.6L1165.6 270.2L1164.2 266.3L1168.5 264.2L1172.4 264.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1190.2 267L1187.6 268.8L1181.7 268.1L1179.7 265.5L1183.4 263.6L1190 264.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M1205.1 276.7L1200.9 280L1196.5 278.9L1195 275.8L1199.1 273.3L1203 273.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1219.3 270.8L1217 273.6L1211.6 273.2L1209.2 269.4L1213.2 266.3L1218.5 267.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M166.6 -52Q167.2 -55 165.4 -56.8M169 -52Q169 -56.2 170 -58M171.4 -52Q170.8 -55 173.2 -56.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="169" cy="-35" rx="2.2" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M208.6 -12Q209.2 -15 207.4 -16.8M211 -12Q211 -16.2 212 -18M213.4 -12Q212.8 -15 215.2 -16.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211" cy="5" rx="2.1" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M166.6 68Q167.2 65 165.4 63.2M169 68Q169 63.8 170 62M171.4 68Q170.8 65 173.2 63.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211" cy="85" rx="2.7" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="169" cy="105" rx="3.1" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M208.6 128Q209.2 125 207.4 123.2M211 128Q211 123.8 212 122M213.4 128Q212.8 125 215.2 123.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M167 171Q167.6 168 165.8 166.2M169.4 171Q169.4 166.8 170.4 165M171.8 171Q171.2 168 173.6 166.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="182.7" cy="197.3" rx="2.2" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="212" cy="210.6" rx="3.1" ry="1.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M232.6 172Q233.2 169 231.4 167.2M235 172Q235 167.8 236 166M237.4 172Q236.8 169 239.2 167.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="255" cy="211" rx="2.7" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M272.6 172Q273.2 169 271.4 167.2M275 172Q275 167.8 276 166M277.4 172Q276.8 169 279.2 167.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292.6 214Q293.2 211 291.4 209.2M295 214Q295 209.8 296 208M297.4 214Q296.8 211 299.2 209.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312.6 172Q313.2 169 311.4 167.2M315 172Q315 167.8 316 166M317.4 172Q316.8 169 319.2 167.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M341.2 176.4Q341.8 173.4 340 171.6M343.6 176.4Q343.6 172.2 344.6 170.4M346 176.4Q345.4 173.4 347.8 171.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="328" cy="213" rx="2.8" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M368.6 228Q369.2 225 367.4 223.2M371 228Q371 223.8 372 222M373.4 228Q372.8 225 375.2 223.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M368.6 248Q369.2 245 367.4 243.2M371 248Q371 243.8 372 242M373.4 248Q372.8 245 375.2 243.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M369.9 290.7Q370.5 287.7 368.7 285.9M372.3 290.7Q372.3 286.5 373.3 284.7M374.7 290.7Q374.1 287.7 376.5 285.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="395" cy="289" rx="2.4" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M412.6 334Q413.2 331 411.4 329.2M415 334Q415 329.8 416 328M417.4 334Q416.8 331 419.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="435" cy="289" rx="2.6" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="455" cy="331" rx="2.4" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="475" cy="331" rx="2.4" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M512.6 334Q513.2 331 511.4 329.2M515 334Q515 329.8 516 328M517.4 334Q516.8 331 519.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M552.6 334Q553.2 331 551.4 329.2M555 334Q555 329.8 556 328M557.4 334Q556.8 331 559.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M565.6 336Q566.2 333 564.4 331.2M568 336Q568 331.8 569 330M570.4 336Q569.8 333 572.2 331.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="569" cy="345" rx="3.1" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="611" cy="405" rx="2.7" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M566.6 428Q567.2 425 565.4 423.2M569 428Q569 423.8 570 422M571.4 428Q570.8 425 573.2 423.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M608.6 468Q609.2 465 607.4 463.2M611 468Q611 463.8 612 462M613.4 468Q612.8 465 615.2 463.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M567 491Q567.6 488 565.8 486.2M569.4 491Q569.4 486.8 570.4 485M571.8 491Q571.2 488 573.6 486.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M580.3 520.3Q580.9 517.3 579.1 515.5M582.7 520.3Q582.7 516.1 583.7 514.3M585.1 520.3Q584.5 517.3 586.9 515.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M632.6 492Q633.2 489 631.4 487.2M635 492Q635 487.8 636 486M637.4 492Q636.8 489 639.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M672.6 492Q673.2 489 671.4 487.2M675 492Q675 487.8 676 486M677.4 492Q676.8 489 679.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M724.6 535Q725.2 532 723.4 530.2M727 535Q727 530.8 728 529M729.4 535Q728.8 532 731.2 530.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M764.2 519.4Q764.8 516.4 763 514.6M766.6 519.4Q766.6 515.2 767.6 513.4M769 519.4Q768.4 516.4 770.8 514.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M768.6 548Q769.2 545 767.4 543.2M771 548Q771 543.8 772 542M773.4 548Q772.8 545 775.2 543.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.6 588Q727.2 585 725.4 583.2M729 588Q729 583.8 730 582M731.4 588Q730.8 585 733.2 583.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M768.6 628Q769.2 625 767.4 623.2M771 628Q771 623.8 772 622M773.4 628Q772.8 625 775.2 623.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M768.6 668Q769.2 665 767.4 663.2M771 668Q771 663.8 772 662M773.4 668Q772.8 665 775.2 663.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.6 708Q727.2 705 725.4 703.2M729 708Q729 703.8 730 702M731.4 708Q730.8 705 733.2 703.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-335" cy="531" rx="2.7" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-315" cy="489" rx="2.1" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-277.4 492Q-276.8 489 -278.6 487.2M-275 492Q-275 487.8 -274 486M-272.6 492Q-273.2 489 -270.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-257.4 492Q-256.8 489 -258.6 487.2M-255 492Q-255 487.8 -254 486M-252.6 492Q-253.2 489 -250.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-215" cy="531" rx="3.3" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-195" cy="531" rx="3.2" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-175" cy="531" rx="3.1" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-157.4 534Q-156.8 531 -158.6 529.2M-155 534Q-155 529.8 -154 528M-152.6 534Q-153.2 531 -150.8 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-137.4 534Q-136.8 531 -138.6 529.2M-135 534Q-135 529.8 -134 528M-132.6 534Q-133.2 531 -130.8 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-117.4 492Q-116.8 489 -118.6 487.2M-115 492Q-115 487.8 -114 486M-112.6 492Q-113.2 489 -110.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-95" cy="489" rx="3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-75" cy="531" rx="2" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-55" cy="531" rx="2.5" ry="1.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-17.4 534Q-16.8 531 -18.6 529.2M-15 534Q-15 529.8 -14 528M-12.6 534Q-13.2 531 -10.8 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M2.6 534Q3.2 531 1.4 529.2M5 534Q5 529.8 6 528M7.4 534Q6.8 531 9.2 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="45" cy="531" rx="2.5" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="85" cy="489" rx="2.3" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="105" cy="489" rx="2" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="125" cy="531" rx="2.6" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="145" cy="531" rx="2.4" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M161 491.8Q161.6 488.8 159.8 487M163.4 491.8Q163.4 487.6 164.4 485.8M165.8 491.8Q165.2 488.8 167.6 487" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="168.8" cy="483.4" rx="2.9" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M166.6 468Q167.2 465 165.4 463.2M169 468Q169 463.8 170 462M171.4 468Q170.8 465 173.2 463.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M209.6 456Q210.2 453 208.4 451.2M212 456Q212 451.8 213 450M214.4 456Q213.8 453 216.2 451.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M194 416.4Q194.6 413.4 192.8 411.6M196.4 416.4Q196.4 412.2 197.4 410.4M198.8 416.4Q198.2 413.4 200.6 411.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="225" cy="409" rx="2.6" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M242.6 454Q243.2 451 241.4 449.2M245 454Q245 449.8 246 448M247.4 454Q246.8 451 249.2 449.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="265" cy="451" rx="2.9" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M302.6 454Q303.2 451 301.4 449.2M305 454Q305 449.8 306 448M307.4 454Q306.8 451 309.2 449.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M354.9 440.3Q355.5 437.3 353.7 435.5M357.3 440.3Q357.3 436.1 358.3 434.3M359.7 440.3Q359.1 437.3 361.5 435.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M368.2 411Q368.8 408 367 406.2M370.6 411Q370.6 406.8 371.6 405M373 411Q372.4 408 374.8 406.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M326.6 348Q327.2 345 325.4 343.2M329 348Q329 343.8 330 342M331.4 348Q330.8 345 333.2 343.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M331 319.4Q331.6 316.4 329.8 314.6M333.4 319.4Q333.4 315.2 334.4 313.4M335.8 319.4Q335.2 316.4 337.6 314.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="373" cy="332" rx="2.1" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M382.6 292Q383.2 289 381.4 287.2M385 292Q385 287.8 386 286M387.4 292Q386.8 289 389.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M402.6 334Q403.2 331 401.4 329.2M405 334Q405 329.8 406 328M407.4 334Q406.8 331 409.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="425" cy="331" rx="2.2" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M442.6 292Q443.2 289 441.4 287.2M445 292Q445 287.8 446 286M447.4 292Q446.8 289 449.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="465" cy="289" rx="2.1" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="545" cy="331" rx="2.5" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="563.4" cy="288.8" rx="3.3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="567.7" cy="287.7" rx="2.7" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="611" cy="265" rx="2.9" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="569" cy="225" rx="3.3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M608.6 208Q609.2 205 607.4 203.2M611 208Q611 203.8 612 202M613.4 208Q612.8 205 615.2 203.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="625" cy="129" rx="2.5" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M642.6 132Q643.2 129 641.4 127.2M645 132Q645 127.8 646 126M647.4 132Q646.8 129 649.2 127.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M682.6 132Q683.2 129 681.4 127.2M685 132Q685 127.8 686 126M687.4 132Q686.8 129 689.2 127.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M721 174.2Q721.6 171.2 719.8 169.4M723.4 174.2Q723.4 170 724.4 168.2M725.8 174.2Q725.2 171.2 727.6 169.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M754.9 145.7Q755.5 142.7 753.7 140.9M757.3 145.7Q757.3 141.5 758.3 139.7M759.7 145.7Q759.1 142.7 761.5 140.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.4 179.6Q727 176.6 725.2 174.8M728.8 179.6Q728.8 175.4 729.8 173.6M731.2 179.6Q730.6 176.6 733 174.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="729" cy="215" rx="2.8" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="771" cy="235" rx="2.6" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M770.6 251Q771.2 248 769.4 246.2M773 251Q773 246.8 774 245M775.4 251Q774.8 248 777.2 246.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="805" cy="291" rx="2.4" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M842.6 252Q843.2 249 841.4 247.2M845 252Q845 247.8 846 246M847.4 252Q846.8 249 849.2 247.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="865" cy="249" rx="2.9" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="885" cy="249" rx="2.5" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M902.6 294Q903.2 291 901.4 289.2M905 294Q905 289.8 906 288M907.4 294Q906.8 291 909.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M922.6 252Q923.2 249 921.4 247.2M925 252Q925 247.8 926 246M927.4 252Q926.8 249 929.2 247.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M942.6 294Q943.2 291 941.4 289.2M945 294Q945 289.8 946 288M947.4 294Q946.8 291 949.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="965" cy="249" rx="2.1" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="985" cy="291" rx="2.5" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1062.6 294Q1063.2 291 1061.4 289.2M1065 294Q1065 289.8 1066 288M1067.4 294Q1066.8 291 1069.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1082.6 294Q1083.2 291 1081.4 289.2M1085 294Q1085 289.8 1086 288M1087.4 294Q1086.8 291 1089.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1125" cy="249" rx="2.2" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1162.6 294Q1163.2 291 1161.4 289.2M1165 294Q1165 289.8 1166 288M1167.4 294Q1166.8 291 1169.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1182.6 294Q1183.2 291 1181.4 289.2M1185 294Q1185 289.8 1186 288M1187.4 294Q1186.8 291 1189.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1205" cy="249" rx="3.3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1222.6 294Q1223.2 291 1221.4 289.2M1225 294Q1225 289.8 1226 288M1227.4 294Q1226.8 291 1229.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 214L1070 208L960 236L860 238Z" fill="#6b4470" opacity="0.26"/>
<path d="M884 194H1086L1094 214H876Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M896 180H1074L1086 194H884Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M903 190L937 188L810.5 222.2L776.5 231.4Z" fill="#6b4470" opacity="0.18"/>
<path d="M898 190H942V181H898Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M903 181L904 -40L936 -40L937 181Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M905 180L906 -30L913.2 -37L913.2 180Z" fill="#fbf0d6"/>
<path d="M928.5 180L928.5 -32L935 -26L935 180Z" fill="#c4a984"/>
<path d="M914.6 178L914.6 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M921.4 178L921.4 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M927.5 178L927.5 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M897 -40H943L946 -50H894Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="900" cy="-42" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="900" cy="-42" r="2" fill="#9c846f"/>
<circle cx="940" cy="-42" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="940" cy="-42" r="2" fill="#9c846f"/>
<path d="M961 192L995 190L867.4 224.5L833.4 233.8Z" fill="#6b4470" opacity="0.18"/>
<path d="M956 192H1000V183H956Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M961 183L962 -40L994 -40L995 183Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M963 182L964 -30L971.2 -37L971.2 182Z" fill="#fbf0d6"/>
<path d="M986.5 182L986.5 -32L993 -26L993 182Z" fill="#c4a984"/>
<path d="M972.6 180L972.6 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M979.4 180L979.4 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M985.5 180L985.5 -26" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M955 -40H1001L1004 -50H952Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="958" cy="-42" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="958" cy="-42" r="2" fill="#9c846f"/>
<circle cx="998" cy="-42" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="998" cy="-42" r="2" fill="#9c846f"/>
<path d="M1019 190L1053 188L987 206.8L953 211.6Z" fill="#6b4470" opacity="0.18"/>
<path d="M1014 190H1058V181H1014Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1019 181L1020 76L1029.2 67L1036 78L1043.48 70L1052 82L1053 181Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1021 180L1022 80L1029.2 73L1029.2 180Z" fill="#fbf0d6"/>
<path d="M1044.5 180L1044.5 78L1051 84L1051 180Z" fill="#c4a984"/>
<path d="M1030.6 178L1030.6 84" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1037.4 178L1037.4 84" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1043.5 178L1043.5 84" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1056 196L1098 176L1108 190L1068 214Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="1103" cy="183" rx="6" ry="10" fill="#fbf0d6"/>
<path d="M875.2 220Q876.4 214 872.8 210.4M880 220Q880 211.6 881 208M884.8 220Q883.6 214 888.4 210.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.2 224Q1006.4 218 1002.8 214.4M1010 224Q1010 215.6 1011 212M1014.8 224Q1013.6 218 1018.4 214.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1089.2 220Q1090.4 214 1086.8 210.4M1094 220Q1094 211.6 1095 208M1098.8 220Q1097.6 214 1102.4 210.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="868.7" cy="209" rx="12.1" ry="3.3" fill="#6b4470" opacity="0.24"/>
<path d="M862.1 208Q861 198.1 869.8 195.9Q881.9 197 883 208Q872 211.3 862.1 208Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M865.4 204.7Q865.4 198.1 874.2 198.1Q869.8 201.4 865.4 204.7Z" fill="#fbf0d6"/>
<ellipse cx="949" cy="222" rx="11" ry="3.3" fill="#6b4470" opacity="0.26"/>
<path d="M947.6 191.2Q936.6 202.2 939.9 214.3Q943.2 222 952 222Q960.8 222 964.1 214.3Q967.4 202.2 956.4 191.2Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M947.6 192.3Q938.8 202.2 941 212.1Q943.2 200 949.8 192.3Z" fill="#ecae78"/>
<path d="M945.4 187.9H958.6L956.4 192.3H947.6Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M939.9 205.5Q932.2 200 942.1 194.5M964.1 205.5Q971.8 200 961.9 194.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M941 206.6Q952 209.9 963 206.6" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="963" cy="226" rx="8" ry="2.4" fill="#6b4470" opacity="0.26"/>
<path d="M962.8 203.6Q954.8 211.6 957.2 220.4Q959.6 226 966 226Q972.4 226 974.8 220.4Q977.2 211.6 969.2 203.6Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M962.8 204.4Q956.4 211.6 958 218.8Q959.6 210 964.4 204.4Z" fill="#ecae78"/>
<path d="M961.2 201.2H970.8L969.2 204.4H962.8Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M957.2 214Q951.6 210 958.8 206M974.8 214Q980.4 210 973.2 206" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M958 214.8Q966 217.2 974 214.8" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-176" cy="562" rx="56" ry="14" fill="#6b4470" opacity="0.28"/>
<ellipse cx="-168" cy="552" rx="52" ry="20" fill="#e6d3ae"/>
<ellipse cx="-168" cy="548" rx="40" ry="13" fill="#3fa9b4"/>
<path d="M-196 546C-197 544.3 -183.7 540.2 -176 540C-168.3 539.8 -151 543.3 -150 545C-149 546.7 -162.3 549.8 -170 550C-177.7 550.2 -195 547.7 -196 546Z" fill="#9ad9d2"/>
<path d="M-175 548L-161 546L-184.1 553.9L-198.1 555.6Z" fill="#6b4470" opacity="0.18"/>
<path d="M-180 548H-156V539H-180Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-175 539L-174 506L-162 506L-161 539Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-173 538L-172 516L-170.8 509L-170.8 538Z" fill="#fbf0d6"/>
<path d="M-164.5 538L-164.5 514L-163 520L-163 538Z" fill="#c4a984"/>
<path d="M-170.2 536L-170.2 520" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-167.4 536L-167.4 520" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-164.9 536L-164.9 520" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-181 506H-155L-152 496H-184Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="-178" cy="504" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="-178" cy="504" r="2" fill="#9c846f"/>
<circle cx="-158" cy="504" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="-158" cy="504" r="2" fill="#9c846f"/>
<ellipse cx="-168" cy="494" rx="18" ry="7" fill="#fbf0d6"/>
<ellipse cx="-168" cy="493" rx="11" ry="3.6" fill="#3fa9b4"/>
<ellipse cx="-105" cy="566" rx="11" ry="3.3" fill="#6b4470" opacity="0.26"/>
<path d="M-106.4 535.2Q-117.4 546.2 -114.1 558.3Q-110.8 566 -102 566Q-93.2 566 -89.9 558.3Q-86.6 546.2 -97.6 535.2Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-106.4 536.3Q-115.2 546.2 -113 556.1Q-110.8 544 -104.2 536.3Z" fill="#ecae78"/>
<path d="M-108.6 531.9H-95.4L-97.6 536.3H-106.4Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-114.1 549.5Q-121.8 544 -111.9 538.5M-89.9 549.5Q-82.2 544 -92.1 538.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-113 550.6Q-102 553.9 -91 550.6" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-235.9" cy="567" rx="14.3" ry="3.9" fill="#6b4470" opacity="0.24"/>
<path d="M-243.7 566Q-245 554.3 -234.6 551.7Q-220.3 553 -219 566Q-232 569.9 -243.7 566Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-239.8 562.1Q-239.8 554.3 -229.4 554.3Q-234.6 558.2 -239.8 562.1Z" fill="#fbf0d6"/>
<path d="M920 462L1144 458L1064 492L874 494Z" fill="#6b4470" opacity="0.26"/>
<path d="M924 462V360Q928 322 970 304Q1006 292 1030 306L1022 324L1032 332Q1002 326 982 340Q962 356 962 384V462Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M928 460V362Q932 326 970 310Q992 302 1012 304Q974 316 954 340Q938 360 938 390V460Z" fill="#fbf0d6"/>
<path d="M1076 462V382Q1076 360 1064 346L1080 340L1074 330L1094 322Q1122 350 1118 390V462Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M1098 458V386Q1098 356 1084 338L1094 332Q1114 356 1112 394V458Z" fill="#c4a984"/>
<path d="M926 380H962" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1078 380H1118" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M926 408H962" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1078 408H1118" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M926 436H962" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1078 436H1118" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 330l20 18" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M966 310l10 24" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1000 300l2 26" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M916 462H970V474H916ZM1068 462H1126V474H1068Z" fill="#c4a984" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M992 466L1012 446L1038 450L1048 470L1020 480Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M996 464L1013 449L1035 453L1020 458Z" fill="#fbf0d6"/>
<path d="M1020 459V473M1020 464.6L1025.6 460.4" fill="none" stroke="#7a6350" stroke-width="2.2399999999999998" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M908.8 478Q910.1 471.5 906.2 467.6M914 478Q914 468.9 915 465M919.2 478Q917.9 471.5 923.1 467.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M978.8 482Q980.1 475.5 976.2 471.6M984 482Q984 472.9 985 469M989.2 482Q987.9 475.5 993.1 471.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1058.8 480Q1060.1 473.5 1056.2 469.6M1064 480Q1064 470.9 1065 467M1069.2 480Q1067.9 473.5 1073.1 469.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1128.8 476Q1130.1 469.5 1126.2 465.6M1134 476Q1134 466.9 1135 463M1139.2 476Q1137.9 469.5 1143.1 465.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1141.8" cy="471" rx="15.4" ry="4.2" fill="#6b4470" opacity="0.24"/>
<path d="M1133.4 470Q1132 457.4 1143.2 454.6Q1158.6 456 1160 470Q1146 474.2 1133.4 470Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1137.6 465.8Q1137.6 457.4 1148.8 457.4Q1143.2 461.6 1137.6 465.8Z" fill="#fbf0d6"/>
<ellipse cx="-32.8" cy="58" rx="19.2" ry="3.6" fill="#6b4470" opacity="0.24"/>
<path d="M-22.4 56V48H-17.6V56Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-20 0Q-8.799999999999999 17.599999999999994 -9.6 35.2Q-11.2 50.4 -20 51.2Q-28.8 50.4 -30.4 35.2Q-31.200000000000003 17.599999999999994 -20 0Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-19 3.1999999999999957Q-10.399999999999999 19.199999999999996 -11.2 35.2Q-12 46.4 -17.6 48.8Q-14.399999999999999 32 -19 3.1999999999999957Z" fill="#6e8f47"/>
<path d="M-24.8 36.8q1.6 4 4 4.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-22.4 24q1.6 4 4 4.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-17.6 40q1.6 4 4 4.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-25.6 27.2q1.6 4 4 4.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-329.6" cy="68" rx="26.4" ry="5" fill="#6b4470" opacity="0.24"/>
<path d="M-315.3 66V55H-308.7V66Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-312 -11Q-296.6 13.199999999999996 -297.7 37.4Q-299.9 58.3 -312 59.4Q-324.1 58.3 -326.3 37.4Q-327.4 13.199999999999996 -312 -11Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-311 -6.6000000000000085Q-298.8 15.399999999999999 -299.9 37.4Q-301 52.8 -308.7 56.1Q-304.3 33 -311 -6.6000000000000085Z" fill="#6e8f47"/>
<path d="M-318.6 39.599999999999994q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-315.3 22q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-308.7 44q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-319.7 26.4q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-166" cy="98" rx="24" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M-153 96V86H-147V96Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-150 26Q-136 48 -137 70Q-139 89 -150 90Q-161 89 -163 70Q-164 48 -150 26Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-149 30Q-138 50 -139 70Q-140 84 -147 87Q-143 66 -149 30Z" fill="#6e8f47"/>
<path d="M-156 72q2 5 5 6" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-153 56q2 5 5 6" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-147 76q2 5 5 6" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-157 60q2 5 5 6" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-144" cy="106" rx="30" ry="5.6" fill="#6b4470" opacity="0.24"/>
<path d="M-127.75 104V91.5H-120.25V104Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-124 16.5Q-106.5 44 -107.75 71.5Q-110.25 95.25 -124 96.5Q-137.75 95.25 -140.25 71.5Q-141.5 44 -124 16.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-123 21.5Q-109 46.5 -110.25 71.5Q-111.5 89 -120.25 92.75Q-115.25 66.5 -123 21.5Z" fill="#6e8f47"/>
<path d="M-131.5 74q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-127.75 54q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-120.25 79q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-132.75 59q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1162.8" cy="136" rx="34.8" ry="6.5" fill="#6b4470" opacity="0.24"/>
<path d="M1181.65 134V119.5H1190.35V134Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1186 32.5Q1206.3 64.4 1204.85 96.30000000000001Q1201.95 123.85 1186 125.3Q1170.05 123.85 1167.15 96.30000000000001Q1165.7 64.4 1186 32.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1187 38.3Q1203.4 67.3 1201.95 96.30000000000001Q1200.5 116.6 1190.35 120.95Q1196.15 90.5 1187 38.3Z" fill="#6e8f47"/>
<path d="M1177.3 99.2q2.9 7.25 7.25 8.7" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1181.65 76q2.9 7.25 7.25 8.7" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1190.35 105q2.9 7.25 7.25 8.7" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1175.85 81.80000000000001q2.9 7.25 7.25 8.7" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1104.4" cy="142" rx="38.4" ry="7.2" fill="#6b4470" opacity="0.24"/>
<path d="M1125.2 140V124H1134.8V140Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1130 28Q1152.4 63.19999999999999 1150.8 98.4Q1147.6 128.8 1130 130.4Q1112.4 128.8 1109.2 98.4Q1107.6 63.19999999999999 1130 28Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1131 34.39999999999999Q1149.2 66.39999999999999 1147.6 98.4Q1146 120.8 1134.8 125.6Q1141.2 92 1131 34.39999999999999Z" fill="#6e8f47"/>
<path d="M1120.4 101.6q3.2 8 8 9.600000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1125.2 76q3.2 8 8 9.600000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1134.8 108q3.2 8 8 9.600000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1118.8 82.4q3.2 8 8 9.600000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1140" cy="160" rx="30" ry="5.6" fill="#6b4470" opacity="0.24"/>
<path d="M1156.25 158V145.5H1163.75V158Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1160 70.5Q1177.5 98 1176.25 125.5Q1173.75 149.25 1160 150.5Q1146.25 149.25 1143.75 125.5Q1142.5 98 1160 70.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1161 75.5Q1175 100.5 1173.75 125.5Q1172.5 143 1163.75 146.75Q1168.75 120.5 1161 75.5Z" fill="#6e8f47"/>
<path d="M1152.5 128q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1156.25 108q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1163.75 133q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1151.25 113q2.5 6.25 6.25 7.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-311.2" cy="174" rx="28.8" ry="5.4" fill="#6b4470" opacity="0.24"/>
<path d="M-295.6 172V160H-288.4V172Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-292 88Q-275.2 114.4 -276.4 140.8Q-278.8 163.6 -292 164.8Q-305.2 163.6 -307.6 140.8Q-308.8 114.4 -292 88Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-291 92.8Q-277.6 116.80000000000001 -278.8 140.8Q-280 157.6 -288.4 161.2Q-283.6 136 -291 92.8Z" fill="#6e8f47"/>
<path d="M-299.2 143.2q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-295.6 124q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-288.4 148q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-300.4 128.8q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-279.6" cy="188" rx="32.4" ry="6.1" fill="#6b4470" opacity="0.24"/>
<path d="M-262.05 186V172.5H-253.95V186Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-258 91.5Q-239.1 121.19999999999999 -240.45 150.9Q-243.15 176.55 -258 177.9Q-272.85 176.55 -275.55 150.9Q-276.9 121.19999999999999 -258 91.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-257 96.89999999999999Q-241.8 123.9 -243.15 150.9Q-244.5 169.8 -253.95 173.85Q-248.55 145.5 -257 96.89999999999999Z" fill="#6e8f47"/>
<path d="M-266.1 153.6q2.7 6.75 6.75 8.100000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-262.05 132q2.7 6.75 6.75 8.100000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-253.95 159q2.7 6.75 6.75 8.100000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-267.45 137.4q2.7 6.75 6.75 8.100000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-346" cy="192" rx="36" ry="6.8" fill="#6b4470" opacity="0.24"/>
<path d="M-326.5 190V175H-317.5V190Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-322 85Q-301 118 -302.5 151Q-305.5 179.5 -322 181Q-338.5 179.5 -341.5 151Q-343 118 -322 85Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-321 91Q-304 121 -305.5 151Q-307 172 -317.5 176.5Q-311.5 145 -321 91Z" fill="#6e8f47"/>
<path d="M-331 154q3 7.5 7.5 9" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-326.5 130q3 7.5 7.5 9" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-317.5 160q3 7.5 7.5 9" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-332.5 136q3 7.5 7.5 9" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1200.4" cy="222" rx="26.4" ry="5" fill="#6b4470" opacity="0.24"/>
<path d="M1214.7 220V209H1221.3V220Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1218 143Q1233.4 167.2 1232.3 191.4Q1230.1 212.3 1218 213.4Q1205.9 212.3 1203.7 191.4Q1202.6 167.2 1218 143Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1219 147.39999999999998Q1231.2 169.4 1230.1 191.4Q1229 206.8 1221.3 210.1Q1225.7 187 1219 147.39999999999998Z" fill="#6e8f47"/>
<path d="M1211.4 193.6q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1214.7 176q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1221.3 198q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1210.3 180.4q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1125.2" cy="392" rx="31.2" ry="5.9" fill="#6b4470" opacity="0.24"/>
<path d="M1142.1 390V377H1149.9V390Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1146 299Q1164.2 327.6 1162.9 356.2Q1160.3 380.9 1146 382.2Q1131.7 380.9 1129.1 356.2Q1127.8 327.6 1146 299Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1147 304.2Q1161.6 330.2 1160.3 356.2Q1159 374.4 1149.9 378.3Q1155.1 351 1147 304.2Z" fill="#6e8f47"/>
<path d="M1138.2 358.8q2.6 6.5 6.5 7.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1142.1 338q2.6 6.5 6.5 7.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1149.9 364q2.6 6.5 6.5 7.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1136.9 343.2q2.6 6.5 6.5 7.800000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1192.4" cy="398" rx="26.4" ry="5" fill="#6b4470" opacity="0.24"/>
<path d="M1206.7 396V385H1213.3V396Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1210 319Q1225.4 343.2 1224.3 367.4Q1222.1 388.3 1210 389.4Q1197.9 388.3 1195.7 367.4Q1194.6 343.2 1210 319Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1211 323.4Q1223.2 345.4 1222.1 367.4Q1221 382.8 1213.3 386.1Q1217.7 363 1211 323.4Z" fill="#6e8f47"/>
<path d="M1203.4 369.6q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1206.7 352q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1213.3 374q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1202.3 356.4q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1157.2" cy="406" rx="37.2" ry="7" fill="#6b4470" opacity="0.24"/>
<path d="M1177.35 404V388.5H1186.65V404Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1182 295.5Q1203.7 329.6 1202.15 363.7Q1199.05 393.15 1182 394.7Q1164.95 393.15 1161.85 363.7Q1160.3 329.6 1182 295.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1183 301.7Q1200.6 332.7 1199.05 363.7Q1197.5 385.4 1186.65 390.05Q1192.85 357.5 1183 301.7Z" fill="#6e8f47"/>
<path d="M1172.7 366.8q3.1 7.75 7.75 9.3" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1177.35 342q3.1 7.75 7.75 9.3" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1186.65 373q3.1 7.75 7.75 9.3" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1171.15 348.2q3.1 7.75 7.75 9.3" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1130.8" cy="642" rx="28.8" ry="5.4" fill="#6b4470" opacity="0.24"/>
<path d="M1146.4 640V628H1153.6V640Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1150 556Q1166.8 582.4 1165.6 608.8Q1163.2 631.6 1150 632.8Q1136.8 631.6 1134.4 608.8Q1133.2 582.4 1150 556Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1151 560.8Q1164.4 584.8 1163.2 608.8Q1162 625.6 1153.6 629.2Q1158.4 604 1151 560.8Z" fill="#6e8f47"/>
<path d="M1142.8 611.2q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1146.4 592q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1153.6 616q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1141.6 596.8q2.4 6 6 7.199999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-330.4" cy="642" rx="33.6" ry="6.3" fill="#6b4470" opacity="0.24"/>
<path d="M-312.2 640V626H-303.8V640Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-308 542Q-288.4 572.8 -289.8 603.6Q-292.6 630.2 -308 631.6Q-323.4 630.2 -326.2 603.6Q-327.6 572.8 -308 542Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-307 547.6Q-291.2 575.6 -292.6 603.6Q-294 623.2 -303.8 627.4Q-298.2 598 -307 547.6Z" fill="#6e8f47"/>
<path d="M-316.4 606.4q2.8 7 7 8.399999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-312.2 584q2.8 7 7 8.399999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-303.8 612q2.8 7 7 8.399999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-317.8 589.6q2.8 7 7 8.399999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="985.6" cy="642" rx="21.6" ry="4.1" fill="#6b4470" opacity="0.24"/>
<path d="M997.3 640V631H1002.7V640Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1000 577Q1012.6 596.8 1011.7 616.6Q1009.9 633.7 1000 634.6Q990.1 633.7 988.3 616.6Q987.4 596.8 1000 577Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1001 580.6Q1010.8 598.6 1009.9 616.6Q1009 629.2 1002.7 631.9Q1006.3 613 1001 580.6Z" fill="#6e8f47"/>
<path d="M994.6 618.4q1.8 4.5 4.5 5.4" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M997.3 604q1.8 4.5 4.5 5.4" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1002.7 622q1.8 4.5 4.5 5.4" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M993.7 607.6q1.8 4.5 4.5 5.4" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-289.6" cy="654" rx="26.4" ry="5" fill="#6b4470" opacity="0.24"/>
<path d="M-275.3 652V641H-268.7V652Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-272 575Q-256.6 599.2 -257.7 623.4Q-259.9 644.3 -272 645.4Q-284.1 644.3 -286.3 623.4Q-287.4 599.2 -272 575Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-271 579.4Q-258.8 601.4 -259.9 623.4Q-261 638.8 -268.7 642.1Q-264.3 619 -271 579.4Z" fill="#6e8f47"/>
<path d="M-278.6 625.6q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-275.3 608q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-268.7 630q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-279.7 612.4q2.2 5.5 5.5 6.6000000000000005" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-232.6" cy="108" rx="32.4" ry="6.3" fill="#6b4470" opacity="0.26"/>
<path d="M-230.8 108Q-225.4 102.6 -226.3 93.6Q-232.6 86.4 -239.8 79.2L-233.5 75.6Q-225.4 82.8 -221.8 84.6Q-220 75.6 -214.6 70.2L-208.3 73.8Q-214.6 81 -213.7 90Q-214.6 100.8 -208.3 108Q-215.5 105.3 -219.1 109.8Q-223.6 105.3 -230.8 108Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-223.6 104.4Q-217.3 97.2 -220.9 88.2" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-217.2 70.2C-217.3 72.7 -221.1 75.3 -223.2 77.6C-225.3 79.9 -227 82.9 -229.9 84C-232.8 85 -236.9 84 -240.5 83.8C-244.2 83.6 -249.1 84 -251.8 82.5C-254.5 80.9 -256.1 77.3 -256.9 74.5C-257.8 71.7 -258.1 68.4 -256.9 65.9C-255.8 63.4 -252.6 61.2 -249.9 59.6C-247.2 57.9 -244 56.5 -240.7 55.9C-237.3 55.3 -232.7 55 -229.7 56.1C-226.7 57.2 -224.6 60.2 -222.6 62.5C-220.5 64.9 -217 67.7 -217.2 70.2Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-223.3 67.5C-223.2 69.9 -222.6 73 -224.3 74.8C-226 76.5 -230.4 77.5 -233.7 78C-237 78.4 -241.2 78.6 -244.1 77.5C-247.1 76.5 -250.6 73.8 -251.4 71.6C-252.3 69.3 -250.5 66.3 -249.3 64C-248 61.7 -246.5 58.8 -243.9 57.7C-241.3 56.7 -237.1 57.2 -233.8 57.6C-230.6 58 -226.2 58.6 -224.4 60.3C-222.7 61.9 -223.3 65.1 -223.3 67.5Z" fill="#8f9e66"/>
<ellipse cx="-251.9" cy="68.4" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-239.6" cy="69.9" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-231.8" cy="65.6" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-225.5" cy="66.1" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-249.5" cy="75" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-232.7" cy="76.2" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-238.1" cy="69.8" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-227.3" cy="70.6" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-230.2" cy="63.2" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-243.7" cy="60.6" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-248.2" cy="65.6" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-229.5" cy="73.3" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-251.9" cy="68.1" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-247" cy="74.4" rx="2.7" ry="1.4" fill="#bac48a"/>
<path d="M-183.1 66.6C-183.1 69.7 -183.9 73.6 -186.1 75.9C-188.2 78.2 -192.7 79.1 -196.1 80.3C-199.6 81.5 -203.5 83.6 -206.7 83.1C-209.9 82.7 -212.7 79.6 -215.5 77.6C-218.2 75.7 -221.8 73.9 -223.2 71.3C-224.6 68.6 -224.9 64.6 -223.8 61.8C-222.7 59 -219.5 56.6 -216.6 54.5C-213.8 52.3 -210.3 49.3 -206.9 49C-203.5 48.7 -199.6 51.4 -196.1 52.8C-192.6 54.2 -188.2 55 -186 57.3C-183.9 59.5 -183.1 63.5 -183.1 66.6Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-186.4 63.9C-186.4 66.5 -188 69.9 -190.3 71.5C-192.5 73.1 -196.6 73.2 -199.8 73.5C-203 73.9 -206.7 74.6 -209.3 73.6C-211.8 72.6 -213.7 69.9 -215 67.6C-216.3 65.2 -218.3 61.7 -217.3 59.6C-216.3 57.4 -211.9 55.9 -208.9 54.7C-205.9 53.4 -202.4 51.7 -199.3 51.9C-196.1 52.2 -192.2 54.2 -190.1 56.2C-187.9 58.1 -186.3 61.3 -186.4 63.9Z" fill="#8f9e66"/>
<ellipse cx="-203.8" cy="68.3" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-201.9" cy="61" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-204.6" cy="71" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-218.9" cy="69" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-203.7" cy="70.2" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-198.8" cy="60.8" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-216.6" cy="73.5" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-205.1" cy="74.4" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-200.8" cy="78.1" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-206.3" cy="54.9" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-217.6" cy="65.8" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-207.2" cy="62.8" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-211.5" cy="59.4" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-209.2" cy="76.8" rx="2.7" ry="1.4" fill="#bac48a"/>
<path d="M-201.8 55.8C-201.7 58.9 -200.1 63.1 -202.1 65.3C-204.1 67.5 -209.8 68 -213.6 69.3C-217.4 70.6 -221.3 73.2 -225.1 73.1C-229 73 -233.6 70.8 -236.7 68.7C-239.8 66.6 -242.7 63.4 -243.5 60.6C-244.2 57.7 -242.4 54.5 -241.3 51.5C-240.3 48.5 -240.2 44 -237.4 42.3C-234.6 40.6 -228.7 41.5 -224.6 41.2C-220.5 40.9 -216.2 39.7 -212.5 40.6C-208.9 41.5 -204.6 44.1 -202.8 46.6C-201 49.2 -201.9 52.7 -201.8 55.8Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-203.6 53.1C-204 55.6 -206.3 57.9 -208.5 59.9C-210.7 62 -213.7 65.2 -216.9 65.6C-220.1 66 -224.3 63.7 -227.5 62.3C-230.7 60.9 -234.6 59.4 -236 57.2C-237.3 55 -237 51.3 -235.6 49.1C-234.2 46.8 -230.8 44.9 -227.7 43.6C-224.6 42.4 -220.7 41.6 -217.2 41.8C-213.6 42 -208.7 43.1 -206.4 45C-204.1 46.9 -203.3 50.6 -203.6 53.1Z" fill="#8f9e66"/>
<ellipse cx="-214.3" cy="49.4" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-216.7" cy="51.9" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-226.1" cy="49.3" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-206.7" cy="59.3" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-218.3" cy="64.6" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-226.4" cy="55.9" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-214.7" cy="46.6" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-220.4" cy="58.9" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-231.2" cy="56.3" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-226.8" cy="50.1" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-237.4" cy="51.8" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-227.9" cy="53.7" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-231.4" cy="55" rx="2.7" ry="1.4" fill="#324d2e"/>
<ellipse cx="-236.5" cy="53.2" rx="2.7" ry="1.4" fill="#bac48a"/>
<ellipse cx="-206.1" cy="596" rx="41.4" ry="8" fill="#6b4470" opacity="0.26"/>
<path d="M-203.8 596Q-196.9 589.1 -198 577.6Q-206.1 568.4 -215.3 559.2L-207.2 554.6Q-196.9 563.8 -192.3 566.1Q-190 554.6 -183.1 547.7L-175 552.3Q-183.1 561.5 -181.9 573Q-183.1 586.8 -175 596Q-184.2 592.6 -188.8 598.3Q-194.6 592.6 -203.8 596Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-194.6 591.4Q-186.5 582.2 -191.1 570.7" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-186.4 547.7C-186.5 550.9 -191.4 554.2 -194.1 557.1C-196.8 560 -198.9 564 -202.6 565.3C-206.3 566.6 -211.6 565.4 -216.2 565.1C-220.9 564.8 -227.1 565.4 -230.6 563.4C-234.1 561.4 -236.1 556.7 -237.2 553.2C-238.3 549.7 -238.7 545.4 -237.2 542.2C-235.7 539 -231.7 536.3 -228.2 534.1C-224.8 532 -220.7 530.2 -216.4 529.4C-212.1 528.7 -206.2 528.3 -202.4 529.7C-198.5 531.1 -195.9 534.9 -193.3 537.9C-190.6 540.9 -186.2 544.5 -186.4 547.7Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-194.2 544.3C-194.1 547.3 -193.3 551.3 -195.5 553.6C-197.7 555.8 -203.2 557.1 -207.5 557.6C-211.7 558.2 -217 558.4 -220.8 557.1C-224.6 555.7 -229.1 552.3 -230.2 549.4C-231.3 546.5 -229 542.7 -227.4 539.8C-225.8 536.9 -223.9 533.1 -220.6 531.8C-217.3 530.4 -211.8 531 -207.6 531.6C-203.5 532.1 -197.9 532.9 -195.7 535C-193.4 537.1 -194.2 541.2 -194.2 544.3Z" fill="#8f9e66"/>
<ellipse cx="-230.8" cy="545.4" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-215.1" cy="547.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-205.1" cy="541.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-197.1" cy="542.5" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-227.6" cy="553.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-206.2" cy="555.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-213.1" cy="547.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-199.4" cy="548.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-203" cy="538.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-220.3" cy="535.4" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-226" cy="541.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-202.1" cy="551.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-230.7" cy="545" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-224.5" cy="553.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<path d="M-142.8 543.1C-142.9 547.1 -143.8 552.1 -146.6 555C-149.4 558 -155.1 559.1 -159.5 560.7C-163.9 562.2 -168.9 564.8 -173 564.2C-177.1 563.6 -180.7 559.7 -184.2 557.2C-187.7 554.7 -192.3 552.4 -194.1 549.1C-195.9 545.7 -196.3 540.5 -194.9 537C-193.5 533.4 -189.3 530.3 -185.7 527.6C-182.1 524.9 -177.6 521 -173.3 520.6C-168.9 520.3 -163.9 523.7 -159.5 525.5C-155 527.3 -149.4 528.2 -146.6 531.2C-143.8 534.1 -142.8 539.1 -142.8 543.1Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-147 539.7C-147.1 542.9 -149.2 547.3 -152 549.4C-154.9 551.4 -160.1 551.5 -164.2 552C-168.2 552.4 -173 553.4 -176.3 552.1C-179.5 550.8 -181.9 547.3 -183.6 544.3C-185.3 541.3 -187.8 536.9 -186.5 534.1C-185.2 531.4 -179.6 529.5 -175.8 527.8C-172 526.2 -167.5 524 -163.5 524.4C-159.5 524.7 -154.5 527.2 -151.8 529.8C-149 532.3 -147 536.4 -147 539.7Z" fill="#8f9e66"/>
<ellipse cx="-169.4" cy="545.3" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-166.9" cy="536" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-170.3" cy="548.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-188.6" cy="546.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-169.1" cy="547.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-162.9" cy="535.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-185.7" cy="551.9" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-171" cy="553" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-165.5" cy="557.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-172.5" cy="528.2" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-187" cy="542.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-173.7" cy="538.2" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-179.2" cy="533.9" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-176.2" cy="556.2" rx="3.5" ry="1.7" fill="#bac48a"/>
<path d="M-166.7 529.3C-166.6 533.3 -164.6 538.6 -167.1 541.4C-169.6 544.3 -176.9 544.9 -181.8 546.5C-186.7 548.2 -191.6 551.5 -196.5 551.4C-201.5 551.3 -207.4 548.4 -211.3 545.8C-215.3 543.1 -219 539.1 -220 535.4C-221 531.7 -218.6 527.7 -217.3 523.8C-216 519.9 -215.8 514.3 -212.2 512.1C-208.6 509.9 -201.2 511 -195.9 510.6C-190.6 510.3 -185.1 508.7 -180.5 509.9C-175.8 511 -170.3 514.3 -168 517.6C-165.7 520.8 -166.8 525.3 -166.7 529.3Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-169.1 525.9C-169.5 529 -172.5 531.9 -175.3 534.6C-178.1 537.3 -182 541.4 -186 541.9C-190.1 542.4 -195.5 539.4 -199.6 537.7C-203.7 535.9 -208.7 534 -210.4 531.1C-212.2 528.3 -211.7 523.6 -210 520.7C-208.2 517.8 -203.8 515.3 -199.8 513.8C-195.9 512.2 -191 511.1 -186.4 511.4C-181.9 511.7 -175.5 513.1 -172.6 515.5C-169.7 517.9 -168.6 522.7 -169.1 525.9Z" fill="#8f9e66"/>
<ellipse cx="-182.7" cy="521.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-185.7" cy="524.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-197.8" cy="520.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-173.1" cy="533.8" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-187.9" cy="540.5" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-198.2" cy="529.5" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-183.2" cy="517.6" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-190.5" cy="533.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-204.2" cy="529.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-198.6" cy="522" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-212.2" cy="524.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-200.1" cy="526.6" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-204.5" cy="528.3" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="-211" cy="526" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="-89.3" cy="640" rx="34.2" ry="6.7" fill="#6b4470" opacity="0.26"/>
<path d="M-87.4 640Q-81.7 634.3 -82.6 624.8Q-89.3 617.2 -96.9 609.6L-90.2 605.8Q-81.7 613.4 -77.9 615.3Q-76 605.8 -70.3 600.1L-63.6 603.9Q-70.3 611.5 -69.3 621Q-70.3 632.4 -63.6 640Q-71.2 637.2 -75 641.9Q-79.8 637.2 -87.4 640Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-79.8 636.2Q-73.1 628.6 -76.9 619.1" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-73 600.1C-73.1 602.7 -77.1 605.4 -79.4 607.9C-81.6 610.3 -83.4 613.5 -86.4 614.6C-89.5 615.7 -93.8 614.7 -97.7 614.5C-101.5 614.2 -106.7 614.7 -109.6 613.1C-112.4 611.4 -114.1 607.5 -115 604.6C-115.9 601.7 -116.2 598.2 -115 595.6C-113.8 592.9 -110.4 590.6 -107.6 588.9C-104.7 587.1 -101.4 585.6 -97.8 585C-94.2 584.4 -89.4 584.1 -86.2 585.2C-83 586.4 -80.9 589.5 -78.7 592C-76.5 594.5 -72.9 597.5 -73 600.1Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-79.4 597.3C-79.4 599.8 -78.7 603.1 -80.5 605C-82.4 606.8 -86.9 607.8 -90.4 608.3C-93.9 608.8 -98.3 609 -101.5 607.8C-104.6 606.7 -108.3 603.9 -109.2 601.5C-110.1 599.1 -108.2 596 -106.9 593.6C-105.6 591.1 -104 588.1 -101.2 586.9C-98.5 585.8 -94 586.3 -90.6 586.8C-87.1 587.2 -82.5 587.9 -80.7 589.6C-78.8 591.4 -79.5 594.7 -79.4 597.3Z" fill="#8f9e66"/>
<ellipse cx="-109.7" cy="598.2" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-96.7" cy="599.8" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-88.5" cy="595.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-81.8" cy="595.8" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-107.1" cy="605.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-89.4" cy="606.4" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-95.1" cy="599.6" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-83.7" cy="600.6" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-86.8" cy="592.7" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-101" cy="589.9" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-105.7" cy="595.3" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-86" cy="603.4" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-109.7" cy="597.9" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-104.5" cy="604.6" rx="2.8" ry="1.4" fill="#bac48a"/>
<path d="M-37 596.3C-37.1 599.6 -37.9 603.7 -40.2 606.2C-42.5 608.6 -47.2 609.5 -50.8 610.8C-54.4 612.1 -58.6 614.2 -62 613.7C-65.4 613.2 -68.3 610 -71.2 607.9C-74.1 605.9 -77.9 604 -79.4 601.2C-80.9 598.4 -81.2 594.2 -80 591.2C-78.9 588.3 -75.4 585.8 -72.4 583.5C-69.5 581.3 -65.8 578 -62.2 577.7C-58.6 577.4 -54.5 580.3 -50.8 581.8C-47.1 583.2 -42.4 584 -40.1 586.4C-37.8 588.9 -37 593 -37 596.3Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-40.5 593.5C-40.5 596.2 -42.3 599.8 -44.6 601.5C-47 603.2 -51.3 603.3 -54.7 603.6C-58 604 -62 604.8 -64.7 603.7C-67.3 602.7 -69.3 599.8 -70.7 597.3C-72.1 594.8 -74.2 591.2 -73.1 588.9C-72.1 586.6 -67.4 585 -64.3 583.7C-61.1 582.4 -57.4 580.6 -54.1 580.8C-50.8 581.1 -46.7 583.2 -44.4 585.3C-42.1 587.4 -40.5 590.7 -40.5 593.5Z" fill="#8f9e66"/>
<ellipse cx="-58.9" cy="598.1" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-56.9" cy="590.4" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-59.7" cy="600.9" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-74.8" cy="598.8" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-58.8" cy="600.1" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-53.6" cy="590.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-72.4" cy="603.6" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-60.3" cy="604.5" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-55.8" cy="608.5" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-61.6" cy="584" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-73.5" cy="595.5" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-62.5" cy="592.3" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-67.1" cy="588.7" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-64.6" cy="607.1" rx="2.8" ry="1.4" fill="#bac48a"/>
<path d="M-56.7 584.9C-56.6 588.2 -55 592.6 -57.1 594.9C-59.2 597.3 -65.2 597.7 -69.2 599.1C-73.3 600.5 -77.3 603.2 -81.4 603.1C-85.5 603 -90.4 600.7 -93.6 598.5C-96.9 596.3 -100 593 -100.8 589.9C-101.6 586.9 -99.6 583.6 -98.5 580.4C-97.5 577.1 -97.3 572.5 -94.3 570.7C-91.4 568.9 -85.2 569.8 -80.9 569.5C-76.5 569.2 -72 567.9 -68.1 568.9C-64.3 569.8 -59.7 572.5 -57.8 575.2C-55.9 577.9 -56.9 581.6 -56.7 584.9Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-58.7 582.1C-59.1 584.7 -61.5 587.1 -63.9 589.3C-66.2 591.5 -69.4 594.9 -72.7 595.3C-76.1 595.7 -80.6 593.3 -83.9 591.8C-87.3 590.3 -91.5 588.7 -92.9 586.4C-94.3 584.1 -93.9 580.2 -92.5 577.8C-91 575.4 -87.4 573.3 -84.1 572.1C-80.9 570.8 -76.8 569.9 -73 570.1C-69.3 570.4 -64 571.5 -61.6 573.5C-59.2 575.5 -58.3 579.4 -58.7 582.1Z" fill="#8f9e66"/>
<ellipse cx="-70" cy="578.2" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-72.5" cy="580.7" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-82.5" cy="578" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-62" cy="588.6" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-74.3" cy="594.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-82.8" cy="585" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-70.4" cy="575.2" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-76.4" cy="588.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-87.8" cy="585.4" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-83.1" cy="578.9" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-94.3" cy="580.6" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-84.4" cy="582.7" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="-88" cy="584.1" rx="2.8" ry="1.4" fill="#324d2e"/>
<ellipse cx="-93.4" cy="582.2" rx="2.8" ry="1.4" fill="#bac48a"/>
<ellipse cx="1053.9" cy="610" rx="41.4" ry="8" fill="#6b4470" opacity="0.26"/>
<path d="M1056.2 610Q1063.1 603.1 1062 591.6Q1053.9 582.4 1044.7 573.2L1052.8 568.6Q1063.1 577.8 1067.7 580.1Q1070 568.6 1076.9 561.7L1085 566.3Q1076.9 575.5 1078.1 587Q1076.9 600.8 1085 610Q1075.8 606.6 1071.2 612.3Q1065.4 606.6 1056.2 610Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1065.4 605.4Q1073.5 596.2 1068.9 584.7" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1073.6 561.7C1073.5 564.9 1068.6 568.2 1065.9 571.1C1063.2 574 1061.1 578 1057.4 579.3C1053.7 580.6 1048.4 579.4 1043.8 579.1C1039.1 578.8 1032.9 579.4 1029.4 577.4C1025.9 575.4 1023.9 570.7 1022.8 567.2C1021.7 563.7 1021.3 559.4 1022.8 556.2C1024.3 553 1028.3 550.3 1031.8 548.1C1035.2 546 1039.3 544.2 1043.6 543.4C1047.9 542.7 1053.8 542.3 1057.6 543.7C1061.5 545.1 1064.1 548.9 1066.7 551.9C1069.4 554.9 1073.8 558.5 1073.6 561.7Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1065.8 558.3C1065.9 561.3 1066.7 565.3 1064.5 567.6C1062.3 569.8 1056.8 571.1 1052.5 571.6C1048.3 572.2 1043 572.4 1039.2 571.1C1035.4 569.7 1030.9 566.3 1029.8 563.4C1028.7 560.5 1031 556.7 1032.6 553.8C1034.2 550.9 1036.1 547.1 1039.4 545.8C1042.7 544.4 1048.2 545 1052.4 545.6C1056.5 546.1 1062.1 546.9 1064.3 549C1066.6 551.1 1065.8 555.2 1065.8 558.3Z" fill="#8f9e66"/>
<ellipse cx="1029.2" cy="559.4" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1044.9" cy="561.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1054.9" cy="555.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1062.9" cy="556.5" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1032.4" cy="567.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1053.8" cy="569.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1046.9" cy="561.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1060.6" cy="562.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1057" cy="552.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1039.7" cy="549.4" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1034" cy="555.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1057.9" cy="565.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1029.3" cy="559" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1035.5" cy="567.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<path d="M1117.2 557.1C1117.1 561.1 1116.2 566.1 1113.4 569C1110.6 572 1104.9 573.1 1100.5 574.7C1096.1 576.2 1091.1 578.8 1087 578.2C1082.9 577.6 1079.3 573.7 1075.8 571.2C1072.3 568.7 1067.7 566.4 1065.9 563.1C1064.1 559.7 1063.7 554.5 1065.1 551C1066.5 547.4 1070.7 544.3 1074.3 541.6C1077.9 538.9 1082.4 535 1086.7 534.6C1091.1 534.3 1096.1 537.7 1100.5 539.5C1105 541.3 1110.6 542.2 1113.4 545.2C1116.2 548.1 1117.2 553.1 1117.2 557.1Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1113 553.7C1112.9 556.9 1110.8 561.3 1108 563.4C1105.1 565.4 1099.9 565.5 1095.8 566C1091.8 566.4 1087 567.4 1083.7 566.1C1080.5 564.8 1078.1 561.3 1076.4 558.3C1074.7 555.3 1072.2 550.9 1073.5 548.1C1074.8 545.4 1080.4 543.5 1084.2 541.8C1088 540.2 1092.5 538 1096.5 538.4C1100.5 538.7 1105.5 541.2 1108.2 543.8C1111 546.3 1113 550.4 1113 553.7Z" fill="#8f9e66"/>
<ellipse cx="1090.6" cy="559.3" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1093.1" cy="550" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1089.7" cy="562.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1071.4" cy="560.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1090.9" cy="561.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1097.1" cy="549.7" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1074.3" cy="565.9" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1089" cy="567" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1094.5" cy="571.8" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1087.5" cy="542.2" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1073" cy="556.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1086.3" cy="552.2" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1080.8" cy="547.9" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1083.8" cy="570.2" rx="3.5" ry="1.7" fill="#bac48a"/>
<path d="M1093.3 543.3C1093.4 547.3 1095.4 552.6 1092.9 555.4C1090.4 558.3 1083.1 558.9 1078.2 560.5C1073.3 562.2 1068.4 565.5 1063.5 565.4C1058.5 565.3 1052.6 562.4 1048.7 559.8C1044.7 557.1 1041 553.1 1040 549.4C1039 545.7 1041.4 541.7 1042.7 537.8C1044 533.9 1044.2 528.3 1047.8 526.1C1051.4 523.9 1058.8 525 1064.1 524.6C1069.4 524.3 1074.9 522.7 1079.5 523.9C1084.2 525 1089.7 528.3 1092 531.6C1094.3 534.8 1093.2 539.3 1093.3 543.3Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1090.9 539.9C1090.5 543 1087.5 545.9 1084.7 548.6C1081.9 551.3 1078 555.4 1074 555.9C1069.9 556.4 1064.5 553.4 1060.4 551.7C1056.3 549.9 1051.3 548 1049.6 545.1C1047.8 542.3 1048.3 537.6 1050 534.7C1051.8 531.8 1056.2 529.3 1060.2 527.8C1064.1 526.2 1069 525.1 1073.6 525.4C1078.1 525.7 1084.5 527.1 1087.4 529.5C1090.3 531.9 1091.4 536.7 1090.9 539.9Z" fill="#8f9e66"/>
<ellipse cx="1077.3" cy="535.1" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1074.3" cy="538.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1062.2" cy="534.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1086.9" cy="547.8" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1072.1" cy="554.5" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1061.8" cy="543.5" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1076.8" cy="531.6" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1069.5" cy="547.3" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1055.8" cy="543.9" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1061.4" cy="536" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1047.8" cy="538.1" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1059.9" cy="540.6" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1055.5" cy="542.3" rx="3.5" ry="1.7" fill="#324d2e"/>
<ellipse cx="1049" cy="540" rx="3.5" ry="1.7" fill="#bac48a"/>
<ellipse cx="1138.1" cy="66" rx="30.6" ry="6" fill="#6b4470" opacity="0.26"/>
<path d="M1139.8 66Q1144.9 60.9 1144.1 52.4Q1138.1 45.6 1131.3 38.8L1137.3 35.4Q1144.9 42.2 1148.3 43.9Q1150 35.4 1155.1 30.3L1161.1 33.7Q1155.1 40.5 1156 49Q1155.1 59.2 1161.1 66Q1154.3 63.5 1150.9 67.7Q1146.6 63.5 1139.8 66Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1146.6 62.6Q1152.6 55.8 1149.2 47.3" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1152.7 30.3C1152.6 32.7 1149 35.1 1147 37.2C1145 39.4 1143.4 42.3 1140.7 43.3C1138 44.3 1134.1 43.4 1130.6 43.1C1127.2 42.9 1122.6 43.4 1120 41.9C1117.4 40.4 1115.9 37 1115.1 34.4C1114.3 31.7 1114 28.6 1115.1 26.2C1116.2 23.9 1119.2 21.8 1121.7 20.3C1124.3 18.7 1127.3 17.4 1130.5 16.8C1133.7 16.3 1138 15.9 1140.9 17C1143.7 18 1145.6 20.8 1147.6 23.1C1149.5 25.3 1152.8 27.9 1152.7 30.3Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1146.9 27.8C1146.9 30 1147.6 33 1145.9 34.6C1144.3 36.3 1140.2 37.2 1137.1 37.6C1134 38.1 1130 38.2 1127.2 37.2C1124.4 36.2 1121.1 33.7 1120.3 31.6C1119.5 29.4 1121.2 26.6 1122.3 24.5C1123.5 22.3 1125 19.5 1127.4 18.5C1129.8 17.5 1133.9 18 1137 18.4C1140 18.8 1144.2 19.4 1145.8 20.9C1147.5 22.5 1146.9 25.5 1146.9 27.8Z" fill="#8f9e66"/>
<ellipse cx="1119.9" cy="28.6" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1131.5" cy="30" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1138.8" cy="25.9" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1144.8" cy="26.5" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1122.2" cy="34.9" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1138" cy="35.9" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1132.9" cy="29.9" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1143.1" cy="30.7" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1140.4" cy="23.6" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1127.6" cy="21.2" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1123.4" cy="26" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1141" cy="33.3" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1119.9" cy="28.3" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1124.5" cy="34.3" rx="2.6" ry="1.3" fill="#bac48a"/>
<path d="M1184.9 26.9C1184.8 29.8 1184.1 33.5 1182.1 35.7C1180 37.9 1175.8 38.8 1172.5 39.9C1169.3 41 1165.6 42.9 1162.6 42.5C1159.5 42.1 1156.9 39.2 1154.3 37.3C1151.7 35.4 1148.3 33.8 1147 31.3C1145.6 28.8 1145.4 25 1146.4 22.4C1147.4 19.7 1150.5 17.5 1153.2 15.5C1155.8 13.4 1159.1 10.5 1162.4 10.3C1165.6 10 1169.3 12.6 1172.6 13.9C1175.8 15.2 1180 15.9 1182.1 18.1C1184.1 20.2 1184.9 24 1184.9 26.9Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1181.8 24.4C1181.7 26.8 1180.2 30 1178.1 31.5C1176 33.1 1172.1 33.1 1169.1 33.5C1166.1 33.8 1162.5 34.5 1160.1 33.5C1157.8 32.6 1156 30 1154.7 27.8C1153.5 25.6 1151.6 22.3 1152.6 20.3C1153.5 18.2 1157.7 16.8 1160.5 15.6C1163.3 14.4 1166.6 12.8 1169.6 13C1172.5 13.3 1176.2 15.2 1178.3 17C1180.3 18.9 1181.8 21.9 1181.8 24.4Z" fill="#8f9e66"/>
<ellipse cx="1165.3" cy="28.5" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1167.1" cy="21.7" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1164.6" cy="31" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1151" cy="29.1" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1165.4" cy="30.3" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1170.1" cy="21.4" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1153.2" cy="33.4" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1164.1" cy="34.2" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1168.1" cy="37.8" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1162.9" cy="15.9" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1152.2" cy="26.1" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1162.1" cy="23.3" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1158" cy="20.1" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1160.2" cy="36.6" rx="2.6" ry="1.3" fill="#bac48a"/>
<path d="M1167.2 16.7C1167.3 19.6 1168.8 23.5 1166.9 25.7C1165 27.8 1159.7 28.2 1156 29.4C1152.4 30.6 1148.8 33.1 1145.2 33C1141.5 32.9 1137.1 30.9 1134.2 28.9C1131.3 26.9 1128.6 23.9 1127.8 21.2C1127.1 18.5 1128.9 15.5 1129.8 12.6C1130.8 9.8 1131 5.6 1133.6 4C1136.2 2.4 1141.7 3.2 1145.7 2.9C1149.6 2.6 1153.6 1.5 1157 2.3C1160.5 3.2 1164.6 5.6 1166.3 8C1168 10.4 1167.1 13.8 1167.2 16.7Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M1165.5 14.2C1165.1 16.5 1162.9 18.6 1160.9 20.6C1158.8 22.6 1155.9 25.6 1152.9 26C1149.9 26.4 1145.9 24.2 1142.9 22.9C1139.9 21.5 1136.2 20.1 1134.9 18C1133.6 16 1133.9 12.5 1135.3 10.3C1136.6 8.2 1139.8 6.4 1142.7 5.2C1145.6 4.1 1149.3 3.3 1152.6 3.5C1156 3.7 1160.7 4.7 1162.9 6.5C1165 8.3 1165.8 11.8 1165.5 14.2Z" fill="#8f9e66"/>
<ellipse cx="1155.4" cy="10.7" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1153.1" cy="13" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1144.2" cy="10.5" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1162.5" cy="20" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1151.6" cy="25" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1144" cy="16.8" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1155" cy="8" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1149.7" cy="19.6" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1139.5" cy="17.2" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1143.6" cy="11.3" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1133.6" cy="12.9" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1142.5" cy="14.7" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="1139.3" cy="16" rx="2.6" ry="1.3" fill="#324d2e"/>
<ellipse cx="1134.4" cy="14.3" rx="2.6" ry="1.3" fill="#bac48a"/>
<ellipse cx="910.2" cy="62" rx="25.2" ry="4.9" fill="#6b4470" opacity="0.26"/>
<path d="M911.6 62Q915.8 57.8 915.1 50.8Q910.2 45.2 904.6 39.6L909.5 36.8Q915.8 42.4 918.6 43.8Q920 36.8 924.2 32.6L929.1 35.4Q924.2 41 924.9 48Q924.2 56.4 929.1 62Q923.5 59.9 920.7 63.4Q917.2 59.9 911.6 62Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M917.2 59.2Q922.1 53.6 919.3 46.6" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M922.2 32.6C922.1 34.5 919.2 36.5 917.5 38.3C915.9 40.1 914.6 42.5 912.3 43.3C910.1 44.1 906.9 43.4 904 43.2C901.2 43 897.4 43.4 895.3 42.2C893.2 41 892 38.1 891.3 35.9C890.6 33.8 890.4 31.2 891.3 29.3C892.2 27.3 894.6 25.6 896.7 24.3C898.8 23 901.3 21.9 903.9 21.5C906.6 21 910.1 20.8 912.5 21.6C914.8 22.5 916.4 24.8 918 26.6C919.6 28.5 922.3 30.7 922.2 32.6Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M917.5 30.5C917.5 32.4 918 34.8 916.7 36.2C915.3 37.5 911.9 38.3 909.4 38.6C906.8 39 903.5 39.1 901.2 38.3C898.9 37.5 896.2 35.4 895.6 33.7C894.9 31.9 896.2 29.6 897.2 27.8C898.2 26 899.4 23.7 901.4 22.9C903.4 22.1 906.7 22.5 909.3 22.8C911.8 23.1 915.2 23.6 916.6 24.9C917.9 26.2 917.5 28.6 917.5 30.5Z" fill="#8f9e66"/>
<ellipse cx="895.2" cy="31.2" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="904.7" cy="32.4" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="910.8" cy="29" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="915.7" cy="29.4" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="897.1" cy="36.4" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="910.1" cy="37.2" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="905.9" cy="32.3" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="914.3" cy="32.9" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="912.1" cy="27.1" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="901.6" cy="25.1" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="898.1" cy="29" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="912.6" cy="35" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="895.2" cy="31" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="899" cy="35.9" rx="2.1" ry="1" fill="#bac48a"/>
<path d="M948.7 29.8C948.7 32.2 948.1 35.3 946.4 37.1C944.7 38.8 941.2 39.6 938.6 40.5C935.9 41.4 932.9 43 930.3 42.6C927.8 42.3 925.7 39.9 923.5 38.4C921.4 36.8 918.6 35.5 917.5 33.4C916.4 31.4 916.2 28.2 917 26.1C917.9 23.9 920.4 22 922.6 20.4C924.8 18.7 927.5 16.3 930.2 16.1C932.9 15.9 935.9 18 938.6 19.1C941.3 20.2 944.7 20.7 946.4 22.5C948.1 24.3 948.7 27.4 948.7 29.8Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M946.2 27.7C946.1 29.7 944.9 32.4 943.1 33.6C941.4 34.9 938.2 34.9 935.7 35.2C933.2 35.5 930.3 36 928.4 35.3C926.4 34.5 924.9 32.4 923.9 30.5C922.8 28.7 921.3 26 922.1 24.3C922.9 22.7 926.3 21.5 928.6 20.5C931 19.5 933.7 18.2 936.1 18.4C938.6 18.6 941.6 20.1 943.3 21.7C945 23.2 946.2 25.7 946.2 27.7Z" fill="#8f9e66"/>
<ellipse cx="932.6" cy="31.2" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="934.1" cy="25.5" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="932" cy="33.2" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="920.9" cy="31.6" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="932.7" cy="32.6" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="936.5" cy="25.3" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="922.6" cy="35.2" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="931.6" cy="35.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="934.9" cy="38.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="930.6" cy="20.7" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="921.8" cy="29.2" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="929.9" cy="26.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="926.6" cy="24.2" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="928.4" cy="37.8" rx="2.1" ry="1" fill="#bac48a"/>
<path d="M934.2 21.4C934.3 23.8 935.5 27 933.9 28.8C932.4 30.5 928 30.9 925 31.9C922 32.9 919 34.9 916 34.8C913 34.8 909.4 33.1 907 31.4C904.6 29.8 902.4 27.3 901.7 25.1C901.1 22.9 902.6 20.4 903.4 18.1C904.2 15.7 904.3 12.3 906.5 10.9C908.7 9.6 913.2 10.3 916.4 10C919.6 9.8 923 8.9 925.8 9.6C928.6 10.3 932 12.3 933.4 14.3C934.8 16.2 934.1 19 934.2 21.4Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M932.7 19.3C932.5 21.2 930.7 23 928.9 24.6C927.2 26.3 924.9 28.7 922.4 29.1C920 29.4 916.6 27.6 914.2 26.5C911.7 25.4 908.6 24.2 907.6 22.5C906.5 20.8 906.8 17.9 907.9 16.2C908.9 14.4 911.6 12.9 914 11.9C916.4 11 919.4 10.4 922.2 10.5C924.9 10.7 928.8 11.5 930.6 13C932.3 14.5 933 17.4 932.7 19.3Z" fill="#8f9e66"/>
<ellipse cx="924.5" cy="16.4" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="922.6" cy="18.3" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="915.2" cy="16.3" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="930.3" cy="24.1" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="921.3" cy="28.2" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="915" cy="21.5" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="924.1" cy="14.3" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="919.7" cy="23.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="911.3" cy="21.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="914.7" cy="16.9" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="906.5" cy="18.3" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="913.8" cy="19.8" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="911.2" cy="20.8" rx="2.1" ry="1" fill="#324d2e"/>
<ellipse cx="907.2" cy="19.4" rx="2.1" ry="1" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#6b4470" opacity="0.26"/>
<path d="M-250 460Q-250 460 -250 460Q-250 460 -250 460L-250 460Q-250 460 -250 460Q-250 460 -250 460L-250 460Q-250 460 -250 460Q-250 460 -250 460Q-250 460 -250 460Q-250 460 -250 460Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-250 460Q-250 460 -250 460" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#8f9e66"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#8f9e66"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460C-250 460 -250 460 -250 460Z" fill="#8f9e66"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#324d2e"/>
<ellipse cx="-250" cy="460" rx="0" ry="0" fill="#bac48a"/>
<ellipse cx="-46" cy="588" rx="24" ry="6" fill="#6b4470" opacity="0.24"/>
<path d="M-60.4 586C-63.6 583.3 -61.6 576.2 -59.2 572.8C-56.8 569.4 -50.8 566.4 -46 565.6C-41.2 564.8 -34.8 566 -30.4 568C-26 570 -20.6 574.4 -19.6 577.6C-18.6 580.8 -21 585.1 -24.4 587C-27.8 588.9 -34 589.2 -40 589C-46 588.8 -57.2 588.7 -60.4 586Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-48.4 576.4C-49.2 574.4 -45.8 570.2 -42.4 569.2C-39 568.2 -30.8 568.8 -28 570.4C-25.2 572 -24 577 -25.6 578.8C-27.2 580.6 -33.8 581.6 -37.6 581.2C-41.4 580.8 -47.6 578.4 -48.4 576.4Z" fill="#8f9e66"/>
<circle cx="-42.4" cy="571.6" r="2.2" fill="#bac48a"/>
<circle cx="-32.8" cy="574" r="2.2" fill="#bac48a"/>
<circle cx="-50.8" cy="577.6" r="2.2" fill="#bac48a"/>
<ellipse cx="15.5" cy="602" rx="18" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M4.7 600C2.3 597.9 3.8 592.7 5.6 590.1C7.4 587.6 11.9 585.3 15.5 584.7C19.1 584.1 23.9 585 27.2 586.5C30.5 588 34.6 591.3 35.3 593.7C36.1 596.1 34.3 599.5 31.7 601C29.2 602.6 24.5 603.2 20 603C15.5 602.8 7.1 602.2 4.7 600Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M13.7 592.8C13.1 591.3 15.7 588.2 18.2 587.4C20.8 586.7 26.9 587.1 29 588.3C31.1 589.5 32 593.3 30.8 594.6C29.6 596 24.7 596.7 21.8 596.4C19 596.1 14.3 594.3 13.7 592.8Z" fill="#8f9e66"/>
<circle cx="18.2" cy="589.2" r="1.6" fill="#bac48a"/>
<circle cx="25.4" cy="591" r="1.6" fill="#bac48a"/>
<circle cx="11.9" cy="593.7" r="1.6" fill="#bac48a"/>
<ellipse cx="-307" cy="472" rx="28" ry="7" fill="#6b4470" opacity="0.24"/>
<path d="M-323.8 470C-327.5 466.9 -325.2 458.6 -322.4 454.6C-319.6 450.6 -312.6 447.1 -307 446.2C-301.4 445.3 -293.9 446.7 -288.8 449C-283.7 451.3 -277.4 456.5 -276.2 460.2C-275 463.9 -277.8 468.9 -281.8 471C-285.8 473.1 -293 473.2 -300 473C-307 472.8 -320.1 473.1 -323.8 470Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-309.8 458.8C-310.7 456.5 -306.8 451.6 -302.8 450.4C-298.8 449.2 -289.3 449.9 -286 451.8C-282.7 453.7 -281.3 459.5 -283.2 461.6C-285.1 463.7 -292.8 464.9 -297.2 464.4C-301.6 463.9 -308.9 461.1 -309.8 458.8Z" fill="#8f9e66"/>
<circle cx="-302.8" cy="453.2" r="2.5" fill="#bac48a"/>
<circle cx="-291.6" cy="456" r="2.5" fill="#bac48a"/>
<circle cx="-312.6" cy="460.2" r="2.5" fill="#bac48a"/>
<ellipse cx="-134.5" cy="468" rx="18" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M-145.3 466C-147.7 463.9 -146.2 458.7 -144.4 456.1C-142.6 453.6 -138.1 451.3 -134.5 450.7C-130.9 450.1 -126.1 451 -122.8 452.5C-119.5 454 -115.4 457.3 -114.7 459.7C-113.9 462.1 -115.7 465.5 -118.3 467C-120.8 468.6 -125.5 469.2 -130 469C-134.5 468.8 -142.9 468.2 -145.3 466Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-136.3 458.8C-136.9 457.3 -134.4 454.2 -131.8 453.4C-129.2 452.7 -123.1 453.1 -121 454.3C-118.9 455.5 -118 459.3 -119.2 460.6C-120.4 462 -125.3 462.7 -128.2 462.4C-131 462.1 -135.7 460.3 -136.3 458.8Z" fill="#8f9e66"/>
<circle cx="-131.8" cy="455.2" r="1.6" fill="#bac48a"/>
<circle cx="-124.6" cy="457" r="1.6" fill="#bac48a"/>
<circle cx="-138.1" cy="459.7" r="1.6" fill="#bac48a"/>
<ellipse cx="882.5" cy="602" rx="22" ry="5.5" fill="#6b4470" opacity="0.24"/>
<path d="M869.3 600C866.4 597.5 868.2 591 870.4 587.9C872.6 584.8 878.1 582 882.5 581.3C886.9 580.6 892.8 581.7 896.8 583.5C900.8 585.3 905.8 589.4 906.7 592.3C907.6 595.2 905.4 599.2 902.3 601C899.2 602.8 893.5 603.2 888 603C882.5 602.8 872.2 602.5 869.3 600Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M880.3 591.2C879.6 589.4 882.7 585.5 885.8 584.6C888.9 583.7 896.4 584.2 899 585.7C901.6 587.2 902.7 591.8 901.2 593.4C899.7 595.1 893.7 596 890.2 595.6C886.7 595.2 881 593 880.3 591.2Z" fill="#8f9e66"/>
<circle cx="885.8" cy="586.8" r="2" fill="#bac48a"/>
<circle cx="894.6" cy="589" r="2" fill="#bac48a"/>
<circle cx="878.1" cy="592.3" r="2" fill="#bac48a"/>
<ellipse cx="908" cy="614" rx="16" ry="4" fill="#6b4470" opacity="0.24"/>
<path d="M898.4 612C896.3 610 897.6 605.5 899.2 603.2C900.8 600.9 904.8 598.9 908 598.4C911.2 597.9 915.5 598.7 918.4 600C921.3 601.3 924.9 604.2 925.6 606.4C926.3 608.6 924.7 611.6 922.4 613C920.1 614.4 916 615.2 912 615C908 614.8 900.5 614 898.4 612Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M906.4 605.6C905.9 604.3 908.1 601.5 910.4 600.8C912.7 600.1 918.1 600.5 920 601.6C921.9 602.7 922.7 606 921.6 607.2C920.5 608.4 916.1 609.1 913.6 608.8C911.1 608.5 906.9 606.9 906.4 605.6Z" fill="#8f9e66"/>
<circle cx="910.4" cy="602.4" r="1.4" fill="#bac48a"/>
<circle cx="916.8" cy="604" r="1.4" fill="#bac48a"/>
<circle cx="904.8" cy="606.4" r="1.4" fill="#bac48a"/>
<ellipse cx="1189.5" cy="562" rx="26" ry="6.5" fill="#6b4470" opacity="0.24"/>
<path d="M1173.9 560C1170.4 557.1 1172.6 549.4 1175.2 545.7C1177.8 542 1184.3 538.8 1189.5 537.9C1194.7 537 1201.6 538.3 1206.4 540.5C1211.2 542.7 1217 547.5 1218.1 550.9C1219.2 554.3 1216.6 559 1212.9 561C1209.2 563 1202.5 563.2 1196 563C1189.5 562.8 1177.4 562.9 1173.9 560Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1186.9 549.6C1186 547.4 1189.7 542.9 1193.4 541.8C1197.1 540.7 1206 541.4 1209 543.1C1212 544.8 1213.3 550.3 1211.6 552.2C1209.9 554.2 1202.7 555.2 1198.6 554.8C1194.5 554.4 1187.8 551.8 1186.9 549.6Z" fill="#8f9e66"/>
<circle cx="1193.4" cy="544.4" r="2.3" fill="#bac48a"/>
<circle cx="1203.8" cy="547" r="2.3" fill="#bac48a"/>
<circle cx="1184.3" cy="550.9" r="2.3" fill="#bac48a"/>
<ellipse cx="995.5" cy="562" rx="18" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M984.7 560C982.3 557.9 983.8 552.7 985.6 550.1C987.4 547.6 991.9 545.3 995.5 544.7C999.1 544.1 1003.9 545 1007.2 546.5C1010.5 548 1014.6 551.3 1015.3 553.7C1016.1 556.1 1014.3 559.5 1011.7 561C1009.2 562.6 1004.5 563.2 1000 563C995.5 562.8 987.1 562.2 984.7 560Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M993.7 552.8C993.1 551.3 995.7 548.2 998.2 547.4C1000.8 546.7 1006.9 547.1 1009 548.3C1011.1 549.5 1012 553.3 1010.8 554.6C1009.6 556 1004.7 556.7 1001.8 556.4C999 556.1 994.3 554.3 993.7 552.8Z" fill="#8f9e66"/>
<circle cx="998.2" cy="549.2" r="1.6" fill="#bac48a"/>
<circle cx="1005.4" cy="551" r="1.6" fill="#bac48a"/>
<circle cx="991.9" cy="553.7" r="1.6" fill="#bac48a"/>
<ellipse cx="-65" cy="72" rx="20" ry="5" fill="#6b4470" opacity="0.24"/>
<path d="M-77 70C-79.7 67.7 -78 61.8 -76 59C-74 56.2 -69 53.7 -65 53C-61 52.3 -55.7 53.3 -52 55C-48.3 56.7 -43.8 60.3 -43 63C-42.2 65.7 -44.2 69.3 -47 71C-49.8 72.7 -55 73.2 -60 73C-65 72.8 -74.3 72.3 -77 70Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-67 62C-67.7 60.3 -64.8 56.8 -62 56C-59.2 55.2 -52.3 55.7 -50 57C-47.7 58.3 -46.7 62.5 -48 64C-49.3 65.5 -54.8 66.3 -58 66C-61.2 65.7 -66.3 63.7 -67 62Z" fill="#8f9e66"/>
<circle cx="-62" cy="58" r="1.8" fill="#bac48a"/>
<circle cx="-54" cy="60" r="1.8" fill="#bac48a"/>
<circle cx="-69" cy="63" r="1.8" fill="#bac48a"/>
<ellipse cx="882" cy="38" rx="16" ry="4" fill="#6b4470" opacity="0.24"/>
<path d="M872.4 36C870.3 34 871.6 29.5 873.2 27.2C874.8 24.9 878.8 22.9 882 22.4C885.2 21.9 889.5 22.7 892.4 24C895.3 25.3 898.9 28.2 899.6 30.4C900.3 32.6 898.7 35.6 896.4 37C894.1 38.4 890 39.2 886 39C882 38.8 874.5 38 872.4 36Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M880.4 29.6C879.9 28.3 882.1 25.5 884.4 24.8C886.7 24.1 892.1 24.5 894 25.6C895.9 26.7 896.7 30 895.6 31.2C894.5 32.4 890.1 33.1 887.6 32.8C885.1 32.5 880.9 30.9 880.4 29.6Z" fill="#8f9e66"/>
<circle cx="884.4" cy="26.4" r="1.4" fill="#bac48a"/>
<circle cx="890.8" cy="28" r="1.4" fill="#bac48a"/>
<circle cx="878.8" cy="30.4" r="1.4" fill="#bac48a"/>
<ellipse cx="1085.5" cy="102" rx="18" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M1074.7 100C1072.3 97.9 1073.8 92.6 1075.6 90.1C1077.4 87.6 1081.9 85.3 1085.5 84.7C1089.1 84.1 1093.9 85 1097.2 86.5C1100.5 88 1104.6 91.3 1105.3 93.7C1106.1 96.1 1104.3 99.5 1101.7 101C1099.2 102.6 1094.5 103.2 1090 103C1085.5 102.8 1077.1 102.2 1074.7 100Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1083.7 92.8C1083.1 91.3 1085.7 88.2 1088.2 87.4C1090.8 86.7 1096.9 87.1 1099 88.3C1101.1 89.5 1102 93.3 1100.8 94.6C1099.6 95.9 1094.6 96.7 1091.8 96.4C1089 96.1 1084.3 94.3 1083.7 92.8Z" fill="#8f9e66"/>
<circle cx="1088.2" cy="89.2" r="1.6" fill="#bac48a"/>
<circle cx="1095.4" cy="91" r="1.6" fill="#bac48a"/>
<circle cx="1081.9" cy="93.7" r="1.6" fill="#bac48a"/>
<ellipse cx="-307.2" cy="198" rx="22.8" ry="4.3" fill="#6b4470" opacity="0.24"/>
<path d="M-294.85 196V186.5H-289.15V196Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-292 129.5Q-278.7 150.4 -279.65 171.3Q-281.55 189.35 -292 190.3Q-302.45 189.35 -304.35 171.3Q-305.3 150.4 -292 129.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-291 133.3Q-280.6 152.3 -281.55 171.3Q-282.5 184.6 -289.15 187.45Q-285.35 167.5 -291 133.3Z" fill="#6e8f47"/>
<path d="M-297.7 173.2q1.9 4.75 4.75 5.699999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-294.85 158q1.9 4.75 4.75 5.699999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-289.15 177q1.9 4.75 4.75 5.699999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-298.65 161.8q1.9 4.75 4.75 5.699999999999999" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-270" cy="216" rx="18" ry="3.4" fill="#6b4470" opacity="0.24"/>
<path d="M-260.25 214V206.5H-255.75V214Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-258 161.5Q-247.5 178 -248.25 194.5Q-249.75 208.75 -258 209.5Q-266.25 208.75 -267.75 194.5Q-268.5 178 -258 161.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-257 164.5Q-249 179.5 -249.75 194.5Q-250.5 205 -255.75 207.25Q-252.75 191.5 -257 164.5Z" fill="#6e8f47"/>
<path d="M-262.5 196q1.5 3.75 3.75 4.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-260.25 184q1.5 3.75 3.75 4.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-255.75 199q1.5 3.75 3.75 4.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-263.25 187q1.5 3.75 3.75 4.5" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-334.8" cy="422" rx="25.2" ry="4.7" fill="#6b4470" opacity="0.24"/>
<path d="M-321.15 420V409.5H-314.85V420Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-318 346.5Q-303.3 369.6 -304.35 392.7Q-306.45 412.65 -318 413.7Q-329.55 412.65 -331.65 392.7Q-332.7 369.6 -318 346.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-317 350.7Q-305.4 371.7 -306.45 392.7Q-307.5 407.4 -314.85 410.55Q-310.65 388.5 -317 350.7Z" fill="#6e8f47"/>
<path d="M-324.3 394.8q2.1 5.25 5.25 6.300000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-321.15 378q2.1 5.25 5.25 6.300000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-314.85 399q2.1 5.25 5.25 6.300000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-325.35 382.2q2.1 5.25 5.25 6.300000000000001" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-206.2" cy="357" rx="37.4" ry="10.2" fill="#6b4470" opacity="0.24"/>
<path d="M-226.6 356Q-230 325.4 -202.8 318.6Q-165.4 322 -162 356Q-196 366.2 -226.6 356Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-216.4 345.8Q-216.4 325.4 -189.2 325.4Q-202.8 335.6 -216.4 345.8Z" fill="#fbf0d6"/>
<ellipse cx="-166.3" cy="369" rx="23.1" ry="6.3" fill="#6b4470" opacity="0.24"/>
<path d="M-178.9 368Q-181 349.1 -164.2 344.9Q-141.1 347 -139 368Q-160 374.3 -178.9 368Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-172.6 361.7Q-172.6 349.1 -155.8 349.1Q-164.2 355.4 -172.6 361.7Z" fill="#fbf0d6"/>
<ellipse cx="-230.5" cy="373" rx="16.5" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M-239.5 372Q-241 358.5 -229 355.5Q-212.5 357 -211 372Q-226 376.5 -239.5 372Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-235 367.5Q-235 358.5 -223 358.5Q-229 363 -235 367.5Z" fill="#fbf0d6"/>
<ellipse cx="3.2" cy="433" rx="17.6" ry="4.8" fill="#6b4470" opacity="0.24"/>
<path d="M-6.4 432Q-8 417.6 4.8 414.4Q22.4 416 24 432Q8 436.8 -6.4 432Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-1.6000000000000014 427.2Q-1.6000000000000014 417.6 11.2 417.6Q4.8 422.4 -1.6000000000000014 427.2Z" fill="#fbf0d6"/>
<ellipse cx="-138.9" cy="190" rx="48.6" ry="9.5" fill="#6b4470" opacity="0.26"/>
<path d="M-136.2 190Q-128.1 181.9 -129.4 168.4Q-138.9 157.6 -149.7 146.8L-140.2 141.4Q-128.1 152.2 -122.7 154.9Q-120 141.4 -111.9 133.3L-102.4 138.7Q-111.9 149.5 -110.5 163Q-111.9 179.2 -102.4 190Q-113.2 186 -118.6 192.7Q-125.4 186 -136.2 190Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-125.4 184.6Q-115.9 173.8 -121.3 160.3" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-115.7 133.3C-115.9 137.1 -121.6 140.9 -124.8 144.3C-128 147.8 -130.5 152.4 -134.8 154C-139.1 155.5 -145.3 154.1 -150.8 153.7C-156.3 153.3 -163.6 154.1 -167.7 151.7C-171.8 149.4 -174.1 143.9 -175.4 139.7C-176.7 135.6 -177.2 130.6 -175.4 126.9C-173.7 123.1 -168.9 119.9 -164.9 117.4C-160.8 114.9 -156 112.7 -151 111.9C-145.9 111 -139 110.5 -134.5 112.2C-130 113.8 -127 118.3 -123.8 121.8C-120.7 125.3 -115.6 129.5 -115.7 133.3Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-124.9 129.3C-124.9 132.9 -123.9 137.6 -126.5 140.2C-129.1 142.8 -135.6 144.3 -140.5 145C-145.5 145.7 -151.8 145.9 -156.2 144.3C-160.6 142.7 -165.9 138.7 -167.1 135.3C-168.4 131.9 -165.8 127.5 -163.9 124C-162.1 120.6 -159.7 116.2 -155.9 114.6C-152 113 -145.6 113.7 -140.7 114.4C-135.8 115 -129.3 115.9 -126.7 118.4C-124 120.9 -124.9 125.6 -124.9 129.3Z" fill="#8f9e66"/>
<ellipse cx="-167.8" cy="130.6" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-149.4" cy="132.8" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-137.8" cy="126.3" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-128.3" cy="127.2" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-164.2" cy="140.6" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-139" cy="142.3" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-147.2" cy="132.6" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-131" cy="133.9" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-135.3" cy="122.7" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-155.5" cy="118.9" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-162.3" cy="126.4" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-134.2" cy="138" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-167.8" cy="130.2" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-160.5" cy="139.7" rx="4.1" ry="2" fill="#bac48a"/>
<path d="M-64.6 127.9C-64.7 132.6 -65.8 138.5 -69.1 141.9C-72.3 145.3 -79 146.7 -84.2 148.5C-89.4 150.3 -95.2 153.3 -100.1 152.7C-104.9 152 -109.1 147.4 -113.2 144.4C-117.3 141.5 -122.7 138.9 -124.8 134.9C-126.9 130.9 -127.3 124.9 -125.7 120.7C-124.1 116.5 -119.2 112.9 -115 109.7C-110.7 106.5 -105.5 101.9 -100.3 101.5C-95.2 101.1 -89.4 105.2 -84.2 107.2C-78.9 109.3 -72.3 110.4 -69 113.9C-65.8 117.3 -64.6 123.2 -64.6 127.9Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-69.5 123.9C-69.6 127.7 -72 132.9 -75.4 135.3C-78.8 137.7 -85 137.8 -89.7 138.3C-94.4 138.8 -100.1 139.9 -103.9 138.4C-107.7 136.9 -110.5 132.9 -112.5 129.3C-114.5 125.8 -117.5 120.6 -115.9 117.4C-114.4 114.2 -107.8 111.9 -103.3 110C-98.8 108.1 -93.6 105.5 -88.9 105.9C-84.2 106.3 -78.3 109.2 -75.1 112.2C-71.9 115.2 -69.5 120 -69.5 123.9Z" fill="#8f9e66"/>
<ellipse cx="-95.8" cy="130.5" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-92.9" cy="119.6" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-96.8" cy="134.5" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-118.4" cy="131.5" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-95.5" cy="133.3" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-88.2" cy="119.2" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-114.9" cy="138.2" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-97.7" cy="139.6" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-91.3" cy="145.2" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-99.5" cy="110.4" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-116.4" cy="126.7" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-100.8" cy="122.2" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-107.3" cy="117.1" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-103.8" cy="143.3" rx="4.1" ry="2" fill="#bac48a"/>
<path d="M-92.6 111.7C-92.5 116.4 -90.2 122.6 -93.1 125.9C-96.1 129.3 -104.6 130 -110.4 131.9C-116.2 133.8 -121.9 137.8 -127.7 137.6C-133.4 137.5 -140.5 134.2 -145.1 131.1C-149.6 127.9 -154 123.2 -155.2 118.9C-156.4 114.6 -153.5 109.8 -152 105.2C-150.5 100.7 -150.2 94.1 -146.1 91.5C-141.9 88.9 -133.1 90.2 -126.9 89.8C-120.7 89.3 -114.3 87.5 -108.8 88.9C-103.4 90.3 -96.8 94.1 -94.1 97.9C-91.5 101.7 -92.8 107 -92.6 111.7Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-95.4 107.7C-96 111.4 -99.4 114.8 -102.7 117.9C-106.1 121.1 -110.6 125.9 -115.3 126.5C-120.1 127.1 -126.5 123.6 -131.3 121.5C-136 119.4 -142 117.2 -144 113.8C-146 110.5 -145.5 105 -143.4 101.6C-141.4 98.2 -136.1 95.3 -131.5 93.5C-126.9 91.7 -121.1 90.4 -115.8 90.7C-110.5 91.1 -103 92.7 -99.6 95.5C-96.2 98.3 -94.9 103.9 -95.4 107.7Z" fill="#8f9e66"/>
<ellipse cx="-111.4" cy="102.1" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-115" cy="105.8" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-129.2" cy="101.9" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-100.1" cy="117" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-117.5" cy="124.9" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-129.6" cy="111.9" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-112" cy="98" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-120.5" cy="116.4" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-136.7" cy="112.5" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-130.1" cy="103.1" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-146.1" cy="105.6" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-131.9" cy="108.6" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-137" cy="110.5" rx="4.1" ry="2" fill="#324d2e"/>
<ellipse cx="-144.7" cy="107.8" rx="4.1" ry="2" fill="#bac48a"/>
<ellipse cx="-277.4" cy="326" rx="39.6" ry="7.7" fill="#6b4470" opacity="0.26"/>
<path d="M-275.2 326Q-268.6 319.4 -269.7 308.4Q-277.4 299.6 -286.2 290.8L-278.5 286.4Q-268.6 295.2 -264.2 297.4Q-262 286.4 -255.4 279.8L-247.7 284.2Q-255.4 293 -254.3 304Q-255.4 317.2 -247.7 326Q-256.5 322.7 -260.9 328.2Q-266.4 322.7 -275.2 326Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-266.4 321.6Q-258.7 312.8 -263.1 301.8" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-258.5 279.8C-258.6 282.9 -263.3 286 -265.9 288.8C-268.5 291.6 -270.5 295.4 -274.1 296.6C-277.6 297.9 -282.6 296.7 -287.1 296.4C-291.6 296.1 -297.5 296.7 -300.8 294.8C-304.2 292.9 -306.1 288.4 -307.1 285C-308.2 281.7 -308.6 277.6 -307.1 274.5C-305.7 271.5 -301.9 268.8 -298.6 266.8C-295.2 264.8 -291.4 263 -287.2 262.3C-283.1 261.6 -277.5 261.2 -273.8 262.6C-270.1 263.9 -267.7 267.6 -265.1 270.4C-262.6 273.3 -258.4 276.7 -258.5 279.8Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-266 276.5C-266 279.5 -265.1 283.3 -267.3 285.4C-269.4 287.6 -274.7 288.7 -278.7 289.3C-282.7 289.9 -287.9 290.1 -291.5 288.8C-295.1 287.5 -299.4 284.2 -300.4 281.5C-301.5 278.7 -299.3 275.1 -297.8 272.2C-296.3 269.4 -294.4 265.9 -291.2 264.6C-288.1 263.2 -282.8 263.9 -278.9 264.4C-274.9 264.9 -269.6 265.7 -267.4 267.7C-265.3 269.7 -266 273.5 -266 276.5Z" fill="#8f9e66"/>
<ellipse cx="-301" cy="277.6" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-286" cy="279.4" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-276.5" cy="274.1" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-268.7" cy="274.8" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-298" cy="285.7" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-277.5" cy="287.1" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-284.1" cy="279.3" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-271" cy="280.3" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-274.5" cy="271.2" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-291" cy="268" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-296.4" cy="274.2" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-273.6" cy="283.6" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-301" cy="277.2" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-295" cy="285" rx="3.3" ry="1.7" fill="#bac48a"/>
<path d="M-216.9 275.4C-216.9 279.2 -217.9 284 -220.5 286.8C-223.2 289.6 -228.6 290.7 -232.8 292.2C-237 293.7 -241.8 296.1 -245.7 295.6C-249.7 295 -253.1 291.3 -256.5 288.9C-259.8 286.5 -264.2 284.3 -265.9 281.1C-267.6 277.9 -268 272.9 -266.6 269.5C-265.3 266.1 -261.3 263.2 -257.9 260.6C-254.4 258 -250.2 254.2 -246 253.9C-241.8 253.6 -237.1 256.9 -232.8 258.6C-228.5 260.2 -223.1 261.2 -220.5 264C-217.8 266.8 -216.9 271.6 -216.9 275.4Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-220.9 272.1C-220.9 275.2 -222.9 279.4 -225.7 281.4C-228.4 283.4 -233.4 283.5 -237.3 283.9C-241.2 284.3 -245.8 285.2 -248.9 284C-252 282.8 -254.2 279.4 -255.9 276.6C-257.5 273.7 -259.9 269.5 -258.7 266.8C-257.5 264.2 -252.1 262.4 -248.4 260.8C-244.8 259.2 -240.5 257.2 -236.7 257.5C-232.8 257.8 -228.1 260.2 -225.4 262.6C-222.8 265.1 -220.8 269 -220.9 272.1Z" fill="#8f9e66"/>
<ellipse cx="-242.3" cy="277.5" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-239.9" cy="268.6" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-243.1" cy="280.8" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-260.7" cy="278.3" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-242" cy="279.8" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-236.1" cy="268.3" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-257.9" cy="283.8" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-243.8" cy="284.9" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-238.6" cy="289.5" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-245.3" cy="261.1" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-259.1" cy="274.4" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-246.4" cy="270.8" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-251.6" cy="266.6" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-248.8" cy="287.9" rx="3.3" ry="1.7" fill="#bac48a"/>
<path d="M-239.7 262.2C-239.6 266 -237.7 271.1 -240.1 273.8C-242.5 276.6 -249.5 277.1 -254.2 278.7C-258.9 280.2 -263.5 283.4 -268.2 283.3C-273 283.2 -278.7 280.5 -282.4 278C-286.2 275.4 -289.7 271.5 -290.7 268C-291.6 264.5 -289.3 260.7 -288.1 256.9C-286.8 253.2 -286.6 247.8 -283.2 245.7C-279.8 243.6 -272.7 244.7 -267.6 244.3C-262.6 244 -257.3 242.5 -252.9 243.6C-248.4 244.7 -243.1 247.9 -240.9 251C-238.7 254.1 -239.8 258.4 -239.7 262.2Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-242 258.9C-242.4 261.9 -245.2 264.7 -247.9 267.3C-250.6 269.8 -254.3 273.7 -258.2 274.2C-262.1 274.7 -267.3 271.9 -271.2 270.2C-275.1 268.5 -279.9 266.6 -281.5 263.9C-283.2 261.2 -282.8 256.7 -281.1 254C-279.4 251.2 -275.2 248.8 -271.4 247.3C-267.7 245.9 -262.9 244.8 -258.6 245.1C-254.2 245.4 -248.1 246.7 -245.4 249C-242.6 251.3 -241.6 255.9 -242 258.9Z" fill="#8f9e66"/>
<ellipse cx="-255" cy="254.4" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-257.9" cy="257.4" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-269.5" cy="254.2" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-245.8" cy="266.5" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-260" cy="272.9" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-269.8" cy="262.4" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-255.5" cy="251" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-262.4" cy="266" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-275.6" cy="262.8" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-270.3" cy="255.2" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-283.2" cy="257.3" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-271.7" cy="259.7" rx="3.3" ry="1.7" fill="#bac48a"/>
<ellipse cx="-275.9" cy="261.2" rx="3.3" ry="1.7" fill="#324d2e"/>
<ellipse cx="-282.1" cy="259.1" rx="3.3" ry="1.7" fill="#bac48a"/>
<path d="M-144 448L-120 446L-170.6 460.9L-194.6 464.6Z" fill="#6b4470" opacity="0.18"/>
<path d="M-149 448H-115V439H-149Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-144 439L-143 362L-136.8 353L-132 364L-126.72 356L-121 368L-120 439Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-142 438L-141 366L-136.8 359L-136.8 438Z" fill="#fbf0d6"/>
<path d="M-126 438L-126 364L-122 370L-122 438Z" fill="#c4a984"/>
<path d="M-135.8 436L-135.8 370" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-131 436L-131 370" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-126.7 436L-126.7 370" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-102 452L-78 450L-106.6 459.3L-130.6 461.4Z" fill="#6b4470" opacity="0.18"/>
<path d="M-107 452H-73V443H-107Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-102 443L-101 406L-94.8 397L-90 408L-84.72 400L-79 412L-78 443Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-100 442L-99 410L-94.8 403L-94.8 442Z" fill="#fbf0d6"/>
<path d="M-84 442L-84 408L-80 414L-80 442Z" fill="#c4a984"/>
<path d="M-93.8 440L-93.8 414" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-89 440L-89 414" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-84.7 440L-84.7 414" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-208 310L-60 308L-80 328L-220 328Z" fill="#6b4470" opacity="0.26"/>
<path d="M-206 256L-184 252L-180 312L-202 316Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<circle cx="-194" cy="256" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-188 256a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-192" cy="310" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-186 310a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-202 270L-186 268L-184 298L-200 300Z" fill="#c4a984"/>
<path d="M-176 258L-126 260Q-112 285 -126 310L-176 308Q-182 283 -176 258Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M-174 261L-128 263L-128 274L-174 272Z" fill="#fbf0d6"/>
<path d="M-176 295L-126 297L-126 308L-176 306Z" fill="#c4a984"/>
<path d="M-174 272L-127 274" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-174 280.5L-127 282.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-174 289L-127 291" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-174 297.5L-127 299.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="-123" cy="285" rx="9" ry="24" fill="#fbf0d6"/>
<ellipse cx="-123" cy="285" rx="4" ry="12.5" fill="#c4a984"/>
<path d="M-108 266L-64 263Q-50 287 -64 311L-108 314Q-114 290 -108 266Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M-106 269L-66 266L-66 277L-106 280Z" fill="#fbf0d6"/>
<path d="M-108 301L-64 298L-64 309L-108 312Z" fill="#c4a984"/>
<path d="M-106 279.4L-65 276.4" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-106 287.6L-65 284.6" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-106 295.8L-65 292.8" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-106 303.9L-65 300.9" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="-61" cy="287" rx="9" ry="23" fill="#fbf0d6"/>
<ellipse cx="-61" cy="287" rx="4" ry="12" fill="#c4a984"/>
<path d="M-150 260l-5 12l6 8l-4 12" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-80 266l3 10l-5 8" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-164 276.5V287.5M-164 280.9L-159.6 277.6" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-151.3 279.6L-148 288.4L-144.7 279.6M-151.3 284H-144.7" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-116.7" cy="319" rx="9.9" ry="2.7" fill="#6b4470" opacity="0.24"/>
<path d="M-122.1 318Q-123 309.9 -115.8 308.1Q-105.9 309 -105 318Q-114 320.7 -122.1 318Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-119.4 315.3Q-119.4 309.9 -112.2 309.9Q-115.8 312.6 -119.4 315.3Z" fill="#fbf0d6"/>
<ellipse cx="-60.1" cy="317" rx="7.7" ry="2.1" fill="#6b4470" opacity="0.24"/>
<path d="M-64.3 316Q-65 309.7 -59.4 308.3Q-51.7 309 -51 316Q-58 318.1 -64.3 316Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-62.2 313.9Q-62.2 309.7 -56.6 309.7Q-59.4 311.8 -62.2 313.9Z" fill="#fbf0d6"/>
<ellipse cx="-209.8" cy="249" rx="6.6" ry="1.8" fill="#6b4470" opacity="0.24"/>
<path d="M-213.4 248Q-214 242.6 -209.2 241.4Q-202.6 242 -202 248Q-208 249.8 -213.4 248Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-211.6 246.2Q-211.6 242.6 -206.8 242.6Q-209.2 244.4 -211.6 246.2Z" fill="#fbf0d6"/>
<path d="M-174 318Q-173 313 -176 310M-170 318Q-170 311 -169 308M-166 318Q-167 313 -163 310" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-134 314Q-133 309 -136 306M-130 314Q-130 307 -129 304M-126 314Q-127 309 -123 306" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-70 320Q-69 315 -72 312M-66 320Q-66 313 -65 310M-62 320Q-63 315 -59 312" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-206" cy="132" rx="24" ry="6" fill="#6b4470" opacity="0.24"/>
<path d="M-220.4 130C-223.6 127.3 -221.6 120.2 -219.2 116.8C-216.8 113.4 -210.8 110.4 -206 109.6C-201.2 108.8 -194.8 110 -190.4 112C-186 114 -180.6 118.4 -179.6 121.6C-178.6 124.8 -181 129.1 -184.4 131C-187.8 132.9 -194 133.2 -200 133C-206 132.8 -217.2 132.7 -220.4 130Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-208.4 120.4C-209.2 118.4 -205.8 114.2 -202.4 113.2C-199 112.2 -190.8 112.8 -188 114.4C-185.2 116 -184 121 -185.6 122.8C-187.2 124.6 -193.8 125.6 -197.6 125.2C-201.4 124.8 -207.6 122.4 -208.4 120.4Z" fill="#8f9e66"/>
<circle cx="-202.4" cy="115.6" r="2.2" fill="#bac48a"/>
<circle cx="-192.8" cy="118" r="2.2" fill="#bac48a"/>
<circle cx="-210.8" cy="121.6" r="2.2" fill="#bac48a"/>
<ellipse cx="-45.5" cy="442" rx="22" ry="5.5" fill="#6b4470" opacity="0.24"/>
<path d="M-58.7 440C-61.6 437.5 -59.8 431 -57.6 427.9C-55.4 424.8 -49.9 422 -45.5 421.3C-41.1 420.6 -35.2 421.7 -31.2 423.5C-27.2 425.3 -22.2 429.4 -21.3 432.3C-20.4 435.2 -22.6 439.2 -25.7 441C-28.8 442.8 -34.5 443.2 -40 443C-45.5 442.8 -55.8 442.5 -58.7 440Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-47.7 431.2C-48.4 429.4 -45.3 425.5 -42.2 424.6C-39.1 423.7 -31.6 424.2 -29 425.7C-26.4 427.2 -25.3 431.8 -26.8 433.4C-28.3 435.1 -34.3 436 -37.8 435.6C-41.3 435.2 -47 433 -47.7 431.2Z" fill="#8f9e66"/>
<circle cx="-42.2" cy="426.8" r="2" fill="#bac48a"/>
<circle cx="-33.4" cy="429" r="2" fill="#bac48a"/>
<circle cx="-49.9" cy="432.3" r="2" fill="#bac48a"/>
<ellipse cx="-274.5" cy="452" rx="18" ry="4.5" fill="#6b4470" opacity="0.24"/>
<path d="M-285.3 450C-287.7 447.9 -286.2 442.7 -284.4 440.1C-282.6 437.6 -278.1 435.3 -274.5 434.7C-270.9 434.1 -266.1 435 -262.8 436.5C-259.5 438 -255.4 441.3 -254.7 443.7C-253.9 446.1 -255.7 449.5 -258.3 451C-260.8 452.6 -265.5 453.2 -270 453C-274.5 452.8 -282.9 452.2 -285.3 450Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-276.3 442.8C-276.9 441.3 -274.3 438.2 -271.8 437.4C-269.2 436.7 -263.1 437.1 -261 438.3C-258.9 439.5 -258 443.3 -259.2 444.6C-260.4 446 -265.3 446.7 -268.2 446.4C-271 446.1 -275.7 444.3 -276.3 442.8Z" fill="#8f9e66"/>
<circle cx="-271.8" cy="439.2" r="1.6" fill="#bac48a"/>
<circle cx="-264.6" cy="441" r="1.6" fill="#bac48a"/>
<circle cx="-278.1" cy="443.7" r="1.6" fill="#bac48a"/>
<ellipse cx="228" cy="45" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M228 44L229 20L239 20L240 44Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M230 43L230.6 22L233.5 22L233.5 43Z" fill="#fbf0d6"/>
<path d="M226 20H242V15H226Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M229 25H239V38L234 34L229 38Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="234" cy="11" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="28" cy="487" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M28 486L29 462L39 462L40 486Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M30 485L30.6 464L33.5 464L33.5 485Z" fill="#fbf0d6"/>
<path d="M26 462H42V457H26Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M29 467H39V480L34 476L29 480Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="34" cy="453" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="28" cy="555" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M28 554L29 530L39 530L40 554Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M30 553L30.6 532L33.5 532L33.5 553Z" fill="#fbf0d6"/>
<path d="M26 530H42V525H26Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M29 535H39V548L34 544L29 548Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="34" cy="521" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="862" cy="247" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M862 246L863 222L873 222L874 246Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M864 245L864.6 224L867.5 224L867.5 245Z" fill="#fbf0d6"/>
<path d="M860 222H876V217H860Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M863 227H873V240L868 236L863 240Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="868" cy="213" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="862" cy="321" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M862 320L863 296L873 296L874 320Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M864 319L864.6 298L867.5 298L867.5 319Z" fill="#fbf0d6"/>
<path d="M860 296H876V291H860Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M863 301H873V314L868 310L863 314Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="868" cy="287" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="720" cy="647" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M720 646L721 622L731 622L732 646Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M722 645L722.6 624L725.5 624L725.5 645Z" fill="#fbf0d6"/>
<path d="M718 622H734V617H718Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M721 627H731V640L726 636L721 640Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="726" cy="613" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="808" cy="647" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M808 646L809 622L819 622L820 646Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M810 645L810.6 624L813.5 624L813.5 645Z" fill="#fbf0d6"/>
<path d="M806 622H822V617H806Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M809 627H819V640L814 636L809 640Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="814" cy="613" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M774 128L840 126L800 142L742 142Z" fill="#6b4470" opacity="0.24"/>
<path d="M818.5 74L833.5 72L808.2 80.4L793.2 82.3Z" fill="#6b4470" opacity="0.18"/>
<path d="M813.5 74H838.5V65H813.5Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M818.5 65L819.5 34L823 25L826 36L829.3 28L832.5 40L833.5 65Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M820.5 64L821.5 38L823 31L823 64Z" fill="#fbf0d6"/>
<path d="M829.75 64L829.75 36L831.5 42L831.5 64Z" fill="#c4a984"/>
<path d="M823.6 62L823.6 42" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M826.6 62L826.6 42" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M829.3 62L829.3 42" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M788.5 72L803.5 70L769.4 80.7L754.4 83.2Z" fill="#6b4470" opacity="0.18"/>
<path d="M783.5 72H808.5V63H783.5Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M788.5 63L789.5 10L802.5 10L803.5 63Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M790.5 62L791.5 20L793 13L793 62Z" fill="#fbf0d6"/>
<path d="M799.75 62L799.75 18L801.5 24L801.5 62Z" fill="#c4a984"/>
<path d="M793.6 60L793.6 24" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M796.6 60L796.6 24" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M799.3 60L799.3 24" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M782.5 10H809.5L812.5 0H779.5Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="785.5" cy="8" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="785.5" cy="8" r="2" fill="#9c846f"/>
<circle cx="806.5" cy="8" r="6" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="806.5" cy="8" r="2" fill="#9c846f"/>
<path d="M772 112H840V130H772Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M774 114H838V119H774Z" fill="#fbf0d6"/>
<path d="M840 112L848 104V122L840 130Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M772 112L780 104H848L840 112Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M778 124H834" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M777 93H836V111H777Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M779 95H834V100H779Z" fill="#fbf0d6"/>
<path d="M836 93L844 85V103L836 111Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M777 93L785 85H844L836 93Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M783 105H830" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M782 74H832V92H782Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M784 76H830V81H784Z" fill="#fbf0d6"/>
<path d="M832 74L840 66V84L832 92Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M782 74L790 66H840L832 74Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M788 86H826" fill="none" stroke="#7a6350" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M790 117V125M790 120.2L793.2 117.8" fill="none" stroke="#b4493a" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M803.6 117.8L806 124.2L808.4 117.8M803.6 121H808.4" fill="none" stroke="#b4493a" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M819.6 117.8H824.4V124.2H819.6M819.6 121H822" fill="none" stroke="#b4493a" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="638" cy="246" rx="36" ry="7" fill="#6b4470" opacity="0.26"/>
<path d="M640 246Q646 240 645 230Q638 222 630 214L637 210Q646 218 650 220Q652 210 658 204L665 208Q658 216 659 226Q658 238 665 246Q657 243 653 248Q648 243 640 246Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M648 242Q655 234 651 224" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M655.2 204C655 206.8 650.8 209.6 648.5 212.2C646.1 214.7 644.3 218.1 641 219.3C637.8 220.5 633.2 219.4 629.2 219.1C625.1 218.8 619.7 219.4 616.7 217.7C613.7 215.9 611.9 211.8 611 208.8C610 205.7 609.7 202 611 199.2C612.3 196.5 615.7 194 618.8 192.2C621.8 190.3 625.3 188.8 629 188.1C632.8 187.5 637.9 187.1 641.3 188.3C644.6 189.6 646.8 192.9 649.2 195.5C651.5 198.1 655.3 201.2 655.2 204Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M648.4 201C648.4 203.7 649.1 207.2 647.2 209.1C645.3 211 640.5 212.1 636.8 212.6C633.1 213.2 628.5 213.3 625.2 212.2C621.9 211 618 208 617.1 205.5C616.1 203 618.1 199.7 619.5 197.1C620.8 194.6 622.6 191.3 625.4 190.1C628.3 189 633.1 189.5 636.7 190C640.3 190.5 645.1 191.1 647.1 193C649 194.8 648.4 198.3 648.4 201Z" fill="#8f9e66"/>
<ellipse cx="616.6" cy="202" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="630.2" cy="203.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="638.8" cy="198.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="645.9" cy="199.5" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="619.3" cy="209.4" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="637.9" cy="210.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="631.9" cy="203.5" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="643.9" cy="204.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="640.7" cy="196.2" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="625.7" cy="193.3" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="620.7" cy="198.9" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="641.4" cy="207.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="616.6" cy="201.7" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="622" cy="208.7" rx="3" ry="1.5" fill="#bac48a"/>
<path d="M693 200C693 203.5 692.1 207.8 689.7 210.4C687.3 212.9 682.3 213.9 678.5 215.3C674.7 216.6 670.4 218.8 666.8 218.3C663.2 217.8 660.1 214.4 657 212.2C654 210.1 650 208.1 648.4 205.2C646.9 202.3 646.6 197.8 647.8 194.7C649 191.6 652.6 188.9 655.7 186.5C658.9 184.2 662.8 180.8 666.6 180.4C670.4 180.1 674.7 183.2 678.5 184.7C682.4 186.2 687.3 187.1 689.8 189.6C692.2 192.2 693 196.5 693 200Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M689.4 197C689.3 199.8 687.5 203.7 685 205.5C682.5 207.2 678 207.3 674.4 207.7C670.9 208.1 666.8 208.9 663.9 207.8C661.1 206.7 659 203.7 657.6 201.1C656.1 198.5 653.9 194.6 655 192.2C656.1 189.8 661 188.2 664.3 186.7C667.7 185.3 671.5 183.4 675 183.7C678.5 184 682.9 186.2 685.3 188.4C687.6 190.6 689.4 194.2 689.4 197Z" fill="#8f9e66"/>
<ellipse cx="669.9" cy="201.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="672.1" cy="193.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="669.2" cy="204.9" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="653.2" cy="202.6" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="670.1" cy="204" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="675.6" cy="193.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="655.8" cy="207.7" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="668.5" cy="208.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="673.3" cy="212.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="667.2" cy="187" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="654.6" cy="199.1" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="666.2" cy="195.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="661.4" cy="192" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="664" cy="211.4" rx="3" ry="1.5" fill="#bac48a"/>
<path d="M672.3 188C672.4 191.5 674.1 196.1 671.9 198.6C669.7 201 663.4 201.5 659.1 203C654.9 204.4 650.6 207.3 646.3 207.2C642 207.1 636.8 204.6 633.4 202.3C630 200 626.8 196.5 625.9 193.3C625.1 190.1 627.2 186.6 628.3 183.2C629.4 179.8 629.6 174.9 632.7 173C635.8 171.1 642.3 172.1 646.9 171.8C651.5 171.4 656.2 170.1 660.3 171.1C664.3 172.1 669.2 175 671.1 177.8C673.1 180.6 672.1 184.5 672.3 188Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M670.2 185C669.8 187.8 667.2 190.3 664.8 192.6C662.3 194.9 659 198.5 655.5 198.9C651.9 199.4 647.2 196.8 643.6 195.3C640.1 193.7 635.7 192 634.2 189.6C632.7 187.1 633.1 183 634.6 180.5C636.2 178 640 175.8 643.5 174.5C646.9 173.2 651.2 172.2 655.1 172.5C659.1 172.7 664.6 173.9 667.1 176C669.6 178.1 670.6 182.2 670.2 185Z" fill="#8f9e66"/>
<ellipse cx="658.4" cy="180.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="655.7" cy="183.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="645.2" cy="180.7" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="666.7" cy="191.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="653.8" cy="197.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="644.9" cy="188.1" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="657.9" cy="177.8" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="651.6" cy="191.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="639.6" cy="188.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="644.5" cy="181.6" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="632.7" cy="183.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="643.2" cy="185.7" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="639.4" cy="187.1" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="633.7" cy="185.1" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="480" cy="524" rx="36" ry="7" fill="#6b4470" opacity="0.26"/>
<path d="M482 524Q488 518 487 508Q480 500 472 492L479 488Q488 496 492 498Q494 488 500 482L507 486Q500 494 501 504Q500 516 507 524Q499 521 495 526Q490 521 482 524Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M490 520Q497 512 493 502" fill="none" stroke="#6f4f30" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M497.2 482C497 484.8 492.8 487.6 490.5 490.2C488.1 492.7 486.3 496.1 483 497.3C479.8 498.5 475.2 497.4 471.2 497.1C467.1 496.8 461.7 497.4 458.7 495.7C455.7 493.9 453.9 489.8 453 486.8C452 483.7 451.7 480 453 477.2C454.3 474.5 457.7 472 460.8 470.2C463.8 468.3 467.3 466.8 471 466.1C474.8 465.5 479.9 465.1 483.3 466.3C486.6 467.6 488.8 470.9 491.2 473.5C493.5 476.1 497.3 479.2 497.2 482Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M490.4 479C490.4 481.7 491.1 485.2 489.2 487.1C487.3 489 482.5 490.1 478.8 490.6C475.1 491.2 470.5 491.3 467.2 490.2C463.9 489 460 486 459.1 483.5C458.1 481 460.1 477.7 461.5 475.1C462.8 472.6 464.6 469.3 467.4 468.1C470.3 467 475.1 467.5 478.7 468C482.3 468.5 487.1 469.1 489.1 471C491 472.8 490.4 476.3 490.4 479Z" fill="#8f9e66"/>
<ellipse cx="458.6" cy="480" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="472.2" cy="481.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="480.8" cy="476.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="487.9" cy="477.5" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="461.3" cy="487.4" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="479.9" cy="488.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="473.9" cy="481.5" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="485.9" cy="482.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="482.7" cy="474.2" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="467.7" cy="471.3" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="462.7" cy="476.9" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="483.4" cy="485.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="458.6" cy="479.7" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="464" cy="486.7" rx="3" ry="1.5" fill="#bac48a"/>
<path d="M535 478C535 481.5 534.1 485.8 531.7 488.4C529.3 490.9 524.3 491.9 520.5 493.3C516.7 494.6 512.4 496.8 508.8 496.3C505.2 495.8 502.1 492.4 499 490.2C496 488.1 492 486.1 490.4 483.2C488.9 480.3 488.6 475.8 489.8 472.7C491 469.6 494.6 466.9 497.7 464.5C500.9 462.2 504.8 458.8 508.6 458.4C512.4 458.1 516.7 461.2 520.5 462.7C524.4 464.2 529.3 465.1 531.8 467.6C534.2 470.2 535 474.5 535 478Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M531.4 475C531.3 477.8 529.5 481.7 527 483.5C524.5 485.2 520 485.3 516.4 485.7C512.9 486.1 508.8 486.9 505.9 485.8C503.1 484.7 501 481.7 499.6 479.1C498.1 476.5 495.9 472.6 497 470.2C498.1 467.8 503 466.2 506.3 464.7C509.7 463.3 513.5 461.4 517 461.7C520.5 462 524.9 464.2 527.3 466.4C529.6 468.6 531.4 472.2 531.4 475Z" fill="#8f9e66"/>
<ellipse cx="511.9" cy="479.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="514.1" cy="471.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="511.2" cy="482.9" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="495.2" cy="480.6" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="512.1" cy="482" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="517.6" cy="471.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="497.8" cy="485.7" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="510.5" cy="486.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="515.3" cy="490.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="509.2" cy="465" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="496.6" cy="477.1" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="508.2" cy="473.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="503.4" cy="470" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="506" cy="489.4" rx="3" ry="1.5" fill="#bac48a"/>
<path d="M514.3 466C514.4 469.5 516.1 474.1 513.9 476.6C511.7 479 505.4 479.5 501.1 481C496.9 482.4 492.6 485.3 488.3 485.2C484 485.1 478.8 482.6 475.4 480.3C472 478 468.8 474.5 467.9 471.3C467.1 468.1 469.2 464.6 470.3 461.2C471.4 457.8 471.6 452.9 474.7 451C477.8 449.1 484.3 450.1 488.9 449.8C493.5 449.4 498.2 448.1 502.3 449.1C506.3 450.1 511.2 453 513.1 455.8C515.1 458.6 514.1 462.5 514.3 466Z" fill="#697c4c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M512.2 463C511.8 465.8 509.2 468.3 506.8 470.6C504.3 472.9 501 476.5 497.5 476.9C493.9 477.4 489.2 474.8 485.6 473.3C482.1 471.7 477.7 470 476.2 467.6C474.7 465.1 475.1 461 476.6 458.5C478.2 456 482 453.8 485.5 452.5C488.9 451.2 493.2 450.2 497.1 450.5C501.1 450.7 506.6 451.9 509.1 454C511.6 456.1 512.6 460.2 512.2 463Z" fill="#8f9e66"/>
<ellipse cx="500.4" cy="458.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="497.7" cy="461.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="487.2" cy="458.7" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="508.7" cy="469.9" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="495.8" cy="475.8" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="486.9" cy="466.1" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="499.9" cy="455.8" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="493.6" cy="469.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="481.6" cy="466.6" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="486.5" cy="459.6" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="474.7" cy="461.5" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="485.2" cy="463.7" rx="3" ry="1.5" fill="#bac48a"/>
<ellipse cx="481.4" cy="465.1" rx="3" ry="1.5" fill="#324d2e"/>
<ellipse cx="475.7" cy="463.1" rx="3" ry="1.5" fill="#bac48a"/>
<path d="M232 598L288 590L266 612L208 612Z" fill="#6b4470" opacity="0.28"/>
<path d="M212 592C213.7 587.7 221.7 580.7 228 580C234.3 579.3 244.3 584.3 250 588C255.7 591.7 263.7 598.5 262 602C260.3 605.5 247.3 608.3 240 609C232.7 609.7 222.7 608.8 218 606C213.3 603.2 210.3 596.3 212 592Z" fill="#3fa9b4" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M220 592C220.3 590 229.7 585.7 234 586C238.3 586.3 246.3 592 246 594C245.7 596 236.3 598.3 232 598C227.7 597.7 219.7 594 220 592Z" fill="#9ad9d2"/>
<path d="M266 558L278 556L282 546Q290 544 290 566Q290 588 282 586L278 576L266 574Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M224 538Q252 540 266 556Q272 566 266 576Q252 592 224 596Q214 566 224 538Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M228 542Q250 545 262 557Q246 552 228 553Z" fill="#e6ab50"/>
<path d="M228 592Q250 588 264 576Q252 590 228 594Z" fill="#7a4a22"/>
<path d="M243 543Q250 567 243 591" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round"/>
<path d="M243 543Q250 567 243 591" fill="none" stroke="#4e9c8c" stroke-width="4.4" stroke-linejoin="round"/>
<ellipse cx="224" cy="567" rx="11" ry="30" fill="#e6ab50"/>
<ellipse cx="224" cy="567" rx="6.5" ry="23" fill="#452a22"/>
<path d="M220 572Q224 590 229 582Q232 570 228 560Z" fill="#3fa9b4"/>
<path d="M255 558.5V565.5M255 561.3L257.8 559.2" fill="none" stroke="#ffe08a" stroke-width="1.1199999999999999" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M252.9 573.2L255 578.8L257.1 573.2M252.9 576H257.1" fill="none" stroke="#ffe08a" stroke-width="1.1199999999999999" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="277.6" cy="605" rx="8.8" ry="2.4" fill="#6b4470" opacity="0.24"/>
<path d="M272.8 604Q272 596.8 278.4 595.2Q287.2 596 288 604Q280 606.4 272.8 604Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M275.2 601.6Q275.2 596.8 281.6 596.8Q278.4 599.2 275.2 601.6Z" fill="#fbf0d6"/>
<path d="M268 600Q269 595 266 592M272 600Q272 593 273 590M276 600Q275 595 279 592" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M210 550Q211 545 208 542M214 550Q214 543 215 540M218 550Q217 545 221 542" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M412 600L560 598L540 618L400 618Z" fill="#6b4470" opacity="0.26"/>
<path d="M414 546L436 542L440 602L418 606Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<circle cx="426" cy="546" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M432 546a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="428" cy="600" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M434 600a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M418 560L434 558L436 588L420 590Z" fill="#c4a984"/>
<path d="M444 548L494 550Q508 575 494 600L444 598Q438 573 444 548Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M446 551L492 553L492 564L446 562Z" fill="#fbf0d6"/>
<path d="M444 585L494 587L494 598L444 596Z" fill="#c4a984"/>
<path d="M446 562L493 564" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M446 570.5L493 572.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M446 579L493 581" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M446 587.5L493 589.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="497" cy="575" rx="9" ry="24" fill="#fbf0d6"/>
<ellipse cx="497" cy="575" rx="4" ry="12.5" fill="#c4a984"/>
<path d="M512 556L556 553Q570 577 556 601L512 604Q506 580 512 556Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M514 559L554 556L554 567L514 570Z" fill="#fbf0d6"/>
<path d="M512 591L556 588L556 599L512 602Z" fill="#c4a984"/>
<path d="M514 569.4L555 566.4" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M514 577.6L555 574.6" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M514 585.8L555 582.8" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M514 593.9L555 590.9" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="559" cy="577" rx="9" ry="23" fill="#fbf0d6"/>
<ellipse cx="559" cy="577" rx="4" ry="12" fill="#c4a984"/>
<path d="M470 550l-5 12l6 8l-4 12" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M540 556l3 10l-5 8" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M456 566.5V577.5M456 570.9L460.4 567.6" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M468.7 569.6L472 578.4L475.3 569.6M468.7 574H475.3" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="503.3" cy="609" rx="9.9" ry="2.7" fill="#6b4470" opacity="0.24"/>
<path d="M497.9 608Q497 599.9 504.2 598.1Q514.1 599 515 608Q506 610.7 497.9 608Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M500.6 605.3Q500.6 599.9 507.8 599.9Q504.2 602.6 500.6 605.3Z" fill="#fbf0d6"/>
<ellipse cx="559.9" cy="607" rx="7.7" ry="2.1" fill="#6b4470" opacity="0.24"/>
<path d="M555.7 606Q555 599.7 560.6 598.3Q568.3 599 569 606Q562 608.1 555.7 606Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M557.8 603.9Q557.8 599.7 563.4 599.7Q560.6 601.8 557.8 603.9Z" fill="#fbf0d6"/>
<ellipse cx="410.2" cy="539" rx="6.6" ry="1.8" fill="#6b4470" opacity="0.24"/>
<path d="M406.6 538Q406 532.6 410.8 531.4Q417.4 532 418 538Q412 539.8 406.6 538Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M408.4 536.2Q408.4 532.6 413.2 532.6Q410.8 534.4 408.4 536.2Z" fill="#fbf0d6"/>
<path d="M446 608Q447 603 444 600M450 608Q450 601 451 598M454 608Q453 603 457 600" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486 604Q487 599 484 596M490 604Q490 597 491 594M494 604Q493 599 497 596" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M550 610Q551 605 548 602M554 610Q554 603 555 600M558 610Q557 605 561 602" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="456" cy="278" rx="104" ry="10" fill="#6b4470" opacity="0.34"/>
<path d="M373.4 224Q368.8 270 403.3 279.2Q472.3 293 550.5 279.2Q573.5 270 566.6 219.4Z" fill="#bf714a" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>
<path d="M378 265.4Q467.7 288.4 564.3 265.4L559.7 272.3Q472.3 295.3 382.6 272.3Z" fill="#f2c14e"/>
<path d="M368.8 -19.8L541.3 -19.8L527.5 136.6Q585 217.1 562 251.6Q506.8 276.9 391.8 260.8Q368.8 251.6 375.7 219.4L391.8 141.2Z" fill="#fbf1db" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M465.4 -19.8L532.1 -19.8L522.9 141.2Q564.3 198.7 562 237.8L488.4 212.5L451.6 217.1Q476.9 159.6 465.4 28.5" fill="#cbb698"/>
<path d="M384.9 104.4Q453.9 118.2 522.9 102.1L529.8 143.5Q463.1 161.9 384.9 143.5Z" fill="#c97c54" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M391.8 115.9Q456.2 129.7 520.6 113.6" fill="none" stroke="#f2c14e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M380.3 224Q396.4 196.4 426.3 221.7Q451.6 203.3 470 221.7Q486.1 210.2 504.5 226.3Q525.2 217.1 536.7 230.9L559.7 235.5M426.3 221.7L424 258.5M470 221.7L472.3 260.8M504.5 226.3L509.1 258.5M536.7 230.9L543.6 253.9" fill="none" stroke="#a89072" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M449.3 -6Q440.1 49.2 447 90.6" fill="none" stroke="#a89072" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M509.1 164.2Q532.1 178 520.6 196.4" fill="none" stroke="#a89072" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="403.3" cy="244.7" rx="10" ry="6.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="447" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="488.4" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="522.9" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<path d="M426.3 212.5Q403.3 187.2 389.5 138.9" fill="none" stroke="#2b1a10" stroke-width="19" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M426.3 212.5Q403.3 187.2 389.5 138.9" fill="none" stroke="#c97c54" stroke-width="13" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M426.3 212.5Q403.3 187.2 389.5 138.9" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M426.3 212.5Q481.5 182.6 520.6 141.2" fill="none" stroke="#2b1a10" stroke-width="19" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M426.3 212.5Q481.5 182.6 520.6 141.2" fill="none" stroke="#c97c54" stroke-width="13" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M426.3 212.5Q481.5 182.6 520.6 141.2" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="435.5" cy="196.4" r="19" fill="#f2c14e" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<circle cx="435.5" cy="196.4" r="13.5" fill="#bf714a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M427.5 199.4Q434.5 194.4 430.5 187.4Q442.5 184.4 444.5 193.4L438.5 205.4L435.5 200.4" fill="none" stroke="#fff6a1" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="57" cy="278" rx="104" ry="10" fill="#6b4470" opacity="0.34"/>
<path d="M167.6 224Q172.2 270 137.7 279.2Q68.7 293 -9.5 279.2Q-32.5 270 -25.6 219.4Z" fill="#bf714a" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>
<path d="M163 265.4Q73.3 288.4 -23.3 265.4L-18.7 272.3Q68.7 295.3 158.4 272.3Z" fill="#f2c14e"/>
<path d="M172.2 -19.8L-0.3 -19.8L13.5 136.6Q-44 217.1 -21 251.6Q34.2 276.9 149.2 260.8Q172.2 251.6 165.3 219.4L149.2 141.2Z" fill="#fbf1db" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M75.6 -19.8L8.9 -19.8L18.1 141.2Q-23.3 198.7 -21 237.8L52.6 212.5L89.4 217.1Q64.1 159.6 75.6 28.5" fill="#cbb698"/>
<path d="M156.1 104.4Q87.1 118.2 18.1 102.1L11.2 143.5Q77.9 161.9 156.1 143.5Z" fill="#c97c54" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M149.2 115.9Q84.8 129.7 20.4 113.6" fill="none" stroke="#f2c14e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M160.7 224Q144.6 196.4 114.7 221.7Q89.4 203.3 71 221.7Q54.9 210.2 36.5 226.3Q15.8 217.1 4.3 230.9L-18.7 235.5M114.7 221.7L117 258.5M71 221.7L68.7 260.8M36.5 226.3L31.9 258.5M4.3 230.9L-2.6 253.9" fill="none" stroke="#a89072" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.7 -6Q100.9 49.2 94 90.6" fill="none" stroke="#a89072" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31.9 164.2Q8.9 178 20.4 196.4" fill="none" stroke="#a89072" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="137.7" cy="244.7" rx="10" ry="6.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="94" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="52.6" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="18.1" cy="244.7" rx="8" ry="5.5" fill="#fff8e8" stroke="#a89072" stroke-width="2" stroke-linejoin="round"/>
<path d="M114.7 212.5Q137.7 187.2 151.5 138.9" fill="none" stroke="#2b1a10" stroke-width="19" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M114.7 212.5Q137.7 187.2 151.5 138.9" fill="none" stroke="#c97c54" stroke-width="13" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M114.7 212.5Q137.7 187.2 151.5 138.9" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M114.7 212.5Q59.5 182.6 20.4 141.2" fill="none" stroke="#2b1a10" stroke-width="19" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M114.7 212.5Q59.5 182.6 20.4 141.2" fill="none" stroke="#c97c54" stroke-width="13" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M114.7 212.5Q59.5 182.6 20.4 141.2" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="105.5" cy="196.4" r="19" fill="#f2c14e" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<circle cx="105.5" cy="196.4" r="13.5" fill="#bf714a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M97.5 199.4Q104.5 194.4 100.5 187.4Q112.5 184.4 114.5 193.4L108.5 205.4L105.5 200.4" fill="none" stroke="#fff6a1" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="398" cy="-6" r="19" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="426" cy="-12" r="25" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="462" cy="-8" r="21" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="494" cy="-14" r="27" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="528" cy="-8" r="22" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="552" cy="-4" r="15" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="398" cy="-6" r="18.4" fill="#fbf3e0"/>
<circle cx="426" cy="-12" r="24.4" fill="#fbf3e0"/>
<circle cx="462" cy="-8" r="20.4" fill="#fbf3e0"/>
<circle cx="494" cy="-14" r="26.4" fill="#fbf3e0"/>
<circle cx="528" cy="-8" r="21.4" fill="#fbf3e0"/>
<circle cx="552" cy="-4" r="14.4" fill="#fbf3e0"/>
<circle cx="395" cy="-10" r="11.8" fill="#fffaf0"/>
<circle cx="423" cy="-16" r="15.5" fill="#fffaf0"/>
<circle cx="459" cy="-12" r="13" fill="#fffaf0"/>
<circle cx="491" cy="-18" r="16.7" fill="#fffaf0"/>
<circle cx="525" cy="-12" r="13.6" fill="#fffaf0"/>
<circle cx="549" cy="-8" r="9.3" fill="#fffaf0"/>
<circle cx="143" cy="-6" r="19" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="115" cy="-12" r="25" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="79" cy="-8" r="21" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="47" cy="-14" r="27" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="13" cy="-8" r="22" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="-11" cy="-4" r="15" fill="#fbf3e0" stroke="#b49b7c" stroke-width="4" stroke-linejoin="round"/>
<circle cx="143" cy="-6" r="18.4" fill="#fbf3e0"/>
<circle cx="115" cy="-12" r="24.4" fill="#fbf3e0"/>
<circle cx="79" cy="-8" r="20.4" fill="#fbf3e0"/>
<circle cx="47" cy="-14" r="26.4" fill="#fbf3e0"/>
<circle cx="13" cy="-8" r="21.4" fill="#fbf3e0"/>
<circle cx="-11" cy="-4" r="14.4" fill="#fbf3e0"/>
<circle cx="140" cy="-10" r="11.8" fill="#fffaf0"/>
<circle cx="112" cy="-16" r="15.5" fill="#fffaf0"/>
<circle cx="76" cy="-12" r="13" fill="#fffaf0"/>
<circle cx="44" cy="-18" r="16.7" fill="#fffaf0"/>
<circle cx="10" cy="-12" r="13.6" fill="#fffaf0"/>
<circle cx="-14" cy="-8" r="9.3" fill="#fffaf0"/>
<ellipse cx="152" cy="45" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M152 44L153 20L163 20L164 44Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M154 43L154.6 22L157.5 22L157.5 43Z" fill="#fbf0d6"/>
<path d="M150 20H166V15H150Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M153 25H163V38L158 34L153 38Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="158" cy="11" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M375 281L395 281L384 287L361 286Z" fill="#6b4470" opacity="0.24"/>
<path d="M375 281L385 262L391 262L401 281Q388 285 375 281Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M382.8 282L386 263L391 263L387.48 283Z" fill="#b4493a"/>
<path d="M394 266L400 281Q395.8 283 393 283Z" fill="#6b4470" opacity="0.25"/>
<path d="M384 283L391 270.55L397 283Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M545 281L561 281L552 287L531 286Z" fill="#6b4470" opacity="0.24"/>
<path d="M545 281L553 265L559 265L567 281Q556 285 545 281Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M551.6 282L554 266L559 266L555.56 283Z" fill="#b4493a"/>
<path d="M562 269L566 281Q562.6 283 561 283Z" fill="#6b4470" opacity="0.25"/>
<path d="M552 283L559 272.2L565 283Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-80 283L-58 283L-70 289L-94 288Z" fill="#6b4470" opacity="0.24"/>
<path d="M-80 283L-69 263L-63 263L-52 283Q-66 287 -80 283Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-71.6 284L-68 264L-63 264L-66.56 285Z" fill="#b4493a"/>
<path d="M-60 267L-53 283Q-57.6 285 -61 285Z" fill="#6b4470" opacity="0.25"/>
<path d="M-70 285L-63 272L-57 285Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M137 283L153 283L144 289L123 288Z" fill="#6b4470" opacity="0.24"/>
<path d="M137 283L145 267L151 267L159 283Q148 287 137 283Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M143.6 284L146 268L151 268L147.56 285Z" fill="#b4493a"/>
<path d="M154 271L158 283Q154.6 285 153 285Z" fill="#6b4470" opacity="0.25"/>
<path d="M144 285L151 274.2L157 285Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="403" cy="286" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M401 285Q400 276 405 275Q410 276 409 285Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="405" cy="272" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="537" cy="286" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M535 285Q534 276 539 275Q544 276 543 285Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="539" cy="272" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="4" cy="286" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M2 285Q1 276 6 275Q11 276 10 285Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="6" cy="272" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="129" cy="287" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M127 286Q126 277 131 276Q136 277 135 286Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="131" cy="273" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="20" cy="289" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M18 288Q17 279 22 278Q27 279 26 288Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="22" cy="275" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-93" cy="284" rx="13" ry="4.7" fill="#ff9f2e" opacity="0.22"/>
<ellipse cx="-93" cy="284" rx="8" ry="2.9" fill="#ff9f2e" opacity="0.34"/>
<ellipse cx="567" cy="284" rx="4.5" ry="1.4" fill="#6b4470" opacity="0.26"/>
<path d="M568.2 271.4Q563.7 275.9 565.05 280.85Q566.4 284 570 284Q573.6 284 574.95 280.85Q576.3 275.9 571.8 271.4Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M568.2 271.85Q564.6 275.9 565.5 279.95Q566.4 275 569.1 271.85Z" fill="#ecae78"/>
<path d="M567.3 270.05H572.7L571.8 271.85H568.2Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M565.05 277.25Q561.9 275 565.95 272.75M574.95 277.25Q578.1 275 574.05 272.75" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M565.5 277.7Q570 279.05 574.5 277.7" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486 116L482 156M548 116L558 170" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486 116L482 156M548 116L558 170" fill="none" stroke="#a4672f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="476" y="110" width="82" height="8" rx="2" fill="#a4672f" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M492 111v6M510 111v6M528 111v6M544 111v6" fill="none" stroke="#7a4520" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M478 110v-15M556 110v-15M478 97Q517 108 556 97" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484 101h8l-4 8Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M493 101h8l-4 8Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M534 100h8l-4 8Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M543 100h8l-4 8Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="506" cy="111" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M504 110Q503 101 508 100Q513 101 512 110Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="508" cy="97" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="524" cy="111" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M522 110Q521 101 526 100Q531 101 530 110Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="526" cy="97" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M530 102l9 -7" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="540" cy="94" r="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M555 282.4L541 118.4" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M555 282.4L541 118.4" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M565 281.6L551 117.6" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M565 281.6L551 117.6" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M554.3 274.5L564.3 273.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M553.7 266.5L563.6 265.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M553 258.5L562.9 257.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M552.3 250.5L562.3 249.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M551.6 242.6L561.6 241.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M550.9 234.6L560.9 233.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M550.3 226.6L560.2 225.8" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M549.6 218.7L559.5 217.8" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548.9 210.7L558.9 209.8" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548.2 202.7L558.2 201.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M547.5 194.7L557.5 193.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M546.9 186.8L556.8 185.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M546.2 178.8L556.1 178" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M545.5 170.8L555.5 170" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M544.8 162.9L554.8 162" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M544.1 154.9L554.1 154" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M543.5 146.9L553.4 146.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M542.8 138.9L552.7 138.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M542.1 131L552.1 130.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M541.4 123L551.4 122.2" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="553" cy="229" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M551 228Q550 219 555 218Q560 219 559 228Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="555" cy="215" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="402" cy="237" rx="10.1" ry="4.6" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="414" cy="239" rx="7.6" ry="3.5" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="391.2" cy="239" rx="6.6" ry="3" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="520" cy="281" rx="9.2" ry="4.6" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="531" cy="283" rx="6.9" ry="3.5" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="510.1" cy="283" rx="6" ry="3" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="506" cy="226" rx="12" ry="7" fill="#d98b4a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="496" cy="224" r="6" fill="#d98b4a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M491 221l0 -7l5 4l4 -4l1 7" fill="#d98b4a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M493 224q2 1.5 4 0" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M516 229q-4 8 -16 4" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M516 229q-4 8 -16 4" fill="none" stroke="#d98b4a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="414" cy="103" rx="6.5" ry="5" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="409" cy="98" r="3.6" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M406 97l-5 2l5 1.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M420 102l6 -2M412 108v3M416 108v3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="430" cy="104" rx="6.5" ry="5" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="435" cy="99" r="3.6" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M438 98l5 2l-5 1.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M424 103l-6 -2M428 109v3M432 109v3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M418 154V163" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="418" cy="169" r="11" fill="#ffd86a" opacity="0.28"/>
<path d="M414 163H422L423 173H413Z" fill="#ffd86a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M412 163L418 158L424 163Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M452 154V163" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="452" cy="169" r="11" fill="#ffd86a" opacity="0.28"/>
<path d="M448 163H456L457 173H447Z" fill="#ffd86a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M446 163L452 158L458 163Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-8 186Q14 170 10 154" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="7.4" cy="178" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1.5" cy="170" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="16.4" cy="162" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="12.6" cy="156" r="2.2" fill="#d9624c"/>
<circle cx="17.4" cy="156" r="2.2" fill="#d9624c"/>
<circle cx="15" cy="153.6" r="2.2" fill="#d9624c"/>
<circle cx="15" cy="158.4" r="2.2" fill="#d9624c"/>
<circle cx="15" cy="156" r="1.4" fill="#ffe08a"/>
<path d="M10 154Q-9 138 -2 122" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="8.1" cy="146" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-8.5" cy="138" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="2.1" cy="130" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-2 122Q21 107 18 92" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="13.9" cy="114.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="8.5" cy="107" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="23.9" cy="99.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="20.6" cy="94" r="2.2" fill="#d9624c"/>
<circle cx="25.4" cy="94" r="2.2" fill="#d9624c"/>
<circle cx="23" cy="91.6" r="2.2" fill="#d9624c"/>
<circle cx="23" cy="96.4" r="2.2" fill="#d9624c"/>
<circle cx="23" cy="94" r="1.4" fill="#ffe08a"/>
<path d="M18 92Q-1 77 6 62" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="16.1" cy="84.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-0.5" cy="77" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="10.1" cy="69.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M6 62Q28 47 24 32" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="21.4" cy="54.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="15.5" cy="47" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="30.4" cy="39.5" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="26.6" cy="34" r="2.2" fill="#d9624c"/>
<circle cx="31.4" cy="34" r="2.2" fill="#d9624c"/>
<circle cx="29" cy="31.6" r="2.2" fill="#d9624c"/>
<circle cx="29" cy="36.4" r="2.2" fill="#d9624c"/>
<circle cx="29" cy="34" r="1.4" fill="#ffe08a"/>
<path d="M24 32Q7 20 16 8" fill="none" stroke="#697c4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="23.1" cy="26" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="7.5" cy="20" rx="5.4" ry="3.7" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="19.1" cy="14" rx="5.4" ry="3.7" fill="#8f9e66" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<rect x="-48" y="280" width="22" height="7" rx="1.5" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="-41" y="272" width="22" height="7" rx="1.5" fill="#a4672f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="-34" y="264" width="22" height="7" rx="1.5" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="-27" y="256" width="22" height="7" rx="1.5" fill="#a4672f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="-20" y="248" width="22" height="7" rx="1.5" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="-13" y="240" width="22" height="7" rx="1.5" fill="#a4672f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-44 272L-6 230" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-44 272v10M-25 251v12M-6 230v14" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-22" cy="260" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M-24 259Q-25 250 -20 249Q-15 250 -16 259Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-20" cy="246" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-2" cy="241" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M-4 240Q-5 231 0 230Q5 231 4 240Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="0" cy="227" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="134" cy="242" rx="10.1" ry="4.6" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="146" cy="244" rx="7.6" ry="3.5" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="123.2" cy="244" rx="6.6" ry="3" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="30" cy="281" rx="10.9" ry="4.6" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="43" cy="283" rx="8.2" ry="3.5" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="18.3" cy="283" rx="7.1" ry="3" fill="#a5a64c" stroke="#697c4c" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="76" cy="227" rx="15" ry="6.5" fill="#7a4520" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="71" cy="223" rx="3.4" ry="4" fill="#dff0ea" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="77" cy="222" rx="3.4" ry="4" fill="#dff0ea" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="82" cy="224" rx="3.4" ry="4" fill="#dff0ea" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M62 227Q76 235 90 227M64 230l-6 -2M87 230l7 -3" fill="none" stroke="#a4672f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="96" cy="217" rx="6.5" ry="5" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="91" cy="212" r="3.6" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M88 211l-5 2l5 1.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M102 216l6 -2M94 222v3M98 222v3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="122" cy="103" rx="6.5" ry="5" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="127" cy="98" r="3.6" fill="#f4f0e6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M130 97l5 2l-5 1.5Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M116 102l-6 -2M120 108v3M124 108v3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M46 155V164" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="46" cy="170" r="11" fill="#ffd86a" opacity="0.28"/>
<path d="M42 164H50L51 174H41Z" fill="#ffd86a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M40 164L46 159L52 164Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M98 155V164" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="98" cy="170" r="11" fill="#ffd86a" opacity="0.28"/>
<path d="M94 164H102L103 174H93Z" fill="#ffd86a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M92 164L98 159L104 164Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="52" cy="283" rx="9" ry="2.6" fill="#6b4470" opacity="0.3"/>
<path d="M44 277Q52 287 60 277Z" fill="#b9772f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="52" cy="277" rx="8" ry="2.2" fill="#e6ab50" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="70" cy="283" rx="9" ry="2.6" fill="#6b4470" opacity="0.3"/>
<path d="M62 277Q70 287 78 277Z" fill="#b9772f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="70" cy="277" rx="8" ry="2.2" fill="#e6ab50" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="88" cy="283" rx="9" ry="2.6" fill="#6b4470" opacity="0.3"/>
<path d="M80 277Q88 287 96 277Z" fill="#b9772f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="88" cy="277" rx="8" ry="2.2" fill="#e6ab50" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="452" cy="283" rx="9" ry="2.6" fill="#6b4470" opacity="0.3"/>
<path d="M444 277Q452 287 460 277Z" fill="#b9772f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="452" cy="277" rx="8" ry="2.2" fill="#e6ab50" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="472" cy="283" rx="9" ry="2.6" fill="#6b4470" opacity="0.3"/>
<path d="M464 277Q472 287 480 277Z" fill="#b9772f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="472" cy="277" rx="8" ry="2.2" fill="#e6ab50" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="107.6" cy="284" r="2.2" fill="#8f70b0"/>
<circle cx="112.4" cy="284" r="2.2" fill="#8f70b0"/>
<circle cx="110" cy="281.6" r="2.2" fill="#8f70b0"/>
<circle cx="110" cy="286.4" r="2.2" fill="#8f70b0"/>
<circle cx="110" cy="284" r="1.4" fill="#ffe08a"/>
<circle cx="116.6" cy="281" r="2.2" fill="#f6f0d2"/>
<circle cx="121.4" cy="281" r="2.2" fill="#f6f0d2"/>
<circle cx="119" cy="278.6" r="2.2" fill="#f6f0d2"/>
<circle cx="119" cy="283.4" r="2.2" fill="#f6f0d2"/>
<circle cx="119" cy="281" r="1.4" fill="#ffe08a"/>
<circle cx="417.6" cy="284" r="2.2" fill="#d9624c"/>
<circle cx="422.4" cy="284" r="2.2" fill="#d9624c"/>
<circle cx="420" cy="281.6" r="2.2" fill="#d9624c"/>
<circle cx="420" cy="286.4" r="2.2" fill="#d9624c"/>
<circle cx="420" cy="284" r="1.4" fill="#ffe08a"/>
<circle cx="428.6" cy="282" r="2.2" fill="#f6f0d2"/>
<circle cx="433.4" cy="282" r="2.2" fill="#f6f0d2"/>
<circle cx="431" cy="279.6" r="2.2" fill="#f6f0d2"/>
<circle cx="431" cy="284.4" r="2.2" fill="#f6f0d2"/>
<circle cx="431" cy="282" r="1.4" fill="#ffe08a"/>
<circle cx="497.6" cy="284" r="2.2" fill="#8f70b0"/>
<circle cx="502.4" cy="284" r="2.2" fill="#8f70b0"/>
<circle cx="500" cy="281.6" r="2.2" fill="#8f70b0"/>
<circle cx="500" cy="286.4" r="2.2" fill="#8f70b0"/>
<circle cx="500" cy="284" r="1.4" fill="#ffe08a"/>
<circle cx="29.6" cy="284" r="2.2" fill="#d9624c"/>
<circle cx="34.4" cy="284" r="2.2" fill="#d9624c"/>
<circle cx="32" cy="281.6" r="2.2" fill="#d9624c"/>
<circle cx="32" cy="286.4" r="2.2" fill="#d9624c"/>
<circle cx="32" cy="284" r="1.4" fill="#ffe08a"/>
<ellipse cx="100" cy="401" rx="68" ry="11" fill="#6b4470" opacity="0.3"/>
<path d="M61 368.4C55.8 358.7 50.2 349.8 49.9 340.3C49.5 330.7 53.5 319.1 59.1 311.2C64.7 303.2 74.1 296.9 83.4 292.7C92.6 288.5 104.6 285.7 114.6 286C124.7 286.2 136 289.1 143.5 294.2C151 299.4 156.3 308.2 159.5 317C162.7 325.9 162.9 336.1 162.9 347.1C162.9 358.1 166.1 373.8 159.5 383C152.8 392.2 136.2 399.8 123.1 402.4C110 405 91.2 404.2 80.9 398.5C70.5 392.8 66.2 378.1 61 368.4Z" fill="#c4a984" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<circle cx="59.1" cy="344.1" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M63.1 344.1a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="57.1" cy="328.1" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M61.1 328.1a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="67.3" cy="311.2" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M71.3 311.2a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="83.4" cy="301" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M87.4 301a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="102.5" cy="295.2" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M106.5 295.2a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="122.9" cy="294.2" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M126.9 294.2a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="140.3" cy="302.2" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M144.3 302.2a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="152" cy="315.8" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M156 315.8a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="157.5" cy="334" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M161.5 334a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="61.2" cy="361.1" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M65.2 361.1a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="71.2" cy="376.2" r="9" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M75.2 376.2a4 4 0 1 1 -4 -4a2 2 0 1 1 -.5 3" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M66.8 334C68.3 326 74.1 320.5 80.9 316C87.7 311.6 99 308.4 107.6 307.3C116.3 306.2 126.4 305.4 132.8 309.3C139.3 313.2 143.7 322.7 146.4 330.6C149.1 338.5 150.3 348.9 148.8 356.8C147.3 364.7 143.5 372.9 137.6 378.2C131.7 383.4 121.4 387.4 113.4 388.3C105.4 389.3 96.5 388.1 89.6 383.9C82.7 379.8 76 371.9 72.2 363.6C68.4 355.2 65.4 341.9 66.8 334Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M71.2 334.9C72.6 328.1 78.2 323.2 83.8 319.4C89.4 315.6 103.6 310.7 104.7 312.2C105.7 313.6 93.8 322.1 90.1 328.2C86.5 334.2 83.8 341.4 82.8 348.5C81.9 355.6 85.5 368.8 84.3 370.8C83.1 372.9 77.7 366.6 75.6 360.6C73.4 354.7 69.8 341.8 71.2 334.9Z" fill="#fbf0d6"/>
<path d="M131.9 313.6C133.5 313.6 142.4 325.8 144.9 333C147.4 340.3 147.9 350.5 146.9 357.3C145.8 364.1 140.5 374.7 138.6 373.8C136.7 372.9 135.9 358.7 135.2 352C134.6 345.2 135.3 339.9 134.7 333.5C134.2 327.1 130.2 313.7 131.9 313.6Z" fill="#c4a984"/>
<path d="M63.4 336.9Q96.9 305.9 139.6 311.7L140.1 321.9Q99.6 316.5 67.1 347.3Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<circle cx="98.6" cy="316.8" r="8" fill="#ffe08a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M100.27184647518365 310.7154152671391L94.77184647518365 317.86541526713916L98.07184647518365 317.86541526713916L96.42184647518364 323.36541526713916L103.02184647518365 315.11541526713916L99.17184647518364 315.11541526713916Z" fill="#7a4a22"/>
<path d="M78 345.6Q87.2 333 102 338.6" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M78 345.6Q87.2 333 102 338.6" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.4 335Q121.7 322.4 135.7 329.2" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.4 335Q121.7 322.4 135.7 329.2" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M82.8 352.7Q93 356.3 101.3 348.1" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M84 349.3Q89.9 343.7 98.6 345.6" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M116.6 343.2Q123.8 331.1 137.7 336.9Q129.4 349.3 116.6 343.2Z" fill="#452a22" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<ellipse cx="127.2" cy="340.6" rx="7" ry="4.5" fill="#ffd86a"/>
<ellipse cx="127.2" cy="340.6" rx="3.2" ry="2.4" fill="#fff0b0"/>
<path d="M104.9 337.9Q109 350.2 103.4 360.9Q107.8 366 115.1 362.1Q123.1 361.2 122.6 355.1Q113.9 349 111.7 336.2" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M107.3 339.3Q111 349.8 106.4 360.2Q110.5 356.1 110.5 339.6Z" fill="#fbf0d6"/>
<path d="M80.4 371.8C81.7 368.7 90.1 375 95.4 374.2C100.7 373.4 106.1 368.7 112.2 367C118.3 365.3 126.8 366.6 132.1 364.1C137.3 361.6 140.2 351.2 143.5 352C146.7 352.7 151.2 362.4 151.7 368.5C152.2 374.5 150.1 382.6 146.4 388.3C142.6 394.1 135.9 400.2 129.4 402.9C122.8 405.5 114 406 107.1 404.3C100.1 402.6 92.1 398.1 87.7 392.7C83.2 387.3 79.1 374.9 80.4 371.8Z" fill="#c4a984" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M96.8 384.7a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M107 396.6a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124.2 399.5a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M141 392.2a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M150.2 375.5a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M149 362.4a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.5 375.7a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4.5" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M115.1 366.3Q99.8 367 90.3 382.7Q104.2 376.2 116.3 371.1Q130.1 368.7 143.5 364.3Q128.4 357.8 115.1 366.3Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M107.6 400.4V384.4Q108.6 370.4 120.6 370.4Q132.6 370.4 133.6 384.4V400.4Z" fill="#452a22" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M111.6 399.4V385.4Q112.6 375.4 120.6 375.4Q128.6 375.4 129.6 385.4V399.4Z" fill="#ffd86a"/>
<path d="M115.6 399.4V386.4Q120.6 379.4 125.6 386.4V399.4Z" fill="#fff0b0"/>
<circle cx="121.6" cy="387.4" r="3" fill="#452a22"/>
<path d="M117.6 399.4Q118.6 389.4 121.6 389.4Q125.6 390.4 125.6 399.4Z" fill="#452a22"/>
<path d="M111.6 401.4L129.6 401.4L144.6 410L96.6 410Z" fill="#fff0b0" opacity="0.5"/>
<path d="M106.6 400.4H134.6V405.4H106.6Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M113.7 306.8L112.4 318.5L121.7 322.4L119.5 330.1" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M84.4 306.8C84.5 308 80 309.5 77.3 310.6C74.6 311.8 71.7 313.5 68.3 313.7C64.9 313.9 59.6 312.9 56.8 311.7C54 310.6 51.4 308.3 51.6 306.8C51.9 305.3 55.7 303.7 58.5 302.6C61.2 301.5 65.3 300.2 68.3 300.3C71.3 300.5 73.9 302.2 76.6 303.2C79.3 304.3 84.3 305.6 84.4 306.8Z" fill="#77833a" opacity="0.95"/>
<path d="M79.1 304.8C79 305.6 76.4 306.3 74.6 307C72.7 307.7 69.8 309.1 68.1 308.9C66.4 308.7 65.5 307 64.3 306C63.1 305 60.2 303.6 60.9 302.9C61.7 302.3 66.5 302.1 68.8 302C71.1 302 73.2 301.9 74.9 302.4C76.6 302.9 79.1 304 79.1 304.8Z" fill="#c2bc5e"/>
<path d="M139.7 291.3C140 292.9 139.7 295.3 138.1 296.5C136.6 297.6 132.9 298.1 130.4 298.1C127.9 298.1 124.7 297.4 123 296.3C121.2 295.2 119.6 292.9 119.8 291.3C119.9 289.8 122.1 288 123.9 287C125.6 286 128.3 285.3 130.4 285.3C132.5 285.4 135 286.2 136.5 287.2C138.1 288.2 139.5 289.8 139.7 291.3Z" fill="#77833a" opacity="0.95"/>
<path d="M138.8 289.3C138.6 290.3 137.1 291.5 135.8 292.1C134.5 292.7 132.5 293.2 131.1 293C129.7 292.8 128.2 291.8 127.4 290.9C126.7 290 126.1 288.4 126.7 287.5C127.3 286.7 129.6 286.2 131.2 285.9C132.8 285.7 135.2 285.4 136.5 286C137.7 286.6 138.9 288.3 138.8 289.3Z" fill="#c2bc5e"/>
<path d="M47.6 402Q48.7 396.5 45.4 393.2M52 402Q52 394.3 53 391M56.4 402Q55.3 396.5 59.7 393.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M61.6 406Q62.7 400.5 59.4 397.2M66 406Q66 398.3 67 395M70.4 406Q69.3 400.5 73.7 397.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M145.6 388Q146.7 382.5 143.4 379.2M150 388Q150 380.3 151 377M154.4 388Q153.3 382.5 157.7 379.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M157.6 384Q158.7 378.5 155.4 375.2M162 384Q162 376.3 163 373M166.4 384Q165.3 378.5 169.7 375.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M35.6 396Q36.7 390.5 33.4 387.2M40 396Q40 388.3 41 385M44.4 396Q43.3 390.5 47.7 387.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="157.3" cy="403" rx="9.9" ry="2.7" fill="#6b4470" opacity="0.24"/>
<path d="M151.9 402Q151 393.9 158.2 392.1Q168.1 393 169 402Q160 404.7 151.9 402Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M154.6 399.3Q154.6 393.9 161.8 393.9Q158.2 396.6 154.6 399.3Z" fill="#fbf0d6"/>
<ellipse cx="51.9" cy="409" rx="7.7" ry="2.1" fill="#6b4470" opacity="0.24"/>
<path d="M47.7 408Q47 401.7 52.6 400.3Q60.3 401 61 408Q54 410.1 47.7 408Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M49.8 405.9Q49.8 401.7 55.4 401.7Q52.6 403.8 49.8 405.9Z" fill="#fbf0d6"/>
<ellipse cx="92.6" cy="409" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M90.64977969414004 408Q89.64977969414004 399 94.64977969414004 398Q99.64977969414004 399 98.64977969414004 408Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="94.6" cy="395" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="148.6" cy="405" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M146.64977969414002 404Q145.64977969414002 395 150.64977969414002 394Q155.64977969414002 395 154.64977969414002 404Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="150.6" cy="391" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M652 392L724 388L704 412L640 414Z" fill="#6b4470" opacity="0.26"/>
<ellipse cx="690" cy="376" rx="39" ry="35" fill="#7a4a22"/>
<ellipse cx="690" cy="369" rx="39" ry="35" fill="#b9772f"/>
<ellipse cx="690" cy="369" rx="30" ry="27" fill="#4e9c8c"/>
<path d="M662 362Q666 344 688 343Q674 350 668 366Z" fill="#83c4ae"/>
<path d="M654 360Q662 338 690 336" fill="none" stroke="#e6ab50" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="723.8" cy="375.2" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="713.3" cy="391.8" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="693.9" cy="399.8" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="673" cy="396" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="658.6" cy="381.9" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="656.2" cy="362.8" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="666.7" cy="346.2" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="686.1" cy="338.2" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="707" cy="342" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="721.4" cy="356.1" r="2.4" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M695.7 348.1L676.7 372.8L688.1 372.8L682.4 391.8L705.2 363.3L691.9 363.3Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M693 352L679 370L688 370L694 362Z" fill="#ffe08a"/>
<path d="M714 342l-7 12l5 6l-8 9" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M652 404L676 410" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M652 404L676 410" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M690 411L724 402" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M690 411L724 402" fill="none" stroke="#a4672f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M724 402L731 396L729 406Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M656 402Q657 397 654 394M660 402Q660 395 661 392M664 402Q663 397 667 394" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M718 390Q719 385 716 382M722 390Q722 383 723 380M726 390Q725 385 729 382" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M870 512L888 512L846 532L816 532Z" fill="#6b4470" opacity="0.28"/>
<ellipse cx="876" cy="514" rx="20" ry="7" fill="#bd9443"/>
<path d="M865 412L887 412L886 476L884 508Q878 514 870 510L866 478Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M867 414L875 414L874 508L870 508L868 478Z" fill="#fbf0d6"/>
<path d="M880 414L885 414L883 506L879 510Z" fill="#9c846f"/>
<path d="M877 418V500" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M876 430V438M876 433.2L879.2 430.8" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873.6 446.8L876 453.2L878.4 446.8M873.6 450H878.4" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873.6 462.8H878.4V469.2H873.6M873.6 466H876" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866 486l8 5l-4 6" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M856 401Q876 411 896 401L897 412Q888 420 876 419Q864 420 855 412Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M858 405Q876 414 894 405L894 408Q876 418 858 408Z" fill="#e6ab50"/>
<path d="M870 386H882V408H870Z" fill="#b4493a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M871 392L881 388" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 398L881 394" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 404L881 400" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="876" cy="379" r="9" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M877.5 373.5L872.5 380L875.5 380L874 385L880 377.5L876.5 377.5Z" fill="#7a4a22"/>
<path d="M858 516Q866 506 872 511Q878 504 884 511Q891 507 895 517Q876 524 858 516Z" fill="#bd9443" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M858 524L882 518L892 526L866 530L861 527Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M861 524L882 520L888 524Z" fill="#fbf0d6"/>
<path d="M854.8 514Q855.6 510 853.2 507.6M858 514Q858 508.4 859 506M861.2 514Q860.4 510 863.6 507.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M889.8 520Q890.6 516 888.2 513.6M893 520Q893 514.4 894 512M896.2 520Q895.4 516 898.6 513.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M551 606L575 606L562 612L537 611Z" fill="#6b4470" opacity="0.24"/>
<path d="M551 606L563 584L569 584L581 606Q566 610 551 606Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M560 607L564 585L569 585L565.4 608Z" fill="#b4493a"/>
<path d="M572 588L580 606Q575 608 571 608Z" fill="#6b4470" opacity="0.25"/>
<path d="M562 608L569 593.9L575 608Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="546" cy="609" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M544 608Q543 599 548 598Q553 599 552 608Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="548" cy="595" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="401" cy="606" rx="5" ry="1.5" fill="#6b4470" opacity="0.26"/>
<path d="M402 592Q397 597 398.5 602.5Q400 606 404 606Q408 606 409.5 602.5Q411 597 406 592Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M402 592.5Q398 597 399 601.5Q400 596 403 592.5Z" fill="#ecae78"/>
<path d="M401 590.5H407L406 592.5H402Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M398.5 598.5Q395 596 399.5 593.5M409.5 598.5Q413 596 408.5 593.5" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M399 599Q404 600.5 409 599" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="118" cy="645" rx="14" ry="3.5" fill="#6b4470" opacity="0.26"/>
<path d="M111 637v7M116 638v6M122 638v6M126 637v7" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="118" cy="634" rx="12" ry="7" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M125 631L130 623L138 629L133 633Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M130 624q-2 -7 -7 -6" fill="none" stroke="#7a4520" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="132" cy="628" r="1.2" fill="#2b1a10"/>
<ellipse cx="156" cy="653" rx="14" ry="3.5" fill="#6b4470" opacity="0.26"/>
<path d="M149 645v7M154 646v6M160 646v6M164 645v7" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="156" cy="642" rx="12" ry="7" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M149 639L144 631L136 637L141 641Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M144 632q2 -7 7 -6" fill="none" stroke="#7a4520" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="142" cy="636" r="1.2" fill="#2b1a10"/>
<ellipse cx="912" cy="301" rx="14" ry="3.5" fill="#6b4470" opacity="0.26"/>
<path d="M905 293v7M910 294v6M916 294v6M920 293v7" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="912" cy="290" rx="12" ry="7" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M905 287L900 279L892 285L897 289Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M900 280q2 -7 7 -6" fill="none" stroke="#7a4520" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="898" cy="284" r="1.2" fill="#2b1a10"/>
<ellipse cx="-196" cy="471" rx="14" ry="3.5" fill="#6b4470" opacity="0.26"/>
<path d="M-203 463v7M-198 464v6M-192 464v6M-188 463v7" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-196" cy="460" rx="12" ry="7" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-189 457L-184 449L-176 455L-181 459Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-184 450q-2 -7 -7 -6" fill="none" stroke="#7a4520" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-182" cy="454" r="1.2" fill="#2b1a10"/>
<circle cx="197.9" cy="461" r="1.9" fill="#f6f0d2"/>
<circle cx="201.9" cy="461" r="1.9" fill="#f6f0d2"/>
<circle cx="199.9" cy="459" r="1.9" fill="#f6f0d2"/>
<circle cx="199.9" cy="463" r="1.9" fill="#f6f0d2"/>
<circle cx="199.9" cy="461" r="1.2" fill="#ffe08a"/>
<circle cx="196.5" cy="447" r="1.9" fill="#d9624c"/>
<circle cx="200.5" cy="447" r="1.9" fill="#d9624c"/>
<circle cx="198.5" cy="445" r="1.9" fill="#d9624c"/>
<circle cx="198.5" cy="449" r="1.9" fill="#d9624c"/>
<circle cx="198.5" cy="447" r="1.2" fill="#ffe08a"/>
<circle cx="194.8" cy="443.8" r="1.9" fill="#8f70b0"/>
<circle cx="198.8" cy="443.8" r="1.9" fill="#8f70b0"/>
<circle cx="196.8" cy="441.8" r="1.9" fill="#8f70b0"/>
<circle cx="196.8" cy="445.8" r="1.9" fill="#8f70b0"/>
<circle cx="196.8" cy="443.8" r="1.2" fill="#ffe08a"/>
<circle cx="181.3" cy="453.9" r="1.9" fill="#f6f0d2"/>
<circle cx="185.3" cy="453.9" r="1.9" fill="#f6f0d2"/>
<circle cx="183.3" cy="451.9" r="1.9" fill="#f6f0d2"/>
<circle cx="183.3" cy="455.9" r="1.9" fill="#f6f0d2"/>
<circle cx="183.3" cy="453.9" r="1.2" fill="#ffe08a"/>
<circle cx="199.9" cy="456.8" r="1.9" fill="#d9624c"/>
<circle cx="203.9" cy="456.8" r="1.9" fill="#d9624c"/>
<circle cx="201.9" cy="454.8" r="1.9" fill="#d9624c"/>
<circle cx="201.9" cy="458.8" r="1.9" fill="#d9624c"/>
<circle cx="201.9" cy="456.8" r="1.2" fill="#ffe08a"/>
<circle cx="190" cy="457" r="1.9" fill="#8f70b0"/>
<circle cx="194" cy="457" r="1.9" fill="#8f70b0"/>
<circle cx="192" cy="455" r="1.9" fill="#8f70b0"/>
<circle cx="192" cy="459" r="1.9" fill="#8f70b0"/>
<circle cx="192" cy="457" r="1.2" fill="#ffe08a"/>
<circle cx="192.8" cy="445.1" r="1.9" fill="#f6f0d2"/>
<circle cx="196.8" cy="445.1" r="1.9" fill="#f6f0d2"/>
<circle cx="194.8" cy="443.1" r="1.9" fill="#f6f0d2"/>
<circle cx="194.8" cy="447.1" r="1.9" fill="#f6f0d2"/>
<circle cx="194.8" cy="445.1" r="1.2" fill="#ffe08a"/>
<circle cx="274.9" cy="116.3" r="1.9" fill="#f6f0d2"/>
<circle cx="278.9" cy="116.3" r="1.9" fill="#f6f0d2"/>
<circle cx="276.9" cy="114.3" r="1.9" fill="#f6f0d2"/>
<circle cx="276.9" cy="118.3" r="1.9" fill="#f6f0d2"/>
<circle cx="276.9" cy="116.3" r="1.2" fill="#ffe08a"/>
<circle cx="261.1" cy="120.3" r="1.9" fill="#d9624c"/>
<circle cx="265.1" cy="120.3" r="1.9" fill="#d9624c"/>
<circle cx="263.1" cy="118.3" r="1.9" fill="#d9624c"/>
<circle cx="263.1" cy="122.3" r="1.9" fill="#d9624c"/>
<circle cx="263.1" cy="120.3" r="1.2" fill="#ffe08a"/>
<circle cx="267.8" cy="114.3" r="1.9" fill="#8f70b0"/>
<circle cx="271.8" cy="114.3" r="1.9" fill="#8f70b0"/>
<circle cx="269.8" cy="112.3" r="1.9" fill="#8f70b0"/>
<circle cx="269.8" cy="116.3" r="1.9" fill="#8f70b0"/>
<circle cx="269.8" cy="114.3" r="1.2" fill="#ffe08a"/>
<circle cx="259.1" cy="126.6" r="1.9" fill="#f6f0d2"/>
<circle cx="263.1" cy="126.6" r="1.9" fill="#f6f0d2"/>
<circle cx="261.1" cy="124.6" r="1.9" fill="#f6f0d2"/>
<circle cx="261.1" cy="128.6" r="1.9" fill="#f6f0d2"/>
<circle cx="261.1" cy="126.6" r="1.2" fill="#ffe08a"/>
<circle cx="247.5" cy="115.2" r="1.9" fill="#d9624c"/>
<circle cx="251.5" cy="115.2" r="1.9" fill="#d9624c"/>
<circle cx="249.5" cy="113.2" r="1.9" fill="#d9624c"/>
<circle cx="249.5" cy="117.2" r="1.9" fill="#d9624c"/>
<circle cx="249.5" cy="115.2" r="1.2" fill="#ffe08a"/>
<circle cx="256.9" cy="116.7" r="1.9" fill="#8f70b0"/>
<circle cx="260.9" cy="116.7" r="1.9" fill="#8f70b0"/>
<circle cx="258.9" cy="114.7" r="1.9" fill="#8f70b0"/>
<circle cx="258.9" cy="118.7" r="1.9" fill="#8f70b0"/>
<circle cx="258.9" cy="116.7" r="1.2" fill="#ffe08a"/>
<circle cx="274.7" cy="115.9" r="1.9" fill="#f6f0d2"/>
<circle cx="278.7" cy="115.9" r="1.9" fill="#f6f0d2"/>
<circle cx="276.7" cy="113.9" r="1.9" fill="#f6f0d2"/>
<circle cx="276.7" cy="117.9" r="1.9" fill="#f6f0d2"/>
<circle cx="276.7" cy="115.9" r="1.2" fill="#ffe08a"/>
<circle cx="670.1" cy="120.6" r="1.9" fill="#f6f0d2"/>
<circle cx="674.1" cy="120.6" r="1.9" fill="#f6f0d2"/>
<circle cx="672.1" cy="118.6" r="1.9" fill="#f6f0d2"/>
<circle cx="672.1" cy="122.6" r="1.9" fill="#f6f0d2"/>
<circle cx="672.1" cy="120.6" r="1.2" fill="#ffe08a"/>
<circle cx="653.2" cy="118.5" r="1.9" fill="#d9624c"/>
<circle cx="657.2" cy="118.5" r="1.9" fill="#d9624c"/>
<circle cx="655.2" cy="116.5" r="1.9" fill="#d9624c"/>
<circle cx="655.2" cy="120.5" r="1.9" fill="#d9624c"/>
<circle cx="655.2" cy="118.5" r="1.2" fill="#ffe08a"/>
<circle cx="648.6" cy="113.7" r="1.9" fill="#8f70b0"/>
<circle cx="652.6" cy="113.7" r="1.9" fill="#8f70b0"/>
<circle cx="650.6" cy="111.7" r="1.9" fill="#8f70b0"/>
<circle cx="650.6" cy="115.7" r="1.9" fill="#8f70b0"/>
<circle cx="650.6" cy="113.7" r="1.2" fill="#ffe08a"/>
<circle cx="666.6" cy="117.8" r="1.9" fill="#f6f0d2"/>
<circle cx="670.6" cy="117.8" r="1.9" fill="#f6f0d2"/>
<circle cx="668.6" cy="115.8" r="1.9" fill="#f6f0d2"/>
<circle cx="668.6" cy="119.8" r="1.9" fill="#f6f0d2"/>
<circle cx="668.6" cy="117.8" r="1.2" fill="#ffe08a"/>
<circle cx="675.9" cy="116.6" r="1.9" fill="#d9624c"/>
<circle cx="679.9" cy="116.6" r="1.9" fill="#d9624c"/>
<circle cx="677.9" cy="114.6" r="1.9" fill="#d9624c"/>
<circle cx="677.9" cy="118.6" r="1.9" fill="#d9624c"/>
<circle cx="677.9" cy="116.6" r="1.2" fill="#ffe08a"/>
<circle cx="659.2" cy="118.1" r="1.9" fill="#8f70b0"/>
<circle cx="663.2" cy="118.1" r="1.9" fill="#8f70b0"/>
<circle cx="661.2" cy="116.1" r="1.9" fill="#8f70b0"/>
<circle cx="661.2" cy="120.1" r="1.9" fill="#8f70b0"/>
<circle cx="661.2" cy="118.1" r="1.2" fill="#ffe08a"/>
<circle cx="659.8" cy="122.4" r="1.9" fill="#f6f0d2"/>
<circle cx="663.8" cy="122.4" r="1.9" fill="#f6f0d2"/>
<circle cx="661.8" cy="120.4" r="1.9" fill="#f6f0d2"/>
<circle cx="661.8" cy="124.4" r="1.9" fill="#f6f0d2"/>
<circle cx="661.8" cy="122.4" r="1.2" fill="#ffe08a"/>
<circle cx="739.4" cy="399.3" r="1.9" fill="#f6f0d2"/>
<circle cx="743.4" cy="399.3" r="1.9" fill="#f6f0d2"/>
<circle cx="741.4" cy="397.3" r="1.9" fill="#f6f0d2"/>
<circle cx="741.4" cy="401.3" r="1.9" fill="#f6f0d2"/>
<circle cx="741.4" cy="399.3" r="1.2" fill="#ffe08a"/>
<circle cx="742.9" cy="396.3" r="1.9" fill="#d9624c"/>
<circle cx="746.9" cy="396.3" r="1.9" fill="#d9624c"/>
<circle cx="744.9" cy="394.3" r="1.9" fill="#d9624c"/>
<circle cx="744.9" cy="398.3" r="1.9" fill="#d9624c"/>
<circle cx="744.9" cy="396.3" r="1.2" fill="#ffe08a"/>
<circle cx="739" cy="396.4" r="1.9" fill="#8f70b0"/>
<circle cx="743" cy="396.4" r="1.9" fill="#8f70b0"/>
<circle cx="741" cy="394.4" r="1.9" fill="#8f70b0"/>
<circle cx="741" cy="398.4" r="1.9" fill="#8f70b0"/>
<circle cx="741" cy="396.4" r="1.2" fill="#ffe08a"/>
<circle cx="732.8" cy="403.6" r="1.9" fill="#f6f0d2"/>
<circle cx="736.8" cy="403.6" r="1.9" fill="#f6f0d2"/>
<circle cx="734.8" cy="401.6" r="1.9" fill="#f6f0d2"/>
<circle cx="734.8" cy="405.6" r="1.9" fill="#f6f0d2"/>
<circle cx="734.8" cy="403.6" r="1.2" fill="#ffe08a"/>
<circle cx="740" cy="397" r="1.9" fill="#d9624c"/>
<circle cx="744" cy="397" r="1.9" fill="#d9624c"/>
<circle cx="742" cy="395" r="1.9" fill="#d9624c"/>
<circle cx="742" cy="399" r="1.9" fill="#d9624c"/>
<circle cx="742" cy="397" r="1.2" fill="#ffe08a"/>
<circle cx="722" cy="394.3" r="1.9" fill="#8f70b0"/>
<circle cx="726" cy="394.3" r="1.9" fill="#8f70b0"/>
<circle cx="724" cy="392.3" r="1.9" fill="#8f70b0"/>
<circle cx="724" cy="396.3" r="1.9" fill="#8f70b0"/>
<circle cx="724" cy="394.3" r="1.2" fill="#ffe08a"/>
<circle cx="723" cy="397.7" r="1.9" fill="#f6f0d2"/>
<circle cx="727" cy="397.7" r="1.9" fill="#f6f0d2"/>
<circle cx="725" cy="395.7" r="1.9" fill="#f6f0d2"/>
<circle cx="725" cy="399.7" r="1.9" fill="#f6f0d2"/>
<circle cx="725" cy="397.7" r="1.2" fill="#ffe08a"/>
<circle cx="336.5" cy="635.2" r="1.9" fill="#f6f0d2"/>
<circle cx="340.5" cy="635.2" r="1.9" fill="#f6f0d2"/>
<circle cx="338.5" cy="633.2" r="1.9" fill="#f6f0d2"/>
<circle cx="338.5" cy="637.2" r="1.9" fill="#f6f0d2"/>
<circle cx="338.5" cy="635.2" r="1.2" fill="#ffe08a"/>
<circle cx="325.6" cy="648.9" r="1.9" fill="#d9624c"/>
<circle cx="329.6" cy="648.9" r="1.9" fill="#d9624c"/>
<circle cx="327.6" cy="646.9" r="1.9" fill="#d9624c"/>
<circle cx="327.6" cy="650.9" r="1.9" fill="#d9624c"/>
<circle cx="327.6" cy="648.9" r="1.2" fill="#ffe08a"/>
<circle cx="346.6" cy="637.1" r="1.9" fill="#8f70b0"/>
<circle cx="350.6" cy="637.1" r="1.9" fill="#8f70b0"/>
<circle cx="348.6" cy="635.1" r="1.9" fill="#8f70b0"/>
<circle cx="348.6" cy="639.1" r="1.9" fill="#8f70b0"/>
<circle cx="348.6" cy="637.1" r="1.2" fill="#ffe08a"/>
<circle cx="331.6" cy="633.9" r="1.9" fill="#f6f0d2"/>
<circle cx="335.6" cy="633.9" r="1.9" fill="#f6f0d2"/>
<circle cx="333.6" cy="631.9" r="1.9" fill="#f6f0d2"/>
<circle cx="333.6" cy="635.9" r="1.9" fill="#f6f0d2"/>
<circle cx="333.6" cy="633.9" r="1.2" fill="#ffe08a"/>
<circle cx="336.8" cy="638.8" r="1.9" fill="#d9624c"/>
<circle cx="340.8" cy="638.8" r="1.9" fill="#d9624c"/>
<circle cx="338.8" cy="636.8" r="1.9" fill="#d9624c"/>
<circle cx="338.8" cy="640.8" r="1.9" fill="#d9624c"/>
<circle cx="338.8" cy="638.8" r="1.2" fill="#ffe08a"/>
<circle cx="352.8" cy="636.3" r="1.9" fill="#8f70b0"/>
<circle cx="356.8" cy="636.3" r="1.9" fill="#8f70b0"/>
<circle cx="354.8" cy="634.3" r="1.9" fill="#8f70b0"/>
<circle cx="354.8" cy="638.3" r="1.9" fill="#8f70b0"/>
<circle cx="354.8" cy="636.3" r="1.2" fill="#ffe08a"/>
<circle cx="354.3" cy="639.2" r="1.9" fill="#f6f0d2"/>
<circle cx="358.3" cy="639.2" r="1.9" fill="#f6f0d2"/>
<circle cx="356.3" cy="637.2" r="1.9" fill="#f6f0d2"/>
<circle cx="356.3" cy="641.2" r="1.9" fill="#f6f0d2"/>
<circle cx="356.3" cy="639.2" r="1.2" fill="#ffe08a"/>
<circle cx="622.7" cy="634" r="1.9" fill="#f6f0d2"/>
<circle cx="626.7" cy="634" r="1.9" fill="#f6f0d2"/>
<circle cx="624.7" cy="632" r="1.9" fill="#f6f0d2"/>
<circle cx="624.7" cy="636" r="1.9" fill="#f6f0d2"/>
<circle cx="624.7" cy="634" r="1.2" fill="#ffe08a"/>
<circle cx="621.1" cy="643.2" r="1.9" fill="#d9624c"/>
<circle cx="625.1" cy="643.2" r="1.9" fill="#d9624c"/>
<circle cx="623.1" cy="641.2" r="1.9" fill="#d9624c"/>
<circle cx="623.1" cy="645.2" r="1.9" fill="#d9624c"/>
<circle cx="623.1" cy="643.2" r="1.2" fill="#ffe08a"/>
<circle cx="636.6" cy="642.8" r="1.9" fill="#8f70b0"/>
<circle cx="640.6" cy="642.8" r="1.9" fill="#8f70b0"/>
<circle cx="638.6" cy="640.8" r="1.9" fill="#8f70b0"/>
<circle cx="638.6" cy="644.8" r="1.9" fill="#8f70b0"/>
<circle cx="638.6" cy="642.8" r="1.2" fill="#ffe08a"/>
<circle cx="645.2" cy="631.2" r="1.9" fill="#f6f0d2"/>
<circle cx="649.2" cy="631.2" r="1.9" fill="#f6f0d2"/>
<circle cx="647.2" cy="629.2" r="1.9" fill="#f6f0d2"/>
<circle cx="647.2" cy="633.2" r="1.9" fill="#f6f0d2"/>
<circle cx="647.2" cy="631.2" r="1.2" fill="#ffe08a"/>
<circle cx="633.3" cy="637" r="1.9" fill="#d9624c"/>
<circle cx="637.3" cy="637" r="1.9" fill="#d9624c"/>
<circle cx="635.3" cy="635" r="1.9" fill="#d9624c"/>
<circle cx="635.3" cy="639" r="1.9" fill="#d9624c"/>
<circle cx="635.3" cy="637" r="1.2" fill="#ffe08a"/>
<circle cx="639.6" cy="641.7" r="1.9" fill="#8f70b0"/>
<circle cx="643.6" cy="641.7" r="1.9" fill="#8f70b0"/>
<circle cx="641.6" cy="639.7" r="1.9" fill="#8f70b0"/>
<circle cx="641.6" cy="643.7" r="1.9" fill="#8f70b0"/>
<circle cx="641.6" cy="641.7" r="1.2" fill="#ffe08a"/>
<circle cx="652.6" cy="641" r="1.9" fill="#f6f0d2"/>
<circle cx="656.6" cy="641" r="1.9" fill="#f6f0d2"/>
<circle cx="654.6" cy="639" r="1.9" fill="#f6f0d2"/>
<circle cx="654.6" cy="643" r="1.9" fill="#f6f0d2"/>
<circle cx="654.6" cy="641" r="1.2" fill="#ffe08a"/>
<circle cx="-126" cy="225.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-122" cy="225.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-124" cy="223.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-124" cy="227.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-124" cy="225.2" r="1.2" fill="#ffe08a"/>
<circle cx="-112.3" cy="235.1" r="1.9" fill="#d9624c"/>
<circle cx="-108.3" cy="235.1" r="1.9" fill="#d9624c"/>
<circle cx="-110.3" cy="233.1" r="1.9" fill="#d9624c"/>
<circle cx="-110.3" cy="237.1" r="1.9" fill="#d9624c"/>
<circle cx="-110.3" cy="235.1" r="1.2" fill="#ffe08a"/>
<circle cx="-121.3" cy="237" r="1.9" fill="#8f70b0"/>
<circle cx="-117.3" cy="237" r="1.9" fill="#8f70b0"/>
<circle cx="-119.3" cy="235" r="1.9" fill="#8f70b0"/>
<circle cx="-119.3" cy="239" r="1.9" fill="#8f70b0"/>
<circle cx="-119.3" cy="237" r="1.2" fill="#ffe08a"/>
<circle cx="-114" cy="230.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-110" cy="230.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-112" cy="228.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-112" cy="232.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-112" cy="230.4" r="1.2" fill="#ffe08a"/>
<circle cx="-122.3" cy="234.6" r="1.9" fill="#d9624c"/>
<circle cx="-118.3" cy="234.6" r="1.9" fill="#d9624c"/>
<circle cx="-120.3" cy="232.6" r="1.9" fill="#d9624c"/>
<circle cx="-120.3" cy="236.6" r="1.9" fill="#d9624c"/>
<circle cx="-120.3" cy="234.6" r="1.2" fill="#ffe08a"/>
<circle cx="-135.3" cy="234.3" r="1.9" fill="#8f70b0"/>
<circle cx="-131.3" cy="234.3" r="1.9" fill="#8f70b0"/>
<circle cx="-133.3" cy="232.3" r="1.9" fill="#8f70b0"/>
<circle cx="-133.3" cy="236.3" r="1.9" fill="#8f70b0"/>
<circle cx="-133.3" cy="234.3" r="1.2" fill="#ffe08a"/>
<circle cx="-138.6" cy="240.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-134.6" cy="240.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-136.6" cy="238.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-136.6" cy="242.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-136.6" cy="240.4" r="1.2" fill="#ffe08a"/>
</svg>`;

export const GIANTS_FIGURES = {
  'feuer-flamme': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -52 48 56" width="48" height="56">
<path d="M-13 -2Q-17 -20 -4 -30Q-6 -18 2 -24Q2 -36 6 -42Q17 -24 14 -2Q0 4 -13 -2Z" fill="#ff7a1f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-7 -1Q-9 -14 -1 -20Q1 -28 4 -30Q11 -16 8 -1Q0 2 -7 -1Z" fill="#ffb02e"/>
<path d="M-3 0Q-4 -8 1 -12Q5 -6 3 0Z" fill="#fff0a0"/>
</svg>`,
  'funke': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 28 28" width="28" height="28">
<path d="M2 -11L-5 1L0 1L-3 11L7 -3L1 -3Z" fill="#fff6b0" stroke="#e8952b" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-10 -6l4 3M9 5l-4 -2M-9 7l4 -3" fill="none" stroke="#ffe27a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'kopf-glut': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22 -22 44 44" width="44" height="44">
<circle cx="0" cy="0" r="18" fill="#ffd86a" opacity="0.14"/>
<circle cx="0" cy="0" r="10" fill="#ffd86a" opacity="0.2"/>
<circle cx="0" cy="0" r="5" fill="#fff0b0" opacity="0.45"/>
</svg>`,
  'rauch-puff': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 28 28" width="28" height="28">
<circle cx="0" cy="0" r="8" fill="#fbf3e0" stroke="#b49b7c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="7" cy="-3" r="6" fill="#fbf3e0" stroke="#b49b7c" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="-6" cy="-4" r="5.5" fill="#fbf3e0" stroke="#b49b7c" stroke-width="1.2" stroke-linejoin="round"/>
</svg>`,
  'vogel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -10 28 18" width="28" height="18">
<path d="M-11 -4Q-5 -8 0 0Q5 -8 11 -4Q5 -4 1 4Q-4 -4 -11 -4Z" fill="#5a3f4a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`,
  'wimpel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -30 32 34" width="32" height="34">
<path d="M0 0L0 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 0L0 -22" fill="none" stroke="#7a4520" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 -22Q10 -26 18 -22Q10 -20 18 -14Q8 -18 0 -14Z" fill="#c0503c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
</svg>`,
  'zypresse': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-24 -84 48 90" width="48" height="90">
<ellipse cx="-18.4" cy="2" rx="27.6" ry="5.2" fill="#6b4470" opacity="0.24"/>
<path d="M-3.4499999999999997 0V-11.5H3.4499999999999997V0Z" fill="#9a744c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M0 -80.5Q16.099999999999998 -55.199999999999996 14.95 -29.9Q12.649999999999999 -8.049999999999999 0 -6.8999999999999995Q-12.649999999999999 -8.049999999999999 -14.95 -29.9Q-16.099999999999998 -55.199999999999996 0 -80.5Z" fill="#47683a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1 -75.89999999999999Q13.799999999999999 -52.9 12.649999999999999 -29.9Q11.5 -13.799999999999999 3.4499999999999997 -10.35Q8.049999999999999 -34.5 1 -75.89999999999999Z" fill="#6e8f47"/>
<path d="M-6.8999999999999995 -27.599999999999998q2.3 5.75 5.75 6.8999999999999995" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-3.4499999999999997 -46q2.3 5.75 5.75 6.8999999999999995" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M3.4499999999999997 -23q2.3 5.75 5.75 6.8999999999999995" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8.049999999999999 -41.4q2.3 5.75 5.75 6.8999999999999995" fill="none" stroke="#324d2e" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s, Maßstab], Rahmen-px, in Malreihenfolge
export const GIANTS_POSITIONS = [
  ['feuer-flamme', -93, 282, 'flackern', 0, 0.4],
  ['feuer-flamme', 70, 276, 'flackern', 0.2, 0.22],
  ['feuer-flamme', 462, 276, 'flackern', 0.35, 0.22],
  ['wimpel', -68, 264, 'wimpel', 0, 1],
  ['wimpel', 558, 265, 'wimpel', 0.6, 1],
  ['wimpel', 556, 96, 'wimpel', 0.3, 1],
  ['wimpel', 566, 584, 'wimpel', 0.9, 1],
  ['kopf-glut', 127.2, 340.6, 'glut', 0, 1],
  ['kopf-glut', 120.6, 387.4, 'glut', 0.9, 1.35],
  ['rauch-puff', 64, 310, 'rauch', 0, 1],
  ['rauch-puff', 64, 310, 'rauch', 1.4, 1],
  ['rauch-puff', 64, 310, 'rauch', 2.8, 1],
  ['vogel', 636, 58, 'kreisen', 0, 1],
  ['vogel', 636, 58, 'kreisen', 2.6, 1],
  ['vogel', 978, 60, 'kreisen', 4.1, 1],
  ['zypresse', -214, 250, 'wiegen', 0, 1],
  ['zypresse', 1106, 262, 'wiegen', 1.2, 1],
  ['zypresse', -44, 662, 'wiegen', 2.1, 1],
  ['zypresse', 942, 660, 'wiegen', 0.7, 1],
  ['zypresse', 1214, 650, 'wiegen', 1.6, 1],
];
