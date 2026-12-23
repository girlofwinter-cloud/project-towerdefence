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
<path d="M147.3 212C146.8 216.5 144.3 221.3 141.1 224.8C137.8 228.2 132.4 230.7 127.6 232.5C122.7 234.3 117.2 235.6 112 235.5C106.8 235.5 101 234.3 96.6 232.3C92.2 230.3 88.1 227 85.5 223.6C82.8 220.3 81.1 216.1 80.7 212C80.3 207.9 80.7 203.1 83 199.3C85.3 195.4 89.6 191.5 94.4 188.8C99.2 186.1 106.1 183.3 112 183.3C117.9 183.2 124.7 185.8 130 188.3C135.3 190.7 141.1 194 143.9 198C146.8 201.9 147.8 207.5 147.3 212Z" fill="#bd9443" opacity="0.3"/>
<rect x="84.6" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="84.6" y="198.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="84.6" y="205" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="84.6" y="211.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="84.6" y="217.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="84.6" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="90.8" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="90.8" y="198.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="90.8" y="205" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="90.8" y="211.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="90.8" y="217.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="90.8" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="97" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="97" y="198.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="97" y="205" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="97" y="211.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="97" y="217.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="97" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="103.2" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="103.2" y="198.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="103.2" y="205" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="103.2" y="211.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="103.2" y="217.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="103.2" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="109.4" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="109.4" y="198.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="109.4" y="205" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="109.4" y="211.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="109.4" y="217.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="109.4" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="115.6" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="115.6" y="198.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="115.6" y="205" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="115.6" y="211.2" width="5" height="5" rx="1" fill="#4d8b80" opacity="0.62"/>
<rect x="115.6" y="217.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="115.6" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="121.8" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="121.8" y="198.8" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="121.8" y="205" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="121.8" y="211.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="121.8" y="217.4" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="121.8" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="128" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="128" y="198.8" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="128" y="205" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="128" y="211.2" width="5" height="5" rx="1" fill="#b86a4c" opacity="0.62"/>
<rect x="128" y="217.4" width="5" height="5" rx="1" fill="#9b5445" opacity="0.62"/>
<rect x="128" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="192.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="198.8" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="205" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="211.2" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="217.4" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<rect x="134.2" y="223.6" width="5" height="5" rx="1" fill="#efe0bb" opacity="0.62"/>
<path d="M115 201L105 214L111 214L108 224L120 209L113 209Z" fill="#f2c14e" stroke="#7a6350" stroke-width="1.2" stroke-linejoin="round" opacity="0.6"/>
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
<path d="M78 182.3Q78.8 178.5 76.5 176.3M81 182.3Q81 177 82 174.8M84 182.3Q83.3 178.5 86.3 176.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="352.6" cy="589.3" rx="3.5" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="-197.6" cy="165.8" r="1.9" fill="#d9624c"/>
<circle cx="-190.6" cy="162.8" r="1.9" fill="#d9624c"/>
<circle cx="-195.6" cy="159.8" r="1.9" fill="#d9624c"/>
<circle cx="-188.6" cy="165.8" r="1.9" fill="#d9624c"/>
<ellipse cx="1162.2" cy="331.7" rx="3.9" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-200.9 268.1Q-199.8 262.6 -203.1 259.3M-196.5 268.1Q-196.5 260.4 -195.5 257.1M-192.1 268.1Q-193.2 262.6 -188.8 259.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M44.8 352.8Q45.9 347.3 42.6 344M49.2 352.8Q49.2 345.1 50.2 341.8M53.6 352.8Q52.5 347.3 56.9 344" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-196.1 580.7q5 -2 15.5 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M8.5 74.1Q9.6 68.6 6.3 65.3M12.9 74.1Q12.9 66.4 13.9 63.1M17.3 74.1Q16.2 68.6 20.6 65.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-79.3" cy="588" rx="3.8" ry="2.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<ellipse cx="1225.9" cy="195.7" rx="3" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="497.8" cy="5.5" r="1.9" fill="#d9624c"/>
<circle cx="504.8" cy="2.5" r="1.9" fill="#d9624c"/>
<circle cx="499.8" cy="-0.5" r="1.9" fill="#d9624c"/>
<circle cx="506.8" cy="5.5" r="1.9" fill="#d9624c"/>
<path d="M1184.1 350.7q5 -2 12.8 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M183.4 331.3Q184.1 327.6 181.9 325.3M186.4 331.3Q186.4 326.1 187.4 323.8M189.4 331.3Q188.6 327.6 191.6 325.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M444.9 463.5q5 -2 9 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M74.7 0.2Q75.8 -5.3 72.5 -8.6M79.1 0.2Q79.1 -7.5 80.1 -10.8M83.5 0.2Q82.4 -5.3 86.8 -8.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M861.4 546.1Q862.5 540.6 859.2 537.3M865.8 546.1Q865.8 538.4 866.8 535.1M870.2 546.1Q869.1 540.6 873.5 537.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M475.1 621.8Q476.2 616.3 472.9 613M479.5 621.8Q479.5 614.1 480.5 610.8M483.9 621.8Q482.8 616.3 487.2 613" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M270.1 318.7Q270.9 315 268.6 312.7M273.1 318.7Q273.1 313.5 274.1 311.2M276.1 318.7Q275.4 315 278.4 312.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1109.8" cy="454.6" rx="3.9" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M228.1 44.9Q229.2 39.4 225.9 36.1M232.5 44.9Q232.5 37.2 233.5 33.9M236.9 44.9Q235.8 39.4 240.2 36.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M177.7 598.6Q178.5 594.8 176.2 592.6M180.7 598.6Q180.7 593.3 181.7 591.1M183.7 598.6Q183 594.8 186 592.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-182.6" cy="429.7" rx="3.7" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1143.7 601Q1144.8 595.5 1141.5 592.2M1148.1 601Q1148.1 593.3 1149.1 590M1152.5 601Q1151.4 595.5 1155.8 592.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1125.8 531.4Q1126.9 525.9 1123.6 522.6M1130.2 531.4Q1130.2 523.7 1131.2 520.4M1134.6 531.4Q1133.5 525.9 1137.9 522.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181.4 380.1Q182.1 376.4 179.9 374.1M184.4 380.1Q184.4 374.9 185.4 372.6M187.4 380.1Q186.6 376.4 189.6 374.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-102.3 6.1Q-101.2 0.6 -104.5 -2.7M-97.9 6.1Q-97.9 -1.6 -96.9 -4.9M-93.5 6.1Q-94.6 0.6 -90.2 -2.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M653.4 629.1q5 -2 13.3 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-253.7 195.3Q-252.6 189.8 -255.9 186.5M-249.3 195.3Q-249.3 187.6 -248.3 184.3M-244.9 195.3Q-246 189.8 -241.6 186.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M752.1 61q5 -2 13.2 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M483.5 526.6Q484.2 522.8 482 520.6M486.5 526.6Q486.5 521.3 487.5 519.1M489.5 526.6Q488.7 522.8 491.7 520.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-27.5 651.2Q-26.4 645.7 -29.7 642.4M-23.1 651.2Q-23.1 643.5 -22.1 640.2M-18.7 651.2Q-19.8 645.7 -15.4 642.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M3.5 554.5Q4.6 549 1.3 545.7M7.9 554.5Q7.9 546.8 8.9 543.5M12.3 554.5Q11.2 549 15.6 545.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M532.3 585.5Q533.1 581.7 530.8 579.5M535.3 585.5Q535.3 580.2 536.3 578M538.3 585.5Q537.6 581.7 540.6 579.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M783.6 233.1Q784.4 229.4 782.1 227.1M786.6 233.1Q786.6 227.9 787.6 225.6M789.6 233.1Q788.9 229.4 791.9 227.1" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-313.9 109.5q5 -2 13 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-48.8 577.5Q-47.7 572 -51 568.7M-44.4 577.5Q-44.4 569.8 -43.4 566.5M-40 577.5Q-41.1 572 -36.7 568.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-273.8 359.8q5 -2 10.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-273.9 420.7Q-272.8 415.2 -276.1 411.9M-269.5 420.7Q-269.5 413 -268.5 409.7M-265.1 420.7Q-266.2 415.2 -261.8 411.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M105.6 76.4Q106.4 72.7 104.1 70.4M108.6 76.4Q108.6 71.2 109.6 68.9M111.6 76.4Q110.9 72.7 113.9 70.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<circle cx="79.6" cy="199.6" r="1.9" fill="#d9624c"/>
<circle cx="86.6" cy="196.6" r="1.9" fill="#d9624c"/>
<circle cx="81.6" cy="193.6" r="1.9" fill="#d9624c"/>
<circle cx="88.6" cy="199.6" r="1.9" fill="#d9624c"/>
<path d="M642.5 16.1Q643.6 10.6 640.3 7.3M646.9 16.1Q646.9 8.4 647.9 5.1M651.3 16.1Q650.2 10.6 654.6 7.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M564.7 127.3q5 -2 12.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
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
<circle cx="74.2" cy="71.8" r="1.9" fill="#d9624c"/>
<circle cx="81.2" cy="68.8" r="1.9" fill="#d9624c"/>
<circle cx="76.2" cy="65.8" r="1.9" fill="#d9624c"/>
<circle cx="83.2" cy="71.8" r="1.9" fill="#d9624c"/>
<path d="M676.4 623.2Q677.5 617.7 674.2 614.4M680.8 623.2Q680.8 615.5 681.8 612.2M685.2 623.2Q684.1 617.7 688.5 614.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1169.5 184.4Q1170.6 178.9 1167.3 175.6M1173.9 184.4Q1173.9 176.7 1174.9 173.4M1178.3 184.4Q1177.2 178.9 1181.6 175.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<circle cx="71.8" cy="188.3" r="1.9" fill="#f6f0d2"/>
<circle cx="78.8" cy="185.3" r="1.9" fill="#f6f0d2"/>
<circle cx="73.8" cy="182.3" r="1.9" fill="#f6f0d2"/>
<circle cx="80.8" cy="188.3" r="1.9" fill="#f6f0d2"/>
<circle cx="1227.1" cy="358.4" r="1.9" fill="#d9624c"/>
<circle cx="1234.1" cy="355.4" r="1.9" fill="#d9624c"/>
<circle cx="1229.1" cy="352.4" r="1.9" fill="#d9624c"/>
<circle cx="1236.1" cy="358.4" r="1.9" fill="#d9624c"/>
<path d="M1215.8 605.8Q1216.9 600.3 1213.6 597M1220.2 605.8Q1220.2 598.1 1221.2 594.8M1224.6 605.8Q1223.5 600.3 1227.9 597" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M846 117.3Q847.1 111.8 843.8 108.5M850.4 117.3Q850.4 109.6 851.4 106.3M854.8 117.3Q853.7 111.8 858.1 108.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-50 351.5q5 -2 15.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-34.4 448.1q5 -2 11.7 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-117.8" cy="193.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-110.8" cy="190.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-115.8" cy="187.2" r="1.9" fill="#f6f0d2"/>
<circle cx="-108.8" cy="193.2" r="1.9" fill="#f6f0d2"/>
<path d="M546.9 391.6Q547.7 387.8 545.4 385.6M549.9 391.6Q549.9 386.3 550.9 384.1M552.9 391.6Q552.2 387.8 555.2 385.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1105.1 606.7Q1106.2 601.2 1102.9 597.9M1109.5 606.7Q1109.5 599 1110.5 595.7M1113.9 606.7Q1112.8 601.2 1117.2 597.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-264.5 407.7q5 -2 9.3 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1163.2 537.6Q1164.3 532.1 1161 528.8M1167.6 537.6Q1167.6 529.9 1168.6 526.6M1172 537.6Q1170.9 532.1 1175.3 528.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M856.4 437.2Q857.5 431.7 854.2 428.4M860.8 437.2Q860.8 429.5 861.8 426.2M865.2 437.2Q864.1 431.7 868.5 428.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-216.7 47.1q5 -2 15.5 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M846 199.7Q846.7 195.9 844.5 193.7M849 199.7Q849 194.4 850 192.2M852 199.7Q851.2 195.9 854.2 193.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790.3 173.2Q791.1 169.4 788.8 167.2M793.3 173.2Q793.3 167.9 794.3 165.7M796.3 173.2Q795.6 169.4 798.6 167.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M763.4 329.5Q764.2 325.7 761.9 323.5M766.4 329.5Q766.4 324.2 767.4 322M769.4 329.5Q768.7 325.7 771.7 323.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M392.7 7.8Q393.8 2.3 390.5 -1M397.1 7.8Q397.1 0.1 398.1 -3.2M401.5 7.8Q400.4 2.3 404.8 -1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M326.5 73.7Q327.2 69.9 325 67.7M329.5 73.7Q329.5 68.4 330.5 66.2M332.5 73.7Q331.7 69.9 334.7 67.7" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-298.9 395.2Q-297.8 389.7 -301.1 386.4M-294.5 395.2Q-294.5 387.5 -293.5 384.2M-290.1 395.2Q-291.2 389.7 -286.8 386.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1068.8 547.5Q1069.9 542 1066.6 538.7M1073.2 547.5Q1073.2 539.8 1074.2 536.5M1077.6 547.5Q1076.5 542 1080.9 538.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1161.7" cy="194.6" r="1.9" fill="#f6f0d2"/>
<circle cx="1168.7" cy="191.6" r="1.9" fill="#f6f0d2"/>
<circle cx="1163.7" cy="188.6" r="1.9" fill="#f6f0d2"/>
<circle cx="1170.7" cy="194.6" r="1.9" fill="#f6f0d2"/>
<circle cx="286.3" cy="76.1" r="1.9" fill="#f6f0d2"/>
<circle cx="293.3" cy="73.1" r="1.9" fill="#f6f0d2"/>
<circle cx="288.3" cy="70.1" r="1.9" fill="#f6f0d2"/>
<circle cx="295.3" cy="76.1" r="1.9" fill="#f6f0d2"/>
<circle cx="141.1" cy="210.8" r="1.9" fill="#8f70b0"/>
<circle cx="148.1" cy="207.8" r="1.9" fill="#8f70b0"/>
<circle cx="143.1" cy="204.8" r="1.9" fill="#8f70b0"/>
<circle cx="150.1" cy="210.8" r="1.9" fill="#8f70b0"/>
<path d="M768.6 416.3q5 -2 12.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-136.6" cy="132.8" rx="3.1" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M354.2 643.9q5 -2 9.4 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1142.2 558.5q5 -2 9 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M39.6 598.4Q40.7 592.9 37.4 589.6M44 598.4Q44 590.7 45 587.4M48.4 598.4Q47.3 592.9 51.7 589.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M21.4 172.1Q22.5 166.6 19.2 163.3M25.8 172.1Q25.8 164.4 26.8 161.1M30.2 172.1Q29.1 166.6 33.5 163.3" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M454.9 467Q455.7 463.3 453.4 461M457.9 467Q457.9 461.8 458.9 459.5M460.9 467Q460.2 463.3 463.2 461" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M916.1 478Q917.2 472.5 913.9 469.2M920.5 478Q920.5 470.3 921.5 467M924.9 478Q923.8 472.5 928.2 469.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M7.1 76.3Q8.2 70.8 4.9 67.5M11.5 76.3Q11.5 68.6 12.5 65.3M15.9 76.3Q14.8 70.8 19.2 67.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<circle cx="512.6" cy="570.7" r="1.9" fill="#8f70b0"/>
<circle cx="519.6" cy="567.7" r="1.9" fill="#8f70b0"/>
<circle cx="514.6" cy="564.7" r="1.9" fill="#8f70b0"/>
<circle cx="521.6" cy="570.7" r="1.9" fill="#8f70b0"/>
<path d="M1218.9 376Q1220 370.5 1216.7 367.2M1223.3 376Q1223.3 368.3 1224.3 365M1227.7 376Q1226.6 370.5 1231 367.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M526.8 458Q527.5 454.3 525.3 452M529.8 458Q529.8 452.8 530.8 450.5M532.8 458Q532 454.3 535 452" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M793.8 657.2Q794.9 651.7 791.6 648.4M798.2 657.2Q798.2 649.5 799.2 646.2M802.6 657.2Q801.5 651.7 805.9 648.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="759.2" cy="309" rx="2.5" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-200.6 414.8Q-199.5 409.3 -202.8 406M-196.2 414.8Q-196.2 407.1 -195.2 403.8M-191.8 414.8Q-192.9 409.3 -188.5 406" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M314.2 481.3q5 -2 11.5 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1175.1 17.6q5 -2 12.7 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-95.6 142.5Q-94.5 137 -97.8 133.7M-91.2 142.5Q-91.2 134.8 -90.2 131.5M-86.8 142.5Q-87.9 137 -83.5 133.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="497.7" cy="609.7" r="1.9" fill="#8f70b0"/>
<circle cx="504.7" cy="606.7" r="1.9" fill="#8f70b0"/>
<circle cx="499.7" cy="603.7" r="1.9" fill="#8f70b0"/>
<circle cx="506.7" cy="609.7" r="1.9" fill="#8f70b0"/>
<circle cx="1018.1" cy="376.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1025.1" cy="373.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1020.1" cy="370.2" r="1.9" fill="#f6f0d2"/>
<circle cx="1027.1" cy="376.2" r="1.9" fill="#f6f0d2"/>
<path d="M63.1 452.6Q63.9 448.8 61.6 446.6M66.1 452.6Q66.1 447.3 67.1 445.1M69.1 452.6Q68.4 448.8 71.4 446.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1205.1 52Q1206.2 46.5 1202.9 43.2M1209.5 52Q1209.5 44.3 1210.5 41M1213.9 52Q1212.8 46.5 1217.2 43.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="632.2" cy="92.9" r="1.9" fill="#f6f0d2"/>
<circle cx="639.2" cy="89.9" r="1.9" fill="#f6f0d2"/>
<circle cx="634.2" cy="86.9" r="1.9" fill="#f6f0d2"/>
<circle cx="641.2" cy="92.9" r="1.9" fill="#f6f0d2"/>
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
<circle cx="548.3" cy="536.9" r="1.9" fill="#f6f0d2"/>
<circle cx="555.3" cy="533.9" r="1.9" fill="#f6f0d2"/>
<circle cx="550.3" cy="530.9" r="1.9" fill="#f6f0d2"/>
<circle cx="557.3" cy="536.9" r="1.9" fill="#f6f0d2"/>
<path d="M65 554.5Q65.8 550.8 63.5 548.5M68 554.5Q68 549.3 69 547M71 554.5Q70.3 550.8 73.3 548.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1135.7" cy="366.2" r="1.9" fill="#8f70b0"/>
<circle cx="1142.7" cy="363.2" r="1.9" fill="#8f70b0"/>
<circle cx="1137.7" cy="360.2" r="1.9" fill="#8f70b0"/>
<circle cx="1144.7" cy="366.2" r="1.9" fill="#8f70b0"/>
<path d="M1027.3 9.3Q1028.4 3.8 1025.1 0.5M1031.7 9.3Q1031.7 1.6 1032.7 -1.7M1036.1 9.3Q1035 3.8 1039.4 0.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<ellipse cx="140.5" cy="166.6" rx="3.5" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M-184.2 134.5Q-183.1 129 -186.4 125.7M-179.8 134.5Q-179.8 126.8 -178.8 123.5M-175.4 134.5Q-176.5 129 -172.1 125.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M198.8 270.7q5 -2 10.2 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M48.5 385.2q5 -2 15.2 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1039.7" cy="566.2" r="1.9" fill="#d9624c"/>
<circle cx="1046.7" cy="563.2" r="1.9" fill="#d9624c"/>
<circle cx="1041.7" cy="560.2" r="1.9" fill="#d9624c"/>
<circle cx="1048.7" cy="566.2" r="1.9" fill="#d9624c"/>
<path d="M704.2 467.1Q704.9 463.3 702.7 461.1M707.2 467.1Q707.2 461.8 708.2 459.6M710.2 467.1Q709.4 463.3 712.4 461.1" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 531Q931.1 525.5 927.8 522.2M934.4 531Q934.4 523.3 935.4 520M938.8 531Q937.7 525.5 942.1 522.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1059 431.1Q1060.1 425.6 1056.8 422.3M1063.4 431.1Q1063.4 423.4 1064.4 420.1M1067.8 431.1Q1066.7 425.6 1071.1 422.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-201 176Q-199.9 170.5 -203.2 167.2M-196.6 176Q-196.6 168.3 -195.6 165M-192.2 176Q-193.3 170.5 -188.9 167.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M637.3 631.8Q638.4 626.3 635.1 623M641.7 631.8Q641.7 624.1 642.7 620.8M646.1 631.8Q645 626.3 649.4 623" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M16.2 635.8Q17.3 630.3 14 627M20.6 635.8Q20.6 628.1 21.6 624.8M25 635.8Q23.9 630.3 28.3 627" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484.9 591.4Q485.6 587.7 483.4 585.4M487.9 591.4Q487.9 586.2 488.9 583.9M490.9 591.4Q490.1 587.7 493.1 585.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M797.1 11.6Q798.2 6.1 794.9 2.8M801.5 11.6Q801.5 3.9 802.5 0.6M805.9 11.6Q804.8 6.1 809.2 2.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1171.6 371.4q5 -2 11 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-190.2 355.2Q-189.1 349.7 -192.4 346.4M-185.8 355.2Q-185.8 347.5 -184.8 344.2M-181.4 355.2Q-182.5 349.7 -178.1 346.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="974.8" cy="44.2" r="1.9" fill="#f6f0d2"/>
<circle cx="981.8" cy="41.2" r="1.9" fill="#f6f0d2"/>
<circle cx="976.8" cy="38.2" r="1.9" fill="#f6f0d2"/>
<circle cx="983.8" cy="44.2" r="1.9" fill="#f6f0d2"/>
<path d="M62.9 650.5Q64 645 60.7 641.7M67.3 650.5Q67.3 642.8 68.3 639.5M71.7 650.5Q70.6 645 75 641.7" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.4 455.8Q113.2 452 110.9 449.8M115.4 455.8Q115.4 450.5 116.4 448.3M118.4 455.8Q117.7 452 120.7 449.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M704 586.8Q704.7 583.1 702.5 580.8M707 586.8Q707 581.6 708 579.3M710 586.8Q709.2 583.1 712.2 580.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M410.3 159Q411.1 155.2 408.8 153M413.3 159Q413.3 153.7 414.3 151.5M416.3 159Q415.6 155.2 418.6 153" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-182.8 189.7Q-181.7 184.2 -185 180.9M-178.4 189.7Q-178.4 182 -177.4 178.7M-174 189.7Q-175.1 184.2 -170.7 180.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M691.9 550.2q5 -2 14.5 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M980.7 311.2Q981.8 305.7 978.5 302.4M985.1 311.2Q985.1 303.5 986.1 300.2M989.5 311.2Q988.4 305.7 992.8 302.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="382.5" cy="185.5" rx="3.7" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="-302.5" cy="273.3" r="1.9" fill="#8f70b0"/>
<circle cx="-295.5" cy="270.3" r="1.9" fill="#8f70b0"/>
<circle cx="-300.5" cy="267.3" r="1.9" fill="#8f70b0"/>
<circle cx="-293.5" cy="273.3" r="1.9" fill="#8f70b0"/>
<path d="M923.4 500.4Q924.5 494.9 921.2 491.6M927.8 500.4Q927.8 492.7 928.8 489.4M932.2 500.4Q931.1 494.9 935.5 491.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="813.3" cy="557.7" r="1.9" fill="#d9624c"/>
<circle cx="820.3" cy="554.7" r="1.9" fill="#d9624c"/>
<circle cx="815.3" cy="551.7" r="1.9" fill="#d9624c"/>
<circle cx="822.3" cy="557.7" r="1.9" fill="#d9624c"/>
<path d="M814 356.9Q814.8 353.1 812.5 350.9M817 356.9Q817 351.6 818 349.4M820 356.9Q819.3 353.1 822.3 350.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945.9 141.2Q947 135.7 943.7 132.4M950.3 141.2Q950.3 133.5 951.3 130.2M954.7 141.2Q953.6 135.7 958 132.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-312.5 45.7Q-311.4 40.2 -314.7 36.9M-308.1 45.7Q-308.1 38 -307.1 34.7M-303.7 45.7Q-304.8 40.2 -300.4 36.9" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="194.3" cy="659" rx="3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M1115 200.2Q1116.1 194.7 1112.8 191.4M1119.4 200.2Q1119.4 192.5 1120.4 189.2M1123.8 200.2Q1122.7 194.7 1127.1 191.4" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1148 559.6Q1149.1 554.1 1145.8 550.8M1152.4 559.6Q1152.4 551.9 1153.4 548.6M1156.8 559.6Q1155.7 554.1 1160.1 550.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M570.6 591.4q5 -2 12.1 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-22" cy="569.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-15" cy="566.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-20" cy="563.4" r="1.9" fill="#f6f0d2"/>
<circle cx="-13" cy="569.4" r="1.9" fill="#f6f0d2"/>
<path d="M507.1 561Q507.9 557.2 505.6 555M510.1 561Q510.1 555.7 511.1 553.5M513.1 561Q512.4 557.2 515.4 555" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="77.1" cy="247.3" rx="3.3" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<path d="M899.9 110.1Q901 104.6 897.7 101.3M904.3 110.1Q904.3 102.4 905.3 99.1M908.7 110.1Q907.6 104.6 912 101.3" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822.2 213.6q5 -2 13.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1009.3 371.2Q1010.4 365.7 1007.1 362.4M1013.7 371.2Q1013.7 363.5 1014.7 360.2M1018.1 371.2Q1017 365.7 1021.4 362.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M334.9 486.2Q335.6 482.4 333.4 480.2M337.9 486.2Q337.9 480.9 338.9 478.7M340.9 486.2Q340.1 482.4 343.1 480.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M830.9 183.5Q831.6 179.7 829.4 177.5M833.9 183.5Q833.9 178.2 834.9 176M836.9 183.5Q836.1 179.7 839.1 177.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1089.8 112.8Q1090.9 107.3 1087.6 104M1094.2 112.8Q1094.2 105.1 1095.2 101.8M1098.6 112.8Q1097.5 107.3 1101.9 104" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="56.9" cy="223.8" r="1.9" fill="#d9624c"/>
<circle cx="63.9" cy="220.8" r="1.9" fill="#d9624c"/>
<circle cx="58.9" cy="217.8" r="1.9" fill="#d9624c"/>
<circle cx="65.9" cy="223.8" r="1.9" fill="#d9624c"/>
<path d="M-234.8 5.2Q-233.7 -0.3 -237 -3.6M-230.4 5.2Q-230.4 -2.5 -229.4 -5.8M-226 5.2Q-227.1 -0.3 -222.7 -3.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M743.5 470.8Q744.3 467.1 742 464.8M746.5 470.8Q746.5 465.6 747.5 463.3M749.5 470.8Q748.8 467.1 751.8 464.8" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="16.2" cy="641.8" rx="3.4" ry="2.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
<circle cx="1213.5" cy="416.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1220.5" cy="413.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1215.5" cy="410.8" r="1.9" fill="#f6f0d2"/>
<circle cx="1222.5" cy="416.8" r="1.9" fill="#f6f0d2"/>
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
<path d="M397.2 404.7q5 -2 11.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="847.2" cy="208.7" rx="3.1" ry="2.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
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
<path d="M566 526.2q5 -2 11.2 0" fill="none" stroke="#f7df94" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-39.7 458.4Q-38.6 452.9 -41.9 449.6M-35.3 458.4Q-35.3 450.7 -34.3 447.4M-30.9 458.4Q-32 452.9 -27.6 449.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-127 116Q-125.9 110.5 -129.2 107.2M-122.6 116Q-122.6 108.3 -121.6 105M-118.2 116Q-119.3 110.5 -114.9 107.2" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M257.4 513Q258.2 509.2 255.9 507M260.4 513Q260.4 507.7 261.4 505.5M263.4 513Q262.7 509.2 265.7 507" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M974.8 509.1q5 -2 11.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="618.7" cy="427.3" r="1.9" fill="#d9624c"/>
<circle cx="625.7" cy="424.3" r="1.9" fill="#d9624c"/>
<circle cx="620.7" cy="421.3" r="1.9" fill="#d9624c"/>
<circle cx="627.7" cy="427.3" r="1.9" fill="#d9624c"/>
<path d="M-21 654.3Q-19.9 648.8 -23.2 645.5M-16.6 654.3Q-16.6 646.6 -15.6 643.3M-12.2 654.3Q-13.3 648.8 -8.9 645.5" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-96.2 314.3q5 -2 12.6 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M735.4 473.6Q736.1 469.9 733.9 467.6M738.4 473.6Q738.4 468.4 739.4 466.1M741.4 473.6Q740.6 469.9 743.6 467.6" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M662.2 76Q662.9 72.2 660.7 70M665.2 76Q665.2 70.7 666.2 68.5M668.2 76Q667.4 72.2 670.4 70" fill="none" stroke="#a9812f" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-117 9.3q5 -2 14.8 0" fill="none" stroke="#bd9443" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-261.2" cy="53.9" r="1.9" fill="#f6f0d2"/>
<circle cx="-254.2" cy="50.9" r="1.9" fill="#f6f0d2"/>
<circle cx="-259.2" cy="47.9" r="1.9" fill="#f6f0d2"/>
<circle cx="-252.2" cy="53.9" r="1.9" fill="#f6f0d2"/>
<ellipse cx="50.2" cy="246.1" rx="2.5" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" opacity="0.85"/>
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
<path d="M182.4 -39.3L180.1 -36.9L176.8 -36.8L175.6 -40.3L177.8 -43.1L181.5 -42.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M204.5 -24.6L199.7 -22.2L193 -22.8L192.2 -26.2L195.6 -27.9L201.7 -27.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M205.3 5.2L201.3 8.5L195 6.9L193.9 3.9L197.2 2.2L202.5 2.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M194 21L189.8 23.8L185.2 23.1L183.2 19.4L186.6 16.7L193.2 17.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M184.3 35.3L180.3 37.3L175.4 36.9L174.2 34.1L177.4 32.7L182.3 32.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M189.4 66.1L186 68.3L182.5 67.8L181.6 64.6L184.2 61.6L188.3 62.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M199.9 80.5L195 83.7L190.6 82.3L187.7 80L190.9 77.3L197.6 77.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M192.6 110.2L190 113L184.8 112.1L182.6 109.7L186.1 107.4L191.3 108.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M193.6 125.5L190.4 129L185.6 128.3L184.9 124.3L187.6 121.3L191.4 121.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M198.8 156.6L194.3 158.7L187.7 158.5L185.6 154.4L189.9 151L195.2 151.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M201.9 181.9L198.8 184.3L195 183.8L194.9 181.4L197.1 178.7L200.9 179.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M213.6 197L209.2 200.4L202.7 199.3L200.9 194.1L206.2 190.5L210.8 192.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M229.3 193.3L225.6 196.7L221.9 195.7L220.3 192.1L223.1 190.3L228.1 190.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M244.3 193.3L241.7 195.7L236.9 195.8L236.1 192L238.5 189.7L242.9 190.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M259.6 184.8L257.4 185.9L252.1 186.1L248.9 182.7L254.3 180.7L258.6 182.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M275.6 199.1L272.4 201.6L266.8 200.9L264.8 197.3L269.3 194.3L274.6 194.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M319.1 185.8L316.1 189.3L311.6 187.6L310.5 183L314 179.9L318.5 181.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M332.2 201.4L329.9 203.9L326.2 203.7L324.9 199.7L326.8 198L330.8 198.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M356.6 208.4L353.6 211.9L350.5 212.1L349 207.5L351.1 203.8L354.9 204.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M354.9 225.6L352.5 228.9L349 228.2L346.9 223.7L350.5 221.1L353.9 222.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M354.7 241L352.8 243.7L348.6 243.6L346.4 239.8L349.3 235.7L353.2 236.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M355.3 255.2L353 258.5L349 257.4L347.5 254.9L349.7 251.9L354.7 253Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M349.5 270.6L345.4 272.9L341.4 271.8L339.5 269.3L342.1 267.1L346.9 267.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M384.1 311.3L382 312.8L376.3 312.7L374.9 309.4L379 306.8L382.6 307.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M399.2 308.7L396.9 310.3L392.6 309.9L391.6 307.1L393.1 305.3L397.8 305.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M416 316.4L411.9 319.3L405.8 318.8L404 314.8L407.3 311.6L413.7 312.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M430.9 306.4L426.8 308.8L421.4 308.5L419.6 305.3L422.9 302.5L428.9 303.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M444.3 312.5L440.7 316.2L436.6 314.3L436.7 311.1L439.2 307.1L442.5 307.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M459.6 318.3L456.6 321.8L452 320.1L450.1 316.7L454.1 313L458.5 315.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M473 301.5L470.9 304.4L467.7 303.2L466 301.2L468 298.9L472.2 298.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M489.1 310.1L487.3 312.1L481.6 311.5L480.6 308.2L483.9 303.8L488.1 305.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M503.4 302.6L501.1 304.9L497.6 304.2L496.4 301.2L499 298.9L502.1 299.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M518.7 303.7L516.1 306.5L512.1 305.3L510.3 301.9L513.6 299.3L517.3 299.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M550.6 318.9L547.3 322L542.3 321.7L538.5 318.3L542.9 315.3L548.8 316.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M575.3 322.5L572.9 325.9L568.3 324.7L567 321.1L570.1 316.8L573.5 317.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M604.4 351.1L600.5 352.7L593.6 351.6L594 349.5L598 346.3L601.8 347.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M592.6 366L589.5 368L584.4 367.5L583.4 364.9L585.6 362.2L592.6 362.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M601.5 380.8L597.3 383.2L592.7 382.1L591.6 379.3L593.5 377.4L600.5 378.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M588.3 395.7L585.9 399.4L580.7 399.2L578.6 393.1L582.6 389.9L585.9 391Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M593.5 411.1L589.8 413.5L583.3 412.8L582.8 409.5L586.9 406.2L593.2 407.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M591.1 425.9L587.5 429L584.1 427.7L583.4 424.3L586 420.4L589.8 422Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M592.3 440.7L588.8 443.3L584 442.3L583.4 439.9L586.1 436.1L590 436.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M602 456L598.5 457.5L591.7 456.8L591.3 454.9L595.3 451.9L599 452.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M597.6 471L594.5 472.6L589 472L586.1 470L590.9 467.1L596.2 467.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M600.8 486.5L597.6 489.4L592.4 488.7L590.2 484.8L595 481.4L598.8 481.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M600.1 499.5L596.2 502.7L591.5 501.6L589.1 498.7L593.2 496.7L598.5 497.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M625.9 515.5L622 518L617.2 517.7L614.2 514.6L617.6 512.5L622.2 512Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M641.9 513.9L636.1 517.6L630 517L629 512.3L633 508.7L640.1 510.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M670.3 518.1L666.6 521.8L661.7 520.8L660 516.7L663 514.3L669.5 514.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M716.4 506.6L712.7 509.3L706.5 509.1L705.5 505L707.4 502.7L715.1 503.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M730.6 504L728.7 505.2L722.3 505.1L721.6 501.8L725.6 499.8L729.5 500.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M750.8 525.6L747.6 527.7L743.3 526.9L742.7 524.5L744.8 521.8L749.6 522.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M765.4 540.7L761.6 543.2L755.4 542.2L754.1 539L757.4 536.8L763.5 537.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M755.6 601.1L750.5 602.7L745.9 601.8L744.4 599.3L748.5 597L753.6 597.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M759.7 615.3L757.8 618L752.5 617.9L751.4 613.9L754.8 611.7L758.2 612.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M746.9 630.5L743.2 634.7L737.1 634.6L733.6 628.8L737.6 626L743.9 625.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M750.2 645.4L746.6 649.4L741.8 647.9L740.4 644.2L744.6 639.8L749.2 641.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M746.7 675.2L742.8 677.9L738.4 677L736.3 674L741 672.3L745.4 673.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-285.3 508.4L-288.9 510.9L-292.5 510.3L-294.1 507.1L-290.8 504.5L-287.2 505.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-254.7 509L-258.8 511.8L-263.8 510.7L-266.7 507.9L-262.3 506.1L-256.3 505.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-240.2 520.7L-243.6 523.6L-248.1 523.9L-251 519.1L-246.9 516.4L-241.3 516.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-210.9 520.8L-213.7 524.3L-218.3 523L-218.2 519.5L-216 516L-213 517.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-196.4 506.2L-198.4 510.2L-202.7 509L-204.1 505.4L-201.5 503L-197.1 503.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-182.1 510.9L-183.9 512.7L-187 513.1L-188.7 509.7L-185.5 507L-182.6 507Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M-166.1 505.1L-167.8 508.4L-173.2 507.6L-173.8 505L-171.9 502.1L-167.2 502.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-119.3 511.7L-122.4 512.8L-129.6 512.5L-130.5 509.6L-127.3 508.1L-120.2 508.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-90.1 512.8L-94.1 517.7L-98.6 515.8L-101 511.9L-95.7 507.3L-91.7 509.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-74.5 521.2L-77.8 525.1L-83.5 523.4L-85.2 520.5L-81.7 517L-77.7 516.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-29.3 510.3L-33.1 513.9L-39.4 512.8L-41.4 509.5L-36.4 506.6L-30.7 507.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M-13.2 507.4L-17.7 511L-24.1 510.4L-25.6 506.3L-22.5 503.6L-15.1 504.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M0.6 510.5L-3.4 512.7L-8.8 513L-10.5 508.5L-6.3 504.3L-2.3 505.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M15.9 508L12.4 509.8L6.4 509.4L3.3 506.5L8.7 503.8L14.1 504.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M43.6 507.1L41.2 509.7L36.9 508.2L36.1 505.6L38.6 503L43.2 503.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M60.7 518.6L57 521.2L50.5 520.9L48.2 517.6L53.9 513.3L58.7 514.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M90.5 518.8L87.6 520.3L81.4 520.7L79.6 516.4L84 514L89 514.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M103.7 511L100.7 514.7L97.7 513.2L96.4 510.4L99.2 507.1L102.2 507.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M119.3 507.6L116.7 509.7L112.6 509.5L111.2 506.9L113.4 504.8L117.7 505.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M134.9 514.8L130.7 517.7L127.1 517.6L125.5 513.5L128.6 509.3L134.2 510.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M165.4 506.8L162.3 509.7L155.7 508.9L154.3 504.7L158.1 500.7L163.5 501.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M180.2 507.8L176.2 511.2L171.8 510L171.5 505.6L173.7 503.8L178.9 504.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M196.9 504.6L194.6 507.1L191 507.5L189.2 503.7L191.7 502.1L195.1 501.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M200 486.2L195.4 488.8L190.5 489.1L189.2 485.9L193 482.5L198.2 483.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M202.3 470.4L197.6 473.8L193.6 472.8L190.6 469.9L195.6 466.3L199.8 467Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M195 437.7L191.7 440.7L187.1 440L185.1 436.8L187.7 435.3L192.9 434.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M208.7 429.2L205.3 432.9L198.9 431.3L197.8 428.1L201 426.3L206.9 426.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M224 439.3L221.6 441.9L217.2 441.1L216.1 438.1L218.6 435L222.5 435.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M238.5 430.5L235.4 433.1L232.5 432.1L231.1 428.4L233.5 427.1L237.4 427.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M256.1 435L250.8 437.8L246 436.6L244.5 434.2L247.2 431.9L253.2 432.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M269.4 427L266.1 430.5L261.2 430.2L259.6 425.6L263.9 422.9L268.3 424Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M299.7 425.9L297.1 428.8L292.4 428.2L290.3 423.9L294.3 420.3L297.7 421.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M314 434.1L310.7 436.8L306.5 436.6L305.4 432.9L307.9 430.7L312.4 430.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M354.9 417.3L350.9 419.2L345.6 418.2L344.1 415.2L348.6 413.1L353.1 414.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M351.2 400.1L347.3 402.6L343.6 402.7L342.3 399.4L344.5 397.6L348.8 397.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M363.3 386.3L359.8 389.7L355.3 388.4L353.3 384.2L356.6 380.9L361.1 381.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M358.6 356.1L357 358.9L351.4 358.3L351 353.2L353 351.1L357.9 351.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M353.1 323.7L349.5 326.4L345.7 326.3L344.5 322.2L346.2 319.6L352.1 320.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M410.9 304.7L407.2 306.5L400.7 305.7L399.2 304L403.2 301.1L408.7 301.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M514 315.1L510.9 319.7L507.8 318.5L506.1 313.9L508.5 310.8L512.6 312.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M560.3 301.9L555.8 304.9L551.8 303.5L551.3 300.9L553.3 298.7L557.3 299.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M596.3 291.5L592.8 295.4L588.4 294.1L586.4 291.4L588.4 287.9L593.9 288.8Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M589.2 275.5L585.9 277.3L582.9 277.5L580.4 274.9L584.1 272.2L588.6 273.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M588.9 260.8L585.8 263L580.8 263.3L577.3 259.1L581.1 256.9L588 257.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M588.6 245.7L585.8 247.5L580.5 246.9L579.1 244.7L581.2 242.2L586.8 242.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M592.8 231.3L590.2 232.7L586.5 232.6L585 228.9L586.3 226.8L591.2 228.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M587.6 216L583 218.2L577.7 217.1L574.6 215L578.4 212.7L586.7 213.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M601.2 186.5L598.6 188.3L593.4 187.9L591.8 184.1L595.3 181.6L598.9 182.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M610.6 165.8L607.2 168L601.6 167L600.2 165L603.1 162.6L608.6 162.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M614.9 153.3L611.9 155.2L604.4 154.1L603 151.6L608.3 149.5L613.4 150.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M632 151.9L626.8 155.7L622.3 155.3L619.7 150L623.2 146.6L628 148Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M674.3 151.7L670.9 154.8L667.2 154.5L665.7 150L668.6 146.8L672.1 147.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M689.8 150.8L687 152.6L681.5 152.6L679.9 148.6L684.3 146.1L687.8 146.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M719.3 160.1L716.3 162.3L712.1 160.9L711.2 158.3L713.6 156.4L717.8 156.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M734.4 158.5L730.9 161L725.6 160.2L722.6 157.1L726.2 154.5L732.4 155Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M750.1 171L747.9 173.6L743.7 172.2L742.1 168.8L745.6 165.9L749.7 167.3Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M757.4 185.9L754.3 187.9L750.5 187L750 184.7L753.1 182.4L757.5 183.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M764.2 200.1L760.9 203.1L755.9 201.7L755.8 198.8L758.4 197L761.9 198.1Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M750.6 215.4L748.6 218.5L744 217.7L743 214.2L745.7 211.6L749.8 212.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M758 230.1L754.9 234.3L749.4 233.3L747.2 229.9L751.2 226.4L756.8 226.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M762.4 257.8L760.3 260.5L755.9 258.7L754.3 255.5L757.2 253L761.7 253.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M766.9 276.4L764.1 279.2L757.7 279.2L755.8 275L760.4 270.4L764.4 272Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M785 281.5L781.2 284L776.5 283.4L772.8 280.3L778.6 277.4L783.1 278.2Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M799 273.9L796.1 276.4L792.7 276.6L789.9 273.2L793.2 271.3L798.7 272Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M813.5 269.1L810.8 271.5L806.2 270L805.1 267.2L809.2 265.3L813.4 266Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M830.2 277L827.3 279.8L822.3 280.1L820.1 275.9L823 272.6L827.4 273.1Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M844.7 260.7L841.7 263L837.4 262.4L835.1 259.2L838.7 256.1L844.1 256.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M858.8 268.9L857.1 272.4L852.1 271.5L850.9 268.4L853.6 264.3L857.2 264.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M874.8 281.2L871.4 283.5L866 282.7L865.3 279.9L869.1 277L872.4 277.4Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M903 276.8L901.5 278.4L897.2 278.5L896.3 275.8L898.7 273.9L902.8 274.5Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M919.6 262L916.7 264.7L911.8 264.1L911.4 260.4L913.4 258.3L918.3 259.4Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M949.6 282L947 284.5L942.8 284.7L939.9 280.1L943.5 276.2L948.5 277.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M963.6 275.3L960.9 279.3L957.7 278L956.5 274.3L959.1 270.5L962.3 270.8Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M979.8 262.5L977 265.9L972.1 264.8L969.8 261L973.4 257.4L978.2 258.6Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M994.2 270.5L991.2 273.5L987.9 272.8L986.1 268.2L989.2 266.1L992.5 266.6Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1009.3 273.2L1005.5 275.2L1002.1 274.4L1000.2 271.7L1004.2 269.3L1008.9 270.7Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1024.9 277.2L1022.4 279.5L1016 278.7L1014.7 276L1018.8 272.5L1023.6 273.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M1054.2 262.3L1051.6 265.5L1047.8 264.6L1046 260.9L1048.2 257.3L1054.1 258.9Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.85"/>
<path d="M1085.5 261.4L1080.7 263.2L1077.4 262.6L1074 259.5L1079 257.3L1083.5 257.5Z" fill="#dfc396" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1099.4 259.2L1096.8 263.3L1092.3 263L1090.7 258.1L1094 255.8L1097.9 256.2Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1130.8 273.3L1126.1 276.2L1121.6 275.5L1119 271.7L1123.1 269L1128.4 270.3Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1158.6 270.2L1156.2 273.6L1152.8 272.1L1151.5 268L1153.8 265L1157.7 264.9Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1172.9 262.7L1171.1 265L1167.5 263.9L1166.1 260.5L1169.4 256.7L1172.7 258.7Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M1204.2 277L1201.8 279.1L1196.9 278.9L1195.6 276.5L1198 273.9L1203.1 275Z" fill="#c9a87d" stroke="#4f3222" stroke-width="1.3" stroke-linejoin="round" opacity="0.6"/>
<path d="M208.6 -52Q209.2 -55 207.4 -56.8M211 -52Q211 -56.2 212 -58M213.4 -52Q212.8 -55 215.2 -56.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208.6 -32Q209.2 -35 207.4 -36.8M211 -32Q211 -36.2 212 -38M213.4 -32Q212.8 -35 215.2 -36.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="169" cy="-15" rx="2.8" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M208.6 8Q209.2 5 207.4 3.2M211 8Q211 3.8 212 2M213.4 8Q212.8 5 215.2 3.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208.6 28Q209.2 25 207.4 23.2M211 28Q211 23.8 212 22M213.4 28Q212.8 25 215.2 23.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208.6 88Q209.2 85 207.4 83.2M211 88Q211 83.8 212 82M213.4 88Q212.8 85 215.2 83.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211" cy="125" rx="2.4" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M166.6 148Q167.2 145 165.4 143.2M169 148Q169 143.8 170 142M171.4 148Q170.8 145 173.2 143.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211.2" cy="163.4" rx="2.6" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="182.7" cy="197.3" rx="2.4" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="212" cy="210.6" rx="2.4" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M252.6 214Q253.2 211 251.4 209.2M255 214Q255 209.8 256 208M257.4 214Q256.8 211 259.2 209.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292.6 214Q293.2 211 291.4 209.2M295 214Q295 209.8 296 208M297.4 214Q296.8 211 299.2 209.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M324.6 215Q325.2 212 323.4 210.2M327 215Q327 210.8 328 209M329.4 215Q328.8 212 331.2 210.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="328" cy="213" rx="3.1" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="371" cy="265" rx="2.7" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M327 291Q327.6 288 325.8 286.2M329.4 291Q329.4 286.8 330.4 285M331.8 291Q331.2 288 333.6 286.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M374.2 291.8Q374.8 288.8 373 287M376.6 291.8Q376.6 287.6 377.6 285.8M379 291.8Q378.4 288.8 380.8 287" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M392.6 334Q393.2 331 391.4 329.2M395 334Q395 329.8 396 328M397.4 334Q396.8 331 399.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M412.6 334Q413.2 331 411.4 329.2M415 334Q415 329.8 416 328M417.4 334Q416.8 331 419.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M452.6 292Q453.2 289 451.4 287.2M455 292Q455 287.8 456 286M457.4 292Q456.8 289 459.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M492.6 292Q493.2 289 491.4 287.2M495 292Q495 287.8 496 286M497.4 292Q496.8 289 499.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M552.6 334Q553.2 331 551.4 329.2M555 334Q555 329.8 556 328M557.4 334Q556.8 331 559.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="568" cy="333" rx="3" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M608.6 348Q609.2 345 607.4 343.2M611 348Q611 343.8 612 342M613.4 348Q612.8 345 615.2 343.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M566.6 368Q567.2 365 565.4 363.2M569 368Q569 363.8 570 362M571.4 368Q570.8 365 573.2 363.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M566.6 408Q567.2 405 565.4 403.2M569 408Q569 403.8 570 402M571.4 408Q570.8 405 573.2 403.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M566.6 448Q567.2 445 565.4 443.2M569 448Q569 443.8 570 442M571.4 448Q570.8 445 573.2 443.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="611" cy="465" rx="2.4" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M608.8 486.4Q609.4 483.4 607.6 481.6M611.2 486.4Q611.2 482.2 612.2 480.4M613.6 486.4Q613 483.4 615.4 481.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M614.2 491.8Q614.8 488.8 613 487M616.6 491.8Q616.6 487.6 617.6 485.8M619 491.8Q618.4 488.8 620.8 487" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="635" cy="531" rx="3.4" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M652.6 492Q653.2 489 651.4 487.2M655 492Q655 487.8 656 486M657.4 492Q656.8 489 659.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M672.6 492Q673.2 489 671.4 487.2M675 492Q675 487.8 676 486M677.4 492Q676.8 489 679.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="715" cy="531" rx="3.3" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="727" cy="532" rx="3.2" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="728" cy="533" rx="3.1" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M726.6 548Q727.2 545 725.4 543.2M729 548Q729 543.8 730 542M731.4 548Q730.8 545 733.2 543.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.6 568Q727.2 565 725.4 563.2M729 568Q729 563.8 730 562M731.4 568Q730.8 565 733.2 563.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M768.6 588Q769.2 585 767.4 583.2M771 588Q771 583.8 772 582M773.4 588Q772.8 585 775.2 583.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="771" cy="605" rx="3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="729" cy="625" rx="2" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="729" cy="645" rx="2.5" ry="1.4" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M726.6 688Q727.2 685 725.4 683.2M729 688Q729 683.8 730 682M731.4 688Q730.8 685 733.2 683.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.6 708Q727.2 705 725.4 703.2M729 708Q729 703.8 730 702M731.4 708Q730.8 705 733.2 703.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-315" cy="531" rx="2.5" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-275" cy="489" rx="2.3" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-255" cy="489" rx="2" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-235" cy="531" rx="2.6" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="-215" cy="531" rx="2.4" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-197.4 492Q-196.8 489 -198.6 487.2M-195 492Q-195 487.8 -194 486M-192.6 492Q-193.2 489 -190.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-155" cy="489" rx="2.9" ry="2.2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-137.4 492Q-136.8 489 -138.6 487.2M-135 492Q-135 487.8 -134 486M-132.6 492Q-133.2 489 -130.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-117.4 534Q-116.8 531 -118.6 529.2M-115 534Q-115 529.8 -114 528M-112.6 534Q-113.2 531 -110.8 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-97.4 492Q-96.8 489 -98.6 487.2M-95 492Q-95 487.8 -94 486M-92.6 492Q-93.2 489 -90.8 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-75" cy="489" rx="2.6" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M-57.4 534Q-56.8 531 -58.6 529.2M-55 534Q-55 529.8 -54 528M-52.6 534Q-53.2 531 -50.8 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-35" cy="531" rx="2.9" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M2.6 534Q3.2 531 1.4 529.2M5 534Q5 529.8 6 528M7.4 534Q6.8 531 9.2 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42.6 534Q43.2 531 41.4 529.2M45 534Q45 529.8 46 528M47.4 534Q46.8 531 49.2 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M62.6 534Q63.2 531 61.4 529.2M65 534Q65 529.8 66 528M67.4 534Q66.8 531 69.2 529.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M122.6 492Q123.2 489 121.4 487.2M125 492Q125 487.8 126 486M127.4 492Q126.8 489 129.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M142.6 492Q143.2 489 141.4 487.2M145 492Q145 487.8 146 486M147.4 492Q146.8 489 149.2 487.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="168" cy="530.6" rx="2.1" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M165.3 490.7Q165.9 487.7 164.1 485.9M167.7 490.7Q167.7 486.5 168.7 484.7M170.1 490.7Q169.5 487.7 171.9 485.9" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208.2 491Q208.8 488 207 486.2M210.6 491Q210.6 486.8 211.6 485M213 491Q212.4 488 214.8 486.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211" cy="465" rx="2.2" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M171 439.4Q171.6 436.4 169.8 434.6M173.4 439.4Q173.4 435.2 174.4 433.4M175.8 439.4Q175.2 436.4 177.6 434.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="196.4" cy="413.4" rx="2.1" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="285" cy="451" rx="2.5" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="305" cy="409" rx="3.3" ry="2.1" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="323.4" cy="408.8" rx="2.7" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="370.6" cy="408" rx="2.9" ry="1.6" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="329" cy="365" rx="3.3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M368.6 348Q369.2 345 367.4 343.2M371 348Q371 343.8 372 342M373.4 348Q372.8 345 375.2 343.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="405" cy="289" rx="2.5" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M422.6 292Q423.2 289 421.4 287.2M425 292Q425 287.8 426 286M427.4 292Q426.8 289 429.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M462.6 292Q463.2 289 461.4 287.2M465 292Q465 287.8 466 286M467.4 292Q466.8 289 469.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502.6 334Q503.2 331 501.4 329.2M505 334Q505 329.8 506 328M507.4 334Q506.8 331 509.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M522.6 292Q523.2 289 521.4 287.2M525 292Q525 287.8 526 286M527.4 292Q526.8 289 529.2 287.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M542.6 334Q543.2 331 541.4 329.2M545 334Q545 329.8 546 328M547.4 334Q546.8 331 549.2 329.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M608.6 248Q609.2 245 607.4 243.2M611 248Q611 243.8 612 242M613.4 248Q612.8 245 615.2 243.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M608.6 228Q609.2 225 607.4 223.2M611 228Q611 223.8 612 222M613.4 228Q612.8 225 615.2 223.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M608.6 188Q609.2 185 607.4 183.2M611 188Q611 183.8 612 182M613.4 188Q612.8 185 615.2 183.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="573.4" cy="156.4" rx="2.8" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="685" cy="129" rx="2.5" ry="1.5" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M702.6 174Q703.2 171 701.4 169.2M705 174Q705 169.8 706 168M707.4 174Q706.8 171 709.2 169.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M725.6 132.4Q726.2 129.4 724.4 127.6M728 132.4Q728 128.2 729 126.4M730.4 132.4Q729.8 129.4 732.2 127.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M725.3 175.3Q725.9 172.3 724.1 170.5M727.7 175.3Q727.7 171.1 728.7 169.3M730.1 175.3Q729.5 172.3 731.9 170.5" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="770.6" cy="172" rx="2.1" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="729" cy="195" rx="2.5" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M754 289.6Q754.6 286.6 752.8 284.8M756.4 289.6Q756.4 285.4 757.4 283.6M758.8 289.6Q758.2 286.6 760.6 284.8" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M782.6 294Q783.2 291 781.4 289.2M785 294Q785 289.8 786 288M787.4 294Q786.8 291 789.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="825" cy="249" rx="2.2" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M862.6 294Q863.2 291 861.4 289.2M865 294Q865 289.8 866 288M867.4 294Q866.8 291 869.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M882.6 294Q883.2 291 881.4 289.2M885 294Q885 289.8 886 288M887.4 294Q886.8 291 889.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="905" cy="249" rx="3.3" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M922.6 294Q923.2 291 921.4 289.2M925 294Q925 289.8 926 288M927.4 294Q926.8 291 929.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="965" cy="291" rx="2.2" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="985" cy="249" rx="3.1" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1005" cy="291" rx="2.7" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1022.6 252Q1023.2 249 1021.4 247.2M1025 252Q1025 247.8 1026 246M1027.4 252Q1026.8 249 1029.2 247.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1045" cy="291" rx="2.5" ry="1.7" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1065" cy="291" rx="3.2" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1085" cy="291" rx="2.4" ry="2" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1105" cy="291" rx="2.7" ry="1.8" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1125" cy="249" rx="2.5" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<ellipse cx="1145" cy="291" rx="2.4" ry="1.9" fill="#c4a984" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<path d="M1162.6 294Q1163.2 291 1161.4 289.2M1165 294Q1165 289.8 1166 288M1167.4 294Q1166.8 291 1169.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1182.6 294Q1183.2 291 1181.4 289.2M1185 294Q1185 289.8 1186 288M1187.4 294Q1186.8 291 1189.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1202.6 294Q1203.2 291 1201.4 289.2M1205 294Q1205 289.8 1206 288M1207.4 294Q1206.8 291 1209.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1222.6 294Q1223.2 291 1221.4 289.2M1225 294Q1225 289.8 1226 288M1227.4 294Q1226.8 291 1229.2 289.2" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M250 300C250.3 304.8 250.6 311.3 249.1 315.2C247.6 319.1 243.7 322.3 240.8 323.5C237.8 324.7 234.2 323.9 231.5 322.2C228.7 320.6 225.9 317.3 224.3 313.6C222.7 309.9 221.9 304.6 221.8 300C221.8 295.4 222.4 289.9 224 286.1C225.6 282.3 228.6 279.1 231.4 277.4C234.2 275.7 238.2 274.4 240.9 275.9C243.6 277.4 246.2 282.3 247.7 286.4C249.3 290.4 249.8 295.2 250 300Z" fill="#bd9443" opacity="0.34"/>
<ellipse cx="225" cy="271" rx="5" ry="5" fill="#bd9443" opacity="0.34"/>
<ellipse cx="235" cy="267" rx="4.4" ry="4.4" fill="#bd9443" opacity="0.34"/>
<ellipse cx="244" cy="269" rx="3.8" ry="3.8" fill="#bd9443" opacity="0.34"/>
<ellipse cx="251" cy="274" rx="3.2" ry="3.2" fill="#bd9443" opacity="0.34"/>
<path d="M786 410C786 414.6 784 420.5 782 424C780.1 427.5 777.1 429.9 774.3 431.3C771.6 432.7 768 433.8 765.4 432.4C762.9 431.1 760.7 426.8 758.8 423C756.9 419.3 754.2 414.5 754 410C753.9 405.5 756.1 400 757.9 396C759.8 391.9 762.3 387.4 765.1 385.8C767.9 384.2 772 384.7 774.8 386.4C777.5 388.2 779.8 392.6 781.6 396.5C783.5 400.4 785.9 405.4 786 410Z" fill="#bd9443" opacity="0.34"/>
<ellipse cx="759" cy="381" rx="5" ry="5" fill="#bd9443" opacity="0.34"/>
<ellipse cx="769" cy="377" rx="4.4" ry="4.4" fill="#bd9443" opacity="0.34"/>
<ellipse cx="778" cy="379" rx="3.8" ry="3.8" fill="#bd9443" opacity="0.34"/>
<ellipse cx="785" cy="384" rx="3.2" ry="3.2" fill="#bd9443" opacity="0.34"/>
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
<path d="M-90 236L42 168L20 196L-120 262Z" fill="#6b4470" opacity="0.26"/>
<path d="M-108 214Q-96 168 -50 136Q-10 108 38 112L46 158Q14 158 -18 178Q-48 200 -44 232Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>
<path d="M-100 210Q-88 170 -46 142Q-10 118 34 118Q-10 126 -40 148Q-76 176 -88 214Z" fill="#fbf0d6"/>
<path d="M44 154Q14 154 -16 174Q-46 196 -44 228L-56 226Q-56 190 -22 166Q10 146 42 144Z" fill="#c4a984"/>
<path d="M-30 122L-6 112L14 162L-8 172Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-26 122L-12 116L4 154L-4 158Z" fill="#ffe08a"/>
<path d="M-16 129.5V138.5M-16 133.1L-12.4 130.4" fill="none" stroke="#7a4a22" stroke-width="1.4400000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-9.7 146.4L-7 153.6L-4.3 146.4M-9.7 150H-4.3" fill="none" stroke="#7a4a22" stroke-width="1.4400000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-66 164l10 14l-4 14" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100.8 240Q-99.6 234 -103.2 230.4M-96 240Q-96 231.6 -95 228M-91.2 240Q-92.4 234 -87.6 230.4" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="10.7" cy="185" rx="12.1" ry="3.3" fill="#6b4470" opacity="0.24"/>
<path d="M4.1 184Q3 174.1 11.8 171.9Q23.9 173 25 184Q14 187.3 4.1 184Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M7.3999999999999995 180.7Q7.3999999999999995 174.1 16.2 174.1Q11.8 177.4 7.3999999999999995 180.7Z" fill="#fbf0d6"/>
<path d="M-290 422L30 398L-30 444L-340 452Z" fill="#6b4470" opacity="0.26"/>
<path d="M-312 312Q-318 296 -296 290L-226 284Q-194 282 -168 254Q-134 208 -74 200Q-18 196 6 232Q22 256 24 292Q48 318 40 356Q34 388 6 398Q-22 420 -62 408Q-110 400 -152 396Q-196 394 -236 408L-304 410Q-326 380 -312 312Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round"/>
<path d="M-298 296L-228 290Q-190 288 -162 258Q-128 214 -76 207Q-40 205 -14 220Q-70 222 -110 248Q-150 284 -198 302Q-250 314 -306 318Z" fill="#fbf0d6"/>
<path d="M36 352Q32 384 4 394Q-22 416 -62 404Q-150 388 -236 402L-300 405Q-308 396 -310 384Q-230 388 -150 372Q-60 362 36 352Z" fill="#c4a984"/>
<path d="M-44 252Q-110 262 -222 312Q-106 277 -40 257Z" fill="#c4a984" opacity="0.9"/>
<path d="M-44 252Q-110 262 -222 312" fill="none" stroke="#7a6350" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-48 248Q-112 255 -218 305" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-46 262Q-108 298 -226 334Q-104 313 -42 267Z" fill="#c4a984" opacity="0.9"/>
<path d="M-46 262Q-108 298 -226 334" fill="none" stroke="#7a6350" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-50 258Q-110 291 -222 327" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-42 272Q-96 334 -224 358Q-92 349 -38 277Z" fill="#c4a984" opacity="0.9"/>
<path d="M-42 272Q-96 334 -224 358" fill="none" stroke="#7a6350" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-46 268Q-98 327 -220 351" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-34 276Q-74 356 -200 386Q-70 371 -30 281Z" fill="#c4a984" opacity="0.9"/>
<path d="M-34 276Q-74 356 -200 386" fill="none" stroke="#7a6350" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-38 272Q-76 349 -196 379" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-24 272Q-30 342 -90 384Q-26 357 -20 277Z" fill="#c4a984" opacity="0.9"/>
<path d="M-24 272Q-30 342 -90 384" fill="none" stroke="#7a6350" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-28 268Q-32 335 -86 377" fill="none" stroke="#fbf0d6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M12 306Q30 292 44 300Q58 330 48 366Q38 386 16 388Q-6 366 -4 340Q-2 318 12 306Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M40 300Q58 306 52 330Q62 348 48 368Q36 378 34 366Q42 350 32 334Q40 320 30 308Z" fill="#9c846f" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M4 262Q-18 290 -14 340Q-10 378 12 396" fill="none" stroke="#2b1a10" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 262Q-18 290 -14 340Q-10 378 12 396" fill="none" stroke="#f2c14e" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-252 284L-222 283Q-208 340 -224 408L-256 410Q-240 344 -252 284Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M-249 288L-240 287Q-228 344 -244 404L-251 405Q-236 344 -249 288Z" fill="#e6ab50"/>
<circle cx="-231" cy="346" r="17" fill="#f2c14e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<circle cx="-231" cy="346" r="10" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-228.75 337.75L-236.25 347.5L-231.75 347.5L-234 355L-225 343.75L-230.25 343.75Z" fill="#7a4a22"/>
<path d="M-256 290L-300 288Q-318 300 -300 310L-254 311Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="-298" cy="299" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-256 313L-300 311Q-318 323 -300 333L-254 334Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="-298" cy="322" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-256 336L-300 334Q-318 346 -300 356L-254 357Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="-298" cy="345" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-256 359L-300 357Q-318 369 -300 379L-254 380Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="-298" cy="368" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-256 382L-300 380Q-318 392 -300 402L-254 403Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="-298" cy="391" r="3.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="-36" cy="254" r="22" fill="#f2c14e" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<circle cx="-36" cy="254" r="13" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-33.15 243.55L-42.65 255.9L-36.95 255.9L-39.8 265.4L-28.4 251.15L-35.05 251.15Z" fill="#7a4a22"/>
<path d="M-150 222l14 22l-8 18l16 18" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-90 400l-14 -16l4 -14" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-186 380V392M-186 384.8L-181.2 381.2" fill="none" stroke="#7a6350" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-171.6 379.2L-168 388.8L-164.4 379.2M-171.6 384H-164.4" fill="none" stroke="#7a6350" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-153.6 377.2H-146.4V386.8H-153.6M-153.6 382H-150" fill="none" stroke="#7a6350" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-183.1 286C-183.5 287.6 -189.2 289.7 -193.7 290.6C-198.3 291.5 -205 291.2 -210.5 291.4C-215.9 291.6 -221 292.2 -226.5 291.8C-232 291.4 -242.2 290.2 -243.6 288.9C-245 287.6 -237.7 285.4 -234.9 284C-232.1 282.5 -231.2 280.7 -227 280C-222.8 279.2 -215.8 279.4 -209.8 279.6C-203.8 279.7 -195.4 279.7 -191 280.8C-186.5 281.9 -182.6 284.4 -183.1 286Z" fill="#77833a" opacity="0.92"/>
<path d="M-195.1 284C-195.4 285.1 -198 286.4 -200.9 286.9C-203.8 287.3 -209.2 287 -212.5 286.8C-215.9 286.5 -218.7 286.1 -220.9 285.3C-223.2 284.5 -227.4 282.8 -226 282.1C-224.6 281.4 -217.1 281.4 -212.6 281.1C-208.1 280.9 -201.9 280.1 -199 280.5C-196.1 281 -194.8 282.9 -195.1 284Z" fill="#c2bc5e"/>
<path d="M-95.9 208C-95.8 209.9 -93.8 212.4 -97.1 213.6C-100.4 214.8 -110 215.1 -115.7 215.1C-121.4 215.1 -125.9 214.3 -131.1 213.6C-136.3 212.9 -145.5 212.1 -146.8 210.8C-148 209.6 -141 207.6 -138.7 206C-136.4 204.4 -136.8 202.2 -133 201.4C-129.2 200.6 -121.8 200.9 -115.8 201.1C-109.9 201.3 -100.9 201.4 -97.5 202.5C-94.2 203.7 -96 206.1 -95.9 208Z" fill="#77833a" opacity="0.92"/>
<path d="M-99.5 206C-99.2 206.8 -104.8 208.3 -107.9 208.8C-111 209.2 -114.6 208.9 -118.3 208.8C-122.1 208.6 -129.2 208.5 -130.3 207.9C-131.5 207.2 -127.2 205.8 -125.4 204.8C-123.6 203.8 -122.1 202 -119.5 201.8C-116.9 201.6 -112.9 203.1 -109.6 203.8C-106.2 204.5 -99.8 205.2 -99.5 206Z" fill="#c2bc5e"/>
<path d="M-70.1 402C-68.9 403.6 -66.6 406.4 -70.3 407.4C-73.9 408.3 -85.8 407.7 -92 407.7C-98.2 407.6 -102.5 407.6 -107.6 407C-112.6 406.5 -119.5 405.6 -122.2 404.4C-124.9 403.1 -125.7 401 -123.9 399.5C-122.1 397.9 -117 395.9 -111.6 395.3C-106.2 394.6 -97.2 395.2 -91.5 395.6C-85.8 396.1 -80.7 397 -77.1 398C-73.6 399.1 -71.2 400.4 -70.1 402Z" fill="#77833a" opacity="0.92"/>
<path d="M-76.8 400C-77.3 400.9 -81.4 401.7 -84.4 402.2C-87.5 402.7 -92 403.3 -95.1 403.1C-98.1 403 -101.3 402 -102.7 401.2C-104.2 400.5 -105.3 399.3 -103.9 398.7C-102.6 398 -98.5 397.6 -94.7 397.3C-90.9 396.9 -84.1 396.4 -81.1 396.8C-78.1 397.3 -76.2 399.1 -76.8 400Z" fill="#c2bc5e"/>
<ellipse cx="-301.4" cy="429" rx="19.8" ry="5.4" fill="#6b4470" opacity="0.24"/>
<path d="M-312.2 428Q-314 411.8 -299.6 408.2Q-279.8 410 -278 428Q-296 433.4 -312.2 428Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-306.8 422.6Q-306.8 411.8 -292.4 411.8Q-299.6 417.2 -306.8 422.6Z" fill="#fbf0d6"/>
<ellipse cx="-43.9" cy="429" rx="14.3" ry="3.9" fill="#6b4470" opacity="0.24"/>
<path d="M-51.7 428Q-53 416.3 -42.6 413.7Q-28.299999999999997 415 -27 428Q-40 431.9 -51.7 428Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-47.8 424.1Q-47.8 416.3 -37.4 416.3Q-42.6 420.2 -47.8 424.1Z" fill="#fbf0d6"/>
<ellipse cx="-14.1" cy="425" rx="7.7" ry="2.1" fill="#6b4470" opacity="0.24"/>
<path d="M-18.3 424Q-19 417.7 -13.4 416.3Q-5.7 417 -5 424Q-12 426.1 -18.3 424Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-16.2 421.9Q-16.2 417.7 -10.6 417.7Q-13.4 419.8 -16.2 421.9Z" fill="#fbf0d6"/>
<path d="M-325.2 420Q-323.9 413.5 -327.8 409.6M-320 420Q-320 410.9 -319 407M-314.8 420Q-316.1 413.5 -310.9 409.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-251.2 430Q-249.9 423.5 -253.8 419.6M-246 430Q-246 420.9 -245 417M-240.8 430Q-242.1 423.5 -236.9 419.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-165.2 418Q-163.9 411.5 -167.8 407.6M-160 418Q-160 408.9 -159 405M-154.8 418Q-156.1 411.5 -150.9 407.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-63.2 424Q-61.9 417.5 -65.8 413.6M-58 424Q-58 414.9 -57 411M-52.8 424Q-54.1 417.5 -48.9 413.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M2.8 410Q4.1 403.5 0.2 399.6M8 410Q8 400.9 9 397M13.2 410Q11.9 403.5 17.1 399.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M18.8 400Q20.1 393.5 16.2 389.6M24 400Q24 390.9 25 387M29.2 400Q27.9 393.5 33.1 389.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-137 252L-113 252L-126 258L-151 257Z" fill="#6b4470" opacity="0.24"/>
<path d="M-137 252L-125 228L-119 228L-107 252Q-122 256 -137 252Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-128 253L-124 229L-119 229L-122.6 254Z" fill="#3f78a8"/>
<path d="M-116 232L-108 252Q-113 254 -117 254Z" fill="#6b4470" opacity="0.25"/>
<path d="M-126 254L-119 238.8L-113 254Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="-100" cy="257" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M-102 256Q-103 247 -98 246Q-93 247 -94 256Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-98" cy="243" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-148" cy="257" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M-150 256Q-151 247 -146 246Q-141 247 -142 256Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-146" cy="243" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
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
<path d="M896 462L1120 458L1040 492L850 494Z" fill="#6b4470" opacity="0.26"/>
<path d="M900 462V360Q904 322 946 304Q982 292 1006 306L998 324L1008 332Q978 326 958 340Q938 356 938 384V462Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M904 460V362Q908 326 946 310Q968 302 988 304Q950 316 930 340Q914 360 914 390V460Z" fill="#fbf0d6"/>
<path d="M1052 462V382Q1052 360 1040 346L1056 340L1050 330L1070 322Q1098 350 1094 390V462Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M1074 458V386Q1074 356 1060 338L1070 332Q1090 356 1088 394V458Z" fill="#c4a984"/>
<path d="M902 380H938" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1054 380H1094" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M902 408H938" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1054 408H1094" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M902 436H938" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1054 436H1094" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M916 330l20 18" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M942 310l10 24" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M976 300l2 26" fill="none" stroke="#7a6350" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 462H946V474H892ZM1044 462H1102V474H1044Z" fill="#c4a984" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M968 466L988 446L1014 450L1024 470L996 480Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M972 464L989 449L1011 453L996 458Z" fill="#fbf0d6"/>
<path d="M996 459V473M996 464.6L1001.6 460.4" fill="none" stroke="#7a6350" stroke-width="2.2399999999999998" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M884.8 478Q886.1 471.5 882.2 467.6M890 478Q890 468.9 891 465M895.2 478Q893.9 471.5 899.1 467.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M954.8 482Q956.1 475.5 952.2 471.6M960 482Q960 472.9 961 469M965.2 482Q963.9 475.5 969.1 471.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1034.8 480Q1036.1 473.5 1032.2 469.6M1040 480Q1040 470.9 1041 467M1045.2 480Q1043.9 473.5 1049.1 469.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1104.8 476Q1106.1 469.5 1102.2 465.6M1110 476Q1110 466.9 1111 463M1115.2 476Q1113.9 469.5 1119.1 465.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1117.8" cy="471" rx="15.4" ry="4.2" fill="#6b4470" opacity="0.24"/>
<path d="M1109.4 470Q1108 457.4 1119.2 454.6Q1134.6 456 1136 470Q1122 474.2 1109.4 470Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1113.6 465.8Q1113.6 457.4 1124.8 457.4Q1119.2 461.6 1113.6 465.8Z" fill="#fbf0d6"/>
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
<ellipse cx="140" cy="45" rx="11" ry="3" fill="#6b4470" opacity="0.3"/>
<path d="M140 44L141 20L151 20L152 44Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M142 43L142.6 22L145.5 22L145.5 43Z" fill="#fbf0d6"/>
<path d="M138 20H154V15H138Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M141 25H151V38L146 34L141 38Z" fill="#b4493a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="146" cy="11" r="4" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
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
<path d="M372 120L520 118L500 138L360 138Z" fill="#6b4470" opacity="0.26"/>
<path d="M374 66L396 62L400 122L378 126Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<circle cx="386" cy="66" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M392 66a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="388" cy="120" r="11" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M394 120a6 6 0 1 1 -6 -6a3 3 0 1 1 -1 4" fill="none" stroke="#7a6350" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M378 80L394 78L396 108L380 110Z" fill="#c4a984"/>
<path d="M404 68L454 70Q468 95 454 120L404 118Q398 93 404 68Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M406 71L452 73L452 84L406 82Z" fill="#fbf0d6"/>
<path d="M404 105L454 107L454 118L404 116Z" fill="#c4a984"/>
<path d="M406 82L453 84" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M406 90.5L453 92.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M406 99L453 101" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M406 107.5L453 109.5" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="457" cy="95" rx="9" ry="24" fill="#fbf0d6"/>
<ellipse cx="457" cy="95" rx="4" ry="12.5" fill="#c4a984"/>
<path d="M472 76L516 73Q530 97 516 121L472 124Q466 100 472 76Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M474 79L514 76L514 87L474 90Z" fill="#fbf0d6"/>
<path d="M472 111L516 108L516 119L472 122Z" fill="#c4a984"/>
<path d="M474 89.4L515 86.4" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M474 97.6L515 94.6" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M474 105.8L515 102.8" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M474 113.9L515 110.9" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="519" cy="97" rx="9" ry="23" fill="#fbf0d6"/>
<ellipse cx="519" cy="97" rx="4" ry="12" fill="#c4a984"/>
<path d="M430 70l-5 12l6 8l-4 12" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500 76l3 10l-5 8" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M416 86.5V97.5M416 90.9L420.4 87.6" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M428.7 89.6L432 98.4L435.3 89.6M428.7 94H435.3" fill="none" stroke="#7a6350" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="463.3" cy="129" rx="9.9" ry="2.7" fill="#6b4470" opacity="0.24"/>
<path d="M457.9 128Q457 119.9 464.2 118.1Q474.1 119 475 128Q466 130.7 457.9 128Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M460.6 125.3Q460.6 119.9 467.8 119.9Q464.2 122.6 460.6 125.3Z" fill="#fbf0d6"/>
<ellipse cx="519.9" cy="127" rx="7.7" ry="2.1" fill="#6b4470" opacity="0.24"/>
<path d="M515.7 126Q515 119.7 520.6 118.3Q528.3 119 529 126Q522 128.1 515.7 126Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M517.8 123.9Q517.8 119.7 523.4 119.7Q520.6 121.8 517.8 123.9Z" fill="#fbf0d6"/>
<ellipse cx="370.2" cy="59" rx="6.6" ry="1.8" fill="#6b4470" opacity="0.24"/>
<path d="M366.6 58Q366 52.6 370.8 51.4Q377.4 52 378 58Q372 59.8 366.6 58Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M368.4 56.2Q368.4 52.6 373.2 52.6Q370.8 54.4 368.4 56.2Z" fill="#fbf0d6"/>
<path d="M406 128Q407 123 404 120M410 128Q410 121 411 118M414 128Q413 123 417 120" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 124Q447 119 444 116M450 124Q450 117 451 114M454 124Q453 119 457 116" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M510 130Q511 125 508 122M514 130Q514 123 515 120M518 130Q517 125 521 122" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M40 160L128 156L104 172L20 174Z" fill="#6b4470" opacity="0.26"/>
<path d="M34 114Q56 108 76 118Q96 122 98 140Q100 156 84 164Q64 172 40 166L32 158L40 148L30 140L40 132L32 124Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M40 117Q60 112 78 121Q62 124 44 132L38 122Z" fill="#fbf0d6"/>
<path d="M58 196L74 164L66 163L90 138L83 137L132 82L116 116L125 116L100 145L109 146Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M66 188L80 160L75 159L97 134L92 133L121 100L103 128L110 128L90 151L96 153Z" fill="#e6ab50"/>
<path d="M74 176L88 154L85 153L108 124L94 148L98 149Z" fill="#ffe08a"/>
<path d="M132 82L135 70L120 86Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M58 196L47 200L59 184Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M70 120Q88.7 115 104 123Q111 130 101 133Q87 135 70 133Q66 126 70 120Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M73 122Q88.7 117 102 123Q87 123 73 127Z" fill="#fbf0d6"/>
<path d="M94 122q3 5 1 10" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M68 134Q87.8 129 104 137Q111 144 101 147Q86 149 68 147Q64 140 68 134Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M71 136Q87.8 131 102 137Q86 137 71 141Z" fill="#fbf0d6"/>
<path d="M94 136q3 5 1 10" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M64 148Q82.7 143 98 151Q105 158 95 161Q81 163 64 161Q60 154 64 148Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M67 150Q82.7 145 96 151Q81 151 67 155Z" fill="#fbf0d6"/>
<path d="M88 150q3 5 1 10" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42 150Q44 168 66 170Q86 172 92 164Q94 156 82 156Q64 160 56 148Q50 142 42 150Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M46 153Q52 164 68 165Q56 158 52 150Z" fill="#fbf0d6"/>
<path d="M52 129.5V138.5M52 133.1L55.6 130.4" fill="none" stroke="#7a6350" stroke-width="1.4400000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M49.3 144.4L52 151.6L54.7 144.4M49.3 148H54.7" fill="none" stroke="#7a6350" stroke-width="1.4400000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="119.6" cy="163" rx="8.8" ry="2.4" fill="#6b4470" opacity="0.24"/>
<path d="M114.8 162Q114 154.8 120.4 153.2Q129.2 154 130 162Q122 164.4 114.8 162Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M117.2 159.6Q117.2 154.8 123.6 154.8Q120.4 157.2 117.2 159.6Z" fill="#fbf0d6"/>
<path d="M100 170Q101 165 98 162M104 170Q104 163 105 160M108 170Q107 165 111 162" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M480 264L516 278L452 290L422 274Z" fill="#6b4470" opacity="0.2"/>
<path d="M490 434L524 440L452 468L420 456Z" fill="#6b4470" opacity="0.2"/>
<path d="M420 280L524 274L488 290L392 290Z" fill="#6b4470" opacity="0.3"/>
<path d="M398 282C395 277.8 413 266.7 430 264C447 261.3 486.7 262.7 500 266C513.3 269.3 518.7 280.2 510 284C501.3 287.8 466.7 289.3 448 289C429.3 288.7 401 286.2 398 282Z" fill="#6b4470" opacity="0.18"/>
<path d="M412 256Q412 238 436 238Q470 234 500 228Q528 228 529 250L529 264Q526 278 504 277Q478 278 458 283Q430 286 419 278Q411 272 412 256Z" fill="#7a4a22" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M412 256Q412 238 436 238Q470 234 500 228Q528 228 529 250Q526 264 504 264Q478 266 458 271Q430 274 419 268Q412 264 412 256Z" fill="#b9772f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M420 276Q440 280 458 277Q478 272 504 271Q520 270 525 262" fill="none" stroke="#f2c14e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 6"/>
<path d="M522 250Q530 222 516 200L476 202Q470 224 448 232Q432 236 428 240Q424 256 436 264Q456 266 478 262Q500 258 512 260Q522 258 522 250Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M478 204Q474 224 450 234Q438 238 432 242Q452 240 470 236Q490 230 494 204Z" fill="#fbf0d6"/>
<path d="M518 252Q524 224 514 204L504 204Q514 228 504 252Q480 258 448 260Q480 262 512 258Z" fill="#c4a984"/>
<path d="M436 236.5Q418 234.5 418 241Q418 246.5 434 245.5Q440 241 436 236.5Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M433 238.5Q424 236.5 420 240Q424 238 433 238.5Z" fill="#fbf0d6"/>
<ellipse cx="422" cy="240" rx="2" ry="2.3" fill="#fbf0d6"/>
<path d="M435 244Q415 242 415 249Q415 255 433 254Q439 249 435 244Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M432 246Q422 244 417 248Q422 246 432 246Z" fill="#fbf0d6"/>
<ellipse cx="419" cy="248" rx="2.4" ry="2.6" fill="#fbf0d6"/>
<path d="M436 251Q414 249 414 257Q414 264 434 263Q440 257 436 251Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M433 253Q422 251 416 256Q422 254 433 253Z" fill="#fbf0d6"/>
<ellipse cx="418" cy="256" rx="2.7" ry="3.1" fill="#fbf0d6"/>
<path d="M444 259Q416 257 416 267Q416 276 442 275Q448 267 444 259Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M441 261Q427 259 418 266Q427 264 441 261Z" fill="#fbf0d6"/>
<ellipse cx="420" cy="266" rx="3.7" ry="4.2" fill="#fbf0d6"/>
<path d="M446 234Q452 250 446 264" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 234Q452 250 446 264" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 234Q452 250 446 264" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 224Q486 240 488 260" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 224Q486 240 488 260" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 224Q486 240 488 260" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 248Q472 234 500 220" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 248Q472 234 500 220" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 248Q472 234 500 220" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="473" cy="234" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M474.26 229.38L470.06 234.84L472.58 234.84L471.32 239.04L476.36 232.74L473.42 232.74Z" fill="#7a4a22"/>
<path d="M471.6 206Q474.4 172.4 464 132.1Q458 120 464 106L474 96L489 108L498 88L510 102L522 95L530 110Q535 138.8 519.4 174.6Q515 190 518 204Q496 212 471.6 206Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M473.6 204Q476.4 172.4 467 132.1Q461 122 467 108L476 102Q476.2 150 488 206Z" fill="#fbf0d6"/>
<path d="M508 206Q508.4 150 520 106L528 112Q533 144.4 517.4 174.6Q514 190 516 204Z" fill="#c4a984"/>
<path d="M480 124Q498 114 516 124Q522 149 510 174Q498 182 486 174Q474 149 480 124Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M483 125Q492 120 498 120Q488 149 490 173Q479 149 483 125Z" fill="#e6ab50"/>
<path d="M482 134Q498 126 515 134M484 164Q498 171 512 164" fill="none" stroke="#f2c14e" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="498" cy="149" r="9" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M499.8 142.4L493.8 150.2L497.4 150.2L495.6 156.2L502.8 147.2L498.6 147.2Z" fill="#7a4a22"/>
<path d="M465 106L474 96L489 108L498 88L510 102L522 95L529 110Q506 120 496 114Q476 118 465 106Z" fill="#9c846f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M477.2 106L490 111L498 96L508 108L494 112Z" fill="#c4a984"/>
<path d="M473 202Q496 212 519 200L519 186Q496 197 474 188Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M475 190Q490 196 500 194L500 198Q488 198 475 194Z" fill="#ffe08a"/>
<path d="M484 194.75V201.25M484 197.35L486.6 195.4" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M494.05 197.4L496 202.6L497.95 197.4M494.05 200H497.95" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M506.05 194.4H509.95V199.6H506.05M506.05 197H508" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508 114l-5 10l6 7l-4 12" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M506 238l6 -8l-2 -9" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="481.8" cy="124.3" r="1.4" fill="#9c846f"/>
<circle cx="479.6" cy="126.5" r="1.4" fill="#9c846f"/>
<circle cx="482.1" cy="150.9" r="1.4" fill="#9c846f"/>
<circle cx="479.9" cy="131.7" r="1.4" fill="#9c846f"/>
<circle cx="478.1" cy="155.2" r="1.4" fill="#9c846f"/>
<circle cx="477.6" cy="127" r="1.4" fill="#9c846f"/>
<path d="M470.8 194Q475.8 188 464.8 186" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="464.8" cy="186" rx="4.6" ry="3.2" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M464.8 186Q469.8 180 470.8 178" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="470.8" cy="178" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M470.8 178Q475.8 172 464.8 170" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="464.8" cy="170" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M464.8 170Q469.8 164 470.8 162" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="470.8" cy="162" rx="4.6" ry="3.2" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M470.8 162Q475.8 156 464.8 154" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="464.8" cy="154" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M464.8 154Q469.8 148 470.8 146" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="470.8" cy="146" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M470.8 146Q475.8 140 464.8 138" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="464.8" cy="138" rx="4.6" ry="3.2" fill="#6e8f47" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M464.8 138Q469.8 132 470.8 130" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="470.8" cy="130" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M470.8 130Q475.8 124 464.8 122" fill="none" stroke="#324d2e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="464.8" cy="122" rx="4.6" ry="3.2" fill="#697c4c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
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
<path d="M529 282.6L507 104.6" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M529 282.6L507 104.6" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539 281.4L517 103.4" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539 281.4L517 103.4" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M528.1 274.7L538 273.4" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M527.1 266.7L537 265.5" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M526.1 258.8L536 257.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M525.1 250.9L535 249.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M524.1 242.9L534.1 241.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M523.1 235L533.1 233.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M522.2 227L532.1 225.8" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M521.2 219.1L531.1 217.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M520.2 211.2L530.1 209.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M519.2 203.2L529.1 202" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M518.2 195.3L528.2 194.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M517.3 187.3L527.2 186.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M516.3 179.4L526.2 178.2" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M515.3 171.5L525.2 170.2" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M514.3 163.5L524.2 162.3" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M513.3 155.6L523.3 154.4" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M512.4 147.6L522.3 146.4" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M511.4 139.7L521.3 138.5" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M510.4 131.8L520.3 130.5" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M509.4 123.8L519.3 122.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508.4 115.9L518.4 114.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M507.4 107.9L517.4 106.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="534" cy="289" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M532 288Q531 279 536 278Q541 279 540 288Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="536" cy="275" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="518" cy="151" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M516 150Q515 141 520 140Q525 141 524 150Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="520" cy="137" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="476" cy="109" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M474 108Q473 99 478 98Q483 99 482 108Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="478" cy="95" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="411.6" cy="286" rx="8.8" ry="2.4" fill="#6b4470" opacity="0.24"/>
<path d="M406.8 285Q406 277.8 412.4 276.2Q421.2 277 422 285Q414 287.4 406.8 285Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M409.2 282.6Q409.2 277.8 415.6 277.8Q412.4 280.2 409.2 282.6Z" fill="#fbf0d6"/>
<path d="M420 289Q421 284 418 281M424 289Q424 282 425 279M428 289Q427 284 431 281" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M518 289Q519 284 516 281M522 289Q522 282 523 279M526 289Q525 284 529 281" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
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
<path d="M420 440L524 434L488 450L392 450Z" fill="#6b4470" opacity="0.3"/>
<path d="M398 442C395 437.8 413 426.7 430 424C447 421.3 486.7 422.7 500 426C513.3 429.3 518.7 440.2 510 444C501.3 447.8 466.7 449.3 448 449C429.3 448.7 401 446.2 398 442Z" fill="#6b4470" opacity="0.18"/>
<path d="M412 416Q412 398 436 398Q470 394 500 388Q528 388 529 410L529 424Q526 438 504 437Q478 438 458 443Q430 446 419 438Q411 432 412 416Z" fill="#7a4a22" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M412 416Q412 398 436 398Q470 394 500 388Q528 388 529 410Q526 424 504 424Q478 426 458 431Q430 434 419 428Q412 424 412 416Z" fill="#b9772f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M420 436Q440 440 458 437Q478 432 504 431Q520 430 525 422" fill="none" stroke="#f2c14e" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="5 6"/>
<path d="M522 410Q530 382 516 360L476 362Q470 384 448 392Q432 396 428 400Q424 416 436 424Q456 426 478 422Q500 418 512 420Q522 418 522 410Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M478 364Q474 384 450 394Q438 398 432 402Q452 400 470 396Q490 390 494 364Z" fill="#fbf0d6"/>
<path d="M518 412Q524 384 514 364L504 364Q514 388 504 412Q480 418 448 420Q480 422 512 418Z" fill="#c4a984"/>
<path d="M436 396.5Q418 394.5 418 401Q418 406.5 434 405.5Q440 401 436 396.5Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M433 398.5Q424 396.5 420 400Q424 398 433 398.5Z" fill="#fbf0d6"/>
<ellipse cx="422" cy="400" rx="2" ry="2.3" fill="#fbf0d6"/>
<path d="M435 404Q415 402 415 409Q415 415 433 414Q439 409 435 404Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M432 406Q422 404 417 408Q422 406 432 406Z" fill="#fbf0d6"/>
<ellipse cx="419" cy="408" rx="2.4" ry="2.6" fill="#fbf0d6"/>
<path d="M436 411Q414 409 414 417Q414 424 434 423Q440 417 436 411Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M433 413Q422 411 416 416Q422 414 433 413Z" fill="#fbf0d6"/>
<ellipse cx="418" cy="416" rx="2.7" ry="3.1" fill="#fbf0d6"/>
<path d="M444 419Q416 417 416 427Q416 436 442 435Q448 427 444 419Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M441 421Q427 419 418 426Q427 424 441 421Z" fill="#fbf0d6"/>
<ellipse cx="420" cy="426" rx="3.7" ry="4.2" fill="#fbf0d6"/>
<path d="M446 394Q452 410 446 424" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 394Q452 410 446 424" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 394Q452 410 446 424" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 384Q486 400 488 420" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 384Q486 400 488 420" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 384Q486 400 488 420" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 408Q472 394 500 380" fill="none" stroke="#2b1a10" stroke-width="11" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 408Q472 394 500 380" fill="none" stroke="#b4493a" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M446 408Q472 394 500 380" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="473" cy="394" r="6.5" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M474.26 389.38L470.06 394.84L472.58 394.84L471.32 399.04L476.36 392.74L473.42 392.74Z" fill="#7a4a22"/>
<path d="M474 366Q476 358.2 472 348.8Q466 366 472 352L482 342L489 354L498 334L506 348L514 341L522 356Q527 350.4 517 358.7Q515 350 518 364Q496 372 474 366Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round"/>
<path d="M476 364Q478 358.2 475 348.8Q469 368 475 354L484 348Q481 353 488 366Z" fill="#fbf0d6"/>
<path d="M508 366Q506 353 512 352L520 358Q525 351.7 515 358.7Q514 350 516 364Z" fill="#c4a984"/>
<path d="M473 352L482 342L489 354L498 334L506 348L514 341L521 356Q506 366 496 360Q484 364 473 352Z" fill="#9c846f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M482 352L490 357L498 342L504 354L494 358Z" fill="#c4a984"/>
<path d="M473 362Q496 372 519 360L519 346Q496 357 474 348Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M475 350Q490 356 500 354L500 358Q488 358 475 354Z" fill="#ffe08a"/>
<path d="M484 354.75V361.25M484 357.35L486.6 355.4" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M494.05 357.4L496 362.6L497.95 357.4M494.05 360H497.95" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M506.05 354.4H509.95V359.6H506.05M506.05 357H508" fill="none" stroke="#7a4a22" stroke-width="1.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500 360l-5 10l6 7l-4 12" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M506 398l6 -8l-2 -9" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="477.3" cy="351.7" r="1.4" fill="#9c846f"/>
<circle cx="478.4" cy="349.9" r="1.4" fill="#9c846f"/>
<circle cx="480.7" cy="356.3" r="1.4" fill="#9c846f"/>
<circle cx="482.6" cy="361.8" r="1.4" fill="#9c846f"/>
<circle cx="480.1" cy="366.4" r="1.4" fill="#9c846f"/>
<circle cx="480.1" cy="366.1" r="1.4" fill="#9c846f"/>
<path d="M527.1 443.2L509.1 367.2" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M527.1 443.2L509.1 367.2" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M536.9 440.8L518.9 364.8" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M536.9 440.8L518.9 364.8" fill="none" stroke="#a4672f" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M525.3 435.4L535 433.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M523.4 427.6L533.2 425.3" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M521.6 419.8L531.3 417.5" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M519.8 412L529.5 409.7" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M517.9 404.2L527.6 401.9" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M516.1 396.4L525.8 394.1" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M514.2 388.7L524 386.4" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M512.4 380.9L522.1 378.6" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M510.5 373.1L520.3 370.8" fill="none" stroke="#7a4520" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="411.3" cy="443" rx="9.9" ry="2.7" fill="#6b4470" opacity="0.24"/>
<path d="M405.9 442Q405 433.9 412.2 432.1Q422.1 433 423 442Q414 444.7 405.9 442Z" fill="#c4a984" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M408.6 439.3Q408.6 433.9 415.8 433.9Q412.2 436.6 408.6 439.3Z" fill="#fbf0d6"/>
<path d="M416 448Q417 443 414 440M420 448Q420 441 421 438M424 448Q423 443 427 440" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="412" cy="431" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M410 430Q409 421 414 420Q419 421 418 430Z" fill="#c0503c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="414" cy="417" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="521" cy="448" rx="5.5" ry="1.7" fill="#6b4470" opacity="0.26"/>
<path d="M521.8 432.6Q516.3 438.1 517.95 444.15Q519.6 448 524 448Q528.4 448 530.05 444.15Q531.7 438.1 526.2 432.6Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M521.8 433.15Q517.4 438.1 518.5 443.05Q519.6 437 522.9 433.15Z" fill="#ecae78"/>
<path d="M520.7 430.95H527.3L526.2 433.15H521.8Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M517.95 439.75Q514.1 437 519.05 434.25M530.05 439.75Q533.9 437 528.95 434.25" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M518.5 440.3Q524 441.95 529.5 440.3" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M824 512L842 512L800 532L770 532Z" fill="#6b4470" opacity="0.28"/>
<ellipse cx="830" cy="514" rx="20" ry="7" fill="#bd9443"/>
<path d="M819 412L841 412L840 476L838 508Q832 514 824 510L820 478Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M821 414L829 414L828 508L824 508L822 478Z" fill="#fbf0d6"/>
<path d="M834 414L839 414L837 506L833 510Z" fill="#9c846f"/>
<path d="M831 418V500" fill="none" stroke="#7a6350" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M830 430V438M830 433.2L833.2 430.8" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M827.6 446.8L830 453.2L832.4 446.8M827.6 450H832.4" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M827.6 462.8H832.4V469.2H827.6M827.6 466H830" fill="none" stroke="#7a4a22" stroke-width="1.2800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M820 486l8 5l-4 6" fill="none" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M810 401Q830 411 850 401L851 412Q842 420 830 419Q818 420 809 412Z" fill="#b9772f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M812 405Q830 414 848 405L848 408Q830 418 812 408Z" fill="#e6ab50"/>
<path d="M824 386H836V408H824Z" fill="#b4493a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M825 392L835 388" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M825 398L835 394" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M825 404L835 400" fill="none" stroke="#d56a50" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="830" cy="379" r="9" fill="#f2c14e" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M831.5 373.5L826.5 380L829.5 380L828 385L834 377.5L830.5 377.5Z" fill="#7a4a22"/>
<path d="M812 516Q820 506 826 511Q832 504 838 511Q845 507 849 517Q830 524 812 516Z" fill="#bd9443" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M812 524L836 518L846 526L820 530L815 527Z" fill="#e6d3ae" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M815 524L836 520L842 524Z" fill="#fbf0d6"/>
<path d="M808.8 514Q809.6 510 807.2 507.6M812 514Q812 508.4 813 506M815.2 514Q814.4 510 817.6 507.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.8 520Q844.6 516 842.2 513.6M847 520Q847 514.4 848 512M850.2 520Q849.4 516 852.6 513.6" fill="none" stroke="#77833a" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M372 560L406 560L388 566L358 565Z" fill="#6b4470" opacity="0.24"/>
<path d="M372 560L389 530L395 530L412 560Q392 564 372 560Z" fill="#f3dcc0" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M384 561L390 531L395 531L391.2 562Z" fill="#b4493a"/>
<path d="M398 534L411 560Q404 562 397 562Z" fill="#6b4470" opacity="0.25"/>
<path d="M388 562L395 543.5L401 562Z" fill="#452a22" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M414 562L446 560L430 570L400 570Z" fill="#6b4470" opacity="0.22"/>
<path d="M418 544L446 540L448 552L420 556Z" fill="#a4672f" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M420 545L444 542L445 545L421 548Z" fill="#c88a4c"/>
<path d="M418 552L404 562" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M418 552L404 562" fill="none" stroke="#7a4520" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="436" cy="558" r="9" fill="#7a4520" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<circle cx="436" cy="558" r="3" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M436 549V567M427 558H445" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M422 543Q421 534 429 534Q436 535 435 542Z" fill="#e3b87c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M434 541Q434 532 441 533Q446 535 445 540Z" fill="#d9755a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="372" cy="569" rx="5.5" ry="1.7" fill="#6b4470" opacity="0.26"/>
<path d="M372.8 553.6Q367.3 559.1 368.95 565.15Q370.6 569 375 569Q379.4 569 381.05 565.15Q382.7 559.1 377.2 553.6Z" fill="#cf7a4a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M372.8 554.15Q368.4 559.1 369.5 564.05Q370.6 558 373.9 554.15Z" fill="#ecae78"/>
<path d="M371.7 551.95H378.3L377.2 554.15H372.8Z" fill="#a65a32" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M368.95 560.75Q365.1 558 370.05 555.25M381.05 560.75Q384.9 558 379.95 555.25" fill="none" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M369.5 561.3Q375 562.95 380.5 561.3" fill="none" stroke="#f3dcc0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="414" cy="566" rx="20" ry="7.2" fill="#ff9f2e" opacity="0.22"/>
<ellipse cx="414" cy="566" rx="13" ry="4.7" fill="#ff9f2e" opacity="0.34"/>
<ellipse cx="423" cy="566" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="419.6" cy="568.8" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="412" cy="569.5" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="405.9" cy="567.6" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="405.9" cy="564.4" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="412" cy="562.5" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="419.6" cy="563.2" rx="3.2" ry="2.2" fill="#8a8f8a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="400" cy="570" rx="6" ry="2" fill="#6b4470" opacity="0.3"/>
<path d="M398 569Q397 560 402 559Q407 560 406 569Z" fill="#3f78a8" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="402" cy="556" r="3.2" fill="#e8b988" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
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
  ['feuer-flamme', 414, 562, 'flackern', 0, 0.55],
  ['wimpel', 392, 530, 'wimpel', 0, 1],
  ['wimpel', 498, 92, 'wimpel', 0.6, 1],
  ['wimpel', -122, 228, 'wimpel', 0.3, 1],
  ['kopf-glut', 127.2, 340.6, 'glut', 0, 1],
  ['kopf-glut', 120.6, 387.4, 'glut', 0.9, 1.35],
  ['rauch-puff', 64, 310, 'rauch', 0, 1],
  ['rauch-puff', 64, 310, 'rauch', 1.4, 1],
  ['rauch-puff', 64, 310, 'rauch', 2.8, 1],
  ['funke', 138, 74, 'funke', 0, 1],
  ['funke', 52, 196, 'funke', 0.9, 1],
  ['funke', 122, 108, 'funke', 1.7, 1],
  ['vogel', 492, 74, 'kreisen', 0, 1],
  ['vogel', 492, 74, 'kreisen', 2.6, 1],
  ['vogel', 978, 60, 'kreisen', 4.1, 1],
  ['zypresse', -214, 250, 'wiegen', 0, 1],
  ['zypresse', 1106, 262, 'wiegen', 1.2, 1],
  ['zypresse', -44, 662, 'wiegen', 2.1, 1],
  ['zypresse', 942, 660, 'wiegen', 0.7, 1],
  ['zypresse', 1214, 650, 'wiegen', 1.6, 1],
];
