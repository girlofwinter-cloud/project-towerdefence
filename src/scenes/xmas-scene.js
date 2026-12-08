// B-303b Weihnachtsdorf V4 "Tannennacht im Lichterschein": gemalte Szene (SVG) und Lichtstellen für die Bewegung, vom designer
// erzeugt (Bauvorlage docs/design/export/weihnachtsdorf/vorlagen/Karten-Weihnachtsdorf-Tannennacht.md), die Szene wörtlich bis auf die
// 56 Nebel-Ellipsen mit cx="NaN" (Fehler im Export, der Nebel wird stattdessen in painted-weihnacht.js gezeichnet). Reines Datenmodul.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js).

// ganze statische Szene (viewBox -190 -10 1280 680), nur path/ellipse/circle/rect, ohne Verläufe
export const XMAS_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-190 -10 1280 680" width="1280" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#13221b"/>
<ellipse cx="956.5" cy="-269" rx="95.6" ry="29.7" fill="#1e3427" opacity="0.42"/>
<ellipse cx="406.7" cy="322.5" rx="66.2" ry="39.2" fill="#192c23" opacity="0.42"/>
<ellipse cx="-251.7" cy="-209.7" rx="121.4" ry="49.8" fill="#1e3427" opacity="0.42"/>
<ellipse cx="1323.5" cy="107.2" rx="119.1" ry="40.3" fill="#192c23" opacity="0.42"/>
<ellipse cx="510.8" cy="777.9" rx="104" ry="26.6" fill="#1e3427" opacity="0.42"/>
<ellipse cx="13.9" cy="916.6" rx="126.9" ry="47" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-345" cy="165.7" rx="122.3" ry="26.1" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="400.1" cy="819.3" rx="110.3" ry="60.1" fill="#1e3427" opacity="0.42"/>
<ellipse cx="644" cy="447.9" rx="57.1" ry="44.6" fill="#192c23" opacity="0.42"/>
<ellipse cx="1228.6" cy="225.1" rx="96.4" ry="50.8" fill="#192c23" opacity="0.42"/>
<ellipse cx="1085" cy="809.2" rx="116.5" ry="44.6" fill="#192c23" opacity="0.42"/>
<ellipse cx="909.7" cy="295.5" rx="147.9" ry="70" fill="#1e3427" opacity="0.42"/>
<ellipse cx="857.4" cy="937.5" rx="126.5" ry="28.8" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="536.5" cy="822.5" rx="84.5" ry="53" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="365.6" cy="408.6" rx="107.8" ry="45.6" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-302.1" cy="937.5" rx="114.3" ry="63.5" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-559.4" cy="224.5" rx="65.5" ry="60.5" fill="#1e3427" opacity="0.42"/>
<ellipse cx="728.7" cy="982.4" rx="149" ry="75" fill="#192c23" opacity="0.42"/>
<ellipse cx="1339" cy="934.4" rx="131.4" ry="41.8" fill="#192c23" opacity="0.42"/>
<ellipse cx="1471.1" cy="196.1" rx="109.9" ry="33" fill="#192c23" opacity="0.42"/>
<ellipse cx="558.9" cy="18.4" rx="138.1" ry="28.5" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-496.9" cy="240.2" rx="138.9" ry="27.5" fill="#192c23" opacity="0.42"/>
<ellipse cx="-462.7" cy="60.1" rx="149.3" ry="52.2" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="-688.1" cy="-111.5" rx="114.9" ry="57.5" fill="#1e3427" opacity="0.42"/>
<ellipse cx="884.5" cy="746" rx="62.5" ry="35.6" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="701.2" cy="571.7" rx="107.8" ry="62.4" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="1486.7" cy="-195.5" rx="146.5" ry="35.7" fill="#192c23" opacity="0.42"/>
<ellipse cx="444.4" cy="257.3" rx="105.1" ry="39.9" fill="#192c23" opacity="0.42"/>
<ellipse cx="-672.4" cy="291.4" rx="127.9" ry="42.8" fill="#192c23" opacity="0.42"/>
<ellipse cx="149" cy="985.9" rx="57.9" ry="31.2" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="-408.6" cy="825.5" rx="127.1" ry="68" fill="#192c23" opacity="0.42"/>
<ellipse cx="-551.7" cy="122.4" rx="76.1" ry="32.7" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="247.7" cy="-14.3" rx="51.9" ry="53.3" fill="#192c23" opacity="0.42"/>
<ellipse cx="184.1" cy="947.3" rx="139.4" ry="71.1" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="44.4" cy="49.9" rx="70.4" ry="64.3" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="-253.2" cy="177.8" rx="148.5" ry="41.5" fill="#192c23" opacity="0.42"/>
<ellipse cx="-321" cy="465" rx="131.3" ry="27.2" fill="#1e3427" opacity="0.42"/>
<ellipse cx="21.2" cy="-208" rx="51.4" ry="49.9" fill="#192c23" opacity="0.42"/>
<ellipse cx="1293.2" cy="394.5" rx="107" ry="69.6" fill="#192c23" opacity="0.42"/>
<ellipse cx="1301.3" cy="817.7" rx="110.1" ry="39.1" fill="#192c23" opacity="0.42"/>
<ellipse cx="1507.8" cy="362.9" rx="69.9" ry="34.3" fill="#192c23" opacity="0.42"/>
<ellipse cx="-214.6" cy="494.7" rx="136.1" ry="34.9" fill="#1e3427" opacity="0.42"/>
<ellipse cx="831.4" cy="98.4" rx="73.2" ry="71.7" fill="#1e3427" opacity="0.42"/>
<ellipse cx="327.8" cy="852.3" rx="92.1" ry="67.1" fill="#192c23" opacity="0.42"/>
<ellipse cx="96.5" cy="704.1" rx="88.3" ry="59.5" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="1057.7" cy="272.9" rx="118.7" ry="72.6" fill="#1e3427" opacity="0.42"/>
<ellipse cx="1261.6" cy="208" rx="71.4" ry="29" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="867.5" cy="527.7" rx="145.3" ry="39.1" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-107.7" cy="816.1" rx="73.3" ry="49.4" fill="#192c23" opacity="0.42"/>
<ellipse cx="1233" cy="716.4" rx="57.2" ry="68.3" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="1358.3" cy="809.3" rx="121.3" ry="62.4" fill="#192c23" opacity="0.42"/>
<ellipse cx="-540.4" cy="-13.3" rx="108.5" ry="53.3" fill="#192c23" opacity="0.42"/>
<ellipse cx="722.4" cy="-237.3" rx="139.4" ry="61.1" fill="#192c23" opacity="0.42"/>
<ellipse cx="1232.6" cy="913.9" rx="147.6" ry="75.4" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-623.5" cy="255.4" rx="104.1" ry="30.9" fill="#192c23" opacity="0.42"/>
<ellipse cx="637.9" cy="797.1" rx="124.5" ry="38.3" fill="#192c23" opacity="0.42"/>
<ellipse cx="510.1" cy="-101.3" rx="59.3" ry="43.9" fill="#1e3427" opacity="0.42"/>
<ellipse cx="29.1" cy="197" rx="108.5" ry="51.7" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="-521.9" cy="193.4" rx="53.8" ry="42.4" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="65.5" cy="169.1" rx="127.2" ry="46.3" fill="#1e3427" opacity="0.42"/>
<ellipse cx="356.4" cy="993" rx="144.9" ry="58.5" fill="#1e3427" opacity="0.42"/>
<ellipse cx="1107.8" cy="738.5" rx="127.2" ry="48" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-56.3" cy="168.3" rx="87.1" ry="39.8" fill="#1e3427" opacity="0.42"/>
<ellipse cx="1128.1" cy="211.3" rx="104.9" ry="45.8" fill="#192c23" opacity="0.42"/>
<ellipse cx="-587" cy="31" rx="94" ry="64.4" fill="#1e3427" opacity="0.42"/>
<ellipse cx="1432.6" cy="355.6" rx="58.1" ry="64.7" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="444.8" cy="286.8" rx="110.8" ry="53" fill="#192c23" opacity="0.42"/>
<ellipse cx="-232.8" cy="789" rx="82.7" ry="42.9" fill="#1e3427" opacity="0.42"/>
<ellipse cx="-482" cy="47.4" rx="136.2" ry="40.4" fill="#1e3427" opacity="0.42"/>
<ellipse cx="163.4" cy="423.7" rx="51" ry="32.6" fill="#0e1a15" opacity="0.5"/>
<ellipse cx="120" cy="220" rx="150" ry="60" fill="#75928a" opacity="0.07"/>
<ellipse cx="120" cy="220" rx="90" ry="36" fill="#87a098" opacity="0.07"/>
<ellipse cx="560" cy="420" rx="170" ry="70" fill="#75928a" opacity="0.07"/>
<ellipse cx="560" cy="420" rx="102" ry="42" fill="#87a098" opacity="0.07"/>
<ellipse cx="780" cy="180" rx="140" ry="55" fill="#75928a" opacity="0.07"/>
<ellipse cx="780" cy="180" rx="84" ry="33" fill="#87a098" opacity="0.07"/>
<ellipse cx="300" cy="610" rx="150" ry="50" fill="#75928a" opacity="0.07"/>
<ellipse cx="300" cy="610" rx="90" ry="30" fill="#87a098" opacity="0.07"/>
<ellipse cx="-120" cy="400" rx="130" ry="90" fill="#75928a" opacity="0.07"/>
<ellipse cx="-120" cy="400" rx="78" ry="54" fill="#87a098" opacity="0.07"/>
<ellipse cx="980" cy="520" rx="140" ry="80" fill="#75928a" opacity="0.07"/>
<ellipse cx="980" cy="520" rx="84" ry="48" fill="#87a098" opacity="0.07"/>
<ellipse cx="1291.7" cy="222.3" rx="30" ry="10.9" fill="#516b61" opacity="0.6"/>
<ellipse cx="1289.7" cy="218" rx="30" ry="10.9" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M1273.2 214.7 Q1289.7 207.6 1304.7 214.1" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-414.2" cy="403.2" rx="34.3" ry="11.7" fill="#516b61" opacity="0.6"/>
<ellipse cx="-416.2" cy="398.5" rx="34.3" ry="11.7" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M-435 395.1 Q-416.2 387.5 -399 394.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="196.3" cy="624.3" rx="24.9" ry="8.1" fill="#516b61" opacity="0.6"/>
<ellipse cx="194.3" cy="621" rx="24.9" ry="8.1" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M180.6 618.6 Q194.3 613.3 206.7 618.2" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="27.2" cy="406.6" rx="33.8" ry="11.4" fill="#516b61" opacity="0.6"/>
<ellipse cx="25.2" cy="402" rx="33.8" ry="11.4" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M6.6 398.6 Q25.2 391.2 42.1 398" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="33.7" cy="249.3" rx="20.8" ry="7.2" fill="#516b61" opacity="0.6"/>
<ellipse cx="31.7" cy="246.5" rx="20.8" ry="7.2" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M20.3 244.3 Q31.7 239.6 42.1 243.9" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="114.4" cy="-201.8" rx="34.7" ry="11.2" fill="#516b61" opacity="0.6"/>
<ellipse cx="112.4" cy="-206.2" rx="34.7" ry="11.2" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M93.3 -209.6 Q112.4 -216.8 129.7 -210.1" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-471.5" cy="361" rx="26.6" ry="9.6" fill="#516b61" opacity="0.6"/>
<ellipse cx="-473.5" cy="357.1" rx="26.6" ry="9.6" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M-488.1 354.3 Q-473.5 348.1 -460.2 353.8" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="1089.2" cy="-40" rx="31.8" ry="11.3" fill="#516b61" opacity="0.6"/>
<ellipse cx="1087.2" cy="-44.6" rx="31.8" ry="11.3" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M1069.7 -47.9 Q1087.2 -55.3 1103.1 -48.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="653.4" cy="-75.7" rx="20.2" ry="7.8" fill="#516b61" opacity="0.6"/>
<ellipse cx="651.4" cy="-78.8" rx="20.2" ry="7.8" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M640.3 -81.2 Q651.4 -86.3 661.5 -81.6" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="628.7" cy="3.3" rx="35.3" ry="13.6" fill="#516b61" opacity="0.6"/>
<ellipse cx="626.7" cy="-2.1" rx="35.3" ry="13.6" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M607.3 -6.2 Q626.7 -15 644.3 -6.9" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-38.8" cy="-203.4" rx="21.2" ry="6.3" fill="#516b61" opacity="0.6"/>
<ellipse cx="-40.8" cy="-206" rx="21.2" ry="6.3" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M-52.4 -207.9 Q-40.8 -212 -30.2 -208.2" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="494.5" cy="-71.4" rx="28.4" ry="8.9" fill="#516b61" opacity="0.6"/>
<ellipse cx="492.5" cy="-74.9" rx="28.4" ry="8.9" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M476.9 -77.6 Q492.5 -83.4 506.7 -78.1" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-107.1" cy="273.9" rx="36" ry="14.7" fill="#516b61" opacity="0.6"/>
<ellipse cx="-109.1" cy="268" rx="36" ry="14.7" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M-128.9 263.6 Q-109.1 254 -91.1 262.9" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="746.8" cy="630.5" rx="22.3" ry="8.3" fill="#516b61" opacity="0.6"/>
<ellipse cx="744.8" cy="627.2" rx="22.3" ry="8.3" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M732.6 624.7 Q744.8 619.3 755.9 624.3" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="23.3" cy="594.2" rx="29.9" ry="9.9" fill="#516b61" opacity="0.6"/>
<ellipse cx="21.3" cy="590.2" rx="29.9" ry="9.9" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M4.8 587.2 Q21.3 580.7 36.2 586.7" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-93.5" cy="630.8" rx="23.8" ry="9.2" fill="#516b61" opacity="0.6"/>
<ellipse cx="-95.5" cy="627.1" rx="23.8" ry="9.2" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M-108.6 624.4 Q-95.5 618.4 -83.6 623.9" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="783.5" cy="22.1" rx="34.2" ry="13.1" fill="#516b61" opacity="0.6"/>
<ellipse cx="781.5" cy="16.9" rx="34.2" ry="13.1" fill="#94a39c" stroke="rgba(43,26,16,.55)" stroke-width="1.4"/>
<path d="M762.7 13 Q781.5 4.5 798.6 12.3" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="460.2" cy="346.4" r="1.5" fill="#ffffff" opacity="0.85"/>
<path d="M728.1 350.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M435.2 518.2 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M585.5 429.5 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M197 207.3 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M306.9 397.5 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M97.4 462 H103.4 M100.4 459 V465" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M704 266.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M471.6 204.2 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="636" cy="104.7" r="1" fill="#ffffff" opacity="0.85"/>
<path d="M394.3 311.5 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M94.1 457.9 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="656" cy="220.6" r="1.3" fill="#ffffff" opacity="0.85"/>
<path d="M729.8 401.2 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M781.8 377.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M299.2 337.9 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M751.8 221.3 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="153.6" cy="99.7" r="1.4" fill="#ffffff" opacity="0.85"/>
<circle cx="462.1" cy="112.6" r="1.5" fill="#ffffff" opacity="0.85"/>
<circle cx="754.7" cy="582.8" r="1.5" fill="#ffffff" opacity="0.85"/>
<path d="M508.8 322.9 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M567.1 588.7 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="787.2" cy="262.3" r="1.5" fill="#ffffff" opacity="0.85"/>
<circle cx="112.4" cy="213.1" r="1.4" fill="#ffffff" opacity="0.85"/>
<circle cx="304.8" cy="106.4" r="1.3" fill="#ffffff" opacity="0.85"/>
<path d="M649 58.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="727.8" cy="368" r="1.5" fill="#ffffff" opacity="0.85"/>
<path d="M56.6 327.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="123" cy="602.7" r="1.6" fill="#ffffff" opacity="0.85"/>
<path d="M712.5 559.4 H718.5 M715.5 556.4 V562.4" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M95.9 89.4 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="269.7" cy="284.7" r="1.3" fill="#ffffff" opacity="0.85"/>
<path d="M826.5 218.7 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M249.7 430.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M697.8 110.7 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M323.8 109.2 H329.8 M326.8 106.2 V112.2" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M653.5 443.3 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M165.5 398.7 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M498.3 585.3 H504.3 M501.3 582.3 V588.3" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M466.6 536.1 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M473.1 477 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M426.2 564 H432.2 M429.2 561 V567" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M363.2 309.5 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="125.8" cy="569.5" r="1.5" fill="#ffffff" opacity="0.85"/>
<path d="M238.9 568 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M716.5 204.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M510.4 308.6 H516.4 M513.4 305.6 V311.6" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M257.4 332.1 H263.4 M260.4 329.1 V335.1" fill="none" stroke="#ffd166" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M294.3 316.1 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="156.7" cy="185.9" r="1" fill="#ffffff" opacity="0.85"/>
<path d="M128.8 462.2 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="224.3" cy="292.7" r="1.5" fill="#ffffff" opacity="0.85"/>
<path d="M654.6 561.4 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M617.3 102.5 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M469.1 429.8 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M783 555.7 q4.5 -4 9 0 q4.5 -4 9 0" fill="none" stroke="#29453a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="764.6" cy="266.1" r="1.5" fill="#ffffff" opacity="0.85"/>
<circle cx="960.8" cy="700" r="1.3" fill="#ffffff" opacity="0.9"/>
<path d="M-232.9 226.6 H-226.5 M-229.7 223.4 V229.8" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M320.5 685.3 H326.9 M323.7 682.1 V688.5" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-229.6 -66.2 q1.5 -3.4 3 0 q1.5 -3.8 3 0 q1.5 -3 3 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1244.6 71.7 H1251 M1247.8 68.5 V74.9" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="648.5" cy="707.2" r="1.8" fill="#ffffff" opacity="0.9"/>
<path d="M67.3 642 q2 -4.6 4.1 0 q2 -5.1 4.1 0 q2 -4.1 4.1 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M498.2 17.3 H504.6 M501.4 14.1 V20.5" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1146.4 201.5 q2.1 -4.7 4.1 0 q2.1 -5.2 4.1 0 q2.1 -4.1 4.1 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M357.3 26.3 q1.6 -3.5 3.1 0 q1.6 -3.9 3.1 0 q1.6 -3.1 3.1 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="254.1" cy="653.5" r="1.9" fill="#ffffff" opacity="0.9"/>
<circle cx="646.3" cy="-143.9" r="1.6" fill="#ffffff" opacity="0.9"/>
<path d="M974.8 473.2 H981.2 M978 470 V476.4" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M1269.7 400.7 q1.6 -3.6 3.2 0 q1.6 -4 3.2 0 q1.6 -3.2 3.2 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-219.2 41.4 H-213.2 M-216.2 38.4 V44.4" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-170.4 -34.9 q2.3 -5.3 4.7 0 q2.3 -5.8 4.7 0 q2.3 -4.7 4.7 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="894.4" cy="-131.2" r="1.1" fill="#ffffff" opacity="0.9"/>
<circle cx="-42.6" cy="556.8" r="1.1" fill="#ffffff" opacity="0.9"/>
<circle cx="-370.8" cy="-123.4" r="1.6" fill="#ffffff" opacity="0.9"/>
<path d="M-423.8 613.4 H-417.8 M-420.8 610.4 V616.4" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-246.8 -12.8 q1.9 -4.3 3.8 0 q1.9 -4.8 3.8 0 q1.9 -3.8 3.8 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1285.2 119.7 H1291.6 M1288.4 116.5 V122.9" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-332.3 407.7 q2.1 -4.8 4.3 0 q2.1 -5.3 4.3 0 q2.1 -4.3 4.3 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-53.5 559.7 H-47.1 M-50.3 556.5 V562.9" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="-96.2" cy="696.1" r="1.4" fill="#ffffff" opacity="0.9"/>
<path d="M-73.6 -139 H-67.6 M-70.6 -142 V-136" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-213.8 302.7 H-207.8 M-210.8 299.7 V305.7" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1135.8 -17.5 H1141.8 M1138.8 -20.5 V-14.5" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M180 -65.7 q1.8 -4 3.5 0 q1.8 -4.4 3.5 0 q1.8 -3.5 3.5 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-342.9 111.7 H-336.5 M-339.7 108.5 V114.9" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="1226.2" cy="19" r="1.2" fill="#ffffff" opacity="0.9"/>
<path d="M-166 413.7 q1.7 -3.7 3.3 0 q1.7 -4.2 3.3 0 q1.7 -3.3 3.3 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M736 22.4 q1.7 -3.9 3.5 0 q1.7 -4.3 3.5 0 q1.7 -3.5 3.5 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-428 -70.1 q1.8 -4.1 3.6 0 q1.8 -4.6 3.6 0 q1.8 -3.6 3.6 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-140.2 62.8 H-134.2 M-137.2 59.8 V65.8" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M67 -89.4 H73 M70 -92.4 V-86.4" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1112.5 75.2 q1.6 -3.7 3.3 0 q1.6 -4.1 3.3 0 q1.6 -3.3 3.3 0" fill="none" stroke="#516b61" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M427 -114.9 H433.4 M430.2 -118.1 V-111.7" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-74.5 670 H-68.5 M-71.5 667 V673" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="721.5" cy="-47.5" r="1.4" fill="#ffffff" opacity="0.9"/>
<circle cx="-349.3" cy="93.3" r="2" fill="#ffffff" opacity="0.9"/>
<path d="M1166.5 258 H1172.5 M1169.5 255 V261" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-193.4 60.4 H-187 M-190.2 57.2 V63.6" fill="none" stroke="#ffd166" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M372 287L373.4 287L374.1 293L373 299L372.2 305L372.4 311L371.9 317L370.2 323L369.7 329L371.3 335L373.2 341L373.4 347L372.7 353L372.9 359L373.2 365L371.9 371L529.7 373L528.7 367L528.5 361L528.6 355L527.4 349L525.8 343L525.9 337L527.9 331L529.2 325L528.9 319L528.7 313L529.4 307L529.2 301L527.3 295L525.7 289Z" fill="#2b1a10"/>
<path d="M375.4 287L376.8 287L377.5 293L376.4 299L375.6 305L375.8 311L375.3 317L373.6 323L373.1 329L374.7 335L376.6 341L376.8 347L376.1 353L376.3 359L376.6 365L375.3 371L526.3 373L525.3 367L525.1 361L525.2 355L524 349L522.4 343L522.5 337L524.5 331L525.8 325L525.5 319L525.3 313L526 307L525.8 301L523.9 295L522.3 289Z" fill="#444740"/>
<path d="M464.1 340.9 L483.8 339.4 L486 352.2 L467.4 354.4 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M449 336.7 L472.7 335 L475.3 349.7 L453 352.3 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M472 340.9 L498.9 339.9 L501.9 348.5 L476.5 350 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M412.1 348.2 L432.9 346.6 L435.3 360.2 L415.5 362.6 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M401.3 295.5 L430.4 294.3 L433.6 304.3 L406.2 306 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M382.3 323.4 L414.6 322.2 L418.2 332.3 L387.7 334.1 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M483.3 311.5 L506.1 309.7 L508.7 324.9 L487.1 327.6 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M418.1 306.2 L448.4 304.6 L451.8 318 L423.2 320.4 Z" fill="#383b36" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M436.7 344.5 L463.4 343.4 L466.4 352.8 L441.1 354.5 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M444.2 312.6 L473.1 311.1 L476.3 323.7 L449 326 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M494.9 313.4 L516.7 311.7 L519.2 326.1 L498.5 328.7 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M395.6 343.5 L416.3 341.7 L418.6 357 L399.1 359.7 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M418.5 339.9 L439.8 338.4 L442.2 351.4 L422.1 353.7 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M380.8 339.8 L405.5 338.6 L408.3 348.8 L384.9 350.6 Z" fill="#383b36" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M373 339.6 L404.6 338.4 L408.1 348.9 L378.2 350.7 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M482.8 344.4 L508.4 342.7 L511.3 357.7 L487.1 360.3 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M443.7 300.1 L464.6 298.7 L467 310.8 L447.2 312.9 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M407 342.3 L425.5 341.2 L427.5 350.3 L410.1 351.9 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M477.6 334.6 L500.5 333.5 L503.1 342.6 L481.4 344.3 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M495 312.9 L522.6 311.3 L525.6 324.8 L499.6 327.2 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M473 352.4 L499 351.3 L501.9 360.6 L477.3 362.2 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M424.4 295.3 L447.4 293.5 L450 308.3 L428.2 310.9 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M468.9 297.9 L498.3 296.8 L501.6 306 L473.8 307.6 Z" fill="#5e5f50" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M478.8 307.7 L504.6 306.6 L507.5 315.8 L483.1 317.4 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M456.4 310 L483.7 308.8 L486.7 318.9 L461 320.7 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M500.9 332.5 L524.4 330.9 L527.1 344.5 L504.8 346.8 Z" fill="#515247" stroke="rgba(43,26,16,.55)" stroke-width="1.2" stroke-linejoin="round" opacity="0.9"/>
<path d="M-700 176.2L-640 172.8L-580 172.9L-520 172.2L-460 173.3L-400 176.3L-388 176.7L-376 175.1L-364 173.8L-352 173.4L-340 172.3L-328 170.8L-316 171L-304 172.5L-292 172.8L-280 172.1L-268 172.3L-256 172.7L-244 171.7L-232 170.8L-220 172L-208 173.8L-196 174.4L-184 174.9L-172 176.4L-160 176.8L-148 175.1L-136 173.9L-124 174.2L-112 174.2L-100 173.3L-88 173.6L-76 174.8L-64 174.3L-52 172.5L-40 171.6L-28 171.5L-16 170.6L-4 169.8L8 171.1L20 173.1L32 173.5L44 173.4L56 174.2L68 174.6L80 173.5L92 173L104 174.4L116 175.6L128 175.4L140 175.7L152 176.5L164 175.7L176 173.4L188 172.2L200 172.4L212 171.9L224 171.2L236 172L248 173.3L260 172.8L272 171.5L284 171.6L296 172L308 171.4L320 171.6L321.7 172L324.7 173.8L324.5 175.3L324.3 175.8L324.5 175.9L324.9 180L324.6 176L324.1 188L324.1 200L325.7 212L326.8 224L326 236L325.4 246L327.9 259.6L335.5 273.4L346.7 284.3L360.5 291.7L372.2 294.1L376 294.4L388 293.5L400 291.3L412 290.4L424 290.9L436 290.9L448 290.8L460 292.3L472 294.1L484 294L496 293.2L508 293.5L520 294.1L526.5 293.8L539.3 291.1L553 283.9L564.5 273.4L572.9 259.9L576.1 248.1L576.5 244L576.4 232L575.5 220L575.4 208L574.9 196L572.8 184L571.5 177.7L571.7 174.6L572.8 173.7L574 173.3L574.9 172.7L579.5 171.8L576 172.1L588 172.2L600 173.1L612 172.6L624 170.9L636 170.7L648 171.8L660 172.3L672 172.7L684 174.4L696 176.3L708 176L720 174.9L732 174.9L744 175L756 173.9L768 173.4L780 174.6L792 175.4L804 174.4L816 173.4L828 173.3L840 172.2L852 170.2L864 169.9L876 171.3L888 172.1L900 172.1L912 173.1L924 174.3L936 173.7L948 172.5L960 173L972 174.2L984 174.3L996 174.6L1008 176.2L1020 177.1L1032 175.8L1044 174.3L1056 174L1068 173.3L1080 171.8L1092 171.5L1104 172.9L1116 173.3L1128 172.3L1140 172L1152 172.3L1164 171.4L1176 170.2L1188 171L1200 173L1212 173.9L1224 174.2L1236 175.6L1248 176.4L1260 175.2L1272 173.9L1284 174.3L1296 174.8L1308 174.2L1320 174.2L1380 171.8L1440 173.2L1500 172.3L1560 176.6L1600 172.7L1600 125.6L1560 126.5L1500 129.1L1440 126.7L1380 125.1L1320 124.6L1308 125.7L1296 126L1284 126.9L1272 129L1260 129.8L1248 128.7L1236 127.9L1224 128.2L1212 127.6L1200 126.5L1188 126.9L1176 128.3L1164 128.1L1152 126.7L1140 126.2L1128 125.8L1116 124.2L1104 122.9L1092 123.7L1080 125.2L1068 125.5L1056 125.8L1044 127.2L1032 127.7L1020 126.4L1008 125.9L996 127L984 127.8L972 127.7L960 128.6L948 130.1L936 129.8L924 127.9L912 126.9L900 126.7L888 125.5L876 124.4L864 125.2L852 126.5L840 126L828 125.1L816 125.3L804 125.3L792 124L780 123.8L768 125.6L756 127.2L744 127.5L732 128.2L720 129.5L708 129.2L696 127.5L684 127L672 127.8L660 127.7L648 127.1L636 127.8L624 128.6L612 127.3L600 125.3L588 124.7L576 124.6L572 124.9L559.9 126.5L545 133.3L533.4 145.1L527 160.1L525.9 174.1L526.6 184L526.3 196L526.2 208L527 220L526.9 232L525.8 244L526.1 240.2L525.8 244.6L526.3 245.7L526.5 247.4L525.5 248.8L521.8 249.1L520 248.9L508 249.1L496 249.8L484 248.8L472 246.6L460 245.6L448 246L436 245.7L424 245L412 245.8L400 246.8L388 245.8L376 244.3L380 244.6L376 244.1L375.7 244.4L375.4 244.4L375.6 244.1L375.7 242L375.3 236L373 224L371.4 212L371.6 200L371.7 188L371.2 176L370.9 172.7L369 161.4L363 147.7L352.9 136.2L339.3 129L326.4 127.5L320 127.8L308 128.6L296 127.9L284 127.6L272 127.9L260 126.7L248 124.4L236 123.6L224 124.3L212 124.4L200 124.2L188 125.6L176 127.1L164 126.7L152 125.6L140 126L128 126.7L116 126.4L104 126.8L92 128.8L80 130.1L68 129.4L56 128.6L44 128.6L32 127.6L20 125.6L8 125.1L-4 126.2L-16 126.4L-28 125.7L-40 125.8L-52 126.2L-64 125L-76 123.4L-88 123.7L-100 125L-112 125.5L-124 126.1L-136 128L-148 129.3L-160 128.4L-172 127.5L-184 127.9L-196 127.9L-208 127.1L-220 127.3L-232 128.8L-244 129.1L-256 127.6L-268 126.7L-280 126.4L-292 124.9L-304 123.3L-316 123.6L-328 125.1L-340 125.4L-352 125.3L-364 126.3L-376 126.9L-388 125.8L-400 125L-460 130L-520 126.5L-580 125.4L-640 124.6L-700 128.9Z" fill="#2b1a10"/>
<path d="M-700 173.2L-640 169.8L-580 169.9L-520 169.2L-460 170.3L-400 173.3L-388 173.7L-376 172.1L-364 170.8L-352 170.4L-340 169.3L-328 167.8L-316 168L-304 169.5L-292 169.8L-280 169.1L-268 169.3L-256 169.7L-244 168.7L-232 167.8L-220 169L-208 170.8L-196 171.4L-184 171.9L-172 173.4L-160 173.8L-148 172.1L-136 170.9L-124 171.2L-112 171.2L-100 170.3L-88 170.6L-76 171.8L-64 171.3L-52 169.5L-40 168.6L-28 168.5L-16 167.6L-4 166.8L8 168.1L20 170.1L32 170.5L44 170.4L56 171.2L68 171.6L80 170.5L92 170L104 171.4L116 172.6L128 172.4L140 172.7L152 173.5L164 172.7L176 170.4L188 169.2L200 169.4L212 168.9L224 168.2L236 169L248 170.3L260 169.8L272 168.5L284 168.6L296 169L308 168.4L320 168.6L322 169L325.6 170.9L326.3 172.9L326.7 174.1L327.3 174.9L327.9 179.5L327.6 176L327.1 188L327.1 200L328.7 212L329.8 224L329 236L328.4 245.7L330.7 258.7L337.9 271.7L348.5 281.9L361.4 288.8L372.6 291.2L376 291.4L388 290.5L400 288.3L412 287.4L424 287.9L436 287.9L448 287.8L460 289.3L472 291.1L484 291L496 290.2L508 290.5L520 291.1L526.2 290.8L538.4 288.2L551.2 281.5L562 271.6L570 259L573.2 247.7L573.5 244L573.4 232L572.5 220L572.4 208L571.9 196L569.8 184L568.6 177.5L568.8 173.7L570.4 171.9L572.2 170.8L574 169.8L579 168.8L576 169.1L588 169.2L600 170.1L612 169.6L624 167.9L636 167.7L648 168.8L660 169.3L672 169.7L684 171.4L696 173.3L708 173L720 171.9L732 171.9L744 172L756 170.9L768 170.4L780 171.6L792 172.4L804 171.4L816 170.4L828 170.3L840 169.2L852 167.2L864 166.9L876 168.3L888 169.1L900 169.1L912 170.1L924 171.3L936 170.7L948 169.5L960 170L972 171.2L984 171.3L996 171.6L1008 173.2L1020 174.1L1032 172.8L1044 171.3L1056 171L1068 170.3L1080 168.8L1092 168.5L1104 169.9L1116 170.3L1128 169.3L1140 169L1152 169.3L1164 168.4L1176 167.2L1188 168L1200 170L1212 170.9L1224 171.2L1236 172.6L1248 173.4L1260 172.2L1272 170.9L1284 171.3L1296 171.8L1308 171.2L1320 171.2L1380 168.8L1440 170.2L1500 169.3L1560 173.6L1600 169.7L1600 128.6L1560 129.5L1500 132.1L1440 129.7L1380 128.1L1320 127.6L1308 128.7L1296 129L1284 129.9L1272 132L1260 132.8L1248 131.7L1236 130.9L1224 131.2L1212 130.6L1200 129.5L1188 129.9L1176 131.3L1164 131.1L1152 129.7L1140 129.2L1128 128.8L1116 127.2L1104 125.9L1092 126.7L1080 128.2L1068 128.5L1056 128.8L1044 130.2L1032 130.7L1020 129.4L1008 128.9L996 130L984 130.8L972 130.7L960 131.6L948 133.1L936 132.8L924 130.9L912 129.9L900 129.7L888 128.5L876 127.4L864 128.2L852 129.5L840 129L828 128.1L816 128.3L804 128.3L792 127L780 126.8L768 128.6L756 130.2L744 130.5L732 131.2L720 132.5L708 132.2L696 130.5L684 130L672 130.8L660 130.7L648 130.1L636 130.8L624 131.6L612 130.3L600 128.3L588 127.7L576 127.6L572.5 127.8L560.8 129.3L546.8 135.7L535.8 146.8L529.8 161L528.9 174.3L529.6 184L529.3 196L529.2 208L530 220L529.9 232L528.8 244L529.1 240.7L528.6 245.5L528.8 247.5L528.3 249.9L526.5 251.6L522.1 252.1L520 251.9L508 252.1L496 252.8L484 251.8L472 249.6L460 248.6L448 249L436 248.7L424 248L412 248.8L400 249.8L388 248.8L376 247.3L379.6 247.6L375 247L373.9 246.8L373 246.2L372.7 245.1L372.7 242.2L372.3 236L370 224L368.4 212L368.6 200L368.7 188L368.2 176L367.9 173.2L366.1 162.3L360.6 149.4L351.1 138.6L338.3 131.9L326.1 130.4L320 130.8L308 131.6L296 130.9L284 130.6L272 130.9L260 129.7L248 127.4L236 126.6L224 127.3L212 127.4L200 127.2L188 128.6L176 130.1L164 129.7L152 128.6L140 129L128 129.7L116 129.4L104 129.8L92 131.8L80 133.1L68 132.4L56 131.6L44 131.6L32 130.6L20 128.6L8 128.1L-4 129.2L-16 129.4L-28 128.7L-40 128.8L-52 129.2L-64 128L-76 126.4L-88 126.7L-100 128L-112 128.5L-124 129.1L-136 131L-148 132.3L-160 131.4L-172 130.5L-184 130.9L-196 130.9L-208 130.1L-220 130.3L-232 131.8L-244 132.1L-256 130.6L-268 129.7L-280 129.4L-292 127.9L-304 126.3L-316 126.6L-328 128.1L-340 128.4L-352 128.3L-364 129.3L-376 129.9L-388 128.8L-400 128L-460 133L-520 129.5L-580 128.4L-640 127.6L-700 131.9Z" fill="#7d7254"/>
<path d="M-700 163.4L-580 169L-460 165.2L-388 164.5L-364 167.8L-340 167.6L-316 167.5L-292 165.9L-268 167.9L-244 166.4L-220 165.5L-196 162.2L-172 164.2L-148 164.7L-124 166.4L-100 164.8L-76 166.6L-52 167.7L-28 169.1L-4 166.7L20 165.1L44 164.8L68 165.3L92 164.6L116 162.9L140 164.3L164 166.1L188 168.5L212 166.6L236 167.1L260 166.5L284 168.2L308 165.1L321.7 164.3L331.5 165.7L337.6 173.6L336.5 176.5L334.7 200L334.4 224L334.9 246.1L343.1 267.9L360.2 283.9L375.3 287.8L400 288.3L424 288.5L448 285.4L472 285.2L496 285.3L520.5 285.2L537.4 281.3L556.1 267.3L563.1 246.4L563 232L566.8 208L567 184.5L568 174.2L570.7 168.7L578.8 165.6L588 167L612 167.4L636 167.7L660 164.3L684 163.7L708 163.2L732 165.9L756 164.5L780 165.5L804 165.4L828 169L852 168.1L876 167.4L900 164.7L924 166L948 165.3L972 164.5L996 162.7L1020 164.1L1044 166.5L1068 167.4L1092 166.9L1116 166.3L1140 168.1L1164 167.4L1188 166.3L1212 162.9L1236 164.2L1260 164.3L1284 165.9L1308 163.8L1380 169.5L1500 164.6L1600 167.7L1600 135.1L1500 133.4L1380 133.6L1308 137.5L1284 135.7L1260 134.2L1236 133L1212 134.5L1188 132.6L1164 132.3L1140 131.1L1116 134.9L1092 135.3L1068 136.4L1044 134.2L1020 136.2L996 135.7L972 135.4L948 131.9L924 131.9L900 132.6L876 134L852 133.3L828 133.4L804 135.4L780 137L756 136.9L732 134.1L708 134.1L684 133.6L660 134.3L636 131.3L612 132L588 132.6L573.2 134.8L552.6 143.8L537.3 162.8L535.5 183.5L534.6 208L536.4 232L537.2 241.7L533.4 250.8L526.2 255.1L519.4 254.2L496 251.1L472 252.8L448 253.1L424 253.8L400 252.6L376.6 254.3L375.1 254.8L365.9 251.3L362.1 242.3L364.2 224L364.8 200L366.7 175.3L362.9 160.7L348.1 142.8L326.6 133.7L308 133.3L284 131L260 132.2L236 133.7L212 136.1L188 134.5L164 135.5L140 135.3L116 137.4L92 134.3L68 133.1L44 131.3L20 133.7L-4 132.9L-28 133.2L-52 132.7L-76 135.7L-100 136.9L-124 136.5L-148 134.5L-172 134.2L-196 134.9L-220 133.5L-244 132.1L-268 130.9L-292 133.8L-316 134.6L-340 135.7L-364 134L-388 136.3L-460 132.6L-580 132.9L-700 134.5Z" fill="#c4b690"/>
<ellipse cx="-303.1" cy="151.6" rx="9.2" ry="4.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-245.3" cy="148.3" rx="14.8" ry="7.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-183.3" cy="153.7" rx="16" ry="5.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-127.5" cy="146.7" rx="9.4" ry="4.9" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-60.9" cy="149.5" rx="9.4" ry="7.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-3.3" cy="147.9" rx="17" ry="7.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="59.8" cy="146.8" rx="11.5" ry="7.2" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="114.2" cy="147.9" rx="15.9" ry="4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="177.3" cy="150.3" rx="11.4" ry="5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="237.3" cy="153.1" rx="14.1" ry="6.4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="297.4" cy="149.3" rx="14.1" ry="4.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="336.1" cy="153.7" rx="13.5" ry="4.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="350.9" cy="187.5" rx="13.2" ry="5.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="350" cy="242.6" rx="11.3" ry="5.7" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="376.2" cy="271.6" rx="12.2" ry="5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="426.3" cy="265.7" rx="12.3" ry="6.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="481" cy="266.4" rx="17.9" ry="4.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="532.2" cy="267.6" rx="10.2" ry="4.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="553.9" cy="242.9" rx="9.3" ry="6.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="551.5" cy="186.7" rx="13.7" ry="4.9" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="565.5" cy="154.9" rx="17.6" ry="6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="608.9" cy="151.8" rx="13.5" ry="5.2" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="668.9" cy="149.9" rx="17.9" ry="6.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="729.5" cy="147.3" rx="17.6" ry="4.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="794.3" cy="152.3" rx="14.3" ry="4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="851.5" cy="154.2" rx="9" ry="7.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="912" cy="150.6" rx="13" ry="5.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="973.3" cy="153.6" rx="11.4" ry="5.4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1028" cy="147.8" rx="16.3" ry="6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1094.8" cy="154.8" rx="13.5" ry="6.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1148.6" cy="146.1" rx="13.5" ry="6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1212.3" cy="151.3" rx="12.8" ry="4" fill="#ddd0aa" opacity="0.4"/>
<path d="M-700 533.5L-640 535.4L-580 532.3L-520 532.1L-460 533.1L-400 535.1L-388 534.7L-376 533.5L-364 533.5L-352 534.9L-340 535.1L-328 533.9L-316 533.3L-304 533.1L-292 531.6L-280 529.8L-268 530.2L-256 531.6L-244 532L-232 532.2L-220 533.6L-208 534.5L-196 533.4L-184 532.6L-172 533.5L-160 534.4L-148 534.3L-136 535L-124 536.7L-112 536.9L-100 535.2L-88 534.1L-76 533.9L-64 532.7L-52 531.3L-40 531.8L-28 533.1L-16 533L-4 532.1L8 532.1L20 532.3L32 531L44 530.3L56 531.7L68 533.5L80 534L92 534.6L104 536.1L116 536.3L128 534.7L140 533.9L152 534.5L164 534.6L176 533.9L188 534.4L200 535.5L212 534.7L224 532.7L236 531.9L248 531.7L260 530.6L272 529.9L284 531.3L296 533L308 533.1L320 532.8L326.4 532.9L339.3 531.2L353.3 524.4L364 513.1L370.2 499L372.1 487.5L372.4 484L373.8 472L375.4 460L375.6 448L375.7 436L376.6 424L376.6 418.1L375.7 415.9L374.5 414.9L374.2 413.5L375 412.9L379.6 412.7L376 412.9L388 412.7L400 411.9L412 412.4L424 413.6L436 413L448 411.4L460 411.1L472 411.5L484 411L496 411L508 412.9L520 414.9L521.4 415L524.3 415.2L524.7 415.1L524.7 415.5L524.4 415.9L524.6 420L524.3 416L525.6 428L526.6 440L525.7 452L524.7 464L525.1 476L525.6 485.9L527.8 499.7L534.8 514L546.2 525L560.7 531L572.6 531.6L576 531.8L588 530.6L600 531.1L612 531.1L624 530.8L636 531.9L648 533.6L660 533.6L672 532.5L684 532.6L696 533.4L708 533.1L720 533.1L732 535L744 536.6L756 536.3L768 535.6L780 535.7L792 534.9L804 532.9L816 532L828 532.9L840 533.3L852 532.6L864 532.6L876 533.2L888 532.2L900 530.4L912 530.3L924 531.5L936 531.9L948 532.3L960 534.2L972 535.8L984 535.4L996 534.4L1008 534.6L1020 534.8L1032 534L1044 533.9L1056 535.4L1068 536L1080 534.9L1092 533.9L1104 533.6L1116 532.4L1128 530.4L1140 530.2L1152 531.6L1164 532.1L1176 531.9L1188 532.8L1200 533.7L1212 532.8L1224 531.7L1236 532.5L1248 533.8L1260 534.1L1272 534.6L1284 536.4L1296 537.1L1308 535.8L1320 534.4L1380 533.7L1440 530.9L1500 533.8L1560 534.3L1600 535.3L1600 488.8L1560 486.9L1500 488.2L1440 483.9L1380 486.3L1320 487.5L1308 489.1L1296 489L1284 489L1272 489.6L1260 488.9L1248 486.6L1236 485.3L1224 485.7L1212 485.6L1200 484.9L1188 485.5L1176 486.6L1164 486L1152 484.4L1140 484.2L1128 484.8L1116 484.6L1104 484.7L1092 486.7L1080 488.7L1068 488.8L1056 488.3L1044 488.8L1032 488.6L1020 487.1L1008 486.6L996 487.8L984 488.5L972 487.7L960 487.4L948 487.6L936 486.3L924 484L912 483.4L900 484.3L888 484.4L876 484.4L864 485.9L852 487.3L840 486.8L828 485.8L816 486.2L804 486.9L792 486.6L780 487.1L768 489L756 490.2L744 489.3L732 488.4L720 488.3L708 487.2L696 485.3L684 485L672 486.1L660 486.3L648 485.5L636 485.7L624 486.1L612 484.8L600 483.4L588 483.9L576 485.3L579.9 485.6L575.5 485.6L574.9 485.5L574 485.5L572.4 485.2L570.9 482.3L570.5 476L571.6 464L572.5 452L572.1 440L572.2 428L573 416L572.7 412.4L570.6 400.9L562.9 387.7L551.7 377.9L538.5 371.3L526.3 368.3L520 367.6L508 366.5L496 366.2L484 365L472 363.3L460 363.4L448 365L436 365.6L424 365.4L412 366.2L400 367.1L388 366.3L376 365.2L372.1 365.5L360.4 368L347 376.1L336.8 387.5L330.2 401.1L327.9 414.2L328.3 424L329.8 436L330.2 448L328.5 460L327.1 472L327 484L327.3 480.4L326.6 484.8L325.6 485.1L324.7 485L324.4 485.1L321.5 486.1L320 486.4L308 486.9L296 485.7L284 484.9L272 485L260 484.4L248 483.3L236 484L224 486.2L212 487.3L200 487.4L188 488.3L176 489.1L164 488.1L152 486.8L140 487.3L128 488.2L116 488L104 487.8L92 488.8L80 488.7L68 486.7L56 485L44 484.8L32 484.5L20 483.5L8 484.1L-4 486L-16 486.5L-28 485.7L-40 485.7L-52 486.4L-64 485.9L-76 485.3L-88 486.7L-100 488.7L-112 489.2L-124 489L-136 489.6L-148 489.4L-160 487.5L-172 486L-184 486.3L-196 486.6L-208 485.9L-220 485.9L-232 486.9L-244 486.4L-256 484.6L-268 483.7L-280 484.3L-292 484.3L-304 484.1L-316 485.7L-328 487.9L-340 488.3L-352 487.6L-364 488L-376 488.3L-388 487.3L-400 486.7L-460 488.2L-520 484.8L-580 485L-640 488.4L-700 487.9Z" fill="#2b1a10"/>
<path d="M-700 530.5L-640 532.4L-580 529.3L-520 529.1L-460 530.1L-400 532.1L-388 531.7L-376 530.5L-364 530.5L-352 531.9L-340 532.1L-328 530.9L-316 530.3L-304 530.1L-292 528.6L-280 526.8L-268 527.2L-256 528.6L-244 529L-232 529.2L-220 530.6L-208 531.5L-196 530.4L-184 529.6L-172 530.5L-160 531.4L-148 531.3L-136 532L-124 533.7L-112 533.9L-100 532.2L-88 531.1L-76 530.9L-64 529.7L-52 528.3L-40 528.8L-28 530.1L-16 530L-4 529.1L8 529.1L20 529.3L32 528L44 527.3L56 528.7L68 530.5L80 531L92 531.6L104 533.1L116 533.3L128 531.7L140 530.9L152 531.5L164 531.6L176 530.9L188 531.4L200 532.5L212 531.7L224 529.7L236 528.9L248 528.7L260 527.6L272 526.9L284 528.3L296 530L308 530.1L320 529.8L326.1 529.9L338.4 528.3L351.6 521.9L361.6 511.3L367.4 498.1L369.1 487L369.4 484L370.8 472L372.4 460L372.6 448L372.7 436L373.6 424L373.6 417.9L372.8 415L372 413.1L372.4 411.1L374.1 410L379.1 409.7L376 409.9L388 409.7L400 408.9L412 409.4L424 410.6L436 410L448 408.4L460 408.1L472 408.5L484 408L496 408L508 409.9L520 411.9L521.7 412.1L525.2 412.3L526.4 412.7L527.2 413.7L527.2 415L527.6 419.5L527.3 416L528.6 428L529.6 440L528.7 452L527.7 464L528.1 476L528.5 485.7L530.7 498.7L537.2 512.2L548 522.6L561.6 528.2L573.1 528.6L576 528.8L588 527.6L600 528.1L612 528.1L624 527.8L636 528.9L648 530.6L660 530.6L672 529.5L684 529.6L696 530.4L708 530.1L720 530.1L732 532L744 533.6L756 533.3L768 532.6L780 532.7L792 531.9L804 529.9L816 529L828 529.9L840 530.3L852 529.6L864 529.6L876 530.2L888 529.2L900 527.4L912 527.3L924 528.5L936 528.9L948 529.3L960 531.2L972 532.8L984 532.4L996 531.4L1008 531.6L1020 531.8L1032 531L1044 530.9L1056 532.4L1068 533L1080 531.9L1092 530.9L1104 530.6L1116 529.4L1128 527.4L1140 527.2L1152 528.6L1164 529.1L1176 528.9L1188 529.8L1200 530.7L1212 529.8L1224 528.7L1236 529.5L1248 530.8L1260 531.1L1272 531.6L1284 533.4L1296 534.1L1308 532.8L1320 531.4L1380 530.7L1440 527.9L1500 530.8L1560 531.3L1600 532.3L1600 491.8L1560 489.9L1500 491.2L1440 486.9L1380 489.3L1320 490.5L1308 492.1L1296 492L1284 492L1272 492.6L1260 491.9L1248 489.6L1236 488.3L1224 488.7L1212 488.6L1200 487.9L1188 488.5L1176 489.6L1164 489L1152 487.4L1140 487.2L1128 487.8L1116 487.6L1104 487.7L1092 489.7L1080 491.7L1068 491.8L1056 491.3L1044 491.8L1032 491.6L1020 490.1L1008 489.6L996 490.8L984 491.5L972 490.7L960 490.4L948 490.6L936 489.3L924 487L912 486.4L900 487.3L888 487.4L876 487.4L864 488.9L852 490.3L840 489.8L828 488.8L816 489.2L804 489.9L792 489.6L780 490.1L768 492L756 493.2L744 492.3L732 491.4L720 491.3L708 490.2L696 488.3L684 488L672 489.1L660 489.3L648 488.5L636 488.7L624 489.1L612 487.8L600 486.4L588 486.9L576 488.3L579.4 488.6L574.5 488.5L573.1 488L571.5 487.2L569.6 486.1L567.9 482.6L567.5 476L568.6 464L569.5 452L569.1 440L569.2 428L570 416L569.8 412.9L567.7 401.8L560.5 389.5L549.9 380.3L537.6 374.2L526 371.3L520 370.6L508 369.5L496 369.2L484 368L472 366.3L460 366.4L448 368L436 368.6L424 368.4L412 369.2L400 370.1L388 369.3L376 368.2L372.6 368.5L361.3 370.9L348.7 378.5L339.2 389.3L333 402L330.9 414.5L331.3 424L332.8 436L333.2 448L331.5 460L330.1 472L330 484L330.2 480.9L329.5 485.8L328 486.9L326.5 487.4L325.3 488L321.8 489.1L320 489.4L308 489.9L296 488.7L284 487.9L272 488L260 487.4L248 486.3L236 487L224 489.2L212 490.3L200 490.4L188 491.3L176 492.1L164 491.1L152 489.8L140 490.3L128 491.2L116 491L104 490.8L92 491.8L80 491.7L68 489.7L56 488L44 487.8L32 487.5L20 486.5L8 487.1L-4 489L-16 489.5L-28 488.7L-40 488.7L-52 489.4L-64 488.9L-76 488.3L-88 489.7L-100 491.7L-112 492.2L-124 492L-136 492.6L-148 492.4L-160 490.5L-172 489L-184 489.3L-196 489.6L-208 488.9L-220 488.9L-232 489.9L-244 489.4L-256 487.6L-268 486.7L-280 487.3L-292 487.3L-304 487.1L-316 488.7L-328 490.9L-340 491.3L-352 490.6L-364 491L-376 491.3L-388 490.3L-400 489.7L-460 491.2L-520 487.8L-580 488L-640 491.4L-700 490.9Z" fill="#7d7254"/>
<path d="M-700 526.4L-580 526.2L-460 527.1L-388 525L-364 525L-340 522.7L-316 524.5L-292 525.8L-268 528.6L-244 526.6L-220 527.2L-196 526.5L-172 528.2L-148 525.2L-124 524L-100 522.7L-76 525.2L-52 525.3L-28 525.4L-4 525.3L20 527.5L44 529L68 527.6L92 525.8L116 524.6L140 526L164 524.5L188 523.9L212 522.7L236 526.2L260 526.9L284 528.1L308 525.8L326.7 527L349.6 519.2L364.1 499.9L367.7 484.7L365.8 460L363.7 436L363.1 417.8L365.8 408.6L375.1 405.2L376.6 405.9L400 404.7L424 405.2L448 406L472 408.7L496 408.4L519.4 406.6L526.1 405L532.4 409.9L534.6 418.8L534.9 428L534.1 452L537.3 476.4L538.8 496.7L552.7 516.1L573.4 524.3L588 526.7L612 527.1L636 527.3L660 526L684 528.3L708 527.3L732 526.5L756 522.9L780 524.2L804 524.2L828 525.8L852 523.9L876 525.8L900 527.1L924 529.2L948 527.3L972 526L996 525.5L1020 526L1044 525L1068 522.8L1092 523.5L1116 525.1L1140 527.6L1164 526.3L1188 527L1212 526.8L1236 529L1260 526.1L1284 524.9L1308 522.8L1380 525L1500 526.1L1600 523.7L1600 492L1500 495.5L1380 493.5L1308 492.1L1284 492.9L1260 496.5L1236 495.2L1212 495.7L1188 494.6L1164 496.9L1140 494.9L1116 493.5L1092 491L1068 492.8L1044 493.5L1020 493.7L996 493.1L972 494.7L948 497L924 496.8L900 495.3L876 493.3L852 494.5L828 493.5L804 493L780 490.6L756 493.3L732 494.4L708 496.5L684 494.4L660 495.7L636 495.6L612 496.7L588 493.4L579 493.4L571.4 490.3L568.8 485.6L566.5 475.5L567 452L566.2 428L566.8 412.9L559 390.6L537.8 377.8L520.5 376.2L496 377.2L472 375.9L448 374.3L424 373.8L400 374.7L375.3 372.9L359.7 375.1L340.3 390.1L331.5 413.4L332.3 436L335.3 460L335.4 483.4L336.1 485.6L330.4 492.8L321.5 494.5L308 496.3L284 496L260 496.3L236 492.3L212 492.5L188 492.2L164 494.2L140 492.3L116 493.3L92 494.3L68 497.3L44 496.5L20 495.1L-4 494.1L-28 494.6L-52 494.3L-76 491.9L-100 491.5L-124 492.3L-148 495.4L-172 494.7L-196 495.2L-220 494.6L-244 497.4L-268 495.6L-292 494.6L-316 491.4L-340 493.2L-364 492.9L-388 493.5L-460 496L-580 494.5L-700 495.6Z" fill="#c4b690"/>
<ellipse cx="-303.5" cy="514.8" rx="10" ry="4.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-245.1" cy="513.7" rx="17.4" ry="7.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-184.3" cy="505.2" rx="15.9" ry="5.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-121" cy="511.9" rx="9.5" ry="6.4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-61.1" cy="514.6" rx="13" ry="4.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-2.5" cy="510.7" rx="16.1" ry="4.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="56.8" cy="508.7" rx="14.5" ry="6.2" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="115" cy="506.6" rx="12.5" ry="5.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="173.6" cy="508.2" rx="12.5" ry="7.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="235.7" cy="507.2" rx="11.1" ry="6.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="294.3" cy="513" rx="13.1" ry="4.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="339.9" cy="509" rx="10.3" ry="6.9" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="350.5" cy="474.3" rx="13.6" ry="5.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="352.8" cy="416" rx="10.8" ry="4.4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="372" cy="387.9" rx="16.4" ry="5.7" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="425.2" cy="385.3" rx="16.4" ry="4.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="484.7" cy="390.5" rx="12.6" ry="5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="530.4" cy="393.4" rx="12.4" ry="6.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="548.7" cy="414.3" rx="11.2" ry="5.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="553.1" cy="478.6" rx="13" ry="6.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="570.9" cy="506.3" rx="12.4" ry="6.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="608.1" cy="510.7" rx="9" ry="4.2" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="674.8" cy="514.3" rx="12.4" ry="6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="735" cy="507.4" rx="10.9" ry="6.5" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="790.2" cy="512.1" rx="12.2" ry="4.2" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="855.7" cy="511.5" rx="16.1" ry="7.1" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="912.2" cy="510.1" rx="12.3" ry="5.4" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="974.2" cy="514.1" rx="17.6" ry="4.6" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1034.2" cy="505.6" rx="10" ry="7.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1095.7" cy="511.8" rx="13.6" ry="5.9" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1151.1" cy="510.4" rx="17.7" ry="4.3" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="1209.2" cy="511.1" rx="17" ry="4.8" fill="#ddd0aa" opacity="0.4"/>
<ellipse cx="-268" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -268 145)"/>
<ellipse cx="-177" cy="142.2" rx="2.6" ry="1.6" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="-124" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -124 145)"/>
<ellipse cx="-76" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -76 145)"/>
<ellipse cx="-9.6" cy="143.1" rx="1.8" ry="2.1" fill="#574e3f" opacity="0.9"/>
<ellipse cx="20" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 20 145)"/>
<ellipse cx="68" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 68 145)"/>
<ellipse cx="88.7" cy="149.4" rx="2.5" ry="1.3" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="116" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 116 145)"/>
<ellipse cx="140" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 140 155)"/>
<ellipse cx="157.6" cy="148.2" rx="2.7" ry="2.2" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="260.9" cy="152.2" rx="3.4" ry="1.5" fill="#574e3f" opacity="0.9"/>
<ellipse cx="284" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 284 155)"/>
<ellipse cx="308" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 308 145)"/>
<ellipse cx="323.2" cy="154.9" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(9 323.2 154.9)"/>
<ellipse cx="342.8" cy="151.4" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(45 342.8 151.4)"/>
<ellipse cx="337.7" cy="169.7" rx="5.6" ry="3.1" fill="#94a39c" opacity="0.9"/>
<ellipse cx="355" cy="176" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(90 355 176)"/>
<ellipse cx="348" cy="197.1" rx="6.2" ry="3.1" fill="#94a39c" opacity="0.9"/>
<ellipse cx="355.9" cy="228.7" rx="1.8" ry="1.9" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="359.1" cy="254.1" rx="2.2" ry="2" fill="#574e3f" opacity="0.9"/>
<ellipse cx="353.3" cy="264" rx="2.4" ry="1.8" fill="#574e3f" opacity="0.9"/>
<ellipse cx="365.4" cy="266.7" rx="2.8" ry="1.7" fill="#574e3f" opacity="0.9"/>
<ellipse cx="365.6" cy="278.5" rx="4.4" ry="2.8" fill="#94a39c" opacity="0.9"/>
<ellipse cx="448" cy="275" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 448 275)"/>
<ellipse cx="472" cy="265" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 472 265)"/>
<ellipse cx="495.7" cy="272" rx="2.2" ry="1.6" fill="#574e3f" opacity="0.9"/>
<ellipse cx="535.3" cy="275.6" rx="3" ry="1.8" fill="#574e3f" opacity="0.9"/>
<ellipse cx="556.8" cy="264.1" rx="6.8" ry="3.4" fill="#94a39c" opacity="0.9"/>
<ellipse cx="558.8" cy="247.3" rx="1.9" ry="2.3" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="559.8" cy="233.6" rx="2" ry="1.4" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="555.7" cy="170.2" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-63 555.7 170.2)"/>
<ellipse cx="558.4" cy="150.5" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-27 558.4 150.5)"/>
<ellipse cx="576" cy="152.9" rx="2.7" ry="1.4" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="581.1" cy="154.9" rx="2.9" ry="1.8" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="612" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 612 155)"/>
<ellipse cx="636" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 636 145)"/>
<ellipse cx="684" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 684 145)"/>
<ellipse cx="708" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 708 155)"/>
<ellipse cx="732" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 732 145)"/>
<ellipse cx="756" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 756 155)"/>
<ellipse cx="804" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 804 155)"/>
<ellipse cx="821.4" cy="150" rx="2.6" ry="2.1" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="852" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 852 155)"/>
<ellipse cx="906.6" cy="150.4" rx="1.9" ry="2.2" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="923.9" cy="141.6" rx="6.4" ry="2.5" fill="#94a39c" opacity="0.9"/>
<ellipse cx="948" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 948 155)"/>
<ellipse cx="962.8" cy="159.3" rx="1.9" ry="2.2" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="1043.3" cy="141.9" rx="2.5" ry="1.9" fill="#574e3f" opacity="0.9"/>
<ellipse cx="1068" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1068 145)"/>
<ellipse cx="1092" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1092 155)"/>
<ellipse cx="1140" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1140 155)"/>
<ellipse cx="1188" cy="155" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1188 155)"/>
<ellipse cx="1212" cy="145" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1212 145)"/>
<ellipse cx="-319.9" cy="521.9" rx="4.8" ry="2.1" fill="#94a39c" opacity="0.9"/>
<ellipse cx="-268" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -268 505)"/>
<ellipse cx="-239.6" cy="518.7" rx="3.2" ry="1.5" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="-196" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -196 515)"/>
<ellipse cx="-102.1" cy="510.3" rx="2.6" ry="1.6" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="-76" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -76 505)"/>
<ellipse cx="-52" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -52 515)"/>
<ellipse cx="-28" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 -28 505)"/>
<ellipse cx="0.4" cy="513.3" rx="5.1" ry="3.2" fill="#94a39c" opacity="0.9"/>
<ellipse cx="20" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 20 505)"/>
<ellipse cx="68" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 68 505)"/>
<ellipse cx="92" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 92 515)"/>
<ellipse cx="212" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 212 505)"/>
<ellipse cx="236" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 236 515)"/>
<ellipse cx="308" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 308 505)"/>
<ellipse cx="338.9" cy="511.6" rx="2.7" ry="1.4" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="353.7" cy="492.8" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-81 353.7 492.8)"/>
<ellipse cx="338.5" cy="491.1" rx="4" ry="2.9" fill="#94a39c" opacity="0.9"/>
<ellipse cx="355" cy="460" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-90 355 460)"/>
<ellipse cx="343" cy="426.1" rx="2.6" ry="1.6" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="351.4" cy="397.2" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-45 351.4 397.2)"/>
<ellipse cx="368.7" cy="396.2" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(-9 368.7 396.2)"/>
<ellipse cx="376" cy="385" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 376 385)"/>
<ellipse cx="400" cy="395" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 400 395)"/>
<ellipse cx="434.4" cy="401" rx="4.8" ry="2.2" fill="#94a39c" opacity="0.9"/>
<ellipse cx="452.2" cy="399.8" rx="1.9" ry="1.9" fill="#574e3f" opacity="0.9"/>
<ellipse cx="486.8" cy="400.9" rx="2.6" ry="1.4" fill="#574e3f" opacity="0.9"/>
<ellipse cx="514.4" cy="382.5" rx="2.6" ry="2" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="529.8" cy="395.7" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(27 529.8 395.7)"/>
<ellipse cx="541.3" cy="408" rx="2.4" ry="1.3" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="555" cy="476" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(90 555 476)"/>
<ellipse cx="576" cy="510" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 576 510)"/>
<ellipse cx="585.1" cy="515.8" rx="1.8" ry="1.6" fill="#574e3f" opacity="0.9"/>
<ellipse cx="612" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 612 515)"/>
<ellipse cx="636" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 636 505)"/>
<ellipse cx="660" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 660 515)"/>
<ellipse cx="708" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 708 515)"/>
<ellipse cx="742.6" cy="519.4" rx="2.1" ry="2" fill="#574e3f" opacity="0.9"/>
<ellipse cx="756" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 756 515)"/>
<ellipse cx="832.5" cy="504" rx="2.9" ry="2" fill="#574e3f" opacity="0.9"/>
<ellipse cx="900" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 900 515)"/>
<ellipse cx="924" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 924 505)"/>
<ellipse cx="948" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 948 515)"/>
<ellipse cx="996" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 996 515)"/>
<ellipse cx="1065.6" cy="519.1" rx="3.2" ry="1.6" fill="#574e3f" opacity="0.9"/>
<ellipse cx="1092" cy="515" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1092 515)"/>
<ellipse cx="1107.4" cy="512.5" rx="2" ry="2.3" fill="#ddd0aa" opacity="0.9"/>
<ellipse cx="1164" cy="505" rx="3.2" ry="1.8" fill="#7d7254" opacity="0.55" transform="rotate(0 1164 505)"/>
<ellipse cx="1189.1" cy="510.2" rx="2.9" ry="2" fill="#574e3f" opacity="0.9"/>
<ellipse cx="1208.3" cy="506" rx="6.1" ry="2.1" fill="#94a39c" opacity="0.9"/>
<ellipse cx="30" cy="150" rx="52" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="30" cy="150" rx="32.2" ry="10" fill="#f6e2a8" opacity="0.32"/>
<ellipse cx="870" cy="150" rx="52" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="870" cy="150" rx="32.2" ry="10" fill="#f6e2a8" opacity="0.32"/>
<ellipse cx="30" cy="490" rx="52" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="30" cy="490" rx="32.2" ry="10" fill="#f6e2a8" opacity="0.32"/>
<ellipse cx="870" cy="490" rx="52" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="870" cy="490" rx="32.2" ry="10" fill="#f6e2a8" opacity="0.32"/>
<ellipse cx="430" cy="270" rx="64" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="430" cy="270" rx="39.7" ry="10" fill="#f6e2a8" opacity="0.32"/>
<ellipse cx="470" cy="390" rx="64" ry="15" fill="#f6e2a8" opacity="0.28"/>
<ellipse cx="470" cy="390" rx="39.7" ry="10" fill="#f6e2a8" opacity="0.32"/>
<path d="M-421.8 -84.6 Q-423.4 -102.6 -421.2 -120.6 L-341.4 -120.6 Q-339.4 -102.6 -340.8 -84.6 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-365.1 -86.1 L-342.6 -86.1 Q-340.6 -102.6 -342 -119.6 L-365.1 -119.6 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="-414.8" y="-110.1" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-387.8" y="-110.1" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-360.8" y="-110.1" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-428.8 -117.6 Q-407.3 -135.6 -379.8 -149.6 Q-353.8 -135.6 -333.8 -117.6 Q-381.3 -112.6 -428.8 -117.6 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-379.8 -148.6 Q-354.8 -134.6 -335.3 -118.1 Q-377.3 -114.6 -379.8 -115.6 Z" fill="#382b1e"/>
<path d="M-379.8 -151.1 L-408.3 -131 Q-399.7 -124 -392.6 -128.5 Q-383.8 -122 -375.8 -128 Q-363.8 -122 -358.5 -128.5 Q-352.2 -125 -353.2 -131 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-175.9 -84.5 Q-177 -100 -175.3 -115.5 L-107.5 -115.5 Q-105 -100 -106.9 -84.5 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-127.6 -86 L-108.7 -86 Q-106.7 -100 -108.1 -114.5 L-127.6 -114.5 Z" fill="#334632" opacity="0.75"/>
<rect x="-165.2" y="-106.5" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-130.7" y="-106.5" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-182.9 -112.5 Q-164.2 -132 -139.6 -147.5 Q-116.7 -132 -99.9 -112.5 Q-141.4 -107.5 -182.9 -112.5 Z" fill="#244737" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-139.6 -146.5 Q-117.7 -131 -101.4 -113 Q-137.4 -109.5 -139.6 -110.5 Z" fill="#183328"/>
<path d="M-139.6 -149 L-164.7 -127.2 Q-157.2 -120.2 -150.9 -124.7 Q-143.6 -118.2 -135.6 -124.2 Q-125.8 -118.2 -121.2 -124.7 Q-115.6 -121.2 -116.6 -127.2 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1024.2 -84.4 Q1022.9 -104.4 1024.8 -124.4 L1099.6 -124.4 Q1101.3 -104.4 1100.2 -84.4 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1077.4 -85.9 L1098.4 -85.9 Q1100.4 -104.4 1099 -123.4 L1077.4 -123.4 Z" fill="#34414a" opacity="0.75"/>
<rect x="1030.3" y="-112.8" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1055.7" y="-112.8" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1081" y="-112.8" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1017.2 -121.4 Q1035.9 -142.4 1060.6 -159.4 Q1086.9 -142.4 1107.2 -121.4 Q1062.2 -116.4 1017.2 -121.4 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1060.6 -158.4 Q1085.9 -141.4 1105.7 -121.9 Q1066.2 -118.4 1060.6 -119.4 Z" fill="#382b1e"/>
<path d="M1060.6 -160.9 L1035.4 -137.4 Q1043 -130.4 1049.3 -134.9 Q1056.6 -128.4 1064.6 -134.4 Q1076.8 -128.4 1082.2 -134.9 Q1088.6 -131.4 1087.6 -137.4 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-289.9 -84.4 Q-291.8 -104.9 -289.3 -125.4 L-220.5 -125.4 Q-218 -104.9 -219.9 -84.4 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-240.9 -85.9 L-221.7 -85.9 Q-219.7 -104.9 -221.1 -124.4 L-240.9 -124.4 Z" fill="#34414a" opacity="0.75"/>
<rect x="-278.9" y="-113.4" width="13" height="17" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-243.9" y="-113.4" width="13" height="17" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-296.9 -122.4 Q-277.4 -142.9 -252 -159.4 Q-229.4 -142.9 -212.9 -122.4 Q-254.9 -117.4 -296.9 -122.4 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-252 -158.4 Q-230.4 -141.9 -214.4 -122.9 Q-250.9 -119.4 -252 -120.4 Z" fill="#382b1e"/>
<path d="M-252 -160.9 L-278 -138 Q-270.2 -131 -263.7 -135.5 Q-256 -129 -248 -135 Q-238.4 -129 -233.8 -135.5 Q-228.3 -132 -229.3 -138 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M67.7 -79.8 Q66.5 -98.3 68.3 -116.8 L143.1 -116.8 Q144.7 -98.3 143.7 -79.8 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M120.9 -81.3 L141.9 -81.3 Q143.9 -98.3 142.5 -115.8 L120.9 -115.8 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="73.8" y="-106.1" width="13" height="15.5" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="99.2" y="-106.1" width="13" height="15.5" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="124.5" y="-106.1" width="13" height="15.5" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M60.7 -113.8 Q79 -132.8 103.3 -147.8 Q130 -132.8 150.7 -113.8 Q105.7 -108.8 60.7 -113.8 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M103.3 -146.8 Q129 -131.8 149.2 -114.3 Q109.7 -110.8 103.3 -111.8 Z" fill="#272733"/>
<path d="M103.3 -149.3 L78.6 -128.1 Q86 -121.1 92.2 -125.6 Q99.3 -119.1 107.3 -125.1 Q119.8 -119.1 125.3 -125.6 Q131.8 -122.1 130.8 -128.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M660.5 -78.7 Q659 -98.7 661.1 -118.7 L737.9 -118.7 Q739.6 -98.7 738.5 -78.7 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M715.1 -80.2 L736.7 -80.2 Q738.7 -98.7 737.3 -117.7 L715.1 -117.7 Z" fill="#412d3f" opacity="0.75"/>
<rect x="667" y="-107.1" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="693" y="-107.1" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="719" y="-107.1" width="13" height="16.8" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M653.5 -115.7 Q672.2 -135.7 696.8 -151.7 Q724.2 -135.7 745.5 -115.7 Q699.5 -110.7 653.5 -115.7 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M696.8 -150.7 Q723.2 -134.7 744 -116.2 Q703.5 -112.7 696.8 -113.7 Z" fill="#272733"/>
<path d="M696.8 -153.2 L671.7 -130.8 Q679.2 -123.8 685.5 -128.3 Q692.8 -121.8 700.8 -127.8 Q713.8 -121.8 719.4 -128.3 Q726.1 -124.8 725.1 -130.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1176.7" cy="-76.9" rx="22.8" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="1166.3" y="-95.6" width="9.3" height="18.7" fill="#50381f" stroke="#2b1a10" stroke-width="2.6"/><path d="M1170.5 -139.2L1193.3 -93.5H1147.7Z" fill="#133226" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1170.5 -139.2L1181.9 -116.4Q1176.2 -120.5 1170.5 -115.3Q1164.8 -120.5 1159.1 -116.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M1170.5 -157.9L1189.2 -118.4H1151.8Z" fill="#194333" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1170.5 -157.9L1182.7 -131.9Q1176.6 -136.1 1170.5 -130.9Q1164.4 -136.1 1158.2 -131.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M1170.5 -170.3L1184 -139.2H1157Z" fill="#245944" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1170.5 -170.3L1176.8 -155.8Q1173.6 -160 1170.5 -154.8Q1167.4 -160 1164.2 -155.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<path d="M1163.2 -101.8Q1176.2 -99.1 1189.2 -101.8" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1171.9" cy="-98.2" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="1171.9" cy="-98.2" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="1171.9" cy="-98.2" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="1180.5" cy="-98.2" r="5.2" fill="#ff5a4a" opacity="0.17"/>
<circle cx="1180.5" cy="-98.2" r="3.4" fill="#ff5a4a" opacity="0.2"/>
<circle cx="1180.5" cy="-98.2" r="2" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1167.4 -118.4Q1176.2 -117 1185 -118.4" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1176.2" cy="-115.3" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="1176.2" cy="-115.3" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="1176.2" cy="-115.3" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="-196.2" cy="-9" rx="48.5" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-197.1" cy="-6.4" rx="54.4" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-197.1" cy="-6.4" rx="39.2" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-197.1" cy="-6.4" rx="26.1" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-197.1" cy="-6.4" rx="14.1" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-184.4" y="-74.3" width="10" height="21.9" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-179.4" cy="-74.3" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-231.1 -11.4 Q-232.5 -27.9 -230.5 -44.4 L-163.7 -44.4 Q-161.5 -27.9 -163.1 -11.4 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-183.5 -12.9 L-164.9 -12.9 Q-162.9 -27.9 -164.3 -43.4 L-183.5 -43.4 Z" fill="#34414a" opacity="0.75"/>
<rect x="-230.1" y="-15.9" width="66" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-228.1 -13.4 V-43.4M-197.1 -13.4 V-43.4M-166.1 -13.4 V-43.4" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-214.1" cy="-27.9" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-214.1" cy="-27.9" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-214.1" cy="-27.9" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-220.6" y="-34.8" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-219.4" y="-27.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-214.1 -33.8 V-22 M-219.6 -28.6 H-208.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-214.1" cy="-35.3" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-180.1" cy="-27.9" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-180.1" cy="-27.9" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-180.1" cy="-27.9" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-186.6" y="-34.8" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-185.4" y="-27.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-180.1 -33.8 V-22 M-185.6 -28.6 H-174.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-180.1" cy="-35.3" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-238.1 -41.4 Q-219.4 -59.4 -194.7 -73.4 Q-172.4 -59.4 -156.1 -41.4 Q-197.1 -36.4 -238.1 -41.4 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-194.7 -72.4 Q-173.4 -58.4 -157.6 -41.9 Q-193.1 -38.4 -194.7 -39.4 Z" fill="#382b1e"/>
<path d="M-194.7 -74.9 L-219.9 -54.9 Q-212.3 -47.9 -206 -52.4 Q-198.7 -45.9 -190.7 -51.9 Q-181.3 -45.9 -176.8 -52.4 Q-171.3 -48.9 -172.3 -54.9 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-233.1" cy="-41.9" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-161.1" cy="-41.9" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-226.1 -39.9 L-224.1 -33.3 L-222.1 -39.9 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-205.9 -39.9 L-203.9 -33.5 L-201.9 -39.9 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-174.1 -39.9 L-172.1 -32.5 L-170.1 -39.9 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="274.8" cy="-8.8" rx="59.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="275.1" cy="-6.2" rx="67.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="275.1" cy="-6.2" rx="48.4" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="275.1" cy="-6.2" rx="32.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="275.1" cy="-6.2" rx="17.5" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="291.9" y="-77.1" width="10" height="25.1" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="296.9" cy="-77.1" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M233.1 -11.2 Q231.5 -26.7 233.7 -42.2 L316.5 -42.2 Q318.5 -26.7 317.1 -11.2 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M291.9 -12.7 L315.3 -12.7 Q317.3 -26.7 315.9 -41.2 L291.9 -41.2 Z" fill="#412d3f" opacity="0.75"/>
<rect x="234.1" y="-15.7" width="82" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M236.1 -13.2 V-41.2M275.1 -13.2 V-41.2M314.1 -13.2 V-41.2" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="240.6" y="-33.2" width="13" height="13" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M247.1 -32.2 V-21.2 M241.6 -27.3 H252.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="247.1" cy="-33.7" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M268.1 -11.2 V-24.4 Q268.1 -30.4 275.1 -30.4 Q282.1 -30.4 282.1 -24.4 V-11.2 Z" fill="#244737" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="278.7" cy="-19.3" r="1.4" fill="#ffd166"/>
<ellipse cx="275.1" cy="-23.1" rx="4.6" ry="4.2" fill="none" stroke="#2b1a10" stroke-width="5.6"/>
<ellipse cx="275.1" cy="-23.1" rx="4.6" ry="4.2" fill="none" stroke="#256d46" stroke-width="3.2"/>
<circle cx="275.1" cy="-18.9" r="1.8" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="303.1" cy="-26.7" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="303.1" cy="-26.7" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="303.1" cy="-26.7" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="296.6" y="-33.2" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="297.8" y="-26" width="10.6" height="4.7" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M303.1 -32.2 V-21.2 M297.6 -27.3 H308.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="303.1" cy="-33.7" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M226.1 -39.2 Q249.1 -60.7 278.2 -78.2 Q304.1 -60.7 324.1 -39.2 Q275.1 -34.2 226.1 -39.2 Z" fill="#244737" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M278.2 -77.2 Q303.1 -59.7 322.6 -39.7 Q279.1 -36.2 278.2 -37.2 Z" fill="#183328"/>
<path d="M278.2 -79.7 L248 -55.6 Q257 -48.6 264.6 -53.1 Q274.2 -46.6 282.2 -52.6 Q294.2 -46.6 299.5 -53.1 Q305.8 -49.6 304.8 -55.6 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="231.1" cy="-39.7" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="319.1" cy="-39.7" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M238.1 -37.7 L240.1 -29.9 L242.1 -37.7 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M264.7 -37.7 L266.7 -31.2 L268.7 -37.7 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M306.1 -37.7 L308.1 -29.6 L310.1 -37.7 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="638.8" cy="-7.7" rx="56.3" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="638.7" cy="-5.1" rx="63.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="638.7" cy="-5.1" rx="45.5" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="638.7" cy="-5.1" rx="30.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="638.7" cy="-5.1" rx="16.4" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="654.2" y="-85.3" width="10" height="24.6" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="659.2" cy="-85.3" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M599.2 -10.1 Q598.1 -30.6 599.8 -51.1 L677.6 -51.1 Q680 -30.6 678.2 -10.1 Z" fill="#663840" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M654.5 -11.6 L676.4 -11.6 Q678.4 -30.6 677 -50.1 L654.5 -50.1 Z" fill="#46272f" opacity="0.75"/>
<rect x="600.2" y="-14.6" width="77" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M602.2 -12.1 V-50.1M638.7 -12.1 V-50.1M675.2 -12.1 V-50.1" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="612.4" cy="-30.6" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="612.4" cy="-30.6" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="612.4" cy="-30.6" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="605.9" y="-39.1" width="13" height="17" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="607.1" y="-29.8" width="10.6" height="6.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M612.4 -38.1 V-23.1 M606.9 -31.5 H617.9" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="612.4" cy="-39.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M631.7 -10.1 V-29.5 Q631.7 -35.5 638.7 -35.5 Q645.7 -35.5 645.7 -29.5 V-10.1 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="642.3" cy="-20.8" r="1.4" fill="#ffd166"/>
<circle cx="665" cy="-30.6" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="665" cy="-30.6" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="665" cy="-30.6" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="658.5" y="-39.1" width="13" height="17" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="659.7" y="-29.8" width="10.6" height="6.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M665 -38.1 V-23.1 M659.5 -31.5 H670.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="665" cy="-39.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M592.2 -48.1 Q611 -69.1 635.7 -86.1 Q663.5 -69.1 685.2 -48.1 Q638.7 -43.1 592.2 -48.1 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M635.7 -85.1 Q662.5 -68.1 683.7 -48.6 Q642.7 -45.1 635.7 -46.1 Z" fill="#382b1e"/>
<path d="M635.7 -87.6 L610.5 -64.1 Q618.1 -57.1 624.4 -61.6 Q631.7 -55.1 639.7 -61.1 Q653 -55.1 658.7 -61.6 Q665.4 -58.1 664.4 -64.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="597.2" cy="-48.6" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="680.2" cy="-48.6" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M604.2 -46.6 L606.2 -39.7 L608.2 -46.6 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M628.8 -46.6 L630.8 -40.9 L632.8 -46.6 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M667.2 -46.6 L669.2 -40.8 L671.2 -46.6 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1125.7" cy="-6.4" rx="56.3" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="1125.5" cy="-3.8" rx="63.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="1125.5" cy="-3.8" rx="45.5" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="1125.5" cy="-3.8" rx="30.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="1125.5" cy="-3.8" rx="16.4" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="1141.1" y="-69.9" width="10" height="21.5" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1146.1" cy="-69.9" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M1086 -8.8 Q1084.8 -24.8 1086.6 -40.8 L1164.4 -40.8 Q1166.4 -24.8 1165 -8.8 Z" fill="#385e46" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1141.3 -10.3 L1163.2 -10.3 Q1165.2 -24.8 1163.8 -39.8 L1141.3 -39.8 Z" fill="#284735" opacity="0.75"/>
<rect x="1087" y="-13.3" width="77" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M1089 -10.8 V-39.8M1125.5 -10.8 V-39.8M1162 -10.8 V-39.8" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="1099.2" cy="-24.8" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1099.2" cy="-24.8" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1099.2" cy="-24.8" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1092.7" y="-31.5" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1093.9" y="-24.1" width="10.6" height="4.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1099.2 -30.5 V-19.1 M1093.7 -25.4 H1104.7" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1099.2" cy="-32" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1118.5 -8.8 V-22.6 Q1118.5 -28.6 1125.5 -28.6 Q1132.5 -28.6 1132.5 -22.6 V-8.8 Z" fill="#723b29" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="1129.1" cy="-17.1" r="1.4" fill="#ffd166"/>
<ellipse cx="1125.5" cy="-21.1" rx="4.6" ry="4.2" fill="none" stroke="#2b1a10" stroke-width="5.6"/>
<ellipse cx="1125.5" cy="-21.1" rx="4.6" ry="4.2" fill="none" stroke="#256d46" stroke-width="3.2"/>
<circle cx="1125.5" cy="-16.9" r="1.8" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1151.9" cy="-24.8" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1151.9" cy="-24.8" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1151.9" cy="-24.8" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1145.4" y="-31.5" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1146.6" y="-24.1" width="10.6" height="4.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1151.9 -30.5 V-19.1 M1146.4 -25.4 H1157.4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1151.9" cy="-32" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1079 -37.8 Q1097.3 -55.3 1121.6 -68.8 Q1149.8 -55.3 1172 -37.8 Q1125.5 -32.8 1079 -37.8 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1121.6 -67.8 Q1148.8 -54.3 1170.5 -38.3 Q1129.5 -34.8 1121.6 -35.8 Z" fill="#4f271c"/>
<path d="M1121.6 -70.3 L1096.9 -50.8 Q1104.3 -43.8 1110.5 -48.3 Q1117.6 -41.8 1125.6 -47.8 Q1139.2 -41.8 1145 -48.3 Q1151.9 -44.8 1150.9 -50.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1084" cy="-38.3" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1167" cy="-38.3" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1091 -36.3 L1093 -30.1 L1095 -36.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1115.6 -36.3 L1117.6 -28.8 L1119.6 -36.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1154 -36.3 L1156 -28.2 L1158 -36.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1235.8" cy="-8.1" rx="23.8" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="1225" y="-27.6" width="9.7" height="19.4" fill="#50381f" stroke="#2b1a10" stroke-width="2.7"/><path d="M1229.4 -73L1253.1 -25.4H1205.6Z" fill="#133226" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1229.4 -73L1241.2 -49.2Q1235.3 -53.5 1229.4 -48.1Q1223.4 -53.5 1217.5 -49.2Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M1229.4 -92.4L1248.8 -51.4H1209.9Z" fill="#194333" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1229.4 -92.4L1242.1 -65.4Q1235.7 -69.7 1229.4 -64.3Q1223 -69.7 1216.6 -65.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M1229.4 -105.4L1243.4 -73H1215.3Z" fill="#245944" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1229.4 -105.4L1235.9 -90.3Q1232.6 -94.6 1229.4 -89.2Q1226.1 -94.6 1222.8 -90.3Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="408.9" cy="-5.4" rx="47.1" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="407.8" cy="-2.8" rx="52.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="407.8" cy="-2.8" rx="38" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="407.8" cy="-2.8" rx="25.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="407.8" cy="-2.8" rx="13.7" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="420" y="-74.7" width="10" height="21.9" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="425" cy="-74.7" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M374.8 -7.8 Q372.9 -26.3 375.4 -44.8 L440.2 -44.8 Q441.9 -26.3 440.8 -7.8 Z" fill="#385e46" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M421 -9.3 L439 -9.3 Q441 -26.3 439.6 -43.8 L421 -43.8 Z" fill="#284735" opacity="0.75"/>
<rect x="375.8" y="-12.3" width="64" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M377.8 -9.8 V-43.8M407.8 -9.8 V-43.8M437.8 -9.8 V-43.8" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="391.3" cy="-26.3" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="391.3" cy="-26.3" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="391.3" cy="-26.3" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="384.8" y="-34.1" width="13" height="15.5" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="386" y="-25.5" width="10.6" height="5.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M391.3 -33.1 V-19.5 M385.8 -27.1 H396.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="391.3" cy="-34.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="424.3" cy="-26.3" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="424.3" cy="-26.3" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="424.3" cy="-26.3" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="417.8" y="-34.1" width="13" height="15.5" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="419" y="-25.5" width="10.6" height="5.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M424.3 -33.1 V-19.5 M418.8 -27.1 H429.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="424.3" cy="-34.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M367.8 -41.8 Q386 -59.8 410.2 -73.8 Q432 -59.8 447.8 -41.8 Q407.8 -36.8 367.8 -41.8 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M410.2 -72.8 Q431 -58.8 446.3 -42.3 Q411.8 -38.8 410.2 -39.8 Z" fill="#382b1e"/>
<path d="M410.2 -75.3 L385.6 -55.2 Q393 -48.2 399.1 -52.7 Q406.2 -46.2 414.2 -52.2 Q423.3 -46.2 427.7 -52.7 Q433 -49.2 432 -55.2 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="372.8" cy="-42.3" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="442.8" cy="-42.3" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M379.8 -40.3 L381.8 -33 L383.8 -40.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M399.2 -40.3 L401.2 -32.5 L403.2 -40.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M429.8 -40.3 L431.8 -34 L433.8 -40.3 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="154.5" cy="-7.2" rx="23.7" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="143.7" y="-26.6" width="9.7" height="19.4" fill="#50381f" stroke="#2b1a10" stroke-width="2.7"/><path d="M148 -71.8L171.7 -24.4H124.3Z" fill="#133226" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M148 -71.8L159.9 -48.1Q153.9 -52.4 148 -47Q142.1 -52.4 136.2 -48.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M148 -91.2L167.4 -50.3H128.6Z" fill="#194333" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M148 -91.2L160.7 -64.3Q154.4 -68.6 148 -63.2Q141.7 -68.6 135.3 -64.3Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M148 -104.1L162 -71.8H134Z" fill="#245944" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M148 -104.1L154.6 -89.1Q151.3 -93.4 148 -88Q144.8 -93.4 141.5 -89.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="880.6" cy="-4.6" rx="54.2" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="880.2" cy="-2" rx="60.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="880.2" cy="-2" rx="43.8" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="880.2" cy="-2" rx="29.2" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="880.2" cy="-2" rx="15.8" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="895" y="-76.2" width="10" height="24.6" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="900" cy="-76.2" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M842.2 -7 Q841.2 -24.5 842.8 -42 L917.6 -42 Q919.4 -24.5 918.2 -7 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M895.4 -8.5 L916.4 -8.5 Q918.4 -24.5 917 -41 L895.4 -41 Z" fill="#34414a" opacity="0.75"/>
<rect x="843.2" y="-11.5" width="74" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M845.2 -9 V-41M880.2 -9 V-41M915.2 -9 V-41" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="848.4" y="-31.8" width="13" height="14.7" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M854.9 -30.8 V-18.1 M849.4 -25.2 H860.4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="854.9" cy="-32.3" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M873.2 -7 V-22.7 Q873.2 -28.7 880.2 -28.7 Q887.2 -28.7 887.2 -22.7 V-7 Z" fill="#383744" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="883.8" cy="-16.1" r="1.4" fill="#ffd166"/>
<rect x="899" y="-31.8" width="13" height="14.7" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M905.5 -30.8 V-18.1 M900 -25.2 H911" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="905.5" cy="-32.3" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M835.2 -39 Q856.2 -60 883.3 -77 Q907.2 -60 925.2 -39 Q880.2 -34 835.2 -39 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M883.3 -76 Q906.2 -59 923.7 -39.5 Q884.2 -36 883.3 -37 Z" fill="#272733"/>
<path d="M883.3 -78.5 L855.4 -55 Q863.8 -48 870.7 -52.5 Q879.3 -46 887.3 -52 Q897.9 -46 902.7 -52.5 Q908.6 -49 907.6 -55 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="840.2" cy="-39.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="920.2" cy="-39.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M847.2 -37.5 L849.2 -31.2 L851.2 -37.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M870.6 -37.5 L872.6 -31.3 L874.6 -37.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M907.2 -37.5 L909.2 -32 L911.2 -37.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="100" cy="48" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="100" cy="48" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="100" cy="48" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="100" cy="48" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M96.8 4.4 L76 49 L124 49 L103.2 4.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="100" cy="4.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="100" cy="4.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="100" cy="4.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="100" cy="-2" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="100" cy="46" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="97.6" y="4.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M92 4.4L95.2 -8.4H104.8L108 4.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M93.6 -8.4L100 -14.8L106.4 -8.4Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M100 -6.8V2.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="100" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="100" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="95.8" cy="19.2" r="1.3" fill="#9e3a3a"/>
<circle cx="103.6" cy="22.2" r="1.3" fill="#9e3a3a"/>
<circle cx="100.6" cy="15.9" r="1.2" fill="#ffd166"/>
<path d="M96 24.9 L100 22.8 L104 24.9 L100 26.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="300" cy="48" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="300" cy="48" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="300" cy="48" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="300" cy="48" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M296.8 4.4 L276 49 L324 49 L303.2 4.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="300" cy="4.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="300" cy="4.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="300" cy="4.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="300" cy="-2" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="300" cy="46" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="297.6" y="4.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M292 4.4L295.2 -8.4H304.8L308 4.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M293.6 -8.4L300 -14.8L306.4 -8.4Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M300 -6.8V2.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="300" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="300" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="295.8" cy="19.2" r="1.3" fill="#9e3a3a"/>
<circle cx="303.6" cy="22.2" r="1.3" fill="#9e3a3a"/>
<circle cx="300.6" cy="15.9" r="1.2" fill="#ffd166"/>
<path d="M296 24.9 L300 22.8 L304 24.9 L300 26.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="500" cy="48" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="500" cy="48" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="500" cy="48" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="500" cy="48" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M496.8 4.4 L476 49 L524 49 L503.2 4.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="500" cy="4.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="500" cy="4.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="500" cy="4.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="500" cy="-2" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="500" cy="46" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="497.6" y="4.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M492 4.4L495.2 -8.4H504.8L508 4.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M493.6 -8.4L500 -14.8L506.4 -8.4Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M500 -6.8V2.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="500" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="500" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="495.8" cy="19.2" r="1.3" fill="#9e3a3a"/>
<circle cx="503.6" cy="22.2" r="1.3" fill="#9e3a3a"/>
<circle cx="500.6" cy="15.9" r="1.2" fill="#ffd166"/>
<path d="M496 24.9 L500 22.8 L504 24.9 L500 26.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="700" cy="48" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="700" cy="48" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="700" cy="48" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="700" cy="48" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M696.8 4.4 L676 49 L724 49 L703.2 4.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="700" cy="4.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="700" cy="4.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="700" cy="4.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="700" cy="-2" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="700" cy="46" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="697.6" y="4.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M692 4.4L695.2 -8.4H704.8L708 4.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M693.6 -8.4L700 -14.8L706.4 -8.4Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M700 -6.8V2.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="700" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="700" cy="20.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="695.8" cy="19.2" r="1.3" fill="#9e3a3a"/>
<circle cx="703.6" cy="22.2" r="1.3" fill="#9e3a3a"/>
<circle cx="700.6" cy="15.9" r="1.2" fill="#ffd166"/>
<path d="M696 24.9 L700 22.8 L704 24.9 L700 26.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="160.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="160" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="160" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="160" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="160" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="139" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="176.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="142" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="137" y="32" width="46" height="14" rx="2" fill="#66472a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M139 39 H181 M152.3 32 V46 M167.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="145.7" cy="26.5" r="4.6" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="144.3" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="154.3" cy="26.5" r="4.6" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="152.9" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="162.8" cy="26.5" r="4.6" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="161.4" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="171.5" cy="26.5" r="4.6" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="170.1" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<path d="M139 0 L146 0 L142 15 Q137.5 22 133 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M146 0 L153 0 L151 15 Q146.5 22 142 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M153 0 L160 0 L160 15 Q155.5 22 151 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M160 0 L167 0 L169 15 Q164.5 22 160 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M167 0 L174 0 L178 15 Q173.5 22 169 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M174 0 L181 0 L187 15 Q182.5 22 178 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M133 15 L139 0 H181 L187 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M138 1 Q146.2 -8 155.4 -3 Q164.6 -9 173.8 -3 Q179.6 -6 182 1 Q160 6 138 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="137.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="146.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="155.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="164.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="173.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="182.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="230.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="230" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="230" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="230" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="230" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="209" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="246.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="212" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="207" y="32" width="46" height="14" rx="2" fill="#5b472f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M209 39 H251 M222.3 32 V46 M237.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="211.7" y="23" width="8" height="8.5" rx="1" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M215.7 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="220.3" y="23" width="8" height="8.5" rx="1" fill="#385a9f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M224.3 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="228.8" y="23" width="8" height="8.5" rx="1" fill="#256d46" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M232.8 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="237.5" y="23" width="8" height="8.5" rx="1" fill="#7c572f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M241.5 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M209 0 L216 0 L212 15 Q207.5 22 203 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M216 0 L223 0 L221 15 Q216.5 22 212 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M223 0 L230 0 L230 15 Q225.5 22 221 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M230 0 L237 0 L239 15 Q234.5 22 230 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M237 0 L244 0 L248 15 Q243.5 22 239 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M244 0 L251 0 L257 15 Q252.5 22 248 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M203 15 L209 0 H251 L257 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208 1 Q216.2 -8 225.4 -3 Q234.6 -9 243.8 -3 Q249.6 -6 252 1 Q230 6 208 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="207.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="216.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="225.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="234.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="243.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="252.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="360.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="360" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="360" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="360" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="360" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="339" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="376.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="342" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="337" y="32" width="46" height="14" rx="2" fill="#7c572f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M339 39 H381 M352.3 32 V46 M367.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M345.7 31 C337.7 25 341.7 19 345.7 23 C349.7 19 353.7 25 345.7 31 Z" fill="#664220" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M342.7 25 Q345.7 27.5 348.7 25" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M354.3 31 C346.3 25 350.3 19 354.3 23 C358.3 19 362.3 25 354.3 31 Z" fill="#936a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M351.3 25 Q354.3 27.5 357.3 25" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M362.8 31 C354.8 25 358.8 19 362.8 23 C366.8 19 370.8 25 362.8 31 Z" fill="#664220" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M359.8 25 Q362.8 27.5 365.8 25" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M371.5 31 C363.5 25 367.5 19 371.5 23 C375.5 19 379.5 25 371.5 31 Z" fill="#936a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M368.5 25 Q371.5 27.5 374.5 25" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M339 0 L346 0 L342 15 Q337.5 22 333 15 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M346 0 L353 0 L351 15 Q346.5 22 342 15 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M353 0 L360 0 L360 15 Q355.5 22 351 15 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M360 0 L367 0 L369 15 Q364.5 22 360 15 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M367 0 L374 0 L378 15 Q373.5 22 369 15 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M374 0 L381 0 L387 15 Q382.5 22 378 15 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M333 15 L339 0 H381 L387 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M338 1 Q346.2 -8 355.4 -3 Q364.6 -9 373.8 -3 Q379.6 -6 382 1 Q360 6 338 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="337.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="346.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="355.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="364.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="373.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="382.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="430.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="430" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="430" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="430" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="430" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="409" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="446.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="412" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="407" y="32" width="46" height="14" rx="2" fill="#66472a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M409 39 H451 M422.3 32 V46 M437.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="415.7" cy="26.5" r="4.6" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="414.3" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="424.3" cy="26.5" r="4.6" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="422.9" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="432.8" cy="26.5" r="4.6" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="431.4" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="441.5" cy="26.5" r="4.6" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="440.1" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<path d="M409 0 L416 0 L412 15 Q407.5 22 403 15 Z" fill="#385e46" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M416 0 L423 0 L421 15 Q416.5 22 412 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M423 0 L430 0 L430 15 Q425.5 22 421 15 Z" fill="#385e46" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M430 0 L437 0 L439 15 Q434.5 22 430 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M437 0 L444 0 L448 15 Q443.5 22 439 15 Z" fill="#385e46" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M444 0 L451 0 L457 15 Q452.5 22 448 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M403 15 L409 0 H451 L457 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 1 Q416.2 -8 425.4 -3 Q434.6 -9 443.8 -3 Q449.6 -6 452 1 Q430 6 408 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="407.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="416.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="425.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="434.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="443.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="452.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="560.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="560" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="560" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="560" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="560" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="539" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="576.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="542" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="537" y="32" width="46" height="14" rx="2" fill="#4f3b3a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M539 39 H581 M552.3 32 V46 M567.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="542.1" y="22" width="7.2" height="9.6" rx="1.8" fill="#baa28f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M549.1 25 q4 0 4 3 t-4 3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="543.3" y="22" width="4.8" height="3" rx="1" fill="#73282f"/>
<rect x="550.7" y="22" width="7.2" height="9.6" rx="1.8" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M557.7 25 q4 0 4 3 t-4 3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="551.9" y="22" width="4.8" height="3" rx="1" fill="#73282f"/>
<rect x="559.2" y="22" width="7.2" height="9.6" rx="1.8" fill="#baa28f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M566.2 25 q4 0 4 3 t-4 3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="560.4" y="22" width="4.8" height="3" rx="1" fill="#73282f"/>
<rect x="567.9" y="22" width="7.2" height="9.6" rx="1.8" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M574.9 25 q4 0 4 3 t-4 3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="569.1" y="22" width="4.8" height="3" rx="1" fill="#73282f"/>
<rect x="540" y="4" width="0" height="0" fill="none"/>
<path d="M539 0 L546 0 L542 15 Q537.5 22 533 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M546 0 L553 0 L551 15 Q546.5 22 542 15 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M553 0 L560 0 L560 15 Q555.5 22 551 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M560 0 L567 0 L569 15 Q564.5 22 560 15 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M567 0 L574 0 L578 15 Q573.5 22 569 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M574 0 L581 0 L587 15 Q582.5 22 578 15 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M533 15 L539 0 H581 L587 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M538 1 Q546.2 -8 555.4 -3 Q564.6 -9 573.8 -3 Q579.6 -6 582 1 Q560 6 538 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="572.5" cy="-11" r="3.4" fill="#aab4af" opacity="0.9"/>
<circle cx="576.5" cy="-18" r="4.4" fill="#aab4af" opacity="0.75"/>
<circle cx="573.5" cy="-26" r="5.2" fill="#72867e" opacity="0.6"/>
<circle cx="537.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="546.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="555.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="564.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="573.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="582.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="630.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="630" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="630" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="630" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="630" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="609" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="646.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="612" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="607" y="32" width="46" height="14" rx="2" fill="#66472a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M609 39 H651 M622.3 32 V46 M637.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="611.7" y="23" width="8" height="8.5" rx="1" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M615.7 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="620.3" y="23" width="8" height="8.5" rx="1" fill="#385a9f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M624.3 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="628.8" y="23" width="8" height="8.5" rx="1" fill="#256d46" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M632.8 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="637.5" y="23" width="8" height="8.5" rx="1" fill="#7c572f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M641.5 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M609 0 L616 0 L612 15 Q607.5 22 603 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M616 0 L623 0 L621 15 Q616.5 22 612 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M623 0 L630 0 L630 15 Q625.5 22 621 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M630 0 L637 0 L639 15 Q634.5 22 630 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M637 0 L644 0 L648 15 Q643.5 22 639 15 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M644 0 L651 0 L657 15 Q652.5 22 648 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M603 15 L609 0 H651 L657 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M608 1 Q616.2 -8 625.4 -3 Q634.6 -9 643.8 -3 Q649.6 -6 652 1 Q630 6 608 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="607.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="616.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="625.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="634.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="643.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="652.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="765.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="765" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="765" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="765" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="765" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="744" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="781.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="747" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="742" y="32" width="46" height="14" rx="2" fill="#66472a" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M744 39 H786 M757.3 32 V46 M772.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="750.7" cy="26.5" r="4.6" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="749.3" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="759.3" cy="26.5" r="4.6" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="757.9" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="767.8" cy="26.5" r="4.6" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="766.4" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<circle cx="776.5" cy="26.5" r="4.6" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="775.1" cy="25" r="1.2" fill="#aab4af" opacity="0.8"/>
<path d="M744 0 L751 0 L747 15 Q742.5 22 738 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M751 0 L758 0 L756 15 Q751.5 22 747 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M758 0 L765 0 L765 15 Q760.5 22 756 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M765 0 L772 0 L774 15 Q769.5 22 765 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M772 0 L779 0 L783 15 Q778.5 22 774 15 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M779 0 L786 0 L792 15 Q787.5 22 783 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M738 15 L744 0 H786 L792 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M743 1 Q751.2 -8 760.4 -3 Q769.6 -9 778.8 -3 Q784.6 -6 787 1 Q765 6 743 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="742.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="751.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="760.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="769.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="778.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="787.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="835.4" cy="48.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="835" cy="50" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="835" cy="50" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="835" cy="50" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="835" cy="50" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="814" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="851.5" y="13" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="817" y="18" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="812" y="32" width="46" height="14" rx="2" fill="#5b472f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M814 39 H856 M827.3 32 V46 M842.7 32 V46" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="816.7" y="23" width="8" height="8.5" rx="1" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M820.7 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="825.3" y="23" width="8" height="8.5" rx="1" fill="#385a9f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M829.3 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="833.8" y="23" width="8" height="8.5" rx="1" fill="#256d46" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M837.8 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="842.5" y="23" width="8" height="8.5" rx="1" fill="#7c572f" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M846.5 23 V31.5" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M814 0 L821 0 L817 15 Q812.5 22 808 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M821 0 L828 0 L826 15 Q821.5 22 817 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M828 0 L835 0 L835 15 Q830.5 22 826 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M835 0 L842 0 L844 15 Q839.5 22 835 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M842 0 L849 0 L853 15 Q848.5 22 844 15 Z" fill="#475e44" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M849 0 L856 0 L862 15 Q857.5 22 853 15 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M808 15 L814 0 H856 L862 15" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M813 1 Q821.2 -8 830.4 -3 Q839.6 -9 848.8 -3 Q854.6 -6 857 1 Q835 6 813 1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="812.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="821.5" cy="18.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="830.5" cy="18.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="839.5" cy="18.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="848.5" cy="18.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="857.5" cy="18.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="40" cy="46" rx="13.6" ry="3.1" fill="rgba(20,30,40,.35)"/><rect x="33.8" y="34.8" width="5.6" height="11.2" fill="#50381f" stroke="#2b1a10" stroke-width="1.6"/><path d="M36.3 8.8L49.9 36.1H22.6Z" fill="#133226" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M36.3 8.8L43.1 22.4Q39.7 20 36.3 23.1Q32.9 20 29.5 22.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M36.3 -2.4L47.4 21.2H25.1Z" fill="#194333" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M36.3 -2.4L43.6 13.1Q39.9 10.7 36.3 13.8Q32.6 10.7 29 13.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M36.3 -9.8L44.3 8.8H28.2Z" fill="#245944" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M36.3 -9.8L40.1 -1.1Q38.1 -3.6 36.3 -0.5Q34.4 -3.6 32.5 -1.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M31.9 31.1Q39.7 32.1 47.4 31.1" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="39.7" cy="34" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="39.7" cy="34" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="39.7" cy="34" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M34.4 21.2Q39.7 21.7 45 21.2" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="39.7" cy="23.9" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="39.7" cy="23.9" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="39.7" cy="23.9" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="860" cy="46" rx="13.6" ry="3.1" fill="rgba(20,30,40,.35)"/><rect x="853.8" y="34.8" width="5.6" height="11.2" fill="#50381f" stroke="#2b1a10" stroke-width="1.6"/><path d="M856.3 8.8L869.9 36.1H842.6Z" fill="#133226" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M856.3 8.8L863.1 22.4Q859.7 20 856.3 23.1Q852.9 20 849.5 22.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M856.3 -2.4L867.4 21.2H845.1Z" fill="#194333" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M856.3 -2.4L863.6 13.1Q859.9 10.7 856.3 13.8Q852.6 10.7 849 13.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><path d="M856.3 -9.8L864.3 8.8H848.2Z" fill="#245944" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M856.3 -9.8L860.1 -1.1Q858.1 -3.6 856.3 -0.5Q854.4 -3.6 852.5 -1.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-299.6 61.6 Q-301.5 46.1 -299 30.6 L-212.2 30.6 Q-209.8 46.1 -211.6 61.6 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-238 60.1 L-213.4 60.1 Q-211.4 46.1 -212.8 31.6 L-238 31.6 Z" fill="#334632" opacity="0.75"/>
<rect x="-291.4" y="39.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-262.1" y="39.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-232.7" y="39.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-306.6 33.6 Q-282.3 15.1 -252.1 0.6 Q-225.3 15.1 -204.6 33.6 Q-255.6 38.6 -306.6 33.6 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-252.1 1.6 Q-226.3 16.1 -206.1 33.1 Q-251.6 36.6 -252.1 35.6 Z" fill="#382b1e"/>
<path d="M-252.1 -0.9 L-283.7 19.8 Q-274.2 26.8 -266.3 22.3 Q-256.1 28.8 -248.1 22.8 Q-235.6 28.8 -230.1 22.3 Q-223.5 25.8 -224.5 19.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1141.3 62.5 Q1139.6 44.5 1141.9 26.5 L1214.7 26.5 Q1216.5 44.5 1215.3 62.5 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1193.1 61 L1213.5 61 Q1215.5 44.5 1214.1 27.5 L1193.1 27.5 Z" fill="#34414a" opacity="0.75"/>
<rect x="1153.3" y="37" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1190.3" y="37" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1134.3 29.5 Q1153.7 11.5 1179.1 -2.5 Q1203.7 11.5 1222.3 29.5 Q1178.3 34.5 1134.3 29.5 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1179.1 -1.5 Q1202.7 12.5 1220.8 29 Q1182.3 32.5 1179.1 31.5 Z" fill="#4f271c"/>
<path d="M1179.1 -4 L1153.1 16.1 Q1160.9 23.1 1167.4 18.6 Q1175.1 25.1 1183.1 19.1 Q1194.1 25.1 1199.1 18.6 Q1205.1 22.1 1204.1 16.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1063.4" cy="114.4" rx="44.2" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="1062" cy="117" rx="49.6" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="1062" cy="117" rx="35.7" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="1062" cy="117" rx="23.8" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="1062" cy="117" rx="12.9" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="1073.1" y="54.3" width="10" height="20.6" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1078.1" cy="54.3" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M1031 112 Q1029.2 97 1031.6 82 L1092.4 82 Q1094.4 97 1093 112 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1074.4 110.5 L1091.2 110.5 Q1093.2 97 1091.8 83 L1074.4 83 Z" fill="#412d3f" opacity="0.75"/>
<rect x="1032" y="107.5" width="60" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M1034 110 V83M1062 110 V83M1090 110 V83" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="1046.5" cy="97" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1046.5" cy="97" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1046.5" cy="97" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1040" y="90.7" width="13" height="12.6" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1041.2" y="97.6" width="10.6" height="4.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1046.5 91.7 V102.3 M1041 96.4 H1052" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1046.5" cy="90.2" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="1077.5" cy="97" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1077.5" cy="97" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1077.5" cy="97" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1071" y="90.7" width="13" height="12.6" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1072.2" y="97.6" width="10.6" height="4.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1077.5 91.7 V102.3 M1072 96.4 H1083" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1077.5" cy="90.2" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1024 85 Q1040.4 68.5 1062.9 56 Q1084.4 68.5 1100 85 Q1062 90 1024 85 Z" fill="#244737" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1062.9 57 Q1083.4 69.5 1098.5 84.5 Q1066 88 1062.9 87 Z" fill="#183328"/>
<path d="M1062.9 54.5 L1040.3 72.8 Q1047.1 79.8 1052.7 75.3 Q1058.9 81.8 1066.9 75.8 Q1075.8 81.8 1080.1 75.3 Q1085.4 78.8 1084.4 72.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1029" cy="84.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1095" cy="84.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1036 86.5 L1038 93.2 L1040 86.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1053.8 86.5 L1055.8 92.2 L1057.8 86.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1082 86.5 L1084 93.7 L1086 86.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-34.2" cy="116.4" rx="39.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-36" cy="119" rx="44.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-36" cy="119" rx="32.3" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-36" cy="119" rx="21.5" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-36" cy="119" rx="11.6" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-26.4" y="59.7" width="10" height="19.7" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-21.4" cy="59.7" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-64 114 Q-65.1 100 -63.4 86 L-8.6 86 Q-6.6 100 -8 114 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-24.8 112.5 L-9.8 112.5 Q-7.8 100 -9.2 87 L-24.8 87 Z" fill="#334632" opacity="0.75"/>
<rect x="-63" y="109.5" width="54" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-61 112 V87M-36 112 V87M-11 112 V87" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-50" cy="100" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-50" cy="100" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-50" cy="100" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-56.5" y="94.1" width="13" height="11.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-55.3" y="100.6" width="10.6" height="4.1" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-50 95.1 V104.9 M-55.5 99.4 H-44.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-50" cy="93.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-22" cy="100" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-22" cy="100" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-22" cy="100" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-28.5" y="94.1" width="13" height="11.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-27.3" y="100.6" width="10.6" height="4.1" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-22 95.1 V104.9 M-27.5 99.4 H-16.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-22" cy="93.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-71 89 Q-57.3 73.5 -37.7 62 Q-16.3 73.5 -1 89 Q-36 94 -71 89 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-37.7 63 Q-17.3 74.5 -2.5 88.5 Q-32 92 -37.7 91 Z" fill="#272733"/>
<path d="M-37.7 60.5 L-57 77.7 Q-51.2 84.7 -46.4 80.2 Q-41.7 86.7 -33.7 80.7 Q-24.9 86.7 -20.7 80.2 Q-15.4 83.7 -16.4 77.7 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-66" cy="88.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-6" cy="88.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-59 90.5 L-57 97 L-55 90.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-43.6 90.5 L-41.6 96.6 L-39.6 90.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-19 90.5 L-17 98.1 L-15 90.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-130.2" cy="118.4" rx="59.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-130" cy="121" rx="67.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-130" cy="121" rx="48.4" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-130" cy="121" rx="32.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-130" cy="121" rx="17.5" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-113.2" y="49.4" width="10" height="22.4" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-108.2" cy="49.4" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-172 116 Q-173.2 98 -171.4 80 L-88.6 80 Q-86.4 98 -88 116 Z" fill="#663840" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-113.2 114.5 L-89.8 114.5 Q-87.8 98 -89.2 81 L-113.2 81 Z" fill="#46272f" opacity="0.75"/>
<rect x="-171" y="111.5" width="82" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-169 114 V81M-130 114 V81M-91 114 V81" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-158" cy="98" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-158" cy="98" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-158" cy="98" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-164.5" y="90.4" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-163.3" y="98.8" width="10.6" height="5.6" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-158 91.4 V104.6 M-163.5 97.2 H-152.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-158" cy="89.9" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-137 116 V99.7 Q-137 93.7 -130 93.7 Q-123 93.7 -123 99.7 V116 Z" fill="#723b29" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="-126.4" cy="106.6" r="1.4" fill="#ffd166"/>
<ellipse cx="-130" cy="102.2" rx="4.6" ry="4.2" fill="none" stroke="#2b1a10" stroke-width="5.6"/>
<ellipse cx="-130" cy="102.2" rx="4.6" ry="4.2" fill="none" stroke="#256d46" stroke-width="3.2"/>
<circle cx="-130" cy="106.4" r="1.8" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="-102" cy="98" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-102" cy="98" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-102" cy="98" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-108.5" y="90.4" width="13" height="15.1" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-107.3" y="98.8" width="10.6" height="5.6" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-102 91.4 V104.6 M-107.5 97.2 H-96.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-102" cy="89.9" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-179 83 Q-156.6 64.5 -128.1 50 Q-101.6 64.5 -81 83 Q-130 88 -179 83 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-128.1 51 Q-102.6 65.5 -82.5 82.5 Q-126 86 -128.1 85 Z" fill="#4f271c"/>
<path d="M-128.1 48.5 L-157.6 69.1 Q-148.8 76.1 -141.4 71.6 Q-132.1 78.1 -124.1 72.1 Q-111.7 78.1 -106.3 71.6 Q-99.8 75.1 -100.8 69.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-174" cy="82.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-86" cy="82.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-167 84.5 L-165 90.1 L-163 84.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-140.4 84.5 L-138.4 92.1 L-136.4 84.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-99 84.5 L-97 90 L-95 84.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="22" cy="118" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="22" cy="118" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="22" cy="118" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="22" cy="118" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M18.8 74.4 L-2 119 L46 119 L25.2 74.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="22" cy="74.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="22" cy="74.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="22" cy="74.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="22" cy="68" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="22" cy="116" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="19.6" y="74.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M14 74.4L17.2 61.6H26.8L30 74.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M15.6 61.6L22 55.2L28.4 61.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M22 63.2V72.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="22" cy="90.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="22" cy="90.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="17.8" cy="89.2" r="1.3" fill="#9e3a3a"/>
<circle cx="25.6" cy="92.2" r="1.3" fill="#9e3a3a"/>
<circle cx="22.6" cy="85.9" r="1.2" fill="#ffd166"/>
<path d="M18 94.9 L22 92.8 L26 94.9 L22 96.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="878" cy="118" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="878" cy="118" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="878" cy="118" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="878" cy="118" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M874.8 74.4 L854 119 L902 119 L881.2 74.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="878" cy="74.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="878" cy="74.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="878" cy="74.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="878" cy="68" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="878" cy="116" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="875.6" y="74.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M870 74.4L873.2 61.6H882.8L886 74.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M871.6 61.6L878 55.2L884.4 61.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M878 63.2V72.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="878" cy="90.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="878" cy="90.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="873.8" cy="89.2" r="1.3" fill="#9e3a3a"/>
<circle cx="881.6" cy="92.2" r="1.3" fill="#9e3a3a"/>
<circle cx="878.6" cy="85.9" r="1.2" fill="#ffd166"/>
<path d="M874 94.9 L878 92.8 L882 94.9 L878 96.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="963.9" cy="126.6" rx="39.1" ry="5" fill="rgba(4,10,8,.5)"/>
<path d="M940 124 Q939 85 943 46 L981 46 Q985 85 984 124 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M968 122.5 L982.5 122.5 Q983.5 85 981 47 L968 47 Z" fill="#5b3e21" opacity="0.75"/>
<path d="M942 98 H982 M942 72 H982" fill="none" stroke="rgba(43,26,16,.5)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M955 124 V112 Q955 103 962 103 Q969 103 969 112 V124 Z" fill="#723b29" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="962" cy="78" r="12" fill="#94a39c" stroke="#2b1a10" stroke-width="3"/>
<circle cx="962" cy="78" r="8.6" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M962 78 V72 M962 78 L966.4 80.5" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M955 58 V51 Q955 45 962 45 Q969 45 969 51 V58 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M962 46 V56" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M935 49 Q950 20.4 965 -6 Q974 20.4 989 49 Q962 54 935 49 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M965 -5 Q974 20.4 987.5 48.5 Q966 52 965 51 Z" fill="#4f271c"/>
<path d="M965 -7 L957 14 Q962 21 966 15 Q970 21 973 14 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="940" cy="48.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="984" cy="48.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M965 -6 V-17" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="965" cy="-18" r="3.6" fill="#ffd166" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="22" cy="242" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="22" cy="242" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="22" cy="242" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="22" cy="242" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M18.8 198.4 L-2 243 L46 243 L25.2 198.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="22" cy="198.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="22" cy="198.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="22" cy="198.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="22" cy="192" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="22" cy="240" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="19.6" y="198.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M14 198.4L17.2 185.6H26.8L30 198.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M15.6 185.6L22 179.2L28.4 185.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M22 187.2V196.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="22" cy="214.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="22" cy="214.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="17.8" cy="213.2" r="1.3" fill="#9e3a3a"/>
<circle cx="25.6" cy="216.2" r="1.3" fill="#9e3a3a"/>
<circle cx="22.6" cy="209.9" r="1.2" fill="#ffd166"/>
<path d="M18 218.9 L22 216.8 L26 218.9 L22 220.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-59.6" cy="268.4" rx="34.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-60" cy="270" rx="41.4" ry="8" fill="#ffb347" opacity="0.06"/>
<ellipse cx="-60" cy="270" rx="29.8" ry="5.8" fill="#ffb347" opacity="0.08"/>
<ellipse cx="-60" cy="270" rx="19.9" ry="3.8" fill="#ffb347" opacity="0.1"/>
<ellipse cx="-60" cy="270" rx="10.8" ry="2.1" fill="#ffb347" opacity="0.13"/>
<rect x="-81" y="233" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="-43.5" y="233" width="4.5" height="33" rx="1" fill="#5b3e21" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<rect x="-78" y="238" width="36" height="17" rx="1" fill="#2d243a"/>
<rect x="-83" y="252" width="46" height="14" rx="2" fill="#7c572f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-81 259 H-39 M-67.7 252 V266 M-52.3 252 V266" fill="none" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M-74.3 251 C-82.3 245 -78.3 239 -74.3 243 C-70.3 239 -66.3 245 -74.3 251 Z" fill="#664220" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-77.3 245 Q-74.3 247.5 -71.3 245" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-65.7 251 C-73.7 245 -69.7 239 -65.7 243 C-61.7 239 -57.7 245 -65.7 251 Z" fill="#936a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-68.7 245 Q-65.7 247.5 -62.7 245" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-57.2 251 C-65.2 245 -61.2 239 -57.2 243 C-53.2 239 -49.2 245 -57.2 251 Z" fill="#664220" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-60.2 245 Q-57.2 247.5 -54.2 245" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-48.5 251 C-56.5 245 -52.5 239 -48.5 243 C-44.5 239 -40.5 245 -48.5 251 Z" fill="#936a3c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-51.5 245 Q-48.5 247.5 -45.5 245" fill="none" stroke="#aab4af" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-81 220 L-74 220 L-78 235 Q-82.5 242 -87 235 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-74 220 L-67 220 L-69 235 Q-73.5 242 -78 235 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-67 220 L-60 220 L-60 235 Q-64.5 242 -69 235 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-60 220 L-53 220 L-51 235 Q-55.5 242 -60 235 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-53 220 L-46 220 L-42 235 Q-46.5 242 -51 235 Z" fill="#aa823a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-46 220 L-39 220 L-33 235 Q-37.5 242 -42 235 Z" fill="#bab39a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-87 235 L-81 220 H-39 L-33 235" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-82 221 Q-73.8 212 -64.6 217 Q-55.4 211 -46.2 217 Q-40.4 214 -38 221 Q-60 226 -82 221 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="-82.5" cy="238.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="-73.5" cy="238.4" r="2.1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="-64.5" cy="238.4" r="2.1" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="-55.5" cy="238.4" r="2.1" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="-46.5" cy="238.4" r="2.1" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.1"/>
<circle cx="-37.5" cy="238.4" r="2.1" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="-206.9" cy="269.3" rx="62.7" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-206.3" cy="271.9" rx="70.4" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-206.3" cy="271.9" rx="50.7" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-206.3" cy="271.9" rx="33.8" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-206.3" cy="271.9" rx="18.3" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-188.4" y="194.4" width="10" height="24.2" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-183.4" cy="194.4" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-250.3 266.9 Q-251.6 247.4 -249.7 227.9 L-162.9 227.9 Q-161.3 247.4 -162.3 266.9 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-188.7 265.4 L-164.1 265.4 Q-162.1 247.4 -163.5 228.9 L-188.7 228.9 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="-249.3" y="262.4" width="86" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-247.3 264.9 V228.9M-220 264.9 V228.9M-192.6 264.9 V228.9M-165.3 264.9 V228.9" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-235.6" cy="247.4" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-235.6" cy="247.4" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-235.6" cy="247.4" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-242.1" y="239.2" width="13" height="16.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-240.9" y="248.2" width="10.6" height="6.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-235.6 240.2 V254.6 M-241.1 246.5 H-230.1" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-235.6" cy="238.7" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-213.3 266.9 V248.7 Q-213.3 242.7 -206.3 242.7 Q-199.3 242.7 -199.3 248.7 V266.9 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="-202.7" cy="256.7" r="1.4" fill="#ffd166"/>
<circle cx="-177" cy="247.4" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-177" cy="247.4" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-177" cy="247.4" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-183.5" y="239.2" width="13" height="16.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-182.3" y="248.2" width="10.6" height="6.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-177 240.2 V254.6 M-182.5 246.5 H-171.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-177" cy="238.7" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-257.3 230.9 Q-234.2 210.4 -205 193.9 Q-177.2 210.4 -155.3 230.9 Q-206.3 235.9 -257.3 230.9 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-205 194.9 Q-178.2 211.4 -156.8 230.4 Q-202.3 233.9 -205 232.9 Z" fill="#382b1e"/>
<path d="M-205 192.4 L-235.3 215.3 Q-226.2 222.3 -218.7 217.8 Q-209 224.3 -201 218.3 Q-187.7 224.3 -181.9 217.8 Q-175.2 221.3 -176.2 215.3 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-252.3" cy="230.4" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-160.3" cy="230.4" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-245.3 232.4 L-243.3 238.7 L-241.3 232.4 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-217.1 232.4 L-215.1 239.4 L-213.1 232.4 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-173.3 232.4 L-171.3 240.4 L-169.3 232.4 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1114.1" cy="269.8" rx="18.7" ry="4.2" fill="rgba(20,30,40,.35)"/><rect x="1105.6" y="254.5" width="7.6" height="15.3" fill="#50381f" stroke="#2b1a10" stroke-width="2.1"/><path d="M1109 218.9L1127.6 256.2H1090.3Z" fill="#133226" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1109 218.9L1118.3 237.6Q1113.7 234.2 1109 238.4Q1104.3 234.2 1099.7 237.6Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M1109 203.7L1124.3 235.9H1093.7Z" fill="#194333" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1109 203.7L1119 224.8Q1114 221.5 1109 225.7Q1104 221.5 1099 224.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M1109 193.5L1120 218.9H1098Z" fill="#245944" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1109 193.5L1114.2 205.3Q1111.5 202 1109 206.2Q1106.5 202 1103.8 205.3Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="-4" cy="302.8" rx="19.5" ry="4" fill="rgba(4,10,8,.5)"/>
<circle cx="-4" cy="288" r="13" fill="#aab4af" stroke="#2b1a10" stroke-width="2.6"/>
<path d="M-1 276 Q10 286 3 298.5 Q7 292 -1 276 Z" fill="#72867e"/>
<circle cx="-4" cy="271" r="9.4" fill="#aab4af" stroke="#2b1a10" stroke-width="2.6"/>
<path d="M-1 262 Q6 269 1 279 Q3.5 271 -1 262 Z" fill="#72867e"/>
<circle cx="-4" cy="258.5" r="6.6" fill="#aab4af" stroke="#2b1a10" stroke-width="2.5"/>
<path d="M-11 256 Q-10 246 -4 246 Q2 246 3 256 Z" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="-12.4" y="254" width="16.8" height="4.6" rx="2.2" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="-4" cy="244.5" r="2.8" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-12.5 267 Q-4 272 4.5 267 L4 271.4 Q-4 276.5 -12 271.4 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-1 272 L3 283 L-2 281.5 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<circle cx="-6.6" cy="257" r="1.1" fill="#2b1a10"/>
<circle cx="-1.4" cy="257" r="1.1" fill="#2b1a10"/>
<circle cx="-7.6" cy="262" r="0.9" fill="#2b1a10"/>
<circle cx="-5.8" cy="263.4" r="0.9" fill="#2b1a10"/>
<circle cx="-4" cy="263.8" r="0.9" fill="#2b1a10"/>
<circle cx="-2.2" cy="263.4" r="0.9" fill="#2b1a10"/>
<circle cx="-0.4" cy="262" r="0.9" fill="#2b1a10"/>
<path d="M-4 258.5 L2.5 260 L-4 261.2 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="-4" cy="284" r="1.4" fill="#2b1a10"/>
<circle cx="-4" cy="291" r="1.4" fill="#2b1a10"/>
<path d="M-15 275 L-26 267 M-22 270 L-24.5 264 M7 275 L17 271 M13 272.5 L16 267" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-15 275 L-26 267 M7 275 L17 271" fill="none" stroke="#4f3720" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-142.6" cy="328.4" rx="82.7" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-140" cy="331" rx="92.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-140" cy="331" rx="66.8" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-140" cy="331" rx="44.5" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-140" cy="331" rx="24.1" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-114.8" y="215" width="10" height="31.3" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-109.8" cy="215" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-198 326 Q-199.8 293 -197.4 260 L-82.6 260 Q-80.4 293 -82 326 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-116.8 324.5 L-83.8 324.5 Q-81.8 293 -83.2 261 L-116.8 261 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="-197" y="321.5" width="114" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-197 293 H-83M-195 324 V261M-158.3 324 V261M-121.7 324 V261M-85 324 V261" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="-195.5" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-175.9" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-183.5" cy="309.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-183.5" cy="309.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-183.5" cy="309.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-190" y="302.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-188.8" y="310.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-183.5 303.6 V315.4 M-189 308.8 H-178" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-183.5" cy="302.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-166.5" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-146.9" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-154.5" cy="309.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-154.5" cy="309.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-154.5" cy="309.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-161" y="302.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-159.8" y="310.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-154.5 303.6 V315.4 M-160 308.8 H-149" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-154.5" cy="302.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-137.5" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-117.9" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-125.5" cy="309.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-125.5" cy="309.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-125.5" cy="309.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-132" y="302.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-130.8" y="310.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-125.5 303.6 V315.4 M-131 308.8 H-120" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-125.5" cy="302.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-108.5" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-88.9" y="302.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-96.5" cy="309.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-96.5" cy="309.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-96.5" cy="309.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-103" y="302.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-101.8" y="310.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-96.5 303.6 V315.4 M-102 308.8 H-91" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-96.5" cy="302.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-195.5" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-175.9" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-183.5" cy="276.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-183.5" cy="276.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-183.5" cy="276.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-190" y="269.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-188.8" y="277.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-183.5 270.6 V282.4 M-189 275.8 H-178" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-183.5" cy="269.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-166.5" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-146.9" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-154.5" cy="276.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-154.5" cy="276.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-154.5" cy="276.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-161" y="269.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-159.8" y="277.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-154.5 270.6 V282.4 M-160 275.8 H-149" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-154.5" cy="269.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-137.5" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-117.9" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-125.5" cy="276.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-125.5" cy="276.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-125.5" cy="276.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-132" y="269.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-130.8" y="277.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-125.5 270.6 V282.4 M-131 275.8 H-120" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-125.5" cy="269.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="-108.5" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="-88.9" y="269.6" width="4.4" height="13.9" rx="1" fill="#4f271c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="-96.5" cy="276.5" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-96.5" cy="276.5" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-96.5" cy="276.5" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-103" y="269.6" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-101.8" y="277.2" width="10.6" height="5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-96.5 270.6 V282.4 M-102 275.8 H-91" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-96.5" cy="269.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-205 263 Q-174.4 234.5 -137.9 210 Q-103.4 234.5 -75 263 Q-140 268 -205 263 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-137.9 211 Q-104.4 235.5 -76.5 262.5 Q-136 266 -137.9 265 Z" fill="#4f271c"/>
<path d="M-137.9 208.5 L-176.8 240.7 Q-165.1 247.7 -155.4 243.2 Q-141.9 249.7 -133.9 243.7 Q-116 249.7 -108.7 243.2 Q-100.4 246.7 -101.4 240.7 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-200" cy="262.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-80" cy="262.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-193 264.5 L-191 271.8 L-189 264.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-153.6 264.5 L-151.6 272.4 L-149.6 264.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-93 264.5 L-91 271.7 L-89 264.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="18" cy="336" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="11" y="323.4" width="6.3" height="12.6" fill="#50381f" stroke="#2b1a10" stroke-width="1.8"/><path d="M13.8 294L29.2 324.8H-1.6Z" fill="#133226" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M13.8 294L21.5 309.4Q17.7 306.6 13.8 310.1Q10 306.6 6.1 309.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M13.8 281.4L26.4 308H1.2Z" fill="#194333" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M13.8 281.4L22.1 298.9Q17.9 296.1 13.8 299.6Q9.7 296.1 5.5 298.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M13.8 273L22.9 294H4.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M13.8 273L18.1 282.8Q15.9 280 13.8 283.5Q11.7 280 9.5 282.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M8.9 319.2Q17.7 320.4 26.4 319.2" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="17.7" cy="322.2" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="17.7" cy="322.2" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="17.7" cy="322.2" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M11.7 308Q17.7 308.7 23.6 308" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="17.7" cy="310.7" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="17.7" cy="310.7" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="17.7" cy="310.7" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="884" cy="336" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="877" y="323.4" width="6.3" height="12.6" fill="#50381f" stroke="#2b1a10" stroke-width="1.8"/><path d="M879.8 294L895.2 324.8H864.4Z" fill="#133226" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M879.8 294L887.5 309.4Q883.7 306.6 879.8 310.1Q876 306.6 872.1 309.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M879.8 281.4L892.4 308H867.2Z" fill="#194333" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M879.8 281.4L888.1 298.9Q883.9 296.1 879.8 299.6Q875.7 296.1 871.5 298.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M879.8 273L888.9 294H870.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M879.8 273L884.1 282.8Q881.9 280 879.8 283.5Q877.7 280 875.5 282.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-416.3 339 Q-417.6 322 -415.7 305 L-339.9 305 Q-337.5 322 -339.3 339 Z" fill="#385e46" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-362.4 337.5 L-341.1 337.5 Q-339.1 322 -340.5 306 L-362.4 306 Z" fill="#284735" opacity="0.75"/>
<rect x="-410" y="314.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-384.3" y="314.9" width="13" height="14.3" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-358.6" y="314.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-423.3 308 Q-405.5 286.5 -381.7 269 Q-354 286.5 -332.3 308 Q-377.8 313 -423.3 308 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-381.7 270 Q-355 287.5 -333.8 307.5 Q-373.8 311 -381.7 310 Z" fill="#382b1e"/>
<path d="M-381.7 267.5 L-405.8 291.7 Q-398.6 298.7 -392.6 294.2 Q-385.7 300.7 -377.7 294.7 Q-364.5 300.7 -358.8 294.2 Q-352 297.7 -353 291.7 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="955.1" cy="344.4" rx="85.6" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="958" cy="347" rx="96" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="958" cy="347" rx="69.1" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="958" cy="347" rx="46.1" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="958" cy="347" rx="25" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="984.2" y="227.6" width="10" height="32.2" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="989.2" cy="227.6" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M898 342 Q896.1 308 898.6 274 L1017.4 274 Q1019.2 308 1018 342 Z" fill="#663840" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M982 340.5 L1016.2 340.5 Q1018.2 308 1016.8 275 L982 275 Z" fill="#46272f" opacity="0.75"/>
<rect x="899" y="337.5" width="118" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M899 308 H1017M901 340 V275M929.5 340 V275M958 340 V275M986.5 340 V275M1015 340 V275" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="901" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="920.6" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="913" cy="325" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="913" cy="325" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="913" cy="325" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="906.5" y="317.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="907.7" y="325.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M913 318.9 V331.1 M907.5 324.3 H918.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="913" cy="317.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="931" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="950.6" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="943" cy="325" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="943" cy="325" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="943" cy="325" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="936.5" y="317.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="937.7" y="325.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M943 318.9 V331.1 M937.5 324.3 H948.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="943" cy="317.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="961" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="980.6" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="973" cy="325" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="973" cy="325" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="973" cy="325" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="966.5" y="317.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="967.7" y="325.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M973 318.9 V331.1 M967.5 324.3 H978.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="973" cy="317.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="991" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="1010.6" y="317.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1003" cy="325" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1003" cy="325" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1003" cy="325" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="996.5" y="317.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="997.7" y="325.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1003 318.9 V331.1 M997.5 324.3 H1008.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1003" cy="317.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="901" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="920.6" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="913" cy="291" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="913" cy="291" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="913" cy="291" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="906.5" y="283.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="907.7" y="291.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M913 284.9 V297.1 M907.5 290.3 H918.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="913" cy="283.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="931" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="950.6" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="936.5" y="283.9" width="13" height="14.3" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M943 284.9 V297.1 M937.5 290.3 H948.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="943" cy="283.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="961" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="980.6" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="973" cy="291" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="973" cy="291" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="973" cy="291" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="966.5" y="283.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="967.7" y="291.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M973 284.9 V297.1 M967.5 290.3 H978.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="973" cy="283.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<rect x="991" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="1010.6" y="283.9" width="4.4" height="14.3" rx="1" fill="#272733" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1003" cy="291" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1003" cy="291" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1003" cy="291" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="996.5" y="283.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="997.7" y="291.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1003 284.9 V297.1 M997.5 290.3 H1008.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1003" cy="283.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M891 277 Q923.4 247.5 961.8 222 Q996.4 247.5 1025 277 Q958 282 891 277 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M961.8 223 Q995.4 248.5 1023.5 276.5 Q962 280 961.8 279 Z" fill="#272733"/>
<path d="M961.8 220.5 L920.7 253.9 Q933 260.9 943.3 256.4 Q957.8 262.9 965.8 256.9 Q983.8 262.9 991.1 256.4 Q999.4 259.9 998.4 253.9 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="896" cy="276.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1020" cy="276.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M903 278.5 L905 285.3 L907 278.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M944 278.5 L946 284.3 L948 278.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1007 278.5 L1009 285 L1011 278.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-34.3" cy="384.4" rx="41.4" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-36" cy="387" rx="46.4" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-36" cy="387" rx="33.4" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-36" cy="387" rx="22.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-36" cy="387" rx="12.1" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-25.9" y="322.3" width="10" height="20.6" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-20.9" cy="322.3" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-65 382 Q-66.4 366 -64.4 350 L-7.6 350 Q-5.8 366 -7 382 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-24.4 380.5 L-8.8 380.5 Q-6.8 366 -8.2 351 L-24.4 351 Z" fill="#412d3f" opacity="0.75"/>
<rect x="-64" y="377.5" width="56" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-62 380 V351M-36 380 V351M-10 380 V351" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-50.5" cy="366" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-50.5" cy="366" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-50.5" cy="366" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-57" y="359.3" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-55.8" y="366.7" width="10.6" height="4.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-50.5 360.3 V371.7 M-56 365.3 H-45" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-50.5" cy="358.8" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-21.5" cy="366" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-21.5" cy="366" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-21.5" cy="366" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-28" y="359.3" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-26.8" y="366.7" width="10.6" height="4.8" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-21.5 360.3 V371.7 M-27 365.3 H-16" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-21.5" cy="358.8" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-72 353 Q-57 336.5 -35.9 324 Q-15 336.5 0 353 Q-36 358 -72 353 Z" fill="#244737" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-35.9 325 Q-16 337.5 -1.5 352.5 Q-32 356 -35.9 355 Z" fill="#183328"/>
<path d="M-35.9 322.5 L-56.8 340.8 Q-50.6 347.8 -45.3 343.3 Q-39.9 349.8 -31.9 343.8 Q-23.4 349.8 -19.3 343.3 Q-14.1 346.8 -15.1 340.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-67" cy="352.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-5" cy="352.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-60 354.5 L-58 360.6 L-56 354.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-43.8 354.5 L-41.8 362.6 L-39.8 354.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-18 354.5 L-16 362.9 L-14 354.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="26" cy="392" rx="12.1" ry="2.8" fill="rgba(20,30,40,.35)"/><rect x="20.5" y="382.1" width="5" height="9.9" fill="#50381f" stroke="#2b1a10" stroke-width="1.4"/><path d="M22.7 359L34.8 383.2H10.6Z" fill="#133226" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M22.7 359L28.8 371.1Q25.7 368.9 22.7 371.7Q19.7 368.9 16.7 371.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M22.7 349.1L32.6 370H12.8Z" fill="#194333" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M22.7 349.1L29.2 362.9Q25.9 360.7 22.7 363.4Q19.5 360.7 16.2 362.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M22.7 342.5L29.9 359H15.6Z" fill="#245944" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M22.7 342.5L26.1 350.2Q24.4 348 22.7 350.8Q21.1 348 19.3 350.2Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="878" cy="392" rx="12.1" ry="2.8" fill="rgba(20,30,40,.35)"/><rect x="872.5" y="382.1" width="5" height="9.9" fill="#50381f" stroke="#2b1a10" stroke-width="1.4"/><path d="M874.7 359L886.8 383.2H862.6Z" fill="#133226" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M874.7 359L880.8 371.1Q877.7 368.9 874.7 371.7Q871.7 368.9 868.7 371.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M874.7 349.1L884.6 370H864.8Z" fill="#194333" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M874.7 349.1L881.2 362.9Q877.9 360.7 874.7 363.4Q871.5 360.7 868.2 362.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M874.7 342.5L881.9 359H867.6Z" fill="#245944" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M874.7 342.5L878.1 350.2Q876.4 348 874.7 350.8Q873.1 348 871.3 350.2Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M870.9 378.8Q877.7 379.6 884.6 378.8" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="877.7" cy="381.6" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="877.7" cy="381.6" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="877.7" cy="381.6" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M873.1 370Q877.7 370.4 882.4 370" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="877.7" cy="372.6" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="877.7" cy="372.6" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="877.7" cy="372.6" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="1059.4" cy="402.4" rx="44.2" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="1058" cy="405" rx="49.6" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="1058" cy="405" rx="35.7" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="1058" cy="405" rx="23.8" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="1058" cy="405" rx="12.9" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="1069.1" y="336.8" width="10" height="21.5" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1074.1" cy="336.8" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M1027 400 Q1025.6 383 1027.6 366 L1088.4 366 Q1090.9 383 1089 400 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1070.4 398.5 L1087.2 398.5 Q1089.2 383 1087.8 367 L1070.4 367 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="1028" y="395.5" width="60" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M1030 398 V367M1058 398 V367M1086 398 V367" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="1042.5" cy="383" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1042.5" cy="383" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1042.5" cy="383" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1036" y="375.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1037.2" y="383.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1042.5 376.9 V389.1 M1037 382.3 H1048" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1042.5" cy="375.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="1073.5" cy="383" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1073.5" cy="383" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1073.5" cy="383" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1067" y="375.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1068.2" y="383.7" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1073.5 376.9 V389.1 M1068 382.3 H1079" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1073.5" cy="375.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1020 369 Q1035.3 351.5 1056.5 338 Q1079.3 351.5 1096 369 Q1058 374 1020 369 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1056.5 339 Q1078.3 352.5 1094.5 368.5 Q1062 372 1056.5 371 Z" fill="#4f271c"/>
<path d="M1056.5 336.5 L1035.3 356 Q1041.7 363 1047 358.5 Q1052.5 365 1060.5 359 Q1070.3 365 1074.8 358.5 Q1080.4 362 1079.4 356 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1025" cy="368.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1091" cy="368.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1032 370.5 L1034 376.9 L1036 370.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1049.8 370.5 L1051.8 377.2 L1053.8 370.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1078 370.5 L1080 376.4 L1082 370.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1196.2 410.6 Q1194.5 391.6 1196.8 372.6 L1282.6 372.6 Q1284.9 391.6 1283.2 410.6 Z" fill="#385e46" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1257.1 409.1 L1281.4 409.1 Q1283.4 391.6 1282 373.6 L1257.1 373.6 Z" fill="#284735" opacity="0.75"/>
<rect x="1204.2" y="383.7" width="13" height="16" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1233.2" y="383.7" width="13" height="16" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1262.2" y="383.7" width="13" height="16" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1189.2 375.6 Q1210.8 353.6 1238.3 335.6 Q1267.3 353.6 1290.2 375.6 Q1239.7 380.6 1189.2 375.6 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1238.3 336.6 Q1266.3 354.6 1288.7 375.1 Q1243.7 378.6 1238.3 377.6 Z" fill="#272733"/>
<path d="M1238.3 334.1 L1209.8 358.8 Q1218.4 365.8 1225.5 361.3 Q1234.3 367.8 1242.3 361.8 Q1256.4 367.8 1262.4 361.3 Q1269.4 364.8 1268.4 358.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1118.5" cy="415.7" rx="54.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="1118.2" cy="418.3" rx="61.6" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="1118.2" cy="418.3" rx="44.4" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="1118.2" cy="418.3" rx="29.6" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="1118.2" cy="418.3" rx="16" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="1133.2" y="338.9" width="10" height="26" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1138.2" cy="338.9" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M1079.7 413.3 Q1078.5 394.3 1080.3 375.3 L1156.1 375.3 Q1158.4 394.3 1156.7 413.3 Z" fill="#663840" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1133.6 411.8 L1154.9 411.8 Q1156.9 394.3 1155.5 376.3 L1133.6 376.3 Z" fill="#46272f" opacity="0.75"/>
<rect x="1080.7" y="408.8" width="75" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M1082.7 411.3 V376.3M1118.2 411.3 V376.3M1153.7 411.3 V376.3" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="1092.6" cy="394.3" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1092.6" cy="394.3" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1092.6" cy="394.3" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1086.1" y="386.3" width="13" height="16" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1087.3" y="395.1" width="10.6" height="6" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1092.6 387.3 V401.3 M1087.1 393.5 H1098.1" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1092.6" cy="385.8" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1111.2 413.3 V395.7 Q1111.2 389.7 1118.2 389.7 Q1125.2 389.7 1125.2 395.7 V413.3 Z" fill="#723b29" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="1121.8" cy="403.4" r="1.4" fill="#ffd166"/>
<circle cx="1143.9" cy="394.3" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1143.9" cy="394.3" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1143.9" cy="394.3" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1137.4" y="386.3" width="13" height="16" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1138.6" y="395.1" width="10.6" height="6" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1143.9 387.3 V401.3 M1138.4 393.5 H1149.4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1143.9" cy="385.8" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1072.7 378.3 Q1093.7 355.8 1120.7 337.3 Q1145.2 355.8 1163.7 378.3 Q1118.2 383.3 1072.7 378.3 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1120.7 338.3 Q1144.2 356.8 1162.2 377.8 Q1122.2 381.3 1120.7 380.3 Z" fill="#4f271c"/>
<path d="M1120.7 335.8 L1092.9 361.1 Q1101.2 368.1 1108.1 363.6 Q1116.7 370.1 1124.7 364.1 Q1135.6 370.1 1140.6 363.6 Q1146.6 367.1 1145.6 361.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1077.7" cy="377.8" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1158.7" cy="377.8" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1084.7 379.8 L1086.7 387.1 L1088.7 379.8 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1108.5 379.8 L1110.5 387.6 L1112.5 379.8 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1145.7 379.8 L1147.7 387.7 L1149.7 379.8 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-171" cy="439.3" rx="19.5" ry="4" fill="rgba(4,10,8,.5)"/>
<rect x="-186" y="421" width="32" height="15" rx="2" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="-166.2" y="422.2" width="10.5" height="12.6" rx="1" fill="#000" opacity="0.28"/>
<rect x="-172.3" y="421.8" width="4.6" height="13.4" fill="#ffd166"/>
<path d="M-185 425.8 H-155" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="-178" y="409" width="22" height="12.5" rx="2" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="-164.4" y="410.2" width="6.9" height="10.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="-169.3" y="409.8" width="4.6" height="10.9" fill="#aab4af"/>
<path d="M-177 413 H-157" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="-179" y="399" width="14" height="10.5" rx="2" fill="#385a9f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="-170.3" y="400.2" width="4" height="8.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="-174.3" y="399.8" width="4.6" height="8.9" fill="#aab4af"/>
<path d="M-178 402.4 H-166" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-177 410 Q-173 405 -168 408 Q-163 405 -157 410 Q-162 412.6 -167 411 Q-172 413 -177 410 Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M-172 399 C-181 390 -182 399.5 -172 399 C-163 390 -162 399.5 -172 399 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="-172" cy="398.5" r="1.9" fill="#aab4af" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="1009" cy="443.3" rx="19.5" ry="4" fill="rgba(4,10,8,.5)"/>
<rect x="994" y="425" width="32" height="15" rx="2" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="1013.8" y="426.2" width="10.5" height="12.6" rx="1" fill="#000" opacity="0.28"/>
<rect x="1007.7" y="425.8" width="4.6" height="13.4" fill="#aab4af"/>
<path d="M995 429.8 H1025" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="996" y="413" width="22" height="12.5" rx="2" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="1009.6" y="414.2" width="6.9" height="10.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="1004.7" y="413.8" width="4.6" height="10.9" fill="#ffd166"/>
<path d="M997 417 H1017" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="1005" y="403" width="14" height="10.5" rx="2" fill="#385a9f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="1013.7" y="404.2" width="4" height="8.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="1009.7" y="403.8" width="4.6" height="8.9" fill="#ffd166"/>
<path d="M1006 406.4 H1018" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M997 414 Q1001 409 1006 412 Q1011 409 1017 414 Q1012 416.6 1007 415 Q1002 417 997 414 Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M1012 403 C1003 394 1002 403.5 1012 403 C1021 394 1022 403.5 1012 403 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1012" cy="402.5" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="22" cy="458" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="22" cy="458" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="22" cy="458" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="22" cy="458" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M18.8 414.4 L-2 459 L46 459 L25.2 414.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="22" cy="414.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="22" cy="414.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="22" cy="414.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="22" cy="408" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="22" cy="456" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="19.6" y="414.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M14 414.4L17.2 401.6H26.8L30 414.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M15.6 401.6L22 395.2L28.4 401.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M22 403.2V412.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="22" cy="430.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="22" cy="430.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="17.8" cy="429.2" r="1.3" fill="#9e3a3a"/>
<circle cx="25.6" cy="432.2" r="1.3" fill="#9e3a3a"/>
<circle cx="22.6" cy="425.9" r="1.2" fill="#ffd166"/>
<path d="M18 434.9 L22 432.8 L26 434.9 L22 436.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="878" cy="458" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="878" cy="458" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="878" cy="458" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="878" cy="458" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M874.8 414.4 L854 459 L902 459 L881.2 414.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="878" cy="414.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="878" cy="414.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="878" cy="414.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="878" cy="408" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="878" cy="456" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="875.6" y="414.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M870 414.4L873.2 401.6H882.8L886 414.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M871.6 401.6L878 395.2L884.4 401.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M878 403.2V412.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="878" cy="430.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="878" cy="430.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="873.8" cy="429.2" r="1.3" fill="#9e3a3a"/>
<circle cx="881.6" cy="432.2" r="1.3" fill="#9e3a3a"/>
<circle cx="878.6" cy="425.9" r="1.2" fill="#ffd166"/>
<path d="M874 434.9 L878 432.8 L882 434.9 L878 436.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="22" cy="586" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="22" cy="586" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="22" cy="586" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="22" cy="586" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M18.8 542.4 L-2 587 L46 587 L25.2 542.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="22" cy="542.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="22" cy="542.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="22" cy="542.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="22" cy="536" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="22" cy="584" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="19.6" y="542.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M14 542.4L17.2 529.6H26.8L30 542.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M15.6 529.6L22 523.2L28.4 529.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M22 531.2V540.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="22" cy="558.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="22" cy="558.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="17.8" cy="557.2" r="1.3" fill="#9e3a3a"/>
<circle cx="25.6" cy="560.2" r="1.3" fill="#9e3a3a"/>
<circle cx="22.6" cy="553.9" r="1.2" fill="#ffd166"/>
<path d="M18 562.9 L22 560.8 L26 562.9 L22 564.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="878" cy="586" rx="36.8" ry="11.2" fill="#ffb347" opacity="0.066"/>
<ellipse cx="878" cy="586" rx="26.5" ry="8.1" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="878" cy="586" rx="17.7" ry="5.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="878" cy="586" rx="9.6" ry="2.9" fill="#ffb347" opacity="0.14300000000000002"/>
<path d="M874.8 542.4 L854 587 L902 587 L881.2 542.4 Z" fill="#ffcf70" opacity="0.09"/>
<circle cx="878" cy="542.4" r="17.6" fill="#ffb347" opacity="0.11200000000000002"/>
<circle cx="878" cy="542.4" r="12" fill="#ffb347" opacity="0.16000000000000003"/>
<circle cx="878" cy="542.4" r="7" fill="#ffb347" opacity="0.256"/>
<circle cx="878" cy="536" r="14.4" fill="rgba(255,226,122,0.4)"/><ellipse cx="878" cy="584" rx="8" ry="2.4" fill="rgba(20,30,40,.35)"/><rect x="875.6" y="542.4" width="4.8" height="40" fill="#212433" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M870 542.4L873.2 529.6H882.8L886 542.4Z" fill="#ffe27a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M871.6 529.6L878 523.2L884.4 529.6Z" fill="#464a5e" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M878 531.2V540.8" stroke="#2b1a10" stroke-width="1.3" stroke-linecap="round"/>
<ellipse cx="878" cy="558.4" rx="6.9" ry="5.4" fill="none" stroke="#2b1a10" stroke-width="5.4799999999999995"/>
<ellipse cx="878" cy="558.4" rx="6.9" ry="5.4" fill="none" stroke="#256d46" stroke-width="3.3200000000000003"/>
<circle cx="873.8" cy="557.2" r="1.3" fill="#9e3a3a"/>
<circle cx="881.6" cy="560.2" r="1.3" fill="#9e3a3a"/>
<circle cx="878.6" cy="553.9" r="1.2" fill="#ffd166"/>
<path d="M874 562.9 L878 560.8 L882 562.9 L878 564.7 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="1063.7" cy="600.4" rx="41.4" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="1062" cy="603" rx="46.4" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="1062" cy="603" rx="33.4" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="1062" cy="603" rx="22.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="1062" cy="603" rx="12.1" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="1072.1" y="540.3" width="10" height="20.6" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1077.1" cy="540.3" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M1033 598 Q1031.3 583 1033.6 568 L1090.4 568 Q1092.4 583 1091 598 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1073.6 596.5 L1089.2 596.5 Q1091.2 583 1089.8 569 L1073.6 569 Z" fill="#334632" opacity="0.75"/>
<rect x="1034" y="593.5" width="56" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M1036 596 V569M1062 596 V569M1088 596 V569" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="1047.5" cy="583" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1047.5" cy="583" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1047.5" cy="583" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1041" y="576.7" width="13" height="12.6" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1042.2" y="583.6" width="10.6" height="4.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1047.5 577.7 V588.3 M1042 582.4 H1053" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1047.5" cy="576.2" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="1076.5" cy="583" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="1076.5" cy="583" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="1076.5" cy="583" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="1070" y="576.7" width="13" height="12.6" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1071.2" y="583.6" width="10.6" height="4.5" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M1076.5 577.7 V588.3 M1071 582.4 H1082" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="1076.5" cy="576.2" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M1026 571 Q1039.3 554.5 1058.6 542 Q1081.3 554.5 1098 571 Q1062 576 1026 571 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1058.6 543 Q1080.3 555.5 1096.5 570.5 Q1066 574 1058.6 573 Z" fill="#382b1e"/>
<path d="M1058.6 540.5 L1039.7 558.8 Q1045.3 565.8 1050.1 561.3 Q1054.6 567.8 1062.6 561.8 Q1072.3 567.8 1076.9 561.3 Q1082.4 564.8 1081.4 558.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1031" cy="570.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1093" cy="570.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M1038 572.5 L1040 580.6 L1042 572.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1054.2 572.5 L1056.2 578.6 L1058.2 572.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1080 572.5 L1082 579.7 L1084 572.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-34.2" cy="602.4" rx="39.9" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-36" cy="605" rx="44.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-36" cy="605" rx="32.3" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-36" cy="605" rx="21.5" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-36" cy="605" rx="11.6" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-26.4" y="545.7" width="10" height="19.7" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-21.4" cy="545.7" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-64 600 Q-65.3 586 -63.4 572 L-8.6 572 Q-6.3 586 -8 600 Z" fill="#663840" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-24.8 598.5 L-9.8 598.5 Q-7.8 586 -9.2 573 L-24.8 573 Z" fill="#46272f" opacity="0.75"/>
<rect x="-63" y="595.5" width="54" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-61 598 V573M-36 598 V573M-11 598 V573" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-50" cy="586" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-50" cy="586" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-50" cy="586" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-56.5" y="580.1" width="13" height="11.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-55.3" y="586.6" width="10.6" height="4.1" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-50 581.1 V590.9 M-55.5 585.4 H-44.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-50" cy="579.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-22" cy="586" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-22" cy="586" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-22" cy="586" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-28.5" y="580.1" width="13" height="11.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-27.3" y="586.6" width="10.6" height="4.1" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-22 581.1 V590.9 M-27.5 585.4 H-16.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-22" cy="579.6" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-71 575 Q-55.5 559.5 -34 548 Q-14.5 559.5 -1 575 Q-36 580 -71 575 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-34 549 Q-15.5 560.5 -2.5 574.5 Q-32 578 -34 577 Z" fill="#4f271c"/>
<path d="M-34 546.5 L-55.5 563.7 Q-49 570.7 -43.7 566.2 Q-38 572.7 -30 566.7 Q-22.5 572.7 -18.7 566.2 Q-13.9 569.7 -14.9 563.7 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-66" cy="574.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-6" cy="574.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-59 576.5 L-57 584.2 L-55 576.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-43.6 576.5 L-41.6 584.3 L-39.6 576.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-19 576.5 L-17 582.6 L-15 576.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="959.6" cy="606.4" rx="61.3" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="960" cy="609" rx="68.8" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="960" cy="609" rx="49.5" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="960" cy="609" rx="33" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="960" cy="609" rx="17.9" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="977.4" y="530.5" width="10" height="24.2" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="982.4" cy="530.5" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M917 604 Q915.6 584 917.6 564 L1002.4 564 Q1004.9 584 1003 604 Z" fill="#385e46" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M977.2 602.5 L1001.2 602.5 Q1003.2 584 1001.8 565 L977.2 565 Z" fill="#284735" opacity="0.75"/>
<rect x="918" y="599.5" width="84" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M920 602 V565M946.7 602 V565M973.3 602 V565M1000 602 V565" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="931.3" cy="584" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="931.3" cy="584" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="931.3" cy="584" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="924.8" y="575.6" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="926" y="584.8" width="10.6" height="6.4" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M931.3 576.6 V591.4 M925.8 583.2 H936.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="931.3" cy="575.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M953 604 V585.2 Q953 579.2 960 579.2 Q967 579.2 967 585.2 V604 Z" fill="#723b29" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="963.6" cy="593.6" r="1.4" fill="#ffd166"/>
<ellipse cx="960" cy="588.6" rx="4.6" ry="4.2" fill="none" stroke="#2b1a10" stroke-width="5.6"/>
<ellipse cx="960" cy="588.6" rx="4.6" ry="4.2" fill="none" stroke="#256d46" stroke-width="3.2"/>
<circle cx="960" cy="592.8" r="1.8" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="988.7" cy="584" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="988.7" cy="584" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="988.7" cy="584" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="982.2" y="575.6" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="983.4" y="584.8" width="10.6" height="6.4" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M988.7 576.6 V591.4 M983.2 583.2 H994.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="988.7" cy="575.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M910 567 Q931.5 546.5 959.1 530 Q987.5 546.5 1010 567 Q960 572 910 567 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M959.1 531 Q986.5 547.5 1008.5 566.5 Q964 570 959.1 569 Z" fill="#4f271c"/>
<path d="M959.1 528.5 L930.6 551.5 Q939.1 558.5 946.3 554 Q955.1 560.5 963.1 554.5 Q976.8 560.5 982.7 554 Q989.6 557.5 988.6 551.5 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="915" cy="566.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="1005" cy="566.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M922 568.5 L924 575.5 L926 568.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M949.4 568.5 L951.4 576.9 L953.4 568.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M992 568.5 L994 575.7 L996 568.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-132.5" cy="608.4" rx="62.7" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="-132" cy="611" rx="70.4" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="-132" cy="611" rx="50.7" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="-132" cy="611" rx="33.8" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="-132" cy="611" rx="18.3" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="-114.1" y="532.5" width="10" height="24.2" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-109.1" cy="532.5" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M-176 606 Q-177.9 586 -175.4 566 L-88.6 566 Q-86.2 586 -88 606 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-114.4 604.5 L-89.8 604.5 Q-87.8 586 -89.2 567 L-114.4 567 Z" fill="#334632" opacity="0.75"/>
<rect x="-175" y="601.5" width="86" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M-173 604 V567M-145.7 604 V567M-118.3 604 V567M-91 604 V567" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="-161.3" cy="586" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-161.3" cy="586" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-161.3" cy="586" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-167.8" y="577.6" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-166.6" y="586.8" width="10.6" height="6.4" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-161.3 578.6 V593.4 M-166.8 585.2 H-155.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-161.3" cy="577.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-139 606 V587.2 Q-139 581.2 -132 581.2 Q-125 581.2 -125 587.2 V606 Z" fill="#383744" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<circle cx="-128.4" cy="595.6" r="1.4" fill="#ffd166"/>
<ellipse cx="-132" cy="590.6" rx="4.6" ry="4.2" fill="none" stroke="#2b1a10" stroke-width="5.6"/>
<ellipse cx="-132" cy="590.6" rx="4.6" ry="4.2" fill="none" stroke="#256d46" stroke-width="3.2"/>
<circle cx="-132" cy="594.8" r="1.8" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="-102.7" cy="586" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="-102.7" cy="586" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="-102.7" cy="586" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="-109.2" y="577.6" width="13" height="16.8" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-108" y="586.8" width="10.6" height="6.4" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M-102.7 578.6 V593.4 M-108.2 585.2 H-97.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="-102.7" cy="577.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-183 569 Q-160.4 548.5 -131.9 532 Q-103.4 548.5 -81 569 Q-132 574 -183 569 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-131.9 533 Q-104.4 549.5 -82.5 568.5 Q-128 572 -131.9 571 Z" fill="#272733"/>
<path d="M-131.9 530.5 L-161.5 553.5 Q-152.6 560.5 -145.2 556 Q-135.9 562.5 -127.9 556.5 Q-114.2 562.5 -108.3 556 Q-101.4 559.5 -102.4 553.5 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-178" cy="568.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="-86" cy="568.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M-171 570.5 L-169 578.8 L-167 570.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-142.8 570.5 L-140.8 576.4 L-138.8 570.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-99 570.5 L-97 577.9 L-95 570.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1136.2 616.1 Q1134.8 599.1 1136.8 582.1 L1206.6 582.1 Q1209 599.1 1207.2 616.1 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1185.9 614.6 L1205.4 614.6 Q1207.4 599.1 1206 583.1 L1185.9 583.1 Z" fill="#412d3f" opacity="0.75"/>
<rect x="1147.4" y="592" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="1182.9" y="592" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M1129.2 585.1 Q1147.9 565.6 1172.6 550.1 Q1196.4 565.6 1214.2 585.1 Q1171.7 590.1 1129.2 585.1 Z" fill="#723b29" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M1172.6 551.1 Q1195.4 566.6 1212.7 584.6 Q1175.7 588.1 1172.6 587.1 Z" fill="#4f271c"/>
<path d="M1172.6 548.6 L1147.4 570.4 Q1155 577.4 1161.3 572.9 Q1168.6 579.4 1176.6 573.4 Q1187.1 579.4 1191.9 572.9 Q1197.7 576.4 1196.7 570.4 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-415.6 619.4 Q-417.5 599.9 -415 580.4 L-329.2 580.4 Q-326.8 599.9 -328.6 619.4 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-354.7 617.9 L-330.4 617.9 Q-328.4 599.9 -329.8 581.4 L-354.7 581.4 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="-407.6" y="591.7" width="13" height="16.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-378.6" y="591.7" width="13" height="16.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-349.6" y="591.7" width="13" height="16.4" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-422.6 583.4 Q-401.4 563.9 -374.1 548.4 Q-344.9 563.9 -321.6 583.4 Q-372.1 588.4 -422.6 583.4 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-374.1 549.4 Q-345.9 564.9 -323.1 582.9 Q-368.1 586.4 -374.1 585.4 Z" fill="#382b1e"/>
<path d="M-374.1 546.9 L-402.2 568.7 Q-393.8 575.7 -386.8 571.2 Q-378.1 577.7 -370.1 571.7 Q-355.8 577.7 -349.8 571.2 Q-342.7 574.7 -343.7 568.7 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-293.3 625 Q-294.5 607.5 -292.7 590 L-225.9 590 Q-223.8 607.5 -225.3 625 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-245.7 623.5 L-227.1 623.5 Q-225.1 607.5 -226.5 591 L-245.7 591 Z" fill="#334632" opacity="0.75"/>
<rect x="-282.8" y="600.1" width="13" height="14.7" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-248.8" y="600.1" width="13" height="14.7" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-300.3 593 Q-281.2 575 -256 561 Q-234.2 575 -218.3 593 Q-259.3 598 -300.3 593 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-256 562 Q-235.2 576 -219.8 592.5 Q-255.3 596 -256 595 Z" fill="#382b1e"/>
<path d="M-256 559.5 L-281.7 579.5 Q-274 586.5 -267.6 582 Q-260 588.5 -252 582.5 Q-242.9 588.5 -238.5 582 Q-233.2 585.5 -234.2 579.5 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="60" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="41.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="41.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M44.6 640V623.2L47.4 619L50.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M70.5 640V623.2L73.3 619L76.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M45.5 636.5L49.3 634.1M45.5 631.6L49.3 629.2M45.5 626.7L49.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M71.4 636.5L75.2 634.1M71.4 631.6L75.2 629.2M71.4 626.7L75.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="100" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="81.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="81.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M84.6 640V623.2L87.4 619L90.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M110.5 640V623.2L113.3 619L116.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M85.5 636.5L89.3 634.1M85.5 631.6L89.3 629.2M85.5 626.7L89.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M111.4 636.5L115.2 634.1M111.4 631.6L115.2 629.2M111.4 626.7L115.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="140" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="121.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="121.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M124.6 640V623.2L127.4 619L130.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M150.5 640V623.2L153.3 619L156.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M125.5 636.5L129.3 634.1M125.5 631.6L129.3 629.2M125.5 626.7L129.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M151.4 636.5L155.2 634.1M151.4 631.6L155.2 629.2M151.4 626.7L155.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="180" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="161.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="161.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M164.6 640V623.2L167.4 619L170.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M190.5 640V623.2L193.3 619L196.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M165.5 636.5L169.3 634.1M165.5 631.6L169.3 629.2M165.5 626.7L169.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M191.4 636.5L195.2 634.1M191.4 631.6L195.2 629.2M191.4 626.7L195.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="220" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="201.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="201.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M204.6 640V623.2L207.4 619L210.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M230.5 640V623.2L233.3 619L236.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M205.5 636.5L209.3 634.1M205.5 631.6L209.3 629.2M205.5 626.7L209.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M231.4 636.5L235.2 634.1M231.4 631.6L235.2 629.2M231.4 626.7L235.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="260" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="241.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="241.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M244.6 640V623.2L247.4 619L250.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M270.5 640V623.2L273.3 619L276.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M245.5 636.5L249.3 634.1M245.5 631.6L249.3 629.2M245.5 626.7L249.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M271.4 636.5L275.2 634.1M271.4 631.6L275.2 629.2M271.4 626.7L275.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="300" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="281.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="281.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M284.6 640V623.2L287.4 619L290.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M310.5 640V623.2L313.3 619L316.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M285.5 636.5L289.3 634.1M285.5 631.6L289.3 629.2M285.5 626.7L289.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M311.4 636.5L315.2 634.1M311.4 631.6L315.2 629.2M311.4 626.7L315.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="340" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="321.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="321.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M324.6 640V623.2L327.4 619L330.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M350.5 640V623.2L353.3 619L356.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M325.5 636.5L329.3 634.1M325.5 631.6L329.3 629.2M325.5 626.7L329.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M351.4 636.5L355.2 634.1M351.4 631.6L355.2 629.2M351.4 626.7L355.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="380" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="361.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="361.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M364.6 640V623.2L367.4 619L370.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M390.5 640V623.2L393.3 619L396.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M365.5 636.5L369.3 634.1M365.5 631.6L369.3 629.2M365.5 626.7L369.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M391.4 636.5L395.2 634.1M391.4 631.6L395.2 629.2M391.4 626.7L395.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="420" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="401.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="401.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M404.6 640V623.2L407.4 619L410.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M430.5 640V623.2L433.3 619L436.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M405.5 636.5L409.3 634.1M405.5 631.6L409.3 629.2M405.5 626.7L409.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M431.4 636.5L435.2 634.1M431.4 631.6L435.2 629.2M431.4 626.7L435.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="460" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="441.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="441.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M444.6 640V623.2L447.4 619L450.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M470.5 640V623.2L473.3 619L476.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M445.5 636.5L449.3 634.1M445.5 631.6L449.3 629.2M445.5 626.7L449.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M471.4 636.5L475.2 634.1M471.4 631.6L475.2 629.2M471.4 626.7L475.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="500" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="481.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="481.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M484.6 640V623.2L487.4 619L490.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M510.5 640V623.2L513.3 619L516.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M485.5 636.5L489.3 634.1M485.5 631.6L489.3 629.2M485.5 626.7L489.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M511.4 636.5L515.2 634.1M511.4 631.6L515.2 629.2M511.4 626.7L515.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="540" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="521.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="521.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M524.6 640V623.2L527.4 619L530.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M550.5 640V623.2L553.3 619L556.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M525.5 636.5L529.3 634.1M525.5 631.6L529.3 629.2M525.5 626.7L529.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M551.4 636.5L555.2 634.1M551.4 631.6L555.2 629.2M551.4 626.7L555.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="580" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="561.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="561.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M564.6 640V623.2L567.4 619L570.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M590.5 640V623.2L593.3 619L596.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M565.5 636.5L569.3 634.1M565.5 631.6L569.3 629.2M565.5 626.7L569.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M591.4 636.5L595.2 634.1M591.4 631.6L595.2 629.2M591.4 626.7L595.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="620" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="601.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="601.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M604.6 640V623.2L607.4 619L610.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M630.5 640V623.2L633.3 619L636.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M605.5 636.5L609.3 634.1M605.5 631.6L609.3 629.2M605.5 626.7L609.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M631.4 636.5L635.2 634.1M631.4 631.6L635.2 629.2M631.4 626.7L635.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="660" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="641.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="641.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M644.6 640V623.2L647.4 619L650.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M670.5 640V623.2L673.3 619L676.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M645.5 636.5L649.3 634.1M645.5 631.6L649.3 629.2M645.5 626.7L649.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M671.4 636.5L675.2 634.1M671.4 631.6L675.2 629.2M671.4 626.7L675.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="700" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="681.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="681.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M684.6 640V623.2L687.4 619L690.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M710.5 640V623.2L713.3 619L716.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M685.5 636.5L689.3 634.1M685.5 631.6L689.3 629.2M685.5 626.7L689.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M711.4 636.5L715.2 634.1M711.4 631.6L715.2 629.2M711.4 626.7L715.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="740" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="721.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="721.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M724.6 640V623.2L727.4 619L730.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M750.5 640V623.2L753.3 619L756.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M725.5 636.5L729.3 634.1M725.5 631.6L729.3 629.2M725.5 626.7L729.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M751.4 636.5L755.2 634.1M751.4 631.6L755.2 629.2M751.4 626.7L755.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="780" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="761.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="761.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M764.6 640V623.2L767.4 619L770.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M790.5 640V623.2L793.3 619L796.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M765.5 636.5L769.3 634.1M765.5 631.6L769.3 629.2M765.5 626.7L769.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M791.4 636.5L795.2 634.1M791.4 631.6L795.2 629.2M791.4 626.7L795.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="820" cy="640" rx="16.8" ry="2.5" fill="rgba(20,30,40,.35)"/><rect x="801.8" y="624.6" width="37.1" height="4.2" rx="1.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><rect x="801.8" y="632.3" width="37.1" height="4.2" rx="1.4" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M804.6 640V623.2L807.4 619L810.2 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M830.5 640V623.2L833.3 619L836.1 623.2V640Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M805.5 636.5L809.3 634.1M805.5 631.6L809.3 629.2M805.5 626.7L809.3 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/><path d="M831.4 636.5L835.2 634.1M831.4 631.6L835.2 629.2M831.4 626.7L835.2 624.3" stroke="#9d3a2f" stroke-width="1.8" fill="none"/>
<ellipse cx="40" cy="664" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="33" y="651.4" width="6.3" height="12.6" fill="#50381f" stroke="#2b1a10" stroke-width="1.8"/><path d="M35.8 622L51.2 652.8H20.4Z" fill="#133226" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M35.8 622L43.5 637.4Q39.7 634.6 35.8 638.1Q32 634.6 28.1 637.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M35.8 609.4L48.4 636H23.2Z" fill="#194333" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M35.8 609.4L44.1 626.9Q39.9 624.1 35.8 627.6Q31.7 624.1 27.5 626.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M35.8 601L44.9 622H26.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M35.8 601L40.1 610.8Q37.9 608 35.8 611.5Q33.7 608 31.5 610.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="860" cy="664" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="853" y="651.4" width="6.3" height="12.6" fill="#50381f" stroke="#2b1a10" stroke-width="1.8"/><path d="M855.8 622L871.2 652.8H840.4Z" fill="#133226" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M855.8 622L863.5 637.4Q859.7 634.6 855.8 638.1Q852 634.6 848.1 637.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M855.8 609.4L868.4 636H843.2Z" fill="#194333" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M855.8 609.4L864.1 626.9Q859.9 624.1 855.8 627.6Q851.7 624.1 847.5 626.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M855.8 601L864.9 622H846.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M855.8 601L860.1 610.8Q857.9 608 855.8 611.5Q853.7 608 851.5 610.8Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="168.6" cy="694.4" rx="52.8" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="168.1" cy="697" rx="59.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="168.1" cy="697" rx="42.6" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="168.1" cy="697" rx="28.4" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="168.1" cy="697" rx="15.4" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="182.3" y="621.7" width="10" height="26" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="187.3" cy="621.7" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M131.1 692 Q129.7 675 131.7 658 L204.5 658 Q206.2 675 205.1 692 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M182.9 690.5 L203.3 690.5 Q205.3 675 203.9 659 L182.9 659 Z" fill="#412d3f" opacity="0.75"/>
<rect x="132.1" y="687.5" width="72" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M134.1 690 V659M168.1 690 V659M202.1 690 V659" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="149.6" cy="675" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="149.6" cy="675" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="149.6" cy="675" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="143.1" y="667.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="144.3" y="675.8" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M149.6 668.9 V681.2 M144.1 674.3 H155.1" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="149.6" cy="667.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="186.6" cy="675" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="186.6" cy="675" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="186.6" cy="675" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="180.1" y="667.9" width="13" height="14.3" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="181.3" y="675.8" width="10.6" height="5.2" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M186.6 668.9 V681.2 M181.1 674.3 H192.1" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="186.6" cy="667.4" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M124.1 661 Q142.4 638.5 166.7 620 Q192.4 638.5 212.1 661 Q168.1 666 124.1 661 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M166.7 621 Q191.4 639.5 210.6 660.5 Q172.1 664 166.7 663 Z" fill="#382b1e"/>
<path d="M166.7 618.5 L142 643.8 Q149.4 650.8 155.5 646.3 Q162.7 652.8 170.7 646.8 Q182.5 652.8 187.7 646.3 Q194 649.8 193 643.8 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="129.1" cy="660.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="207.1" cy="660.5" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M136.1 662.5 L138.1 670.4 L140.1 662.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M158.7 662.5 L160.7 670 L162.7 662.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M194.1 662.5 L196.1 670.4 L198.1 662.5 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="405.4" cy="696" rx="56.3" ry="4.4" fill="rgba(4,10,8,.5)"/>
<ellipse cx="405.3" cy="698.6" rx="63.2" ry="9" fill="#ffb347" opacity="0.066"/>
<ellipse cx="405.3" cy="698.6" rx="45.5" ry="6.5" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="405.3" cy="698.6" rx="30.3" ry="4.3" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="405.3" cy="698.6" rx="16.4" ry="2.3" fill="#ffb347" opacity="0.14300000000000002"/>
<rect x="420.8" y="629.2" width="10" height="24.2" rx="1.5" fill="#73282f" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="425.8" cy="629.2" rx="7.2" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M365.8 693.6 Q364.4 678.1 366.4 662.6 L444.2 662.6 Q446 678.1 444.8 693.6 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M421.1 692.1 L443 692.1 Q445 678.1 443.6 663.6 L421.1 663.6 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="366.8" y="689.1" width="77" height="3.5" fill="rgba(43,26,16,.28)"/>
<path d="M368.8 691.6 V663.6M405.3 691.6 V663.6M441.8 691.6 V663.6" fill="none" stroke="rgba(43,26,16,.55)" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="379" cy="678.1" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="379" cy="678.1" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="379" cy="678.1" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="372.5" y="671.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="373.7" y="678.8" width="10.6" height="4.7" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M379 672.6 V683.6 M373.5 677.5 H384.5" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="379" cy="671.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="405.3" cy="678.1" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="405.3" cy="678.1" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="405.3" cy="678.1" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="398.8" y="671.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="400" y="678.8" width="10.6" height="4.7" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M405.3 672.6 V683.6 M399.8 677.5 H410.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="405.3" cy="671.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="431.6" cy="678.1" r="20" fill="#ffb347" opacity="0.11900000000000001"/>
<circle cx="431.6" cy="678.1" r="13.6" fill="#ffb347" opacity="0.17"/>
<circle cx="431.6" cy="678.1" r="8" fill="#ffb347" opacity="0.272"/>
<rect x="425.1" y="671.6" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="426.3" y="678.8" width="10.6" height="4.7" rx="1.2" fill="#ff9f2e" opacity="0.8"/>
<path d="M431.6 672.6 V683.6 M426.1 677.5 H437.1" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="431.6" cy="671.1" rx="8.1" ry="2.2" fill="#94a39c" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M358.8 665.6 Q378.7 645.1 404.6 628.6 Q431.2 645.1 451.8 665.6 Q405.3 670.6 358.8 665.6 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M404.6 629.6 Q430.2 646.1 450.3 665.1 Q409.3 668.6 404.6 667.6 Z" fill="#272733"/>
<path d="M404.6 627.1 L378 650.1 Q386 657.1 392.6 652.6 Q400.6 659.1 408.6 653.1 Q421 659.1 426.5 652.6 Q433 656.1 432 650.1 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="363.8" cy="665.1" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="446.8" cy="665.1" rx="6" ry="3" fill="#94a39c" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M370.8 667.1 L372.8 673.9 L374.8 667.1 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M395.4 667.1 L397.4 673.3 L399.4 667.1 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M433.8 667.1 L435.8 675.1 L437.8 667.1 Z" fill="#72867e" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-171.3 755.2 Q-172.7 739.2 -170.7 723.2 L-96.9 723.2 Q-94.7 739.2 -96.3 755.2 Z" fill="#7c572f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-118.8 753.7 L-98.1 753.7 Q-96.1 739.2 -97.5 724.2 L-118.8 724.2 Z" fill="#5b3e21" opacity="0.75"/>
<rect x="-165.3" y="732.5" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-140.3" y="732.5" width="13" height="13.4" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="-115.3" y="732.5" width="13" height="13.4" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M-178.3 726.2 Q-158.9 706.7 -133.5 691.2 Q-108.4 706.7 -89.3 726.2 Q-133.8 731.2 -178.3 726.2 Z" fill="#244737" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M-133.5 692.2 Q-109.4 707.7 -90.8 725.7 Q-129.8 729.2 -133.5 728.2 Z" fill="#183328"/>
<path d="M-133.5 689.7 L-159.5 711.5 Q-151.7 718.5 -145.2 714 Q-137.5 720.5 -129.5 714.5 Q-118.1 720.5 -113 714 Q-106.9 717.5 -107.9 711.5 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M789.4 756.8 Q788.1 741.3 790 725.8 L857.8 725.8 Q860 741.3 858.4 756.8 Z" fill="#5b3b51" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M837.7 755.3 L856.6 755.3 Q858.6 741.3 857.2 726.8 L837.7 726.8 Z" fill="#412d3f" opacity="0.75"/>
<rect x="800.2" y="734.8" width="13" height="13" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="834.7" y="734.8" width="13" height="13" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M782.4 728.8 Q800.3 708.3 824.2 691.8 Q847.8 708.3 865.4 728.8 Q823.9 733.8 782.4 728.8 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M824.2 692.8 Q846.8 709.3 863.9 728.3 Q827.9 731.8 824.2 730.8 Z" fill="#272733"/>
<path d="M824.2 690.3 L800 713.2 Q807.3 720.2 813.3 715.7 Q820.2 722.2 828.2 716.2 Q838.6 722.2 843.4 715.7 Q849.1 719.2 848.1 713.2 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-372.9" cy="757.7" rx="19.3" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-381.7" y="741.9" width="7.9" height="15.8" fill="#50381f" stroke="#2b1a10" stroke-width="2.2"/><path d="M-378.2 704.9L-358.8 743.6H-397.5Z" fill="#133226" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-378.2 704.9L-368.5 724.3Q-373.4 720.8 -378.2 725.2Q-383 720.8 -387.9 724.3Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-378.2 689.1L-362.4 722.5H-394Z" fill="#194333" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-378.2 689.1L-367.8 711.1Q-373 707.6 -378.2 712Q-383.4 707.6 -388.6 711.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-378.2 678.6L-366.8 704.9H-389.6Z" fill="#245944" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-378.2 678.6L-372.8 690.9Q-375.5 687.4 -378.2 691.8Q-380.8 687.4 -383.5 690.9Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-384.3 736.6Q-373.4 738.5 -362.4 736.6" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-373.4" cy="739.9" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="-373.4" cy="739.9" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="-373.4" cy="739.9" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-380.8 722.5Q-373.4 723.6 -365.9 722.5" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-373.4" cy="725.4" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="-373.4" cy="725.4" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="-373.4" cy="725.4" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M177.7 757.7 Q176.1 740.2 178.3 722.7 L247.1 722.7 Q249 740.2 247.7 757.7 Z" fill="#475e44" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M226.7 756.2 L245.9 756.2 Q247.9 740.2 246.5 723.7 L226.7 723.7 Z" fill="#334632" opacity="0.75"/>
<rect x="188.7" y="732.9" width="13" height="14.7" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="223.7" y="732.9" width="13" height="14.7" rx="2.2" fill="#17201c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M170.7 725.7 Q189.7 703.7 214.6 685.7 Q237.7 703.7 254.7 725.7 Q212.7 730.7 170.7 725.7 Z" fill="#4f3b2a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M214.6 686.7 Q236.7 704.7 253.2 725.2 Q216.7 728.7 214.6 727.7 Z" fill="#382b1e"/>
<path d="M214.6 684.2 L189.2 708.9 Q196.8 715.9 203.1 711.4 Q210.6 717.9 218.6 711.9 Q228.6 717.9 233.2 711.4 Q238.9 714.9 237.9 708.9 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="1068.1" cy="759.2" rx="17.8" ry="4" fill="rgba(20,30,40,.35)"/><rect x="1060" y="744.7" width="7.3" height="14.6" fill="#50381f" stroke="#2b1a10" stroke-width="2"/><path d="M1063.3 710.7L1081.1 746.3H1045.5Z" fill="#133226" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1063.3 710.7L1072.2 728.5Q1067.7 725.3 1063.3 729.3Q1058.8 725.3 1054.4 728.5Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1063.3 696.1L1077.8 726.9H1048.7Z" fill="#194333" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1063.3 696.1L1072.8 716.4Q1068 713.1 1063.3 717.2Q1058.5 713.1 1053.7 716.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1063.3 686.4L1073.8 710.7H1052.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1063.3 686.4L1068.2 697.7Q1065.7 694.5 1063.3 698.5Q1060.8 694.5 1058.3 697.7Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="586.4" cy="761" rx="18.2" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="578.1" y="746.1" width="7.4" height="14.9" fill="#50381f" stroke="#2b1a10" stroke-width="2.1"/><path d="M581.4 711.4L599.6 747.8H563.2Z" fill="#133226" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M581.4 711.4L590.5 729.6Q586 726.3 581.4 730.4Q576.9 726.3 572.3 729.6Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M581.4 696.5L596.3 727.9H566.5Z" fill="#194333" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M581.4 696.5L591.2 717.2Q586.3 713.9 581.4 718Q576.5 713.9 571.7 717.2Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M581.4 686.6L592.2 711.4H570.7Z" fill="#245944" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M581.4 686.6L586.5 698.2Q583.9 694.8 581.4 699Q578.9 694.8 576.4 698.2Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<path d="M662 762.5 Q660.6 746 662.6 729.5 L745.4 729.5 Q747.4 746 746 762.5 Z" fill="#47565e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M720.8 761 L744.2 761 Q746.2 746 744.8 730.5 L720.8 730.5 Z" fill="#34414a" opacity="0.75"/>
<rect x="669.5" y="739.1" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="697.5" y="739.1" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<rect x="725.5" y="739.1" width="13" height="13.9" rx="2.2" fill="#ffd166" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<path d="M655 732.5 Q676.9 712.5 704.8 696.5 Q731.9 712.5 753 732.5 Q704 737.5 655 732.5 Z" fill="#383744" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M704.8 697.5 Q730.9 713.5 751.5 732 Q708 735.5 704.8 734.5 Z" fill="#272733"/>
<path d="M704.8 695 L675.9 717.4 Q684.5 724.4 691.8 719.9 Q700.8 726.4 708.8 720.4 Q721.5 726.4 727.1 719.9 Q733.7 723.4 732.7 717.4 Z" fill="#94a39c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/>
<ellipse cx="-251.2" cy="764.7" rx="21.6" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="-261" y="747.1" width="8.8" height="17.7" fill="#50381f" stroke="#2b1a10" stroke-width="2.5"/><path d="M-257.1 705.8L-235.5 749H-278.7Z" fill="#133226" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-257.1 705.8L-246.3 727.4Q-251.7 723.5 -257.1 728.4Q-262.5 723.5 -267.9 727.4Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-257.1 688.2L-239.4 725.5H-274.8Z" fill="#194333" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-257.1 688.2L-245.5 712.7Q-251.3 708.8 -257.1 713.7Q-262.9 708.8 -268.7 712.7Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-257.1 676.4L-244.3 705.8H-269.9Z" fill="#245944" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-257.1 676.4L-251.1 690.1Q-254.2 686.2 -257.1 691.1Q-260.1 686.2 -263.1 690.1Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-264 741.2Q-251.7 743.6 -239.4 741.2" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-255.8" cy="744.7" r="5.2" fill="#ffd166" opacity="0.17"/>
<circle cx="-255.8" cy="744.7" r="3.4" fill="#ffd166" opacity="0.2"/>
<circle cx="-255.8" cy="744.7" r="2" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-247.6" cy="744.7" r="5.2" fill="#ff5a4a" opacity="0.17"/>
<circle cx="-247.6" cy="744.7" r="3.4" fill="#ff5a4a" opacity="0.2"/>
<circle cx="-247.6" cy="744.7" r="2" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-260.1 725.5Q-251.7 726.8 -243.4 725.5" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-251.7" cy="728.5" r="4.9" fill="#ffd166" opacity="0.17"/>
<circle cx="-251.7" cy="728.5" r="3.2" fill="#ffd166" opacity="0.2"/>
<circle cx="-251.7" cy="728.5" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M100 -8Q200 4 300 -8" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="115.4" cy="-3.9" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="115.4" cy="-3.9" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="115.4" cy="-3.9" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="130.8" cy="-2.5" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="130.8" cy="-2.5" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="130.8" cy="-2.5" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="146.2" cy="-1.3" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="146.2" cy="-1.3" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="146.2" cy="-1.3" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="161.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="161.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="161.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="176.9" cy="0.1" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="176.9" cy="0.1" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="176.9" cy="0.1" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="192.3" cy="0.4" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="192.3" cy="0.4" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="192.3" cy="0.4" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="207.7" cy="0.4" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="207.7" cy="0.4" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="207.7" cy="0.4" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="223.1" cy="0.1" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="223.1" cy="0.1" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="223.1" cy="0.1" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="238.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="238.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="238.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="253.8" cy="-1.3" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="253.8" cy="-1.3" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="253.8" cy="-1.3" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="269.2" cy="-2.5" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="269.2" cy="-2.5" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="269.2" cy="-2.5" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="284.6" cy="-3.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="284.6" cy="-3.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="284.6" cy="-3.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M300 -8Q400 4 500 -8" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="315.4" cy="-3.9" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="315.4" cy="-3.9" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="315.4" cy="-3.9" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="330.8" cy="-2.5" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="330.8" cy="-2.5" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="330.8" cy="-2.5" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="346.2" cy="-1.3" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="346.2" cy="-1.3" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="346.2" cy="-1.3" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="361.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="361.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="361.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="376.9" cy="0.1" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="376.9" cy="0.1" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="376.9" cy="0.1" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="392.3" cy="0.4" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="392.3" cy="0.4" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="392.3" cy="0.4" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="407.7" cy="0.4" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="407.7" cy="0.4" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="407.7" cy="0.4" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="423.1" cy="0.1" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="423.1" cy="0.1" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="423.1" cy="0.1" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="438.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="438.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="438.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="453.8" cy="-1.3" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="453.8" cy="-1.3" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="453.8" cy="-1.3" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="469.2" cy="-2.5" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="469.2" cy="-2.5" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="469.2" cy="-2.5" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="484.6" cy="-3.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="484.6" cy="-3.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="484.6" cy="-3.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M500 -8Q600 4 700 -8" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="515.4" cy="-3.9" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="515.4" cy="-3.9" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="515.4" cy="-3.9" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="530.8" cy="-2.5" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="530.8" cy="-2.5" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="530.8" cy="-2.5" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="546.2" cy="-1.3" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="546.2" cy="-1.3" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="546.2" cy="-1.3" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="561.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="561.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="561.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="576.9" cy="0.1" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="576.9" cy="0.1" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="576.9" cy="0.1" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="592.3" cy="0.4" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="592.3" cy="0.4" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="592.3" cy="0.4" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="607.7" cy="0.4" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="607.7" cy="0.4" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="607.7" cy="0.4" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="623.1" cy="0.1" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="623.1" cy="0.1" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="623.1" cy="0.1" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="638.5" cy="-0.5" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="638.5" cy="-0.5" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="638.5" cy="-0.5" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="653.8" cy="-1.3" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="653.8" cy="-1.3" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="653.8" cy="-1.3" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="669.2" cy="-2.5" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="669.2" cy="-2.5" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="669.2" cy="-2.5" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="684.6" cy="-3.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="684.6" cy="-3.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="684.6" cy="-3.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M100 -8Q65 -1.2 30 -4" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="86" cy="-3.3" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="86" cy="-3.3" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="86" cy="-3.3" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="72" cy="-1.7" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="72" cy="-1.7" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="72" cy="-1.7" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="58" cy="-0.9" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="58" cy="-0.9" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="58" cy="-0.9" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="44" cy="-0.9" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="44" cy="-0.9" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="44" cy="-0.9" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M700 -8Q750 0 800 -4Q835 1 870 -6" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="714.3" cy="-3.6" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="714.3" cy="-3.6" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="714.3" cy="-3.6" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="728.6" cy="-2" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="728.6" cy="-2" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="728.6" cy="-2" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="742.9" cy="-0.9" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="742.9" cy="-0.9" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="742.9" cy="-0.9" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="757.1" cy="-0.4" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="757.1" cy="-0.4" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="757.1" cy="-0.4" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="771.4" cy="-0.3" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="771.4" cy="-0.3" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="771.4" cy="-0.3" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="785.7" cy="-0.7" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="785.7" cy="-0.7" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="785.7" cy="-0.7" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="814" cy="-0.1" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="814" cy="-0.1" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="814" cy="-0.1" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="828" cy="0.5" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="828" cy="0.5" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="828" cy="0.5" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="842" cy="0.1" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="842" cy="0.1" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="842" cy="0.1" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="856" cy="-1.3" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="856" cy="-1.3" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="856" cy="-1.3" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M60 624Q80 628 100 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="70" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="70" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="70" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="80" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="80" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="80" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="90" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="90" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="90" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M100 624Q120 628 140 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="110" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="110" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="110" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="120" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="120" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="120" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="130" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="130" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="130" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M140 624Q160 628 180 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="150" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="150" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="150" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="160" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="160" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="160" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="170" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="170" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="170" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M180 624Q200 628 220 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="190" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="190" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="190" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="200" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="200" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="200" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="210" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="210" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="210" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M220 624Q240 628 260 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="230" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="230" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="230" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="240" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="240" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="240" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="250" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="250" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="250" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M260 624Q280 628 300 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="270" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="270" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="270" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="280" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="280" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="280" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="290" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="290" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="290" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M300 624Q320 628 340 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="310" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="310" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="310" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="320" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="320" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="320" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="330" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="330" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="330" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M340 624Q360 628 380 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="350" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="350" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="350" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="360" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="360" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="360" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="370" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="370" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="370" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M380 624Q400 628 420 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="390" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="390" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="390" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="400" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="400" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="400" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="410" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="410" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="410" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M420 624Q440 628 460 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="430" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="430" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="430" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="440" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="440" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="440" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="450" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="450" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="450" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M460 624Q480 628 500 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="470" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="470" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="470" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="480" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="480" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="480" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="490" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="490" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="490" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M500 624Q520 628 540 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="510" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="510" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="510" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="520" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="520" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="520" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="530" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="530" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="530" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M540 624Q560 628 580 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="550" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="550" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="550" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="560" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="560" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="560" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="570" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="570" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="570" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M580 624Q600 628 620 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="590" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="590" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="590" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="600" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="600" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="600" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="610" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="610" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="610" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M620 624Q640 628 660 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="630" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="630" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="630" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="640" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="640" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="640" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="650" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="650" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="650" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M660 624Q680 628 700 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="670" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="670" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="670" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="680" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="680" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="680" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="690" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="690" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="690" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M700 624Q720 628 740 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="710" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="710" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="710" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="720" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="720" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="720" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="730" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="730" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="730" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M740 624Q760 628 780 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="750" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="750" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="750" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="760" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="760" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="760" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="770" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="770" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="770" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M780 624Q800 628 820 624" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="790" cy="627.9" r="6" fill="#ff5a4a" opacity="0.17"/>
<circle cx="790" cy="627.9" r="3.9" fill="#ff5a4a" opacity="0.2"/>
<circle cx="790" cy="627.9" r="2.3" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="800" cy="628.4" r="6" fill="#ffd166" opacity="0.17"/>
<circle cx="800" cy="628.4" r="3.9" fill="#ffd166" opacity="0.2"/>
<circle cx="800" cy="628.4" r="2.3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="810" cy="627.9" r="6" fill="#7ae08a" opacity="0.17"/>
<circle cx="810" cy="627.9" r="3.9" fill="#7ae08a" opacity="0.2"/>
<circle cx="810" cy="627.9" r="2.3" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-201 267Q-170.5 271.6 -140 269Q-109.5 271.6 -79 267" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-188.8" cy="271" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="-188.8" cy="271" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="-188.8" cy="271" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-176.6" cy="271.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="-176.6" cy="271.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="-176.6" cy="271.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-164.4" cy="272.3" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="-164.4" cy="272.3" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="-164.4" cy="272.3" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-152.2" cy="272.2" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="-152.2" cy="272.2" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="-152.2" cy="272.2" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-127.8" cy="272.2" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="-127.8" cy="272.2" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="-127.8" cy="272.2" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-115.6" cy="272.3" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="-115.6" cy="272.3" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="-115.6" cy="272.3" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-103.4" cy="271.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="-103.4" cy="271.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="-103.4" cy="271.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="-91.2" cy="271" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="-91.2" cy="271" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="-91.2" cy="271" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M895 281Q926.5 285.6 958 283Q989.5 285.6 1021 281" fill="none" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="907.6" cy="285" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="907.6" cy="285" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="907.6" cy="285" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="920.2" cy="285.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="920.2" cy="285.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="920.2" cy="285.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="932.8" cy="286.3" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="932.8" cy="286.3" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="932.8" cy="286.3" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="945.4" cy="286.2" r="7" fill="#6ad0ff" opacity="0.17"/>
<circle cx="945.4" cy="286.2" r="4.6" fill="#6ad0ff" opacity="0.2"/>
<circle cx="945.4" cy="286.2" r="2.7" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="970.6" cy="286.2" r="7" fill="#ff9ab8" opacity="0.17"/>
<circle cx="970.6" cy="286.2" r="4.6" fill="#ff9ab8" opacity="0.2"/>
<circle cx="970.6" cy="286.2" r="2.7" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="983.2" cy="286.3" r="7" fill="#ff5a4a" opacity="0.17"/>
<circle cx="983.2" cy="286.3" r="4.6" fill="#ff5a4a" opacity="0.2"/>
<circle cx="983.2" cy="286.3" r="2.7" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="995.8" cy="285.9" r="7" fill="#ffd166" opacity="0.17"/>
<circle cx="995.8" cy="285.9" r="4.6" fill="#ffd166" opacity="0.2"/>
<circle cx="995.8" cy="285.9" r="2.7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="1008.4" cy="285" r="7" fill="#7ae08a" opacity="0.17"/>
<circle cx="1008.4" cy="285" r="4.6" fill="#7ae08a" opacity="0.2"/>
<circle cx="1008.4" cy="285" r="2.7" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.3"/>
<ellipse cx="450" cy="330" rx="92" ry="40" fill="#ffb347" opacity="0.048"/>
<ellipse cx="450" cy="330" rx="66.2" ry="28.8" fill="#ffb347" opacity="0.064"/>
<ellipse cx="450" cy="330" rx="44.2" ry="19.2" fill="#ffb347" opacity="0.08000000000000002"/>
<ellipse cx="450" cy="330" rx="23.9" ry="10.4" fill="#ffb347" opacity="0.10400000000000001"/>
<ellipse cx="450" cy="330" rx="38" ry="24" fill="#38342c" stroke="#2b1a10" stroke-width="1.6" opacity="0.95"/>
<path d="M450 308.9L455 322.6L474 315.1L462 326.9L484 330L462 333.1L474 344.9L455 337.4L450 351.1L445 337.4L426 344.9L438 333.1L416 330L438 326.9L426 315.1L445 322.6Z" fill="#94732f" stroke="rgba(43,26,16,.55)" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M458.4 317.4L456.4 326.1L470.3 324.8L459 330L470.3 335.2L456.4 333.9L458.4 342.6L450 335.6L441.6 342.6L443.6 333.9L429.7 335.2L441 330L429.7 324.8L443.6 326.1L441.6 317.4L450 324.4Z" fill="#b0a26d" stroke="rgba(43,26,16,.45)" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="450" cy="330" rx="8" ry="5" fill="#ffe08a" stroke="rgba(43,26,16,.6)" stroke-width="1.6"/>
<ellipse cx="190" cy="292" rx="96" ry="22" fill="#ffb347" opacity="0.072"/>
<ellipse cx="190" cy="292" rx="69.1" ry="15.8" fill="#ffb347" opacity="0.096"/>
<ellipse cx="190" cy="292" rx="46.1" ry="10.6" fill="#ffb347" opacity="0.12"/>
<ellipse cx="190" cy="292" rx="25" ry="5.7" fill="#ffb347" opacity="0.156"/>
<ellipse cx="185.3" cy="291.1" rx="73.6" ry="6.6" fill="rgba(4,10,8,.5)"/>
<path d="M140 288 V258 Q140 252 146 252 Q150 252 150 257" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M140 288 V258 Q140 252 146 252 Q150 252 150 257" fill="none" stroke="#aab4af" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M137 286 l6 -4M137 278 l6 -4M137 270 l6 -4M137 262 l6 -4" fill="none" stroke="#9e3a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M240 288 V258 Q240 252 234 252 Q230 252 230 257" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M240 288 V258 Q240 252 234 252 Q230 252 230 257" fill="none" stroke="#aab4af" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M237 286 l6 -4M237 278 l6 -4M237 270 l6 -4M237 262 l6 -4" fill="none" stroke="#9e3a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="butt"/>
<rect x="148" y="240" width="84" height="48" rx="3" fill="#936a3c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<rect x="212" y="241" width="19" height="46" fill="#664220" opacity="0.6"/>
<path d="M150 281 Q158 287 166 281 Q174 287 182 281 Q190 287 198 281 Q206 287 214 281 Q222 287 230 281 L230 277 L150 277 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M177 288 V268 Q177 253 190 253 Q203 253 203 268 V288 Z" fill="#50381f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M174 288 V268 Q174 249 190 249 Q206 249 206 268 V288" fill="none" stroke="#aab4af" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M190 253 V288" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="195" cy="273" r="2" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="185" cy="273" r="2" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="163" cy="262" r="10" fill="#aab4af" stroke="#2b1a10" stroke-width="2.6"/>
<circle cx="163" cy="262" r="7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M156 262 H170 M163 255 V269" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="217" cy="262" r="10" fill="#aab4af" stroke="#2b1a10" stroke-width="2.6"/>
<circle cx="217" cy="262" r="7" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M210 262 H224 M217 255 V269" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="153" cy="246" r="3.4" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="227" cy="246" r="3.4" fill="#428b5b" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="189" cy="244" r="3.4" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M128 246 L190 177 L252 246 Q190 252 128 246 Z" fill="#5b3b22" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/>
<path d="M190 178 L251 245 Q226 249 206 249 Q214 214 190 178 Z" fill="#442c16" opacity="0.7"/>
<circle cx="132.5" cy="238" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="144" cy="238" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="155.5" cy="238" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="167" cy="238" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="178.5" cy="238" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="190" cy="238" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="201.5" cy="238" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="213" cy="238" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="224.5" cy="238" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="236" cy="238" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="247.5" cy="238" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="144" cy="226" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="155.5" cy="226" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="167" cy="226" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="178.5" cy="226" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="190" cy="226" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="201.5" cy="226" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="213" cy="226" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="224.5" cy="226" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="236" cy="226" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="155.5" cy="214" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="167" cy="214" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="178.5" cy="214" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="190" cy="214" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="201.5" cy="214" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="213" cy="214" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="224.5" cy="214" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="167" cy="202" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="178.5" cy="202" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="190" cy="202" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="201.5" cy="202" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="213" cy="202" r="5" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="178.5" cy="191" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="190" cy="191" r="5" fill="#aab4af" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="201.5" cy="191" r="5" fill="#428b5b" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M128 246 L190 177 L252 246" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M128 246 L190 177 L252 246" fill="none" stroke="#aab4af" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M138 236.9 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M152 221.4 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M168 203.6 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M212 203.6 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M228 221.4 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M242 236.9 v7" fill="none" stroke="#aab4af" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="190" cy="183" r="7" fill="#aab4af" stroke="#2b1a10" stroke-width="2.4"/>
<path d="M190 183 m0 -5 a5 5 0 0 1 0 10 M185 183 h10" fill="none" stroke="#9e3a3a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="214" y="196" width="15" height="26" rx="2" fill="#664220" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="221.5" cy="196" rx="10" ry="3.6" fill="#aab4af" stroke="#2b1a10" stroke-width="2"/>
<circle cx="222" cy="188" r="4" fill="#aab4af" opacity="0.85"/>
<circle cx="226" cy="180" r="5" fill="#aab4af" opacity="0.65"/>
<path d="M172 287 l-3 -12 M178 287 l3 -12" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M172 287 l-3 -12 M178 287 l3 -12" fill="none" stroke="#936a3c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="175" cy="271" rx="8" ry="9" fill="#936a3c" stroke="#2b1a10" stroke-width="2"/>
<circle cx="175" cy="258" r="6.4" fill="#936a3c" stroke="#2b1a10" stroke-width="2"/>
<path d="M166 268 l-7 -4 M184 268 l7 -4" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M166 268 l-7 -4 M184 268 l7 -4" fill="none" stroke="#936a3c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="173" cy="257" r="1" fill="#2b1a10"/>
<circle cx="177" cy="257" r="1" fill="#2b1a10"/>
<path d="M172 260.6 Q175 263 178 260.6" fill="none" stroke="#9e3a3a" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="175" cy="269" r="1.5" fill="#9e3a3a"/>
<circle cx="175" cy="274" r="1.5" fill="#428b5b"/>
<path d="M131.5 288 Q131.5 280 136 280 Q140.5 280 140.5 288 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M242.5 288 Q242.5 280 247 280 Q251.5 280 251.5 288 Z" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M239.5 283 Q239.5 275 244 275 Q248.5 275 248.5 283 Z" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M127.5 283 Q127.5 275 132 275 Q136.5 275 136.5 283 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="163" cy="262" r="22" fill="#ffb347" opacity="0.098"/>
<circle cx="163" cy="262" r="15" fill="#ffb347" opacity="0.13999999999999999"/>
<circle cx="163" cy="262" r="8.8" fill="#ffb347" opacity="0.22399999999999998"/>
<circle cx="217" cy="262" r="22" fill="#ffb347" opacity="0.098"/>
<circle cx="217" cy="262" r="15" fill="#ffb347" opacity="0.13999999999999999"/>
<circle cx="217" cy="262" r="8.8" fill="#ffb347" opacity="0.22399999999999998"/>
<ellipse cx="265" cy="468" rx="92" ry="30" fill="#ffb347" opacity="0.066"/>
<ellipse cx="265" cy="468" rx="66.2" ry="21.6" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="265" cy="468" rx="44.2" ry="14.4" fill="#ffb347" opacity="0.11000000000000001"/>
<ellipse cx="265" cy="468" rx="23.9" ry="7.8" fill="#ffb347" opacity="0.14300000000000002"/>
<ellipse cx="262.272" cy="471.932" rx="65.596" ry="6.072" fill="rgba(4,10,8,.5)"/>
<ellipse cx="265.4" cy="462.64" rx="53.36" ry="15.64" fill="#5b3e21" stroke="#2b1a10" stroke-width="2.76"/>
<ellipse cx="265.4" cy="458.96" rx="49.68" ry="12.88" fill="#937951" stroke="#2b1a10" stroke-width="1.84"/>
<ellipse cx="265.4" cy="458.96" rx="20.24" ry="5.52" fill="#7c572f" opacity="0.7"/>
<rect x="258.96" y="398.24" width="12.88" height="60.72" rx="2.76" fill="#9e9378" stroke="#2b1a10" stroke-width="2.392" stroke-linejoin="round"/>
<path d="M259.88 401.92l11.04 -4.6M259.88 414.8l11.04 -4.6M259.88 427.68l11.04 -4.6M259.88 440.56l11.04 -4.6" fill="none" stroke="#9e3a3a" stroke-width="2.76" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M230.44 414.8V438.72" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M230.44 414.8V438.72" fill="none" stroke="#ffe08a" stroke-width="2.024" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M220.32 439.64l-0.92 8.28M226.76 440.56l0 8.28M235.04 440.56l0 8.28M240.56 438.72l1.84 7.36" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M220.32 439.64l-0.92 8.28M226.76 440.56l0 8.28M235.04 440.56l0 8.28M240.56 438.72l1.84 7.36" fill="none" stroke="#ffffff" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="230.44" cy="435.04" rx="11.96" ry="6.9" fill="#ffffff" stroke="#2b1a10" stroke-width="2.208"/>
<path d="M238.72 432.28Q244.24 423.08 246.08 420.32Q250.68 421.24 250.68 425.84Q246.08 429.52 243.32 435.04Z" fill="#ffffff" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M237.8 430.44Q240.56 422.16 244.24 419.4" fill="none" stroke="#9e3a3a" stroke-width="3.128" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="247" cy="424" r="1.012" fill="#2b1a10"/>
<path d="M219.4 432.28q-5.52 2.76 -3.68 8.28" fill="none" stroke="#9e3a3a" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="233.2" cy="433.2" r="1.84" fill="#9e3a3a" stroke="#2b1a10" stroke-width="0.92"/>
<path d="M302.2 414.8V436.88" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M302.2 414.8V436.88" fill="none" stroke="#ffe08a" stroke-width="2.024" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312.32 437.8l-0.92 8.28M305.88 438.72l0 8.28M297.6 438.72l0 8.28M292.08 436.88l1.84 7.36" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312.32 437.8l-0.92 8.28M305.88 438.72l0 8.28M297.6 438.72l0 8.28M292.08 436.88l1.84 7.36" fill="none" stroke="#ff9ab8" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="302.2" cy="433.2" rx="11.96" ry="6.9" fill="#ff9ab8" stroke="#2b1a10" stroke-width="2.208"/>
<path d="M293.92 430.44Q288.4 421.24 286.56 418.48Q281.96 419.4 281.96 424Q286.56 427.68 289.32 433.2Z" fill="#ff9ab8" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M294.84 428.6Q292.08 420.32 288.4 417.56" fill="none" stroke="#6ad0ff" stroke-width="3.128" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="285.64" cy="422.16" r="1.012" fill="#2b1a10"/>
<path d="M313.24 430.44q-5.52 2.76 -3.68 8.28" fill="none" stroke="#6ad0ff" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="299.44" cy="431.36" r="1.84" fill="#9e3a3a" stroke="#2b1a10" stroke-width="0.92"/>
<path d="M252.52 414.8V447.92" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M252.52 414.8V447.92" fill="none" stroke="#ffe08a" stroke-width="2.024" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M242.4 448.84l-0.92 8.28M248.84 449.76l0 8.28M257.12 449.76l0 8.28M262.64 447.92l1.84 7.36" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M242.4 448.84l-0.92 8.28M248.84 449.76l0 8.28M257.12 449.76l0 8.28M262.64 447.92l1.84 7.36" fill="none" stroke="#ffd166" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="252.52" cy="444.24" rx="11.96" ry="6.9" fill="#ffd166" stroke="#2b1a10" stroke-width="2.208"/>
<path d="M260.8 441.48Q266.32 432.28 268.16 429.52Q272.76 430.44 272.76 435.04Q268.16 438.72 265.4 444.24Z" fill="#ffd166" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M259.88 439.64Q262.64 431.36 266.32 428.6" fill="none" stroke="#9e3a3a" stroke-width="3.128" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="269.08" cy="433.2" r="1.012" fill="#2b1a10"/>
<path d="M241.48 441.48q-5.52 2.76 -3.68 8.28" fill="none" stroke="#9e3a3a" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="255.28" cy="442.4" r="1.84" fill="#9e3a3a" stroke="#2b1a10" stroke-width="0.92"/>
<path d="M281.96 414.8V449.76" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M281.96 414.8V449.76" fill="none" stroke="#ffe08a" stroke-width="2.024" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292.08 450.68l-0.92 8.28M285.64 451.6l0 8.28M277.36 451.6l0 8.28M271.84 449.76l1.84 7.36" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M292.08 450.68l-0.92 8.28M285.64 451.6l0 8.28M277.36 451.6l0 8.28M271.84 449.76l1.84 7.36" fill="none" stroke="#bfe6ff" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="281.96" cy="446.08" rx="11.96" ry="6.9" fill="#bfe6ff" stroke="#2b1a10" stroke-width="2.208"/>
<path d="M273.68 443.32Q268.16 434.12 266.32 431.36Q261.72 432.28 261.72 436.88Q266.32 440.56 269.08 446.08Z" fill="#bfe6ff" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M274.6 441.48Q271.84 433.2 268.16 430.44" fill="none" stroke="#7ae08a" stroke-width="3.128" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="265.4" cy="435.04" r="1.012" fill="#2b1a10"/>
<path d="M293 443.32q-5.52 2.76 -3.68 8.28" fill="none" stroke="#7ae08a" stroke-width="2.208" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="279.2" cy="444.24" r="1.84" fill="#9e3a3a" stroke="#2b1a10" stroke-width="0.92"/>
<path d="M265.4 378L210.2 411.12Q217.1 421.24 224 411.12Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L224 411.12Q230.9 421.24 237.8 411.12Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L237.8 411.12Q244.7 421.24 251.6 411.12Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L251.6 411.12Q258.5 421.24 265.4 411.12Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L265.4 411.12Q272.3 421.24 279.2 411.12Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L279.2 411.12Q286.1 421.24 293 411.12Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L293 411.12Q299.9 421.24 306.8 411.12Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L306.8 411.12Q313.7 421.24 320.6 411.12Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<path d="M265.4 378L210.2 411.12Q265.4 419.4 320.6 411.12Z" fill="none" stroke="#2b1a10" stroke-width="2.76" stroke-linejoin="round"/>
<path d="M265.4 378L320.6 411.12Q283.8 415.72 272.76 412.96" fill="none"/>
<path d="M264.48 378.92Q241.48 394.56 224.92 403.76" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3.68" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M265.4 377.08V366.96" fill="none" stroke="#2b1a10" stroke-width="2.76" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M265.4 366.96l14.72 3.68l-14.72 4.6Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.024" stroke-linejoin="round"/>
<circle cx="265.4" cy="378" r="4.6" fill="#ffe08a" stroke="#2b1a10" stroke-width="2.024"/>
<circle cx="217.1" cy="419.4" r="9.2" fill="#ff5a4a" opacity="0.2"/>
<circle cx="217.1" cy="419.4" r="5.52" fill="#ff5a4a" opacity="0.28"/>
<circle cx="217.1" cy="419.4" r="2.76" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="230.9" cy="419.4" r="9.2" fill="#ffd166" opacity="0.2"/>
<circle cx="230.9" cy="419.4" r="5.52" fill="#ffd166" opacity="0.28"/>
<circle cx="230.9" cy="419.4" r="2.76" fill="#ffd166" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="244.7" cy="419.4" r="9.2" fill="#7ae08a" opacity="0.2"/>
<circle cx="244.7" cy="419.4" r="5.52" fill="#7ae08a" opacity="0.28"/>
<circle cx="244.7" cy="419.4" r="2.76" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="258.5" cy="419.4" r="9.2" fill="#6ad0ff" opacity="0.2"/>
<circle cx="258.5" cy="419.4" r="5.52" fill="#6ad0ff" opacity="0.28"/>
<circle cx="258.5" cy="419.4" r="2.76" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="272.3" cy="419.4" r="9.2" fill="#ff5a4a" opacity="0.2"/>
<circle cx="272.3" cy="419.4" r="5.52" fill="#ff5a4a" opacity="0.28"/>
<circle cx="272.3" cy="419.4" r="2.76" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="286.1" cy="419.4" r="9.2" fill="#ffd166" opacity="0.2"/>
<circle cx="286.1" cy="419.4" r="5.52" fill="#ffd166" opacity="0.28"/>
<circle cx="286.1" cy="419.4" r="2.76" fill="#ffd166" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="299.9" cy="419.4" r="9.2" fill="#7ae08a" opacity="0.2"/>
<circle cx="299.9" cy="419.4" r="5.52" fill="#7ae08a" opacity="0.28"/>
<circle cx="299.9" cy="419.4" r="2.76" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.288"/>
<circle cx="313.7" cy="419.4" r="9.2" fill="#6ad0ff" opacity="0.2"/>
<circle cx="313.7" cy="419.4" r="5.52" fill="#6ad0ff" opacity="0.28"/>
<circle cx="313.7" cy="419.4" r="2.76" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.288"/>
<path d="M217.56 458.96L218.848 461.812L221.976 462.18L219.584 464.204L220.228 467.24L217.56 465.676L214.892 467.24L215.536 464.204L213.144 462.18L216.272 461.812Z" fill="#ffd166" stroke="#2b1a10" stroke-width="1.472" stroke-linejoin="round"/>
<path d="M311.4 460.8L312.688 463.652L315.816 464.02L313.424 466.044L314.068 469.08L311.4 467.516L308.732 469.08L309.376 466.044L306.984 464.02L310.112 463.652Z" fill="#ffd166" stroke="#2b1a10" stroke-width="1.472" stroke-linejoin="round"/>
<ellipse cx="135" cy="452" rx="100" ry="36" fill="#7fe0ff" opacity="0.06"/>
<ellipse cx="135" cy="452" rx="72" ry="25.9" fill="#7fe0ff" opacity="0.08"/>
<ellipse cx="135" cy="452" rx="48" ry="17.3" fill="#7fe0ff" opacity="0.1"/>
<ellipse cx="135" cy="452" rx="26" ry="9.4" fill="#7fe0ff" opacity="0.13"/>
<ellipse cx="134.328" cy="480.016" rx="69.552" ry="3.96" fill="rgba(4,10,8,.5)"/>
<rect x="84" y="424.72" width="115.2" height="53.28" rx="15.84" fill="#94a39c" stroke="#2b1a10" stroke-width="2.16" stroke-linejoin="round"/>
<rect x="85.44" y="450.64" width="112.32" height="25.92" rx="14.4" fill="#516b61" opacity="0.55"/>
<rect x="91.2" y="430.48" width="100.8" height="41.76" rx="12.24" fill="#8fdcf5" stroke="#2b1a10" stroke-width="1.728" stroke-linejoin="round"/>
<path d="M98.4 436.96Q127.2 431.2 156 436.96M104.16 467.2Q141.6 472.96 181.92 465.76" fill="none" stroke="#dff8ff" stroke-width="2.304" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M107.04 445.6q10.08 -8.64 21.6 -1.44t20.16 -2.88t21.6 4.32M112.8 458.56q14.4 5.76 28.8 -1.44t27.36 1.44" fill="none" stroke="#ffffff" stroke-width="1.296" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M166.8 435.52l7.2 4.32M173.28 434.08l4.32 7.2" fill="none" stroke="#ffffff" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M94.08 431.92V427.6Q94.08 423.28 98.4 423.28Q101.28 423.28 101.28 426.88" fill="none" stroke="#2b1a10" stroke-width="5.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M94.08 431.92V427.6Q94.08 423.28 98.4 423.28Q101.28 423.28 101.28 426.88" fill="none" stroke="#aab4af" stroke-width="2.592" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M91.92 430.48l4.32 -2.88" fill="none" stroke="#9e3a3a" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M115.68 431.92V427.6Q115.68 423.28 120 423.28Q122.88 423.28 122.88 426.88" fill="none" stroke="#2b1a10" stroke-width="5.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M115.68 431.92V427.6Q115.68 423.28 120 423.28Q122.88 423.28 122.88 426.88" fill="none" stroke="#aab4af" stroke-width="2.592" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M113.52 430.48l4.32 -2.88" fill="none" stroke="#9e3a3a" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M138.72 431.92V427.6Q138.72 423.28 143.04 423.28Q145.92 423.28 145.92 426.88" fill="none" stroke="#2b1a10" stroke-width="5.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M138.72 431.92V427.6Q138.72 423.28 143.04 423.28Q145.92 423.28 145.92 426.88" fill="none" stroke="#aab4af" stroke-width="2.592" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M136.56 430.48l4.32 -2.88" fill="none" stroke="#9e3a3a" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M161.76 431.92V427.6Q161.76 423.28 157.44 423.28Q154.56 423.28 154.56 426.88" fill="none" stroke="#2b1a10" stroke-width="5.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M161.76 431.92V427.6Q161.76 423.28 157.44 423.28Q154.56 423.28 154.56 426.88" fill="none" stroke="#aab4af" stroke-width="2.592" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M159.6 430.48l4.32 -2.88" fill="none" stroke="#9e3a3a" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M184.8 431.92V427.6Q184.8 423.28 180.48 423.28Q177.6 423.28 177.6 426.88" fill="none" stroke="#2b1a10" stroke-width="5.04" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M184.8 431.92V427.6Q184.8 423.28 180.48 423.28Q177.6 423.28 177.6 426.88" fill="none" stroke="#aab4af" stroke-width="2.592" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M182.64 430.48l4.32 -2.88" fill="none" stroke="#9e3a3a" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="118.56" cy="460.72" rx="5.76" ry="1.728" fill="rgba(20,60,90,.35)"/>
<path d="M114.24 459.28h8.64M113.52 461.44h10.08" fill="none" stroke="#2b1a10" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="118.56" cy="453.52" rx="4.752" ry="5.76" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.584"/>
<circle cx="118.56" cy="444.88" r="4.176" fill="#baa28f" stroke="#2b1a10" stroke-width="1.584"/>
<path d="M114.24 443.44Q118.56 436.24 122.88 443.44Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.44" stroke-linejoin="round"/>
<circle cx="119.28" cy="436.96" r="1.584" fill="#aab4af" stroke="#2b1a10" stroke-width="0.936"/>
<path d="M114.24 451.36l-5.04 -2.16M122.88 451.36l5.76 -3.6" fill="none" stroke="#2b1a10" stroke-width="2.88" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M114.24 451.36l-5.04 -2.16M122.88 451.36l5.76 -3.6" fill="none" stroke="#7ae08a" stroke-width="1.296" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="117.264" cy="444.88" r="0.648" fill="#2b1a10"/>
<circle cx="119.856" cy="444.88" r="0.648" fill="#2b1a10"/>
<path d="M117.12 446.896q1.44 1.44 2.88 0" fill="none" stroke="#9e3a3a" stroke-width="0.864" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="163.2" cy="457.12" rx="5.76" ry="1.728" fill="rgba(20,60,90,.35)"/>
<path d="M158.88 455.68h8.64M158.16 457.84h10.08" fill="none" stroke="#2b1a10" stroke-width="1.584" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="163.2" cy="449.92" rx="4.752" ry="5.76" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.584"/>
<circle cx="163.2" cy="441.28" r="4.176" fill="#baa28f" stroke="#2b1a10" stroke-width="1.584"/>
<path d="M158.88 439.84Q163.2 432.64 167.52 439.84Z" fill="#385a9f" stroke="#2b1a10" stroke-width="1.44" stroke-linejoin="round"/>
<circle cx="163.92" cy="433.36" r="1.584" fill="#aab4af" stroke="#2b1a10" stroke-width="0.936"/>
<path d="M158.88 447.76l-5.04 -2.16M167.52 447.76l5.76 -3.6" fill="none" stroke="#2b1a10" stroke-width="2.88" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M158.88 447.76l-5.04 -2.16M167.52 447.76l5.76 -3.6" fill="none" stroke="#9e3a3a" stroke-width="1.296" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="161.904" cy="441.28" r="0.648" fill="#2b1a10"/>
<circle cx="164.496" cy="441.28" r="0.648" fill="#2b1a10"/>
<path d="M161.76 443.296q1.44 1.44 2.88 0" fill="none" stroke="#9e3a3a" stroke-width="0.864" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="89.04" cy="475.84" rx="5.76" ry="3.6" fill="#94a39c" stroke="#2b1a10" stroke-width="1.296"/>
<ellipse cx="194.16" cy="475.84" rx="5.76" ry="3.6" fill="#94a39c" stroke="#2b1a10" stroke-width="1.296"/>
<path d="M104 442 q7 -3 14 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M140 436 q10 -3 20 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M168 452 q8 -3 16 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M118 462 q6 -3 12 0" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M126 446 H134 M130 442 V450" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M172 440 H180 M176 436 V444" fill="none" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="450" cy="250" rx="96" ry="24" fill="#ffb347" opacity="0.072"/>
<ellipse cx="450" cy="250" rx="69.1" ry="17.3" fill="#ffb347" opacity="0.096"/>
<ellipse cx="450" cy="250" rx="46.1" ry="11.5" fill="#ffb347" opacity="0.12"/>
<ellipse cx="450" cy="250" rx="25" ry="6.2" fill="#ffb347" opacity="0.156"/>
<ellipse cx="448.95" cy="241.255" rx="70.035" ry="6.93" fill="rgba(4,10,8,.5)"/>
<rect x="441.6" y="204.4" width="16.8" height="33.6" rx="2.1" fill="#4f3720" stroke="#2b1a10" stroke-width="2.94" stroke-linejoin="round"/>
<path d="M450 140.35Q421.65 180.775 393.3 213.85Q450 223.3 506.7 213.85Q478.35 180.775 450 140.35Z" fill="#2e754c" stroke="#2b1a10" stroke-width="3.57" stroke-linejoin="round"/>
<path d="M451.05 143.5Q475.515 180.775 505.125 212.8Q478.35 220.15 451.05 221.2Z" fill="#1d563a"/>
<path d="M446.85 146.65Q427.32 177.1 399.6 208.6" fill="none" stroke="#5e9f74" stroke-width="3.57" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M450 139.3L430.68 163.87Q441.495 173.425 450 160.93Q458.505 174.895 469.32 163.87Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.31" stroke-linejoin="round"/>
<path d="M415.245 173.32Q415.245 167.755 420.39 167.44Q422.91 164.92 425.535 167.755Q428.58 164.605 431.625 168.49Q435.825 169.855 435.825 173.32Q432.675 178.255 429.105 175.42Q425.535 178.99 421.86 175.42Q418.29 178.255 415.245 173.32Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M416.715 174.16Q418.29 177.205 421.86 174.895Q425.535 177.73 429.105 174.895Q432.675 177.205 434.775 174.055Q430.68 173.74 425.535 174.16Q420.39 173.74 416.715 174.16Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="422.385" cy="169.54" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="428.58" cy="168.49" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M404.64 185.71Q404.64 179.725 410.31 179.305Q413.04 176.68 415.875 179.725Q419.235 176.26 422.595 180.46Q427.005 181.93 427.005 185.71Q423.645 191.065 419.76 188.02Q415.875 191.8 411.99 188.02Q408 191.065 404.64 185.71Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M406.32 186.655Q408 189.91 411.99 187.39Q415.875 190.435 419.76 187.39Q423.645 189.91 425.955 186.55Q421.44 186.13 415.875 186.655Q410.31 186.13 406.32 186.655Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="412.515" cy="181.615" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="419.235" cy="180.46" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M394.14 197.68Q394.14 191.17 400.23 190.75Q403.17 187.915 406.215 191.17Q409.89 187.495 413.46 192.01Q418.29 193.585 418.29 197.68Q414.72 203.455 410.415 200.095Q406.215 204.19 402.015 200.095Q397.815 203.455 394.14 197.68Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M395.925 198.73Q397.815 202.195 402.015 199.465Q406.215 202.72 410.415 199.465Q414.72 202.195 417.135 198.52Q412.305 198.1 406.215 198.73Q400.23 198.1 395.925 198.73Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="402.645" cy="193.27" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="409.89" cy="192.01" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M381.54 209.23Q381.54 202.3 388.995 201.775Q392.775 198.73 396.555 202.3Q401.07 198.31 405.585 203.14Q411.675 204.925 411.675 209.23Q407.16 215.32 401.805 211.855Q396.555 216.16 391.305 211.855Q386.055 215.32 381.54 209.23Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M383.745 210.28Q386.055 214.06 391.305 211.12Q396.555 214.69 401.805 211.12Q407.16 214.06 410.1 210.07Q404.115 209.65 396.555 210.28Q388.995 209.65 383.745 210.28Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="392.04" cy="204.4" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="401.07" cy="203.14" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M464.175 173.32Q464.175 167.755 469.32 167.44Q471.945 164.92 474.465 167.755Q477.615 164.605 480.66 168.49Q484.755 169.855 484.755 173.32Q481.71 178.255 478.14 175.42Q474.465 178.99 470.895 175.42Q467.325 178.255 464.175 173.32Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M465.75 174.16Q467.325 177.205 470.895 174.895Q474.465 177.73 478.14 174.895Q481.71 177.205 483.81 174.055Q479.61 173.74 474.465 174.16Q469.32 173.74 465.75 174.16Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="471.42" cy="169.54" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="477.615" cy="168.49" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M472.995 185.71Q472.995 179.725 478.56 179.305Q481.395 176.68 484.125 179.725Q487.485 176.26 490.845 180.46Q495.36 181.93 495.36 185.71Q492 191.065 488.01 188.02Q484.125 191.8 480.24 188.02Q476.355 191.065 472.995 185.71Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M474.675 186.655Q476.355 189.91 480.24 187.39Q484.125 190.435 488.01 187.39Q492 189.91 494.205 186.55Q489.69 186.13 484.125 186.655Q478.56 186.13 474.675 186.655Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="480.765" cy="181.615" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="487.485" cy="180.46" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M481.71 197.68Q481.71 191.17 487.8 190.75Q490.74 187.915 493.785 191.17Q497.46 187.495 501.03 192.01Q505.86 193.585 505.86 197.68Q502.29 203.455 497.985 200.095Q493.785 204.19 489.585 200.095Q485.385 203.455 481.71 197.68Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M483.495 198.73Q485.385 202.195 489.585 199.465Q493.785 202.72 497.985 199.465Q502.29 202.195 504.705 198.52Q499.875 198.1 493.785 198.73Q487.8 198.1 483.495 198.73Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="490.215" cy="193.27" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="497.46" cy="192.01" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M488.325 209.23Q488.325 202.3 495.885 201.775Q499.665 198.73 503.445 202.3Q507.96 198.31 512.475 203.14Q518.46 204.925 518.46 209.23Q513.945 215.32 508.695 211.855Q503.445 216.16 498.195 211.855Q492.84 215.32 488.325 209.23Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M490.635 210.28Q492.84 214.06 498.195 211.12Q503.445 214.69 508.695 211.12Q513.945 214.06 516.99 210.07Q511.005 209.65 503.445 210.28Q495.885 209.65 490.635 210.28Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="498.93" cy="204.4" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="507.96" cy="203.14" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M404.64 205.45Q450 218.05 495.36 205.45" fill="none" stroke="#2b1a10" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="415.98" cy="210.7" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="415.98" cy="210.7" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="415.98" cy="210.7" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="427.32" cy="212.695" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="427.32" cy="212.695" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="427.32" cy="212.695" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="438.66" cy="213.85" r="7.665" fill="#7ae08a" opacity="0.17"/>
<circle cx="438.66" cy="213.85" r="5.04" fill="#7ae08a" opacity="0.2"/>
<circle cx="438.66" cy="213.85" r="2.94" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="450" cy="214.27" r="7.665" fill="#6ad0ff" opacity="0.17"/>
<circle cx="450" cy="214.27" r="5.04" fill="#6ad0ff" opacity="0.2"/>
<circle cx="450" cy="214.27" r="2.94" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="461.34" cy="213.85" r="7.665" fill="#ff9ab8" opacity="0.17"/>
<circle cx="461.34" cy="213.85" r="5.04" fill="#ff9ab8" opacity="0.2"/>
<circle cx="461.34" cy="213.85" r="2.94" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="472.68" cy="212.695" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="472.68" cy="212.695" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="472.68" cy="212.695" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="484.02" cy="210.7" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="484.02" cy="210.7" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="484.02" cy="210.7" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<path d="M450 108.85Q425.325 146.965 400.65 178.15Q450 187.6 499.35 178.15Q474.675 146.965 450 108.85Z" fill="#2e754c" stroke="#2b1a10" stroke-width="3.57" stroke-linejoin="round"/>
<path d="M451.05 112Q472.26 146.965 497.775 177.1Q474.675 184.45 451.05 185.5Z" fill="#1d563a"/>
<path d="M446.85 115.15Q430.26 143.5 406.95 172.9" fill="none" stroke="#5e9f74" stroke-width="3.57" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M450 107.8L433.2 131.005Q442.65 140.035 450 128.275Q457.455 141.4 466.8 131.005Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.31" stroke-linejoin="round"/>
<path d="M418.605 139.825Q418.605 134.26 423.75 133.84Q426.27 131.425 428.895 134.26Q431.94 131.11 435.09 134.89Q439.185 136.36 439.185 139.825Q436.035 144.76 432.465 141.925Q428.895 145.39 425.325 141.925Q421.65 144.76 418.605 139.825Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M420.18 140.665Q421.65 143.71 425.325 141.4Q428.895 144.13 432.465 141.4Q436.035 143.71 438.135 140.56Q434.04 140.14 428.895 140.665Q423.75 140.14 420.18 140.665Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="425.745" cy="135.94" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="431.94" cy="134.89" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M409.26 151.48Q409.26 145.39 414.93 145.075Q417.66 142.45 420.495 145.39Q423.855 142.03 427.215 146.23Q431.625 147.7 431.625 151.48Q428.265 156.835 424.38 153.79Q420.495 157.57 416.61 153.79Q412.62 156.835 409.26 151.48Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M410.94 152.425Q412.62 155.68 416.61 153.16Q420.495 156.205 424.38 153.16Q428.265 155.68 430.575 152.215Q426.06 151.9 420.495 152.425Q414.93 151.9 410.94 152.425Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="417.135" cy="147.28" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="423.855" cy="146.23" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M400.02 162.82Q400.02 156.205 406.11 155.89Q409.05 152.95 412.095 156.205Q415.77 152.635 419.34 157.045Q424.17 158.725 424.17 162.82Q420.6 168.49 416.295 165.235Q412.095 169.33 407.895 165.235Q403.695 168.49 400.02 162.82Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M401.805 163.765Q403.695 167.23 407.895 164.605Q412.095 167.86 416.295 164.605Q420.6 167.23 423.015 163.555Q418.185 163.135 412.095 163.765Q406.11 163.135 401.805 163.765Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="408.525" cy="158.305" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="415.77" cy="157.045" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M388.68 173.635Q388.68 166.705 396.135 166.285Q399.915 163.135 403.695 166.705Q408.21 162.715 412.725 167.545Q418.815 169.33 418.815 173.635Q414.3 179.725 408.945 176.26Q403.695 180.67 398.445 176.26Q393.195 179.725 388.68 173.635Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M390.885 174.685Q393.195 178.465 398.445 175.525Q403.695 179.095 408.945 175.525Q414.3 178.465 417.24 174.475Q411.255 174.055 403.695 174.685Q396.135 174.055 390.885 174.685Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="399.18" cy="168.805" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="408.21" cy="167.545" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M460.815 139.825Q460.815 134.26 465.96 133.84Q468.585 131.425 471.105 134.26Q474.255 131.11 477.3 134.89Q481.395 136.36 481.395 139.825Q478.35 144.76 474.78 141.925Q471.105 145.39 467.535 141.925Q463.965 144.76 460.815 139.825Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M462.39 140.665Q463.965 143.71 467.535 141.4Q471.105 144.13 474.78 141.4Q478.35 143.71 480.345 140.56Q476.25 140.14 471.105 140.665Q465.96 140.14 462.39 140.665Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="468.06" cy="135.94" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="474.255" cy="134.89" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M468.375 151.48Q468.375 145.39 473.94 145.075Q476.67 142.45 479.505 145.39Q482.865 142.03 486.225 146.23Q490.74 147.7 490.74 151.48Q487.38 156.835 483.39 153.79Q479.505 157.57 475.62 153.79Q471.735 156.835 468.375 151.48Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M470.055 152.425Q471.735 155.68 475.62 153.16Q479.505 156.205 483.39 153.16Q487.38 155.68 489.585 152.215Q485.07 151.9 479.505 152.425Q473.94 151.9 470.055 152.425Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="476.145" cy="147.28" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="482.865" cy="146.23" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M475.83 162.82Q475.83 156.205 481.92 155.89Q484.86 152.95 487.905 156.205Q491.58 152.635 495.15 157.045Q499.98 158.725 499.98 162.82Q496.41 168.49 492.105 165.235Q487.905 169.33 483.705 165.235Q479.505 168.49 475.83 162.82Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M477.615 163.765Q479.505 167.23 483.705 164.605Q487.905 167.86 492.105 164.605Q496.41 167.23 498.825 163.555Q493.995 163.135 487.905 163.765Q481.92 163.135 477.615 163.765Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="484.335" cy="158.305" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="491.58" cy="157.045" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M481.185 173.635Q481.185 166.705 488.745 166.285Q492.525 163.135 496.305 166.705Q500.82 162.715 505.335 167.545Q511.32 169.33 511.32 173.635Q506.805 179.725 501.555 176.26Q496.305 180.67 491.055 176.26Q485.7 179.725 481.185 173.635Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M483.495 174.685Q485.7 178.465 491.055 175.525Q496.305 179.095 501.555 175.525Q506.805 178.465 509.85 174.475Q503.865 174.055 496.305 174.685Q488.745 174.055 483.495 174.685Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="491.79" cy="168.805" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="500.82" cy="167.545" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M410.52 169.75Q450 182.35 489.48 169.75" fill="none" stroke="#2b1a10" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="421.755" cy="175.315" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="421.755" cy="175.315" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="421.755" cy="175.315" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="433.095" cy="177.415" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="433.095" cy="177.415" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="433.095" cy="177.415" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="444.33" cy="178.465" r="7.665" fill="#7ae08a" opacity="0.17"/>
<circle cx="444.33" cy="178.465" r="5.04" fill="#7ae08a" opacity="0.2"/>
<circle cx="444.33" cy="178.465" r="2.94" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="455.67" cy="178.465" r="7.665" fill="#6ad0ff" opacity="0.17"/>
<circle cx="455.67" cy="178.465" r="5.04" fill="#6ad0ff" opacity="0.2"/>
<circle cx="455.67" cy="178.465" r="2.94" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="466.905" cy="177.415" r="7.665" fill="#ff9ab8" opacity="0.17"/>
<circle cx="466.905" cy="177.415" r="5.04" fill="#ff9ab8" opacity="0.2"/>
<circle cx="466.905" cy="177.415" r="2.94" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="478.245" cy="175.315" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="478.245" cy="175.315" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="478.245" cy="175.315" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<path d="M450 75.25Q429.525 111.055 409.05 140.35Q450 149.8 490.95 140.35Q470.475 111.055 450 75.25Z" fill="#2e754c" stroke="#2b1a10" stroke-width="3.57" stroke-linejoin="round"/>
<path d="M451.05 78.4Q468.48 111.055 489.375 139.3Q470.475 146.65 451.05 147.7Z" fill="#1d563a"/>
<path d="M446.85 81.55Q433.62 107.8 415.35 135.1" fill="none" stroke="#5e9f74" stroke-width="3.57" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M450 74.2L436.035 96.04Q443.91 104.545 450 93.52Q456.195 105.805 463.965 96.04Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.31" stroke-linejoin="round"/>
<path d="M422.49 104.23Q422.49 98.56 427.635 98.245Q430.155 95.83 432.78 98.56Q435.825 95.41 438.87 99.295Q443.07 100.66 443.07 104.23Q439.92 109.06 436.35 106.33Q432.78 109.795 429.105 106.33Q425.535 109.06 422.49 104.23Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M423.96 105.07Q425.535 108.01 429.105 105.7Q432.78 108.535 436.35 105.7Q439.92 108.01 442.02 104.86Q437.925 104.545 432.78 105.07Q427.635 104.545 423.96 105.07Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="429.63" cy="100.345" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="435.825" cy="99.295" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M414.615 115.15Q414.615 109.06 420.18 108.745Q423.015 106.015 425.745 109.06Q429.105 105.7 432.465 109.9Q436.98 111.37 436.98 115.15Q433.62 120.505 429.735 117.46Q425.745 121.24 421.86 117.46Q417.975 120.505 414.615 115.15Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M416.295 116.095Q417.975 119.35 421.86 116.83Q425.745 119.875 429.735 116.83Q433.62 119.35 435.825 115.885Q431.415 115.57 425.745 116.095Q420.18 115.57 416.295 116.095Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="422.385" cy="110.95" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="429.105" cy="109.9" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M406.74 125.755Q406.74 119.245 412.83 118.825Q415.77 115.99 418.815 119.245Q422.49 115.57 426.06 120.085Q430.89 121.66 430.89 125.755Q427.32 131.425 423.015 128.17Q418.815 132.265 414.615 128.17Q410.415 131.425 406.74 125.755Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M408.525 126.7Q410.415 130.27 414.615 127.54Q418.815 130.795 423.015 127.54Q427.32 130.27 429.735 126.595Q424.905 126.175 418.815 126.7Q412.83 126.175 408.525 126.7Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="415.245" cy="121.24" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="422.49" cy="120.085" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M396.765 135.94Q396.765 129.01 404.325 128.59Q408.105 125.545 411.885 129.01Q416.4 125.02 420.915 129.85Q426.9 131.635 426.9 135.94Q422.385 142.03 417.135 138.565Q411.885 142.975 406.53 138.565Q401.28 142.03 396.765 135.94Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M399.075 136.99Q401.28 140.77 406.53 137.83Q411.885 141.4 417.135 137.83Q422.385 140.77 425.43 136.885Q419.34 136.36 411.885 136.99Q404.325 136.36 399.075 136.99Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="407.37" cy="131.215" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="416.4" cy="129.85" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M456.93 104.23Q456.93 98.56 462.075 98.245Q464.7 95.83 467.22 98.56Q470.37 95.41 473.415 99.295Q477.51 100.66 477.51 104.23Q474.465 109.06 470.895 106.33Q467.22 109.795 463.65 106.33Q460.08 109.06 456.93 104.23Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M458.505 105.07Q460.08 108.01 463.65 105.7Q467.22 108.535 470.895 105.7Q474.465 108.01 476.565 104.86Q472.365 104.545 467.22 105.07Q462.075 104.545 458.505 105.07Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="464.175" cy="100.345" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="470.37" cy="99.295" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M463.02 115.15Q463.02 109.06 468.585 108.745Q471.42 106.015 474.255 109.06Q477.615 105.7 480.975 109.9Q485.385 111.37 485.385 115.15Q482.025 120.505 478.14 117.46Q474.255 121.24 470.265 117.46Q466.38 120.505 463.02 115.15Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M464.7 116.095Q466.38 119.35 470.265 116.83Q474.255 119.875 478.14 116.83Q482.025 119.35 484.335 115.885Q479.82 115.57 474.255 116.095Q468.585 115.57 464.7 116.095Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="470.895" cy="110.95" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="477.615" cy="109.9" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M469.11 125.755Q469.11 119.245 475.2 118.825Q478.14 115.99 481.185 119.245Q484.86 115.57 488.43 120.085Q493.26 121.66 493.26 125.755Q489.69 131.425 485.385 128.17Q481.185 132.265 476.985 128.17Q472.785 131.425 469.11 125.755Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M470.895 126.7Q472.785 130.27 476.985 127.54Q481.185 130.795 485.385 127.54Q489.69 130.27 492.105 126.595Q487.275 126.175 481.185 126.7Q475.2 126.175 470.895 126.7Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="477.615" cy="121.24" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="484.86" cy="120.085" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M473.1 135.94Q473.1 129.01 480.66 128.59Q484.335 125.545 488.115 129.01Q492.63 125.02 497.145 129.85Q503.235 131.635 503.235 135.94Q498.72 142.03 493.47 138.565Q488.115 142.975 482.865 138.565Q477.615 142.03 473.1 135.94Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M475.305 136.99Q477.615 140.77 482.865 137.83Q488.115 141.4 493.47 137.83Q498.72 140.77 501.66 136.885Q495.675 136.36 488.115 136.99Q480.66 136.36 475.305 136.99Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="483.6" cy="131.215" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="492.63" cy="129.85" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M417.24 131.95Q450 144.55 482.76 131.95" fill="none" stroke="#2b1a10" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="428.16" cy="137.935" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="428.16" cy="137.935" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="428.16" cy="137.935" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="439.08" cy="140.035" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="439.08" cy="140.035" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="439.08" cy="140.035" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="450" cy="140.77" r="7.665" fill="#7ae08a" opacity="0.17"/>
<circle cx="450" cy="140.77" r="5.04" fill="#7ae08a" opacity="0.2"/>
<circle cx="450" cy="140.77" r="2.94" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="460.92" cy="140.035" r="7.665" fill="#6ad0ff" opacity="0.17"/>
<circle cx="460.92" cy="140.035" r="5.04" fill="#6ad0ff" opacity="0.2"/>
<circle cx="460.92" cy="140.035" r="2.94" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="471.84" cy="137.935" r="7.665" fill="#ff9ab8" opacity="0.17"/>
<circle cx="471.84" cy="137.935" r="5.04" fill="#ff9ab8" opacity="0.2"/>
<circle cx="471.84" cy="137.935" r="2.94" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.365"/>
<path d="M450 43.75Q433.725 77.245 417.45 104.65Q450 114.1 482.55 104.65Q466.275 77.245 450 43.75Z" fill="#2e754c" stroke="#2b1a10" stroke-width="3.57" stroke-linejoin="round"/>
<path d="M451.05 46.9Q464.7 77.245 480.975 103.6Q466.275 110.95 451.05 112Z" fill="#1d563a"/>
<path d="M446.85 50.05Q436.98 74.2 423.75 99.4" fill="none" stroke="#5e9f74" stroke-width="3.57" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M450 42.7L438.975 63.28Q445.17 71.155 450 60.76Q454.935 72.415 461.025 63.28Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.31" stroke-linejoin="round"/>
<path d="M426.27 70.63Q426.27 65.065 431.415 64.645Q434.04 62.23 436.56 65.065Q439.71 61.915 442.755 65.8Q446.85 67.165 446.85 70.63Q443.805 75.565 440.235 72.73Q436.56 76.3 432.99 72.73Q429.42 75.565 426.27 70.63Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M427.845 71.47Q429.42 74.515 432.99 72.205Q436.56 75.04 440.235 72.205Q443.805 74.515 445.905 71.365Q441.705 71.05 436.56 71.47Q431.415 71.05 427.845 71.47Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="433.515" cy="66.85" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="439.71" cy="65.8" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M419.865 80.92Q419.865 74.83 425.43 74.515Q428.265 71.785 431.1 74.83Q434.46 71.47 437.82 75.565Q442.23 77.14 442.23 80.92Q438.87 86.17 434.985 83.23Q431.1 87.01 427.11 83.23Q423.225 86.17 419.865 80.92Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M421.545 81.865Q423.225 85.12 427.11 82.6Q431.1 85.645 434.985 82.6Q438.87 85.12 441.18 81.655Q436.665 81.34 431.1 81.865Q425.43 81.34 421.545 81.865Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="427.74" cy="76.72" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="434.46" cy="75.565" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M413.46 90.79Q413.46 84.28 419.55 83.86Q422.49 81.025 425.535 84.28Q429.21 80.605 432.78 85.12Q437.61 86.695 437.61 90.79Q434.04 96.565 429.735 93.31Q425.535 97.3 421.335 93.31Q417.135 96.565 413.46 90.79Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M415.245 91.84Q417.135 95.305 421.335 92.575Q425.535 95.83 429.735 92.575Q434.04 95.305 436.455 91.63Q431.625 91.21 425.535 91.84Q419.55 91.21 415.245 91.84Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="421.965" cy="86.38" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="429.21" cy="85.12" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M404.955 100.345Q404.955 93.415 412.515 92.995Q416.19 89.95 419.97 93.415Q424.485 89.425 429 94.255Q435.09 96.04 435.09 100.345Q430.575 106.435 425.325 102.97Q419.97 107.38 414.72 102.97Q409.47 106.435 404.955 100.345Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M407.16 101.395Q409.47 105.175 414.72 102.34Q419.97 105.805 425.325 102.34Q430.575 105.175 433.515 101.29Q427.53 100.765 419.97 101.395Q412.515 100.765 407.16 101.395Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="415.455" cy="95.62" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="424.485" cy="94.255" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M453.15 70.63Q453.15 65.065 458.295 64.645Q460.815 62.23 463.44 65.065Q466.485 61.915 469.53 65.8Q473.73 67.165 473.73 70.63Q470.58 75.565 467.01 72.73Q463.44 76.3 459.765 72.73Q456.195 75.565 453.15 70.63Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M454.62 71.47Q456.195 74.515 459.765 72.205Q463.44 75.04 467.01 72.205Q470.58 74.515 472.68 71.365Q468.585 71.05 463.44 71.47Q458.295 71.05 454.62 71.47Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="460.29" cy="66.85" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="466.485" cy="65.8" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M457.77 80.92Q457.77 74.83 463.335 74.515Q466.17 71.785 468.9 74.83Q472.26 71.47 475.62 75.565Q480.135 77.14 480.135 80.92Q476.775 86.17 472.89 83.23Q468.9 87.01 465.015 83.23Q461.13 86.17 457.77 80.92Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M459.45 81.865Q461.13 85.12 465.015 82.6Q468.9 85.645 472.89 82.6Q476.775 85.12 478.98 81.655Q474.57 81.34 468.9 81.865Q463.335 81.34 459.45 81.865Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="465.54" cy="76.72" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="472.26" cy="75.565" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M462.39 90.79Q462.39 84.28 468.48 83.86Q471.42 81.025 474.465 84.28Q478.14 80.605 481.71 85.12Q486.54 86.695 486.54 90.79Q482.97 96.565 478.665 93.31Q474.465 97.3 470.265 93.31Q466.065 96.565 462.39 90.79Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M464.175 91.84Q466.065 95.305 470.265 92.575Q474.465 95.83 478.665 92.575Q482.97 95.305 485.385 91.63Q480.555 91.21 474.465 91.84Q468.48 91.21 464.175 91.84Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="470.895" cy="86.38" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="478.14" cy="85.12" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M464.91 100.345Q464.91 93.415 472.47 92.995Q476.25 89.95 480.03 93.415Q484.545 89.425 489.06 94.255Q495.045 96.04 495.045 100.345Q490.53 106.435 485.28 102.97Q480.03 107.38 474.675 102.97Q469.425 106.435 464.91 100.345Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M467.22 101.395Q469.425 105.175 474.675 102.34Q480.03 105.805 485.28 102.34Q490.53 105.175 493.575 101.29Q487.485 100.765 480.03 101.395Q472.47 100.765 467.22 101.395Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="475.515" cy="95.62" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="484.545" cy="94.255" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M423.96 96.25Q450 106.645 476.04 96.25" fill="none" stroke="#2b1a10" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="434.355" cy="102.13" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="434.355" cy="102.13" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="434.355" cy="102.13" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="444.75" cy="103.81" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="444.75" cy="103.81" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="444.75" cy="103.81" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="455.25" cy="103.81" r="7.665" fill="#7ae08a" opacity="0.17"/>
<circle cx="455.25" cy="103.81" r="5.04" fill="#7ae08a" opacity="0.2"/>
<circle cx="455.25" cy="103.81" r="2.94" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="465.645" cy="102.13" r="7.665" fill="#6ad0ff" opacity="0.17"/>
<circle cx="465.645" cy="102.13" r="5.04" fill="#6ad0ff" opacity="0.2"/>
<circle cx="465.645" cy="102.13" r="2.94" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.365"/>
<path d="M450 14.35Q438.45 44.38 426.9 68.95Q450 78.4 473.1 68.95Q461.55 44.38 450 14.35Z" fill="#2e754c" stroke="#2b1a10" stroke-width="3.57" stroke-linejoin="round"/>
<path d="M451.05 17.5Q460.395 44.38 471.525 67.9Q461.55 75.25 451.05 76.3Z" fill="#1d563a"/>
<path d="M446.85 20.65Q440.76 41.65 433.2 63.7" fill="none" stroke="#5e9f74" stroke-width="3.57" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M450 13.3L442.125 31.78Q446.535 38.92 450 29.68Q453.465 39.97 457.875 31.78Z" fill="#aab4af" stroke="#2b1a10" stroke-width="2.31" stroke-linejoin="round"/>
<path d="M430.68 38.185Q430.68 32.62 435.825 32.2Q438.345 29.785 440.97 32.62Q444.015 29.47 447.165 33.25Q451.26 34.72 451.26 38.185Q448.11 43.12 444.54 40.285Q440.97 43.75 437.4 40.285Q433.725 43.12 430.68 38.185Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M432.255 39.025Q433.725 42.07 437.4 39.76Q440.97 42.49 444.54 39.76Q448.11 42.07 450.21 38.92Q446.115 38.5 440.97 39.025Q435.825 38.5 432.255 39.025Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="437.82" cy="34.3" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="444.015" cy="33.25" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M425.85 47.425Q425.85 41.335 431.415 40.915Q434.25 38.29 436.98 41.335Q440.34 37.975 443.7 42.07Q448.215 43.645 448.215 47.425Q444.855 52.675 440.97 49.63Q436.98 53.41 433.095 49.63Q429.21 52.675 425.85 47.425Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M427.53 48.265Q429.21 51.52 433.095 49.105Q436.98 52.045 440.97 49.105Q444.855 51.52 447.06 48.16Q442.65 47.74 436.98 48.265Q431.415 47.74 427.53 48.265Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="433.62" cy="43.225" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="440.34" cy="42.07" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M421.02 56.245Q421.02 49.735 427.11 49.315Q430.05 46.48 433.095 49.735Q436.77 46.06 440.34 50.575Q445.17 52.255 445.17 56.245Q441.6 62.02 437.295 58.765Q433.095 62.755 428.895 58.765Q424.695 62.02 421.02 56.245Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M422.805 57.295Q424.695 60.76 428.895 58.03Q433.095 61.285 437.295 58.03Q441.6 60.76 444.015 57.085Q439.185 56.665 433.095 57.295Q427.11 56.665 422.805 57.295Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="429.525" cy="51.835" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="436.77" cy="50.575" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M414.09 64.855Q414.09 57.82 421.65 57.4Q425.43 54.355 429.21 57.82Q433.725 53.935 438.24 58.765Q444.225 60.445 444.225 64.855Q439.71 70.945 434.46 67.48Q429.21 71.785 423.855 67.48Q418.605 70.945 414.09 64.855Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M416.4 65.905Q418.605 69.685 423.855 66.745Q429.21 70.21 434.46 66.745Q439.71 69.685 442.755 65.695Q436.665 65.275 429.21 65.905Q421.65 65.275 416.4 65.905Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="424.695" cy="60.025" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="433.725" cy="58.765" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M448.74 38.185Q448.74 32.62 453.885 32.2Q456.51 29.785 459.03 32.62Q462.18 29.47 465.225 33.25Q469.32 34.72 469.32 38.185Q466.275 43.12 462.705 40.285Q459.03 43.75 455.46 40.285Q451.89 43.12 448.74 38.185Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M450.315 39.025Q451.89 42.07 455.46 39.76Q459.03 42.49 462.705 39.76Q466.275 42.07 468.27 38.92Q464.175 38.5 459.03 39.025Q453.885 38.5 450.315 39.025Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="455.985" cy="34.3" rx="3.045" ry="1.365" fill="#ffffff" opacity="0.95"/>
<circle cx="462.18" cy="33.25" r="1.365" fill="#ffffff" opacity="0.8"/>
<path d="M451.785 47.425Q451.785 41.335 457.35 40.915Q460.185 38.29 463.02 41.335Q466.38 37.975 469.74 42.07Q474.15 43.645 474.15 47.425Q470.79 52.675 466.905 49.63Q463.02 53.41 459.03 49.63Q455.145 52.675 451.785 47.425Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M453.465 48.265Q455.145 51.52 459.03 49.105Q463.02 52.045 466.905 49.105Q470.79 51.52 472.995 48.16Q468.585 47.74 463.02 48.265Q457.35 47.74 453.465 48.265Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="459.66" cy="43.225" rx="3.36" ry="1.47" fill="#ffffff" opacity="0.95"/>
<circle cx="466.38" cy="42.07" r="1.47" fill="#ffffff" opacity="0.8"/>
<path d="M454.83 56.245Q454.83 49.735 460.92 49.315Q463.86 46.48 466.905 49.735Q470.58 46.06 474.15 50.575Q478.98 52.255 478.98 56.245Q475.41 62.02 471.105 58.765Q466.905 62.755 462.705 58.765Q458.505 62.02 454.83 56.245Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M456.615 57.295Q458.505 60.76 462.705 58.03Q466.905 61.285 471.105 58.03Q475.41 60.76 477.825 57.085Q472.995 56.665 466.905 57.295Q460.92 56.665 456.615 57.295Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="463.335" cy="51.835" rx="3.675" ry="1.68" fill="#ffffff" opacity="0.95"/>
<circle cx="470.58" cy="50.575" r="1.68" fill="#ffffff" opacity="0.8"/>
<path d="M455.775 64.855Q455.775 57.82 463.335 57.4Q467.115 54.355 470.79 57.82Q475.305 53.935 479.82 58.765Q485.91 60.445 485.91 64.855Q481.395 70.945 476.145 67.48Q470.79 71.785 465.54 67.48Q460.29 70.945 455.775 64.855Z" fill="#eef6f2" stroke="#2b1a10" stroke-width="1.89" stroke-linejoin="round"/>
<path d="M457.98 65.905Q460.29 69.685 465.54 66.745Q470.79 70.21 476.145 66.745Q481.395 69.685 484.44 65.695Q478.35 65.275 470.79 65.905Q463.335 65.275 457.98 65.905Z" fill="#758b82" opacity="0.6"/>
<ellipse cx="466.275" cy="60.025" rx="4.515" ry="1.785" fill="#ffffff" opacity="0.95"/>
<circle cx="475.305" cy="58.765" r="1.785" fill="#ffffff" opacity="0.8"/>
<path d="M431.52 60.55Q450 67.9 468.48 60.55" fill="none" stroke="#2b1a10" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="443.805" cy="66.325" r="7.665" fill="#ff5a4a" opacity="0.17"/>
<circle cx="443.805" cy="66.325" r="5.04" fill="#ff5a4a" opacity="0.2"/>
<circle cx="443.805" cy="66.325" r="2.94" fill="#ff5a4a" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="456.195" cy="66.325" r="7.665" fill="#ffd166" opacity="0.17"/>
<circle cx="456.195" cy="66.325" r="5.04" fill="#ffd166" opacity="0.2"/>
<circle cx="456.195" cy="66.325" r="2.94" fill="#ffd166" stroke="#2b1a10" stroke-width="1.365"/>
<circle cx="401.7" cy="203.35" r="5.46" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="400.02" cy="201.46" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="492" cy="197.05" r="5.46" fill="#ffd166" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="490.32" cy="195.16" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="429" cy="207.55" r="5.46" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="427.32" cy="205.66" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="468.9" cy="209.65" r="5.46" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="467.22" cy="207.76" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="410.1" cy="169.75" r="5.46" fill="#ffd166" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="408.42" cy="167.86" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="483.6" cy="165.55" r="5.46" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="481.92" cy="163.66" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="443.7" cy="173.95" r="5.46" fill="#7ae08a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="442.02" cy="172.06" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="421.65" cy="134.05" r="5.46" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="419.97" cy="132.16" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="473.1" cy="129.85" r="5.46" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="471.42" cy="127.96" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="454.2" cy="140.35" r="5.46" fill="#ffd166" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="452.52" cy="138.46" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="433.2" cy="102.55" r="5.46" fill="#ffd166" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="431.52" cy="100.66" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="464.7" cy="98.35" r="5.46" fill="#ff9ab8" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="463.02" cy="96.46" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="447.9" cy="110.95" r="5.46" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="446.22" cy="109.06" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="443.7" cy="73.15" r="5.46" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="442.02" cy="71.26" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="458.4" cy="77.35" r="5.46" fill="#6ad0ff" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="456.72" cy="75.46" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="450" cy="87.85" r="5.46" fill="#ffd166" stroke="#2b1a10" stroke-width="1.89"/>
<circle cx="448.32" cy="85.96" r="1.575" fill="#aab4af" opacity="0.85"/>
<circle cx="450" cy="56.35" r="25.2" fill="#ffffff" opacity="0.09"/>
<circle cx="450" cy="56.35" r="17.85" fill="#fff3b0" opacity="0.16"/>
<path d="M450 41.65L454.305 51.52L465.015 52.57L456.93 59.605L459.24 70.105L450 64.645L440.76 70.105L443.07 59.605L434.985 52.57L445.695 51.52Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="3.15" stroke-linejoin="round"/>
<circle cx="450" cy="58.45" r="4.2" fill="#fff8d0"/>
<rect x="395.4" y="222.25" width="23.1" height="15.75" rx="2.1" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.52" stroke-linejoin="round"/>
<rect x="404.64" y="222.25" width="4.62" height="15.75" fill="#aab4af"/>
<rect x="395.4" y="228.025" width="23.1" height="4.2" fill="#aab4af" opacity="0"/>
<rect x="483.6" y="220.15" width="25.2" height="17.85" rx="2.1" fill="#385a9f" stroke="#2b1a10" stroke-width="2.52" stroke-linejoin="round"/>
<rect x="493.89" y="220.15" width="4.62" height="17.85" fill="#ffd166"/>
<rect x="483.6" y="226.975" width="25.2" height="4.2" fill="#ffd166" opacity="0"/>
<rect x="462.6" y="226.45" width="17.85" height="11.55" rx="2.1" fill="#428b5b" stroke="#2b1a10" stroke-width="2.52" stroke-linejoin="round"/>
<rect x="469.215" y="226.45" width="4.62" height="11.55" fill="#aab4af"/>
<rect x="462.6" y="230.125" width="17.85" height="4.2" fill="#aab4af" opacity="0"/>
<rect x="420.6" y="227.5" width="15.75" height="10.5" rx="2.1" fill="#7c572f" stroke="#2b1a10" stroke-width="2.52" stroke-linejoin="round"/>
<rect x="426.165" y="227.5" width="4.62" height="10.5" fill="#9e3a3a"/>
<rect x="420.6" y="230.65" width="15.75" height="4.2" fill="#9e3a3a" opacity="0"/>
<path d="M496.2 220.15c-6.3 -9.45 -12.6 -3.15 -8.4 0M496.2 220.15c6.3 -9.45 12.6 -3.15 8.4 0" fill="none" stroke="#2b1a10" stroke-width="5.25" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496.2 220.15c-6.3 -9.45 -12.6 -3.15 -8.4 0M496.2 220.15c6.3 -9.45 12.6 -3.15 8.4 0" fill="none" stroke="#ffd166" stroke-width="2.31" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="450" cy="58" r="46" fill="#ffd166" opacity="0.084"/>
<circle cx="450" cy="58" r="31.3" fill="#ffd166" opacity="0.12"/>
<circle cx="450" cy="58" r="18.4" fill="#ffd166" opacity="0.192"/>
<circle cx="450" cy="130" r="44" fill="#ffb347" opacity="0.042"/>
<circle cx="450" cy="130" r="29.9" fill="#ffb347" opacity="0.06"/>
<circle cx="450" cy="130" r="17.6" fill="#ffb347" opacity="0.096"/>
<circle cx="450" cy="190" r="56" fill="#ffb347" opacity="0.038500000000000006"/>
<circle cx="450" cy="190" r="38.1" fill="#ffb347" opacity="0.05500000000000001"/>
<circle cx="450" cy="190" r="22.4" fill="#ffb347" opacity="0.08800000000000001"/>
<ellipse cx="790" cy="290" rx="80" ry="16" fill="#ffb347" opacity="0.048"/>
<ellipse cx="790" cy="290" rx="57.6" ry="11.5" fill="#ffb347" opacity="0.064"/>
<ellipse cx="790" cy="290" rx="38.4" ry="7.7" fill="#ffb347" opacity="0.08000000000000002"/>
<ellipse cx="790" cy="290" rx="20.8" ry="4.2" fill="#ffb347" opacity="0.10400000000000001"/>
<ellipse cx="792.8" cy="290.8" rx="69" ry="5.5" fill="rgba(4,10,8,.5)"/>
<ellipse cx="796" cy="285" rx="58" ry="9" fill="#94a39c" stroke="#2b1a10" stroke-width="2.6"/>
<ellipse cx="804" cy="288" rx="46" ry="4.5" fill="#516b61" opacity="0.7"/>
<path d="M744 262 Q735 260 737 270 Q740 284 758 284 L838 284 Q848 283 850 274" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M744 262 Q735 260 737 270 Q740 284 758 284 L838 284 Q848 283 850 274" fill="none" stroke="#f4d27a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M764 284 V268" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M764 284 V268" fill="none" stroke="#f4d27a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M802 284 V268" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M802 284 V268" fill="none" stroke="#f4d27a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832 284 V268" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832 284 V268" fill="none" stroke="#f4d27a" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 244 Q756 214 776 198 Q783 193 790 198 Q812 212 804 244 Z" fill="#aa956d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M790 198 Q812 212 804 244 L792 244 Q798 216 790 198 Z" fill="#947951" opacity="0.8"/>
<path d="M777 200 Q784 207 792 200" fill="none" stroke="#9e3a3a" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="784" cy="205" r="3" fill="#9e3a3a" stroke="#2b1a10" stroke-width="1.6"/>
<rect x="808" y="214" width="26" height="26" rx="2.5" fill="#475e44" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<rect x="819" y="214" width="4.4" height="26" fill="#aab4af"/>
<rect x="808" y="225" width="26" height="4.4" fill="#aab4af"/>
<path d="M821 214 C811 202 807 212 821 214 C835 202 833 212 821 214 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<rect x="814" y="196" width="16" height="18" rx="2" fill="#ff9ab8" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<rect x="820.4" y="196" width="3.6" height="18" fill="#ffd166"/>
<rect x="814" y="203" width="16" height="3.6" fill="#ffd166"/>
<path d="M746 240 Q744 263 768 269 L830 269 Q850 267 854 232 Q848 240 836 240 L780 247 Q760 247 746 240 Z" fill="#9e3a3a" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M792 269 L830 269 Q850 267 854 232 Q848 240 836 240 L804 245 Z" fill="#73282f" opacity="0.7"/>
<path d="M746 240 Q760 247 780 247 L836 240 Q848 240 854 232" fill="none" stroke="#2b1a10" stroke-width="6.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M746 240 Q760 247 780 247 L836 240 Q848 240 854 232" fill="none" stroke="#f4d27a" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854 232 Q866 216 850 208 Q841 204 840 215" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M854 232 Q866 216 850 208 Q841 204 840 215" fill="none" stroke="#9e3a3a" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="745" cy="241" r="4.4" fill="#f4d27a" stroke="#2b1a10" stroke-width="2"/>
<path d="M744 246 Q738 256 742 264" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="742" cy="266" r="3.4" fill="#f4d27a" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="738" cy="258" r="3" fill="#f4d27a" stroke="#2b1a10" stroke-width="1.6"/>
<rect x="754" y="252" width="14" height="14" rx="2" fill="#385e46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="759.2" y="252" width="3.6" height="14" fill="#9e3a3a"/>
<path d="M870 287 V262 Q870 252 862 252" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M870 287 V262 Q870 252 862 252" fill="none" stroke="#aab4af" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M867 285 l6 -4M867 277 l6 -4M867 269 l6 -4M867 261 l6 -4" fill="none" stroke="#9e3a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="butt"/>
<circle cx="742" cy="262" r="18" fill="#ffb347" opacity="0.084"/>
<circle cx="742" cy="262" r="12.2" fill="#ffb347" opacity="0.12"/>
<circle cx="742" cy="262" r="7.2" fill="#ffb347" opacity="0.192"/>
<ellipse cx="710" cy="484" rx="60" ry="12" fill="#98aca6" opacity="0.03"/>
<ellipse cx="710" cy="484" rx="43.2" ry="8.6" fill="#98aca6" opacity="0.04"/>
<ellipse cx="710" cy="484" rx="28.8" ry="5.8" fill="#98aca6" opacity="0.05"/>
<ellipse cx="710" cy="484" rx="15.6" ry="3.1" fill="#98aca6" opacity="0.065"/>
<ellipse cx="708.5" cy="483.8" rx="52.9" ry="5.5" fill="rgba(4,10,8,.5)"/>
<circle cx="710" cy="452" r="30" fill="#aab4af" stroke="#2b1a10" stroke-width="3.2"/>
<path d="M718 427 Q746 447 732 477 Q740 455 718 427 Z" fill="#72867e"/>
<circle cx="710" cy="421" r="23" fill="#aab4af" stroke="#2b1a10" stroke-width="3.2"/>
<path d="M718 402 Q736 418 725 441 Q730 421 718 402 Z" fill="#72867e"/>
<circle cx="710" cy="392" r="17" fill="#aab4af" stroke="#2b1a10" stroke-width="3"/>
<path d="M695 387 Q696 373 710 372 Q724 373 725 387 Z" fill="#73282f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<rect x="693" y="384" width="34" height="7" rx="3" fill="#ffd166" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<circle cx="710" cy="371.5" r="4" fill="#aab4af" stroke="#2b1a10" stroke-width="2"/>
<path d="M695 405 Q710 412 725 405 L724 413 Q710 420 696 413 Z" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M702 408 l3 7 M711 410 l3 7 M719 408 l3 7" fill="none" stroke="#9e3a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M716 413 L724 432 L716 430 Z" fill="#256d46" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<circle cx="704" cy="390" r="2.4" fill="#2b1a10"/>
<circle cx="716" cy="390" r="2.4" fill="#2b1a10"/>
<circle cx="704.6" cy="389.2" r="0.8" fill="#aab4af"/>
<circle cx="716.6" cy="389.2" r="0.8" fill="#aab4af"/>
<path d="M708 396 L727 399 L708 402 Z" fill="#ff8a2a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="701" cy="400.5" r="1.2" fill="#2b1a10"/>
<circle cx="704" cy="403.5" r="1.2" fill="#2b1a10"/>
<circle cx="708" cy="405.1" r="1.2" fill="#2b1a10"/>
<circle cx="712" cy="405.1" r="1.2" fill="#2b1a10"/>
<circle cx="716" cy="403.5" r="1.2" fill="#2b1a10"/>
<circle cx="719" cy="400.5" r="1.2" fill="#2b1a10"/>
<circle cx="699" cy="397" r="2.8" fill="#ff9ab8" opacity="0.7"/>
<circle cx="721" cy="397" r="2.8" fill="#ff9ab8" opacity="0.7"/>
<circle cx="710" cy="432" r="2.6" fill="#2b1a10"/>
<circle cx="710" cy="446" r="2.6" fill="#2b1a10"/>
<circle cx="710" cy="460" r="2.6" fill="#2b1a10"/>
<path d="M688 428 L656 412 M668 418 l-5 -9 M732 430 L762 442" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M688 428 L656 412 M668 418 l-5 -9 M732 430 L762 442" fill="none" stroke="#4f3720" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="654" cy="411" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2"/>
<circle cx="764" cy="443" r="5" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2"/>
<path d="M770 481 V446 Q770 440 764 440 Q760 440 760 445" fill="none" stroke="#2b1a10" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M770 481 V446 Q770 440 764 440 Q760 440 760 445" fill="none" stroke="#aab4af" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M767 479 l6 -4M767 471 l6 -4M767 463 l6 -4M767 455 l6 -4M767 447 l6 -4" fill="none" stroke="#9e3a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="butt"/>
<ellipse cx="709" cy="290.3" rx="19.5" ry="4" fill="rgba(4,10,8,.5)"/>
<rect x="694" y="272" width="32" height="15" rx="2" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="713.8" y="273.2" width="10.5" height="12.6" rx="1" fill="#000" opacity="0.28"/>
<rect x="707.7" y="272.8" width="4.6" height="13.4" fill="#ffd166"/>
<path d="M695 276.8 H725" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="702" y="260" width="22" height="12.5" rx="2" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="715.6" y="261.2" width="6.9" height="10.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="710.7" y="260.8" width="4.6" height="10.9" fill="#aab4af"/>
<path d="M703 264 H723" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="701" y="250" width="14" height="10.5" rx="2" fill="#385a9f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="709.7" y="251.2" width="4" height="8.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="705.7" y="250.8" width="4.6" height="8.9" fill="#aab4af"/>
<path d="M702 253.4 H714" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M703 261 Q707 256 712 259 Q717 256 723 261 Q718 263.6 713 262 Q708 264 703 261 Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M708 250 C699 241 698 250.5 708 250 C717 241 718 250.5 708 250 Z" fill="#aab4af" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="708" cy="249.5" r="1.9" fill="#aab4af" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="189" cy="410.3" rx="19.5" ry="4" fill="rgba(4,10,8,.5)"/>
<rect x="174" y="392" width="32" height="15" rx="2" fill="#9e3a3a" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="193.8" y="393.2" width="10.5" height="12.6" rx="1" fill="#000" opacity="0.28"/>
<rect x="187.7" y="392.8" width="4.6" height="13.4" fill="#aab4af"/>
<path d="M175 396.8 H205" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="176" y="380" width="22" height="12.5" rx="2" fill="#256d46" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="189.6" y="381.2" width="6.9" height="10.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="184.7" y="380.8" width="4.6" height="10.9" fill="#ffd166"/>
<path d="M177 384 H197" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="185" y="370" width="14" height="10.5" rx="2" fill="#385a9f" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<rect x="193.7" y="371.2" width="4" height="8.1" rx="1" fill="#000" opacity="0.28"/>
<rect x="189.7" y="370.8" width="4.6" height="8.9" fill="#ffd166"/>
<path d="M186 373.4 H198" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M177 381 Q181 376 186 379 Q191 376 197 381 Q192 383.6 187 382 Q182 384 177 381 Z" fill="#ffffff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M192 370 C183 361 182 370.5 192 370 C201 361 202 370.5 192 370 Z" fill="#ffd166" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="192" cy="369.5" r="1.9" fill="#ffd166" stroke="#2b1a10" stroke-width="1.4"/>
<ellipse cx="650" cy="362" rx="100" ry="36" fill="#ff9f2e" opacity="0.09"/>
<ellipse cx="650" cy="362" rx="72" ry="25.9" fill="#ff9f2e" opacity="0.12"/>
<ellipse cx="650" cy="362" rx="48" ry="17.3" fill="#ff9f2e" opacity="0.15000000000000002"/>
<ellipse cx="650" cy="362" rx="26" ry="9.4" fill="#ff9f2e" opacity="0.195"/>
<ellipse cx="650" cy="360" rx="56" ry="20" fill="#ffd166" opacity="0.072"/>
<ellipse cx="650" cy="360" rx="40.3" ry="14.4" fill="#ffd166" opacity="0.096"/>
<ellipse cx="650" cy="360" rx="26.9" ry="9.6" fill="#ffd166" opacity="0.12"/>
<ellipse cx="650" cy="360" rx="14.6" ry="5.2" fill="#ffd166" opacity="0.156"/>
<ellipse cx="645.9" cy="366.1" rx="39.1" ry="6.6" fill="rgba(4,10,8,.5)"/>
<rect x="602" y="354" width="24" height="11" rx="5" fill="#5b3e21" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="624" cy="359.5" rx="3.4" ry="4.6" fill="#7c572f" stroke="#2b1a10" stroke-width="1.6"/>
<rect x="674" y="354" width="24" height="11" rx="5" fill="#5b3e21" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="676" cy="359.5" rx="3.4" ry="4.6" fill="#7c572f" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="629.8" cy="351" rx="5.4" ry="3.4" fill="#666d68" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="642.3" cy="347.9" rx="5.4" ry="3.4" fill="#666d68" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="657.7" cy="347.9" rx="5.4" ry="3.4" fill="#666d68" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="670.2" cy="351" rx="5.4" ry="3.4" fill="#666d68" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M632 358 L666 348" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M632 358 L666 348" fill="none" stroke="#5b3e21" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M668 358 L634 348" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M668 358 L634 348" fill="none" stroke="#7c572f" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M637 350 Q633 332 646 322 Q644 334 652 328 Q652 316 656 310 Q667 328 664 350 Q650 356 637 350 Z" fill="#ba5e1b" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M643 351 Q641 338 649 332 Q651 324 654 322 Q661 336 658 351 Q650 354 643 351 Z" fill="#ba8526"/>
<path d="M647 352 Q646 344 651 340 Q655 346 653 352 Z" fill="#bab378"/>
<circle cx="650" cy="338" r="44" fill="#ffb347" opacity="0.09100000000000001"/>
<circle cx="650" cy="338" r="29.9" fill="#ffb347" opacity="0.13"/>
<circle cx="650" cy="338" r="17.6" fill="#ffb347" opacity="0.20800000000000002"/>
<circle cx="641" cy="304" r="1.8" fill="#ffe08a"/>
<circle cx="660" cy="296" r="1.6" fill="#ffe08a"/>
<circle cx="648" cy="286" r="1.4" fill="#ffe08a"/>
<circle cx="450" cy="58" r="64" fill="none" stroke="#aab4af" stroke-width="1.6" opacity="0.38"/>
<circle cx="450" cy="58" r="88" fill="none" stroke="#aab4af" stroke-width="1.6" opacity="0.24"/>
<circle cx="450" cy="58" r="112" fill="none" stroke="#aab4af" stroke-width="1.6" opacity="0.14"/>
</svg>`;

// Fenster [x, y, Breite, Höhe] (flackern warm)
export const XMAS_WINDOWS = [[-158.7,-100,13,13],[-124.2,-100,13,13],[1036.8,-104.4,13,16.8],[1062.2,-104.4,13,16.8],[1087.5,-104.4,13,16.8],[-272.4,-104.9,13,17],[-237.4,-104.9,13,17],[80.3,-98.3,13,15.5],[105.7,-98.3,13,15.5],[131,-98.3,13,15.5],[673.5,-98.7,13,16.8],[699.5,-98.7,13,16.8],[-214.1,-27.9,13,13.9],[-180.1,-27.9,13,13.9],[303.1,-26.7,13,13],[612.4,-30.6,13,17],[665,-30.6,13,17],[1099.2,-24.8,13,13.4],[1151.9,-24.8,13,13.4],[391.3,-26.3,13,15.5],[424.3,-26.3,13,15.5],[-284.9,46.1,13,13],[-255.6,46.1,13,13],[-226.2,46.1,13,13],[1159.8,44.5,13,15.1],[1196.8,44.5,13,15.1],[1046.5,97,13,12.6],[1077.5,97,13,12.6],[-50,100,13,11.8],[-22,100,13,11.8],[-158,98,13,15.1],[-102,98,13,15.1],[962,78,17,17],[962,52,14,13],[-235.6,247.4,13,16.4],[-177,247.4,13,16.4],[-183.5,309.5,13,13.9],[-154.5,309.5,13,13.9],[-125.5,309.5,13,13.9],[-96.5,309.5,13,13.9],[-183.5,276.5,13,13.9],[-154.5,276.5,13,13.9],[-125.5,276.5,13,13.9],[-96.5,276.5,13,13.9],[913,325,13,14.3],[943,325,13,14.3],[973,325,13,14.3],[1003,325,13,14.3],[913,291,13,14.3],[973,291,13,14.3],[1003,291,13,14.3],[-50.5,366,13,13.4],[-21.5,366,13,13.4],[1042.5,383,13,14.3],[1073.5,383,13,14.3],[1092.6,394.3,13,16],[1143.9,394.3,13,16],[1047.5,583,13,12.6],[1076.5,583,13,12.6],[-50,586,13,11.8],[-22,586,13,11.8],[931.3,584,13,16.8],[988.7,584,13,16.8],[-161.3,586,13,16.8],[-102.7,586,13,16.8],[1153.9,599.1,13,14.3],[1189.4,599.1,13,14.3],[-276.3,607.5,13,14.7],[-242.3,607.5,13,14.7],[149.6,675,13,14.3],[186.6,675,13,14.3],[379,678.1,13,13],[405.3,678.1,13,13],[431.6,678.1,13,13],[-158.8,739.2,13,13.4],[-133.8,739.2,13,13.4],[841.2,741.3,13,13],[195.2,740.2,13,14.7],[676,746,13,13.9],[704,746,13,13.9],[732,746,13,13.9],[163,262,14,14],[217,262,14,14]];
// Lichterketten-Birnen [x, y, Farbe] (blinken)
export const XMAS_BULBS = [[1171.9,-98.2,"#ffd166"],[1180.5,-98.2,"#ff5a4a"],[1176.2,-115.3,"#ffd166"],[137.5,18.4,"#ff5a4a"],[146.5,18.4,"#ffd166"],[155.5,18.4,"#7ae08a"],[164.5,18.4,"#6ad0ff"],[173.5,18.4,"#ff9ab8"],[182.5,18.4,"#ff5a4a"],[207.5,18.4,"#ff5a4a"],[216.5,18.4,"#ffd166"],[225.5,18.4,"#7ae08a"],[234.5,18.4,"#6ad0ff"],[243.5,18.4,"#ff9ab8"],[252.5,18.4,"#ff5a4a"],[337.5,18.4,"#ff5a4a"],[346.5,18.4,"#ffd166"],[355.5,18.4,"#7ae08a"],[364.5,18.4,"#6ad0ff"],[373.5,18.4,"#ff9ab8"],[382.5,18.4,"#ff5a4a"],[407.5,18.4,"#ff5a4a"],[416.5,18.4,"#ffd166"],[425.5,18.4,"#7ae08a"],[434.5,18.4,"#6ad0ff"],[443.5,18.4,"#ff9ab8"],[452.5,18.4,"#ff5a4a"],[537.5,18.4,"#ff5a4a"],[546.5,18.4,"#ffd166"],[555.5,18.4,"#7ae08a"],[564.5,18.4,"#6ad0ff"],[573.5,18.4,"#ff9ab8"],[582.5,18.4,"#ff5a4a"],[607.5,18.4,"#ff5a4a"],[616.5,18.4,"#ffd166"],[625.5,18.4,"#7ae08a"],[634.5,18.4,"#6ad0ff"],[643.5,18.4,"#ff9ab8"],[652.5,18.4,"#ff5a4a"],[742.5,18.4,"#ff5a4a"],[751.5,18.4,"#ffd166"],[760.5,18.4,"#7ae08a"],[769.5,18.4,"#6ad0ff"],[778.5,18.4,"#ff9ab8"],[787.5,18.4,"#ff5a4a"],[812.5,18.4,"#ff5a4a"],[821.5,18.4,"#ffd166"],[830.5,18.4,"#7ae08a"],[839.5,18.4,"#6ad0ff"],[848.5,18.4,"#ff9ab8"],[857.5,18.4,"#ff5a4a"],[39.7,34,"#ffd166"],[39.7,23.9,"#ffd166"],[-82.5,238.4,"#ff5a4a"],[-73.5,238.4,"#ffd166"],[-64.5,238.4,"#7ae08a"],[-55.5,238.4,"#6ad0ff"],[-46.5,238.4,"#ff9ab8"],[-37.5,238.4,"#ff5a4a"],[17.7,322.2,"#ffd166"],[17.7,310.7,"#ffd166"],[877.7,381.6,"#ffd166"],[877.7,372.6,"#ffd166"],[-373.4,739.9,"#ffd166"],[-373.4,725.4,"#ffd166"],[-255.8,744.7,"#ffd166"],[-247.6,744.7,"#ff5a4a"],[-251.7,728.5,"#ffd166"],[115.4,-3.9,"#ff5a4a"],[130.8,-2.5,"#ffd166"],[146.2,-1.3,"#7ae08a"],[161.5,-0.5,"#6ad0ff"],[176.9,0.1,"#ff9ab8"],[192.3,0.4,"#ff5a4a"],[207.7,0.4,"#ffd166"],[223.1,0.1,"#7ae08a"],[238.5,-0.5,"#6ad0ff"],[253.8,-1.3,"#ff9ab8"],[269.2,-2.5,"#ff5a4a"],[284.6,-3.9,"#ffd166"],[315.4,-3.9,"#ff5a4a"],[330.8,-2.5,"#ffd166"],[346.2,-1.3,"#7ae08a"],[361.5,-0.5,"#6ad0ff"],[376.9,0.1,"#ff9ab8"],[392.3,0.4,"#ff5a4a"],[407.7,0.4,"#ffd166"],[423.1,0.1,"#7ae08a"],[438.5,-0.5,"#6ad0ff"],[453.8,-1.3,"#ff9ab8"],[469.2,-2.5,"#ff5a4a"],[484.6,-3.9,"#ffd166"],[515.4,-3.9,"#ff5a4a"],[530.8,-2.5,"#ffd166"],[546.2,-1.3,"#7ae08a"],[561.5,-0.5,"#6ad0ff"],[576.9,0.1,"#ff9ab8"],[592.3,0.4,"#ff5a4a"],[607.7,0.4,"#ffd166"],[623.1,0.1,"#7ae08a"],[638.5,-0.5,"#6ad0ff"],[653.8,-1.3,"#ff9ab8"],[669.2,-2.5,"#ff5a4a"],[684.6,-3.9,"#ffd166"],[86,-3.3,"#ff5a4a"],[72,-1.7,"#ffd166"],[58,-0.9,"#7ae08a"],[44,-0.9,"#6ad0ff"],[714.3,-3.6,"#ff5a4a"],[728.6,-2,"#ffd166"],[742.9,-0.9,"#7ae08a"],[757.1,-0.4,"#6ad0ff"],[771.4,-0.3,"#ff9ab8"],[785.7,-0.7,"#ff5a4a"],[814,-0.1,"#ffd166"],[828,0.5,"#7ae08a"],[842,0.1,"#6ad0ff"],[856,-1.3,"#ff9ab8"],[70,627.9,"#ff5a4a"],[80,628.4,"#ffd166"],[90,627.9,"#7ae08a"],[110,627.9,"#ff5a4a"],[120,628.4,"#ffd166"],[130,627.9,"#7ae08a"],[150,627.9,"#ff5a4a"],[160,628.4,"#ffd166"],[170,627.9,"#7ae08a"],[190,627.9,"#ff5a4a"],[200,628.4,"#ffd166"],[210,627.9,"#7ae08a"],[230,627.9,"#ff5a4a"],[240,628.4,"#ffd166"],[250,627.9,"#7ae08a"],[270,627.9,"#ff5a4a"],[280,628.4,"#ffd166"],[290,627.9,"#7ae08a"],[310,627.9,"#ff5a4a"],[320,628.4,"#ffd166"],[330,627.9,"#7ae08a"],[350,627.9,"#ff5a4a"],[360,628.4,"#ffd166"],[370,627.9,"#7ae08a"],[390,627.9,"#ff5a4a"],[400,628.4,"#ffd166"],[410,627.9,"#7ae08a"],[430,627.9,"#ff5a4a"],[440,628.4,"#ffd166"],[450,627.9,"#7ae08a"],[470,627.9,"#ff5a4a"],[480,628.4,"#ffd166"],[490,627.9,"#7ae08a"],[510,627.9,"#ff5a4a"],[520,628.4,"#ffd166"],[530,627.9,"#7ae08a"],[550,627.9,"#ff5a4a"],[560,628.4,"#ffd166"],[570,627.9,"#7ae08a"],[590,627.9,"#ff5a4a"],[600,628.4,"#ffd166"],[610,627.9,"#7ae08a"],[630,627.9,"#ff5a4a"],[640,628.4,"#ffd166"],[650,627.9,"#7ae08a"],[670,627.9,"#ff5a4a"],[680,628.4,"#ffd166"],[690,627.9,"#7ae08a"],[710,627.9,"#ff5a4a"],[720,628.4,"#ffd166"],[730,627.9,"#7ae08a"],[750,627.9,"#ff5a4a"],[760,628.4,"#ffd166"],[770,627.9,"#7ae08a"],[790,627.9,"#ff5a4a"],[800,628.4,"#ffd166"],[810,627.9,"#7ae08a"],[-188.8,271,"#ff5a4a"],[-176.6,271.9,"#ffd166"],[-164.4,272.3,"#7ae08a"],[-152.2,272.2,"#6ad0ff"],[-127.8,272.2,"#ff9ab8"],[-115.6,272.3,"#ff5a4a"],[-103.4,271.9,"#ffd166"],[-91.2,271,"#7ae08a"],[907.6,285,"#ff5a4a"],[920.2,285.9,"#ffd166"],[932.8,286.3,"#7ae08a"],[945.4,286.2,"#6ad0ff"],[970.6,286.2,"#ff9ab8"],[983.2,286.3,"#ff5a4a"],[995.8,285.9,"#ffd166"],[1008.4,285,"#7ae08a"],[217.1,419.4,"#ff5a4a"],[230.9,419.4,"#ffd166"],[244.7,419.4,"#7ae08a"],[258.5,419.4,"#6ad0ff"],[272.3,419.4,"#ff5a4a"],[286.1,419.4,"#ffd166"],[299.9,419.4,"#7ae08a"],[313.7,419.4,"#6ad0ff"],[416,210.7,"#ff5a4a"],[427.3,212.7,"#ffd166"],[438.7,213.9,"#7ae08a"],[450,214.3,"#6ad0ff"],[461.3,213.9,"#ff9ab8"],[472.7,212.7,"#ff5a4a"],[484,210.7,"#ffd166"],[421.8,175.3,"#ff5a4a"],[433.1,177.4,"#ffd166"],[444.3,178.5,"#7ae08a"],[455.7,178.5,"#6ad0ff"],[466.9,177.4,"#ff9ab8"],[478.2,175.3,"#ff5a4a"],[428.2,137.9,"#ff5a4a"],[439.1,140,"#ffd166"],[450,140.8,"#7ae08a"],[460.9,140,"#6ad0ff"],[471.8,137.9,"#ff9ab8"],[434.4,102.1,"#ff5a4a"],[444.8,103.8,"#ffd166"],[455.3,103.8,"#7ae08a"],[465.6,102.1,"#6ad0ff"],[443.8,66.3,"#ff5a4a"],[456.2,66.3,"#ffd166"]];
// Laternen [x, y, Radius] des Lichthofs (Hof liegt unter dem Kopf der Laterne)
export const XMAS_LAMPS = [[100,-3.6,11.2],[300,-3.6,11.2],[500,-3.6,11.2],[700,-3.6,11.2],[22,66.4,11.2],[878,66.4,11.2],[22,190.4,11.2],[22,406.4,11.2],[878,406.4,11.2],[22,534.4,11.2],[878,534.4,11.2]];
// Schornsteine [x, y] (Rauch steigt auf)
export const XMAS_CHIMNEYS = [[571.5,-8],[1078.1,50.3],[-108.2,45.4],[989.2,223.6],[-20.9,318.3],[221,192]];
// Stern des Tannenbaums [x, y] (Ringe) und Lagerfeuer [x, y] (Glut und Funken)
export const XMAS_TREE_STAR = [450,58];
export const XMAS_FIRE = [650,336];
