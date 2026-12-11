// Vulkan im Albtraum "Der Drache ist erwacht" (Bauvorlage docs/design/elemente/Karte-Vulkan-Albtraum-Neu.md): gemalte Szene (SVG) und bewegte Figuren,
// Quelle docs/design/export/vulkan-albtraum/ (vulkan-albtraum-scene.svg, -bruecke.svg, -motion.json, -figures/). Reines Datenmodul, keine Logik.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
// Erzeugt mit tools/gen-vulkan-scene.mjs, nicht von Hand ändern.
export const VOLCANO_NM_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#2d2729"/>
<ellipse cx="1339.6" cy="139.7" rx="64.4" ry="24.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="467.8" cy="-167.1" rx="147.1" ry="52.3" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1013.1" cy="183" rx="120.6" ry="65.5" fill="#201b1d" opacity="0.5"/>
<ellipse cx="961" cy="246.1" rx="93.9" ry="58.3" fill="#494143" opacity="0.28"/>
<ellipse cx="1457" cy="305.6" rx="78.3" ry="61" fill="#3b3436" opacity="0.5"/>
<ellipse cx="979.6" cy="373.1" rx="77.7" ry="43.7" fill="#3b3436" opacity="0.5"/>
<ellipse cx="419.4" cy="388" rx="124" ry="25" fill="#342d2f" opacity="0.4"/>
<ellipse cx="248.9" cy="135.7" rx="100.2" ry="23.1" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-15.6" cy="408.2" rx="56.2" ry="69.6" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1334.7" cy="160" rx="60.5" ry="54.3" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-458.2" cy="660.5" rx="145.2" ry="20.2" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1300.6" cy="565.8" rx="101.1" ry="71.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1011.5" cy="174.2" rx="91.1" ry="56.5" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-96.9" cy="345.7" rx="126.6" ry="64.4" fill="#3b3436" opacity="0.5"/>
<ellipse cx="367.1" cy="505.3" rx="147.7" ry="51.9" fill="#3b3436" opacity="0.5"/>
<ellipse cx="888.2" cy="663.9" rx="73.9" ry="69.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-219.4" cy="921.9" rx="82.2" ry="70.9" fill="#494143" opacity="0.28"/>
<ellipse cx="361.7" cy="-114.3" rx="49" ry="20.5" fill="#3b3436" opacity="0.5"/>
<ellipse cx="806.7" cy="-119.6" rx="139.1" ry="68.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="136.3" cy="199.2" rx="113.7" ry="67.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="724.8" cy="616" rx="106.7" ry="64.9" fill="#494143" opacity="0.28"/>
<ellipse cx="894.6" cy="-128.6" rx="112.9" ry="64.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-8.4" cy="624.2" rx="81.3" ry="72" fill="#494143" opacity="0.28"/>
<ellipse cx="-536.2" cy="656.2" rx="84.6" ry="66.8" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-496.4" cy="568.3" rx="45.2" ry="66.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="584" cy="267.2" rx="125.9" ry="40" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1386.8" cy="937" rx="76.8" ry="24.3" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-442.7" cy="732.2" rx="74.7" ry="43.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-303.2" cy="778.2" rx="87.3" ry="66.2" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1074.2" cy="822.5" rx="78" ry="44.4" fill="#201b1d" opacity="0.5"/>
<ellipse cx="641.9" cy="253.9" rx="79" ry="44.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="695.6" cy="638.3" rx="55.1" ry="59.1" fill="#494143" opacity="0.28"/>
<ellipse cx="638.2" cy="-28.3" rx="80.1" ry="55.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="103.8" cy="390.4" rx="137.4" ry="44.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="241.6" cy="730.7" rx="61" ry="39" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-470.9" cy="-160.8" rx="55" ry="28.4" fill="#201b1d" opacity="0.5"/>
<ellipse cx="752.2" cy="215.9" rx="118.9" ry="28.4" fill="#342d2f" opacity="0.4"/>
<ellipse cx="725.8" cy="-236.9" rx="52.4" ry="50.6" fill="#494143" opacity="0.28"/>
<ellipse cx="632.2" cy="-214.7" rx="57.4" ry="68.4" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1265.6" cy="792.2" rx="137.7" ry="52.4" fill="#494143" opacity="0.28"/>
<ellipse cx="950.5" cy="676.3" rx="147.2" ry="22.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1474.1" cy="359.2" rx="125" ry="52" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-245.3" cy="601" rx="125.7" ry="55.3" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-195.5" cy="-39.8" rx="102.4" ry="31.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1169.7" cy="751.2" rx="144.3" ry="41.5" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-309.2" cy="863.7" rx="111.5" ry="46.5" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1105.1" cy="572.7" rx="99.3" ry="62.2" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-543.3" cy="714.4" rx="118.3" ry="36.4" fill="#201b1d" opacity="0.5"/>
<ellipse cx="99.3" cy="95.3" rx="70.3" ry="45.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1050.8" cy="863" rx="67" ry="57.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1466.6" cy="-119.8" rx="47.4" ry="68.8" fill="#494143" opacity="0.28"/>
<ellipse cx="-376.1" cy="652.8" rx="64.4" ry="59.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="139.8" cy="42.7" rx="77.8" ry="56.9" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-353.7" cy="312.4" rx="141.8" ry="69.5" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1466.6" cy="456.3" rx="96.9" ry="53.8" fill="#342d2f" opacity="0.4"/>
<ellipse cx="844" cy="909.8" rx="115.1" ry="45.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1414.9" cy="-87.6" rx="129.9" ry="40.9" fill="#3b3436" opacity="0.5"/>
<ellipse cx="57.6" cy="246.6" rx="46.8" ry="22.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="171.4" cy="860.5" rx="59.8" ry="47.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="602.1" cy="571.4" rx="149.9" ry="58.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1486.6" cy="357.3" rx="134.1" ry="36.9" fill="#494143" opacity="0.28"/>
<ellipse cx="429.2" cy="442.4" rx="146.1" ry="58.9" fill="#201b1d" opacity="0.5"/>
<ellipse cx="133.3" cy="214.8" rx="112.3" ry="33.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1486.4" cy="-229" rx="147.5" ry="27" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1283.4" cy="823.1" rx="66.5" ry="20.2" fill="#201b1d" opacity="0.5"/>
<ellipse cx="1186.3" cy="-237.1" rx="104.7" ry="64.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-476" cy="384.4" rx="52.6" ry="71.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-121.4" cy="75.6" rx="70.5" ry="26.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-586.3" cy="162.7" rx="101.2" ry="45.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="728.9" cy="748.5" rx="126.8" ry="63.2" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-464.9" cy="806.3" rx="120.6" ry="51.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-247.9" cy="352.2" rx="142.2" ry="61.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="837.4" cy="168.8" rx="97.8" ry="59.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="763.5" cy="-148.3" rx="41.9" ry="40" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-381.2" cy="444.9" rx="147.2" ry="61.5" fill="#3b3436" opacity="0.5"/>
<ellipse cx="932.5" cy="545.1" rx="60" ry="66.9" fill="#342d2f" opacity="0.4"/>
<ellipse cx="208.8" cy="-169" rx="144" ry="43.6" fill="#494143" opacity="0.28"/>
<ellipse cx="-88.4" cy="524.2" rx="78.9" ry="55.1" fill="#342d2f" opacity="0.4"/>
<ellipse cx="885.9" cy="878.8" rx="106.7" ry="62" fill="#3b3436" opacity="0.5"/>
<ellipse cx="271.3" cy="734.9" rx="129.6" ry="37.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1269.1" cy="-16.8" rx="145.9" ry="45.3" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-56.9" cy="-145.7" rx="51.8" ry="71.2" fill="#342d2f" opacity="0.4"/>
<ellipse cx="229.7" cy="425.5" rx="93.1" ry="28" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-313.9" cy="523.1" rx="68.4" ry="60.6" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1193" cy="399.4" rx="122.8" ry="23.8" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-253.3" cy="721.8" rx="120.4" ry="54.9" fill="#3b3436" opacity="0.5"/>
<ellipse cx="376.1" cy="754.8" rx="48.3" ry="58.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="629.9" cy="527.1" rx="135.1" ry="58.8" fill="#494143" opacity="0.28"/>
<ellipse cx="-520.6" cy="-40.6" rx="62.1" ry="20.4" fill="#3b3436" opacity="0.5"/>
<ellipse cx="718.7" cy="0.3" rx="120.3" ry="69.1" fill="#342d2f" opacity="0.4"/>
<ellipse cx="97.2" cy="477.8" rx="91.1" ry="34.2" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-424" cy="-136" rx="82.7" ry="33.8" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-124.2" cy="-120.4" rx="41.6" ry="60.7" fill="#3b3436" opacity="0.5"/>
<ellipse cx="992.2" cy="-112" rx="92" ry="65.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="365.7" cy="155.1" rx="98.1" ry="69.1" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-131.5" cy="100.6" rx="73.8" ry="59.4" fill="#3b3436" opacity="0.5"/>
<ellipse cx="696.3" cy="61.2" rx="83.5" ry="36" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-388.5" cy="579.9" rx="71.9" ry="49.1" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-216.1" cy="268.8" rx="59" ry="49.8" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-540.6" cy="837.6" rx="53.6" ry="24.4" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1193.8" cy="113.2" rx="64" ry="71.3" fill="#201b1d" opacity="0.5"/>
<ellipse cx="334.9" cy="867.3" rx="131.2" ry="59" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1279" cy="-48.4" rx="109.5" ry="59" fill="#201b1d" opacity="0.5"/>
<ellipse cx="87" cy="139.9" rx="145.3" ry="27.6" fill="#342d2f" opacity="0.4"/>
<ellipse cx="794.1" cy="-102.1" rx="119.5" ry="28.4" fill="#201b1d" opacity="0.5"/>
<ellipse cx="827.9" cy="-194.9" rx="128.3" ry="45.2" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-222.8" cy="-209.9" rx="142.3" ry="71.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="214" cy="825.2" rx="103.5" ry="46" fill="#3b3436" opacity="0.5"/>
<ellipse cx="501.1" cy="-163.9" rx="117.4" ry="24.9" fill="#494143" opacity="0.28"/>
<ellipse cx="81.1" cy="488.4" rx="107" ry="24" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-255.3" cy="-167.6" rx="48.6" ry="69.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="225.6" cy="-125.2" rx="80.9" ry="43.7" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1386" cy="793.3" rx="56.4" ry="70.6" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-53.5" cy="-92.4" rx="87.5" ry="67.6" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-499.5" cy="403.4" rx="128.6" ry="27.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="858" cy="214.6" rx="121.9" ry="56" fill="#3b3436" opacity="0.5"/>
<ellipse cx="941.2" cy="320.7" rx="88.7" ry="38.2" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-366.7" cy="647.7" rx="99.7" ry="65.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1035.8" cy="395.5" rx="124.3" ry="65" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1427.9" cy="16.9" rx="119.8" ry="64.1" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-466.7" cy="-49.9" rx="85.9" ry="35.1" fill="#342d2f" opacity="0.4"/>
<ellipse cx="388.3" cy="-176.5" rx="83" ry="48.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="628.5" cy="25.8" rx="52.9" ry="56.2" fill="#201b1d" opacity="0.5"/>
<ellipse cx="921.8" cy="892.3" rx="99.2" ry="62.9" fill="#494143" opacity="0.28"/>
<ellipse cx="56.6" cy="299.1" rx="71" ry="46.8" fill="#342d2f" opacity="0.4"/>
<ellipse cx="509.5" cy="656.7" rx="117.8" ry="32.4" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-227" cy="271.1" rx="141.2" ry="65.2" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-343.3" cy="337.2" rx="126.1" ry="59.4" fill="#342d2f" opacity="0.4"/>
<ellipse cx="1195.6" cy="347.3" rx="66.3" ry="46.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="743.6" cy="64.1" rx="128.3" ry="57.9" fill="#201b1d" opacity="0.5"/>
<ellipse cx="518.7" cy="151" rx="73.9" ry="49" fill="#342d2f" opacity="0.4"/>
<ellipse cx="-237" cy="-100.7" rx="140.4" ry="26.9" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-152.7" cy="569.8" rx="78.9" ry="57.9" fill="#494143" opacity="0.28"/>
<ellipse cx="762.2" cy="148.7" rx="133.5" ry="51" fill="#494143" opacity="0.28"/>
<ellipse cx="174.8" cy="400.5" rx="137" ry="20.8" fill="#201b1d" opacity="0.5"/>
<ellipse cx="-307.1" cy="-208.4" rx="108.2" ry="52.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="454.7" cy="718" rx="53.5" ry="43.6" fill="#201b1d" opacity="0.5"/>
<ellipse cx="240" cy="198.9" rx="62.5" ry="49.5" fill="#342d2f" opacity="0.4"/>
<ellipse cx="0.6" cy="69.8" rx="85" ry="34.7" fill="#201b1d" opacity="0.5"/>
<ellipse cx="479.4" cy="443.2" rx="100.1" ry="67.8" fill="#201b1d" opacity="0.5"/>
<ellipse cx="911.1" cy="-224" rx="96.5" ry="68.6" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-275.4" cy="128.3" rx="85.1" ry="23" fill="#494143" opacity="0.28"/>
<ellipse cx="806.3" cy="881.6" rx="55.8" ry="50.3" fill="#201b1d" opacity="0.5"/>
<ellipse cx="785.6" cy="-135.5" rx="124.5" ry="25.6" fill="#3b3436" opacity="0.5"/>
<ellipse cx="-451.7" cy="308.9" rx="97.9" ry="62.1" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1253.1" cy="119.8" rx="106.3" ry="65.5" fill="#201b1d" opacity="0.5"/>
<ellipse cx="547.4" cy="-179.5" rx="100.6" ry="33.8" fill="#342d2f" opacity="0.4"/>
<ellipse cx="751.3" cy="484.5" rx="103.3" ry="23.5" fill="#3b3436" opacity="0.5"/>
<ellipse cx="1219.4" cy="763.4" rx="57.6" ry="66.3" fill="#3b3436" opacity="0.5"/>
<ellipse cx="713.4" cy="532.5" rx="79.3" ry="20.2" fill="#201b1d" opacity="0.5"/>
<path d="M1212.6 115.4 Q1230.2 118.5 1243.4 119.6 l4.6 6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M591.8 559.5 Q605.4 563.7 621.7 569 l-0.7 9.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1264.8 117 Q1266.7 128.3 1271.6 133.8 l-4.7 8.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-341.8 651.3 Q-353 651.7 -363.1 657.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M671.1 319.5 Q669.4 325.3 662 327.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1172.5 128.1 Q1171.4 135.7 1167.6 142.4 l-4 4.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M701.9 589.3 Q714.1 593.7 727.1 594.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-349.8 521.5 Q-361.1 532.9 -364.9 540.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M268.5 -24.4 Q266.8 -18.8 268.6 -7.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-220.2 416.1 Q-209.1 418.2 -193.8 420.9 l-4 9.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M60.2 443.7 Q54.1 452.9 43.1 460.7 l4.2 5.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M282.7 206.2 Q290.5 214.7 292.9 217.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1190.5 80.1 Q1204.1 81.3 1211 83.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-78.3 276.9 Q-94.1 278 -104.5 281.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M748.2 306.9 Q741.7 311.1 735.9 313.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M750 42.3 Q753.9 44.8 762.6 50" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1274.2 280.9 Q1278.5 285.9 1279.4 289" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M679.9 312.7 Q691.6 318.4 698.9 324.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M276.4 280.1 Q293 284.4 302.2 289.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1252.3 685.8 Q1241.9 692.1 1234.8 703.3 l-4.4 4.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1233 425.7 Q1234.4 435.4 1235.1 443.5 l4.7 4.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M471.4 318.8 Q462.7 324.9 458.5 329.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1190.1 132.2 Q1202.7 136.9 1212.3 139.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M893.9 248 Q890 255.6 887.2 258.1 l0.5 5.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M306.3 211.9 Q317.9 218 331.9 225 l-4.7 5.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-40 48.5 Q-48.8 58.2 -53 64.9 l0.2 9.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M735.2 429.6 Q722.8 441.2 714.8 449.1 l-4.1 7.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M285.7 250.1 Q285.1 262.3 289.3 271.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1151.3 273.5 Q1163.5 279 1181.9 287.6 l3.4 7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1001.7 506.3 Q999.3 514 990.8 521.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M698.1 129.9 Q713 133.1 721 142.1 l3.3 4.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M473.1 146.4 Q468.5 148.1 458.5 150.2 l3.4 7.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-403.9 390.9 Q-417.9 390.6 -438.4 393.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M906.9 545.3 Q901.2 551.5 888.8 553.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1235.8 374.4 Q1229.7 380 1222.5 385.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M542.5 233 Q535.4 245.5 524.1 253.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M861.2 200.2 Q858 211.3 858.8 223.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1149.7 503.2 Q1162.6 505.8 1171 505.1 l3.8 4.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1052.5 598.9 Q1058.2 605.1 1062.2 610.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-21.3 -98.9 Q-27.1 -99.7 -37.5 -97.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M409.5 603.1 Q418.9 607.7 420.5 617.5 l5 8.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1037.2 662.5 Q1020.8 665 1006.2 669.5 l2.7 6.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1070.5 266.3 Q1068.2 270.1 1065.6 276.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M445.4 51 Q463.1 52.2 484.8 51.5 l2.4 4.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-372.6 502.4 Q-386.6 504.2 -394.3 507.5 l1.4 9.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M546.6 539.8 Q546.4 547.7 544.5 553.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M982.6 378 Q966.3 379.8 955.7 379.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M774 559.7 Q782.8 560.4 789.4 566" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M402.8 383.7 Q406.4 394.2 410.2 401.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-309.7 322.5 Q-292 324.7 -279.7 331.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1094.2 31.7 Q1109.3 35.4 1117.7 35.9 l-0.8 9.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M123.3 66.2 Q128.4 76 126.6 90.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M596.8 585 Q592.6 587.3 581.3 590.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M41.8 528.2 Q29 537.6 18.8 541 l3.8 9.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-135.3 518.3 Q-131.7 517.8 -120.7 519.6 l2.7 4.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1062.2 535.2 Q1049.9 542.8 1030.1 547.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1039.8 26.2 Q1045 34.9 1056.1 45.6 l4.2 7.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M906.3 694.8 Q893.6 695.7 887.1 701.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M402.9 281.6 Q399.3 288.7 403.3 295.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M951.5 47.4 Q955.4 56.2 955.4 69.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M118 462.9 Q109.5 468.3 94.1 472.6 l-4.9 5.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M285.6 673.1 Q306 672.8 322.3 676.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M842.5 533.5 Q841.1 540.5 833.8 546.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-9 204.3 Q-4.1 212 7.5 219 l-2 9.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M290.2 101.5 Q296.9 110.6 301.4 117.9 l-0.6 4.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-39.3 -44.5 Q-41.1 -37.3 -47.2 -31.8 l1.5 4.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-361.6 12.4 Q-358 17.4 -346.6 17.6 l1 8.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M843.1 682 Q858.2 687.3 872.7 691.4 l-3.9 5.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1131 88.2 Q1124.1 92.8 1110.8 103.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M827.1 -94.6 Q837 -94.2 842.5 -94.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M213.6 406.3 Q228.9 410.3 241.4 412.6 l-4.4 5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M131.9 394.7 Q126.1 401.3 127.8 403.3 l-3.8 8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M85.6 661.3 Q99.6 660.3 108 664.5 l-2.7 7.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-103.2 18.1 Q-91 20.3 -71.3 26.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M431 405.5 Q446.6 408 457 409.9 l0.3 8.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M391.6 89.3 Q397.8 96.1 411.6 98.3 l-4.9 4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-163.5 364.9 Q-167.9 366.4 -176 372.9 l-2.5 7.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M332.8 200.9 Q340.7 206.3 347.8 214.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-30 16.9 Q-30 24.6 -38 38.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M447.3 330.4 Q436.2 336.7 425.3 347.9 l1.2 9.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M752.9 494.4 Q740.2 497.3 723.1 497.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M936.9 530.7 Q954.6 532.1 966.7 537.3 l1.7 9.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-149.6 261.9 Q-148.8 271.1 -154.2 281.8 l-3.3 4.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M702.5 101.6 Q706.3 113 716.2 119.8 l2.9 8.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M174 -78.4 Q194.3 -72.3 207.3 -68.6 l-0.6 4.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1145.9 310.4 Q1149.5 315.3 1150 322.8 l-0.8 6.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1268.5 -64.5 Q1274.4 -53.3 1277.9 -45" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-267 187.1 Q-280.1 188.7 -298.2 190.2 l4.9 9.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M220.1 -35.4 Q236.1 -29.3 247 -19.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M787 193.4 Q804.1 195.7 825 199.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M583 265.5 Q602.3 266.2 613.5 271.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1197.7 -6.7 Q1212.6 -3.5 1226.3 -2.7 l-1.6 9.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-173.3 506.2 Q-162.7 507.5 -156.5 506.2 l1.8 6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1107 271.8 Q1109.8 274.1 1119.8 277.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-361 335.1 Q-361.9 339.4 -359.1 343.8 l3.2 6.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1154.1 669.1 Q1156.7 671.4 1160.4 678" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M86.6 614.5 Q90.3 623.7 90.1 635.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-36.1 113.2 Q-47.4 122.3 -55.7 125.9 l0.3 4.7" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-193.3 342 Q-185.2 347.9 -178 355.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M977.3 -52.2 Q984.5 -44.4 987.9 -32 l-2.8 8.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M412.6 365.7 Q396.9 371.3 381.4 376.9 l3.3 9.6" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M290.8 -89.6 Q303.4 -81.4 315 -78.3" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1173.6 517.8 Q1182.2 522.1 1189.7 520.8 l-2 8.9" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1249.9 662.7 Q1240.6 668 1232.6 675.7 l-4.4 5.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1018.9 34.2 Q997.3 33.4 980.1 36.2 l4.5 7.8" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M172 495.9 Q164.7 501.2 157.9 505.8 l-3.7 5.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-400.3 554.5 Q-400.3 559.8 -407.9 569.2" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M838.2 444.7 Q844.7 449.2 858 449 l4.4 5.1" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M1260.9 64.9 Q1250.3 72.2 1247.5 74.1 l-0.1 7.5" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<path d="M-300.3 642.2 Q-298.1 651.5 -298.9 658.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.65"/>
<ellipse cx="-503.8" cy="-126" rx="3.9" ry="1.3" fill="#4d403e" opacity="0.5"/>
<path d="M-468.9 275 q1 -5 2.4 -6 M-467.9 275 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1189.3" cy="-136.3" rx="4.4" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M617.1 305.7 q1 -5 2.4 -6 M618.1 305.7 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-362.5" cy="327.3" rx="3" ry="1.8" fill="#4d403e" opacity="0.5"/>
<circle cx="1295.2" cy="-96.4" r="1.8" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="761" cy="454.2" rx="3.5" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-314.3" cy="95.1" r="1.3" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="884.5" cy="41.8" rx="4" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-502.2" cy="173.7" rx="4.5" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="298.1" cy="28.3" rx="2.2" ry="1.7" fill="#4d403e" opacity="0.5"/>
<path d="M14.5 459.2 q1 -5 2.4 -6 M15.5 459.2 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1108.1" cy="461.9" rx="4.2" ry="1.2" fill="#4d403e" opacity="0.5"/>
<circle cx="85.3" cy="147.5" r="1.7" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="282.1" cy="568.9" rx="3.9" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-155.4" cy="385" rx="2.4" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-391.2" cy="476.8" rx="3.5" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="144.9" cy="228.9" rx="2.5" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1248" cy="128.3" rx="3.4" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1287.1" cy="329.1" rx="4.1" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-139.7" cy="-23.4" rx="3.2" ry="1.2" fill="#4d403e" opacity="0.5"/>
<circle cx="1169.9" cy="512" r="1.3" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="103.6" cy="203.1" rx="3.7" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-63.8" cy="180.9" rx="4.2" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-146.3" cy="98.9" rx="14" ry="2.7" fill="#181214" opacity="0.35"/>
<ellipse cx="153.9" cy="-62" rx="4.1" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="750.2" cy="120.7" rx="3.4" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="452.1" cy="482.1" rx="3.6" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="984.6" cy="-72.2" rx="2.6" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="190.1" cy="490.9" rx="3.6" ry="2.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-140" cy="9.3" rx="4" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="767.5" cy="358.9" rx="4.2" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="875.2" cy="49.2" rx="4.4" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-380" cy="161.1" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="684.3" cy="112.6" rx="3.1" ry="2.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-274.1" cy="670.7" rx="2.5" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-174" cy="664.8" rx="4.4" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-509.9" cy="323.3" rx="3.9" ry="1.4" fill="#4d403e" opacity="0.5"/>
<path d="M-268.3 142.3 q1 -5 2.4 -6 M-267.3 142.3 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="981.8" cy="333.1" rx="3.6" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="827.3" cy="707.8" rx="2.9" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M-445.5 694.7 q1 -5 2.4 -6 M-444.5 694.7 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1052.5" cy="315.4" rx="2.7" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="691.4" cy="541.4" rx="3.5" ry="1.1" fill="#4d403e" opacity="0.5"/>
<path d="M679.6 425.9 q1 -5 2.4 -6 M680.6 425.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1272.4" cy="522" rx="3.4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-298.6" cy="37.9" rx="3.1" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1036" cy="621.5" rx="2.6" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="222.5" cy="57" rx="11.9" ry="2.9" fill="#181214" opacity="0.35"/>
<circle cx="-495.9" cy="140.9" r="2" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="468.3" cy="375.8" rx="2.9" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-478.6" cy="171" r="1.1" fill="#ffb02a" opacity="0.8"/>
<circle cx="1112.2" cy="457.7" r="1.7" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-55.5" cy="445.6" rx="3.1" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="96.4" cy="249" rx="2.6" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-0.2" cy="675.9" rx="8.2" ry="2.7" fill="#181214" opacity="0.35"/>
<path d="M-111.7 394.9 q1 -5 2.4 -6 M-110.7 394.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="682.4" cy="108.4" rx="3.5" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M1063.3 419.7 q1 -5 2.4 -6 M1064.3 419.7 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="111.7" cy="-8.8" rx="2.6" ry="1.9" fill="#4d403e" opacity="0.5"/>
<circle cx="1228.6" cy="167.7" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="270.2" cy="284.2" rx="4.3" ry="2.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-0.6" cy="212.3" rx="3.9" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-254.5" cy="404.5" rx="2.5" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="902.8" cy="702" rx="13.3" ry="2.8" fill="#181214" opacity="0.35"/>
<circle cx="-198.2" cy="-71.8" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="712.6" cy="-0.1" rx="3.7" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1264.7" cy="-50.5" rx="2.6" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="536.5" cy="407.7" rx="3.5" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="995.7" cy="562" rx="4.2" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1290.8" cy="43.6" rx="3.9" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-75.9" cy="165.8" rx="3.5" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="135.5" cy="534.9" rx="3.5" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-182.1" cy="649.2" rx="3.2" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="1103.7" cy="438.1" r="1.4" fill="#ffb02a" opacity="0.8"/>
<circle cx="-323.9" cy="172.4" r="1.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-118.5" cy="474.6" rx="3.1" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-116.2" cy="441.2" rx="4.3" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-297.9" cy="584.3" rx="4.3" ry="1.4" fill="#4d403e" opacity="0.5"/>
<path d="M110.5 493.8 q1 -5 2.4 -6 M111.5 493.8 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M662.2 105.5 q1 -5 2.4 -6 M663.2 105.5 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="1107.8" cy="-48.4" r="1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="511.1" cy="641.8" rx="4.5" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1083.9" cy="236.3" rx="3.6" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="873.9" cy="504.6" rx="3.7" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="853.9" cy="325.9" rx="3.2" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="539.9" cy="-34.3" rx="11.6" ry="4" fill="#181214" opacity="0.35"/>
<circle cx="-252" cy="-49.6" r="1.6" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-357" cy="327.8" rx="4.2" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-184.4" cy="14.8" rx="2.3" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="555.9" cy="385.5" rx="2.9" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="434.4" cy="609" rx="3" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1273.3" cy="500" rx="2.8" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="286.3" cy="134.7" rx="3.7" ry="1.4" fill="#4d403e" opacity="0.5"/>
<path d="M1164.7 319.2 q1 -5 2.4 -6 M1165.7 319.2 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="806.6" cy="-72.5" rx="2.6" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1108.3" cy="566.7" rx="3.6" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1170.5" cy="465.9" rx="14.2" ry="4.1" fill="#181214" opacity="0.35"/>
<ellipse cx="-110.2" cy="565.8" rx="14.2" ry="3.5" fill="#181214" opacity="0.35"/>
<circle cx="781.2" cy="658.4" r="1.3" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="754" cy="345.2" rx="2.6" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="111.5" cy="604.1" rx="4" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-43.5" cy="641.5" rx="4.5" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-448.6" cy="509.8" rx="4.4" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-132.7" cy="570.1" rx="3.9" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M748 -91.4 q1 -5 2.4 -6 M749 -91.4 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-495.2" cy="532.5" rx="2.6" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="845.7" cy="559.9" rx="2.9" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1268.2" cy="485.4" rx="2" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="672.6" cy="672.4" rx="4.4" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M28.3 384 q1 -5 2.4 -6 M29.3 384 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-371.5" cy="675.4" rx="10.8" ry="3.3" fill="#181214" opacity="0.35"/>
<circle cx="482.1" cy="349" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="1145.1" cy="-149.9" rx="3.5" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="482.9" cy="228.7" rx="3.2" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-443.8" cy="236.7" rx="2.8" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="456.8" cy="62.7" rx="2.8" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-512.9" cy="86.8" rx="4.5" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1108.6" cy="114.3" rx="3.3" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1124.8" cy="193.4" rx="3.4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="466" cy="74.3" rx="2.8" ry="2.1" fill="#4d403e" opacity="0.5"/>
<path d="M-223.8 75.1 q1 -5 2.4 -6 M-222.8 75.1 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="985.8" cy="-132.5" rx="3.2" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M-518.4 446 q1 -5 2.4 -6 M-517.4 446 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M639.3 373 q1 -5 2.4 -6 M640.3 373 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="531" cy="629.1" rx="2.1" ry="2.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="900.4" cy="616.1" rx="3.5" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="495.4" cy="661" r="1.2" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="901.2" cy="426.6" rx="3.2" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="506.2" cy="248" rx="3.3" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M-90.4 -133.9 q1 -5 2.4 -6 M-89.4 -133.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="758.2" cy="367.8" rx="12.6" ry="3.5" fill="#181214" opacity="0.35"/>
<ellipse cx="593.6" cy="320.9" rx="3" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-469.4" cy="-125.1" rx="4.3" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M1307.9 -120.3 q1 -5 2.4 -6 M1308.9 -120.3 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="414.5" cy="279.7" rx="3" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M944.2 271.7 q1 -5 2.4 -6 M945.2 271.7 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-326.1 186.5 q1 -5 2.4 -6 M-325.1 186.5 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-492.4" cy="-117.1" rx="2.7" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="503.1" cy="542.1" r="2" fill="#ffb02a" opacity="0.8"/>
<circle cx="-411.8" cy="392.4" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="894.3" cy="156.8" rx="2.7" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M-388.8 664.2 q1 -5 2.4 -6 M-387.8 664.2 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M652.4 369.1 q1 -5 2.4 -6 M653.4 369.1 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1208.4 128.6 q1 -5 2.4 -6 M1209.4 128.6 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-422.1" cy="28.7" rx="2.8" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1003.7" cy="352.8" rx="4.1" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-178.7" cy="572.7" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-22.5" cy="257.2" rx="3.5" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1263.4" cy="346.5" rx="4.1" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="33.5" cy="439.1" rx="2.9" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="745.9" cy="249.9" rx="2.1" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="606.3" cy="-60.9" rx="2.4" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1139.3" cy="-33.7" rx="2.9" ry="1.6" fill="#4d403e" opacity="0.5"/>
<circle cx="1064.5" cy="537.4" r="1.9" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="1311.2" cy="-120.9" rx="2.7" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="95.2" cy="217.1" rx="4.5" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-256" cy="651.6" rx="2.9" ry="2.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="792.2" cy="520.6" rx="3.6" ry="1.6" fill="#4d403e" opacity="0.5"/>
<ellipse cx="475" cy="267" rx="3.9" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="566.4" cy="572.8" rx="3.1" ry="1.6" fill="#4d403e" opacity="0.5"/>
<ellipse cx="741" cy="57" rx="4.4" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-464.5" cy="459.8" rx="3.6" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1312.8" cy="703" rx="3.4" ry="1.4" fill="#4d403e" opacity="0.5"/>
<circle cx="-490.3" cy="438.4" r="2.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="108.4" cy="107.9" rx="2.2" ry="1.9" fill="#4d403e" opacity="0.5"/>
<path d="M749.3 -46.8 q1 -5 2.4 -6 M750.3 -46.8 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="756.7" cy="97.2" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="270" cy="293.9" rx="4" ry="1.4" fill="#4d403e" opacity="0.5"/>
<ellipse cx="188.1" cy="190.4" rx="4.2" ry="1.4" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1015.7" cy="34" rx="3.8" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-345.4" cy="494.1" rx="3" ry="2.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1177.5" cy="30.8" rx="2.6" ry="1.6" fill="#4d403e" opacity="0.5"/>
<path d="M1150.4 555.5 q1 -5 2.4 -6 M1151.4 555.5 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="920.3" cy="250.8" rx="14.5" ry="3.7" fill="#181214" opacity="0.35"/>
<ellipse cx="-80.5" cy="-58.8" rx="3.5" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M-42.3 380.4 q1 -5 2.4 -6 M-41.3 380.4 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-196.2" cy="12.3" rx="4.4" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-113.4" cy="42.3" rx="2.6" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1035.3" cy="15.1" rx="2.3" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-263.7" cy="669.3" rx="4.5" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M280.5 695.1 q1 -5 2.4 -6 M281.5 695.1 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="330.8" cy="521.1" rx="2.6" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-4.1" cy="600.2" r="1.3" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="209.8" cy="-96.7" rx="11.4" ry="3.4" fill="#181214" opacity="0.35"/>
<ellipse cx="139.8" cy="-80" rx="4.3" ry="1.1" fill="#4d403e" opacity="0.5"/>
<circle cx="1042.7" cy="568.4" r="2.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="519.9" cy="-38.5" rx="3.7" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="369.7" cy="566.1" rx="3.2" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-362.5" cy="-5.6" rx="3.8" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="829.8" cy="642.9" rx="2.6" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-205.6" cy="243.3" rx="4.3" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="88.3" cy="179.7" rx="14.2" ry="3.4" fill="#181214" opacity="0.35"/>
<circle cx="-444.7" cy="-66.7" r="2.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="685.7" cy="-144.5" rx="14.2" ry="4.3" fill="#181214" opacity="0.35"/>
<ellipse cx="336.2" cy="255.9" rx="2.5" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-404.3" cy="535.4" rx="2.8" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="311.4" cy="179.2" rx="3.2" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M44.7 699.6 q1 -5 2.4 -6 M45.7 699.6 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="658.2" cy="630.5" rx="2.5" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-394.4" cy="685.2" rx="4.3" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="940.7" cy="689.5" rx="3.2" ry="1.4" fill="#4d403e" opacity="0.5"/>
<ellipse cx="303.6" cy="121" rx="2.9" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="601" cy="-99.7" r="1.2" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-291" cy="78.9" rx="3.6" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="881.4" cy="660.5" rx="3.1" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-233.6" cy="522.6" rx="3.9" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="403.3" cy="-37" rx="3" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="862.6" cy="-143" rx="2.2" ry="2.2" fill="#4d403e" opacity="0.5"/>
<circle cx="866.8" cy="608.5" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-303.5" cy="334.2" rx="2.9" ry="1" fill="#4d403e" opacity="0.5"/>
<circle cx="-65.6" cy="609" r="1.9" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="865.1" cy="410.2" rx="3.9" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="874.8" cy="520.5" r="1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="730.7" cy="148.7" rx="4" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="507" cy="309.3" rx="3.9" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1173.4" cy="375.2" rx="3.3" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-293.5" cy="-96.6" rx="4.1" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1165.4" cy="539.9" rx="12.3" ry="3.6" fill="#181214" opacity="0.35"/>
<ellipse cx="808.3" cy="-25.1" rx="3.7" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="598.2" cy="184" rx="3.9" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="863.3" cy="340" rx="2.8" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="587.9" cy="405.4" rx="3.3" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-117.1" cy="441.4" rx="3.7" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="689.7" cy="98.8" rx="2.4" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="370.5" cy="167.4" rx="2.5" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-200.8" cy="419.4" rx="2.6" ry="1.5" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="826.2" cy="320.9" r="1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="1110.5" cy="661.5" rx="3.4" ry="1.4" fill="#4d403e" opacity="0.5"/>
<ellipse cx="555" cy="324.5" rx="2.2" ry="2.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="39.4" cy="619.5" rx="14.6" ry="3.7" fill="#181214" opacity="0.35"/>
<ellipse cx="1253.7" cy="390.9" rx="3.2" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="816.7" cy="692" rx="2.6" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="223.3" cy="617.2" rx="10.5" ry="4.5" fill="#181214" opacity="0.35"/>
<ellipse cx="218.2" cy="145" rx="3.6" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1079.1" cy="462.9" rx="2.3" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1135.3" cy="337.4" rx="3.4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="25.7" cy="161.1" rx="3.3" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="315.8" cy="87.1" rx="4.3" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-3.8" cy="5" rx="2.3" ry="1.7" fill="#4d403e" opacity="0.5"/>
<path d="M345.6 561.3 q1 -5 2.4 -6 M346.6 561.3 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="941.4" cy="521.3" rx="2.5" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-233.2" cy="667.2" rx="3.1" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-313.6" cy="-87.9" rx="2.9" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="-234.8" cy="293.1" r="1.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-59.9" cy="579.9" rx="3.3" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="84" cy="531" rx="3.7" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="15.5" cy="149.8" rx="2.7" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-324" cy="127.4" rx="3.8" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="251.6" cy="496.5" rx="2.8" ry="1.1" fill="#4d403e" opacity="0.5"/>
<circle cx="164.7" cy="549.5" r="1.4" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="12.3" cy="360.1" rx="2.9" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="515.1" cy="352.7" rx="4.2" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="557.9" cy="373.1" rx="2.6" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="941.4" cy="148.5" rx="3.4" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="584.1" cy="541.5" rx="2.8" ry="2.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="433.6" cy="468.2" rx="4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1287.3" cy="52.4" rx="4.3" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-387.2" cy="258.4" rx="3.4" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M378.4 170 q1 -5 2.4 -6 M379.4 170 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="186.1" cy="400.1" rx="3.1" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1000.4" cy="-37.3" rx="3.2" ry="2.1" fill="#4d403e" opacity="0.5"/>
<circle cx="-25.5" cy="-53.6" r="1.6" fill="#ffb02a" opacity="0.8"/>
<path d="M1246.4 274 q1 -5 2.4 -6 M1247.4 274 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="925.1" cy="434.9" rx="3.3" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-298.1" cy="661.3" rx="3.9" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1061.1" cy="301.2" rx="2.5" ry="1.6" fill="#4d403e" opacity="0.5"/>
<ellipse cx="643.3" cy="386" rx="4.3" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-212.7" cy="120" rx="3.4" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="418" cy="660.1" rx="4.1" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-373.2" cy="-76.3" rx="4" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="543.5" cy="254" rx="2.2" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="586.4" cy="431.9" rx="4.6" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="655.7" cy="246.7" rx="3.5" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="71.3" cy="353.7" rx="2" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1003.9" cy="655.3" rx="4.2" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-295.2" cy="540" rx="2.7" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1062.8" cy="-128.7" rx="13.4" ry="4.6" fill="#181214" opacity="0.35"/>
<ellipse cx="-477.3" cy="274.8" rx="2.5" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<circle cx="77.7" cy="623.8" r="1.7" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="170.4" cy="228.2" rx="2.7" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="306.1" cy="82.9" rx="2.4" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-109.7" cy="481.4" rx="3.4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-422.4" cy="499" rx="3.4" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-372" cy="-114.9" rx="2.2" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="786.1" cy="453.8" rx="3.2" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="67.6" cy="537.3" rx="3.4" ry="1.9" fill="#4d403e" opacity="0.5"/>
<circle cx="1065.6" cy="521.7" r="1.8" fill="#ffb02a" opacity="0.8"/>
<circle cx="-311.8" cy="277.6" r="1.3" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="783.2" cy="65.6" rx="3.7" ry="2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-198.1" cy="509" rx="4" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="778.3" cy="-24.5" rx="9.2" ry="4.2" fill="#181214" opacity="0.35"/>
<path d="M-222.8 594.6 q1 -5 2.4 -6 M-221.8 594.6 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="447.2" cy="557.9" r="1.9" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-516.7" cy="-47.1" rx="3.7" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="843.3" cy="491.6" rx="3.6" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="631.6" cy="136.4" rx="2.1" ry="1.5" fill="#4d403e" opacity="0.5"/>
<path d="M128 225.9 q1 -5 2.4 -6 M129 225.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M635 359.9 q1 -5 2.4 -6 M636 359.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1106.5" cy="-105.7" rx="2.3" ry="2" fill="#4d403e" opacity="0.5"/>
<circle cx="985.4" cy="323.7" r="1.1" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="1169.8" cy="608.1" rx="3.4" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-211.6" cy="581.3" rx="2.9" ry="1.5" fill="#4d403e" opacity="0.5"/>
<path d="M328.9 5.9 q1 -5 2.4 -6 M329.9 5.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="67.6" cy="-104" rx="2.6" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-418.3" cy="3.9" rx="4.1" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1001.3" cy="417.5" rx="3.7" ry="2.2" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1185.3" cy="462.6" rx="2.5" ry="1.7" fill="#4d403e" opacity="0.5"/>
<ellipse cx="162.3" cy="693.3" rx="3.5" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-316.5" cy="-84.3" rx="3.1" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="357.3" cy="656.3" rx="4.4" ry="1.6" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-226.6" cy="350.1" rx="2.3" ry="1.4" fill="#4d403e" opacity="0.5"/>
<path d="M-281.7 436.5 q1 -5 2.4 -6 M-280.7 436.5 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="17" cy="97.6" rx="4.1" ry="1.1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="236.5" cy="80.4" rx="3.2" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="1025.6" cy="399.4" rx="3.4" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="185" cy="10.6" rx="2.3" ry="1.6" fill="#4d403e" opacity="0.5"/>
<path d="M-281.6 -27.3 q1 -5 2.4 -6 M-280.6 -27.3 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M741.5 582.9 q1 -5 2.4 -6 M742.5 582.9 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="-366.2" cy="107.9" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="752.8" cy="492.9" rx="4.3" ry="1.5" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-408.1" cy="176.3" rx="2.6" ry="1.4" fill="#4d403e" opacity="0.5"/>
<ellipse cx="595.8" cy="-42.3" rx="11.2" ry="4.2" fill="#181214" opacity="0.35"/>
<ellipse cx="-206.3" cy="203.1" rx="2.6" ry="2.3" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="39.8" cy="-65.2" rx="2.6" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="62" cy="457.1" rx="2.7" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="150.7" cy="530.9" rx="3.8" ry="1.9" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-157.5" cy="-63.7" rx="4" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="177.3" cy="-47.9" rx="2.2" ry="2.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="-410.7" cy="-114.4" rx="2.3" ry="1.8" fill="#4d403e" opacity="0.5"/>
<circle cx="-308.3" cy="107.3" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="1264.2" cy="-8.5" rx="3.1" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="431.8" cy="240.3" rx="4.4" ry="1.5" fill="#4d403e" opacity="0.5"/>
<circle cx="1046.2" cy="-88.1" r="1.9" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-508.3" cy="494.6" rx="11.6" ry="3.3" fill="#181214" opacity="0.35"/>
<ellipse cx="784.7" cy="355.5" rx="2.9" ry="2.1" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-314.4" cy="-69.4" rx="2.9" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="381.2" cy="518" rx="4.3" ry="1.9" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-140.5" cy="441.8" rx="4.3" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="525" cy="372.7" rx="3" ry="2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1240.6" cy="308.3" rx="2.6" ry="2.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="891.8" cy="608.4" rx="3.1" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="1209.8" cy="8.6" rx="3" ry="1.3" fill="#4d403e" opacity="0.5"/>
<ellipse cx="459.4" cy="83" rx="2.3" ry="1" fill="#4d403e" opacity="0.5"/>
<ellipse cx="374" cy="670" rx="2.5" ry="1.2" fill="#4d403e" opacity="0.5"/>
<ellipse cx="847.3" cy="684.6" rx="4" ry="1.6" fill="#4d403e" opacity="0.5"/>
<ellipse cx="824.9" cy="217.4" rx="4.4" ry="1.7" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-156.1" cy="270.4" rx="3.7" ry="1.7" fill="#4d403e" opacity="0.5"/>
<circle cx="407.4" cy="381.8" r="1.8" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="-133.9" cy="71.4" rx="2.2" ry="1.8" fill="#4d403e" opacity="0.5"/>
<ellipse cx="216.4" cy="335.6" rx="3.6" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M567.1 15.6 q1 -5 2.4 -6 M568.1 15.6 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="-168.4" cy="-54.1" r="1.5" fill="#ffb02a" opacity="0.8"/>
<ellipse cx="84.5" cy="707.8" rx="4.6" ry="1.4" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<path d="M280.1 440.1 q1 -5 2.4 -6 M281.1 440.1 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M740.3 560.4 q1 -5 2.4 -6 M741.3 560.4 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-232.1" cy="-35.4" rx="3.4" ry="1.8" fill="#2f2422" stroke="#181214" stroke-width="0.8" opacity="0.9"/>
<ellipse cx="-75.5" cy="-139.5" rx="3.1" ry="2.2" fill="#4d403e" opacity="0.5"/>
<circle cx="-316.1" cy="563.6" r="1.9" fill="#ffb02a" opacity="0.8"/>
<path d="M82.9 253.5 q1 -5 2.4 -6 M83.9 253.5 q3 -3 5 -3.4" fill="none" stroke="#181214" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="852" cy="576" rx="175" ry="95" fill="#ff3a10" opacity="0.1"/>
<ellipse cx="880" cy="290" rx="95" ry="55" fill="#ff3a10" opacity="0.1"/>
<ellipse cx="880" cy="290" rx="62" ry="36" fill="#ff3a10" opacity="0.1"/>
<ellipse cx="1010" cy="120" rx="70" ry="90" fill="#ff3a10" opacity="0.1"/>
<ellipse cx="-198.9" cy="0.3" rx="40.3" ry="15.7" fill="#0a0508" opacity="0.3508082673419267"/>
<ellipse cx="299.4" cy="30.7" rx="28.9" ry="6" fill="#0a0508" opacity="0.44730258476920426"/>
<ellipse cx="821.3" cy="28" rx="29.1" ry="15.9" fill="#0a0508" opacity="0.4722260543145239"/>
<ellipse cx="-12.6" cy="170.8" rx="22" ry="14.3" fill="#0a0508" opacity="0.40602568811737"/>
<ellipse cx="402.5" cy="7.3" rx="36" ry="15.9" fill="#0a0508" opacity="0.45274537997320297"/>
<ellipse cx="1069.5" cy="222.6" rx="31.1" ry="15" fill="#0a0508" opacity="0.4134169482626021"/>
<ellipse cx="-85.6" cy="547.2" rx="49.3" ry="11.3" fill="#0a0508" opacity="0.3917663240339607"/>
<ellipse cx="1016.2" cy="204.7" rx="33.4" ry="16.3" fill="#0a0508" opacity="0.42881917404010894"/>
<ellipse cx="901.2" cy="19" rx="23.3" ry="13.5" fill="#0a0508" opacity="0.4464686079416424"/>
<ellipse cx="-267.9" cy="40.6" rx="42.9" ry="11.4" fill="#0a0508" opacity="0.31590676861815153"/>
<ellipse cx="209.4" cy="647.9" rx="49.6" ry="8.4" fill="#0a0508" opacity="0.3030539888422936"/>
<ellipse cx="1016.7" cy="245.1" rx="27.5" ry="11.5" fill="#0a0508" opacity="0.450879123294726"/>
<ellipse cx="-92.4" cy="296" rx="39.2" ry="6" fill="#0a0508" opacity="0.3051410746295005"/>
<ellipse cx="-121.8" cy="438.9" rx="39.1" ry="9.1" fill="#0a0508" opacity="0.313733891909942"/>
<ellipse cx="-139.2" cy="633.5" rx="41.5" ry="10" fill="#0a0508" opacity="0.3969715438783169"/>
<ellipse cx="900.9" cy="351.6" rx="28.2" ry="11.2" fill="#0a0508" opacity="0.3748932669404894"/>
<ellipse cx="-210.1" cy="338.7" rx="27.9" ry="10.2" fill="#0a0508" opacity="0.3755286529660225"/>
<ellipse cx="-201.5" cy="257.4" rx="14.3" ry="7.4" fill="#0a0508" opacity="0.4434904042165726"/>
<ellipse cx="949" cy="655.4" rx="47" ry="10" fill="#0a0508" opacity="0.4434640602674335"/>
<ellipse cx="-92.4" cy="143.9" rx="25.1" ry="5.7" fill="#0a0508" opacity="0.4006411171052605"/>
<ellipse cx="-259.9" cy="640.6" rx="46.8" ry="5.2" fill="#0a0508" opacity="0.3201002332381904"/>
<ellipse cx="-111.4" cy="277.1" rx="42.1" ry="6.3" fill="#0a0508" opacity="0.307638808619231"/>
<ellipse cx="936.3" cy="473.4" rx="55.8" ry="18" fill="#4a4345" opacity="0.2664964986592531"/>
<ellipse cx="232.1" cy="98" rx="45.9" ry="18.2" fill="#4a4345" opacity="0.28750608216971163"/>
<ellipse cx="416.3" cy="48.7" rx="46.4" ry="14.1" fill="#4a4345" opacity="0.18569725513458252"/>
<ellipse cx="-323.3" cy="386.5" rx="74" ry="21.5" fill="#6f6769" opacity="0.30353830028325324"/>
<ellipse cx="-310" cy="228" rx="41.8" ry="15.3" fill="#6f6769" opacity="0.2778763845935464"/>
<ellipse cx="-196.3" cy="430.8" rx="56.6" ry="18.9" fill="#6f6769" opacity="0.18317451875656843"/>
<ellipse cx="103.2" cy="247" rx="57.4" ry="15.8" fill="#6f6769" opacity="0.27358737755566837"/>
<ellipse cx="-35.9" cy="303.4" rx="45.9" ry="20.1" fill="#6f6769" opacity="0.22914211597293616"/>
<ellipse cx="1140" cy="68.9" rx="63.8" ry="8.9" fill="#6f6769" opacity="0.2483789101243019"/>
<ellipse cx="1058.8" cy="644.1" rx="69.7" ry="13.1" fill="#4a4345" opacity="0.16081787891685964"/>
<ellipse cx="416.9" cy="368.7" rx="38.3" ry="12.9" fill="#6f6769" opacity="0.2685730723664165"/>
<ellipse cx="180.7" cy="498.9" rx="40.6" ry="16.7" fill="#4a4345" opacity="0.19214138373732567"/>
<ellipse cx="-29.3" cy="418" rx="29.1" ry="16.5" fill="#4a4345" opacity="0.3074130028113723"/>
<ellipse cx="66.5" cy="250.2" rx="72.2" ry="9.6" fill="#4a4345" opacity="0.1793215714395046"/>
<ellipse cx="839.8" cy="478.9" rx="37.7" ry="8.4" fill="#4a4345" opacity="0.22844172179698946"/>
<ellipse cx="767.5" cy="355.2" rx="47.6" ry="7.6" fill="#6f6769" opacity="0.23085710503160956"/>
<ellipse cx="970.9" cy="15.5" rx="26.6" ry="21.4" fill="#4a4345" opacity="0.29043564420193435"/>
<ellipse cx="628.3" cy="415.8" rx="40.7" ry="16.4" fill="#6f6769" opacity="0.20140242870897054"/>
<ellipse cx="861" cy="345.5" rx="52.2" ry="10" fill="#4a4345" opacity="0.18252800341695546"/>
<ellipse cx="706.5" cy="498.6" rx="33.2" ry="13.3" fill="#4a4345" opacity="0.1939624211192131"/>
<ellipse cx="627.8" cy="522.2" rx="52.2" ry="7.4" fill="#6f6769" opacity="0.20895920529961587"/>
<ellipse cx="129.7" cy="332.2" rx="29.1" ry="11.3" fill="#4a4345" opacity="0.21562550332397223"/>
<ellipse cx="370.1" cy="172.3" rx="27.7" ry="18.9" fill="#4a4345" opacity="0.19027300890535118"/>
<ellipse cx="20.9" cy="504.7" rx="34.3" ry="13.4" fill="#4a4345" opacity="0.22340238928794862"/>
<ellipse cx="323.3" cy="151.8" rx="65.4" ry="7.7" fill="#6f6769" opacity="0.2073901602625847"/>
<ellipse cx="-64.1" cy="659.2" rx="43.5" ry="9.9" fill="#6f6769" opacity="0.19558327332139017"/>
<ellipse cx="523.8" cy="651.7" rx="40.9" ry="11.4" fill="#4a4345" opacity="0.26885883782058956"/>
<ellipse cx="438" cy="507.9" rx="52.7" ry="22.5" fill="#6f6769" opacity="0.18040067438036203"/>
<ellipse cx="260.6" cy="465.5" rx="55.9" ry="13.7" fill="#4a4345" opacity="0.30300542779266837"/>
<ellipse cx="383.1" cy="194.5" rx="71.1" ry="22.8" fill="#6f6769" opacity="0.3000131681188941"/>
<ellipse cx="-284.9" cy="17" rx="27.5" ry="9.9" fill="#4a4345" opacity="0.2710281519964337"/>
<ellipse cx="1225" cy="650" rx="24" ry="11.3" fill="#4a4345" opacity="0.2649177186563611"/>
<ellipse cx="1188.9" cy="185.8" rx="30.6" ry="18.2" fill="#4a4345" opacity="0.22884827461093665"/>
<ellipse cx="939.9" cy="394.8" rx="50" ry="12.6" fill="#4a4345" opacity="0.16525756381452084"/>
<ellipse cx="673.9" cy="252.7" rx="38.7" ry="11" fill="#6f6769" opacity="0.2663960286602378"/>
<ellipse cx="-258.7" cy="-3.9" rx="50.5" ry="21" fill="#4a4345" opacity="0.25761524103581906"/>
<ellipse cx="442.5" cy="142.4" rx="47" ry="17.1" fill="#4a4345" opacity="0.26241072788834574"/>
<ellipse cx="460.6" cy="12.8" rx="70.5" ry="20.4" fill="#4a4345" opacity="0.21933917108923198"/>
<ellipse cx="-208" cy="456.9" rx="35.2" ry="20.3" fill="#6f6769" opacity="0.24051720011979344"/>
<ellipse cx="-69.1" cy="653.6" rx="38" ry="15.4" fill="#6f6769" opacity="0.1838785896077752"/>
<ellipse cx="690.2" cy="393.1" rx="67.4" ry="20.8" fill="#4a4345" opacity="0.18851382825523616"/>
<ellipse cx="92.9" cy="422.8" rx="60" ry="17.2" fill="#4a4345" opacity="0.20476308066397905"/>
<ellipse cx="880.4" cy="293.8" rx="72.3" ry="18.1" fill="#4a4345" opacity="0.18053572539240123"/>
<ellipse cx="677.2" cy="299.3" rx="71" ry="21.6" fill="#4a4345" opacity="0.22382927775382996"/>
<ellipse cx="909.7" cy="342.9" rx="29.1" ry="15.9" fill="#4a4345" opacity="0.27580931041389706"/>
<ellipse cx="123.7" cy="497.1" rx="24.6" ry="15" fill="#6f6769" opacity="0.18739349365234376"/>
<ellipse cx="127.1" cy="537.7" rx="11.3" ry="7.9" fill="#8a807f" opacity="0.32"/>
<ellipse cx="140.6" cy="540.8" rx="12.6" ry="6.8" fill="#8a807f" opacity="0.32"/>
<ellipse cx="40.7" cy="532.1" rx="22.1" ry="6.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="143.6" cy="481.6" rx="13.9" ry="8.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="117.2" cy="486.6" rx="12.8" ry="7.1" fill="#8a807f" opacity="0.32"/>
<ellipse cx="219.7" cy="341.8" rx="10.3" ry="6.8" fill="#8a807f" opacity="0.32"/>
<ellipse cx="167.4" cy="502.3" rx="22.4" ry="5.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="220.2" cy="233.5" rx="19.4" ry="6.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="213.6" cy="400.8" rx="14.9" ry="5.6" fill="#8a807f" opacity="0.32"/>
<ellipse cx="164.7" cy="169.6" rx="14.1" ry="6.6" fill="#8a807f" opacity="0.32"/>
<ellipse cx="163.4" cy="356.9" rx="10.3" ry="5.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="215.4" cy="441.8" rx="19.7" ry="8" fill="#8a807f" opacity="0.32"/>
<ellipse cx="161.6" cy="155.8" rx="18.5" ry="5.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="164.5" cy="426.2" rx="9.5" ry="7.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="217.7" cy="458.7" rx="17.3" ry="6.1" fill="#8a807f" opacity="0.32"/>
<ellipse cx="160.2" cy="229.4" rx="19.7" ry="6.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="297.5" cy="125.4" rx="21.9" ry="6.9" fill="#8a807f" opacity="0.32"/>
<ellipse cx="280.6" cy="179.6" rx="22.5" ry="5.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="460.2" cy="119" rx="22.9" ry="8.1" fill="#8a807f" opacity="0.32"/>
<ellipse cx="381" cy="179.2" rx="21.4" ry="5.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="235.1" cy="119.8" rx="20.3" ry="4.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="214.5" cy="179.1" rx="15" ry="5.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="255.1" cy="180.2" rx="21.8" ry="6.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="429.9" cy="176.5" rx="17.1" ry="9" fill="#8a807f" opacity="0.32"/>
<ellipse cx="235.3" cy="126.6" rx="19.5" ry="5.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="441.1" cy="209.7" rx="16.2" ry="8.1" fill="#8a807f" opacity="0.32"/>
<ellipse cx="445.7" cy="314.7" rx="14.4" ry="8.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="492.2" cy="200.3" rx="11.7" ry="4.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="445.9" cy="478.2" rx="18.3" ry="8.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="497.1" cy="452.6" rx="22.6" ry="4.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="441.6" cy="172.2" rx="19.1" ry="6.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="445.3" cy="398.3" rx="15.1" ry="4.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="444.6" cy="219.9" rx="22.2" ry="7.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="499.4" cy="422.9" rx="22.1" ry="6.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="443" cy="348.1" rx="15.7" ry="5.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="441.7" cy="381.1" rx="11.1" ry="7.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="679.8" cy="478.9" rx="17.9" ry="6.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="529.9" cy="540.2" rx="10.8" ry="4.9" fill="#8a807f" opacity="0.32"/>
<ellipse cx="608" cy="537.4" rx="9.3" ry="5.6" fill="#8a807f" opacity="0.32"/>
<ellipse cx="691.1" cy="538.7" rx="21" ry="8.6" fill="#8a807f" opacity="0.32"/>
<ellipse cx="638.9" cy="487.4" rx="16.2" ry="4.9" fill="#8a807f" opacity="0.32"/>
<ellipse cx="634.4" cy="483" rx="11.6" ry="4.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="471.3" cy="537" rx="11.7" ry="4.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="635.3" cy="485.9" rx="11" ry="8.8" fill="#8a807f" opacity="0.32"/>
<ellipse cx="681" cy="315.2" rx="21.7" ry="5.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="738.6" cy="292.6" rx="15.8" ry="6.1" fill="#8a807f" opacity="0.32"/>
<ellipse cx="733.8" cy="284.8" rx="17.1" ry="6.3" fill="#8a807f" opacity="0.32"/>
<ellipse cx="740.6" cy="290.8" rx="12.1" ry="4.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="682.8" cy="486.1" rx="12.2" ry="8.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="687.1" cy="383.2" rx="11.5" ry="4.7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="682.5" cy="340.2" rx="10.9" ry="5.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="739.8" cy="235.6" rx="10.7" ry="8.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="686.8" cy="460" rx="16" ry="5.8" fill="#8a807f" opacity="0.32"/>
<ellipse cx="738" cy="444.7" rx="12.2" ry="7.6" fill="#8a807f" opacity="0.32"/>
<ellipse cx="772.1" cy="160.4" rx="14.3" ry="5.5" fill="#8a807f" opacity="0.32"/>
<ellipse cx="822.1" cy="212.9" rx="14.8" ry="5.2" fill="#8a807f" opacity="0.32"/>
<ellipse cx="840" cy="212.9" rx="14.3" ry="7" fill="#8a807f" opacity="0.32"/>
<ellipse cx="834.5" cy="167.6" rx="20.8" ry="6.4" fill="#8a807f" opacity="0.32"/>
<ellipse cx="755.1" cy="220.6" rx="16.1" ry="7.8" fill="#8a807f" opacity="0.32"/>
<path d="M-700 532.4L-692 532.1L-684 532.1L-675.9 532.7L-667.9 533.7L-659.9 534.8L-651.9 535.4L-643.9 535.3L-635.9 534.7L-627.8 534L-619.8 533.7L-611.8 533.8L-603.8 534.1L-595.8 534.1L-587.7 533.6L-579.7 532.5L-571.7 531.3L-563.7 530.4L-555.7 530.1L-547.6 530.5L-539.6 531.1L-531.6 531.4L-523.6 531.3L-515.6 530.9L-507.6 530.6L-499.5 530.8L-491.5 531.6L-483.5 532.7L-475.5 533.6L-467.5 534L-459.4 533.6L-451.4 532.9L-443.4 532.4L-435.4 532.4L-427.4 532.8L-419.4 533.2L-411.3 533.2L-403.3 532.7L-395.3 531.7L-387.3 530.9L-379.3 530.6L-371.2 530.9L-363.2 531.8L-355.2 532.6L-347.2 533L-339.2 532.9L-331.1 532.7L-323.1 532.7L-315.1 533.2L-307.1 534.2L-299.1 535.2L-291.1 535.8L-283 535.6L-275 534.9L-267 534L-259 533.4L-251 533.3L-242.9 533.5L-234.9 533.6L-226.9 533.2L-218.9 532.3L-210.9 531.1L-202.9 530.3L-194.8 530.1L-186.8 530.6L-178.8 531.4L-170.8 531.9L-162.8 532L-154.7 531.7L-146.7 531.4L-138.7 531.5L-130.7 532.1L-122.7 533L-114.6 533.9L-106.6 534.1L-98.6 533.6L-90.6 532.8L-82.6 532L-74.6 531.7L-66.5 531.9L-58.5 532.3L-50.5 532.4L-42.5 532L-34.5 531.3L-26.4 530.5L-18.4 530.2L-10.4 530.7L-2.4 531.7L5.6 532.7L13.6 533.4L21.7 533.5L29.7 533.3L37.7 533.2L45.7 533.6L53.7 534.4L61.8 535.3L69.8 535.9L77.8 535.7L85.8 534.9L93.8 533.8L101.9 533L109.9 532.8L117.9 532.9L125.9 533.1L133.9 532.9L141.9 532.2L150 531.2L158 530.5L166.6 530.3L174.5 530.1L183.1 528.4L191.5 524.8L199 519L204.6 511.4L208.1 503L209.8 494.5L210.4 486.6L211.2 478L212.4 470L213.1 462L213 454L212.8 446L213.2 438L214.3 430L215.5 422L215.9 414L215.1 406L214 398L213.3 390L213.3 382L213.6 374L213.2 366L212 358L210.7 350L210.2 342L210.8 334L211.8 326L212.4 318L212.2 310L211.7 302L211.8 294L212.7 286L213.8 278L214.1 270L213.4 262L212.2 254L211.4 246L211.5 238L212 230L212 222L211.2 214L210.3 206L210.1 198L211 190L212.4 182L213.4 174.6L213.8 171.7L213.9 171L213.5 171.5L212.6 172.6L211.4 173.5L210.9 173.8L211.7 173.7L214.7 173.6L222 173.3L230 172.4L238 171.3L246 170.4L254 170.1L262 170.5L270 171.2L278 171.9L286 172.1L294 171.8L302 171.4L310 171.4L318 172L326 172.9L334 173.7L342 174.1L350 173.8L358 172.9L366 172.1L374 171.7L382 171.8L390 172.2L398 172.4L406 172.1L414 171.4L422 170.6L430 170.2L438 170.5L445.4 171.4L448.5 172.4L449.2 173.3L448.6 173.5L447.4 172.6L447.8 170.7L447.8 170.4L448.5 171.4L449.5 174.6L450.5 182L450.6 190L449.6 198L448.3 206L447.6 214L447.7 222L447.9 230L447.6 238L446.6 246L445.5 254L445.3 262L446.1 270L447.2 278L447.8 286L447.6 294L447.1 302L447.1 310L447.8 318L448.6 326L448.7 334L447.7 342L446.4 350L445.6 358L445.7 366L446.3 374L446.3 382L445.7 390L445 398L445.1 406L446.2 414L447.7 422L448.7 430L448.8 438L448.5 446L448.5 454L449.3 462L450.1 470L450.3 478L449.4 486.6L448.9 494.7L450.1 503.6L453.6 512.5L460.3 519.7L468 525.6L476.4 529.8L485.2 532.1L493.4 532.7L502 532.4L510 531.6L518 531L526 530.8L534 531.4L542 532.3L550 533.3L558 533.7L566 533.6L574 533.1L582 532.6L590 532.6L598 533L606 533.5L614 533.7L622 533.2L630 532.1L638 531L646 530.3L654 530.2L662 530.6L670 531.1L678 531.3L686.6 531.1L694.6 530.2L703 528.1L711.2 524.2L718.5 518.5L724.3 511.2L728.2 503.1L730.5 494.6L731.3 486.6L731.1 478L730.5 470L730.1 462L730.8 454L732.1 446L733.4 438L733.7 430L733.1 422L732.6 414L732.7 406L733.3 398L733.8 390L733.3 382L732.1 374L731 366L730.9 358L731.6 350L732.5 342L732.7 334L732.4 326L732.1 318L732.8 310L734.1 302L735.3 294L735.6 286L734.9 278L734 270L733.7 262L733.9 254L734.1 246L733.4 238L732 230L730.7 222L730.2 214.6L730.6 211.3L731.3 210.1L731.5 210.2L731 211L730.3 211.6L730.2 211.5L731.3 211L734.6 210.4L741.8 210.2L749.7 210.6L757.5 211.6L765.4 212.8L773.2 213.8L781 214.1L788.9 214L796.7 213.7L804.6 213.7L812.4 214.2L820.2 214.9L828.1 215.5L835.9 215.6L843.8 214.9L851.6 213.9L859.4 212.8L867.3 212.2L875.1 212.2L883 212.5L890.8 212.7L898.6 212.6L906.5 212L914.3 211.3L922.2 210.8L930 211L930 166.5L922.2 165.9L914.3 165.8L906.5 166.3L898.6 167L890.8 167.5L883 167.5L875.1 167.2L867.3 166.9L859.4 167.1L851.6 167.8L843.8 168.9L835.9 169.9L828.1 170.3L820.2 170.2L812.4 169.5L804.6 168.8L796.7 168.5L788.9 168.5L781 168.8L773.2 168.9L765.4 168.4L757.5 167.3L749.7 166.1L741.8 165.2L733.3 164.9L724.9 165.7L715.7 168.1L706.7 172.3L698.6 178.6L692.2 186.7L687.9 195.6L685.6 204.8L685.1 213.3L686.2 222L687.7 230L688.7 238L688.8 246L688.5 254L688.5 262L689.3 270L690.1 278L690.3 286L689.4 294L688 302L687 310L687 318L687.4 326L687.5 334L686.9 342L686 350L685.8 358L686.5 366L687.8 374L688.6 382L688.5 390L687.8 398L687.4 406L687.7 414L688.3 422L688.4 430L687.4 438L686 446L685 454L685 462L685.6 470L686.1 478L685.8 485.3L685.3 488.2L685 488.7L685.4 487.9L686.5 486.5L687.9 485.4L688.7 485L688.1 485.1L685.3 485.5L678 485.9L670 486.1L662 485.7L654 485.2L646 484.9L638 485.1L630 486L622 487.2L614 488.1L606 488.5L598 488.2L590 487.7L582 487.4L574 487.6L566 488.1L558 488.6L550 488.6L542 488L534 487.1L526 486.1L518 485.7L510 486L502 486.7L494.6 487.4L491.5 487.4L490.6 487.2L491.1 487.1L492.3 487.7L492.8 489L493.7 489.1L494.6 488.2L495.3 485.3L495.6 478L494.9 470L494 462L493.7 454L493.9 446L494.1 438L493.4 430L492 422L490.7 414L490.2 406L490.7 398L491.5 390L491.7 382L491.2 374L490.9 366L491.3 358L492.5 350L493.6 342L494 334L493.3 326L492.4 318L492.1 310L492.5 302L492.9 294L492.6 286L491.6 278L490.6 270L490.4 262L491.2 254L492.4 246L493.1 238L493 230L492.8 222L493.2 214L494.3 206L495.5 198L495.9 190L495.1 182L494 173.3L492.8 165.1L490.5 156.2L486.7 147.3L479.4 140.6L471.8 134.8L463.4 130.8L454.8 128.4L446.6 127.1L438 125.9L430 125.1L422 125L414 125.5L406 126.3L398 126.9L390 127.1L382 126.8L374 126.4L366 126.4L358 127L350 127.9L342 128.7L334 128.9L326 128.4L318 127.5L310 126.7L302 126.3L294 126.4L286 126.8L278 127L270 126.7L262 126L254 125.2L246 125L238 125.4L230 126.4L222 127.5L213.4 128.3L205.3 129L196.7 131.1L188.3 134.9L180.7 140.7L174.9 148.3L171.1 156.7L168.9 165.3L167.8 173.4L166.4 182L165.2 190L165 198L165.8 206L166.7 214L167 222L166.6 230L166.3 238L166.7 246L167.8 254L168.7 262L168.8 270L167.9 278L166.8 286L166.4 294L166.7 302L167.1 310L166.8 318L165.9 326L165 334L165.1 342L166.2 350L167.5 358L168.3 366L168.2 374L168 382L168.4 390L169.5 398L170.5 406L170.6 414L169.6 422L168.3 430L167.6 438L167.7 446L167.9 454L167.6 462L166.6 470L165.5 478L165.3 485.3L165.6 488.2L166 489L166.6 488.6L167.6 487.6L168.7 486.8L169.1 486.3L168.3 486.1L165.3 485.7L158 485.2L150 485.5L141.9 486.3L133.9 487.2L125.9 487.8L117.9 487.9L109.9 487.7L101.9 487.6L93.8 488L85.8 488.8L77.8 489.9L69.8 490.6L61.8 490.6L53.7 489.9L45.7 489L37.7 488.3L29.7 488L21.7 488.2L13.6 488.3L5.6 488.1L-2.4 487.3L-10.4 486.2L-18.4 485.2L-26.4 484.9L-34.5 485.3L-42.5 486.1L-50.5 486.8L-58.5 487.1L-66.5 486.8L-74.6 486.5L-82.6 486.4L-90.6 486.9L-98.6 487.7L-106.6 488.6L-114.6 488.9L-122.7 488.5L-130.7 487.7L-138.7 486.8L-146.7 486.3L-154.7 486.4L-162.8 486.7L-170.8 487L-178.8 486.8L-186.8 486.1L-194.8 485.3L-202.9 485L-210.9 485.3L-218.9 486.2L-226.9 487.4L-234.9 488.2L-242.9 488.5L-251 488.3L-259 488.1L-267 488.4L-275 489L-283 489.9L-291.1 490.6L-299.1 490.5L-307.1 489.8L-315.1 488.7L-323.1 487.8L-331.1 487.4L-339.2 487.5L-347.2 487.8L-355.2 487.7L-363.2 487.2L-371.2 486.3L-379.3 485.5L-387.3 485.2L-395.3 485.7L-403.3 486.6L-411.3 487.5L-419.4 487.9L-427.4 487.8L-435.4 487.3L-443.4 487.1L-451.4 487.2L-459.4 487.9L-467.5 488.5L-475.5 488.7L-483.5 488.3L-491.5 487.3L-499.5 486.3L-507.6 485.6L-515.6 485.5L-523.6 485.9L-531.6 486.3L-539.6 486.3L-547.6 485.9L-555.7 485.3L-563.7 485L-571.7 485.4L-579.7 486.4L-587.7 487.6L-595.8 488.6L-603.8 489L-611.8 488.9L-619.8 488.6L-627.8 488.5L-635.9 489L-643.9 489.7L-651.9 490.2L-659.9 490.2L-667.9 489.5L-675.9 488.3L-684 487.3L-692 486.8L-700 486.9Z" fill="#0f0709"/>
<path d="M-700 529.3L-692 529L-684 529L-675.9 529.6L-667.9 530.6L-659.9 531.7L-651.9 532.3L-643.9 532.2L-635.9 531.6L-627.8 530.9L-619.8 530.6L-611.8 530.7L-603.8 531L-595.8 531L-587.7 530.5L-579.7 529.4L-571.7 528.2L-563.7 527.3L-555.7 527L-547.6 527.4L-539.6 528L-531.6 528.3L-523.6 528.2L-515.6 527.8L-507.6 527.5L-499.5 527.7L-491.5 528.5L-483.5 529.6L-475.5 530.5L-467.5 530.9L-459.4 530.5L-451.4 529.8L-443.4 529.3L-435.4 529.3L-427.4 529.7L-419.4 530.1L-411.3 530.1L-403.3 529.6L-395.3 528.6L-387.3 527.8L-379.3 527.5L-371.2 527.8L-363.2 528.7L-355.2 529.5L-347.2 529.9L-339.2 529.8L-331.1 529.6L-323.1 529.6L-315.1 530.1L-307.1 531.1L-299.1 532.1L-291.1 532.7L-283 532.5L-275 531.8L-267 530.9L-259 530.3L-251 530.2L-242.9 530.4L-234.9 530.5L-226.9 530.1L-218.9 529.2L-210.9 528L-202.9 527.2L-194.8 527L-186.8 527.5L-178.8 528.3L-170.8 528.8L-162.8 528.9L-154.7 528.6L-146.7 528.3L-138.7 528.4L-130.7 529L-122.7 529.9L-114.6 530.8L-106.6 531L-98.6 530.5L-90.6 529.7L-82.6 528.9L-74.6 528.6L-66.5 528.8L-58.5 529.2L-50.5 529.3L-42.5 528.9L-34.5 528.2L-26.4 527.4L-18.4 527.1L-10.4 527.6L-2.4 528.6L5.6 529.6L13.6 530.3L21.7 530.4L29.7 530.2L37.7 530.1L45.7 530.5L53.7 531.3L61.8 532.2L69.8 532.8L77.8 532.6L85.8 531.8L93.8 530.7L101.9 529.9L109.9 529.7L117.9 529.8L125.9 530L133.9 529.8L141.9 529.1L150 528.1L158 527.4L166.5 527.2L174.1 527L182.2 525.5L189.9 522.1L196.8 516.8L202 509.8L205.2 502.1L206.7 494.1L207.3 486.5L208.1 478L209.3 470L210 462L209.9 454L209.7 446L210.1 438L211.2 430L212.4 422L212.8 414L212 406L210.9 398L210.2 390L210.2 382L210.5 374L210.1 366L208.9 358L207.6 350L207.1 342L207.7 334L208.7 326L209.3 318L209.1 310L208.6 302L208.7 294L209.6 286L210.7 278L211 270L210.3 262L209.1 254L208.3 246L208.4 238L208.9 230L208.9 222L208.1 214L207.2 206L207 198L207.9 190L209.3 182L210.3 174.6L210.7 171.3L210.9 170L210.9 169.9L210.4 170.4L209.8 170.8L210 170.9L211.3 170.7L214.6 170.5L222 170.2L230 169.3L238 168.2L246 167.3L254 167L262 167.4L270 168.1L278 168.8L286 169L294 168.7L302 168.3L310 168.3L318 168.9L326 169.8L334 170.6L342 171L350 170.7L358 169.8L366 169L374 168.6L382 168.7L390 169.1L398 169.3L406 169L414 168.3L422 167.5L430 167.1L438 167.4L445.5 168.3L448.9 169.4L450.2 170.4L450.1 170.8L449.5 170.5L450.4 169.1L450.7 169.4L451.6 171L452.6 174.5L453.6 182L453.7 190L452.7 198L451.4 206L450.7 214L450.8 222L451 230L450.7 238L449.7 246L448.6 254L448.4 262L449.2 270L450.3 278L450.9 286L450.7 294L450.2 302L450.2 310L450.9 318L451.7 326L451.8 334L450.8 342L449.5 350L448.7 358L448.8 366L449.4 374L449.4 382L448.8 390L448.1 398L448.2 406L449.3 414L450.8 422L451.8 430L451.9 438L451.6 446L451.6 454L452.4 462L453.2 470L453.4 478L452.5 486.5L452 494.2L453 502.7L456.3 510.9L462.5 517.5L469.6 523L477.4 526.8L485.6 529L493.5 529.6L502 529.3L510 528.5L518 527.9L526 527.7L534 528.3L542 529.2L550 530.2L558 530.6L566 530.5L574 530L582 529.5L590 529.5L598 529.9L606 530.4L614 530.6L622 530.1L630 529L638 527.9L646 527.2L654 527.1L662 527.5L670 528L678 528.2L686.5 528L694.1 527.2L702 525.1L709.6 521.6L716.3 516.3L721.6 509.6L725.3 502.1L727.4 494.2L728.2 486.5L728 478L727.4 470L727 462L727.7 454L729 446L730.3 438L730.6 430L730 422L729.5 414L729.6 406L730.2 398L730.7 390L730.2 382L729 374L727.9 366L727.8 358L728.5 350L729.4 342L729.6 334L729.3 326L729 318L729.7 310L731 302L732.2 294L732.5 286L731.8 278L730.9 270L730.6 262L730.8 254L731 246L730.3 238L728.9 230L727.6 222L727.1 214.5L727.6 210.8L728.3 209.1L728.8 208.6L728.8 208.8L728.7 208.9L729.2 208.6L730.9 207.9L734.5 207.3L741.8 207.1L749.7 207.5L757.5 208.5L765.4 209.7L773.2 210.7L781 211L788.9 210.9L796.7 210.6L804.6 210.6L812.4 211.1L820.2 211.8L828.1 212.4L835.9 212.5L843.8 211.8L851.6 210.8L859.4 209.7L867.3 209.1L875.1 209.1L883 209.4L890.8 209.6L898.6 209.5L906.5 208.9L914.3 208.2L922.2 207.7L930 207.9L930 169.6L922.2 169L914.3 168.9L906.5 169.4L898.6 170.1L890.8 170.6L883 170.6L875.1 170.3L867.3 170L859.4 170.2L851.6 170.9L843.8 172L835.9 173L828.1 173.4L820.2 173.3L812.4 172.6L804.6 171.9L796.7 171.6L788.9 171.6L781 171.9L773.2 172L765.4 171.5L757.5 170.4L749.7 169.2L741.8 168.3L733.4 168L725.3 168.8L716.7 171L708.3 175L700.8 180.8L694.9 188.3L690.8 196.6L688.6 205.3L688.2 213.4L689.3 222L690.8 230L691.8 238L691.9 246L691.6 254L691.6 262L692.4 270L693.2 278L693.4 286L692.5 294L691.1 302L690.1 310L690.1 318L690.5 326L690.6 334L690 342L689.1 350L688.9 358L689.6 366L690.9 374L691.7 382L691.6 390L690.9 398L690.5 406L690.8 414L691.4 422L691.5 430L690.5 438L689.1 446L688.1 454L688.1 462L688.7 470L689.2 478L688.9 485.4L688.4 488.6L688 489.7L688 489.5L688.7 488.7L689.5 488L689.6 487.9L688.6 488.2L685.4 488.6L678 489L670 489.2L662 488.8L654 488.3L646 488L638 488.2L630 489.1L622 490.3L614 491.2L606 491.6L598 491.3L590 490.8L582 490.5L574 490.7L566 491.2L558 491.7L550 491.7L542 491.1L534 490.2L526 489.2L518 488.8L510 489.1L502 489.8L494.5 490.5L491.1 490.5L489.6 490.1L489.5 489.8L490.1 489.9L490.1 490.6L490.8 490.1L491.5 488.6L492.2 485.4L492.5 478L491.8 470L490.9 462L490.6 454L490.8 446L491 438L490.3 430L488.9 422L487.6 414L487.1 406L487.6 398L488.4 390L488.6 382L488.1 374L487.8 366L488.2 358L489.4 350L490.5 342L490.9 334L490.2 326L489.3 318L489 310L489.4 302L489.8 294L489.5 286L488.5 278L487.5 270L487.3 262L488.1 254L489.3 246L490 238L489.9 230L489.7 222L490.1 214L491.2 206L492.4 198L492.8 190L492 182L490.9 173.4L489.7 165.5L487.6 157.1L484 148.9L477.2 142.8L470.2 137.4L462.4 133.8L454.3 131.4L446.5 130.2L438 129L430 128.2L422 128.1L414 128.6L406 129.4L398 130L390 130.2L382 129.9L374 129.5L366 129.5L358 130.1L350 131L342 131.8L334 132L326 131.5L318 130.6L310 129.8L302 129.4L294 129.5L286 129.9L278 130.1L270 129.8L262 129.1L254 128.3L246 128.1L238 128.5L230 129.5L222 130.6L213.5 131.4L205.8 132.1L197.7 134L189.9 137.5L182.9 142.9L177.6 149.9L174 157.7L172 165.7L170.9 173.5L169.5 182L168.3 190L168.1 198L168.9 206L169.8 214L170.1 222L169.7 230L169.4 238L169.8 246L170.9 254L171.8 262L171.9 270L171 278L169.9 286L169.5 294L169.8 302L170.2 310L169.9 318L169 326L168.1 334L168.2 342L169.3 350L170.6 358L171.4 366L171.3 374L171.1 382L171.5 390L172.6 398L173.6 406L173.7 414L172.7 422L171.4 430L170.7 438L170.8 446L171 454L170.7 462L169.7 470L168.6 478L168.4 485.4L168.7 488.6L168.9 490L169.3 490.2L169.8 489.8L170.3 489.4L170.1 489.3L168.7 489.1L165.4 488.8L158 488.3L150 488.6L141.9 489.4L133.9 490.3L125.9 490.9L117.9 491L109.9 490.8L101.9 490.7L93.8 491.1L85.8 491.9L77.8 493L69.8 493.7L61.8 493.7L53.7 493L45.7 492.1L37.7 491.4L29.7 491.1L21.7 491.3L13.6 491.4L5.6 491.2L-2.4 490.4L-10.4 489.3L-18.4 488.3L-26.4 488L-34.5 488.4L-42.5 489.2L-50.5 489.9L-58.5 490.2L-66.5 489.9L-74.6 489.6L-82.6 489.5L-90.6 490L-98.6 490.8L-106.6 491.7L-114.6 492L-122.7 491.6L-130.7 490.8L-138.7 489.9L-146.7 489.4L-154.7 489.5L-162.8 489.8L-170.8 490.1L-178.8 489.9L-186.8 489.2L-194.8 488.4L-202.9 488.1L-210.9 488.4L-218.9 489.3L-226.9 490.5L-234.9 491.3L-242.9 491.6L-251 491.4L-259 491.2L-267 491.5L-275 492.1L-283 493L-291.1 493.7L-299.1 493.6L-307.1 492.9L-315.1 491.8L-323.1 490.9L-331.1 490.5L-339.2 490.6L-347.2 490.9L-355.2 490.8L-363.2 490.3L-371.2 489.4L-379.3 488.6L-387.3 488.3L-395.3 488.8L-403.3 489.7L-411.3 490.6L-419.4 491L-427.4 490.9L-435.4 490.4L-443.4 490.2L-451.4 490.3L-459.4 491L-467.5 491.6L-475.5 491.8L-483.5 491.4L-491.5 490.4L-499.5 489.4L-507.6 488.7L-515.6 488.6L-523.6 489L-531.6 489.4L-539.6 489.4L-547.6 489L-555.7 488.4L-563.7 488.1L-571.7 488.5L-579.7 489.5L-587.7 490.7L-595.8 491.7L-603.8 492.1L-611.8 492L-619.8 491.7L-627.8 491.6L-635.9 492.1L-643.9 492.8L-651.9 493.3L-659.9 493.3L-667.9 492.6L-675.9 491.4L-684 490.4L-692 489.9L-700 490Z" fill="#6a5049"/>
<path d="M-700 526.2L-692 525.9L-684 525.9L-675.9 526.5L-667.9 527.5L-659.9 528.6L-651.9 529.2L-643.9 529.1L-635.9 528.5L-627.8 527.8L-619.8 527.5L-611.8 527.6L-603.8 527.9L-595.8 527.9L-587.7 527.4L-579.7 526.3L-571.7 525.1L-563.7 524.2L-555.7 523.9L-547.6 524.3L-539.6 524.9L-531.6 525.2L-523.6 525.1L-515.6 524.7L-507.6 524.4L-499.5 524.6L-491.5 525.4L-483.5 526.5L-475.5 527.4L-467.5 527.8L-459.4 527.4L-451.4 526.7L-443.4 526.2L-435.4 526.2L-427.4 526.6L-419.4 527L-411.3 527L-403.3 526.5L-395.3 525.5L-387.3 524.7L-379.3 524.4L-371.2 524.7L-363.2 525.6L-355.2 526.4L-347.2 526.8L-339.2 526.7L-331.1 526.5L-323.1 526.5L-315.1 527L-307.1 528L-299.1 529L-291.1 529.6L-283 529.4L-275 528.7L-267 527.8L-259 527.2L-251 527.1L-242.9 527.3L-234.9 527.4L-226.9 527L-218.9 526.1L-210.9 524.9L-202.9 524.1L-194.8 523.9L-186.8 524.4L-178.8 525.2L-170.8 525.7L-162.8 525.8L-154.7 525.5L-146.7 525.2L-138.7 525.3L-130.7 525.9L-122.7 526.8L-114.6 527.7L-106.6 527.9L-98.6 527.4L-90.6 526.6L-82.6 525.8L-74.6 525.5L-66.5 525.7L-58.5 526.1L-50.5 526.2L-42.5 525.8L-34.5 525.1L-26.4 524.3L-18.4 524L-10.4 524.5L-2.4 525.5L5.6 526.5L13.6 527.2L21.7 527.3L29.7 527.1L37.7 527L45.7 527.4L53.7 528.2L61.8 529.1L69.8 529.7L77.8 529.5L85.8 528.7L93.8 527.6L101.9 526.8L109.9 526.6L117.9 526.7L125.9 526.9L133.9 526.7L141.9 526L150 525L158 524.3L166.4 524.1L173.7 523.9L181.2 522.5L188.3 519.5L194.6 514.6L199.3 508.2L202.2 501.1L203.7 493.6L204.2 486.4L205 478L206.2 470L206.9 462L206.8 454L206.6 446L207 438L208.1 430L209.3 422L209.7 414L208.9 406L207.8 398L207.1 390L207.1 382L207.4 374L207 366L205.8 358L204.5 350L204 342L204.6 334L205.6 326L206.2 318L206 310L205.5 302L205.6 294L206.5 286L207.6 278L207.9 270L207.2 262L206 254L205.2 246L205.3 238L205.8 230L205.8 222L205 214L204.1 206L203.9 198L204.8 190L206.2 182L207.2 174.5L207.6 170.8L208 169L208.2 168.3L208.2 168.2L208.2 168.2L209 167.9L210.8 167.6L214.5 167.4L222 167.1L230 166.2L238 165.1L246 164.2L254 163.9L262 164.3L270 165L278 165.7L286 165.9L294 165.6L302 165.2L310 165.2L318 165.8L326 166.7L334 167.5L342 167.9L350 167.6L358 166.7L366 165.9L374 165.5L382 165.6L390 166L398 166.2L406 165.9L414 165.2L422 164.4L430 164L438 164.3L445.6 165.2L449.4 166.3L451.2 167.5L451.7 168.2L451.7 168.3L453.1 167.5L453.6 168.5L454.6 170.5L455.7 174.4L456.7 182L456.8 190L455.8 198L454.5 206L453.8 214L453.9 222L454.1 230L453.8 238L452.8 246L451.7 254L451.5 262L452.3 270L453.4 278L454 286L453.8 294L453.3 302L453.3 310L454 318L454.8 326L454.9 334L453.9 342L452.6 350L451.8 358L451.9 366L452.5 374L452.5 382L451.9 390L451.2 398L451.3 406L452.4 414L453.9 422L454.9 430L455 438L454.7 446L454.7 454L455.5 462L456.3 470L456.5 478L455.6 486.4L455.1 493.8L456 501.7L458.9 509.3L464.7 515.3L471.2 520.3L478.4 523.9L486 525.9L493.5 526.5L502 526.2L510 525.4L518 524.8L526 524.6L534 525.2L542 526.1L550 527.1L558 527.5L566 527.4L574 526.9L582 526.4L590 526.4L598 526.8L606 527.3L614 527.5L622 527L630 525.9L638 524.8L646 524.1L654 524L662 524.4L670 524.9L678 525.1L686.4 524.9L693.7 524.1L701.1 522.2L708 518.9L714.1 514.1L719 508L722.3 501.1L724.3 493.7L725.1 486.4L724.9 478L724.3 470L723.9 462L724.6 454L725.9 446L727.2 438L727.5 430L726.9 422L726.4 414L726.5 406L727.1 398L727.6 390L727.1 382L725.9 374L724.8 366L724.7 358L725.4 350L726.3 342L726.5 334L726.2 326L725.9 318L726.6 310L727.9 302L729.1 294L729.4 286L728.7 278L727.8 270L727.5 262L727.7 254L727.9 246L727.2 238L725.8 230L724.5 222L724 214.4L724.5 210.4L725.4 208.1L726.2 207L726.6 206.6L727.1 206.3L728.2 205.6L730.4 204.8L734.4 204.2L741.8 204L749.7 204.4L757.5 205.4L765.4 206.6L773.2 207.6L781 207.9L788.9 207.8L796.7 207.5L804.6 207.5L812.4 208L820.2 208.7L828.1 209.3L835.9 209.4L843.8 208.7L851.6 207.7L859.4 206.6L867.3 206L875.1 206L883 206.3L890.8 206.5L898.6 206.4L906.5 205.8L914.3 205.1L922.2 204.6L930 204.8L930 172.7L922.2 172.1L914.3 172L906.5 172.5L898.6 173.2L890.8 173.7L883 173.7L875.1 173.4L867.3 173.1L859.4 173.3L851.6 174L843.8 175.1L835.9 176.1L828.1 176.5L820.2 176.4L812.4 175.7L804.6 175L796.7 174.7L788.9 174.7L781 175L773.2 175.1L765.4 174.6L757.5 173.5L749.7 172.3L741.8 171.4L733.5 171.1L725.7 171.9L717.7 174L709.9 177.6L703 183L697.5 189.9L693.8 197.6L691.7 205.7L691.3 213.5L692.4 222L693.9 230L694.9 238L695 246L694.7 254L694.7 262L695.5 270L696.3 278L696.5 286L695.6 294L694.2 302L693.2 310L693.2 318L693.6 326L693.7 334L693.1 342L692.2 350L692 358L692.7 366L694 374L694.8 382L694.7 390L694 398L693.6 406L693.9 414L694.5 422L694.6 430L693.6 438L692.2 446L691.2 454L691.2 462L691.8 470L692.3 478L692 485.5L691.5 489L690.9 490.6L690.7 491.1L690.8 490.8L691.1 490.7L690.6 490.8L689 491.3L685.5 491.7L678 492.1L670 492.3L662 491.9L654 491.4L646 491.1L638 491.3L630 492.2L622 493.4L614 494.3L606 494.7L598 494.4L590 493.9L582 493.6L574 493.8L566 494.3L558 494.8L550 494.8L542 494.2L534 493.3L526 492.3L518 491.9L510 492.2L502 492.9L494.5 493.6L490.7 493.6L488.7 493L487.9 492.4L487.9 492.1L487.4 492.2L487.9 491L488.5 489L489.1 485.5L489.4 478L488.7 470L487.8 462L487.5 454L487.7 446L487.9 438L487.2 430L485.8 422L484.5 414L484 406L484.5 398L485.3 390L485.5 382L485 374L484.7 366L485.1 358L486.3 350L487.4 342L487.8 334L487.1 326L486.2 318L485.9 310L486.3 302L486.7 294L486.4 286L485.4 278L484.4 270L484.2 262L485 254L486.2 246L486.9 238L486.8 230L486.6 222L487 214L488.1 206L489.3 198L489.7 190L488.9 182L487.8 173.5L486.6 165.9L484.7 158.1L481.4 150.5L475 145L468.6 140.1L461.4 136.7L453.9 134.5L446.5 133.2L438 132.1L430 131.3L422 131.2L414 131.7L406 132.5L398 133.1L390 133.3L382 133L374 132.6L366 132.6L358 133.2L350 134.1L342 134.9L334 135.1L326 134.6L318 133.7L310 132.9L302 132.5L294 132.6L286 133L278 133.2L270 132.9L262 132.2L254 131.4L246 131.2L238 131.6L230 132.6L222 133.7L213.6 134.5L206.2 135.2L198.6 136.9L191.5 140.2L185.1 145.1L180.2 151.5L176.9 158.6L175 166.2L174 173.6L172.6 182L171.4 190L171.2 198L172 206L172.9 214L173.2 222L172.8 230L172.5 238L172.9 246L174 254L174.9 262L175 270L174.1 278L173 286L172.6 294L172.9 302L173.3 310L173 318L172.1 326L171.2 334L171.3 342L172.4 350L173.7 358L174.5 366L174.4 374L174.2 382L174.6 390L175.7 398L176.7 406L176.8 414L175.8 422L174.5 430L173.8 438L173.9 446L174.1 454L173.8 462L172.8 470L171.7 478L171.5 485.5L171.7 489.1L171.9 491L171.9 491.8L172 492L171.9 492.1L171.1 492.2L169.1 492.2L165.5 491.9L158 491.4L150 491.7L141.9 492.5L133.9 493.4L125.9 494L117.9 494.1L109.9 493.9L101.9 493.8L93.8 494.2L85.8 495L77.8 496.1L69.8 496.8L61.8 496.8L53.7 496.1L45.7 495.2L37.7 494.5L29.7 494.2L21.7 494.4L13.6 494.5L5.6 494.3L-2.4 493.5L-10.4 492.4L-18.4 491.4L-26.4 491.1L-34.5 491.5L-42.5 492.3L-50.5 493L-58.5 493.3L-66.5 493L-74.6 492.7L-82.6 492.6L-90.6 493.1L-98.6 493.9L-106.6 494.8L-114.6 495.1L-122.7 494.7L-130.7 493.9L-138.7 493L-146.7 492.5L-154.7 492.6L-162.8 492.9L-170.8 493.2L-178.8 493L-186.8 492.3L-194.8 491.5L-202.9 491.2L-210.9 491.5L-218.9 492.4L-226.9 493.6L-234.9 494.4L-242.9 494.7L-251 494.5L-259 494.3L-267 494.6L-275 495.2L-283 496.1L-291.1 496.8L-299.1 496.7L-307.1 496L-315.1 494.9L-323.1 494L-331.1 493.6L-339.2 493.7L-347.2 494L-355.2 493.9L-363.2 493.4L-371.2 492.5L-379.3 491.7L-387.3 491.4L-395.3 491.9L-403.3 492.8L-411.3 493.7L-419.4 494.1L-427.4 494L-435.4 493.5L-443.4 493.3L-451.4 493.4L-459.4 494.1L-467.5 494.7L-475.5 494.9L-483.5 494.5L-491.5 493.5L-499.5 492.5L-507.6 491.8L-515.6 491.7L-523.6 492.1L-531.6 492.5L-539.6 492.5L-547.6 492.1L-555.7 491.5L-563.7 491.2L-571.7 491.6L-579.7 492.6L-587.7 493.8L-595.8 494.8L-603.8 495.2L-611.8 495.1L-619.8 494.8L-627.8 494.7L-635.9 495.2L-643.9 495.9L-651.9 496.4L-659.9 496.4L-667.9 495.7L-675.9 494.5L-684 493.5L-692 493L-700 493.1Z" fill="#a4958d"/>
<ellipse cx="-298.2" cy="510.2" rx="9.7" ry="4.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="-254.5" cy="499.1" rx="14.8" ry="4.3" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="-221.3" cy="501.9" rx="10.2" ry="4" fill="#6a5049" opacity="0.28"/>
<ellipse cx="-187.9" cy="518.1" rx="12.8" ry="5.1" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="-153.5" cy="502.5" rx="9.2" ry="5.2" fill="#6a5049" opacity="0.28"/>
<ellipse cx="-106.9" cy="498.7" rx="12" ry="5.8" fill="#6a5049" opacity="0.28"/>
<ellipse cx="-68.9" cy="515.3" rx="14.3" ry="4.2" fill="#6a5049" opacity="0.28"/>
<ellipse cx="-20.6" cy="513" rx="17" ry="4.4" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="39.7" cy="502.6" rx="17.7" ry="5.2" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="82.4" cy="507.8" rx="12.6" ry="6" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="127.5" cy="499.9" rx="9.6" ry="4.9" fill="#6a5049" opacity="0.28"/>
<ellipse cx="174.9" cy="505.7" rx="10.2" ry="4.1" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="197.6" cy="465.1" rx="10.6" ry="5.5" fill="#6a5049" opacity="0.28"/>
<ellipse cx="179.4" cy="410.9" rx="12.8" ry="5" fill="#6a5049" opacity="0.28"/>
<ellipse cx="182.4" cy="347.8" rx="11.2" ry="3.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="197.7" cy="303.7" rx="17.3" ry="3.5" fill="#6a5049" opacity="0.28"/>
<ellipse cx="183.5" cy="237.5" rx="15.6" ry="3.1" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="196" cy="177.5" rx="14.8" ry="5.5" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="211.2" cy="151.5" rx="15.7" ry="4.8" fill="#6a5049" opacity="0.28"/>
<ellipse cx="272.8" cy="153.6" rx="9.4" ry="3.1" fill="#6a5049" opacity="0.28"/>
<ellipse cx="316.8" cy="157.1" rx="16.8" ry="4.6" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="356.4" cy="138.9" rx="10" ry="3.1" fill="#6a5049" opacity="0.28"/>
<ellipse cx="420.2" cy="138.3" rx="10.4" ry="6" fill="#6a5049" opacity="0.28"/>
<ellipse cx="470.7" cy="151.4" rx="16.6" ry="5.3" fill="#6a5049" opacity="0.28"/>
<ellipse cx="475.7" cy="201.6" rx="14.9" ry="3.4" fill="#6a5049" opacity="0.28"/>
<ellipse cx="458.5" cy="253.3" rx="17.6" ry="4.9" fill="#6a5049" opacity="0.28"/>
<ellipse cx="473.8" cy="296.3" rx="11.3" ry="5.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="460.2" cy="332.7" rx="16" ry="3.4" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="481.3" cy="376.6" rx="12.9" ry="3.9" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="474.6" cy="443.3" rx="11.1" ry="5.2" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="473.5" cy="512.7" rx="16.9" ry="5.9" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="541.5" cy="512.4" rx="9.6" ry="4.3" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="601.1" cy="503.1" rx="14" ry="4.1" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="647.1" cy="520.7" rx="17" ry="4.2" fill="#6a5049" opacity="0.28"/>
<ellipse cx="701.5" cy="515.3" rx="15" ry="5.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="710.1" cy="479" rx="13.4" ry="4.2" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="700.5" cy="434.5" rx="16.5" ry="3.2" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="701.7" cy="381.6" rx="9.8" ry="5.5" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="700.7" cy="330.4" rx="9.9" ry="3.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="716.8" cy="288.4" rx="9.2" ry="3.5" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="715.6" cy="243.2" rx="15.6" ry="4.2" fill="#6a5049" opacity="0.28"/>
<ellipse cx="718.1" cy="210.6" rx="15" ry="5.9" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="737.4" cy="200.2" rx="14.1" ry="4.8" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="796" cy="200.9" rx="11.2" ry="4.6" fill="#c4aaa0" opacity="0.28"/>
<ellipse cx="849.5" cy="186.5" rx="9.3" ry="4.8" fill="#6a5049" opacity="0.28"/>
<ellipse cx="-305" cy="511.2" rx="10.9" ry="3.3" fill="#44302d" opacity="0.2"/>
<ellipse cx="-281.2" cy="520.3" rx="11" ry="2.8" fill="#44302d" opacity="0.2"/>
<ellipse cx="-258.4" cy="502.7" rx="1.8" ry="1.7" fill="#6a5049" opacity="0.7"/>
<ellipse cx="-237.6" cy="521" rx="3.4" ry="1.8" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="-218.4" cy="509.8" rx="3.1" ry="1.7" fill="#6a5049" opacity="0.7"/>
<ellipse cx="-182.8" cy="506.5" rx="3.2" ry="1.6" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="-165.1" cy="518" rx="1.8" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="-146.1" cy="502.3" rx="10" ry="3.1" fill="#44302d" opacity="0.2"/>
<ellipse cx="-111" cy="517.3" rx="2.7" ry="1.6" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="-84.9" cy="506.8" rx="2.8" ry="1.5" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="-50.7" cy="517" rx="2.5" ry="1.4" fill="#6a5049" opacity="0.7"/>
<ellipse cx="-19.8" cy="520.4" rx="2.6" ry="1" fill="#6a5049" opacity="0.7"/>
<ellipse cx="-1.8" cy="513.1" rx="2.2" ry="1.7" fill="#6a5049" opacity="0.7"/>
<ellipse cx="33.2" cy="512.8" rx="5.7" ry="1.2" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="65.2" cy="500.6" rx="2.5" ry="1.4" fill="#6a5049" opacity="0.7"/>
<ellipse cx="91.8" cy="504.3" rx="4.8" ry="1.9" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="122.6" cy="505.8" rx="10.9" ry="2.9" fill="#44302d" opacity="0.2"/>
<ellipse cx="144.6" cy="506.8" rx="4" ry="1.3" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="176.7" cy="518.9" rx="1.6" ry="1.3" fill="#6a5049" opacity="0.7"/>
<ellipse cx="188.3" cy="485.6" rx="10.1" ry="2.6" fill="#44302d" opacity="0.2"/>
<ellipse cx="184.8" cy="451.9" rx="2" ry="1.1" fill="#6a5049" opacity="0.7"/>
<ellipse cx="184.9" cy="421.6" rx="8.9" ry="2.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="181.8" cy="407.4" rx="1.7" ry="1.7" fill="#6a5049" opacity="0.7"/>
<ellipse cx="200.8" cy="373.4" rx="2.2" ry="1.8" fill="#6a5049" opacity="0.7"/>
<ellipse cx="196.5" cy="349" rx="6.5" ry="2.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="200.5" cy="320.4" rx="2.1" ry="1.4" fill="#6a5049" opacity="0.7"/>
<ellipse cx="191.1" cy="294.7" rx="4.1" ry="1.4" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="183.1" cy="268.3" rx="2.4" ry="1.5" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="196.7" cy="243.2" rx="3.2" ry="1.8" fill="#6a5049" opacity="0.7"/>
<ellipse cx="181.7" cy="217.1" rx="6.6" ry="3.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="194.3" cy="183.3" rx="3.2" ry="1.2" fill="#6a5049" opacity="0.7"/>
<ellipse cx="203.2" cy="162.6" rx="3.3" ry="1.3" fill="#6a5049" opacity="0.7"/>
<ellipse cx="224.3" cy="152.3" rx="3.1" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="255.5" cy="154" rx="2.4" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="283.8" cy="140.1" rx="9.1" ry="3.2" fill="#44302d" opacity="0.2"/>
<ellipse cx="298.4" cy="159" rx="3" ry="1.1" fill="#6a5049" opacity="0.7"/>
<ellipse cx="314.5" cy="144.4" rx="6" ry="4.2" fill="#44302d" opacity="0.2"/>
<ellipse cx="328.6" cy="154.8" rx="8.3" ry="2.3" fill="#44302d" opacity="0.2"/>
<ellipse cx="353.1" cy="157.7" rx="4.3" ry="1.9" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="386.7" cy="159.7" rx="2.9" ry="2" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="409.1" cy="142.8" rx="3.5" ry="1.8" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="445" cy="148.1" rx="4.9" ry="1.3" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="460.8" cy="165.4" rx="4" ry="1.4" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="477.4" cy="182.5" rx="2.1" ry="1.3" fill="#6a5049" opacity="0.7"/>
<ellipse cx="469.3" cy="217.4" rx="8.1" ry="3.3" fill="#44302d" opacity="0.2"/>
<ellipse cx="478" cy="237.4" rx="3.6" ry="1.6" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="472" cy="257.5" rx="2.2" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="467.1" cy="283.7" rx="1.7" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="469.6" cy="311.8" rx="8.3" ry="3.9" fill="#44302d" opacity="0.2"/>
<ellipse cx="478.9" cy="336.9" rx="4" ry="1.7" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="468.4" cy="356.6" rx="2" ry="1.3" fill="#6a5049" opacity="0.7"/>
<ellipse cx="472.6" cy="373" rx="8.5" ry="2.9" fill="#44302d" opacity="0.2"/>
<ellipse cx="471.8" cy="405.3" rx="8.7" ry="3.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="468.4" cy="424.2" rx="3.3" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="469.1" cy="457.9" rx="1.9" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="471.4" cy="488.2" rx="11.2" ry="3.5" fill="#44302d" opacity="0.2"/>
<ellipse cx="491.9" cy="518.1" rx="9.6" ry="3.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="509" cy="510.9" rx="3" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="540.7" cy="516.5" rx="7.4" ry="3.2" fill="#44302d" opacity="0.2"/>
<ellipse cx="566.2" cy="515.3" rx="3.5" ry="1.6" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="586.8" cy="503.6" rx="2.6" ry="1.3" fill="#6a5049" opacity="0.7"/>
<ellipse cx="618.5" cy="520.3" rx="2.7" ry="1.9" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="640.4" cy="515.1" rx="5.1" ry="1.5" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="666.5" cy="505.5" rx="3.6" ry="1.3" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="692.9" cy="498.4" rx="2.4" ry="1.6" fill="#6a5049" opacity="0.7"/>
<ellipse cx="716.3" cy="500.8" rx="3" ry="1.7" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="701.8" cy="481.6" rx="6" ry="3.8" fill="#44302d" opacity="0.2"/>
<ellipse cx="702.9" cy="463.1" rx="3" ry="1.4" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="703.1" cy="432.9" rx="4" ry="2.1" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="710.1" cy="407.6" rx="11.1" ry="3.3" fill="#44302d" opacity="0.2"/>
<ellipse cx="715.7" cy="391.6" rx="4.6" ry="1.5" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="711.6" cy="374.2" rx="2.1" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="714.3" cy="341.1" rx="2.9" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="717.3" cy="321.5" rx="8.1" ry="2.8" fill="#44302d" opacity="0.2"/>
<ellipse cx="716.5" cy="289" rx="3.6" ry="2" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="708.2" cy="272.6" rx="2.4" ry="2" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="718.9" cy="243.1" rx="2.3" ry="2" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="720.1" cy="227.1" rx="2.3" ry="2" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="712.7" cy="205.2" rx="6.6" ry="3.4" fill="#44302d" opacity="0.2"/>
<ellipse cx="727.5" cy="186.9" rx="11.9" ry="3.8" fill="#44302d" opacity="0.2"/>
<ellipse cx="751.3" cy="191.7" rx="1.7" ry="1" fill="#6a5049" opacity="0.7"/>
<ellipse cx="773.3" cy="183.1" rx="3.2" ry="1.1" fill="#6a5049" opacity="0.7"/>
<ellipse cx="796.5" cy="188.7" rx="5.6" ry="1.9" fill="#c4aaa0" opacity="0.8"/>
<ellipse cx="812" cy="198.6" rx="2" ry="1.4" fill="#6a5049" opacity="0.7"/>
<ellipse cx="847" cy="180.2" rx="2.6" ry="1.5" fill="#6a5049" opacity="0.7"/>
<ellipse cx="869" cy="196.1" rx="4" ry="1.6" fill="#5f4b48" stroke="#44302d" stroke-width="0.9" opacity="0.95"/>
<ellipse cx="-301.9" cy="485" rx="6.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-302.9" cy="483" rx="6.2" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-258" cy="485.6" rx="7.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-259" cy="483.6" rx="6.1" ry="3.1" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-222.3" cy="486" rx="7.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-223.3" cy="484" rx="4.4" ry="2.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-174" cy="538.8" rx="7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-175" cy="536.8" rx="3.6" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-130.9" cy="537.7" rx="7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-131.9" cy="535.7" rx="4.3" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-100.1" cy="484.1" rx="7.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-101.1" cy="482.1" rx="3.9" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-68.4" cy="484.5" rx="7.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-69.4" cy="482.5" rx="5.2" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="-26.7" cy="537.9" rx="8.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="-27.7" cy="535.9" rx="5.2" ry="2.8" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="11.9" cy="484" rx="8.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="10.9" cy="482" rx="3.5" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="36.8" cy="484.9" rx="8.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="35.8" cy="482.9" rx="5.6" ry="3.1" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="82.6" cy="539.2" rx="8.8" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="81.6" cy="537.2" rx="3.8" ry="3.1" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="125.2" cy="485.6" rx="8.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="124.2" cy="483.6" rx="4.4" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="178.9" cy="537.8" rx="7.2" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="177.9" cy="535.8" rx="4.4" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="216.7" cy="492.2" rx="8.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="215.7" cy="490.2" rx="5.5" ry="2.8" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="165.4" cy="440.2" rx="5.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="164.4" cy="438.2" rx="5.2" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="218.7" cy="412.3" rx="7.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="217.7" cy="410.3" rx="3.4" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="216.8" cy="387.5" rx="5.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="215.8" cy="385.5" rx="4" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="218.6" cy="340.7" rx="7.8" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="217.6" cy="338.7" rx="5.9" ry="2.6" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="163.1" cy="290.3" rx="8.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="162.1" cy="288.3" rx="4.8" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="165.3" cy="240.7" rx="6.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="164.3" cy="238.7" rx="4.4" ry="3.1" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="218.5" cy="205.6" rx="8" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="217.5" cy="203.6" rx="5.1" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="218.9" cy="181.5" rx="8.5" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="217.9" cy="179.5" rx="6.1" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="219.1" cy="124.3" rx="6.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="218.1" cy="122.3" rx="4.8" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="246" cy="178.9" rx="7.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="245" cy="176.9" rx="6.1" ry="2.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="283.3" cy="179.3" rx="6.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="282.3" cy="177.3" rx="5.4" ry="2.8" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="311" cy="179.2" rx="6.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="310" cy="177.2" rx="6.1" ry="2.3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="349.5" cy="126.5" rx="5.5" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="348.5" cy="124.5" rx="3.9" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="399.5" cy="178" rx="6.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="398.5" cy="176" rx="4.1" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="448.2" cy="179.9" rx="7.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="447.2" cy="177.9" rx="3.8" ry="2.3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="496.7" cy="162.1" rx="7.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="495.7" cy="160.1" rx="4.6" ry="2.8" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="444.7" cy="215" rx="8.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="443.7" cy="213" rx="6" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="444" cy="259.8" rx="5.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="443" cy="257.8" rx="5.4" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="444.2" cy="303.8" rx="8.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="443.2" cy="301.8" rx="5.7" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="498.6" cy="332.2" rx="9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="497.6" cy="330.2" rx="3.5" ry="2.4" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="443.3" cy="373" rx="8" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="442.3" cy="371" rx="5.8" ry="2.3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="498.7" cy="421.6" rx="5.7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="497.7" cy="419.6" rx="3.5" ry="2.6" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="497.1" cy="462.8" rx="9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="496.1" cy="460.8" rx="4.4" ry="2.8" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="495.6" cy="488.1" rx="8.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="494.6" cy="486.1" rx="5" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="505.1" cy="484.6" rx="7.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="504.1" cy="482.6" rx="6.1" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="532.7" cy="537.6" rx="6.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="531.7" cy="535.6" rx="5.4" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="555.3" cy="485.7" rx="7.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="554.3" cy="483.7" rx="6.4" ry="3.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="604.8" cy="539.5" rx="6.9" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="603.8" cy="537.5" rx="4.3" ry="2.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="642.9" cy="539.3" rx="8.5" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="641.9" cy="537.3" rx="5.3" ry="3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="679.9" cy="538" rx="7.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="678.9" cy="536" rx="4.4" ry="2.6" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="737.4" cy="483.9" rx="6.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="736.4" cy="481.9" rx="4.4" ry="2.3" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="684.3" cy="459.9" rx="7.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="683.3" cy="457.9" rx="5" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="685" cy="415.2" rx="6.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="684" cy="413.2" rx="4.1" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="683.9" cy="376.3" rx="8.3" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="682.9" cy="374.3" rx="6.3" ry="2.7" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="737.1" cy="328.7" rx="8.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="736.1" cy="326.7" rx="5.9" ry="2.6" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="738.6" cy="300.4" rx="8.1" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="737.6" cy="298.4" rx="5.1" ry="2.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="737.5" cy="261.1" rx="7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="736.5" cy="259.1" rx="4.8" ry="3.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="736.8" cy="230.2" rx="6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="735.8" cy="228.2" rx="5.2" ry="2.5" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="693.4" cy="184.2" rx="8.4" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="692.4" cy="182.2" rx="5" ry="2.9" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="745.5" cy="218.7" rx="6.2" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="744.5" cy="216.7" rx="3.5" ry="3.2" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="775.9" cy="219.6" rx="7" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="774.9" cy="217.6" rx="4.6" ry="2.6" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="827.3" cy="219.3" rx="6.6" ry="2.2" fill="rgba(6,2,6,.32)"/>
<ellipse cx="826.3" cy="217.3" rx="5.4" ry="2.4" fill="#443735" stroke="#0f0709" stroke-width="1.4"/>
<path d="M-700 -80 L566 -80 L566 39.1L566 39.7L554 38.1L542 40.2L530 36.9L518 33.8L506 34.6L494 39.8L482 44.7L470 41.9L458 42.2L446 45.2L434 45.5L422 38.9L410 35.9L398 39.3L386 37L374 35.2L362 36.2L350 42.6L338 43.7L326 42.9L314 42.5L302 45.9L290 45.3L278 39.6L266 35.7L254 38.3L242 37.2L230 34.3L218 34.9L206 42.6L194 44.6L182 41.7L170 41.8L158 44.7L146 45.3L134 38.7L122 35.4L110 38.5L98 38.4L86 35.9L74 36.1L62 41.2L50 46.9L38 41.5L26 40.6L14 41.9L2 43.1L-10 38.5L-22 35.2L-34 37.3L-46 40.3L-58 37.3L-70 36.8L-82 41.7L-94 47.8L-106 44L-118 41.8L-130 43.2L-142 41.8L-154 38L-166 33.1L-178 37.6L-190 40.8L-202 39.6L-214 37.8L-226 42.6L-238 47.9L-250 42.8L-262 40.6L-274 40.8L-286 42.7L-298 35.7L-310 34.4L-322 35.3L-334 41.5L-346 39.6L-358 39.9L-370 43.1L-382 46.9L-394 43.7L-406 38.7L-418 38.8L-430 41.4L-442 36.7L-454 33.1L-466 36.3L-478 41.3L-490 39.7L-502 39.4L-514 44.3L-526 46.8L-538 43.6L-550 39.4L-562 39L-574 39.2L-586 36.4L-598 32.2L-610 37.6L-622 41.4L-634 40.4L-646 39.5L-658 43.4L-670 46.5L-682 43.3L-694 36.7Z" fill="#2f2422" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M614 -80 L1000 -80 L1000 41L1000 39.7L988 40.7L976 42.1L964 39.8L952 33.9L940 33.8L928 40.5L916 40.8L904 38.3L892 40.1L880 47.3L868 46.5L856 39.3L844 39.6L832 40.2L820 40.3L808 34L796 34.7L784 39.1L772 40.8L760 38.4L748 41.1L736 44.6L724 44.5L712 40.9L700 38.3L688 39.3L676 40.2L664 35L652 34L640 38.3L628 41.1L616 39.7Z" fill="#2f2422" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M-690 -15.1 q0.6 24.8 -1.2 49.6" fill="none" stroke="#5f4b48" stroke-width="3.178259700583294" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-666.9 -16.9 q-0.1 29.1 1.9 58.1" fill="none" stroke="#241a19" stroke-width="2.5827440246008337" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-644.5 -22.1 q1.4 28.5 1 57.1" fill="none" stroke="#241a19" stroke-width="1.9210794395301491" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-619.3 -12.7 q-0.1 24.3 1.3 48.7" fill="none" stroke="#5f4b48" stroke-width="3.17563442569226" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-603.1 -24.7 q-1.3 26.7 -1.6 53.3" fill="none" stroke="#241a19" stroke-width="2.0753796006552876" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-571.4 -13.3 q0.8 24.3 -0.2 48.7" fill="none" stroke="#5f4b48" stroke-width="2.5112550370860847" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-550.4 -16.9 q-1.8 25.2 -0.7 50.3" fill="none" stroke="#241a19" stroke-width="2.5634034438524393" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-527.8 -11.7 q-2.3 26.8 -0.1 53.6" fill="none" stroke="#5f4b48" stroke-width="2.182109959004447" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-502 -24.7 q-0.1 29.5 -1.5 59" fill="none" stroke="#5f4b48" stroke-width="2.132014643261209" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-472 -14.8 q-1.3 24.5 -0.8 49" fill="none" stroke="#241a19" stroke-width="2.665068659139797" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-454.2 -27 q-0.9 27.5 -1.9 55" fill="none" stroke="#5f4b48" stroke-width="2.2361977902706713" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-434.4 -15.6 q1.1 25.3 0.4 50.6" fill="none" stroke="#5f4b48" stroke-width="2.1008365023415534" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-401.3 -21.6 q-1.9 28.5 -0.2 57.1" fill="none" stroke="#241a19" stroke-width="2.135748440725729" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-365.6 -17.2 q-2.2 26.6 -1.7 53.2" fill="none" stroke="#241a19" stroke-width="2.5370176665484907" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-339.7 -23.8 q2.7 29.7 1.7 59.4" fill="none" stroke="#241a19" stroke-width="2.685336065525189" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-308.3 -23.4 q1.5 25.8 0.1 51.6" fill="none" stroke="#241a19" stroke-width="1.8171334363985807" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-279.2 -25.3 q-3 31.1 -1.2 62.3" fill="none" stroke="#241a19" stroke-width="3.143275758298114" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-252.9 -28.7 q2.5 33 -0.8 66" fill="none" stroke="#241a19" stroke-width="2.5821418524719775" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-236.9 -17.7 q-0.7 29.8 0.6 59.5" fill="none" stroke="#241a19" stroke-width="1.8606270864605905" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-203.2 -24.5 q-1.9 28.8 -1.3 57.5" fill="none" stroke="#5f4b48" stroke-width="2.532470096834004" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-168.1 -14.4 q-0.2 21.4 -0.9 42.9" fill="none" stroke="#241a19" stroke-width="2.0066600643564017" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-138.7 -16.4 q1.2 27.3 1.9 54.5" fill="none" stroke="#241a19" stroke-width="3.1677575276233254" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-123.8 -14.9 q1 25.4 -0.7 50.8" fill="none" stroke="#241a19" stroke-width="2.8135176577605305" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-90 -11.6 q2.3 26.3 -1.9 52.6" fill="none" stroke="#5f4b48" stroke-width="2.469208369264379" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-58.9 -11.9 q-0.5 22 0.9 43.9" fill="none" stroke="#5f4b48" stroke-width="2.536504088528454" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-36.6 -10.3 q-1.9 21.5 1.7 43" fill="none" stroke="#241a19" stroke-width="2.579221746744588" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-6.6 -17.7 q-1 26 -0.9 51.9" fill="none" stroke="#241a19" stroke-width="2.5751859593205153" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M10.2 -27.5 q-2 33.2 -0.6 66.4" fill="none" stroke="#241a19" stroke-width="3.121632920810953" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M30.6 -10 q-1.6 23 -1.5 46" fill="none" stroke="#5f4b48" stroke-width="2.0411672229878604" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M47.7 -26.7 q0.1 33.7 -0.5 67.5" fill="none" stroke="#5f4b48" stroke-width="2.6920901035424323" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M67.4 -18.3 q-0.1 26.4 1.1 52.7" fill="none" stroke="#5f4b48" stroke-width="2.4269171917811034" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M92.4 -26 q0.1 29.5 -0.4 58.9" fill="none" stroke="#5f4b48" stroke-width="2.2624299256131053" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M107.7 -23.7 q-1.5 28.3 -1.7 56.7" fill="none" stroke="#5f4b48" stroke-width="2.7855215076822786" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M141.6 -16.1 q-2.2 26.5 -0.8 53.1" fill="none" stroke="#241a19" stroke-width="2.994021096406504" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M158.7 -15.1 q2.4 27.1 1.1 54.2" fill="none" stroke="#241a19" stroke-width="2.5600862201303243" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M185.6 -19.4 q2.4 29 1.1 57.9" fill="none" stroke="#241a19" stroke-width="3.05029562828131" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M206.2 -24.2 q0.6 30.5 1 61.1" fill="none" stroke="#5f4b48" stroke-width="2.1092643298674374" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M237.1 -15 q0 23.7 -1.2 47.4" fill="none" stroke="#5f4b48" stroke-width="1.899622585065663" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M260.9 -20.5 q1.1 25.7 -0.9 51.5" fill="none" stroke="#5f4b48" stroke-width="2.3990772434510292" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M283.1 -23.7 q-1.2 29.8 -1.4 59.7" fill="none" stroke="#241a19" stroke-width="1.8718959336169065" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M315 -12.6 q-0.8 24.5 -2 48.9" fill="none" stroke="#5f4b48" stroke-width="2.2398694523610176" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M335.6 -25.5 q-0.6 32.3 -0.9 64.6" fill="none" stroke="#5f4b48" stroke-width="2.9175205824896695" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M349.7 -12.1 q1.6 24.4 0.6 48.8" fill="none" stroke="#5f4b48" stroke-width="2.107329893251881" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M373.7 -26 q-2.4 27.8 0 55.6" fill="none" stroke="#5f4b48" stroke-width="2.6554417822975664" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M394.9 -12.6 q2.9 23.4 0 46.7" fill="none" stroke="#5f4b48" stroke-width="3.163774771755561" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M417.5 -22.1 q2.9 27 -1.1 54" fill="none" stroke="#241a19" stroke-width="3.0347338679712266" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M451.6 -16.2 q-2.3 27.6 1.2 55.1" fill="none" stroke="#241a19" stroke-width="3.142510416638106" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M480 -22.3 q-0.5 30.2 -1.7 60.4" fill="none" stroke="#241a19" stroke-width="2.415158102288842" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M503.9 -14.1 q-1.8 22.5 -0.9 45" fill="none" stroke="#5f4b48" stroke-width="2.351936441427097" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M519 -14.8 q-0.9 22 1.4 44" fill="none" stroke="#5f4b48" stroke-width="2.253479234036058" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M534.3 -20.1 q1.6 27.2 0.1 54.4" fill="none" stroke="#241a19" stroke-width="3.0095131293404846" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M548.4 -20.2 q0.6 26.7 1.6 53.3" fill="none" stroke="#241a19" stroke-width="2.1350033716764303" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M642.1 -25.8 q0.7 29.7 1.9 59.4" fill="none" stroke="#241a19" stroke-width="2.989043307490647" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M665.2 -26.9 q-2.8 28.2 0.7 56.5" fill="none" stroke="#5f4b48" stroke-width="2.0943143559619783" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M680.9 -14.5 q2.1 24.9 -0.2 49.7" fill="none" stroke="#5f4b48" stroke-width="2.4295487714465707" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M714.4 -13.4 q1.7 25 -0.4 49.9" fill="none" stroke="#241a19" stroke-width="3.1023262040223925" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M735 -11.5 q-1.2 26.4 0.1 52.7" fill="none" stroke="#241a19" stroke-width="2.0804066370241343" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M767.9 -14.9 q-0.8 25.4 1.7 50.7" fill="none" stroke="#241a19" stroke-width="2.7738559659570456" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M793.5 -20.5 q-0.9 25.2 -1.9 50.5" fill="none" stroke="#5f4b48" stroke-width="1.9602180756162852" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M819.7 -16.1 q1 25.1 0.2 50.2" fill="none" stroke="#241a19" stroke-width="2.287868412025273" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M834.9 -17.6 q2.4 26.6 1.8 53.3" fill="none" stroke="#241a19" stroke-width="3.0247996726538986" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M862.7 -26.3 q-2.2 32.5 0.4 65" fill="none" stroke="#5f4b48" stroke-width="2.8089542472269384" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M877.2 -24.7 q-2.8 33.2 0.3 66.4" fill="none" stroke="#5f4b48" stroke-width="2.551395424641669" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M909.1 -25 q2.2 29.6 -0.7 59.2" fill="none" stroke="#5f4b48" stroke-width="2.4584358104038984" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M925.3 -10.2 q-1.9 22.6 1 45.2" fill="none" stroke="#241a19" stroke-width="3.171770811546594" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M952.2 -24.4 q2.1 26.7 1.3 53.5" fill="none" stroke="#5f4b48" stroke-width="2.136319857276976" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="-700" cy="33" rx="38.4" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-586.4" cy="32.7" rx="33.3" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-471.3" cy="34.8" rx="37.5" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-407.6" cy="35" rx="46.3" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-312.4" cy="29.2" rx="51.2" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-223.9" cy="37.9" rx="52.1" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-111.2" cy="37.5" rx="42.4" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="4.6" cy="39.8" rx="52.8" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="92.3" cy="33.9" rx="55.7" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="167.2" cy="37.8" rx="30.5" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="289" cy="40" rx="34" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="417.2" cy="32.8" rx="33.2" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="486.8" cy="39.3" rx="50.8" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="672.3" cy="33.6" rx="55.5" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="775" cy="37.6" rx="31.6" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="887.8" cy="38.6" rx="45.4" ry="4.6" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-658.6" cy="50.4" rx="11.9" ry="1.9" fill="rgba(6,2,6,.46)"/>
<path d="M-671.7 48.9L-672 48.9L-669.4 44.4L-665.2 41.4L-660 40.6L-654.3 40.6L-651.1 44.6L-649 48.9L-648.3 48.9Q-660 51.6 -671.7 48.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-669.4 47.7 L-665.2 43.4 L-660.6 46 L-664.7 49.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-657.7 44 L-650.1 47.9 L-649.5 48.9 L-655.9 49.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-559.5" cy="45.1" rx="12.5" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M-573.2 43.6L-571.5 43.6L-572 37.4L-567 33.5L-561 32.2L-555.7 34.7L-552.1 38.6L-549.6 43.6L-548.7 43.6Q-561 46.9 -573.2 43.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-570.8 42.2 L-567 35.5 L-561.6 40 L-565.9 44.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-558.5 37.6 L-550.6 42.4 L-550 43.6 L-556.7 44.6 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-478.5" cy="48" rx="17.3" ry="2.2" fill="rgba(6,2,6,.46)"/>
<path d="M-497.5 46.5L-494.6 46.5L-494.6 41.2L-488 38L-480.5 35.8L-473.2 38.2L-467.2 41.5L-463.3 46.5L-463.5 46.5Q-480.5 49.6 -497.5 46.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-494.1 45.2 L-488 40 L-481.3 43.2 L-487.3 47.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-477.1 41 L-466.1 45.4 L-465.2 46.5 L-474.6 47.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-410.4" cy="45.5" rx="16.8" ry="2.1" fill="rgba(6,2,6,.46)"/>
<path d="M-428.9 44L-428.2 44L-426.8 38.8L-420.8 34.9L-412.4 33.5L-403.9 34.8L-399.3 39.3L-396 44L-395.9 44Q-412.4 46.9 -428.9 44Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-425.6 42.8 L-420.8 36.9 L-413.2 40.9 L-419 45 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-409.1 38.8 L-398.4 43 L-397.5 44 L-406.6 45 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-338.2" cy="47.1" rx="11" ry="2.3" fill="rgba(6,2,6,.46)"/>
<path d="M-350.4 45.6L-350.6 45.6L-348.6 40L-344 37.3L-339.5 35.9L-335.1 37.3L-331.1 40.3L-329.5 45.6L-328.7 45.6Q-339.5 48.8 -350.4 45.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-348.2 44.2 L-344 39.3 L-340.1 42.1 L-343.9 46.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-337.4 39.8 L-330.3 44.4 L-329.8 45.6 L-335.7 46.6 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-260.3" cy="46.4" rx="9.5" ry="2.2" fill="rgba(6,2,6,.46)"/>
<path d="M-270.7 44.9L-269.8 44.9L-268.1 40.4L-265.4 36.9L-261.4 36L-257.4 36.9L-253.3 39.5L-253.3 44.9L-252.1 44.9Q-261.4 47.9 -270.7 44.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-268.8 43.6 L-265.4 38.9 L-261.9 41.6 L-265.1 45.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-259.6 39.5 L-253.5 43.8 L-253.1 44.9 L-258.2 45.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-177.3" cy="43.3" rx="12.5" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-191.1 41.8L-190.4 41.8L-189.2 37.9L-184.2 35.8L-178.8 35.1L-173 35.2L-169.8 38.4L-167.5 41.8L-166.6 41.8Q-178.8 44.1 -191.1 41.8Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-188.6 40.9 L-184.2 37.8 L-179.4 39.4 L-183.7 42.8 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-176.4 37.8 L-168.4 41 L-167.8 41.8 L-174.5 42.8 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-120.9" cy="47.2" rx="15" ry="2.2" fill="rgba(6,2,6,.46)"/>
<path d="M-137.4 45.7L-136.8 45.7L-133.6 41.1L-129.7 36.7L-122.7 36.6L-115.2 36.2L-109.8 40.2L-108 45.7L-108 45.7Q-122.7 48.7 -137.4 45.7Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-134.4 44.4 L-129.7 38.7 L-123.4 42.5 L-128.6 46.7 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-119.8 40.3 L-110.2 44.6 L-109.5 45.7 L-117.5 46.7 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-45.1" cy="45.9" rx="14.8" ry="1.9" fill="rgba(6,2,6,.46)"/>
<path d="M-61.4 44.4L-59.2 44.4L-58.4 40L-52.9 37.5L-46.9 34.6L-39.4 35.9L-34.5 39.7L-32.7 44.4L-32.4 44.4Q-46.9 47 -61.4 44.4Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-58.5 43.2 L-52.9 39.5 L-47.6 41.5 L-52.7 45.4 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-44 39.6 L-34.5 43.4 L-33.8 44.4 L-41.8 45.4 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="30.8" cy="47.4" rx="11.7" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M17.9 45.9L18.1 45.9L19.8 41.4L24.2 38.7L29.4 37.7L35.2 37.9L38.6 41.7L40.2 45.9L40.9 45.9Q29.4 48.5 17.9 45.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M20.2 44.8 L24.2 40.7 L28.8 43.1 L24.8 46.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M31.7 41.3 L39.2 45 L39.7 45.9 L33.4 46.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="104.2" cy="45.5" rx="16.4" ry="2.1" fill="rgba(6,2,6,.46)"/>
<path d="M86.2 44L88.3 44L90.7 39.6L95.1 35.9L102.3 34.7L110.1 35.1L114.8 39.2L118.2 44L118.3 44Q102.3 46.9 86.2 44Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M89.4 42.7 L95.1 37.9 L101.5 40.8 L95.8 45 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M105.5 38.7 L115.9 42.9 L116.7 44 L107.9 45 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="169.8" cy="48" rx="14.3" ry="1.5" fill="rgba(6,2,6,.46)"/>
<path d="M154.1 46.5L154.8 46.5L155.7 42.6L161.1 39.9L168.1 39.1L173.9 41.1L178.6 43.3L181.7 46.5L182.2 46.5Q168.1 48.7 154.1 46.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M156.9 45.6 L161.1 41.9 L167.4 44.3 L162.5 47.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M171 42.7 L180.1 45.8 L180.8 46.5 L173.1 47.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="228.7" cy="41.3" rx="17.3" ry="2.1" fill="rgba(6,2,6,.46)"/>
<path d="M209.8 39.8L212.1 39.8L213.4 35L218.6 31L226.7 30.8L235.4 30.4L240.9 34.6L242.6 39.8L243.6 39.8Q226.7 42.7 209.8 39.8Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M213.2 38.5 L218.6 33 L225.9 36.6 L219.9 40.8 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M230.1 34.5 L241.1 38.7 L241.9 39.8 L232.6 40.8 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="311" cy="49.2" rx="11.4" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M298.5 47.7L298.7 47.7L301 44.5L304.3 41.8L309.7 41.6L314.8 42.1L318.5 44.4L320.5 47.7L320.9 47.7Q309.7 49.7 298.5 47.7Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M300.7 46.9 L304.3 43.8 L309.1 45.6 L305.2 48.7 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M311.9 44.1 L319.2 47 L319.7 47.7 L313.6 48.7 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="421.5" cy="44.1" rx="16.3" ry="2.3" fill="rgba(6,2,6,.46)"/>
<path d="M403.6 42.6L404.6 42.6L405.8 37L412.5 33.9L419.5 32.3L427.8 32.4L431.7 37.6L435.3 42.6L435.5 42.6Q419.5 45.7 403.6 42.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M406.8 41.2 L412.5 35.9 L418.7 39.2 L413.2 43.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M422.7 36.9 L433.1 41.4 L433.9 42.6 L425.1 43.6 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="494.8" cy="47.9" rx="12.4" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M481.2 46.4L482.8 46.4L484.6 42.8L487.9 39.6L493.3 37.7L499.5 38.6L503.2 42.3L504.3 46.4L505.4 46.4Q493.3 48.9 481.2 46.4Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M483.6 45.4 L487.9 41.6 L492.7 43.8 L488.5 47.4 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M495.7 42 L503.6 45.5 L504.2 46.4 L497.6 47.4 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="665.4" cy="40.5" rx="17.1" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M646.6 39L648.7 39L649.3 33.2L656.3 30.2L663.4 26.8L671 29.6L676.1 33.8L679.1 39L680.2 39Q663.4 42.4 646.6 39Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M650 37.6 L656.3 32.2 L662.6 35.4 L656.7 40 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M666.8 33 L677.7 37.8 L678.5 39 L669.3 40 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="750.9" cy="46.8" rx="11.7" ry="2.3" fill="rgba(6,2,6,.46)"/>
<path d="M738.1 45.3L739.8 45.3L741.1 40.4L744.1 35.8L749.6 35.8L754.9 36L759 39.8L760.7 45.3L761 45.3Q749.6 48.6 738.1 45.3Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M740.4 44 L744.1 37.8 L749 41.9 L745 46.3 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M751.9 39.6 L759.3 44.2 L759.9 45.3 L753.6 46.3 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="850.6" cy="45.5" rx="15.6" ry="1.7" fill="rgba(6,2,6,.46)"/>
<path d="M833.5 44L835.1 44L836.8 40.2L841.5 37L848.8 36.1L856.3 36.9L862.3 39.7L862.2 44L864.1 44Q848.8 46.3 833.5 44Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M836.6 43 L841.5 39 L848 41.5 L842.7 45 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M851.8 39.8 L861.8 43.1 L862.5 44 L854.1 45 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="921.3" cy="47.2" rx="15.3" ry="1.9" fill="rgba(6,2,6,.46)"/>
<path d="M904.6 45.7L905.1 45.7L906.9 41.1L913 38.6L919.5 37.1L927.1 37.5L931.4 41.4L932.3 45.7L934.5 45.7Q919.5 48.3 904.6 45.7Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M907.6 44.6 L913 40.6 L918.8 42.9 L913.6 46.7 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M922.5 41 L932.2 44.8 L933 45.7 L924.8 46.7 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1000" cy="342" rx="270" ry="12" fill="rgba(6,2,6,.46)"/>
<path d="M868 336 L872 200 L874 150 C880 110 905 62 930 30 L938 22 Q970 12 1004 22 L1010 26 C1040 64 1100 120 1172 188 C1212 226 1252 262 1264 330 L1264 372 Q1000 386 868 336 Z" fill="#2b211f" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M872 200 L874 150 C880 110 905 62 930 30 L938 22 L962 22 C940 70 918 120 914 160 L914 222 L872 226 Z" fill="#3b2e2c"/>
<path d="M1010 26 C1040 64 1100 120 1172 188 C1212 226 1252 262 1264 330 L1264 356 L1190 346 C1190 250 1120 150 1050 68 Z" fill="#241a19" opacity="0.7"/>
<path d="M890 70 Q945 62.3 1000 74" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M902.7 98 Q963.4 92.9 1024 102" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M903.6 126 Q975.8 123 1048 130" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M923.4 154 Q997.7 150.7 1072 158" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M920.8 182 Q1008.4 175.1 1096 186" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M941.7 210 Q1030.9 205.5 1120 214" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M944.9 238 Q1044.5 234.1 1144 242" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M952.9 266 Q1060.5 258.3 1168 270" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M957.8 294 Q1074.9 286.4 1192 298" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M944 50 Q941 85 930 120" fill="none" stroke="#5f4b48" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M980 36 Q982 73 976 110" fill="none" stroke="#5f4b48" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M1030 56 Q1044 92 1050 128" fill="none" stroke="#5f4b48" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M1070 92 Q1089 131 1100 170" fill="none" stroke="#5f4b48" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<path d="M1130 150 Q1149 190 1160 230" fill="none" stroke="#5f4b48" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.35"/>
<ellipse cx="972" cy="22" rx="40" ry="11" fill="#443735" stroke="#0f0709" stroke-width="3"/>
<ellipse cx="972" cy="23.6" rx="34" ry="8.4" fill="#120a0d" stroke="#0f0709" stroke-width="2"/>
<ellipse cx="972" cy="24.8" rx="29" ry="6.2" fill="#e63c10"/>
<ellipse cx="971" cy="25" rx="23" ry="4.8" fill="#ff7a1f"/>
<ellipse cx="970" cy="25" rx="14" ry="3" fill="#ffd45c"/>
<ellipse cx="969" cy="25" rx="6" ry="1.4" fill="#fff0b4"/>
<path d="M932 21 Q939 14 952 13" fill="none" stroke="#5f4b48" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M858 224 L858 170 Q858 128 898 128 Q938 128 938 170 L938 224 Z" fill="#614c48" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M858 224 L858 170 Q858 128 898 128 L898 146 Q872 150 872 176 L872 224 Z" fill="#7f5c56" opacity="0.8"/>
<path d="M906 130 Q938 130 938 170 L938 224 L924 224 L924 176 Q924 152 906 146 Z" fill="#453836" opacity="0.7"/>
<path d="M860 170 L866 170" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M865.1 149 L870.3 152" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M879 133.6 L882 138.8" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M898 128 L898 134" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M917 133.6 L914 138.8" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M930.9 149 L925.7 152" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M936 170 L930 170" fill="none" stroke="#2f2422" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M872 224 L872 176 Q872 150 898 150 Q924 150 924 176 L924 224 Z" fill="#190f0d" stroke="#0f0709" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M872 190 L924 190 L924 212 L872 212 Z" fill="#1d110f"/>
<ellipse cx="906" cy="198" rx="22" ry="12" fill="#44600f" opacity="0.35"/>
<ellipse cx="908" cy="198" rx="14" ry="8" fill="#b5d24a" opacity="0.35"/>
<ellipse cx="910" cy="216" rx="15.8" ry="6" fill="rgba(6,2,6,.46)"/>
<path d="M893 214 Q896 200 903.5 195 Q908 191 913.3 196 Q921.5 202 923 214 Q908 218.4 893 214 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M897.5 207 Q902 197 907.3 195 Q902 204 899.8 210 Z" fill="#e4f58a" opacity="0.9"/>
<path d="M911 206 Q918.5 204 921.5 213 Q915.5 215 911 206 Z" fill="#6f8f1f" opacity="0.7"/>
<ellipse cx="906.2" cy="204" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="898.7" cy="201.8" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="917" cy="208.5" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="901.9" cy="207" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<path d="M904 201.6 L906.4 204 L904 206.2 L901.6 204 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M902.8 203.8 L904 202.3 L904.5 203.8 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M914 205 L916 207 L914 208.8 L912 207 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M913 206.8 L914 205.6 L914.4 206.8 Z" fill="#604e97" opacity="0.9"/>
<path d="M876 152 L880 160 L884 152 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M886 152 L890 163 L894 152 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M896 152 L900 160 L904 152 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M906 152 L910 163 L914 152 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M916 152 L920 160 L924 152 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M862 140 Q850 124 856 104 Q866 118 874 130 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M934 140 Q946 124 940 104 Q930 118 922 130 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M858 224 H938" fill="none" stroke="#0f0709" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M852 226 Q898 232 944 226 L944 232 Q898 238 852 232 Z" fill="#453836" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="863.7" cy="345.5" rx="14.3" ry="2.2" fill="rgba(6,2,6,.46)"/>
<path d="M848 344L848.5 344L849.8 338.5L855.9 335.7L862 333.8L869 334.5L872.5 339.2L876.5 344L876 344Q862 347.1 848 344Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M850.8 342.7 L855.9 337.7 L861.3 340.7 L856.4 345 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M864.8 338.5 L873.9 342.9 L874.6 344 L866.9 345 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1062.4" cy="351.5" rx="20.4" ry="2.8" fill="rgba(6,2,6,.46)"/>
<path d="M1040 350L1042.6 350L1045.6 344.2L1051.1 339.2L1060 337.7L1069.7 338.2L1075.6 343.7L1079.9 350L1080 350Q1060 353.9 1040 350Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1044 348.3 L1051.1 341.2 L1059 345.8 L1052 351 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M1064 343 L1077 348.6 L1078 350 L1067 351 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1182.2" cy="357.5" rx="18.4" ry="2.6" fill="rgba(6,2,6,.46)"/>
<path d="M1162 356L1163 356L1164.9 349.7L1170.8 344.5L1180 342.6L1189.1 344.6L1194 350.2L1197.6 356L1198 356Q1180 359.6 1162 356Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1165.6 354.4 L1170.8 346.5 L1179.1 352.1 L1172.8 357 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M1183.6 349.5 L1195.3 354.7 L1196.2 356 L1186.3 357 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="951.1" cy="349.5" rx="9.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M941 348L941.4 348L943.2 344.9L945.9 342.5L950 341.9L954.2 342.3L957.1 344.8L957.8 348L959 348Q950 350 941 348Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M942.8 347.2 L945.9 344.5 L949.6 345.9 L946.4 349 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M951.8 344.5 L957.7 347.3 L958.1 348 L953.2 349 Z" fill="#2f2422" opacity="0.55"/>
<path d="M1001.6 552.4Q1014.7 576 1004.8 600.6Q994.9 625.3 962.4 641Q930 656.7 891 663.4Q852 670.1 809.4 667.2Q766.7 664.2 738.7 644.5Q710.6 624.8 703.2 600.4Q695.9 576 702.7 551.4Q709.5 526.8 738.4 507.6Q767.3 488.3 809.6 484.1Q852 479.8 893.2 485.2Q934.4 490.7 961.5 509.8Q988.6 528.9 1001.6 552.4Z" fill="#ff5a1a" opacity="0.08"/>
<path d="M985.2 556.3Q996.8 576 988 596.6Q979.2 617.2 950.3 630.4Q921.4 643.5 886.7 649.1Q852 654.8 814 652.3Q776.1 649.8 751.1 633.3Q726.1 616.8 719.6 596.4Q713 576 719.1 555.4Q725.1 534.9 750.9 518.8Q776.6 502.6 814.3 499.1Q852 495.5 888.7 500.1Q925.4 504.6 949.5 520.6Q973.6 536.6 985.2 556.3Z" fill="#ff5a1a" opacity="0.1"/>
<path d="M971.5 558.9Q981.9 576 974 593.9Q966.1 611.7 940.2 623.1Q914.3 634.5 883.1 639.3Q852 644.2 817.9 642.1Q783.9 639.9 761.5 625.6Q739 611.4 733.2 593.7Q727.3 576 732.7 558.2Q738.2 540.4 761.3 526.4Q784.3 512.5 818.2 509.4Q852 506.3 884.9 510.3Q917.8 514.2 939.5 528Q961.1 541.9 971.5 558.9Z" fill="#2a1216" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M965.1 560.6Q975 576 967.5 592.1Q960 608.2 935.5 618.4Q910.9 628.7 881.5 633.1Q852 637.5 819.8 635.6Q787.5 633.6 766.3 620.7Q745.1 607.9 739.5 591.9Q734 576 739.1 559.9Q744.2 543.9 766.1 531.3Q788 518.7 820 516Q852 513.2 883.2 516.7Q914.3 520.3 934.8 532.8Q955.3 545.2 965.1 560.6Z" fill="#e63c10"/>
<path d="M959.7 561.8Q969 576 961.9 590.8Q954.8 605.7 931.4 615.1Q908.1 624.6 880 628.6Q852 632.7 821.3 630.9Q790.7 629.1 770.4 617.3Q750.2 605.4 745 590.7Q739.7 576 744.6 561.2Q749.5 546.4 770.3 534.8Q791.1 523.2 821.5 520.6Q852 518.1 881.6 521.4Q911.3 524.7 930.8 536.1Q950.3 547.6 959.7 561.8Z" fill="#ff7a1f"/>
<path d="M939.3 562.5Q944.4 574 941 586Q937.6 598 915 604.3Q892.5 610.6 867.5 613.7Q842.5 616.9 819.5 611.2Q796.5 605.4 779.4 596Q762.3 586.6 765.9 574.5Q769.6 562.4 783.7 552.8Q797.8 543.3 820.3 537.7Q842.8 532.1 870.3 532.2Q897.7 532.2 915.9 541.6Q934.2 551 939.3 562.5Z" fill="#ffd45c" opacity="0.9"/>
<path d="M905.8 564.6Q907.2 572 905.8 579.5Q904.4 586.9 887.2 589Q870.1 591.2 854.3 590.1Q838.6 589 825.9 584.2Q813.1 579.5 815.8 572.4Q818.5 565.4 828.4 560Q838.2 554.7 853.9 554.3Q869.6 553.8 887 555.5Q904.3 557.1 905.8 564.6Z" fill="#fff0b4" opacity="0.85"/>
<path d="M809.2 557.7Q810.4 560 808.2 561.7Q806 563.4 801.6 564.5Q797.1 565.7 793.7 563.9Q790.3 562.1 791 560.2Q791.7 558.2 794.9 557.1Q798 556.1 803 555.7Q808 555.4 809.2 557.7Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M889.4 588.2Q891.8 590 890.6 592.4Q889.4 594.9 883.1 595.4Q876.8 595.9 872.9 594Q869.1 592.2 869.3 590Q869.4 587.9 873.4 586.5Q877.4 585.2 882.2 585.8Q887 586.4 889.4 588.2Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M856.1 546.3Q856.7 548 855.5 549.4Q854.4 550.8 851.3 551.3Q848.2 551.9 844.8 551Q841.5 550.1 842.7 548.3Q844 546.6 846.1 545.4Q848.3 544.2 851.9 544.4Q855.5 544.5 856.1 546.3Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M832.7 598.5Q834.6 600 832.6 601.4Q830.6 602.8 827.4 603.4Q824.1 604 821.2 602.9Q818.3 601.8 817.8 599.9Q817.2 597.9 820.6 596.8Q824 595.6 827.4 596.3Q830.9 597 832.7 598.5Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="862.2" cy="584" r="3.2" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<circle cx="889.7" cy="547.4" r="2.1" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<circle cx="865.9" cy="568.2" r="2.4" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<circle cx="857.9" cy="588.4" r="2.8" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<circle cx="889.9" cy="566.9" r="3" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<circle cx="843.3" cy="591.8" r="2.6" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1"/>
<ellipse cx="984.8" cy="580.5" rx="7.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M977 579L978.2 579L978.1 576.6L980.6 574.7L984 574.6L987.4 574.7L989.1 576.9L990.7 579L991 579Q984 580.4 977 579Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M978.4 578.4 L980.6 576.7 L983.7 577.5 L981.2 580 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M985.4 576.5 L990 578.5 L990.3 579 L986.5 580 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="981.2" cy="598" rx="9.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M971.2 596.5L971.6 596.5L972.1 592.9L976 590.8L980.2 590L984.5 590.7L987.1 593.4L988 596.5L989.2 596.5Q980.2 598.4 971.2 596.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M973 595.6 L976 592.8 L979.7 594.4 L976.6 597.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M982 593 L987.8 595.8 L988.3 596.5 L983.3 597.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="970.2" cy="614.4" rx="11.2" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M957.9 612.9L957.7 612.9L959.9 610.6L963.3 608.5L968.9 608.8L973.8 609L978.4 610.4L980.1 612.9L979.9 612.9Q968.9 614.3 957.9 612.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M960.1 612.3 L963.3 610.5 L968.3 611.4 L964.5 613.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M971.1 610.4 L978.2 612.4 L978.8 612.9 L972.7 613.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="951.6" cy="628.9" rx="7.1" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M943.8 627.4L943.9 627.4L944.8 623.9L947.2 621.1L950.8 621.2L954.4 621.1L957 623.8L958 627.4L957.8 627.4Q950.8 629.4 943.8 627.4Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M945.2 626.6 L947.2 623.1 L950.5 625.3 L948 628.4 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M952.2 623.9 L956.8 626.7 L957.1 627.4 L953.3 628.4 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="754.3" cy="628.9" rx="9.2" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M744.2 627.4L745.7 627.4L745.5 624.9L749.2 623.6L753.2 622.6L757.6 623.1L761.1 624.9L761.5 627.4L762.2 627.4Q753.2 628.8 744.2 627.4Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M746 626.8 L749.2 625.6 L752.7 625.9 L749.6 628.4 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M755 624.9 L760.8 626.9 L761.3 627.4 L756.3 628.4 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="754.3" cy="532.1" rx="9.2" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M744.2 530.6L745 530.6L745.2 528L749.4 526.9L753.2 525.7L757.7 526.3L760.3 528.3L762.5 530.6L762.2 530.6Q753.2 532 744.2 530.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M746 530 L749.4 528.9 L752.7 529.1 L749.6 531.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M755 528.1 L760.8 530.1 L761.3 530.6 L756.3 531.6 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="778.3" cy="520.4" rx="11.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M766 518.9L767.4 518.9L768 515.6L772.4 513.8L777 512.3L782 513.5L785.2 515.9L786.4 518.9L788 518.9Q777 520.9 766 518.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M768.2 518.1 L772.4 515.8 L776.5 516.8 L772.6 519.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M779.2 515.4 L786.4 518.2 L786.9 518.9 L780.9 519.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="806" cy="512.2" rx="7.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M798.2 510.7L799.2 510.7L799.2 508.3L802.2 507.1L805.2 506.5L808.4 506.8L810.3 508.6L812.1 510.7L812.2 510.7Q805.2 512.1 798.2 510.7Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M799.6 510.1 L802.2 509.1 L804.8 509.2 L802.4 511.7 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M806.6 508.2 L811.1 510.2 L811.5 510.7 L807.6 511.7 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="837.2" cy="508" rx="9.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M827.1 506.5L827.3 506.5L828.8 503.3L831.5 500.4L836.1 500.6L840.3 500.8L844.1 502.9L844 506.5L845.1 506.5Q836.1 508.5 827.1 506.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M828.9 505.7 L831.5 502.4 L835.6 504.4 L832.5 507.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M837.9 503 L843.7 505.8 L844.2 506.5 L839.2 507.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="869.2" cy="508" rx="11.2" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M856.9 506.5L857.6 506.5L858.5 504.1L863 502.7L867.9 502L873.6 502L876.3 504.3L878.8 506.5L878.9 506.5Q867.9 507.9 856.9 506.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M859.1 505.9 L863 504.7 L867.4 505 L863.5 507.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M870.1 504 L877.3 506 L877.8 506.5 L871.8 507.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="899.6" cy="512.2" rx="7.1" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M891.8 510.7L891.9 510.7L893.7 507.8L895.8 505.5L898.8 503.9L901.9 505.4L904.1 507.7L905.7 510.7L905.8 510.7Q898.8 512.7 891.8 510.7Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M893.2 509.9 L895.8 507.5 L898.5 508.6 L896 511.7 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M900.2 507.2 L904.8 510 L905.1 510.7 L901.3 511.7 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="981.2" cy="563" rx="9.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M971.2 561.5L972 561.5L973 558.3L976 555.9L980.2 554.8L984.1 556.2L988 558L988.7 561.5L989.2 561.5Q980.2 563.5 971.2 561.5Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M973 560.7 L976 557.9 L979.7 559.4 L976.6 562.5 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M982 558 L987.8 560.8 L988.3 561.5 L983.3 562.5 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="760" cy="506" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="770" cy="516" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="748" cy="524" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="906" cy="506" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="930" cy="530" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<path d="M981.1 34.8L983.1 39.5L985.4 44L987.8 48.4L990.4 52.7L993 56.9L995.6 60.9L997.5 64.4L998.5 67.5L999 70.3L998.8 73.1L998.1 75.7L997 78.2L995.3 80.9L993 83.9L989.9 87.9L986.8 92.4L984 97L981.2 102L978.7 107.2L976.9 112.8L975.8 118.4L975.6 123.9L976.1 129.3L977.4 134.6L979.2 139.9L981.6 144.9L983.8 149.1L985.8 153.2L987.9 157.3L990 161.3L992.3 165.2L994.9 169.5L997.7 173.6L1000.5 177.7L1003.3 181.9L1006 186L1008.5 190.3L1010.9 194.7L1013 199.2L1015.1 204.3L1017 209.4L1019 214.6L1020.9 219.4L1022.2 223.2L1023.1 226.3L1023.7 229.3L1024.1 232.1L1024.2 235.1L1023.9 238.2L1023.2 241.5L1021.8 245.3L1019.8 249.2L1017.6 253.3L1015.3 257.4L1012.9 261.4L1010.4 265.3L1008 269.3L1005.5 273.5L1003.1 277.8L1000.9 282.2L998.9 286.7L996.9 291.2L995 295.8L993 300.3L990.9 304.8L988.6 309.2L986.1 313.4L983.4 317.6L980.5 321.7L977.5 326.3L975.1 331.3L973.4 336.6L972.7 342.1L973 347.7L974.3 353.2L976.5 358.4L979.5 363.2L982.5 367.4L985.4 371.4L988.1 375.5L990.6 379.5L992.4 383L993.2 386.2L993.4 389.1L993 391.8L992.1 394.3L990.9 396.7L989.2 399.3L987 402.3L984.2 406.2L981.4 410.5L978.9 414.9L976.4 419.4L974 423.8L971.5 428.2L969 432.4L966.2 436.6L963.3 440.6L960.3 444.6L957.2 448.5L954.1 452.4L951 456.6L948 461L945.1 465.6L942.9 469.9L941.1 474.5L940 479.3L939.3 484.2L939.1 489.2L939.2 494.2L939.5 499.4L940 504.6L940.4 509.1L940.7 513.5L940.8 517.9L940.8 521.2L956.6 519.3L955.8 516L954.8 511.6L953.9 507.3L953.1 503.1L952.7 498.6L952.9 494.5L953.5 490.7L954.6 487.3L956 484.2L957.5 481.5L959.3 479.1L961.3 476.6L964.5 472.7L967.6 468.5L970.6 464.2L973.4 459.9L976 455.7L978.8 451.5L981.6 447.3L984.6 443.2L987.7 439.3L990.9 435.4L994.1 431.5L997.4 427.5L1000.6 423.5L1003.6 419.4L1006.5 414.8L1009.2 409.5L1011.2 403.8L1012.1 398L1012.1 392.2L1011.2 386.6L1009.4 381.2L1007 376.1L1004.1 371.4L1001.3 367L998.8 362.8L996.4 358.5L994.1 354.5L992.3 350.8L991.1 347.7L990.4 344.8L990 342L989.9 339.2L990.2 336.1L991.1 332.8L992.8 329.1L995.1 325L997.7 320.8L1000.5 316.8L1003.5 312.9L1006.8 308.9L1010.1 305L1013.3 301L1016.4 296.9L1019.4 292.8L1022.1 288.4L1024.6 284L1026.8 279.4L1028.8 275.1L1030.7 270.9L1032.7 266.6L1034.7 262.4L1036.9 258.3L1039.4 254L1042.1 249L1044.3 243.5L1045.7 237.8L1046.4 231.9L1046.1 226L1044.8 220.2L1042.6 214.6L1039.7 209.6L1036.3 204.9L1033 200.6L1029.6 196.2L1026.4 191.7L1023.7 187.5L1021.1 183.2L1018.7 178.8L1016.5 174.3L1014.3 169.7L1012.1 165.2L1009.8 160.7L1007.3 156.4L1004.9 152.5L1002.4 148.7L999.9 144.9L997.3 141.1L994.8 137.6L992.7 134L991.6 130.7L991.1 127.6L991.3 124.6L992.2 121.8L993.6 119.1L995.5 116.5L998.2 113.5L1001.7 109.8L1005.2 105.6L1008.4 101.3L1011.6 96.5L1014.5 91.4L1016.7 85.8L1018 80.1L1018.6 74.3L1018.3 68.5L1017.2 62.8L1015.5 57.2L1013.3 51.9L1011 47.1L1008.9 42.6L1006.6 38.1L1004.2 33.7L1001.7 29.4L998.9 25.2Z" fill="#241a19" opacity="0.4"/>
<path d="M982.3 34.2L984.4 38.8L986.6 43.3L989 47.7L991.6 52L994.3 56.3L996.8 60.3L998.8 63.9L999.9 67.1L1000.3 70.2L1000.2 73.1L999.5 76L998.3 78.7L996.6 81.6L994.2 84.7L991 88.8L988 93.2L985.1 97.8L982.3 102.8L979.9 107.9L978.2 113.3L977.2 118.7L977 124L977.5 129.2L978.7 134.3L980.5 139.3L982.8 144.2L985 148.4L987 152.5L989.1 156.6L991.3 160.6L993.5 164.5L996.1 168.7L998.9 172.9L1001.7 177L1004.5 181.2L1007.2 185.3L1009.7 189.6L1012.1 194L1014.2 198.6L1016.3 203.6L1018.3 208.7L1020.2 213.9L1022.1 218.8L1023.5 222.6L1024.4 225.9L1025.1 229.1L1025.5 232.1L1025.6 235.2L1025.3 238.5L1024.5 242L1023 245.9L1021.1 249.9L1018.9 254L1016.6 258L1014.1 262L1011.7 266L1009.2 270L1006.7 274.2L1004.4 278.5L1002.2 282.9L1000.1 287.4L998.1 291.9L996.2 296.5L994.2 301.1L992.1 305.6L989.8 309.9L987.3 314.2L984.6 318.3L981.7 322.5L978.7 326.9L976.4 331.8L974.8 336.8L974.1 342.1L974.4 347.4L975.7 352.7L977.8 357.8L980.7 362.5L983.7 366.7L986.5 370.7L989.3 374.8L991.8 378.7L993.7 382.4L994.6 385.8L994.8 388.9L994.4 391.8L993.5 394.5L992.2 397.2L990.5 399.9L988.2 403L985.3 407L982.6 411.3L980 415.7L977.5 420.2L975.1 424.6L972.7 429L970.1 433.2L967.4 437.4L964.5 441.4L961.4 445.4L958.3 449.3L955.3 453.2L952.1 457.4L949.1 461.8L946.2 466.4L944.1 470.5L942.4 475L941.3 479.7L940.7 484.5L940.4 489.3L940.6 494.2L940.9 499.3L941.4 504.4L941.8 508.9L942.1 513.3L942.2 517.7L942.2 521.1L955.2 519.5L954.4 516.1L953.4 511.8L952.5 507.5L951.7 503.3L951.3 498.7L951.5 494.5L952.2 490.6L953.2 487L954.6 483.8L956.2 481L958.1 478.4L960.1 475.9L963.4 471.9L966.5 467.7L969.5 463.3L972.2 459.1L974.9 454.9L977.6 450.7L980.5 446.5L983.4 442.4L986.5 438.5L989.7 434.6L993 430.7L996.2 426.7L999.4 422.7L1002.4 418.6L1005.3 414L1008 408.9L1009.8 403.3L1010.7 397.7L1010.7 392.1L1009.8 386.8L1008.1 381.6L1005.8 376.7L1002.9 372.1L1000.2 367.8L997.6 363.6L995.2 359.3L992.9 355.2L991 351.4L989.8 348.1L989 345L988.6 342L988.5 339L988.9 335.7L989.8 332.2L991.6 328.4L993.9 324.3L996.5 320.1L999.3 316L1002.4 312.1L1005.6 308.2L1008.9 304.3L1012.1 300.3L1015.2 296.2L1018.2 292.1L1020.9 287.7L1023.3 283.3L1025.6 278.7L1027.5 274.5L1029.5 270.2L1031.4 266L1033.5 261.8L1035.7 257.7L1038.2 253.4L1040.8 248.5L1042.9 243.2L1044.4 237.6L1045 232L1044.7 226.2L1043.5 220.6L1041.3 215.2L1038.5 210.2L1035.1 205.6L1031.7 201.3L1028.4 196.9L1025.2 192.4L1022.5 188.2L1019.9 183.9L1017.5 179.5L1015.3 175L1013.1 170.4L1010.9 165.9L1008.5 161.5L1006.1 157.1L1003.7 153.2L1001.2 149.4L998.7 145.6L996.1 141.8L993.6 138.2L991.5 134.5L990.2 131.1L989.7 127.7L989.9 124.5L990.8 121.5L992.3 118.6L994.3 115.8L997 112.8L1000.6 108.9L1004 104.8L1007.3 100.5L1010.5 95.8L1013.3 90.7L1015.4 85.3L1016.7 79.8L1017.2 74.2L1016.9 68.6L1015.9 63.2L1014.2 57.7L1012 52.6L1009.8 47.8L1007.6 43.3L1005.4 38.8L1003 34.3L1000.4 30L997.7 25.8Z" fill="#ff5a1a" opacity="0.1"/>
<path d="M984.1 33.2L986.1 37.8L988.4 42.3L990.8 46.7L993.4 51L996 55.3L998.6 59.4L1000.6 63.1L1001.8 66.6L1002.3 70L1002.2 73.3L1001.5 76.4L1000.2 79.5L998.3 82.5L995.8 85.8L992.7 89.9L989.6 94.4L986.7 99L984 103.9L981.7 108.9L980 114L979.2 119.1L979 124L979.5 128.9L980.6 133.7L982.4 138.5L984.6 143.2L986.7 147.4L988.7 151.5L990.8 155.5L993 159.5L995.2 163.5L997.9 167.7L1000.6 171.9L1003.4 176L1006.2 180.2L1008.9 184.4L1011.5 188.6L1013.8 193L1015.9 197.6L1018 202.6L1020 207.8L1022 212.9L1023.9 217.9L1025.3 221.8L1026.4 225.4L1027.1 228.8L1027.5 232.1L1027.5 235.5L1027.2 239L1026.4 242.7L1024.8 246.8L1022.8 250.8L1020.6 254.9L1018.3 259L1015.9 263L1013.4 266.9L1011 270.9L1008.5 275.2L1006.1 279.5L1003.9 283.9L1001.8 288.4L999.8 292.9L997.9 297.5L995.9 302.1L993.8 306.7L991.5 311L989 315.3L986.3 319.4L983.4 323.5L980.5 327.8L978.3 332.4L976.8 337.1L976.1 342.1L976.4 347.1L977.6 352.1L979.6 357L982.4 361.5L985.3 365.6L988.2 369.6L991 373.7L993.6 377.7L995.5 381.6L996.5 385.2L996.7 388.7L996.4 391.9L995.5 394.9L994.1 397.8L992.2 400.8L989.8 404.1L987 408.1L984.2 412.4L981.7 416.8L979.2 421.3L976.8 425.7L974.3 430.1L971.8 434.4L969 438.5L966.1 442.6L963.1 446.5L960 450.4L956.9 454.4L953.7 458.6L950.8 462.9L947.9 467.5L945.8 471.5L944.3 475.8L943.2 480.3L942.6 484.9L942.4 489.5L942.6 494.3L942.9 499.2L943.4 504.2L943.8 508.6L944.1 513L944.2 517.4L944.2 520.8L953.2 519.7L952.4 516.4L951.4 512.1L950.5 507.8L949.8 503.5L949.3 498.8L949.5 494.4L950.2 490.3L951.3 486.6L952.7 483.2L954.4 480.2L956.3 477.4L958.5 474.7L961.7 470.8L964.9 466.5L967.9 462.2L970.6 458L973.3 453.7L976 449.5L978.8 445.4L981.8 441.3L984.9 437.3L988.1 433.4L991.3 429.6L994.6 425.6L997.8 421.6L1000.8 417.4L1003.7 413L1006.2 408L1007.9 402.7L1008.8 397.4L1008.7 392.1L1007.8 387L1006.2 382.2L1003.9 377.5L1001.2 373.1L998.5 368.9L996 364.7L993.5 360.4L991.2 356.2L989.2 352.3L987.9 348.8L987 345.4L986.6 342L986.5 338.6L987 335.1L988 331.4L989.8 327.4L992.2 323.2L994.8 319L997.7 315L1000.7 311L1003.9 307.1L1007.2 303.2L1010.4 299.3L1013.5 295.2L1016.4 291.1L1019.1 286.8L1021.6 282.3L1023.8 277.8L1025.8 273.5L1027.7 269.3L1029.7 265L1031.7 260.8L1033.9 256.7L1036.4 252.5L1038.9 247.7L1041 242.6L1042.4 237.4L1043 232L1042.7 226.5L1041.5 221.1L1039.5 215.9L1036.7 211.2L1033.3 206.6L1030 202.2L1026.7 197.8L1023.5 193.4L1020.7 189.2L1018.2 184.9L1015.8 180.5L1013.5 176L1011.3 171.4L1009.1 166.9L1006.8 162.5L1004.4 158.1L1002 154.2L999.5 150.4L996.9 146.6L994.3 142.9L991.8 139.2L989.6 135.3L988.3 131.6L987.7 128L987.9 124.4L988.8 121.1L990.4 117.9L992.5 114.8L995.4 111.6L998.9 107.8L1002.4 103.6L1005.7 99.3L1008.8 94.6L1011.5 89.8L1013.5 84.6L1014.7 79.3L1015.2 74.1L1014.9 68.8L1013.9 63.6L1012.3 58.5L1010.2 53.5L1008 48.8L1005.9 44.2L1003.6 39.7L1001.3 35.3L998.7 31L995.9 26.8Z" fill="#0f0709"/>
<path d="M985.1 32.6L987.2 37.3L989.4 41.8L991.8 46.2L994.4 50.5L997.1 54.7L999.7 58.9L1001.7 62.7L1003 66.3L1003.5 69.9L1003.4 73.3L1002.6 76.7L1001.3 79.9L999.4 83.1L996.8 86.5L993.6 90.6L990.6 95.1L987.7 99.7L985 104.6L982.7 109.4L981.2 114.4L980.3 119.3L980.2 124.1L980.7 128.8L981.8 133.4L983.5 138L985.6 142.6L987.7 146.8L989.8 150.9L991.9 154.9L994 158.9L996.3 162.9L998.9 167.1L1001.6 171.3L1004.5 175.4L1007.3 179.6L1010 183.8L1012.5 188.1L1014.9 192.5L1017 197L1019.1 202.1L1021.1 207.2L1023 212.3L1025 217.3L1026.5 221.4L1027.5 225.1L1028.2 228.6L1028.7 232.1L1028.7 235.6L1028.4 239.3L1027.5 243.2L1025.9 247.3L1023.9 251.4L1021.7 255.5L1019.4 259.5L1017 263.5L1014.5 267.5L1012.1 271.5L1009.5 275.8L1007.2 280.1L1004.9 284.5L1002.8 289L1000.9 293.6L998.9 298.2L996.9 302.8L994.8 307.3L992.5 311.7L990 315.9L987.3 320L984.4 324.1L981.6 328.3L979.4 332.7L978 337.3L977.3 342.1L977.6 346.9L978.7 351.7L980.7 356.4L983.4 360.9L986.4 365L989.2 369L992 373L994.6 377.1L996.5 381.1L997.6 384.9L997.9 388.5L997.6 391.9L996.6 395.1L995.2 398.2L993.3 401.4L990.9 404.8L988 408.8L985.2 413.1L982.7 417.5L980.2 422L977.8 426.4L975.3 430.8L972.7 435L970 439.2L967.1 443.2L964 447.2L961 451.1L957.9 455.1L954.7 459.3L951.7 463.6L948.9 468.2L946.9 472.1L945.4 476.3L944.3 480.7L943.8 485.1L943.6 489.7L943.8 494.3L944.1 499.1L944.6 504.1L945 508.5L945.2 512.9L945.4 517.3L945.4 520.7L952 519.9L951.2 516.5L950.2 512.2L949.3 507.9L948.6 503.6L948.1 498.9L948.3 494.4L949 490.2L950.1 486.4L951.6 482.9L953.3 479.7L955.3 476.8L957.5 474.1L960.8 470.1L963.9 465.8L966.9 461.5L969.6 457.3L972.3 453L975 448.8L977.8 444.7L980.8 440.6L983.9 436.7L987.1 432.8L990.3 428.9L993.6 424.9L996.8 420.9L999.8 416.8L1002.6 412.3L1005.1 407.4L1006.8 402.3L1007.6 397.1L1007.5 392.1L1006.6 387.2L1005 382.6L1002.9 378.1L1000.2 373.7L997.5 369.5L994.9 365.3L992.5 361L990.2 356.8L988.2 352.8L986.8 349.1L985.8 345.6L985.4 342L985.3 338.5L985.8 334.7L987 330.8L988.8 326.7L991.2 322.5L993.8 318.4L996.6 314.3L999.7 310.4L1002.9 306.5L1006.1 302.6L1009.4 298.6L1012.5 294.6L1015.4 290.5L1018.1 286.2L1020.5 281.7L1022.8 277.2L1024.7 273L1026.6 268.7L1028.6 264.5L1030.7 260.3L1032.9 256.2L1035.3 252L1037.8 247.3L1039.8 242.3L1041.2 237.2L1041.8 232L1041.5 226.7L1040.4 221.5L1038.4 216.4L1035.6 211.7L1032.3 207.2L1028.9 202.8L1025.6 198.4L1022.4 194L1019.7 189.8L1017.1 185.5L1014.7 181.1L1012.5 176.6L1010.3 172L1008.1 167.5L1005.8 163.1L1003.3 158.7L1001 154.8L998.5 151L995.9 147.2L993.3 143.5L990.8 139.8L988.5 135.8L987.1 131.9L986.5 128.1L986.7 124.4L987.7 120.8L989.3 117.5L991.5 114.2L994.4 111L998 107.1L1001.4 102.9L1004.7 98.6L1007.8 94L1010.4 89.2L1012.4 84.2L1013.6 79.1L1014 74L1013.7 68.9L1012.8 63.9L1011.2 58.9L1009.2 54L1007 49.3L1004.8 44.8L1002.6 40.3L1000.2 35.9L997.6 31.6L994.9 27.4Z" fill="#2a1216"/>
<path d="M986.4 32L988.4 36.6L990.6 41.1L993.1 45.5L995.6 49.8L998.3 54.1L1000.9 58.2L1003 62.2L1004.4 66L1004.9 69.8L1004.8 73.4L1004 77L1002.6 80.4L1000.6 83.8L998 87.3L994.8 91.5L991.7 95.9L988.9 100.5L986.1 105.4L983.9 110.1L982.5 114.9L981.7 119.6L981.6 124.2L982.1 128.6L983.2 133L984.7 137.5L986.8 142L988.9 146.1L991 150.1L993.1 154.2L995.2 158.2L997.5 162.2L1000.1 166.4L1002.9 170.6L1005.7 174.7L1008.5 178.9L1011.2 183.1L1013.8 187.4L1016.1 191.8L1018.2 196.3L1020.3 201.4L1022.3 206.5L1024.2 211.7L1026.2 216.7L1027.7 220.8L1028.9 224.7L1029.6 228.4L1030.1 232.1L1030.1 235.8L1029.7 239.7L1028.8 243.7L1027.1 247.9L1025.1 252L1022.9 256.1L1020.6 260.2L1018.2 264.2L1015.7 268.2L1013.3 272.1L1010.8 276.4L1008.4 280.8L1006.1 285.2L1004.1 289.7L1002.1 294.3L1000.1 298.9L998.1 303.5L996 308L993.7 312.4L991.2 316.7L988.5 320.8L985.6 324.8L982.9 328.9L980.8 333.1L979.4 337.5L978.7 342.1L979 346.7L980 351.3L981.9 355.8L984.6 360.2L987.5 364.2L990.4 368.2L993.2 372.3L995.8 376.4L997.8 380.5L999 384.4L999.3 388.3L999 391.9L998 395.4L996.5 398.7L994.6 402L992 405.5L989.2 409.6L986.4 413.9L983.8 418.3L981.3 422.8L978.9 427.2L976.5 431.6L973.9 435.8L971.1 440L968.2 444.1L965.2 448L962.1 451.9L959 455.9L955.9 460.1L952.9 464.4L950 469L948.1 472.8L946.6 476.9L945.7 481.1L945.2 485.4L945 489.8L945.2 494.3L945.3 499L945.8 503.9L946.4 508.3L946.6 512.7L946.8 517.1L946.8 520.5L950.6 520L949.8 516.7L948.8 512.4L947.9 508.1L947.4 503.7L946.9 498.9L946.9 494.4L947.6 490.1L948.7 486.1L950.2 482.5L952 479.2L954 476.1L956.3 473.3L959.6 469.3L962.8 465L965.7 460.7L968.5 456.5L971.1 452.2L973.9 448L976.7 443.9L979.6 439.8L982.7 435.9L985.9 432L989.2 428.1L992.4 424.2L995.6 420.1L998.6 416L1001.5 411.6L1003.9 406.8L1005.5 401.8L1006.2 396.9L1006.1 392.1L1005.2 387.4L1003.7 383L1001.6 378.7L999 374.5L996.3 370.3L993.8 366.1L991.3 361.8L989 357.5L986.9 353.4L985.4 349.6L984.5 345.8L984 342.1L984 338.2L984.5 334.3L985.7 330.2L987.6 326L990 321.8L992.6 317.6L995.5 313.6L998.5 309.6L1001.7 305.7L1004.9 301.8L1008.2 297.9L1011.3 293.9L1014.2 289.8L1016.9 285.5L1019.3 281.1L1021.5 276.6L1023.5 272.3L1025.4 268L1027.4 263.8L1029.5 259.6L1031.7 255.5L1034 251.4L1036.5 246.8L1038.5 242L1039.8 237.1L1040.4 232L1040.1 226.9L1039 221.8L1037.1 216.9L1034.4 212.4L1031.1 207.9L1027.7 203.5L1024.4 199.1L1021.2 194.7L1018.5 190.5L1015.9 186.2L1013.5 181.7L1011.3 177.3L1009.1 172.7L1006.9 168.2L1004.6 163.8L1002.1 159.4L999.8 155.5L997.3 151.7L994.7 147.9L992.1 144.2L989.6 140.5L987.2 136.4L985.8 132.3L985.1 128.3L985.3 124.3L986.3 120.6L987.9 117L990.3 113.6L993.2 110.2L996.8 106.3L1000.3 102.1L1003.5 97.8L1006.7 93.2L1009.2 88.5L1011.1 83.7L1012.2 78.8L1012.6 73.9L1012.3 69.1L1011.4 64.3L1009.9 59.4L1007.9 54.7L1005.7 50L1003.6 45.5L1001.4 41L999 36.5L996.4 32.2L993.6 28Z" fill="#e63c10"/>
<path d="M987.4 31.4L989.5 36L991.7 40.5L994.1 44.9L996.7 49.2L999.4 53.5L1002 57.7L1004.2 61.7L1005.5 65.7L1006.1 69.7L1006 73.5L1005.2 77.2L1003.7 80.8L1001.6 84.4L999 88L995.7 92.2L992.7 96.6L989.8 101.2L987.1 106L985 110.7L983.6 115.3L982.9 119.8L982.7 124.2L982.8 128.5L983.7 132.9L985.3 137.2L987.5 141.6L989.8 145.5L992 149.5L994.1 153.6L996.2 157.6L998.5 161.6L1001.1 165.8L1003.9 170L1006.7 174.1L1009.2 178.5L1011.7 182.8L1014.1 187.2L1016.6 191.5L1019 195.9L1021.4 200.8L1023.3 205.9L1025.3 211.1L1027.3 216.1L1028.9 220.4L1030 224.4L1030.8 228.2L1031.3 232.1L1031.3 236L1030.9 240L1029.9 244.1L1028.2 248.5L1026.2 252.6L1024 256.7L1021.7 260.8L1019.3 264.8L1016.8 268.7L1014.4 272.7L1011.8 277L1009.4 281.3L1007.2 285.8L1005.1 290.3L1003.1 294.9L1001.1 299.5L999.1 304.1L996.5 308.4L993.9 312.6L991.2 316.7L988.6 320.8L985.9 325L983.6 329.2L981.9 333.5L980.6 337.7L979.9 342.1L980.1 346.5L981.2 350.9L983 355.3L985.6 359.5L988.5 363.6L991.4 367.6L994.1 371.7L996.7 375.8L998.9 380L1000.1 384.1L1000.5 388.1L1000.2 391.9L999.2 395.6L997.7 399.1L995.6 402.6L993.1 406.2L990.1 410.2L987.4 414.5L984.8 419L982.3 423.5L979.9 427.9L977.5 432.2L974.9 436.5L972.1 440.7L969.2 444.7L966.2 448.7L963.1 452.6L960 456.6L956.8 460.8L953.9 465.1L951 469.7L949.1 473.4L947.7 477.3L946.8 481.4L946.2 485.6L945.5 489.9L945.2 494.3L945.3 499L945.8 503.9L946.4 508.3L946.9 512.7L947.5 517L947.9 520.4L949.5 520.2L949.1 516.8L948.5 512.5L947.9 508.1L947.4 503.7L946.9 498.9L946.8 494.4L947.1 490L947.7 485.9L949.1 482.1L950.9 478.7L953 475.5L955.3 472.6L958.6 468.6L961.8 464.3L964.8 460L967.5 455.8L970.2 451.5L972.9 447.3L975.7 443.2L978.6 439.1L981.7 435.2L984.9 431.3L988.2 427.4L991.4 423.5L994.6 419.5L997.6 415.3L1000.5 410.9L1002.8 406.3L1004.4 401.4L1005 396.7L1004.9 392L1004 387.6L1002.6 383.3L1000.5 379.2L998.1 375L995.4 370.8L992.8 366.7L990.3 362.4L987.9 358.2L985.8 354L984.3 349.9L983.3 346L982.8 342.1L982.8 338.1L983.4 334L985 329.9L987.3 325.8L989.9 321.7L992.6 317.6L995.2 313.4L997.9 309.3L1000.7 305.1L1003.9 301.2L1007.1 297.3L1010.2 293.3L1013.1 289.2L1015.8 284.9L1018.2 280.5L1020.5 276L1022.4 271.7L1024.3 267.5L1026.3 263.2L1028.4 259.1L1030.6 254.9L1033 250.8L1035.4 246.3L1037.3 241.7L1038.6 236.9L1039.2 232L1038.9 227.1L1037.9 222.2L1036 217.4L1033.3 212.9L1030 208.4L1026.7 204.1L1023.3 199.7L1020.4 195.1L1018 190.7L1015.5 186.4L1013.1 182L1010.6 177.7L1008.1 173.3L1005.9 168.8L1003.5 164.4L1001.1 160L998.7 156.1L996.2 152.3L993.7 148.6L991.2 144.7L988.9 140.8L986.7 136.6L985.2 132.4L984.4 128.3L984.3 124.3L985.1 120.3L986.8 116.6L989.2 113L992.2 109.5L995.9 105.6L999.3 101.4L1002.6 97.1L1005.7 92.5L1008.2 88L1010 83.2L1011 78.5L1011.4 73.8L1011.1 69.2L1010.3 64.6L1008.8 59.9L1006.8 55.2L1004.7 50.6L1002.5 46L1000.3 41.5L997.9 37.1L995.3 32.8L992.6 28.6Z" fill="#ff7a1f"/>
<path d="M988.7 30.7L990.7 35.3L992.9 39.8L995.4 44.2L997.9 48.5L1000.6 52.8L1003.2 57L1005.5 61.2L1006.9 65.4L1007.5 69.5L1007.4 73.6L1006.5 77.5L1005 81.3L1002.9 85L1000.1 88.7L996.9 93L993.8 97.4L991 102L988.3 106.8L986.2 111.4L984.5 115.7L983.2 119.9L982.7 124.2L982.8 128.5L983.7 132.9L985.3 137.2L987.5 141.6L989.8 145.5L992.2 149.4L994.5 153.4L996.8 157.3L999.1 161.2L1001.7 165.5L1004.2 169.8L1006.7 174.1L1009.2 178.5L1011.7 182.8L1014.1 187.2L1016.6 191.5L1019 195.9L1021.7 200.6L1024.3 205.4L1026.5 210.4L1028.5 215.4L1030.1 219.8L1031.4 224L1032.2 228L1032.7 232.1L1032.7 236.1L1032.2 240.3L1031.2 244.7L1029.5 249.1L1027.4 253.2L1025.2 257.4L1022.9 261.4L1020.5 265.4L1018 269.4L1015.6 273.4L1013.1 277.7L1010.7 282L1008.4 286.5L1006.3 291L1004.3 295.6L1001.8 300L999.2 304.2L996.5 308.4L993.9 312.6L991.2 316.7L988.6 320.8L985.9 325L983.6 329.2L981.9 333.5L980.9 337.8L980.5 342.1L980.9 346.4L982 350.7L983.7 355L986.1 359.3L988.8 363.4L991.4 367.6L994.1 371.7L996.7 375.8L999 379.9L1000.6 383.9L1001.5 388L1001.6 392L1000.6 395.8L999 399.6L996.9 403.2L994.2 406.9L991.3 411L988.5 415.3L986 419.8L983.5 424.3L981.1 428.7L978.6 433L976 437.3L973.2 441.5L970.3 445.5L967.3 449.5L964.2 453.4L961.1 457.4L958 461.6L955 466L952.2 470.5L950.4 474.1L948.6 477.7L947.2 481.5L946.2 485.6L945.5 489.9L945.2 494.3L945.3 499L945.8 503.9L946.4 508.3L946.9 512.7L947.5 517L947.9 520.4L949.5 520.2L949.1 516.8L948.5 512.5L947.9 508.1L947.4 503.7L946.9 498.9L946.8 494.4L947.1 490L947.7 485.9L948.7 482L950.1 478.3L951.8 474.9L954.2 471.8L957.5 467.7L960.6 463.5L963.6 459.2L966.3 455L969 450.7L971.7 446.5L974.6 442.4L977.5 438.3L980.6 434.4L983.8 430.5L987 426.7L990.3 422.7L993.5 418.7L996.5 414.5L999.3 410.2L1001.6 405.6L1003 401L1003.7 396.4L1003.5 392L1003.1 387.7L1002.1 383.5L1000.4 379.2L998.1 375L995.4 370.8L992.8 366.7L990.1 362.6L987.5 358.4L985.1 354.3L983.5 350.2L982.5 346.1L982.1 342.1L982.5 338L983.4 334L985 329.9L987.3 325.8L989.9 321.7L992.6 317.6L995.2 313.4L997.9 309.3L1000.6 305L1003.2 300.8L1005.9 296.6L1009 292.6L1011.9 288.5L1014.6 284.2L1017 279.8L1019.2 275.3L1021.2 271.1L1023.1 266.8L1025.1 262.6L1027.2 258.4L1029.4 254.3L1031.7 250.2L1034.1 245.8L1036 241.3L1037.2 236.7L1037.8 232L1037.6 227.3L1036.5 222.5L1034.7 217.9L1032.1 213.6L1028.8 209.1L1025.7 204.6L1023.1 199.9L1020.4 195.1L1018 190.7L1015.5 186.4L1013.1 182L1010.6 177.7L1008.1 173.3L1005.6 169L1003 164.7L1000.5 160.4L998.2 156.5L995.8 152.6L993.5 148.6L991.2 144.7L988.9 140.8L986.7 136.6L985.2 132.4L984.4 128.3L984.3 124.3L984.8 120.2L986 116.2L988 112.3L991.1 108.7L994.7 104.7L998.2 100.6L1001.4 96.3L1004.5 91.7L1006.9 87.3L1008.7 82.7L1009.6 78.2L1010 73.7L1009.7 69.3L1008.9 64.9L1007.5 60.4L1005.6 55.8L1003.4 51.3L1001.3 46.7L999.1 42.2L996.7 37.8L994.1 33.5L991.3 29.3Z" fill="#ffd45c" opacity="0.9"/>
<path d="M949.7 468.9L947.5 472.5L945.6 476.4L944 480.6L942.9 484.9L942.2 489.5L941.9 494.3L942 499.2L942.5 504.3L943.1 508.7L943.7 513.1L944.2 517.4L944.6 520.7L945 524.2L945.4 527.8L945.7 531.6L946.1 535.5L946.4 539.6L946.6 543.8L954.8 543.3L954.5 539L954.2 534.9L953.9 530.9L953.6 527L953.2 523.3L952.8 519.8L952.4 516.4L951.8 512L951.2 507.7L950.7 503.4L950.2 498.7L950.1 494.4L950.4 490.4L951 486.6L951.9 483L953.1 479.6L954.6 476.5L956.6 473.3Z" fill="#e63c10"/>
<path d="M951.1 469.8L948.9 473.2L947 477L945.6 481L944.5 485.2L943.8 489.7L943.5 494.3L943.6 499.1L944.1 504.1L944.7 508.5L945.2 512.9L945.8 517.2L946.2 520.6L946.6 524L947 527.7L947.3 531.4L947.7 535.4L948 539.5L948.2 543.7L948.5 548.1L948.8 552.6L953.7 552.4L953.5 547.9L953.2 543.4L952.9 539.1L952.6 535L952.3 531L952 527.2L951.6 523.5L951.2 520L950.8 516.6L950.2 512.2L949.6 507.9L949.1 503.6L948.6 498.8L948.5 494.4L948.8 490.2L949.4 486.2L950.3 482.5L951.6 479L953.3 475.7L955.3 472.5Z" fill="#ff7a1f"/>
<path d="M952.3 470.5L950.1 473.9L948.3 477.6L946.9 481.4L945.9 485.5L945.2 489.8L944.9 494.3L945 499L945.5 504L946.1 508.3L946.6 512.7L947.2 517.1L947.6 520.4L948 523.9L948.4 527.5L948.7 531.3L949.1 535.3L951.2 535.1L950.9 531.1L950.6 527.3L950.2 523.6L949.8 520.1L949.4 516.8L948.8 512.4L948.2 508.1L947.7 503.7L947.2 498.9L947.1 494.4L947.4 490.1L948 486L949 482.1L950.3 478.4L952 475L954.1 471.7Z" fill="#ffd45c" opacity="0.9"/>
<ellipse cx="951" cy="556" rx="14" ry="5.6" fill="none" stroke="#fff0b4" stroke-width="1.4" opacity="0.7"/>
<ellipse cx="951" cy="556" rx="24" ry="9.4" fill="none" stroke="#fff0b4" stroke-width="1.4" opacity="0.45"/>
<ellipse cx="951" cy="556" rx="35" ry="13.6" fill="none" stroke="#fff0b4" stroke-width="1.4" opacity="0.25"/>
<path d="M1005.4 177.7L1010.2 179.9L1015 182.2L1019.8 184.5L1024.6 186.7L1029.4 189L1034.3 191.3L1039 193.5L1041.5 194.7L1043.7 196.1L1045.8 197.6L1047.7 199.3L1049.5 201.1L1051.1 203.1L1052.6 205.3L1054 207.8L1056.2 212.5L1058.5 217.3L1060.8 222.1L1063.1 226.9L1065.4 231.7L1067.7 236.5L1071.1 235L1069 230.1L1067 225.2L1064.9 220.3L1062.8 215.4L1060.7 210.5L1058.7 205.6L1057.4 202.7L1055.8 200L1054.1 197.4L1052.2 195L1050 192.8L1047.6 190.7L1045 188.9L1042.3 187.2L1037.5 184.7L1032.8 182.2L1028.1 179.7L1023.4 177.3L1018.7 174.8L1014 172.3L1009.4 169.8Z" fill="#0f0709"/>
<path d="M1006 176.6L1010.7 178.9L1015.5 181.2L1020.3 183.5L1025.1 185.8L1029.9 188.1L1034.7 190.4L1039.5 192.7L1041.9 193.9L1044.2 195.4L1046.4 196.9L1048.3 198.7L1050.1 200.6L1051.8 202.7L1053.3 205L1054.6 207.5L1056.8 212.3L1059.1 217.1L1061.4 221.9L1063.6 226.7L1065.9 231.5L1068.1 236.3L1070.6 235.2L1068.5 230.3L1066.4 225.4L1064.3 220.5L1062.2 215.7L1060.1 210.8L1058 205.9L1056.7 203.1L1055.2 200.4L1053.5 197.9L1051.5 195.6L1049.4 193.4L1047.1 191.5L1044.5 189.7L1041.8 188.1L1037.1 185.6L1032.4 183.1L1027.7 180.7L1023 178.2L1018.2 175.8L1013.5 173.3L1008.8 170.9Z" fill="#2a1216"/>
<path d="M1006.5 175.5L1011.3 177.9L1016 180.2L1020.8 182.5L1025.6 184.8L1030.4 187.2L1035.1 189.5L1039.9 191.8L1042.4 193.1L1044.8 194.6L1046.9 196.3L1048.9 198.1L1050.7 200.1L1052.4 202.3L1053.9 204.6L1055.2 207.2L1057.5 212L1059.7 216.8L1061.9 221.6L1064.1 226.4L1066.4 231.3L1068.6 236.1L1070.2 235.4L1068 230.5L1065.9 225.7L1063.8 220.8L1061.6 215.9L1059.5 211.1L1057.4 206.2L1056.1 203.4L1054.6 200.8L1052.8 198.4L1050.9 196.2L1048.8 194.1L1046.5 192.2L1044.1 190.5L1041.4 188.9L1036.6 186.5L1031.9 184.1L1027.2 181.6L1022.5 179.2L1017.7 176.8L1013 174.4L1008.3 171.9Z" fill="#ff7a1f"/>
<path d="M1007 174.5L1011.7 176.9L1016.5 179.3L1021.3 181.6L1026 184L1030.8 186.3L1035.6 188.7L1040.3 191L1042.9 192.4L1045.3 194L1047.5 195.7L1049.5 197.6L1051.3 199.6L1053 201.9L1054.5 204.3L1055.8 206.9L1058 211.7L1060.2 216.6L1062.4 221.4L1064.6 226.3L1066.7 231.1L1068.9 235.9L1069.8 235.5L1067.7 230.7L1065.5 225.8L1063.3 221L1061.1 216.2L1058.9 211.3L1056.8 206.5L1055.5 203.8L1054 201.2L1052.3 198.9L1050.4 196.7L1048.3 194.7L1046.1 192.9L1043.6 191.2L1041 189.7L1036.2 187.3L1031.5 184.9L1026.8 182.5L1022 180.1L1017.3 177.7L1012.5 175.3L1007.8 172.9Z" fill="#ffd45c"/>
<ellipse cx="1069.4" cy="235.7" rx="5" ry="3.4" fill="#0f0709"/>
<ellipse cx="1069.4" cy="235.7" rx="3.6" ry="2.2" fill="#ff7a1f"/>
<ellipse cx="1069.4" cy="235.7" rx="1.8" ry="1" fill="#ffd45c"/>
<path d="M979.8 341.9L984.5 343.9L989.2 346L993.8 348L998.5 350.1L1003.2 352.1L1005.7 353.2L1008 354.5L1010.1 355.9L1012.2 357.5L1014.1 359.3L1015.8 361.3L1017.5 363.4L1019 365.7L1021.6 370.3L1024.2 374.9L1026.8 379.6L1029.4 384.2L1032 388.8L1035.3 387L1033 382.3L1030.6 377.5L1028.3 372.8L1025.9 368L1023.6 363.3L1022.1 360.5L1020.4 357.8L1018.6 355.3L1016.5 353L1014.3 350.8L1011.8 348.8L1009.2 347L1006.4 345.5L1001.8 343.1L997.2 340.8L992.7 338.5L988.1 336.2L983.5 333.9Z" fill="#0f0709"/>
<path d="M980.3 340.8L985 342.9L989.6 345L994.3 347L999 349.1L1003.6 351.2L1006.2 352.4L1008.5 353.7L1010.7 355.3L1012.8 356.9L1014.7 358.8L1016.5 360.8L1018.1 363L1019.6 365.4L1022.2 370L1024.7 374.6L1027.3 379.3L1029.9 383.9L1032.4 388.5L1034.9 387.2L1032.5 382.5L1030.1 377.8L1027.7 373.1L1025.3 368.3L1022.9 363.6L1021.5 360.9L1019.8 358.3L1018 355.9L1015.9 353.6L1013.7 351.5L1011.3 349.6L1008.7 347.9L1006 346.4L1001.4 344.1L996.8 341.8L992.2 339.5L987.6 337.3L983 335Z" fill="#2a1216"/>
<path d="M980.8 339.7L985.5 341.8L990.1 343.9L994.8 346.1L999.4 348.2L1004.1 350.3L1006.6 351.6L1009 353L1011.3 354.6L1013.4 356.3L1015.3 358.2L1017.1 360.3L1018.7 362.6L1020.2 365.1L1022.8 369.7L1025.3 374.3L1027.8 379L1030.4 383.6L1032.9 388.3L1034.4 387.5L1032 382.8L1029.6 378.1L1027.2 373.4L1024.7 368.7L1022.3 363.9L1020.8 361.3L1019.2 358.8L1017.4 356.4L1015.3 354.2L1013.1 352.2L1010.8 350.4L1008.2 348.7L1005.5 347.3L1000.9 345L996.3 342.8L991.7 340.6L987.1 338.3L982.5 336.1Z" fill="#ff7a1f"/>
<path d="M981.3 338.7L985.9 340.9L990.6 343L995.2 345.2L999.8 347.3L1004.5 349.5L1007.1 350.8L1009.5 352.3L1011.8 353.9L1013.9 355.7L1015.9 357.7L1017.7 359.9L1019.3 362.2L1020.8 364.8L1023.3 369.4L1025.8 374.1L1028.3 378.8L1030.7 383.4L1033.2 388.1L1034.1 387.7L1031.6 383L1029.1 378.3L1026.7 373.6L1024.2 368.9L1021.7 364.2L1020.3 361.6L1018.6 359.2L1016.8 356.9L1014.8 354.8L1012.6 352.9L1010.3 351.1L1007.8 349.5L1005.1 348.1L1000.5 345.9L995.9 343.7L991.3 341.5L986.7 339.3L982 337.1Z" fill="#ffd45c"/>
<ellipse cx="1033.7" cy="387.9" rx="5" ry="3.4" fill="#0f0709"/>
<ellipse cx="1033.7" cy="387.9" rx="3.6" ry="2.2" fill="#ff7a1f"/>
<ellipse cx="1033.7" cy="387.9" rx="1.8" ry="1" fill="#ffd45c"/>
<path d="M1008.9 40.7Q1009.7 41.6 1008.8 42.5Q1008 43.3 1006.3 43.3Q1004.7 43.2 1003.7 42.4Q1002.6 41.6 1003.7 40.9Q1004.8 40.1 1006.5 39.9Q1008.2 39.7 1008.9 40.7Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<circle cx="1000.6" cy="70.8" r="1.9" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<path d="M996.1 85.5Q997 86 996.3 86.7Q995.5 87.3 994 87.2Q992.5 87.1 991.7 86.6Q991 86 991.8 85.6Q992.6 85.1 993.9 85Q995.2 85 996.1 85.5Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M983.4 104Q984.1 104.7 983.3 105.3Q982.4 105.9 981 106Q979.5 106.1 978.6 105.4Q977.7 104.7 978.7 104.1Q979.7 103.5 981.2 103.4Q982.7 103.4 983.4 104Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M980.9 130.2Q981.6 131.1 980.8 131.9Q980.1 132.7 978.8 132.8Q977.5 132.8 977.1 131.9Q976.7 131.1 977.2 130.3Q977.7 129.6 978.9 129.4Q980.1 129.3 980.9 130.2Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<circle cx="989.6" cy="156.6" r="1.3" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<circle cx="1004" cy="178" r="1.4" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<circle cx="1035.3" cy="206.9" r="1.4" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<circle cx="1043.9" cy="236.3" r="1.6" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<circle cx="1015.9" cy="260.9" r="1.3" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<circle cx="998.1" cy="290.9" r="1.2" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<path d="M997.4 320.4Q998.2 320.9 997.4 321.5Q996.7 322 995.1 322.1Q993.6 322.1 992.9 321.5Q992.2 320.9 992.7 320.2Q993.2 319.5 994.9 319.7Q996.5 319.9 997.4 320.4Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M990.7 346.1Q991.2 346.8 990.7 347.6Q990.2 348.4 988.6 348.4Q987 348.5 986.2 347.6Q985.4 346.8 986.2 346Q987 345.2 988.6 345.2Q990.2 345.3 990.7 346.1Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<circle cx="987.7" cy="371.4" r="1.7" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<path d="M1013.3 390.3Q1013.9 391 1013.3 391.8Q1012.8 392.5 1010.9 392.5Q1009.1 392.4 1008.3 391.7Q1007.6 391 1008.3 390.4Q1009.1 389.7 1010.9 389.7Q1012.7 389.7 1013.3 390.3Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M994 431.1Q994.9 431.7 994.1 432.4Q993.4 433.1 991.9 433Q990.3 432.9 989.7 432.3Q989.1 431.7 989.8 431.2Q990.5 430.7 991.9 430.6Q993.2 430.5 994 431.1Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<circle cx="966.6" cy="439.4" r="1.6" fill="#ff7a1f" stroke="#0f0709" stroke-width="0.8"/>
<path d="M949.7 466.8Q950.6 467.5 949.5 468.1Q948.4 468.6 947.1 468.7Q945.8 468.7 945.2 468.1Q944.5 467.5 945.1 466.8Q945.7 466.2 947.2 466.1Q948.8 466 949.7 466.8Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M944 503.3Q945 503.8 943.9 504.4Q942.9 504.9 941.3 504.9Q939.8 505 938.9 504.4Q938.1 503.8 938.8 503.1Q939.4 502.4 941.2 502.6Q943.1 502.7 944 503.3Z" fill="#2a1216" stroke="#0f0709" stroke-width="1" stroke-linejoin="round"/>
<path d="M560.1 -37.1L560.8 -31.2L561.2 -25.6L561.4 -20.1L561.4 -14.7L561.3 -9.5L561.2 -4.4L561.3 0.8L561.4 6.1L561.5 11.4L561.4 17L560.9 22.7L560.3 28.6L559.6 34.7L559 41.1L558.7 47.5L558.6 54.2L558.6 60.9L558.7 67.6L558.7 74.3L558.6 80.9L558.6 87.5L558.8 93.9L559.2 100L559.9 106L560.6 111.7L561.2 117.2L561.5 122.6L561.6 127.9L561.6 133L561.5 138.2L561.6 143.4L561.7 148.7L561.7 154.2L561.6 159.9L561.1 165.7L560.4 171.8L559.6 178L558.8 184.4L558.3 190.9L558.1 197.6L558.1 204.3L558.2 211.1L558.3 217.7L558.4 224.3L558.5 230.8L558.7 237.1L559.2 243.1L560 248.9L560.7 253.7L561.1 254.1L561.6 252L563.1 248.6L565.9 244.9L569.5 242L572.6 240.5L574.2 240L573.3 240L568.4 240L561.5 240.3L553.5 241.3L544.2 244.7L536 250.4L529.8 257.4L525.7 264.7L523 271.7L521.4 278.5L520.4 284.8L519.4 291.6L518.5 298.1L517.8 304.7L517.4 311.5L517.5 318.3L517.7 325L518 331.7L518.4 338.3L518.7 344.7L519 351L519.6 357L520.3 362.7L521.2 368.3L522.1 374.6L523.3 381.6L525.6 389.9L529.7 398.3L535.9 406.2L543.8 412.5L552.6 416.8L561.3 419L568.8 419.7L574.8 419.7L578.7 419.5L574.8 418.8L568.8 416.2L563.7 411.9L560.8 407.5L559.7 404.5L559.3 403.3L559.2 403.8L558.8 406.3L557.9 412.3L557.2 419L556.9 425.8L557 432.7L557.5 439.4L558.1 446.1L558.7 452.6L559.3 459L559.8 465.1L560.3 471.1L561 476.8L561.8 482.3L562.5 487.7L563.1 492.9L563.2 498.2L562.9 503.5L562.4 508.8L561.7 514.2L561 519.7L560.5 525.5L559.9 531.5L559.4 537.7L558.7 544.1L558 550.6L557.3 557.3L556.9 564.1L556.9 571L557.3 577.8L558 584.5L558.9 591L559.7 597.3L560.4 603.5L560.9 609.5L561.3 615.3L561.8 620.8L562.4 626.3L562.8 631.6L563.1 636.8L562.9 642.1L562.4 647.4L561.7 652.7L560.8 658.2L560 664L559.4 669.9L558.9 676.1L558.5 682.4L558.1 689L557.7 695.7L557.3 702.4L557.2 709.3L557.4 716.1L558.1 722.8L559 729.3L559.9 735.7L560.7 741.9L561.3 747.9L561.6 753.8L561.8 759.4L562 764.9L562.3 770.2L562.5 775.4L562.5 780.7L562.2 785.9L561.6 791.3L560.8 796.8L559.9 802.4L559.2 808.3L558.7 814.5L558.4 820.8L558.3 827.3L558.1 834L557.9 840.8L557.8 847.6L557.9 854.4L558.3 861.1L558.9 867.7L559.8 874.1L560.7 880.3L561.3 886.4L561.7 892.3L561.8 897.9L561.8 903.4L561.7 908.8L561.8 914L561.9 919.3L561.8 924.5L561.5 929.9L561 935.3L560.2 941L559.4 946.8L558.9 952.9L558.5 959.2L558.5 965.7L558.5 972.4L558.5 979.1L558.5 985.9L558.4 992.7L558.5 999.4L558.8 1006.1L559.4 1012.3L619.6 1007.6L619.3 1001.8L619 996.4L618.6 991.2L618.2 986L617.9 980.7L617.7 975.4L617.9 970L618.3 964.4L618.9 958.6L619.6 952.7L620.3 946.5L620.9 940.1L621.2 933.6L621.5 926.9L621.6 920.1L621.7 913.3L621.7 906.5L621.8 899.8L621.7 893.2L621.5 886.8L621 880.6L620.4 874.6L619.7 868.8L618.9 863.3L618.3 857.9L617.9 852.6L617.7 847.3L617.8 842.1L618.1 836.8L618.3 831.4L618.6 825.9L618.9 820.1L619.2 814.2L619.6 808L620.1 801.7L620.7 795.2L621.4 788.6L622.1 781.8L622.5 775L622.6 768.2L622.4 761.5L621.9 754.9L621.2 748.4L620.5 742.2L619.9 736.2L619.4 730.3L619.1 724.7L618.8 719.3L618.5 714L618.2 708.7L617.9 703.5L617.6 698.2L617.6 692.8L617.8 687.3L618.3 681.6L619 675.7L619.9 669.7L620.7 663.4L621.4 656.9L621.9 650.3L622.1 643.5L622.2 636.7L622.1 629.9L621.9 623.2L621.8 616.5L621.5 610L621.2 603.7L620.7 597.6L620 591.8L619.2 586.2L618.4 580.7L617.8 575.4L617.3 570.1L617.2 564.9L617.4 559.6L617.8 554.3L618.3 548.8L618.8 543.1L619.3 537.3L619.8 531.2L620.2 525L620.8 518.5L621.4 511.9L622 505.2L622.5 498.4L622.8 491.6L622.8 484.8L622.5 478.1L621.8 471.6L621 465.3L620.1 459.2L619.3 453.4L618.7 447.7L618.3 442.2L618.1 436.8L617.9 431.5L617.7 426.3L617.6 421L617.6 415.7L617.7 409.7L617.8 403.8L617.5 397L616.2 389.6L613.2 381.6L607.8 373.3L599.5 366.1L589.6 361.7L581 360.3L574.8 359.9L570.6 359.7L570.2 359.6L572.2 360L575.2 361.4L578.4 363.9L580.7 367L581.9 369.5L582.1 370.7L582 369.3L581.6 363.7L581.2 357.3L580.7 351.1L580.2 345L579.6 339.3L578.9 333.7L578.2 328.3L577.5 323L577 317.7L576.9 312.5L577.1 307.2L577.5 301.9L578.2 296.4L578.9 291.2L579.3 289.2L579.5 288.9L579.1 289.8L577.8 292.1L574.9 295.1L570.6 298L566.1 299.5L563.5 299.9L568.4 299.9L574.9 300.1L582.6 299.7L591.7 297.7L601.1 293.5L609.8 286.7L616.5 277.7L620.5 268L622.1 258.4L622.1 250.2L621.2 243.2L620.3 237.1L619.3 231.3L618.5 225.6L617.9 220.1L617.5 214.8L617.4 209.5L617.5 204.3L617.6 199.1L617.7 193.9L617.9 188.5L618.2 183L618.7 177.3L619.4 171.4L620.2 165.4L621.2 159.1L622.1 152.7L622.7 146.1L623.1 139.3L623.1 132.6L622.7 125.8L622.2 119.2L621.5 112.7L620.8 106.3L620.2 100.1L619.7 94.2L619.1 88.4L618.6 82.8L618.1 77.4L617.5 72.1L617.1 66.9L616.9 61.7L617 56.5L617.4 51.2L618.1 45.8L619 40.2L619.9 34.4L620.7 28.5L621.4 22.3L621.9 15.9L622.2 9.3L622.4 2.6L622.5 -4.1L622.5 -10.9L622.4 -17.6L622.2 -24.2L621.7 -30.6L620.9 -36.9L620 -42.9Z" fill="#ff5a1a" opacity="0.09"/>
<path d="M565.1 -37.6L565.7 -31.7L566.2 -26L566.4 -20.4L566.4 -15L566.3 -9.6L566.2 -4.3L566.3 1L566.4 6.3L566.5 11.8L566.3 17.4L565.9 23.2L565.3 29.1L564.6 35.2L564 41.5L563.7 47.9L563.6 54.4L563.6 60.9L563.7 67.5L563.7 74.1L563.6 80.6L563.6 87.1L563.7 93.4L564.2 99.5L564.8 105.5L565.6 111.2L566.2 116.8L566.5 122.3L566.6 127.7L566.6 133L566.5 138.3L566.6 143.6L566.6 149.1L566.7 154.6L566.5 160.4L566.1 166.2L565.4 172.2L564.6 178.4L563.8 184.7L563.3 191.2L563.1 197.7L563.1 204.3L563.2 210.9L563.3 217.5L563.4 224L563.4 230.4L563.7 236.6L564.2 242.6L564.9 248.4L565.7 253.4L566 254.5L566.4 253.3L567.5 251L569.5 248.3L572.1 246.2L574.2 245.2L574.9 245L573.4 245L568.4 245L561.7 245.3L554.5 246.2L546.4 249.2L539.2 254.2L533.8 260.3L530.2 266.8L527.8 273.1L526.3 279.4L525.3 285.4L524.4 292L523.5 298.4L522.8 304.9L522.4 311.6L522.5 318.2L522.7 324.9L523 331.4L523.3 337.9L523.6 344.3L524 350.5L524.6 356.5L525.3 362.3L526.2 367.9L527.1 374.2L528.2 380.7L530.3 388.2L534 395.7L539.5 402.7L546.4 408.3L554.2 412L562.1 414L568.9 414.7L574.8 414.7L578.9 414.6L576 414L571.4 411.9L567.5 408.6L565.3 405.3L564.5 403.2L564.3 402.8L564.2 403.8L563.8 406.6L562.9 412.6L562.2 419.2L561.9 425.9L562 432.6L562.5 439.2L563.1 445.8L563.7 452.2L564.3 458.5L564.8 464.6L565.3 470.6L566 476.3L566.8 481.9L567.5 487.4L568.1 492.8L568.2 498.2L567.9 503.6L567.4 509L566.7 514.5L566 520.2L565.4 526L564.9 532L564.4 538.2L563.7 544.5L563 550.9L562.3 557.5L561.9 564.2L561.9 570.9L562.3 577.6L563 584.1L563.9 590.6L564.7 596.9L565.3 603L565.8 609L566.3 614.8L566.8 620.5L567.3 626L567.8 631.4L568.1 636.8L567.9 642.2L567.4 647.6L566.6 653.1L565.8 658.7L565 664.4L564.4 670.4L563.9 676.5L563.5 682.9L563.1 689.3L562.6 695.9L562.3 702.5L562.2 709.2L562.4 715.9L563.1 722.5L564 729L564.9 735.3L565.7 741.4L566.3 747.4L566.6 753.3L566.8 759L567 764.6L567.3 770L567.5 775.4L567.5 780.8L567.2 786.2L566.6 791.6L565.7 797.2L564.9 802.9L564.1 808.8L563.7 814.9L563.4 821.2L563.3 827.7L563.1 834.2L562.9 840.9L562.8 847.6L562.9 854.2L563.2 860.8L563.9 867.3L564.8 873.7L565.7 879.9L566.3 885.9L566.7 891.8L566.8 897.6L566.8 903.1L566.7 908.6L566.8 914L566.9 919.3L566.8 924.7L566.5 930.2L565.9 935.7L565.2 941.4L564.4 947.3L563.8 953.4L563.5 959.6L563.4 966.1L563.5 972.6L563.5 979.2L563.5 985.9L563.4 992.5L563.5 999.2L563.8 1005.7L564.4 1011.9L614.6 1008L614.3 1002.2L614 996.7L613.6 991.3L613.2 986L612.9 980.6L612.7 975.1L612.9 969.6L613.3 964L613.9 958.2L614.6 952.2L615.3 946L615.9 939.7L616.2 933.3L616.5 926.7L616.6 920.1L616.7 913.4L616.7 906.7L616.8 900.1L616.7 893.6L616.5 887.3L616.1 881.1L615.4 875.1L614.7 869.3L613.9 863.7L613.3 858.2L612.9 852.7L612.7 847.4L612.8 842L613.1 836.6L613.4 831.1L613.6 825.5L613.9 819.7L614.2 813.7L614.6 807.6L615.1 801.3L615.8 794.9L616.4 788.3L617.1 781.7L617.5 775L617.6 768.4L617.4 761.7L616.9 755.2L616.2 748.9L615.5 742.7L614.9 736.7L614.4 730.8L614.1 725.1L613.8 719.6L613.5 714.1L613.2 708.8L612.9 703.4L612.6 698L612.6 692.5L612.8 686.9L613.3 681.1L614 675.2L614.9 669.2L615.7 663L616.4 656.6L616.9 650L617.1 643.4L617.2 636.7L617.1 630L616.9 623.4L616.8 616.9L616.5 610.5L616.2 604.2L615.7 598.1L615 592.2L614.2 586.6L613.4 581L612.8 575.6L612.3 570.2L612.2 564.8L612.4 559.4L612.8 554L613.3 548.4L613.8 542.7L614.3 536.8L614.8 530.7L615.3 524.5L615.8 518.1L616.4 511.6L617 505.1L617.5 498.4L617.8 491.7L617.8 485L617.5 478.5L616.8 472L616 465.8L615.1 459.7L614.3 453.8L613.7 448.1L613.3 442.5L613.1 437L612.9 431.6L612.7 426.2L612.6 420.9L612.6 415.4L612.7 409.4L612.8 403.8L612.5 397.5L611.3 390.9L608.8 383.8L604.1 376.5L596.9 370.4L588.3 366.5L580.8 365.3L574.8 364.9L570.5 364.7L569.5 364.5L570.6 364.7L572.6 365.7L574.8 367.5L576.4 369.6L577.2 371.2L577.2 371.6L577 369.8L576.6 364.1L576.2 357.7L575.7 351.5L575.2 345.5L574.6 339.7L573.9 334.1L573.2 328.6L572.5 323.2L572 317.8L571.9 312.4L572.1 307L572.6 301.6L573.2 296L574 290.7L574.4 288.3L574.7 287.4L574.6 287.7L573.7 289.1L571.6 291.4L568.4 293.5L565 294.7L563.3 294.9L568.4 294.9L574.8 295.1L581.9 294.7L590.1 293L598.5 289.3L606.2 283.3L612.1 275.4L615.7 266.7L617.2 258L617.1 250.5L616.2 243.7L615.3 237.6L614.3 231.8L613.5 226.1L612.9 220.5L612.5 215L612.4 209.7L612.5 204.3L612.6 199L612.7 193.6L612.9 188.2L613.3 182.6L613.7 176.8L614.4 170.9L615.3 164.9L616.2 158.7L617.1 152.3L617.7 145.9L618.1 139.3L618.1 132.6L617.8 126L617.2 119.5L616.5 113L615.8 106.8L615.2 100.6L614.7 94.6L614.2 88.8L613.6 83.2L613.1 77.7L612.5 72.3L612.1 67L611.9 61.7L612 56.3L612.4 50.9L613.1 45.4L614 39.7L614.9 34L615.8 28L616.4 21.8L616.9 15.5L617.2 9L617.4 2.5L617.5 -4.2L617.5 -10.8L617.4 -17.4L617.2 -23.9L616.7 -30.2L615.9 -36.4L615 -42.4Z" fill="#ff5a1a" opacity="0.14"/>
<path d="M569.2 -38L569.8 -32.1L570.3 -26.3L570.4 -20.7L570.2 -15.1L569.9 -9.7L569.8 -4.3L569.9 1.1L570.2 6.5L570.5 12.1L570.5 17.8L570.2 23.6L569.6 29.5L568.8 35.6L568.2 41.8L568 48.1L568 54.5L568.1 61L568.2 67.5L568.1 73.9L567.8 80.4L567.6 86.8L567.6 93.1L567.9 99.2L568.6 105.1L569.4 110.9L570.1 116.5L570.4 122.1L570.5 127.6L570.4 133L570.3 138.4L570.4 143.8L570.7 149.3L571 155L571 160.8L570.6 166.7L569.9 172.7L568.9 178.8L568.1 185L567.5 191.4L567.3 197.8L567.4 204.3L567.5 210.8L567.5 217.3L567.4 223.7L567.2 230L567.3 236.2L567.8 242.3L568.6 248.1L569.6 253.2L570 254.7L570.4 254.4L571.1 253L572.5 251.2L574.3 249.7L575.5 249.1L575.5 249L573.5 249.1L568.4 249.2L561.8 249.5L555.5 250.4L548.4 253.1L542.2 257.5L537.5 263L534.3 268.7L532.2 274.5L530.8 280.2L529.8 285.9L528.7 292.4L527.6 298.7L526.7 305.1L526.3 311.6L526.4 318.2L526.7 324.7L527 331.2L527.3 337.6L527.4 344L527.7 350.1L528.2 356.1L529.1 362L530.2 367.6L531.3 373.8L532.4 379.9L534.5 386.7L537.8 393.4L542.6 399.5L548.7 404.5L555.6 407.9L562.7 409.8L569.1 410.4L574.8 410.4L579.1 410.2L577.1 409.8L573.7 408.2L570.8 405.7L569.3 403.3L568.8 402.1L568.7 402.3L568.5 403.8L567.9 406.8L566.8 412.8L565.9 419.3L565.6 425.9L565.7 432.5L566.3 439.1L567 445.5L567.7 451.9L568.2 458.1L568.7 464.3L569.2 470.2L570 476L571 481.7L571.9 487.2L572.6 492.7L572.8 498.2L572.5 503.7L571.7 509.3L570.9 514.8L570.1 520.5L569.5 526.4L569 532.4L568.5 538.5L567.7 544.8L566.9 551.2L566 557.7L565.5 564.2L565.5 570.9L566 577.4L567 583.9L568 590.3L569 596.5L569.6 602.6L570.1 608.6L570.5 614.5L571 620.2L571.7 625.8L572.3 631.3L572.6 636.8L572.4 642.3L571.8 647.8L570.8 653.4L569.7 659L568.7 664.8L568.1 670.8L567.7 676.9L567.4 683.2L567 689.6L566.5 696L566.1 702.6L565.9 709.2L566.2 715.8L567.1 722.3L568.2 728.6L569.3 734.9L570.2 741L570.8 747L571 752.9L571.1 758.7L571.2 764.3L571.5 769.9L571.7 775.4L571.8 780.8L571.4 786.3L570.6 791.9L569.6 797.5L568.5 803.2L567.7 809.2L567.3 815.3L567.2 821.5L567.2 828L567.2 834.4L567.1 841L566.9 847.5L567 854.1L567.4 860.6L568.2 867L569.2 873.3L570.2 879.4L570.9 885.5L571.1 891.4L571.1 897.2L570.8 902.9L570.7 908.5L570.7 913.9L570.8 919.4L570.8 924.9L570.5 930.4L569.8 936L568.9 941.8L568.1 947.6L567.5 953.7L567.3 960L567.5 966.3L567.7 972.8L567.9 979.4L567.9 985.9L567.8 992.4L567.8 999L568.1 1005.4L568.7 1011.6L610.9 1008.3L610.7 1002.4L610.4 996.9L609.9 991.4L609.3 985.9L608.8 980.5L608.5 974.9L608.5 969.3L608.9 963.6L609.6 957.7L610.3 951.8L611.1 945.7L611.6 939.4L612 933L612.1 926.5L612.2 920L612.3 913.4L612.5 906.9L612.7 900.4L612.9 893.9L612.8 887.6L612.5 881.4L611.8 875.4L610.9 869.6L610 863.9L609.3 858.4L608.8 852.9L608.6 847.4L608.7 841.9L609 836.4L609.3 830.8L609.5 825.1L609.6 819.3L609.8 813.3L610.1 807.1L610.6 800.9L611.3 794.6L612.1 788.2L612.9 781.6L613.5 775.1L613.8 768.5L613.6 762L613.1 755.5L612.3 749.2L611.6 743.1L611 737L610.5 731.2L610.2 725.4L610 719.8L609.7 714.3L609.3 708.8L608.8 703.3L608.3 697.8L608.1 692.2L608.2 686.5L608.7 680.7L609.6 674.8L610.6 668.8L611.5 662.6L612.3 656.3L612.8 649.8L613 643.3L613 636.7L613 630.2L612.9 623.6L612.9 617.2L612.8 610.8L612.6 604.5L612.1 598.5L611.4 592.6L610.4 586.9L609.4 581.3L608.6 575.7L608 570.3L607.8 564.8L608 559.3L608.5 553.7L609 548.1L609.6 542.3L610.1 536.4L610.5 530.3L610.9 524.1L611.4 517.8L612.1 511.4L612.8 504.9L613.5 498.4L614 491.8L614.2 485.2L613.9 478.7L613.2 472.3L612.2 466.1L611.2 460.1L610.3 454.2L609.6 448.4L609.2 442.7L609 437.2L608.8 431.7L608.6 426.2L608.4 420.7L608.2 415.2L608.2 409.1L608.3 403.8L607.9 398L606.9 392.1L604.7 385.8L600.7 379.5L594.6 374.1L587.2 370.8L580.6 369.6L574.8 369L570.4 368.6L568.9 368.3L569.3 368.3L570.6 368.9L572.1 370.2L573.2 371.7L573.5 372.6L573.4 372.3L573.1 370.1L572.7 364.4L572.3 358.1L571.9 351.9L571.5 345.9L570.8 340L570 334.4L569.1 328.8L568.2 323.3L567.6 317.8L567.3 312.3L567.5 306.8L568.1 301.3L568.9 295.6L569.8 290.2L570.3 287.6L570.8 286.2L570.9 285.9L570.4 286.7L568.9 288.3L566.6 289.8L564.1 290.6L563.2 290.8L568.4 290.8L574.7 291L581.4 290.8L588.9 289.3L596.5 286L603.5 280.7L608.9 273.6L612.2 265.7L613.6 257.8L613.4 250.7L612.5 244L611.4 238L610.2 232.2L609.2 226.4L608.5 220.8L608.2 215.2L608.1 209.8L608.2 204.3L608.3 198.9L608.5 193.4L608.6 187.9L608.9 182.2L609.3 176.4L610.1 170.5L611 164.5L612.2 158.4L613.2 152.1L614.1 145.7L614.5 139.2L614.4 132.6L614 126.1L613.3 119.7L612.5 113.3L611.8 107.1L611.2 101L610.6 95L610.1 89.2L609.6 83.5L608.9 78L608.2 72.5L607.7 67L607.3 61.6L607.4 56.1L607.9 50.6L608.7 45L609.8 39.4L610.9 33.6L611.9 27.6L612.6 21.5L613.1 15.2L613.3 8.8L613.5 2.3L613.6 -4.2L613.6 -10.7L613.6 -17.2L613.4 -23.6L612.9 -29.9L612.1 -36.1L611 -42.1Z" fill="#0f0709"/>
<path d="M571.7 -38.2L572.4 -32.3L572.9 -26.5L573 -20.9L572.8 -15.3L572.5 -9.8L572.4 -4.3L572.5 1.1L572.8 6.7L573.1 12.3L573.1 18L572.8 23.9L572.1 29.8L571.4 35.8L570.8 42L570.6 48.3L570.6 54.6L570.7 61.1L570.8 67.5L570.7 73.9L570.4 80.2L570.2 86.6L570.2 92.8L570.5 98.9L571.2 104.9L572 110.7L572.7 116.4L573 122L573.1 127.5L573 133L572.9 138.4L573 143.9L573.3 149.5L573.6 155.2L573.6 161L573.2 166.9L572.5 172.9L571.5 179L570.7 185.2L570.1 191.5L569.9 197.9L570 204.3L570.1 210.7L570.1 217.1L570 223.5L569.8 229.8L569.9 236L570.4 242L571.2 247.9L572.2 253.1L572.6 254.9L572.9 255.1L573.4 254.2L574.4 253L575.6 252L576.3 251.6L575.8 251.6L573.6 251.7L568.4 251.8L561.9 252.1L556 253L549.5 255.5L543.9 259.5L539.6 264.5L536.7 269.8L534.7 275.2L533.4 280.7L532.4 286.2L531.3 292.6L530.2 298.8L529.3 305.2L528.9 311.7L529 318.2L529.3 324.6L529.6 331.1L529.9 337.4L530 343.7L530.3 349.9L530.8 355.9L531.7 361.7L532.8 367.4L533.9 373.6L535 379.4L536.9 385.8L540 392L544.4 397.7L550.1 402.3L556.5 405.5L563.1 407.2L569.1 407.8L574.8 407.8L579.2 407.6L577.8 407.3L575 406L572.8 404L571.6 402.2L571.3 401.4L571.3 402L571.1 403.8L570.5 407L569.4 413L568.5 419.4L568.2 425.9L568.3 432.5L568.9 438.9L569.6 445.4L570.3 451.7L570.8 457.9L571.3 464L571.8 470L572.6 475.8L573.5 481.5L574.5 487.1L575.2 492.7L575.4 498.2L575.1 503.8L574.3 509.4L573.4 515L572.7 520.8L572.1 526.6L571.6 532.6L571.1 538.8L570.3 545L569.5 551.3L568.6 557.8L568.1 564.3L568.1 570.8L568.6 577.3L569.6 583.7L570.6 590L571.5 596.3L572.2 602.4L572.7 608.4L573.1 614.2L573.6 620L574.3 625.6L574.9 631.2L575.2 636.8L575 642.4L574.4 647.9L573.3 653.5L572.2 659.2L571.3 665L570.7 671L570.3 677.1L570 683.4L569.6 689.7L569.1 696.2L568.7 702.6L568.5 709.2L568.8 715.7L569.7 722.1L570.8 728.4L571.9 734.6L572.8 740.7L573.4 746.8L573.6 752.7L573.7 758.5L573.8 764.2L574.1 769.8L574.3 775.3L574.4 780.9L574 786.5L573.2 792.1L572.2 797.7L571.1 803.5L570.3 809.4L569.9 815.5L569.8 821.8L569.8 828.1L569.8 834.6L569.7 841L569.5 847.5L569.6 854L570 860.5L570.8 866.8L571.8 873.1L572.8 879.2L573.5 885.2L573.7 891.2L573.7 897L573.4 902.7L573.3 908.4L573.3 913.9L573.4 919.4L573.4 925L573.1 930.6L572.4 936.2L571.5 942L570.7 947.9L570.1 954L569.9 960.2L570.1 966.5L570.3 973L570.5 979.4L570.5 985.9L570.4 992.4L570.4 998.8L570.7 1005.2L571.3 1011.4L608.3 1008.5L608.1 1002.6L607.8 997L607.3 991.5L606.7 985.9L606.2 980.4L605.9 974.8L605.9 969.1L606.3 963.3L607 957.5L607.8 951.5L608.5 945.4L609 939.2L609.4 932.8L609.5 926.4L609.6 920L609.7 913.5L609.9 907L610.1 900.5L610.3 894.1L610.2 887.8L609.9 881.7L609.2 875.7L608.4 869.8L607.5 864.1L606.7 858.5L606.2 852.9L606 847.4L606.1 841.9L606.4 836.3L606.7 830.6L606.9 824.9L607 819L607.2 813L607.5 806.9L608 800.7L608.7 794.4L609.5 788L610.3 781.6L610.9 775.1L611.2 768.6L611 762.1L610.5 755.7L609.8 749.5L609 743.3L608.4 737.3L608 731.4L607.6 725.6L607.4 719.9L607.1 714.4L606.7 708.8L606.2 703.3L605.7 697.7L605.5 692L605.6 686.3L606.1 680.5L607 674.5L608 668.5L609 662.4L609.7 656.1L610.2 649.7L610.4 643.2L610.4 636.7L610.4 630.2L610.3 623.8L610.3 617.3L610.2 611L610 604.8L609.5 598.7L608.8 592.8L607.8 587.1L606.8 581.4L606 575.9L605.4 570.3L605.2 564.7L605.4 559.2L605.9 553.5L606.4 547.9L607 542.1L607.5 536.1L607.9 530.1L608.3 523.9L608.8 517.6L609.5 511.3L610.2 504.9L610.9 498.4L611.4 491.8L611.6 485.3L611.3 478.9L610.6 472.6L609.6 466.4L608.6 460.4L607.7 454.4L607 448.6L606.6 442.9L606.4 437.3L606.2 431.7L606 426.2L605.8 420.6L605.6 415L605.6 409L605.7 403.8L605.3 398.3L604.4 392.7L602.4 387L598.7 381.2L593.3 376.3L586.6 373.3L580.5 372.2L574.8 371.6L570.3 371.2L568.5 370.9L568.5 370.8L569.2 371.1L570.3 372L570.9 373L571.1 373.4L570.8 372.8L570.5 370.4L570.1 364.6L569.7 358.3L569.3 352.2L568.9 346.1L568.2 340.3L567.4 334.6L566.5 329L565.6 323.4L565 317.9L564.7 312.3L564.9 306.7L565.5 301.1L566.3 295.4L567.2 289.9L567.8 287.1L568.3 285.4L568.5 284.8L568.3 285.2L567.2 286.3L565.4 287.5L563.6 288.1L563.1 288.2L568.4 288.2L574.6 288.4L581 288.2L588.1 286.8L595.2 283.8L601.6 278.9L606.6 272.3L609.7 265L611 257.6L610.9 250.9L609.9 244.2L608.8 238.3L607.6 232.4L606.6 226.6L605.9 221L605.6 215.4L605.5 209.8L605.6 204.3L605.7 198.8L605.9 193.3L606 187.7L606.3 182L606.7 176.2L607.5 170.3L608.5 164.3L609.6 158.2L610.6 151.9L611.5 145.6L611.9 139.1L611.8 132.7L611.4 126.2L610.7 119.8L609.9 113.5L609.2 107.3L608.6 101.3L608.1 95.3L607.5 89.4L607 83.7L606.3 78.1L605.6 72.6L605.1 67.1L604.7 61.6L604.8 56L605.3 50.4L606.2 44.8L607.2 39.1L608.4 33.3L609.3 27.4L610 21.3L610.5 15L610.7 8.7L610.9 2.3L611 -4.2L611 -10.6L611 -17.1L610.8 -23.4L610.3 -29.7L609.5 -35.8L608.4 -41.8Z" fill="#2a1216"/>
<path d="M574.7 -38.5L575.4 -32.6L575.8 -26.8L575.9 -21.1L575.8 -15.4L575.5 -9.8L575.4 -4.3L575.5 1.2L575.8 6.8L576.1 12.5L576.1 18.3L575.8 24.1L575.1 30.1L574.4 36.1L573.8 42.2L573.5 48.5L573.6 54.8L573.7 61.1L573.8 67.4L573.7 73.7L573.4 80.1L573.2 86.3L573.1 92.6L573.5 98.6L574.2 104.6L575 110.4L575.7 116.1L576 121.8L576.1 127.4L576 132.9L575.9 138.5L576 144L576.3 149.7L576.6 155.5L576.6 161.3L576.2 167.2L575.4 173.2L574.5 179.2L573.7 185.4L573.1 191.7L572.9 198L573 204.3L573.1 210.7L573.1 217L572.9 223.3L572.8 229.5L572.9 235.7L573.4 241.7L574.2 247.6L575.2 252.9L575.6 255.1L575.8 255.8L576 255.7L576.6 255L577.2 254.5L577.2 254.4L576.3 254.6L573.7 254.6L568.4 254.8L562 255.1L556.6 255.9L550.9 258.1L545.8 261.8L542 266.2L539.4 271.1L537.6 276.1L536.3 281.3L535.4 286.5L534.3 292.8L533.2 299L532.3 305.3L531.9 311.7L532 318.1L532.3 324.5L532.6 330.9L532.8 337.2L533 343.5L533.3 349.6L533.8 355.6L534.7 361.5L535.8 367.2L536.9 373.3L537.9 378.9L539.7 384.8L542.5 390.4L546.6 395.6L551.7 399.7L557.5 402.6L563.5 404.3L569.2 404.8L574.8 404.8L579.3 404.6L578.5 404.4L576.6 403.4L575 402L574.3 400.9L574.2 400.7L574.2 401.7L574.1 403.8L573.5 407.1L572.4 413.1L571.5 419.5L571.2 425.9L571.3 432.4L571.9 438.8L572.6 445.2L573.3 451.4L573.8 457.6L574.3 463.7L574.8 469.7L575.6 475.5L576.5 481.3L577.5 486.9L578.2 492.6L578.4 498.3L578.1 503.9L577.3 509.6L576.4 515.3L575.7 521L575.1 526.9L574.6 532.9L574 539.1L573.3 545.2L572.5 551.5L571.6 557.9L571.1 564.3L571.1 570.8L571.6 577.2L572.6 583.6L573.6 589.8L574.5 596L575.2 602.1L575.7 608.1L576.1 614L576.6 619.8L577.3 625.5L577.9 631.1L578.2 636.8L578 642.4L577.4 648.1L576.3 653.8L575.2 659.5L574.3 665.3L573.7 671.3L573.3 677.4L573 683.6L572.6 689.9L572.1 696.3L571.7 702.7L571.5 709.1L571.8 715.6L572.6 721.9L573.8 728.2L574.9 734.4L575.8 740.4L576.4 746.5L576.6 752.4L576.7 758.3L576.8 764L577.1 769.7L577.3 775.3L577.4 781L577 786.6L576.2 792.3L575.2 798L574.1 803.8L573.3 809.7L572.9 815.8L572.8 822L572.8 828.3L572.8 834.7L572.7 841.1L572.5 847.5L572.6 853.9L573 860.3L573.7 866.6L574.8 872.8L575.8 878.9L576.5 884.9L576.7 890.9L576.6 896.8L576.4 902.6L576.3 908.3L576.3 913.9L576.4 919.5L576.4 925.1L576.1 930.8L575.4 936.5L574.5 942.3L573.7 948.2L573.1 954.2L572.9 960.4L573.1 966.7L573.3 973.1L573.5 979.5L573.5 985.9L573.4 992.3L573.4 998.7L573.7 1005L574.2 1011.2L605.3 1008.7L605.1 1002.8L604.8 997.1L604.3 991.5L603.7 985.9L603.2 980.3L602.9 974.6L602.9 968.9L603.3 963.1L604 957.2L604.8 951.2L605.5 945.1L606 938.9L606.4 932.7L606.5 926.3L606.6 919.9L606.7 913.5L606.9 907.1L607.1 900.7L607.3 894.4L607.2 888.1L606.9 882L606.2 876L605.4 870.1L604.5 864.3L603.7 858.7L603.2 853L603 847.4L603.1 841.8L603.4 836.1L603.7 830.4L603.9 824.6L604 818.7L604.2 812.7L604.5 806.6L605 800.4L605.7 794.2L606.5 787.9L607.3 781.5L607.9 775.1L608.2 768.7L608 762.3L607.5 755.9L606.8 749.7L606 743.6L605.4 737.6L605 731.7L604.7 725.8L604.4 720.1L604.1 714.5L603.7 708.9L603.2 703.2L602.7 697.6L602.5 691.9L602.6 686.1L603.1 680.2L604 674.3L605 668.2L606 662.1L606.7 655.9L607.2 649.6L607.4 643.2L607.4 636.7L607.4 630.3L607.3 623.9L607.3 617.6L607.2 611.3L607 605.1L606.5 599L605.8 593.1L604.9 587.3L603.9 581.6L603 576L602.4 570.3L602.2 564.7L602.4 559L602.9 553.4L603.5 547.6L604 541.8L604.5 535.8L604.9 529.8L605.3 523.6L605.8 517.4L606.5 511.1L607.2 504.8L607.9 498.4L608.4 491.9L608.6 485.5L608.3 479.1L607.6 472.8L606.6 466.7L605.6 460.6L604.7 454.7L604.1 448.9L603.6 443.1L603.4 437.4L603.2 431.8L603 426.2L602.8 420.5L602.6 414.8L602.6 408.8L602.7 403.8L602.4 398.6L601.5 393.5L599.7 388.3L596.5 383.2L591.7 378.9L585.8 376.2L580.4 375.2L574.8 374.6L570.2 374.2L568.1 373.8L567.5 373.6L567.6 373.7L568.1 374.1L568.4 374.6L568.2 374.5L567.8 373.3L567.5 370.6L567.1 364.8L566.7 358.6L566.4 352.4L565.9 346.4L565.2 340.6L564.4 334.8L563.5 329.1L562.6 323.5L562 317.9L561.7 312.2L561.9 306.6L562.5 300.9L563.3 295.2L564.2 289.6L564.8 286.5L565.4 284.6L565.8 283.5L565.8 283.5L565.2 284L564.1 284.8L563 285.1L563 285.2L568.4 285.2L574.5 285.4L580.6 285.2L587.1 284L593.6 281.3L599.4 276.8L604 270.9L606.8 264.2L608 257.4L607.9 251.1L606.9 244.5L605.8 238.5L604.6 232.7L603.6 226.9L602.9 221.2L602.6 215.5L602.5 209.9L602.6 204.3L602.7 198.8L602.9 193.1L603 187.5L603.3 181.7L603.8 175.9L604.5 170L605.5 164L606.6 157.9L607.6 151.7L608.5 145.4L608.9 139.1L608.8 132.7L608.4 126.3L607.7 120L606.9 113.8L606.2 107.6L605.6 101.5L605.1 95.6L604.6 89.7L604 84L603.3 78.3L602.6 72.7L602.1 67.1L601.7 61.5L601.8 55.9L602.3 50.3L603.2 44.6L604.3 38.9L605.4 33L606.3 27.1L607 21L607.5 14.8L607.7 8.5L607.9 2.2L608 -4.2L608 -10.6L608 -16.9L607.8 -23.2L607.3 -29.4L606.5 -35.5L605.4 -41.5Z" fill="#e63c10"/>
<path d="M577.1 -38.7L577.8 -32.8L578.2 -27L578.3 -21.2L578.2 -15.5L577.9 -9.9L577.8 -4.3L577.9 1.3L578.2 6.9L578.5 12.7L578.5 18.5L578.2 24.4L577.5 30.3L576.8 36.3L576.2 42.4L575.9 48.6L576 54.9L576.1 61.1L576.2 67.4L576.1 73.7L575.8 79.9L575.5 86.2L575.5 92.3L575.9 98.4L576.6 104.4L577.4 110.2L578.1 115.9L578.4 121.7L578.5 127.3L578.4 132.9L578.3 138.5L578.4 144.1L578.7 149.9L579 155.6L579 161.5L578.6 167.4L577.8 173.4L576.9 179.5L576.1 185.6L575.5 191.8L575.3 198L575.4 204.3L575.5 210.6L575.5 216.9L575.3 223.1L575.2 229.3L575.3 235.5L575.7 241.5L576.6 247.4L577.6 252.8L578 255.3L578.1 256.5L578.1 256.8L578.3 256.7L578.4 256.6L578 256.7L576.6 256.9L573.7 257L568.4 257.2L562.1 257.5L557.1 258.3L551.9 260.3L547.4 263.6L544 267.7L541.5 272.1L539.9 276.8L538.7 281.7L537.8 286.7L536.7 293L535.6 299.2L534.7 305.4L534.3 311.8L534.4 318.1L534.7 324.5L535 330.8L535.2 337L535.4 343.2L535.6 349.4L536.2 355.4L537 361.2L538.2 367L539.3 373.1L540.3 378.4L542 383.9L544.6 389.2L548.3 393.9L552.9 397.7L558.2 400.4L563.9 401.9L569.3 402.4L574.8 402.4L579.4 402.2L579.1 402L577.9 401.4L576.8 400.4L576.4 399.8L576.5 400.1L576.6 401.4L576.5 403.8L575.9 407.3L574.8 413.3L573.9 419.6L573.6 426L573.7 432.3L574.3 438.7L575 445L575.7 451.2L576.2 457.4L576.6 463.5L577.2 469.5L578 475.3L578.9 481.1L579.9 486.8L580.6 492.5L580.8 498.3L580.5 504L579.7 509.7L578.8 515.4L578 521.2L577.4 527.2L577 533.2L576.4 539.3L575.7 545.4L574.9 551.7L574 558L573.5 564.3L573.5 570.7L574 577.1L575 583.4L576 589.6L576.9 595.8L577.6 601.8L578 607.8L578.5 613.8L579 619.6L579.7 625.4L580.3 631.1L580.6 636.8L580.4 642.5L579.8 648.2L578.7 653.9L577.6 659.7L576.7 665.5L576.1 671.5L575.7 677.6L575.4 683.8L575 690.1L574.5 696.4L574.1 702.7L573.9 709.1L574.2 715.5L575 721.8L576.2 728L577.3 734.1L578.2 740.2L578.7 746.2L579 752.2L579.1 758.1L579.2 763.9L579.5 769.6L579.7 775.3L579.8 781L579.4 786.7L578.6 792.4L577.6 798.2L576.5 804L575.7 809.9L575.3 816L575.2 822.2L575.2 828.5L575.2 834.8L575.1 841.2L574.9 847.5L575 853.9L575.3 860.2L576.1 866.4L577.2 872.6L578.2 878.7L578.8 884.7L579.1 890.7L579 896.6L578.8 902.4L578.7 908.2L578.7 913.8L578.8 919.5L578.8 925.2L578.5 930.9L577.8 936.7L576.9 942.5L576 948.4L575.5 954.5L575.3 960.6L575.5 966.9L575.7 973.2L575.9 979.6L575.9 985.9L575.8 992.2L575.8 998.6L576 1004.9L576.6 1011L602.9 1008.9L602.7 1003L602.4 997.3L601.9 991.6L601.3 985.9L600.8 980.3L600.5 974.5L600.5 968.7L600.9 962.9L601.6 957L602.4 951L603.1 944.9L603.7 938.8L604 932.5L604.1 926.2L604.2 919.9L604.3 913.5L604.5 907.2L604.7 900.9L604.9 894.6L604.8 888.3L604.5 882.2L603.8 876.2L603 870.3L602.1 864.5L601.3 858.8L600.8 853.1L600.6 847.4L600.7 841.7L601 836L601.3 830.3L601.5 824.4L601.7 818.5L601.8 812.5L602.1 806.4L602.6 800.2L603.3 794.1L604.1 787.8L604.9 781.5L605.5 775.1L605.8 768.8L605.6 762.4L605.1 756.1L604.4 749.9L603.6 743.8L603 737.8L602.6 731.9L602.3 726L602 720.2L601.7 714.5L601.3 708.9L600.8 703.2L600.3 697.5L600.1 691.7L600.2 685.9L600.8 680L601.6 674L602.6 668L603.6 661.9L604.4 655.7L604.8 649.4L605 643.1L605 636.7L605 630.4L604.9 624L604.9 617.7L604.8 611.5L604.6 605.3L604.1 599.2L603.4 593.3L602.5 587.5L601.5 581.8L600.6 576.1L600 570.4L599.8 564.7L600 559L600.5 553.2L601.1 547.4L601.6 541.6L602.1 535.6L602.5 529.6L602.9 523.4L603.4 517.2L604.1 511L604.8 504.7L605.5 498.3L606 492L606.2 485.6L605.9 479.3L605.2 473L604.2 466.9L603.2 460.9L602.3 454.9L601.7 449.1L601.2 443.3L601 437.5L600.8 431.8L600.6 426.2L600.4 420.5L600.2 414.7L600.2 408.7L600.3 403.8L600 398.9L599.2 394.1L597.5 389.3L594.7 384.8L590.4 380.9L585.2 378.5L580.3 377.6L574.8 377L570.1 376.6L567.7 376.2L566.7 375.9L566.4 375.7L566.4 375.8L566.3 375.8L566 375.3L565.5 373.8L565.1 370.8L564.7 365L564.4 358.8L564 352.7L563.5 346.7L562.8 340.8L562 335L561.1 329.3L560.2 323.6L559.6 317.9L559.3 312.2L559.5 306.5L560.1 300.8L560.9 295L561.8 289.4L562.5 286.1L563.1 283.9L563.6 282.5L563.9 282L563.7 282.2L563 282.6L562.4 282.8L562.9 282.8L568.4 282.8L574.5 283L580.3 282.8L586.4 281.7L592.3 279.2L597.7 275.2L601.9 269.8L604.5 263.6L605.6 257.2L605.5 251.2L604.5 244.7L603.4 238.8L602.2 232.9L601.2 227.1L600.5 221.4L600.2 215.6L600.1 210L600.2 204.3L600.3 198.7L600.5 193L600.6 187.3L600.9 181.5L601.4 175.7L602.1 169.7L603.1 163.8L604.2 157.7L605.2 151.6L606.1 145.3L606.5 139L606.4 132.7L606 126.4L605.3 120.1L604.5 113.9L603.8 107.8L603.2 101.8L602.7 95.8L602.2 89.9L601.6 84.1L600.9 78.4L600.2 72.8L599.7 67.1L599.3 61.5L599.4 55.8L599.9 50.1L600.8 44.4L601.9 38.6L603 32.8L603.9 26.8L604.6 20.8L605.1 14.6L605.3 8.4L605.5 2.1L605.6 -4.2L605.6 -10.5L605.6 -16.8L605.4 -23.1L604.9 -29.2L604.1 -35.3L603.1 -41.3Z" fill="#ff7a1f"/>
<path d="M581.8 -39.2L584 -33.4L585.7 -27.6L586.4 -21.8L586.3 -15.9L585.8 -10.1L585.4 -4.3L585.4 1.5L585.7 7.3L585.7 13.2L585.1 19.1L583.6 24.9L581.5 30.7L579.3 36.5L577.7 42.5L577.1 48.7L577.4 54.9L578.3 61.2L579.1 67.4L579.6 73.5L579.6 79.7L579.8 85.8L580.4 91.9L581.8 97.8L583.7 103.7L585.7 109.4L587.1 115.3L587.5 121.1L586.9 127L585.6 132.9L584.4 138.6L583.6 144.4L583.3 150.2L583.2 156L582.7 161.9L581.6 167.7L580 173.6L578.2 179.6L577 185.6L576.8 191.8L577.7 198.1L579.2 204.3L580.7 210.5L581.8 216.6L582.2 222.6L582.3 228.7L582.5 234.8L583.3 240.7L584.5 246.6L585.9 252.3L586.3 255.9L586 258.6L584.9 260.5L583.5 261.6L581.8 262.1L579.8 262L577.2 261.5L573.8 260.6L568.4 259.6L562.2 259.4L557.5 260.1L552.8 262L548.7 265L545.6 268.9L543.5 273.1L542.1 277.5L541.1 282.1L540.3 287L539.2 293.2L538.3 299.4L538.2 305.6L538.9 311.8L540.5 318.1L542.2 324.2L543.6 330.3L544.1 336.3L543.9 342.5L543.4 348.6L543.2 354.7L543.5 360.7L544.3 366.5L544.9 372.6L545.5 377.5L546.4 382.3L548.1 387L550.7 391.5L554.3 395.4L558.9 398.5L564.1 400.5L569.3 401.5L574.8 401.5L579.4 400.8L579.6 400.2L579.1 399.4L578.9 398.6L579.4 398.3L580.2 399.1L581 401L581.4 403.8L581.2 407.6L580.5 413.6L580.1 419.8L580.4 426L581.5 432.2L582.9 438.3L584 444.4L584.4 450.5L583.9 456.7L582.9 462.9L582 469L581.7 475L582 480.9L582.8 486.7L583.3 492.5L583.2 498.3L582.5 504L581.4 509.8L580.5 515.6L580.4 521.5L581.1 527.5L582.2 533.7L583.1 539.9L583.4 546L583 552.2L582 558.3L581.2 564.4L581 570.6L581.5 576.8L582.3 582.9L583 589.1L583.1 595.2L582.4 601.4L581.3 607.5L580.4 613.6L580.2 619.5L580.9 625.3L582 631L583.1 636.8L583.7 642.6L583.4 648.4L582.8 654.2L582.2 660.1L582.1 666.1L582.7 672.2L583.6 678.4L584.2 684.5L584.2 690.7L583.3 696.8L581.8 702.9L580.5 709.1L579.7 715.3L579.8 721.5L580.5 727.7L581.2 733.8L581.5 739.9L581.1 746L580.5 752.1L580.1 758L580.4 763.8L581.5 769.5L583.2 775.3L584.7 781.1L585.5 787L585.4 792.9L584.6 798.8L583.7 804.7L583.2 810.7L583.1 816.8L583.4 822.9L583.6 829.1L583 835.2L581.7 841.3L580 847.5L578.5 853.8L577.8 860.1L578 866.3L579.1 872.4L580.3 878.5L581.3 884.4L581.6 890.4L581.6 896.4L581.7 902.2L582.3 908L583.6 913.8L585.2 919.6L586.6 925.5L587.1 931.5L586.6 937.4L585.2 943.3L583.6 949.2L582.3 955.1L581.7 961.2L581.5 967.4L581.3 973.5L580.7 979.7L579.5 985.9L578.1 992.2L577.1 998.5L576.9 1004.8L577.8 1010.9L598.6 1009.2L599.3 1003.2L599.5 997.4L599.2 991.7L598.4 985.9L597.4 980.2L596.6 974.3L596.4 968.4L596.6 962.5L597.3 956.6L598.1 950.6L598.5 944.5L598.5 938.3L598.1 932.1L597.3 925.9L596.7 919.8L596.6 913.6L597 907.5L597.8 901.3L598.9 895L599.7 888.8L600 882.6L599.7 876.6L599 870.7L598 864.8L597.2 859L596.9 853.2L597.1 847.4L597.6 841.7L598.1 835.9L598.3 830.1L598.1 824.2L597.4 818.1L596.5 812L595.8 805.8L595.6 799.7L596 793.6L597 787.5L598.2 781.4L599.3 775.2L599.9 768.9L599.8 762.7L599.4 756.6L598.7 750.4L598.1 744.4L598 738.3L598.3 732.3L598.8 726.3L599.3 720.4L599.4 714.6L598.9 708.9L597.9 703.2L596.6 697.3L595.5 691.4L594.9 685.4L595 679.4L595.7 673.4L596.7 667.5L597.7 661.4L598.3 655.3L598.5 649.1L598.2 642.9L597.9 636.8L597.8 630.6L598.2 624.4L598.9 618.2L599.9 611.9L600.7 605.7L601 599.6L600.6 593.6L599.6 587.7L598.3 582L596.9 576.2L596 570.4L595.6 564.6L595.8 558.8L596.3 553L596.7 547.1L596.9 541.1L596.6 535.1L596.2 529L595.8 522.8L595.8 516.7L596.4 510.6L597.5 504.5L599 498.3L600.4 492.1L601.3 485.8L601.5 479.6L601.1 473.4L600.1 467.3L599.1 461.3L598.3 455.3L598 449.4L598 443.5L598.1 437.7L598 431.9L597.5 426.1L596.6 420.3L595.4 414.4L594.4 408.3L593.8 403.8L593.1 399.6L592.3 395.9L591.1 392.5L589.3 389.5L586.7 387L583.4 385.3L580 384.5L574.8 383.5L569.9 382.7L566.9 382.1L564.8 381.4L563.3 380.7L562.3 379.9L561.4 378.9L560.5 377.3L559.8 374.8L559.5 371.3L559.7 365.4L560.2 359.2L560.7 353L560.9 346.9L560.6 341L559.6 335.2L558.1 329.4L556.4 323.7L554.9 317.9L554 312.1L553.8 306.2L554.3 300.4L555.2 294.5L556 288.7L556.6 285L557.2 282.1L557.9 279.8L558.6 278.2L559.2 277.1L559.9 276.4L561 275.9L562.7 275.6L568.4 275.6L574.3 276.1L579.4 276.5L584.5 276.2L589.6 274.7L594.3 271.9L598.2 267.8L601 262.7L602.4 257L602.6 251.4L601.7 245L600.3 239.1L598.7 233.2L597.4 227.4L596.5 221.6L596.1 215.8L596 210.1L596 204.3L595.8 198.6L595.4 192.8L594.7 186.9L594.1 180.9L593.9 175L594.4 169L595.6 163.1L597.3 157.2L599.2 151.2L600.8 145.1L601.9 139L602.1 132.7L601.8 126.5L601.1 120.4L600.4 114.3L599.9 108.2L599.7 102.1L599.6 96.1L599.4 90.2L598.8 84.4L597.7 78.6L596.1 72.9L594.5 67.2L593.2 61.4L592.6 55.5L592.8 49.7L593.7 43.8L595.2 38L596.7 32.2L597.9 26.3L598.7 20.3L599.2 14.2L599.4 8.1L599.7 1.9L600.3 -4.2L601.1 -10.4L602 -16.6L602.6 -22.9L602.6 -29L601.8 -35.1L600.4 -41Z" fill="#ffd45c" opacity="0.95"/>
<path d="M590.2 -40L591.7 -34.1L592.1 -28.2L591.2 -22.1L589.3 -16L587 -10.1L585.4 -4.3L584.9 1.5L585.3 7.3L586.1 13.2L586.3 19.2L585.7 25.1L584.5 31L583.3 36.9L582.9 43L583.8 49.1L585.7 55.3L587.9 61.3L589.5 67.2L589.8 73.2L589.2 79.1L588 85.2L587.2 91.3L587.2 97.3L588 103.2L589 109.1L589.4 115.1L588.8 121.1L587.1 127L585.2 132.9L583.8 138.6L583.6 144.4L584.6 150.2L586.2 156.2L587.5 162.3L587.9 168.4L587.3 174.3L586.4 180.3L585.7 186.3L586 192.3L587.2 198.4L588.8 204.3L589.9 210.2L589.8 216.2L588.6 222.2L586.8 228.3L585.2 234.5L584.5 240.6L585 246.6L586.1 252.3L586.6 255.9L586.3 258.7L585.4 260.8L584 262.1L582.2 262.8L580.1 263L577.4 262.9L573.9 262.6L568.4 262.9L562.3 264.2L558.7 265.5L555.6 267.7L553.3 270.4L551.9 273.4L551.2 276.7L550.9 280.2L550.7 283.9L550.3 288.1L549.1 294L547.5 299.9L546.5 305.9L546.4 312L547 318L547.7 324L547.8 330L546.8 336.1L545 342.4L543.3 348.6L542.4 354.8L542.9 360.7L544.4 366.5L546.4 372.5L548 377L549.6 381.2L551.6 384.9L554.1 388.1L557.1 390.8L560.8 392.9L565.1 394.1L569.6 394.2L574.8 393.3L579.8 391.6L582 390.9L584.3 390.9L586.6 391.9L588.6 393.8L590.1 396.5L590.9 399.9L590.8 403.8L589.7 408.1L587.4 414L585.2 419.9L583.9 426L583.8 432.2L584.4 438.3L584.9 444.3L584.8 450.5L584 456.7L582.9 462.9L582.4 469L583.1 474.9L585.1 480.7L587.8 486.5L590.2 492.3L591.6 498.3L591.6 504.3L590.8 510.3L589.8 516.2L589.4 522.2L589.8 528.3L590.4 534.5L590.4 540.5L589.4 546.5L587.1 552.4L584.4 558.4L581.9 564.4L580.7 570.6L581 576.8L582.2 583L583.7 589L584.7 595L584.9 601.1L584.8 607.2L585 613.2L586.2 619.1L588.4 624.9L591 630.8L593.2 636.8L594.1 642.8L593.4 648.9L591.6 654.8L589.6 660.7L588.1 666.6L587.5 672.6L587.3 678.7L587 684.8L585.9 690.8L583.9 696.8L581.6 702.9L579.8 709.1L579.4 715.3L580.6 721.5L582.9 727.5L585.4 733.4L587.3 739.3L588.2 745.3L588.4 751.4L588.6 757.4L589.4 763.3L591 769.2L592.8 775.2L594 781.3L593.9 787.3L592.2 793.3L589.5 799.2L586.7 805L584.7 810.8L583.7 816.8L583.7 822.9L583.8 829.1L583.5 835.2L582.5 841.3L581.3 847.5L580.6 853.7L581.1 859.9L583.1 865.9L586 871.8L588.9 877.6L591 883.5L591.7 889.5L591.4 895.6L590.7 901.7L590.5 907.7L590.8 913.7L591.6 919.7L591.8 925.7L591 931.7L589 937.6L586.1 943.3L583.3 949.1L581.5 955L581.2 961.2L581.9 967.4L583.1 973.6L584 979.8L584.1 985.9L583.8 992L583.7 998.2L584.6 1004.3L586.5 1010.2L592.6 1009.7L594.1 1003.6L595 997.6L595.1 991.8L594.5 985.9L593.6 980.1L593 974.1L592.9 968.2L593.5 962.2L594.5 956.3L595.4 950.3L595.7 944.2L595.2 938.1L593.9 931.9L592.3 925.7L590.8 919.7L589.9 913.7L590 907.7L590.9 901.7L592.2 895.5L593.4 889.4L594.1 883.2L594 877.1L593.3 871.2L592.5 865.2L592.1 859.3L592.2 853.4L593.1 847.4L594.4 841.6L595.6 835.8L596.2 829.9L595.9 824L594.7 817.9L593.1 811.6L591.6 805.4L590.7 799.3L590.6 793.2L591.3 787.2L592.4 781.2L593.4 775.2L593.8 769.1L593.5 763.1L592.7 757.1L591.8 751.1L591.3 745L591.6 738.9L592.6 732.8L594.1 726.6L595.5 720.6L596.3 714.7L596.2 708.9L595.2 703.1L593.7 697.2L592.3 691.2L591.4 685.1L591.3 679.1L591.8 673.1L592.7 667.1L593.4 661L593.6 655L593.1 648.9L592 642.8L591 636.8L590.5 630.8L590.8 624.8L591.9 618.7L593.5 612.5L595.1 606.2L596.2 600L596.3 594L595.6 588L594.4 582.2L593.2 576.4L592.4 570.5L592.4 564.6L592.9 558.7L593.6 552.8L594.1 546.9L593.9 540.9L593 534.7L591.6 528.5L590.3 522.3L589.5 516.2L589.6 510.2L590.6 504.3L592.2 498.3L593.9 492.2L595.2 486.1L595.6 480L595.3 473.9L594.5 467.8L593.7 461.8L593.3 455.8L593.6 449.7L594.4 443.7L595.2 437.8L595.7 431.9L595.4 426.1L594.2 420.2L592.4 414.3L590.6 408.1L589.5 403.8L588.4 400.1L587.4 397.2L586.4 394.9L585.2 393.1L583.8 391.7L582 390.7L579.8 390.1L574.8 389.3L569.7 388.6L566 388.1L562.7 387.3L560 386.2L557.6 384.6L555.5 382.5L553.9 379.6L552.9 376.1L552.7 371.9L553.3 365.9L554.5 359.7L556 353.5L557.1 347.3L557.5 341.2L556.9 335.4L555.4 329.6L553.5 323.8L551.7 318L550.5 312L550.1 306.1L550.5 300.1L551.2 294.2L551.8 288.3L552.1 284.2L552.5 280.6L553.1 277.5L553.9 274.9L555.3 272.6L557.1 270.7L559.5 269.4L562.5 268.7L568.4 268.3L574.1 268.7L578.3 269.3L582.3 269.6L586.1 269.1L589.8 267.7L593.2 265L595.8 261.3L597.5 256.7L598 251.6L597.5 245.4L596.3 239.5L594.9 233.6L593.7 227.8L593 221.9L593 216L593.3 210.1L593.4 204.3L593.1 198.5L592.1 192.6L590.6 186.6L589 180.5L588 174.4L587.8 168.4L588.8 162.4L590.5 156.6L592.6 150.8L594.6 144.8L595.8 138.8L596.2 132.8L595.9 126.7L595.4 120.7L595 114.7L595.1 108.6L595.7 102.5L596.4 96.4L596.8 90.4L596.6 84.5L595.4 78.8L593.5 73L591.2 67.2L589.1 61.3L587.9 55.3L587.6 49.3L588.3 43.4L589.6 37.5L591 31.6L592 25.7L592.4 19.7L592.5 13.7L592.4 7.7L592.7 1.7L593.6 -4.2L595.1 -10.3L596.9 -16.4L598.4 -22.6L599.2 -28.8L599 -34.8L597.6 -40.7Z" fill="#fff0b4" opacity="0.9"/>
<path d="M590.2 85.6Q588 86.7 585.7 86.4Q583.4 86 581.9 84.9Q580.3 83.7 581.2 82.2Q582 80.7 584.2 79.9Q586.4 79 588.9 79.9Q591.4 80.8 591.9 82.6Q592.4 84.5 590.2 85.6Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M582.9 82.7 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M593.7 154.1Q590.9 154.7 588.4 154.3Q585.9 153.8 584.6 152.8Q583.3 151.9 584.7 150.9Q586.1 149.9 588.8 149.4Q591.6 149 594.1 149.9Q596.6 150.7 596.5 152.1Q596.5 153.5 593.7 154.1Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M586.7 151.5 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M593.1 201.6Q591.5 202.9 589.6 202.8Q587.6 202.7 586.2 201.6Q584.8 200.6 585.2 199.1Q585.6 197.5 587.3 196.4Q588.9 195.4 591.1 196Q593.3 196.7 594 198.5Q594.7 200.3 593.1 201.6Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M586.2 199.1 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M588.6 244.6Q587 243.5 587 242.2Q587.1 240.9 588.3 239.9Q589.4 238.9 591.3 239.1Q593.2 239.3 594.6 240.4Q596 241.5 595.3 243Q594.6 244.4 592.4 245Q590.3 245.6 588.6 244.6Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M587.9 241.3 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M573.2 272.8Q571.1 273.5 569.4 272.8Q567.7 272.1 566.8 270.9Q566 269.6 567.1 268.4Q568.3 267.2 570.3 266.8Q572.4 266.4 574 267.6Q575.7 268.7 575.5 270.4Q575.3 272.2 573.2 272.8Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M567.6 269.5 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M552.8 326Q550 325.8 548.8 324.8Q547.5 323.8 547.8 322.7Q548.1 321.6 550.5 321.1Q552.8 320.7 555.4 321.1Q558 321.5 558.7 322.8Q559.4 324.1 557.5 325.2Q555.7 326.3 552.8 326Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M549.7 322.8 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M555.6 372.1Q553.7 373.2 551.2 373.2Q548.7 373.2 546.6 372.5Q544.6 371.7 544.9 370.4Q545.2 369.1 547.3 368.2Q549.3 367.2 552.2 367.6Q555.1 368 556.3 369.5Q557.5 370.9 555.6 372.1Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M547.3 370.1 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M592.7 395.9Q589.6 395.9 587.9 395Q586.1 394.1 585.9 392.9Q585.6 391.7 587.9 391Q590.1 390.3 593 390.4Q595.9 390.6 597.3 391.9Q598.7 393.2 597.3 394.5Q595.9 395.8 592.7 395.9Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M588.3 392.6 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M592.3 463.2Q589.9 462.4 589.8 461.3Q589.7 460.2 591 459.3Q592.4 458.4 595 458.5Q597.6 458.6 599.6 459.4Q601.6 460.2 600.9 461.5Q600.3 462.8 597.5 463.4Q594.7 464 592.3 463.2Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M591.9 460.3 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M582.5 553.5Q580.1 552.8 579.5 551.4Q578.8 550 579.6 548.6Q580.4 547.2 582.7 547Q585 546.7 587.1 547.6Q589.2 548.4 589.2 550.2Q589.3 552 587.1 553.1Q584.9 554.2 582.5 553.5Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M580.7 549.6 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M585.8 597.8Q582.7 597.5 581.4 596.6Q580.1 595.6 580.5 594.6Q580.9 593.6 583.6 593.2Q586.2 592.8 589.1 593.2Q591.9 593.6 592.6 594.8Q593.3 596 591.1 597Q589 598 585.8 597.8Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M582.9 594.8 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M593.4 630.9Q592.4 632.4 590 632.9Q587.6 633.4 585.3 632.9Q582.9 632.5 582.4 631Q581.9 629.5 583.2 628.1Q584.6 626.7 587.5 626.6Q590.5 626.5 592.5 627.9Q594.5 629.3 593.4 630.9Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M584.5 629.7 q3 -1.8 6 0" fill="none" stroke="#3c1c1e" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="583.7" cy="60.5" r="3.1" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="593" cy="161.6" r="2.6" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="587.1" cy="237.4" r="2.7" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="545.4" cy="308.7" r="2.5" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="553" cy="376.8" r="2.6" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="588.9" cy="411.5" r="3.3" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<circle cx="590.2" cy="570.3" r="2.5" fill="#fff0b4" stroke="#e63c10" stroke-width="1.1" opacity="0.95"/>
<path d="M256.3 317.4Q259.3 330 256.3 342.6Q253.2 355.3 246.4 363.4Q239.6 371.6 230.9 372Q222.2 372.4 215.4 363.9Q208.6 355.4 206.7 342.7Q204.8 330 206.8 317.4Q208.9 304.9 215.5 296Q222.1 287.1 230.7 288.8Q239.2 290.4 246.2 297.6Q253.2 304.8 256.3 317.4Z" fill="#ff5a1a" opacity="0.1"/>
<path d="M252.6 318.6Q255.2 330 252.6 341.5Q250 352.9 244.2 360.3Q238.4 367.7 230.9 368.1Q223.5 368.4 217.7 360.7Q211.9 353.1 210.2 341.5Q208.6 330 210.4 318.6Q212.1 307.2 217.7 299.2Q223.4 291.1 230.7 292.6Q238 294.1 244 300.6Q250 307.1 252.6 318.6Z" fill="#ff5a1a" opacity="0.12"/>
<path d="M250 319.2Q252.7 330 250.5 341.5Q248.2 353 242.9 360Q237.5 366.9 230.9 367.3Q224.3 367.7 219.2 360.2Q214.1 352.6 212.5 341.3Q210.9 330 212.6 318.9Q214.4 307.8 219.4 300Q224.3 292.3 231 292.5Q237.6 292.7 242.4 300.5Q247.2 308.4 250 319.2Z" fill="#2a1216" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M246.3 320.3Q248.6 330 246.7 340.3Q244.9 350.6 240.6 356.8Q236.3 363.1 230.9 363.4Q225.6 363.8 221.5 357Q217.3 350.3 216 340.1Q214.7 330 216.1 320.1Q217.6 310.1 221.6 303.2Q225.6 296.2 231 296.4Q236.3 296.6 240.2 303.6Q244.1 310.6 246.3 320.3Z" fill="#e63c10"/>
<path d="M244.2 321Q246.1 330 244.5 339.6Q242.9 349.1 239.2 355Q235.5 360.8 231 361.1Q226.4 361.4 222.8 355.1Q219.2 348.8 218.1 339.4Q217 330 218.3 320.8Q219.5 311.5 222.9 305Q226.4 298.5 231 298.7Q235.6 298.9 238.9 305.4Q242.2 312 244.2 321Z" fill="#ff7a1f"/>
<path d="M240.6 323.1Q242.6 329 241 335.6Q239.3 342.1 236.6 346.6Q233.8 351.1 230.6 348.4Q227.4 345.8 225.6 340.6Q223.8 335.4 223.2 328.6Q222.7 321.8 224.9 316.4Q227.2 311.1 230.4 310.6Q233.6 310 236.1 313.6Q238.6 317.2 240.6 323.1Z" fill="#ffd45c" opacity="0.95"/>
<path d="M236.6 324.5Q236.9 328 236.6 331.5Q236.3 334.9 234.6 335.8Q233 336.6 231.4 335.7Q229.8 334.8 229.3 331.4Q228.8 328 229.3 324.7Q229.9 321.4 231.4 321Q233 320.5 234.6 320.8Q236.2 321.1 236.6 324.5Z" fill="#fff0b4" opacity="0.9"/>
<path d="M228.8 340.4Q229.8 341.6 228.5 342.4Q227.2 343.3 225.4 343.9Q223.7 344.5 221.9 343.7Q220.1 342.9 220.3 341.6Q220.5 340.3 222.2 339.7Q223.8 339.1 225.9 339.2Q227.9 339.3 228.8 340.4Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="236.4" cy="336.6" r="1.8" fill="#fff0b4" stroke="#e63c10" stroke-width="1"/>
<path d="M453.2 382.3Q455.9 390 453.8 398.2Q451.7 406.3 444.1 410.4Q436.4 414.5 428 414.4Q419.7 414.3 412.6 409.9Q405.6 405.4 402.9 397.7Q400.2 390 402.3 381.9Q404.3 373.7 411.9 369.5Q419.5 365.2 428.1 365Q436.6 364.8 443.6 369.7Q450.5 374.5 453.2 382.3Z" fill="#ff5a1a" opacity="0.1"/>
<path d="M449.6 383.4Q451.9 390 450.1 396.9Q448.3 403.9 441.8 407.3Q435.2 410.8 428 410.7Q420.8 410.6 414.8 406.9Q408.8 403.1 406.5 396.5Q404.2 390 406 383.1Q407.7 376.2 414.2 372.6Q420.7 369 428.1 368.8Q435.4 368.6 441.4 372.7Q447.3 376.9 449.6 383.4Z" fill="#ff5a1a" opacity="0.12"/>
<path d="M447.8 383.4Q449.7 390 447.6 396.6Q445.6 403.1 440.3 407.4Q434.9 411.6 428.3 410.7Q421.7 409.8 415.8 406.6Q410 403.4 408.7 396.7Q407.4 390 408.8 383.4Q410.2 376.8 415.9 373.2Q421.5 369.6 427.9 369.9Q434.3 370.2 440.1 373.4Q445.9 376.7 447.8 383.4Z" fill="#2a1216" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M444.1 384.6Q445.6 390 444 395.4Q442.3 400.7 438 404.2Q433.6 407.7 428.2 406.9Q422.9 406.2 418.1 403.6Q413.3 401 412.3 395.5Q411.3 390 412.4 384.6Q413.5 379.2 418.1 376.3Q422.7 373.3 427.9 373.6Q433.1 373.8 437.8 376.5Q442.5 379.1 444.1 384.6Z" fill="#e63c10"/>
<path d="M441.9 385.3Q443.2 390 441.8 394.6Q440.4 399.3 436.6 402.3Q432.8 405.3 428.2 404.7Q423.6 404 419.5 401.7Q415.4 399.5 414.5 394.7Q413.6 390 414.6 385.3Q415.5 380.6 419.5 378.1Q423.5 375.6 427.9 375.8Q432.4 376 436.5 378.3Q440.5 380.6 441.9 385.3Z" fill="#ff7a1f"/>
<path d="M437.3 386Q438.7 389 438.1 392.7Q437.5 396.3 434.1 397.7Q430.7 399.1 427.1 398.9Q423.6 398.7 421.4 395.7Q419.3 392.6 419.2 388.9Q419 385.3 421.8 383.2Q424.6 381.1 427.7 379.4Q430.9 377.8 433.4 380.5Q435.8 383.1 437.3 386Z" fill="#ffd45c" opacity="0.95"/>
<path d="M433.7 386.4Q434.3 388 433.6 389.5Q433 391.1 431.5 392Q430 392.9 428.6 392Q427.1 391 426.6 389.5Q426.2 388 426.4 386.3Q426.7 384.6 428.4 384.1Q430 383.6 431.6 384.2Q433.1 384.8 433.7 386.4Z" fill="#fff0b4" opacity="0.9"/>
<path d="M425.3 394.8Q426.2 395.8 425.2 396.7Q424.1 397.6 422.4 397.9Q420.7 398.1 418.9 397.6Q417.1 397.1 417 395.7Q416.9 394.4 418.7 393.7Q420.5 393 422.4 393.4Q424.3 393.8 425.3 394.8Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="433.6" cy="393.3" r="1.8" fill="#fff0b4" stroke="#e63c10" stroke-width="1"/>
<path d="M775.6 342.6Q778.7 350 775.7 357.5Q772.8 365 766 369.5Q759.3 374 750.7 374.8Q742.2 375.6 734.8 370.9Q727.4 366.2 724.7 358.1Q722 350 724.7 341.9Q727.5 333.8 735.1 329.7Q742.6 325.7 751.1 325.4Q759.5 325.1 766.1 330.1Q772.6 335.1 775.6 342.6Z" fill="#ff5a1a" opacity="0.1"/>
<path d="M772.1 343.7Q774.7 350 772.2 356.4Q769.7 362.7 763.9 366.6Q758.1 370.4 750.8 371.1Q743.5 371.8 737.1 367.8Q730.8 363.8 728.5 356.9Q726.1 350 728.5 343.1Q730.8 336.3 737.3 332.8Q743.8 329.3 751.1 329.1Q758.3 328.9 763.9 333.1Q769.5 337.4 772.1 343.7Z" fill="#ff5a1a" opacity="0.12"/>
<path d="M770.3 343.6Q772.3 350 770.6 356.7Q768.9 363.3 763.2 367Q757.6 370.7 750.9 371Q744.2 371.3 739.4 366.8Q734.5 362.2 732.4 356.1Q730.3 350 732.3 343.8Q734.3 337.6 739.4 333.5Q744.5 329.5 750.9 329.8Q757.3 330.1 762.8 333.6Q768.3 337.1 770.3 343.6Z" fill="#2a1216" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M766.7 344.7Q768.4 350 767 355.4Q765.6 360.9 760.9 363.9Q756.3 366.9 750.9 367.1Q745.5 367.4 741.6 363.7Q737.6 360 735.9 355Q734.1 350 735.8 344.9Q737.4 339.8 741.6 336.5Q745.7 333.2 750.9 333.5Q756.1 333.7 760.6 336.6Q765.1 339.5 766.7 344.7Z" fill="#e63c10"/>
<path d="M764.6 345.4Q766 350 764.8 354.7Q763.6 359.4 759.6 362Q755.6 364.6 750.9 364.8Q746.3 365.1 742.9 361.9Q739.5 358.7 738 354.3Q736.5 350 737.9 345.6Q739.3 341.2 742.9 338.3Q746.4 335.5 750.9 335.7Q755.4 335.9 759.3 338.4Q763.2 340.9 764.6 345.4Z" fill="#ff7a1f"/>
<path d="M760.5 346Q762.2 349 760.9 352.3Q759.7 355.7 756.8 358Q753.9 360.3 750.5 359Q747.1 357.8 745.2 355Q743.3 352.3 742.5 348.7Q741.8 345.2 744.4 342.6Q747 340 750.4 339.2Q753.8 338.4 756.3 340.7Q758.9 343.1 760.5 346Z" fill="#ffd45c" opacity="0.95"/>
<path d="M756.3 346.5Q756.8 348 756.2 349.4Q755.6 350.7 754.3 351.2Q753 351.7 751.5 351.4Q750.1 351 749.7 349.5Q749.3 348 749.7 346.5Q750.1 345 751.6 344.2Q753 343.3 754.4 344.2Q755.9 345.1 756.3 346.5Z" fill="#fff0b4" opacity="0.9"/>
<path d="M748.6 354.7Q749.7 355.8 748.5 356.8Q747.4 357.8 745.6 357.9Q743.7 358 742 357.5Q740.2 357 740.4 355.8Q740.7 354.7 742.2 354.1Q743.8 353.6 745.7 353.6Q747.6 353.5 748.6 354.7Z" fill="#2a1216" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="756.6" cy="353.3" r="1.8" fill="#fff0b4" stroke="#e63c10" stroke-width="1"/>
<path d="M566 -20 L566 39.1 Q590 54.2 614 40.1 L614 -20 Z" fill="none" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M578 -6 Q580 18 577 40" fill="none" stroke="#fff0b4" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M590 -6 Q592 18 589 40" fill="none" stroke="#fff0b4" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M602 -6 Q604 18 601 40" fill="none" stroke="#fff0b4" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<ellipse cx="590" cy="46" rx="22" ry="5" fill="#ffd45c" opacity="0.9"/>
<ellipse cx="590" cy="47" rx="14" ry="3" fill="#fff0b4" opacity="0.95"/>
<circle cx="572" cy="42" r="2.4" fill="#fff0b4" stroke="#e63c10" stroke-width="0.9"/>
<circle cx="607" cy="43" r="2.2" fill="#fff0b4" stroke="#e63c10" stroke-width="0.9"/>
<circle cx="598" cy="38" r="1.6" fill="#fff0b4" stroke="#e63c10" stroke-width="0.9"/>
<circle cx="581" cy="40" r="1.6" fill="#fff0b4" stroke="#e63c10" stroke-width="0.9"/>
<ellipse cx="557.2" cy="45.5" rx="10.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M546 44L546.3 44L548.4 40.5L551.3 37.5L556 37.3L560.5 37.7L563.8 40.4L565.4 44L566 44Q556 46.2 546 44Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M548 43 L551.3 39.5 L555.5 41.6 L552 45 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M558 40 L564.5 43.2 L565 44 L559.5 45 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="627.2" cy="45.5" rx="10.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M616 44L615.6 44L618.7 40.6L621.2 37.4L626 36.9L630.9 37.2L633.8 40.4L635.7 44L636 44Q626 46.2 616 44Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M618 43 L621.2 39.4 L625.5 41.6 L622 45 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M628 40 L634.5 43.2 L635 44 L629.5 45 Z" fill="#2f2422" opacity="0.55"/>
<path d="M-210 160L-200.2 169.6L-191.4 177.3L-180.5 181.7L-164.4 185L-152.4 188.6" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-210 160L-200.2 169.6L-191.4 177.3L-180.5 181.7L-164.4 185L-152.4 188.6" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-210 160L-200.2 169.6L-191.4 177.3L-180.5 181.7L-164.4 185L-152.4 188.6" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-79.6 390L-78 398.9L-73.9 406.9" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M-79.6 390L-78 398.9L-73.9 406.9" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M-120 380L-107.3 379.2L-95.2 384.9L-79.6 390L-71.9 400.6L-69.9 417.9L-69.8 428.1" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-120 380L-107.3 379.2L-95.2 384.9L-79.6 390L-71.9 400.6L-69.9 417.9L-69.8 428.1" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-120 380L-107.3 379.2L-95.2 384.9L-79.6 390L-71.9 400.6L-69.9 417.9L-69.8 428.1" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-60 560L-53.2 572.4L-45.7 585.4L-43.2 600.7L-36.9 610.5L-31.2 622" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-60 560L-53.2 572.4L-45.7 585.4L-43.2 600.7L-36.9 610.5L-31.2 622" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-60 560L-53.2 572.4L-45.7 585.4L-43.2 600.7L-36.9 610.5L-31.2 622" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M185.1 641.8L189.7 649.5L192.1 658.2" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M185.1 641.8L189.7 649.5L192.1 658.2" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M120 640L132.9 639.4L143.9 637.7L155.6 641.3L167.5 640L185.1 641.8" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M120 640L132.9 639.4L143.9 637.7L155.6 641.3L167.5 640L185.1 641.8" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M120 640L132.9 639.4L143.9 637.7L155.6 641.3L167.5 640L185.1 641.8" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M370.8 -54.9L372.2 -46L375.4 -37.7" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M370.8 -54.9L372.2 -46L375.4 -37.7" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M395.2 -34.8L396 -25.8L399.7 -17.6" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M395.2 -34.8L396 -25.8L399.7 -17.6" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M330 -70L341.8 -63.3L359.6 -62.2L370.8 -54.9L381.3 -43.8L395.2 -34.8" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M330 -70L341.8 -63.3L359.6 -62.2L370.8 -54.9L381.3 -43.8L395.2 -34.8" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M330 -70L341.8 -63.3L359.6 -62.2L370.8 -54.9L381.3 -43.8L395.2 -34.8" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M560 630L571 633.4L583 642.7L600.3 647.1L613.8 650.1" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M560 630L571 633.4L583 642.7L600.3 647.1L613.8 650.1" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M560 630L571 633.4L583 642.7L600.3 647.1L613.8 650.1" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1047.3 118.5L1048.4 127.5L1048.4 136.5" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1047.3 118.5L1048.4 127.5L1048.4 136.5" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1090 80L1074.6 86L1064.7 97.3L1056.9 107.8L1047.3 118.5L1041.5 133.2" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1090 80L1074.6 86L1064.7 97.3L1056.9 107.8L1047.3 118.5L1041.5 133.2" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1090 80L1074.6 86L1064.7 97.3L1056.9 107.8L1047.3 118.5L1041.5 133.2" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1150 300L1133.6 297.2L1121.7 292L1109.4 292L1092.8 297.9L1076.1 304.1L1067.2 310.1" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1150 300L1133.6 297.2L1121.7 292L1109.4 292L1092.8 297.9L1076.1 304.1L1067.2 310.1" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1150 300L1133.6 297.2L1121.7 292L1109.4 292L1092.8 297.9L1076.1 304.1L1067.2 310.1" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1026.9 491.9L1028.2 500.8L1031.6 509.2" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1026.9 491.9L1028.2 500.8L1031.6 509.2" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1080 470L1067.4 468.8L1052 473.6L1038.9 479.8L1026.9 491.9L1021.1 506.3" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1080 470L1067.4 468.8L1052 473.6L1038.9 479.8L1026.9 491.9L1021.1 506.3" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1080 470L1067.4 468.8L1052 473.6L1038.9 479.8L1026.9 491.9L1021.1 506.3" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M1180 560L1167.9 561.6L1152.5 556.1L1137.9 556.4L1121.2 558.5" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1180 560L1167.9 561.6L1152.5 556.1L1137.9 556.4L1121.2 558.5" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1180 560L1167.9 561.6L1152.5 556.1L1137.9 556.4L1121.2 558.5" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M268.8 45.7L266.5 54.4L262.3 62.4" fill="none" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M268.8 45.7L266.5 54.4L262.3 62.4" fill="none" stroke="#ff5a1a" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M250 10L257.7 22.3L262.4 37.4L268.8 45.7" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M250 10L257.7 22.3L262.4 37.4L268.8 45.7" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M250 10L257.7 22.3L262.4 37.4L268.8 45.7" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M670 12L673.6 28.7L679.9 43.9L681.1 57.1" fill="none" stroke="#0f0709" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M670 12L673.6 28.7L679.9 43.9L681.1 57.1" fill="none" stroke="#ff5a1a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M670 12L673.6 28.7L679.9 43.9L681.1 57.1" fill="none" stroke="#ffc23a" stroke-width="0.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="592" cy="534" rx="34" ry="5" fill="rgba(6,2,6,.46)"/>
<rect x="558.8" y="489.6" width="62.4" height="40.8" rx="3.6" fill="#614c48" stroke="#0f0709" stroke-width="2.4"/><path d="M558.8 496.8H621.2M558.8 504H621.2M558.8 511.2H621.2M558.8 518.4H621.2M558.8 525.6H621.2" stroke="#2f2422" stroke-width="1.2" opacity=".7"/><rect x="558.8" y="486" width="62.4" height="5.4" rx="2.4" fill="#2f2422" stroke="#0f0709" stroke-width="1.8"/><rect x="558.8" y="528.6" width="62.4" height="5.4" rx="2.4" fill="#453836" stroke="#0f0709" stroke-width="1.8"/>
<path d="M576 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M590 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M604 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M562 500 H618 M562 518 H618" fill="none" stroke="#7f5c56" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.45"/>
<rect x="561.8" y="486" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="611.8" y="486" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="561.8" y="527.2" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="611.8" y="527.2" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="338" cy="128" rx="96" ry="9" fill="rgba(6,2,6,.46)"/>
<path d="M240 126 C250 120 262 100 272 76 C282 54 292 28 304 18 L356 18 C368 28 380 54 392 76 C402 100 412 118 422 126 Q330 134 240 126 Z" fill="#2b211f" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M240 126 C250 120 262 100 272 76 C282 54 292 28 304 18 L326 20 C320 66 308 102 290 130 Z" fill="#3b2e2c"/>
<path d="M356 18 C368 28 380 54 392 76 C402 100 412 118 422 126 L376 130 C370 86 364 56 346 22 Z" fill="#241a19" opacity="0.75"/>
<path d="M282 78 Q298 73 314 88" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M272 96 Q295 91 318 104" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M350 84 Q371 79 392 76" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M360 104 Q381 99 402 98" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M296 60 Q309 55 322 66" fill="none" stroke="#241a19" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M300 50 Q299 70 292 90" fill="none" stroke="#5f4b48" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M338 40 Q340 60 336 80" fill="none" stroke="#5f4b48" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<path d="M372 52 Q379 72 380 92" fill="none" stroke="#5f4b48" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.4"/>
<ellipse cx="330" cy="17" rx="36" ry="10.5" fill="#443735" stroke="#0f0709" stroke-width="2.8"/>
<ellipse cx="330" cy="18.4" rx="31" ry="8" fill="#120a0d" stroke="#0f0709" stroke-width="2"/>
<ellipse cx="330" cy="19.4" rx="26" ry="6" fill="#e63c10"/>
<ellipse cx="329" cy="19.6" rx="21" ry="4.6" fill="#ff7a1f"/>
<ellipse cx="328" cy="19.6" rx="12" ry="2.8" fill="#ffd45c"/>
<ellipse cx="327" cy="19.6" rx="5" ry="1.4" fill="#fff0b4"/>
<path d="M294 16 Q300 9 312 8" fill="none" stroke="#5f4b48" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M352 26 Q358 38 354 50 Q360 60 358 68" fill="none" stroke="#0f0709" stroke-width="6.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352 26 Q358 38 354 50 Q360 60 358 68" fill="none" stroke="#ff7a1f" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352 26 Q358 38 354 50" fill="none" stroke="#ffd45c" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="358" cy="70" rx="3.6" ry="2.4" fill="#ffd45c" stroke="#0f0709" stroke-width="1.4"/>
<ellipse cx="253.3" cy="130.5" rx="11.2" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M241 129L242.9 129L242.8 124.7L247.3 122.3L252 121.2L257.3 121.5L260.4 125L261 129L263 129Q252 131.5 241 129Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M243.2 127.9 L247.3 124.3 L251.5 126.3 L247.6 130 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M254.2 124.5 L261.4 128.1 L261.9 129 L255.9 130 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="409.4" cy="130.5" rx="12.2" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M396 129L396.2 129L399.1 124.7L403 121.8L408 118.9L414.2 120.1L417.1 124.6L418.8 129L420 129Q408 131.8 396 129Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M398.4 127.8 L403 123.8 L407.4 126 L403.2 130 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M410.4 124 L418.2 128 L418.8 129 L412.2 130 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="372.8" cy="133.5" rx="7.1" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M365 132L366.2 132L366.5 129.3L369 127.5L372 125.9L375.1 127.3L377 129.5L378.3 132L379 132Q372 133.7 365 132Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M366.4 131.3 L369 129.5 L371.7 130.2 L369.2 133 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M373.4 129 L378 131.4 L378.3 132 L374.5 133 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="293" cy="134.5" rx="8.2" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M284 133L284.1 133L285.8 130.3L288.2 128.1L292 126.8L295.6 128.3L297.9 130.4L299.1 133L300 133Q292 134.7 284 133Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M285.6 132.3 L288.2 130.1 L291.6 131.2 L288.8 134 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M293.6 130 L298.8 132.4 L299.2 133 L294.8 134 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="96" cy="206" rx="50" ry="6.5" fill="rgba(6,2,6,.46)"/>
<path d="M60 206 L62 152 Q64 142 72 140 L76 134 L84 142 L90 132 L98 140 L104 134 L112 142 L120 140 Q126 146 128 154 L130 206 Q96 214 60 206 Z" fill="#614c48" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M60 206 L62 152 Q64 142 72 140 L76 134 L84 142 L88 146 L88 208 Q72 208 60 206 Z" fill="#7f5c56" opacity="0.85"/>
<path d="M104 140 L112 142 L120 140 Q126 146 128 154 L130 206 Q118 209 106 209 Z" fill="#453836" opacity="0.7"/>
<path d="M63 152 Q96 155 129 152" fill="none" stroke="#2f2422" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M63 164 Q96 167 129 164" fill="none" stroke="#2f2422" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M63 176 Q96 179 129 176" fill="none" stroke="#2f2422" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M63 188 Q96 191 129 188" fill="none" stroke="#2f2422" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M62 199 Q96 202 126 199" fill="none" stroke="#2f2422" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M74 158 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M96 158 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M112 170 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M82 182 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M104 182 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M70 194 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M92 194 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M118 194 v10" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M92 160 L92 176 M100 160 L100 176" fill="none" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
<path d="M91 156 Q96 150 101 156 L101 174 L91 174 Z" fill="#241a19" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<path d="M88 207 L88 190 Q96 180 104 190 L104 207 Z" fill="#180f0e" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M62 150 Q68 146 74 150" fill="none" stroke="#7f5c56" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="125.1" cy="210.5" rx="9.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M115 209L116.4 209L116.3 205.1L120.1 203.1L124 202.1L127.8 203.1L130.8 205.5L132.2 209L133 209Q124 211.2 115 209Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M116.8 208 L120.1 205.1 L123.6 206.6 L120.4 210 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M125.8 205 L131.7 208.2 L132.1 209 L127.2 210 Z" fill="#453836" opacity="0.55"/>
<ellipse cx="62.8" cy="212.5" rx="7.1" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M55 211L55.8 211L56.4 208.2L58.9 206.4L62 205.4L64.9 206.6L67.2 208.4L69 211L69 211Q62 212.7 55 211Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M56.4 210.3 L58.9 208.4 L61.7 209.2 L59.2 212 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M63.4 208 L68 210.4 L68.3 211 L64.5 212 Z" fill="#453836" opacity="0.55"/>
<ellipse cx="108.7" cy="215.5" rx="6.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M102 214L103.1 214L103.4 211.8L105 209.7L108 208.9L110.6 210.2L112.6 211.8L113.8 214L114 214Q108 215.4 102 214Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M103.2 213.4 L105 211.7 L107.7 212.5 L105.6 215 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M109.2 211.5 L113.1 213.5 L113.4 214 L110.1 215 Z" fill="#453836" opacity="0.55"/>
<path d="M64 214 L88 211 L90 218 L66 221 Z" fill="#7f5c56" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="66" cy="217.5" rx="3.6" ry="4" fill="#614c48" stroke="#0f0709" stroke-width="1.8"/>
<path d="M72 134 L74 114" fill="none" stroke="#0f0709" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M72 134 L74 114" fill="none" stroke="#231917" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M74 118 L84 122" fill="none" stroke="#231917" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="352" cy="280" rx="62" ry="8" fill="rgba(6,2,6,.46)"/>
<path d="M403.7 274.6Q411.1 277 408.1 279.9Q405.1 282.8 387.9 284.2Q370.6 285.6 351.3 285.9Q331.9 286.3 316.9 284.4Q301.9 282.5 295.2 279.7Q288.4 277 298 274.6Q307.6 272.2 319.7 269.9Q331.7 267.6 350.3 268.4Q369 269.2 382.6 270.7Q396.3 272.2 403.7 274.6Z" fill="#342d2f" opacity="0.8"/>
<path d="M338 268 Q360 264 382 270 Q398 274 408 279" fill="none" stroke="#0f0709" stroke-width="8.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M338 268 Q360 264 382 270 Q398 274 408 279" fill="none" stroke="#cfc4ae" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="346" cy="266" rx="3.8" ry="4.8" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<ellipse cx="358" cy="264.6" rx="3.8" ry="4.8" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<ellipse cx="370" cy="265.4" rx="3.8" ry="4.8" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<ellipse cx="382" cy="269" rx="3.6" ry="4.5" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<ellipse cx="393" cy="272.6" rx="3.1" ry="3.9" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<ellipse cx="402" cy="276" rx="2.6" ry="3.3" fill="#8f8068" stroke="#0f0709" stroke-width="1.3"/>
<path d="M343 268 Q346 244 354 247.2 Q360 254.2 358 274" fill="none" stroke="#0f0709" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M343 268 Q346 244 354 247.2 Q360 254.2 358 274" fill="none" stroke="#cfc4ae" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M354 268 Q357 235 365 240.9 Q371 250.15 369 274" fill="none" stroke="#0f0709" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M354 268 Q357 235 365 240.9 Q371 250.15 369 274" fill="none" stroke="#cfc4ae" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M365 268 Q368 230 376 237.4 Q382 247.9 380 274" fill="none" stroke="#0f0709" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M365 268 Q368 230 376 237.4 Q382 247.9 380 274" fill="none" stroke="#cfc4ae" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M376 268 Q379 238 387 243 Q393 251.5 391 274" fill="none" stroke="#0f0709" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M376 268 Q379 238 387 243 Q393 251.5 391 274" fill="none" stroke="#cfc4ae" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386 268 Q389 248 397 250 Q403 256 401 274" fill="none" stroke="#0f0709" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M386 268 Q389 248 397 250 Q403 256 401 274" fill="none" stroke="#cfc4ae" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M334 272 Q336 252 320 248 Q308 244 298 256 L292 262 Q288 266 294 272 L302 274 Q316 276 334 272 Z" fill="#cfc4ae" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M292 262 Q288 266 294 272 L302 274 L298 268 Z" fill="#8f8068" opacity="0.7"/>
<path d="M302 274 L304 270 L307 274 L310 270 L313 274 L316 270 L319 274.4 L322 271" fill="none" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M314 244 L322 234 L324 246 Z" fill="#8f8068" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<path d="M326 246 L336 240 L332 254 Z" fill="#8f8068" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="315" cy="259" rx="4.4" ry="3.4" fill="#241a19" stroke="#0f0709" stroke-width="1.6"/>
<circle cx="294" cy="264" r="1.3" fill="#0f0709"/>
<path d="M310 250 Q318 246 326 252" fill="none" stroke="#c4aaa0" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="330.7" cy="283.5" rx="6.1" ry="0.9" fill="rgba(6,2,6,.46)"/>
<path d="M324 282L324 282L325.3 280L327.1 278.3L330 277.7L332.7 278.6L335.3 279.7L336.2 282L336 282Q330 283.2 324 282Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M325.2 281.5 L327.1 280.3 L329.7 280.7 L327.6 283 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M331.2 279.8 L335.1 281.6 L335.4 282 L332.1 283 Z" fill="#453836" opacity="0.55"/>
<path d="M395 285 l8 -3" fill="none" stroke="#0f0709" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M395 285 l8 -3" fill="none" stroke="#cfc4ae" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="318" cy="282" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="414" cy="272" rx="2.4" ry="1.5" fill="#b5d24a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="112" cy="405" rx="18" ry="4.4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="110" cy="404" rx="13.9" ry="2.9" fill="rgba(20,10,10,.4)"/><path d="M103 404L104.8 385.4H109.4L111.2 404Z" fill="#231917" stroke="#0f0709" stroke-width="1.7" stroke-linejoin="round"/><path d="M107.1 387.8V366.9M107.1 380.8L98.4 372.7L94.9 364.6M98.4 372.7L92 371.5M107.1 376.2L115.8 369.2L118.7 361.1M115.8 369.2L122.2 369.8M107.1 366.9L103.6 358.8M107.1 366.9L111.2 359.3" stroke="#0f0709" stroke-width="5.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M107.1 387.8V366.9M107.1 380.8L98.4 372.7L94.9 364.6M98.4 372.7L92 371.5M107.1 376.2L115.8 369.2L118.7 361.1M115.8 369.2L122.2 369.8M107.1 366.9L103.6 358.8M107.1 366.9L111.2 359.3" stroke="#231917" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M105.9 394.7V388.9" stroke="#3a2d2a" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
<ellipse cx="127" cy="408.5" rx="8.2" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M118 407L118.8 407L119 404L121.9 401.7L126 402L130.1 401.6L131.8 404.5L132.9 407L134 407Q126 408.7 118 407Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M119.6 406.3 L121.9 403.7 L125.6 405.2 L122.8 408 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M127.6 404 L132.8 406.4 L133.2 407 L128.8 408 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="94.7" cy="409.5" rx="6.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M88 408L88.7 408L88.9 405.6L91.5 404.3L94 403.6L96.8 404L99.3 405.5L99.8 408L100 408Q94 409.4 88 408Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M89.2 407.4 L91.5 406.3 L93.7 406.5 L91.6 409 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M95.2 405.5 L99.1 407.5 L99.4 408 L96.1 409 Z" fill="#2f2422" opacity="0.55"/>
<path d="M100 408 q1.1 -4 1.9 -4.8 M101 408 q2.1 -2.7 4 -3 M99.4 408 q-1.6 -2.4 -3.5 -2.7" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="654" cy="328" rx="46" ry="6.5" fill="rgba(6,2,6,.46)"/>
<path d="M621 296 L621 272 Q630 278.1 639 272 L639 296 Q630 299.7 621 296 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M631.8 277.5 L639 272 L639 296 Q634.5 299.1 631.8 299.4 Z" fill="#241a19" opacity="0.8"/>
<path d="M625.5 275.7 L625.5 294" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="630" cy="272" rx="9" ry="3.4" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="628.2" cy="271.4" rx="4.5" ry="1.5" fill="#5f4b48" opacity="0.85"/>
<path d="M653 300 L653 270 Q662 276.1 671 270 L671 300 Q662 303.7 653 300 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M663.8 275.5 L671 270 L671 300 Q666.5 303.1 663.8 303.4 Z" fill="#241a19" opacity="0.8"/>
<path d="M657.5 273.7 L657.5 298" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="662" cy="270" rx="9" ry="3.4" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="660.2" cy="269.4" rx="4.5" ry="1.5" fill="#5f4b48" opacity="0.85"/>
<path d="M640 300 L640 280 Q648 285.4 656 280 L656 300 Q648 303.3 640 300 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M649.6 284.9 L656 280 L656 300 Q652 302.7 649.6 303 Z" fill="#241a19" opacity="0.8"/>
<path d="M644 283.3 L644 298" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="648" cy="280" rx="8" ry="3" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="646.4" cy="279.4" rx="4" ry="1.4" fill="#5f4b48" opacity="0.85"/>
<path d="M675 316 L675 290 Q684 296.1 693 290 L693 316 Q684 319.7 675 316 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M685.8 295.5 L693 290 L693 316 Q688.5 319.1 685.8 319.4 Z" fill="#241a19" opacity="0.8"/>
<path d="M679.5 293.7 L679.5 314" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="684" cy="290" rx="9" ry="3.4" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="682.2" cy="289.4" rx="4.5" ry="1.5" fill="#5f4b48" opacity="0.85"/>
<path d="M610 318 L610 288 Q622 296.2 634 288 L634 318 Q622 322.9 610 318 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M624.4 295.3 L634 288 L634 318 Q628 322.1 624.4 322.5 Z" fill="#241a19" opacity="0.8"/>
<path d="M616 292.9 L616 316" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="622" cy="288" rx="12" ry="4.5" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="619.6" cy="287.4" rx="6" ry="2" fill="#5f4b48" opacity="0.85"/>
<path d="M659 320 L659 280 Q671 288.2 683 280 L683 320 Q671 324.9 659 320 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M673.4 287.3 L683 280 L683 320 Q677 324.1 673.4 324.5 Z" fill="#241a19" opacity="0.8"/>
<path d="M665 284.9 L665 318" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="671" cy="280" rx="12" ry="4.5" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="668.6" cy="279.4" rx="6" ry="2" fill="#5f4b48" opacity="0.85"/>
<path d="M626 322 L626 276 Q638 284.2 650 276 L650 322 Q638 326.9 626 322 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M640.4 283.3 L650 276 L650 322 Q644 326.1 640.4 326.5 Z" fill="#241a19" opacity="0.8"/>
<path d="M632 280.9 L632 320" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="638" cy="276" rx="12" ry="4.5" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="635.6" cy="275.4" rx="6" ry="2" fill="#5f4b48" opacity="0.85"/>
<path d="M641 326 L641 268 Q654 276.8 667 268 L667 326 Q654 331.3 641 326 Z" fill="#2b211f" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M656.6 276 L667 268 L667 326 Q660.5 330.4 656.6 330.9 Z" fill="#241a19" opacity="0.8"/>
<path d="M647.5 273.3 L647.5 324" fill="none" stroke="#3b2e2c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="654" cy="268" rx="13" ry="4.9" fill="#443735" stroke="#0f0709" stroke-width="2.2"/>
<ellipse cx="651.4" cy="267.4" rx="6.5" ry="2.2" fill="#5f4b48" opacity="0.85"/>
<ellipse cx="612.7" cy="333.5" rx="6.1" ry="0.9" fill="rgba(6,2,6,.46)"/>
<path d="M606 332L607 332L606.7 329.7L609.3 328.4L612 327.3L614.8 328.2L616.9 329.8L617.6 332L618 332Q612 333.3 606 332Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M607.2 331.4 L609.3 330.4 L611.7 330.6 L609.6 333 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M613.2 329.7 L617.1 331.5 L617.4 332 L614.1 333 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="695" cy="327.5" rx="8.2" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M686 326L686.6 326L686.9 322.9L690.2 321L694 320.2L697.6 321.3L700 323.4L701 326L702 326Q694 327.7 686 326Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M687.6 325.3 L690.2 323 L693.6 324.2 L690.8 327 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M695.6 323 L700.8 325.4 L701.2 326 L696.8 327 Z" fill="#2f2422" opacity="0.55"/>
<path d="M566.6 477.6Q570.7 480 565.3 482.2Q560 484.4 548.2 485.4Q536.4 486.3 523.8 486Q511.3 485.7 502.9 484Q494.5 482.3 493.4 479.9Q492.3 477.6 500.6 475.6Q508.8 473.6 523.1 473.1Q537.4 472.6 550 473.9Q562.6 475.2 566.6 477.6Z" fill="rgba(6,2,6,.46)"/>
<ellipse cx="530" cy="466" rx="40" ry="24" fill="#ff5a1a" opacity="0.1"/>
<ellipse cx="530" cy="466" rx="28" ry="16" fill="#ff5a1a" opacity="0.12"/>
<ellipse cx="510" cy="485.5" rx="17.3" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M491 484L492.8 484L494 478.3L499.6 473.7L508 473.6L516.4 473.8L522.5 478.1L524.7 484L525 484Q508 487.4 491 484Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M494.4 482.6 L499.6 475.7 L507.2 480.4 L501.2 485 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M511.4 478 L522.5 482.8 L523.3 484 L514 485 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="553.7" cy="483.5" rx="14.3" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M538 482L539.1 482L540.3 477.2L545.6 474.1L552 472.1L558.1 474.4L562.4 477.7L565.1 482L566 482Q552 484.8 538 482Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M540.8 480.8 L545.6 476.1 L551.3 479 L546.4 483 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M554.8 477 L563.9 481 L564.6 482 L556.9 483 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="508" cy="478" rx="11.9" ry="2.5" fill="rgba(20,30,40,.35)"/><path d="M496.1 476.6L495.4 462.6L499.6 455.6L503.8 462.6L503.8 476.6Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/><path d="M512.2 476.6L512.2 465.4L517.1 458.4L521.3 465.4L520.6 476.6Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/><path d="M502.4 476.6L501 454.2L508 441.6L515 454.2L513.6 476.6Z" fill="#d83a4a" stroke="#0f0709" stroke-width="2.1" stroke-linejoin="round"/><path d="M508 441.6L515 454.2L513.6 476.6L508 476.6Z" fill="#ff7a86" opacity=".7"/><path d="M504.5 455.6L508 446.5M498.2 461.2L499.6 458.4M515 466.8L517.1 462.6" stroke="#ffd0d0" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<ellipse cx="546" cy="480" rx="11.3" ry="2.3" fill="rgba(20,30,40,.35)"/><path d="M534.7 478.7L534 465.4L538 458.7L542 465.4L542 478.7Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.7" stroke-linejoin="round"/><path d="M550 478.7L550 468L554.6 461.4L558.6 468L558 478.7Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.7" stroke-linejoin="round"/><path d="M540.7 478.7L539.4 457.4L546 445.4L552.7 457.4L551.3 478.7Z" fill="#d83a4a" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/><path d="M546 445.4L552.7 457.4L551.3 478.7L546 478.7Z" fill="#ff7a86" opacity=".7"/><path d="M542.7 458.7L546 450.1M536.7 464L538 461.4M552.7 469.4L554.6 465.4" stroke="#ffd0d0" stroke-width="1.7" fill="none" stroke-linecap="round"/>
<ellipse cx="528" cy="484" rx="14.9" ry="3.1" fill="rgba(20,30,40,.35)"/><path d="M513.1 482.3L512.3 464.8L517.5 456L522.8 464.8L522.8 482.3Z" fill="#d83a4a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/><path d="M533.3 482.3L533.3 468.3L539.4 459.5L544.6 468.3L543.8 482.3Z" fill="#d83a4a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/><path d="M521 482.3L519.3 454.3L528 438.5L536.8 454.3L535 482.3Z" fill="#d83a4a" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/><path d="M528 438.5L536.8 454.3L535 482.3L528 482.3Z" fill="#ff7a86" opacity=".7"/><path d="M523.6 456L528 444.6M515.8 463L517.5 459.5M536.8 470L539.4 464.8" stroke="#ffd0d0" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<ellipse cx="566" cy="480" rx="8.6" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M557.4 479L556.9 468.9L560 463.9L563 468.9L563 479Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M569 479L569 470.9L572.6 465.9L575.6 470.9L575.1 479Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M562 479L561 462.9L566 453.8L571 462.9L570 479Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M566 453.8L571 462.9L570 479L566 479Z" fill="#ff7a86" opacity=".7"/><path d="M563.5 463.9L566 457.3M558.9 467.9L560 465.9M571 471.9L572.6 468.9" stroke="#ffd0d0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="494" cy="482" rx="8.3" ry="1.7" fill="rgba(20,30,40,.35)"/><path d="M485.7 481L485.2 471.2L488.1 466.3L491.1 471.2L491.1 481Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/><path d="M496.9 481L496.9 473.2L500.4 468.3L503.3 473.2L502.8 481Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/><path d="M490.1 481L489.1 465.3L494 456.5L498.9 465.3L497.9 481Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M494 456.5L498.9 465.3L497.9 481L494 481Z" fill="#ff7a86" opacity=".7"/><path d="M491.6 466.3L494 460M487.1 470.2L488.1 468.3M498.9 474.2L500.4 471.2" stroke="#ffd0d0" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<ellipse cx="520" cy="460" rx="9.5" ry="2" fill="rgba(20,30,40,.35)"/><path d="M510.5 458.9L509.9 447.7L513.3 442.1L516.6 447.7L516.6 458.9Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M523.4 458.9L523.4 449.9L527.3 444.3L530.6 449.9L530.1 458.9Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M515.5 458.9L514.4 441L520 430.9L525.6 441L524.5 458.9Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.7" stroke-linejoin="round"/><path d="M520 430.9L525.6 441L524.5 458.9L520 458.9Z" fill="#ff7a86" opacity=".7"/><path d="M517.2 442.1L520 434.8M512.2 446.6L513.3 444.3M525.6 451L527.3 447.7" stroke="#ffd0d0" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M517 436 L522 434.1 L527 436 L522 437.9 Z M522 431 L523.5 436 L522 441 L520.5 436 Z" fill="#fff0e0" opacity="0"/>
<path d="M534.6 442 L538 440.708 L541.4 442 L538 443.292 Z M538 438.6 L539.02 442 L538 445.4 L536.98 442 Z" fill="#fff0e0" opacity="0"/>
<path d="M503 452 L506 450.86 L509 452 L506 453.14 Z M506 449 L506.9 452 L506 455 L505.1 452 Z" fill="#fff0e0" opacity="0"/>
<path d="M548.6 454 L552 452.708 L555.4 454 L552 455.292 Z M552 450.6 L553.02 454 L552 457.4 L550.98 454 Z" fill="#fff0e0" opacity="0"/>
<ellipse cx="772" cy="128" rx="48" ry="6.5" fill="rgba(6,2,6,.46)"/>
<path d="M807.1 121.3Q812.5 124 807.8 126.8Q803 129.6 791 131.1Q779 132.6 765.2 132.1Q751.4 131.7 742.7 129.3Q734.1 127 733.5 124Q732.9 120.9 742.9 118.9Q753 116.9 766.1 116.1Q779.2 115.3 790.4 117Q801.6 118.7 807.1 121.3Z" fill="#201b1d" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M783 104 L786.5 87.2 L791 80 L793.85 86.72 L797 104 Q790 107 783 104 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M786.15 102 L787.9 88.16 L791 82 L788 100 Z" fill="#433634" opacity="0.85"/>
<path d="M791 82 L793.85 86.72 L797 104 L793 104 Z" fill="#1a1312" opacity="0.75"/>
<path d="M787.9 92 L789.3 99.2" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M748 106 L752 85 L757 76 L760.4 84.4 L764 106 Q756 109 748 106 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M751.6 104 L753.6 86.2 L757 78 L754 102 Z" fill="#433634" opacity="0.85"/>
<path d="M757 78 L760.4 84.4 L764 106 L759 106 Z" fill="#1a1312" opacity="0.75"/>
<path d="M753.6 91 L755.2 100" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M789 120 L793.5 94.8 L799 84 L802.95 94.08 L807 120 Q798 123 789 120 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M793.05 118 L795.3 96.24 L799 86 L796 116 Z" fill="#433634" opacity="0.85"/>
<path d="M799 86 L802.95 94.08 L807 120 L801 120 Z" fill="#1a1312" opacity="0.75"/>
<path d="M795.3 102 L797.1 112.8" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M737 122 L742.5 85.6 L749 70 L754.05 84.56 L759 122 Q748 125 737 122 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M741.95 120 L744.7 87.68 L749 72 L746 118 Z" fill="#433634" opacity="0.85"/>
<path d="M749 72 L754.05 84.56 L759 122 L751 122 Z" fill="#1a1312" opacity="0.75"/>
<path d="M744.7 96 L746.9 111.6" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M752 126 L758 74.2 L765 52 L770.6 72.72 L776 126 Q764 129 752 126 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M757.4 124 L760.4 77.16 L765 54 L762 122 Z" fill="#433634" opacity="0.85"/>
<path d="M765 54 L770.6 72.72 L776 126 L767 126 Z" fill="#1a1312" opacity="0.75"/>
<path d="M760.4 89 L762.8 111.2" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M770 126 L776 84 L783 66 L788.6 82.8 L794 126 Q782 129 770 126 Z" fill="#231b1a" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M775.4 124 L778.4 86.4 L783 68 L780 122 Z" fill="#433634" opacity="0.85"/>
<path d="M783 68 L788.6 82.8 L794 126 L785 126 Z" fill="#1a1312" opacity="0.75"/>
<path d="M778.4 96 L780.8 114" fill="none" stroke="#895d56" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="797" cy="124" rx="9" ry="4" fill="#443735" stroke="#0f0709" stroke-width="2"/>
<ellipse cx="797" cy="124.4" rx="5.6" ry="2.4" fill="#120a0d"/>
<ellipse cx="797" cy="124.8" rx="3" ry="1.2" fill="#e63c10"/>
<ellipse cx="746.7" cy="130.5" rx="6.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M740 129L740.3 129L741.6 126.9L743.5 125.3L746 124.5L748.5 125.4L751.2 126.5L751.5 129L752 129Q746 130.4 740 129Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M741.2 128.4 L743.5 127.3 L745.7 127.5 L743.6 130 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M747.2 126.5 L751.1 128.5 L751.4 129 L748.1 130 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="806.6" cy="129.5" rx="5.1" ry="0.9" fill="rgba(6,2,6,.46)"/>
<path d="M801 128L801.6 128L802.3 126.1L803.7 124.6L806 124.3L808.6 124.1L809.6 126.2L810.6 128L811 128Q806 129.2 801 128Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M802 127.5 L803.7 126.6 L805.8 126.7 L804 129 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M807 125.8 L810.3 127.6 L810.5 128 L807.8 129 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="814" cy="290" rx="48" ry="6" fill="rgba(6,2,6,.46)"/>
<ellipse cx="814" cy="294.2" rx="46.2" ry="18.6" fill="rgba(6,2,6,.46)"/>
<path d="M768 288 Q776.8 244.6 798.8 229.1 Q812 216.7 827.4 232.2 Q851.6 250.8 856 288 Q812 301.6 768 288 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M781.2 266.3 Q794.4 235.3 809.8 229.1 Q794.4 257 787.8 275.6 Z" fill="#e4f58a" opacity="0.9"/>
<path d="M820.8 263.2 Q842.8 257 851.6 284.9 Q834 289 820.8 263.2 Z" fill="#6f8f1f" opacity="0.7"/>
<ellipse cx="828.2" cy="245.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="827.4" cy="286.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="806" cy="241.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="811.9" cy="246.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="832.5" cy="273.4" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="821.5" cy="258.2" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="809" cy="257.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="827.5" cy="285.8" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="831.7" cy="241.1" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="781.3" cy="236.9" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="840.6" cy="242.8" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<path d="M792 246 L792 226 M788 232 H796" fill="none" stroke="#0f0709" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M792 246 L792 226 M788 232 H796" fill="none" stroke="#524e61" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822 232 L834 214" fill="none" stroke="#0f0709" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822 232 L834 214" fill="none" stroke="#524e61" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M800 236 L800 224 L806 230 L812 220 L818 230 L824 224 L824 236 Q812 240 800 236 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<path d="M812 229.8 L814.2 232 L812 234 L809.8 232 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M810.9 231.8 L812 230.5 L812.4 231.8 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M803 231.4 L804.6 233 L803 234.4 L801.4 233 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M802.2 232.8 L803 231.9 L803.3 232.8 Z" fill="#604e97" opacity="0.9"/>
<path d="M821 231.4 L822.6 233 L821 234.4 L819.4 233 Z" fill="#3e3261" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M820.2 232.8 L821 231.9 L821.3 232.8 Z" fill="#6753a2" opacity="0.9"/>
<ellipse cx="781.8" cy="289" rx="13.5" ry="3.1" fill="rgba(6,2,6,.46)"/>
<path d="M769.2 288 L769.2 278.1 L790.8 278.1 L790.8 288 Z" fill="#502e29" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M769.2 282.6 H790.8" fill="none" stroke="#3a221e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M773.7 288 V278.1 M786.3 288 V278.1" fill="none" stroke="#3b3744" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M769.2 278.1 Q780 264.6 790.8 278.1 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="780" cy="276.3" rx="9" ry="3.1" fill="#e4f58a" stroke="#44600f" stroke-width="1.2"/>
<path d="M776.4 272.2 L778.7 274.5 L776.4 276.6 L774.1 274.5 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M775.2 274.3 L776.4 272.9 L776.9 274.3 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M783.6 273.4 L785.6 275.4 L783.6 277.2 L781.6 275.4 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M782.6 275.2 L783.6 274 L784 275.2 Z" fill="#604e97" opacity="0.9"/>
<rect x="778" y="279.9" width="4" height="4.7" rx="1" fill="#b5d24a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M836 262 Q838 254 846 254 Q842 262 842 270 Q839 272 836 270 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="841" cy="255" rx="4.4" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="1"/>
<path d="M826 269 L829 272 L826 274.7 L823 272 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M824.5 271.7 L826 269.9 L826.6 271.7 Z" fill="#604e97" opacity="0.9"/>
<path d="M798 271.4 L800.6 274 L798 276.3 L795.4 274 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M796.7 273.7 L798 272.2 L798.5 273.7 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M835 280.6 L837.4 283 L835 285.2 L832.6 283 Z" fill="#3e3261" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M833.8 282.8 L835 281.3 L835.5 282.8 Z" fill="#6753a2" opacity="0.9"/>
<ellipse cx="774" cy="292" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="790" cy="294" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="840" cy="292" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="850" cy="288" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="792" cy="406" rx="20" ry="4.4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="790" cy="408.5" rx="17.3" ry="6" fill="rgba(6,2,6,.46)"/>
<path d="M771 407L773.3 407L772.8 391.5L780.7 384.6L788 382.2L796.5 381.1L800.2 394.5L804.1 407L805 407Q788 415.4 771 407Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M774.4 403.4 L780.7 386.6 L787.2 398 L781.2 408 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M791.4 392 L802.5 404 L803.3 407 L794 408 Z" fill="#2f2422" opacity="0.55"/>
<path d="M774 384 Q782 376 790 380" fill="none" stroke="#5f4b48" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="801.2" cy="410" rx="9.3" ry="2.1" fill="rgba(6,2,6,.46)"/>
<path d="M792.6 409 L792.6 402.2 L807.4 402.2 L807.4 409 Z" fill="#502e29" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M792.6 405.3 H807.4" fill="none" stroke="#3a221e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M795.7 409 V402.2 M804.3 409 V402.2" fill="none" stroke="#3b3744" stroke-width="1.488" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M792.6 402.2 Q800 392.9 807.4 402.2 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="800" cy="400.9" rx="6.2" ry="2.1" fill="#e4f58a" stroke="#44600f" stroke-width="1.2"/>
<path d="M797.5 398.1 L799.1 399.7 L797.5 401.2 L795.9 399.7 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M796.7 399.5 L797.5 398.6 L797.8 399.5 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M802.5 399 L803.8 400.3 L802.5 401.5 L801.1 400.3 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M801.8 400.2 L802.5 399.4 L802.8 400.2 Z" fill="#604e97" opacity="0.9"/>
<rect x="798.6" y="403.4" width="2.7" height="3.2" rx="1" fill="#b5d24a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="780" cy="410" rx="2.4" ry="1.5" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="93" cy="604" rx="40" ry="6" fill="rgba(6,2,6,.46)"/>
<path d="M129.7 581.8Q132.8 588 129.5 594.1Q126.2 600.2 118.8 604.9Q111.3 609.6 100.7 610.3Q90 610.9 79.9 609.7Q69.9 608.4 61.7 604.4Q53.4 600.4 51.9 594.2Q50.4 588 51.5 581.7Q52.6 575.4 60.9 571.2Q69.3 567 79.6 566Q90 565 99.8 566.5Q109.7 568 118.2 571.8Q126.7 575.6 129.7 581.8Z" fill="#3a221e" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M125.6 590.9 L127.7 601.4" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M122.3 596.8 L118.8 607.6" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M117 601.2 L109.1 611.4" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M109.1 604.9 L97 613.7" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M98 607.5 L82.4 613.6" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M89 608 L71.8 611.7" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M75.5 606.3 L58 605.9" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M64.8 602.3 L49.4 598" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M57.9 597 L46.1 589.8" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54.5 591.2 L47.2 581.9" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M54.5 584.7 L52.8 574.1" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M57.1 579.8 L60 569" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M64.1 574.1 L72.8 564.1" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M70.5 571.2 L82.4 562.4" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M82.6 568.4 L98.5 562.5" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.9 568 L109.3 564.6" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M103.7 569.5 L121.3 569.7" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M116.4 574.4 L131.4 579.2" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M120.3 577.2 L133.4 583.6" fill="none" stroke="#623933" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M125 583.2 L133.5 592.1" fill="none" stroke="#502e29" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M123.3 583.3Q126.6 588 124.1 592.9Q121.6 597.9 114.9 601.5Q108.2 605.1 99.1 606.2Q90 607.4 81.6 605.6Q73.2 603.8 67.1 600.4Q60.9 597.1 57.3 592.6Q53.7 588 56.4 583.2Q59.2 578.3 65.5 574.6Q71.8 570.8 80.9 569.9Q90 569 98.2 570.8Q106.5 572.5 113.2 575.5Q120 578.6 123.3 583.3Z" fill="#77453d" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M118.5 585.8Q122.1 590 117.5 593.8Q112.8 597.7 106.3 600.3Q99.7 602.9 91 602.9Q82.3 602.9 74.9 600.6Q67.5 598.2 63.7 594.1Q59.9 590 63.4 585.8Q66.9 581.6 74.4 578.9Q81.8 576.3 90.9 576.5Q100 576.6 107.4 579.1Q114.9 581.6 118.5 585.8Z" fill="#342d2f" opacity="0.9"/>
<ellipse cx="77" cy="588.6" rx="10.5" ry="3.2" fill="rgba(6,2,6,.46)"/>
<path d="M76 564.8 C86.5 564.8 88.4 581.9 84.6 587.6 Q76 591.4 67.5 587.6 C63.7 581.9 65.6 564.8 76 564.8 Z" fill="#4a1620" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M68.4 576.2 Q69.4 568.6 74.1 566.7" fill="none" stroke="#d4401c" stroke-width="2.09" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M70.9 577.2 q2.3 -2.3 4.6 0" fill="none" stroke="#2a0c14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M77.5 574.3 q2.3 -2.3 4.6 0" fill="none" stroke="#2a0c14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M76.6 581.9 q2.3 -2.3 4.6 0" fill="none" stroke="#2a0c14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M69 583.8 q2.3 -2.3 4.6 0" fill="none" stroke="#2a0c14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M73.7 585.7 q2.3 -2.3 4.6 0" fill="none" stroke="#2a0c14" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="101" cy="587" rx="11" ry="3.4" fill="rgba(6,2,6,.46)"/>
<path d="M100 562 C111 562 113 580 109 586 Q100 590 91 586 C87 580 89 562 100 562 Z" fill="#e8993a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M92 574 Q93 566 98 564" fill="none" stroke="#ffc86a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M94.6 575 q2.4 -2.4 4.8 0" fill="none" stroke="#b0661e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M101.6 572 q2.4 -2.4 4.8 0" fill="none" stroke="#b0661e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M100.6 580 q2.4 -2.4 4.8 0" fill="none" stroke="#b0661e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M92.6 582 q2.4 -2.4 4.8 0" fill="none" stroke="#b0661e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M97.6 584 q2.4 -2.4 4.8 0" fill="none" stroke="#b0661e" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M98 563 l3 5 l-4 4 l4 4" fill="none" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="89" cy="600.1" rx="9.9" ry="3.1" fill="rgba(6,2,6,.46)"/>
<path d="M88 577.6 C97.9 577.6 99.7 593.8 96.1 599.2 Q88 602.8 79.9 599.2 C76.3 593.8 78.1 577.6 88 577.6 Z" fill="#d86a8a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M80.8 588.4 Q81.7 581.2 86.2 579.4" fill="none" stroke="#ff9ab0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M83.1 589.3 q2.2 -2.2 4.3 0" fill="none" stroke="#4b2c27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M89.4 586.6 q2.2 -2.2 4.3 0" fill="none" stroke="#4b2c27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M88.5 593.8 q2.2 -2.2 4.3 0" fill="none" stroke="#4b2c27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M81.3 595.6 q2.2 -2.2 4.3 0" fill="none" stroke="#4b2c27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M85.8 597.4 q2.2 -2.2 4.3 0" fill="none" stroke="#4b2c27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="112" cy="590" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="64" cy="592" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="108" cy="600" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="312" cy="608" rx="62" ry="7" fill="rgba(6,2,6,.46)"/>
<path d="M256 608 L258 566 L264 552 L272 560 L278 546 L286 556 L290 608 Q272 612 256 608 Z" fill="#614c48" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M256 608 L258 566 L264 552 L272 560 L270 608 Z" fill="#7f5c56" opacity="0.8"/>
<path d="M330 608 L332 580 L340 572 L346 580 L356 566 L366 576 L366 608 Q348 612 330 608 Z" fill="#614c48" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/>
<path d="M350 608 L352 580 L356 566 L366 576 L366 608 Z" fill="#453836" opacity="0.65"/>
<path d="M290 608 L290 586 L296 584 L298 574 L322 574 L324 584 L330 586 L330 608 Z" fill="#453836" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M296 608 L296 590 Q310 578 324 590 L324 608 Z" fill="#180f0e" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M258 560 Q272 562 288 560" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M258 572 Q272 574 288 572" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M258 584 Q272 586 288 584" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M258 596 Q272 598 288 596" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M332 586 Q348 588 365 586" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M332 598 Q348 600 365 598" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M300 574 L302 560 L310 556 L318 562 L320 574 Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M262 552 L326 598" fill="none" stroke="#0f0709" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M262 552 L326 598" fill="none" stroke="#231917" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M280 548 L346 584" fill="none" stroke="#0f0709" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M280 548 L346 584" fill="none" stroke="#231917" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M330 574 L296 604" fill="none" stroke="#0f0709" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M330 574 L296 604" fill="none" stroke="#231917" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="335" cy="607" rx="12" ry="3" fill="rgba(6,2,6,.46)"/>
<path d="M310 598 L330 598 Q334 598 333 602 L327 604 L326 610 L330 612 L310 612 L313 610 L313 604 L308 602 Z" fill="#3b3744" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<path d="M281.9 603.9Q283.3 606 281.2 607.7Q279.1 609.5 275.5 610.7Q272 612 268.5 610.7Q265 609.4 262.4 607.7Q259.7 606 261.6 603.9Q263.5 601.8 267.7 601.2Q272 600.5 276.3 601.2Q280.5 601.8 281.9 603.9Z" fill="#1f1716" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="268" cy="603" rx="2.4" ry="1.6" fill="#2b211f"/>
<ellipse cx="275" cy="605" rx="2.4" ry="1.6" fill="#2b211f"/>
<ellipse cx="271" cy="608" rx="2.4" ry="1.6" fill="#2b211f"/>
<ellipse cx="373" cy="612.5" rx="8.2" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M364 611L363.9 611L365.1 608L368.1 605.9L372 605.9L376 605.8L379.1 607.9L379.4 611L380 611Q372 612.7 364 611Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M365.6 610.3 L368.1 607.9 L371.6 609.2 L368.8 612 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M373.6 608 L378.8 610.4 L379.2 611 L374.8 612 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="251" cy="612.5" rx="8.2" ry="1.2" fill="rgba(6,2,6,.46)"/>
<path d="M242 611L243.4 611L243.1 608L246.5 606.5L250 605L253.5 606.5L257 608L257.1 611L258 611Q250 612.7 242 611Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M243.6 610.3 L246.5 608.5 L249.6 609.2 L246.8 612 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M251.6 608 L256.8 610.4 L257.2 611 L252.8 612 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="300.8" cy="615.5" rx="7.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M293 614L293.9 614L294.4 611.7L296.6 609.8L300 609.1L303.5 609.7L305.6 611.7L307.2 614L307 614Q300 615.4 293 614Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M294.4 613.4 L296.6 611.8 L299.7 612.5 L297.2 615 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M301.4 611.5 L306 613.5 L306.3 614 L302.5 615 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="344.7" cy="614.5" rx="6.1" ry="1" fill="rgba(6,2,6,.46)"/>
<path d="M338 613L338.5 613L339 610.6L341.1 608.8L344 608.4L347 608.6L348.6 610.8L350 613L350 613Q344 614.4 338 613Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M339.2 612.4 L341.1 610.8 L343.7 611.5 L341.6 614 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M345.2 610.5 L349.1 612.5 L349.4 613 L346.1 614 Z" fill="#453836" opacity="0.55"/>
<path d="M306 569 L308 566" fill="none" stroke="#0f0709" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-34" cy="131" rx="18" ry="4.4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-40" cy="130" rx="21.7" ry="4.5" fill="rgba(20,10,10,.4)"/><path d="M-50.8 130L-48.1 101.1H-40.9L-38.2 130Z" fill="#231917" stroke="#0f0709" stroke-width="2.7" stroke-linejoin="round"/><path d="M-44.5 104.7V72.2M-44.5 93.9L-58.1 81.2L-63.5 68.6M-58.1 81.2L-68 79.4M-44.5 86.7L-31 75.8L-26.5 63.2M-31 75.8L-21 76.7M-44.5 72.2L-49.9 59.6M-44.5 72.2L-38.2 60.5" stroke="#0f0709" stroke-width="8.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-44.5 104.7V72.2M-44.5 93.9L-58.1 81.2L-63.5 68.6M-58.1 81.2L-68 79.4M-44.5 86.7L-31 75.8L-26.5 63.2M-31 75.8L-21 76.7M-44.5 72.2L-49.9 59.6M-44.5 72.2L-38.2 60.5" stroke="#231917" stroke-width="4.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-46.3 115.6V106.5" stroke="#3a2d2a" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-98" cy="97" rx="19.8" ry="4.8" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-104" cy="96" rx="23.8" ry="5" fill="rgba(20,10,10,.4)"/><path d="M-115.9 96L-112.9 64.2H-105L-102 96Z" fill="#231917" stroke="#0f0709" stroke-width="3" stroke-linejoin="round"/><path d="M-109 68.2V32.4M-109 56.3L-123.9 42.4L-129.8 28.5M-123.9 42.4L-134.8 40.4M-109 48.3L-94.1 36.4L-89.1 22.5M-94.1 36.4L-83.1 37.4M-109 32.4L-114.9 18.5M-109 32.4L-102 19.5" stroke="#0f0709" stroke-width="8.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-109 68.2V32.4M-109 56.3L-123.9 42.4L-129.8 28.5M-123.9 42.4L-134.8 40.4M-109 48.3L-94.1 36.4L-89.1 22.5M-94.1 36.4L-83.1 37.4M-109 32.4L-114.9 18.5M-109 32.4L-102 19.5" stroke="#231917" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-111 80.1V70.2" stroke="#3a2d2a" stroke-width="2" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-14" cy="251" rx="16.6" ry="4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-20" cy="250" rx="19.9" ry="4.2" fill="rgba(20,10,10,.4)"/><path d="M-30 250L-27.5 223.4H-20.8L-18.3 250Z" fill="#231917" stroke="#0f0709" stroke-width="2.5" stroke-linejoin="round"/><path d="M-24.2 226.7V196.8M-24.2 216.8L-36.6 205.1L-41.6 193.5M-36.6 205.1L-45.8 203.5M-24.2 210.1L-11.7 200.2L-7.5 188.5M-11.7 200.2L-2.6 201M-24.2 196.8L-29.1 185.2M-24.2 196.8L-18.3 186" stroke="#0f0709" stroke-width="7.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-24.2 226.7V196.8M-24.2 216.8L-36.6 205.1L-41.6 193.5M-36.6 205.1L-45.8 203.5M-24.2 210.1L-11.7 200.2L-7.5 188.5M-11.7 200.2L-2.6 201M-24.2 196.8L-29.1 185.2M-24.2 196.8L-18.3 186" stroke="#231917" stroke-width="3.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-25.8 236.7V228.4" stroke="#3a2d2a" stroke-width="1.7" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-90" cy="211" rx="18.9" ry="4.6" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-96" cy="210" rx="22.8" ry="4.7" fill="rgba(20,10,10,.4)"/><path d="M-107.4 210L-104.5 179.7H-96.9L-94.1 210Z" fill="#231917" stroke="#0f0709" stroke-width="2.8" stroke-linejoin="round"/><path d="M-100.7 183.5V149.3M-100.7 172.1L-115 158.8L-120.7 145.5M-115 158.8L-125.4 156.9M-100.7 164.5L-86.5 153.1L-81.8 139.8M-86.5 153.1L-76.1 154.1M-100.7 149.3L-106.4 136M-100.7 149.3L-94.1 137" stroke="#0f0709" stroke-width="8.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-100.7 183.5V149.3M-100.7 172.1L-115 158.8L-120.7 145.5M-115 158.8L-125.4 156.9M-100.7 164.5L-86.5 153.1L-81.8 139.8M-86.5 153.1L-76.1 154.1M-100.7 149.3L-106.4 136M-100.7 149.3L-94.1 137" stroke="#231917" stroke-width="4.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-102.6 194.8V185.3" stroke="#3a2d2a" stroke-width="1.9" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-124" cy="317" rx="18" ry="4.4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-130" cy="316" rx="21.7" ry="4.5" fill="rgba(20,10,10,.4)"/><path d="M-140.8 316L-138.1 287.1H-130.9L-128.2 316Z" fill="#231917" stroke="#0f0709" stroke-width="2.7" stroke-linejoin="round"/><path d="M-134.5 290.7V258.2M-134.5 279.9L-148.1 267.2L-153.5 254.6M-148.1 267.2L-158 265.4M-134.5 272.7L-121 261.8L-116.5 249.2M-121 261.8L-111 262.7M-134.5 258.2L-139.9 245.6M-134.5 258.2L-128.2 246.5" stroke="#0f0709" stroke-width="8.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-134.5 290.7V258.2M-134.5 279.9L-148.1 267.2L-153.5 254.6M-148.1 267.2L-158 265.4M-134.5 272.7L-121 261.8L-116.5 249.2M-121 261.8L-111 262.7M-134.5 258.2L-139.9 245.6M-134.5 258.2L-128.2 246.5" stroke="#231917" stroke-width="4.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-136.3 301.6V292.5" stroke="#3a2d2a" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-44" cy="347" rx="16.2" ry="4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-50" cy="346" rx="19.5" ry="4.1" fill="rgba(20,10,10,.4)"/><path d="M-59.8 346L-57.3 320H-50.8L-48.4 346Z" fill="#231917" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/><path d="M-54.1 323.2V294M-54.1 313.5L-66.3 302.1L-71.1 290.7M-66.3 302.1L-75.2 300.5M-54.1 307L-41.9 297.2L-37.8 285.9M-41.9 297.2L-32.9 298.1M-54.1 294L-58.9 282.6M-54.1 294L-48.4 283.4" stroke="#0f0709" stroke-width="7.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-54.1 323.2V294M-54.1 313.5L-66.3 302.1L-71.1 290.7M-66.3 302.1L-75.2 300.5M-54.1 307L-41.9 297.2L-37.8 285.9M-41.9 297.2L-32.9 298.1M-54.1 294L-58.9 282.6M-54.1 294L-48.4 283.4" stroke="#231917" stroke-width="3.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-55.7 333V324.9" stroke="#3a2d2a" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-120" cy="421" rx="17.1" ry="4.2" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-126" cy="420" rx="20.6" ry="4.3" fill="rgba(20,10,10,.4)"/><path d="M-136.3 420L-133.7 392.5H-126.9L-124.3 420Z" fill="#231917" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/><path d="M-130.3 396V365.1M-130.3 385.7L-143.2 373.7L-148.3 361.7M-143.2 373.7L-152.6 372M-130.3 378.8L-117.4 368.5L-113.1 356.5M-117.4 368.5L-108 369.4M-130.3 365.1L-135.4 353.1M-130.3 365.1L-124.3 353.9" stroke="#0f0709" stroke-width="7.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-130.3 396V365.1M-130.3 385.7L-143.2 373.7L-148.3 361.7M-143.2 373.7L-152.6 372M-130.3 378.8L-117.4 368.5L-113.1 356.5M-117.4 368.5L-108 369.4M-130.3 365.1L-135.4 353.1M-130.3 365.1L-124.3 353.9" stroke="#231917" stroke-width="3.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-132 406.3V397.7" stroke="#3a2d2a" stroke-width="1.7" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-22" cy="401" rx="14" ry="3.4" fill="rgba(6,2,6,.46)"/>
<ellipse cx="-28" cy="400" rx="16.9" ry="3.5" fill="rgba(20,10,10,.4)"/><path d="M-36.5 400L-34.3 377.5H-28.7L-26.6 400Z" fill="#231917" stroke="#0f0709" stroke-width="2.1" stroke-linejoin="round"/><path d="M-31.5 380.3V354.9M-31.5 371.8L-42.1 362L-46.3 352.1M-42.1 362L-49.8 360.6M-31.5 366.2L-21 357.7L-17.4 347.9M-21 357.7L-13.2 358.4M-31.5 354.9L-35.7 345.1M-31.5 354.9L-26.6 345.8" stroke="#0f0709" stroke-width="6.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-31.5 380.3V354.9M-31.5 371.8L-42.1 362L-46.3 352.1M-42.1 362L-49.8 360.6M-31.5 366.2L-21 357.7L-17.4 347.9M-21 357.7L-13.2 358.4M-31.5 354.9L-35.7 345.1M-31.5 354.9L-26.6 345.8" stroke="#231917" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-32.9 388.7V381.7" stroke="#3a2d2a" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-89.8" cy="171.5" rx="18.4" ry="2.6" fill="rgba(6,2,6,.46)"/>
<path d="M-110 170L-110.2 170L-106.9 163.8L-100.9 158.9L-92 158.7L-83.4 159.3L-76 163.3L-76 170L-74 170Q-92 173.6 -110 170Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-106.4 168.4 L-100.9 160.9 L-92.9 166.1 L-99.2 171 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-88.4 163.5 L-76.7 168.7 L-75.8 170 L-85.7 171 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-58.3" cy="291.5" rx="14.3" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M-74 290L-73.2 290L-71.4 285.3L-66.1 282.5L-60 279.9L-54.2 282.8L-48.7 285.4L-46.8 290L-46 290Q-60 292.8 -74 290Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-71.2 288.8 L-66.1 284.5 L-60.7 287 L-65.6 291 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-57.2 285 L-48.1 289 L-47.4 290 L-55.1 291 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-117.6" cy="261.5" rx="20.4" ry="3" fill="rgba(6,2,6,.46)"/>
<path d="M-140 260L-138.3 260L-136.5 252.9L-129.9 247.1L-120 247.4L-111.4 248.8L-105.4 253.7L-99.5 260L-100 260Q-120 264.2 -140 260Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-136 258.2 L-129.9 249.1 L-121 255.5 L-128 261 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-116 252.5 L-103 258.5 L-102 260 L-113 261 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-26.7" cy="331.5" rx="11.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-39 330L-39.1 330L-37.2 326.1L-32.9 323.8L-28 323L-23 323.7L-20.2 326.7L-16.9 330L-17 330Q-28 332.2 -39 330Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-36.8 329 L-32.9 325.8 L-28.5 327.6 L-32.4 331 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-25.8 326 L-18.6 329.2 L-18.1 330 L-24.1 331 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-78.4" cy="373.5" rx="13.3" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M-93 372L-92 372L-89.7 368.1L-86.2 364.5L-80 363.1L-73.8 364.6L-70.7 368.3L-67.5 372L-67 372Q-80 374.5 -93 372Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-90.4 370.9 L-86.2 366.5 L-80.6 369.3 L-85.2 373 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-77.4 367.5 L-68.9 371.1 L-68.3 372 L-75.4 373 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-108.6" cy="151.5" rx="12.2" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M-122 150L-120 150L-120 145.7L-115.3 143.1L-110 141.2L-104.8 143.3L-100.6 145.9L-97.8 150L-98 150Q-110 152.5 -122 150Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-119.6 148.9 L-115.3 145.1 L-110.6 147.3 L-114.8 151 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-107.6 145.5 L-99.8 149.1 L-99.2 150 L-105.8 151 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-16.3" cy="71.5" rx="14.3" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M-32 70L-30.9 70L-28.7 65.6L-25.1 61.2L-18 60.1L-12.2 62.9L-5.8 65L-4 70L-4 70Q-18 72.8 -32 70Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-29.2 68.8 L-25.1 63.2 L-18.7 67 L-23.6 71 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-15.2 65 L-6.1 69 L-5.4 70 L-13.1 71 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-67.4" cy="41.5" rx="22.4" ry="3.2" fill="rgba(6,2,6,.46)"/>
<path d="M-92 40L-88.4 40L-88 32.4L-80.6 26.7L-70 24.5L-60.9 28.5L-52.9 32.8L-50.6 40L-48 40Q-70 44.5 -92 40Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-87.6 38.1 L-80.6 28.7 L-71.1 35.2 L-78.8 41 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-65.6 32 L-51.3 38.4 L-50.2 40 L-62.3 41 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-128.1" cy="41.5" rx="16.3" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M-146 40L-143.3 40L-142.2 34.7L-137.7 30.1L-130 28.1L-123 31L-115.8 33.9L-116.7 40L-114 40Q-130 43.4 -146 40Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-142.8 38.6 L-137.7 32.1 L-130.8 36.4 L-136.4 41 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-126.8 34 L-116.4 38.8 L-115.6 40 L-124.4 41 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-22.8" cy="453.5" rx="10.2" ry="1.4" fill="rgba(6,2,6,.46)"/>
<path d="M-34 452L-33.1 452L-31.5 449L-28.6 446.4L-24 446.2L-19.9 447L-15 448.4L-14.1 452L-14 452Q-24 454 -34 452Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-32 451.2 L-28.6 448.4 L-24.5 449.9 L-28 453 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-22 448.5 L-15.5 451.3 L-15 452 L-20.5 453 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-23" cy="481" rx="15" ry="4" fill="rgba(6,2,6,.46)"/>
<path d="M-34 480 L-32 448 L-28 443 L-24 450 L-20 445 L-18 480 Q-26 484 -34 480 Z" fill="#614c48" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-34 480 L-32 448 L-28 443 L-28 482 Z" fill="#7f5c56" opacity="0.8"/>
<path d="M-32 466 H-20" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-13.4" cy="483.5" rx="5.1" ry="0.8" fill="rgba(6,2,6,.46)"/>
<path d="M-19 482L-18.8 482L-18.2 480L-16.5 478.5L-14 478.5L-11.7 478.9L-10 480.1L-9 482L-9 482Q-14 483.1 -19 482Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-18 481.5 L-16.5 480.5 L-14.2 480.8 L-16 483 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M-13 480 L-9.7 481.6 L-9.5 482 L-12.2 483 Z" fill="#453836" opacity="0.55"/>
<ellipse cx="-23" cy="547" rx="15" ry="4" fill="rgba(6,2,6,.46)"/>
<path d="M-34 546 L-32 524 L-28 519 L-24 526 L-20 521 L-18 546 Q-26 550 -34 546 Z" fill="#614c48" stroke="#0f0709" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-34 546 L-32 524 L-28 519 L-28 548 Z" fill="#7f5c56" opacity="0.8"/>
<path d="M-32 532 H-20" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<ellipse cx="-13.4" cy="549.5" rx="5.1" ry="0.8" fill="rgba(6,2,6,.46)"/>
<path d="M-19 548L-18.9 548L-18.4 546L-16.5 544.5L-14 544.6L-11.5 544.5L-10.2 546.3L-8.9 548L-9 548Q-14 549.1 -19 548Z" fill="#614c48" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-18 547.5 L-16.5 546.5 L-14.2 546.8 L-16 549 Z" fill="#7f5c56" opacity="0.9"/>
<path d="M-13 546 L-9.7 547.6 L-9.5 548 L-12.2 549 Z" fill="#453836" opacity="0.55"/>
<ellipse cx="-88" cy="584" rx="30" ry="6" fill="rgba(6,2,6,.46)"/>
<path d="M-110 572 L-70 560 L-62 580 L-102 592 Z" fill="#502e29" stroke="#0f0709" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-106 576 L-72 566 M-102 584 L-68 573" fill="none" stroke="#3a221e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-66" cy="586" r="11" fill="#3a221e" stroke="#0f0709" stroke-width="2.8"/>
<circle cx="-66" cy="586" r="5" fill="#502e29" stroke="#0f0709" stroke-width="1.8"/>
<path d="M-66 575 V597 M-77 586 H-55" fill="none" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-118 570 L-136 556" fill="none" stroke="#0f0709" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-118 570 L-136 556" fill="none" stroke="#623933" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-48" cy="598" rx="3.6" ry="2.4" fill="#1f1716" stroke="#0f0709" stroke-width="1.2"/>
<ellipse cx="-38" cy="604" rx="3.6" ry="2.4" fill="#1f1716" stroke="#0f0709" stroke-width="1.2"/>
<ellipse cx="-56" cy="606" rx="3.6" ry="2.4" fill="#1f1716" stroke="#0f0709" stroke-width="1.2"/>
<ellipse cx="-30" cy="596" rx="3.6" ry="2.4" fill="#1f1716" stroke="#0f0709" stroke-width="1.2"/>
<ellipse cx="-138.7" cy="501.5" rx="11.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-151 500L-149.8 500L-147.9 496.7L-144.8 494L-140 492L-134.3 492.8L-131.5 496.4L-130.3 500L-129 500Q-140 502.2 -151 500Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-148.8 499 L-144.8 496 L-140.5 497.6 L-144.4 501 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-137.8 496 L-130.6 499.2 L-130.1 500 L-136.1 501 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-118.7" cy="471.5" rx="11.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-131 470L-129 470L-129.4 466L-124.9 463.9L-120 463.2L-115 463.7L-110.5 466L-110.7 470L-109 470Q-120 472.2 -131 470Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-128.8 469 L-124.9 465.9 L-120.5 467.6 L-124.4 471 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-117.8 466 L-110.6 469.2 L-110.1 470 L-116.1 471 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-148.7" cy="567.5" rx="11.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-161 566L-160.1 566L-159.8 561.9L-154.7 560.1L-150 558.1L-144.5 559.1L-141.3 562.4L-138.7 566L-139 566Q-150 568.2 -161 566Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-158.8 565 L-154.7 562.1 L-150.5 563.6 L-154.4 567 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-147.8 562 L-140.6 565.2 L-140.1 566 L-146.1 567 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-98.7" cy="621.5" rx="11.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-111 620L-110.3 620L-109.4 616L-104.9 613.9L-100 612.8L-94.3 612.8L-91.6 616.5L-89.1 620L-89 620Q-100 622.2 -111 620Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-108.8 619 L-104.9 615.9 L-100.5 617.6 L-104.4 621 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-97.8 616 L-90.6 619.2 L-90.1 620 L-96.1 621 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-112" cy="520" rx="18.6" ry="3.9" fill="rgba(20,10,10,.4)"/><path d="M-121.3 520L-119 495.2H-112.8L-110.5 520Z" fill="#231917" stroke="#0f0709" stroke-width="2.3" stroke-linejoin="round"/><path d="M-115.9 498.3V470.5M-115.9 489L-127.5 478.2L-132.1 467.4M-127.5 478.2L-136 476.7M-115.9 482.8L-104.3 473.6L-100.4 462.7M-104.3 473.6L-95.7 474.3M-115.9 470.5L-120.5 459.6M-115.9 470.5L-110.5 460.4" stroke="#0f0709" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-115.9 498.3V470.5M-115.9 489L-127.5 478.2L-132.1 467.4M-127.5 478.2L-136 476.7M-115.9 482.8L-104.3 473.6L-100.4 462.7M-104.3 473.6L-95.7 474.3M-115.9 470.5L-120.5 459.6M-115.9 470.5L-110.5 460.4" stroke="#231917" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-117.4 507.6V499.9" stroke="#3a2d2a" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-150" cy="436" rx="18.6" ry="3.9" fill="rgba(20,10,10,.4)"/><path d="M-159.3 436L-157 411.2H-150.8L-148.5 436Z" fill="#231917" stroke="#0f0709" stroke-width="2.3" stroke-linejoin="round"/><path d="M-153.9 414.3V386.5M-153.9 405L-165.5 394.2L-170.1 383.4M-165.5 394.2L-174 392.7M-153.9 398.8L-142.3 389.6L-138.4 378.7M-142.3 389.6L-133.7 390.3M-153.9 386.5L-158.5 375.6M-153.9 386.5L-148.5 376.4" stroke="#0f0709" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-153.9 414.3V386.5M-153.9 405L-165.5 394.2L-170.1 383.4M-165.5 394.2L-174 392.7M-153.9 398.8L-142.3 389.6L-138.4 378.7M-142.3 389.6L-133.7 390.3M-153.9 386.5L-158.5 375.6M-153.9 386.5L-148.5 376.4" stroke="#231917" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-155.4 423.6V415.9" stroke="#3a2d2a" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-150" cy="610" rx="17.5" ry="3.7" fill="rgba(20,10,10,.4)"/><path d="M-158.8 610L-156.6 586.6H-150.7L-148.5 610Z" fill="#231917" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/><path d="M-153.7 589.5V563.2M-153.7 580.8L-164.6 570.5L-169 560.3M-164.6 570.5L-172.7 569.1M-153.7 574.9L-142.7 566.1L-139 555.9M-142.7 566.1L-134.6 566.9M-153.7 563.2L-158 553M-153.7 563.2L-148.5 553.7" stroke="#0f0709" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-153.7 589.5V563.2M-153.7 580.8L-164.6 570.5L-169 560.3M-164.6 570.5L-172.7 569.1M-153.7 574.9L-142.7 566.1L-139 555.9M-142.7 566.1L-134.6 566.9M-153.7 563.2L-158 553M-153.7 563.2L-148.5 553.7" stroke="#231917" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-155.1 598.3V591" stroke="#3a2d2a" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-330" cy="654.2" rx="11.5" ry="2.4" fill="rgba(20,10,10,.4)"/><path d="M-335.8 654.2L-334.3 638.8H-330.5L-329 654.2Z" fill="#231917" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M-332.4 640.7V623.5M-332.4 635L-339.6 628.3L-342.5 621.6M-339.6 628.3L-344.9 627.3M-332.4 631.2L-325.2 625.4L-322.8 618.7M-325.2 625.4L-319.9 625.9M-332.4 623.5L-335.3 616.8M-332.4 623.5L-329 617.3" stroke="#0f0709" stroke-width="4.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-332.4 640.7V623.5M-332.4 635L-339.6 628.3L-342.5 621.6M-339.6 628.3L-344.9 627.3M-332.4 631.2L-325.2 625.4L-322.8 618.7M-325.2 625.4L-319.9 625.9M-332.4 623.5L-335.3 616.8M-332.4 623.5L-329 617.3" stroke="#231917" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-333.4 646.5V641.7" stroke="#3a2d2a" stroke-width="1" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-260.4" cy="643.5" rx="14" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M-275.8 642L-274.5 642L-272.8 638.4L-268.3 635.7L-262.1 633.9L-256.2 636.1L-251.2 638.3L-250 642L-248.4 642Q-262.1 644.3 -275.8 642Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-273 641.1 L-268.3 637.7 L-262.8 639.6 L-267.6 643 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-259.3 638 L-250.4 641.2 L-249.8 642 L-257.3 643 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-194.4" cy="647.4" rx="11.4" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M-206.9 645.9L-206.9 645.9L-204.7 641.3L-201.5 637L-195.7 636.8L-190.5 637.9L-186.3 641.1L-185.2 645.9L-184.6 645.9Q-195.7 648.7 -206.9 645.9Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-204.7 644.8 L-201.5 639 L-196.3 643 L-200.2 646.9 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-193.5 641 L-186.2 644.9 L-185.7 645.9 L-191.8 646.9 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="-148.1" cy="644.1" rx="9.6" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M-158.7 642.6L-157.8 642.6L-157.2 638.1L-153.3 635.8L-149.3 633.7L-144.7 635L-142.6 638.9L-140 642.6L-139.9 642.6Q-149.3 645.2 -158.7 642.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-156.8 641.5 L-153.3 637.8 L-149.7 639.9 L-153 643.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-147.4 638 L-141.3 641.7 L-140.8 642.6 L-146 643.6 Z" fill="#2f2422" opacity="0.55"/>
<path d="M-55.2 647.5 q1.4 -5 2.4 -6 M-54.2 647.5 q2.6 -3.4 5 -3.8 M-55.8 647.5 q-2 -3 -4.4 -3.4" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-9.8" cy="635.1" rx="14.4" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M-25.6 633.6L-23.9 633.6L-22.6 628.2L-18.5 623.3L-11.5 621.7L-4.7 623.6L1 627.5L0.7 633.6L2.6 633.6Q-11.5 637 -25.6 633.6Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-22.8 632.2 L-18.5 625.3 L-12.2 630 L-17.2 634.6 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M-8.7 627.6 L0.5 632.4 L1.2 633.6 L-6.6 634.6 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="235.1" cy="654.7" rx="10.9" ry="2.3" fill="rgba(20,10,10,.4)"/><path d="M229.6 654.7L231 640.2H234.6L236 654.7Z" fill="#231917" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/><path d="M232.8 642V625.7M232.8 636.6L226 630.3L223.3 623.9M226 630.3L221 629.4M232.8 633L239.6 627.5L241.9 621.2M239.6 627.5L244.6 628M232.8 625.7L230.1 619.4M232.8 625.7L236 619.8" stroke="#0f0709" stroke-width="4.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M232.8 642V625.7M232.8 636.6L226 630.3L223.3 623.9M226 630.3L221 629.4M232.8 633L239.6 627.5L241.9 621.2M239.6 627.5L244.6 628M232.8 625.7L230.1 619.4M232.8 625.7L236 619.8" stroke="#231917" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M231.9 647.5V642.9" stroke="#3a2d2a" stroke-width="0.9" stroke-linecap="round" opacity=".7"/>
<path d="M315.2 652.3 q1.4 -5 2.4 -6 M316.2 652.3 q2.6 -3.4 5 -3.8 M314.6 652.3 q-2 -3 -4.4 -3.4" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="412.4" cy="655.4" rx="10.1" ry="2.1" fill="rgba(20,10,10,.4)"/><path d="M407.4 655.4L408.7 642H412L413.3 655.4Z" fill="#231917" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M410.3 643.6V628.5M410.3 638.6L404 632.7L401.5 626.8M404 632.7L399.4 631.9M410.3 635.2L416.6 630.2L418.7 624.3M416.6 630.2L421.2 630.6M410.3 628.5L407.8 622.7M410.3 628.5L413.3 623.1" stroke="#0f0709" stroke-width="3.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M410.3 643.6V628.5M410.3 638.6L404 632.7L401.5 626.8M404 632.7L399.4 631.9M410.3 635.2L416.6 630.2L418.7 624.3M416.6 630.2L421.2 630.6M410.3 628.5L407.8 622.7M410.3 628.5L413.3 623.1" stroke="#231917" stroke-width="1.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M409.5 648.7V644.5" stroke="#3a2d2a" stroke-width="0.8" stroke-linecap="round" opacity=".7"/>
<path d="M511.4 646.9 q1.4 -5 2.4 -6 M512.4 646.9 q2.6 -3.4 5 -3.8 M510.8 646.9 q-2 -3 -4.4 -3.4" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M639.6 648.1 q1.4 -5 2.4 -6 M640.6 648.1 q2.6 -3.4 5 -3.8 M639 648.1 q-2 -3 -4.4 -3.4" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M700.6 649.6 q1.4 -5 2.4 -6 M701.6 649.6 q2.6 -3.4 5 -3.8 M700 649.6 q-2 -3 -4.4 -3.4" fill="none" stroke="#181214" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="800.2" cy="659" rx="10.6" ry="2.2" fill="rgba(20,10,10,.4)"/><path d="M794.9 659L796.3 644.8H799.8L801.1 659Z" fill="#231917" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M798 646.6V630.7M798 641.3L791.4 635.1L788.8 629M791.4 635.1L786.6 634.3M798 637.8L804.7 632.5L806.9 626.3M804.7 632.5L809.5 632.9M798 630.7L795.4 624.5M798 630.7L801.1 625" stroke="#0f0709" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M798 646.6V630.7M798 641.3L791.4 635.1L788.8 629M791.4 635.1L786.6 634.3M798 637.8L804.7 632.5L806.9 626.3M804.7 632.5L809.5 632.9M798 630.7L795.4 624.5M798 630.7L801.1 625" stroke="#231917" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M797.2 651.9V647.5" stroke="#3a2d2a" stroke-width="0.9" stroke-linecap="round" opacity=".7"/>
<ellipse cx="-330" cy="650" rx="8.5" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M-338.5 649L-339 639L-336 634L-333 639L-333 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M-327 649L-327 641L-323.5 636L-320.5 641L-321 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M-334 649L-335 633L-330 624L-325 633L-326 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M-330 624L-325 633L-326 649L-330 649Z" fill="#ff7a86" opacity=".7"/><path d="M-332.5 634L-330 627.5M-337 638L-336 636M-325 642L-323.5 639" stroke="#ffd0d0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="54.8" cy="650" rx="8.5" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M46.3 649L45.8 639L48.8 634L51.8 639L51.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M57.8 649L57.8 641L61.3 636L64.3 641L63.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M50.8 649L49.8 633L54.8 624L59.8 633L58.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M54.8 624L59.8 633L58.8 649L54.8 649Z" fill="#ff7a86" opacity=".7"/><path d="M52.3 634L54.8 627.5M47.8 638L48.8 636M59.8 642L61.3 639" stroke="#ffd0d0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="382.6" cy="650" rx="8.5" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M374.1 649L373.6 639L376.6 634L379.6 639L379.6 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M385.6 649L385.6 641L389.1 636L392.1 641L391.6 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M378.6 649L377.6 633L382.6 624L387.6 633L386.6 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M382.6 624L387.6 633L386.6 649L382.6 649Z" fill="#ff7a86" opacity=".7"/><path d="M380.1 634L382.6 627.5M375.6 638L376.6 636M387.6 642L389.1 639" stroke="#ffd0d0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="681.8" cy="650" rx="8.5" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M673.3 649L672.8 639L675.8 634L678.8 639L678.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M684.8 649L684.8 641L688.3 636L691.3 641L690.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.3" stroke-linejoin="round"/><path d="M677.8 649L676.8 633L681.8 624L686.8 633L685.8 649Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.5" stroke-linejoin="round"/><path d="M681.8 624L686.8 633L685.8 649L681.8 649Z" fill="#ff7a86" opacity=".7"/><path d="M679.3 634L681.8 627.5M674.8 638L675.8 636M686.8 642L688.3 639" stroke="#ffd0d0" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="885.9" cy="411.5" rx="16.3" ry="2.4" fill="rgba(6,2,6,.46)"/>
<path d="M868 410L867.7 410L871.5 404.6L877.3 401.3L884 400L890.7 401.3L897.4 404.2L899.9 410L900 410Q884 413.4 868 410Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M871.2 408.6 L877.3 403.3 L883.2 406.4 L877.6 411 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M887.2 404 L897.6 408.8 L898.4 410 L889.6 411 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="921.4" cy="471.5" rx="12.2" ry="1.8" fill="rgba(6,2,6,.46)"/>
<path d="M908 470L908.3 470L910.4 465.8L914.9 463.4L920 461.4L925 463.5L928.5 466.3L932.1 470L932 470Q920 472.5 908 470Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M910.4 468.9 L914.9 465.4 L919.4 467.3 L915.2 471 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M922.4 465.5 L930.2 469.1 L930.8 470 L924.2 471 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1002.2" cy="561.5" rx="18.4" ry="2.6" fill="rgba(6,2,6,.46)"/>
<path d="M982 560L983.1 560L986.7 554.5L991.3 549.1L1000 549L1007.9 550.1L1014.7 553.9L1014.8 560L1018 560Q1000 563.6 982 560Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M985.6 558.4 L991.3 551.1 L999.1 556.1 L992.8 561 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M1003.6 553.5 L1015.3 558.7 L1016.2 560 L1006.3 561 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1001.7" cy="641.5" rx="14.3" ry="2" fill="rgba(6,2,6,.46)"/>
<path d="M986 640L985.6 640L988.4 635.2L994 632.6L1000 630.9L1006.8 631.6L1010.6 635.6L1014.1 640L1014 640Q1000 642.8 986 640Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M988.8 638.8 L994 634.6 L999.3 637 L994.4 641 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M1002.8 635 L1011.9 639 L1012.6 640 L1004.9 641 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1081.2" cy="601.5" rx="10.2" ry="1.6" fill="rgba(6,2,6,.46)"/>
<path d="M1070 600L1071 600L1071.6 596.1L1075.5 593.8L1080 593.3L1084.8 593.4L1087.8 596.4L1089.6 600L1090 600Q1080 602.2 1070 600Z" fill="#443735" stroke="#0f0709" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1072 599 L1075.5 595.8 L1079.5 597.6 L1076 601 Z" fill="#5f4b48" opacity="0.9"/>
<path d="M1082 596 L1088.5 599.2 L1089 600 L1083.5 601 Z" fill="#2f2422" opacity="0.55"/>
<ellipse cx="1030" cy="600" rx="17.5" ry="3.7" fill="rgba(20,10,10,.4)"/><path d="M1021.2 600L1023.4 576.6H1029.3L1031.5 600Z" fill="#231917" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/><path d="M1026.3 579.5V553.2M1026.3 570.8L1015.4 560.5L1011 550.3M1015.4 560.5L1007.3 559.1M1026.3 564.9L1037.3 556.1L1041 545.9M1037.3 556.1L1045.4 556.9M1026.3 553.2L1022 543M1026.3 553.2L1031.5 543.7" stroke="#0f0709" stroke-width="6.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1026.3 579.5V553.2M1026.3 570.8L1015.4 560.5L1011 550.3M1015.4 560.5L1007.3 559.1M1026.3 564.9L1037.3 556.1L1041 545.9M1037.3 556.1L1045.4 556.9M1026.3 553.2L1022 543M1026.3 553.2L1031.5 543.7" stroke="#231917" stroke-width="3.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1024.9 588.3V581" stroke="#3a2d2a" stroke-width="1.5" stroke-linecap="round" opacity=".7"/>
<ellipse cx="1070" cy="520" rx="16.5" ry="3.4" fill="rgba(20,10,10,.4)"/><path d="M1061.7 520L1063.8 498H1069.3L1071.4 520Z" fill="#231917" stroke="#0f0709" stroke-width="2.1" stroke-linejoin="round"/><path d="M1066.6 500.7V476M1066.6 492.5L1056.2 482.8L1052.1 473.2M1056.2 482.8L1048.7 481.5M1066.6 487L1076.9 478.7L1080.3 469.1M1076.9 478.7L1084.4 479.4M1066.6 476L1062.4 466.3M1066.6 476L1071.4 467" stroke="#0f0709" stroke-width="6.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1066.6 500.7V476M1066.6 492.5L1056.2 482.8L1052.1 473.2M1056.2 482.8L1048.7 481.5M1066.6 487L1076.9 478.7L1080.3 469.1M1076.9 478.7L1084.4 479.4M1066.6 476L1062.4 466.3M1066.6 476L1071.4 467" stroke="#231917" stroke-width="3.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M1065.2 509V502.1" stroke="#3a2d2a" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
<ellipse cx="880" cy="456" rx="15.3" ry="3.2" fill="rgba(20,10,10,.4)"/><path d="M872.4 456L874.3 435.6H879.4L881.3 456Z" fill="#231917" stroke="#0f0709" stroke-width="1.9" stroke-linejoin="round"/><path d="M876.8 438.2V415.3M876.8 430.5L867.3 421.6L863.5 412.7M867.3 421.6L860.3 420.4M876.8 425.5L886.4 417.8L889.5 408.9M886.4 417.8L893.4 418.5M876.8 415.3L873 406.4M876.8 415.3L881.3 407" stroke="#0f0709" stroke-width="5.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M876.8 438.2V415.3M876.8 430.5L867.3 421.6L863.5 412.7M867.3 421.6L860.3 420.4M876.8 425.5L886.4 417.8L889.5 408.9M886.4 417.8L893.4 418.5M876.8 415.3L873 406.4M876.8 415.3L881.3 407" stroke="#231917" stroke-width="2.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M875.5 445.8V439.5" stroke="#3a2d2a" stroke-width="1.3" stroke-linecap="round" opacity=".7"/>
<ellipse cx="870" cy="330.4" rx="60.9" ry="7.2" fill="rgba(6,2,6,.46)"/>
<path d="M810 328 Q821.6 311.2 850.6 305.2 Q868 300.4 888.3 306.4 Q920.2 313.6 926 328 Q868 333.3 810 328 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M827.4 319.6 Q844.8 307.6 865.1 305.2 Q844.8 316 836.1 323.2 Z" fill="#e4f58a" opacity="0.9"/>
<path d="M879.6 318.4 Q908.6 316 920.2 326.8 Q897 329 879.6 318.4 Z" fill="#6f8f1f" opacity="0.7"/>
<ellipse cx="867.4" cy="316.9" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="899.5" cy="311.6" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="875.1" cy="327.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="831.6" cy="327.1" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="870" cy="308.8" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="833.1" cy="310.5" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="907.9" cy="315.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="870" cy="324" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="844.5" cy="314.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="836.1" cy="321.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="836.4" cy="316.6" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="824.5" cy="318.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="845.4" cy="310.9" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="902.9" cy="325.9" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="900.1" cy="323.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="870" cy="326" rx="46" ry="6" fill="rgba(6,2,6,.46)"/>
<ellipse cx="1132" cy="301.8" rx="23.1" ry="5.4" fill="rgba(6,2,6,.46)"/>
<path d="M1108 300 Q1112.4 287.4 1123.4 282.9 Q1130 279.3 1137.7 283.8 Q1149.8 289.2 1152 300 Q1130 304 1108 300 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1114.6 293.7 Q1121.2 284.7 1128.9 282.9 Q1121.2 291 1117.9 296.4 Z" fill="#e4f58a" opacity="0.9"/>
<path d="M1134.4 292.8 Q1145.4 291 1149.8 299.1 Q1141 301 1134.4 292.8 Z" fill="#6f8f1f" opacity="0.7"/>
<ellipse cx="1138.7" cy="289.6" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1145.4" cy="299.3" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1126.3" cy="295.6" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1114.7" cy="288.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1141.8" cy="296.1" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1132.6" cy="296.7" rx="2.6" ry="1.6" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="953.6" cy="331" rx="12" ry="2.7" fill="rgba(6,2,6,.46)"/>
<path d="M942.4 330 L942.4 321.2 L961.6 321.2 L961.6 330 Z" fill="#502e29" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M942.4 325.2 H961.6" fill="none" stroke="#3a221e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M946.4 330 V321.2 M957.6 330 V321.2" fill="none" stroke="#3b3744" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M942.4 321.2 Q952 309.2 961.6 321.2 Z" fill="#b5d24a" stroke="#0f0709" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="952" cy="319.6" rx="8" ry="2.7" fill="#e4f58a" stroke="#44600f" stroke-width="1.2"/>
<path d="M948.8 315.9 L950.9 318 L948.8 319.9 L946.7 318 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M947.8 317.8 L948.8 316.5 L949.2 317.8 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M955.2 317 L957 318.8 L955.2 320.4 L953.4 318.8 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M954.3 318.6 L955.2 317.6 L955.6 318.6 Z" fill="#604e97" opacity="0.9"/>
<rect x="950.2" y="322.8" width="3.5" height="4.2" rx="1" fill="#b5d24a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1119.6" cy="263" rx="12" ry="2.7" fill="rgba(6,2,6,.46)"/>
<path d="M1108.4 262 L1108.4 253.2 L1127.6 253.2 L1127.6 262 Z" fill="#502e29" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1108.4 257.2 H1127.6" fill="none" stroke="#3a221e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1112.4 262 V253.2 M1123.6 262 V253.2" fill="none" stroke="#3b3744" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1108.4 253.2 Q1108.4 246 1118 246 Q1127.6 246 1127.6 253.2 Z" fill="#623933" stroke="#0f0709" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1112.4 253.2 V246.8 M1123.6 253.2 V246.8" fill="none" stroke="#3b3744" stroke-width="1.92" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="1116.2" y="254.8" width="3.5" height="4.2" rx="1" fill="#b5d24a" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="858" cy="196" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="842" cy="190" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="826" cy="186" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="868" cy="188" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="880" cy="232" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="966" cy="230" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="940" cy="250" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="1100" cy="300" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="930" cy="312" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<ellipse cx="850" cy="330" rx="2.8" ry="1.7" fill="#e4f58a" stroke="#44600f" stroke-width="0.9"/>
<path d="M1116 293.4 L1118.6 296 L1116 298.3 L1113.4 296 Z" fill="#d83a4a" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1114.7 295.7 L1116 294.2 L1116.5 295.7 Z" fill="#ff7a86" opacity="0.9"/>
<path d="M1102 305.8 L1104.2 308 L1102 310 L1099.8 308 Z" fill="#3f3363" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1100.9 307.8 L1102 306.5 L1102.4 307.8 Z" fill="#604e97" opacity="0.9"/>
<path d="M876 256 L878 258 L876 259.8 L874 258 Z" fill="#3e3261" stroke="#0f0709" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M875 257.8 L876 256.6 L876.4 257.8 Z" fill="#6753a2" opacity="0.9"/>
<ellipse cx="-165.2" cy="279.6" rx="31.2" ry="7.2" fill="rgba(6,2,6,.4)"/>
<path d="M-174.8 270Q-153.2 274.8 -129.2 268.8" fill="none" stroke="#0f0709" stroke-width="5.28" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-174.8 270Q-153.2 274.8 -129.2 268.8" fill="none" stroke="#d9ccb0" stroke-width="3.12" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-162.8 271.8q2.4 -14.4 9.6 -7.2" fill="none" stroke="#0f0709" stroke-width="4.08" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-162.8 271.8q2.4 -14.4 9.6 -7.2" fill="none" stroke="#d9ccb0" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-155.1 271.8q2.4 14.4 9.6 7.2" fill="none" stroke="#0f0709" stroke-width="4.08" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-155.1 271.8q2.4 14.4 9.6 7.2" fill="none" stroke="#d9ccb0" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-147.4 271.8q2.4 -14.4 9.6 -7.2" fill="none" stroke="#0f0709" stroke-width="4.08" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-147.4 271.8q2.4 -14.4 9.6 -7.2" fill="none" stroke="#d9ccb0" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-139.8 271.8q2.4 14.4 9.6 7.2" fill="none" stroke="#0f0709" stroke-width="4.08" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-139.8 271.8q2.4 14.4 9.6 7.2" fill="none" stroke="#d9ccb0" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-182.1" cy="274.2" rx="8.6" ry="2.4" fill="rgba(6,2,6,.4)"/>
<ellipse cx="-183.2" cy="268.8" rx="7.1" ry="6.3" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="-187.1" y="272" width="7.8" height="4.3" rx="1.7" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-186" cy="268.4" rx="2.1" ry="2.3" fill="#0f0709"/>
<ellipse cx="-180.4" cy="268.4" rx="2.1" ry="2.3" fill="#0f0709"/>
<circle cx="-186" cy="268.6" r="1" fill="#ffb02a"/>
<circle cx="-180.4" cy="268.6" r="1" fill="#ffb02a"/>
<path d="M-184.9 273.6v2.8" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-183.2 273.6v2.8" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-181.5 273.6v2.8" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-124.4 262.8l21.6 12" fill="none" stroke="#0f0709" stroke-width="4.32" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-124.4 262.8l21.6 12" fill="none" stroke="#7c6e78" stroke-width="2.16" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1003.4" cy="634.8" rx="22.1" ry="5.1" fill="rgba(6,2,6,.4)"/>
<path d="M996.6 628Q1011.9 631.4 1028.9 627.2" fill="none" stroke="#0f0709" stroke-width="3.74" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M996.6 628Q1011.9 631.4 1028.9 627.2" fill="none" stroke="#d9ccb0" stroke-width="2.21" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.1 629.3q1.7 -10.2 6.8 -5.1" fill="none" stroke="#0f0709" stroke-width="2.8899999999999997" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.1 629.3q1.7 -10.2 6.8 -5.1" fill="none" stroke="#d9ccb0" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010.5 629.3q1.7 10.2 6.8 5.1" fill="none" stroke="#0f0709" stroke-width="2.8899999999999997" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010.5 629.3q1.7 10.2 6.8 5.1" fill="none" stroke="#d9ccb0" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1016 629.3q1.7 -10.2 6.8 -5.1" fill="none" stroke="#0f0709" stroke-width="2.8899999999999997" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1016 629.3q1.7 -10.2 6.8 -5.1" fill="none" stroke="#d9ccb0" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1021.4 629.3q1.7 10.2 6.8 5.1" fill="none" stroke="#0f0709" stroke-width="2.8899999999999997" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1021.4 629.3q1.7 10.2 6.8 5.1" fill="none" stroke="#d9ccb0" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="991.4" cy="631" rx="6.1" ry="1.7" fill="rgba(6,2,6,.4)"/>
<ellipse cx="990.7" cy="627.2" rx="5" ry="4.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="987.9" y="629.4" width="5.5" height="3.1" rx="1.2" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="988.7" cy="626.8" rx="1.5" ry="1.6" fill="#0f0709"/>
<ellipse cx="992.6" cy="626.8" rx="1.5" ry="1.6" fill="#0f0709"/>
<circle cx="988.7" cy="627" r="0.7" fill="#ffb02a"/>
<circle cx="992.6" cy="627" r="0.7" fill="#ffb02a"/>
<path d="M989.4 630.5v2" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990.7 630.5v2" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M991.9 630.5v2" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1032.3 622.9l15.3 8.5" fill="none" stroke="#0f0709" stroke-width="3.06" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1032.3 622.9l15.3 8.5" fill="none" stroke="#7c6e78" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="43.6" cy="657.2" rx="23.4" ry="5.4" fill="rgba(6,2,6,.4)"/>
<path d="M36.4 650Q52.6 653.6 70.6 649.1" fill="none" stroke="#0f0709" stroke-width="3.9600000000000004" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M36.4 650Q52.6 653.6 70.6 649.1" fill="none" stroke="#d9ccb0" stroke-width="2.3400000000000003" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M45.4 651.4q1.8 -10.8 7.2 -5.4" fill="none" stroke="#0f0709" stroke-width="3.06" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M45.4 651.4q1.8 -10.8 7.2 -5.4" fill="none" stroke="#d9ccb0" stroke-width="1.62" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M51.2 651.4q1.8 10.8 7.2 5.4" fill="none" stroke="#0f0709" stroke-width="3.06" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M51.2 651.4q1.8 10.8 7.2 5.4" fill="none" stroke="#d9ccb0" stroke-width="1.62" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56.9 651.4q1.8 -10.8 7.2 -5.4" fill="none" stroke="#0f0709" stroke-width="3.06" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56.9 651.4q1.8 -10.8 7.2 -5.4" fill="none" stroke="#d9ccb0" stroke-width="1.62" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M62.7 651.4q1.8 10.8 7.2 5.4" fill="none" stroke="#0f0709" stroke-width="3.06" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M62.7 651.4q1.8 10.8 7.2 5.4" fill="none" stroke="#d9ccb0" stroke-width="1.62" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="30.9" cy="653.2" rx="6.5" ry="1.8" fill="rgba(6,2,6,.4)"/>
<ellipse cx="30.1" cy="649.1" rx="5.3" ry="4.7" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="27.2" y="651.5" width="5.8" height="3.2" rx="1.3" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="28" cy="648.8" rx="1.5" ry="1.7" fill="#0f0709"/>
<ellipse cx="32.2" cy="648.8" rx="1.5" ry="1.7" fill="#0f0709"/>
<circle cx="28" cy="648.9" r="0.7" fill="#ffb02a"/>
<circle cx="32.2" cy="648.9" r="0.7" fill="#ffb02a"/>
<path d="M28.8 652.7v2.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.1 652.7v2.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31.4 652.7v2.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M74.2 644.6l16.2 9" fill="none" stroke="#0f0709" stroke-width="3.24" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M74.2 644.6l16.2 9" fill="none" stroke="#7c6e78" stroke-width="1.62" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-88.8" cy="96" rx="9.6" ry="2.6" fill="rgba(6,2,6,.4)"/>
<ellipse cx="-90" cy="90" rx="7.9" ry="7" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="-94.3" y="93.6" width="8.6" height="4.8" rx="1.9" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-93.1" cy="89.5" rx="2.3" ry="2.5" fill="#0f0709"/>
<ellipse cx="-86.9" cy="89.5" rx="2.3" ry="2.5" fill="#0f0709"/>
<circle cx="-93.1" cy="89.8" r="1.1" fill="#ffb02a"/>
<circle cx="-86.9" cy="89.8" r="1.1" fill="#ffb02a"/>
<path d="M-91.9 95.3v3.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-90 95.3v3.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-88.1 95.3v3.1" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-86.2 96.1L-79.7 101.2" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-86.2 96.1L-79.7 101.2" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-86.2" cy="96.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="-79.7" cy="101.2" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M-82.6 92.4L-83.6 101.3" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-82.6 92.4L-83.6 101.3" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-82.6" cy="92.4" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="-83.6" cy="101.3" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="-249" cy="475" rx="8" ry="2.2" fill="rgba(6,2,6,.4)"/>
<ellipse cx="-250" cy="470" rx="6.6" ry="5.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="-253.6" y="473" width="7.2" height="4" rx="1.6" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="-252.6" cy="469.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<ellipse cx="-247.4" cy="469.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<circle cx="-252.6" cy="469.8" r="0.9" fill="#ffb02a"/>
<circle cx="-247.4" cy="469.8" r="0.9" fill="#ffb02a"/>
<path d="M-251.6 474.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-250 474.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-248.4 474.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-235.7 474.4L-245.1 474.5" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-235.7 474.4L-245.1 474.5" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-235.7" cy="474.4" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="-245.1" cy="474.5" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M-225.6 474.8L-233.2 476.7" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-225.6 474.8L-233.2 476.7" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-225.6" cy="474.8" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="-233.2" cy="476.7" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="906" cy="415" rx="8" ry="2.2" fill="rgba(6,2,6,.4)"/>
<ellipse cx="905" cy="410" rx="6.6" ry="5.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="901.4" y="413" width="7.2" height="4" rx="1.6" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="902.4" cy="409.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<ellipse cx="907.6" cy="409.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<circle cx="902.4" cy="409.8" r="0.9" fill="#ffb02a"/>
<circle cx="907.6" cy="409.8" r="0.9" fill="#ffb02a"/>
<path d="M903.4 414.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M905 414.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M906.6 414.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M923.9 413.1L916.2 416.7" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M923.9 413.1L916.2 416.7" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="923.9" cy="413.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="916.2" cy="416.7" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M915.4 411.7L915.6 421.1" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M915.4 411.7L915.6 421.1" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="915.4" cy="411.7" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="915.6" cy="421.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="1121.1" cy="240.5" rx="8.8" ry="2.4" fill="rgba(6,2,6,.4)"/>
<ellipse cx="1120" cy="235" rx="7.3" ry="6.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="1116" y="238.3" width="7.9" height="4.4" rx="1.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1117.1" cy="234.6" rx="2.1" ry="2.3" fill="#0f0709"/>
<ellipse cx="1122.9" cy="234.6" rx="2.1" ry="2.3" fill="#0f0709"/>
<circle cx="1117.1" cy="234.8" r="1" fill="#ffb02a"/>
<circle cx="1122.9" cy="234.8" r="1" fill="#ffb02a"/>
<path d="M1118.2 239.8v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1120 239.8v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1121.8 239.8v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1127.6 237.1L1129.1 244.5" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1127.6 237.1L1129.1 244.5" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1127.6" cy="237.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="1129.1" cy="244.5" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M1136 240.7L1132.3 248.3" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1136 240.7L1132.3 248.3" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1136" cy="240.7" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="1132.3" cy="248.3" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="216" cy="655" rx="8" ry="2.2" fill="rgba(6,2,6,.4)"/>
<ellipse cx="215" cy="650" rx="6.6" ry="5.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="211.4" y="653" width="7.2" height="4" rx="1.6" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="212.4" cy="649.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<ellipse cx="217.6" cy="649.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<circle cx="212.4" cy="649.8" r="0.9" fill="#ffb02a"/>
<circle cx="217.6" cy="649.8" r="0.9" fill="#ffb02a"/>
<path d="M213.4 654.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M215 654.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M216.6 654.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M227.2 656.9L221 659.2" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M227.2 656.9L221 659.2" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="227.2" cy="656.9" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="221" cy="659.2" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M229.2 654.3L234.7 661.9" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M229.2 654.3L234.7 661.9" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="229.2" cy="654.3" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="234.7" cy="661.9" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="471.1" cy="-34.5" rx="8.8" ry="2.4" fill="rgba(6,2,6,.4)"/>
<ellipse cx="470" cy="-40" rx="7.3" ry="6.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="466" y="-36.7" width="7.9" height="4.4" rx="1.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="467.1" cy="-40.4" rx="2.1" ry="2.3" fill="#0f0709"/>
<ellipse cx="472.9" cy="-40.4" rx="2.1" ry="2.3" fill="#0f0709"/>
<circle cx="467.1" cy="-40.2" r="1" fill="#ffb02a"/>
<circle cx="472.9" cy="-40.2" r="1" fill="#ffb02a"/>
<path d="M468.2 -35.2v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M470 -35.2v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M471.8 -35.2v2.9" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M481.1 -39.1L475.3 -30.9" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M481.1 -39.1L475.3 -30.9" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="481.1" cy="-39.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="475.3" cy="-30.9" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M477.7 -37.9L478.8 -27.4" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M477.7 -37.9L478.8 -27.4" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="477.7" cy="-37.9" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="478.8" cy="-27.4" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="1011" cy="645" rx="8" ry="2.2" fill="rgba(6,2,6,.4)"/>
<ellipse cx="1010" cy="640" rx="6.6" ry="5.8" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.4"/>
<rect x="1006.4" y="643" width="7.2" height="4" rx="1.6" fill="#d9ccb0" stroke="#0f0709" stroke-width="1.2" stroke-linejoin="round"/>
<ellipse cx="1007.4" cy="639.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<ellipse cx="1012.6" cy="639.6" rx="1.9" ry="2.1" fill="#0f0709"/>
<circle cx="1007.4" cy="639.8" r="0.9" fill="#ffb02a"/>
<circle cx="1012.6" cy="639.8" r="0.9" fill="#ffb02a"/>
<path d="M1008.4 644.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 644.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1011.6 644.4v2.6" fill="none" stroke="#0f0709" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1025.6 649.5L1032.5 651.1" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1025.6 649.5L1032.5 651.1" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1025.6" cy="649.5" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="1032.5" cy="651.1" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M1024.8 646.2L1029 656.2" fill="none" stroke="#0f0709" stroke-width="3.42" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1024.8 646.2L1029 656.2" fill="none" stroke="#d9ccb0" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1024.8" cy="646.2" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="1029" cy="656.2" r="1.5" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M92.9 388.2L91.7 394.9" fill="none" stroke="#0f0709" stroke-width="3.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M92.9 388.2L91.7 394.9" fill="none" stroke="#d9ccb0" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="92.9" cy="388.2" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="91.7" cy="394.9" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M90.8 385.6L91.7 394.1" fill="none" stroke="#0f0709" stroke-width="3.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90.8 385.6L91.7 394.1" fill="none" stroke="#d9ccb0" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="90.8" cy="385.6" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="91.7" cy="394.1" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M531.2 10.8L521.5 13.5" fill="none" stroke="#0f0709" stroke-width="3.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M531.2 10.8L521.5 13.5" fill="none" stroke="#d9ccb0" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="531.2" cy="10.8" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="521.5" cy="13.5" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<path d="M522.5 7.5L523.6 15.5" fill="none" stroke="#0f0709" stroke-width="3.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M522.5 7.5L523.6 15.5" fill="none" stroke="#d9ccb0" stroke-width="1.7600000000000002" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="522.5" cy="7.5" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<circle cx="523.6" cy="15.5" r="1.4" fill="#d9ccb0" stroke="#0f0709" stroke-width="0.9"/>
<ellipse cx="90" cy="175" rx="48" ry="34" fill="#0a0508" opacity="0.42"/>
<circle cx="117.8" cy="196.6" r="1.6" fill="#ffc23a" opacity="0.9"/>
<circle cx="74" cy="181.9" r="1.9" fill="#ff7a1f" opacity="0.9"/>
<circle cx="107.4" cy="185.5" r="1.5" fill="#ff7a1f" opacity="0.9"/>
<circle cx="59" cy="199.7" r="2.1" fill="#ffc23a" opacity="0.9"/>
<circle cx="105.7" cy="176" r="1.9" fill="#ff7a1f" opacity="0.9"/>
<circle cx="58.5" cy="144.8" r="1.9" fill="#ff7a1f" opacity="0.9"/>
<circle cx="105.6" cy="176.5" r="1.3" fill="#ffc23a" opacity="0.9"/>
<circle cx="83.1" cy="168.3" r="2" fill="#ff7a1f" opacity="0.9"/>
<circle cx="120" cy="160" r="1.7" fill="#ff7a1f" opacity="0.9"/>
<ellipse cx="310" cy="575" rx="62" ry="36" fill="#0a0508" opacity="0.38"/>
<circle cx="347.9" cy="581.6" r="2" fill="#ffc23a" opacity="0.9"/>
<circle cx="331.6" cy="556.8" r="1.6" fill="#ff7a1f" opacity="0.9"/>
<circle cx="315.1" cy="583.6" r="1.7" fill="#ff7a1f" opacity="0.9"/>
<circle cx="265.1" cy="576.5" r="1.6" fill="#ffc23a" opacity="0.9"/>
<circle cx="349.6" cy="583.5" r="1.1" fill="#ff7a1f" opacity="0.9"/>
<circle cx="275.1" cy="540" r="1.8" fill="#ff7a1f" opacity="0.9"/>
<circle cx="272.3" cy="563.5" r="1.2" fill="#ffc23a" opacity="0.9"/>
<circle cx="285.8" cy="593.3" r="2.2" fill="#ff7a1f" opacity="0.9"/>
<ellipse cx="-198" cy="48" rx="34" ry="8" fill="rgba(6,2,6,.35)"/>
<path d="M-230 48 C-218 28 -190 24 -168 48 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-218 40 C-208 29 -194 28 -184 38" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-190.2" cy="38.6" r="1.2" fill="#ffc23a" opacity="0.95"/>
<circle cx="-208.9" cy="39.2" r="1.9" fill="#ff7a1f" opacity="0.95"/>
<circle cx="-188.9" cy="42.6" r="1.4" fill="#ffc23a" opacity="0.95"/>
<circle cx="-197.1" cy="39.5" r="2.1" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="-108" cy="449.6" rx="40.8" ry="9.6" fill="rgba(6,2,6,.35)"/>
<path d="M-146 449.6 C-131.6 425.6 -98 420.8 -71.6 449.6 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-131.6 440 C-119.6 426.8 -102.8 425.6 -90.8 437.6" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-118.7" cy="435.9" r="1.9" fill="#ffc23a" opacity="0.95"/>
<circle cx="-103.7" cy="444.5" r="1.3" fill="#ff7a1f" opacity="0.95"/>
<circle cx="-120.6" cy="437.2" r="1.4" fill="#ffc23a" opacity="0.95"/>
<circle cx="-108.3" cy="437.7" r="1.7" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="-248" cy="608" rx="34" ry="8" fill="rgba(6,2,6,.35)"/>
<path d="M-280 608 C-268 588 -240 584 -218 608 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-268 600 C-258 589 -244 588 -234 598" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-246.2" cy="600.7" r="1.7" fill="#ffc23a" opacity="0.95"/>
<circle cx="-242.9" cy="603.3" r="1.8" fill="#ff7a1f" opacity="0.95"/>
<circle cx="-251.8" cy="600.1" r="2.2" fill="#ffc23a" opacity="0.95"/>
<circle cx="-239.2" cy="597.7" r="1.6" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="932" cy="468.8" rx="37.4" ry="8.8" fill="rgba(6,2,6,.35)"/>
<path d="M897 468.8 C910.2 446.8 941 442.4 965.2 468.8 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M910.2 460 C921.2 447.9 936.6 446.8 947.6 457.8" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="931.5" cy="464.4" r="1.4" fill="#ffc23a" opacity="0.95"/>
<circle cx="934.6" cy="461.8" r="1.5" fill="#ff7a1f" opacity="0.95"/>
<circle cx="928.7" cy="464.2" r="1.9" fill="#ffc23a" opacity="0.95"/>
<circle cx="934.8" cy="458.7" r="1.5" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="1092" cy="409.6" rx="40.8" ry="9.6" fill="rgba(6,2,6,.35)"/>
<path d="M1054 409.6 C1068.4 385.6 1102 380.8 1128.4 409.6 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1068.4 400 C1080.4 386.8 1097.2 385.6 1109.2 397.6" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1083.4" cy="402.6" r="1.4" fill="#ffc23a" opacity="0.95"/>
<circle cx="1090.1" cy="404.6" r="1.9" fill="#ff7a1f" opacity="0.95"/>
<circle cx="1103.3" cy="403.9" r="1.6" fill="#ffc23a" opacity="0.95"/>
<circle cx="1102.9" cy="396.7" r="2.4" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="152" cy="663" rx="34" ry="8" fill="rgba(6,2,6,.35)"/>
<path d="M120 663 C132 643 160 639 182 663 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M132 655 C142 644 156 643 166 653" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="142.1" cy="653.3" r="2" fill="#ffc23a" opacity="0.95"/>
<circle cx="146.3" cy="652.2" r="2.1" fill="#ff7a1f" opacity="0.95"/>
<circle cx="152.6" cy="655.1" r="1.8" fill="#ffc23a" opacity="0.95"/>
<circle cx="154" cy="658.4" r="2.4" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="1132" cy="128" rx="34" ry="8" fill="rgba(6,2,6,.35)"/>
<path d="M1100 128 C1112 108 1140 104 1162 128 Z" fill="#6a6264" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1112 120 C1122 109 1136 108 1146 118" fill="none" stroke="#9c9293" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1117.4" cy="123.7" r="2.2" fill="#ffc23a" opacity="0.95"/>
<circle cx="1136.1" cy="116.3" r="1.5" fill="#ff7a1f" opacity="0.95"/>
<circle cx="1122.7" cy="123.6" r="2.4" fill="#ffc23a" opacity="0.95"/>
<circle cx="1140" cy="119.3" r="2" fill="#ff7a1f" opacity="0.95"/>
<ellipse cx="-149" cy="216" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M-157 215 L-156 198 L-152 194 L-148 199 L-143 196 L-143 215 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-153 214 L-152 202" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-150" cy="198" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="-59" cy="336" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M-67 335 L-66 318 L-62 314 L-58 319 L-53 316 L-53 335 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-63 334 L-62 322" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-60" cy="318" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="-229" cy="386" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M-237 385 L-236 368 L-232 364 L-228 369 L-223 366 L-223 385 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-233 384 L-232 372" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-230" cy="368" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="1061" cy="526" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M1053 525 L1054 508 L1058 504 L1062 509 L1067 506 L1067 525 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1057 524 L1058 512" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="1060" cy="508" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="-119" cy="606" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M-127 605 L-126 588 L-122 584 L-118 589 L-113 586 L-113 605 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-123 604 L-122 592" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-120" cy="588" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="1121" cy="336" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M1113 335 L1114 318 L1118 314 L1122 319 L1127 316 L1127 335 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1117 334 L1118 322" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="1120" cy="318" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="61" cy="546" rx="12" ry="3.4" fill="rgba(6,2,6,.4)"/>
<path d="M53 545 L54 528 L58 524 L62 529 L67 526 L67 545 Z" fill="#1a1214" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M57 544 L58 532" fill="none" stroke="#ff5a1a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="60" cy="528" rx="4" ry="1.6" fill="#6a6264" opacity="0.7"/>
<ellipse cx="808" cy="282" rx="40" ry="18" fill="#8a8284" opacity="0.3"/>
<ellipse cx="792" cy="268" rx="22" ry="9" fill="#8a8284" opacity="0.3"/>
<ellipse cx="-148.4" cy="268" rx="36" ry="8.4" fill="#8a8284" opacity="0.3"/>
<ellipse cx="1015.3" cy="626" rx="25.5" ry="6" fill="#8a8284" opacity="0.3"/>
<ellipse cx="56.2" cy="648" rx="27" ry="6.3" fill="#8a8284" opacity="0.3"/>
<ellipse cx="810" cy="292" rx="46" ry="26" fill="#a6e04a" opacity="0.16"/>
</svg>`;

// Brücke [13,11] als eigene Ebene über der Fließanimation der Lava
export const VOLCANO_NM_BRIDGE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<ellipse cx="592" cy="534" rx="34" ry="5" fill="rgba(6,2,6,.46)"/>
<rect x="558.8" y="489.6" width="62.4" height="40.8" rx="3.6" fill="#614c48" stroke="#0f0709" stroke-width="2.4"/><path d="M558.8 496.8H621.2M558.8 504H621.2M558.8 511.2H621.2M558.8 518.4H621.2M558.8 525.6H621.2" stroke="#2f2422" stroke-width="1.2" opacity=".7"/><rect x="558.8" y="486" width="62.4" height="5.4" rx="2.4" fill="#2f2422" stroke="#0f0709" stroke-width="1.8"/><rect x="558.8" y="528.6" width="62.4" height="5.4" rx="2.4" fill="#453836" stroke="#0f0709" stroke-width="1.8"/>
<path d="M576 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M590 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M604 495 V525" fill="none" stroke="#2f2422" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M562 500 H618 M562 518 H618" fill="none" stroke="#7f5c56" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.45"/>
<rect x="561.8" y="486" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="611.8" y="486" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="561.8" y="527.2" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="611.8" y="527.2" width="6.4" height="6.8" rx="1.6" fill="#7f5c56" stroke="#0f0709" stroke-width="1.8" stroke-linejoin="round"/>
</svg>`;

export const VOLCANO_NM_FIGURES = {
  'asche-band': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="-30" cy="0" rx="36" ry="7" fill="#6a6264" opacity="0.4"/><ellipse cx="14" cy="-4" rx="42" ry="9" fill="#7c7476" opacity="0.32"/><ellipse cx="6" cy="6" rx="52" ry="6" fill="#5a5254" opacity="0.3"/>
</svg>`,
  'asche-flocke': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="0" rx="2.8" ry="1.9" fill="#a89a98" opacity="0.85" transform="rotate(-24)"/><ellipse cx="0.6" cy="-0.3" rx="1.2" ry="0.8" fill="#d8cac6" opacity="0.7" transform="rotate(-24)"/>
</svg>`,
  'augenpaar-glut': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="0" rx="15" ry="7" fill="#ff5a1a" opacity="0.16"/><path d="M-12 0 Q-7.5 -4.4 -2.6 0 Q-7.5 3.2 -12 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><path d="M2.6 0 Q7.5 -4.4 12 0 Q7.5 3.2 2.6 0 Z" fill="#ffb02a" stroke="#0f0709" stroke-width="1"/><rect x="-8.2" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/><rect x="6.6" y="-2.6" width="1.6" height="5" rx="0.8" fill="#0f0709"/>
</svg>`,
  'drache-albtraum-fluegel-fern': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M2.88 2 L20.16 -22 L47.519999999999996 -40.8 Q41.76 -18.799999999999997 46.08 -4 Q41.76 14 33.12 16 Q28.799999999999997 24 15.84 24 Q10.08 18 2.88 2 Z" fill="#a8281c" stroke="#140809" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M20.16 -22 L46.08 -4 L33.12 16 L15.84 24 L2.88 2 Z" fill="#7a1a1c" opacity="0.55"/>
<path d="M20.16 -22 L47.519999999999996 -40.8" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M20.16 -22 L46.08 -4" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M20.16 -22 L33.12 16" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M20.16 -22 L15.84 24" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M2.88 2 L20.16 -22 L47.519999999999996 -40.8" fill="none" stroke="#ffb472" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="1"/>
<path d="M2.88 2 L20.16 -22 L47.519999999999996 -40.8" fill="none" stroke="#140809" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
<path d="M47.519999999999996 -40.8 l4.32 -7 l-1.44 9 Z" fill="#e8dcc2" stroke="#140809" stroke-width="1.2"/>
</svg>`,
  'drache-albtraum-fluegel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M-4 2 L-28 -22 L-66 -34 Q-58 -12 -64 -4 Q-58 14 -46 16 Q-40 24 -22 24 Q-14 18 -4 2 Z" fill="#e8582e" stroke="#140809" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-28 -22 L-64 -4 L-46 16 L-22 24 L-4 2 Z" fill="#b43224" opacity="0.55"/>
<path d="M-28 -22 L-66 -34" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M-28 -22 L-64 -4" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M-28 -22 L-46 16" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M-28 -22 L-22 24" fill="none" stroke="#ffd8b0" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M-4 2 L-28 -22 L-66 -34" fill="none" stroke="#ffb472" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="1"/>
<path d="M-4 2 L-28 -22 L-66 -34" fill="none" stroke="#140809" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
<path d="M-66 -34 l-6 -7 l2 9 Z" fill="#e8dcc2" stroke="#140809" stroke-width="1.2"/>
</svg>`,
  'drache-albtraum-koerper': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="33" rx="46" ry="6" fill="rgba(6,2,6,.5)"/>
<path d="M-40 0 L-50 -17 L-31 -8 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-30 -14 L-38 -32 L-21 -22 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-16 -23 L-20 -43 L-7 -31 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-3 -33 L-6 -53 L6 -41 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 -46 L2 -66 L13 -54 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-40 22 C-46 0 -38 -22 -16 -30 C-4 -34 2 -44 6 -58 L22 -54 C20 -40 28 -30 32 -18 C36 -2 30 18 18 26 L-6 30 L-30 30 C-38 30 -40 26 -40 22 Z" fill="#e8582e" stroke="#140809" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-36 16 C-38 -4 -20 -10 -8 0 C0 10 -2 24 -12 28 C-24 32 -34 28 -36 16 Z" fill="#b43224" stroke="#140809" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M22 -53 C21 -38 30 -28 33 -16 C36 0 31 18 19 25 L11 22 C22 14 26 -2 22 -16 C19 -28 14 -40 14 -52 Z" fill="#ffa52e" stroke="#140809" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M17 -40 L25 -41" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M17 -30 L25 -31" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M21 -20 L31 -21" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M21 -10 L31 -11" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M21 0 L31 -1" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M21 10 L31 9" fill="none" stroke="#140809" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
<path d="M24 -12 C32 -22 40 -32 50 -30 L53 -23 C45 -21 38 -12 30 -2 Z" fill="#e8582e" stroke="#140809" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M50 -30 L58 -37 L56 -28 Z M53 -24 L62 -27 L55 -20 Z M46 -31 L50 -40 L51 -30 Z" fill="#e8dcc2" stroke="#140809" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-20 28 C-16 24 -2 24 8 28 L10 33 L-22 33 Z" fill="#b43224" stroke="#140809" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M8 28 L16 31 L8 33 Z M3 29 L10 36 L1 33 Z M-3 29 L2 37 L-6 33 Z" fill="#e8dcc2" stroke="#140809" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-43 8 C-46 -12 -36 -26 -16 -33 C-4 -37 2 -47 6 -58" fill="none" stroke="#ffb472" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
<path d="M32 -18 C28 -28 21 -38 22 -53" fill="none" stroke="#ffb472" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>
<circle cx="-6" cy="-12" r="1.6" fill="#ffd45c" opacity="0.8"/>
<circle cx="2" cy="-4" r="1.6" fill="#ffd45c" opacity="0.8"/>
<circle cx="-12" cy="6" r="1.6" fill="#ffd45c" opacity="0.8"/>
</svg>`,
  'drache-albtraum-kopf': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M0 -12 L-24 -8 L-26 14 L0 16 Z" fill="#e8582e" stroke="#140809" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M8 0 L64 -6 L66 26 Z" fill="#ff9a1f" />
<path d="M12 2 L56 0 L58 20 Z" fill="#ffe27a"  opacity="0.8"/>
<path d="M4 6 L58 31 C64 33 68 28 64 24 L24 6 Z" fill="#b43224" stroke="#140809" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 17 l3 -7 l3 9 M48 21 l3 -7 l3 9 M56 25 l3 -6 l2 8" fill="#fff3d2" stroke="#140809" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-6 -12 C2 -27 22 -31 40 -25 L62 -15 C68 -12 68 -5 63 -3 L30 -2 L6 5 C-4 7 -9 -2 -6 -12 Z" fill="#e8582e" stroke="#140809" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M58 -4 l2 9 l3.4 -9 M48 -3 l2 8 l3 -8 M38 -3 l2 7 l3 -7" fill="#fff3d2" stroke="#140809" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2 -23 C-14 -35 -26 -36 -36 -48 C-22 -45 -10 -41 4 -27 Z" fill="#e8dcc2" stroke="#140809" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M6 -24 C0 -34 -6 -40 -8 -50 C0 -44 8 -38 14 -27 Z" fill="#b8aa90" stroke="#140809" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-8 -8 L-18 -14 L-10 -2 Z M-12 0 L-22 -2 L-12 8 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="26" cy="-16" rx="9" ry="7" fill="#fff060" opacity="0.3"/>
<ellipse cx="26" cy="-16" rx="5" ry="3.6" fill="#fff36a" stroke="#140809" stroke-width="1.6"/>
<rect x="25.2" y="-18.6" width="1.8" height="5.2" rx="0.9" fill="#140809"/>
<path d="M14 -25 L36 -17" fill="none" stroke="#140809" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" opacity="1"/>
<circle cx="61" cy="-9" r="1.6" fill="#ffd45c"/>
<path d="M0 -22 C10 -29 28 -30 40 -24 L62 -15" fill="none" stroke="#ffb472" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.95"/>
</svg>`,
  'drache-albtraum-schwanz': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M0 -9 C24 -8 44 -2 58 -6 C70 -9 72 -20 62 -27 L60 -34 L68 -26 C78 -16 72 -2 58 4 C44 8 28 8 14 10 C8 10 2 10 0 9 Z" fill="#e8582e" stroke="#140809" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M60 -27 L66 -40 L68 -26 Z" fill="#7a1a1c" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M2 -8 C24 -7 44 -1 58 -5 C69 -8 71 -19 62 -26" fill="none" stroke="#ffb472" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>
<path d="M10 -4 l4 -8 l4 8 M26 -3 l4 -8 l4 8 M42 -2 l4 -8 l4 8" fill="#7a1a1c" stroke="#140809" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'feuer-stoss': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M0 -0.9C6.7 -3.4 15.1 -5.7 25.2 -6.9C28.6 -8.6 33.6 -7.4 33.6 -6.3C38.6 -7.1 43.7 -6 45.4 -4.3C48.7 -4.9 55.4 -3.7 57.1 -2C62.2 -0.9 63.8 0 65.5 0C62.2 0.9 58.8 1.7 55.4 2.3C52.1 3.4 48.7 4.6 45.4 4C40.3 5.1 33.6 6.3 28.6 5.7C20.2 5.1 10.1 3.4 0 1.1 Z" fill="#e63c10" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M0 -0.6C6 -2.5 13.6 -4.1 22.7 -4.9C25.7 -6.2 30.2 -5.3 30.2 -4.5C34.8 -5.1 39.3 -4.3 40.8 -3.1C43.8 -3.5 49.9 -2.7 51.4 -1.4C55.9 -0.6 57.5 0 59 0C55.9 0.6 52.9 1.2 49.9 1.6C46.9 2.5 43.8 3.3 40.8 2.9C36.3 3.7 30.2 4.5 25.7 4.1C18.1 3.7 9.1 2.5 0 0.8 Z" fill="#ff7a1f" />
<path d="M0 -0.4C5 -1.7 11.2 -2.9 18.6 -3.4C21.1 -4.3 24.9 -3.7 24.9 -3.1C28.6 -3.6 32.3 -3 33.6 -2.1C36.1 -2.4 41 -1.9 42.3 -1C46 -0.4 47.2 0 48.5 0C46 0.4 43.5 0.9 41 1.1C38.5 1.7 36.1 2.3 33.6 2C29.8 2.6 24.9 3.1 21.1 2.9C14.9 2.6 7.5 1.7 0 0.6 Z" fill="#ffd45c" />
<path d="M0 -0.3C3.5 -1 7.9 -1.7 13.1 -2.1C14.9 -2.6 17.5 -2.2 17.5 -1.9C20.1 -2.1 22.7 -1.8 23.6 -1.3C25.3 -1.5 28.8 -1.1 29.7 -0.6C32.3 -0.3 33.2 0 34.1 0C32.3 0.3 30.6 0.5 28.8 0.7C27.1 1 25.3 1.4 23.6 1.2C21 1.5 17.5 1.9 14.9 1.7C10.5 1.5 5.2 1 0 0.3 Z" fill="#fff0b4" />
</svg>`,
  'feuerball': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M-40 0 C-30 -8 -18 -12 -6 -12 L-6 12 C-18 12 -30 8 -40 0 Z" fill="#e63c10" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-30 0 C-22 -5 -14 -8 -6 -8 L-6 8 C-14 8 -22 5 -30 0 Z" fill="#ff7a1f" />
<circle cx="6" cy="0" r="14" fill="#e63c10" stroke="#140809" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="7" cy="0" r="10" fill="#ff9a2a"/>
<circle cx="8" cy="0" r="6" fill="#ffd45c"/>
<circle cx="9" cy="0" r="3" fill="#fff0b4"/>
</svg>`,
  'flamme-glut': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M0 12 C-14 8 -17 -6 -9 -20 C-7 -12 -3 -10 -2 -17 C1 -30 8 -34 9 -34 C8 -22 15 -16 13 -2 C18 -8 20 -4 18 2 C15 10 8 12 0 12 Z" fill="#e63c10" stroke="#140809" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-18 12 C-26 6 -24 -6 -20 -14 C-18 -8 -14 -6 -14 -2 C-10 4 -12 10 -8 12 Z" fill="#ff5a1a" stroke="#140809" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M2 10 C-8 6 -9 -3 -4 -12 C-2 -6 0 -5 2 -10 C4 -18 8 -22 8 -22 C8 -14 12 -9 10 0 C12 4 8 10 2 10 Z" fill="#ff9a2a" />
<path d="M2 8 C-3 5 -3 0 0 -5 C2 -1 3 -2 4 -6 C6 -2 7 2 6 5 C5 8 4 9 2 8 Z" fill="#ffd45c" />
</svg>`,
  'funkenflug': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<circle cx="10" cy="1" r="1.6" fill="#ffd45c"/><circle cx="49" cy="6" r="1.5" fill="#ffb02a"/><circle cx="44" cy="-5" r="1.1" fill="#fff0b4"/><circle cx="28" cy="2" r="2.0" fill="#ffd45c"/><circle cx="47" cy="6" r="1.8" fill="#ffb02a"/><circle cx="32" cy="4" r="1.2" fill="#fff0b4"/><circle cx="24" cy="4" r="1.8" fill="#ffd45c"/><circle cx="30" cy="2" r="1.2" fill="#ffb02a"/><circle cx="25" cy="-2" r="1.2" fill="#fff0b4"/><circle cx="44" cy="4" r="1.2" fill="#ffd45c"/><circle cx="38" cy="3" r="1.4" fill="#ffb02a"/><circle cx="43" cy="3" r="1.2" fill="#fff0b4"/><circle cx="29" cy="-1" r="1.8" fill="#ffd45c"/><circle cx="14" cy="3" r="1.8" fill="#ffb02a"/><circle cx="34" cy="-6" r="1.2" fill="#fff0b4"/><circle cx="33" cy="2" r="1.8" fill="#ffd45c"/>
</svg>`,
  'glut-funke': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="0" rx="3.4" ry="3.4" fill="#ff5a1a" opacity="0.35"/><circle cx="0" cy="0" r="1.8" fill="#ffd45c"/>
</svg>`,
  'glut-ring': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="0" rx="14" ry="6" fill="none" stroke="#fff0b4" stroke-width="1.6"/>
</svg>`,
  'glutwolke': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="-14" cy="6" rx="20" ry="13" fill="#2c1a1e" stroke="#140809" stroke-width="1.6"/>
<ellipse cx="8" cy="-4" rx="24" ry="16" fill="#3a2227" stroke="#140809" stroke-width="1.6"/>
<ellipse cx="26" cy="6" rx="18" ry="12" fill="#2c1a1e" stroke="#140809" stroke-width="1.6"/>
<ellipse cx="0" cy="10" rx="30" ry="6" fill="#ff7a1f" opacity="0.35"/>
<ellipse cx="-4" cy="0" rx="12" ry="6" fill="#ff5a1a" opacity="0.3"/>
</svg>`,
  'gold-glanz': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<ellipse cx="0" cy="0" rx="5" ry="5" fill="#e4f58a" opacity="0.3"/><path d="M-5 0 L0 -1.4 L5 0 L0 1.4 Z M0 -5 L1.4 0 L0 5 L-1.4 0 Z" fill="#ae6b61"/>
</svg>`,
  'maul-flamme': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<path d="M0 6 C-4 -2 2 -8 6 -14 C8 -8 10 -6 10 -2 C14 -10 20 -10 24 -14 C22 -6 24 0 20 6 C14 10 6 10 0 6 Z" fill="#e63c10" stroke="#140809" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M4 4 C2 -2 6 -4 8 -8 C10 -4 12 -2 12 2 C16 -4 18 -4 20 -6 C19 -1 19 2 16 4 C12 7 8 7 4 4 Z" fill="#ffd45c" />
</svg>`,
  'rauch-faden': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140">
<circle cx="0" cy="0" r="4" fill="#f6e3d0" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/><circle cx="3" cy="-6" r="5" fill="#f6e3d0" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-1" cy="-13" r="6" fill="#f6e3d0" stroke="#0f0709" stroke-width="1.6" stroke-linejoin="round"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s (Zeit + Phase), Periode in s, Maßstab, Drehung in Grad], Rahmen-px
export const VOLCANO_NM_POSITIONS = [
  ["rauch-faden",962,18,"rise",0.6,6,1.63,0],
  ["rauch-faden",980,18,"rise",3.6,6,1.63,0],
  ["gold-glanz",906,196,"glitzer",0.3,2.4,1,0],
  ["gold-glanz",916,204,"glitzer",1.5,2.9,1,0],
  ["glut-ring",951,558,"ringe",0,3,1,0],
  ["glut-ring",951,558,"ringe",1,3,1,0],
  ["glut-ring",951,558,"ringe",2,3,1,0],
  ["gold-glanz",764,512,"glitzer",0.7,3.1,1,0],
  ["gold-glanz",920,516,"glitzer",1.9,2.7,1,0],
  ["rauch-faden",322,12,"rise",0,6,1.25,0],
  ["rauch-faden",336,12,"rise",3,6,1.5,0],
  ["rauch-faden",797,121,"rise",1.2,6,1.13,0],
  ["gold-glanz",800,250,"glitzer",0,2.6,1,0],
  ["gold-glanz",822,244,"glitzer",1.1,2.7,1,0],
  ["gold-glanz",814,270,"glitzer",2,2.6,1,0],
  ["gold-glanz",790,278,"glitzer",0.6,3.2,1,0],
  ["gold-glanz",834,262,"glitzer",1.7,3.3,1,0],
  ["gold-glanz",802,396,"glitzer",0.9,3.1,1,0],
  ["gold-glanz",100,566,"glitzer",0.4,3.3,1,0],
  ["gold-glanz",74,566,"glitzer",1.8,2.9,1,0],
  ["gold-glanz",1126,288,"glitzer",0.2,2.8,1,0],
  ["gold-glanz",940,312,"glitzer",1.3,2.8,1,0],
  ["gold-glanz",1142,296,"glitzer",2.1,2.8,1,0],
  ["gold-glanz",1104,322,"glitzer",0.9,2.8,1,0],
  ["glut-funke",585,40,"funke",0,4,1,0],
  ["glut-funke",596,40,"funke",1.8,5,1,0],
  ["glut-funke",585,200,"funke",0,4,1,0],
  ["glut-funke",596,200,"funke",1.8,5,1,0],
  ["glut-funke",545,330,"funke",0,4,1,0],
  ["glut-funke",556,330,"funke",1.8,5,1,0],
  ["glut-funke",585,470,"funke",0,4,1,0],
  ["glut-funke",596,470,"funke",1.8,5,1,0],
  ["glut-funke",585,600,"funke",0,4,1,0],
  ["glut-funke",596,600,"funke",1.8,5,1,0],
  ["glut-funke",226,318,"funke",3.6,4,1,0],
  ["glut-funke",237,318,"funke",0.9,5,1,0],
  ["glut-funke",423,384,"funke",1.8,4,1,0],
  ["glut-funke",434,384,"funke",3.6,5,1,0],
  ["glut-funke",746,342,"funke",2.7,4,1,0],
  ["glut-funke",757,342,"funke",0,5,1,0],
  ["glut-funke",967,18,"funke",0,4,1,0],
  ["glut-funke",978,18,"funke",1.8,5,1,0],
  ["glut-funke",325,8,"funke",2.7,4,1,0],
  ["glut-funke",336,8,"funke",0,5,1,0],
  ["glut-funke",1125,540,"funke",0,4,1,0],
  ["glut-funke",1136,540,"funke",1.8,5,1,0],
  ["glut-funke",1005,560,"funke",0,4,1,0],
  ["glut-funke",1016,560,"funke",1.8,5,1,0],
  ["augenpaar-glut",-190,300,"blink",1,5,0.7,0],
  ["augenpaar-glut",-100,105,"blink",3.2,5,0.7,0],
  ["augenpaar-glut",-250,480,"blink",2.2,5,0.7,0],
  ["augenpaar-glut",905,425,"blink",2.8,5,0.7,0],
  ["augenpaar-glut",1120,250,"blink",0,5,0.7,0],
  ["augenpaar-glut",215,640,"blink",3.3,5,0.7,0],
  ["augenpaar-glut",470,-35,"blink",0,5,0.7,0],
  ["augenpaar-glut",1010,620,"blink",0.4,5,0.7,0],
  ["augenpaar-glut",-60,570,"blink",1.6,5,0.7,0],
  ["augenpaar-glut",1150,560,"blink",2.7,5,0.7,0],
  ["augenpaar-glut",350,-70,"blink",1.5,5,0.7,0],
  ["augenpaar-glut",760,-20,"blink",0.3,5,0.7,0],
  ["augenpaar-glut",330,80,"blink",1.4,5,0.6,0],
  ["augenpaar-glut",660,300,"blink",2.9,5,0.6,0],
  ["flamme-glut",70,194,"flacker",1,0.9,0.75,0],
  ["flamme-glut",100,190,"flacker",0.8,0.9,0.85,0],
  ["flamme-glut",124,196,"flacker",1.8,0.9,0.7,0],
  ["flamme-glut",290,586,"flacker",3.1,0.9,0.75,0],
  ["flamme-glut",320,582,"flacker",2,0.9,0.85,0],
  ["flamme-glut",348,588,"flacker",1.1,0.9,0.7,0],
  ["asche-band",-150,110,"drift",0,26,1.3,0],
  ["asche-band",-170,430,"drift",6,26,1.3,0],
  ["asche-band",-90,600,"drift",12,26,1.3,0],
  ["asche-band",1030,470,"drift",3,26,1.3,0],
  ["asche-band",-40,20,"drift",9,26,1.3,0],
  ["asche-band",1050,40,"drift",16,26,1.3,0],
  ["drache-albtraum-fluegel-fern",869,345,"fluegel",1.2,5,1,0],
  ["drache-albtraum-schwanz",834,408,"schwanz",0,3.4,1.1,0],
  ["drache-albtraum-koerper",867,382,"atmen",0,3.6,1.1,0],
  ["drache-albtraum-fluegel",854,345,"fluegel",0.5,5,0.88,30],
  ["drache-albtraum-kopf",882,320,"kopf",0,10,1.3,-50],
  ["feuer-stoss",946,264,"feuerstoss",0,10,2.9,-90],
  ["feuer-stoss",946,264,"feuerstoss",0.15,10,2.4,-86],
  ["feuer-stoss",946,264,"feuerstoss",0.3,10,2,-93],
  ["maul-flamme",946,264,"flacker",0,0.9,0.9,-90],
  ["feuerball",946,264,"ball",0,10,1.2,-90],
  ["funkenflug",946,264,"funkenflug",0,10,2.5,-90],
  ["funkenflug",946,264,"funkenflug",0.4,10,2.2,-87],
  ["glutwolke",945,40,"puff2",0,10,0.6,0],
  ["asche-flocke",-86,540,"fall",0.8,9,0.9,0],
  ["asche-flocke",949,398,"fall",1.6,9,0.9,0],
  ["asche-flocke",-80,166,"fall",2.8,9,0.9,0],
  ["asche-flocke",940,510,"fall",0.8,9,0.9,0],
  ["asche-flocke",-3,293,"fall",2.4,9,0.9,0],
  ["asche-flocke",983,435,"fall",1.1,9,0.9,0],
  ["asche-flocke",-36,440,"fall",1.8,9,0.9,0],
  ["asche-flocke",907,51,"fall",2.6,9,0.9,0],
  ["asche-flocke",24,323,"fall",1.2,9,0.9,0],
  ["asche-flocke",986,467,"fall",2,9,0.9,0],
  ["asche-flocke",-20,172,"fall",3,9,0.9,0],
  ["asche-flocke",971,439,"fall",0.6,9,0.9,0],
  ["asche-flocke",-14,85,"fall",1.1,9,0.9,0],
  ["asche-flocke",973,235,"fall",1.3,9,0.9,0],
  ["asche-flocke",2,75,"fall",3.1,9,0.9,0],
  ["asche-flocke",890,334,"fall",2.2,9,0.9,0],
  ["asche-flocke",-17,46,"fall",4,9,0.9,0],
  ["asche-flocke",1002,135,"fall",2.3,9,0.9,0],
  ["asche-flocke",-6,529,"fall",0.6,9,0.9,0],
  ["asche-flocke",896,253,"fall",2.8,9,0.9,0],
  ["asche-flocke",-51,492,"fall",1.6,9,0.9,0],
  ["asche-flocke",947,81,"fall",0.2,9,0.9,0],
  ["asche-flocke",3,228,"fall",2.9,9,0.9,0],
  ["asche-flocke",1013,427,"fall",3.2,9,0.9,0],
  ["asche-flocke",9,211,"fall",0.1,9,0.9,0],
  ["asche-flocke",1002,353,"fall",3.3,9,0.9,0],
  ["asche-flocke",-95,556,"fall",1.4,9,0.9,0],
  ["asche-flocke",888,319,"fall",1.3,9,0.9,0],
  ["asche-flocke",-55,213,"fall",0.6,9,0.9,0],
  ["asche-flocke",952,408,"fall",0.6,9,0.9,0],
  ["asche-flocke",-39,300,"fall",3.4,9,0.9,0],
  ["asche-flocke",979,357,"fall",0.9,9,0.9,0],
  ["glut-funke",950,508,"funke",0.3,3,1,0],
  ["glut-funke",960,470,"funke",4,3,1,0],
  ["glut-funke",990,380,"funke",1.8,3,1,0],
  ["glut-funke",1000,260,"funke",2.2,3,1,0],
  ["glut-funke",930,600,"funke",2.7,3,1,0],
  ["glut-funke",700,560,"funke",3.5,3,1,0],
  ["glut-funke",790,620,"funke",2.7,3,1,0],
  ["glut-funke",1040,150,"funke",1.1,3,1,0],
];

// Fließanimation der Lava (Pfade in Rahmen-px): gestrichelte Strähnen und wandernde Bänder, Einlauf des Stroms in den Glutsee
export const VOLCANO_NM_GLINT = {"streaks":[{"points":[[990,30],[997.2,43.2],[1004.4,56.4],[1008.6,69.4],[1006.8,82],[999.2,94.6],[989.7,107.8],[984,120.1],[984.5,132.7],[990.5,145.1],[997.5,156.9],[1004.9,169.4],[1012.4,182.4],[1019.7,195.5],[1027.6,209.8],[1033.9,223.3],[1035,236.4],[1030.6,249.6],[1024,262],[1017.4,274.4],[1010.2,287.5],[1002.5,300.4],[994.6,313],[986.6,325.4],[981.7,337.9],[982.7,350.4],[989.4,363],[997.4,375.4],[1002.3,387.9],[1001,400.3],[993.9,412.8],[985.2,425.5],[976.8,437.8],[968.2,450.1],[959.3,462.6],[951.1,474.5],[946.9,485.7],[946.1,499],[947.7,512.6],[949.1,523.8],[950.2,535.2],[951,548],[951.8,561.5]],"width":2.6,"dash":[14,22],"speed":26,"color":"#fff0b0","alpha":0.95},{"points":[[987.9,31.1],[995.1,44.4],[1002.3,57.5],[1006.2,69.6],[1004.6,81.2],[997.2,93.2],[987.7,106.4],[981.6,119.6],[982.2,133.3],[988.5,146.3],[995.4,158.1],[1002.8,170.6],[1010.3,183.6],[1017.6,196.7],[1025.5,210.9],[1031.6,223.9],[1032.6,236.1],[1028.4,248.6],[1021.9,260.9],[1015.3,273.2],[1008.1,286.3],[1000.5,299.1],[992.5,311.7],[984.6,324.2],[979.3,337.5],[980.4,351.2],[987.4,364.3],[995.3,376.7],[999.9,388.2],[998.7,399.5],[991.9,411.4],[983.3,424.1],[974.8,436.5],[966.2,448.7],[957.4,461.2],[949,473.3],[944.6,485.3],[943.7,499.1],[945.3,512.9],[946.7,524],[947.8,535.4],[948.6,548.1],[949.4,561.6]],"width":1.6,"dash":[8,20],"speed":34,"color":"#ffe58a","alpha":0.85},{"points":[[595,55.5],[595,73],[596.1,90.5],[597.9,108.4],[599.1,126.6],[599,145],[597.6,163.3],[595.9,181.1],[594.9,198.5],[595.1,215.9],[596.5,233.5],[598.2,251.6],[595.6,266.3],[584.3,275.5],[568.4,277],[560.4,277.4],[558.3,280],[556.3,288.8],[555,306.3],[554.9,323.8],[556.1,341.4],[557.8,359.4],[559.2,374.9],[561.7,380.6],[566.8,382.8],[580.1,383],[591.1,387.9],[595.6,399.4],[595.2,414.4],[594.8,431.9],[595.8,449.6],[597.5,467.5],[598.9,485.9],[599.1,504.5],[597.9,523],[596.2,541.1],[595,558.8],[595,576.3],[596.2,594],[598,612.1],[599.1,630.5],[598.9,649.1]],"width":2.4,"dash":[14,26],"speed":22,"color":"#ffe58a","alpha":0.9},{"points":[[588,55.3],[588,73.2],[589.2,91.1],[590.9,109],[592.1,126.9],[592,144.7],[590.7,162.6],[589,180.5],[587.9,198.4],[588.1,216.2],[589.5,234.1],[591.2,252],[589.4,263],[582.1,268.9],[568.4,270],[557.3,271.1],[552,277],[549.3,288],[548,306],[547.9,324],[549.1,342],[550.9,360],[552.3,376.2],[556.7,385.5],[565.7,389.7],[579.8,390],[585.8,392.5],[588.6,400.1],[588.2,414],[587.8,432.1],[588.8,450.1],[590.5,468.2],[591.9,486.3],[592.1,504.3],[591,522.4],[589.2,540.4],[588,558.5],[588,576.6],[589.3,594.6],[591,612.7],[592.1,630.7],[591.9,648.8]],"width":3,"dash":[20,40],"speed":18,"color":"#fff0b0","alpha":0.95},{"points":[[582,55.2],[582,73.4],[583.2,91.6],[584.9,109.5],[586.1,127.1],[586,144.5],[584.7,162.1],[583,180],[581.9,198.2],[582.1,216.5],[583.5,234.7],[585.2,252.3],[584.1,260.1],[580.2,263.2],[568.4,264],[554.6,265.8],[546.5,274.5],[543.4,287.3],[542,305.7],[541.9,324.2],[543.2,342.5],[544.9,360.5],[546.4,377.3],[552.4,389.7],[564.8,395.7],[579.6,396],[581.3,396.5],[582.6,400.8],[582.2,413.7],[581.8,432.2],[582.8,450.6],[584.6,468.8],[585.9,486.5],[586.1,504.1],[585,521.9],[583.2,539.9],[582,558.3],[582,576.8],[583.3,595.2],[585,613.2],[586.1,630.9],[585.9,648.5]],"width":2.2,"dash":[10,30],"speed":26,"color":"#ffe58a","alpha":0.9},{"points":[[590,55.4],[590,73.2],[591.2,90.9],[592.9,108.8],[594.1,126.8],[594,144.8],[592.7,162.8],[590.9,180.7],[589.9,198.4],[590.1,216.1],[591.5,233.9],[593.2,251.9],[591.2,263.9],[582.7,270.8],[568.4,272],[558.2,272.9],[553.8,277.9],[551.3,288.2],[550,306.1],[549.9,323.9],[551.1,341.8],[552.9,359.8],[554.2,375.9],[558.1,384.1],[566,387.7],[579.9,388],[587.3,391.2],[590.6,399.9],[590.2,414.1],[589.8,432],[590.8,450],[592.5,468],[593.9,486.2],[594.1,504.4],[593,522.6],[591.2,540.6],[590,558.6],[590,576.5],[591.3,594.4],[593,612.5],[594.1,630.7],[593.9,648.9]],"width":1.6,"dash":[7,22],"speed":32,"color":"#ffffff","alpha":0.7}],"bands":[{"points":[[990,30],[992.4,34.4],[994.8,38.8],[997.2,43.2],[999.6,47.6],[1002,52],[1004.4,56.4],[1006.5,60.8],[1007.9,65.1],[1008.6,69.4],[1008.7,73.7],[1008.1,77.9],[1006.8,82],[1004.9,86.2],[1002.3,90.2],[999.2,94.6],[996,99],[992.8,103.4],[989.7,107.8],[987.1,111.8],[985.2,115.9],[984,120.1],[983.5,124.2],[983.6,128.4],[984.5,132.7],[986,136.9],[988.2,141.2],[990.5,145.1],[992.8,149],[995.2,153],[997.5,156.9],[999.8,160.8],[1002.3,165.1],[1004.9,169.4],[1007.4,173.7],[1009.9,178.1],[1012.4,182.4],[1014.8,186.8],[1017.3,191.1],[1019.7,195.5],[1022.4,200.2],[1025,205],[1027.6,209.8],[1030.3,214.5],[1032.4,218.9],[1033.9,223.3],[1034.9,227.7],[1035.2,232],[1035,236.4],[1034.1,240.8],[1032.6,245.2],[1030.6,249.6],[1028.4,253.8],[1026.2,257.9],[1024,262],[1021.8,266.1],[1019.6,270.2],[1017.4,274.4],[1015,278.8],[1012.6,283.1],[1010.2,287.5],[1007.7,291.8],[1005.1,296.1],[1002.5,300.4],[999.9,304.6],[997.2,308.8],[994.6,313],[991.9,317.1],[989.3,321.3],[986.6,325.4],[984.3,329.6],[982.6,333.7],[981.7,337.9],[981.3,342.1],[981.7,346.2],[982.7,350.4],[984.4,354.6],[986.8,358.8],[989.4,363],[992.1,367.1],[994.7,371.3],[997.4,375.4],[999.7,379.6],[1001.3,383.7],[1002.3,387.9],[1002.5,392],[1002.1,396.1],[1001,400.3],[999.2,404.4],[996.8,408.5],[993.9,412.8],[991,417],[988.1,421.2],[985.2,425.5],[982.4,429.6],[979.6,433.7],[976.8,437.8],[973.9,441.9],[971,446],[968.2,450.1],[965.3,454.2],[962.4,458.3],[959.3,462.6],[956.3,466.8],[953.2,471.1],[951.1,474.5],[949.3,478],[948,481.8],[946.9,485.7],[946.3,489.9],[946,494.4],[946.1,499],[946.6,503.8],[947.2,508.2],[947.7,512.6],[948.3,516.9],[948.7,520.3],[949.1,523.8],[949.5,527.4],[949.8,531.2],[950.2,535.2],[950.5,539.3],[950.7,543.6],[951,548],[951.3,552.5],[951.5,557],[951.8,561.5],[952,566]],"length":56,"gap":150,"speed":30,"width":4,"color":"#fff4c0","alpha":0.95},{"points":[[588,55.3],[587.8,61.3],[587.8,67.3],[588,73.2],[588.2,79.2],[588.7,85.1],[589.2,91.1],[589.7,97.1],[590.3,103],[590.9,109],[591.4,114.9],[591.8,120.9],[592.1,126.9],[592.2,132.8],[592.2,138.8],[592,144.7],[591.6,150.7],[591.2,156.7],[590.7,162.6],[590.1,168.6],[589.5,174.5],[589,180.5],[588.5,186.4],[588.1,192.4],[587.9,198.4],[587.8,204.3],[587.9,210.3],[588.1,216.2],[588.5,222.2],[588.9,228.2],[589.5,234.1],[590.1,240.1],[590.7,246],[591.2,252],[591.2,256.2],[590.6,259.9],[589.4,263],[587.6,265.5],[585.1,267.5],[582.1,268.9],[578.4,269.7],[574.1,270],[568.4,270],[562.5,270],[559.7,270.3],[557.3,271.1],[555.2,272.5],[553.4,274.5],[552,277],[550.8,280.1],[549.9,283.8],[549.3,288],[548.8,294],[548.3,300],[548,306],[547.8,312],[547.8,318],[547.9,324],[548.2,330],[548.6,336],[549.1,342],[549.7,348],[550.3,354],[550.9,360],[551.4,366],[551.8,372],[552.3,376.2],[553.2,379.9],[554.7,383],[556.7,385.5],[559.2,387.5],[562.2,388.9],[565.7,389.7],[569.7,390],[574.8,390],[579.8,390],[582.2,390.3],[584.2,391.1],[585.8,392.5],[587.1,394.5],[588.1,397],[588.6,400.1],[588.8,403.8],[588.6,408],[588.2,414],[587.9,420],[587.8,426.1],[587.8,432.1],[588,438.1],[588.4,444.1],[588.8,450.1],[589.4,456.2],[590,462.2],[590.5,468.2],[591.1,474.2],[591.6,480.2],[591.9,486.3],[592.1,492.3],[592.2,498.3],[592.1,504.3],[591.8,510.3],[591.5,516.4],[591,522.4],[590.4,528.4],[589.8,534.4],[589.2,540.4],[588.7,546.5],[588.3,552.5],[588,558.5],[587.8,564.5],[587.8,570.5],[588,576.6],[588.3,582.6],[588.7,588.6],[589.3,594.6],[589.8,600.6],[590.4,606.7],[591,612.7],[591.5,618.7],[591.9,624.7],[592.1,630.7],[592.2,636.8],[592.1,642.8],[591.9,648.8],[591.5,654.8]],"length":64,"gap":170,"speed":22,"width":5,"color":"#fff4c0","alpha":0.85}],"inlet":[951,558]};

export const VOLCANO_NM_HIDE_REDUCED = ["funke","gold-glanz","glut-funke","feuer-stoss","rauch-puff","asche-flocke","flamme-glut"];
