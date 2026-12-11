// Eiswelt im Albtraum "Die Ewige Nacht von Frostmark" (Bauvorlage docs/design/elemente/Karte-Eiswelt-Albtraum-Neu.md): gemalte Szene (SVG) und bewegte Einzelteile vom designer,
// Quelle docs/design/export/eiswelt-albtraum/eiswelt-albtraum-scene.svg, -motion.json und -figures/. Reines Datenmodul.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
export const ICE_NM_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#7384ba"/>
<ellipse cx="-100" cy="40" rx="520" ry="300" fill="#9fb2e0" opacity="0.7"/>
<ellipse cx="250" cy="120" rx="460" ry="230" fill="#9fb2e0" opacity="0.5"/>
<ellipse cx="620" cy="20" rx="300" ry="130" fill="#9fb2e0" opacity="0.5"/>
<ellipse cx="-260" cy="240" rx="380" ry="200" fill="#9fb2e0" opacity="0.5"/>
<ellipse cx="820" cy="640" rx="520" ry="260" fill="#59689f" opacity="0.5"/>
<ellipse cx="560" cy="700" rx="420" ry="190" fill="#59689f" opacity="0.45"/>
<ellipse cx="1050" cy="420" rx="330" ry="260" fill="#59689f" opacity="0.4"/>
<ellipse cx="300" cy="780" rx="450" ry="190" fill="#59689f" opacity="0.35"/>
<ellipse cx="-666" cy="-229" rx="117.9" ry="8.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-673.1" cy="-238.2" rx="117.9" ry="10.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="503.6" cy="220.8" rx="72" ry="4.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="499.3" cy="215.3" rx="72" ry="6.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="575.8" cy="648.2" rx="53.2" ry="4.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="572.6" cy="643.4" rx="53.2" ry="5.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1060.3" cy="370.9" rx="47.7" ry="5.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1057.4" cy="364.3" rx="47.7" ry="7.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-22.1" cy="397.4" rx="56.7" ry="10.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-25.5" cy="385.9" rx="56.7" ry="12.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-127.8" cy="843.4" rx="47.2" ry="4.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-130.7" cy="838.7" rx="47.2" ry="5.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-339.6" cy="73.8" rx="79.3" ry="8.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="-344.3" cy="64.1" rx="79.3" ry="10.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-523.8" cy="893.7" rx="79.8" ry="7.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="-528.6" cy="885.1" rx="79.8" ry="9.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="869.4" cy="966.2" rx="86.2" ry="9.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="864.2" cy="955.1" rx="86.2" ry="12.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1206.3" cy="-260.7" rx="45.7" ry="5.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1203.5" cy="-267.2" rx="45.7" ry="7.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="280.5" cy="-283.5" rx="37.9" ry="8.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="278.2" cy="-293.4" rx="37.9" ry="10.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="153" cy="254.5" rx="72.2" ry="10" fill="#414f86" opacity="0.3"/>
<ellipse cx="148.6" cy="243.3" rx="72.2" ry="12.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="921.1" cy="595" rx="59.8" ry="5.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="917.5" cy="588.6" rx="59.8" ry="7.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-374" cy="-137.8" rx="112.2" ry="5.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-380.8" cy="-144.1" rx="112.2" ry="6.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-258.5" cy="518.5" rx="60.3" ry="3.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-262.1" cy="514.5" rx="60.3" ry="4.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="878.5" cy="906.5" rx="79.3" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="873.8" cy="896.2" rx="79.3" ry="11.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="809.5" cy="902.1" rx="40.5" ry="7" fill="#414f86" opacity="0.3"/>
<ellipse cx="807.1" cy="894.2" rx="40.5" ry="8.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="800.1" cy="866.6" rx="116.4" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="793.1" cy="856.2" rx="116.4" ry="11.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="673.8" cy="960.4" rx="117.1" ry="7.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="666.7" cy="952.3" rx="117.1" ry="8.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1187.2" cy="-306.2" rx="76.4" ry="5.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="1182.6" cy="-312.5" rx="76.4" ry="7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="971.7" cy="416.8" rx="98" ry="10.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="965.8" cy="405.3" rx="98" ry="12.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="586.5" cy="775.4" rx="68.7" ry="7.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="582.4" cy="766.6" rx="68.7" ry="9.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1002.2" cy="413.8" rx="58.1" ry="4.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="998.7" cy="408.2" rx="58.1" ry="6.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-671.7" cy="-277.9" rx="114.9" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-678.6" cy="-288.2" rx="114.9" ry="11.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="755.5" cy="-292.6" rx="85.7" ry="7.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="750.4" cy="-301" rx="85.7" ry="9.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="952.1" cy="1004.8" rx="55" ry="10.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="948.8" cy="993.2" rx="55" ry="12.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="800.1" cy="752.8" rx="86.2" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="794.9" cy="742.5" rx="86.2" ry="11.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-375.6" cy="1000.5" rx="75.6" ry="7.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="-380.2" cy="992.3" rx="75.6" ry="9.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-327" cy="213.1" rx="49" ry="9.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-330" cy="202.9" rx="49" ry="11.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1287" cy="663" rx="89.3" ry="10.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="1281.6" cy="651.4" rx="89.3" ry="12.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="708.4" cy="659.7" rx="116" ry="6.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="701.4" cy="652.1" rx="116" ry="8.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-165.4" cy="461.4" rx="101.6" ry="9.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="-171.5" cy="450.9" rx="101.6" ry="11.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-258.8" cy="420.3" rx="73" ry="7" fill="#414f86" opacity="0.3"/>
<ellipse cx="-263.2" cy="412.5" rx="73" ry="8.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-281.4" cy="18.3" rx="69.5" ry="6.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="-285.5" cy="10.8" rx="69.5" ry="8.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-304.3" cy="-312" rx="45.6" ry="3.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="-307.1" cy="-315.8" rx="45.6" ry="4.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-446.3" cy="840.8" rx="118.5" ry="3.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="-453.4" cy="836.7" rx="118.5" ry="4.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-294.3" cy="224.2" rx="74.9" ry="8.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-298.8" cy="214.6" rx="74.9" ry="10.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="153" cy="164.6" rx="101.2" ry="8.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="147" cy="155.2" rx="101.2" ry="10.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1146.4" cy="386.5" rx="101.8" ry="6.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="1140.3" cy="379.6" rx="101.8" ry="7.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="598.7" cy="76.2" rx="77.5" ry="8.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="594.1" cy="66.3" rx="77.5" ry="11" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-509.7" cy="23.2" rx="104.4" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-516" cy="12.9" rx="104.4" ry="11.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1085.5" cy="258.4" rx="62.1" ry="9.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1081.7" cy="247.4" rx="62.1" ry="12.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-117.6" cy="167.4" rx="72.9" ry="9.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-121.9" cy="157.1" rx="72.9" ry="11.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="234.1" cy="973.6" rx="79.6" ry="6.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="229.3" cy="966.4" rx="79.6" ry="7.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="82.1" cy="399.7" rx="56.4" ry="9.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="78.7" cy="388.9" rx="56.4" ry="12" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="622.5" cy="989.2" rx="105.7" ry="6.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="616.2" cy="981.6" rx="105.7" ry="8.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="311.5" cy="609" rx="113.8" ry="7.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="304.7" cy="600.9" rx="113.8" ry="9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="817.5" cy="-98.9" rx="92.4" ry="6" fill="#414f86" opacity="0.3"/>
<ellipse cx="812" cy="-105.7" rx="92.4" ry="7.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="706.2" cy="816" rx="64.5" ry="5.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="702.3" cy="810" rx="64.5" ry="6.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-486" cy="593.6" rx="95.9" ry="10.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-491.8" cy="582.2" rx="95.9" ry="12.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="32.2" cy="32.2" rx="36.1" ry="8.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="30.1" cy="22.7" rx="36.1" ry="10.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1436.5" cy="726.5" rx="104.6" ry="10.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="1430.2" cy="715.1" rx="104.6" ry="12.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-175.7" cy="979.9" rx="55.4" ry="7.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-179" cy="972" rx="55.4" ry="8.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="205.4" cy="630.5" rx="98.4" ry="7.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="199.5" cy="621.9" rx="98.4" ry="9.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="973.7" cy="506.2" rx="83.5" ry="5.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="968.7" cy="500.4" rx="83.5" ry="6.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1216" cy="326.5" rx="42.6" ry="8.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1213.5" cy="317" rx="42.6" ry="10.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="371.7" cy="429.4" rx="79.6" ry="9.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="367" cy="418.6" rx="79.6" ry="12" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1494.3" cy="-111.7" rx="39.2" ry="5.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="1492" cy="-117.7" rx="39.2" ry="6.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="511.6" cy="209" rx="111.9" ry="9.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="504.9" cy="198.4" rx="111.9" ry="11.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="522.6" cy="886.1" rx="55.1" ry="6.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="519.3" cy="878.5" rx="55.1" ry="8.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1435.8" cy="578.5" rx="101.6" ry="5.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="1429.7" cy="572.2" rx="101.6" ry="7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1398.4" cy="963.5" rx="105.9" ry="3.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="1392" cy="959.9" rx="105.9" ry="4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-312.4" cy="677.7" rx="39.4" ry="3.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="-314.8" cy="673.5" rx="39.4" ry="4.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1402.2" cy="43.8" rx="83" ry="5.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="1397.2" cy="38.1" rx="83" ry="6.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1128.1" cy="637.1" rx="35.2" ry="6.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1126" cy="629.8" rx="35.2" ry="8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1555.1" cy="-204.6" rx="37.7" ry="5.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="1552.9" cy="-211.3" rx="37.7" ry="7.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1118.5" cy="600.2" rx="54.5" ry="6.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1115.2" cy="592.5" rx="54.5" ry="8.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-451.2" cy="325.1" rx="69.3" ry="7.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-455.4" cy="317.1" rx="69.3" ry="8.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-310.2" cy="708.6" rx="57.3" ry="8.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-313.6" cy="699.4" rx="57.3" ry="10.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1217.5" cy="-261.8" rx="46.4" ry="8.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1214.7" cy="-271.2" rx="46.4" ry="10.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1360.1" cy="60.9" rx="105.6" ry="7.8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1353.7" cy="52.1" rx="105.6" ry="9.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="43.9" cy="-183.3" rx="39.6" ry="10.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="41.6" cy="-194.9" rx="39.6" ry="12.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="899.5" cy="24.4" rx="76.6" ry="3.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="894.9" cy="20.3" rx="76.6" ry="4.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="492.7" cy="247.9" rx="100.1" ry="4.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="486.7" cy="243" rx="100.1" ry="5.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1007.7" cy="-89.7" rx="51.5" ry="4.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="1004.7" cy="-95" rx="51.5" ry="5.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1326.9" cy="-268.1" rx="33" ry="10" fill="#414f86" opacity="0.3"/>
<ellipse cx="1324.9" cy="-279.3" rx="33" ry="12.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1423.4" cy="327.8" rx="81.8" ry="8.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="1418.5" cy="318.5" rx="81.8" ry="10.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-305.2" cy="372.3" rx="36.7" ry="7.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-307.4" cy="363.9" rx="36.7" ry="9.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="961.6" cy="803.9" rx="36.3" ry="7.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="959.4" cy="795.7" rx="36.3" ry="9.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="158.7" cy="-240.5" rx="112.8" ry="5.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="151.9" cy="-246.4" rx="112.8" ry="6.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-339.3" cy="64.3" rx="61.3" ry="8.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="-343" cy="54.2" rx="61.3" ry="11.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1200.3" cy="832.5" rx="99.6" ry="8.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="1194.3" cy="823.2" rx="99.6" ry="10.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1294.5" cy="530.8" rx="93.2" ry="8.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="1289" cy="521.6" rx="93.2" ry="10.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="15.3" cy="218.6" rx="89.4" ry="5.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="9.9" cy="212.4" rx="89.4" ry="6.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-139" cy="344.5" rx="83.8" ry="8.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-144" cy="335.4" rx="83.8" ry="10.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="284.1" cy="628.3" rx="51.7" ry="8.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="281" cy="618.8" rx="51.7" ry="10.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="498.8" cy="271.2" rx="65.3" ry="9.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="494.9" cy="261" rx="65.3" ry="11.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-408.6" cy="420.1" rx="78.6" ry="7.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="-413.3" cy="411.1" rx="78.6" ry="9.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="746.2" cy="-206.1" rx="67.7" ry="10" fill="#414f86" opacity="0.3"/>
<ellipse cx="742.1" cy="-217.4" rx="67.7" ry="12.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="943.9" cy="361.8" rx="92.6" ry="5.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="938.3" cy="355.6" rx="92.6" ry="6.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1549.9" cy="-229.6" rx="98.6" ry="6.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1544" cy="-236.8" rx="98.6" ry="8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-180.6" cy="340.2" rx="50.3" ry="9.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="-183.6" cy="329.7" rx="50.3" ry="11.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1606.2" cy="390.6" rx="115" ry="4.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1599.3" cy="385.6" rx="115" ry="5.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="409.9" cy="-81.1" rx="33.8" ry="8.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="407.9" cy="-90.4" rx="33.8" ry="10.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1055.6" cy="-27.4" rx="30.6" ry="6.7" fill="#414f86" opacity="0.3"/>
<ellipse cx="1053.8" cy="-34.9" rx="30.6" ry="8.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="834" cy="103" rx="78.2" ry="10" fill="#414f86" opacity="0.3"/>
<ellipse cx="829.3" cy="91.8" rx="78.2" ry="12.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-18.3" cy="413.5" rx="92.6" ry="5.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="-23.9" cy="407.5" rx="92.6" ry="6.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-458.5" cy="525.6" rx="40.7" ry="7.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="-460.9" cy="517.6" rx="40.7" ry="8.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="349.1" cy="576.7" rx="103.7" ry="8.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="342.9" cy="567.1" rx="103.7" ry="10.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="627.2" cy="715.5" rx="77.4" ry="8.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="622.5" cy="705.8" rx="77.4" ry="10.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="716.5" cy="500.9" rx="83.9" ry="8.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="711.5" cy="491.8" rx="83.9" ry="10.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1063" cy="643.8" rx="108.9" ry="9.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="1056.4" cy="633.2" rx="108.9" ry="11.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="854.3" cy="513" rx="43.5" ry="5" fill="#414f86" opacity="0.3"/>
<ellipse cx="851.7" cy="507.3" rx="43.5" ry="6.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1593.5" cy="-47.6" rx="111.5" ry="3.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="1586.8" cy="-51.5" rx="111.5" ry="4.3" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1024.7" cy="370.4" rx="104.2" ry="5.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="1018.4" cy="364.6" rx="104.2" ry="6.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-273.4" cy="120.7" rx="93" ry="7.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="-279" cy="111.9" rx="93" ry="9.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="58.3" cy="-166.5" rx="58" ry="10" fill="#414f86" opacity="0.3"/>
<ellipse cx="54.8" cy="-177.7" rx="58" ry="12.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-479.2" cy="-110.9" rx="52.8" ry="8.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-482.4" cy="-120.4" rx="52.8" ry="10.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-697" cy="634.4" rx="30.4" ry="10.2" fill="#414f86" opacity="0.3"/>
<ellipse cx="-698.8" cy="622.9" rx="30.4" ry="12.8" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="473.1" cy="969.1" rx="84.8" ry="6" fill="#414f86" opacity="0.3"/>
<ellipse cx="468" cy="962.4" rx="84.8" ry="7.5" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1075.2" cy="51.8" rx="63.1" ry="8" fill="#414f86" opacity="0.3"/>
<ellipse cx="1071.4" cy="42.9" rx="63.1" ry="10" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="1065.3" cy="398.9" rx="96.5" ry="5.9" fill="#414f86" opacity="0.3"/>
<ellipse cx="1059.5" cy="392.2" rx="96.5" ry="7.4" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="714.8" cy="11.8" rx="35.7" ry="6.1" fill="#414f86" opacity="0.3"/>
<ellipse cx="712.6" cy="4.9" rx="35.7" ry="7.6" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-179.5" cy="692.5" rx="44.7" ry="5.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-182.2" cy="686.3" rx="44.7" ry="6.9" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-468.7" cy="132.8" rx="114.1" ry="9.6" fill="#414f86" opacity="0.3"/>
<ellipse cx="-475.5" cy="122" rx="114.1" ry="12" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="649.3" cy="647.1" rx="107.6" ry="3.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="642.8" cy="643.3" rx="107.6" ry="4.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-243.6" cy="-39.1" rx="67.2" ry="6.5" fill="#414f86" opacity="0.3"/>
<ellipse cx="-247.6" cy="-46.4" rx="67.2" ry="8.2" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-345" cy="286" rx="63.3" ry="3.3" fill="#414f86" opacity="0.3"/>
<ellipse cx="-348.8" cy="282.4" rx="63.3" ry="4.1" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-681.6" cy="523.5" rx="68.3" ry="5.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="-685.7" cy="517.5" rx="68.3" ry="6.7" fill="#9fb2e0" opacity="0.75"/>
<ellipse cx="-595" cy="269.5" rx="99.5" ry="9.4" fill="#414f86" opacity="0.3"/>
<ellipse cx="-601" cy="258.9" rx="99.5" ry="11.8" fill="#9fb2e0" opacity="0.75"/>
<path d="M545.6 628.9 q12.7 -5.9 31.7 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1290.4 758.1 q11 -5.8 27.6 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M923.3 103.5 q6.7 -5.4 16.7 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1052.7 -238.7 q9.1 -4.7 22.7 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M355 555.2 q12 -3.9 29.9 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M622.7 314.4 q4.4 -3.2 11 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-278.9 574.1 q10.5 -5.4 26.1 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1096.3 344.5 q12.2 -5.7 30.4 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1474.9 899.6 q7 -5.7 17.4 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M438.6 207.4 q6.5 -4.5 16.2 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M986.5 135 q10.7 -5.2 26.7 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M958.9 498.9 q11.2 -3.3 28.1 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1411.3 -84 q7.6 -5.2 18.9 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M475 241.2 q12.3 -6 30.8 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M813.1 -9.8 q9 -4.4 22.5 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M238.6 574.9 q9.3 -5.5 23.4 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-255.5 816.2 q4.6 -5.4 11.6 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M776.2 136.5 q11.1 -3.7 27.8 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M375.3 482.1 q4.9 -5.9 12.2 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M737.7 357.8 q5.5 -5.4 13.8 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M846.7 -277.4 q5.6 -4.8 14.1 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1.5 254.1 q5.5 -3.3 13.7 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M883.3 930.3 q9.8 -5 24.4 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M111.7 -205.8 q6.8 -4.7 17.1 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1358.4 -222.1 q6.3 -3.2 15.6 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M934.1 912 q4.7 -5.3 11.8 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M334.5 843.7 q11.4 -4.4 28.4 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-142.5 748 q5.3 -4.1 13.2 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M858.7 222.1 q8.5 -5.3 21.2 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M828.1 60.9 q5.6 -5.8 14.1 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M151 333.5 q9.5 -5.5 23.7 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-572.9 25.8 q11.8 -5.5 29.5 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1114.2 281.1 q6.9 -4.1 17.2 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M391.7 -63.2 q5 -4 12.5 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-102.2 516.4 q12.3 -6 30.8 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1429.6 783.3 q10.2 -5.6 25.6 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1107.7 890.7 q11.3 -4 28.3 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M236.4 -241.5 q4.2 -5.3 10.5 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-204.1 248.1 q6.1 -5.8 15.3 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M114.4 975.6 q6.8 -3.8 17 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M452.9 939.3 q11.2 -3.1 27.9 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1492.6 732.7 q4.1 -4.4 10.2 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M473.8 -243.9 q5.4 -5.5 13.5 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-365.6 416.5 q11.8 -4.3 29.5 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1430.2 136.3 q4 -3.1 10.1 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1495.2 823 q8.2 -4.5 20.5 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1064.3 204.1 q4.6 -5 11.6 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-374.1 326.8 q8.9 -3 22.4 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1571 441.6 q10.9 -5.6 27.3 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M276.2 801.7 q8 -5.3 20.1 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-501.3 770.1 q5.3 -3.4 13.2 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-165.3 745.9 q4.2 -4.6 10.4 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M588.4 -172.9 q4.7 -3.1 11.8 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-85.9 43 q9.9 -4.7 24.6 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M376.4 195.6 q5.5 -5.8 13.8 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1068.7 300.6 q9.8 -5.6 24.6 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M24.8 682.3 q9.1 -5 22.8 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1130.4 507.2 q7.3 -3 18.2 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1340.9 760.5 q6.4 -4.8 16 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-103 152.3 q7.6 -5.8 19.1 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M564.9 667.4 q7.3 -4.7 18.2 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-293.1 577.3 q7.1 -4.7 17.7 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-262.7 643.6 q4.3 -5.9 10.7 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M166.6 450.6 q10.6 -4.2 26.4 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M333.7 -59 q7.1 -4.3 17.9 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-244.4 462.2 q10.2 -4 25.6 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1072.9 923.3 q5.3 -4.7 13.2 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1026.7 -97.5 q11.4 -4.1 28.4 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M373.7 455.6 q6.8 -4.5 17 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M564.1 851.5 q5.1 -3.4 12.9 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-405.1 -222.5 q7.4 -3 18.6 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1473.5 484.2 q12.7 -3.2 31.6 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-41.9 850.2 q10.5 -3.2 26.2 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1580.3 681.6 q10.4 -5.4 26 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1425.8 545.3 q7.8 -4.8 19.5 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M777.8 -168.8 q12.3 -5.6 30.8 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-56.3 588.2 q12 -4.3 30.1 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M290 320.8 q9.3 -4.1 23.3 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1437.4 -106.7 q9 -3.2 22.4 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M530.9 405.8 q12.6 -5.3 31.5 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M890.9 276.9 q10.8 -5.7 27.1 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-331.5 45.5 q11.7 -4.7 29.3 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1493.6 299.1 q6.8 -4.3 17.1 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-688.9 313.4 q9.5 -3.5 23.7 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M595.6 -207 q8.8 -4.6 22.1 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-293.2 478.1 q10.5 -3.8 26.3 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M946.2 -189.7 q7.3 -3.8 18.2 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1332.4 384.9 q8.5 -3.5 21.3 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1140.9 92.7 q12.4 -4.7 31.1 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M565.9 858.2 q12.1 -6 30.3 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-463.4 189.3 q10.5 -5.4 26.3 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-593.4 749.2 q6.4 -3.5 16.1 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-398.9 807.5 q6.7 -4.8 16.8 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M875.1 647.3 q6 -4.2 15 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1342.8 79.4 q7.1 -5 17.6 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M635.6 888.5 q6.9 -4.7 17.4 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1043.2 27 q5.6 -3.5 14.1 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M880.5 373.4 q8.6 -3.6 21.5 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1158.4 268.2 q5.8 -4 14.4 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M941 -161.8 q8.9 -5.9 22.3 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M647.2 913.2 q9.3 -5.7 23.3 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-460.9 -292.7 q12.1 -5 30.3 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1555.1 -130.8 q12.5 -5.7 31.2 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-360 -200.5 q7.8 -5.3 19.6 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M578.7 318.9 q8.6 -4.9 21.6 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1012.1 655.5 q8.7 -4.2 21.8 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1555.8 357.1 q5 -5.6 12.6 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-71.4 175.9 q4.7 -4.5 11.7 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-225.7 522.6 q7.6 -5.9 19 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M837.2 905.2 q4.7 -4.5 11.8 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-583.6 869.4 q4.7 -5.1 11.7 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M725.8 -243.6 q12.3 -4.2 30.8 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M15.4 455.3 q6.1 -3.6 15.3 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-420.9 701.1 q11.6 -4 29.1 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1315.2 642.2 q6.1 -4.9 15.1 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-493.4 376.1 q6.4 -3.6 15.9 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1091.5 -22.7 q10.7 -3.6 26.8 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M46.4 642.4 q8.9 -5.5 22.3 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M290.8 261.4 q5.7 -5.6 14.3 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1016.4 399.5 q4.2 -5.9 10.6 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-1.6 509.6 q11 -4 27.4 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-283.7 316.7 q12.1 -5.7 30.2 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M584.9 493.6 q8 -4.1 19.9 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1220.7 448.8 q12 -5.1 30.1 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M709.3 -150.6 q10.4 -5.4 26.1 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1120 667.4 q9.2 -3.5 22.9 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M733.4 322.7 q10.6 -3.5 26.4 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M70.2 -7.3 q9.3 -5.2 23.2 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M834.6 317.9 q8 -3 20 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-338.3 -301.8 q5.3 -4.7 13.2 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-433.1 359.9 q9 -4.6 22.5 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-48 -79.8 q11 -4 27.5 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-640.2 209.6 q7.7 -5.6 19.3 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1437.1 369.3 q9.2 -4.2 23.1 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-209.7 219.5 q9.3 -3.2 23.3 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M701.7 505.9 q5.9 -3 14.7 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M396 -134.6 q11.2 -4.8 28.1 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-557 -181.1 q5.4 -3.4 13.5 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M993.3 883.3 q5.3 -3.4 13.2 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-589 697.5 q7.9 -4.3 19.8 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-332.2 196.5 q8.3 -3.8 20.7 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M265.3 631.9 q9.7 -4.3 24.3 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-106.6 631.2 q8.4 -4.4 20.9 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M908.1 -100.7 q9.1 -5.2 22.7 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M836.5 -132.5 q8.7 -5.8 21.8 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-316.6 536.7 q6.7 -5.2 16.9 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M332.5 529.1 q4.6 -4.3 11.5 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-266.5 388.3 q5.6 -3 14 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1287.8 -74.9 q10.5 -5.2 26.2 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-62.1 402.6 q6.7 -5.7 16.8 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-595.5 249.9 q7.2 -3.9 18 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-420.7 314.9 q12.3 -3 30.7 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M539.3 179 q6.6 -5.4 16.4 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-139.7 818.8 q5.5 -4.1 13.8 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-202.3 667.3 q6.5 -5.8 16.3 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1387.2 277.7 q6.1 -4.9 15.1 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M472.4 973.6 q5 -4.7 12.5 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-487.1 421 q6.6 -3.4 16.5 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1208.5 220.8 q9.9 -5.9 24.7 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-484.5 633.6 q8.1 -5.5 20.2 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-33.2 850.3 q9 -5.1 22.4 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M27.8 -250.1 q10 -5.3 25.1 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1581.1 -49.6 q4.3 -3.1 10.9 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M938.2 118.1 q9.2 -3.4 23 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1193 -186.5 q5.2 -5.2 13.1 -0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M718.7 -89.4 q12.1 -5.5 30.4 -0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1041 680.4 q4 -5.8 10.1 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M299.7 -283.4 q5.9 -3.9 14.7 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M507.2 227.8 q8.8 -4.8 22 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M493.8 439.6 q11.8 -3.8 29.5 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1345.9 -103.7 q9.3 -3.1 23.3 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M176.6 -319.1 q6.9 -5.2 17.3 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1329.8 -101.2 q5.2 -4 13 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1323.1 222.3 q12.3 -4.6 30.6 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M37.3 230.4 q8.7 -4.6 21.8 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M118.4 392.1 q11.9 -5.3 29.6 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-617.9 992.3 q7.9 -3.3 19.7 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1294.5 -44.2 q6.9 -5.2 17.2 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1486.9 -214.9 q6 -3.4 15 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-578 544.8 q4.8 -3.4 12 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M117.5 495.4 q8.7 -6 21.8 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-585.7 777.1 q4.7 -3.4 11.8 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M472.9 -66.2 q9.1 -4.5 22.8 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M784.8 471.8 q12.6 -3.9 31.4 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-348.7 -285.2 q8.1 -5.2 20.2 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M317 -258 q9.6 -3.1 23.9 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M945.9 987.5 q6.6 -4.6 16.5 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M776.3 469.1 q9.9 -3.8 24.7 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M272.3 434.3 q8.6 -4.2 21.5 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M529.2 -115.2 q7.3 -4.7 18.1 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M960.7 -7.8 q10 -4.2 25 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M417.2 860.5 q5.2 -3.8 13 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-595.9 529.3 q6.6 -5.5 16.5 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1250.7 968.2 q5.6 -3.9 13.9 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-475.8 929.7 q11.7 -3.5 29.3 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M225.7 635.1 q10.1 -4.4 25.1 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M204.1 660.4 q8.7 -4 21.7 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1511.3 240.9 q6.1 -5.2 15.2 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-55.4 641.5 q9.8 -4.5 24.6 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M542.3 -142.6 q8.4 -5.4 20.9 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M780.9 -34.3 q11 -4.2 27.6 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M777.9 198 q10.7 -3.5 26.7 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1294.6 843.9 q7.1 -3.3 17.8 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1598.7 249.8 q5.6 -4.1 13.9 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M100.7 -152.8 q8.7 -4.8 21.8 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M399.1 336 q7.5 -5.2 18.7 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1112 614.5 q7.6 -3.7 19.1 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-680.6 799.4 q5.4 -4.7 13.4 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-531.9 161.6 q8.8 -4.3 22.1 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M697.9 70.1 q10.3 -4.1 25.8 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1383.4 534.4 q10.3 -5.9 25.8 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-77.6 165.9 q7 -3.8 17.5 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M992.1 255.2 q9.7 -4 24.3 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-299.6 313.3 q12.4 -5 31.1 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1372.2 -292.3 q6.4 -6 16 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1303.8 -33.5 q4.7 -4.3 11.9 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M771.5 -167.2 q5.8 -5 14.4 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-630.2 787 q7.6 -3.3 19 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-243.4 262.5 q11.6 -3.1 29 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M131.6 -267.1 q10.6 -5.6 26.4 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-601.3 548.9 q12.2 -4.7 30.5 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-584.5 602.4 q8.6 -3.6 21.5 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-551.6 600.2 q5 -5.9 12.4 0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M839.8 -272.1 q9.4 -4.5 23.5 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M181 -260.1 q9.8 -3.8 24.6 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M593.5 513.9 q6.6 -5.1 16.4 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-575.8 -181.5 q6.7 -5.1 16.8 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-262.3 -228.2 q8.9 -4.8 22.2 -0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M692.1 646.8 q11.9 -3.3 29.7 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M414.4 -150.2 q4.6 -4.9 11.5 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M391 -278.7 q11.5 -5.7 28.8 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M845.3 -71.1 q6.7 -4.6 16.8 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-414.1 473.2 q7.5 -3.5 18.8 -0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-402.5 -6.5 q5.3 -4.1 13.4 -1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-532.6 378.9 q6.3 -4.1 15.7 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1045.4 609.8 q10.6 -4.8 26.6 -0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M349.8 313.4 q7.4 -3.1 18.6 0.5" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M267.4 495.7 q11.1 -3.6 27.8 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1546.8 465.1 q4.9 -5.4 12.1 0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1271.2 201.5 q12.7 -3.5 31.7 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1288 992.2 q7.8 -3.3 19.5 1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M432.4 708.1 q5.4 -3.3 13.4 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-689.9 738.8 q8.7 -3 21.8 0.6" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M360.3 946.1 q11.7 -3.5 29.2 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M346.6 572.9 q11.4 -4.9 28.5 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M665.4 978.3 q7.2 -4.1 18 0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M298.1 445.1 q4.2 -3.2 10.4 -0.9" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1016.5 232.7 q5.7 -3.6 14.2 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M787 -180.9 q12.2 -3.2 30.4 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1397.5 287.6 q4.2 -5.5 10.6 -0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M720.8 640.5 q11.6 -4.9 29.1 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-184.7 729.6 q10.6 -3.6 26.5 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1381.2 108 q8.9 -5 22.3 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-398 295.3 q8.4 -3 21 -0.4" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M400.2 294.5 q7.8 -4.3 19.4 0.2" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-647.2 -299.9 q4.8 -3.5 12 0.8" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M1403.9 3 q5.8 -5.8 14.6 -0.3" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M264.5 41.9 q6.2 -4.8 15.4 0.1" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M21.4 801.9 q12.4 -3.2 31.1 0.7" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-616.6 -11.2 q8.7 -3.8 21.7 0" fill="none" stroke="#414f86" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.55"/>
<path d="M-700 318 C-560 294 -430 346 -300 338 C-190 330 -96 296 -10 330 C52 354 76 408 106 456 C136 504 166 540 180 592 C188 630 196 668 212 720 L-700 720 Z" fill="none" stroke="#2b1a10" stroke-width="9" stroke-linejoin="round"/>
<path d="M-700 318 C-560 294 -430 346 -300 338 C-190 330 -96 296 -10 330 C52 354 76 408 106 456 C136 504 166 540 180 592 C188 630 196 668 212 720 L-700 720 Z" fill="none" stroke="#9fb2e0" stroke-width="6" stroke-linejoin="round"/>
<path d="M-700 318 C-560 294 -430 346 -300 338 C-190 330 -96 296 -10 330 C52 354 76 408 106 456 C136 504 166 540 180 592 C188 630 196 668 212 720 L-700 720 Z" fill="#6b86c0" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="-380" cy="440" rx="260" ry="60" fill="#97b2e0" opacity="0.5"/>
<ellipse cx="-110" cy="500" rx="200" ry="56" fill="#97b2e0" opacity="0.5"/>
<ellipse cx="-520" cy="560" rx="200" ry="50" fill="#97b2e0" opacity="0.4"/>
<ellipse cx="60" cy="520" rx="90" ry="60" fill="#97b2e0" opacity="0.45"/>
<ellipse cx="-230" cy="620" rx="160" ry="40" fill="#46599a" opacity="0.35"/>
<ellipse cx="-460" cy="380" rx="200" ry="40" fill="#46599a" opacity="0.3"/>
<ellipse cx="100" cy="590" rx="60" ry="30" fill="#46599a" opacity="0.3"/>
<path d="M-139.1 610.8 l52 -16.6" fill="none" stroke="#dbe8ff" stroke-width="2.2978342765010895" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-333.3 463.7 l25 -8" fill="none" stroke="#dbe8ff" stroke-width="4.063080955576152" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-32.5 559.1 l34.8 -11.1" fill="none" stroke="#dbe8ff" stroke-width="3.6604772394523026" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-214.8 486.6 l50.8 -16.2" fill="none" stroke="#dbe8ff" stroke-width="2.295060672145337" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-107.4 588.1 l55.8 -17.9" fill="none" stroke="#dbe8ff" stroke-width="2.7671821236610414" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M18.6 610 l52.9 -16.9" fill="none" stroke="#dbe8ff" stroke-width="3.807643178664148" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M77.3 556.5 l47.4 -15.2" fill="none" stroke="#dbe8ff" stroke-width="2.2699393833056094" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-518.5 413.8 l50.1 -16" fill="none" stroke="#dbe8ff" stroke-width="2.7577191347256305" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-439.1 562.1 l48 -15.4" fill="none" stroke="#dbe8ff" stroke-width="4.166152796987444" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-27.9 610.2 l57.3 -18.4" fill="none" stroke="#dbe8ff" stroke-width="2.86208164812997" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-358.4 472.2 l24.7 -7.9" fill="none" stroke="#dbe8ff" stroke-width="3.870163817238063" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-643.9 481.9 l23.8 -7.6" fill="none" stroke="#dbe8ff" stroke-width="3.099013066198677" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M24.2 652.2 l48.2 -15.4" fill="none" stroke="#dbe8ff" stroke-width="3.834370037354529" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-241 475.7 l28 -9" fill="none" stroke="#dbe8ff" stroke-width="4.113682658690959" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-99 648.8 l54.6 -17.5" fill="none" stroke="#dbe8ff" stroke-width="2.7394076625816526" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-42 482.4 l56.8 -18.2" fill="none" stroke="#dbe8ff" stroke-width="3.791285735368729" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M50.1 501.6 l36.8 -11.8" fill="none" stroke="#dbe8ff" stroke-width="3.9298107771202924" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-479.7 593.3 l37.2 -11.9" fill="none" stroke="#dbe8ff" stroke-width="3.819194227270782" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-567.1 638 l28.4 -9.1" fill="none" stroke="#dbe8ff" stroke-width="3.8782798119820656" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-244.8 640.3 l41.3 -13.2" fill="none" stroke="#dbe8ff" stroke-width="3.1307947410270573" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-284.1 459.4 l26.8 -8.6" fill="none" stroke="#dbe8ff" stroke-width="3.404873542301357" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-297 514.8 l42.1 -13.5" fill="none" stroke="#dbe8ff" stroke-width="3.3321733635850252" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-511.4 520.7 l57 -18.2" fill="none" stroke="#dbe8ff" stroke-width="3.129291110020131" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-305.1 600.4 l45.3 -14.5" fill="none" stroke="#dbe8ff" stroke-width="2.431926694046706" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-401.4 414.2 l58.5 -18.7" fill="none" stroke="#dbe8ff" stroke-width="2.9304019466973843" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-627.6 459.8 l46.4 -14.8" fill="none" stroke="#dbe8ff" stroke-width="3.0659176961518826" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M-350.9 392.3 L-335 399.6 L-308.3 402.1 L-282.5 398.1 L-244 402.3" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-350.9 392.3 L-335 399.6 L-308.3 402.1 L-282.5 398.1 L-244 402.3" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-302.6 464.3 L-264.3 471 L-250.1 477.2 L-230.8 489.4 L-204 497" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-302.6 464.3 L-264.3 471 L-250.1 477.2 L-230.8 489.4 L-204 497" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-351.6 440.1 L-332.9 443.3 L-317.4 426 L-286.1 430.2 L-266.2 444" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-351.6 440.1 L-332.9 443.3 L-317.4 426 L-286.1 430.2 L-266.2 444" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-71.8 500.3 L-57.4 483.2 L-36.8 474.5 L-7.3 463.7 L30 481.1" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-71.8 500.3 L-57.4 483.2 L-36.8 474.5 L-7.3 463.7 L30 481.1" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-346.3 463.2 L-319.7 480.6 L-301.6 482.7 L-277.6 486.4 L-244.6 495.4" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-346.3 463.2 L-319.7 480.6 L-301.6 482.7 L-277.6 486.4 L-244.6 495.4" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-421.3 385.9 L-394.2 372.9 L-367.5 384.7 L-336.6 402.1 L-319.9 410.5" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-421.3 385.9 L-394.2 372.9 L-367.5 384.7 L-336.6 402.1 L-319.9 410.5" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-447 390.5 L-432.1 379.5 L-397.1 367.5 L-366.6 365.9 L-331 366.2" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-447 390.5 L-432.1 379.5 L-397.1 367.5 L-366.6 365.9 L-331 366.2" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-418.9 463.4 L-399.6 457.1 L-376.6 458.7 L-352.4 443.8 L-335.3 442.9" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-418.9 463.4 L-399.6 457.1 L-376.6 458.7 L-352.4 443.8 L-335.3 442.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-152.4 441.9 L-124.5 450.4 L-97.8 437.3 L-64.2 427.9 L-31.3 418.6" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-152.4 441.9 L-124.5 450.4 L-97.8 437.3 L-64.2 427.9 L-31.3 418.6" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-442.5 447.5 L-417.4 451.8 L-398.9 464.4 L-375.6 447 L-336.3 440.2" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-442.5 447.5 L-417.4 451.8 L-398.9 464.4 L-375.6 447 L-336.3 440.2" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-458.6 443.5 L-426.8 447 L-396.4 436.7 L-359.8 439.6 L-341 437.9" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-458.6 443.5 L-426.8 447 L-396.4 436.7 L-359.8 439.6 L-341 437.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M-505.1 431.9 L-465.5 426.9 L-448 412 L-433.6 413 L-405.5 419.9" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-505.1 431.9 L-465.5 426.9 L-448 412 L-433.6 413 L-405.5 419.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="39.2" cy="624.6" rx="34.7" ry="8.8" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-76.6" cy="550.7" rx="50.3" ry="8.2" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-631.5" cy="353.7" rx="47.5" ry="9.6" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-656.3" cy="407.4" rx="23.9" ry="10.8" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-245.2" cy="629.8" rx="56.6" ry="6.8" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-632.5" cy="517.6" rx="23.5" ry="7.3" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-371.7" cy="543.1" rx="21.5" ry="5.3" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="5.3" cy="567" rx="27.3" ry="6" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-18.2" cy="507" rx="58.2" ry="6.3" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-308.6" cy="435.2" rx="33.5" ry="5.9" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-141.4" cy="446.4" rx="48.1" ry="10.8" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-627.3" cy="643.1" rx="21.7" ry="6.5" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="-161.3" cy="449.9" rx="33.7" ry="9.3" fill="#9fb2e0" opacity="0.85"/>
<ellipse cx="5.8" cy="373.7" rx="55.6" ry="5.1" fill="#9fb2e0" opacity="0.85"/>
<path d="M-700 640 C-560 622 -420 650 -290 636 C-190 626 -100 618 -20 626 C40 632 96 622 134 642 C150 654 150 676 120 690 L-700 720 Z" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round"/>
<path d="M-700 640 C-560 622 -420 650 -290 636 C-190 626 -100 618 -20 626 C40 632 96 622 134 642 C150 654 150 676 120 690 L-700 720 Z" fill="none" stroke="#d6efff" stroke-width="5.2" stroke-linejoin="round"/>
<path d="M-700 640 C-560 622 -420 650 -290 636 C-190 626 -100 618 -20 626 C40 632 96 622 134 642 C150 654 150 676 120 690 L-700 720 Z" fill="#16294f" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<ellipse cx="-480" cy="668" rx="200" ry="16" fill="#0e1b3a" opacity="0.55"/>
<ellipse cx="-200" cy="664" rx="180" ry="14" fill="#0e1b3a" opacity="0.55"/>
<ellipse cx="20" cy="664" rx="80" ry="12" fill="#0e1b3a" opacity="0.55"/>
<path d="M-128.9 658.4 q8 -3 21.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-603.5 657 q8 -3 21.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M0.1 659.7 q8 -3 17.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-667.7 650.8 q8 -3 23.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-364.3 660.5 q8 -3 21.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-373.6 654.6 q8 -3 16.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-486.2 660.4 q8 -3 15.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M18.4 650.2 q8 -3 17.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-283 670.5 q8 -3 16.9 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-679.3 652 q8 -3 15.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-35.3 650.5 q8 -3 15.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-11.1 659.3 q8 -3 17.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-154.6 662.6 q8 -3 16.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-348.6 658.4 q8 -3 21.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-89.4 657.6 q8 -3 19 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-38.8 659.3 q8 -3 17.9 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-193.9 654.6 q8 -3 14.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-133.1 652.7 q8 -3 14.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-74.1 664.3 q8 -3 23 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-434.9 649.3 q8 -3 16.9 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-583.5 668.2 q8 -3 15.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-476.7 669.5 q8 -3 21.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-700 580.8L-692 580.6L-684 579.9L-675.9 579.3L-667.9 579.1L-659.9 579.3L-651.9 579.5L-643.9 579.5L-635.9 578.8L-627.8 577.6L-619.8 576.4L-611.8 575.6L-603.8 575.6L-595.8 576.1L-587.8 576.6L-579.7 576.9L-571.7 576.6L-563.7 576.2L-555.7 576L-547.7 576.3L-539.6 577.3L-531.6 578.4L-523.6 579.2L-515.6 579.3L-507.6 578.9L-499.6 578.2L-491.5 577.8L-483.5 577.8L-475.5 578.3L-467.5 578.6L-459.5 578.5L-451.5 577.9L-443.4 576.9L-435.4 576.1L-427.4 576L-419.4 576.5L-411.4 577.4L-403.3 578.1L-395.3 578.4L-387.3 578.3L-379.3 578L-371.3 578.1L-363.3 578.8L-355.2 579.8L-347.2 580.8L-339.2 581.2L-331.2 580.9L-323.2 580.1L-315.2 579.3L-307.1 578.8L-299.1 578.8L-291.1 579L-283.1 579L-275.1 578.4L-267 577.4L-259 576.3L-251 575.6L-243 575.6L-235 576.1L-227 576.9L-218.9 577.4L-210.9 577.4L-202.9 577L-194.9 576.8L-186.9 577L-178.8 577.7L-170.8 578.7L-162.8 579.4L-154.8 579.4L-146.8 578.9L-138.8 578L-130.7 577.3L-122.7 577.1L-114.7 577.4L-106.7 577.7L-98.7 577.8L-90.7 577.3L-82.6 576.5L-74.6 575.8L-66.6 575.7L-58.6 576.3L-50.6 577.3L-42.5 578.3L-34.5 578.9L-26.5 578.9L-18.5 578.7L-10.5 578.7L-2.5 579.1L5.6 580L13.6 580.9L21.6 581.3L29.6 581L37.6 580L45.6 579L53.7 578.3L61.7 578.2L69.7 578.4L77.7 578.5L85.7 578.2L93.8 577.4L101.8 576.4L109.8 575.8L117.8 575.8L125.8 576.5L133.8 577.4L141.9 578.1L149.9 578.3L157.9 578L165.9 577.6L173.9 577.5L181.9 578L190 578.7L198 579.3L206.8 579.3L215.7 578.3L225.5 575.6L235.2 570.9L244 564L251.1 555.3L255.9 545.6L258.6 535.8L259.4 526.8L258.7 518L257.8 510L257.5 502L257.9 494L258.3 486L258 478L257 470L256 462L255.8 454L256.6 446L257.8 438L258.5 430L258.4 422L258.2 414L258.6 406L259.7 398L260.9 390L261.3 382L260.5 374.8L259.8 372.6L259.2 372.7L258.2 374.3L256.4 376.4L254.2 378.1L252.7 379L252.5 379.3L254.8 379.8L262 380.7L270 381.3L278 381.1L286 380.3L294 379.2L302 378.4L310 378.2L318 378.3L326 378.5L334 378.3L342 377.6L350 376.6L358 375.9L366 375.7L374 376.3L382 377.2L390 378L398 378.3L406.8 378.1L415.6 377.1L425.2 374.7L434.8 370.3L443.5 363.5L450.3 354.8L454.8 345.3L457.4 335.6L458.3 326.8L458 318L457 310L456 302L455.8 294L456.6 286L457.8 278L458.5 270L458.4 262L458.2 254L458.6 246L459.7 238L460.9 230L461.3 222L460.5 214L459.4 206L458.7 198L458.7 190L459 182L458.6 174L457.4 166L456.1 158L455.6 150L456.2 142L457.2 134.7L457.8 132.3L457.9 132.3L457.2 133.7L455.6 135.6L453.6 137.2L452.3 137.9L452.3 137.9L454.8 137.6L462 137L470 136.2L478 135.7L486 135.8L494 136.6L502 137.7L510 138.6L518 138.9L526 138.8L534 138.6L542 138.8L550 139.4L558 140.3L566 141.1L574 141.3L582 140.7L590 139.7L598 138.8L605.2 138.2L607.6 138.3L607.5 138.4L606 137.8L603.9 136.1L602.1 134.1L600.5 132.8L599.9 132.6L599.9 134.8L600.7 142L601.8 150L602.4 158L602.2 166L601.7 174L601.7 182L602.4 190L603.2 198L603.3 206L602.3 214L601 222L600.2 230L600.3 238L600.9 246L600.9 254L600.3 262L599.6 270L599.7 278L600.8 286L602.3 294L603.3 302L603.4 310L603.1 318L603.1 326L603.9 334L604.7 342L604.9 350L604 358L602.6 366L601.6 374L601.6 382L602 390L602.1 398L601.5 406.8L601.5 415.8L603.4 425.9L608 435.8L617.4 442.6L625.5 449.7L634.7 454.8L644.3 457.8L653.2 459L662 459.1L670 458.7L678 458.2L686 457.9L694 458.2L702 458.7L710 459.1L718 458.9L726.8 458.1L735.5 456.7L745 454L754.3 449.4L762.8 442.8L769.6 434.4L774.4 425.1L777.4 415.6L778.7 406.8L779.1 398L778.5 390L778 382L778.1 374L778.7 366L779.2 358L778.7 350L777.5 342L776.4 334L776.3 326L777 318L777.9 310L778.1 302L777.8 294L777.5 286L778.2 278L779.5 270L780.7 262L781 254.9L780.7 252.7L780.1 253L778.9 254.7L777 257L774.6 258.8L772.9 259.8L772.6 260.2L774.8 260.6L782.1 261L790.2 260.7L798.3 259.7L806.4 258.6L814.5 257.8L822.6 257.5L830.7 257.8L838.8 258.1L846.9 258.1L855 257.5L863 256.8L871.1 256.3L879.2 256.4L887.3 257.1L895.4 258.2L903.5 259L911.6 259.1L919.7 258.8L927.8 258.2L935.9 257.9L944 258.2L944 202.6L935.9 202.1L927.8 202.1L919.7 202.4L911.6 203L903.5 203.3L895.4 203L887.3 202.1L879.2 201.1L871.1 200.4L863 200.4L855 201L846.9 201.8L838.8 202.2L830.7 202.1L822.6 201.7L814.5 201.5L806.4 201.9L798.3 202.8L790.2 204L782.1 204.8L773.3 204.9L764.8 205.3L755.4 207.2L746.1 211.3L737.8 217.8L731.4 226.2L727.4 235.5L725.5 244.8L724.9 253.3L724 262L722.6 270L721.6 278L721.6 286L722 294L722.1 302L721.5 310L720.6 318L720.4 326L721.1 334L722.4 342L723.2 350L723.1 358L722.4 366L722 374L722.3 382L722.9 390L723 398L722.1 405.2L721 407.5L720.4 407.1L720.9 405.2L722.7 402.7L725.1 400.8L727 400.1L727.4 400.4L725.2 401.2L718 402.3L710 403L702 403L694 402.6L686 402.1L678 402.1L670 402.4L662 403L654.7 403.3L652.2 403L652.2 402.5L653.9 402.4L656.5 403.5L655.9 407.1L656.8 408.1L657.4 407.8L657.9 405.2L658.1 398L657.8 390L657.5 382L658.2 374L659.5 366L660.7 358L661 350L660.3 342L659.4 334L659.1 326L659.3 318L659.5 310L658.8 302L657.4 294L656.1 286L655.6 278L656.1 270L656.9 262L657.1 254L656.6 246L656.3 238L656.7 230L657.9 222L659 214L659.4 206L658.7 198L657.8 190L657.5 182L657.9 174L658.3 166L658 158L657 150L656 142L655.8 133.3L655.7 124.7L654.3 114.9L650.6 105L643.8 96.2L634.8 89.8L625.2 85.4L615.5 83L606.8 82.2L598 82.3L590 82.9L582 84L574 84.9L566 85.3L558 84.9L550 84.1L542 83.2L534 82.7L526 82.7L518 82.9L510 82.9L502 82.4L494 81.4L486 80.3L478 79.6L470 79.6L462 80.3L453.2 81.1L444.3 82.1L434.5 84.6L424.8 89.1L416 96L409.1 104.8L404.5 114.5L401.8 124.3L400.5 133.2L399.6 142L399.7 150L400.8 158L402.1 166L402.9 174L402.8 182L402.6 190L403 198L404.1 206L405.1 214L405.2 222L404.2 230L402.9 238L402.2 246L402.3 254L402.5 262L402.2 270L401.2 278L400.1 286L399.9 294L400.7 302L401.8 310L402.4 318L402.2 325.2L401.7 327.6L401.6 327.5L402.3 326L403.9 323.9L406 322.3L407.5 321.5L407.6 321.6L405.2 321.9L398 322.3L390 322.4L382 322L374 321.1L366 320.3L358 319.8L350 320.1L342 320.9L334 321.8L326 322.4L318 322.5L310 322.3L302 322.2L294 322.5L286 323.4L278 324.5L270 325.2L262 325.2L253.3 324.5L244.7 324.6L235.1 326.4L225.7 330.5L217.1 337.1L210.7 345.7L206.7 355.2L205.1 364.8L205.1 373.3L205.2 382L204.2 390L202.9 398L202.2 406L202.3 414L202.5 422L202.2 430L201.2 438L200.1 446L199.9 454L200.7 462L201.8 470L202.4 478L202.2 486L201.7 494L201.7 502L202.4 510L203.2 518L203.3 525.3L202.6 527.8L202 527.7L202.3 526L203.8 523.8L205.9 522.1L207.5 521.6L207.7 522.1L205.3 522.8L198 523.4L190 523.2L181.9 522.6L173.9 521.9L165.9 521.6L157.9 521.8L149.9 522.2L141.9 522.4L133.8 522.2L125.8 521.4L117.8 520.4L109.8 519.9L101.8 520L93.8 520.7L85.7 521.7L77.7 522.3L69.7 522.5L61.7 522.3L53.7 522.2L45.6 522.4L37.6 523.2L29.6 524.3L21.6 525.1L13.6 525.2L5.6 524.7L-2.5 523.8L-10.5 523L-18.5 522.6L-26.5 522.7L-34.5 522.9L-42.5 522.8L-50.6 522.1L-58.6 521L-66.6 520L-74.6 519.5L-82.6 519.8L-90.7 520.5L-98.7 521.3L-106.7 521.7L-114.7 521.5L-122.7 521.1L-130.7 521L-138.8 521.3L-146.8 522.1L-154.8 523L-162.8 523.5L-170.8 523.3L-178.8 522.5L-186.9 521.6L-194.9 521L-202.9 520.9L-210.9 521.3L-218.9 521.6L-227 521.5L-235 520.9L-243 520.1L-251 519.6L-259 519.8L-267 520.6L-275.1 521.7L-283.1 522.7L-291.1 523.1L-299.1 523L-307.1 522.8L-315.2 522.9L-323.2 523.5L-331.2 524.3L-339.2 525.1L-347.2 525.2L-355.2 524.6L-363.3 523.6L-371.3 522.6L-379.3 522.1L-387.3 522.1L-395.3 522.3L-403.3 522.4L-411.4 521.9L-419.4 521.1L-427.4 520.2L-435.4 519.8L-443.4 520.1L-451.5 521L-459.5 521.9L-467.5 522.5L-475.5 522.4L-483.5 522L-491.5 521.7L-499.6 521.8L-507.6 522.3L-515.6 523L-523.6 523.4L-531.6 523.1L-539.6 522.2L-547.7 521.1L-555.7 520.3L-563.7 520.1L-571.7 520.4L-579.7 520.8L-587.8 520.9L-595.8 520.6L-603.8 520L-611.8 519.6L-619.8 519.8L-627.8 520.7L-635.9 521.9L-643.9 523L-651.9 523.6L-659.9 523.5L-667.9 523.2L-675.9 523.1L-684 523.4L-692 524.1L-700 524.7Z" fill="#414f86" opacity="0"/>
<ellipse cx="952" cy="230" rx="49.6" ry="37.6" fill="#2b1a10"/>
<path d="M-700 575.4L-692 575.2L-684 574.5L-675.9 573.9L-667.9 573.7L-659.9 573.9L-651.9 574.1L-643.9 574.1L-635.9 573.4L-627.8 572.2L-619.8 571L-611.8 570.2L-603.8 570.2L-595.8 570.7L-587.8 571.2L-579.7 571.5L-571.7 571.2L-563.7 570.8L-555.7 570.6L-547.7 570.9L-539.6 571.9L-531.6 573L-523.6 573.8L-515.6 573.9L-507.6 573.5L-499.6 572.8L-491.5 572.4L-483.5 572.4L-475.5 572.9L-467.5 573.2L-459.5 573.1L-451.5 572.5L-443.4 571.5L-435.4 570.7L-427.4 570.6L-419.4 571.1L-411.4 572L-403.3 572.7L-395.3 573L-387.3 572.9L-379.3 572.6L-371.3 572.7L-363.3 573.4L-355.2 574.4L-347.2 575.4L-339.2 575.8L-331.2 575.5L-323.2 574.7L-315.2 573.9L-307.1 573.4L-299.1 573.4L-291.1 573.6L-283.1 573.6L-275.1 573L-267 572L-259 570.9L-251 570.2L-243 570.2L-235 570.7L-227 571.5L-218.9 572L-210.9 572L-202.9 571.6L-194.9 571.4L-186.9 571.6L-178.8 572.3L-170.8 573.3L-162.8 574L-154.8 574L-146.8 573.5L-138.8 572.6L-130.7 571.9L-122.7 571.7L-114.7 572L-106.7 572.3L-98.7 572.4L-90.7 571.9L-82.6 571.1L-74.6 570.4L-66.6 570.3L-58.6 570.9L-50.6 571.9L-42.5 572.9L-34.5 573.5L-26.5 573.5L-18.5 573.3L-10.5 573.3L-2.5 573.7L5.6 574.6L13.6 575.5L21.6 575.9L29.6 575.6L37.6 574.6L45.6 573.6L53.7 572.9L61.7 572.8L69.7 573L77.7 573.1L85.7 572.8L93.8 572L101.8 571L109.8 570.4L117.8 570.4L125.8 571.1L133.8 572L141.9 572.7L149.9 572.9L157.9 572.6L165.9 572.2L173.9 572.1L181.9 572.6L190 573.3L198 573.9L206.7 573.9L215 572.9L223.8 570.5L232.4 566.3L240.2 560.2L246.5 552.5L250.8 543.9L253.3 535L254 526.7L253.3 518L252.4 510L252.1 502L252.5 494L252.9 486L252.6 478L251.6 470L250.6 462L250.4 454L251.2 446L252.4 438L253.1 430L253 422L252.8 414L253.2 406L254.3 398L255.5 390L255.9 382L255.1 374.7L254.5 371.8L254.1 371L253.6 371.5L252.6 372.6L251.4 373.5L251 373.9L251.7 374L254.7 374.4L262 375.3L270 375.9L278 375.7L286 374.9L294 373.8L302 373L310 372.8L318 372.9L326 373.1L334 372.9L342 372.2L350 371.2L358 370.5L366 370.3L374 370.9L382 371.8L390 372.6L398 372.9L406.6 372.7L414.8 371.8L423.5 369.6L432 365.6L439.7 359.7L445.7 352.1L449.7 343.6L452 334.8L452.9 326.6L452.6 318L451.6 310L450.6 302L450.4 294L451.2 286L452.4 278L453.1 270L453 262L452.8 254L453.2 246L454.3 238L455.5 230L455.9 222L455.1 214L454 206L453.3 198L453.3 190L453.6 182L453.2 174L452 166L450.7 158L450.2 150L450.8 142L451.8 134.6L452.4 131.5L452.8 130.6L452.6 130.9L451.8 131.8L450.9 132.5L450.6 132.7L451.5 132.6L454.6 132.2L462 131.6L470 130.8L478 130.3L486 130.4L494 131.2L502 132.3L510 133.2L518 133.5L526 133.4L534 133.2L542 133.4L550 134L558 134.9L566 135.7L574 135.9L582 135.3L590 134.3L598 133.4L605.4 132.8L608.4 132.9L609.3 133.2L608.7 133.2L607.7 132.3L606.7 131.3L605.7 131.1L605.2 131.9L605.3 134.7L606.1 142L607.2 150L607.8 158L607.6 166L607.1 174L607.1 182L607.8 190L608.6 198L608.7 206L607.7 214L606.4 222L605.6 230L605.7 238L606.3 246L606.3 254L605.7 262L605 270L605.1 278L606.2 286L607.7 294L608.7 302L608.8 310L608.5 318L608.5 326L609.3 334L610.1 342L610.3 350L609.4 358L608 366L607 374L607 382L607.4 390L607.5 398L606.9 406.6L606.8 415L608.5 424.2L612.7 433.1L621.2 438.8L628.3 445.1L636.4 449.7L645.1 452.5L653.4 453.6L662 453.7L670 453.3L678 452.8L686 452.5L694 452.8L702 453.3L710 453.7L718 453.5L726.6 452.7L734.7 451.4L743.3 448.9L751.5 444.8L759 439L765 431.6L769.3 423.4L772 414.8L773.3 406.6L773.7 398L773.1 390L772.6 382L772.7 374L773.3 366L773.8 358L773.3 350L772.1 342L771 334L770.9 326L771.6 318L772.5 310L772.7 302L772.4 294L772.1 286L772.8 278L774.1 270L775.3 262L775.6 254.7L775.3 251.9L775 251.3L774.3 251.9L773.2 253.2L771.9 254.2L771.2 254.7L771.9 254.9L774.7 255.2L782.1 255.6L790.2 255.3L798.3 254.3L806.4 253.2L814.5 252.4L822.6 252.1L830.7 252.4L838.8 252.7L846.9 252.7L855 252.1L863 251.4L871.1 250.9L879.2 251L887.3 251.7L895.4 252.8L903.5 253.6L911.6 253.7L919.7 253.4L927.8 252.8L935.9 252.5L944 252.8L944 208L935.9 207.5L927.8 207.5L919.7 207.8L911.6 208.4L903.5 208.7L895.4 208.4L887.3 207.5L879.2 206.5L871.1 205.8L863 205.8L855 206.4L846.9 207.2L838.8 207.6L830.7 207.5L822.6 207.1L814.5 206.9L806.4 207.3L798.3 208.2L790.2 209.4L782.1 210.2L773.5 210.3L765.6 210.6L757.1 212.3L748.9 215.9L741.6 221.6L736 229L732.6 237.2L730.9 245.6L730.3 253.5L729.4 262L728 270L727 278L727 286L727.4 294L727.5 302L726.9 310L726 318L725.8 326L726.5 334L727.8 342L728.6 350L728.5 358L727.8 366L727.4 374L727.7 382L728.3 390L728.4 398L727.5 405.4L726.3 408.3L725.5 408.8L725.5 408L726.5 406.5L727.9 405.4L728.7 405.2L728.2 405.7L725.4 406.6L718 407.7L710 408.4L702 408.4L694 408L686 407.5L678 407.5L670 407.8L662 408.4L654.6 408.7L651.4 408.4L650.5 407.6L651.1 407.1L652.7 407.3L651.2 409.9L651.6 409.8L652 408.5L652.5 405.4L652.7 398L652.4 390L652.1 382L652.8 374L654.1 366L655.3 358L655.6 350L654.9 342L654 334L653.7 326L653.9 318L654.1 310L653.4 302L652 294L650.7 286L650.2 278L650.7 270L651.5 262L651.7 254L651.2 246L650.9 238L651.3 230L652.5 222L653.6 214L654 206L653.3 198L652.4 190L652.1 182L652.5 174L652.9 166L652.6 158L651.6 150L650.6 142L650.4 133.4L650.3 125.4L649.2 116.6L646 107.8L639.9 100.1L632 94.4L623.5 90.5L614.8 88.3L606.6 87.6L598 87.7L590 88.3L582 89.4L574 90.3L566 90.7L558 90.3L550 89.5L542 88.6L534 88.1L526 88.1L518 88.3L510 88.3L502 87.8L494 86.8L486 85.7L478 85L470 85L462 85.7L453.4 86.5L445.1 87.5L436.2 89.7L427.6 93.7L419.8 99.8L413.7 107.6L409.6 116.2L407.1 125.1L405.9 133.3L405 142L405.1 150L406.2 158L407.5 166L408.3 174L408.2 182L408 190L408.4 198L409.5 206L410.5 214L410.6 222L409.6 230L408.3 238L407.6 246L407.7 254L407.9 262L407.6 270L406.6 278L405.5 286L405.3 294L406.1 302L407.2 310L407.8 318L407.6 325.4L407.1 328.4L406.7 329.2L406.9 328.8L407.7 327.7L408.8 326.9L409.2 326.7L408.4 326.9L405.4 327.3L398 327.7L390 327.8L382 327.4L374 326.5L366 325.7L358 325.2L350 325.5L342 326.3L334 327.2L326 327.8L318 327.9L310 327.7L302 327.6L294 327.9L286 328.8L278 329.9L270 330.6L262 330.6L253.4 329.9L245.5 329.9L236.8 331.5L228.4 335.2L221 341L215.3 348.5L211.8 356.9L210.4 365.5L210.5 373.5L210.6 382L209.6 390L208.3 398L207.6 406L207.7 414L207.9 422L207.6 430L206.6 438L205.5 446L205.3 454L206.1 462L207.2 470L207.8 478L207.6 486L207.1 494L207.1 502L207.8 510L208.6 518L208.7 525.4L208 528.5L207.2 529.4L207 528.8L207.6 527.6L208.7 526.8L209.3 526.8L208.5 527.4L205.4 528.2L198 528.8L190 528.6L181.9 528L173.9 527.3L165.9 527L157.9 527.2L149.9 527.6L141.9 527.8L133.8 527.6L125.8 526.8L117.8 525.8L109.8 525.3L101.8 525.4L93.8 526.1L85.7 527.1L77.7 527.7L69.7 527.9L61.7 527.7L53.7 527.6L45.6 527.8L37.6 528.6L29.6 529.7L21.6 530.5L13.6 530.6L5.6 530.1L-2.5 529.2L-10.5 528.4L-18.5 528L-26.5 528.1L-34.5 528.3L-42.5 528.2L-50.6 527.5L-58.6 526.4L-66.6 525.4L-74.6 524.9L-82.6 525.2L-90.7 525.9L-98.7 526.7L-106.7 527.1L-114.7 526.9L-122.7 526.5L-130.7 526.4L-138.8 526.7L-146.8 527.5L-154.8 528.4L-162.8 528.9L-170.8 528.7L-178.8 527.9L-186.9 527L-194.9 526.4L-202.9 526.3L-210.9 526.7L-218.9 527L-227 526.9L-235 526.3L-243 525.5L-251 525L-259 525.2L-267 526L-275.1 527.1L-283.1 528.1L-291.1 528.5L-299.1 528.4L-307.1 528.2L-315.2 528.3L-323.2 528.9L-331.2 529.7L-339.2 530.5L-347.2 530.6L-355.2 530L-363.3 529L-371.3 528L-379.3 527.5L-387.3 527.5L-395.3 527.7L-403.3 527.8L-411.4 527.3L-419.4 526.5L-427.4 525.6L-435.4 525.2L-443.4 525.5L-451.5 526.4L-459.5 527.3L-467.5 527.9L-475.5 527.8L-483.5 527.4L-491.5 527.1L-499.6 527.2L-507.6 527.7L-515.6 528.4L-523.6 528.8L-531.6 528.5L-539.6 527.6L-547.7 526.5L-555.7 525.7L-563.7 525.5L-571.7 525.8L-579.7 526.2L-587.8 526.3L-595.8 526L-603.8 525.4L-611.8 525L-619.8 525.2L-627.8 526.1L-635.9 527.3L-643.9 528.4L-651.9 529L-659.9 528.9L-667.9 528.6L-675.9 528.5L-684 528.8L-692 529.5L-700 530.1Z" fill="#2b1a10"/>
<ellipse cx="952" cy="230" rx="46.5" ry="34.5" fill="#304c80"/>
<path d="M-700 572.3L-692 572.1L-684 571.4L-675.9 570.8L-667.9 570.6L-659.9 570.8L-651.9 571L-643.9 571L-635.9 570.3L-627.8 569.1L-619.8 567.9L-611.8 567.1L-603.8 567.1L-595.8 567.6L-587.8 568.1L-579.7 568.4L-571.7 568.1L-563.7 567.7L-555.7 567.5L-547.7 567.8L-539.6 568.8L-531.6 569.9L-523.6 570.7L-515.6 570.8L-507.6 570.4L-499.6 569.7L-491.5 569.3L-483.5 569.3L-475.5 569.8L-467.5 570.1L-459.5 570L-451.5 569.4L-443.4 568.4L-435.4 567.6L-427.4 567.5L-419.4 568L-411.4 568.9L-403.3 569.6L-395.3 569.9L-387.3 569.8L-379.3 569.5L-371.3 569.6L-363.3 570.3L-355.2 571.3L-347.2 572.3L-339.2 572.7L-331.2 572.4L-323.2 571.6L-315.2 570.8L-307.1 570.3L-299.1 570.3L-291.1 570.5L-283.1 570.5L-275.1 569.9L-267 568.9L-259 567.8L-251 567.1L-243 567.1L-235 567.6L-227 568.4L-218.9 568.9L-210.9 568.9L-202.9 568.5L-194.9 568.3L-186.9 568.5L-178.8 569.2L-170.8 570.2L-162.8 570.9L-154.8 570.9L-146.8 570.4L-138.8 569.5L-130.7 568.8L-122.7 568.6L-114.7 568.9L-106.7 569.2L-98.7 569.3L-90.7 568.8L-82.6 568L-74.6 567.3L-66.6 567.2L-58.6 567.8L-50.6 568.8L-42.5 569.8L-34.5 570.4L-26.5 570.4L-18.5 570.2L-10.5 570.2L-2.5 570.6L5.6 571.5L13.6 572.4L21.6 572.8L29.6 572.5L37.6 571.5L45.6 570.5L53.7 569.8L61.7 569.7L69.7 569.9L77.7 570L85.7 569.7L93.8 568.9L101.8 567.9L109.8 567.3L117.8 567.3L125.8 568L133.8 568.9L141.9 569.6L149.9 569.8L157.9 569.5L165.9 569.1L173.9 569L181.9 569.5L190 570.2L198 570.8L206.6 570.8L214.5 569.9L222.8 567.5L230.8 563.6L238 558L243.8 550.9L247.9 543L250.2 534.6L250.9 526.6L250.2 518L249.3 510L249 502L249.4 494L249.8 486L249.5 478L248.5 470L247.5 462L247.3 454L248.1 446L249.3 438L250 430L249.9 422L249.7 414L250.1 406L251.2 398L252.4 390L252.8 382L252 374.6L251.4 371.4L251.2 370.1L250.9 369.9L250.4 370.4L249.8 370.8L250 370.9L251.3 370.9L254.6 371.3L262 372.2L270 372.8L278 372.6L286 371.8L294 370.7L302 369.9L310 369.7L318 369.8L326 370L334 369.8L342 369.1L350 368.1L358 367.4L366 367.2L374 367.8L382 368.7L390 369.5L398 369.8L406.5 369.6L414.4 368.7L422.5 366.6L430.4 363L437.5 357.5L443 350.5L446.8 342.6L449 334.4L449.8 326.5L449.5 318L448.5 310L447.5 302L447.3 294L448.1 286L449.3 278L450 270L449.9 262L449.7 254L450.1 246L451.2 238L452.4 230L452.8 222L452 214L450.9 206L450.2 198L450.2 190L450.5 182L450.1 174L448.9 166L447.6 158L447.1 150L447.7 142L448.7 134.5L449.4 131.1L449.8 129.6L449.9 129.3L449.6 129.6L449.3 129.9L449.6 129.8L451.1 129.5L454.5 129.1L462 128.5L470 127.7L478 127.2L486 127.3L494 128.1L502 129.2L510 130.1L518 130.4L526 130.3L534 130.1L542 130.3L550 130.9L558 131.8L566 132.6L574 132.8L582 132.2L590 131.2L598 130.3L605.5 129.7L608.8 129.8L610.2 130.3L610.3 130.5L609.9 130.1L609.3 129.7L608.6 130.1L608.3 131.4L608.4 134.6L609.2 142L610.3 150L610.9 158L610.7 166L610.2 174L610.2 182L610.9 190L611.7 198L611.8 206L610.8 214L609.5 222L608.7 230L608.8 238L609.4 246L609.4 254L608.8 262L608.1 270L608.2 278L609.3 286L610.8 294L611.8 302L611.9 310L611.6 318L611.6 326L612.4 334L613.2 342L613.4 350L612.5 358L611.1 366L610.1 374L610.1 382L610.5 390L610.6 398L610 406.6L609.9 414.6L611.5 423.2L615.3 431.5L623.4 436.6L629.9 442.4L637.4 446.7L645.6 449.4L653.4 450.5L662 450.6L670 450.2L678 449.7L686 449.4L694 449.7L702 450.2L710 450.6L718 450.4L726.5 449.6L734.3 448.3L742.3 445.9L749.9 442.2L756.8 436.8L762.3 430.1L766.3 422.4L768.9 414.4L770.2 406.6L770.6 398L770 390L769.5 382L769.6 374L770.2 366L770.7 358L770.2 350L769 342L767.9 334L767.8 326L768.5 318L769.4 310L769.6 302L769.3 294L769 286L769.7 278L771 270L772.2 262L772.5 254.6L772.2 251.5L772 250.3L771.7 250.3L771 251L770.3 251.5L770.2 251.7L771.4 251.8L774.6 252.1L782.1 252.5L790.2 252.2L798.3 251.2L806.4 250.1L814.5 249.3L822.6 249L830.7 249.3L838.8 249.6L846.9 249.6L855 249L863 248.3L871.1 247.8L879.2 247.9L887.3 248.6L895.4 249.7L903.5 250.5L911.6 250.6L919.7 250.3L927.8 249.7L935.9 249.4L944 249.7L944 211.1L935.9 210.6L927.8 210.6L919.7 210.9L911.6 211.5L903.5 211.8L895.4 211.5L887.3 210.6L879.2 209.6L871.1 208.9L863 208.9L855 209.5L846.9 210.3L838.8 210.7L830.7 210.6L822.6 210.2L814.5 210L806.4 210.4L798.3 211.3L790.2 212.5L782.1 213.3L773.5 213.4L766 213.7L758.1 215.3L750.5 218.6L743.8 223.8L738.7 230.6L735.5 238.2L733.9 246L733.4 253.5L732.5 262L731.1 270L730.1 278L730.1 286L730.5 294L730.6 302L730 310L729.1 318L728.9 326L729.6 334L730.9 342L731.7 350L731.6 358L730.9 366L730.5 374L730.8 382L731.4 390L731.5 398L730.6 405.5L729.4 408.7L728.5 409.8L728.2 409.6L728.7 408.7L729.5 408.1L729.7 408.1L728.6 408.8L725.4 409.7L718 410.8L710 411.5L702 411.5L694 411.1L686 410.6L678 410.6L670 410.9L662 411.5L654.5 411.8L651 411.5L649.5 410.6L649.5 409.7L650.5 409.5L648.6 411.5L648.7 410.8L649 409L649.4 405.5L649.6 398L649.3 390L649 382L649.7 374L651 366L652.2 358L652.5 350L651.8 342L650.9 334L650.6 326L650.8 318L651 310L650.3 302L648.9 294L647.6 286L647.1 278L647.6 270L648.4 262L648.6 254L648.1 246L647.8 238L648.2 230L649.4 222L650.5 214L650.9 206L650.2 198L649.3 190L649 182L649.4 174L649.8 166L649.5 158L648.5 150L647.5 142L647.3 133.5L647.3 125.9L646.2 117.6L643.3 109.4L637.7 102.3L630.4 97L622.5 93.5L614.3 91.4L606.5 90.7L598 90.8L590 91.4L582 92.5L574 93.4L566 93.8L558 93.4L550 92.6L542 91.7L534 91.2L526 91.2L518 91.4L510 91.4L502 90.9L494 89.9L486 88.8L478 88.1L470 88.1L462 88.8L453.4 89.6L445.5 90.5L437.2 92.6L429.2 96.4L422 102L416.3 109.2L412.5 117.2L410.2 125.5L409 133.4L408.1 142L408.2 150L409.3 158L410.6 166L411.4 174L411.3 182L411.1 190L411.5 198L412.6 206L413.6 214L413.7 222L412.7 230L411.4 238L410.7 246L410.8 254L411 262L410.7 270L409.7 278L408.6 286L408.4 294L409.2 302L410.3 310L410.9 318L410.7 325.5L410.1 328.8L409.7 330.2L409.6 330.4L409.9 329.9L410.4 329.6L410.2 329.6L408.8 330L405.5 330.4L398 330.8L390 330.9L382 330.5L374 329.6L366 328.8L358 328.3L350 328.6L342 329.4L334 330.3L326 330.9L318 331L310 330.8L302 330.7L294 331L286 331.9L278 333L270 333.7L262 333.7L253.5 333L245.9 333L237.8 334.5L230 337.8L223.2 343.2L217.9 350.1L214.8 357.9L213.5 366L213.6 373.5L213.7 382L212.7 390L211.4 398L210.7 406L210.8 414L211 422L210.7 430L209.7 438L208.6 446L208.4 454L209.2 462L210.3 470L210.9 478L210.7 486L210.2 494L210.2 502L210.9 510L211.7 518L211.8 525.5L211 529L210.1 530.4L209.6 530.4L209.8 529.8L210.3 529.4L210.2 529.7L208.9 530.5L205.5 531.3L198 531.9L190 531.7L181.9 531.1L173.9 530.4L165.9 530.1L157.9 530.3L149.9 530.7L141.9 530.9L133.8 530.7L125.8 529.9L117.8 528.9L109.8 528.4L101.8 528.5L93.8 529.2L85.7 530.2L77.7 530.8L69.7 531L61.7 530.8L53.7 530.7L45.6 530.9L37.6 531.7L29.6 532.8L21.6 533.6L13.6 533.7L5.6 533.2L-2.5 532.3L-10.5 531.5L-18.5 531.1L-26.5 531.2L-34.5 531.4L-42.5 531.3L-50.6 530.6L-58.6 529.5L-66.6 528.5L-74.6 528L-82.6 528.3L-90.7 529L-98.7 529.8L-106.7 530.2L-114.7 530L-122.7 529.6L-130.7 529.5L-138.8 529.8L-146.8 530.6L-154.8 531.5L-162.8 532L-170.8 531.8L-178.8 531L-186.9 530.1L-194.9 529.5L-202.9 529.4L-210.9 529.8L-218.9 530.1L-227 530L-235 529.4L-243 528.6L-251 528.1L-259 528.3L-267 529.1L-275.1 530.2L-283.1 531.2L-291.1 531.6L-299.1 531.5L-307.1 531.3L-315.2 531.4L-323.2 532L-331.2 532.8L-339.2 533.6L-347.2 533.7L-355.2 533.1L-363.3 532.1L-371.3 531.1L-379.3 530.6L-387.3 530.6L-395.3 530.8L-403.3 530.9L-411.4 530.4L-419.4 529.6L-427.4 528.7L-435.4 528.3L-443.4 528.6L-451.5 529.5L-459.5 530.4L-467.5 531L-475.5 530.9L-483.5 530.5L-491.5 530.2L-499.6 530.3L-507.6 530.8L-515.6 531.5L-523.6 531.9L-531.6 531.6L-539.6 530.7L-547.7 529.6L-555.7 528.8L-563.7 528.6L-571.7 528.9L-579.7 529.3L-587.8 529.4L-595.8 529.1L-603.8 528.5L-611.8 528.1L-619.8 528.3L-627.8 529.2L-635.9 530.4L-643.9 531.5L-651.9 532.1L-659.9 532L-667.9 531.7L-675.9 531.6L-684 531.9L-692 532.6L-700 533.2Z" fill="#304c80"/>
<ellipse cx="952" cy="230" rx="43.4" ry="31.4" fill="#a4cdea"/>
<path d="M-700 569.2L-692 569L-684 568.3L-675.9 567.7L-667.9 567.5L-659.9 567.7L-651.9 567.9L-643.9 567.9L-635.9 567.2L-627.8 566L-619.8 564.8L-611.8 564L-603.8 564L-595.8 564.5L-587.8 565L-579.7 565.3L-571.7 565L-563.7 564.6L-555.7 564.4L-547.7 564.7L-539.6 565.7L-531.6 566.8L-523.6 567.6L-515.6 567.7L-507.6 567.3L-499.6 566.6L-491.5 566.2L-483.5 566.2L-475.5 566.7L-467.5 567L-459.5 566.9L-451.5 566.3L-443.4 565.3L-435.4 564.5L-427.4 564.4L-419.4 564.9L-411.4 565.8L-403.3 566.5L-395.3 566.8L-387.3 566.7L-379.3 566.4L-371.3 566.5L-363.3 567.2L-355.2 568.2L-347.2 569.2L-339.2 569.6L-331.2 569.3L-323.2 568.5L-315.2 567.7L-307.1 567.2L-299.1 567.2L-291.1 567.4L-283.1 567.4L-275.1 566.8L-267 565.8L-259 564.7L-251 564L-243 564L-235 564.5L-227 565.3L-218.9 565.8L-210.9 565.8L-202.9 565.4L-194.9 565.2L-186.9 565.4L-178.8 566.1L-170.8 567.1L-162.8 567.8L-154.8 567.8L-146.8 567.3L-138.8 566.4L-130.7 565.7L-122.7 565.5L-114.7 565.8L-106.7 566.1L-98.7 566.2L-90.7 565.7L-82.6 564.9L-74.6 564.2L-66.6 564.1L-58.6 564.7L-50.6 565.7L-42.5 566.7L-34.5 567.3L-26.5 567.3L-18.5 567.1L-10.5 567.1L-2.5 567.5L5.6 568.4L13.6 569.3L21.6 569.7L29.6 569.4L37.6 568.4L45.6 567.4L53.7 566.7L61.7 566.6L69.7 566.8L77.7 566.9L85.7 566.6L93.8 565.8L101.8 564.8L109.8 564.2L117.8 564.2L125.8 564.9L133.8 565.8L141.9 566.5L149.9 566.7L157.9 566.4L165.9 566L173.9 565.9L181.9 566.4L190 567.1L198 567.7L206.5 567.7L214.1 566.8L221.9 564.6L229.2 561L235.8 555.8L241.1 549.3L244.9 542L247.1 534.1L247.8 526.5L247.1 518L246.2 510L245.9 502L246.3 494L246.7 486L246.4 478L245.4 470L244.4 462L244.2 454L245 446L246.2 438L246.9 430L246.8 422L246.6 414L247 406L248.1 398L249.3 390L249.7 382L248.9 374.5L248.3 370.9L248.2 369.1L248.2 368.3L248.2 368.2L248.2 368.2L249 368L250.9 367.9L254.5 368.2L262 369.1L270 369.7L278 369.5L286 368.7L294 367.6L302 366.8L310 366.6L318 366.7L326 366.9L334 366.7L342 366L350 365L358 364.3L366 364.1L374 364.7L382 365.6L390 366.4L398 366.7L406.5 366.5L413.9 365.7L421.6 363.7L428.8 360.3L435.3 355.3L440.4 348.9L443.8 341.6L445.9 333.9L446.7 326.5L446.4 318L445.4 310L444.4 302L444.2 294L445 286L446.2 278L446.9 270L446.8 262L446.6 254L447 246L448.1 238L449.3 230L449.7 222L448.9 214L447.8 206L447.1 198L447.1 190L447.4 182L447 174L445.8 166L444.5 158L444 150L444.6 142L445.6 134.4L446.3 130.6L446.9 128.6L447.2 127.7L447.4 127.4L447.7 127.2L448.6 126.8L450.7 126.4L454.4 126L462 125.4L470 124.6L478 124.1L486 124.2L494 125L502 126.1L510 127L518 127.3L526 127.2L534 127L542 127.2L550 127.8L558 128.7L566 129.5L574 129.7L582 129.1L590 128.1L598 127.2L605.5 126.6L609.3 126.8L611.2 127.4L611.9 127.9L612.1 127.9L612 128.1L611.5 129.2L611.3 131L611.5 134.5L612.3 142L613.4 150L614 158L613.8 166L613.3 174L613.3 182L614 190L614.8 198L614.9 206L613.9 214L612.6 222L611.8 230L611.9 238L612.5 246L612.5 254L611.9 262L611.2 270L611.3 278L612.4 286L613.9 294L614.9 302L615 310L614.7 318L614.7 326L615.5 334L616.3 342L616.5 350L615.6 358L614.2 366L613.2 374L613.2 382L613.6 390L613.7 398L613.1 406.5L613 414.1L614.4 422.2L618 429.9L625.6 434.4L631.5 439.7L638.4 443.8L646 446.3L653.5 447.4L662 447.5L670 447.1L678 446.6L686 446.3L694 446.6L702 447.1L710 447.5L718 447.3L726.5 446.5L733.9 445.2L741.3 443L748.4 439.5L754.6 434.6L759.7 428.5L763.4 421.5L765.9 413.9L767.1 406.5L767.5 398L766.9 390L766.4 382L766.5 374L767.1 366L767.6 358L767.1 350L765.9 342L764.8 334L764.7 326L765.4 318L766.3 310L766.5 302L766.2 294L765.9 286L766.6 278L767.9 270L769.1 262L769.4 254.5L769.2 251.1L769.1 249.4L769 248.7L768.8 248.8L768.7 248.9L769.3 248.8L771 248.8L774.5 249L782.1 249.4L790.2 249.1L798.3 248.1L806.4 247L814.5 246.2L822.6 245.9L830.7 246.2L838.8 246.5L846.9 246.5L855 245.9L863 245.2L871.1 244.7L879.2 244.8L887.3 245.5L895.4 246.6L903.5 247.4L911.6 247.5L919.7 247.2L927.8 246.6L935.9 246.3L944 246.6L944 214.2L935.9 213.7L927.8 213.7L919.7 214L911.6 214.6L903.5 214.9L895.4 214.6L887.3 213.7L879.2 212.7L871.1 212L863 212L855 212.6L846.9 213.4L838.8 213.8L830.7 213.7L822.6 213.3L814.5 213.1L806.4 213.5L798.3 214.4L790.2 215.6L782.1 216.4L773.6 216.5L766.4 216.8L759.1 218.2L752.1 221.2L746 226L741.3 232.1L738.4 239.1L737 246.5L736.5 253.6L735.6 262L734.2 270L733.2 278L733.2 286L733.6 294L733.7 302L733.1 310L732.2 318L732 326L732.7 334L734 342L734.8 350L734.7 358L734 366L733.6 374L733.9 382L734.5 390L734.6 398L733.7 405.6L732.5 409.2L731.4 410.8L730.8 411.2L730.9 410.9L731.1 410.7L730.7 411.1L729.1 411.8L725.5 412.8L718 413.9L710 414.6L702 414.6L694 414.2L686 413.7L678 413.7L670 414L662 414.6L654.4 414.9L650.5 414.5L648.5 413.5L647.9 412.4L648.3 411.7L645.9 413.1L645.8 411.7L645.9 409.4L646.3 405.6L646.5 398L646.2 390L645.9 382L646.6 374L647.9 366L649.1 358L649.4 350L648.7 342L647.8 334L647.5 326L647.7 318L647.9 310L647.2 302L645.8 294L644.5 286L644 278L644.5 270L645.3 262L645.5 254L645 246L644.7 238L645.1 230L646.3 222L647.4 214L647.8 206L647.1 198L646.2 190L645.9 182L646.3 174L646.7 166L646.4 158L645.4 150L644.4 142L644.2 133.6L644.2 126.3L643.3 118.6L640.7 111L635.5 104.5L628.8 99.7L621.5 96.4L613.9 94.5L606.4 93.8L598 93.9L590 94.5L582 95.6L574 96.5L566 96.9L558 96.5L550 95.7L542 94.8L534 94.3L526 94.3L518 94.5L510 94.5L502 94L494 93L486 91.9L478 91.2L470 91.2L462 91.9L453.5 92.7L446 93.6L438.2 95.6L430.8 99L424.2 104.2L419 110.7L415.5 118.2L413.3 125.9L412.1 133.5L411.2 142L411.3 150L412.4 158L413.7 166L414.5 174L414.4 182L414.2 190L414.6 198L415.7 206L416.7 214L416.8 222L415.8 230L414.5 238L413.8 246L413.9 254L414.1 262L413.8 270L412.8 278L411.7 286L411.5 294L412.3 302L413.4 310L414 318L413.8 325.6L413.2 329.3L412.6 331.2L412.2 332L412.1 332.1L412 332.2L411.2 332.6L409.3 333L405.5 333.5L398 333.9L390 334L382 333.6L374 332.7L366 331.9L358 331.4L350 331.7L342 332.5L334 333.4L326 334L318 334.1L310 333.9L302 333.8L294 334.1L286 335L278 336.1L270 336.8L262 336.8L253.6 336.1L246.3 336.1L238.8 337.4L231.6 340.5L225.3 345.3L220.6 351.7L217.7 358.9L216.6 366.4L216.7 373.6L216.8 382L215.8 390L214.5 398L213.8 406L213.9 414L214.1 422L213.8 430L212.8 438L211.7 446L211.5 454L212.3 462L213.4 470L214 478L213.8 486L213.3 494L213.3 502L214 510L214.8 518L214.9 525.6L214.1 529.4L213 531.3L212.3 532L212 532L211.9 532.1L211.2 532.7L209.3 533.6L205.6 534.4L198 535L190 534.8L181.9 534.2L173.9 533.5L165.9 533.2L157.9 533.4L149.9 533.8L141.9 534L133.8 533.8L125.8 533L117.8 532L109.8 531.5L101.8 531.6L93.8 532.3L85.7 533.3L77.7 533.9L69.7 534.1L61.7 533.9L53.7 533.8L45.6 534L37.6 534.8L29.6 535.9L21.6 536.7L13.6 536.8L5.6 536.3L-2.5 535.4L-10.5 534.6L-18.5 534.2L-26.5 534.3L-34.5 534.5L-42.5 534.4L-50.6 533.7L-58.6 532.6L-66.6 531.6L-74.6 531.1L-82.6 531.4L-90.7 532.1L-98.7 532.9L-106.7 533.3L-114.7 533.1L-122.7 532.7L-130.7 532.6L-138.8 532.9L-146.8 533.7L-154.8 534.6L-162.8 535.1L-170.8 534.9L-178.8 534.1L-186.9 533.2L-194.9 532.6L-202.9 532.5L-210.9 532.9L-218.9 533.2L-227 533.1L-235 532.5L-243 531.7L-251 531.2L-259 531.4L-267 532.2L-275.1 533.3L-283.1 534.3L-291.1 534.7L-299.1 534.6L-307.1 534.4L-315.2 534.5L-323.2 535.1L-331.2 535.9L-339.2 536.7L-347.2 536.8L-355.2 536.2L-363.3 535.2L-371.3 534.2L-379.3 533.7L-387.3 533.7L-395.3 533.9L-403.3 534L-411.4 533.5L-419.4 532.7L-427.4 531.8L-435.4 531.4L-443.4 531.7L-451.5 532.6L-459.5 533.5L-467.5 534.1L-475.5 534L-483.5 533.6L-491.5 533.3L-499.6 533.4L-507.6 533.9L-515.6 534.6L-523.6 535L-531.6 534.7L-539.6 533.8L-547.7 532.7L-555.7 531.9L-563.7 531.7L-571.7 532L-579.7 532.4L-587.8 532.5L-595.8 532.2L-603.8 531.6L-611.8 531.2L-619.8 531.4L-627.8 532.3L-635.9 533.5L-643.9 534.6L-651.9 535.2L-659.9 535.1L-667.9 534.8L-675.9 534.7L-684 535L-692 535.7L-700 536.3Z" fill="#a4cdea"/>
<path d="M-700 562.3L-692 562.1L-684 561.4L-675.9 560.8L-667.9 560.6L-659.9 560.8L-651.9 561L-643.9 561L-635.9 560.3L-627.8 559.1L-619.8 557.9L-611.8 557.1L-603.8 557.1L-595.8 557.6L-587.8 558.1L-579.7 558.4L-571.7 558.1L-563.7 557.7L-555.7 557.5L-547.7 557.8L-539.6 558.8L-531.6 559.9L-523.6 560.7L-515.6 560.8L-507.6 560.4L-499.6 559.7L-491.5 559.3L-483.5 559.3L-475.5 559.8L-467.5 560.1L-459.5 560L-451.5 559.4L-443.4 558.4L-435.4 557.6L-427.4 557.5L-419.4 558L-411.4 558.9L-403.3 559.6L-395.3 559.9L-387.3 559.8L-379.3 559.5L-371.3 559.6L-363.3 560.3L-355.2 561.3L-347.2 562.3L-339.2 562.7L-331.2 562.4L-323.2 561.6L-315.2 560.8L-307.1 560.3L-299.1 560.3L-291.1 560.5L-283.1 560.5L-275.1 559.9L-267 558.9L-259 557.8L-251 557.1L-243 557.1L-235 557.6L-227 558.4L-218.9 558.9L-210.9 558.9L-202.9 558.5L-194.9 558.3L-186.9 558.5L-178.8 559.2L-170.8 560.2L-162.8 560.9L-154.8 560.9L-146.8 560.4L-138.8 559.5L-130.7 558.8L-122.7 558.6L-114.7 558.9L-106.7 559.2L-98.7 559.3L-90.7 558.8L-82.6 558L-74.6 557.3L-66.6 557.2L-58.6 557.8L-50.6 558.8L-42.5 559.8L-34.5 560.4L-26.5 560.4L-18.5 560.2L-10.5 560.2L-2.5 560.6L5.6 561.5L13.6 562.4L21.6 562.8L29.6 562.5L37.6 561.5L45.6 560.5L53.7 559.8L61.7 559.7L69.7 559.9L77.7 560L85.7 559.7L93.8 558.9L101.8 557.9L109.8 557.3L117.8 557.3L125.8 558L133.8 558.9L141.9 559.6L149.9 559.8L157.9 559.5L165.9 559.1L173.9 559L181.9 559.5L190 560.2L198 560.8L206.3 560.8L213.1 560L219.7 558L225.7 555.1L231 551L235.2 545.8L238.4 539.8L240.3 533.1L240.9 526.3L240.2 518L239.3 510L239 502L239.4 494L239.8 486L239.5 478L238.5 470L237.5 462L237.3 454L238.1 446L239.3 438L240 430L239.9 422L239.7 414L240.1 406L241.2 398L242.4 390L242.8 382L242 374.3L241.5 370L241.7 366.9L242.3 364.7L243.3 363.3L244.7 362.2L246.8 361.4L249.9 361L254.3 361.3L262 362.2L270 362.8L278 362.6L286 361.8L294 360.7L302 359.9L310 359.7L318 359.8L326 360L334 359.8L342 359.1L350 358.1L358 357.4L366 357.2L374 357.8L382 358.7L390 359.5L398 359.8L406.3 359.6L412.9 358.8L419.4 357.2L425.3 354.4L430.4 350.4L434.4 345.3L437.3 339.4L439.1 333L439.8 326.3L439.5 318L438.5 310L437.5 302L437.3 294L438.1 286L439.3 278L440 270L439.9 262L439.7 254L440.1 246L441.2 238L442.4 230L442.8 222L442 214L440.9 206L440.2 198L440.2 190L440.5 182L440.1 174L438.9 166L437.6 158L437.1 150L437.7 142L438.7 134.2L439.5 129.7L440.3 126.4L441.3 124.1L442.5 122.5L444.1 121.3L446.4 120.3L449.7 119.6L454.3 119.2L462 118.5L470 117.7L478 117.2L486 117.3L494 118.1L502 119.2L510 120.1L518 120.4L526 120.3L534 120.1L542 120.3L550 120.9L558 121.8L566 122.6L574 122.8L582 122.2L590 121.2L598 120.3L605.7 119.7L610.3 119.9L613.4 120.8L615.5 121.9L617 123L617.9 124.6L618.1 127L618.2 130L618.4 134.3L619.2 142L620.3 150L620.9 158L620.7 166L620.2 174L620.2 182L620.9 190L621.7 198L621.8 206L620.8 214L619.5 222L618.7 230L618.8 238L619.4 246L619.4 254L618.8 262L618.1 270L618.2 278L619.3 286L620.8 294L621.8 302L621.9 310L621.6 318L621.6 326L622.4 334L623.2 342L623.4 350L622.5 358L621.1 366L620.1 374L620.1 382L620.5 390L620.6 398L620 406.3L619.8 413.1L621 420L623.9 426.3L630.5 429.5L635.1 433.8L640.6 437.2L647 439.5L653.7 440.5L662 440.6L670 440.2L678 439.7L686 439.4L694 439.7L702 440.2L710 440.6L718 440.4L726.3 439.6L732.9 438.4L739.1 436.4L744.8 433.6L749.7 429.7L753.8 424.9L756.9 419.3L759 413L760.3 406.3L760.6 398L760 390L759.5 382L759.6 374L760.2 366L760.7 358L760.2 350L759 342L757.9 334L757.8 326L758.5 318L759.4 310L759.6 302L759.3 294L759 286L759.7 278L761 270L762.2 262L762.5 254.3L762.3 250.1L762.5 247.2L763.1 245.2L763.9 243.9L765.1 243L767.1 242.3L770 241.9L774.3 242.1L782.1 242.5L790.2 242.2L798.3 241.2L806.4 240.1L814.5 239.3L822.6 239L830.7 239.3L838.8 239.6L846.9 239.6L855 239L863 238.3L871.1 237.8L879.2 237.9L887.3 238.6L895.4 239.7L903.5 240.5L911.6 240.6L919.7 240.3L927.8 239.7L935.9 239.4L944 239.7L944 221.1L935.9 220.6L927.8 220.6L919.7 220.9L911.6 221.5L903.5 221.8L895.4 221.5L887.3 220.6L879.2 219.6L871.1 218.9L863 218.9L855 219.5L846.9 220.3L838.8 220.7L830.7 220.6L822.6 220.2L814.5 220L806.4 220.4L798.3 221.3L790.2 222.5L782.1 223.3L773.8 223.4L767.4 223.6L761.2 224.7L755.6 227.1L750.8 230.8L747.2 235.7L745 241.3L743.8 247.4L743.4 253.8L742.5 262L741.1 270L740.1 278L740.1 286L740.5 294L740.6 302L740 310L739.1 318L738.9 326L739.6 334L740.9 342L741.7 350L741.6 358L740.9 366L740.5 374L740.8 382L741.4 390L741.5 398L740.5 405.7L739.3 410.2L737.9 413L736.8 414.7L735.8 415.8L734.6 416.6L732.9 417.6L730.1 418.7L725.7 419.7L718 420.8L710 421.5L702 421.5L694 421.1L686 420.6L678 420.6L670 420.9L662 421.5L654.2 421.8L649.6 421.4L646.3 420.1L644.4 418.3L643.4 416.6L640 416.6L639.2 413.9L639.1 410.4L639.4 405.7L639.6 398L639.3 390L639 382L639.7 374L641 366L642.2 358L642.5 350L641.8 342L640.9 334L640.6 326L640.8 318L641 310L640.3 302L638.9 294L637.6 286L637.1 278L637.6 270L638.4 262L638.6 254L638.1 246L637.8 238L638.2 230L639.4 222L640.5 214L640.9 206L640.2 198L639.3 190L639 182L639.4 174L639.8 166L639.5 158L638.5 150L637.5 142L637.3 133.8L637.4 127.3L636.7 120.8L634.7 114.5L630.7 109.3L625.3 105.6L619.3 103L612.9 101.3L606.3 100.7L598 100.8L590 101.4L582 102.5L574 103.4L566 103.8L558 103.4L550 102.6L542 101.7L534 101.2L526 101.2L518 101.4L510 101.4L502 100.9L494 99.9L486 98.8L478 98.1L470 98.1L462 98.8L453.7 99.6L447 100.4L440.4 102.1L434.3 104.9L429 109L424.9 114.3L422 120.3L420.1 126.9L419 133.7L418.1 142L418.2 150L419.3 158L420.6 166L421.4 174L421.3 182L421.1 190L421.5 198L422.6 206L423.6 214L423.7 222L422.7 230L421.4 238L420.7 246L420.8 254L421 262L420.7 270L419.7 278L418.6 286L418.4 294L419.2 302L420.3 310L420.9 318L420.7 325.7L420 330.3L419.1 333.4L418.1 335.5L417 337L415.5 338.1L413.4 339.1L410.2 339.9L405.7 340.4L398 340.8L390 340.9L382 340.5L374 339.6L366 338.8L358 338.3L350 338.6L342 339.4L334 340.3L326 340.9L318 341L310 340.8L302 340.7L294 341L286 341.9L278 343L270 343.7L262 343.7L253.8 343L247.3 342.9L241 343.9L235.2 346.4L230.2 350.2L226.5 355.3L224.3 361.1L223.4 367.4L223.6 373.8L223.7 382L222.7 390L221.4 398L220.7 406L220.8 414L221 422L220.7 430L219.7 438L218.6 446L218.4 454L219.2 462L220.3 470L220.9 478L220.7 486L220.2 494L220.2 502L220.9 510L221.7 518L221.8 525.8L220.9 530.4L219.6 533.5L218.2 535.6L216.9 536.9L215.5 538L213.4 539.2L210.3 540.4L205.8 541.3L198 541.9L190 541.7L181.9 541.1L173.9 540.4L165.9 540.1L157.9 540.3L149.9 540.7L141.9 540.9L133.8 540.7L125.8 539.9L117.8 538.9L109.8 538.4L101.8 538.5L93.8 539.2L85.7 540.2L77.7 540.8L69.7 541L61.7 540.8L53.7 540.7L45.6 540.9L37.6 541.7L29.6 542.8L21.6 543.6L13.6 543.7L5.6 543.2L-2.5 542.3L-10.5 541.5L-18.5 541.1L-26.5 541.2L-34.5 541.4L-42.5 541.3L-50.6 540.6L-58.6 539.5L-66.6 538.5L-74.6 538L-82.6 538.3L-90.7 539L-98.7 539.8L-106.7 540.2L-114.7 540L-122.7 539.6L-130.7 539.5L-138.8 539.8L-146.8 540.6L-154.8 541.5L-162.8 542L-170.8 541.8L-178.8 541L-186.9 540.1L-194.9 539.5L-202.9 539.4L-210.9 539.8L-218.9 540.1L-227 540L-235 539.4L-243 538.6L-251 538.1L-259 538.3L-267 539.1L-275.1 540.2L-283.1 541.2L-291.1 541.6L-299.1 541.5L-307.1 541.3L-315.2 541.4L-323.2 542L-331.2 542.8L-339.2 543.6L-347.2 543.7L-355.2 543.1L-363.3 542.1L-371.3 541.1L-379.3 540.6L-387.3 540.6L-395.3 540.8L-403.3 540.9L-411.4 540.4L-419.4 539.6L-427.4 538.7L-435.4 538.3L-443.4 538.6L-451.5 539.5L-459.5 540.4L-467.5 541L-475.5 540.9L-483.5 540.5L-491.5 540.2L-499.6 540.3L-507.6 540.8L-515.6 541.5L-523.6 541.9L-531.6 541.6L-539.6 540.7L-547.7 539.6L-555.7 538.8L-563.7 538.6L-571.7 538.9L-579.7 539.3L-587.8 539.4L-595.8 539.1L-603.8 538.5L-611.8 538.1L-619.8 538.3L-627.8 539.2L-635.9 540.4L-643.9 541.5L-651.9 542.1L-659.9 542L-667.9 541.7L-675.9 541.6L-684 541.9L-692 542.6L-700 543.2Z" fill="#d8eefb" opacity="0.45"/>
<path d="M-323.2 543.1L-315.2 543.3L-307.1 543.5L-299.1 543.7L-291.1 544L-283.1 544.2L-275.1 544.5L-267 544.7L-259 544.9L-251 545L-243 545.1L-235 545.1L-227 545L-218.9 544.9L-210.9 544.8L-202.9 544.5L-194.9 544.3L-186.9 544L-178.8 543.8L-170.8 543.5L-162.8 543.3L-154.8 543.1L-146.8 543L-138.8 542.9L-130.7 542.9L-122.7 543L-114.7 543.1L-106.7 543.2L-98.7 543.4L-90.7 543.7L-82.6 543.9L-74.6 544.2L-66.6 544.5L-58.6 544.7L-50.6 544.9L-42.5 545L-34.5 545.1L-26.5 545.1L-18.5 545L-10.5 544.9L-2.5 544.8L5.6 544.6L13.6 544.3L21.6 544.1L29.6 543.8L37.6 543.6L45.6 543.3L53.7 543.1L61.7 543L69.7 542.9L77.7 542.9L85.7 542.9L93.8 543.1L101.8 543.2L109.8 543.4L117.8 543.7L125.8 543.9L133.8 544.2L141.9 544.4L149.9 544.7L157.9 544.9L165.9 545L173.9 545.1L181.9 545.1L190 545.1L198 545L205.9 544.8L210.9 544.3L214.8 543.3L217.7 541.8L219.9 539.9L221.6 537.6L222.8 534.6L223.5 530.7L223.6 525.8L223.4 518L223.2 510L223 502L222.9 494L222.9 486L222.9 478L223 470L223.2 462L223.4 454L223.6 446L223.8 438L224.1 430L224.4 422L224.6 414L224.8 406L225 398L225.1 390L225.1 382L225.1 373.9L225.4 367.7L226.7 361.9L229 356.7L232.3 352.3L236.6 348.8L241.8 346.3L247.6 344.8L253.8 344.2L262 344L270 343.7L278 343.5L286 343.2L294 343.1L302 343L310 342.9L318 342.9L326 343L334 343.1L342 343.3L350 343.5L358 343.8L366 344L374 344.3L382 344.5L390 344.7L398 344.9L405.9 345L410.9 344.8L415 343.9L418.1 342.4L420.5 340.5L422.4 338.1L423.7 334.9L424.6 330.9L424.8 325.9L424.5 318L424.3 310L424 302L423.8 294L423.5 286L423.3 278L423.1 270L423 262L422.9 254L422.9 246L423 238L423.1 230L423.2 222L423.4 214L423.7 206L423.9 198L424.2 190L424.4 182L424.7 174L424.9 166L425 158L425.1 150L425.1 142L425.1 133.9L425.4 127.7L426.7 121.9L428.9 116.7L432.3 112.3L436.6 108.7L441.7 106.2L447.6 104.7L453.8 104.1L462 103.9L470 103.6L478 103.4L486 103.2L494 103L502 102.9L510 102.9L518 102.9L526 103L534 103.2L542 103.4L550 103.6L558 103.9L566 104.1L574 104.4L582 104.6L590 104.8L598 105L606.1 105.1L612.3 105.5L618.1 106.8L623.2 109.2L627.5 112.5L630.9 116.8L633.3 121.9L634.8 127.6L635.3 133.9L635.5 142L635.8 150L636.1 158L636.3 166L636.6 174L636.8 182L636.9 190L637 198L637.1 206L637.1 214L637 222L636.9 230L636.7 238L636.5 246L636.2 254L636 262L635.7 270L635.5 278L635.3 286L635.1 294L635 302L634.9 310L634.9 318L635 326L635.1 334L635.3 342L635.5 350L635.7 358L636 366L636.3 374L636.5 382L636.7 390L636.9 398L637 405.8L637.4 410.6L638.2 414.3L639.5 417L641 419L643 420.6L645.7 421.9L649.3 422.8L654.2 423.2L662 423.4L670 423.7L678 423.9L686 424.2L694 424.5L702 424.7L710 424.9L718 425L725.9 425.1L730.9 424.8L734.9 423.8L738.1 422.4L740.5 420.5L742.3 418L743.6 414.9L744.4 410.9L744.6 405.9L744.4 398L744.1 390L743.8 382L743.6 374L743.4 366L743.2 358L743 350L742.9 342L742.9 334L742.9 326L743 318L743.2 310L743.4 302L743.6 294L743.9 286L744.1 278L744.4 270L744.6 262L744.8 253.9L745.4 247.7L746.8 241.9L749.1 236.8L752.5 232.5L756.9 229.2L761.9 226.8L767.7 225.5L773.9 225L782.1 224.9L790.2 224.7L798.3 224.4L806.4 224.2L814.5 223.9L822.6 223.7L830.7 223.4L838.8 223.2L846.9 223L855 222.9L863 222.9L871.1 222.9L879.2 223L887.3 223.2L895.4 223.3L903.5 223.6L911.6 223.8L919.7 224.1L927.8 224.4L935.9 224.6L944 224.8" fill="none" stroke="#4d72a4" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-323.2 555.5L-315.2 555.7L-307.1 555.9L-299.1 556.2L-291.1 556.4L-283.1 556.7L-275.1 556.9L-267 557.2L-259 557.3L-251 557.5L-243 557.6L-235 557.6L-227 557.6L-218.9 557.5L-210.9 557.3L-202.9 557.1L-194.9 556.9L-186.9 556.6L-178.8 556.3L-170.8 556.1L-162.8 555.9L-154.8 555.7L-146.8 555.5L-138.8 555.4L-130.7 555.4L-122.7 555.4L-114.7 555.5L-106.7 555.7L-98.7 555.9L-90.7 556.1L-82.6 556.4L-74.6 556.6L-66.6 556.9L-58.6 557.1L-50.6 557.3L-42.5 557.5L-34.5 557.6L-26.5 557.6L-18.5 557.6L-10.5 557.5L-2.5 557.3L5.6 557.1L13.6 556.9L21.6 556.6L29.6 556.4L37.6 556.1L45.6 555.9L53.7 555.7L61.7 555.5L69.7 555.4L77.7 555.4L85.7 555.4L93.8 555.5L101.8 555.7L109.8 555.9L117.8 556.1L125.8 556.3L133.8 556.6L141.9 556.9L149.9 557.1L157.9 557.3L165.9 557.5L173.9 557.6L181.9 557.6L190 557.6L198 557.5L206.2 557.3L212.6 556.8L218.7 555.2L224.2 552.6L228.8 548.8L232.4 544.1L234.7 538.6L235.9 532.5L236.2 526.2L235.9 518L235.7 510L235.6 502L235.5 494L235.4 486L235.4 478L235.5 470L235.6 462L235.8 454L236 446L236.3 438L236.5 430L236.8 422L237 414L237.2 406L237.4 398L237.5 390L237.6 382L237.6 374.2L237.8 369.4L238.6 365.9L239.7 363.2L241.2 361.2L243.1 359.6L245.7 358.2L249.4 357.3L254.2 356.8L262 356.5L270 356.3L278 356L286 355.8L294 355.6L302 355.5L310 355.4L318 355.4L326 355.5L334 355.6L342 355.7L350 355.9L358 356.2L366 356.4L374 356.7L382 357L390 357.2L398 357.4L406.2 357.5L412.7 357.1L418.9 355.7L424.5 353.1L429.4 349.4L433.1 344.5L435.6 338.9L437 332.7L437.3 326.2L437.1 318L436.9 310L436.6 302L436.4 294L436.1 286L435.9 278L435.7 270L435.5 262L435.4 254L435.4 246L435.4 238L435.5 230L435.7 222L435.9 214L436.1 206L436.4 198L436.6 190L436.9 182L437.1 174L437.3 166L437.5 158L437.6 150L437.6 142L437.6 134.2L437.8 129.4L438.6 125.9L439.7 123.2L441.1 121.1L443.1 119.5L445.7 118.2L449.3 117.2L454.2 116.7L462 116.4L470 116.2L478 115.9L486 115.7L494 115.6L502 115.5L510 115.4L518 115.4L526 115.5L534 115.6L542 115.8L550 116L558 116.3L566 116.5L574 116.8L582 117L590 117.3L598 117.4L605.8 117.5L610.6 117.9L614.1 118.7L616.7 119.9L618.7 121.3L620.2 123.2L621.4 125.9L622.3 129.4L622.8 134.2L623 142L623.2 150L623.5 158L623.7 166L624 174L624.2 182L624.4 190L624.5 198L624.6 206L624.6 214L624.5 222L624.4 230L624.3 238L624 246L623.8 254L623.5 262L623.3 270L623 278L622.8 286L622.6 294L622.5 302L622.4 310L622.4 318L622.5 326L622.6 334L622.7 342L622.9 350L623.2 358L623.4 366L623.7 374L623.9 382L624.2 390L624.4 398L624.5 406.2L625 412.4L626.4 418.2L628.7 423.4L632.2 427.8L636.6 431.3L641.8 433.7L647.6 435.1L653.8 435.7L662 435.9L670 436.1L678 436.4L686 436.6L694 436.9L702 437.1L710 437.3L718 437.5L726.2 437.6L732.7 437.1L738.9 435.7L744.5 433.1L749.3 429.3L753 424.5L755.5 418.8L756.9 412.7L757.2 406.2L756.9 398L756.7 390L756.4 382L756.2 374L755.9 366L755.7 358L755.6 350L755.4 342L755.4 334L755.4 326L755.5 318L755.6 310L755.8 302L756 294L756.3 286L756.6 278L756.8 270L757.1 262L757.3 254.2L757.7 249.4L758.6 245.9L759.8 243.3L761.4 241.4L763.3 239.9L765.9 238.7L769.4 237.9L774.2 237.5L782.1 237.4L790.2 237.2L798.3 237L806.4 236.8L814.5 236.5L822.6 236.2L830.7 236L838.8 235.8L846.9 235.6L855 235.5L863 235.4L871.1 235.4L879.2 235.5L887.3 235.6L895.4 235.8L903.5 236L911.6 236.3L919.7 236.5L927.8 236.8L935.9 237L944 237.3" fill="none" stroke="#4d72a4" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-314.1 548.7 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-297.2 542.6 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-274.2 557.7 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-232.1" cy="548.2" rx="7.2" ry="2.4" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="-212.5" cy="539.5" rx="9.2" ry="3" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="-165.8" cy="543.4" rx="8.9" ry="3" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="-126.9" cy="549" rx="10.5" ry="3.2" fill="#4d72a4" opacity="0.22"/>
<path d="M-111.9 555.7 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-73.9 555.3 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-51.2 548 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-12.5 549 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="11.4" cy="540.4" rx="9.4" ry="3.1" fill="#4d72a4" opacity="0.22"/>
<path d="M28.4 542 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="71.1" cy="557" rx="9" ry="2.3" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="96.4" cy="553.8" rx="10.1" ry="2.6" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="117.4" cy="544.9" rx="3.2" ry="2.1" fill="#dbe8ff" opacity="0.85"/>
<ellipse cx="191.2" cy="544" rx="6.2" ry="2.9" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="226.4" cy="549.1" rx="10.2" ry="2.4" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="231.2" cy="526.1" rx="8.9" ry="3.7" fill="#4d72a4" opacity="0.22"/>
<path d="M233.3 499 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M232.3 483.2 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="238.2" cy="442" rx="2.6" ry="1.5" fill="#dbe8ff" opacity="0.85"/>
<path d="M221.4 433.2 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M237.6 402.3 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="240.7" cy="376.5" rx="8" ry="2.5" fill="#4d72a4" opacity="0.22"/>
<ellipse cx="272.8" cy="344.8" rx="6.7" ry="3.4" fill="#4d72a4" opacity="0.22"/>
<path d="M323.7 354.8 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M405.3 342.9 l13.6 -3.1" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="419.1" cy="331.1" rx="3.1" ry="1.7" fill="#dbe8ff" opacity="0.85"/>
<path d="M425.8 303.5 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="437.4" cy="211.5" rx="6.3" ry="3" fill="#4d72a4" opacity="0.22"/>
<path d="M435.3 193.8 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M427 165.6 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="444.3" cy="122.3" rx="4.4" ry="2" fill="#dbe8ff" opacity="0.85"/>
<path d="M470.3 108 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="504.4" cy="109.7" rx="3.6" ry="1.7" fill="#dbe8ff" opacity="0.85"/>
<path d="M514.9 117.3 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M538.2 111.6 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M555.2 117.5 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M582.9 101.5 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M606.6 101.4 l13.6 3.1" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M640.6 127.6 l0 14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="632.6" cy="154.3" rx="9.7" ry="3" fill="#4d72a4" opacity="0.22"/>
<path d="M619.9 216.9 l0 14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="620.7" cy="243.9" rx="3.8" ry="1.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M620 269.1 l0 14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="631" cy="303.8" rx="3.2" ry="1.3" fill="#dbe8ff" opacity="0.85"/>
<path d="M630 326.2 l0 14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M631.3 362.7 l0 14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="622.7" cy="400.4" rx="4.5" ry="1.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M641.4 422.2 l13.6 3.1" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M676.6 422.2 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="715.8" cy="433.1" rx="4" ry="2.1" fill="#dbe8ff" opacity="0.85"/>
<path d="M757.4 401.9 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M742.7 377.3 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M758.9 360.3 l0 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="747.9" cy="314.3" rx="3.5" ry="1.5" fill="#dbe8ff" opacity="0.85"/>
<path d="M760.2 259.6 l0.9 -14" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M756.7 232.3 l13.6 -3.1" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M775.7 238 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M793.1 234.9 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="818.8" cy="232.8" rx="8.2" ry="4.1" fill="#4d72a4" opacity="0.22"/>
<path d="M846.8 229.6 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M868.5 231.1 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M891.8 224.6 l14 0" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<ellipse cx="-305.2" cy="526.9" rx="11.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-306.2" cy="524.9" rx="7.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-266.2" cy="526.7" rx="9.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-267.2" cy="524.7" rx="10.5" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-223.7" cy="580.8" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-224.7" cy="578.8" rx="9.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-195" cy="580.8" rx="8" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-196" cy="578.8" rx="8.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-162.2" cy="580.7" rx="10.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-163.2" cy="578.7" rx="7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-140.4" cy="579.1" rx="10.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-141.4" cy="577.1" rx="7.5" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-106" cy="526.1" rx="7.8" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-107" cy="524.1" rx="8.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-77.6" cy="525.4" rx="9.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-78.6" cy="523.4" rx="9.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-43.7" cy="526.3" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-44.7" cy="524.3" rx="10.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="-8.2" cy="526.1" rx="10.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="-9.2" cy="524.1" rx="10.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="35.7" cy="580.4" rx="7.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="34.7" cy="578.4" rx="9.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="72.3" cy="525.6" rx="11.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="71.3" cy="523.6" rx="10" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="98.4" cy="524.9" rx="7.6" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="97.4" cy="522.9" rx="10.7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="136.2" cy="526.8" rx="10.8" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="135.2" cy="524.8" rx="7.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="174.8" cy="527.6" rx="9.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="173.8" cy="525.6" rx="8.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="203.1" cy="526.9" rx="9.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="202.1" cy="524.9" rx="6.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="204" cy="528.7" rx="11.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="203" cy="526.7" rx="10.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="258" cy="509.6" rx="10.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="257" cy="507.6" rx="7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="203.9" cy="482.8" rx="7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="202.9" cy="480.8" rx="8.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="256.5" cy="460.4" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="255.5" cy="458.4" rx="7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="205.4" cy="432.9" rx="11.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="204.4" cy="430.9" rx="9.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="259" cy="391.2" rx="9.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="258" cy="389.2" rx="10.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="254.4" cy="378.5" rx="11.6" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="253.4" cy="376.5" rx="10.7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="265.6" cy="379.2" rx="11.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="264.6" cy="377.2" rx="8.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="296.4" cy="325.6" rx="9.8" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="295.4" cy="323.6" rx="10.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="318.3" cy="381" rx="11.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="317.3" cy="379" rx="10.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="359.8" cy="325.5" rx="11.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="358.8" cy="323.5" rx="7.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="391.9" cy="327.3" rx="9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="390.9" cy="325.3" rx="8.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="408.7" cy="327.6" rx="9.6" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="407.7" cy="325.6" rx="6.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="458.2" cy="310.7" rx="10.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="457.2" cy="308.7" rx="6.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="404.9" cy="283.3" rx="11.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="403.9" cy="281.3" rx="6.5" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="405.7" cy="248.9" rx="7.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="404.7" cy="246.9" rx="6.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="404.4" cy="215.3" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="403.4" cy="213.3" rx="8.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="403" cy="188.9" rx="9.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="402" cy="186.9" rx="10.5" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="456.5" cy="153.1" rx="8" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="455.5" cy="151.1" rx="9.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="422.9" cy="96.5" rx="10.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="421.9" cy="94.5" rx="10.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="461" cy="141.1" rx="11.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="460" cy="139.1" rx="7.5" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="500.7" cy="140" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="499.7" cy="138" rx="9.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="528.6" cy="86.4" rx="9.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="527.6" cy="84.4" rx="10.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="568.8" cy="138.8" rx="11.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="567.8" cy="136.8" rx="10.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="608.7" cy="138.8" rx="10.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="607.7" cy="136.8" rx="6.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="658.6" cy="148.7" rx="7.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="657.6" cy="146.7" rx="10.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="656.7" cy="187.8" rx="7.2" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="655.7" cy="185.8" rx="7.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="656.9" cy="224.5" rx="12" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="655.9" cy="222.5" rx="7.6" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="658.4" cy="259.8" rx="7.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="657.4" cy="257.8" rx="9.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="604.8" cy="293.6" rx="10.6" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="603.8" cy="291.6" rx="9.8" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="658.4" cy="332.1" rx="7.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="657.4" cy="330.1" rx="7.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="603.8" cy="352.9" rx="10.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="602.8" cy="350.9" rx="6.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="604" cy="391.1" rx="11.9" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="603" cy="389.1" rx="10.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="631" cy="455.7" rx="9.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="630" cy="453.7" rx="7.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="663" cy="407" rx="10.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="662" cy="405" rx="10.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="699.4" cy="406.3" rx="8.5" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="698.4" cy="404.3" rx="7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="742.2" cy="457.5" rx="11.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="741.2" cy="455.5" rx="6.7" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="777.1" cy="411" rx="7.6" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="776.1" cy="409" rx="6.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="777.8" cy="370.4" rx="9.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="776.8" cy="368.4" rx="9.3" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="725.2" cy="330.8" rx="9.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="724.2" cy="328.8" rx="7.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="723.4" cy="298.3" rx="10.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="722.4" cy="296.3" rx="10.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="779" cy="254.6" rx="7.7" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="778" cy="252.6" rx="7.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="782.7" cy="206.5" rx="8.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="781.7" cy="204.5" rx="6.4" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="824.3" cy="206.1" rx="7.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="823.3" cy="204.1" rx="8.9" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="847.9" cy="259.7" rx="9.4" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="846.9" cy="257.7" rx="11" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="875.6" cy="258.5" rx="8.3" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="874.6" cy="256.5" rx="9.1" ry="3" fill="#9fb2e0" opacity="0.95"/>
<ellipse cx="902.2" cy="261" rx="10.1" ry="2.6" fill="#414f86" opacity="0.55"/>
<ellipse cx="901.2" cy="259" rx="10.2" ry="3" fill="#9fb2e0" opacity="0.95"/>
<path d="M225.3 591.2 L231 593" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M227.5 589.2 L228.8 595.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M230.3 590.1 L225.9 594.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="650.8" cy="476.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="652.4" cy="486.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="650.1" cy="488.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="651.7" cy="498.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M887.6 485.1 q-1 -5 -3 -6 M888.6 485.1 q1 -6 3 -7 M889.6 485.1 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="888.6" cy="486.1" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="691.3" cy="487.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="687.5" cy="492.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="679.7" cy="490.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="675.9" cy="496.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="585.3" cy="201.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="581.4" cy="206.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="573.5" cy="203.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="569.6" cy="208.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="687.6" cy="90.8" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="687.1" cy="90.2" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="334.6" cy="262.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="334.1" cy="262.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M684.2 114.5 q-1 -5 -3 -6 M685.2 114.5 q1 -6 3 -7 M686.2 114.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="685.2" cy="115.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M556.5 384.9 L562.3 386.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M558.7 382.9 L560.1 388.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M561.6 383.8 L557.2 387.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M344.5 319.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M347.5 322.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M283.1 599.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M286.1 602.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="921" cy="526.2" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="920.5" cy="525.6" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-318.9 244.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-315.9 247.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="391.9" cy="48.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="391.4" cy="47.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-76.7 67.6 q-1 -5 -3 -6 M-75.7 67.6 q1 -6 3 -7 M-74.7 67.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-75.7" cy="68.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M279.8 588.3 L285.5 590" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M282 586.2 L283.3 592.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M284.9 587.1 L280.5 591.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1056.9 45.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1059.9 48.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="630.2" cy="651.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="629.7" cy="650.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-153.6 209.9 L-147.9 211.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-151.4 207.9 L-150.1 213.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-148.5 208.8 L-152.9 212.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-306.7 94 q-1 -5 -3 -6 M-305.7 94 q1 -6 3 -7 M-304.7 94 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-305.7" cy="95" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="199.7" cy="24.9" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="199.2" cy="24.3" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="-140.2" cy="214.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-140.7" cy="214.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M588.7 549.1 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M591.7 552.1 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M259.7 562.4 q-1 -5 -3 -6 M260.7 562.4 q1 -6 3 -7 M261.7 562.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="260.7" cy="563.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M1095.6 68.7 L1101.4 70.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1097.8 66.7 L1099.2 72.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1100.7 67.6 L1096.3 71.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-322.1 326.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-319.1 329.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="433" cy="617" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="434.7" cy="627" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="432.5" cy="629" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="434.2" cy="639" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="581.8" cy="525.1" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="581.3" cy="524.5" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M887.7 94.4 L893.5 96.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M889.9 92.4 L891.3 98.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892.8 93.3 L888.4 97.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M498.1 281.9 q-1 -5 -3 -6 M499.1 281.9 q1 -6 3 -7 M500.1 281.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="499.1" cy="282.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="958.7" cy="476.1" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="958.2" cy="475.5" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M61.7 393.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M64.7 396.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="373.8" cy="656.2" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="373.3" cy="655.6" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="1040.7" cy="453.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1036.8" cy="458.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1028.9" cy="455.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1025" cy="460.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M200 94.5 L205.8 96.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M202.2 92.4 L203.6 98.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M205.1 93.3 L200.7 97.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M586.1 335 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M589.1 338 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="682" cy="604.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="681.5" cy="603.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M374.7 322 q-1 -5 -3 -6 M375.7 322 q1 -6 3 -7 M376.7 322 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="375.7" cy="323" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="404" cy="319.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="404.4" cy="329.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="400.8" cy="330.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="401.2" cy="340.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="638.9" cy="547.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="645.6" cy="547.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="648.4" cy="540.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="655.2" cy="540.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M796.3 378.2 L802 379.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M798.5 376.1 L799.8 382" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M801.4 377 L797 381.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M203.8 6.3 q-1 -5 -3 -6 M204.8 6.3 q1 -6 3 -7 M205.8 6.3 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="204.8" cy="7.3" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M895.8 534.9 L901.6 536.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898 532.9 L899.4 538.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900.9 533.8 L896.5 537.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M269.7 311.6 L275.4 313.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M271.9 309.5 L273.2 315.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M274.7 310.4 L270.3 314.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1238.7 81.5 L1244.5 83.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1240.9 79.4 L1242.3 85.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1243.8 80.3 L1239.4 84.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M248.7 321 L254.4 322.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M250.9 318.9 L252.2 324.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M253.7 319.8 L249.3 323.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M589.5 207.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M592.5 210.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M978.3 92.7 L984 94.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M980.5 90.7 L981.8 96.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M983.4 91.6 L979 95.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-267.4 277.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-264.4 280.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="790.3" cy="430" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="789.8" cy="429.4" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="106.8" cy="396.8" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="106.3" cy="396.2" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-57.2 176.7 q-1 -5 -3 -6 M-56.2 176.7 q1 -6 3 -7 M-55.2 176.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-56.2" cy="177.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M75.8 403.2 q-1 -5 -3 -6 M76.8 403.2 q1 -6 3 -7 M77.8 403.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="76.8" cy="404.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-255.4" cy="179" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-249.1" cy="187.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-246.7" cy="187.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-240.3" cy="195.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="867.6" cy="489" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="867.1" cy="488.4" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-102.5 259.2 q-1 -5 -3 -6 M-101.5 259.2 q1 -6 3 -7 M-100.5 259.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-101.5" cy="260.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="407.9" cy="589.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="415.5" cy="591.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="419" cy="585.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="426.6" cy="586.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="256.8" cy="19.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="253.5" cy="20.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="246.1" cy="13.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="242.8" cy="15" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="458.2" cy="583.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="465.7" cy="585.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="469.1" cy="578.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="476.6" cy="580.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M218.9 649.7 q-1 -5 -3 -6 M219.9 649.7 q1 -6 3 -7 M220.9 649.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="219.9" cy="650.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M740.1 84.8 q-1 -5 -3 -6 M741.1 84.8 q1 -6 3 -7 M742.1 84.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="741.1" cy="85.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="686.2" cy="216" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="685.7" cy="215.4" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="630.9" cy="503.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="638.9" cy="506.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="642.9" cy="502.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="650.9" cy="506" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-67.4" cy="208.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-68.8" cy="207.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-74.1" cy="198.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-75.5" cy="197.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-120.6" cy="95.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-118.6" cy="93.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-120.6" cy="83.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-118.6" cy="81.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M742.5 62.9 q-1 -5 -3 -6 M743.5 62.9 q1 -6 3 -7 M744.5 62.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="743.5" cy="63.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="371.3" cy="105.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="370.8" cy="105.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="-258.2" cy="231.5" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-258.7" cy="230.9" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="-256.5" cy="278.1" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-257" cy="277.5" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="421.8" cy="447.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="421.3" cy="446.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M846.2 338.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M849.2 341.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-325.8 38.3 L-320 40.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-323.6 36.3 L-322.2 42.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-320.7 37.2 L-325.1 41.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M218.1 196.2 L223.8 197.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M220.3 194.1 L221.6 200" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M223.1 195 L218.7 199.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M735.8 195.2 q-1 -5 -3 -6 M736.8 195.2 q1 -6 3 -7 M737.8 195.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="736.8" cy="196.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M1095.6 456.9 L1101.4 458.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1097.8 454.8 L1099.2 460.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1100.7 455.7 L1096.3 459.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M413 627.3 q-1 -5 -3 -6 M414 627.3 q1 -6 3 -7 M415 627.3 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="414" cy="628.3" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-168.9 267.3 L-163.2 269.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-166.7 265.2 L-165.4 271.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-163.9 266.1 L-168.3 270.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="594.7" cy="156.8" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="594.2" cy="156.2" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-3.8 74.2 q-1 -5 -3 -6 M-2.8 74.2 q1 -6 3 -7 M-1.8 74.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-2.8" cy="75.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-152 112.5 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-149 115.5 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-65.6" cy="240.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-57.6" cy="244.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-53.6" cy="240.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-45.6" cy="245.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M633.4 90.3 L639.2 92" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M635.6 88.2 L637 94.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M638.5 89.1 L634.1 93.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M831.8 379.7 L837.5 381.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M834 377.6 L835.3 383.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836.9 378.5 L832.5 382.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-41.7 163.1 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-38.7 166.1 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M256.2 176.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M259.2 179.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="7.1" cy="29.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="6.6" cy="28.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-121.8 43 q-1 -5 -3 -6 M-120.8 43 q1 -6 3 -7 M-119.8 43 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-120.8" cy="44" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M1084.8 72.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1087.8 75.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="1132.2" cy="34.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="1131.7" cy="34.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="957.2" cy="83.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="965.1" cy="88" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="969.1" cy="84.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="977" cy="89.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M854.7 19.4 q-1 -5 -3 -6 M855.7 19.4 q1 -6 3 -7 M856.7 19.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="855.7" cy="20.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-231" cy="234.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-234.6" cy="240.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-242.2" cy="238.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-245.8" cy="245" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M588.5 245.3 q-1 -5 -3 -6 M589.5 245.3 q1 -6 3 -7 M590.5 245.3 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="589.5" cy="246.3" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-46" cy="137.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-38.9" cy="138.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-35.7" cy="131.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-28.6" cy="132.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="542" cy="74.6" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="541.5" cy="74" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M475.9 341.5 q-1 -5 -3 -6 M476.9 341.5 q1 -6 3 -7 M477.9 341.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="476.9" cy="342.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M409.4 94.5 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M412.4 97.5 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="507.4" cy="554" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="510.5" cy="552.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="509.5" cy="542.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="512.6" cy="540.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="404.2" cy="248.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="410.4" cy="256.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="412.6" cy="257.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="418.8" cy="265.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M168.6 180.2 q-1 -5 -3 -6 M169.6 180.2 q1 -6 3 -7 M170.6 180.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="169.6" cy="181.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M619.9 81 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M622.9 84 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-62.2 208.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-59.2 211.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M273.1 296 q-1 -5 -3 -6 M274.1 296 q1 -6 3 -7 M275.1 296 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="274.1" cy="297" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M21.2 324.1 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M24.2 327.1 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="19" cy="202.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="26.3" cy="209.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="29.5" cy="208" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="36.8" cy="214.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-100.6 114.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-97.6 117.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-23.2" cy="231.5" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-23.7" cy="230.9" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-91.4 296.4 L-85.7 298.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-89.2 294.4 L-87.9 300.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-86.3 295.3 L-90.7 299.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M787.3 362.5 q-1 -5 -3 -6 M788.3 362.5 q1 -6 3 -7 M789.3 362.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="788.3" cy="363.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M328.8 267.7 L334.5 269.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M331 265.7 L332.3 271.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M333.9 266.6 L329.5 270.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M722.4 189.3 L728.1 191.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M724.6 187.3 L725.9 193.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M727.5 188.2 L723.1 192.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M26.6 103.1 L32.3 104.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M28.8 101 L30.1 106.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M31.7 101.9 L27.3 106" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M708.1 393.8 L713.8 395.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M710.3 391.8 L711.6 397.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M713.2 392.7 L708.8 396.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M662.6 330.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M665.6 333.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-70.5 116.3 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-67.5 119.3 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-248.2 57.6 q-1 -5 -3 -6 M-247.2 57.6 q1 -6 3 -7 M-246.2 57.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-247.2" cy="58.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-317.9" cy="233.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-315.6" cy="243.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-317.2" cy="245.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-314.9" cy="255.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M31 84.3 L36.7 86" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M33.2 82.2 L34.5 88.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M36.1 83.1 L31.7 87.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1061.6 80.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1064.6 83.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M677.6 577.4 L683.3 579.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M679.8 575.4 L681.1 581.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M682.6 576.2 L678.2 580.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M674.5 584.3 q-1 -5 -3 -6 M675.5 584.3 q1 -6 3 -7 M676.5 584.3 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="675.5" cy="585.3" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-33.6 60.8 q-1 -5 -3 -6 M-32.6 60.8 q1 -6 3 -7 M-31.6 60.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-32.6" cy="61.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M612.3 456.7 q-1 -5 -3 -6 M613.3 456.7 q1 -6 3 -7 M614.3 456.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="613.3" cy="457.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-99 134.6 q-1 -5 -3 -6 M-98 134.6 q1 -6 3 -7 M-97 134.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-98" cy="135.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M425.4 478.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M428.4 481.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M649.6 0.4 q-1 -5 -3 -6 M650.6 0.4 q1 -6 3 -7 M651.6 0.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="650.6" cy="1.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="364.8" cy="98.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="364.3" cy="97.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="991.8" cy="497.5" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="991.3" cy="496.9" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M245 266.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M248 269.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1.8 259.4 q-1 -5 -3 -6 M2.8 259.4 q1 -6 3 -7 M3.8 259.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="2.8" cy="260.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-234.2" cy="12.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-229.9" cy="21.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-229.5" cy="23.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-225.2" cy="33" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M758.8 119 L764.6 120.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M761 117 L762.4 122.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M763.9 117.9 L759.5 121.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M289.4 113 L295.1 114.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M291.6 111 L292.9 116.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M294.4 111.9 L290 115.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="159.7" cy="236.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="159.2" cy="235.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M723.3 513.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M726.3 516.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M156.9 336.6 q-1 -5 -3 -6 M157.9 336.6 q1 -6 3 -7 M158.9 336.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="157.9" cy="337.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M647.6 592.4 L653.3 594.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M649.8 590.4 L651.1 596.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M652.6 591.3 L648.2 595.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-16.5 22.7 L-10.8 24.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-14.3 20.6 L-13 26.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-11.4 21.5 L-15.8 25.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M788.4 360.5 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M791.4 363.5 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M990.2 86.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M993.2 89.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="737.8" cy="147.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="736.2" cy="146.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="730.7" cy="137.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="729.2" cy="136.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-83.8" cy="44.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-84.3" cy="44.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-162.4 108.5 L-156.7 110.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-160.2 106.4 L-158.9 112.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-157.3 107.3 L-161.7 111.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M679.7 496.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M682.7 499.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M802 331.8 L807.7 333.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M804.2 329.7 L805.5 335.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M807.1 330.6 L802.7 334.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="166.8" cy="498.6" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="166.3" cy="498" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M717.6 112.9 q-1 -5 -3 -6 M718.6 112.9 q1 -6 3 -7 M719.6 112.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="718.6" cy="113.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M987.9 502.4 L993.7 504.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990.2 500.4 L991.5 506.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M993 501.3 L988.6 505.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M983.8 40 L989.6 41.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M986 38 L987.4 43.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M988.9 38.9 L984.5 42.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M620.3 29.4 L626.1 31.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M622.5 27.4 L623.9 33.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M625.4 28.2 L621 32.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M771.7 6.2 L777.4 8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M773.9 4.2 L775.2 10" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M776.7 5.1 L772.3 9.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M431 612.3 L436.7 614.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M433.2 610.3 L434.5 616.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M436 611.1 L431.6 615.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="388" cy="100.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="389.5" cy="98.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="387.1" cy="88.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="388.7" cy="86.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M247.3 560.9 q-1 -5 -3 -6 M248.3 560.9 q1 -6 3 -7 M249.3 560.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="248.3" cy="561.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-0.2" cy="277.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="2" cy="275.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="0.2" cy="265.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="2.3" cy="263.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-313.6 334.1 L-307.8 335.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-311.4 332.1 L-310 337.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-308.5 333 L-312.9 337.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-294.3 240.9 L-288.6 242.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-292.1 238.9 L-290.8 244.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-289.2 239.7 L-293.6 243.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="214.5" cy="41.2" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="214" cy="40.6" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M473.7 627.6 q-1 -5 -3 -6 M474.7 627.6 q1 -6 3 -7 M475.7 627.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="474.7" cy="628.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M155.2 470.7 q-1 -5 -3 -6 M156.2 470.7 q1 -6 3 -7 M157.2 470.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="156.2" cy="471.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M698.8 229.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M701.8 232.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M854.5 512.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M857.5 515.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="795.6" cy="322" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="794" cy="330.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="788.4" cy="331.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="786.8" cy="340.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-238.6" cy="122.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-239.1" cy="121.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M466.5 196.3 L472.3 198.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M468.7 194.3 L470.1 200.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M471.6 195.2 L467.2 199.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M952.6 495.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M955.6 498.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1244.2 123.2 q-1 -5 -3 -6 M1245.2 123.2 q1 -6 3 -7 M1246.2 123.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1245.2" cy="124.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="550.9" cy="570.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="558.7" cy="573.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="562.6" cy="567.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="570.4" cy="570.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-44.9 233.8 q-1 -5 -3 -6 M-43.9 233.8 q1 -6 3 -7 M-42.9 233.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-43.9" cy="234.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="123.7" cy="386.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="128" cy="395.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="128.2" cy="397.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="132.5" cy="406.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="511" cy="545.1" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="510.5" cy="544.5" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="206.2" cy="86.1" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="205.7" cy="85.5" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M592.9 162.7 L598.6 164.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M595.1 160.7 L596.4 166.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M598 161.5 L593.6 165.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M344 407.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M347 410.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="674.9" cy="652" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="678" cy="661.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="677" cy="663.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="680.1" cy="673.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M780.8 293.7 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M783.8 296.7 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="934.9" cy="91.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="934.4" cy="91.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M484 290.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M487 293.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M270.4 199.1 L276.2 200.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M272.6 197.1 L274 202.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M275.5 198 L271.1 202.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384.2 610.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M387.2 613.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-37.3 231 q-1 -5 -3 -6 M-36.3 231 q1 -6 3 -7 M-35.3 231 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-36.3" cy="232" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="74.2" cy="113.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="74.7" cy="111.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="71.2" cy="102" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="71.8" cy="100.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-326.4" cy="304.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-324.5" cy="314.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-326.6" cy="316.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-324.7" cy="326.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-226 230.2 L-220.2 232" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-223.8 228.2 L-222.4 234" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-220.9 229.1 L-225.3 233.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M573.7 327.7 q-1 -5 -3 -6 M574.7 327.7 q1 -6 3 -7 M575.7 327.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="574.7" cy="328.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-303.5 109.6 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-300.5 112.6 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-211.6" cy="314.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-207.4" cy="323.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-207.3" cy="325.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-203.1" cy="335" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M468.7 5.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M471.7 8.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="506" cy="260.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="505.5" cy="260.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-243.3 17.1 L-237.6 18.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-241.1 15 L-239.8 20.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-238.2 15.9 L-242.6 20" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="471" cy="639.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="467.1" cy="642.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="459.2" cy="637" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="455.3" cy="639.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="395" cy="436.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="394.5" cy="435.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-182.9 279.3 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-179.9 282.3 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-129.6" cy="287.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-121.7" cy="290.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-117.8" cy="285.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-109.9" cy="288" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M822.5 329.7 L828.3 331.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M824.7 327.6 L826.1 333.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M827.6 328.5 L823.2 332.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="261" cy="316" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="268.3" cy="317.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="271.6" cy="310.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="278.9" cy="311.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M579.3 464 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M582.3 467 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M753 494.4 q-1 -5 -3 -6 M754 494.4 q1 -6 3 -7 M755 494.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="754" cy="495.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M716.1 589.5 q-1 -5 -3 -6 M717.1 589.5 q1 -6 3 -7 M718.1 589.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="717.1" cy="590.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-30.5 191.1 q-1 -5 -3 -6 M-29.5 191.1 q1 -6 3 -7 M-28.5 191.1 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-29.5" cy="192.1" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M866 511.5 L871.7 513.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M868.2 509.5 L869.5 515.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871.1 510.4 L866.7 514.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064.9 53.9 q-1 -5 -3 -6 M1065.9 53.9 q1 -6 3 -7 M1066.9 53.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1065.9" cy="54.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M367.9 294.6 q-1 -5 -3 -6 M368.9 294.6 q1 -6 3 -7 M369.9 294.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="368.9" cy="295.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M602.1 555.8 q-1 -5 -3 -6 M603.1 555.8 q1 -6 3 -7 M604.1 555.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="603.1" cy="556.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M486.8 41.7 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M489.8 44.7 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="578.4" cy="158.8" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="577.9" cy="158.2" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M536.5 471.7 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M539.5 474.7 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M493 523.7 q-1 -5 -3 -6 M494 523.7 q1 -6 3 -7 M495 523.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="494" cy="524.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-79.3 198.7 L-73.6 200.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-77.1 196.6 L-75.8 202.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-74.2 197.5 L-78.6 201.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-226.2 93.9 q-1 -5 -3 -6 M-225.2 93.9 q1 -6 3 -7 M-224.2 93.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-225.2" cy="94.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="263.5" cy="642" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="271.5" cy="645.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="275.4" cy="640.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="283.4" cy="643.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M583.8 224.7 q-1 -5 -3 -6 M584.8 224.7 q1 -6 3 -7 M585.8 224.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="584.8" cy="225.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-177.4 91.6 L-171.7 93.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-175.2 89.5 L-173.9 95.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-172.3 90.4 L-176.7 94.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M28.6 150.1 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M31.6 153.1 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M446.7 404.8 q-1 -5 -3 -6 M447.7 404.8 q1 -6 3 -7 M448.7 404.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="447.7" cy="405.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M979.5 85.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M982.5 88.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M40.5 37.8 L46.3 39.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M42.7 35.8 L44 41.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M45.6 36.7 L41.2 40.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M186.1 43.2 L191.8 44.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M188.3 41.1 L189.6 47" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M191.1 42 L186.7 46.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M85.7 355.9 L91.4 357.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M87.9 353.9 L89.2 359.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90.8 354.7 L86.4 358.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1001.7 48.2 q-1 -5 -3 -6 M1002.7 48.2 q1 -6 3 -7 M1003.7 48.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1002.7" cy="49.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M259.1 33.3 L264.9 35.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M261.3 31.2 L262.7 37.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M264.2 32.1 L259.8 36.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M596.6 482.9 L602.4 484.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M598.8 480.9 L600.2 486.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M601.7 481.8 L597.3 485.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="550.5" cy="144.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="550" cy="143.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<ellipse cx="571.8" cy="557.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="571.3" cy="556.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M711.6 11.7 q-1 -5 -3 -6 M712.6 11.7 q1 -6 3 -7 M713.6 11.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="712.6" cy="12.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="681.2" cy="204.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="689.2" cy="209.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="693.1" cy="206.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="701" cy="211.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="494.3" cy="29.5" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="493.8" cy="28.9" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M406.1 75.6 L411.8 77.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408.3 73.6 L409.6 79.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M411.2 74.5 L406.8 78.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M355.5 98.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M358.5 101.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-231.8 102.7 L-226.1 104.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-229.6 100.7 L-228.3 106.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-226.8 101.6 L-231.2 105.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M515.1 544.4 q-1 -5 -3 -6 M516.1 544.4 q1 -6 3 -7 M517.1 544.4 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="516.1" cy="545.4" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-47.4 319 q-1 -5 -3 -6 M-46.4 319 q1 -6 3 -7 M-45.4 319 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-46.4" cy="320" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M724.6 213.2 L730.4 214.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M726.8 211.1 L728.2 217" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M729.7 212 L725.3 216.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M659.3 573.9 q-1 -5 -3 -6 M660.3 573.9 q1 -6 3 -7 M661.3 573.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="660.3" cy="574.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M63.4 155 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M66.4 158 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M652.5 307.7 L658.2 309.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M654.7 305.7 L656 311.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M657.5 306.5 L653.1 310.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M733 34.3 L738.7 36.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M735.2 32.3 L736.5 38.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M738 33.2 L733.6 37.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="793.2" cy="399.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="789.7" cy="405.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="782.2" cy="404.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="778.7" cy="410.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M630.7 23.6 L636.4 25.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M632.9 21.6 L634.2 27.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M635.7 22.4 L631.3 26.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-264.9 300.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-261.9 303.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M714.7 143.2 L720.5 145" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M717 141.2 L718.3 147" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M719.8 142.1 L715.4 146.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M638.3 605.3 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M641.3 608.3 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="601" cy="334.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="600.5" cy="333.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M386.9 465.5 q-1 -5 -3 -6 M387.9 465.5 q1 -6 3 -7 M388.9 465.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="387.9" cy="466.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M481.1 657.7 q-1 -5 -3 -6 M482.1 657.7 q1 -6 3 -7 M483.1 657.7 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="482.1" cy="658.7" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M611.5 21.4 L617.3 23.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M613.7 19.3 L615.1 25.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M616.6 20.2 L612.2 24.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="251" cy="40.8" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="250.5" cy="40.2" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-49.4 130.5 L-43.7 132.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-47.2 128.4 L-45.9 134.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-44.4 129.3 L-48.8 133.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M198.8 270 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M201.8 273 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-78" cy="143.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-70.1" cy="146.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-66.3" cy="141.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-58.4" cy="144" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M948.2 510.3 L953.9 512.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950.4 508.2 L951.7 514.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M953.2 509.1 L948.8 513.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="578.2" cy="39.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="577.7" cy="38.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-118.2 202.6 L-112.5 204.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-116 200.6 L-114.7 206.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-113.2 201.5 L-117.6 205.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M195.6 458.2 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M198.6 461.2 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M301.5 29.7 L307.3 31.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M303.7 27.7 L305.1 33.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M306.6 28.6 L302.2 32.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-140.2" cy="50.4" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-140.7" cy="49.8" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M1233.3 58 q-1 -5 -3 -6 M1234.3 58 q1 -6 3 -7 M1235.3 58 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1234.3" cy="59" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-14.3 86 L-8.6 87.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-12.1 83.9 L-10.8 89.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-9.2 84.8 L-13.6 88.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="450.1" cy="622.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="454.3" cy="632.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="454.5" cy="633.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="458.7" cy="643.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1079.6" cy="91.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1075.7" cy="97.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1067.9" cy="94.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1064.1" cy="100.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-94.9 296.2 L-89.1 298" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-92.7 294.2 L-91.3 300" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-89.8 295.1 L-94.2 299.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539.9 611.1 L545.6 612.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M542.1 609 L543.4 614.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M545 609.9 L540.6 614" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M558 18.5 L563.7 20.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M560.2 16.5 L561.5 22.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M563 17.4 L558.6 21.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M100.4 394.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M103.4 397.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="473.4" cy="211.5" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="472.9" cy="210.9" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M252.6 12.8 q-1 -5 -3 -6 M253.6 12.8 q1 -6 3 -7 M254.6 12.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="253.6" cy="13.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M238.5 122.8 q-1 -5 -3 -6 M239.5 122.8 q1 -6 3 -7 M240.5 122.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="239.5" cy="123.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M354.3 313.2 L360 315" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M356.5 311.1 L357.8 317" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M359.3 312 L354.9 316.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="332.9" cy="117.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="340.9" cy="121.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="344.9" cy="117.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="352.9" cy="121.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="219.6" cy="46" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="218.6" cy="55.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="213.6" cy="56.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="212.6" cy="65.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M190.6 595.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M193.6 598.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M175.9 506.2 L181.6 507.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M178.1 504.1 L179.4 510" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M180.9 505 L176.5 509.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="786.2" cy="254.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="785.8" cy="253" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="781.4" cy="243.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="781.1" cy="242" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-142 252.9 q-1 -5 -3 -6 M-141 252.9 q1 -6 3 -7 M-140 252.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-141" cy="253.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M792.2 132.1 L797.9 133.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M794.4 130 L795.7 135.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M797.3 130.9 L792.9 135" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M703.6 392.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M706.6 395.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M566 288 q-1 -5 -3 -6 M567 288 q1 -6 3 -7 M568 288 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="567" cy="289" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="360" cy="420.3" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="359.5" cy="419.7" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M179.4 200.2 L185.1 202" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181.6 198.2 L182.9 204" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M184.5 199.1 L180.1 203.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M584.3 300.3 L590 302.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M586.5 298.3 L587.8 304.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M589.3 299.2 L584.9 303.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1023.8 58.4 L1029.6 60.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1026 56.4 L1027.4 62.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1028.9 57.3 L1024.5 61.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484.2 602 L489.9 603.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486.4 600 L487.7 605.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M489.2 600.9 L484.8 605" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="483.9" cy="439" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="483.4" cy="438.4" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M192.7 75.6 L198.5 77.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M194.9 73.5 L196.3 79.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M197.8 74.4 L193.4 78.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1214.2 45.9 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1217.2 48.9 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M557 475.7 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M560 478.7 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="-252.8" cy="162.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-245.9" cy="163" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-242.9" cy="155.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-236" cy="156.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M154.5 259.9 q-1 -5 -3 -6 M155.5 259.9 q1 -6 3 -7 M156.5 259.9 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="155.5" cy="260.9" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-313.2" cy="171.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-313.7" cy="171.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M785.6 474.5 L791.3 476.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M787.8 472.4 L789.1 478.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790.7 473.3 L786.3 477.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M522.7 84.9 L528.4 86.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M524.9 82.8 L526.2 88.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M527.7 83.7 L523.3 87.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1006.9 21.5 q-1 -5 -3 -6 M1007.9 21.5 q1 -6 3 -7 M1008.9 21.5 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1007.9" cy="22.5" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-97.9 255 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-94.9 258 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="472.1" cy="508.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="476.3" cy="507.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="476.6" cy="497.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="480.9" cy="496" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M961.8 76.6 q-1 -5 -3 -6 M962.8 76.6 q1 -6 3 -7 M963.8 76.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="962.8" cy="77.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M-188.8 289.7 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-185.8 292.7 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1220.4 459.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1223.4 462.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M654.6 394.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M657.6 397.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="780.7" cy="442" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="777.6" cy="449.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="770.4" cy="448.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="767.3" cy="455.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-4.8 127.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-1.8 130.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M707.5 584 q-1 -5 -3 -6 M708.5 584 q1 -6 3 -7 M709.5 584 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="708.5" cy="585" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="-275.6" cy="227.6" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-276.1" cy="227" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M-69.6 115.1 L-63.9 116.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-67.4 113.1 L-66.1 118.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-64.6 113.9 L-69 118" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M253.5 466.5 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M256.5 469.5 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1221.2 40.2 q-1 -5 -3 -6 M1222.2 40.2 q1 -6 3 -7 M1223.2 40.2 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1222.2" cy="41.2" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M426.9 85 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M429.9 88 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M678.9 222.5 L684.7 224.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M681.1 220.4 L682.5 226.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M684 221.3 L679.6 225.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="819.4" cy="368.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="815.6" cy="373.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="807.7" cy="371.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="803.9" cy="376.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M571.2 574.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M574.2 577.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M396.3 594.1 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M399.3 597.1 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-268.1 91.1 q-1 -5 -3 -6 M-267.1 91.1 q1 -6 3 -7 M-266.1 91.1 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-267.1" cy="92.1" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M377.4 604.8 q-1 -5 -3 -6 M378.4 604.8 q1 -6 3 -7 M379.4 604.8 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="378.4" cy="605.8" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<ellipse cx="1154.2" cy="92.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1157.3" cy="91" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1156.3" cy="81.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="1159.4" cy="79.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-58.6 107.8 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-55.6 110.8 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M581.6 53.6 L587.3 55.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M583.8 51.6 L585.1 57.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M586.6 52.4 L582.2 56.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="512.1" cy="388.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="509.9" cy="396.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="503.7" cy="397.2" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="501.6" cy="405.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-10.6" cy="0.7" rx="2.3" ry="1.7" fill="#2f3b6c" stroke="#2b1a10" stroke-width="0.8"/>
<ellipse cx="-11.1" cy="0.1" rx="1" ry="0.6" fill="#9fb2e0"/>
<path d="M375.8 320.4 q8 -4 16 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M378.8 323.4 q6 -3 11 0" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M268.3 301.1 L274 302.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M270.5 299.1 L271.8 304.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M273.4 300 L269 304.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M179.9 324.4 L185.6 326.2" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M182.1 322.4 L183.4 328.3" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M185 323.3 L180.6 327.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="104.7" cy="320.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="101.2" cy="321.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="93.7" cy="315.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="90.3" cy="316.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="392.8" cy="240" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="399.1" cy="239.8" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="401.5" cy="231.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="407.8" cy="231.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-7.8" cy="166.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-10.8" cy="174.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-17.8" cy="173.6" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="-20.7" cy="181" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M827.3 431.1 L833 432.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M829.5 429.1 L830.8 434.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M832.4 430 L828 434.1" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1083.6 56.6 L1089.4 58.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1085.8 54.6 L1087.1 60.4" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1088.7 55.4 L1084.3 59.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="932.7" cy="58.3" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="929.5" cy="59.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="922.2" cy="52.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="919" cy="53.5" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="931.5" cy="453.9" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="939.4" cy="459.1" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="943.3" cy="456.4" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<ellipse cx="951.1" cy="461.7" rx="1.5" ry="1.1" fill="#414f86" opacity="0.9"/>
<path d="M-186.3 302.9 L-180.5 304.6" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-184.1 300.8 L-182.7 306.7" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-181.2 301.7 L-185.6 305.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1144.3 74.6 q-1 -5 -3 -6 M1145.3 74.6 q1 -6 3 -7 M1146.3 74.6 q3 -3 6 -3" fill="none" stroke="#5e5075" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1145.3" cy="75.6" rx="5" ry="1.6" fill="#414f86" opacity="0.6"/>
<path d="M1055 54 L1060.8 55.8" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1057.2 52 L1058.6 57.9" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060.1 52.9 L1055.7 57" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="251" cy="98" rx="22" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="250" cy="96" rx="20" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="247" cy="94.6" rx="12" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M240 99 l8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="561" cy="94" rx="28" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="560" cy="92" rx="26" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="557" cy="90.6" rx="15.6" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M547 95 l10.4 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="707" cy="386" rx="34" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="706" cy="384" rx="32" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="703" cy="382.6" rx="19.2" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M690 387 l12.8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="305" cy="426" rx="22" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="304" cy="424" rx="20" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="301" cy="422.6" rx="12" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M294 427 l8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="161" cy="318" rx="28" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="160" cy="316" rx="26" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="157" cy="314.6" rx="15.6" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M147 319 l10.4 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="549" cy="332" rx="34" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="548" cy="330" rx="32" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="545" cy="328.6" rx="19.2" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M532 333 l12.8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="787" cy="428" rx="22" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="786" cy="426" rx="20" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="783" cy="424.6" rx="12" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M776 429 l8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="485" cy="550" rx="28" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="484" cy="548" rx="26" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="481" cy="546.6" rx="15.6" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M471 551 l10.4 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="421" cy="114" rx="34" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="420" cy="112" rx="32" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="417" cy="110.6" rx="19.2" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M404 115 l12.8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="237" cy="222" rx="22" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="236" cy="220" rx="20" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="233" cy="218.6" rx="12" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M226 223 l8 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="801" cy="332" rx="28" ry="8" fill="#414f86" opacity="0.5"/>
<ellipse cx="800" cy="330" rx="26" ry="8.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6"/>
<ellipse cx="797" cy="328.6" rx="15.6" ry="3.4" fill="#dbe8ff" opacity="0.85"/>
<path d="M787 333 l10.4 -2" fill="none" stroke="#6399d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="883" cy="203" rx="12" ry="3.4" fill="rgba(14,20,60,.34)"/>
<path d="M874 202 Q873 172 875 140 L885 140 Q887 172 886 202 Q880 204 874 202 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M881 142 Q883 172 884 200" fill="none" stroke="#352c44" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M875 188 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875 177 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875 166 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="880" cy="136" r="5.6" fill="#b4c2dc" stroke="#2b1a10" stroke-width="2"/>
<circle cx="878.2" cy="135" r="0.9" fill="#2b1a10"/>
<circle cx="881.8" cy="135" r="0.9" fill="#2b1a10"/>
<path d="M878 138.4 q2 1.4 4 0" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 142 Q876 137 877.2 137.6 Q881.4 136.1 883 138.2 Q890 139.1 889 142 Q881 145 884 142 Q874 145.5 879 143 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="883" cy="265" rx="12" ry="3.4" fill="rgba(14,20,60,.34)"/>
<path d="M874 264 Q873 234 875 202 L885 202 Q887 234 886 264 Q880 266 874 264 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M881 204 Q883 234 884 262" fill="none" stroke="#352c44" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M875 250 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875 239 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875 228 q2.5 -3 5 0 q2.5 3 5 0" fill="none" stroke="#3a4d6d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="880" cy="198" r="5.6" fill="#b4c2dc" stroke="#2b1a10" stroke-width="2"/>
<circle cx="878.2" cy="197" r="0.9" fill="#2b1a10"/>
<circle cx="881.8" cy="197" r="0.9" fill="#2b1a10"/>
<path d="M878 200.4 q2 1.4 4 0" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M871 204 Q876 199 877.2 199.6 Q881.4 198.1 883 200.2 Q890 201.1 889 204 Q881 207 884 204 Q874 207.5 879 205 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M880 138 Q880 150 880 156" fill="none" stroke="#2b1a10" stroke-width="0" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M880 142Q885 147.1 890 150Q898 154.5 906 156Q914 154.5 922 150Q930 147.5 938 142" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M882 146.5 L888 146.5 L885 154 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M895 153.7 L901 153.7 L898 161.2 Z" fill="#44659a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M911 153.7 L917 153.7 L914 161.2 Z" fill="#b4c2dc" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M927 146.8 L933 146.8 L930 154.3 Z" fill="#69558c" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M866 272 V244" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866 272 V244" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M860 250 L884 247 L888 254 L884 260 L860 262 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M867.7 254 L865.2 251.9 L865.8 254 L865.2 256.1 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M867 254 Q870.8 251.1 875.7 253 Q877.6 254 875.7 255 Q870.8 256.9 867 254 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M870.8 253 Q873.2 252.1 875.1 253.1" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="875.7" cy="253.6" r="0.4" fill="#2b1a10"/>
<ellipse cx="415.3" cy="4.4" rx="20.2" ry="5.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="405.8" cy="3.4" rx="24.1" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="394.9" y="-16.3" width="9.8" height="19.7" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M399.3 -62.2L423.3 -14.1H375.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M399.3 -62.2L411.3 -38.2Q405.3 -42.6 399.3 -37.1Q393.3 -42.6 387.2 -38.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M399.3 -81.9L419 -40.4H379.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M399.3 -81.9L412.2 -54.6Q405.7 -59 399.3 -53.5Q392.8 -59 386.4 -54.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M399.3 -95L413.5 -62.2H385.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M399.3 -95L405.9 -79.7Q402.6 -84.1 399.3 -78.6Q396 -84.1 392.6 -79.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="-204.3" cy="5.2" rx="19" ry="4.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-213.3" cy="4.2" rx="22.6" ry="5.1" fill="rgba(20,30,40,.35)"/><rect x="-223.5" y="-14.2" width="9.2" height="18.5" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M-219.4 -57.3L-196.8 -12.2H-242Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-219.4 -57.3L-208.1 -34.7Q-213.8 -38.8 -219.4 -33.7Q-225.1 -38.8 -230.7 -34.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-219.4 -75.8L-200.9 -36.8H-237.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-219.4 -75.8L-207.3 -50.1Q-213.4 -54.2 -219.4 -49.1Q-225.5 -54.2 -231.5 -50.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-219.4 -88.1L-206.1 -57.3H-232.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-219.4 -88.1L-213.2 -73.7Q-216.3 -77.8 -219.4 -72.7Q-222.5 -77.8 -225.7 -73.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="328.9" cy="5.9" rx="20.1" ry="5.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="319.4" cy="4.9" rx="24" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="308.5" y="-14.7" width="9.8" height="19.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M312.9 -60.5L336.8 -12.6H288.9Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M312.9 -60.5L324.8 -36.5Q318.9 -40.9 312.9 -35.4Q306.9 -40.9 300.9 -36.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M312.9 -80.1L332.5 -38.7H293.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M312.9 -80.1L325.7 -52.9Q319.3 -57.2 312.9 -51.8Q306.4 -57.2 300 -52.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M312.9 -93.1L327 -60.5H298.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M312.9 -93.1L319.5 -77.9Q316.1 -82.3 312.9 -76.8Q309.6 -82.3 306.2 -77.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="1103" cy="6.8" rx="18" ry="4.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1094.5" cy="5.8" rx="21.5" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="1084.8" y="-11.8" width="8.8" height="17.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M1088.7 -52.8L1110.2 -9.8H1067.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1088.7 -52.8L1099.4 -31.3Q1094.1 -35.2 1088.7 -30.3Q1083.3 -35.2 1077.9 -31.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1088.7 -70.4L1106.3 -33.3H1071.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1088.7 -70.4L1100.2 -46Q1094.4 -49.9 1088.7 -45Q1082.9 -49.9 1077.2 -46Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1088.7 -82.1L1101.4 -52.8H1076Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1088.7 -82.1L1094.6 -68.4Q1091.6 -72.3 1088.7 -67.4Q1085.8 -72.3 1082.7 -68.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="767.9" cy="6.9" rx="17.3" ry="4.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="759.8" cy="5.9" rx="20.6" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="750.4" y="-10.9" width="8.4" height="16.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M754.1 -50.3L774.8 -9.1H733.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M754.1 -50.3L764.4 -29.7Q759.3 -33.5 754.1 -28.8Q749 -33.5 743.8 -29.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M754.1 -67.2L771 -31.6H737.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M754.1 -67.2L765.2 -43.8Q759.7 -47.5 754.1 -42.8Q748.6 -47.5 743.1 -43.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M754.1 -78.5L766.3 -50.3H741.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M754.1 -78.5L759.9 -65.3Q756.9 -69.1 754.1 -64.4Q751.3 -69.1 748.4 -65.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="249.2" cy="12.2" rx="18.8" ry="4.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="240.4" cy="11.2" rx="22.4" ry="5.1" fill="rgba(20,30,40,.35)"/><rect x="230.2" y="-7.1" width="9.1" height="18.3" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M234.3 -49.7L256.6 -5H211.9Z" fill="#17263c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M234.3 -49.7L245.5 -27.4Q239.9 -31.4 234.3 -26.4Q228.7 -31.4 223.1 -27.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M234.3 -68L252.6 -29.4H216Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M234.3 -68L246.3 -42.6Q240.3 -46.7 234.3 -41.6Q228.3 -46.7 222.3 -42.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M234.3 -80.2L247.5 -49.7H221.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M234.3 -80.2L240.5 -66Q237.3 -70.1 234.3 -65Q231.2 -70.1 228.1 -66Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="378.6" cy="14.4" rx="12.6" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="372.7" cy="13.4" rx="15" ry="3.4" fill="rgba(20,30,40,.35)"/><rect x="365.9" y="1.2" width="6.1" height="12.2" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M368.6 -27.4L383.6 2.6H353.7Z" fill="#17263c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M368.6 -27.4L376.1 -12.4Q372.4 -15.1 368.6 -11.7Q364.9 -15.1 361.2 -12.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M368.6 -39.6L380.9 -13.8H356.4Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M368.6 -39.6L376.7 -22.6Q372.7 -25.3 368.6 -21.9Q364.6 -25.3 360.6 -22.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M368.6 -47.8L377.5 -27.4H359.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M368.6 -47.8L372.8 -38.2Q370.7 -41 368.6 -37.6Q366.6 -41 364.5 -38.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-321" cy="15.5" rx="13.9" ry="3.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-327.6" cy="14.5" rx="16.5" ry="3.8" fill="rgba(20,30,40,.35)"/><rect x="-335.1" y="1" width="6.8" height="13.5" fill="#30293e" stroke="#2b1a10" stroke-width="1.9"/><path d="M-332.1 -30.6L-315.5 2.5H-348.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-332.1 -30.6L-323.8 -14Q-327.9 -17 -332.1 -13.3Q-336.2 -17 -340.3 -14Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-332.1 -44.1L-318.5 -15.5H-345.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-332.1 -44.1L-323.2 -25.3Q-327.6 -28.3 -332.1 -24.6Q-336.5 -28.3 -340.9 -25.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-332.1 -53.1L-322.3 -30.6H-341.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-332.1 -53.1L-327.5 -42.6Q-329.8 -45.6 -332.1 -41.8Q-334.3 -45.6 -336.7 -42.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="512" cy="17.9" rx="20.3" ry="5.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="502.5" cy="16.9" rx="24.2" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="491.5" y="-2.9" width="9.9" height="19.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M495.9 -49L520 -0.7H471.7Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M495.9 -49L507.9 -24.8Q501.9 -29.2 495.9 -23.7Q489.8 -29.2 483.8 -24.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M495.9 -68.8L515.6 -27H476.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M495.9 -68.8L508.8 -41.3Q502.3 -45.7 495.9 -40.2Q489.4 -45.7 482.9 -41.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M495.9 -81.9L510.1 -49H481.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M495.9 -81.9L502.6 -66.6Q499.2 -71 495.9 -65.5Q492.6 -71 489.2 -66.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="1195.8" cy="19.5" rx="13.1" ry="3.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1192.8" cy="18.5" rx="11.2" ry="2.6" fill="rgba(30,20,50,.3)"/><path d="M1180.1 17.8L1182.4 8.8L1189.8 3.6L1198.8 5.8L1202.5 14L1200.3 18.5Z" fill="#546784" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M1183.1 9.6L1189.8 5.1L1191.3 10.3L1183.9 16.3Z" fill="#728bb2"/><path d="M1182.4 9.6L1189.8 3.6L1198.8 5.8L1201 11.1Q1196.5 8.8 1192.8 11.1Q1188.3 8.8 1182.4 11.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="927.8" cy="23.4" rx="15.2" ry="3.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="920.6" cy="22.4" rx="18.1" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="912.4" y="7.5" width="7.4" height="14.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M915.7 -27.1L933.8 9.2H897.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M915.7 -27.1L924.8 -9Q920.2 -12.3 915.7 -8.1Q911.1 -12.3 906.6 -9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M915.7 -42L930.5 -10.6H900.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M915.7 -42L925.4 -21.3Q920.5 -24.6 915.7 -20.5Q910.8 -24.6 906 -21.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M915.7 -51.9L926.4 -27.1H905Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M915.7 -51.9L920.7 -40.3Q918.2 -43.6 915.7 -39.5Q913.2 -43.6 910.7 -40.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="-102.7" cy="24.3" rx="19.8" ry="5.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-112" cy="23.3" rx="23.5" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="-122.7" y="4" width="9.6" height="19.3" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-118.5 -40.9L-94.9 6.2H-142Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-118.5 -40.9L-106.7 -17.4Q-112.6 -21.7 -118.5 -16.3Q-124.3 -21.7 -130.2 -17.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-118.5 -60.2L-99.2 -19.5H-137.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-118.5 -60.2L-105.8 -33.4Q-112.1 -37.7 -118.5 -32.4Q-124.8 -37.7 -131.1 -33.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-118.5 -73L-104.5 -40.9H-132.4Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-118.5 -73L-111.9 -58Q-115.2 -62.3 -118.5 -57Q-121.7 -62.3 -125 -58Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="806.1" cy="28" rx="18.3" ry="4.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="797.5" cy="27" rx="21.8" ry="5" fill="rgba(20,30,40,.35)"/><rect x="787.6" y="9.1" width="8.9" height="17.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M791.6 -32.5L813.4 11.1H769.7Z" fill="#17263c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M791.6 -32.5L802.5 -10.7Q797 -14.7 791.6 -9.7Q786.1 -14.7 780.6 -10.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M791.6 -50.4L809.4 -12.7H773.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M791.6 -50.4L803.3 -25.6Q797.4 -29.5 791.6 -24.6Q785.7 -29.5 779.9 -25.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M791.6 -62.3L804.4 -32.5H778.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M791.6 -62.3L797.6 -48.4Q794.5 -52.3 791.6 -47.4Q788.6 -52.3 785.5 -48.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="1049.9" cy="28.7" rx="15.1" ry="3.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1042.8" cy="27.7" rx="18" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="1034.6" y="13" width="7.4" height="14.7" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M1037.9 -21.3L1055.9 14.6H1019.9Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1037.9 -21.3L1046.9 -3.3Q1042.4 -6.6 1037.9 -2.5Q1033.4 -6.6 1028.9 -3.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1037.9 -36L1052.6 -5H1023.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1037.9 -36L1047.5 -15.6Q1042.7 -18.9 1037.9 -14.8Q1033.1 -18.9 1028.2 -15.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1037.9 -45.8L1048.5 -21.3H1027.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1037.9 -45.8L1042.9 -34.4Q1040.3 -37.7 1037.9 -33.6Q1035.4 -37.7 1032.9 -34.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="885.1" cy="32" rx="17.4" ry="4.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="876.9" cy="31" rx="20.8" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="867.5" y="14" width="8.5" height="17" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M871.2 -25.6L892 15.9H850.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M871.2 -25.6L881.6 -4.9Q876.4 -8.6 871.2 -3.9Q866 -8.6 860.9 -4.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M871.2 -42.6L888.2 -6.8H854.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M871.2 -42.6L882.4 -19Q876.8 -22.8 871.2 -18.1Q865.7 -22.8 860.1 -19Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M871.2 -54L883.5 -25.6H859Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M871.2 -54L877 -40.7Q874.1 -44.5 871.2 -39.8Q868.4 -44.5 865.5 -40.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-8.9" cy="35" rx="14.2" ry="3.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-15.6" cy="34" rx="16.9" ry="3.8" fill="rgba(20,30,40,.35)"/><rect x="-23.3" y="20.1" width="6.9" height="13.9" fill="#30293e" stroke="#2b1a10" stroke-width="1.9"/><path d="M-20.2 -12.2L-3.3 21.7H-37.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-20.2 -12.2L-11.7 4.8Q-15.9 1.7 -20.2 5.5Q-24.4 1.7 -28.6 4.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-20.2 -26L-6.3 3.2H-34Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-20.2 -26L-11.1 -6.8Q-15.6 -9.9 -20.2 -6Q-24.7 -9.9 -29.3 -6.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-20.2 -35.3L-10.2 -12.2H-30.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-20.2 -35.3L-15.5 -24.5Q-17.9 -27.6 -20.2 -23.7Q-22.5 -27.6 -24.9 -24.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="-184.7" cy="37.9" rx="17.1" ry="4.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-192.7" cy="36.9" rx="20.4" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="-202" y="20.2" width="8.3" height="16.7" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M-198.3 -18.7L-177.9 22.1H-218.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-198.3 -18.7L-188.1 1.7Q-193.2 -2 -198.3 2.6Q-203.3 -2 -208.4 1.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-198.3 -35.3L-181.6 -0.2H-214.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-198.3 -35.3L-187.3 -12.2Q-192.8 -15.9 -198.3 -11.3Q-203.7 -15.9 -209.2 -12.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-198.3 -46.4L-186.2 -18.7H-210.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-198.3 -46.4L-192.6 -33.5Q-195.5 -37.2 -198.3 -32.5Q-201 -37.2 -203.9 -33.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-48.7" cy="37.9" rx="19.6" ry="5.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-57.9" cy="36.9" rx="23.3" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="-68.5" y="17.8" width="9.5" height="19.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-64.2 -26.7L-40.9 20H-87.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-64.2 -26.7L-52.6 -3.4Q-58.4 -7.6 -64.2 -2.3Q-70.1 -7.6 -75.9 -3.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-64.2 -45.8L-45.2 -5.5H-83.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-64.2 -45.8L-51.7 -19.3Q-58 -23.5 -64.2 -18.2Q-70.5 -23.5 -76.8 -19.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-64.2 -58.5L-50.5 -26.7H-78Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-64.2 -58.5L-57.8 -43.7Q-61.1 -47.9 -64.2 -42.6Q-67.4 -47.9 -70.7 -43.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="315.4" cy="40.1" rx="43" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M273.8 38.1 Q270.8 12.8 286.3 -2.4 L304.3 -12.5 L322.3 2.6 L336.1 12.8 Q346.1 27.9 343.1 38.1 Q308.4 41.1 273.8 38.1 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M309.8 -10 L322.3 2.6 L336.1 12.8 Q346.1 27.9 343.1 38.1 Q322.3 40.1 301.5 38.1 Z" fill="#6399d2"/>
<path d="M294.6 38.1 L301.5 7.7 M315.4 38.1 L311.2 12.8" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M274.8 8.7 Q279.8 2.7 295.8 3.5 Q314.8 1.5 336.1 4.3 Q343.1 5.5 342.1 8.7 Q334.1 11.7 312.4 8.7 Q302.4 12.2 282.8 9.7 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M282 38.1 L283.7 44.8 L285.2 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M289.7 38.1 L291.4 44.8 L292.9 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M300.9 38.1 L302.6 43.9 L304.1 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M312.2 38.1 L313.9 41.6 L315.4 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M323.7 38.1 L325.4 43.9 L326.9 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M334.2 38.1 L335.9 43 L337.4 38.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="924.8" cy="40.3" rx="35.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M890.2 38.3 Q887.2 18.8 900.6 7.1 L915.6 -0.8 L930.6 11 L942.1 18.8 Q950.9 30.5 947.9 38.3 Q919 41.3 890.2 38.3 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M920.2 1.2 L930.6 11 L942.1 18.8 Q950.9 30.5 947.9 38.3 Q930.6 40.3 913.3 38.3 Z" fill="#6399d2"/>
<path d="M907.5 38.3 L913.3 14.9 M924.8 38.3 L921.3 18.8" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M891.2 16.1 Q896.2 10.1 908.7 10.9 Q924.2 8.9 940.9 11.7 Q947.9 12.9 946.9 16.1 Q938.9 19.1 923 16.1 Q913 19.6 899.2 17.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M895.7 38.3 L897.4 44.8 L898.9 38.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M906.1 38.3 L907.8 45.4 L909.3 38.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M917.6 38.3 L919.3 45.1 L920.8 38.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M928.7 38.3 L930.4 44.3 L931.9 38.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M939.7 38.3 L941.4 45 L942.9 38.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="661" cy="39.8" rx="16.9" ry="4.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="653" cy="38.8" rx="20.1" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="643.9" y="22.4" width="8.2" height="16.5" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M647.5 -16L667.6 24.2H627.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M647.5 -16L657.6 4.1Q652.5 0.4 647.5 5Q642.5 0.4 637.5 4.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M647.5 -32.5L664 2.2H631.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M647.5 -32.5L658.3 -9.6Q652.9 -13.3 647.5 -8.7Q642.1 -13.3 636.7 -9.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M647.5 -43.5L659.4 -16H635.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M647.5 -43.5L653.1 -30.7Q650.3 -34.3 647.5 -29.7Q644.8 -34.3 641.9 -30.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1201.5" cy="41.2" rx="33.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1168.8 39.2 Q1165.8 10.9 1178.7 -6.1 L1192.8 -17.4 L1207 -0.4 L1217.9 10.9 Q1226.3 27.9 1223.3 39.2 Q1196.1 42.2 1168.8 39.2 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1197.2 -14.6 L1207 -0.4 L1217.9 10.9 Q1226.3 27.9 1223.3 39.2 Q1207 41.2 1190.6 39.2 Z" fill="#6399d2"/>
<path d="M1185.2 39.2 L1190.6 5.2 M1201.5 39.2 L1198.3 10.9" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1169.8 6.1 Q1174.8 0.1 1186.4 0.9 Q1200.9 -1.1 1216.3 1.7 Q1223.3 2.9 1222.3 6.1 Q1214.3 9.1 1200.1 6.1 Q1190.1 9.6 1177.8 7.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1175.2 39.2 L1176.9 44.8 L1178.4 39.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1186 39.2 L1187.7 46 L1189.2 39.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1194.8 39.2 L1196.5 42.3 L1198 39.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1203 39.2 L1204.7 42.4 L1206.2 39.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1214.1 39.2 L1215.8 46.7 L1217.3 39.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1128.7" cy="40.4" rx="14.7" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1121.8" cy="39.4" rx="17.5" ry="4" fill="rgba(20,30,40,.35)"/><rect x="1113.8" y="25.1" width="7.1" height="14.3" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M1117 -8.2L1134.5 26.7H1099.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1117 -8.2L1125.7 9.3Q1121.4 6.1 1117 10.1Q1112.6 6.1 1108.3 9.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1117 -22.5L1131.3 7.7H1102.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1117 -22.5L1126.4 -2.6Q1121.7 -5.8 1117 -1.8Q1112.3 -5.8 1107.6 -2.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1117 -32L1127.3 -8.2H1106.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1117 -32L1121.8 -20.9Q1119.4 -24.1 1117 -20.1Q1114.6 -24.1 1112.2 -20.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="12" cy="41.7" rx="37.7" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-24.5 39.7 Q-27.5 19 -13.6 6.6 L2.2 -1.7 L18 10.8 L30.2 19 Q39.3 31.5 36.3 39.7 Q5.9 42.7 -24.5 39.7 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M7.1 0.4 L18 10.8 L30.2 19 Q39.3 31.5 36.3 39.7 Q18 41.7 -0.2 39.7 Z" fill="#6399d2"/>
<path d="M-6.3 39.7 L-0.2 14.9 M12 39.7 L8.3 19" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-23.5 16.1 Q-18.5 10.1 -5.1 10.9 Q11.4 8.9 29.3 11.7 Q36.3 12.9 35.3 16.1 Q27.3 19.1 9.9 16.1 Q-0.1 19.6 -15.5 17.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-17.5 39.7 L-15.8 42.8 L-14.3 39.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-6.1 39.7 L-4.4 43.7 L-2.9 39.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M4.5 39.7 L6.2 43.1 L7.7 39.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M13.9 39.7 L15.6 47.2 L17.1 39.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M27.7 39.7 L29.4 43.8 L30.9 39.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="980.6" cy="42" rx="43.1" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M938.9 40 Q935.9 16.3 951.4 2.1 L969.5 -7.4 L987.5 6.8 L1001.4 16.3 Q1011.4 30.5 1008.4 40 Q973.6 43 938.9 40 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M975 -5 L987.5 6.8 L1001.4 16.3 Q1011.4 30.5 1008.4 40 Q987.5 42 966.7 40 Z" fill="#6399d2"/>
<path d="M959.7 40 L966.7 11.6 M980.6 40 L976.4 16.3" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M939.9 12.6 Q944.9 6.6 960.9 7.4 Q980 5.4 1001.4 8.2 Q1008.4 9.4 1007.4 12.6 Q999.4 15.6 977.6 12.6 Q967.6 16.1 947.9 13.6 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M946.3 40 L948 45.6 L949.5 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M957 40 L958.7 46.3 L960.2 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M966.1 40 L967.8 45.3 L969.3 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M977 40 L978.7 46.7 L980.2 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M988.1 40 L989.8 47.2 L991.3 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M997.4 40 L999.1 46.8 L1000.6 40 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="458.3" cy="42.2" rx="43.3" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M416.4 40.2 Q413.4 17.3 428.9 3.6 L447.1 -5.6 L465.3 8.1 L479.3 17.3 Q489.3 31 486.3 40.2 Q451.3 43.2 416.4 40.2 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M452.7 -3.3 L465.3 8.1 L479.3 17.3 Q489.3 31 486.3 40.2 Q465.3 42.2 444.3 40.2 Z" fill="#6399d2"/>
<path d="M437.3 40.2 L444.3 12.7 M458.3 40.2 L454.1 17.3" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M417.4 13.8 Q422.4 7.8 438.5 8.6 Q457.7 6.6 479.3 9.4 Q486.3 10.6 485.3 13.8 Q477.3 16.8 455.3 13.8 Q445.3 17.3 425.4 14.8 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M423.2 40.2 L424.9 47.7 L426.4 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M433.8 40.2 L435.5 47.5 L437 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M444.4 40.2 L446.1 43.7 L447.6 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M455.7 40.2 L457.4 46.1 L458.9 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M466 40.2 L467.7 43.3 L469.2 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M475.3 40.2 L477 43.4 L478.5 40.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-32.8" cy="42.3" rx="63.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-94.5 40.3 Q-97.5 21.6 -76 10.3 L-49.3 2.8 L-22.5 14.1 L-2 21.6 Q11.3 32.8 8.3 40.3 Q-43.1 43.3 -94.5 40.3 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-41 4.7 L-22.5 14.1 L-2 21.6 Q11.3 32.8 8.3 40.3 Q-22.5 42.3 -53.4 40.3 Z" fill="#6399d2"/>
<path d="M-63.7 40.3 L-53.4 17.8 M-32.8 40.3 L-39 21.6" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-93.5 19.1 Q-88.5 13.1 -62.5 13.9 Q-33.4 11.9 1.3 14.7 Q8.3 15.9 7.3 19.1 Q-0.7 22.1 -39.1 19.1 Q-49.1 22.6 -85.5 20.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-86.4 40.3 L-84.7 46.8 L-83.2 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-78.1 40.3 L-76.4 43.3 L-74.9 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-65.6 40.3 L-63.9 44.7 L-62.4 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-56.8 40.3 L-55.1 45 L-53.6 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-45.5 40.3 L-43.8 46.2 L-42.3 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-32.5 40.3 L-30.8 45.1 L-29.3 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-22.6 40.3 L-20.9 46.1 L-19.4 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-13.2 40.3 L-11.5 45.5 L-10 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-2.3 40.3 L-0.6 46.4 L0.9 40.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="582" cy="43" rx="42.7" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M540.7 41 Q537.7 13.1 553.1 -3.6 L571 -14.8 L588.9 1.9 L602.7 13.1 Q612.6 29.8 609.6 41 Q575.1 44 540.7 41 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M576.5 -12 L588.9 1.9 L602.7 13.1 Q612.6 29.8 609.6 41 Q588.9 43 568.2 41 Z" fill="#6399d2"/>
<path d="M561.4 41 L568.2 7.5 M582 41 L577.9 13.1" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M541.7 8.4 Q546.7 2.4 562.6 3.2 Q581.4 1.2 602.6 4 Q609.6 5.2 608.6 8.4 Q600.6 11.4 579.1 8.4 Q569.1 11.9 549.7 9.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M546.5 41 L548.2 44.7 L549.7 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M558.7 41 L560.4 45.2 L561.9 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M567.9 41 L569.6 45.4 L571.1 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M579.4 41 L581.1 46.3 L582.6 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M589.1 41 L590.8 46 L592.3 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M598.5 41 L600.2 45.6 L601.7 41 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="524.4" cy="43.1" rx="59.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M466.5 41.1 Q463.5 17.7 483.9 3.7 L508.9 -5.6 L534 8.4 L553.3 17.7 Q565.9 31.8 562.9 41.1 Q514.7 44.1 466.5 41.1 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M516.7 -3.3 L534 8.4 L553.3 17.7 Q565.9 31.8 562.9 41.1 Q534 43.1 505.1 41.1 Z" fill="#6399d2"/>
<path d="M495.5 41.1 L505.1 13.1 M524.4 41.1 L518.6 17.7" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M467.5 14.1 Q472.5 8.1 496.7 8.9 Q523.8 6.9 555.9 9.7 Q562.9 10.9 561.9 14.1 Q553.9 17.1 518.7 14.1 Q508.7 17.6 475.5 15.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M472.6 41.1 L474.3 46.5 L475.8 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M484.1 41.1 L485.8 47.5 L487.3 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M495.2 41.1 L496.9 45.9 L498.4 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M508.1 41.1 L509.8 48.7 L511.3 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M518 41.1 L519.7 46.8 L521.2 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M531.7 41.1 L533.4 46.9 L534.9 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M541.8 41.1 L543.5 45.5 L545 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M551.3 41.1 L553 45.2 L554.5 41.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="272.8" cy="43.2" rx="52.9" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M221.6 41.2 Q218.6 15.5 237 0.2 L259.1 -10.1 L281.3 5.3 L298.3 15.5 Q309.9 30.9 306.9 41.2 Q264.2 44.2 221.6 41.2 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M265.9 -7.5 L281.3 5.3 L298.3 15.5 Q309.9 30.9 306.9 41.2 Q281.3 43.2 255.7 41.2 Z" fill="#6399d2"/>
<path d="M247.2 41.2 L255.7 10.4 M272.8 41.2 L267.6 15.5" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M222.6 11.4 Q227.6 5.4 248.4 6.2 Q272.2 4.2 299.9 7 Q306.9 8.2 305.9 11.4 Q297.9 14.4 268.2 11.4 Q258.2 14.9 230.6 12.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M229.2 41.2 L230.9 46.9 L232.4 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M239 41.2 L240.7 45.2 L242.2 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M250 41.2 L251.7 45 L253.2 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M262.5 41.2 L264.2 48 L265.7 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M272.7 41.2 L274.4 47.1 L275.9 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M284.5 41.2 L286.2 48.2 L287.7 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M297.3 41.2 L299 46 L300.5 41.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-95.3" cy="43.3" rx="37.5" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-131.6 41.3 Q-134.6 22.4 -120.7 11 L-105 3.4 L-89.2 14.8 L-77.1 22.4 Q-68.1 33.7 -71.1 41.3 Q-101.3 44.3 -131.6 41.3 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-100.1 5.3 L-89.2 14.8 L-77.1 22.4 Q-68.1 33.7 -71.1 41.3 Q-89.2 43.3 -107.4 41.3 Z" fill="#6399d2"/>
<path d="M-113.4 41.3 L-107.4 18.6 M-95.3 41.3 L-98.9 22.4" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-130.6 19.8 Q-125.6 13.8 -112.2 14.6 Q-95.9 12.6 -78.1 15.4 Q-71.1 16.6 -72.1 19.8 Q-80.1 22.8 -97.3 19.8 Q-107.3 23.3 -122.6 20.8 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-125.4 41.3 L-123.7 45.9 L-122.2 41.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-114.3 41.3 L-112.6 47.1 L-111.1 41.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-103.4 41.3 L-101.7 45.3 L-100.2 41.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-92.5 41.3 L-90.8 47.9 L-89.3 41.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-81.8 41.3 L-80.1 48.4 L-78.6 41.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-135.4" cy="43.4" rx="48.9" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-182.7 41.4 Q-185.7 14.4 -168.5 -1.8 L-148 -12.5 L-127.5 3.6 L-111.7 14.4 Q-100.9 30.6 -103.9 41.4 Q-143.3 44.4 -182.7 41.4 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-141.7 -9.9 L-127.5 3.6 L-111.7 14.4 Q-100.9 30.6 -103.9 41.4 Q-127.5 43.4 -151.1 41.4 Z" fill="#6399d2"/>
<path d="M-159 41.4 L-151.1 9 M-135.4 41.4 L-140.1 14.4" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-181.7 9.9 Q-176.7 3.9 -157.8 4.7 Q-136 2.7 -110.9 5.5 Q-103.9 6.7 -104.9 9.9 Q-112.9 12.9 -139.3 9.9 Q-149.3 13.4 -173.7 10.9 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-175.4 41.4 L-173.7 46.5 L-172.2 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-165.2 41.4 L-163.5 48.6 L-162 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-155.7 41.4 L-154 45.2 L-152.5 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-144.6 41.4 L-142.9 46.5 L-141.4 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-134.5 41.4 L-132.8 44.8 L-131.3 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-124.1 41.4 L-122.4 49 L-120.9 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-113.7 41.4 L-112 45.1 L-110.5 41.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1033.3" cy="43.6" rx="52.7" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M982.4 41.6 Q979.4 22.9 997.7 11.7 L1019.7 4.2 L1041.8 15.4 L1058.8 22.9 Q1070.3 34.1 1067.3 41.6 Q1024.8 44.6 982.4 41.6 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1026.5 6 L1041.8 15.4 L1058.8 22.9 Q1070.3 34.1 1067.3 41.6 Q1041.8 43.6 1016.3 41.6 Z" fill="#6399d2"/>
<path d="M1007.8 41.6 L1016.3 19.1 M1033.3 41.6 L1028.2 22.9" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M983.4 20.4 Q988.4 14.4 1009 15.2 Q1032.7 13.2 1060.3 16 Q1067.3 17.2 1066.3 20.4 Q1058.3 23.4 1028.8 20.4 Q1018.8 23.9 991.4 21.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M990.9 41.6 L992.6 47.4 L994.1 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1000.4 41.6 L1002.1 47.7 L1003.6 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1010.8 41.6 L1012.5 46.1 L1014 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1023.4 41.6 L1025.1 45.3 L1026.6 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1034.4 41.6 L1036.1 46.5 L1037.6 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1047 41.6 L1048.7 45.4 L1050.2 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1058.7 41.6 L1060.4 45 L1061.9 41.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="55.7" cy="43.8" rx="58.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-1.2 41.8 Q-4.2 17 15.9 2.2 L40.5 -7.7 L65.1 7.1 L84.1 17 Q96.6 31.9 93.6 41.8 Q46.2 44.8 -1.2 41.8 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M48.1 -5.3 L65.1 7.1 L84.1 17 Q96.6 31.9 93.6 41.8 Q65.1 43.8 36.7 41.8 Z" fill="#6399d2"/>
<path d="M27.2 41.8 L36.7 12.1 M55.7 41.8 L50 17" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-0.2 13.1 Q4.8 7.1 28.4 7.9 Q55.1 5.9 86.6 8.7 Q93.6 9.9 92.6 13.1 Q84.6 16.1 50.2 13.1 Q40.2 16.6 7.8 14.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M4.5 41.8 L6.2 49.2 L7.7 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M16.8 41.8 L18.5 48.6 L20 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M27.2 41.8 L28.9 46.1 L30.4 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M39.5 41.8 L41.2 44.8 L42.7 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M51 41.8 L52.7 48.4 L54.2 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M61.3 41.8 L63 45.8 L64.5 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M72.9 41.8 L74.6 49.4 L76.1 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M82.7 41.8 L84.4 48.1 L85.9 41.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="388" cy="43.9" rx="37.4" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M351.8 41.9 Q348.8 12.1 362.6 -5.7 L378.3 -17.7 L394 0.2 L406.1 12.1 Q415.1 30 412.1 41.9 Q381.9 44.9 351.8 41.9 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M383.1 -14.7 L394 0.2 L406.1 12.1 Q415.1 30 412.1 41.9 Q394 43.9 375.9 41.9 Z" fill="#6399d2"/>
<path d="M369.9 41.9 L375.9 6.2 M388 41.9 L384.3 12.1" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M352.8 7 Q357.8 1 371.1 1.8 Q387.4 -0.2 405.1 2.6 Q412.1 3.8 411.1 7 Q403.1 10 385.9 7 Q375.9 10.5 360.8 8 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M360.2 41.9 L361.9 46.9 L363.4 41.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M370.4 41.9 L372.1 49.7 L373.6 41.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M380.4 41.9 L382.1 47.9 L383.6 41.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M392.4 41.9 L394.1 47 L395.6 41.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M401 41.9 L402.7 45.7 L404.2 41.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="699" cy="44.2" rx="58.5" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M642.4 42.2 Q639.4 17.5 659.3 2.7 L683.9 -7.1 L708.4 7.7 L727.3 17.5 Q739.8 32.3 736.8 42.2 Q689.6 45.2 642.4 42.2 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M691.4 -4.7 L708.4 7.7 L727.3 17.5 Q739.8 32.3 736.8 42.2 Q708.4 44.2 680.1 42.2 Z" fill="#6399d2"/>
<path d="M670.7 42.2 L680.1 12.6 M699 42.2 L693.3 17.5" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M643.4 13.6 Q648.4 7.6 671.9 8.4 Q698.4 6.4 729.8 9.2 Q736.8 10.4 735.8 13.6 Q727.8 16.6 693.6 13.6 Q683.6 17.1 651.4 14.6 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M650.6 42.2 L652.3 49.3 L653.8 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M661.2 42.2 L662.9 46.7 L664.4 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M672.4 42.2 L674.1 47.9 L675.6 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M683.7 42.2 L685.4 46.8 L686.9 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M694.2 42.2 L695.9 48.4 L697.4 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M704 42.2 L705.7 45.5 L707.2 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M715.8 42.2 L717.5 47.2 L719 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M726.1 42.2 L727.8 47.2 L729.3 42.2 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1103" cy="44.7" rx="54.5" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1050.3 42.7 Q1047.3 17.7 1066.1 2.6 L1088.9 -7.4 L1111.8 7.6 L1129.3 17.7 Q1141.1 32.7 1138.1 42.7 Q1094.2 45.7 1050.3 42.7 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1095.9 -4.9 L1111.8 7.6 L1129.3 17.7 Q1141.1 32.7 1138.1 42.7 Q1111.8 44.7 1085.4 42.7 Z" fill="#6399d2"/>
<path d="M1076.6 42.7 L1085.4 12.6 M1103 42.7 L1097.7 17.7" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1051.3 13.6 Q1056.3 7.6 1077.8 8.4 Q1102.4 6.4 1131.1 9.2 Q1138.1 10.4 1137.1 13.6 Q1129.1 16.6 1098.2 13.6 Q1088.2 17.1 1059.3 14.6 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1056.8 42.7 L1058.5 48.8 L1060 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1068.8 42.7 L1070.5 47.6 L1072 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1081.7 42.7 L1083.4 47.6 L1084.9 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1091.8 42.7 L1093.5 47.6 L1095 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1104.5 42.7 L1106.2 47 L1107.7 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1117.1 42.7 L1118.8 49.3 L1120.3 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1127.7 42.7 L1129.4 47.5 L1130.9 42.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="755.4" cy="44.9" rx="44.6" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M712.3 42.9 Q709.3 18.8 725.2 4.3 L743.9 -5.4 L762.6 9.1 L777 18.8 Q787.2 33.2 784.2 42.9 Q748.2 45.9 712.3 42.9 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M749.7 -2.9 L762.6 9.1 L777 18.8 Q787.2 33.2 784.2 42.9 Q762.6 44.9 741 42.9 Z" fill="#6399d2"/>
<path d="M733.9 42.9 L741 13.9 M755.4 42.9 L751.1 18.8" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M713.3 15 Q718.3 9 735.1 9.8 Q754.8 7.8 777.2 10.6 Q784.2 11.8 783.2 15 Q775.2 18 752.2 15 Q742.2 18.5 721.3 16 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M719.2 42.9 L720.9 50.6 L722.4 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M729.5 42.9 L731.2 47.2 L732.7 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M742.4 42.9 L744.1 47.5 L745.6 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M751.2 42.9 L752.9 47.4 L754.4 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M763.5 42.9 L765.2 48.4 L766.7 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M774.5 42.9 L776.2 49.6 L777.7 42.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="637" cy="45.1" rx="44" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M594.5 43.1 Q591.5 18.9 607.2 4.4 L625.7 -5.3 L644.1 9.2 L658.3 18.9 Q668.4 33.4 665.4 43.1 Q629.9 46.1 594.5 43.1 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M631.3 -2.9 L644.1 9.2 L658.3 18.9 Q668.4 33.4 665.4 43.1 Q644.1 45.1 622.8 43.1 Z" fill="#6399d2"/>
<path d="M615.7 43.1 L622.8 14 M637 43.1 L632.8 18.9" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M595.5 15.1 Q600.5 9.1 616.9 9.9 Q636.4 7.9 658.4 10.7 Q665.4 11.9 664.4 15.1 Q656.4 18.1 633.9 15.1 Q623.9 18.6 603.5 16.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M600.9 43.1 L602.6 47.9 L604.1 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M611.4 43.1 L613.1 49.4 L614.6 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M623 43.1 L624.7 47.7 L626.2 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M633 43.1 L634.7 48.8 L636.2 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M643.2 43.1 L644.9 48.4 L646.4 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M655.5 43.1 L657.2 46.3 L658.7 43.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="359.7" cy="44.3" rx="12.9" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="353.6" cy="43.3" rx="15.3" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="346.6" y="30.7" width="6.3" height="12.6" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M349.4 1.4L364.8 32.1H334.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M349.4 1.4L357.1 16.8Q353.3 14 349.4 17.5Q345.6 14 341.8 16.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M349.4 -11.1L362 15.4H336.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M349.4 -11.1L357.7 6.3Q353.5 3.5 349.4 7Q345.3 3.5 341.2 6.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M349.4 -19.5L358.5 1.4H340.4Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M349.4 -19.5L353.7 -9.7Q351.5 -12.5 349.4 -9Q347.3 -12.5 345.2 -9.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-322.5" cy="45.6" rx="46.7" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-367.6 43.6 Q-370.6 25 -354.1 13.9 L-334.5 6.5 L-314.9 17.6 L-299.9 25 Q-289.4 36.1 -292.4 43.6 Q-330 46.6 -367.6 43.6 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-328.5 8.3 L-314.9 17.6 L-299.9 25 Q-289.4 36.1 -292.4 43.6 Q-314.9 45.6 -337.5 43.6 Z" fill="#6399d2"/>
<path d="M-345.1 43.6 L-337.5 21.3 M-322.5 43.6 L-327 25" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-366.6 22.6 Q-361.6 16.6 -343.9 17.4 Q-323.1 15.4 -299.4 18.2 Q-292.4 19.4 -293.4 22.6 Q-301.4 25.6 -326 22.6 Q-336 26.1 -358.6 23.6 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-361.6 43.6 L-359.9 50.5 L-358.4 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-349.4 43.6 L-347.7 50.6 L-346.2 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-338.4 43.6 L-336.7 50.1 L-335.2 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-326.2 43.6 L-324.5 47.9 L-323 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-315.4 43.6 L-313.7 49.6 L-312.2 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-301.4 43.6 L-299.7 48.4 L-298.2 43.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="216.7" cy="45.7" rx="52" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M166.3 43.7 Q163.3 22.1 181.4 9.1 L203.2 0.5 L225 13.5 L241.8 22.1 Q253.2 35 250.2 43.7 Q208.3 46.7 166.3 43.7 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M209.9 2.7 L225 13.5 L241.8 22.1 Q253.2 35 250.2 43.7 Q225 45.7 199.9 43.7 Z" fill="#6399d2"/>
<path d="M191.5 43.7 L199.9 17.8 M216.7 43.7 L211.6 22.1" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M167.3 18.9 Q172.3 12.9 192.7 13.7 Q216.1 11.7 243.2 14.5 Q250.2 15.7 249.2 18.9 Q241.2 21.9 212.3 18.9 Q202.3 22.4 175.3 19.9 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M172.7 43.7 L174.4 50.2 L175.9 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M185 43.7 L186.7 50.6 L188.2 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M197.1 43.7 L198.8 47.3 L200.3 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M207.2 43.7 L208.9 48.2 L210.4 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M216.9 43.7 L218.6 50.2 L220.1 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M229.8 43.7 L231.5 48.4 L233 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M239.8 43.7 L241.5 48.6 L243 43.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1244.8" cy="46.5" rx="46.1" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1200.2 44.5 Q1197.2 26.4 1213.6 15.5 L1232.9 8.2 L1252.2 19.1 L1267.1 26.4 Q1277.6 37.3 1274.6 44.5 Q1237.4 47.5 1200.2 44.5 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1238.9 10.1 L1252.2 19.1 L1267.1 26.4 Q1277.6 37.3 1274.6 44.5 Q1252.2 46.5 1229.9 44.5 Z" fill="#6399d2"/>
<path d="M1222.5 44.5 L1229.9 22.8 M1244.8 44.5 L1240.3 26.4" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1201.2 24 Q1206.2 18 1223.7 18.8 Q1244.2 16.8 1267.6 19.6 Q1274.6 20.8 1273.6 24 Q1265.6 27 1241.4 24 Q1231.4 27.5 1209.2 25 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1207.5 44.5 L1209.2 48.5 L1210.7 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1218.3 44.5 L1220 52 L1221.5 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1228.9 44.5 L1230.6 48.4 L1232.1 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1240.9 44.5 L1242.6 47.8 L1244.1 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1252.4 44.5 L1254.1 50.5 L1255.6 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1264.1 44.5 L1265.8 48.6 L1267.3 44.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-112.4" cy="45.8" rx="19.1" ry="4.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-121.4" cy="44.8" rx="22.8" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="-131.7" y="26.2" width="9.3" height="18.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M-127.6 -17.2L-104.9 28.3H-150.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-127.6 -17.2L-116.2 5.5Q-121.9 1.4 -127.6 6.6Q-133.3 1.4 -139 5.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-127.6 -35.9L-109 3.5H-146.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-127.6 -35.9L-115.4 -10Q-121.5 -14.1 -127.6 -9Q-133.7 -14.1 -139.8 -10Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-127.6 -48.3L-114.2 -17.2H-141.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-127.6 -48.3L-121.3 -33.8Q-124.5 -37.9 -127.6 -32.8Q-130.7 -37.9 -133.9 -33.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="-266.5" cy="47.1" rx="37.1" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-302.4 45.1 Q-305.4 16.3 -291.6 -0.9 L-276.1 -12.4 L-260.6 4.8 L-248.6 16.3 Q-239.6 33.6 -242.6 45.1 Q-272.5 48.1 -302.4 45.1 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-271.3 -9.5 L-260.6 4.8 L-248.6 16.3 Q-239.6 33.6 -242.6 45.1 Q-260.6 47.1 -278.5 45.1 Z" fill="#6399d2"/>
<path d="M-284.5 45.1 L-278.5 10.6 M-266.5 45.1 L-270.1 16.3" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-301.4 11.4 Q-296.4 5.4 -283.3 6.2 Q-267.1 4.2 -249.6 7 Q-242.6 8.2 -243.6 11.4 Q-251.6 14.4 -268.5 11.4 Q-278.5 14.9 -293.4 12.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-296.8 45.1 L-295.1 52.8 L-293.6 45.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-285.2 45.1 L-283.5 50.9 L-282 45.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-274.9 45.1 L-273.2 49.3 L-271.7 45.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-262.5 45.1 L-260.8 52.4 L-259.3 45.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-252.5 45.1 L-250.8 51.3 L-249.3 45.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-198.6" cy="47.3" rx="35.2" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M-232.7 45.3 Q-235.7 24.9 -222.5 12.7 L-207.7 4.6 L-192.9 16.8 L-181.6 24.9 Q-172.9 37.1 -175.9 45.3 Q-204.3 48.3 -232.7 45.3 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-203.1 6.6 L-192.9 16.8 L-181.6 24.9 Q-172.9 37.1 -175.9 45.3 Q-192.9 47.3 -210 45.3 Z" fill="#6399d2"/>
<path d="M-215.6 45.3 L-210 20.9 M-198.6 45.3 L-202 24.9" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-231.7 22 Q-226.7 16 -214.4 16.8 Q-199.2 14.8 -182.9 17.6 Q-175.9 18.8 -176.9 22 Q-184.9 25 -200.3 22 Q-210.3 25.5 -223.7 23 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-225 45.3 L-223.3 51.1 L-221.8 45.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-215.7 45.3 L-214 50.3 L-212.5 45.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-206.7 45.3 L-205 50.8 L-203.5 45.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-195.4 45.3 L-193.7 49.9 L-192.2 45.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-186.3 45.3 L-184.6 49.9 L-183.1 45.3 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1155.1" cy="47.9" rx="58.5" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1098.4 45.9 Q1095.4 21.1 1115.4 6.2 L1140 -3.8 L1164.5 11.2 L1183.4 21.1 Q1195.8 36 1192.8 45.9 Q1145.6 48.9 1098.4 45.9 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1147.5 -1.3 L1164.5 11.2 L1183.4 21.1 Q1195.8 36 1192.8 45.9 Q1164.5 47.9 1136.2 45.9 Z" fill="#6399d2"/>
<path d="M1126.8 45.9 L1136.2 16.1 M1155.1 45.9 L1149.4 21.1" fill="none" stroke="#dbe8ff" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1099.4 17.1 Q1104.4 11.1 1128 11.9 Q1154.5 9.9 1185.8 12.7 Q1192.8 13.9 1191.8 17.1 Q1183.8 20.1 1149.6 17.1 Q1139.6 20.6 1107.4 18.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1106.3 45.9 L1108 52.2 L1109.5 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1116.3 45.9 L1118 53.6 L1119.5 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1127 45.9 L1128.7 53.3 L1130.2 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1138.4 45.9 L1140.1 52.4 L1141.6 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1148.7 45.9 L1150.4 50.4 L1151.9 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1159.9 45.9 L1161.6 50.8 L1163.1 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1172.9 45.9 L1174.6 51.8 L1176.1 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1182.4 45.9 L1184.1 50.2 L1185.6 45.9 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-265.2" cy="47.3" rx="14.7" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-272.1" cy="46.3" rx="17.5" ry="4" fill="rgba(20,30,40,.35)"/><rect x="-280" y="31.9" width="7.2" height="14.3" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M-276.9 -1.5L-259.4 33.5H-294.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-276.9 -1.5L-268.1 16Q-272.5 12.8 -276.9 16.8Q-281.2 12.8 -285.6 16Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-276.9 -15.8L-262.5 14.4H-291.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-276.9 -15.8L-267.5 4.1Q-272.2 0.9 -276.9 4.9Q-281.6 0.9 -286.3 4.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-276.9 -25.4L-266.5 -1.5H-287.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-276.9 -25.4L-272 -14.2Q-274.5 -17.4 -276.9 -13.4Q-279.3 -17.4 -281.7 -14.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="1250" cy="49" rx="14.4" ry="3.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1247" cy="48" rx="12.4" ry="2.9" fill="rgba(30,20,50,.3)"/><path d="M1233 47.2L1235.5 37.3L1243.7 31.6L1253.6 34L1257.7 43.1L1255.3 48Z" fill="#546784" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M1236.3 38.2L1243.7 33.2L1245.4 39L1237.2 45.6Z" fill="#728bb2"/><path d="M1235.5 38.2L1243.7 31.6L1253.6 34L1256.1 39.8Q1251.2 37.3 1247 39.8Q1242.1 37.3 1235.5 40.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="970.4" cy="52" rx="14.7" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="963.4" cy="51" rx="17.5" ry="4" fill="rgba(20,30,40,.35)"/><rect x="955.5" y="36.6" width="7.2" height="14.3" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M958.7 3.2L976.2 38.2H941.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M958.7 3.2L967.4 20.7Q963 17.6 958.7 21.5Q954.3 17.6 949.9 20.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M958.7 -11.1L973 19.1H944.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M958.7 -11.1L968.1 8.8Q963.4 5.6 958.7 9.6Q954 5.6 949.3 8.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M958.7 -20.6L969 3.2H948.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M958.7 -20.6L963.5 -9.5Q961 -12.7 958.7 -8.7Q956.3 -12.7 953.8 -9.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="-24.6" cy="55.7" rx="13.1" ry="3.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-30.8" cy="54.7" rx="15.6" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="-37.9" y="42" width="6.4" height="12.7" fill="#30293e" stroke="#2b1a10" stroke-width="1.8"/><path d="M-35 12.3L-19.5 43.4H-50.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-35 12.3L-27.2 27.8Q-31.1 25 -35 28.5Q-38.9 25 -42.8 27.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-35 -0.5L-22.3 26.4H-47.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-35 -0.5L-26.7 17.2Q-30.8 14.4 -35 17.9Q-39.2 14.4 -43.4 17.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-35 -9L-25.8 12.3H-44.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-35 -9L-30.7 0.9Q-32.9 -1.9 -35 1.6Q-37.1 -1.9 -39.3 0.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-238" cy="56.9" rx="19.3" ry="5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-247.1" cy="55.9" rx="22.9" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="-257.5" y="37.2" width="9.4" height="18.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M-253.4 -6.6L-230.4 39.3H-276.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-253.4 -6.6L-241.9 16.3Q-247.6 12.2 -253.4 17.4Q-259.1 12.2 -264.8 16.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-253.4 -25.4L-234.6 14.2H-272.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-253.4 -25.4L-241.1 0.7Q-247.2 -3.5 -253.4 1.7Q-259.5 -3.5 -265.7 0.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-253.4 -37.9L-239.8 -6.6H-266.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M-253.4 -37.9L-247 -23.3Q-250.2 -27.4 -253.4 -22.2Q-256.5 -27.4 -259.7 -23.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="18.8" cy="60" rx="19.1" ry="4.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="9.8" cy="59" rx="22.7" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="-0.5" y="40.4" width="9.3" height="18.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M3.6 -3L26.3 42.5H-19.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M3.6 -3L15 19.8Q9.3 15.6 3.6 20.8Q-2.1 15.6 -7.7 19.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M3.6 -21.5L22.2 17.7H-15Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M3.6 -21.5L15.8 4.3Q9.7 0.1 3.6 5.3Q-2.5 0.1 -8.6 4.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M3.6 -33.9L17 -3H-9.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M3.6 -33.9L9.9 -19.5Q6.7 -23.6 3.6 -18.4Q0.5 -23.6 -2.7 -19.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="1180.5" cy="71.6" rx="16.5" ry="4.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1172.7" cy="70.6" rx="19.7" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="1163.7" y="54.5" width="8.1" height="16.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1167.3 16.9L1187 56.3H1147.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1167.3 16.9L1177.2 36.6Q1172.2 33 1167.3 37.5Q1162.4 33 1157.5 36.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M1167.3 0.8L1183.4 34.8H1151.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1167.3 0.8L1177.9 23.2Q1172.6 19.6 1167.3 24.1Q1162 19.6 1156.7 23.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M1167.3 -10L1178.9 16.9H1155.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1167.3 -10L1172.8 2.6Q1170 -1 1167.3 3.5Q1164.6 -1 1161.8 2.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1110.5" cy="72.5" rx="16.7" ry="4.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1102.6" cy="71.5" rx="19.9" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="1093.6" y="55.2" width="8.1" height="16.3" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1097.2 17.2L1117.1 57H1077.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1097.2 17.2L1107.2 37.1Q1102.2 33.4 1097.2 38Q1092.2 33.4 1087.2 37.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M1097.2 0.9L1113.5 35.3H1080.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1097.2 0.9L1107.9 23.5Q1102.5 19.9 1097.2 24.4Q1091.9 19.9 1086.5 23.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M1097.2 -10L1109 17.2H1085.4Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1097.2 -10L1102.7 2.7Q1099.9 -1 1097.2 3.6Q1094.5 -1 1091.7 2.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-316.8" cy="78.5" rx="14.1" ry="3.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-323.4" cy="77.5" rx="16.8" ry="3.8" fill="rgba(20,30,40,.35)"/><rect x="-331" y="63.7" width="6.9" height="13.7" fill="#30293e" stroke="#2b1a10" stroke-width="1.9"/><path d="M-328 31.7L-311.2 65.3H-344.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-328 31.7L-319.6 48.5Q-323.8 45.4 -328 49.2Q-332.2 45.4 -336.4 48.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-328 18L-314.3 46.9H-341.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-328 18L-319 37Q-323.5 34 -328 37.8Q-332.5 34 -337 37Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-328 8.8L-318.1 31.7H-337.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-328 8.8L-323.3 19.5Q-325.7 16.4 -328 20.2Q-330.3 16.4 -332.6 19.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="-170.7" cy="85.6" rx="17.5" ry="4.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-179" cy="84.6" rx="20.8" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="-188.4" y="67.5" width="8.5" height="17" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-184.7 27.7L-163.8 69.4H-205.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-184.7 27.7L-174.2 48.6Q-179.4 44.8 -184.7 49.5Q-189.9 44.8 -195.1 48.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-184.7 10.7L-167.6 46.7H-201.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-184.7 10.7L-173.5 34.4Q-179.1 30.6 -184.7 35.3Q-190.2 30.6 -195.8 34.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-184.7 -0.7L-172.3 27.7H-197Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-184.7 -0.7L-178.9 12.6Q-181.8 8.8 -184.7 13.5Q-187.5 8.8 -190.4 12.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-232.3" cy="86.3" rx="14.9" ry="3.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-239.3" cy="85.3" rx="17.7" ry="4" fill="rgba(20,30,40,.35)"/><rect x="-247.4" y="70.8" width="7.3" height="14.5" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M-244.2 36.9L-226.4 72.4H-261.9Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-244.2 36.9L-235.3 54.6Q-239.7 51.4 -244.2 55.4Q-248.6 51.4 -253 54.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-244.2 22.4L-229.7 53H-258.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-244.2 22.4L-234.7 42.5Q-239.4 39.3 -244.2 43.3Q-248.9 39.3 -253.7 42.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-244.2 12.7L-233.7 36.9H-254.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-244.2 12.7L-239.3 24Q-241.8 20.8 -244.2 24.8Q-246.6 20.8 -249.1 24Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="1132.5" cy="86.5" rx="19.1" ry="5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1123.5" cy="85.5" rx="22.8" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="1113.1" y="66.8" width="9.3" height="18.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M1117.3 23.3L1140.1 68.9H1094.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1117.3 23.3L1128.7 46.1Q1123 42 1117.3 47.1Q1111.6 42 1105.9 46.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M1117.3 4.7L1135.9 44H1098.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1117.3 4.7L1129.5 30.6Q1123.4 26.4 1117.3 31.6Q1111.2 26.4 1105.1 30.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M1117.3 -7.8L1130.8 23.3H1103.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1117.3 -7.8L1123.6 6.7Q1120.4 2.6 1117.3 7.8Q1114.2 2.6 1111 6.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="1247.3" cy="88.5" rx="20.3" ry="5.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1237.7" cy="87.5" rx="24.2" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="1226.7" y="67.7" width="9.9" height="19.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1231.1 21.5L1255.3 69.9H1206.9Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1231.1 21.5L1243.2 45.7Q1237.2 41.3 1231.1 46.8Q1225.1 41.3 1219 45.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M1231.1 1.7L1250.9 43.5H1211.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1231.1 1.7L1244.1 29.2Q1237.6 24.8 1231.1 30.3Q1224.7 24.8 1218.2 29.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M1231.1 -11.5L1245.4 21.5H1216.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1231.1 -11.5L1237.9 3.9Q1234.4 -0.5 1231.1 5Q1227.8 -0.5 1224.4 3.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="-313.5" cy="100.2" rx="16.4" ry="4.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-321.3" cy="99.2" rx="19.5" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-330.1" y="83.3" width="8" height="16" fill="#30293e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-326.6 46L-307 85H-346.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-326.6 46L-316.8 65.5Q-321.7 62 -326.6 66.4Q-331.5 62 -336.3 65.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-326.6 30L-310.6 63.7H-342.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-326.6 30L-316.1 52.2Q-321.3 48.6 -326.6 53.1Q-331.8 48.6 -337.1 52.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-326.6 19.3L-315 46H-338.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-326.6 19.3L-321.2 31.8Q-323.9 28.2 -326.6 32.7Q-329.2 28.2 -332 31.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-192" cy="100.2" rx="12.8" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-198" cy="99.2" rx="15.2" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="-204.9" y="86.8" width="6.2" height="12.4" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M-202.1 57.8L-186.9 88.2H-217.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-202.1 57.8L-194.5 73Q-198.3 70.2 -202.1 73.7Q-205.9 70.2 -209.7 73Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-202.1 45.4L-189.7 71.6H-214.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-202.1 45.4L-194 62.6Q-198.1 59.9 -202.1 63.3Q-206.2 59.9 -210.3 62.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-202.1 37.1L-193.1 57.8H-211.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-202.1 37.1L-197.9 46.8Q-200.1 44 -202.1 47.5Q-204.2 44 -206.3 46.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-4.5" cy="102.6" rx="19.8" ry="5.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-13.8" cy="101.6" rx="23.5" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="-24.5" y="82.4" width="9.6" height="19.3" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-20.3 37.4L3.3 84.5H-43.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 37.4L-8.5 61Q-14.4 56.7 -20.3 62Q-26.1 56.7 -32 61Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-20.3 18.2L-1 58.8H-39.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 18.2L-7.6 44.9Q-13.9 40.7 -20.3 46Q-26.6 40.7 -32.9 44.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-20.3 5.3L-6.4 37.4H-34.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-20.3 5.3L-13.7 20.3Q-17.1 16 -20.3 21.4Q-23.5 16 -26.8 20.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="-74.2" cy="106" rx="13.7" ry="3.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-80.7" cy="105" rx="16.3" ry="3.7" fill="rgba(20,30,40,.35)"/><rect x="-88.1" y="91.6" width="6.7" height="13.3" fill="#30293e" stroke="#2b1a10" stroke-width="1.9"/><path d="M-85.1 60.5L-68.8 93.1H-101.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-85.1 60.5L-77 76.8Q-81.1 73.8 -85.1 77.5Q-89.2 73.8 -93.3 76.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-85.1 47.2L-71.8 75.3H-98.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-85.1 47.2L-76.4 65.7Q-80.8 62.7 -85.1 66.4Q-89.5 62.7 -93.9 65.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-85.1 38.3L-75.5 60.5H-94.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-85.1 38.3L-80.6 48.6Q-82.9 45.7 -85.1 49.4Q-87.4 45.7 -89.7 48.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="-128.9" cy="118" rx="17.7" ry="4.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-137.3" cy="117" rx="21.1" ry="4.8" fill="rgba(20,30,40,.35)"/><rect x="-146.9" y="99.7" width="8.6" height="17.3" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-143 59.4L-121.9 101.6H-164.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-143 59.4L-132.5 80.5Q-137.7 76.7 -143 81.5Q-148.3 76.7 -153.6 80.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-143 42.2L-125.8 78.6H-160.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-143 42.2L-131.7 66.1Q-137.4 62.3 -143 67.1Q-148.7 62.3 -154.3 66.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-143 30.6L-130.5 59.4H-155.5Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-143 30.6L-137.2 44.1Q-140.1 40.2 -143 45Q-145.9 40.2 -148.9 44.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-202.6" cy="124.8" rx="16.9" ry="4.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-210.5" cy="123.8" rx="20.1" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="-219.7" y="107.3" width="8.2" height="16.4" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M-216 69L-195.9 109.1H-236.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-216 69L-206 89.1Q-211 85.4 -216 90Q-221 85.4 -226.1 89.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-216 52.5L-199.6 87.2H-232.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-216 52.5L-205.2 75.4Q-210.6 71.7 -216 76.3Q-221.4 71.7 -226.8 75.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-216 41.6L-204.1 69H-227.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-216 41.6L-210.5 54.3Q-213.3 50.7 -216 55.3Q-218.8 50.7 -221.6 54.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-117.3" cy="136.1" rx="20.5" ry="5.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-127" cy="135.1" rx="24.4" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-138.1" y="115.2" width="10" height="20" fill="#30293e" stroke="#2b1a10" stroke-width="2.8"/><path d="M-133.7 68.5L-109.2 117.4H-158.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-133.7 68.5L-121.4 93Q-127.6 88.5 -133.7 94.1Q-139.8 88.5 -145.9 93Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-133.7 48.6L-113.7 90.7H-153.6Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-133.7 48.6L-120.6 76.3Q-127.1 71.9 -133.7 77.4Q-140.2 71.9 -146.8 76.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-133.7 35.2L-119.2 68.5H-148.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M-133.7 35.2L-126.9 50.8Q-130.3 46.3 -133.7 51.9Q-137 46.3 -140.4 50.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="-63" cy="138.4" rx="18.6" ry="4.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-71.7" cy="137.4" rx="22.1" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-81.8" y="119.4" width="9" height="18.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-77.7 77.2L-55.6 121.4H-99.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-77.7 77.2L-66.7 99.3Q-72.2 95.3 -77.7 100.3Q-83.3 95.3 -88.8 99.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-77.7 59.1L-59.7 97.3H-95.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-77.7 59.1L-65.9 84.2Q-71.8 80.2 -77.7 85.2Q-83.7 80.2 -89.6 84.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-77.7 47L-64.7 77.2H-90.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-77.7 47L-71.6 61.1Q-74.7 57.1 -77.7 62.1Q-80.8 57.1 -83.9 61.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="-152.4" cy="138.9" rx="17.4" ry="4.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-160.6" cy="137.9" rx="20.7" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="-170" y="121" width="8.5" height="16.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-166.2 81.4L-145.5 122.9H-187Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-166.2 81.4L-155.9 102.1Q-161.1 98.4 -166.2 103.1Q-171.4 98.4 -176.6 102.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-166.2 64.5L-149.3 100.3H-183.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-166.2 64.5L-155.1 88Q-160.7 84.3 -166.2 89Q-171.8 84.3 -177.4 88Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-166.2 53.2L-154 81.4H-178.5Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-166.2 53.2L-160.5 66.4Q-163.4 62.6 -166.2 67.3Q-169.1 62.6 -172 66.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-206.8" cy="143.7" rx="16.6" ry="4.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-214.6" cy="142.7" rx="19.7" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="-223.6" y="126.6" width="8.1" height="16.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-220 88.9L-200.3 128.4H-239.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-220 88.9L-210.2 108.6Q-215.1 105.1 -220 109.5Q-225 105.1 -229.9 108.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-220 72.8L-203.9 106.9H-236.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-220 72.8L-209.4 95.2Q-214.7 91.6 -220 96.1Q-225.3 91.6 -230.6 95.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-220 62L-208.4 88.9H-231.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-220 62L-214.5 74.6Q-217.3 71 -220 75.5Q-222.7 71 -225.5 74.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="965" cy="143" rx="19.8" ry="3.1" fill="rgba(14,20,60,.34)"/>
<path d="M944 142 L949.4 115 M980 142 L974.6 115 M945.8 118.6 H978.2" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M944 142 L949.4 115 M980 142 L974.6 115 M945.8 118.6 H978.2" fill="none" stroke="#55476d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M949.4 118.6 V122.2" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M949.4 124.4 L951.8 121.5 L949.4 122.2 L947 121.5 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M949.4 123.6 Q952.7 128 950.6 133.7 Q949.4 135.9 948.2 133.7 Q946.1 128 949.4 123.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M950.6 128 Q951.6 130.8 950.4 133" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="949.9" cy="133.7" r="0.5" fill="#2b1a10"/>
<path d="M957.8 118.6 V122.2" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M957.8 124.4 L960.2 121.5 L957.8 122.2 L955.4 121.5 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M957.8 123.6 Q961.1 128 959 133.7 Q957.8 135.9 956.6 133.7 Q954.5 128 957.8 123.6 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M959 128 Q960 130.8 958.8 133" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="958.3" cy="133.7" r="0.5" fill="#2b1a10"/>
<path d="M966.2 118.6 V122.2" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M966.2 124.4 L968.6 121.5 L966.2 122.2 L963.8 121.5 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M966.2 123.6 Q969.5 128 967.4 133.7 Q966.2 135.9 965 133.7 Q962.9 128 966.2 123.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M967.4 128 Q968.4 130.8 967.2 133" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="966.7" cy="133.7" r="0.5" fill="#2b1a10"/>
<path d="M974.6 118.6 V122.2" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M974.6 124.4 L977 121.5 L974.6 122.2 L972.2 121.5 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M974.6 123.6 Q977.9 128 975.8 133.7 Q974.6 135.9 973.4 133.7 Q971.3 128 974.6 123.6 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M975.8 128 Q976.8 130.8 975.6 133" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="975.1" cy="133.7" r="0.5" fill="#2b1a10"/>
<path d="M943.8 119.7 Q948.8 115.4 955.5 115.8 Q965.2 114.7 974.2 116.3 Q981.2 117 980.2 119.7 Q972.2 122.7 966 119.7 Q956 123.2 951.8 120.7 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-305.7" cy="152.4" rx="18.4" ry="4.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-314.4" cy="151.4" rx="21.9" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-324.4" y="133.5" width="9" height="17.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-320.4 91.7L-298.5 135.5H-342.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-320.4 91.7L-309.4 113.6Q-314.9 109.6 -320.4 114.6Q-325.8 109.6 -331.3 113.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-320.4 73.7L-302.5 111.6H-338.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-320.4 73.7L-308.6 98.6Q-314.5 94.7 -320.4 99.6Q-326.2 94.7 -332.1 98.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-320.4 61.8L-307.4 91.7H-333.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-320.4 61.8L-314.3 75.7Q-317.4 71.8 -320.4 76.7Q-323.4 71.8 -326.4 75.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="-253.5" cy="157.2" rx="12.2" ry="3.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-259.2" cy="156.2" rx="14.6" ry="3.3" fill="rgba(20,30,40,.35)"/><rect x="-265.9" y="144.3" width="6" height="11.9" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M-263.2 116.4L-248.6 145.6H-277.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-263.2 116.4L-255.9 131Q-259.6 128.4 -263.2 131.7Q-266.9 128.4 -270.5 131Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M-263.2 104.5L-251.3 129.7H-275.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-263.2 104.5L-255.4 121.1Q-259.3 118.4 -263.2 121.7Q-267.1 118.4 -271 121.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M-263.2 96.6L-254.6 116.4H-271.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-263.2 96.6L-259.2 105.8Q-261.2 103.2 -263.2 106.5Q-265.2 103.2 -267.3 105.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="-149.1" cy="157.6" rx="14.7" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-156.1" cy="156.6" rx="17.6" ry="4" fill="rgba(20,30,40,.35)"/><rect x="-164.1" y="142.2" width="7.2" height="14.4" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M-160.9 108.7L-143.3 143.8H-178.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-160.9 108.7L-152.1 126.2Q-156.5 123 -160.9 127Q-165.3 123 -169.6 126.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-160.9 94.3L-146.5 124.6H-175.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-160.9 94.3L-151.5 114.3Q-156.2 111.1 -160.9 115.1Q-165.6 111.1 -170.3 114.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-160.9 84.8L-150.5 108.7H-171.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-160.9 84.8L-156 95.9Q-158.5 92.7 -160.9 96.7Q-163.3 92.7 -165.7 95.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="1049.8" cy="168.5" rx="9.9" ry="2.3" fill="rgba(14,20,60,.34)"/>
<path d="M1039.9 168 L1039.5 159 L1056.5 159 L1056.1 168 Q1048 169.4 1039.9 168 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1039.7 163.5 H1056.3" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1043.5 168 V159 M1052.5 168 V159" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1041 157.2 L1038.9 154.6 L1039.1 156.8 L1038.1 158.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1040.4 157.1 Q1044.6 155 1049.2 157.9 Q1050.9 159.2 1048.8 159.8 Q1043.5 160.7 1040.4 157.1 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1044.3 156.9 Q1046.9 156.5 1048.6 157.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1049.1" cy="158.4" r="0.4" fill="#2b1a10"/>
<path d="M1046.7 158.8 L1044 157.4 L1045 159.2 L1045 161.3 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1046.2 158.9 Q1048.9 155.4 1053.9 156 Q1055.8 156.4 1054.3 157.8 Q1050.2 160.6 1046.2 158.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1049.3 157.1 Q1051.4 155.8 1053.3 156.2" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="1054" cy="156.5" r="0.4" fill="#2b1a10"/>
<ellipse cx="1063.6" cy="170.5" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M1054.8 170 L1054.5 162 L1069.5 162 L1069.2 170 Q1062 171.3 1054.8 170 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1054.6 166 H1069.4" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1058 170 V162 M1066 170 V162" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="1011.3" cy="163.5" rx="41.8" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M974 163 Q1004 165.4 1034 163 L1033 158 L975 158 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M975 159 Q974.2 144 975.4 126 L1032.6 126 Q1033.8 144 1033 159 Z" fill="#5e4e7a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M976 132 Q1004 132.8 1032 132" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M976 138 Q1004 138.8 1032 138" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M976 144 Q1004 144.8 1032 144" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M976 150 Q1004 150.8 1032 150" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1029 127 V158" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1011 159 V146 Q1016.8 140 1022.6 146 V159 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1019.3" cy="151.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<rect x="983.8" y="138.2" width="8" height="9.2" rx="1" fill="#406fae" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M987.8 138.2 V147.4 M983.8 142.3 H991.8" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M981.4 138.2 h2.4 v9.6 h-2.4 Z M991.8 138.2 h2.4 v9.6 h-2.4 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M984.4 112.1 V101.1 H991.2 V112.1" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M981.8 103.1 Q986.8 98.1 986.2 98.6 Q988.6 97.1 987.8 99.3 Q994.8 100.1 993.8 103.1 Q985.8 106.1 991.8 103.1 Q981.8 106.6 989.8 104.1 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M970 129 Q987.5 112.5 1004 97 Q1020.5 112.5 1038 129 Q1004 132.4 970 129 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M981.3 119.3 Q1004 120.9 1026.7 119.3" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M992.7 108.7 Q1004 110.3 1015.3 108.7" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M973 127 Q989.5 110.5 1002 100" fill="none" stroke="#44659a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M969 130 Q986.5 110.5 1004 94.6 Q1021.5 110.5 1039 130 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1012.7 117.5 1009.2 108 Q1004 110 998.8 108 Q995.3 117.5 978 130.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M974.4 131.4 L976.1 135 L977.6 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M983 131.4 L984.7 136.4 L986.2 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M991 131.4 L992.7 134 L994.2 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M998.8 131.4 L1000.5 136.4 L1002 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1006 131.4 L1007.7 137.1 L1009.2 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1013.4 131.4 L1015.1 137.5 L1016.6 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1020.4 131.4 L1022.1 135.2 L1023.6 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1030.2 131.4 L1031.9 134.2 L1033.4 131.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-26.9" cy="173.3" rx="15.4" ry="4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-34.1" cy="172.3" rx="18.3" ry="4.2" fill="rgba(20,30,40,.35)"/><rect x="-42.5" y="157.3" width="7.5" height="15" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-39.1 122.3L-20.8 159H-57.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-39.1 122.3L-30 140.7Q-34.6 137.3 -39.1 141.5Q-43.7 137.3 -48.3 140.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-39.1 107.3L-24.1 139H-54.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-39.1 107.3L-29.3 128.2Q-34.2 124.8 -39.1 129Q-44.1 124.8 -49 128.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-39.1 97.3L-28.3 122.3H-50Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-39.1 97.3L-34.1 109Q-36.6 105.7 -39.1 109.8Q-41.6 105.7 -44.2 109Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="-237.8" cy="173.7" rx="13.3" ry="3.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-244" cy="172.7" rx="15.8" ry="3.6" fill="rgba(20,30,40,.35)"/><rect x="-251.2" y="159.8" width="6.5" height="12.9" fill="#30293e" stroke="#2b1a10" stroke-width="1.8"/><path d="M-248.3 129.7L-232.5 161.2H-264.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-248.3 129.7L-240.4 145.4Q-244.4 142.6 -248.3 146.2Q-252.2 142.6 -256.2 145.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-248.3 116.7L-235.4 144H-261.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-248.3 116.7L-239.8 134.7Q-244.1 131.8 -248.3 135.4Q-252.5 131.8 -256.8 134.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-248.3 108.1L-239 129.7H-257.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-248.3 108.1L-243.9 118.2Q-246.2 115.3 -248.3 118.9Q-250.5 115.3 -252.7 118.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="0.5" cy="174.3" rx="15" ry="3.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-2.5" cy="173.3" rx="12.9" ry="3" fill="rgba(30,20,50,.3)"/><path d="M-17.1 172.4L-14.5 162.1L-5.9 156.1L4.4 158.7L8.7 168.1L6.1 173.3Z" fill="#546784" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-13.6 163L-5.9 157.8L-4.2 163.8L-12.8 170.7Z" fill="#728bb2"/><path d="M-14.5 163L-5.9 156.1L4.4 158.7L7 164.7Q1.8 162.1 -2.5 164.7Q-7.6 162.1 -14.5 165.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="936.3" cy="179.5" rx="36" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M904 179 Q930 181.4 956 179 L955 174 L905 174 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M905 175 Q904.2 162 905.4 146 L954.6 146 Q955.8 162 955 175 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M906 152.5 Q930 153.3 954 152.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M906 159 Q930 159.8 954 159" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M906 165.5 Q930 166.3 954 165.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M951 147 V174" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M913 175 V162 Q918 156 923 162 V175 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="920.2" cy="167.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<circle cx="945" cy="160.4" r="15.2" fill="#ffd166" opacity="0.18"/>
<rect x="941" y="156.4" width="8" height="9.2" rx="1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M945 156.4 V165.6 M941 160.5 H949" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M938.6 156.4 h2.4 v9.6 h-2.4 Z M949 156.4 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M941.6 134.3 V123.3 H948.4 V134.3" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M939 125.3 Q944 120.3 943.4 120.9 Q945.8 119.4 945 121.5 Q952 122.4 951 125.3 Q943 128.3 949 125.3 Q939 128.8 947 126.3 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M900 149 Q915.5 134.5 930 121 Q944.5 134.5 960 149 Q930 152.4 900 149 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M910 140.7 Q930 142.3 950 140.7" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M920 131.3 Q930 132.9 940 131.3" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M903 147 Q917.5 132.5 928 124" fill="none" stroke="#7a3452" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M899 150 Q914.5 132.5 930 118.6 Q945.5 132.5 961 150 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q937.5 139.5 934.5 132 Q930 134 925.5 132 Q922.5 139.5 908 150.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M906.2 151.4 L907.9 153.9 L909.4 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M913.7 151.4 L915.4 157 L916.9 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M921.3 151.4 L923 156.7 L924.5 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M928.6 151.4 L930.3 157.4 L931.8 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M935 151.4 L936.7 157.7 L938.2 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M942.9 151.4 L944.6 157 L946.1 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M951.4 151.4 L953.1 155.5 L954.6 151.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1092.8" cy="187.5" rx="38.9" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1058 187 Q1086 189.4 1114 187 L1113 182 L1059 182 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1059 183 Q1058.2 169 1059.4 152 L1112.6 152 Q1113.8 169 1113 183 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1060 157.6 Q1086 158.4 1112 157.6" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060 163.2 Q1086 164 1112 163.2" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060 168.8 Q1086 169.6 1112 168.8" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060 174.4 Q1086 175.2 1112 174.4" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1109 153 V182" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1067.6 183 V170 Q1073 164 1078.4 170 V183 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1075.4" cy="175.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<rect x="1098.2" y="163.3" width="8" height="9.2" rx="1" fill="#406fae" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1102.2 163.3 V172.5 M1098.2 167.4 H1106.2" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1095.8 163.3 h2.4 v9.6 h-2.4 Z M1106.2 163.3 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1098.8 139.2 V128.2 H1105.6 V139.2" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1096.2 130.2 Q1101.2 125.2 1100.6 125.8 Q1103 124.3 1102.2 126.4 Q1109.2 127.3 1108.2 130.2 Q1100.2 133.2 1106.2 130.2 Q1096.2 133.7 1104.2 131.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1054 155 Q1070.5 139.5 1086 125 Q1101.5 139.5 1118 155 Q1086 158.4 1054 155 Z" fill="#574771" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1064.7 146 Q1086 147.6 1107.3 146" fill="none" stroke="#403554" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1075.3 136 Q1086 137.6 1096.7 136" fill="none" stroke="#403554" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1057 153 Q1072.5 137.5 1084 128" fill="none" stroke="#69558c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1053 156 Q1069.5 137.5 1086 122.6 Q1102.5 137.5 1119 156 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1094.1 144.5 1090.9 136 Q1086 138 1081.1 136 Q1077.9 144.5 1062 156.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1058.4 157.4 L1060.1 161.5 L1061.6 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1065.5 157.4 L1067.2 160.2 L1068.7 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1073.6 157.4 L1075.3 163.2 L1076.8 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1082.1 157.4 L1083.8 160.6 L1085.3 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1088.4 157.4 L1090.1 163.6 L1091.6 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1094.6 157.4 L1096.3 162.1 L1097.8 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1103.1 157.4 L1104.8 161.3 L1106.3 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1110.9 157.4 L1112.6 162.9 L1114.1 157.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-225.6" cy="196.1" rx="14.9" ry="3.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-232.7" cy="195.1" rx="17.8" ry="4" fill="rgba(20,30,40,.35)"/><rect x="-240.8" y="180.6" width="7.3" height="14.6" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M-237.5 146.6L-219.7 182.2H-255.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-237.5 146.6L-228.6 164.4Q-233.1 161.2 -237.5 165.2Q-242 161.2 -246.4 164.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-237.5 132L-223 162.8H-252.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-237.5 132L-228 152.3Q-232.7 149 -237.5 153.1Q-242.3 149 -247.1 152.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-237.5 122.3L-227 146.6H-248Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-237.5 122.3L-232.6 133.7Q-235.1 130.4 -237.5 134.5Q-239.9 130.4 -242.5 133.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="1" cy="196.1" rx="15.6" ry="4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-6.4" cy="195.1" rx="18.6" ry="4.2" fill="rgba(20,30,40,.35)"/><rect x="-14.9" y="179.9" width="7.6" height="15.2" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-11.5 144.4L7.1 181.6H-30.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-11.5 144.4L-2.2 163Q-6.8 159.6 -11.5 163.9Q-16.1 159.6 -20.8 163Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-11.5 129.2L3.8 161.3H-26.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-11.5 129.2L-1.5 150.3Q-6.5 146.9 -11.5 151.2Q-16.5 146.9 -21.5 150.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-11.5 119L-0.5 144.4H-22.5Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-11.5 119L-6.3 130.9Q-8.9 127.5 -11.5 131.7Q-14 127.5 -16.6 130.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="1186.8" cy="201.5" rx="38.9" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1152 201 Q1180 203.4 1208 201 L1207 196 L1153 196 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1153 197 Q1152.2 183 1153.4 166 L1206.6 166 Q1207.8 183 1207 197 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1154 171.6 Q1180 172.4 1206 171.6" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1154 177.2 Q1180 178 1206 177.2" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1154 182.8 Q1180 183.6 1206 182.8" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1154 188.4 Q1180 189.2 1206 188.4" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1203 167 V196" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1161.6 197 V184 Q1167 178 1172.4 184 V197 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1169.4" cy="189.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<circle cx="1196.2" cy="181.3" r="15.2" fill="#ffd166" opacity="0.18"/>
<rect x="1192.2" y="177.3" width="8" height="9.2" rx="1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1196.2 177.3 V186.5 M1192.2 181.4 H1200.2" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1189.8 177.3 h2.4 v9.6 h-2.4 Z M1200.2 177.3 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1192.8 153.2 V142.2 H1199.6 V153.2" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1190.2 144.2 Q1195.2 139.2 1194.6 139.8 Q1197 138.3 1196.2 140.4 Q1203.2 141.3 1202.2 144.2 Q1194.2 147.2 1200.2 144.2 Q1190.2 147.7 1198.2 145.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1148 169 Q1164.5 153.5 1180 139 Q1195.5 153.5 1212 169 Q1180 172.4 1148 169 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1158.7 160 Q1180 161.6 1201.3 160" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1169.3 150 Q1180 151.6 1190.7 150" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1151 167 Q1166.5 151.5 1178 142" fill="none" stroke="#7a3452" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1147 170 Q1163.5 151.5 1180 136.6 Q1196.5 151.5 1213 170 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1188.1 158.5 1184.9 150 Q1180 152 1175.1 150 Q1171.9 158.5 1156 170.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1153.5 171.4 L1155.2 175.3 L1156.7 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1161.4 171.4 L1163.1 174.5 L1164.6 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1168.6 171.4 L1170.3 175.1 L1171.8 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1176.2 171.4 L1177.9 175.9 L1179.4 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1181 171.4 L1182.7 175.7 L1184.2 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1188.9 171.4 L1190.6 176.8 L1192.1 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1197.4 171.4 L1199.1 174.2 L1200.6 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1204.9 171.4 L1206.6 177.8 L1208.1 171.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<circle cx="1044" cy="170" r="11" fill="#ff9f2e" opacity="0.07"/>
<circle cx="1044" cy="170" r="7.5" fill="#ff9f2e" opacity="0.1"/>
<circle cx="1044" cy="170" r="4.4" fill="#ff9f2e" opacity="0.16"/>
<ellipse cx="1044" cy="204" rx="6.2" ry="1.9" fill="rgba(20,30,40,.35)"/><rect x="1042.1" y="171.8" width="3.7" height="31" fill="#30293e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1037.8 171.8L1040.3 161.8H1047.7L1050.2 171.8Z" fill="#755d9e" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M1039 161.8L1044 156.9L1049 161.8Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M1044 163.1V170.5" stroke="#2b1a10" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="-114.7" cy="208" rx="17.5" ry="4.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-122.9" cy="207" rx="20.9" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="-132.4" y="189.9" width="8.5" height="17.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-128.6 150.1L-107.8 191.8H-149.5Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-128.6 150.1L-118.2 171Q-123.4 167.2 -128.6 171.9Q-133.8 167.2 -139 171Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-128.6 133L-111.5 169.1H-145.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-128.6 133L-117.4 156.7Q-123 152.9 -128.6 157.7Q-134.2 152.9 -139.8 156.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-128.6 121.7L-116.3 150.1H-140.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M-128.6 121.7L-122.8 134.9Q-125.8 131.1 -128.6 135.9Q-131.4 131.1 -134.4 134.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<circle cx="922" cy="176" r="11" fill="#ff9f2e" opacity="0.07"/>
<circle cx="922" cy="176" r="7.5" fill="#ff9f2e" opacity="0.1"/>
<circle cx="922" cy="176" r="4.4" fill="#ff9f2e" opacity="0.16"/>
<ellipse cx="922" cy="210" rx="6.2" ry="1.9" fill="rgba(20,30,40,.35)"/><rect x="920.1" y="177.8" width="3.7" height="31" fill="#30293e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M915.8 177.8L918.3 167.8H925.7L928.2 177.8Z" fill="#755d9e" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M917 167.8L922 162.9L927 167.8Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M922 169.1V176.5" stroke="#2b1a10" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="-40.3" cy="217.5" rx="15.2" ry="3.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-43.3" cy="216.5" rx="13" ry="3" fill="rgba(30,20,50,.3)"/><path d="M-58 215.6L-55.4 205.2L-46.7 199.2L-36.3 201.8L-32 211.3L-34.6 216.5Z" fill="#546784" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-54.5 206.1L-46.7 200.9L-45 207L-53.7 213.9Z" fill="#728bb2"/><path d="M-55.4 206.1L-46.7 199.2L-36.3 201.8L-33.7 207.8Q-38.9 205.2 -43.3 207.8Q-48.5 205.2 -55.4 208.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="1065" cy="281" rx="14" ry="3.4" fill="rgba(14,20,60,.34)"/>
<circle cx="1062" cy="273" r="9" fill="#9fb2e0" stroke="#2b1a10" stroke-width="2"/>
<circle cx="1062" cy="260" r="7" fill="#9fb2e0" stroke="#2b1a10" stroke-width="2"/>
<circle cx="1062" cy="250" r="5.4" fill="#9fb2e0" stroke="#2b1a10" stroke-width="2"/>
<path d="M1055 263 Q1062 266 1069 263" fill="none" stroke="#6a3149" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1066 264 l3 8" fill="none" stroke="#6a3149" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1062 250 l8 1.4 l-8 1.6 Z" fill="#564572" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/>
<circle cx="1060" cy="248" r="0.9" fill="#2b1a10"/>
<circle cx="1064" cy="248" r="0.9" fill="#2b1a10"/>
<circle cx="1061" cy="268" r="0.9" fill="#2b1a10"/>
<circle cx="1063" cy="271" r="0.9" fill="#2b1a10"/>
<circle cx="1061" cy="274" r="0.9" fill="#2b1a10"/>
<path d="M1054 259 l-9 -6 M1070 259 l9 -8" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1054 259 l-9 -6 M1070 259 l9 -8" fill="none" stroke="#55476d" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-204.2" cy="257.9" rx="17.6" ry="4.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-212.5" cy="256.9" rx="21" ry="4.8" fill="rgba(20,30,40,.35)"/><rect x="-222.1" y="239.7" width="8.6" height="17.2" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-218.3 199.6L-197.2 241.6H-239.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-218.3 199.6L-207.8 220.6Q-213 216.8 -218.3 221.6Q-223.5 216.8 -228.8 220.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-218.3 182.4L-201.1 218.7H-235.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-218.3 182.4L-207 206.3Q-212.6 202.5 -218.3 207.3Q-223.9 202.5 -229.5 206.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-218.3 171L-205.8 199.6H-230.7Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-218.3 171L-212.4 184.3Q-215.4 180.5 -218.3 185.3Q-221.1 180.5 -224.1 184.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<circle cx="978" cy="230" r="11" fill="#ff9f2e" opacity="0.07"/>
<circle cx="978" cy="230" r="7.5" fill="#ff9f2e" opacity="0.1"/>
<circle cx="978" cy="230" r="4.4" fill="#ff9f2e" opacity="0.16"/>
<ellipse cx="978" cy="264" rx="6.2" ry="1.9" fill="rgba(20,30,40,.35)"/><rect x="976.1" y="231.8" width="3.7" height="31" fill="#30293e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M971.8 231.8L974.3 221.8H981.7L984.2 231.8Z" fill="#755d9e" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M973 221.8L978 216.9L983 221.8Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M978 223.1V230.5" stroke="#2b1a10" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="915" cy="293" rx="22" ry="3.4" fill="rgba(14,20,60,.34)"/>
<path d="M892 292 L898 262 M932 292 L926 262 M894 266 H930" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M892 292 L898 262 M932 292 L926 262 M894 266 H930" fill="none" stroke="#55476d" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898 266 V270" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M898 272.4 L900.7 269.2 L898 270 L895.3 269.2 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M898 271.6 Q901.7 276.4 899.3 282.8 Q898 285.2 896.7 282.8 Q894.3 276.4 898 271.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M899.3 276.4 Q900.4 279.6 899.1 282" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="898.6" cy="282.8" r="0.6" fill="#2b1a10"/>
<path d="M905 266 V270" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M905 272.4 L907.7 269.2 L905 270 L902.3 269.2 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M905 271.6 Q908.7 276.4 906.3 282.8 Q905 285.2 903.7 282.8 Q901.3 276.4 905 271.6 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M906.3 276.4 Q907.4 279.6 906.1 282" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="905.6" cy="282.8" r="0.6" fill="#2b1a10"/>
<path d="M912 266 V270" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912 272.4 L914.7 269.2 L912 270 L909.3 269.2 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M912 271.6 Q915.7 276.4 913.3 282.8 Q912 285.2 910.7 282.8 Q908.3 276.4 912 271.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M913.3 276.4 Q914.4 279.6 913.1 282" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="912.6" cy="282.8" r="0.6" fill="#2b1a10"/>
<path d="M919 266 V270" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M919 272.4 L921.7 269.2 L919 270 L916.3 269.2 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M919 271.6 Q922.7 276.4 920.3 282.8 Q919 285.2 917.7 282.8 Q915.3 276.4 919 271.6 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M920.3 276.4 Q921.4 279.6 920.1 282" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="919.6" cy="282.8" r="0.6" fill="#2b1a10"/>
<path d="M926 266 V270" fill="none" stroke="#2b1a10" stroke-width="0.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M926 272.4 L928.7 269.2 L926 270 L923.3 269.2 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M926 271.6 Q929.7 276.4 927.3 282.8 Q926 285.2 924.7 282.8 Q922.3 276.4 926 271.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M927.3 276.4 Q928.4 279.6 927.1 282" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="926.6" cy="282.8" r="0.6" fill="#2b1a10"/>
<path d="M892 267 Q897 262.4 904.8 262.9 Q915.6 261.6 926 263.4 Q933 264.2 932 267 Q924 270 916 267 Q906 270.5 900 268 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="988" cy="277" rx="19.8" ry="3.1" fill="rgba(14,20,60,.34)"/>
<path d="M968 276 H1004 Q1010.3 276 1009.4 268.8" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M968 276 H1004 Q1010.3 276 1009.4 268.8" fill="none" stroke="#525863" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M973.4 275 V270.6 M996.8 275 V270.6" fill="none" stroke="#352c44" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M968 270.6 H1004 V267 H968 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M971.6 267 Q972.5 258.9 980.6 258.9 Q987.8 258.9 988.7 267 Z" fill="#44659a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M971.6 263.4 H988.7" fill="none" stroke="#283751" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M980.6 258.9 V267" fill="none" stroke="#352c44" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="998.1" cy="268.4" rx="5" ry="1.5" fill="rgba(14,20,60,.34)"/>
<path d="M992.7 267.9 Q991.8 262.9 992.7 257.8 H1000.9 Q1001.8 262.9 1000.9 267.9 Q996.8 269.2 992.7 267.9 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="996.8" cy="257.8" rx="4.1" ry="1.4" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M992.4 260.3 Q996.8 261.9 1001.2 260.3" fill="none" stroke="#525863" stroke-width="1.071" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M992.4 265.4 Q996.8 266.9 1001.2 265.4" fill="none" stroke="#525863" stroke-width="1.071" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M995.3 258.5 V267.3" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="-6.8" cy="272" rx="18.3" ry="4.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-15.4" cy="271" rx="21.8" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-25.3" y="253.2" width="8.9" height="17.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-21.4 211.5L0.4 255.1H-43.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-21.4 211.5L-10.5 233.3Q-15.9 229.4 -21.4 234.3Q-26.8 229.4 -32.3 233.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-21.4 193.7L-3.5 231.3H-39.2Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-21.4 193.7L-9.7 218.4Q-15.5 214.5 -21.4 219.4Q-27.2 214.5 -33.1 218.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-21.4 181.8L-8.5 211.5H-34.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-21.4 181.8L-15.3 195.6Q-18.4 191.7 -21.4 196.6Q-24.4 191.7 -27.4 195.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="1049.7" cy="292.5" rx="6.8" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M1042.5 292 Q1041.2 285.2 1042.5 278.4 H1053.5 Q1054.8 285.2 1053.5 292 Q1048 293.7 1042.5 292 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1048" cy="278.4" rx="5.5" ry="1.9" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M1042.1 281.8 Q1048 283.8 1054 281.8" fill="none" stroke="#525863" stroke-width="1.4449999999999998" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1042.1 288.6 Q1048 290.6 1054 288.6" fill="none" stroke="#525863" stroke-width="1.4449999999999998" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1046 279.3 V291.2" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="1063.6" cy="296.5" rx="6.4" ry="1.9" fill="rgba(14,20,60,.34)"/>
<path d="M1056.8 296 Q1055.6 289.6 1056.8 283.2 H1067.2 Q1068.4 289.6 1067.2 296 Q1062 297.6 1056.8 296 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1062" cy="283.2" rx="5.2" ry="1.8" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M1056.4 286.4 Q1062 288.3 1067.6 286.4" fill="none" stroke="#525863" stroke-width="1.36" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1056.4 292.8 Q1062 294.7 1067.6 292.8" fill="none" stroke="#525863" stroke-width="1.36" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060.1 284 V295.2" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="-279.4" cy="288" rx="19.9" ry="5.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-288.8" cy="287" rx="23.7" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="-299.6" y="267.6" width="9.7" height="19.4" fill="#30293e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-295.3 222.3L-271.6 269.8H-319Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-295.3 222.3L-283.4 246Q-289.4 241.7 -295.3 247.1Q-301.2 241.7 -307.2 246Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-295.3 202.9L-275.9 243.9H-314.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-295.3 202.9L-282.6 229.9Q-288.9 225.6 -295.3 230.9Q-301.7 225.6 -308 229.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-295.3 190L-281.3 222.3H-309.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-295.3 190L-288.7 205.1Q-292.1 200.7 -295.3 206.1Q-298.5 200.7 -301.9 205.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="-104.4" cy="292.2" rx="17.9" ry="4.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-112.8" cy="291.2" rx="21.3" ry="4.8" fill="rgba(20,30,40,.35)"/><rect x="-122.5" y="273.7" width="8.7" height="17.4" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-118.6 233.1L-97.3 275.7H-140Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-118.6 233.1L-108 254.4Q-113.3 250.5 -118.6 255.3Q-124 250.5 -129.3 254.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-118.6 215.6L-101.2 252.4H-136.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-118.6 215.6L-107.2 239.8Q-112.9 236 -118.6 240.8Q-124.4 236 -130.1 239.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-118.6 204L-106.1 233.1H-131.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-118.6 204L-112.7 217.6Q-115.7 213.7 -118.6 218.5Q-121.6 213.7 -124.6 217.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="-310.9" cy="292.4" rx="15.5" ry="4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-318.2" cy="291.4" rx="18.4" ry="4.2" fill="rgba(20,30,40,.35)"/><rect x="-326.6" y="276.3" width="7.5" height="15.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-323.2 241.2L-304.8 278H-341.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-323.2 241.2L-314 259.6Q-318.6 256.2 -323.2 260.4Q-327.8 256.2 -332.4 259.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-323.2 226.1L-308.2 257.9H-338.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-323.2 226.1L-313.4 247Q-318.3 243.7 -323.2 247.9Q-328.2 243.7 -333.1 247Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M-323.2 216.1L-312.3 241.2H-334.1Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-323.2 216.1L-318.1 227.8Q-320.7 224.5 -323.2 228.6Q-325.7 224.5 -328.3 227.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="-57" cy="293" rx="12.6" ry="3.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-60" cy="292" rx="10.8" ry="2.5" fill="rgba(30,20,50,.3)"/><path d="M-72.2 291.3L-70.1 282.6L-62.9 277.6L-54.2 279.8L-50.6 287.7L-52.8 292Z" fill="#546784" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-69.4 283.4L-62.9 279L-61.4 284.1L-68.6 289.8Z" fill="#728bb2"/><path d="M-70.1 283.4L-62.9 277.6L-54.2 279.8L-52.1 284.8Q-56.4 282.6 -60 284.8Q-64.3 282.6 -70.1 285.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="-177" cy="301" rx="11.2" ry="2.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-180" cy="300" rx="9.6" ry="2.2" fill="rgba(30,20,50,.3)"/><path d="M-190.9 299.4L-189 291.7L-182.6 287.2L-174.9 289.1L-171.7 296.2L-173.6 300Z" fill="#546784" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M-188.3 292.3L-182.6 288.5L-181.3 293L-187.7 298.1Z" fill="#728bb2"/><path d="M-189 292.3L-182.6 287.2L-174.9 289.1L-173 293.6Q-176.8 291.7 -180 293.6Q-183.8 291.7 -189 294.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="-277" cy="306" rx="14" ry="3.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-280" cy="305" rx="12" ry="2.8" fill="rgba(30,20,50,.3)"/><path d="M-293.6 304.2L-291.2 294.6L-283.2 289L-273.6 291.4L-269.6 300.2L-272 305Z" fill="#546784" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-290.4 295.4L-283.2 290.6L-281.6 296.2L-289.6 302.6Z" fill="#728bb2"/><path d="M-291.2 295.4L-283.2 289L-273.6 291.4L-271.2 297Q-276 294.6 -280 297Q-284.8 294.6 -291.2 297.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="-271.7" cy="306.6" rx="18.1" ry="4.7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-280.2" cy="305.6" rx="21.6" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="-290" y="287.9" width="8.8" height="17.7" fill="#30293e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-286.1 246.7L-264.5 289.9H-307.7Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-286.1 246.7L-275.3 268.3Q-280.7 264.4 -286.1 269.3Q-291.5 264.4 -296.9 268.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-286.1 229L-268.4 266.3H-303.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-286.1 229L-274.5 253.6Q-280.3 249.6 -286.1 254.5Q-291.9 249.6 -297.7 253.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-286.1 217.2L-273.3 246.7H-298.9Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-286.1 217.2L-280.1 231Q-283.2 227 -286.1 232Q-289.1 227 -292.1 231Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<ellipse cx="-71.5" cy="312" rx="16.5" ry="4.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-79.2" cy="311" rx="19.7" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="-88.2" y="294.9" width="8.1" height="16.1" fill="#30293e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-84.6 257.3L-64.9 296.6H-104.3Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-84.6 257.3L-74.8 277Q-79.7 273.4 -84.6 277.9Q-89.5 273.4 -94.5 277Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-84.6 241.2L-68.5 275.2H-100.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-84.6 241.2L-74 263.5Q-79.3 260 -84.6 264.4Q-89.9 260 -95.2 263.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-84.6 230.4L-73 257.3H-96.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-84.6 230.4L-79.1 243Q-81.9 239.4 -84.6 243.9Q-87.3 239.4 -90.1 243Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-9.8" cy="312.2" rx="13.6" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-12.8" cy="311.2" rx="11.6" ry="2.7" fill="rgba(30,20,50,.3)"/><path d="M-26 310.4L-23.6 301.1L-15.9 295.7L-6.6 298L-2.7 306.5L-5 311.2Z" fill="#546784" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-22.9 301.9L-15.9 297.2L-14.3 302.7L-22.1 308.9Z" fill="#728bb2"/><path d="M-23.6 301.9L-15.9 295.7L-6.6 298L-4.3 303.4Q-8.9 301.1 -12.8 303.4Q-17.4 301.1 -23.6 304.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="934.5" cy="313.5" rx="37.4" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M901 313 Q928 315.4 955 313 L954 308 L902 308 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M902 309 Q901.2 296 902.4 280 L953.6 280 Q954.8 296 954 309 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M903 286.5 Q928 287.3 953 286.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 293 Q928 293.8 953 293" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M903 299.5 Q928 300.3 953 299.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 281 V308" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M934.2 309 V296 Q939.4 290 944.6 296 V309 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="941.7" cy="301.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<circle cx="913.4" cy="294.4" r="15.2" fill="#ffd166" opacity="0.18"/>
<rect x="909.4" y="290.4" width="8" height="9.2" rx="1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M913.4 290.4 V299.6 M909.4 294.5 H917.4" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907 290.4 h2.4 v9.6 h-2.4 Z M917.4 290.4 h2.4 v9.6 h-2.4 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M910 267.7 V256.7 H916.8 V267.7" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907.4 258.7 Q912.4 253.7 911.8 254.3 Q914.2 252.8 913.4 254.9 Q920.4 255.8 919.4 258.7 Q911.4 261.7 917.4 258.7 Q907.4 262.2 915.4 259.7 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M897 283 Q913 268 928 254 Q943 268 959 283 Q928 286.4 897 283 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M907.3 274.3 Q928 275.9 948.7 274.3" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M917.7 264.7 Q928 266.3 938.3 264.7" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M900 281 Q915 266 926 257" fill="none" stroke="#44659a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M896 284 Q912 266 928 251.6 Q944 266 960 284 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q935.8 273 932.7 265 Q928 267 923.3 265 Q920.2 273 905 284.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M903.9 285.4 L905.6 290.9 L907.1 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M910.8 285.4 L912.5 291.2 L914 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M918.2 285.4 L919.9 290.1 L921.4 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M925.4 285.4 L927.1 288.3 L928.6 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M934 285.4 L935.7 291.4 L937.2 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M942 285.4 L943.7 289.6 L945.2 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M951.7 285.4 L953.4 290.2 L954.9 285.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-247.2" cy="313.4" rx="12.9" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-253.3" cy="312.4" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="-260.3" y="299.8" width="6.3" height="12.6" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M-257.5 270.4L-242.1 301.2H-272.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-257.5 270.4L-249.8 285.8Q-253.6 283 -257.5 286.5Q-261.3 283 -265.2 285.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-257.5 257.9L-244.9 284.4H-270Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-257.5 257.9L-249.2 275.3Q-253.3 272.5 -257.5 276Q-261.6 272.5 -265.7 275.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M-257.5 249.5L-248.4 270.4H-266.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-257.5 249.5L-253.2 259.3Q-255.4 256.5 -257.5 260Q-259.6 256.5 -261.7 259.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="1015.5" cy="323.5" rx="43.2" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M977 323 Q1008 325.4 1039 323 L1038 318 L978 318 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M978 319 Q977.2 304 978.4 286 L1037.6 286 Q1038.8 304 1038 319 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M979 292 Q1008 292.8 1037 292" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M979 298 Q1008 298.8 1037 298" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M979 304 Q1008 304.8 1037 304" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M979 310 Q1008 310.8 1037 310" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1034 287 V318" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M987.6 319 V306 Q993.6 300 999.6 306 V319 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="996.2" cy="311.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<rect x="1022" y="298.2" width="8" height="9.2" rx="1" fill="#406fae" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1026 298.2 V307.4 M1022 302.3 H1030" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1019.6 298.2 h2.4 v9.6 h-2.4 Z M1030 298.2 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1022.6 271.5 V260.5 H1029.4 V271.5" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1020 262.5 Q1025 257.5 1024.4 258.1 Q1026.8 256.6 1026 258.7 Q1033 259.6 1032 262.5 Q1024 265.5 1030 262.5 Q1020 266 1028 263.5 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M973 289 Q991 272 1008 256 Q1025 272 1043 289 Q1008 292.4 973 289 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M984.7 279 Q1008 280.6 1031.3 279" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M996.3 268 Q1008 269.6 1019.7 268" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M976 287 Q993 270 1006 259" fill="none" stroke="#7a3452" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M972 290 Q990 270 1008 253.6 Q1026 270 1044 290 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1017 277 1013.4 267 Q1008 269 1002.6 267 Q999 277 981 290.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M978.9 291.4 L980.6 296.8 L982.1 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M985.2 291.4 L986.9 297.3 L988.4 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M992.2 291.4 L993.9 296.3 L995.4 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M998.3 291.4 L1000 295.4 L1001.5 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1007.7 291.4 L1009.4 295.4 L1010.9 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1014 291.4 L1015.7 297.1 L1017.2 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1019.9 291.4 L1021.6 294.1 L1023.1 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1028.6 291.4 L1030.3 297.5 L1031.8 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1035.2 291.4 L1036.9 295.3 L1038.4 291.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="-320.9" cy="328.9" rx="16.2" ry="4.2" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-328.5" cy="327.9" rx="19.3" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-337.3" y="312.2" width="7.9" height="15.8" fill="#30293e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-333.8 275.4L-314.5 313.9H-353Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-333.8 275.4L-324.1 294.7Q-329 291.1 -333.8 295.5Q-338.6 291.1 -343.4 294.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-333.8 259.6L-318 292.9H-349.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-333.8 259.6L-323.4 281.5Q-328.6 278 -333.8 282.4Q-338.9 278 -344.1 281.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-333.8 249.1L-322.4 275.4H-345.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-333.8 249.1L-328.4 261.4Q-331.2 257.9 -333.8 262.3Q-336.4 257.9 -339.1 261.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1096.8" cy="331.5" rx="38.9" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1062 331 Q1090 333.4 1118 331 L1117 326 L1063 326 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1063 327 Q1062.2 314 1063.4 298 L1116.6 298 Q1117.8 314 1117 327 Z" fill="#5e4e7a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1064 304.5 Q1090 305.3 1116 304.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064 311 Q1090 311.8 1116 311" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064 317.5 Q1090 318.3 1116 317.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1113 299 V326" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1096.5 327 V314 Q1101.9 308 1107.3 314 V327 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1104.3" cy="319.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<rect x="1070.9" y="308.4" width="8" height="9.2" rx="1" fill="#406fae" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1074.9 308.4 V317.6 M1070.9 312.5 H1078.9" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1068.5 308.4 h2.4 v9.6 h-2.4 Z M1078.9 308.4 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1071.5 285.2 V274.2 H1078.3 V285.2" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1068.9 276.2 Q1073.9 271.2 1073.3 271.8 Q1075.7 270.3 1074.9 272.3 Q1081.9 273.3 1080.9 276.2 Q1072.9 279.2 1078.9 276.2 Q1068.9 279.7 1076.9 277.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1058 301 Q1074.5 285.5 1090 271 Q1105.5 285.5 1122 301 Q1090 304.4 1058 301 Z" fill="#574771" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1068.7 292 Q1090 293.6 1111.3 292" fill="none" stroke="#403554" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1079.3 282 Q1090 283.6 1100.7 282" fill="none" stroke="#403554" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1061 299 Q1076.5 283.5 1088 274" fill="none" stroke="#69558c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1057 302 Q1073.5 283.5 1090 268.6 Q1106.5 283.5 1123 302 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1098.1 290.5 1094.9 282 Q1090 284 1085.1 282 Q1081.9 290.5 1066 302.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1061.7 303.4 L1063.4 306.2 L1064.9 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1070.6 303.4 L1072.3 309.8 L1073.8 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1077.9 303.4 L1079.6 307.2 L1081.1 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1084.5 303.4 L1086.2 309 L1087.7 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1091.8 303.4 L1093.5 308.6 L1095 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1099.9 303.4 L1101.6 307.3 L1103.1 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1105.4 303.4 L1107.1 307.2 L1108.6 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1113.8 303.4 L1115.5 308.7 L1117 303.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1192.5" cy="337.5" rx="37.4" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M1159 337 Q1186 339.4 1213 337 L1212 332 L1160 332 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1160 333 Q1159.2 320 1160.4 304 L1211.6 304 Q1212.8 320 1212 333 Z" fill="#5e4e7a" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1161 310.5 Q1186 311.3 1211 310.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1161 317 Q1186 317.8 1211 317" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1161 323.5 Q1186 324.3 1211 323.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1208 305 V332" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1192.2 333 V320 Q1197.4 314 1202.6 320 V333 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1199.7" cy="325.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<rect x="1167.4" y="314.4" width="8" height="9.2" rx="1" fill="#406fae" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1171.4 314.4 V323.6 M1167.4 318.5 H1175.4" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1165 314.4 h2.4 v9.6 h-2.4 Z M1175.4 314.4 h2.4 v9.6 h-2.4 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1168 291.7 V280.7 H1174.8 V291.7" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1165.4 282.7 Q1170.4 277.7 1169.8 278.3 Q1172.2 276.8 1171.4 278.9 Q1178.4 279.8 1177.4 282.7 Q1169.4 285.7 1175.4 282.7 Q1165.4 286.2 1173.4 283.7 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1155 307 Q1171 292 1186 278 Q1201 292 1217 307 Q1186 310.4 1155 307 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M1165.3 298.3 Q1186 299.9 1206.7 298.3" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1175.7 288.7 Q1186 290.3 1196.3 288.7" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1158 305 Q1173 290 1184 281" fill="none" stroke="#44659a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1154 308 Q1170 290 1186 275.6 Q1202 290 1218 308 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q1193.8 297 1190.7 289 Q1186 291 1181.3 289 Q1178.2 297 1163 308.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1161.1 309.4 L1162.8 312.7 L1164.3 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1169.9 309.4 L1171.6 313.4 L1173.1 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1176.9 309.4 L1178.6 312 L1180.1 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1183.2 309.4 L1184.9 315.7 L1186.4 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1193 309.4 L1194.7 313.9 L1196.2 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1199.1 309.4 L1200.8 315.8 L1202.3 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M1209.9 309.4 L1211.6 313.7 L1213.1 309.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="1042" cy="393" rx="26" ry="4.4" fill="rgba(14,20,60,.34)"/>
<path d="M1016 383 Q1020 394 1040 395 Q1060 394 1067 381 Q1050 386 1016 383 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1018 386 Q1040 389 1065 384" fill="none" stroke="#b4c2dc" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1024 383 Q1040 387 1058 382 L1054 379 Q1040 383 1022 380 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1018 382 Q1023 377 1032 377.6 Q1044 376.1 1056 378.2 Q1063 379.1 1062 382 Q1054 385 1044 382 Q1034 385.5 1026 383 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="1152" cy="405" rx="23.4" ry="4" fill="rgba(14,20,60,.34)"/>
<path d="M1171.6 395.9 Q1168 405.8 1150 406.7 Q1132 405.8 1125.7 394.1 Q1141 398.6 1171.6 395.9 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1169.8 398.6 Q1150 401.3 1127.5 396.8" fill="none" stroke="#b4c2dc" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1164.4 395.9 Q1150 399.5 1133.8 395 L1137.4 392.3 Q1150 395.9 1166.2 393.2 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1130 395.2 Q1135 390.2 1142.8 390.8 Q1153.6 389.3 1164 391.4 Q1171 392.3 1170 395.2 Q1162 398.2 1154 395.2 Q1144 398.7 1138 396.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-85.2" cy="403" rx="36.8" ry="6.4" fill="rgba(14,20,60,.34)"/>
<path d="M-126.8 400 Q-130 382.4 -114 372.8 L-104.4 353.6 L-93.2 368 L-80.4 348.8 L-69.2 374.4 Q-51.6 382.4 -53.2 400 Q-90 404 -126.8 400 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-80.4 348.8 L-69.2 374.4 Q-51.6 382.4 -53.2 400 Q-74 403 -86.8 400 L-83.6 368 Z" fill="#6399d2"/>
<path d="M-104.4 353.6 L-101.2 393.6 M-117.2 376 L-122 395.2" fill="none" stroke="#dbe8ff" stroke-width="2.2399999999999998" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-109.6 360.4 Q-104.6 355.2 -102.8 355.8 Q-98 354.2 -95.6 356.5 Q-88.6 357.4 -89.6 360.4 Q-97.6 363.4 -95.6 360.4 Q-105.6 363.9 -101.6 361.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-87.2 355.6 Q-82.2 350.4 -80.9 351 Q-76.6 349.4 -74.8 351.7 Q-67.8 352.6 -68.8 355.6 Q-76.8 358.6 -74 355.6 Q-84 359.1 -79.2 356.6 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-250" cy="400" rx="26.4" ry="7.2" fill="#dbe8ff" opacity="0.2"/><path d="M-271.6 396.8L-260.4 404.8L-239.6 404.8L-225.2 395.2L-228.4 384L-249.2 377.6L-268.4 382.4Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-271.6 393.2L-260.4 401.2L-239.6 401.2L-225.2 391.6L-228.4 380.4L-249.2 374L-268.4 378.8Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-263.6 387.2L-252.4 393.6L-242.8 390.4" fill="none" stroke="#5181bb" stroke-width="1.1" stroke-linecap="round"/><path d="M-266.8 382.4Q-255.6 377.6 -244.4 380" fill="none" stroke="#dbe8ff" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="-310" cy="427.8" rx="63.8" ry="17.6" fill="#dbe8ff" opacity="0.2"/><ellipse cx="-310" cy="420.1" rx="57.2" ry="24.2" fill="#4672a7" stroke="#2b1a10" stroke-width="2.9"/><ellipse cx="-310" cy="413.5" rx="55" ry="22" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.9"/><ellipse cx="-266" cy="414.6" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-271.9" cy="422.3" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-288" cy="427.9" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-310" cy="430" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-332" cy="427.9" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-348.1" cy="422.3" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-354" cy="414.6" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-348.1" cy="406.9" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-332" cy="401.3" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-310" cy="399.2" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-288" cy="401.3" rx="4.4" ry="2.4" fill="#546784"/><ellipse cx="-271.9" cy="406.9" rx="4.4" ry="2.4" fill="#546784"/><path d="M-343 421.2L-327.6 427.8L-312.2 423.4M-299 419L-285.8 425.6" fill="none" stroke="#5181bb" stroke-width="1.8" stroke-linecap="round"/><path d="M-338.6 403.6Q-321 394.8 -299 399.2" fill="none" stroke="#dbe8ff" stroke-width="2.4" stroke-linecap="round"/>
<ellipse cx="-60" cy="440" rx="13.2" ry="3.6" fill="#dbe8ff" opacity="0.2"/><path d="M-70.8 438.4L-65.2 442.4L-54.8 442.4L-47.6 437.6L-49.2 432L-59.6 428.8L-69.2 431.2Z" fill="#4672a7" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/><path d="M-70.8 436.6L-65.2 440.6L-54.8 440.6L-47.6 435.8L-49.2 430.2L-59.6 427L-69.2 429.4Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/><path d="M-66.8 433.6L-61.2 436.8L-56.4 435.2" fill="none" stroke="#5181bb" stroke-width="0.6" stroke-linecap="round"/><path d="M-68.4 431.2Q-62.8 428.8 -57.2 430" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linecap="round"/>
<ellipse cx="-193.4" cy="473" rx="50.6" ry="8.8" fill="rgba(14,20,60,.34)"/>
<path d="M-250.6 470 Q-255 445.8 -233 432.6 L-219.8 406.2 L-204.4 426 L-186.8 399.6 L-171.4 434.8 Q-147.2 445.8 -149.4 470 Q-200 475.5 -250.6 470 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-186.8 399.6 L-171.4 434.8 Q-147.2 445.8 -149.4 470 Q-178 473 -195.6 470 L-191.2 426 Z" fill="#6399d2"/>
<path d="M-219.8 406.2 L-215.4 461.2 M-237.4 437 L-244 463.4" fill="none" stroke="#dbe8ff" stroke-width="3.08" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-226.2 414.8 Q-221.2 408.4 -217.6 409.3 Q-211 407.1 -206.2 410.2 Q-199.2 411.5 -200.2 414.8 Q-208.2 417.8 -209.2 414.8 Q-219.2 418.3 -218.2 415.8 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-195.4 408.2 Q-190.4 401.8 -187.5 402.7 Q-181.5 400.5 -177.6 403.6 Q-170.6 404.9 -171.6 408.2 Q-179.6 411.2 -179.5 408.2 Q-189.5 411.7 -187.4 409.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-150" cy="470" rx="23.1" ry="6.3" fill="#dbe8ff" opacity="0.2"/><path d="M-168.9 467.2L-159.1 474.2L-140.9 474.2L-128.3 465.8L-131.1 456L-149.3 450.4L-166.1 454.6Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-168.9 464.1L-159.1 471.1L-140.9 471.1L-128.3 462.7L-131.1 452.9L-149.3 447.3L-166.1 451.5Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-161.9 458.8L-152.1 464.4L-143.7 461.6" fill="none" stroke="#5181bb" stroke-width="1" stroke-linecap="round"/><path d="M-164.7 454.6Q-154.9 450.4 -145.1 452.5" fill="none" stroke="#dbe8ff" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="-20" cy="470" rx="16.5" ry="4.5" fill="#dbe8ff" opacity="0.2"/><path d="M-33.5 468L-26.5 473L-13.5 473L-4.5 467L-6.5 460L-19.5 456L-31.5 459Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M-33.5 465.8L-26.5 470.8L-13.5 470.8L-4.5 464.8L-6.5 457.8L-19.5 453.8L-31.5 456.8Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M-28.5 462L-21.5 466L-15.5 464" fill="none" stroke="#5181bb" stroke-width="0.7" stroke-linecap="round"/><path d="M-30.5 459Q-23.5 456 -16.5 457.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="-330" cy="500" rx="23.1" ry="6.3" fill="#dbe8ff" opacity="0.2"/><path d="M-348.9 497.2L-339.1 504.2L-320.9 504.2L-308.3 495.8L-311.1 486L-329.3 480.4L-346.1 484.6Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-348.9 494.1L-339.1 501.1L-320.9 501.1L-308.3 492.7L-311.1 482.9L-329.3 477.3L-346.1 481.5Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M-341.9 488.8L-332.1 494.4L-323.7 491.6" fill="none" stroke="#5181bb" stroke-width="1" stroke-linecap="round"/><path d="M-344.7 484.6Q-334.9 480.4 -325.1 482.5" fill="none" stroke="#dbe8ff" stroke-width="1.5" stroke-linecap="round"/>
<path d="M-62 536 V506 M-48 536 V502" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-62 536 V506 M-48 536 V502" fill="none" stroke="#55476d" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-70 510 L-42 504 L-40 480 L-68 484 Z" fill="#b4c2dc" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-62 498 L-56 490 L-52 498 L-48 492" fill="none" stroke="#2b4b88" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-54" cy="504" r="1.4" fill="#6a3149"/>
<path d="M-58 484 l3 -4 M-48 482 l3 -4" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1062" cy="561" rx="23.4" ry="4" fill="rgba(14,20,60,.34)"/>
<path d="M1038.4 551.9 Q1042 561.8 1060 562.7 Q1078 561.8 1084.3 550.1 Q1069 554.6 1038.4 551.9 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1040.2 554.6 Q1060 557.3 1082.5 552.8" fill="none" stroke="#b4c2dc" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1045.6 551.9 Q1060 555.5 1076.2 551 L1072.6 548.3 Q1060 551.9 1043.8 549.2 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1040 551.2 Q1045 546.2 1052.8 546.8 Q1063.6 545.3 1074 547.4 Q1081 548.3 1080 551.2 Q1072 554.2 1064 551.2 Q1054 554.7 1048 552.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-256" cy="558" rx="60" ry="9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="-260" cy="554.2" rx="50.4" ry="10.8" fill="#4672a7" stroke="#2b1a10" stroke-width="2.3"/><ellipse cx="-260" cy="550.6" rx="48.6" ry="9.9" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.3"/><rect x="-261.8" y="484" width="4.5" height="41.4" fill="#392f49" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-257.3 487.6Q-233 494.8 -234.8 516.4L-257.3 518.2Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-292.4 527.2Q-287 547 -260 548.8Q-231.2 547 -225.8 525.4L-233 523.6H-285.2Z" fill="#392f49" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-287 532.6Q-260 539.8 -231.2 530.8" fill="none" stroke="#55476d" stroke-width="2.7" stroke-linecap="round"/><path d="M-288.8 525.4Q-260 516.4 -229.4 525.4Q-236.6 529 -260 527.2Q-279.8 529 -288.8 525.4Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M-278 545.2L-269 550.6M-249.2 547.9L-240.2 545.2" fill="none" stroke="#5181bb" stroke-width="1.4" stroke-linecap="round"/>
<ellipse cx="-284.6" cy="563" rx="41.4" ry="7.2" fill="rgba(14,20,60,.34)"/>
<path d="M-331.4 560 Q-335 540.2 -317 529.4 L-306.2 507.8 L-293.6 524 L-279.2 502.4 L-266.6 531.2 Q-246.8 540.2 -248.6 560 Q-290 564.5 -331.4 560 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-279.2 502.4 L-266.6 531.2 Q-246.8 540.2 -248.6 560 Q-272 563 -286.4 560 L-282.8 524 Z" fill="#6399d2"/>
<path d="M-306.2 507.8 L-302.6 552.8 M-320.6 533 L-326 554.6" fill="none" stroke="#dbe8ff" stroke-width="2.52" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-311.8 515.2 Q-306.8 509.6 -304.4 510.3 Q-299 508.5 -295.8 511 Q-288.8 512.1 -289.8 515.2 Q-297.8 518.2 -296.8 515.2 Q-306.8 518.7 -303.8 516.2 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-286.6 509.8 Q-281.6 504.2 -279.7 504.9 Q-274.9 503.1 -272.4 505.6 Q-265.4 506.7 -266.4 509.8 Q-274.4 512.8 -272.5 509.8 Q-282.5 513.3 -278.6 510.8 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="962" cy="551" rx="26" ry="4" fill="rgba(14,20,60,.34)"/>
<path d="M940 440 L980 442 L982 548 L938 546 Z" fill="#504365" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M939 448 L981 449" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 457 L981 458" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 466 L981 467" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 475 L981 476" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 484 L981 485" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 493 L981 494" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 502 L981 503" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 511 L981 512" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 520 L981 521" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 529 L981 530" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M939 538 L981 539" fill="none" stroke="#352c44" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M936 460 V450" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936 460 V450" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="936" cy="450" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M930.6 451 Q935.6 446.6 934.6 447.1 Q936.7 445.9 935.4 447.6 Q942.4 448.3 941.4 451 Q933.4 454 940 451 Q930 454.5 938.6 452 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M984 460 V450" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M984 460 V450" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="984" cy="450" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M978.6 451 Q983.6 446.6 982.6 447.1 Q984.7 445.9 983.4 447.6 Q990.4 448.3 989.4 451 Q981.4 454 988 451 Q978 454.5 986.6 452 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M936 502 V492" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936 502 V492" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="936" cy="492" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M930.6 493 Q935.6 488.6 934.6 489.1 Q936.7 487.9 935.4 489.6 Q942.4 490.3 941.4 493 Q933.4 496 940 493 Q930 496.5 938.6 494 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M984 502 V492" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M984 502 V492" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="984" cy="492" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M978.6 493 Q983.6 488.6 982.6 489.1 Q984.7 487.9 983.4 489.6 Q990.4 490.3 989.4 493 Q981.4 496 988 493 Q978 496.5 986.6 494 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M936 544 V534" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936 544 V534" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="936" cy="534" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M930.6 535 Q935.6 530.6 934.6 531.1 Q936.7 529.9 935.4 531.6 Q942.4 532.3 941.4 535 Q933.4 538 940 535 Q930 538.5 938.6 536 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M984 544 V534" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M984 544 V534" fill="none" stroke="#352c44" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="984" cy="534" rx="3" ry="1.6" fill="#55476d" stroke="#2b1a10" stroke-width="1"/>
<path d="M978.6 535 Q983.6 530.6 982.6 531.1 Q984.7 529.9 983.4 531.6 Q990.4 532.3 989.4 535 Q981.4 538 988 535 Q978 538.5 986.6 536 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="953.6" cy="470.5" rx="6.4" ry="1.9" fill="rgba(14,20,60,.34)"/>
<path d="M946.8 470 Q945.6 463.6 946.8 457.2 H957.2 Q958.4 463.6 957.2 470 Q952 471.6 946.8 470 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="952" cy="457.2" rx="5.2" ry="1.8" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M946.4 460.4 Q952 462.3 957.6 460.4" fill="none" stroke="#525863" stroke-width="1.36" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M946.4 466.8 Q952 468.7 957.6 466.8" fill="none" stroke="#525863" stroke-width="1.36" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950.1 458 V469.2" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="969.6" cy="494.5" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M960.8 494 L960.5 486 L975.5 486 L975.2 494 Q968 495.3 960.8 494 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M960.6 490 H975.4" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M964 494 V486 M972 494 V486" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M961.8 484.4 L959.9 482.1 L960.1 484.1 L959.2 485.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M961.2 484.3 Q965 482.5 969.1 485 Q970.5 486.2 968.7 486.7 Q964 487.5 961.2 484.3 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M964.7 484.1 Q967 483.8 968.5 485" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="969" cy="485.5" r="0.4" fill="#2b1a10"/>
<path d="M966.9 485.8 L964.4 484.6 L965.4 486.2 L965.3 488 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M966.4 485.9 Q968.8 482.8 973.2 483.3 Q974.9 483.7 973.6 484.9 Q970 487.5 966.4 485.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M969.2 484.3 Q971 483.1 972.7 483.5" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="973.3" cy="483.8" r="0.4" fill="#2b1a10"/>
<circle cx="986" cy="436" r="10" fill="#ff9f2e" opacity="0.06300000000000001"/>
<circle cx="986" cy="436" r="6.8" fill="#ff9f2e" opacity="0.09000000000000001"/>
<circle cx="986" cy="436" r="4" fill="#ff9f2e" opacity="0.14400000000000002"/>
<path d="M986 450 V434" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="986" cy="432" r="3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="1184" cy="590" rx="60" ry="9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="1180" cy="583.8" rx="61.6" ry="13.2" fill="#4672a7" stroke="#2b1a10" stroke-width="2.9"/><ellipse cx="1180" cy="579.4" rx="59.4" ry="12.1" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.9"/><rect x="1177.8" y="498" width="5.5" height="50.6" fill="#392f49" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M1183.3 502.4Q1213 511.2 1210.8 537.6L1183.3 539.8Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M1140.4 550.8Q1147 575 1180 577.2Q1215.2 575 1221.8 548.6L1213 546.4H1149.2Z" fill="#392f49" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1147 557.4Q1180 566.2 1215.2 555.2" fill="none" stroke="#55476d" stroke-width="3.3" stroke-linecap="round"/><path d="M1144.8 548.6Q1180 537.6 1217.4 548.6Q1208.6 553 1180 550.8Q1155.8 553 1144.8 548.6Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M1158 572.8L1169 579.4M1193.2 576.1L1204.2 572.8" fill="none" stroke="#5181bb" stroke-width="1.8" stroke-linecap="round"/>
<ellipse cx="-328" cy="585" rx="7" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M-330 584 V554" fill="none" stroke="#2b1a10" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-330 584 V554" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-335 570 L-330 556 L-325 570 Q-330 573 -335 570 Z" fill="#1f3350" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-333.4 570 L-330 561 L-326.6 570" fill="none" stroke="#2e4a6c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-330 554 l9 2 l-1 5 l-8 -1 Z" fill="#574771" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M-336.4 571 Q-331.4 566.6 -331.8 567.1 Q-329.1 565.9 -329.6 567.6 Q-322.6 568.3 -323.6 571 Q-331.6 574 -326 571 Q-336 574.5 -328.4 572 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-248" cy="587" rx="7" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M-250 586 V556" fill="none" stroke="#2b1a10" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-250 586 V556" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-255 572 L-250 558 L-245 572 Q-250 575 -255 572 Z" fill="#1f3350" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-253.4 572 L-250 563 L-246.6 572" fill="none" stroke="#2e4a6c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-250 556 l9 2 l-1 5 l-8 -1 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M-256.4 573 Q-251.4 568.6 -251.8 569.1 Q-249.1 567.9 -249.6 569.6 Q-242.6 570.3 -243.6 573 Q-251.6 576 -246 573 Q-256 576.5 -248.4 574 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-168" cy="585" rx="7" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M-170 584 V554" fill="none" stroke="#2b1a10" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-170 584 V554" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-175 570 L-170 556 L-165 570 Q-170 573 -175 570 Z" fill="#1f3350" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-173.4 570 L-170 561 L-166.6 570" fill="none" stroke="#2e4a6c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-170 554 l9 2 l-1 5 l-8 -1 Z" fill="#574771" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M-176.4 571 Q-171.4 566.6 -171.8 567.1 Q-169.1 565.9 -169.6 567.6 Q-162.6 568.3 -163.6 571 Q-171.6 574 -166 571 Q-176 574.5 -168.4 572 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-98" cy="587" rx="7" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M-100 586 V556" fill="none" stroke="#2b1a10" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 586 V556" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-105 572 L-100 558 L-95 572 Q-100 575 -105 572 Z" fill="#1f3350" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-103.4 572 L-100 563 L-96.6 572" fill="none" stroke="#2e4a6c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-100 556 l9 2 l-1 5 l-8 -1 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M-106.4 573 Q-101.4 568.6 -101.8 569.1 Q-99.1 567.9 -99.6 569.6 Q-92.6 570.3 -93.6 573 Q-101.6 576 -96 573 Q-106 576.5 -98.4 574 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-28" cy="585" rx="7" ry="2" fill="rgba(14,20,60,.34)"/>
<path d="M-30 584 V554" fill="none" stroke="#2b1a10" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-30 584 V554" fill="none" stroke="#55476d" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-35 570 L-30 556 L-25 570 Q-30 573 -35 570 Z" fill="#1f3350" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-33.4 570 L-30 561 L-26.6 570" fill="none" stroke="#2e4a6c" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-30 554 l9 2 l-1 5 l-8 -1 Z" fill="#574771" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<path d="M-36.4 571 Q-31.4 566.6 -31.8 567.1 Q-29.1 565.9 -29.6 567.6 Q-22.6 568.3 -23.6 571 Q-31.6 574 -26 571 Q-36 574.5 -28.4 572 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="-20" cy="604" rx="28" ry="4.4" fill="rgba(14,20,60,.34)"/>
<path d="M-42 598 H2 Q10 598 8 588" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-42 598 H2 Q10 598 8 588" fill="none" stroke="#525863" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-36 596 L-32 576 L4 582 L2 596 Z" fill="#504365" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M-34 588 L2 589" fill="none" stroke="#352c44" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-58 588.1 L-60.6 584.2 L-60.6 587.3 L-62.4 590 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-58.9 587.9 Q-52.5 585.5 -46.4 590.2 Q-44.3 592.4 -47.3 593 Q-54.9 593.4 -58.9 587.9 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-53.3 588.1 Q-49.5 588 -47.3 590.1" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-46.7" cy="591" r="0.6" fill="#2b1a10"/>
<path d="M-71.5 599 L-76.2 598.1 L-73.9 600.3 L-73.2 603.4 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-72.3 599.5 Q-69.6 593.2 -62 592.1 Q-58.9 592.1 -60.6 594.7 Q-65.6 600.5 -72.3 599.5 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-68.3 595.6 Q-65.7 592.8 -62.7 592.7" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-61.6" cy="592.9" r="0.6" fill="#2b1a10"/>
<path d="M-30.3 611.4 L-33.5 608 L-33 611.1 L-34.2 614.1 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-31.2 611.3 Q-25.4 607.7 -18.5 611.1 Q-15.9 612.8 -18.8 614 Q-26.2 615.9 -31.2 611.3 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-25.6 610.4 Q-21.9 609.5 -19.4 611.2" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-18.6" cy="611.9" r="0.6" fill="#2b1a10"/>
<path d="M24.6 595.7 L29.4 595.6 L26.6 593.9 L25.2 591.1 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M25.3 595.1 Q24.1 601.8 17 604.7 Q14 605.5 15 602.6 Q18.5 595.7 25.3 595.1 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M22.3 599.8 Q20.5 603.2 17.5 604" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="16.4" cy="604.1" r="0.6" fill="#2b1a10"/>
<path d="M-86.2 602.7 L-89.1 599 L-88.8 602.2 L-90.3 605 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-87.1 602.6 Q-80.9 599.6 -74.4 603.7 Q-72.1 605.6 -75 606.5 Q-82.6 607.7 -87.1 602.6 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-81.5 602.2 Q-77.7 601.7 -75.3 603.7" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-74.6" cy="604.5" r="0.6" fill="#2b1a10"/>
<path d="M24.5 583 L22.8 578.6 L22.1 581.7 L19.8 583.9 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M23.7 582.5 Q30.4 581.5 35.4 587.3 Q37.1 589.9 34 589.9 Q26.4 588.8 23.7 582.5 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M29.1 583.9 Q32.9 584.5 34.6 587.1" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="35" cy="588" r="0.6" fill="#2b1a10"/>
<path d="M-42.3 568.1 L-40.7 563.7 L-43.3 565.6 L-46.4 565.9 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M-42.6 567.3 Q-36.8 570.8 -36.7 578.5 Q-37.1 581.5 -39.4 579.6 Q-44.5 573.8 -42.6 567.3 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-39.3 571.8 Q-36.8 574.7 -37.2 577.7" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="-37.5" cy="578.8" r="0.6" fill="#2b1a10"/>
<ellipse cx="15.6" cy="580.5" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M6.8 580 L6.5 572 L21.5 572 L21.2 580 Q14 581.3 6.8 580 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M6.6 576 H21.4" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M10 580 V572 M18 580 V572" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M7.8 570.4 L5.9 568.1 L6.1 570.1 L5.2 571.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M7.2 570.3 Q11 568.5 15.1 571 Q16.5 572.2 14.7 572.7 Q10 573.5 7.2 570.3 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M10.7 570.1 Q13 569.8 14.5 571" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="15" cy="571.5" r="0.4" fill="#2b1a10"/>
<path d="M12.9 571.8 L10.4 570.6 L11.4 572.2 L11.3 574 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M12.4 571.9 Q14.8 568.8 19.2 569.3 Q20.9 569.7 19.6 570.9 Q16 573.5 12.4 571.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M15.2 570.3 Q17 569.1 18.7 569.5" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="19.3" cy="569.8" r="0.4" fill="#2b1a10"/>
<ellipse cx="-170" cy="602.6" rx="40.6" ry="11.2" fill="#dbe8ff" opacity="0.2"/><ellipse cx="-170" cy="597.7" rx="36.4" ry="15.4" fill="#4672a7" stroke="#2b1a10" stroke-width="1.8"/><ellipse cx="-170" cy="593.5" rx="35" ry="14" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.8"/><ellipse cx="-142" cy="594.2" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-145.8" cy="599.1" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-156" cy="602.7" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-170" cy="604" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-184" cy="602.7" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-194.2" cy="599.1" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-198" cy="594.2" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-194.2" cy="589.3" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-184" cy="585.7" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-170" cy="584.4" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-156" cy="585.7" rx="2.8" ry="1.5" fill="#546784"/><ellipse cx="-145.8" cy="589.3" rx="2.8" ry="1.5" fill="#546784"/><path d="M-191 598.4L-181.2 602.6L-171.4 599.8M-163 597L-154.6 601.2" fill="none" stroke="#5181bb" stroke-width="1.1" stroke-linecap="round"/><path d="M-188.2 587.2Q-177 581.6 -163 584.4" fill="none" stroke="#dbe8ff" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="244.7" cy="617.4" rx="11.8" ry="2.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="241.7" cy="616.4" rx="10.1" ry="2.4" fill="rgba(30,20,50,.3)"/><path d="M230.3 615.7L232.3 607.6L239 602.9L247.1 604.9L250.4 612.3L248.4 616.4Z" fill="#546784" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M233 608.3L239 604.3L240.4 609L233.6 614.4Z" fill="#728bb2"/><path d="M232.3 608.3L239 602.9L247.1 604.9L249.1 609.6Q245.1 607.6 241.7 609.6Q237.7 607.6 232.3 610.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="190.5" cy="618.4" rx="11.6" ry="2.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="187.5" cy="617.4" rx="9.9" ry="2.3" fill="rgba(30,20,50,.3)"/><path d="M176.2 616.7L178.2 608.8L184.8 604.1L192.8 606.1L196.1 613.4L194.1 617.4Z" fill="#546784" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M178.9 609.4L184.8 605.4L186.1 610.1L179.5 615.4Z" fill="#728bb2"/><path d="M178.2 609.4L184.8 604.1L192.8 606.1L194.8 610.8Q190.8 608.8 187.5 610.8Q183.5 608.8 178.2 611.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="493.6" cy="624.2" rx="14.5" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="486.7" cy="623.2" rx="17.3" ry="3.9" fill="rgba(20,30,40,.35)"/><rect x="478.9" y="609" width="7.1" height="14.2" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M482 576L499.3 610.6H464.7Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M482 576L490.7 593.3Q486.3 590.1 482 594.1Q477.7 590.1 473.4 593.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M482 561.8L496.2 591.7H467.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M482 561.8L491.3 581.5Q486.7 578.3 482 582.3Q477.4 578.3 472.7 581.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M482 552.4L492.2 576H471.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M482 552.4L486.8 563.4Q484.4 560.2 482 564.2Q479.7 560.2 477.2 563.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="368.1" cy="636" rx="14.9" ry="3.8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="361.1" cy="635" rx="17.7" ry="4" fill="rgba(20,30,40,.35)"/><rect x="353.1" y="620.5" width="7.2" height="14.5" fill="#30293e" stroke="#2b1a10" stroke-width="2"/><path d="M356.3 586.7L374 622.1H338.6Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M356.3 586.7L365.1 604.4Q360.7 601.2 356.3 605.2Q351.9 601.2 347.4 604.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M356.3 572.2L370.8 602.8H341.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M356.3 572.2L365.8 592.4Q361 589.1 356.3 593.2Q351.5 589.1 346.8 592.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M356.3 562.6L366.8 586.7H345.8Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M356.3 562.6L361.2 573.9Q358.7 570.6 356.3 574.7Q353.9 570.6 351.4 573.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="436.4" cy="636.2" rx="19.5" ry="5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="427.3" cy="635.2" rx="23.2" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="416.7" y="616.2" width="9.5" height="19" fill="#30293e" stroke="#2b1a10" stroke-width="2.6"/><path d="M420.9 572L444.1 618.3H397.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M420.9 572L432.5 595.2Q426.7 591 420.9 596.2Q415.1 591 409.4 595.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M420.9 553L439.9 593.1H402Z" fill="#1f3350" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M420.9 553L433.4 579.4Q427.2 575.1 420.9 580.4Q414.7 575.1 408.5 579.4Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M420.9 540.4L434.6 572H407.2Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M420.9 540.4L427.4 555.1Q424.1 550.9 420.9 556.2Q417.8 550.9 414.5 555.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/>
<ellipse cx="-247" cy="643" rx="23" ry="4" fill="rgba(14,20,60,.34)"/>
<path d="M-273 640 Q-275 629 -265 623 L-259 611 L-252 620 L-244 608 L-237 624 Q-226 629 -227 640 Q-250 642.5 -273 640 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M-244 608 L-237 624 Q-226 629 -227 640 Q-240 643 -248 640 L-246 620 Z" fill="#6399d2"/>
<path d="M-259 611 L-257 636 M-267 625 L-270 637" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-263 616 Q-258 612 -258 612.4 Q-255 611.4 -255 612.8 Q-248 613.4 -249 616 Q-257 619 -252 616 Q-262 619.5 -255 617 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-249 613 Q-244 609 -244.3 609.4 Q-241.6 608.4 -242 609.8 Q-235 610.4 -236 613 Q-244 616 -238.5 613 Q-248.5 616.5 -241 614 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="680.5" cy="651.2" rx="15.2" ry="3.9" fill="rgba(14,20,60,.34)"/>
<ellipse cx="673.3" cy="650.2" rx="18.2" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="665" y="635.4" width="7.4" height="14.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M668.3 600.7L686.5 637H650.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M668.3 600.7L677.4 618.9Q672.9 615.6 668.3 619.7Q663.8 615.6 659.3 618.9Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M668.3 585.9L683.2 617.2H653.5Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M668.3 585.9L678.1 606.5Q673.2 603.2 668.3 607.3Q663.5 603.2 658.6 606.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M668.3 576L679.1 600.7H657.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M668.3 576L673.4 587.5Q670.8 584.2 668.3 588.3Q665.9 584.2 663.3 587.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="253.6" cy="653.1" rx="12.8" ry="3.3" fill="rgba(14,20,60,.34)"/>
<ellipse cx="247.6" cy="652.1" rx="15.3" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="240.6" y="639.6" width="6.2" height="12.5" fill="#30293e" stroke="#2b1a10" stroke-width="1.7"/><path d="M243.4 610.4L258.7 641H228.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M243.4 610.4L251.1 625.7Q247.2 622.9 243.4 626.4Q239.6 622.9 235.8 625.7Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M243.4 597.9L255.9 624.3H230.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M243.4 597.9L251.6 615.3Q247.5 612.5 243.4 616Q239.3 612.5 235.2 615.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M243.4 589.6L252.4 610.4H234.4Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M243.4 589.6L247.7 599.3Q245.5 596.5 243.4 600Q241.3 596.5 239.2 599.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="606.6" cy="653.6" rx="16.9" ry="4.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="598.6" cy="652.6" rx="20.1" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="589.5" y="636.2" width="8.2" height="16.4" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M593.2 597.9L613.2 638.1H573.1Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M593.2 597.9L603.2 618Q598.2 614.3 593.2 618.9Q588.1 614.3 583.1 618Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M593.2 581.5L609.6 616.2H576.7Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M593.2 581.5L603.9 604.3Q598.5 600.7 593.2 605.2Q587.8 600.7 582.4 604.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M593.2 570.6L605 597.9H581.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M593.2 570.6L598.7 583.3Q595.9 579.7 593.2 584.3Q590.4 579.7 587.6 583.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-238 645.8 L-258.7 645.3 M-258.7 645.3 L-273.4 648 L-281.4 658.6 M-281.4 658.6 L-282.1 667.7 L-282 684.3 L-286.8 700.3" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M-238 645.8 L-258.7 645.3 M-258.7 645.3 L-273.4 648 L-281.4 658.6 M-281.4 658.6 L-282.1 667.7 L-282 684.3 L-286.8 700.3" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-245 605.9 L-250.8 589.4 L-246.8 572.2 L-246.3 557.6 M-246.3 557.6 L-255.9 548.2 L-267.3 537.1 L-272.6 525.5" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M-245 605.9 L-250.8 589.4 L-246.8 572.2 L-246.3 557.6 M-246.3 557.6 L-255.9 548.2 L-267.3 537.1 L-272.6 525.5" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M193.9 281.9 L206.3 277.2 M206.3 277.2 L219.1 268.5 M219.1 268.5 L222 260.5 M222 260.5" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M193.9 281.9 L206.3 277.2 M206.3 277.2 L219.1 268.5 M219.1 268.5 L222 260.5 M222 260.5" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M804.6 369.2 L807 379 L806.7 396.5 L798.7 410.2" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M804.6 369.2 L807 379 L806.7 396.5 L798.7 410.2" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-254.5 244.2 L-250.2 234.8 M-250.2 234.8 L-232.7 223.9 L-220.9 211.5 L-217.2 196 L-216.5 178.1 L-218.4 161.3" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M-254.5 244.2 L-250.2 234.8 M-250.2 234.8 L-232.7 223.9 L-220.9 211.5 L-217.2 196 L-216.5 178.1 L-218.4 161.3" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M27.5 495.6 L7.4 492.4 L-8.6 493.6 L-18.3 499.8" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M27.5 495.6 L7.4 492.4 L-8.6 493.6 L-18.3 499.8" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M129.5 472.9 L131.2 459.2 L128.5 442.8 M128.5 442.8 L120.4 434 L124.4 424.6 M124.4 424.6" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M129.5 472.9 L131.2 459.2 L128.5 442.8 M128.5 442.8 L120.4 434 L124.4 424.6 M124.4 424.6" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M863.8 327.1 L859.7 336.4 L860.5 347.1 L869 354.4 L882.3 356.4" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M863.8 327.1 L859.7 336.4 L860.5 347.1 L869 354.4 L882.3 356.4" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M486.7 150.1 L477.6 161.7 M477.6 161.7 L459.7 168.8 M459.7 168.8 L443.6 172 M443.6 172 L423.3 172.5 L410.4 181.8" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M486.7 150.1 L477.6 161.7 M477.6 161.7 L459.7 168.8 M459.7 168.8 L443.6 172 M443.6 172 L423.3 172.5 L410.4 181.8" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M463.5 230.1 L483.7 224.4 L496.8 225 L508.2 219.5 L521.4 208.7" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M463.5 230.1 L483.7 224.4 L496.8 225 L508.2 219.5 L521.4 208.7" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M59.5 142.9 L55.2 129.6 L49.5 119.4 L55.1 105.2" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M59.5 142.9 L55.2 129.6 L49.5 119.4 L55.1 105.2" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M20.6 330.2 L24.9 318.7 L29.8 309.6 M29.8 309.6 L26.6 292.8 L10.7 287.1 M10.7 287.1 L5.6 271.7 M5.6 271.7" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M20.6 330.2 L24.9 318.7 L29.8 309.6 M29.8 309.6 L26.6 292.8 L10.7 287.1 M10.7 287.1 L5.6 271.7 M5.6 271.7" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-210.7 103.1 L-221.4 89.9 M-221.4 89.9 L-234.8 86.2 M-234.8 86.2 L-245.6 80.8 L-268.1 77" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M-210.7 103.1 L-221.4 89.9 M-221.4 89.9 L-234.8 86.2 M-234.8 86.2 L-245.6 80.8 L-268.1 77" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M305.5 421 L313.2 410.7 M313.2 410.7 L331.4 407.8 L353.6 412.4 M353.6 412.4 L369.7 413.1 M369.7 413.1 L381.8 413.4 M381.8 413.4" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M305.5 421 L313.2 410.7 M313.2 410.7 L331.4 407.8 L353.6 412.4 M353.6 412.4 L369.7 413.1 M369.7 413.1 L381.8 413.4 M381.8 413.4" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M476.3 44.6 L465 39 M465 39 L449.9 35.6 L431.4 34 L417.1 39.1 M417.1 39.1 L396.5 37.2 L384.1 35.1" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M476.3 44.6 L465 39 M465 39 L449.9 35.6 L431.4 34 L417.1 39.1 M417.1 39.1 L396.5 37.2 L384.1 35.1" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-7.4 490.3 L3.1 500.4 L14.1 513.6 L22.2 523.6 L37.8 531.9 L36.4 542.7" fill="none" stroke="#7fe0ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.18"/>
<path d="M-7.4 490.3 L3.1 500.4 L14.1 513.6 L22.2 523.6 L37.8 531.9 L36.4 542.7" fill="none" stroke="#7fe0ff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="250" cy="96" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="250" cy="96" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M261.4 98.4 L262.4 103.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M251.5 102.2 L242.6 105.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M240.1 99.7 L230.2 97.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M238.6 93.6 L237.6 88.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M248.5 89.8 L257.4 86.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M259.9 92.3 L269.8 94.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="560" cy="92" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="560" cy="92" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M571.4 94.4 L572.4 99.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M561.5 98.2 L552.6 101.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M550.1 95.7 L540.2 93.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M548.6 89.6 L547.6 84.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M558.5 85.8 L567.4 82.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M569.9 88.3 L579.8 90.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="706" cy="384" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="706" cy="384" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M717.4 386.4 L718.4 391.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M707.5 390.2 L698.6 393.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M696.1 387.7 L686.2 385.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M694.6 381.6 L693.6 376.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M704.5 377.8 L713.4 374.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M715.9 380.3 L725.8 382.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="304" cy="424" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="304" cy="424" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M315.4 426.4 L316.4 431.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M305.5 430.2 L296.6 433.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M294.1 427.7 L284.2 425.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M292.6 421.6 L291.6 416.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M302.5 417.8 L311.4 414.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M313.9 420.3 L323.8 422.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="160" cy="316" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="160" cy="316" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M171.4 318.4 L172.4 323.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M161.5 322.2 L152.6 325.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M150.1 319.7 L140.2 317.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M148.6 313.6 L147.6 308.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M158.5 309.8 L167.4 306.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M169.9 312.3 L179.8 314.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="548" cy="330" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="548" cy="330" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M559.4 332.4 L560.4 337.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M549.5 336.2 L540.6 339.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M538.1 333.7 L528.2 331.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M536.6 327.6 L535.6 322.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M546.5 323.8 L555.4 320.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M557.9 326.3 L567.8 328.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="786" cy="426" rx="20" ry="10" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="786" cy="426" rx="12.4" ry="6.2" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M797.4 428.4 L798.4 433.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M787.5 432.2 L778.6 435.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M776.1 429.7 L766.2 427.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M774.6 423.6 L773.6 418.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M784.5 419.8 L793.4 416.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M795.9 422.3 L805.8 424.5" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-250" cy="470" rx="30" ry="15" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="-250" cy="470" rx="18.6" ry="9.3" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M-232.9 473.6 L-231.4 481.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-247.7 479.2 L-261 483.9" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-264.8 475.6 L-279.7 472.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-267.1 466.4 L-268.6 458.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-252.3 460.8 L-239 456.1" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-235.2 464.4 L-220.3 467.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-300" cy="380" rx="30" ry="15" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="-300" cy="380" rx="18.6" ry="9.3" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M-282.9 383.6 L-281.4 391.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-297.7 389.2 L-311 393.9" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-314.8 385.6 L-329.7 382.2" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-317.1 376.4 L-318.6 368.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-302.3 370.8 L-289 366.1" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-285.2 374.4 L-270.3 377.8" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="130" cy="176" rx="60" ry="8" fill="rgba(14,20,60,.34)"/>
<ellipse cx="74" cy="173" rx="7.1" ry="1.7" fill="rgba(14,20,60,.34)"/>
<path d="M67.8 172 L67.8 166.1 L76.2 166.1 L76.8 172 Q72 173.4 67.8 172 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M67.8 166.1 L70.8 164 L78.2 164 L76.2 166.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M69.8 170 L69.8 167.4" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="174" cy="179" rx="7.1" ry="1.7" fill="rgba(14,20,60,.34)"/>
<path d="M167.8 178 L167.8 172.1 L176.2 172.1 L176.8 178 Q172 179.4 167.8 178 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M167.8 172.1 L170.8 170 L178.2 170 L176.2 172.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M169.8 176 L169.8 173.4" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="102" cy="181" rx="4.8" ry="1.1" fill="rgba(14,20,60,.34)"/>
<path d="M97.2 180 L97.2 176.1 L102.8 176.1 L103.4 180 Q100 181.4 97.2 180 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M97.2 176.1 L100.2 174.7 L104.8 174.7 L102.8 176.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M99.2 178 L99.2 176.9" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M76 168 C68 150 72 126 82 108 L90 84 L98 64 L106 40 L116 16 L128 -4 L136 14 L142 30 L150 22 L158 32 L166 50 L172 70 C181 92 183 120 179 146 C177 160 172 171 164 175 Q120 182 76 168 Z" fill="#6399d2" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M128 -4 L116 16 L106 40 L98 64 L90 84 L82 108 C72 126 68 150 76 168 Q100 176 124 177 L127 142 L131 100 L134 40 Z" fill="#d6efff"/>
<path d="M134 40 L131 100 L127 142 L124 177 Q150 178 164 175 C172 171 177 160 179 146 C183 120 181 92 172 70 L166 50 L158 32 L150 22 L142 30 L136 14 Z" fill="#93c6ee" opacity="0.65"/>
<path d="M150 22 L158 32 L166 50 L172 70 C181 92 183 120 179 146 L160 128 L150 84 L146 50 Z" fill="#406fae" opacity="0.6"/>
<path d="M98 64 L112 72 L108 100 L82 108 L90 84 Z" fill="#93c6ee" opacity="0.55"/>
<path d="M76 168 C68 150 72 126 82 108 L90 84 L98 64 L106 40 L116 16 L128 -4 L136 14 L142 30 L150 22 L158 32 L166 50 L172 70 C181 92 183 120 179 146 C177 160 172 171 164 175 Q120 182 76 168 Z" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M128 -4 L134 40 L131 100 L127 142 L124 177" fill="none" stroke="#406fae" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M116 16 L120 52 L112 72 M142 30 L146 50 L160 128 M98 64 L112 72" fill="none" stroke="#406fae" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M100 128 l8 -14 l-3 -10 M162 140 l-8 -16 l4 -14" fill="none" stroke="#2b4b88" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M92 100 L104 52 M152 70 L168 104 M112 80 L116 120" fill="none" stroke="#dbe8ff" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M110 26 L128 -4 L138 18 Q133 11 129 17 Q125 9 120 19 Q114 12 110 26 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M142 32 L150 22 L160 34 Q154 30 150 36 Q146 30 142 32 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M78 110 Q83 103 93.8 104 Q107.6 101.5 122 105 Q129 106.5 128 110 Q120 113 107 110 Q97 113.5 86 111 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M148 94 Q153 88 159 88.8 Q168 86.8 176 89.6 Q183 90.8 182 94 Q174 97 169 94 Q159 97.5 156 95 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M82 68 Q87 63 96 63.6 Q108 62.1 120 64.2 Q127 65.1 126 68 Q118 71 108 68 Q98 71.5 90 69 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M79.7 171 L81.4 179.9 L82.9 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M83.7 171 L85.4 179 L86.9 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M88.6 171 L90.3 178.8 L91.8 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M95.8 171 L97.5 177.9 L99 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M101.7 171 L103.4 176.5 L104.9 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M106.7 171 L108.4 179.7 L109.9 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M111.6 171 L113.3 175.1 L114.8 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M116.4 171 L118.1 176.9 L119.6 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M123 171 L124.7 176.8 L126.2 171 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M131.5 174 L133.2 177.5 L134.7 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M137.6 174 L139.3 178.6 L140.8 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M143 174 L144.7 177.9 L146.2 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M147.1 174 L148.8 182.7 L150.3 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M155.8 174 L157.5 178.7 L159 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M161.4 174 L163.1 179.6 L164.6 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M164.4 174 L166.1 177.8 L167.6 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M171.5 174 L173.2 181.9 L174.7 174 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M108.4 24 L112 22.7 L115.6 24 L112 25.3 Z M112 20.4 L113.1 24 L112 27.6 L110.9 24 Z" fill="#dbe8ff"/>
<path d="M146.4 82 L150 80.7 L153.6 82 L150 83.3 Z M150 78.4 L151.1 82 L150 85.6 L148.9 82 Z" fill="#dbe8ff"/>
<path d="M92.4 100 L96 98.7 L99.6 100 L96 101.3 Z M96 96.4 L97.1 100 L96 103.6 L94.9 100 Z" fill="#dbe8ff"/>
<ellipse cx="92" cy="296" rx="56" ry="8" fill="rgba(14,20,60,.34)"/>
<path d="M38 296 C34 252 46 214 80 204 C112 196 138 230 140 296 Z" fill="#728bb2" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M80 204 C112 196 138 230 140 296 L112 296 C112 250 104 226 80 204 Z" fill="#546784" opacity="0.7"/>
<path d="M38 296 C34 252 46 214 80 204 C60 232 54 262 56 296 Z" fill="#7d9dce" opacity="0.9"/>
<path d="M38 296 C34 252 46 214 80 204 C112 196 138 230 140 296 Z" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M46 236 C50 218 62 208 80 204 C100 200 118 210 128 228 Q118 222 112 228 Q104 218 96 226 Q88 216 80 224 Q70 216 62 226 Q54 220 46 236 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M62 296 C60 264 70 244 90 244 C110 244 118 266 116 296 Z" fill="#1f304e" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<path d="M70 296 C70 270 78 254 90 254 C102 254 108 270 108 296 Z" fill="#2e466c" opacity="0.8"/>
<circle cx="90" cy="276" r="17" fill="#9fe8ff" opacity="0.07700000000000001"/>
<circle cx="90" cy="276" r="11.6" fill="#9fe8ff" opacity="0.11000000000000001"/>
<circle cx="90" cy="276" r="6.8" fill="#9fe8ff" opacity="0.17600000000000002"/>
<ellipse cx="80" cy="296" rx="10.5" ry="2.2" fill="rgba(20,30,40,.35)"/><path d="M69.5 294.8L68.8 282.4L72.6 276.2L76.3 282.4L76.3 294.8Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M83.7 294.8L83.7 284.8L88.1 278.6L91.8 284.8L91.2 294.8Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M75 294.8L73.8 274.9L80 263.8L86.2 274.9L85 294.8Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M80 263.8L86.2 274.9L85 294.8L80 294.8Z" fill="#bff0ff" opacity=".7"/><path d="M76.9 276.2L80 268.1M71.3 281.1L72.6 278.6M86.2 286.1L88.1 282.4" stroke="#dbe8ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="100" cy="297" rx="8.5" ry="1.8" fill="rgba(20,30,40,.35)"/><path d="M91.5 296L91 286L94 281L97 286L97 296Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M103 296L103 288L106.5 283L109.5 288L109 296Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/><path d="M96 296L95 280L100 271L105 280L104 296Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M100 271L105 280L104 296L100 296Z" fill="#bff0ff" opacity=".7"/><path d="M97.5 281L100 274.5M93 285L94 283M105 289L106.5 286" stroke="#dbe8ff" stroke-width="1.3" fill="none" stroke-linecap="round"/>
<ellipse cx="90" cy="286" rx="6.1" ry="1.3" fill="rgba(20,30,40,.35)"/><path d="M83.9 285.3L83.5 278.1L85.7 274.5L87.8 278.1L87.8 285.3Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/><path d="M92.2 285.3L92.2 279.5L94.7 275.9L96.8 279.5L96.5 285.3Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round"/><path d="M87.1 285.3L86.4 273.8L90 267.3L93.6 273.8L92.9 285.3Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M90 267.3L93.6 273.8L92.9 285.3L90 285.3Z" fill="#bff0ff" opacity=".7"/><path d="M88.2 274.5L90 269.8M85 277.4L85.7 275.9M93.6 280.2L94.7 278.1" stroke="#dbe8ff" stroke-width="0.9" fill="none" stroke-linecap="round"/>
<path d="M63.8 247 L65.5 256 L67 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M70.8 247 L72.5 256.5 L74 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M78.3 247 L80 254.7 L81.5 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M85.6 247 L87.3 253.2 L88.8 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M91.3 247 L93 251.9 L94.5 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M98 247 L99.7 252 L101.2 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M104.8 247 L106.5 253.1 L108 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M110.2 247 L111.9 258.4 L113.4 247 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="50" cy="300" rx="10.7" ry="2.2" fill="rgba(20,30,40,.35)"/><path d="M39.3 298.7L38.7 286.1L42.4 279.8L46.2 286.1L46.2 298.7Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M53.8 298.7L53.8 288.7L58.2 282.4L62 288.7L61.3 298.7Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><path d="M45 298.7L43.7 278.6L50 267.2L56.3 278.6L55 298.7Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M50 267.2L56.3 278.6L55 298.7L50 298.7Z" fill="#bff0ff" opacity=".7"/><path d="M46.9 279.8L50 271.7M41.2 284.9L42.4 282.4M56.3 289.9L58.2 286.1" stroke="#dbe8ff" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<ellipse cx="136" cy="301" rx="9.5" ry="2" fill="rgba(20,30,40,.35)"/><path d="M126.5 299.9L125.9 288.7L129.3 283.1L132.6 288.7L132.6 299.9Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M139.4 299.9L139.4 290.9L143.3 285.3L146.6 290.9L146.1 299.9Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M131.5 299.9L130.4 282L136 271.9L141.6 282L140.5 299.9Z" fill="#7fe0ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M136 271.9L141.6 282L140.5 299.9L136 299.9Z" fill="#bff0ff" opacity=".7"/><path d="M133.2 283.1L136 275.8M128.2 287.6L129.3 285.3M141.6 292L143.3 288.7" stroke="#dbe8ff" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<ellipse cx="43" cy="302" rx="14" ry="3.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="40" cy="301" rx="12" ry="2.8" fill="rgba(30,20,50,.3)"/><path d="M26.4 300.2L28.8 290.6L36.8 285L46.4 287.4L50.4 296.2L48 301Z" fill="#546784" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M29.6 291.4L36.8 286.6L38.4 292.2L30.4 298.6Z" fill="#728bb2"/><path d="M28.8 291.4L36.8 285L46.4 287.4L48.8 293Q44 290.6 40 293Q35.2 290.6 28.8 293.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="131" cy="305" rx="12.6" ry="3.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="128" cy="304" rx="10.8" ry="2.5" fill="rgba(30,20,50,.3)"/><path d="M115.8 303.3L117.9 294.6L125.1 289.6L133.8 291.8L137.4 299.7L135.2 304Z" fill="#546784" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M118.6 295.4L125.1 291L126.6 296.1L119.4 301.8Z" fill="#728bb2"/><path d="M117.9 295.4L125.1 289.6L133.8 291.8L135.9 296.8Q131.6 294.6 128 296.8Q123.7 294.6 117.9 297.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M56.8 232 L60 230.9 L63.2 232 L60 233.1 Z M60 228.8 L61 232 L60 235.2 L59 232 Z" fill="#dbe8ff"/>
<path d="M122.8 250 L126 248.9 L129.2 250 L126 251.1 Z M126 246.8 L127 250 L126 253.2 L125 250 Z" fill="#dbe8ff"/>
<ellipse cx="354" cy="197" rx="17" ry="4.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="346" cy="196" rx="20.2" ry="4.6" fill="rgba(20,30,40,.35)"/><rect x="336.8" y="179.4" width="8.3" height="16.6" fill="#30293e" stroke="#2b1a10" stroke-width="2.3"/><path d="M340.5 140.8L360.7 181.3H320.2Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M340.5 140.8L350.6 161Q345.5 157.4 340.5 162Q335.4 157.4 330.4 161Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M340.5 124.2L357 159.2H323.9Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M340.5 124.2L351.3 147.2Q345.9 143.6 340.5 148.2Q335.1 143.6 329.6 147.2Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M340.5 113.2L352.4 140.8H328.5Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M340.5 113.2L346.1 126.1Q343.2 122.4 340.5 127Q337.7 122.4 334.9 126.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="307.2" cy="207" rx="15.3" ry="4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="300" cy="206" rx="18.2" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="291.7" y="191.1" width="7.5" height="14.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M295 156.3L313.2 192.8H276.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M295 156.3L304.1 174.5Q299.6 171.2 295 175.4Q290.5 171.2 285.9 174.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M295 141.4L309.9 172.9H280.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M295 141.4L304.8 162.1Q299.9 158.8 295 162.9Q290.1 158.8 285.3 162.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M295 131.5L305.8 156.3H284.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M295 131.5L300.1 143.1Q297.5 139.8 295 143.9Q292.5 139.8 290 143.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="372.4" cy="215" rx="13.6" ry="3.5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="366" cy="214" rx="16.2" ry="3.7" fill="rgba(20,30,40,.35)"/><rect x="358.6" y="200.8" width="6.6" height="13.2" fill="#30293e" stroke="#2b1a10" stroke-width="1.8"/><path d="M361.6 169.8L377.8 202.2H345.4Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M361.6 169.8L369.7 186Q365.6 183.1 361.6 186.8Q357.5 183.1 353.5 186Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M361.6 156.6L374.8 184.6H348.3Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M361.6 156.6L370.3 175Q365.9 172 361.6 175.7Q357.2 172 352.9 175Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M361.6 147.8L371.2 169.8H352Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M361.6 147.8L366.1 158.1Q363.8 155.1 361.6 158.8Q359.4 155.1 357.1 158.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<ellipse cx="345.2" cy="233" rx="15.3" ry="4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="338" cy="232" rx="18.2" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="329.7" y="217.1" width="7.5" height="14.9" fill="#30293e" stroke="#2b1a10" stroke-width="2.1"/><path d="M333 182.3L351.2 218.8H314.8Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M333 182.3L342.1 200.5Q337.6 197.2 333 201.4Q328.5 197.2 323.9 200.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M333 167.4L347.9 198.9H318.1Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M333 167.4L342.8 188.1Q337.9 184.8 333 188.9Q328.1 184.8 323.3 188.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><path d="M333 157.5L343.8 182.3H322.3Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M333 157.5L338.1 169.1Q335.5 165.8 333 169.9Q330.5 165.8 328 169.1Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/>
<ellipse cx="330.4" cy="249" rx="17.9" ry="4.6" fill="rgba(14,20,60,.34)"/>
<ellipse cx="322" cy="248" rx="21.3" ry="4.8" fill="rgba(20,30,40,.35)"/><rect x="312.3" y="230.6" width="8.7" height="17.4" fill="#30293e" stroke="#2b1a10" stroke-width="2.4"/><path d="M316.2 190L337.5 232.5H295Z" fill="#17263c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M316.2 190L326.8 211.3Q321.5 207.4 316.2 212.3Q310.9 207.4 305.6 211.3Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M316.2 172.7L333.6 209.4H298.8Z" fill="#1f3350" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M316.2 172.7L327.6 196.8Q321.9 192.9 316.2 197.8Q310.5 192.9 304.8 196.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M316.2 161.1L328.8 190H303.6Z" fill="#2e4a6c" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M316.2 161.1L322.1 174.6Q319.1 170.7 316.2 175.6Q313.3 170.7 310.3 174.6Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/>
<ellipse cx="299" cy="251" rx="14" ry="3.4" fill="rgba(14,20,60,.34)"/>
<ellipse cx="296" cy="250" rx="12" ry="2.8" fill="rgba(30,20,50,.3)"/><path d="M282.4 249.2L284.8 239.6L292.8 234L302.4 236.4L306.4 245.2L304 250Z" fill="#546784" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M285.6 240.4L292.8 235.6L294.4 241.2L286.4 247.6Z" fill="#728bb2"/><path d="M284.8 240.4L292.8 234L302.4 236.4L304.8 242Q300 239.6 296 242Q291.2 239.6 284.8 242.8Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="363" cy="241" rx="12.6" ry="3.1" fill="rgba(14,20,60,.34)"/>
<ellipse cx="360" cy="240" rx="10.8" ry="2.5" fill="rgba(30,20,50,.3)"/><path d="M347.8 239.3L349.9 230.6L357.1 225.6L365.8 227.8L369.4 235.7L367.2 240Z" fill="#546784" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><path d="M350.6 231.4L357.1 227L358.6 232.1L351.4 237.8Z" fill="#728bb2"/><path d="M349.9 231.4L357.1 225.6L365.8 227.8L367.9 232.8Q363.6 230.6 360 232.8Q355.7 230.6 349.9 233.5Z" fill="#dbe8ff" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M302 254 l4 -2 M310 252 l4 -2 M318 253 l4 -2" fill="none" stroke="#414f86" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="532" cy="218" rx="56" ry="36" fill="#414f86" opacity="0.45"/>
<ellipse cx="530" cy="216" rx="52" ry="33" fill="#6b86c0" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="520" cy="208" rx="36" ry="20" fill="#97b2e0" opacity="0.8"/>
<path d="M494 224 l14 -6 l10 5 M548 226 l10 -8 l6 6" fill="none" stroke="#2b4b88" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M500 206 l22 -7 M538 232 l16 -4" fill="none" stroke="#dbe8ff" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="556" cy="236" rx="11" ry="5.4" fill="#d6efff" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="556" cy="236.4" rx="8.4" ry="3.6" fill="#16294f" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="554" cy="235.4" rx="3.4" ry="1.2" fill="#4a7ec4"/>
<path d="M560 232 q3 -10 6 -24" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="499.8" cy="244.5" rx="9.9" ry="2.3" fill="rgba(14,20,60,.34)"/>
<path d="M489.9 244 L489.5 235 L506.5 235 L506.1 244 Q498 245.4 489.9 244 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M489.7 239.5 H506.3" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M493.5 244 V235 M502.5 244 V235" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M491 233.2 L488.9 230.6 L489.1 232.8 L488.1 234.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M490.4 233.1 Q494.6 231 499.2 233.9 Q500.9 235.2 498.8 235.8 Q493.5 236.7 490.4 233.1 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M494.3 232.9 Q496.9 232.5 498.6 233.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="499.1" cy="234.4" r="0.4" fill="#2b1a10"/>
<path d="M496.7 234.8 L494 233.4 L495 235.2 L495 237.3 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M496.2 234.9 Q498.9 231.4 503.9 232 Q505.8 232.4 504.3 233.8 Q500.2 236.6 496.2 234.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M499.3 233.1 Q501.4 231.8 503.3 232.2" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="504" cy="232.5" r="0.4" fill="#2b1a10"/>
<ellipse cx="529.8" cy="231.5" rx="44.6" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M490 231 Q522 233.4 554 231 L553 226 L491 226 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M491 227 Q490.2 214 491.4 198 L552.6 198 Q553.8 214 553 227 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M492 204.5 Q522 205.3 552 204.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M492 211 Q522 211.8 552 211" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M492 217.5 Q522 218.3 552 217.5" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M549 199 V226" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M503.8 227 V214 Q510 208 516.2 214 V227 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="512.7" cy="219.4" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<circle cx="538" cy="212.4" r="17.1" fill="#ffd166" opacity="0.18"/>
<rect x="533.5" y="207.9" width="9" height="10.4" rx="1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M538 207.9 V218.3 M533.5 212.5 H542.5" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M530.8 207.9 h2.7 v10.8 h-2.7 Z M542.5 207.9 h2.7 v10.8 h-2.7 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M534.6 185.7 V174.7 H541.4 V185.7" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M532 176.7 Q537 171.7 536.4 172.3 Q538.8 170.8 538 172.9 Q545 173.8 544 176.7 Q536 179.7 542 176.7 Q532 180.2 540 177.7 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M486 201 Q504.5 186 522 172 Q539.5 186 558 201 Q522 204.4 486 201 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M498 192.3 Q522 193.9 546 192.3" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M510 182.7 Q522 184.3 534 182.7" fill="none" stroke="#57293c" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M489 199 Q506.5 184 520 175" fill="none" stroke="#7a3452" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M485 202 Q503.5 184 522 169.6 Q540.5 184 559 202 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q531.3 191 527.6 183 Q522 185 516.4 183 Q512.7 191 494 202.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M491.2 203.4 L492.9 208.5 L494.4 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M497.5 203.4 L499.2 209.3 L500.7 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M504.4 203.4 L506.1 206.7 L507.6 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M513.6 203.4 L515.3 209.3 L516.8 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M519.4 203.4 L521.1 205.9 L522.6 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M526.7 203.4 L528.4 207 L529.9 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M535.7 203.4 L537.4 206 L538.9 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M541.6 203.4 L543.3 209.3 L544.8 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M548.7 203.4 L550.4 206.9 L551.9 203.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M498 186 V168 L512 173 L498 178" fill="#44659a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486 232 V210 M504 232 V210 M484 214 H506" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M486 232 V210 M504 232 V210 M484 214 H506" fill="none" stroke="#55476d" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M490 214 V224" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M490 222.9 L492 220.6 L490 221.2 L488 220.6 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M490 222.4 Q492.7 225.8 490.9 230.5 Q490 232.2 489.1 230.5 Q487.3 225.8 490 222.4 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M490.9 225.8 Q491.7 228.2 490.8 229.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="490.4" cy="230.5" r="0.4" fill="#2b1a10"/>
<path d="M496 214 V226" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M496 224.9 L498 222.6 L496 223.2 L494 222.6 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M496 224.4 Q498.7 227.8 496.9 232.5 Q496 234.2 495.1 232.5 Q493.3 227.8 496 224.4 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M496.9 227.8 Q497.7 230.2 496.8 231.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="496.4" cy="232.5" r="0.4" fill="#2b1a10"/>
<path d="M501 214 V224" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M501 222.9 L503 220.6 L501 221.2 L499 220.6 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M501 222.4 Q503.7 225.8 501.9 230.5 Q501 232.2 500.1 230.5 Q498.3 225.8 501 222.4 Z" fill="#6e819d" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M501.9 225.8 Q502.7 228.2 501.8 229.9" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="501.4" cy="230.5" r="0.4" fill="#2b1a10"/>
<circle cx="547" cy="208" r="6" fill="#ffd166" opacity="0.14"/>
<ellipse cx="512" cy="248" rx="2" ry="3" fill="#414f86" opacity="0.8"/>
<ellipse cx="518" cy="254" rx="2" ry="3" fill="#414f86" opacity="0.8"/>
<ellipse cx="510" cy="258" rx="2" ry="3" fill="#414f86" opacity="0.8"/>
<ellipse cx="570" cy="252" rx="10" ry="7.6" fill="none" stroke="#dbe8ff" stroke-width="1" stroke-dasharray="2.4 2.4"/><ellipse cx="570" cy="252" rx="8.8" ry="6" fill="#1a2d4a" stroke="#2b1a10" stroke-width="1.4"/><ellipse cx="570" cy="252" rx="6" ry="3.8" fill="none" stroke="#80a6d5" stroke-width="0.8" stroke-dasharray="2.8 1.6"/><path d="M566.6 249.8A0.5 0.5 0 1 1 567.6 249.8A1 1 0 1 1 565.6 249.8A1.5 1.5 0 1 1 568.6 249.8A2 2 0 1 1 564.6 249.8" fill="none" stroke="#b4c2dc" stroke-width="0.7" stroke-linecap="round"/><path d="M573.4 249.8A0.5 0.5 0 1 1 574.4 249.8A1 1 0 1 1 572.4 249.8A1.5 1.5 0 1 1 575.4 249.8A2 2 0 1 1 571.4 249.8" fill="none" stroke="#b4c2dc" stroke-width="0.7" stroke-linecap="round"/><path d="M579 252L580.5 250.5L582.5 251.5L582 253.5L579.5 254ZM576.6 257.2L578.1 255.7L580.1 256.7L579.6 258.7L577.1 259.2ZM563.3 259L564.8 257.5L566.8 258.5L566.3 260.5L563.8 261ZM558.7 254.8L560.2 253.3L562.2 254.3L561.7 256.3L559.2 256.8ZM563.3 245.1L564.8 243.6L566.8 244.6L566.3 246.6L563.8 247.1ZM576.6 246.9L578.1 245.4L580.1 246.4L579.6 248.4L577.1 248.9Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="0.6" stroke-linejoin="round"/>
<ellipse cx="692" cy="296" rx="46" ry="7" fill="rgba(14,20,60,.34)"/>
<ellipse cx="690" cy="290" rx="44" ry="11" fill="#d6efff" stroke="#2b1a10" stroke-width="2.2"/>
<ellipse cx="690" cy="293" rx="44" ry="11" fill="#6399d2" opacity="0.5"/>
<path d="M654 288 C650 270 660 256 676 252 C690 248 704 256 710 270 C720 262 732 266 734 282 L730 292 Q690 298 654 288 Z" fill="#546784" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M662 270 L676 254 L690 252 L684 268 L668 284 Z" fill="#728bb2" opacity="0.9"/>
<path d="M706 270 C716 264 728 268 731 282 L714 288 Z" fill="#414e62" opacity="0.5"/>
<path d="M662 258 Q667 251 674.2 252 Q684.4 249.5 694 253 Q701 254.5 700 258 Q692 261 685 258 Q675 261.5 670 259 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M708 270 Q713 265 716.6 265.6 Q723.2 264.1 728 266.2 Q735 267.1 734 270 Q726 273 725 270 Q715 273.5 716 271 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="678" cy="247" rx="16.9" ry="3.9" fill="rgba(14,20,60,.34)"/>
<path d="M660.4 246 Q659.1 236.9 669.5 235.6 Q679.9 233 686.4 234.3 Q692.9 231.7 694.2 238.2 Q695.5 242.1 689 244.7 Q676 248.6 660.4 246 Z" fill="#4d526a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M664.3 243.4 Q676 239.5 689 242.1 Q681.2 246 664.3 243.4 Z" fill="#6d7595" opacity="0.9"/>
<path d="M660.4 244.7 Q653.9 239.5 656.5 247.3 Q657.8 244.7 660.4 244.7 Z" fill="#4d526a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="690.3" cy="236.4" r="1.2" fill="#2b1a10"/>
<circle cx="695" cy="237.9" r="1.3" fill="#2b1a10"/>
<path d="M694.2 239.5 l5.2 -1 M694.2 240.8 l5.2 1" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M673.4 244.7 q2.6 5.2 7.8 2.6" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="716" cy="263" rx="14.3" ry="3.3" fill="rgba(14,20,60,.34)"/>
<path d="M727.2 262 Q728.3 254.3 719.5 253.2 Q710.7 251 705.2 252.1 Q699.7 249.9 698.6 255.4 Q697.5 258.7 703 260.9 Q714 264.2 727.2 262 Z" fill="#555b75" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M723.9 259.8 Q714 256.5 703 258.7 Q709.6 262 723.9 259.8 Z" fill="#8a7ca2" opacity="0.9"/>
<path d="M727.2 260.9 Q732.7 256.5 730.5 263.1 Q729.4 260.9 727.2 260.9 Z" fill="#555b75" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="701.9" cy="253.9" r="1" fill="#2b1a10"/>
<circle cx="697.9" cy="255.2" r="1.1" fill="#2b1a10"/>
<path d="M698.6 256.5 l-4.4 -1 M698.6 257.6 l-4.4 1" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M716.2 260.9 q-2.2 4.4 -6.6 2.2" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="692" cy="293" rx="16.3" ry="3.8" fill="rgba(14,20,60,.34)"/>
<path d="M675 292 Q673.8 283.3 683.8 282 Q693.8 279.5 700 280.8 Q706.3 278.3 707.5 284.5 Q708.8 288.3 702.5 290.8 Q690 294.5 675 292 Z" fill="#454a5f" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M678.8 289.5 Q690 285.8 702.5 288.3 Q695 292 678.8 289.5 Z" fill="#687090" opacity="0.9"/>
<path d="M675 290.8 Q668.8 285.8 671.3 293.3 Q672.5 290.8 675 290.8 Z" fill="#454a5f" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="703.8" cy="282.8" r="1.1" fill="#2b1a10"/>
<circle cx="708.3" cy="284.3" r="1.3" fill="#2b1a10"/>
<path d="M707.5 285.8 l5 -1 M707.5 287 l5 1" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M687.5 290.8 q2.5 5 7.5 2.5" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="730" cy="295" rx="11.7" ry="2.7" fill="rgba(14,20,60,.34)"/>
<path d="M738.8 294 Q739.7 287.7 732.5 286.8 Q725.3 285 720.8 285.9 Q716.3 284.1 715.4 288.6 Q714.5 291.3 719 293.1 Q728 295.8 738.8 294 Z" fill="#4d526a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M736.1 292.2 Q728 289.5 719 291.3 Q724.4 294 736.1 292.2 Z" fill="#6d7595" opacity="0.9"/>
<path d="M738.8 293.1 Q743.3 289.5 741.5 294.9 Q740.6 293.1 738.8 293.1 Z" fill="#4d526a" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<circle cx="718.1" cy="287.3" r="0.8" fill="#2b1a10"/>
<circle cx="714.9" cy="288.4" r="0.9" fill="#2b1a10"/>
<path d="M715.4 289.5 l-3.6 -1 M715.4 290.4 l-3.6 1" fill="none" stroke="#2b1a10" stroke-width="0.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M729.8 293.1 q-1.8 3.6 -5.4 1.8" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M660.1 294.4 L658.7 291.6 L658.5 293.7 L657.1 295.3 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M659.6 294.1 Q664 293 667.7 296.5 Q669 298.1 666.9 298.3 Q661.8 298.1 659.6 294.1 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M663.3 294.6 Q665.8 294.8 667.1 296.4" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="667.5" cy="297" r="0.4" fill="#2b1a10"/>
<path d="M737 276 L740 275 L743 276 L740 277.1 Z M740 273 L740.9 276 L740 279 L739.1 276 Z" fill="#dbe8ff"/>
<ellipse cx="530" cy="446" rx="52" ry="9" fill="#414f86" opacity="0.4"/>
<path d="M566 430 V404" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M566 430 V404" fill="none" stroke="#55476d" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="524" cy="439" rx="25.3" ry="3.9" fill="rgba(14,20,60,.34)"/>
<path d="M499 438 H545 Q553.1 438 551.9 428.8" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M499 438 H545 Q553.1 438 551.9 428.8" fill="none" stroke="#525863" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M505.9 437 V431.1 M535.8 437 V431.1" fill="none" stroke="#352c44" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M499 431.1 H545 V426.5 H499 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M503.6 426.5 Q504.8 416.2 515.1 416.2 Q524.3 416.2 525.5 426.5 Z" fill="#44659a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M503.6 421.9 H525.5" fill="none" stroke="#283751" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M515.1 416.2 V426.5" fill="none" stroke="#352c44" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="537.4" cy="428.2" rx="6.4" ry="1.9" fill="rgba(14,20,60,.34)"/>
<path d="M530.6 427.7 Q529.4 421.2 530.6 414.8 H541 Q542.2 421.2 541 427.7 Q535.8 429.3 530.6 427.7 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="535.8" cy="414.8" rx="5.2" ry="1.8" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M530.2 418 Q535.8 419.9 541.4 418" fill="none" stroke="#525863" stroke-width="1.3684999999999998" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M530.2 424.4 Q535.8 426.4 541.4 424.4" fill="none" stroke="#525863" stroke-width="1.3684999999999998" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M533.9 415.6 V426.8" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M544 430 Q556 428 566 430" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="559" cy="444.6" rx="10.4" ry="2.5" fill="rgba(14,20,60,.34)"/>
<path d="M548.8 437.1 Q550 430.2 558 430.2 Q563.8 430.2 567.2 432.5 L570.7 429.1 L575.3 430.2 Q577.6 432.5 576.4 434.8 L570.7 436 L567.2 438.3 L567.2 444 H563.8 L563.8 439.4 L553.4 439.4 L553.4 444 H550 Q547.7 440.6 548.8 437.1 Z" fill="#4b5168" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M566.1 437.1 L569.5 436 L575.3 434.8 L571.8 438.3 Z" fill="#a195b5"/>
<path d="M570.7 429.1 L570.7 424.5 L573.6 429.1" fill="#4b5168" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="572.3" cy="432" r="0.7" fill="#2b1a10"/>
<circle cx="576.4" cy="433" r="0.9" fill="#2b1a10"/>
<path d="M548.8 434.8 Q543.1 429.1 545.4 423.3" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M548.8 434.8 Q543.1 429.1 545.4 423.3" fill="none" stroke="#4b5168" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="547" cy="450.6" rx="9.5" ry="2.3" fill="rgba(14,20,60,.34)"/>
<path d="M539.7 450 Q537.6 441.6 543.9 438.5 Q548.1 435.3 549.2 433.2 L553.4 432.2 Q555.5 434.3 555.5 436.4 L551.3 438.5 Q551.3 444.8 552.3 450 Z" fill="#59607b" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M549.2 433.2 L548.1 428 L551.3 432.2 M553.4 432.2 L554.8 428 L555 433.2" fill="#59607b" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M550.2 439.5 Q553.4 440.6 554.4 436.4 Q551.9 436.4 550.2 439.5 Z" fill="#a195b5"/>
<circle cx="553.4" cy="434.3" r="0.7" fill="#2b1a10"/>
<circle cx="555.9" cy="435.7" r="0.9" fill="#2b1a10"/>
<path d="M539.7 449 Q533.4 445.8 535.5 439.5" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539.7 449 Q533.4 445.8 535.5 439.5" fill="none" stroke="#59607b" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="495" cy="447.6" rx="9.9" ry="2.4" fill="rgba(14,20,60,.34)"/>
<path d="M500.6 447 Q502.8 438.2 496.2 434.9 Q491.8 431.6 490.7 429.4 L486.3 428.3 Q484.1 430.5 484.1 432.7 L488.5 434.9 Q488.5 441.5 487.4 447 Z" fill="#474c62" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M490.7 429.4 L491.8 423.9 L488.5 428.3 M486.3 428.3 L484.8 423.9 L484.5 429.4" fill="#474c62" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M489.6 436 Q486.3 437.1 485.2 432.7 Q487.8 432.7 489.6 436 Z" fill="#a195b5"/>
<circle cx="486.3" cy="430.5" r="0.7" fill="#2b1a10"/>
<circle cx="483.7" cy="432" r="0.9" fill="#2b1a10"/>
<path d="M500.6 445.9 Q507.2 442.6 505 436" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500.6 445.9 Q507.2 442.6 505 436" fill="none" stroke="#474c62" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="505.6" cy="428.5" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M496.8 428 L496.5 420 L511.5 420 L511.2 428 Q504 429.3 496.8 428 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M496.6 424 H511.4" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500 428 V420 M508 428 V420" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M497.8 418.4 L495.9 416.1 L496.1 418.1 L495.2 419.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M497.2 418.3 Q501 416.5 505.1 419 Q506.5 420.2 504.7 420.7 Q500 421.5 497.2 418.3 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M500.7 418.1 Q503 417.8 504.5 419" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="505" cy="419.5" r="0.4" fill="#2b1a10"/>
<path d="M502.9 419.8 L500.4 418.6 L501.4 420.2 L501.3 422 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M502.4 419.9 Q504.8 416.8 509.2 417.3 Q510.9 417.7 509.6 418.9 Q506 421.5 502.4 419.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M505.2 418.3 Q507 417.1 508.7 417.5" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="509.3" cy="417.8" r="0.4" fill="#2b1a10"/>
<path d="M516 442 q6 -2 12 0" fill="none" stroke="#414f86" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1300 470 C1220 468 1160 440 1110 456 C1060 472 1040 520 1000 536 C960 552 930 540 900 548 C872 556 856 506 836 500 C808 492 790 494 770 490 C744 500 746 524 732 532 C716 540 724 576 726 598 C730 626 706 640 700 700 L1300 720 Z" fill="none" stroke="#2b1a10" stroke-width="9" stroke-linejoin="round"/>
<path d="M1300 470 C1220 468 1160 440 1110 456 C1060 472 1040 520 1000 536 C960 552 930 540 900 548 C872 556 856 506 836 500 C808 492 790 494 770 490 C744 500 746 524 732 532 C716 540 724 576 726 598 C730 626 706 640 700 700 L1300 720 Z" fill="none" stroke="#d6efff" stroke-width="6" stroke-linejoin="round"/>
<path d="M1300 470 C1220 468 1160 440 1110 456 C1060 472 1040 520 1000 536 C960 552 930 540 900 548 C872 556 856 506 836 500 C808 492 790 494 770 490 C744 500 746 524 732 532 C716 540 724 576 726 598 C730 626 706 640 700 700 L1300 720 Z" fill="#16294f" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/>
<ellipse cx="800" cy="560" rx="70" ry="40" fill="#0e1b3a" opacity="0.55"/>
<ellipse cx="960" cy="600" rx="180" ry="50" fill="#0e1b3a" opacity="0.5"/>
<ellipse cx="1100" cy="520" rx="120" ry="40" fill="#0e1b3a" opacity="0.45"/>
<ellipse cx="900" cy="520" rx="40" ry="16" fill="#4a7ec4" opacity="0.3"/>
<ellipse cx="780" cy="596" rx="36" ry="14" fill="#4a7ec4" opacity="0.28"/>
<path d="M1025 614.5 q7 -3 20.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1120.3 510.8 q7 -3 14 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1037.9 569.7 q7 -3 15.9 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1010.2 627.1 q7 -3 18.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1121.1 566.1 q7 -3 19.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M959.3 636.6 q7 -3 16.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M994.6 635.9 q7 -3 21.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1060.6 654.9 q7 -3 14 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1236.3 628 q7 -3 18.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M852 616.3 q7 -3 20.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M844.1 528 q7 -3 20.3 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M983 600.1 q7 -3 17.5 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M999.6 520.4 q7 -3 14.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1142.1 593 q7 -3 12.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1152.8 544 q7 -3 17.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1164.9 509.5 q7 -3 19.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M794.7 637.8 q7 -3 20.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1253.6 561.8 q7 -3 14.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1130.4 644.8 q7 -3 13.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1162.5 619.5 q7 -3 15.6 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M899.6 618.2 q7 -3 21.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M965.3 504.5 q7 -3 17.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1242.3 642.4 q7 -3 13.4 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1135.5 623.5 q7 -3 17.5 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M972.6 536.6 q7 -3 19.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M856.3 561.5 q7 -3 14.5 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M1046.6 632.5 q7 -3 14.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M927.9 553.3 q7 -3 20.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M920.6 617.5 q7 -3 20.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M806 533.8 q7 -3 19.8 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M823.4 634.8 q7 -3 14.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M863.3 627.9 q7 -3 12.2 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M978.1 549.4 q7 -3 16.7 0" fill="none" stroke="#4a7ec4" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<ellipse cx="790" cy="590" rx="20.5" ry="5.6" fill="#dbe8ff" opacity="0.2"/><path d="M773.3 587.5L781.9 593.7L798.1 593.7L809.2 586.3L806.7 577.6L790.6 572.6L775.7 576.4Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M773.3 584.7L781.9 590.9L798.1 590.9L809.2 583.5L806.7 574.8L790.6 569.9L775.7 573.6Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/><path d="M779.5 580.1L788.1 585L795.6 582.6" fill="none" stroke="#5181bb" stroke-width="0.9" stroke-linecap="round"/><path d="M777 576.4Q785.7 572.6 794.3 574.5" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linecap="round"/>
<ellipse cx="826" cy="574" rx="16.5" ry="4.5" fill="#dbe8ff" opacity="0.2"/><path d="M812.5 572L819.5 577L832.5 577L841.5 571L839.5 564L826.5 560L814.5 563Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M812.5 569.8L819.5 574.8L832.5 574.8L841.5 568.8L839.5 561.8L826.5 557.8L814.5 560.8Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/><path d="M817.5 566L824.5 570L830.5 568" fill="none" stroke="#5181bb" stroke-width="0.7" stroke-linecap="round"/><path d="M815.5 563Q822.5 560 829.5 561.5" fill="none" stroke="#dbe8ff" stroke-width="1.1" stroke-linecap="round"/>
<ellipse cx="770" cy="540" rx="14.9" ry="4.1" fill="#dbe8ff" opacity="0.2"/><path d="M757.9 538.2L764.2 542.7L775.9 542.7L784 537.3L782.2 531L770.5 527.4L759.7 530.1Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/><path d="M757.9 536.2L764.2 540.7L775.9 540.7L784 535.3L782.2 529L770.5 525.4L759.7 528.1Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round"/><path d="M762.4 532.8L768.7 536.4L774.1 534.6" fill="none" stroke="#5181bb" stroke-width="0.6" stroke-linecap="round"/><path d="M760.6 530.1Q766.9 527.4 773.2 528.8" fill="none" stroke="#dbe8ff" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="1010" cy="612" rx="31.4" ry="8.6" fill="#dbe8ff" opacity="0.2"/><path d="M984.4 608.2L997.7 617.7L1022.4 617.7L1039.5 606.3L1035.7 593L1011 585.4L988.2 591.1Z" fill="#4672a7" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M984.4 603.9L997.7 613.4L1022.4 613.4L1039.5 602L1035.7 588.7L1011 581.1L988.2 586.8Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M993.9 596.8L1007.2 604.4L1018.6 600.6" fill="none" stroke="#5181bb" stroke-width="1.3" stroke-linecap="round"/><path d="M990.1 591.1Q1003.4 585.4 1016.7 588.3" fill="none" stroke="#dbe8ff" stroke-width="2.1" stroke-linecap="round"/>
<ellipse cx="1160" cy="560" rx="23.1" ry="6.3" fill="#dbe8ff" opacity="0.2"/><path d="M1141.1 557.2L1150.9 564.2L1169.1 564.2L1181.7 555.8L1178.9 546L1160.7 540.4L1143.9 544.6Z" fill="#4672a7" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M1141.1 554.1L1150.9 561.1L1169.1 561.1L1181.7 552.7L1178.9 542.9L1160.7 537.3L1143.9 541.5Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/><path d="M1148.1 548.8L1157.9 554.4L1166.3 551.6" fill="none" stroke="#5181bb" stroke-width="1" stroke-linecap="round"/><path d="M1145.3 544.6Q1155.1 540.4 1164.9 542.5" fill="none" stroke="#dbe8ff" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="1100" cy="638.2" rx="52.2" ry="14.4" fill="#dbe8ff" opacity="0.2"/><ellipse cx="1100" cy="631.9" rx="46.8" ry="19.8" fill="#4672a7" stroke="#2b1a10" stroke-width="2.3"/><ellipse cx="1100" cy="626.5" rx="45" ry="18" fill="#80a6d5" stroke="#2b1a10" stroke-width="2.3"/><ellipse cx="1136" cy="627.4" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1131.1" cy="633.7" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1118" cy="638.3" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1100" cy="640" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1082" cy="638.3" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1068.9" cy="633.7" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1064" cy="627.4" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1068.9" cy="621.1" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1082" cy="616.5" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1100" cy="614.8" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1118" cy="616.5" rx="3.6" ry="2" fill="#546784"/><ellipse cx="1131.1" cy="621.1" rx="3.6" ry="2" fill="#546784"/><path d="M1073 632.8L1085.6 638.2L1098.2 634.6M1109 631L1119.8 636.4" fill="none" stroke="#5181bb" stroke-width="1.4" stroke-linecap="round"/><path d="M1076.6 618.4Q1091 611.2 1109 614.8" fill="none" stroke="#dbe8ff" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="352" cy="566" rx="66" ry="10" fill="rgba(14,20,60,.34)"/>
<ellipse cx="350" cy="560" rx="62" ry="13" fill="#d6efff" stroke="#2b1a10" stroke-width="2.6"/>
<ellipse cx="350" cy="563" rx="62" ry="11" fill="#6399d2" opacity="0.45"/>
<ellipse cx="300" cy="555" rx="9.9" ry="2.3" fill="rgba(14,20,60,.34)"/>
<path d="M292.2 554 L292.2 545.8 L303.9 545.8 L304.5 554 Q298 555.4 292.2 554 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M292.2 545.8 L295.2 542.9 L305.9 542.9 L303.9 545.8 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M294.2 552 L294.2 547.6" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="406" cy="559" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M398.8 558 L398.8 550.7 L409.2 550.7 L409.8 558 Q404 559.4 398.8 558 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M398.8 550.7 L401.8 548.1 L411.2 548.1 L409.2 550.7 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M400.8 556 L400.8 552.3" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="390" cy="569" rx="7.7" ry="1.8" fill="rgba(14,20,60,.34)"/>
<path d="M383.5 568 L383.5 561.6 L392.6 561.6 L393.2 568 Q388 569.4 383.5 568 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M383.5 561.6 L386.5 559.4 L394.6 559.4 L392.6 561.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M385.5 566 L385.5 563" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="314" cy="569" rx="6.6" ry="1.6" fill="rgba(14,20,60,.34)"/>
<path d="M308.1 568 L308.1 562.5 L315.9 562.5 L316.5 568 Q312 569.4 308.1 568 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M308.1 562.5 L311.1 560.6 L317.9 560.6 L315.9 562.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M310.1 566 L310.1 563.7" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="350" cy="563" rx="84" ry="18" fill="#4672a7" stroke="#2b1a10" stroke-width="3.9"/><ellipse cx="350" cy="557" rx="81" ry="16.5" fill="#80a6d5" stroke="#2b1a10" stroke-width="3.9"/><rect x="347" y="446" width="7.5" height="69" fill="#392f49" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round"/><path d="M354.5 452Q395 464 392 500L354.5 503Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="3.8" stroke-linejoin="round"/><path d="M296 518Q305 551 350 554Q398 551 407 515L395 512H308Z" fill="#392f49" stroke="#2b1a10" stroke-width="4.5" stroke-linejoin="round"/><path d="M305 527Q350 539 398 524" fill="none" stroke="#55476d" stroke-width="4.5" stroke-linecap="round"/><path d="M302 515Q350 500 401 515Q389 521 350 518Q317 521 302 515Z" fill="#80a6d5" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M320 548L335 557M368 552.5L383 548" fill="none" stroke="#5181bb" stroke-width="2.4" stroke-linecap="round"/>
<path d="M316 532 Q321 525 337.2 526 Q356.4 523.5 378 527 Q385 528.5 384 532 Q376 535 354 532 Q344 535.5 324 533 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M386 534 V520" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="386" cy="519" r="3" fill="#ffd166" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="386" cy="519" r="11" fill="#ff9f2e" opacity="0.06300000000000001"/>
<circle cx="386" cy="519" r="7.5" fill="#ff9f2e" opacity="0.09000000000000001"/>
<circle cx="386" cy="519" r="4.4" fill="#ff9f2e" opacity="0.14400000000000002"/>
<path d="M320.5 548 L322.2 552.1 L323.7 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M326.7 548 L328.4 552 L329.9 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M334.4 548 L336.1 555.3 L337.6 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M342 548 L343.7 554.2 L345.2 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M350.2 548 L351.9 551.1 L353.4 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M355.7 548 L357.4 551.6 L358.9 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M363.2 548 L364.9 553.4 L366.4 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M370.5 548 L372.2 553.6 L373.7 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M378 548 L379.7 553.7 L381.2 548 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M300 560 L320 548 L324 554 L306 566 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M304 561 l14 -8 M308 564 l12 -8" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M327 520 L330 519 L333 520 L330 521.1 Z M330 517 L330.9 520 L330 523 L329.1 520 Z" fill="#dbe8ff"/>
<path d="M373.4 556 L376 555.1 L378.6 556 L376 556.9 Z M376 553.4 L376.8 556 L376 558.6 L375.2 556 Z" fill="#dbe8ff"/>
<ellipse cx="432" cy="566" rx="26" ry="5" fill="#414f86" opacity="0.5"/>
<ellipse cx="422.1" cy="556.5" rx="8.4" ry="2.5" fill="rgba(14,20,60,.34)"/>
<path d="M413.2 556 Q411.6 547.6 413.2 539.2 H426.8 Q428.4 547.6 426.8 556 Q420 558.1 413.2 556 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="420" cy="539.2" rx="6.8" ry="2.3" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M412.7 543.4 Q420 545.9 427.4 543.4" fill="none" stroke="#525863" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M412.7 551.8 Q420 554.3 427.4 551.8" fill="none" stroke="#525863" stroke-width="1.785" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M417.5 540.3 V555" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="439.9" cy="560.5" rx="7.6" ry="2.3" fill="rgba(14,20,60,.34)"/>
<path d="M431.8 560 Q430.4 552.4 431.8 544.8 H444.2 Q445.6 552.4 444.2 560 Q438 561.9 431.8 560 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="438" cy="544.8" rx="6.2" ry="2.1" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M431.4 548.6 Q438 550.9 444.7 548.6" fill="none" stroke="#525863" stroke-width="1.615" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M431.4 556.2 Q438 558.5 444.7 556.2" fill="none" stroke="#525863" stroke-width="1.615" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M435.7 545.8 V559.1" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="431.8" cy="546.5" rx="7.2" ry="2.2" fill="rgba(14,20,60,.34)"/>
<path d="M424.2 546 Q422.8 538.8 424.2 531.6 H435.9 Q437.2 538.8 435.9 546 Q430 547.8 424.2 546 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="430" cy="531.6" rx="5.9" ry="2" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M423.7 535.2 Q430 537.4 436.3 535.2" fill="none" stroke="#525863" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M423.7 542.4 Q430 544.6 436.3 542.4" fill="none" stroke="#525863" stroke-width="1.53" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M427.8 532.5 V545.1" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="445.6" cy="548.5" rx="8.8" ry="2.1" fill="rgba(14,20,60,.34)"/>
<path d="M436.8 548 L436.5 540 L451.5 540 L451.2 548 Q444 549.3 436.8 548 Z" fill="#504365" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M436.6 544 H451.4" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M440 548 V540 M448 548 V540" fill="none" stroke="#352c44" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M437.8 538.4 L435.9 536.1 L436.1 538.1 L435.2 539.8 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M437.2 538.3 Q441 536.5 445.1 539 Q446.5 540.2 444.7 540.7 Q440 541.5 437.2 538.3 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M440.7 538.1 Q443 537.8 444.5 539" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="445" cy="539.5" r="0.4" fill="#2b1a10"/>
<path d="M442.9 539.8 L440.4 538.6 L441.4 540.2 L441.3 542 Z" fill="#404b5b" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M442.4 539.9 Q444.8 536.8 449.2 537.3 Q450.9 537.7 449.6 538.9 Q446 541.5 442.4 539.9 Z" fill="#5f718c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M445.2 538.3 Q447 537.1 448.7 537.5" fill="none" stroke="#dbe8ff" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<circle cx="449.3" cy="537.8" r="0.4" fill="#2b1a10"/>
<path d="M412 532 Q417 527 424.2 527.6 Q434.4 526.1 444 528.2 Q451 529.1 450 532 Q442 535 435 532 Q425 535.5 420 533 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="712" cy="566" rx="26" ry="5" fill="#414f86" opacity="0.5"/>
<ellipse cx="702" cy="563" rx="14.5" ry="3.4" fill="rgba(14,20,60,.34)"/>
<path d="M691.5 562 L691.5 550.1 L708.5 550.1 L709.1 562 Q700 563.4 691.5 562 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M691.5 550.1 L694.5 545.9 L710.5 545.9 L708.5 550.1 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M693.5 560 L693.5 552.7" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="723" cy="564" rx="12.8" ry="3" fill="rgba(14,20,60,.34)"/>
<path d="M713.5 563 L713.5 552.5 L728.5 552.5 L729.1 563 Q721 564.4 713.5 563 Z" fill="#6399d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M713.5 552.5 L716.5 548.8 L730.5 548.8 L728.5 552.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M715.5 561 L715.5 554.8" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="712" cy="549" rx="12.8" ry="3" fill="rgba(14,20,60,.34)"/>
<path d="M702.5 548 L702.5 537.5 L717.5 537.5 L718.1 548 Q710 549.4 702.5 548 Z" fill="#93c6ee" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M702.5 537.5 L705.5 533.8 L719.5 533.8 L717.5 537.5 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M704.5 546 L704.5 539.8" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="704" cy="536" rx="10.2" ry="2.4" fill="rgba(14,20,60,.34)"/>
<path d="M696 535 L696 526.6 L708 526.6 L708.6 535 Q702 536.4 696 535 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M696 526.6 L699 523.6 L710 523.6 L708 526.6 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M698 533 L698 528.4" fill="none" stroke="#dbe8ff" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M724 566 L732 538" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M724 566 L732 538" fill="none" stroke="#55476d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M730 540 L742 556" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M730 540 L742 556" fill="none" stroke="#525863" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="834" cy="208" rx="24" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M814 208 Q812 190 816 160 L822 106 L846 106 L852 160 Q856 190 854 208 Q834 212 814 208 Z" fill="#8092ac" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M836 106 L846 106 L852 160 Q856 190 854 208 Q846 210 840 210 Q844 180 842 150 Z" fill="#697589" opacity="0.9"/>
<path d="M820 118 Q834 119.6 848 118" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M820 134 Q834 135.6 848 134" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M820 150 Q834 151.6 848 150" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M816 166 Q834 167.6 852 166" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M816 182 Q834 183.6 852 182" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M816 196 Q834 197.6 852 196" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M826 124 V134 M840 140 V150 M830 156 V166 M844 172 V182 M824 186 V196" fill="none" stroke="#4b515c" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M828 208 V196 Q834 188 840 196 V208 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M810 106 Q834 111 858 106 L856 100 Q834 104 812 100 Z" fill="#463b5a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M814 100 V88 M826 102 V88 M834 102 V88 M842 102 V88 M854 100 V88 M812 88 Q834 91 856 88" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822 88 Q834 94 846 88 L842 82 H826 Z" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="834" cy="72" r="22" fill="#6ee0ff" opacity="0.09100000000000001"/>
<circle cx="834" cy="72" r="15" fill="#6ee0ff" opacity="0.13"/>
<circle cx="834" cy="72" r="8.8" fill="#6ee0ff" opacity="0.20800000000000002"/>
<path d="M818 88 L822 50 M850 88 L846 50 M820 62 H848" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M818 88 L822 50 M850 88 L846 50 M820 62 H848" fill="none" stroke="#55476d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M814 50 Q834 36 854 50 Q834 46 814 50 Z" fill="#7a3452" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M814 50 Q819 43 826.8 44 Q837.6 41.5 848 45 Q855 46.5 854 50 Q846 53 838 50 Q828 53.5 822 51 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M834 38 V22" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M810 110 Q815 105 825.2 105.6 Q838.4 104.1 852 106.2 Q859 107.1 858 110 Q850 113 838 110 Q828 113.5 818 111 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M813.1 110 L814.8 115 L816.3 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M818.8 110 L820.5 114.7 L822 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M823.3 110 L825 115 L826.5 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M830.3 110 L832 113.1 L833.5 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M836.6 110 L838.3 117.2 L839.8 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M840.3 110 L842 113.3 L843.5 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M847 110 L848.7 113.1 L850.2 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M850.7 110 L852.4 114.6 L853.9 110 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<ellipse cx="836" cy="292" rx="24" ry="5" fill="rgba(14,20,60,.34)"/>
<ellipse cx="836" cy="289.5" rx="23" ry="5" fill="rgba(14,20,60,.34)"/>
<path d="M815 289 Q832 291.4 849 289 L848 284 L816 284 Z" fill="#697589" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M816 285 Q815.2 277 816.4 266 L847.6 266 Q848.8 277 848 285 Z" fill="#55476d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M817 271.3 Q832 272.1 847 271.3" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M817 276.7 Q832 277.5 847 276.7" fill="none" stroke="rgba(60,30,10,.35)" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M844 267 V284" fill="none" stroke="rgba(40,20,10,.28)" stroke-width="4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M822.8 285 V275.4 Q826 269.4 829.2 275.4 V285 Z" fill="#352c44" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="827.4" cy="278.9" r="0.9" fill="#ffd166" stroke="#2b1a10" stroke-width="0.6"/>
<circle cx="841" cy="275.9" r="10.3" fill="#ffd166" opacity="0.18"/>
<rect x="838.3" y="273.2" width="5.4" height="6.3" rx="1" fill="#ffd166" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M841 273.2 V279.4 M838.3 276 H843.7" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M836.6 273.2 h1.6 v6.5 h-1.6 Z M843.7 273.2 h1.6 v6.5 h-1.6 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M836.6 257 V246 H843.4 V257" fill="#4b515c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M834 248 Q839 243 838.4 243.6 Q840.8 242.1 840 244.2 Q847 245.1 846 248 Q838 251 844 248 Q834 251.5 842 249 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M811 269 Q822 257 832 246 Q842 257 853 269 Q832 272.4 811 269 Z" fill="#3a4d6d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M818 262.3 Q832 263.9 846 262.3" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M825 254.7 Q832 256.3 839 254.7" fill="none" stroke="#283751" stroke-width="1" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M814 267 Q824 255 830 249" fill="none" stroke="#44659a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M810 270 Q821 255 832 243.6 Q843 255 854 270 q-3 5 -7 0.6 q-4 4 -8 -0.4 Q836.8 262 834.9 257 Q832 259 829.1 257 Q827.2 262 819 270.4 q-3 5 -6 -0.4 Z" fill="#9fb2e0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M816.6 271.4 L818.3 275.6 L819.8 271.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M823.5 271.4 L825.2 277.2 L826.7 271.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M831 271.4 L832.7 276.9 L834.2 271.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M836.9 271.4 L838.6 274.2 L840.1 271.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M844.3 271.4 L846 275.8 L847.5 271.4 Z" fill="#d6efff" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round"/>
<path d="M814 288 V262" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M814 288 V262" fill="none" stroke="#55476d" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M814 264 L828 268 L814 274 Z" fill="#6a3149" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round"/>
<ellipse cx="851.2" cy="286.5" rx="5" ry="1.5" fill="rgba(14,20,60,.34)"/>
<path d="M846 286 Q845 281 846 276.1 H854 Q855 281 854 286 Q850 287.2 846 286 Z" fill="#55476d" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="850" cy="276.1" rx="4" ry="1.4" fill="#352c44" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M845.7 278.6 Q850 280 854.3 278.6" fill="none" stroke="#525863" stroke-width="1.054" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M845.7 283.5 Q850 285 854.3 283.5" fill="none" stroke="#525863" stroke-width="1.054" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M848.5 276.7 V285.4" fill="none" stroke="#352c44" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="-112" cy="470" rx="46" ry="18" fill="#141c3c" opacity="0.55"/>
<ellipse cx="-112" cy="470" rx="46" ry="18" fill="none" stroke="#2b1a10" stroke-width="3"/>
<ellipse cx="-112" cy="470" rx="46" ry="18" fill="none" stroke="#7fe0ff" stroke-width="1.6" opacity="0.9"/>
<ellipse cx="-112" cy="470" rx="30" ry="11" fill="#8a4aff" opacity="0.32"/>
<ellipse cx="-112" cy="470" rx="16" ry="6" fill="#bff0ff" opacity="0.45"/>
<ellipse cx="-112" cy="470" rx="40" ry="20" fill="none" stroke="#7fe0ff" stroke-width="1.4" opacity="0.75"/>
<ellipse cx="-112" cy="470" rx="24.8" ry="12.4" fill="none" stroke="#8a4aff" stroke-width="1.1" opacity="0.7"/>
<path d="M-89.2 474.8 L-87.1 485.7" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-108.9 482.3 L-126.7 488.6" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-131.8 477.5 L-151.6 472.9" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-134.8 465.2 L-136.9 454.3" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-115.1 457.7 L-97.3 451.4" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-92.2 462.5 L-72.4 467.1" fill="none" stroke="#7fe0ff" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-110" cy="449" rx="8.4" ry="2.4" fill="rgba(14,20,60,.4)"/>
<path d="M-119.2 448 L-115.6 412 L-112 400 L-107.2 414.4 L-103.6 448 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-112 400 L-107.2 414.4 L-103.6 448 L-111 448 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-114.4 444 L-113.2 416.8" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-140" cy="455" rx="6.3" ry="1.8" fill="rgba(14,20,60,.4)"/>
<path d="M-147.4 454 L-146.5 427 L-144.3 418 L-140.2 428.8 L-135.7 454 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-144.3 418 L-140.2 428.8 L-135.7 454 L-141 454 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-143.8 450 L-144 430.6" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-76" cy="457" rx="7" ry="2" fill="rgba(14,20,60,.4)"/>
<path d="M-84 456 L-78 426 L-74.1 416 L-71 428 L-71 456 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-74.1 416 L-71 428 L-71 456 L-77 456 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-80 452 L-77.2 430" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-158" cy="467" rx="7.7" ry="2.2" fill="rgba(14,20,60,.4)"/>
<path d="M-166.6 466 L-166.6 433 L-164.3 422 L-158.9 435.2 L-152.3 466 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-164.3 422 L-158.9 435.2 L-152.3 466 L-159 466 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-162.2 462 L-163.1 437.4" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-60" cy="473" rx="7.7" ry="2.2" fill="rgba(14,20,60,.4)"/>
<path d="M-68.6 472 L-60.9 439 L-56.3 428 L-53.2 441.2 L-54.3 472 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-56.3 428 L-53.2 441.2 L-54.3 472 L-61 472 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-64.2 468 L-60.5 443.4" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-144" cy="485" rx="6.3" ry="1.8" fill="rgba(14,20,60,.4)"/>
<path d="M-151.4 484 L-151.4 457 L-149.5 448 L-145.1 458.8 L-139.7 484 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-149.5 448 L-145.1 458.8 L-139.7 484 L-145 484 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-147.8 480 L-148.5 460.6" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="-80" cy="487" rx="6" ry="1.7" fill="rgba(14,20,60,.4)"/>
<path d="M-87.1 486 L-82 460.5 L-78.7 452 L-76 462.2 L-76 486 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-78.7 452 L-76 462.2 L-76 486 L-81 486 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-83.7 482 L-81.3 463.9" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="-112" cy="462" r="30" fill="#8a4aff" opacity="0.084"/>
<circle cx="-112" cy="462" r="20.4" fill="#8a4aff" opacity="0.12"/>
<circle cx="-112" cy="462" r="12" fill="#8a4aff" opacity="0.192"/>
<ellipse cx="-58" cy="613" rx="5.6" ry="1.6" fill="rgba(14,20,60,.4)"/>
<path d="M-64.8 612 L-60.8 588 L-57.9 580 L-55.2 589.6 L-54.4 612 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-57.9 580 L-55.2 589.6 L-54.4 612 L-59 612 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M-61.6 608 L-59.8 591.2" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<ellipse cx="302" cy="627" rx="5.6" ry="1.6" fill="rgba(14,20,60,.4)"/>
<path d="M295.2 626 L299.2 602 L302.1 594 L304.8 603.6 L305.6 626 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M302.1 594 L304.8 603.6 L305.6 626 L301 626 Z" fill="#4f78b4" opacity="0.8"/>
<path d="M298.4 622 L300.2 605.2" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<circle cx="150" cy="70" r="14" fill="#8fe8ff" opacity="0.06300000000000001"/>
<circle cx="150" cy="70" r="9.5" fill="#8fe8ff" opacity="0.09000000000000001"/>
<circle cx="150" cy="70" r="5.6" fill="#8fe8ff" opacity="0.14400000000000002"/>
<circle cx="386" cy="519" r="12" fill="#8fe8ff" opacity="0.09100000000000001"/>
<circle cx="386" cy="519" r="8.2" fill="#8fe8ff" opacity="0.13"/>
<circle cx="386" cy="519" r="4.8" fill="#8fe8ff" opacity="0.20800000000000002"/>
<circle cx="386" cy="519" r="3" fill="#bff0ff" stroke="#2b1a10" stroke-width="1.3"/>
<circle cx="556" cy="236" r="12" fill="#8fe8ff" opacity="0.09100000000000001"/>
<circle cx="556" cy="236" r="8.2" fill="#8fe8ff" opacity="0.13"/>
<circle cx="556" cy="236" r="4.8" fill="#8fe8ff" opacity="0.20800000000000002"/>
<ellipse cx="556" cy="236" rx="6" ry="3" fill="#bff0ff" opacity="0.9"/>
<ellipse cx="507" cy="251" rx="13.5" ry="3.6" fill="rgba(14,20,60,.4)"/>
<ellipse cx="505" cy="250.5" rx="6.3" ry="2" fill="rgba(86,44,12,.30)"/>
<path d="M502 241 V249.6 M506 241 V249.6" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M502 241 V249.6 M506 241 V249.6" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M499.5 241.9 Q498.6 232.9 500.8 231.1 L507.2 231.1 Q509.4 232.9 508.5 241.9 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M499.5 240.1 H508.5" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M500.4 231.1 Q504 233.8 507.6 231.1" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="504" cy="227.1" r="4.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="505.6" cy="227.1" r="0.7" fill="#2b1a10"/>
<path d="M499.5 225.7 Q499.1 220.8 504 221.7 Q508.9 220.8 508 226.2 Q504 223.5 499.5 225.7 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M500 232.9 L498.6 240.1" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M500 232.9 L498.6 240.1" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="498.6" cy="240.1" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M508.1 232.9 L512.1 237.4" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508.1 232.9 L512.1 237.4" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="512.1" cy="237.4" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M508.5 237.4 Q512.1 244.6 517.5 237.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="511.2" cy="236.1" r="2" fill="#e8782a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="514.8" cy="236.2" r="1.8" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M494.1 251 L493.2 219.4 Q504 215.8 514.8 219.4 L513.9 251 Q504 253.1 494.1 251 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M496.8 246.4 L495.9 223" fill="none" stroke="#ffffff" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M494.1 219.4 L497.7 215.8 L511.2 215.8 L514.8 219.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="502.6" cy="226.6" r="1.2" fill="#bff0ff"/>
<circle cx="506.2" cy="226.6" r="1.2" fill="#bff0ff"/>
<circle cx="504" cy="226.6" r="8.1" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="504" cy="226.6" r="5.5" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="504" cy="226.6" r="3.2" fill="#8fe8ff" opacity="0.128"/>
<circle cx="90" cy="270" r="22" fill="#8a4aff" opacity="0.084"/>
<circle cx="90" cy="270" r="15" fill="#8a4aff" opacity="0.12"/>
<circle cx="90" cy="270" r="8.8" fill="#8a4aff" opacity="0.192"/>
<ellipse cx="905" cy="263" rx="15" ry="4" fill="rgba(14,20,60,.4)"/>
<ellipse cx="903" cy="262.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M904.2 252 V261.5 M899.8 252 V261.5" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M904.2 252 V261.5 M899.8 252 V261.5" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907 253 Q908 243 905.6 241 L898.4 241 Q896 243 897 253 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M907 251 H897" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M906 241 Q902 244 898 241" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="902" cy="236.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="900.2" cy="236.5" r="0.8" fill="#2b1a10"/>
<path d="M907 235 Q907.4 229.6 902 230.6 Q896.6 229.6 897.6 235.6 Q902 232.6 907 235 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M906.5 243 L910 231" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M906.5 243 L910 231" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="910" cy="231" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M897.5 243 L894 231" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M897.5 243 L894 231" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="894" cy="231" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M891 263 L890 228 Q902 224 914 228 L913 263 Q902 265.4 891 263 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M894 258 L893 232" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M891 228 L895 224 L910 224 L914 228" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="900.4" cy="236" r="1.3" fill="#bff0ff"/>
<circle cx="904.4" cy="236" r="1.3" fill="#bff0ff"/>
<circle cx="902" cy="236" r="9" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="902" cy="236" r="6.1" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="902" cy="236" r="3.6" fill="#8fe8ff" opacity="0.128"/>
<ellipse cx="955" cy="213" rx="13.5" ry="3.6" fill="rgba(14,20,60,.4)"/>
<ellipse cx="953" cy="212.5" rx="6.3" ry="2" fill="rgba(86,44,12,.30)"/>
<path d="M954 203 V211.6 M950 203 V211.6" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M954 203 V211.6 M950 203 V211.6" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M956.5 203.9 Q957.4 194.9 955.2 193.1 L948.8 193.1 Q946.6 194.9 947.5 203.9 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M956.5 202.1 H947.5" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M955.6 193.1 Q952 195.8 948.4 193.1" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="952" cy="189.1" r="4.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="950.4" cy="189.1" r="0.7" fill="#2b1a10"/>
<path d="M956.5 187.7 Q956.9 182.8 952 183.7 Q947.1 182.8 948 188.2 Q952 185.5 956.5 187.7 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M956.1 194.9 L957.4 202.1" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M956.1 194.9 L957.4 202.1" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="957.4" cy="202.1" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M948 194.9 L943.9 185" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M948 194.9 L943.9 185" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="943.9" cy="185" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M942.1 213 L941.2 181.4 Q952 177.8 962.8 181.4 L961.9 213 Q952 215.1 942.1 213 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M944.8 208.4 L943.9 185" fill="none" stroke="#ffffff" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M942.1 181.4 L945.7 177.8 L959.2 177.8 L962.8 181.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="950.6" cy="188.6" r="1.2" fill="#bff0ff"/>
<circle cx="954.2" cy="188.6" r="1.2" fill="#bff0ff"/>
<circle cx="952" cy="188.6" r="8.1" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="952" cy="188.6" r="5.5" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="952" cy="188.6" r="3.2" fill="#8fe8ff" opacity="0.128"/>
<ellipse cx="1025" cy="293" rx="13.5" ry="3.6" fill="rgba(14,20,60,.4)"/>
<ellipse cx="1023" cy="292.5" rx="6.3" ry="2" fill="rgba(86,44,12,.30)"/>
<path d="M1020 283 V291.6 M1024 283 V291.6" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1020 283 V291.6 M1024 283 V291.6" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1017.5 283.9 Q1016.6 274.9 1018.8 273.1 L1025.2 273.1 Q1027.4 274.9 1026.5 283.9 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1017.5 282.1 H1026.5" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1018.4 273.1 Q1022 275.8 1025.6 273.1" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1022" cy="269.1" r="4.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="1023.6" cy="269.1" r="0.7" fill="#2b1a10"/>
<path d="M1017.5 267.7 Q1017.1 262.8 1022 263.7 Q1026.9 262.8 1026 268.2 Q1022 265.5 1017.5 267.7 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1018 274.9 L1016.6 282.1" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1018 274.9 L1016.6 282.1" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1016.6" cy="282.1" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M1026.1 274.9 L1030.1 279.4" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1026.1 274.9 L1030.1 279.4" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1030.1" cy="279.4" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M1026.5 279.4 Q1030.1 286.6 1035.5 279.4 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="1029.2" cy="278.1" r="2" fill="#e8782a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1032.8" cy="278.2" r="1.8" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M1012.1 293 L1011.2 261.4 Q1022 257.8 1032.8 261.4 L1031.9 293 Q1022 295.1 1012.1 293 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M1014.8 288.4 L1013.9 265" fill="none" stroke="#ffffff" stroke-width="1.9800000000000002" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1012.1 261.4 L1015.7 257.8 L1029.2 257.8 L1032.8 261.4" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1020.6" cy="268.6" r="1.2" fill="#bff0ff"/>
<circle cx="1024.2" cy="268.6" r="1.2" fill="#bff0ff"/>
<circle cx="1022" cy="268.6" r="8.1" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="1022" cy="268.6" r="5.5" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="1022" cy="268.6" r="3.2" fill="#8fe8ff" opacity="0.128"/>
<ellipse cx="1081" cy="293" rx="10.5" ry="2.8" fill="rgba(14,20,60,.4)"/>
<ellipse cx="1079" cy="292.5" rx="4.9" ry="1.5" fill="rgba(86,44,12,.30)"/>
<path d="M1079.5 285 V291.7 M1076.5 285 V291.7" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1079.5 285 V291.7 M1076.5 285 V291.7" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1081.5 285.7 Q1082.2 278.7 1080.5 277.3 L1075.5 277.3 Q1073.8 278.7 1074.5 285.7 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1081.5 284.3 H1074.5" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1080.8 277.3 Q1078 279.4 1075.2 277.3" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1078" cy="274.2" r="3.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="1076.7" cy="274.2" r="0.6" fill="#2b1a10"/>
<path d="M1081.5 273.1 Q1081.8 269.3 1078 270 Q1074.2 269.3 1074.9 273.5 Q1078 271.4 1081.5 273.1 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1081.2 278.7 L1082.2 284.3" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1081.2 278.7 L1082.2 284.3" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1082.2" cy="284.3" r="1.2" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M1074.9 278.7 L1073.8 284.3" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1074.9 278.7 L1073.8 284.3" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1073.8" cy="284.3" r="1.2" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M1070.3 293 L1069.6 268.2 Q1078 265.4 1086.4 268.2 L1085.7 293 Q1078 294.4 1070.3 293 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M1072.4 289.2 L1071.7 271" fill="none" stroke="#ffffff" stroke-width="1.54" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M1070.3 268.2 L1073.1 265.4 L1083.6 265.4 L1086.4 268.2" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1076.9" cy="273.8" r="0.9" fill="#bff0ff"/>
<circle cx="1079.7" cy="273.8" r="0.9" fill="#bff0ff"/>
<circle cx="1078" cy="273.8" r="6.3" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="1078" cy="273.8" r="4.3" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="1078" cy="273.8" r="2.5" fill="#8fe8ff" opacity="0.128"/>
<ellipse cx="-3" cy="539" rx="14.3" ry="3.8" fill="rgba(14,20,60,.4)"/>
<ellipse cx="-5" cy="538.5" rx="6.7" ry="2.1" fill="rgba(86,44,12,.30)"/>
<path d="M-6.9 528.5 L-12.6 537.1 M-5 528.5 L-0.3 535.2 L2.5 536.6" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-6.9 528.5 L-12.6 537.1 M-5 528.5 L-0.3 535.2 L2.5 536.6" fill="none" stroke="#3a3a5c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-7.9 529.5 Q-8.8 520 -6.6 518.1 L0.3 518.1 Q2.5 520 1.6 529.5 Z" fill="#4a5a8c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-7.9 527.6 H1.6" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M-6.9 518.1 Q-3.2 520.9 0.6 518.1" fill="none" stroke="#6a4a7c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-2.6" cy="513.8" r="4.8" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="-0.9" cy="513.8" r="0.8" fill="#2b1a10"/>
<path d="M-7.3 512.4 Q-7.7 507.2 -2.6 508.2 Q2.5 507.2 1.6 512.9 Q-2.6 510.1 -7.3 512.4 Z" fill="#2b3a5c" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M-9.8 520 L-15.5 516.2" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-9.8 520 L-15.5 516.2" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-15.5" cy="516.2" r="1.6" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M-2.2 520 L2.5 526.6" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-2.2 520 L2.5 526.6" fill="none" stroke="#4a5a8c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="2.5" cy="526.6" r="1.6" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M-16.4 539 L-17.4 505.7 Q-6 501.9 5.4 505.7 L4.4 539 Q-6 541.2 -16.4 539 Z" fill="#9fc6ee" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" opacity="0.62"/>
<path d="M-13.6 534.2 L-14.5 509.5" fill="none" stroke="#ffffff" stroke-width="2.09" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M-16.4 505.7 L-12.6 501.9 L1.6 501.9 L5.4 505.7" fill="#d6efff" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-7.5" cy="513.3" r="1.2" fill="#bff0ff"/>
<circle cx="-3.7" cy="513.3" r="1.2" fill="#bff0ff"/>
<circle cx="-6" cy="513.3" r="8.5" fill="#8fe8ff" opacity="0.05600000000000001"/>
<circle cx="-6" cy="513.3" r="5.8" fill="#8fe8ff" opacity="0.08000000000000002"/>
<circle cx="-6" cy="513.3" r="3.4" fill="#8fe8ff" opacity="0.128"/>
<path d="M-420 650 q-2 -8 0 -12 M-417 650 q2 -9 5 -13 M-423 650 q-4 -6 -6 -9" fill="none" stroke="#d6efff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-420" cy="651" rx="7" ry="2.4" fill="#9fc6ee" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M-120 640 q-2 -8 0 -12 M-117 640 q2 -9 5 -13 M-123 640 q-4 -6 -6 -9" fill="none" stroke="#d6efff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-120" cy="641" rx="7" ry="2.4" fill="#9fc6ee" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M60 636 q-2 -8 0 -12 M63 636 q2 -9 5 -13 M57 636 q-4 -6 -6 -9" fill="none" stroke="#d6efff" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="60" cy="637" rx="7" ry="2.4" fill="#9fc6ee" stroke="#2b1a10" stroke-width="1.2"/>
</svg>`;

export const ICE_NM_FIGURES = {
  'augenpaar-eis': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; augenpaar-eis -->
<circle cx="0" cy="0" r="9" fill="#8fe8ff" opacity="0.18"/><path d="M-1.6 -1.6 L-7 0.6 L-5.6 3.6 L-2 2.6 Z" fill="#bff0ff" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.6 -1.6 L7 0.6 L5.6 3.6 L2 2.6 Z" fill="#bff0ff" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'eisgeist': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; eisgeist -->
<ellipse cx="0" cy="0" rx="11" ry="13" fill="#8fe8ff" opacity="0.16"/><path d="M-7 6 C-9 -4 -6 -12 0 -12 C6 -12 9 -4 7 6 L4 3 L2 8 L0 3 L-2 8 L-4 3 Z" fill="#c6efff" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/><circle cx="-2.6" cy="-5" r="1.4" fill="#16294f"/><circle cx="2.6" cy="-5" r="1.4" fill="#16294f"/>
</svg>`,
  'eisglitzer': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; eisglitzer -->
<circle cx="0" cy="0" r="5" fill="#bff0ff" opacity="0.35"/><path d="M-5 0 L0 -1.4 L5 0 L0 1.4 Z M0 -5 L1.4 0 L0 5 L-1.4 0 Z" fill="#ffffff"/>
</svg>`,
  'fahne-frost': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; fahne-frost -->
<path d="M0 0 L20 1.8 L15 6.4 L20 11.4 L0 13 Z" fill="#7fa8d2" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M7 6.5 h6 M10 3.5 v6 M8 4.5 l4 4 M12 4.5 l-4 4" fill="none" stroke="#ffffff" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'flamme-kalt': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; flamme-kalt -->
<path d="M-8 0 C-12 -10 -4 -14 -2 -24 C0 -16 8 -18 6 -28 C14 -18 16 -8 8 0 Z" fill="#4fc8f0" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-4 0 C-6 -8 -1 -10 0 -16 C3 -10 6 -8 4 0 Z" fill="#d8f8ff"/>
</svg>`,
  'fledermaus-eis': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; fledermaus-eis -->
<path d="M0 0 Q-6 -8 -14 -4 Q-10 -2 -9 3 Q-5 0 -2 4 Q0 1 2 4 Q5 0 9 3 Q10 -2 14 -4 Q6 -8 0 0 Z" fill="#2c3a68" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-1.6" cy="-1.4" r="0.8" fill="#bff0ff"/><circle cx="1.6" cy="-1.4" r="0.8" fill="#bff0ff"/>
</svg>`,
  'frostfunke': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; frostfunke -->
<circle cx="0" cy="0" r="6" fill="#8fe8ff" opacity="0.25"/><path d="M-4 0 L0 -1.2 L4 0 L0 1.2 Z M0 -4 L1.2 0 L0 4 L-1.2 0 Z" fill="#e8fbff"/>
</svg>`,
  'moewe': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; moewe -->
<path d="M-7 0Q-3.5 -5 0 0Q3.5 -5 7 0" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'nebel-band-eis': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; nebel-band-eis -->
<g class="atem"><ellipse cx="0" cy="0" rx="150" ry="15" fill="#c6dcff" opacity="0.074"/><ellipse cx="-34" cy="-4" rx="104" ry="11" fill="#b4cdf8" opacity="0.081"/><ellipse cx="46" cy="4" rx="88" ry="10" fill="#c6dcff" opacity="0.074"/><ellipse cx="-6" cy="1" rx="58" ry="7" fill="#dde9ff" opacity="0.066"/></g>
</svg>`,
  'orca': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; orca -->
<ellipse cx="0" cy="8" rx="17" ry="4" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="5.6 4"/><path d="M-12 1L-8 -26C-3 -20 0 -9 2 -1Z" fill="#1f2630" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-22.1 9.6C-20.2 -3.8 -2.9 -9.6 11.5 -4.8C19.2 -1.4 22.1 4.8 21.1 9.6Z" fill="#1f2630" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M4 -3.6C7 -6 13 -5 14 -3C12 -1.6 7 -1.6 4 -3.6Z" fill="#f5f8fc"/><path d="M-4 8C2 3 12 2 20 5L20.6 9.6L-4 9.6Z" fill="#f5f8fc" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/><circle cx="16" cy="0.4" r="1.1" fill="#f5f8fc"/><path d="M-21.1 9.6L21.1 9.6" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
</svg>`,
  'rauch-faden-nacht': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; rauch-faden-nacht -->
<circle cx="0" cy="0" r="3.4" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/><circle cx="2.6" cy="-6" r="4.2" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/><circle cx="-1" cy="-12.6" r="5" fill="#8d95bd" stroke="#2b1a10" stroke-width="1.4"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s (negativ = voraus), Maßstab, Deckkraft-Faktor], Rahmen-px
export const ICE_NM_POSITIONS = [
  ["rauch-faden-nacht",945,122.3,"rise",0,0.7,1],
  ["rauch-faden-nacht",1196.2,141.2,"rise",-1.8000000000000007,0.7,1],
  ["rauch-faden-nacht",913.4,255.7,"rise",-3.9000000000000004,0.7,1],
  ["fahne-frost",834,22,"wave",-0.4,1,1],
  ["flamme-kalt",834,86,"flacker",0,1,1],
  ["fahne-frost",880,138,"wave",-0.7,1,1],
  ["fahne-frost",884,190,"wave",-0.2,0.7,1],
  ["rauch-faden-nacht",548,190,"rise",-2.5,0.8,1],
  ["orca",880,600,"tauchen",-2,1,1],
  ["orca",1230,600,"tauchen",-6,0.9,1],
  ["orca",-210,668,"tauchen",-4,1.1,1],
  ["moewe",900,90,"gull",-1,1,1],
  ["moewe",1080,410,"gull",-4,1,1],
  ["moewe",560,20,"gull",-7,1,1],
  ["moewe",-200,380,"gull",-2.5,1,1],
  ["eisglitzer",1102.9,644.4,"glitzer",-2.4921979831997305,0.9664843790931628,1],
  ["eisglitzer",777.2,554.3,"glitzer",-0.7824440847616643,0.9771264661801979,1],
  ["eisglitzer",932.5,635.1,"glitzer",-1.281074637081474,1.2257580523844809,1],
  ["eisglitzer",1111,579.6,"glitzer",-1.6638440864626318,1.0386117794085294,1],
  ["eisglitzer",1067.3,606.4,"glitzer",-0.9124686098657548,0.9882487582042814,1],
  ["eisglitzer",788.2,630.6,"glitzer",-0.641104046953842,1.1067600254435093,1],
  ["eisglitzer",1158.4,609,"glitzer",-0.09254590887576342,0.8293692108243704,1],
  ["eisglitzer",762.7,577.1,"glitzer",-0.7149015669710934,0.9892344868974761,1],
  ["eisglitzer",1208,523.5,"glitzer",-1.564332373207435,1.0493631835095585,1],
  ["eisglitzer",1054,647.3,"glitzer",-0.5901799108833075,0.9145808083238081,1],
  ["eisglitzer",1047.3,544.2,"glitzer",-0.3494331438560039,1.0637975281104446,1],
  ["eisglitzer",1101,639.8,"glitzer",-1.8454537012148649,0.9226764665916563,1],
  ["eisglitzer",1079.4,515.5,"glitzer",-2.530609504552558,1.0142064082436264,1],
  ["eisglitzer",925.6,602,"glitzer",-0.6010068829637021,0.9893530940869824,1],
  ["eisglitzer",1223.5,592.3,"glitzer",-0.5793281416408718,0.8909944316372276,1],
  ["eisglitzer",789.7,541.7,"glitzer",-0.6218939004465938,1.165114196552895,1],
  ["eisglitzer",1187.7,579.4,"glitzer",-2.020758498692885,0.8734998987754807,1],
  ["eisglitzer",1209.1,586.7,"glitzer",-1.3136067583691329,1.1122267068829388,1],
  ["eisglitzer",1105.3,584.7,"glitzer",-0.8625127400737256,1.0689379390794784,1],
  ["eisglitzer",804.4,566.8,"glitzer",-2.5987033874262124,0.9567047316348181,1],
  ["eisglitzer",1225.6,561.9,"glitzer",-1.5095965918153524,1.2865767566952855,1],
  ["eisglitzer",1143.9,523.1,"glitzer",-0.29180042585358024,1.1094803027343005,1],
  ["eisglitzer",851.7,543.5,"glitzer",-1.6418734740000218,1.1754406380467117,1],
  ["eisglitzer",69.1,541.9,"glitzer",-0.5048017487861216,1.0781389262527228,1],
  ["eisglitzer",-558.8,573.5,"glitzer",-1.1704317948315293,0.892157815466635,1],
  ["eisglitzer",-303.6,559,"glitzer",-0.6659527416341007,1.0879989381181077,1],
  ["eisglitzer",-499.4,417.1,"glitzer",-0.9478497044183314,0.8876048241043464,1],
  ["eisglitzer",-633.8,443.3,"glitzer",-2.966502736089751,1.1579636368667707,1],
  ["eisglitzer",-61.5,420.4,"glitzer",-2.0839898865669966,0.8948838948970661,1],
  ["eisglitzer",-560,476.5,"glitzer",-1.0809945026412606,0.8254670344293118,1],
  ["eisglitzer",-630.5,362.1,"glitzer",-1.05690564843826,1.170077036204748,1],
  ["eisglitzer",76.1,476,"glitzer",-2.352481888141483,0.8413159700110555,1],
  ["eisglitzer",-132.2,511,"glitzer",-1.1550950955133885,0.8006425543688238,1],
  ["eisglitzer",-203.4,472.3,"glitzer",-2.5294143673963845,1.1071895743487403,1],
  ["eisglitzer",-574.6,391.1,"glitzer",-0.7406989904120564,0.8663232428487391,1],
  ["eisglitzer",-650.1,642.2,"glitzer",-0.7729337036143988,1.1795577673008666,1],
  ["eisglitzer",-325.5,456.3,"glitzer",-2.0611909395083785,0.8368461628677324,1],
  ["eisglitzer",-97,478.6,"glitzer",-0.6713594624307007,0.8404723237734288,1],
  ["eisglitzer",-642.3,471.8,"glitzer",-2.304867233382538,1.1144686924060807,1],
  ["eisglitzer",17.3,538.3,"glitzer",-0.25859458604827523,0.879612527624704,1],
  ["eisglitzer",-568.1,358.1,"glitzer",-1.339213517960161,0.9997171461116523,1],
  ["eisglitzer",-323.7,482.2,"glitzer",-1.8748794270213693,0.9899171004770324,1],
  ["eisglitzer",-592.5,460.6,"glitzer",-2.306492153322324,1.2183389249956236,1],
  ["eisglitzer",91.2,506.8,"glitzer",-2.356000197585672,1.005900326720439,1],
  ["eisglitzer",217.6,167,"glitzer",-0.6261395090259612,0.6420559457270428,1],
  ["eisglitzer",606.6,420.5,"glitzer",-0.36154017224907875,0.6152610761579126,1],
  ["eisglitzer",621.4,523.7,"glitzer",-2.73246121709235,0.6650048719951883,1],
  ["eisglitzer",475.2,494.8,"glitzer",-1.523647285765037,0.5613627060549333,1],
  ["eisglitzer",781.6,166.5,"glitzer",-2.720372503856197,0.5637960980646313,1],
  ["eisglitzer",554.1,492.1,"glitzer",-0.32909203553572297,0.5573760829865932,1],
  ["eisglitzer",168.7,250.2,"glitzer",-1.6467617279849946,0.7213199401507154,1],
  ["eisglitzer",505.8,504.2,"glitzer",-1.1346771223470569,0.756344580440782,1],
  ["eisglitzer",416.4,118.3,"glitzer",-2.9306666711345315,0.537903536320664,1],
  ["eisglitzer",814.2,144.3,"glitzer",-2.5665936910081655,0.6771131245652213,1],
  ["eisglitzer",634.5,102,"glitzer",-0.6262927756179124,0.5300693655153736,1],
  ["eisglitzer",592.9,240.9,"glitzer",-0.0391495821531862,0.775827702274546,1],
  ["eisglitzer",534.1,548.6,"glitzer",-0.612584242830053,0.797094607236795,1],
  ["eisglitzer",611.5,582.7,"glitzer",-2.645304856589064,0.7312456069514155,1],
  ["eisglitzer",198.6,100.8,"glitzer",-1.057983823819086,0.7362822590395808,1],
  ["eisglitzer",352.7,303.3,"glitzer",-1.74183107027784,0.5587849481264129,1],
  ["eisglitzer",238.9,444.4,"glitzer",-0.3462578330654651,0.5935589824337513,1],
  ["eisglitzer",480.9,362.8,"glitzer",-0.3074352212715894,0.6790034215664491,1],
  ["eisglitzer",738.3,302.7,"glitzer",-0.2826951511669904,0.5833633210510015,1],
  ["eisglitzer",359.1,592.8,"glitzer",-2.6677087554708123,0.7369512755190953,1],
  ["eisglitzer",186.2,354.7,"glitzer",-0.7986764868255705,0.5626392734702677,1],
  ["eisglitzer",586.6,337.1,"glitzer",-2.8638375434093177,0.748160371161066,1],
  ["eisglitzer",99.4,342.5,"glitzer",-2.71729181567207,0.7282602715771646,1],
  ["eisglitzer",188.4,79.2,"glitzer",-2.5954727581702173,0.6516319221118465,1],
  ["eisglitzer",277.9,468,"glitzer",-2.4631453324109316,0.5867104028118775,1],
  ["eisglitzer",285.7,174.9,"glitzer",-1.7323597222566605,0.523053717520088,1],
  ["eisglitzer",728.6,195.4,"glitzer",-2.3927235652226955,0.5241472923429683,1],
  ["eisglitzer",491.9,382.1,"glitzer",-1.0285871825180948,0.5690190691035241,1],
  ["eisglitzer",246.7,196.1,"glitzer",-0.517328322166577,0.5871606417000294,1],
  ["eisglitzer",314.5,379.1,"glitzer",-2.635416049975902,0.5804361789952963,1],
  ["eisglitzer",470.9,73.7,"glitzer",-0.370196299161762,0.5997540039708837,1],
  ["eisglitzer",93.5,542.3,"glitzer",-0.26102646673098207,0.6546393021009862,1],
  ["eisglitzer",445.4,241.5,"glitzer",-1.9915254972875118,0.6402307412587106,1],
  ["eisglitzer",202.3,167.6,"glitzer",-1.1894775275141,0.6377564331283793,1],
  ["eisglitzer",-167.6,317.3,"glitzer",-2.445235682884231,0.8360729678766802,1],
  ["eisglitzer",-101.2,261.8,"glitzer",-0.9237853658851236,0.7346330874133855,1],
  ["eisglitzer",1085.5,307.3,"glitzer",-2.70817077672109,0.6938766536302864,1],
  ["eisglitzer",-308.2,86.9,"glitzer",-2.852032227208838,0.7350705759599805,1],
  ["eisglitzer",-172.3,270.6,"glitzer",-2.6046809626277536,0.8309133281232789,1],
  ["eisglitzer",-253.6,30,"glitzer",-1.9987381130922586,0.8097185872262344,1],
  ["eisglitzer",1159.2,82.1,"glitzer",-0.34584746276959777,0.8311517311027273,1],
  ["eisglitzer",980.8,249.6,"glitzer",-1.454383226344362,0.8918590539135038,1],
  ["eisglitzer",1068.5,312.4,"glitzer",-2.3154563326388597,0.8577861231286079,1],
  ["eisglitzer",1078.3,84,"glitzer",-1.9357176830526441,0.6852039267774671,1],
  ["eisglitzer",1152.4,276.8,"glitzer",-0.2820328341331333,0.7113901171367615,1],
  ["eisglitzer",-199.1,67.1,"glitzer",-0.48896883171983063,0.7772495760815218,1],
  ["eisglitzer",1153.6,30.7,"glitzer",-1.4866336081176996,0.87285175351426,1],
  ["eisglitzer",1020.3,159.5,"glitzer",-2.333751913625747,0.804744113702327,1],
  ["eisglitzer",-192.3,179.7,"glitzer",-2.1307811653241515,0.8583258940139785,1],
  ["eisglitzer",871.9,313.1,"glitzer",-2.953626187518239,0.6035779048455879,1],
  ["eisglitzer",-113.1,50.4,"glitzer",-1.8314123642630875,0.7821522413520142,1],
  ["eisglitzer",-195.2,43.7,"glitzer",-1.1591128155123442,0.630880119628273,1],
  ["eisglitzer",913.9,93.3,"glitzer",-1.0967658057343215,0.8071073350030928,1],
  ["eisglitzer",1023,226.2,"glitzer",-2.0680397094693035,0.7145581147866323,1],
  ["eisglitzer",1065.3,23.4,"glitzer",-0.12839727639220655,0.6252879662672057,1],
  ["eisglitzer",910.3,151.6,"glitzer",-1.4109848770312965,0.6444302639225498,1],
  ["eisglitzer",78,270,"glitzer",0,0.7,1],
  ["eisglitzer",100,268,"glitzer",-1,0.7,1],
  ["eisglitzer",90,280,"glitzer",-2,0.7,1],
  ["augenpaar-eis",150,70,"blink",-1,1.5,1],
  ["augenpaar-eis",340,546,"blink",-2.2,0.9,1],
  ["augenpaar-eis",362,546,"blink",-3.4,0.9,1],
  ["augenpaar-eis",90,262,"blink",-0.5,1,1],
  ["eisgeist",220,120,"bob",0,1,1],
  ["eisgeist",620,80,"bob",-0.9,1,1],
  ["eisgeist",380,380,"bob",-1.8,1,1],
  ["eisgeist",200,440,"bob",-2.7,1,1],
  ["eisgeist",760,380,"bob",-3.6,1,1],
  ["eisgeist",540,560,"bob",-4.5,1,1],
  ["eisgeist",930,240,"bob",-5.4,1,1],
  ["eisgeist",-200,300,"bob",-6.3,1,1],
  ["fledermaus-eis",-300,120,"gull",-1,1.3,1],
  ["fledermaus-eis",300,14,"gull",-4,1.3,1],
  ["fledermaus-eis",900,60,"gull",-7,1.3,1],
  ["fledermaus-eis",1100,300,"gull",-2.5,1.3,1],
  ["nebel-band-eis",-60,20,"drift",0,1.4,1],
  ["nebel-band-eis",250,640,"drift2",-3,1.4,1],
  ["nebel-band-eis",680,14,"drift",-6,1.4,1],
  ["nebel-band-eis",960,640,"drift2",-9,1.4,1],
  ["nebel-band-eis",1100,100,"drift",-12,1.4,1],
  ["nebel-band-eis",-280,600,"drift2",-15,1.4,1],
  ["frostfunke",90,276,"glitzer",0,1,1],
  ["frostfunke",78,292,"glitzer",-0.7,1,1],
  ["frostfunke",102,292,"glitzer",-1.4,1,1],
  ["frostfunke",880,60,"glitzer",-2.0999999999999996,1,1],
  ["frostfunke",120,232,"glitzer",-2.8,1,1],
];

// Lichter: Fenster [x, y, r] (warmes Flackern), Laternen [x, y, r] (Lichthöfe), Rahmen-px
export const ICE_NM_WINDOWS = [[945,160.4,8],[1196.2,181.3,8],[913.4,294.4,8],[538,212.4,9],[841,275.9,5.4]];
export const ICE_NM_LAMPS = [[1044,164,7],[922,170,7],[978,224,7]];
