// Wiese "Aufbruch in Lindenbach" (Bauvorlage docs/design/elemente/Karte-Wiese-Neu.md): gemalte Szene (SVG) und bewegte Einzelteile
// vom designer, Quelle docs/design/export/wiese/wiese-v1-scene.svg, -motion.json und -figures/. Reines Datenmodul.
// Koordinaten: Rahmen-px (Canvas 900x660, Feld ab 50,50, Kachel 40). Gelesen mit parseFigure (src/svg-figure.js). viewBox -340 -10 1580 680.
export const MEADOW_SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-340 -10 1580 680" width="1580" height="680">
<rect x="-700" y="-320" width="2300" height="1320" fill="#86c64c"/>
<ellipse cx="-100" cy="40" rx="520" ry="300" fill="#a6dc6a" opacity="0.5"/>
<ellipse cx="150" cy="120" rx="420" ry="230" fill="#c6ee8a" opacity="0.3"/>
<ellipse cx="420" cy="40" rx="300" ry="150" fill="#a6dc6a" opacity="0.28"/>
<ellipse cx="-260" cy="300" rx="380" ry="220" fill="#a6dc6a" opacity="0.3"/>
<ellipse cx="820" cy="640" rx="520" ry="260" fill="#66a840" opacity="0.5"/>
<ellipse cx="560" cy="700" rx="420" ry="190" fill="#66a840" opacity="0.4"/>
<ellipse cx="1050" cy="420" rx="330" ry="260" fill="#78bb48" opacity="0.5"/>
<ellipse cx="300" cy="760" rx="450" ry="190" fill="#468a38" opacity="0.26"/>
<ellipse cx="1200" cy="700" rx="340" ry="220" fill="#468a38" opacity="0.28"/>
<ellipse cx="-673.1" cy="-238.2" rx="127.7" ry="40.6" fill="#a6dc6a" opacity="0.21214452685322613"/>
<ellipse cx="232.7" cy="295.4" rx="54" ry="35" fill="#a6dc6a" opacity="0.23298220898956062"/>
<ellipse cx="-107" cy="-114.1" rx="106.4" ry="33.7" fill="#66a840" opacity="0.17971372601110489"/>
<ellipse cx="146.3" cy="67.1" rx="83.5" ry="25.3" fill="#c6ee8a" opacity="0.25779461044818164"/>
<ellipse cx="-130.7" cy="838.7" rx="49.1" ry="19.5" fill="#66a840" opacity="0.1754644030146301"/>
<ellipse cx="-30.8" cy="403.2" rx="106.2" ry="16.8" fill="#c6ee8a" opacity="0.2512940707989037"/>
<ellipse cx="573.5" cy="500.5" rx="98" ry="50.7" fill="#a6dc6a" opacity="0.2224380644178018"/>
<ellipse cx="1418.8" cy="772.5" rx="34" ry="20.6" fill="#66a840" opacity="0.19569810141343624"/>
<ellipse cx="278.2" cy="-293.4" rx="38.8" ry="43.2" fill="#66a840" opacity="0.1968969305185601"/>
<ellipse cx="281.4" cy="298.6" rx="124.6" ry="40.7" fill="#a6dc6a" opacity="0.2288297467539087"/>
<ellipse cx="60.5" cy="150.4" rx="43.9" ry="19.1" fill="#c6ee8a" opacity="0.25130348681937903"/>
<ellipse cx="41.6" cy="-68.7" rx="93.2" ry="26.8" fill="#66a840" opacity="0.16436313340906053"/>
<ellipse cx="873.8" cy="896.2" rx="84.8" ry="45.4" fill="#a6dc6a" opacity="0.22552443818654866"/>
<ellipse cx="1415.7" cy="-165.5" rx="83" ry="38.7" fill="#c6ee8a" opacity="0.24910649090539666"/>
<ellipse cx="1509.1" cy="786.1" rx="89.4" ry="50.6" fill="#c6ee8a" opacity="0.2567506324406713"/>
<ellipse cx="561.7" cy="760.4" rx="30.6" ry="33.6" fill="#66a840" opacity="0.19280563675798476"/>
<ellipse cx="965.8" cy="405.3" rx="105.5" ry="51.1" fill="#a6dc6a" opacity="0.2157553323917091"/>
<ellipse cx="1193.3" cy="247.6" rx="94.2" ry="42.1" fill="#a6dc6a" opacity="0.21516967086587102"/>
<ellipse cx="18.5" cy="-7.4" rx="30.9" ry="14.9" fill="#c6ee8a" opacity="0.2543396907532588"/>
<ellipse cx="1216.7" cy="512.4" rx="31.4" ry="37.5" fill="#a6dc6a" opacity="0.2194896636437625"/>
<ellipse cx="948.8" cy="993.2" rx="57.8" ry="51.5" fill="#a6dc6a" opacity="0.22499710844364018"/>
<ellipse cx="1151.3" cy="504.2" rx="113" ry="19.3" fill="#c6ee8a" opacity="0.2594198620086536"/>
<ellipse cx="465.9" cy="428.3" rx="46.1" ry="29.1" fill="#66a840" opacity="0.18106690432410688"/>
<ellipse cx="1171.1" cy="817.3" rx="103.6" ry="39" fill="#c6ee8a" opacity="0.25902428975328806"/>
<ellipse cx="701.4" cy="652.1" rx="125.5" ry="32.6" fill="#66a840" opacity="0.1829773350991309"/>
<ellipse cx="643.2" cy="730.3" rx="115.4" ry="21.2" fill="#a6dc6a" opacity="0.2154895979585126"/>
<ellipse cx="398.7" cy="373.9" rx="48" ry="23.5" fill="#a6dc6a" opacity="0.20389641203451903"/>
<ellipse cx="398.3" cy="-94.5" rx="30.3" ry="20.6" fill="#66a840" opacity="0.16241054338403046"/>
<ellipse cx="-453.4" cy="836.7" rx="128.3" ry="16.3" fill="#66a840" opacity="0.17744547435082494"/>
<ellipse cx="231.6" cy="338.7" rx="103.2" ry="28" fill="#66a840" opacity="0.19600158491171898"/>
<ellipse cx="1120.5" cy="618.2" rx="110" ry="34.1" fill="#a6dc6a" opacity="0.2398321592155844"/>
<ellipse cx="248" cy="422.7" rx="59.3" ry="34" fill="#a6dc6a" opacity="0.237648345916532"/>
<ellipse cx="-516" cy="12.9" rx="112.7" ry="45.4" fill="#a6dc6a" opacity="0.237467074431479"/>
<ellipse cx="288.6" cy="151.1" rx="122" ry="23.6" fill="#66a840" opacity="0.1961410274868831"/>
<ellipse cx="397" cy="776" rx="70.4" ry="51" fill="#a6dc6a" opacity="0.2151281409803778"/>
<ellipse cx="303.5" cy="126.9" rx="83.7" ry="25.1" fill="#c6ee8a" opacity="0.2484190506534651"/>
<ellipse cx="616.2" cy="981.6" rx="114.1" ry="32.8" fill="#a6dc6a" opacity="0.2036806600308046"/>
<ellipse cx="904.6" cy="909" rx="85.1" ry="39" fill="#66a840" opacity="0.17623847365844994"/>
<ellipse cx="894.6" cy="195.9" rx="91" ry="46.5" fill="#66a840" opacity="0.19838182254694403"/>
<ellipse cx="-20.6" cy="-200.5" rx="98.3" ry="41.8" fill="#c6ee8a" opacity="0.25646298033185305"/>
<ellipse cx="30.1" cy="22.7" rx="36.7" ry="41.4" fill="#c6ee8a" opacity="0.2526186028169468"/>
<ellipse cx="1103.6" cy="774" rx="126.3" ry="22.6" fill="#c6ee8a" opacity="0.25787579926196486"/>
<ellipse cx="-50" cy="390.7" rx="69.1" ry="41.1" fill="#a6dc6a" opacity="0.23601025591138752"/>
<ellipse cx="734.6" cy="637.7" rx="92.2" ry="36.6" fill="#66a840" opacity="0.1871917088655755"/>
<ellipse cx="1213.5" cy="317" rx="44" ry="41.5" fill="#a6dc6a" opacity="0.20638961455784738"/>
<ellipse cx="586.9" cy="407.7" rx="118.8" ry="50.2" fill="#66a840" opacity="0.17532953234855086"/>
<ellipse cx="-466" cy="58.7" rx="82.4" ry="28.9" fill="#c6ee8a" opacity="0.2510057526547462"/>
<ellipse cx="1271.7" cy="379.7" rx="120.8" ry="24.6" fill="#a6dc6a" opacity="0.20931233047973366"/>
<ellipse cx="1429.7" cy="572.2" rx="109.6" ry="26.7" fill="#c6ee8a" opacity="0.2509570265794173"/>
<ellipse cx="1530.1" cy="792.5" rx="30.3" ry="20.4" fill="#a6dc6a" opacity="0.2352623953856528"/>
<ellipse cx="-459.6" cy="-211.1" rx="121.2" ry="24.3" fill="#a6dc6a" opacity="0.2189304193854332"/>
<ellipse cx="-97" cy="728" rx="102" ry="16.2" fill="#a6dc6a" opacity="0.20466639850288632"/>
<ellipse cx="1552.9" cy="-211.3" rx="38.5" ry="28.5" fill="#a6dc6a" opacity="0.23892243952956052"/>
<ellipse cx="890" cy="39" rx="79.8" ry="18" fill="#a6dc6a" opacity="0.20826820795424283"/>
<ellipse cx="305.4" cy="398.4" rx="46.8" ry="43.3" fill="#66a840" opacity="0.19032059471588583"/>
<ellipse cx="891.2" cy="778.9" rx="33.7" ry="20.9" fill="#a6dc6a" opacity="0.23171836912166327"/>
<ellipse cx="1353.7" cy="52.1" rx="114" ry="38.5" fill="#66a840" opacity="0.19224226529709995"/>
<ellipse cx="-482" cy="-179.1" rx="128.8" ry="40.4" fill="#66a840" opacity="0.18577653035987168"/>
<ellipse cx="491.3" cy="-226.5" rx="81.6" ry="30.2" fill="#a6dc6a" opacity="0.2379199000215158"/>
<ellipse cx="-326.8" cy="658.3" rx="47" ry="23.1" fill="#66a840" opacity="0.1804631342785433"/>
<ellipse cx="1324.9" cy="-279.3" rx="33.3" ry="49.7" fill="#c6ee8a" opacity="0.25210814174730334"/>
<ellipse cx="412.6" cy="439.9" rx="100.5" ry="20.5" fill="#a6dc6a" opacity="0.21180797404609622"/>
<ellipse cx="-528.7" cy="465.8" rx="102.1" ry="46.1" fill="#66a840" opacity="0.166975084496662"/>
<ellipse cx="611.4" cy="168.9" rx="35.6" ry="49" fill="#66a840" opacity="0.18728106582071632"/>
<ellipse cx="-343" cy="54.2" rx="64.8" ry="44.1" fill="#c6ee8a" opacity="0.24236129265278578"/>
<ellipse cx="1291.9" cy="701.1" rx="100.8" ry="46.9" fill="#a6dc6a" opacity="0.223760467316024"/>
<ellipse cx="914.7" cy="588.2" rx="60.9" ry="29.3" fill="#a6dc6a" opacity="0.2259878992475569"/>
<ellipse cx="53" cy="-0.9" rx="79.7" ry="36.7" fill="#a6dc6a" opacity="0.22751705296337604"/>
<ellipse cx="281" cy="618.8" rx="54.2" ry="42" fill="#a6dc6a" opacity="0.2119504205323756"/>
<ellipse cx="312.4" cy="197" rx="111.6" ry="18.7" fill="#a6dc6a" opacity="0.21538960944395513"/>
<ellipse cx="542.5" cy="550.5" rx="92.7" ry="17" fill="#a6dc6a" opacity="0.20188200314529242"/>
<ellipse cx="1474.1" cy="620.3" rx="81.2" ry="40.4" fill="#66a840" opacity="0.19163478714413942"/>
<ellipse cx="1544" cy="-236.8" rx="106.3" ry="31" fill="#66a840" opacity="0.18245129451621325"/>
<ellipse cx="432.1" cy="-22.4" rx="115.5" ry="52" fill="#a6dc6a" opacity="0.2134571178024635"/>
<ellipse cx="1472.9" cy="-100.2" rx="78.2" ry="20.6" fill="#66a840" opacity="0.16427624955773354"/>
<ellipse cx="913.3" cy="686.5" rx="51.6" ry="14.2" fill="#a6dc6a" opacity="0.2081949534965679"/>
<ellipse cx="829.3" cy="91.8" rx="83.6" ry="49.7" fill="#66a840" opacity="0.18939611359033734"/>
<ellipse cx="567.6" cy="597.6" rx="60" ry="18" fill="#a6dc6a" opacity="0.22345203972887248"/>
<ellipse cx="-426.2" cy="401.8" rx="75.3" ry="39.5" fill="#c6ee8a" opacity="0.24188702310435475"/>
<ellipse cx="1004.8" cy="439" rx="107.7" ry="34" fill="#a6dc6a" opacity="0.23526419665664436"/>
<ellipse cx="711.5" cy="491.8" rx="89.9" ry="39.7" fill="#a6dc6a" opacity="0.2363670462416485"/>
<ellipse cx="960.9" cy="837" rx="115.9" ry="39.6" fill="#a6dc6a" opacity="0.22267511795740574"/>
<ellipse cx="-354.5" cy="16.6" rx="129.4" ry="21.7" fill="#c6ee8a" opacity="0.25059408376924697"/>
<ellipse cx="-613.2" cy="666.2" rx="81.9" ry="45.3" fill="#66a840" opacity="0.18713178342673928"/>
<ellipse cx="-279" cy="111.9" rx="100.1" ry="38.5" fill="#66a840" opacity="0.192819223520346"/>
<ellipse cx="-452" cy="90.9" rx="123.8" ry="17.6" fill="#66a840" opacity="0.17511804149486124"/>
<ellipse cx="-117.6" cy="647.3" rx="30.1" ry="41.1" fill="#66a840" opacity="0.16042227066587658"/>
<ellipse cx="1545.5" cy="350.3" rx="127.1" ry="37.1" fill="#66a840" opacity="0.19860762694384904"/>
<ellipse cx="1071.4" cy="42.9" rx="66.7" ry="39.1" fill="#a6dc6a" opacity="0.2365009518712759"/>
<ellipse cx="540.9" cy="654.9" rx="68" ry="37.3" fill="#66a840" opacity="0.1846165096992627"/>
<ellipse cx="-553.7" cy="206.3" rx="52.5" ry="43" fill="#66a840" opacity="0.17629773762542755"/>
<ellipse cx="45.5" cy="-191.2" rx="63.5" ry="49.5" fill="#c6ee8a" opacity="0.24880954775959255"/>
<ellipse cx="642.8" cy="643.3" rx="116.3" ry="14.6" fill="#66a840" opacity="0.17966913798823952"/>
<ellipse cx="-223.3" cy="225.1" rx="76.1" ry="19.8" fill="#a6dc6a" opacity="0.20563291440717876"/>
<ellipse cx="150.1" cy="-308.1" rx="30.6" ry="38.1" fill="#a6dc6a" opacity="0.20256977047771216"/>
<ellipse cx="-7.2" cy="-263.2" rx="73.9" ry="43.3" fill="#c6ee8a" opacity="0.24652375068049878"/>
<ellipse cx="545.6" cy="628.9" rx="128.6" ry="50.5" fill="#66a840" opacity="0.19333934291731567"/>
<ellipse cx="1290.4" cy="758.1" rx="109.8" ry="49.6" fill="#a6dc6a" opacity="0.2294835790898651"/>
<ellipse cx="923.3" cy="103.5" rx="60.3" ry="44.2" fill="#66a840" opacity="0.19407181249931454"/>
<ellipse cx="1052.7" cy="-238.7" rx="87.6" ry="36" fill="#66a840" opacity="0.183990315804258"/>
<ellipse cx="355" cy="555.2" rx="120.5" ry="25.4" fill="#66a840" opacity="0.16140291294083"/>
<ellipse cx="622.7" cy="314.4" rx="34.4" ry="15.9" fill="#a6dc6a" opacity="0.2002246475685388"/>
<ellipse cx="-278.9" cy="574.1" rx="103.3" ry="44.3" fill="#a6dc6a" opacity="0.23717829821631314"/>
<ellipse cx="1096.3" cy="344.5" rx="122.9" ry="48.6" fill="#a6dc6a" opacity="0.21281352782621982"/>
<ellipse cx="1474.9" cy="899.6" rx="63.9" ry="48.6" fill="#a6dc6a" opacity="0.23953784721903504"/>
<ellipse cx="438.6" cy="207.4" rx="58.1" ry="32.9" fill="#c6ee8a" opacity="0.2558490145159885"/>
<ellipse cx="986.5" cy="135" rx="106.1" ry="42.5" fill="#a6dc6a" opacity="0.22333450563251972"/>
<ellipse cx="958.9" cy="498.9" rx="112.1" ry="17.2" fill="#a6dc6a" opacity="0.23905807234346868"/>
<ellipse cx="1411.3" cy="-84" rx="70.6" ry="42.1" fill="#a6dc6a" opacity="0.23774070042651146"/>
<ellipse cx="475" cy="241.2" rx="124.4" ry="51.6" fill="#66a840" opacity="0.1750627834023908"/>
<ellipse cx="813.1" cy="-9.8" rx="87" ry="31.9" fill="#a6dc6a" opacity="0.21444067975040526"/>
<ellipse cx="238.6" cy="574.9" rx="90.7" ry="45.9" fill="#66a840" opacity="0.16988393819425254"/>
<ellipse cx="-255.5" cy="816.2" rx="37.2" ry="45" fill="#66a840" opacity="0.19176369897555562"/>
<ellipse cx="776.2" cy="136.5" rx="111" ry="22.4" fill="#66a840" opacity="0.17465721945278348"/>
<ellipse cx="375.3" cy="482.1" rx="40.2" ry="50.9" fill="#66a840" opacity="0.16636156406253577"/>
<ellipse cx="737.7" cy="357.8" rx="47.3" ry="44.5" fill="#c6ee8a" opacity="0.25292802254203706"/>
<ellipse cx="846.7" cy="-277.4" rx="48.5" ry="36.4" fill="#66a840" opacity="0.18252534076105803"/>
<ellipse cx="1.5" cy="254.1" rx="46.9" ry="18" fill="#a6dc6a" opacity="0.20783875597640872"/>
<ellipse cx="883.3" cy="930.3" rx="95.4" ry="39.1" fill="#a6dc6a" opacity="0.20695148419123144"/>
<ellipse cx="111.7" cy="-205.8" rx="62.2" ry="35.7" fill="#a6dc6a" opacity="0.22197597461286933"/>
<ellipse cx="1358.4" cy="-222.1" rx="55.6" ry="16.7" fill="#a6dc6a" opacity="0.2089223923534155"/>
<ellipse cx="934.1" cy="912" rx="38.2" ry="43.2" fill="#c6ee8a" opacity="0.25537458904087545"/>
<ellipse cx="334.5" cy="843.7" rx="113.7" ry="31.6" fill="#66a840" opacity="0.16529852686449886"/>
<ellipse cx="-142.5" cy="748" rx="44.5" ry="28" fill="#a6dc6a" opacity="0.23915908200666308"/>
<ellipse cx="858.7" cy="222.1" rx="80.9" ry="43.6" fill="#a6dc6a" opacity="0.22981122707948087"/>
<ellipse cx="828.1" cy="60.9" rx="48.6" ry="50" fill="#c6ee8a" opacity="0.2427379205962643"/>
<ellipse cx="151" cy="333.5" rx="92.1" ry="45.7" fill="#66a840" opacity="0.16974277120549233"/>
<ellipse cx="-572.9" cy="25.8" rx="118.8" ry="45.4" fill="#c6ee8a" opacity="0.2567340607894585"/>
<ellipse cx="1114.2" cy="281.1" rx="62.8" ry="28.2" fill="#66a840" opacity="0.1692312508961186"/>
<ellipse cx="391.7" cy="-63.2" rx="41.4" ry="26.7" fill="#a6dc6a" opacity="0.21317364260554314"/>
<ellipse cx="-102.2" cy="516.4" rx="124.6" ry="51.9" fill="#66a840" opacity="0.16755580312106758"/>
<ellipse cx="1429.6" cy="783.3" rx="100.9" ry="47.2" fill="#a6dc6a" opacity="0.20493448280263693"/>
<ellipse cx="1107.7" cy="890.7" rx="113" ry="26.9" fill="#66a840" opacity="0.17347683637868613"/>
<ellipse cx="236.4" cy="-241.5" rx="32.3" ry="43.7" fill="#66a840" opacity="0.1683291319431737"/>
<ellipse cx="-204.1" cy="248.1" rx="54" ry="49.5" fill="#a6dc6a" opacity="0.23075475445017218"/>
<ellipse cx="114.4" cy="975.6" rx="62" ry="23.6" fill="#a6dc6a" opacity="0.21922151482664048"/>
<ellipse cx="452.9" cy="939.3" rx="111.3" ry="15.7" fill="#c6ee8a" opacity="0.24687446140684188"/>
<ellipse cx="1492.6" cy="732.7" rx="31.1" ry="31.6" fill="#66a840" opacity="0.1822127415938303"/>
<ellipse cx="473.8" cy="-243.9" rx="45.9" ry="45.7" fill="#66a840" opacity="0.17356760708149524"/>
<ellipse cx="-365.6" cy="416.5" rx="118.7" ry="30.8" fill="#c6ee8a" opacity="0.24803229371551425"/>
<ellipse cx="1430.2" cy="136.3" rx="30.4" ry="15.4" fill="#a6dc6a" opacity="0.20628775152377785"/>
<ellipse cx="1495.2" cy="823" rx="77.6" ry="33.5" fill="#a6dc6a" opacity="0.2310015285992995"/>
<ellipse cx="1064.3" cy="204.1" rx="37.2" ry="39.5" fill="#66a840" opacity="0.17627257715445013"/>
<ellipse cx="-374.1" cy="326.8" rx="86.1" ry="14.2" fill="#66a840" opacity="0.18503486841451378"/>
<ellipse cx="1571" cy="441.6" rx="108.5" ry="47.5" fill="#a6dc6a" opacity="0.2274980006646365"/>
<ellipse cx="276.2" cy="801.7" rx="76" ry="43.2" fill="#66a840" opacity="0.19992619048804045"/>
<ellipse cx="-501.3" cy="770.1" rx="44.6" ry="18.9" fill="#66a840" opacity="0.1809955630125478"/>
<ellipse cx="-165.3" cy="745.9" rx="31.8" ry="34.6" fill="#66a840" opacity="0.1944761630287394"/>
<ellipse cx="588.4" cy="-172.9" rx="38.2" ry="15.6" fill="#a6dc6a" opacity="0.23357884095981718"/>
<ellipse cx="-85.9" cy="43" rx="96.5" ry="35.8" fill="#66a840" opacity="0.18759217573329806"/>
<ellipse cx="110" cy="70" rx="130" ry="30" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="110" cy="70" rx="71.5" ry="16.5" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="420" cy="290" rx="120" ry="26" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="420" cy="290" rx="66" ry="14.3" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="700" cy="520" rx="120" ry="30" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="700" cy="520" rx="66" ry="16.5" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="-120" cy="520" rx="110" ry="34" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="-120" cy="520" rx="60.5" ry="18.7" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="960" cy="190" rx="100" ry="26" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="960" cy="190" rx="55" ry="14.3" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="560" cy="90" rx="90" ry="22" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="560" cy="90" rx="49.5" ry="12.1" fill="#fff6c4" opacity="0.13"/>
<ellipse cx="958" cy="440" rx="90" ry="30" fill="#f0d6a0" opacity="0.45"/>
<ellipse cx="940" cy="585" rx="74" ry="24" fill="#f0d6a0" opacity="0.4"/>
<path d="M884 158 Q921 154 958 160 L956 186 Q921 190 886 184 Z" fill="#8a6a42" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M888 165 Q921 167 954 164" fill="none" stroke="#6b4a2e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888 172 Q921 174 954 171" fill="none" stroke="#6b4a2e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M888 179 Q921 181 954 178" fill="none" stroke="#6b4a2e" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#2b1a10" stroke-width="62" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#efdda6" stroke-width="56" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#c9ab6a" stroke-width="50" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#47b2dc" stroke-width="44" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#2c88ba" stroke-width="22" stroke-linejoin="round" stroke-linecap="round" opacity="0.45"/>
<path d="M110 -330C110.3 -300 112.7 -201.7 112 -150C111.3 -98.3 106.3 -55 106 -20C105.7 15 109.3 31.7 110 60C110.7 88.3 110 129 110 150C110 171 112 176.3 110 186C108 195.7 104.7 201.7 98 208C91.3 214.3 81.3 219 70 224C58.7 229 48.3 233.3 30 238C11.7 242.7 -11.7 248 -40 252C-68.3 256 -105 262 -140 262C-175 262 -210 255 -250 252C-290 249 -335 244 -380 244C-425 244 -466.7 251.7 -520 252C-573.3 252.3 -670 247 -700 246" fill="none" stroke="#94dff2" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="16 30" opacity="0.7"/>
<ellipse cx="-230" cy="252" rx="110" ry="9" fill="#ffffff" opacity="0.3"/>
<ellipse cx="-60" cy="250" rx="80" ry="7" fill="#ffffff" opacity="0.3"/>
<ellipse cx="40" cy="232" rx="50" ry="7" fill="#ffffff" opacity="0.3"/>
<ellipse cx="90" cy="560" rx="60" ry="7" fill="#ffffff" opacity="0.3"/>
<ellipse cx="175" cy="508" rx="36" ry="5" fill="#ffffff" opacity="0.3"/>
<ellipse cx="130" cy="530" rx="102" ry="56" fill="#efdda6" stroke="#2b1a10" stroke-width="3"/>
<ellipse cx="130" cy="531" rx="96" ry="50" fill="#c9ab6a" opacity="0.35"/>
<ellipse cx="130" cy="530" rx="88" ry="44" fill="#47b2dc" stroke="#2b1a10" stroke-width="2.6"/>
<ellipse cx="136" cy="536" rx="63.4" ry="26.4" fill="#2c88ba" opacity="0.4"/>
<ellipse cx="140" cy="538" rx="35.2" ry="14.1" fill="#1f6a9c" opacity="0.25"/>
<path d="M75.4 516.8 Q103.6 502.7 134.4 510.2" fill="none" stroke="#d4f4fb" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M121.2 538.8 Q156.4 547.6 184.6 535.3" fill="none" stroke="#94dff2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<ellipse cx="170" cy="516" rx="10" ry="5" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M170 516 l8 -2" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="168" cy="514" r="3.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1"/>
<circle cx="168" cy="514" r="1" fill="#f2c14e"/>
<ellipse cx="188" cy="524" rx="8" ry="4" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M188 524 l6.4 -1.6" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="94" cy="550" rx="9" ry="4.5" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M94 550 l7.2 -1.8" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="92" cy="548" r="3.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1"/>
<circle cx="92" cy="548" r="1" fill="#f2c14e"/>
<ellipse cx="78" cy="542" rx="7" ry="3.5" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M78 542 l5.6 -1.4" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.4 516 q-1.4 -10 -4.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30.4 516 q-1.4 -10 -4.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M34 516 q0 -10 -2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M34 516 q0 -10 -2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M37.6 516 q1.4 -10 0.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M37.6 516 q1.4 -10 0.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="35" cy="495" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M26.4 538 q-1.4 -10 -0.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M26.4 538 q-1.4 -10 -0.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30 538 q0 -10 2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M30 538 q0 -10 2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M33.6 538 q1.4 -10 4.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M33.6 538 q1.4 -10 4.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="31" cy="517" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M36.4 562 q-1.4 -10 -4.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M36.4 562 q-1.4 -10 -4.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 562 q0 -10 -2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 562 q0 -10 -2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M43.6 562 q1.4 -10 0.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M43.6 562 q1.4 -10 0.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="41" cy="541" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M52.4 580 q-1.4 -10 -0.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M52.4 580 q-1.4 -10 -0.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56 580 q0 -10 2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56 580 q0 -10 2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M59.6 580 q1.4 -10 4.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M59.6 580 q1.4 -10 4.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="57" cy="559" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M86.4 588 q-1.4 -10 -4.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M86.4 588 q-1.4 -10 -4.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 588 q0 -10 -2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 588 q0 -10 -2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.6 588 q1.4 -10 0.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.6 588 q1.4 -10 0.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="91" cy="567" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M116.4 590 q-1.4 -10 -0.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M116.4 590 q-1.4 -10 -0.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M120 590 q0 -10 2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M120 590 q0 -10 2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M123.6 590 q1.4 -10 4.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M123.6 590 q1.4 -10 4.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="121" cy="569" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M56.4 494 q-1.4 -10 -4.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M56.4 494 q-1.4 -10 -4.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M60 494 q0 -10 -2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M60 494 q0 -10 -2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M63.6 494 q1.4 -10 0.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M63.6 494 q1.4 -10 0.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="61" cy="473" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<path d="M86.4 482 q-1.4 -10 -0.2 -16" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M86.4 482 q-1.4 -10 -0.2 -16" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 482 q0 -10 2 -19" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M90 482 q0 -10 2 -19" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.6 482 q1.4 -10 4.2 -22" fill="none" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.6 482 q1.4 -10 4.2 -22" fill="none" stroke="#4fa647" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="91" cy="461" rx="1.8" ry="4.6" fill="#7a4d27" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="958" cy="510" rx="65.6" ry="43.6" fill="#2b1a10"/>
<path d="M-700 174L-692 174.7L-684 174.8L-675.9 174.2L-667.9 173.2L-659.9 172.3L-651.9 171.9L-643.9 172.1L-635.9 172.6L-627.8 172.9L-619.8 172.7L-611.8 172.2L-603.8 171.6L-595.8 171.5L-587.8 172L-579.7 173.1L-571.7 174.1L-563.7 174.7L-555.7 174.7L-547.7 174.2L-539.7 173.7L-531.6 173.6L-523.6 174L-515.6 174.4L-507.6 174.6L-499.6 174L-491.6 172.9L-483.5 171.7L-475.5 170.8L-467.5 170.5L-459.5 170.7L-451.5 171.1L-443.5 171.2L-435.4 170.9L-427.4 170.3L-419.4 169.9L-411.4 170.1L-403.4 171L-395.4 172.2L-387.3 173.2L-379.3 173.6L-371.3 173.4L-363.3 173L-355.3 172.7L-347.3 172.9L-339.2 173.5L-331.2 174L-323.2 174.1L-315.2 173.5L-307.2 172.5L-299.2 171.6L-291.1 171.1L-283.1 171.4L-275.1 172L-267.1 172.6L-259.1 172.8L-251.1 172.5L-243 172.1L-235 172L-227 172.6L-219 173.6L-211 174.7L-202.9 175.4L-194.9 175.3L-186.9 174.8L-178.9 174.1L-170.9 173.7L-162.9 173.8L-154.8 174.1L-146.8 174.2L-138.8 173.7L-130.8 172.7L-122.8 171.4L-114.8 170.4L-106.7 170.1L-98.7 170.5L-90.7 171L-82.7 171.4L-74.7 171.4L-66.7 171L-58.6 170.6L-50.6 170.7L-42.6 171.5L-34.6 172.6L-26.6 173.6L-18.6 174L-10.5 173.7L-2.5 173L5.5 172.5L13.5 172.4L21.5 172.7L29.5 173.1L37.6 173.2L45.6 172.8L53.6 171.9L61.6 171L69.6 170.6L77.6 170.8L85.7 171.6L93.7 172.5L101.7 173L109.7 173L117.7 172.7L125.7 172.6L133.8 173.1L141.8 174L149.8 175.1L157.8 175.7L165.8 175.7L173.8 175L181.9 174.1L189.9 173.5L197.9 173.3L205.9 173.5L213.9 173.6L221.9 173.3L230 172.4L238 171.3L245.4 170.4L248.8 170.3L250.1 170.7L250 171.2L248.9 171.1L246.9 171.2L246.5 170.8L246.3 171.7L246.3 174.7L246.7 182L247.8 190L248.7 198L248.8 206L247.9 214L246.8 222L246.4 230L246.7 238L247.1 246L246.8 254L245.9 262L245 270L245.1 278L246.2 286L247.5 294L248.3 302L248.2 310L248 318L248.4 326L249.5 334L250.5 342L250.6 350L249.6 358L248.3 366.6L248.3 374.8L250.2 383.6L254.3 392.1L259.8 400.2L267.5 406.4L276.2 410.3L285.2 412L293.4 411.9L302 411L310 410.4L318 410.4L326 411.1L334 412.1L342 412.7L350 412.9L358 412.6L366 412.2L374 412.1L382 412.6L390 413.3L398 413.9L406 413.9L414 413.2L422 412.2L430 411.3L438 410.9L446 411L454 411.5L462 411.7L470 411.5L478 410.9L486.6 410.3L494.5 409.6L502.9 407.7L511.1 404.1L518.4 398.4L524 391.1L527.7 382.9L529.7 374.5L530.7 366.6L531.5 358L531.7 350L531.2 342L530.9 334L531.3 326L532.5 318L533.6 310L534 302L533.3 294L532.4 286L532.1 278L532.5 270L532.9 262L532.6 254L531.6 246L530.6 238L530.4 230L531.2 222L532.4 214.6L533.1 211.6L533.4 210.8L533.2 211.3L532.3 212.3L531.2 213.2L530.8 213.4L531.6 213.2L534.6 212.9L542 212.2L550 211.2L558 210.5L566 210.3L574 210.9L582 211.8L590 212.6L598 212.9L606 212.7L614 212.3L622 212.1L630 212.4L638 213.2L646 213.8L654 214L662 213.5L670 212.5L678 211.5L685.4 210.9L688.7 211.1L689.8 211.6L689.6 211.8L688.7 211.3L685.9 211.8L685.1 211.3L684.8 211.9L685.1 214.7L686.2 222L687.7 230L688.7 238L688.8 246L688.5 254L688.5 262L689.3 270L690.1 278L690.3 286L689.4 294L688 302L687 310L687 318L687.4 326L687.5 334L686.9 342L686 350L685.8 358L686.5 366L687.8 374L688.6 382L688.5 390L687.8 398L687.4 406L687.7 414L688.3 422L688.4 430L687.4 438L686 446L685 454L685 462L685.6 470L686.1 478L685.8 486.7L686 495.1L688 504.3L692.3 513.3L701.4 518.6L708.4 525L716.4 529.7L725.1 532.8L733.3 534.1L742 534.6L750 534.4L758 534L766 533.8L774 534L782 534.5L790 535L798 535L806 534.3L814 533.2L822 532.1L830 531.6L838 531.7L846 532.2L854 532.7L862 532.7L870 532.3L878 531.7L886 531.6L894 532L902 532.9L910 533.9L918 534.5L926 534.4L934 533.7L942 533L950 532.6L950 487.5L942 487.5L934 488L926 488.8L918 489.4L910 489.3L902 488.6L894 487.6L886 486.8L878 486.5L870 486.8L862 487.3L854 487.6L846 487.5L838 486.9L830 486.5L822 486.4L814 487.1L806 488.2L798 489.2L790 489.7L782 489.6L774 489.1L766 488.6L758 488.5L750 488.8L742 489.2L734.6 489.3L731.4 488.7L730.4 487.8L731.2 487L732.9 487.1L730.9 490.1L731.1 490L731.2 488.7L731.3 485.4L731.1 478L730.5 470L730.1 462L730.8 454L732.1 446L733.4 438L733.7 430L733.1 422L732.6 414L732.7 406L733.3 398L733.8 390L733.3 382L732.1 374L731 366L730.9 358L731.6 350L732.5 342L732.7 334L732.4 326L732.1 318L732.8 310L734.1 302L735.3 294L735.6 286L734.9 278L734 270L733.7 262L733.9 254L734.1 246L733.4 238L732 230L730.7 222L730.2 213.4L729.9 205.5L728.5 196.8L725.1 188.3L720.8 179.2L712.8 173.1L704 168.9L695 166.5L686.7 165.6L678 165.7L670 166.4L662 167.5L654 168.4L646 168.8L638 168.5L630 167.8L622 167.2L614 167L606 167.3L598 167.7L590 167.8L582 167.4L574 166.5L566 165.7L558 165.2L550 165.5L542 166.3L533.4 167.2L525.2 168.3L516.5 170.5L508 174.4L500.4 180.4L494.4 188L490.3 196.4L487.9 205.2L486.6 213.4L485.5 222L485.3 230L486.1 238L487.2 246L487.8 254L487.6 262L487.1 270L487.1 278L487.8 286L488.6 294L488.7 302L487.7 310L486.4 318L485.6 326L485.7 334L486.3 342L486.3 350L485.7 358L485 365.3L484.8 368.1L485 368.7L485.6 368L486.8 366.8L488.1 365.8L488.7 365.2L488.1 365L485.3 364.9L478 365.1L470 365.7L462 366.3L454 366.4L446 366.1L438 365.7L430 365.6L422 366.2L414 367.2L406 368.2L398 368.8L390 368.6L382 368L374 367.3L366 367L358 367.2L350 367.6L342 367.8L334 367.6L326 366.8L318 365.8L310 365.3L302 365.4L294.7 366.1L291.7 366.7L290.6 367.1L290.8 367.6L291.6 368.4L292.9 368.9L293.2 369.3L293.6 368.3L294.3 365.3L295.5 358L295.9 350L295.1 342L294 334L293.3 326L293.3 318L293.6 310L293.2 302L292 294L290.7 286L290.2 278L290.8 270L291.8 262L292.4 254L292.2 246L291.7 238L291.8 230L292.7 222L293.8 214L294.1 206L293.4 198L292.2 190L291.4 182L291.5 173.4L291.3 165.3L289.4 156.5L285.4 148.1L280.4 139.6L272.8 133L264.2 128.4L255.1 125.7L246.7 125L238 125.4L230 126.4L221.9 127.5L213.9 128.3L205.9 128.5L197.9 128.3L189.9 128.1L181.9 128.4L173.8 129.2L165.8 130.1L157.8 130.6L149.8 130.5L141.8 129.7L133.8 128.6L125.7 127.7L117.7 127.4L109.7 127.6L101.7 127.8L93.7 127.7L85.7 127.1L77.6 126.1L69.6 125.4L61.6 125.3L53.6 125.8L45.6 126.8L37.6 127.6L29.5 127.9L21.5 127.7L13.5 127.3L5.5 127L-2.5 127.3L-10.5 128L-18.6 128.6L-26.6 128.7L-34.6 128.2L-42.6 127.2L-50.6 126.1L-58.6 125.5L-66.7 125.5L-74.7 126L-82.7 126.3L-90.7 126.3L-98.7 125.8L-106.7 125.2L-114.8 125L-122.8 125.5L-130.8 126.5L-138.8 127.8L-146.8 128.7L-154.8 129L-162.9 128.8L-170.9 128.5L-178.9 128.6L-186.9 129.1L-194.9 129.8L-202.9 130.3L-211 130.1L-219 129.3L-227 128.2L-235 127.2L-243 126.8L-251.1 127L-259.1 127.4L-267.1 127.5L-275.1 127.2L-283.1 126.5L-291.1 125.9L-299.2 125.8L-307.2 126.4L-315.2 127.4L-323.2 128.3L-331.2 128.8L-339.2 128.6L-347.3 128L-355.3 127.5L-363.3 127.5L-371.3 127.8L-379.3 128.3L-387.3 128.4L-395.4 127.8L-403.4 126.7L-411.4 125.6L-419.4 124.9L-427.4 124.8L-435.4 125.3L-443.5 125.9L-451.5 126.1L-459.5 125.9L-467.5 125.5L-475.5 125.3L-483.5 125.7L-491.6 126.8L-499.6 128.1L-507.6 129.1L-515.6 129.4L-523.6 129.2L-531.6 128.7L-539.7 128.5L-547.7 128.7L-555.7 129.2L-563.7 129.6L-571.7 129.5L-579.7 128.8L-587.8 127.7L-595.8 126.7L-603.8 126.3L-611.8 126.5L-619.8 127.1L-627.8 127.6L-635.9 127.6L-643.9 127.2L-651.9 126.7L-659.9 126.6L-667.9 127.1L-675.9 128.1L-684 129L-692 129.5L-700 129.3Z" fill="#2b1a10"/>
<ellipse cx="958" cy="510" rx="62.5" ry="40.5" fill="#8f5f34"/>
<path d="M-700 170.9L-692 171.6L-684 171.7L-675.9 171.1L-667.9 170.1L-659.9 169.2L-651.9 168.8L-643.9 169L-635.9 169.5L-627.8 169.8L-619.8 169.6L-611.8 169.1L-603.8 168.5L-595.8 168.4L-587.8 168.9L-579.7 170L-571.7 171L-563.7 171.6L-555.7 171.6L-547.7 171.1L-539.7 170.6L-531.6 170.5L-523.6 170.9L-515.6 171.3L-507.6 171.5L-499.6 170.9L-491.6 169.8L-483.5 168.6L-475.5 167.7L-467.5 167.4L-459.5 167.6L-451.5 168L-443.5 168.1L-435.4 167.8L-427.4 167.2L-419.4 166.8L-411.4 167L-403.4 167.9L-395.4 169.1L-387.3 170.1L-379.3 170.5L-371.3 170.3L-363.3 169.9L-355.3 169.6L-347.3 169.8L-339.2 170.4L-331.2 170.9L-323.2 171L-315.2 170.4L-307.2 169.4L-299.2 168.5L-291.1 168L-283.1 168.3L-275.1 168.9L-267.1 169.5L-259.1 169.7L-251.1 169.4L-243 169L-235 168.9L-227 169.5L-219 170.5L-211 171.6L-202.9 172.3L-194.9 172.2L-186.9 171.7L-178.9 171L-170.9 170.6L-162.9 170.7L-154.8 171L-146.8 171.1L-138.8 170.6L-130.8 169.6L-122.8 168.3L-114.8 167.3L-106.7 167L-98.7 167.4L-90.7 167.9L-82.7 168.3L-74.7 168.3L-66.7 167.9L-58.6 167.5L-50.6 167.6L-42.6 168.4L-34.6 169.5L-26.6 170.5L-18.6 170.9L-10.5 170.6L-2.5 169.9L5.5 169.4L13.5 169.3L21.5 169.6L29.5 170L37.6 170.1L45.6 169.7L53.6 168.8L61.6 167.9L69.6 167.5L77.6 167.7L85.7 168.5L93.7 169.4L101.7 169.9L109.7 169.9L117.7 169.6L125.7 169.5L133.8 170L141.8 170.9L149.8 172L157.8 172.6L165.8 172.6L173.8 171.9L181.9 171L189.9 170.4L197.9 170.2L205.9 170.4L213.9 170.5L221.9 170.2L230 169.3L238 168.2L245.5 167.3L249.2 167.2L251.1 167.7L251.6 168.5L251.1 168.9L249.6 169.6L249.5 169.8L249.4 171.3L249.4 174.6L249.8 182L250.9 190L251.8 198L251.9 206L251 214L249.9 222L249.5 230L249.8 238L250.2 246L249.9 254L249 262L248.1 270L248.2 278L249.3 286L250.6 294L251.4 302L251.3 310L251.1 318L251.5 326L252.6 334L253.6 342L253.7 350L252.7 358L251.4 366.5L251.4 374.3L253.1 382.6L256.9 390.5L262 398L269.1 403.8L277.2 407.4L285.6 408.9L293.5 408.8L302 407.9L310 407.3L318 407.3L326 408L334 409L342 409.6L350 409.8L358 409.5L366 409.1L374 409L382 409.5L390 410.2L398 410.8L406 410.8L414 410.1L422 409.1L430 408.2L438 407.8L446 407.9L454 408.4L462 408.6L470 408.4L478 407.8L486.5 407.2L494 406.5L501.9 404.8L509.5 401.4L516.2 396.2L521.4 389.5L524.7 381.9L526.6 374.1L527.6 366.5L528.4 358L528.6 350L528.1 342L527.8 334L528.2 326L529.4 318L530.5 310L530.9 302L530.2 294L529.3 286L529 278L529.4 270L529.8 262L529.5 254L528.5 246L527.5 238L527.3 230L528.1 222L529.3 214.5L530 211.2L530.5 209.8L530.5 209.7L530.1 210.1L529.6 210.5L529.8 210.5L531.2 210.2L534.5 209.8L542 209.1L550 208.1L558 207.4L566 207.2L574 207.8L582 208.7L590 209.5L598 209.8L606 209.6L614 209.2L622 209L630 209.3L638 210.1L646 210.7L654 210.9L662 210.4L670 209.4L678 208.4L685.5 207.8L689.1 208L690.8 208.6L691.2 209.2L690.9 209.1L688.6 210.2L688 210.3L687.9 211.5L688.2 214.6L689.3 222L690.8 230L691.8 238L691.9 246L691.6 254L691.6 262L692.4 270L693.2 278L693.4 286L692.5 294L691.1 302L690.1 310L690.1 318L690.5 326L690.6 334L690 342L689.1 350L688.9 358L689.6 366L690.9 374L691.7 382L691.6 390L690.9 398L690.5 406L690.8 414L691.4 422L691.5 430L690.5 438L689.1 446L688.1 454L688.1 462L688.7 470L689.2 478L688.9 486.6L689.1 494.7L690.9 503.4L694.9 511.7L703.6 516.4L710 522.3L717.4 526.8L725.5 529.7L733.4 531L742 531.5L750 531.3L758 530.9L766 530.7L774 530.9L782 531.4L790 531.9L798 531.9L806 531.2L814 530.1L822 529L830 528.5L838 528.6L846 529.1L854 529.6L862 529.6L870 529.2L878 528.6L886 528.5L894 528.9L902 529.8L910 530.8L918 531.4L926 531.3L934 530.6L942 529.9L950 529.5L950 490.6L942 490.6L934 491.1L926 491.9L918 492.5L910 492.4L902 491.7L894 490.7L886 489.9L878 489.6L870 489.9L862 490.4L854 490.7L846 490.6L838 490L830 489.6L822 489.5L814 490.2L806 491.3L798 492.3L790 492.8L782 492.7L774 492.2L766 491.7L758 491.6L750 491.9L742 492.3L734.5 492.4L730.9 491.8L729.4 490.7L729.6 489.7L730.7 489.3L728.2 491.7L728.1 491L728.1 489.1L728.2 485.5L728 478L727.4 470L727 462L727.7 454L729 446L730.3 438L730.6 430L730 422L729.5 414L729.6 406L730.2 398L730.7 390L730.2 382L729 374L727.9 366L727.8 358L728.5 350L729.4 342L729.6 334L729.3 326L729 318L729.7 310L731 302L732.2 294L732.5 286L731.8 278L730.9 270L730.6 262L730.8 254L731 246L730.3 238L728.9 230L727.6 222L727.1 213.5L726.9 205.9L725.6 197.8L722.4 189.9L718.6 181.4L711.2 175.8L703.1 171.8L694.6 169.5L686.6 168.7L678 168.8L670 169.5L662 170.6L654 171.5L646 171.9L638 171.6L630 170.9L622 170.3L614 170.1L606 170.4L598 170.8L590 170.9L582 170.5L574 169.6L566 168.8L558 168.3L550 168.6L542 169.4L533.5 170.3L525.7 171.3L517.5 173.4L509.6 177.1L502.6 182.6L497 189.6L493.3 197.4L491 205.6L489.7 213.4L488.6 222L488.4 230L489.2 238L490.3 246L490.9 254L490.7 262L490.2 270L490.2 278L490.9 286L491.7 294L491.8 302L490.8 310L489.5 318L488.7 326L488.8 334L489.4 342L489.4 350L488.8 358L488.1 365.4L487.9 368.5L487.9 369.6L488.3 369.6L489 369L489.7 368.4L489.7 368.2L488.6 368.1L485.4 368L478 368.2L470 368.8L462 369.4L454 369.5L446 369.2L438 368.8L430 368.7L422 369.3L414 370.3L406 371.3L398 371.9L390 371.7L382 371.1L374 370.4L366 370.1L358 370.3L350 370.7L342 370.9L334 370.7L326 369.9L318 368.9L310 368.4L302 368.5L294.6 369.2L291.2 369.7L289.6 370.1L289.2 370.3L289.4 370.6L290.2 370.5L290.3 370.2L290.5 368.8L291.2 365.4L292.4 358L292.8 350L292 342L290.9 334L290.2 326L290.2 318L290.5 310L290.1 302L288.9 294L287.6 286L287.1 278L287.7 270L288.7 262L289.3 254L289.1 246L288.6 238L288.7 230L289.6 222L290.7 214L291 206L290.3 198L289.1 190L288.3 182L288.4 173.5L288.2 165.7L286.5 157.5L282.7 149.7L278.2 141.8L271.2 135.7L263.2 131.3L254.7 128.8L246.6 128.1L238 128.5L230 129.5L221.9 130.6L213.9 131.4L205.9 131.6L197.9 131.4L189.9 131.2L181.9 131.5L173.8 132.3L165.8 133.2L157.8 133.7L149.8 133.6L141.8 132.8L133.8 131.7L125.7 130.8L117.7 130.5L109.7 130.7L101.7 130.9L93.7 130.8L85.7 130.2L77.6 129.2L69.6 128.5L61.6 128.4L53.6 128.9L45.6 129.9L37.6 130.7L29.5 131L21.5 130.8L13.5 130.4L5.5 130.1L-2.5 130.4L-10.5 131.1L-18.6 131.7L-26.6 131.8L-34.6 131.3L-42.6 130.3L-50.6 129.2L-58.6 128.6L-66.7 128.6L-74.7 129.1L-82.7 129.4L-90.7 129.4L-98.7 128.9L-106.7 128.3L-114.8 128.1L-122.8 128.6L-130.8 129.6L-138.8 130.9L-146.8 131.8L-154.8 132.1L-162.9 131.9L-170.9 131.6L-178.9 131.7L-186.9 132.2L-194.9 132.9L-202.9 133.4L-211 133.2L-219 132.4L-227 131.3L-235 130.3L-243 129.9L-251.1 130.1L-259.1 130.5L-267.1 130.6L-275.1 130.3L-283.1 129.6L-291.1 129L-299.2 128.9L-307.2 129.5L-315.2 130.5L-323.2 131.4L-331.2 131.9L-339.2 131.7L-347.3 131.1L-355.3 130.6L-363.3 130.6L-371.3 130.9L-379.3 131.4L-387.3 131.5L-395.4 130.9L-403.4 129.8L-411.4 128.7L-419.4 128L-427.4 127.9L-435.4 128.4L-443.5 129L-451.5 129.2L-459.5 129L-467.5 128.6L-475.5 128.4L-483.5 128.8L-491.6 129.9L-499.6 131.2L-507.6 132.2L-515.6 132.5L-523.6 132.3L-531.6 131.8L-539.7 131.6L-547.7 131.8L-555.7 132.3L-563.7 132.7L-571.7 132.6L-579.7 131.9L-587.8 130.8L-595.8 129.8L-603.8 129.4L-611.8 129.6L-619.8 130.2L-627.8 130.7L-635.9 130.7L-643.9 130.3L-651.9 129.8L-659.9 129.7L-667.9 130.2L-675.9 131.2L-684 132.1L-692 132.6L-700 132.4Z" fill="#8f5f34"/>
<ellipse cx="958" cy="510" rx="59.4" ry="37.4" fill="#e8c58a"/>
<path d="M-700 167.8L-692 168.5L-684 168.6L-675.9 168L-667.9 167L-659.9 166.1L-651.9 165.7L-643.9 165.9L-635.9 166.4L-627.8 166.7L-619.8 166.5L-611.8 166L-603.8 165.4L-595.8 165.3L-587.8 165.8L-579.7 166.9L-571.7 167.9L-563.7 168.5L-555.7 168.5L-547.7 168L-539.7 167.5L-531.6 167.4L-523.6 167.8L-515.6 168.2L-507.6 168.4L-499.6 167.8L-491.6 166.7L-483.5 165.5L-475.5 164.6L-467.5 164.3L-459.5 164.5L-451.5 164.9L-443.5 165L-435.4 164.7L-427.4 164.1L-419.4 163.7L-411.4 163.9L-403.4 164.8L-395.4 166L-387.3 167L-379.3 167.4L-371.3 167.2L-363.3 166.8L-355.3 166.5L-347.3 166.7L-339.2 167.3L-331.2 167.8L-323.2 167.9L-315.2 167.3L-307.2 166.3L-299.2 165.4L-291.1 164.9L-283.1 165.2L-275.1 165.8L-267.1 166.4L-259.1 166.6L-251.1 166.3L-243 165.9L-235 165.8L-227 166.4L-219 167.4L-211 168.5L-202.9 169.2L-194.9 169.1L-186.9 168.6L-178.9 167.9L-170.9 167.5L-162.9 167.6L-154.8 167.9L-146.8 168L-138.8 167.5L-130.8 166.5L-122.8 165.2L-114.8 164.2L-106.7 163.9L-98.7 164.3L-90.7 164.8L-82.7 165.2L-74.7 165.2L-66.7 164.8L-58.6 164.4L-50.6 164.5L-42.6 165.3L-34.6 166.4L-26.6 167.4L-18.6 167.8L-10.5 167.5L-2.5 166.8L5.5 166.3L13.5 166.2L21.5 166.5L29.5 166.9L37.6 167L45.6 166.6L53.6 165.7L61.6 164.8L69.6 164.4L77.6 164.6L85.7 165.4L93.7 166.3L101.7 166.8L109.7 166.8L117.7 166.5L125.7 166.4L133.8 166.9L141.8 167.8L149.8 168.9L157.8 169.5L165.8 169.5L173.8 168.8L181.9 167.9L189.9 167.3L197.9 167.1L205.9 167.3L213.9 167.4L221.9 167.1L230 166.2L238 165.1L245.6 164.2L249.7 164.1L252.1 164.8L253.1 165.8L253.3 166.7L252.2 168L252.4 168.9L252.5 170.8L252.5 174.5L252.9 182L254 190L254.9 198L255 206L254.1 214L253 222L252.6 230L252.9 238L253.3 246L253 254L252.1 262L251.2 270L251.3 278L252.4 286L253.7 294L254.5 302L254.4 310L254.2 318L254.6 326L255.7 334L256.7 342L256.8 350L255.8 358L254.5 366.4L254.4 373.9L256.1 381.6L259.6 388.9L264.2 395.8L270.7 401.1L278.2 404.4L286.1 405.9L293.6 405.7L302 404.8L310 404.2L318 404.2L326 404.9L334 405.9L342 406.5L350 406.7L358 406.4L366 406L374 405.9L382 406.4L390 407.1L398 407.7L406 407.7L414 407L422 406L430 405.1L438 404.7L446 404.8L454 405.3L462 405.5L470 405.3L478 404.7L486.4 404.1L493.6 403.5L500.9 401.8L507.9 398.8L514 394L518.7 387.9L521.8 380.9L523.6 373.6L524.5 366.4L525.3 358L525.5 350L525 342L524.7 334L525.1 326L526.3 318L527.4 310L527.8 302L527.1 294L526.2 286L525.9 278L526.3 270L526.7 262L526.4 254L525.4 246L524.4 238L524.2 230L525 222L526.2 214.4L526.9 210.7L527.5 208.8L527.9 208.1L527.9 207.9L528.1 207.8L528.8 207.5L530.8 207.1L534.5 206.7L542 206L550 205L558 204.3L566 204.1L574 204.7L582 205.6L590 206.4L598 206.7L606 206.5L614 206.1L622 205.9L630 206.2L638 207L646 207.6L654 207.8L662 207.3L670 206.3L678 205.3L685.6 204.7L689.5 204.9L691.8 205.7L692.8 206.5L693 207L691.2 208.6L691 209.3L691 211L691.3 214.5L692.4 222L693.9 230L694.9 238L695 246L694.7 254L694.7 262L695.5 270L696.3 278L696.5 286L695.6 294L694.2 302L693.2 310L693.2 318L693.6 326L693.7 334L693.1 342L692.2 350L692 358L692.7 366L694 374L694.8 382L694.7 390L694 398L693.6 406L693.9 414L694.5 422L694.6 430L693.6 438L692.2 446L691.2 454L691.2 462L691.8 470L692.3 478L692 486.5L692.2 494.2L693.8 502.4L697.6 510.1L705.8 514.2L711.5 519.7L718.4 523.9L725.9 526.6L733.5 527.9L742 528.4L750 528.2L758 527.8L766 527.6L774 527.8L782 528.3L790 528.8L798 528.8L806 528.1L814 527L822 525.9L830 525.4L838 525.5L846 526L854 526.5L862 526.5L870 526.1L878 525.5L886 525.4L894 525.8L902 526.7L910 527.7L918 528.3L926 528.2L934 527.5L942 526.8L950 526.4L950 493.7L942 493.7L934 494.2L926 495L918 495.6L910 495.5L902 494.8L894 493.8L886 493L878 492.7L870 493L862 493.5L854 493.8L846 493.7L838 493.1L830 492.7L822 492.6L814 493.3L806 494.4L798 495.4L790 495.9L782 495.8L774 495.3L766 494.8L758 494.7L750 495L742 495.4L734.4 495.5L730.5 494.9L728.5 493.6L728 492.3L728.5 491.5L725.6 493.3L725.2 491.9L725 489.5L725.1 485.6L724.9 478L724.3 470L723.9 462L724.6 454L725.9 446L727.2 438L727.5 430L726.9 422L726.4 414L726.5 406L727.1 398L727.6 390L727.1 382L725.9 374L724.8 366L724.7 358L725.4 350L726.3 342L726.5 334L726.2 326L725.9 318L726.6 310L727.9 302L729.1 294L729.4 286L728.7 278L727.8 270L727.5 262L727.7 254L727.9 246L727.2 238L725.8 230L724.5 222L724 213.6L723.8 206.4L722.6 198.8L719.8 191.5L716.4 183.6L709.6 178.4L702.1 174.8L694.2 172.6L686.5 171.8L678 171.9L670 172.6L662 173.7L654 174.6L646 175L638 174.7L630 174L622 173.4L614 173.2L606 173.5L598 173.9L590 174L582 173.6L574 172.7L566 171.9L558 171.4L550 171.7L542 172.5L533.5 173.4L526.1 174.4L518.5 176.4L511.2 179.7L504.8 184.8L499.7 191.2L496.2 198.4L494 206L492.8 213.5L491.7 222L491.5 230L492.3 238L493.4 246L494 254L493.8 262L493.3 270L493.3 278L494 286L494.8 294L494.9 302L493.9 310L492.6 318L491.8 326L491.9 334L492.5 342L492.5 350L491.9 358L491.2 365.5L491 369L490.9 370.6L490.9 371.2L491.2 371.2L491.3 371.1L490.7 371.1L489 371.2L485.5 371.1L478 371.3L470 371.9L462 372.5L454 372.6L446 372.3L438 371.9L430 371.8L422 372.4L414 373.4L406 374.4L398 375L390 374.8L382 374.2L374 373.5L366 373.2L358 373.4L350 373.8L342 374L334 373.8L326 373L318 372L310 371.5L302 371.6L294.5 372.3L290.8 372.8L288.7 373L287.6 372.9L287.2 372.8L287.6 372.1L287.3 371.2L287.4 369.2L288.1 365.5L289.3 358L289.7 350L288.9 342L287.8 334L287.1 326L287.1 318L287.4 310L287 302L285.8 294L284.5 286L284 278L284.6 270L285.6 262L286.2 254L286 246L285.5 238L285.6 230L286.5 222L287.6 214L287.9 206L287.2 198L286 190L285.2 182L285.3 173.6L285.1 166.2L283.6 158.5L280.1 151.3L276 144L269.7 138.3L262.3 134.2L254.3 131.9L246.5 131.2L238 131.6L230 132.6L221.9 133.7L213.9 134.5L205.9 134.7L197.9 134.5L189.9 134.3L181.9 134.6L173.8 135.4L165.8 136.3L157.8 136.8L149.8 136.7L141.8 135.9L133.8 134.8L125.7 133.9L117.7 133.6L109.7 133.8L101.7 134L93.7 133.9L85.7 133.3L77.6 132.3L69.6 131.6L61.6 131.5L53.6 132L45.6 133L37.6 133.8L29.5 134.1L21.5 133.9L13.5 133.5L5.5 133.2L-2.5 133.5L-10.5 134.2L-18.6 134.8L-26.6 134.9L-34.6 134.4L-42.6 133.4L-50.6 132.3L-58.6 131.7L-66.7 131.7L-74.7 132.2L-82.7 132.5L-90.7 132.5L-98.7 132L-106.7 131.4L-114.8 131.2L-122.8 131.7L-130.8 132.7L-138.8 134L-146.8 134.9L-154.8 135.2L-162.9 135L-170.9 134.7L-178.9 134.8L-186.9 135.3L-194.9 136L-202.9 136.5L-211 136.3L-219 135.5L-227 134.4L-235 133.4L-243 133L-251.1 133.2L-259.1 133.6L-267.1 133.7L-275.1 133.4L-283.1 132.7L-291.1 132.1L-299.2 132L-307.2 132.6L-315.2 133.6L-323.2 134.5L-331.2 135L-339.2 134.8L-347.3 134.2L-355.3 133.7L-363.3 133.7L-371.3 134L-379.3 134.5L-387.3 134.6L-395.4 134L-403.4 132.9L-411.4 131.8L-419.4 131.1L-427.4 131L-435.4 131.5L-443.5 132.1L-451.5 132.3L-459.5 132.1L-467.5 131.7L-475.5 131.5L-483.5 131.9L-491.6 133L-499.6 134.3L-507.6 135.3L-515.6 135.6L-523.6 135.4L-531.6 134.9L-539.7 134.7L-547.7 134.9L-555.7 135.4L-563.7 135.8L-571.7 135.7L-579.7 135L-587.8 133.9L-595.8 132.9L-603.8 132.5L-611.8 132.7L-619.8 133.3L-627.8 133.8L-635.9 133.8L-643.9 133.4L-651.9 132.9L-659.9 132.8L-667.9 133.3L-675.9 134.3L-684 135.2L-692 135.7L-700 135.5Z" fill="#e8c58a"/>
<ellipse cx="-327" cy="148.7" rx="8.7" ry="3.6" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="-289.5" cy="157.4" rx="14.2" ry="3.8" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="-270.7" cy="143.2" rx="14.6" ry="5.2" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="-247.1" cy="139.7" rx="16.4" ry="5.3" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="-226.9" cy="154.8" rx="2.2" ry="2.2" fill="#a8743f" opacity="0.9"/>
<ellipse cx="-199.8" cy="158.6" rx="2" ry="2" fill="#a8743f" opacity="0.9"/>
<ellipse cx="-167.4" cy="155.3" rx="10.9" ry="4.4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="-144.1" cy="160.7" rx="2.2" ry="1.3" fill="#a8743f" opacity="0.9"/>
<ellipse cx="-116.7" cy="154" rx="2.2" ry="1.3" fill="#a8743f" opacity="0.9"/>
<ellipse cx="-78.9" cy="157" rx="9" ry="2.5" fill="#a8743f" opacity="0.22"/>
<ellipse cx="-55" cy="153.8" rx="10.1" ry="2.8" fill="#a8743f" opacity="0.22"/>
<ellipse cx="-34.1" cy="144.9" rx="11.2" ry="5.8" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="29.2" cy="144" rx="6.2" ry="3.1" fill="#a8743f" opacity="0.22"/>
<ellipse cx="58.2" cy="155.5" rx="10.2" ry="2.6" fill="#a8743f" opacity="0.22"/>
<ellipse cx="79" cy="151.2" rx="8.9" ry="3.9" fill="#a8743f" opacity="0.22"/>
<ellipse cx="108.6" cy="153.3" rx="8.3" ry="5.1" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="156.8" cy="140.8" rx="8.3" ry="3.4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="220.6" cy="147.6" rx="15.6" ry="5.6" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="253.6" cy="148.9" rx="13.9" ry="3.5" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="267.4" cy="200.9" rx="7.6" ry="3.1" fill="#a8743f" opacity="0.22"/>
<ellipse cx="260.2" cy="222.1" rx="1.8" ry="2.1" fill="#f8e8c2" opacity="0.9"/>
<ellipse cx="275.8" cy="241.2" rx="8.3" ry="4.5" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="275.9" cy="285.1" rx="7.9" ry="4.2" fill="#a8743f" opacity="0.22"/>
<ellipse cx="262.6" cy="333.9" rx="1.7" ry="1.6" fill="#a8743f" opacity="0.9"/>
<ellipse cx="276.3" cy="362.8" rx="2.1" ry="1.6" fill="#a8743f" opacity="0.9"/>
<ellipse cx="282.2" cy="397" rx="16.6" ry="4.8" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="338.1" cy="380.9" rx="2.3" ry="1.6" fill="#a8743f" opacity="0.9"/>
<ellipse cx="378.8" cy="386.6" rx="1.8" ry="1.3" fill="#f8e8c2" opacity="0.9"/>
<ellipse cx="401.8" cy="390.6" rx="8.9" ry="4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="421.3" cy="385.6" rx="6.1" ry="2.7" fill="#a8743f" opacity="0.22"/>
<ellipse cx="441.4" cy="387.4" rx="9.7" ry="3.2" fill="#a8743f" opacity="0.22"/>
<ellipse cx="507.3" cy="394.2" rx="9.9" ry="6.1" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="512" cy="363" rx="14.4" ry="6.2" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="510.7" cy="342.2" rx="2.5" ry="1.6" fill="#a8743f" opacity="0.9"/>
<ellipse cx="510" cy="315.6" rx="16.1" ry="4.5" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="517.9" cy="268.6" rx="16.4" ry="3.8" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="519" cy="245.9" rx="9.9" ry="5.4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="511.2" cy="218.6" rx="10.1" ry="3.5" fill="#a8743f" opacity="0.22"/>
<ellipse cx="522.4" cy="204" rx="10.2" ry="3" fill="#a8743f" opacity="0.22"/>
<ellipse cx="538.1" cy="182.7" rx="8.8" ry="6.1" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="560" cy="201" rx="13" ry="4.6" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="580.8" cy="189.8" rx="15.5" ry="5.9" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="613.4" cy="186.5" rx="2.3" ry="1.5" fill="#a8743f" opacity="0.9"/>
<ellipse cx="644.3" cy="180.5" rx="14.5" ry="3.8" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="663.7" cy="192.8" rx="8.2" ry="4.3" fill="#a8743f" opacity="0.22"/>
<ellipse cx="694" cy="190.5" rx="10.5" ry="4.9" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="712.4" cy="205.1" rx="9.9" ry="6.1" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="719.8" cy="235.8" rx="2.3" ry="2" fill="#f8e8c2" opacity="0.9"/>
<ellipse cx="708.7" cy="253.2" rx="9.6" ry="5.2" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="719.8" cy="352.3" rx="2.3" ry="1.8" fill="#a8743f" opacity="0.9"/>
<ellipse cx="707.7" cy="383.4" rx="9.8" ry="3" fill="#a8743f" opacity="0.22"/>
<ellipse cx="703" cy="410.2" rx="11.3" ry="4.2" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="703.2" cy="434.7" rx="14.5" ry="6.3" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="720.8" cy="456.8" rx="14.9" ry="4.4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="706" cy="483.9" rx="16.1" ry="3.9" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="720" cy="500.1" rx="14.7" ry="3.9" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="743.6" cy="509.5" rx="8.1" ry="3.4" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="793" cy="520.8" rx="11.1" ry="6.3" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="817.6" cy="516.5" rx="6.4" ry="2.6" fill="#a8743f" opacity="0.22"/>
<ellipse cx="845.2" cy="520.5" rx="10.4" ry="4.6" fill="#f0d6a0" opacity="0.6"/>
<ellipse cx="893.7" cy="503.9" rx="1.9" ry="1.6" fill="#a8743f" opacity="0.9"/>
<path d="M-300.3 123.7 q1.6 -6.3 2.7 -7.3 M-299.3 123.7 q3.1 -4.2 6.3 -4.8 M-300.9 123.7 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-252 178.7 q1.8 -7.3 3.2 -8.5 M-251 178.7 q3.7 -4.9 7.3 -5.6 M-252.6 178.7 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-218.4 122.8 q2 -8 3.5 -9.3 M-217.4 122.8 q4 -5.3 8 -6.1 M-219 122.8 q-3.2 -4.8 -6.7 -5.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-182.6 124.9 q1.9 -7.4 3.2 -8.7 M-181.6 124.9 q3.7 -5 7.4 -5.7 M-183.2 124.9 q-3 -4.5 -6.2 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-149.9 179.1 q1.5 -6 2.6 -7 M-148.9 179.1 q3 -4 6 -4.6 M-150.5 179.1 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-112.2 176.7 q2 -7.9 3.4 -9.2 M-111.2 176.7 q4 -5.3 7.9 -6.1 M-112.8 176.7 q-3.2 -4.7 -6.6 -5.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-69.9 176.7 q1.7 -6.9 3 -8 M-68.9 176.7 q3.4 -4.6 6.9 -5.3 M-70.5 176.7 q-2.7 -4.1 -5.7 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-37.9 124.6 q1.8 -7.1 3.1 -8.2 M-36.9 124.6 q3.5 -4.7 7.1 -5.4 M-38.5 124.6 q-2.8 -4.2 -5.9 -4.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M11 125 q1.7 -7 3 -8.1 M12 125 q3.5 -4.6 7 -5.3 M10.4 125 q-2.8 -4.2 -5.8 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M43.5 123.1 q1.8 -7.1 3.1 -8.3 M44.5 123.1 q3.6 -4.8 7.1 -5.5 M42.9 123.1 q-2.9 -4.3 -5.9 -4.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M83.4 123.5 q1.7 -6.9 3 -8 M84.4 123.5 q3.4 -4.6 6.9 -5.3 M82.8 123.5 q-2.8 -4.1 -5.7 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M112.1 123.7 q1.8 -7.3 3.2 -8.5 M113.1 123.7 q3.7 -4.9 7.3 -5.6 M111.5 123.7 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M150.5 122.6 q2 -8.2 3.5 -9.5 M151.5 122.6 q4.1 -5.4 8.2 -6.3 M149.9 122.6 q-3.3 -4.9 -6.8 -5.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M175 125.2 q1.8 -7.4 3.2 -8.6 M176 125.2 q3.7 -4.9 7.4 -5.7 M174.4 125.2 q-3 -4.4 -6.2 -4.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M215.7 123.3 q2 -8.1 3.5 -9.5 M216.7 123.3 q4.1 -5.4 8.1 -6.2 M215.1 123.3 q-3.2 -4.9 -6.8 -5.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M248.5 179.1 q2.1 -8.3 3.6 -9.7 M249.5 179.1 q4.1 -5.5 8.3 -6.3 M247.9 179.1 q-3.3 -5 -6.9 -5.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M297.6 177.6 q1.9 -7.8 3.4 -9.1 M298.6 177.6 q3.9 -5.2 7.8 -6 M297 177.6 q-3.1 -4.7 -6.5 -5.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M296.5 210.6 q1.9 -7.5 3.3 -8.8 M297.5 210.6 q3.8 -5 7.5 -5.8 M295.9 210.6 q-3 -4.5 -6.3 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M242.7 256.9 q1.8 -7.1 3.1 -8.2 M243.7 256.9 q3.5 -4.7 7.1 -5.4 M242.1 256.9 q-2.8 -4.2 -5.9 -4.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M296.4 289.2 q1.7 -6.9 3 -8 M297.4 289.2 q3.4 -4.6 6.9 -5.3 M295.8 289.2 q-2.7 -4.1 -5.7 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M297.6 318.1 q1.8 -7.1 3.1 -8.3 M298.6 318.1 q3.6 -4.7 7.1 -5.5 M297 318.1 q-2.8 -4.3 -5.9 -4.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M295.6 366.6 q1.5 -6 2.6 -7.1 M296.6 366.6 q3 -4 6 -4.6 M295 366.6 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M294.2 364.9 q1.5 -6.2 2.7 -7.2 M295.2 364.9 q3.1 -4.1 6.2 -4.7 M293.6 364.9 q-2.5 -3.7 -5.2 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M341.5 365.5 q1.7 -6.8 2.9 -7.9 M342.5 365.5 q3.4 -4.5 6.8 -5.2 M340.9 365.5 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M367.8 416.8 q1.5 -5.9 2.6 -6.9 M368.8 416.8 q3 -4 5.9 -4.5 M367.2 416.8 q-2.4 -3.6 -4.9 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M396.8 419 q1.5 -5.8 2.5 -6.8 M397.8 419 q2.9 -3.9 5.8 -4.5 M396.2 419 q-2.3 -3.5 -4.9 -3.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M443 363 q1.6 -6.5 2.8 -7.6 M444 363 q3.3 -4.4 6.5 -5 M442.4 363 q-2.6 -3.9 -5.4 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M485.3 363 q2 -7.9 3.4 -9.2 M486.3 363 q3.9 -5.3 7.9 -6 M484.7 363 q-3.2 -4.7 -6.6 -5.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M538.3 363.7 q2.1 -8.2 3.6 -9.6 M539.3 363.7 q4.1 -5.5 8.2 -6.3 M537.7 363.7 q-3.3 -4.9 -6.9 -5.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M536.5 337.5 q2 -8.1 3.5 -9.5 M537.5 337.5 q4.1 -5.4 8.1 -6.2 M535.9 337.5 q-3.2 -4.9 -6.8 -5.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M538 302.2 q1.9 -7.6 3.3 -8.9 M539 302.2 q3.8 -5.1 7.6 -5.8 M537.4 302.2 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M484.3 263.8 q1.4 -5.4 2.3 -6.3 M485.3 263.8 q2.7 -3.6 5.4 -4.2 M483.7 263.8 q-2.2 -3.3 -4.5 -3.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M481.8 215.3 q2 -7.9 3.4 -9.2 M482.8 215.3 q3.9 -5.3 7.9 -6 M481.2 215.3 q-3.2 -4.7 -6.6 -5.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M541.8 162.9 q1.6 -6.5 2.8 -7.5 M542.8 162.9 q3.2 -4.3 6.5 -5 M541.2 162.9 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M577.9 165 q1.6 -6.6 2.9 -7.7 M578.9 165 q3.3 -4.4 6.6 -5.1 M577.3 165 q-2.6 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M616.5 162.8 q1.4 -5.5 2.4 -6.4 M617.5 162.8 q2.8 -3.7 5.5 -4.2 M615.9 162.8 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M653.7 218.7 q1.7 -6.6 2.9 -7.7 M654.7 218.7 q3.3 -4.4 6.6 -5.1 M653.1 218.7 q-2.6 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M700.8 166.7 q1.6 -6.3 2.7 -7.3 M701.8 166.7 q3.1 -4.2 6.3 -4.8 M700.2 166.7 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M681.8 226.3 q1.4 -5.7 2.5 -6.7 M682.8 226.3 q2.9 -3.8 5.7 -4.4 M681.2 226.3 q-2.3 -3.4 -4.8 -3.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M735.6 264.7 q1.4 -5.8 2.5 -6.8 M736.6 264.7 q2.9 -3.9 5.8 -4.4 M735 264.7 q-2.3 -3.5 -4.8 -3.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M738.3 293.1 q1.7 -6.8 2.9 -7.9 M739.3 293.1 q3.4 -4.5 6.8 -5.2 M737.7 293.1 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M683.8 321.7 q1.9 -7.7 3.4 -9 M684.8 321.7 q3.9 -5.2 7.7 -5.9 M683.2 321.7 q-3.1 -4.6 -6.4 -5.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M681.8 370.4 q1.8 -7.2 3.1 -8.4 M682.8 370.4 q3.6 -4.8 7.2 -5.5 M681.2 370.4 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M683.9 397.8 q1.8 -7.3 3.2 -8.5 M684.9 397.8 q3.6 -4.9 7.3 -5.6 M683.3 397.8 q-2.9 -4.4 -6.1 -4.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M736.7 440.1 q1.8 -7.2 3.1 -8.4 M737.7 440.1 q3.6 -4.8 7.2 -5.6 M736.1 440.1 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M683.5 485.6 q2.1 -8.3 3.6 -9.7 M684.5 485.6 q4.2 -5.6 8.3 -6.4 M682.9 485.6 q-3.3 -5 -7 -5.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M740.1 538.8 q1.4 -5.5 2.4 -6.5 M741.1 538.8 q2.8 -3.7 5.5 -4.3 M739.5 538.8 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M779.6 538.5 q1.6 -6.3 2.7 -7.4 M780.6 538.5 q3.2 -4.2 6.3 -4.8 M779 538.5 q-2.5 -3.8 -5.3 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822.7 538 q2 -8.2 3.5 -9.5 M823.7 538 q4.1 -5.5 8.2 -6.3 M822.1 538 q-3.3 -4.9 -6.8 -5.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M866.9 537.1 q2 -8.2 3.6 -9.6 M867.9 537.1 q4.1 -5.5 8.2 -6.3 M866.3 537.1 q-3.3 -4.9 -6.8 -5.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M912.3 485.4 q1.5 -5.9 2.6 -6.9 M913.3 485.4 q3 -3.9 5.9 -4.5 M911.7 485.4 q-2.4 -3.5 -4.9 -3.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="613.4" cy="381.3" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="613.4" cy="381.3" r="0.6" fill="#f2c14e"/>
<circle cx="67.7" cy="32.7" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="67.7" cy="32.7" r="0.6" fill="#fff3d2"/>
<path d="M67.7 34.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-289.8" cy="46.4" rx="4.1" ry="2.5" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M463.2 486.9 q1.2 -4.9 2.1 -5.8 M464.2 486.9 q2.5 -3.3 4.9 -3.8 M462.6 486.9 q-2 -3 -4.1 -3.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M406.6 231.5 q1.5 -6.1 2.6 -7.1 M407.6 231.5 q3 -4 6.1 -4.6 M406 231.5 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="266.6" cy="623" rx="4.4" ry="2.4" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M-316.4 585.1 q1.5 -6 2.6 -7 M-315.4 585.1 q3 -4 6 -4.6 M-317 585.1 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-134.9" cy="48.4" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-134.9" cy="48.4" r="0.6" fill="#fff3d2"/>
<circle cx="-166.7" cy="370" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-166.7" cy="370" r="0.6" fill="#fff3d2"/>
<circle cx="-180.8" cy="431.7" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-180.8" cy="431.7" r="0.6" fill="#fff3d2"/>
<circle cx="122.9" cy="439.9" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="122.9" cy="439.9" r="0.6" fill="#f2c14e"/>
<circle cx="271.9" cy="116.3" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="271.9" cy="116.3" r="0.6" fill="#fff3d2"/>
<ellipse cx="-322" cy="285.1" rx="4.3" ry="2.7" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-328.7" cy="327.4" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-328.7" cy="327.4" r="0.6" fill="#f2c14e"/>
<circle cx="-229.4" cy="51.8" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="638.2" cy="466.6" rx="5.2" ry="2.1" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-250.1" cy="35.8" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-250.1" cy="35.8" r="0.6" fill="#f2c14e"/>
<path d="M-250.1 37.8 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M258.6 648.5 q1.5 -6.1 2.7 -7.2 M259.6 648.5 q3.1 -4.1 6.1 -4.7 M258 648.5 q-2.5 -3.7 -5.1 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M686.7 -3.1 q1.3 -5.3 2.3 -6.2 M687.7 -3.1 q2.6 -3.5 5.3 -4.1 M686.1 -3.1 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="968.8" cy="85.9" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="968.8" cy="85.9" r="0.6" fill="#fff3d2"/>
<circle cx="-172.3" cy="54.3" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-172.3" cy="54.3" r="0.6" fill="#fff3d2"/>
<path d="M-172.3 56.3 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="211.5" cy="60.1" rx="4.6" ry="2.6" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-316.7" cy="372.6" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="-241.5" cy="348.7" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-241.5" cy="348.7" r="0.6" fill="#fff3d2"/>
<circle cx="-110.6" cy="581.3" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-110.6" cy="581.3" r="0.6" fill="#f2c14e"/>
<path d="M-33.5 58.5 q1.9 -7.6 3.3 -8.9 M-32.5 58.5 q3.8 -5.1 7.6 -5.8 M-34.1 58.5 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M539.4 377.7 q1.3 -5 2.2 -5.9 M540.4 377.7 q2.5 -3.4 5 -3.9 M538.8 377.7 q-2 -3 -4.2 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-122" cy="596" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-122" cy="596" r="0.6" fill="#f2c14e"/>
<path d="M466 628.4 q1.6 -6.2 2.7 -7.3 M467 628.4 q3.1 -4.1 6.2 -4.8 M465.4 628.4 q-2.5 -3.7 -5.2 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M312.9 80.4 q1.2 -4.9 2.1 -5.7 M313.9 80.4 q2.4 -3.2 4.9 -3.7 M312.3 80.4 q-1.9 -2.9 -4.1 -3.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="747.6" cy="61.9" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="-118.8" cy="596" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-118.8" cy="596" r="0.6" fill="#f2c14e"/>
<circle cx="908.3" cy="642.2" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="908.3" cy="642.2" r="0.6" fill="#f2c14e"/>
<path d="M908.3 644.2 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M799.5 466.5 q1.3 -5.2 2.2 -6 M800.5 466.5 q2.6 -3.4 5.2 -4 M798.9 466.5 q-2.1 -3.1 -4.3 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="346.2" cy="501.9" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="346.2" cy="501.9" r="0.6" fill="#f2c14e"/>
<path d="M-136.5 58.8 q1.2 -4.8 2.1 -5.7 M-135.5 58.8 q2.4 -3.2 4.8 -3.7 M-137.1 58.8 q-1.9 -2.9 -4 -3.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="131.4" cy="211.4" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="131.4" cy="211.4" r="0.6" fill="#fff3d2"/>
<circle cx="-172.5" cy="360.8" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-172.5" cy="360.8" r="0.6" fill="#f2c14e"/>
<path d="M-29.7 443.9 q1.4 -5.7 2.5 -6.7 M-28.7 443.9 q2.9 -3.8 5.7 -4.4 M-30.3 443.9 q-2.3 -3.4 -4.8 -3.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-174.8" cy="589.2" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-174.8" cy="589.2" r="0.6" fill="#f2c14e"/>
<circle cx="288" cy="606.8" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="288" cy="606.8" r="0.6" fill="#f2c14e"/>
<circle cx="543" cy="526.5" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="543" cy="526.5" r="0.6" fill="#fff3d2"/>
<ellipse cx="-123.4" cy="39.1" rx="4.6" ry="2" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M415.7 -1.6 q1.2 -4.9 2.1 -5.7 M416.7 -1.6 q2.4 -3.3 4.9 -3.7 M415.1 -1.6 q-2 -2.9 -4.1 -3.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-226.7 419.6 q1.7 -6.7 2.9 -7.8 M-225.7 419.6 q3.3 -4.5 6.7 -5.1 M-227.3 419.6 q-2.7 -4 -5.6 -4.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-19.5" cy="639.2" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-19.5" cy="639.2" r="0.6" fill="#f2c14e"/>
<path d="M-19.5 641.2 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-310.3 586.1 q1.6 -6.3 2.7 -7.4 M-309.3 586.1 q3.2 -4.2 6.3 -4.9 M-310.9 586.1 q-2.5 -3.8 -5.3 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M84.2 36.1 q1.7 -6.6 2.9 -7.7 M85.2 36.1 q3.3 -4.4 6.6 -5.1 M83.6 36.1 q-2.7 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="405.6" cy="160.5" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="405.6" cy="160.5" r="0.6" fill="#f2c14e"/>
<path d="M-143.8 464 q1.3 -5.3 2.3 -6.2 M-142.8 464 q2.6 -3.5 5.3 -4 M-144.4 464 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-310.7 55.8 q1.4 -5.8 2.5 -6.7 M-309.7 55.8 q2.9 -3.8 5.8 -4.4 M-311.3 55.8 q-2.3 -3.5 -4.8 -3.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-95.1 322.6 q1.7 -6.8 3 -8 M-94.1 322.6 q3.4 -4.6 6.8 -5.2 M-95.7 322.6 q-2.7 -4.1 -5.7 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1142.2" cy="642.2" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1142.2" cy="642.2" r="0.6" fill="#fff3d2"/>
<path d="M1142.2 644.2 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="160.5" cy="334.2" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="160.5" cy="334.2" r="0.6" fill="#fff3d2"/>
<circle cx="312.8" cy="597.8" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="312.8" cy="597.8" r="0.6" fill="#f2c14e"/>
<circle cx="47.8" cy="399" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="47.8" cy="399" r="0.6" fill="#fff3d2"/>
<path d="M47.8 401 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="359.8" cy="262.1" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="359.8" cy="262.1" r="0.6" fill="#f2c14e"/>
<path d="M-313.3 381.4 q1.2 -4.8 2.1 -5.6 M-312.3 381.4 q2.4 -3.2 4.8 -3.7 M-313.9 381.4 q-1.9 -2.9 -4 -3.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M855.8 -1.2 q1.3 -5.3 2.3 -6.2 M856.8 -1.2 q2.7 -3.6 5.3 -4.1 M855.2 -1.2 q-2.1 -3.2 -4.5 -3.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-264.8" cy="1.2" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="780.5" cy="547.5" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="780.5" cy="547.5" r="0.6" fill="#f2c14e"/>
<circle cx="7.5" cy="377.7" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M-7.9 46.2 q1.6 -6.3 2.7 -7.3 M-6.9 46.2 q3.1 -4.2 6.3 -4.8 M-8.5 46.2 q-2.5 -3.8 -5.2 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-17.2" cy="398" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-17.2" cy="398" r="0.6" fill="#f2c14e"/>
<circle cx="825.6" cy="321.8" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="825.6" cy="321.8" r="0.6" fill="#f2c14e"/>
<path d="M-8.8 59.2 q1.8 -7.1 3.1 -8.3 M-7.8 59.2 q3.6 -4.7 7.1 -5.5 M-9.4 59.2 q-2.8 -4.3 -5.9 -4.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-278.3" cy="384.5" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="-193.7" cy="316.4" rx="4.1" ry="2.4" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-67.9" cy="616.3" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-67.9" cy="616.3" r="0.6" fill="#f2c14e"/>
<path d="M-67.9 618.3 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="163.4" cy="364.2" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="163.4" cy="364.2" r="0.6" fill="#fff3d2"/>
<circle cx="591.9" cy="486.8" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="591.9" cy="486.8" r="0.6" fill="#f2c14e"/>
<circle cx="937" cy="98.6" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="937" cy="98.6" r="0.6" fill="#f2c14e"/>
<path d="M755.8 632.2 q1.4 -5.8 2.5 -6.7 M756.8 632.2 q2.9 -3.8 5.8 -4.4 M755.2 632.2 q-2.3 -3.5 -4.8 -3.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-188.9" cy="26.5" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-188.9" cy="26.5" r="0.6" fill="#f2c14e"/>
<circle cx="755.3" cy="661.8" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="755.3" cy="661.8" r="0.6" fill="#fff3d2"/>
<path d="M755.3 663.8 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-319.1 345.9 q1.6 -6.5 2.8 -7.6 M-318.1 345.9 q3.3 -4.4 6.5 -5 M-319.7 345.9 q-2.6 -3.9 -5.4 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1045.9" cy="639.8" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="1062.8" cy="68.7" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1062.8" cy="68.7" r="0.6" fill="#fff3d2"/>
<path d="M645.8 655.6 q1.3 -5.1 2.2 -6 M646.8 655.6 q2.6 -3.4 5.1 -3.9 M645.2 655.6 q-2.1 -3.1 -4.3 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-71.7" cy="48.1" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="-110.9" cy="66" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="781.4" cy="442.1" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="781.4" cy="442.1" r="0.6" fill="#fff3d2"/>
<path d="M433.8 434.8 q1.5 -6.1 2.6 -7.1 M434.8 434.8 q3.1 -4.1 6.1 -4.7 M433.2 434.8 q-2.4 -3.7 -5.1 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1123.8" cy="92" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1123.8" cy="92" r="0.6" fill="#f2c14e"/>
<circle cx="1011.7" cy="38.1" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="35.3" cy="-4.6" rx="4.1" ry="2.5" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M1218.7 83.6 q1.7 -6.9 3 -8.1 M1219.7 83.6 q3.5 -4.6 6.9 -5.3 M1218.1 83.6 q-2.8 -4.1 -5.8 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="745.6" cy="389.9" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="745.6" cy="389.9" r="0.6" fill="#f2c14e"/>
<path d="M432.1 629.4 q1.2 -5 2.2 -5.8 M433.1 629.4 q2.5 -3.3 5 -3.8 M431.5 629.4 q-2 -3 -4.2 -3.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-291.8 608.3 q1.4 -5.5 2.4 -6.4 M-290.8 608.3 q2.8 -3.7 5.5 -4.2 M-292.4 608.3 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="816.7" cy="246" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="1019.2" cy="24.5" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M790.4 550.9 q1.4 -5.8 2.5 -6.7 M791.4 550.9 q2.9 -3.8 5.8 -4.4 M789.8 550.9 q-2.3 -3.5 -4.8 -3.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1227.2 57.2 q1.6 -6.3 2.7 -7.4 M1228.2 57.2 q3.2 -4.2 6.3 -4.8 M1226.6 57.2 q-2.5 -3.8 -5.3 -4.2" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-117.5" cy="442" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-117.5" cy="442" r="0.6" fill="#fff3d2"/>
<ellipse cx="430.6" cy="571" rx="4.6" ry="2.4" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="604.2" cy="318.8" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="604.2" cy="318.8" r="0.6" fill="#fff3d2"/>
<path d="M1154.6 85 q1.8 -7.2 3.1 -8.4 M1155.6 85 q3.6 -4.8 7.2 -5.5 M1154 85 q-2.9 -4.3 -6 -4.8" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="44.1" cy="424.7" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="44.1" cy="424.7" r="0.6" fill="#f2c14e"/>
<path d="M44.1 426.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="189.2" cy="664.1" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="189.2" cy="664.1" r="0.6" fill="#f2c14e"/>
<path d="M189.2 666.1 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="438.9" cy="197.5" rx="4" ry="2.3" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-175.5" cy="358.2" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-175.5" cy="358.2" r="0.6" fill="#f2c14e"/>
<circle cx="329.4" cy="586.2" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="217.2" cy="5.2" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="217.2" cy="5.2" r="0.6" fill="#fff3d2"/>
<circle cx="963.8" cy="50.4" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="963.8" cy="50.4" r="0.6" fill="#f2c14e"/>
<path d="M963.8 52.4 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1102.7 13.3 q1.7 -6.8 2.9 -7.9 M1103.7 13.3 q3.4 -4.5 6.8 -5.2 M1102.1 13.3 q-2.7 -4.1 -5.7 -4.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M647 607.9 q1.9 -7.5 3.2 -8.7 M648 607.9 q3.7 -5 7.5 -5.7 M646.4 607.9 q-3 -4.5 -6.2 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="574.5" cy="33.9" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="-312.8" cy="3.5" rx="3.5" ry="2.3" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M638.2 598.2 q1.3 -5.3 2.3 -6.1 M639.2 598.2 q2.6 -3.5 5.3 -4 M637.6 598.2 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M641.2 593.4 q1.9 -7.7 3.3 -9 M642.2 593.4 q3.8 -5.1 7.7 -5.9 M640.6 593.4 q-3.1 -4.6 -6.4 -5.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="235" cy="321.5" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="235" cy="321.5" r="0.6" fill="#fff3d2"/>
<path d="M1065.5 -3.5 q1.5 -6 2.6 -7 M1066.5 -3.5 q3 -4 6 -4.6 M1064.9 -3.5 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M928.3 -1.9 q1.7 -6.7 2.9 -7.8 M929.3 -1.9 q3.3 -4.4 6.7 -5.1 M927.7 -1.9 q-2.7 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-111.3" cy="628.6" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-111.3" cy="628.6" r="0.6" fill="#fff3d2"/>
<path d="M-111.3 630.6 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="174.1" cy="331.4" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="174.1" cy="331.4" r="0.6" fill="#f2c14e"/>
<circle cx="-187" cy="397" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-187" cy="397" r="0.6" fill="#f2c14e"/>
<path d="M525.4 510.8 q1.7 -6.6 2.9 -7.7 M526.4 510.8 q3.3 -4.4 6.6 -5.1 M524.8 510.8 q-2.7 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-44.5" cy="598.7" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-44.5" cy="598.7" r="0.6" fill="#f2c14e"/>
<path d="M-44.5 600.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M495.6 473 q1.3 -5.1 2.2 -5.9 M496.6 473 q2.5 -3.4 5.1 -3.9 M495 473 q-2 -3 -4.2 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="56.5" cy="362.9" rx="4.5" ry="2" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-196.7" cy="-2.5" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="888.7" cy="649.8" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="888.7" cy="649.8" r="0.6" fill="#f2c14e"/>
<ellipse cx="252.3" cy="456.3" rx="4.4" ry="2.9" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M-326.3 320.2 q1.9 -7.6 3.3 -8.8 M-325.3 320.2 q3.8 -5 7.6 -5.8 M-326.9 320.2 q-3 -4.5 -6.3 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-66.7" cy="346.8" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-66.7" cy="346.8" r="0.6" fill="#f2c14e"/>
<circle cx="-255.1" cy="599.5" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-255.1" cy="599.5" r="0.6" fill="#f2c14e"/>
<circle cx="234.7" cy="636.6" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="234.7" cy="636.6" r="0.6" fill="#f2c14e"/>
<circle cx="1061.8" cy="626.2" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="579" cy="455.5" rx="4.4" ry="2.3" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<ellipse cx="656.7" cy="27.8" rx="3.2" ry="2.4" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M-160.3 45.1 q1.3 -5.2 2.2 -6 M-159.3 45.1 q2.6 -3.4 5.2 -4 M-160.9 45.1 q-2.1 -3.1 -4.3 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M508.5 593.4 q1.3 -5.2 2.3 -6.1 M509.5 593.4 q2.6 -3.5 5.2 -4 M507.9 593.4 q-2.1 -3.1 -4.3 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="540.1" cy="488.5" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="540.1" cy="488.5" r="0.6" fill="#f2c14e"/>
<path d="M149.9 236.2 q1.7 -6.8 3 -8 M150.9 236.2 q3.4 -4.6 6.8 -5.3 M149.3 236.2 q-2.7 -4.1 -5.7 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-12.3 333.5 q1.4 -5.5 2.4 -6.4 M-11.3 333.5 q2.7 -3.6 5.5 -4.2 M-12.9 333.5 q-2.2 -3.3 -4.6 -3.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="741.3" cy="341" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="741.3" cy="341" r="0.6" fill="#fff3d2"/>
<circle cx="215.3" cy="328.1" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="215.3" cy="328.1" r="0.6" fill="#f2c14e"/>
<circle cx="1224.2" cy="-3.7" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1224.2" cy="-3.7" r="0.6" fill="#fff3d2"/>
<path d="M1224.2 -1.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M822.7 307.6 q1.6 -6.5 2.8 -7.6 M823.7 307.6 q3.3 -4.3 6.5 -5 M822.1 307.6 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="314.4" cy="663.5" rx="5" ry="2.7" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="1168.2" cy="26" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="355.4" cy="46.2" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="355.4" cy="46.2" r="0.6" fill="#fff3d2"/>
<ellipse cx="788.7" cy="68.1" rx="4.4" ry="2.9" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="119" cy="621.3" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="834.9" cy="67.3" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M-166.9 432 q1.8 -7.4 3.2 -8.6 M-165.9 432 q3.7 -4.9 7.4 -5.7 M-167.5 432 q-3 -4.4 -6.2 -4.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="634.6" cy="378.8" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="634.6" cy="378.8" r="0.6" fill="#f2c14e"/>
<path d="M1141 656.8 q1.7 -6.6 2.9 -7.8 M1142 656.8 q3.3 -4.4 6.6 -5.1 M1140.4 656.8 q-2.7 -4 -5.5 -4.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-206.7" cy="468.5" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M540 611.9 q1.5 -6.1 2.6 -7.1 M541 611.9 q3.1 -4.1 6.1 -4.7 M539.4 611.9 q-2.4 -3.7 -5.1 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-78 301.9 q1.4 -5.6 2.4 -6.5 M-77 301.9 q2.8 -3.7 5.6 -4.3 M-78.6 301.9 q-2.2 -3.4 -4.7 -3.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="610.1" cy="568.3" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="610.1" cy="568.3" r="0.6" fill="#fff3d2"/>
<path d="M1238.5 91 q1.9 -7.4 3.2 -8.7 M1239.5 91 q3.7 -5 7.4 -5.7 M1237.9 91 q-3 -4.5 -6.2 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-116.6 423.2 q1.9 -7.6 3.3 -8.9 M-115.6 423.2 q3.8 -5.1 7.6 -5.8 M-117.2 423.2 q-3 -4.6 -6.3 -5.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1164.5" cy="29" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1164.5" cy="29" r="0.6" fill="#fff3d2"/>
<path d="M538 608.5 q1.3 -5.3 2.3 -6.2 M539 608.5 q2.6 -3.5 5.3 -4 M537.4 608.5 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="873.5" cy="18.3" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="873.5" cy="18.3" r="0.6" fill="#fff3d2"/>
<path d="M873.5 20.3 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M471.4 255.8 q1.3 -5 2.2 -5.9 M472.4 255.8 q2.5 -3.4 5 -3.9 M470.8 255.8 q-2 -3 -4.2 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="540.7" cy="659.7" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="540.7" cy="659.7" r="0.6" fill="#f2c14e"/>
<path d="M540.7 661.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="412.3" cy="582.9" rx="4.6" ry="2.4" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<ellipse cx="656" cy="566.1" rx="4" ry="3" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M-168.7 475 q1.3 -5.2 2.3 -6.1 M-167.7 475 q2.6 -3.5 5.2 -4 M-169.3 475 q-2.1 -3.1 -4.3 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="831.4" cy="145.8" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="831.4" cy="145.8" r="0.6" fill="#f2c14e"/>
<circle cx="-71.4" cy="426.2" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-71.4" cy="426.2" r="0.6" fill="#f2c14e"/>
<path d="M-71.4 428.2 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M322.2 661.2 q1.6 -6.5 2.8 -7.5 M323.2 661.2 q3.2 -4.3 6.5 -5 M321.6 661.2 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="355" cy="630.8" rx="3.7" ry="2.9" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="-257.5" cy="192" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-257.5" cy="192" r="0.6" fill="#f2c14e"/>
<path d="M1050.5 23.2 q1.4 -5.4 2.4 -6.3 M1051.5 23.2 q2.7 -3.6 5.4 -4.2 M1049.9 23.2 q-2.2 -3.3 -4.5 -3.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="521.5" cy="517.3" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="521.5" cy="517.3" r="0.6" fill="#f2c14e"/>
<circle cx="-46.8" cy="632.1" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-46.8" cy="632.1" r="0.6" fill="#f2c14e"/>
<path d="M-46.8 634.1 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M205.3 266.4 q1.3 -5.1 2.2 -5.9 M206.3 266.4 q2.5 -3.4 5.1 -3.9 M204.7 266.4 q-2 -3 -4.2 -3.4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="637.1" cy="326.3" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="637.1" cy="326.3" r="0.6" fill="#f2c14e"/>
<circle cx="527.7" cy="625.6" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="-279.3" cy="339.1" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M763.4 564 q1.7 -6.9 3 -8.1 M764.4 564 q3.5 -4.6 6.9 -5.3 M762.8 564 q-2.8 -4.2 -5.8 -4.6" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M668.3 0.8 q1.3 -5.2 2.3 -6.1 M669.3 0.8 q2.6 -3.5 5.2 -4 M667.7 0.8 q-2.1 -3.1 -4.3 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-291.4" cy="193.8" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-291.4" cy="193.8" r="0.6" fill="#fff3d2"/>
<path d="M-291.4 195.8 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-13.8" cy="467.5" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M28.9 368.7 q1.5 -6.2 2.7 -7.2 M29.9 368.7 q3.1 -4.1 6.2 -4.8 M28.3 368.7 q-2.5 -3.7 -5.2 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1157 73.6 q1.6 -6.4 2.8 -7.5 M1158 73.6 q3.2 -4.3 6.4 -4.9 M1156.4 73.6 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="409.7" cy="527.3" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="409.7" cy="527.3" r="0.6" fill="#fff3d2"/>
<ellipse cx="-64.5" cy="629.1" rx="4.9" ry="2.4" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="24.2" cy="322.4" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="24.2" cy="322.4" r="0.6" fill="#f2c14e"/>
<circle cx="4.5" cy="67.4" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="4.5" cy="67.4" r="0.6" fill="#f2c14e"/>
<path d="M4.5 69.4 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="18.2" cy="69.5" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="18.2" cy="69.5" r="0.6" fill="#f2c14e"/>
<path d="M18.2 71.5 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-33.3" cy="50.3" r="1.5" fill="#fff" opacity="0.8"/>
<ellipse cx="-246.4" cy="328.7" rx="4.9" ry="2.2" fill="#9ea28e" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<circle cx="640.1" cy="553.2" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="640.1" cy="553.2" r="0.6" fill="#f2c14e"/>
<path d="M920 73.6 q1.4 -5.5 2.4 -6.4 M921 73.6 q2.7 -3.7 5.5 -4.2 M919.4 73.6 q-2.2 -3.3 -4.6 -3.7" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="737.6" cy="551.8" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="737.6" cy="551.8" r="0.6" fill="#fff3d2"/>
<path d="M-230.3 379.6 q1.9 -7.5 3.2 -8.7 M-229.3 379.6 q3.7 -5 7.5 -5.7 M-230.9 379.6 q-3 -4.5 -6.2 -5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-239.1" cy="594.9" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-239.1" cy="594.9" r="0.6" fill="#fff3d2"/>
<path d="M-239.1 596.9 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-278.9" cy="582.1" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-278.9" cy="582.1" r="0.6" fill="#f2c14e"/>
<path d="M-4.9 360.8 q1.5 -5.8 2.5 -6.8 M-3.9 360.8 q2.9 -3.9 5.8 -4.4 M-5.5 360.8 q-2.3 -3.5 -4.8 -3.9" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="854.7" cy="640.8" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="84.4" cy="24.6" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="84.4" cy="24.6" r="0.6" fill="#f2c14e"/>
<circle cx="-260.9" cy="448.9" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-260.9" cy="448.9" r="0.6" fill="#fff3d2"/>
<path d="M476.9 297.7 q1.5 -6.2 2.7 -7.2 M477.9 297.7 q3.1 -4.1 6.2 -4.7 M476.3 297.7 q-2.5 -3.7 -5.1 -4.1" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1073.4" cy="657.7" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1073.4" cy="657.7" r="0.6" fill="#f2c14e"/>
<path d="M1073.4 659.7 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="623.3" cy="611.3" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="623.3" cy="611.3" r="0.6" fill="#fff3d2"/>
<path d="M623.3 613.3 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="106.2" cy="305.1" rx="3.1" ry="2.2" fill="#b3ad98" stroke="rgba(43,26,16,.45)" stroke-width="0.9"/>
<path d="M-320.8 13.3 q1.3 -5.3 2.3 -6.1 M-319.8 13.3 q2.6 -3.5 5.3 -4 M-321.4 13.3 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="923.3" cy="27.6" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="923.3" cy="27.6" r="0.6" fill="#f2c14e"/>
<path d="M923.3 29.6 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="932.4" cy="92.6" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="932.4" cy="92.6" r="0.6" fill="#fff3d2"/>
<circle cx="686.6" cy="143.5" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="686.6" cy="143.5" r="0.6" fill="#f2c14e"/>
<circle cx="-156.3" cy="376.4" r="1.9" fill="#fff3d2" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-156.3" cy="376.4" r="0.6" fill="#fff3d2"/>
<circle cx="204.8" cy="302.1" r="1.9" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="204.8" cy="302.1" r="0.6" fill="#fff3d2"/>
<circle cx="508.9" cy="63.4" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="508.9" cy="63.4" r="0.6" fill="#f2c14e"/>
<circle cx="-23.7" cy="357" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-23.7" cy="357" r="0.6" fill="#f2c14e"/>
<circle cx="225.6" cy="260.4" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="225.6" cy="260.4" r="0.6" fill="#fff3d2"/>
<circle cx="833.7" cy="631.8" r="1.9" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="833.7" cy="631.8" r="0.6" fill="#fff3d2"/>
<path d="M833.7 633.8 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-55.7" cy="297.8" r="1.9" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-55.7" cy="297.8" r="0.6" fill="#fff3d2"/>
<circle cx="524.4" cy="35.6" r="1.9" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="524.4" cy="35.6" r="0.6" fill="#fff3d2"/>
<path d="M524.4 37.6 v3" fill="none" stroke="#34803a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-218.9 656.6 q1.6 -6.5 2.8 -7.6 M-217.9 656.6 q3.2 -4.3 6.5 -5 M-219.5 656.6 q-2.6 -3.9 -5.4 -4.3" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="838.6" cy="264.4" r="1.5" fill="#fff" opacity="0.8"/>
<circle cx="1164.2" cy="62.5" r="1.5" fill="#fff" opacity="0.8"/>
<path d="M194.2 658.6 q1.3 -5.3 2.3 -6.1 M195.2 658.6 q2.6 -3.5 5.3 -4 M193.6 658.6 q-2.1 -3.2 -4.4 -3.5" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-255.5" cy="387.9" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-255.5" cy="387.9" r="0.9" fill="#f2c14e"/>
<circle cx="-239.6" cy="371.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-239.6" cy="371.4" r="0.9" fill="#f2c14e"/>
<circle cx="-240.4" cy="367.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-240.4" cy="367.5" r="0.9" fill="#f2c14e"/>
<circle cx="-281.2" cy="371.4" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-281.2" cy="371.4" r="0.9" fill="#f2c14e"/>
<circle cx="-271" cy="391.5" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-271" cy="391.5" r="0.9" fill="#f2c14e"/>
<circle cx="-241.5" cy="388.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-241.5" cy="388.7" r="0.9" fill="#f2c14e"/>
<circle cx="-250.2" cy="364.9" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-250.2" cy="364.9" r="0.9" fill="#f2c14e"/>
<circle cx="-250.9" cy="362.4" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-250.9" cy="362.4" r="0.9" fill="#f2c14e"/>
<circle cx="-283" cy="382" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-283" cy="382" r="0.9" fill="#f2c14e"/>
<circle cx="-197.2" cy="549" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-197.2" cy="549" r="0.9" fill="#f2c14e"/>
<circle cx="-184.2" cy="568.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-184.2" cy="568.5" r="0.9" fill="#f2c14e"/>
<circle cx="-161.3" cy="553.1" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-161.3" cy="553.1" r="0.9" fill="#f2c14e"/>
<circle cx="-161.2" cy="569.6" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-161.2" cy="569.6" r="0.9" fill="#f2c14e"/>
<circle cx="-180.2" cy="564.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-180.2" cy="564.6" r="0.9" fill="#f2c14e"/>
<circle cx="-190.6" cy="553.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-190.6" cy="553.5" r="0.9" fill="#f2c14e"/>
<circle cx="-187.6" cy="575.8" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-187.6" cy="575.8" r="0.9" fill="#f2c14e"/>
<circle cx="-205.7" cy="557.7" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-205.7" cy="557.7" r="0.9" fill="#f2c14e"/>
<circle cx="-171.7" cy="568.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-171.7" cy="568.8" r="0.9" fill="#f2c14e"/>
<circle cx="-47.6" cy="444.1" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-47.6" cy="444.1" r="0.9" fill="#f2c14e"/>
<circle cx="-61.7" cy="454.9" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-61.7" cy="454.9" r="0.9" fill="#f2c14e"/>
<circle cx="-80.3" cy="448.2" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-80.3" cy="448.2" r="0.9" fill="#f2c14e"/>
<circle cx="-76.3" cy="444.2" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-76.3" cy="444.2" r="0.9" fill="#f2c14e"/>
<circle cx="-79.5" cy="434.3" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-79.5" cy="434.3" r="0.9" fill="#f2c14e"/>
<circle cx="-48.5" cy="430.9" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-48.5" cy="430.9" r="0.9" fill="#f2c14e"/>
<circle cx="-50.4" cy="432.3" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-50.4" cy="432.3" r="0.9" fill="#f2c14e"/>
<circle cx="-59.8" cy="452" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-59.8" cy="452" r="0.9" fill="#f2c14e"/>
<circle cx="-62" cy="448.6" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-62" cy="448.6" r="0.9" fill="#f2c14e"/>
<circle cx="-288.6" cy="142.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-288.6" cy="142.2" r="0.9" fill="#f2c14e"/>
<circle cx="-303.3" cy="127.3" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-303.3" cy="127.3" r="0.9" fill="#f2c14e"/>
<circle cx="-310.7" cy="140.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-310.7" cy="140.9" r="0.9" fill="#f2c14e"/>
<circle cx="-311.8" cy="147.6" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-311.8" cy="147.6" r="0.9" fill="#f2c14e"/>
<circle cx="-300.6" cy="130.7" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-300.6" cy="130.7" r="0.9" fill="#f2c14e"/>
<circle cx="-309.8" cy="146.7" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-309.8" cy="146.7" r="0.9" fill="#f2c14e"/>
<circle cx="-312.2" cy="146.1" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-312.2" cy="146.1" r="0.9" fill="#f2c14e"/>
<circle cx="-315.4" cy="137.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-315.4" cy="137.5" r="0.9" fill="#f2c14e"/>
<circle cx="-274" cy="131.5" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="-274" cy="131.5" r="0.9" fill="#f2c14e"/>
<circle cx="1112.1" cy="580.7" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1112.1" cy="580.7" r="0.9" fill="#f2c14e"/>
<circle cx="1098.1" cy="606" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1098.1" cy="606" r="0.9" fill="#f2c14e"/>
<circle cx="1070.1" cy="596.4" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1070.1" cy="596.4" r="0.9" fill="#f2c14e"/>
<circle cx="1089" cy="602.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1089" cy="602.2" r="0.9" fill="#f2c14e"/>
<circle cx="1094.4" cy="580.3" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1094.4" cy="580.3" r="0.9" fill="#f2c14e"/>
<circle cx="1086.3" cy="595.3" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1086.3" cy="595.3" r="0.9" fill="#f2c14e"/>
<circle cx="1112.3" cy="586" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1112.3" cy="586" r="0.9" fill="#f2c14e"/>
<circle cx="1097.6" cy="595.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1097.6" cy="595.2" r="0.9" fill="#f2c14e"/>
<circle cx="1079.9" cy="597.8" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1079.9" cy="597.8" r="0.9" fill="#f2c14e"/>
<circle cx="1182.4" cy="76.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1182.4" cy="76.8" r="0.9" fill="#f2c14e"/>
<circle cx="1135.9" cy="69.6" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1135.9" cy="69.6" r="0.9" fill="#f2c14e"/>
<circle cx="1162.9" cy="88.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1162.9" cy="88.2" r="0.9" fill="#f2c14e"/>
<circle cx="1140.2" cy="69" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1140.2" cy="69" r="0.9" fill="#f2c14e"/>
<circle cx="1161.9" cy="93.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1161.9" cy="93.4" r="0.9" fill="#f2c14e"/>
<circle cx="1162.7" cy="90.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1162.7" cy="90.5" r="0.9" fill="#f2c14e"/>
<circle cx="1140.5" cy="96" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1140.5" cy="96" r="0.9" fill="#f2c14e"/>
<circle cx="1166.2" cy="76.5" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1166.2" cy="76.5" r="0.9" fill="#f2c14e"/>
<circle cx="1183.8" cy="74.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="1183.8" cy="74.4" r="0.9" fill="#f2c14e"/>
<circle cx="436.8" cy="647.8" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="436.8" cy="647.8" r="0.9" fill="#f2c14e"/>
<circle cx="419.4" cy="649.4" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="419.4" cy="649.4" r="0.9" fill="#f2c14e"/>
<circle cx="426.5" cy="642.8" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="426.5" cy="642.8" r="0.9" fill="#f2c14e"/>
<circle cx="411.8" cy="641.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="411.8" cy="641.8" r="0.9" fill="#f2c14e"/>
<circle cx="437.2" cy="631.6" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="437.2" cy="631.6" r="0.9" fill="#f2c14e"/>
<circle cx="445.6" cy="647.4" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="445.6" cy="647.4" r="0.9" fill="#f2c14e"/>
<circle cx="451.4" cy="642.9" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="451.4" cy="642.9" r="0.9" fill="#f2c14e"/>
<circle cx="436.8" cy="632.8" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="436.8" cy="632.8" r="0.9" fill="#f2c14e"/>
<circle cx="461" cy="631.1" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="461" cy="631.1" r="0.9" fill="#f2c14e"/>
<circle cx="273.6" cy="647" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="273.6" cy="647" r="0.9" fill="#f2c14e"/>
<circle cx="233.5" cy="624.4" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="233.5" cy="624.4" r="0.9" fill="#f2c14e"/>
<circle cx="268.8" cy="643.3" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="268.8" cy="643.3" r="0.9" fill="#f2c14e"/>
<circle cx="242.9" cy="640.1" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="242.9" cy="640.1" r="0.9" fill="#f2c14e"/>
<circle cx="230.6" cy="635.1" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="230.6" cy="635.1" r="0.9" fill="#f2c14e"/>
<circle cx="252.3" cy="641.4" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="252.3" cy="641.4" r="0.9" fill="#f2c14e"/>
<circle cx="239" cy="638.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="239" cy="638.9" r="0.9" fill="#f2c14e"/>
<circle cx="231.7" cy="640.1" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="231.7" cy="640.1" r="0.9" fill="#f2c14e"/>
<circle cx="235.9" cy="646.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="235.9" cy="646.2" r="0.9" fill="#f2c14e"/>
<circle cx="712.1" cy="647.1" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="712.1" cy="647.1" r="0.9" fill="#f2c14e"/>
<circle cx="685.2" cy="635.7" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="685.2" cy="635.7" r="0.9" fill="#f2c14e"/>
<circle cx="718" cy="639.9" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="718" cy="639.9" r="0.9" fill="#f2c14e"/>
<circle cx="690.3" cy="643.7" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="690.3" cy="643.7" r="0.9" fill="#f2c14e"/>
<circle cx="690.1" cy="656.6" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="690.1" cy="656.6" r="0.9" fill="#f2c14e"/>
<circle cx="705.7" cy="656.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="705.7" cy="656.5" r="0.9" fill="#f2c14e"/>
<circle cx="723.6" cy="635.7" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="723.6" cy="635.7" r="0.9" fill="#f2c14e"/>
<circle cx="689.1" cy="632.6" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="689.1" cy="632.6" r="0.9" fill="#f2c14e"/>
<circle cx="689.6" cy="642.2" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="689.6" cy="642.2" r="0.9" fill="#f2c14e"/>
<circle cx="566.1" cy="38.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="566.1" cy="38.6" r="0.9" fill="#f2c14e"/>
<circle cx="559.5" cy="41.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="559.5" cy="41.5" r="0.9" fill="#f2c14e"/>
<circle cx="567" cy="38.3" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="567" cy="38.3" r="0.9" fill="#f2c14e"/>
<circle cx="582.3" cy="12.8" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="582.3" cy="12.8" r="0.9" fill="#f2c14e"/>
<circle cx="556.2" cy="32.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="556.2" cy="32.4" r="0.9" fill="#f2c14e"/>
<circle cx="572.6" cy="35.8" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="572.6" cy="35.8" r="0.9" fill="#f2c14e"/>
<circle cx="572.5" cy="20.4" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="572.5" cy="20.4" r="0.9" fill="#f2c14e"/>
<circle cx="577.7" cy="31.1" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="577.7" cy="31.1" r="0.9" fill="#f2c14e"/>
<circle cx="550.7" cy="18.9" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="550.7" cy="18.9" r="0.9" fill="#f2c14e"/>
<circle cx="291.6" cy="21.7" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="291.6" cy="21.7" r="0.9" fill="#f2c14e"/>
<circle cx="303.1" cy="7.3" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="303.1" cy="7.3" r="0.9" fill="#f2c14e"/>
<circle cx="291.9" cy="24.6" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="291.9" cy="24.6" r="0.9" fill="#f2c14e"/>
<circle cx="270.5" cy="16.6" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="270.5" cy="16.6" r="0.9" fill="#f2c14e"/>
<circle cx="282.1" cy="34" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="282.1" cy="34" r="0.9" fill="#f2c14e"/>
<circle cx="318.5" cy="27.5" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="318.5" cy="27.5" r="0.9" fill="#f2c14e"/>
<circle cx="278.9" cy="22.1" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="278.9" cy="22.1" r="0.9" fill="#f2c14e"/>
<circle cx="302.5" cy="31.4" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="302.5" cy="31.4" r="0.9" fill="#f2c14e"/>
<circle cx="298.8" cy="7.5" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="298.8" cy="7.5" r="0.9" fill="#f2c14e"/>
<circle cx="751.4" cy="17.8" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="751.4" cy="17.8" r="0.9" fill="#f2c14e"/>
<circle cx="762.8" cy="33.2" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="762.8" cy="33.2" r="0.9" fill="#f2c14e"/>
<circle cx="746.4" cy="24.3" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="746.4" cy="24.3" r="0.9" fill="#f2c14e"/>
<circle cx="776.9" cy="32" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="776.9" cy="32" r="0.9" fill="#f2c14e"/>
<circle cx="752.5" cy="12.2" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="752.5" cy="12.2" r="0.9" fill="#f2c14e"/>
<circle cx="778.2" cy="26.2" r="2.3" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="778.2" cy="26.2" r="0.9" fill="#f2c14e"/>
<circle cx="735" cy="40.5" r="2.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="735" cy="40.5" r="0.9" fill="#f2c14e"/>
<circle cx="758.2" cy="33.9" r="2.3" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="758.2" cy="33.9" r="0.9" fill="#f2c14e"/>
<circle cx="774.4" cy="31" r="2.3" fill="#b9a6e8" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="774.4" cy="31" r="0.9" fill="#f2c14e"/>
<path d="M-336.4 149.8 Q-330.7 144.6 -325.2 144.8 M-336.4 149.8 Q-330 148.8 -322.6 147.6 M-336.4 149.8 Q-329.3 153.1 -324.2 151.1" fill="none" stroke="#a8743f" stroke-width="1.9332030283799393" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-337.4" cy="150" rx="3.4" ry="2.6" fill="#a8743f" opacity="0.55"/>
<path d="M-293.9 143.1 Q-286.7 139.4 -281.3 141.1 M-293.9 143.1 Q-287.3 143.9 -279.5 144.7 M-293.9 143.1 Q-287.8 148.3 -282.1 147.8" fill="none" stroke="#a8743f" stroke-width="2.017416823846288" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-295" cy="143" rx="3.6" ry="2.7" fill="#a8743f" opacity="0.55"/>
<path d="M-245.9 143.6 Q-239.6 138.4 -233.9 138.9 M-245.9 143.6 Q-239.1 142.9 -231.3 142 M-245.9 143.6 Q-238.6 147.4 -233.2 145.6" fill="none" stroke="#a8743f" stroke-width="2.0291531547135673" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-247" cy="143.8" rx="3.6" ry="2.7" fill="#a8743f" opacity="0.55"/>
<path d="M-200.7 149.5 Q-194.4 145.9 -189.4 147.3 M-200.7 149.5 Q-194.6 149.9 -187.6 150.4 M-200.7 149.5 Q-194.9 153.9 -189.8 153.3" fill="none" stroke="#a8743f" stroke-width="1.8099498748476617" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-201.7" cy="149.5" rx="3.2" ry="2.4" fill="#a8743f" opacity="0.55"/>
<path d="M-165.6 145 Q-160.3 140.1 -155.1 140.4 M-165.6 145 Q-159.7 144.1 -152.7 143 M-165.6 145 Q-159.1 148.1 -154.3 146.3" fill="none" stroke="#a8743f" stroke-width="1.8074627219396642" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-166.6" cy="145.1" rx="3.2" ry="2.4" fill="#a8743f" opacity="0.55"/>
<path d="M-122.3 158.5 Q-117.1 153.8 -112.2 154 M-122.3 158.5 Q-116.5 157.6 -109.8 156.6 M-122.3 158.5 Q-115.9 161.5 -111.3 159.8" fill="none" stroke="#a8743f" stroke-width="1.7497114514163696" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-123.3" cy="158.7" rx="3.1" ry="2.3" fill="#a8743f" opacity="0.55"/>
<path d="M-83.8 144.8 Q-78.4 140.4 -73.6 140.8 M-83.8 144.8 Q-78.1 144.2 -71.4 143.5 M-83.8 144.8 Q-77.7 148 -73 146.5" fill="none" stroke="#a8743f" stroke-width="1.7181029131799006" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-84.7" cy="144.9" rx="3.1" ry="2.3" fill="#a8743f" opacity="0.55"/>
<path d="M-50 155 Q-43.9 151 -38.8 152 M-50 155 Q-43.9 155.1 -36.8 155.1 M-50 155 Q-43.9 159.1 -38.8 158.1" fill="none" stroke="#a8743f" stroke-width="1.8342162726377136" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-51" cy="155" rx="3.3" ry="2.4" fill="#a8743f" opacity="0.55"/>
<path d="M-5.3 147.4 Q0.6 142.7 6 143.3 M-5.3 147.4 Q1 146.9 8.3 146.2 M-5.3 147.4 Q1.4 151 6.5 149.6" fill="none" stroke="#a8743f" stroke-width="1.8890940762986428" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="-6.3" cy="147.5" rx="3.4" ry="2.5" fill="#a8743f" opacity="0.55"/>
<path d="M33.6 153.5 Q39.9 149.1 45.2 150.1 M33.6 153.5 Q40 153.4 47.4 153.2 M33.6 153.5 Q40 157.6 45.3 156.4" fill="none" stroke="#a8743f" stroke-width="1.9013396876212207" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<ellipse cx="32.6" cy="153.5" rx="3.4" ry="2.5" fill="#a8743f" opacity="0.55"/>
<ellipse cx="-100" cy="168" rx="4" ry="3" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-102 167 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-84" cy="171" rx="4" ry="3" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-86 170 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-72" cy="166" rx="4" ry="3" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-74 165 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-60" cy="172" rx="4" ry="3" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-62 171 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-92" cy="130" rx="4" ry="3" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-94 129 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-70" cy="128" rx="4" ry="3" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-72 127 q2 -1 4 0" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-115" cy="156" rx="4.5" ry="3.4" fill="#dba35a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-118 155 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-98" cy="144" rx="4.5" ry="3.4" fill="#dba35a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-101 143 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-20.7" cy="127" rx="15.8" ry="4" fill="rgba(40,86,40,.28)"/>
<path d="M-38.6 126 Q-40.7 105 -35.45 88.19999999999999 Q-30.2 77.69999999999999 -22.85 79.8 Q-14.45 86.1 -13.399999999999999 105 Q-11.299999999999999 117.6 -12.35 126 Q-26 129.15 -38.6 126 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-35.45 123 Q-37.55 105 -33.35 90.3 Q-29.15 84 -27.05 86.1 Q-32.3 102.9 -30.2 123 Z" fill="#e8e1cd" opacity="0.7"/>
<path d="M-21.8 113.4 v-14 l4 5 l-4 5 M-28.1 97.65 h6" fill="none" stroke="#8f8872" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-31.2" cy="124" rx="7.4" ry="3.2" fill="#8fd35a" opacity="0.9"/>
<ellipse cx="-19.7" cy="84" rx="5.3" ry="2.5" fill="#8fd35a" opacity="0.9"/>
<ellipse cx="-1.4" cy="202" rx="13.8" ry="3.5" fill="rgba(40,86,40,.28)"/>
<path d="M-17.04 201 Q-18.880000000000003 182.6 -14.280000000000001 167.88 Q-9.68 158.68 -8.76 160.51999999999998 Q4.120000000000001 166.04 5.040000000000001 182.6 Q6.880000000000001 193.64 5.960000000000001 201 Q-6 203.76 -17.04 201 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-14.280000000000001 198 Q-16.12 182.6 -12.440000000000001 169.72 Q-8.76 164.2 -6.92 166.04 Q-11.52 180.76 -9.68 198 Z" fill="#e8e1cd" opacity="0.7"/>
<path d="M-2.32 189.96 v-14 l4 5 l-4 5 M-7.84 176.16 h6" fill="none" stroke="#8f8872" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-10.6" cy="199" rx="6.4" ry="2.8" fill="#8fd35a" opacity="0.9"/>
<ellipse cx="-0.5" cy="164.2" rx="4.6" ry="2.2" fill="#8fd35a" opacity="0.9"/>
<path d="M-62 130 V100 M-48 130 V96" fill="none" stroke="#2b1a10" stroke-width="5.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-62 130 V100 M-48 130 V96" fill="none" stroke="#c88a4c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-70 104 L-44 99 L-42 78 L-68 80 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M-64 92 q4 -7 6 -2 q4 -5 6 2 q-2 6 -6 6 q-4 0 -6 -6 Z" fill="#8fd35a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="-60" cy="91" r="1" fill="#2b1a10"/>
<circle cx="-54" cy="91" r="1" fill="#2b1a10"/>
<path d="M-60 95 q3 2 6 0" fill="none" stroke="#2b1a10" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-68 86 l-3 -5 M-44 82 l3 -5" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-87.2" cy="111.4" rx="4" ry="1.2" fill="rgba(40,86,40,.28)"/>
<path d="M-88.44125128273424 110.36416165329072 Q-87.96125128273424 107.16416165329072 -88.12125128273424 105.56416165329072 H-86.20125128273425 Q-86.36125128273424 107.16416165329072 -85.88125128273424 110.36416165329072 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-91.48125128273423 106.36416165329072 Q-91.16125128273424 101.24416165329072 -87.16125128273424 101.24416165329072 Q-83.16125128273424 101.24416165329072 -82.84125128273425 106.36416165329072 Q-87.16125128273424 107.64416165329072 -91.48125128273423 106.36416165329072 Z" fill="#d97a9c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-88.6" cy="104" r="0.7" fill="#fff"/>
<circle cx="-85.6" cy="104.8" r="0.6" fill="#fff"/>
<circle cx="-86.8" cy="102.5" r="0.5" fill="#fff"/>
<ellipse cx="-97.9" cy="115.7" rx="4.6" ry="1.4" fill="rgba(40,86,40,.28)"/>
<path d="M-99.38041168109989 114.72310958380123 Q-98.8284116810999 111.04310958380123 -99.01241168109989 109.20310958380124 H-96.8044116810999 Q-96.98841168109989 111.04310958380123 -96.4364116810999 114.72310958380123 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-102.8764116810999 110.12310958380124 Q-102.50841168109989 104.23510958380123 -97.90841168109989 104.23510958380123 Q-93.3084116810999 104.23510958380123 -92.94041168109989 110.12310958380124 Q-97.90841168109989 111.59510958380123 -102.8764116810999 110.12310958380124 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-99.6" cy="107.4" r="0.8" fill="#fff"/>
<circle cx="-96.1" cy="108.3" r="0.7" fill="#fff"/>
<circle cx="-97.5" cy="105.7" r="0.6" fill="#fff"/>
<ellipse cx="-115.2" cy="116.9" rx="5.2" ry="1.6" fill="rgba(40,86,40,.28)"/>
<path d="M-116.91079718679899 115.93737802997924 Q-116.28679718679899 111.77737802997925 -116.49479718679899 109.69737802997925 H-113.99879718679898 Q-114.20679718679898 111.77737802997925 -113.58279718679898 115.93737802997924 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-120.86279718679899 110.73737802997924 Q-120.44679718679899 104.08137802997925 -115.24679718679899 104.08137802997925 Q-110.04679718679898 104.08137802997925 -109.63079718679899 110.73737802997924 Q-115.24679718679899 112.40137802997924 -120.86279718679899 110.73737802997924 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-117.1" cy="107.6" r="0.9" fill="#fff"/>
<circle cx="-113.2" cy="108.7" r="0.8" fill="#fff"/>
<circle cx="-114.8" cy="105.7" r="0.6" fill="#fff"/>
<ellipse cx="-131.1" cy="114.4" rx="4" ry="1.2" fill="rgba(40,86,40,.28)"/>
<path d="M-132.34651988091522 113.43900286397998 Q-131.86651988091523 110.23900286397998 -132.02651988091523 108.63900286397998 H-130.10651988091522 Q-130.2665198809152 110.23900286397998 -129.78651988091522 113.43900286397998 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-135.38651988091522 109.43900286397998 Q-135.06651988091522 104.31900286397997 -131.06651988091522 104.31900286397997 Q-127.06651988091522 104.31900286397997 -126.74651988091523 109.43900286397998 Q-131.06651988091522 110.71900286397998 -135.38651988091522 109.43900286397998 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-132.5" cy="107" r="0.7" fill="#fff"/>
<circle cx="-129.5" cy="107.8" r="0.6" fill="#fff"/>
<circle cx="-130.7" cy="105.6" r="0.5" fill="#fff"/>
<ellipse cx="-138" cy="109.4" rx="4.6" ry="1.4" fill="rgba(40,86,40,.28)"/>
<path d="M-139.44003394556094 108.39657862241692 Q-138.88803394556092 104.71657862241692 -139.07203394556095 102.87657862241693 H-136.86403394556092 Q-137.04803394556095 104.71657862241692 -136.49603394556092 108.39657862241692 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-142.93603394556092 103.79657862241693 Q-142.56803394556093 97.90857862241693 -137.96803394556093 97.90857862241693 Q-133.36803394556094 97.90857862241693 -133.00003394556094 103.79657862241693 Q-137.96803394556093 105.26857862241692 -142.93603394556092 103.79657862241693 Z" fill="#d97a9c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-139.6" cy="101" r="0.8" fill="#fff"/>
<circle cx="-136.1" cy="102" r="0.7" fill="#fff"/>
<circle cx="-137.6" cy="99.4" r="0.6" fill="#fff"/>
<ellipse cx="-132.7" cy="104.2" rx="5.2" ry="1.6" fill="rgba(40,86,40,.28)"/>
<path d="M-134.3872126605923 103.16865797590992 Q-133.7632126605923 99.00865797590993 -133.9712126605923 96.92865797590993 H-131.47521266059232 Q-131.68321266059232 99.00865797590993 -131.05921266059232 103.16865797590992 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-138.33921266059232 97.96865797590992 Q-137.9232126605923 91.31265797590993 -132.7232126605923 91.31265797590993 Q-127.5232126605923 91.31265797590993 -127.10721266059231 97.96865797590992 Q-132.7232126605923 99.63265797590992 -138.33921266059232 97.96865797590992 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-134.6" cy="94.8" r="0.9" fill="#fff"/>
<circle cx="-130.6" cy="95.9" r="0.8" fill="#fff"/>
<circle cx="-132.3" cy="93" r="0.6" fill="#fff"/>
<ellipse cx="-117.8" cy="101.2" rx="4" ry="1.2" fill="rgba(40,86,40,.28)"/>
<path d="M-119.06527825721774 100.20055802034567 Q-118.58527825721774 97.00055802034566 -118.74527825721773 95.40055802034567 H-116.82527825721775 Q-116.98527825721774 97.00055802034566 -116.50527825721774 100.20055802034567 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-122.10527825721775 96.20055802034567 Q-121.78527825721774 91.08055802034566 -117.78527825721774 91.08055802034566 Q-113.78527825721774 91.08055802034566 -113.46527825721773 96.20055802034567 Q-117.78527825721774 97.48055802034567 -122.10527825721775 96.20055802034567 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-119.2" cy="93.8" r="0.7" fill="#fff"/>
<circle cx="-116.2" cy="94.6" r="0.6" fill="#fff"/>
<circle cx="-117.5" cy="92.4" r="0.5" fill="#fff"/>
<ellipse cx="-100.1" cy="101.9" rx="4.6" ry="1.4" fill="rgba(40,86,40,.28)"/>
<path d="M-101.61332729709066 100.88058321831988 Q-101.06132729709067 97.20058321831988 -101.24532729709067 95.36058321831989 H-99.03732729709067 Q-99.22132729709067 97.20058321831988 -98.66932729709067 100.88058321831988 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-105.10932729709067 96.28058321831989 Q-104.74132729709066 90.39258321831988 -100.14132729709067 90.39258321831988 Q-95.54132729709067 90.39258321831988 -95.17332729709067 96.28058321831989 Q-100.14132729709067 97.75258321831988 -105.10932729709067 96.28058321831989 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-101.8" cy="93.5" r="0.8" fill="#fff"/>
<circle cx="-98.3" cy="94.4" r="0.7" fill="#fff"/>
<circle cx="-99.8" cy="91.9" r="0.6" fill="#fff"/>
<ellipse cx="-88" cy="105.9" rx="5.2" ry="1.6" fill="rgba(40,86,40,.28)"/>
<path d="M-89.70817343961743 104.8906573489643 Q-89.08417343961743 100.7306573489643 -89.29217343961743 98.6506573489643 H-86.79617343961742 Q-87.00417343961742 100.7306573489643 -86.38017343961742 104.8906573489643 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M-93.66017343961742 99.6906573489643 Q-93.24417343961743 93.03465734896429 -88.04417343961742 93.03465734896429 Q-82.84417343961742 93.03465734896429 -82.42817343961742 99.6906573489643 Q-88.04417343961742 101.3546573489643 -93.66017343961742 99.6906573489643 Z" fill="#d97a9c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="-89.9" cy="96.6" r="0.9" fill="#fff"/>
<circle cx="-86" cy="97.6" r="0.8" fill="#fff"/>
<circle cx="-87.6" cy="94.7" r="0.6" fill="#fff"/>
<ellipse cx="-52" cy="216" rx="26" ry="4.5" fill="rgba(40,86,40,.28)"/>
<path d="M-78 214 L-74 198 L-36 208 L-38 215 Q-56 217 -78 214 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M-76 207 L-37 212" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-32" cy="200" r="9" fill="none" stroke="#2b1a10" stroke-width="4.4"/>
<circle cx="-32" cy="200" r="9" fill="none" stroke="#c88a4c" stroke-width="2.4"/>
<path d="M-32 200 L-23.4 202.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 200 L-30 208.8" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 200 L-38.6 206.1" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 200 L-40.6 197.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 200 L-34 191.2" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-32 200 L-25.4 193.9" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-32" cy="200" r="2.4" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M-78 208 h-14" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-78 208 h-14" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-70" cy="218" rx="4.6" ry="3.4" fill="#e8bb78" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-73 217 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-60" cy="221" rx="4.6" ry="3.4" fill="#dba35a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-63 220 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-48" cy="219" rx="4.6" ry="3.4" fill="#e8bb78" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-51 218 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-36" cy="220" rx="4.6" ry="3.4" fill="#dba35a" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-39 219 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="-84" cy="217" rx="4.6" ry="3.4" fill="#e8bb78" stroke="#2b1a10" stroke-width="1.3"/>
<path d="M-87 216 q3 -2 6 0" fill="none" stroke="#a8743f" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="19" cy="114.5" rx="6" ry="1.9" fill="rgba(86,44,12,.30)"/>
<path d="M17.1 105.4 L12 113.1 M18.9 105.4 L23.2 111.4 L25.7 112.7" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M17.1 105.4 L12 113.1 M18.9 105.4 L23.2 111.4 L25.7 112.7" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M16.3 106.3 Q15.4 97.7 17.5 95.9 L23.7 95.9 Q25.7 97.7 24.9 106.3 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M16.3 104.5 H24.9" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="21.1" cy="92.1" r="4.3" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="22.6" cy="92.1" r="0.7" fill="#2b1a10"/>
<path d="M16.6 91.6 Q16.4 85.6 21.1 86.5 Q25.8 85.6 25.6 91.6 Q21.1 89.5 16.6 91.6 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M14.6 97.7 L9.4 94.2" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M14.6 97.7 L9.4 94.2" fill="none" stroke="#fff3d2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="9.4" cy="94.2" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M21.4 97.7 L25.7 103.7" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M21.4 97.7 L25.7 103.7" fill="none" stroke="#fff3d2" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="25.7" cy="103.7" r="1.5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="-149" cy="114" rx="8" ry="2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-150" cy="109" rx="6.4" ry="4.6" fill="#d9c9b0" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="-144" cy="105" r="3.4" fill="#d9c9b0" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M-145 103 q-1 -9 1 -9 M-142 103 q1 -9 3 -8" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-145 103 q-1 -9 1 -9 M-142 103 q1 -9 3 -8" fill="none" stroke="#e8dcc4" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-156" cy="110" r="2.2" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="-142.6" cy="104.4" r="0.7" fill="#2b1a10"/>
<ellipse cx="-169" cy="119" rx="8" ry="2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-170" cy="114" rx="6.4" ry="4.6" fill="#d9c9b0" stroke="#2b1a10" stroke-width="1.6"/>
<circle cx="-176" cy="110" r="3.4" fill="#d9c9b0" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M-175 108 q1 -9 -1 -9 M-178 108 q-1 -9 -3 -8" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-175 108 q1 -9 -1 -9 M-178 108 q-1 -9 -3 -8" fill="none" stroke="#e8dcc4" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="-164" cy="115" r="2.2" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2"/>
<circle cx="-177.4" cy="109.4" r="0.7" fill="#2b1a10"/>
<path d="M-34 524 L108 524 L108 536 L-34 536 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M-26 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-15 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-4 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M7 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M18 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M29 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M40 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M51 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M62 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M73 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M84 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M95 525 V535" fill="none" stroke="#7a4d27" stroke-width="1.1" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M-28 536 v10" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M-28 536 v10" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 536 v10" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M20 536 v10" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M66 536 v10" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M66 536 v10" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M102 536 v10" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M102 536 v10" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M40 546 Q64 558 90 546 Q86 554 66 558 Q46 556 40 546 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M42 547 H88" fill="none" stroke="#7a4d27" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="99" cy="526.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M95.8 516 V525.5 M100.2 516 V525.5" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M95.8 516 V525.5 M100.2 516 V525.5" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93 517 Q92 507 94.4 505 L101.6 505 Q104 507 103 517 Z" fill="#3f9a8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M93 515 H103" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="98" cy="500.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="99.8" cy="500.5" r="0.8" fill="#2b1a10"/>
<ellipse cx="98" cy="497" rx="8.6" ry="2.3" fill="#e6c066" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M93.6 496.5 Q98 489 102.4 496.5 Z" fill="#f4dc8e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M93.5 507 L92 515" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M93.5 507 L92 515" fill="none" stroke="#3f9a8a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="92" cy="515" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M102.5 507 L104 515" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M102.5 507 L104 515" fill="none" stroke="#3f9a8a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="104" cy="515" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M101 508 L134 490" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M101 508 L134 490" fill="none" stroke="#c88a4c" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M134 490 Q137 508 135 526" fill="none" stroke="#2b1a10" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="135" cy="527" r="2.8" fill="#d6483a" stroke="#2b1a10" stroke-width="1.1"/>
<ellipse cx="135" cy="530" rx="6" ry="1.6" fill="#d4f4fb" opacity="0.8"/>
<path d="M-6 524 h9 l-1 -8 h-7 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M-4 516 q2 -6 6 -2" fill="none" stroke="#4fa647" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="807" cy="23.6" rx="21.2" ry="5.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="797.1" cy="22.6" rx="25.2" ry="5.7" fill="rgba(20,30,40,.35)"/><rect x="785.6" y="2" width="10.3" height="20.6" fill="#6b4524" stroke="#2b1a10" stroke-width="2.9"/><path d="M790.2 -46.1L815.4 4.3H765Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M790.2 -66.7L810.8 -23.2H769.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M790.2 -80.5L805.1 -46.1H775.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M790.2 -75.9L781 -48.4M790.2 -59.8L777.6 -25.5" stroke="#a6dc6a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-257.4" cy="24.3" rx="14.8" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-264.4" cy="23.3" rx="17.7" ry="4" fill="rgba(20,30,40,.35)"/><rect x="-272.5" y="8.9" width="7.2" height="14.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2"/><path d="M-269.3 -24.9L-251.6 10.5H-286.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-269.3 -39.3L-254.8 -8.8H-283.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-269.3 -49L-258.8 -24.9H-279.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-269.3 -45.8L-275.7 -26.5M-269.3 -34.5L-278.1 -10.4" stroke="#a6dc6a" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="533.7" cy="24.7" rx="18.3" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="525.1" cy="23.7" rx="21.8" ry="5" fill="rgba(20,30,40,.35)"/><rect x="515.2" y="5.8" width="8.9" height="17.9" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M519.1 -35.9L541 7.8H497.3Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M519.1 -53.7L537 -16H501.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M519.1 -65.6L532 -35.9H506.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M519.1 -61.7L511.2 -37.8M519.1 -47.8L508.2 -18" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="377.3" cy="25" rx="25.5" ry="6.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="368.8" cy="24" rx="25.8" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M356.9 24L358.9 -5.8H368.8L370.8 24Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="348.9" cy="-19.7" r="17.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="376.8" cy="-21.7" r="18.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="362.8" cy="-37.6" r="21.9" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M348.9 -39.6Q356.9 -51.5 370.8 -49.5" stroke="#b6e276" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1208.2" cy="25" rx="20" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1198.8" cy="24.1" rx="23.9" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="1187.9" y="4.5" width="9.8" height="19.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M1192.3 -41L1216.1 6.7H1168.4Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1192.3 -60.6L1211.8 -19.3H1172.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1192.3 -73.6L1206.4 -41H1178.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1192.3 -69.2L1183.6 -43.2M1192.3 -54.1L1180.4 -21.5" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1165" cy="25.3" rx="22" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1157.7" cy="24.3" rx="22.3" ry="4.7" fill="rgba(20,30,40,.35)"/><path d="M1147.4 24.3L1149.1 -1.5H1157.7L1159.4 24.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="1140.5" cy="-13.5" r="15.5" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1164.6" cy="-15.3" r="16.3" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1152.5" cy="-29" r="18.9" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.6"/><path d="M1140.5 -30.7Q1147.4 -41 1159.4 -39.3" stroke="#ffffff" stroke-width="4.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-157.7" cy="26.4" rx="20.9" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-167.5" cy="25.4" rx="24.9" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-178.8" y="5" width="10.2" height="20.3" fill="#6b4524" stroke="#2b1a10" stroke-width="2.8"/><path d="M-174.3 -42.4L-149.4 7.3H-199.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-174.3 -62.8L-154 -19.8H-194.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-174.3 -76.3L-159.6 -42.4H-189Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-174.3 -71.8L-183.3 -44.7M-174.3 -56L-186.7 -22.1" stroke="#a6dc6a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="333" cy="26.8" rx="21" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="326" cy="25.8" rx="21.3" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M316.2 25.8L317.8 1.2H326L327.6 25.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="309.6" cy="-10.3" r="14.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="332.5" cy="-11.9" r="15.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="321.1" cy="-25" r="18" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M309.6 -26.6Q316.2 -36.5 327.6 -34.8" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="765.7" cy="27.5" rx="16.1" ry="4.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="758.2" cy="26.5" rx="19.1" ry="4.3" fill="rgba(20,30,40,.35)"/><rect x="749.5" y="10.9" width="7.8" height="15.6" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M753 -25.6L772.1 12.6H733.8Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M753 -41.3L768.6 -8.3H737.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M753 -51.7L764.3 -25.6H741.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M753 -48.2L746 -27.4M753 -36.1L743.4 -10" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="601" cy="27.7" rx="19" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="594.7" cy="26.7" rx="19.2" ry="4.1" fill="rgba(20,30,40,.35)"/><path d="M585.8 26.7L587.3 4.5H594.7L596.2 26.7Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="579.9" cy="-5.9" r="13.3" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.2"/><circle cx="600.6" cy="-7.4" r="14.1" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.2"/><circle cx="590.3" cy="-19.2" r="16.3" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.2"/><path d="M579.9 -20.7Q585.8 -29.6 596.2 -28.1" stroke="#ffffff" stroke-width="3.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="886.1" cy="28" rx="16.2" ry="4.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="878.5" cy="27" rx="19.3" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="869.7" y="11.2" width="7.9" height="15.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M873.2 -25.5L892.5 13H854Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M873.2 -41.3L889 -8H857.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M873.2 -51.8L884.6 -25.5H861.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M873.2 -48.3L866.2 -27.3M873.2 -36L863.6 -9.8" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-116.6" cy="28.4" rx="18.8" ry="4.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-125.5" cy="27.4" rx="22.3" ry="5.1" fill="rgba(20,30,40,.35)"/><rect x="-135.6" y="9.1" width="9.1" height="18.3" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M-131.5 -33.5L-109.2 11.2H-153.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-131.5 -51.8L-113.3 -13.2H-149.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-131.5 -64L-118.3 -33.5H-144.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-131.5 -59.9L-139.7 -35.5M-131.5 -45.7L-142.7 -15.2" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="633.7" cy="28.8" rx="21.1" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="626.6" cy="27.8" rx="21.5" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M616.7 27.8L618.4 3H626.6L628.3 27.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="610.1" cy="-8.6" r="14.9" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.5"/><circle cx="633.2" cy="-10.2" r="15.7" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.5"/><circle cx="621.7" cy="-23.4" r="18.2" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.5"/><path d="M610.1 -25.1Q616.7 -35 628.3 -33.3" stroke="#ffe3ec" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="463.7" cy="28.8" rx="22.3" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="456.3" cy="27.8" rx="22.7" ry="4.8" fill="rgba(20,30,40,.35)"/><path d="M445.8 27.8L447.5 1.6H456.3L458 27.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="438.8" cy="-10.6" r="15.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="463.2" cy="-12.3" r="16.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="451" cy="-26.3" r="19.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.6"/><path d="M438.8 -28Q445.8 -38.5 458 -36.7" stroke="#b6e276" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="839.7" cy="29" rx="21.5" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="832.5" cy="28" rx="21.9" ry="4.6" fill="rgba(20,30,40,.35)"/><path d="M822.4 28L824.1 2.8H832.5L834.2 28Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="815.7" cy="-9" r="15.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="839.2" cy="-10.7" r="16" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="827.5" cy="-24.1" r="18.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M815.7 -25.8Q822.4 -35.9 834.2 -34.2" stroke="#b6e276" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-322.3" cy="29.2" rx="16.4" ry="4.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-330" cy="28.2" rx="19.5" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-338.9" y="12.3" width="8" height="15.9" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M-335.3 -24.9L-315.8 14.1H-354.8Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-335.3 -40.9L-319.4 -7.2H-351.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-335.3 -51.5L-323.8 -24.9H-346.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M-335.3 -48L-342.4 -26.7M-335.3 -35.5L-345.1 -9" stroke="#a6dc6a" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="224" cy="29.7" rx="19.3" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="214.9" cy="28.7" rx="23" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="204.5" y="9.9" width="9.4" height="18.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.6"/><path d="M208.7 -34.1L231.7 12H185.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M208.7 -52.9L227.5 -13.1H189.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M208.7 -65.4L222.3 -34.1H195.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M208.7 -61.3L200.3 -36.2M208.7 -46.6L197.2 -15.2" stroke="#a6dc6a" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1047.1" cy="29.9" rx="15.3" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1039.9" cy="28.9" rx="18.2" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="1031.6" y="14" width="7.4" height="14.9" fill="#6b4524" stroke="#2b1a10" stroke-width="2.1"/><path d="M1034.9 -20.8L1053.1 15.6H1016.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1034.9 -35.7L1049.8 -4.2H1020Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1034.9 -45.6L1045.7 -20.8H1024.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1034.9 -42.3L1028.3 -22.4M1034.9 -30.7L1025.8 -5.9" stroke="#a6dc6a" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1011.3" cy="31.1" rx="18.3" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1002.7" cy="30.1" rx="21.8" ry="5" fill="rgba(20,30,40,.35)"/><rect x="992.8" y="12.2" width="8.9" height="17.9" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M996.7 -29.5L1018.6 14.2H974.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M996.7 -47.4L1014.6 -9.7H978.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M996.7 -59.3L1009.6 -29.5H983.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M996.7 -55.3L988.8 -31.5M996.7 -41.4L985.8 -11.6" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1246.8" cy="33" rx="22.3" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1239.4" cy="32" rx="22.6" ry="4.8" fill="rgba(20,30,40,.35)"/><path d="M1229 32L1230.7 6H1239.4L1241.2 32Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="1222" cy="-6.2" r="15.6" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1246.4" cy="-7.9" r="16.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1234.2" cy="-21.8" r="19.1" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.6"/><path d="M1222 -23.6Q1229 -34 1241.2 -32.3" stroke="#ffe3ec" stroke-width="4.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-292.1" cy="33.3" rx="20.2" ry="4.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-298.9" cy="32.3" rx="20.6" ry="4.3" fill="rgba(20,30,40,.35)"/><path d="M-308.3 32.3L-306.8 8.6H-298.9L-297.3 32.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-314.7" cy="-2.5" r="14.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-292.5" cy="-4" r="15" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-303.6" cy="-16.7" r="17.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-314.7 -18.3Q-308.3 -27.8 -297.3 -26.2" stroke="#b6e276" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="425.9" cy="33.4" rx="26.2" ry="6.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="417.2" cy="32.4" rx="26.6" ry="5.6" fill="rgba(20,30,40,.35)"/><path d="M404.9 32.4L406.9 1.7H417.2L419.2 32.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><circle cx="396.7" cy="-12.7" r="18.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3.1"/><circle cx="425.4" cy="-14.7" r="19.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3.1"/><circle cx="411" cy="-31.1" r="22.5" fill="#58b24e" stroke="#2b1a10" stroke-width="3.1"/><path d="M396.7 -33.2Q404.9 -45.5 419.2 -43.4" stroke="#b6e276" stroke-width="5.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="572.9" cy="33.8" rx="25.5" ry="6.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="564.4" cy="32.8" rx="25.9" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M552.5 32.8L554.5 2.9H564.4L566.4 32.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="544.5" cy="-11" r="17.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="572.4" cy="-13" r="18.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="558.5" cy="-29" r="21.9" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M544.5 -31Q552.5 -42.9 566.4 -40.9" stroke="#b6e276" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-205.9" cy="35" rx="18.4" ry="4.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-214.6" cy="34" rx="21.9" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-224.5" y="16.1" width="9" height="17.9" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M-220.5 -25.7L-198.6 18.1H-242.4Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-220.5 -43.6L-202.6 -5.8H-238.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-220.5 -55.5L-207.6 -25.7H-233.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-220.5 -51.5L-228.5 -27.7M-220.5 -37.6L-231.5 -7.8" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="931.7" cy="35.8" rx="19.7" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="922.4" cy="34.8" rx="23.5" ry="5.3" fill="rgba(20,30,40,.35)"/><rect x="911.8" y="15.6" width="9.6" height="19.2" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M916 -29.2L939.5 17.7H892.5Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M916 -48.5L935.2 -7.9H896.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M916 -61.3L929.9 -29.2H902.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M916 -57L907.5 -31.4M916 -42.1L904.3 -10" stroke="#a6dc6a" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="973.1" cy="36" rx="21.5" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="965.9" cy="35" rx="21.9" ry="4.6" fill="rgba(20,30,40,.35)"/><path d="M955.8 35L957.5 9.7H965.9L967.6 35Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="949.1" cy="-2" r="15.1" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="972.7" cy="-3.7" r="16" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="960.9" cy="-17.2" r="18.5" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.5"/><path d="M949.1 -18.9Q955.8 -29 967.6 -27.3" stroke="#ffffff" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-85.9" cy="36.1" rx="25" ry="6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-94.3" cy="35.1" rx="25.4" ry="5.4" fill="rgba(20,30,40,.35)"/><path d="M-106 35.1L-104 5.8H-94.3L-92.3 35.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="-113.8" cy="-7.8" r="17.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-86.4" cy="-9.8" r="18.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-100.1" cy="-25.4" r="21.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.9"/><path d="M-113.8 -27.4Q-106 -39.1 -92.3 -37.1" stroke="#b6e276" stroke-width="4.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="501.5" cy="36.9" rx="17.3" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="493.3" cy="35.9" rx="20.6" ry="4.7" fill="rgba(20,30,40,.35)"/><rect x="484" y="19.1" width="8.4" height="16.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.3"/><path d="M487.7 -20.2L508.3 20.9H467.1Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M487.7 -37.1L504.6 -1.5H470.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M487.7 -48.3L499.9 -20.2H475.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><path d="M487.7 -44.5L480.2 -22.1M487.7 -31.4L477.4 -3.4" stroke="#a6dc6a" stroke-width="2.8" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-45.6" cy="37.4" rx="26.1" ry="6.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-54.3" cy="36.4" rx="26.5" ry="5.6" fill="rgba(20,30,40,.35)"/><path d="M-66.5 36.4L-64.5 5.8H-54.3L-52.3 36.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><circle cx="-74.7" cy="-8.5" r="18.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3.1"/><circle cx="-46.1" cy="-10.6" r="19.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3.1"/><circle cx="-60.4" cy="-26.9" r="22.4" fill="#58b24e" stroke="#2b1a10" stroke-width="3.1"/><path d="M-74.7 -28.9Q-66.5 -41.2 -52.3 -39.1" stroke="#b6e276" stroke-width="5.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="301.3" cy="38.3" rx="22.6" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="293.8" cy="37.3" rx="23" ry="4.9" fill="rgba(20,30,40,.35)"/><path d="M283.2 37.3L285 10.8H293.8L295.6 37.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="276.1" cy="-1.5" r="15.9" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.6"/><circle cx="300.9" cy="-3.3" r="16.8" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.6"/><circle cx="288.5" cy="-17.4" r="19.4" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.6"/><path d="M276.1 -19.2Q283.2 -29.8 295.6 -28" stroke="#ffffff" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="675" cy="38.5" rx="25" ry="6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="666.7" cy="37.5" rx="25.4" ry="5.4" fill="rgba(20,30,40,.35)"/><path d="M654.9 37.5L656.9 8.2H666.7L668.6 37.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="647.1" cy="-5.5" r="17.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="674.5" cy="-7.5" r="18.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="660.8" cy="-23.1" r="21.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.9"/><path d="M647.1 -25.1Q654.9 -36.8 668.6 -34.8" stroke="#b6e276" stroke-width="4.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1083.9" cy="38.8" rx="21.6" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1076.7" cy="37.8" rx="21.9" ry="4.6" fill="rgba(20,30,40,.35)"/><path d="M1066.6 37.8L1068.3 12.5H1076.7L1078.4 37.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="1059.9" cy="0.7" r="15.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1083.5" cy="-1" r="16" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1071.7" cy="-14.5" r="18.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M1059.9 -16.1Q1066.6 -26.3 1078.4 -24.6" stroke="#b6e276" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="714.4" cy="41" rx="16.6" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="706.6" cy="40" rx="19.8" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="697.6" y="23.8" width="8.1" height="16.2" fill="#6b4524" stroke="#2b1a10" stroke-width="2.3"/><path d="M701.2 -14L721 25.6H681.3Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M701.2 -30.2L717.4 4H684.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M701.2 -41L712.9 -14H689.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M701.2 -37.4L693.9 -15.8M701.2 -24.8L691.2 2.2" stroke="#a6dc6a" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1128" cy="46.1" rx="21.1" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1120.9" cy="45.1" rx="21.4" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M1111 45.1L1112.7 20.4H1120.9L1122.6 45.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="1104.4" cy="8.8" r="14.8" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1127.5" cy="7.2" r="15.7" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1116" cy="-6" r="18.1" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.5"/><path d="M1104.4 -7.7Q1111 -17.6 1122.6 -15.9" stroke="#ffffff" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="2.1" cy="46.7" rx="24.5" ry="5.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-6.1" cy="45.7" rx="24.8" ry="5.3" fill="rgba(20,30,40,.35)"/><path d="M-17.5 45.7L-15.6 17H-6.1L-4.2 45.7Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="-25.2" cy="3.6" r="17.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="1.6" cy="1.7" r="18.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-11.8" cy="-13.6" r="21" fill="#58b24e" stroke="#2b1a10" stroke-width="2.9"/><path d="M-25.2 -15.5Q-17.5 -26.9 -4.2 -25" stroke="#b6e276" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="260.7" cy="48.9" rx="20.3" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="251.1" cy="47.9" rx="24.2" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="240.2" y="28.1" width="9.9" height="19.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M244.5 -18L268.7 30.3H220.4Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M244.5 -37.8L264.3 3.9H224.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M244.5 -51L258.8 -18H230.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M244.5 -46.6L235.8 -20.2M244.5 -31.2L232.5 1.7" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-98.3" cy="63.9" rx="16.1" ry="4.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-105.9" cy="62.9" rx="19.2" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="-114.6" y="47.2" width="7.8" height="15.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M-111.1 10.6L-91.9 48.9H-130.3Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-111.1 -5.1L-95.4 28H-126.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-111.1 -15.6L-99.8 10.6H-122.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-111.1 -12.1L-118.1 8.8M-111.1 0.1L-120.7 26.2" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-297.1" cy="67.9" rx="18.4" ry="4.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-303.2" cy="66.9" rx="18.6" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M-311.8 66.9L-310.4 45.4H-303.2L-301.8 66.9Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="-317.5" cy="35.4" r="12.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-297.5" cy="34" r="13.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-307.5" cy="22.5" r="15.8" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-317.5 21.1Q-311.8 12.5 -301.8 13.9" stroke="#b6e276" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-150.5" cy="69.8" rx="13.8" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-157" cy="68.8" rx="16.5" ry="3.7" fill="rgba(20,30,40,.35)"/><rect x="-164.5" y="55.3" width="6.7" height="13.5" fill="#6b4524" stroke="#2b1a10" stroke-width="1.9"/><path d="M-161.5 23.9L-145 56.8H-178Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-161.5 10.4L-148 38.9H-175Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-161.5 1.4L-151.8 23.9H-171.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-161.5 4.4L-167.5 22.4M-161.5 14.9L-169.8 37.4" stroke="#a6dc6a" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1243.7" cy="71" rx="22.1" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1236.4" cy="70" rx="22.4" ry="4.7" fill="rgba(20,30,40,.35)"/><path d="M1226 70L1227.7 44.1H1236.4L1238.1 70Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="1219.1" cy="32" r="15.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1243.3" cy="30.3" r="16.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1231.2" cy="16.5" r="19" fill="#58b24e" stroke="#2b1a10" stroke-width="2.6"/><path d="M1219.1 14.8Q1226 4.4 1238.1 6.1" stroke="#b6e276" stroke-width="4.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-209.3" cy="75" rx="21" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-219.2" cy="74" rx="25" ry="5.7" fill="rgba(20,30,40,.35)"/><rect x="-230.5" y="53.6" width="10.2" height="20.4" fill="#6b4524" stroke="#2b1a10" stroke-width="2.8"/><path d="M-226 5.9L-201 55.8H-251Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-226 -14.6L-205.5 28.6H-246.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-226 -28.2L-211.2 5.9H-240.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-226 -23.7L-235.1 3.6M-226 -7.8L-238.5 26.3" stroke="#a6dc6a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1188.7" cy="76.2" rx="19.8" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1182.1" cy="75.2" rx="20.1" ry="4.2" fill="rgba(20,30,40,.35)"/><path d="M1172.9 75.2L1174.4 52.1H1182.1L1183.7 75.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><circle cx="1166.7" cy="41.3" r="13.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1188.3" cy="39.7" r="14.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1177.5" cy="27.4" r="17" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1166.7 25.8Q1172.9 16.6 1183.7 18.1" stroke="#b6e276" stroke-width="3.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-271.9" cy="91.5" rx="26" ry="6.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-280.6" cy="90.5" rx="26.4" ry="5.6" fill="rgba(20,30,40,.35)"/><path d="M-292.7 90.5L-290.7 60H-280.6L-278.5 90.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="-300.9" cy="45.8" r="18.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="-272.4" cy="43.8" r="19.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="-286.7" cy="27.5" r="22.3" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M-300.9 25.5Q-292.7 13.3 -278.5 15.4" stroke="#b6e276" stroke-width="5.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1237.9" cy="97.1" rx="22.2" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1230.5" cy="96.1" rx="22.5" ry="4.8" fill="rgba(20,30,40,.35)"/><path d="M1220.1 96.1L1221.9 70.2H1230.5L1232.2 96.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="1213.2" cy="58.1" r="15.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1237.4" cy="56.3" r="16.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="1225.3" cy="42.5" r="19" fill="#58b24e" stroke="#2b1a10" stroke-width="2.6"/><path d="M1213.2 40.7Q1220.1 30.4 1232.2 32.1" stroke="#b6e276" stroke-width="4.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1109" cy="106.3" rx="23.4" ry="5.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1101.2" cy="105.3" rx="23.8" ry="5" fill="rgba(20,30,40,.35)"/><path d="M1090.3 105.3L1092.1 77.9H1101.2L1103.1 105.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1082.9" cy="65.1" r="16.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1108.5" cy="63.3" r="17.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1095.7" cy="48.6" r="20.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M1082.9 46.8Q1090.3 35.8 1103.1 37.7" stroke="#b6e276" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1174.7" cy="120" rx="16.5" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1166.9" cy="119" rx="19.6" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="1158" y="102.9" width="8" height="16" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M1161.6 65.5L1181.2 104.7H1142Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1161.6 49.5L1177.6 83.3H1145.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1161.6 38.8L1173.2 65.5H1150Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1161.6 42.3L1154.5 63.7M1161.6 54.8L1151.8 81.5" stroke="#a6dc6a" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1237.7" cy="132" rx="21.7" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1230.5" cy="131" rx="22" ry="4.7" fill="rgba(20,30,40,.35)"/><path d="M1220.3 131L1222 105.5H1230.5L1232.2 131Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="1213.6" cy="93.7" r="15.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1237.3" cy="92" r="16.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1225.4" cy="78.4" r="18.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M1213.6 76.7Q1220.3 66.6 1232.2 68.2" stroke="#b6e276" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1163" cy="147.9" rx="20.2" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1153.5" cy="146.9" rx="24.1" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="1142.6" y="127.2" width="9.8" height="19.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M1147 81.2L1171 129.4H1122.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1147 61.5L1166.7 103.1H1127.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1147 48.4L1161.2 81.2H1132.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1147 52.8L1138.2 79.1M1147 68.1L1134.9 100.9" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1111.5" cy="157.5" rx="21.1" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1104.5" cy="156.5" rx="21.4" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M1094.6 156.5L1096.3 131.8H1104.5L1106.2 156.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="1088" cy="120.2" r="14.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1111.1" cy="118.6" r="15.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1099.6" cy="105.4" r="18.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M1088 103.7Q1094.6 93.8 1106.2 95.5" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1221.4" cy="158.3" rx="15.8" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1213.9" cy="157.3" rx="18.8" ry="4.3" fill="rgba(20,30,40,.35)"/><rect x="1205.4" y="141.9" width="7.7" height="15.4" fill="#6b4524" stroke="#2b1a10" stroke-width="2.1"/><path d="M1208.8 106L1227.6 143.6H1189.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1208.8 90.6L1224.2 123.1H1193.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1208.8 80.3L1219.9 106H1197.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1208.8 83.7L1201.9 104.3M1208.8 95.7L1199.4 121.4" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1199.3" cy="185.5" rx="16.5" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1191.5" cy="184.5" rx="19.6" ry="4.5" fill="rgba(20,30,40,.35)"/><rect x="1182.6" y="168.4" width="8" height="16.1" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M1186.1 130.9L1205.8 170.2H1166.5Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1186.1 114.8L1202.2 148.8H1170.1Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1186.1 104.1L1197.7 130.9H1174.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><path d="M1186.1 107.7L1179 129.1M1186.1 120.2L1176.3 147" stroke="#a6dc6a" stroke-width="2.7" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1242.3" cy="196.8" rx="23.6" ry="5.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1234.5" cy="195.8" rx="24" ry="5.1" fill="rgba(20,30,40,.35)"/><path d="M1223.4 195.8L1225.2 168.1H1234.5L1236.3 195.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><circle cx="1216" cy="155.2" r="16.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1241.9" cy="153.3" r="17.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1228.9" cy="138.6" r="20.3" fill="#58b24e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1216 136.7Q1223.4 125.6 1236.3 127.5" stroke="#b6e276" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1117.6" cy="200.6" rx="22.8" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1110" cy="199.6" rx="23.1" ry="4.9" fill="rgba(20,30,40,.35)"/><path d="M1099.3 199.6L1101.1 172.9H1110L1111.8 199.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1092.2" cy="160.5" r="16" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1117.1" cy="158.7" r="16.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1104.6" cy="144.5" r="19.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M1092.2 142.7Q1099.3 132 1111.8 133.8" stroke="#b6e276" stroke-width="4.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1211.2" cy="225.3" rx="14.7" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1204.3" cy="224.3" rx="17.5" ry="4" fill="rgba(20,30,40,.35)"/><rect x="1196.4" y="210" width="7.1" height="14.3" fill="#6b4524" stroke="#2b1a10" stroke-width="2"/><path d="M1199.5 176.7L1217 211.6H1182.1Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1199.5 162.4L1213.8 192.6H1185.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1199.5 152.9L1209.9 176.7H1189.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1199.5 156L1193.2 175.1M1199.5 167.2L1190.8 191" stroke="#a6dc6a" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1187.4" cy="253.1" rx="20.1" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1178" cy="252.1" rx="23.9" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="1167.1" y="232.5" width="9.8" height="19.6" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M1171.5 186.8L1195.4 234.7H1147.5Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1171.5 167.3L1191 208.6H1151.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1171.5 154.2L1185.6 186.8H1157.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1171.5 158.6L1162.8 184.7M1171.5 173.8L1159.5 206.4" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1139.7" cy="255.1" rx="24.1" ry="5.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1131.7" cy="254.1" rx="24.5" ry="5.2" fill="rgba(20,30,40,.35)"/><path d="M1120.4 254.1L1122.3 225.8H1131.7L1133.6 254.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><circle cx="1112.9" cy="212.7" r="16.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1139.2" cy="210.8" r="17.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1126" cy="195.7" r="20.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1112.9 193.8Q1120.4 182.5 1133.6 184.4" stroke="#b6e276" stroke-width="4.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1242.9" cy="260.6" rx="20.3" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1233.4" cy="259.6" rx="24.1" ry="5.5" fill="rgba(20,30,40,.35)"/><rect x="1222.4" y="239.9" width="9.9" height="19.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M1226.8 193.8L1250.9 242.1H1202.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1226.8 174.1L1246.6 215.8H1207.1Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1226.8 160.9L1241.1 193.8H1212.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M1226.8 165.3L1218.1 191.6M1226.8 180.7L1214.8 213.6" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1208.2" cy="294.8" rx="23.8" ry="5.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1200.2" cy="293.8" rx="24.2" ry="5.1" fill="rgba(20,30,40,.35)"/><path d="M1189.1 293.8L1190.9 265.9H1200.2L1202.1 293.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><circle cx="1181.6" cy="252.9" r="16.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1207.7" cy="251" r="17.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1194.6" cy="236.1" r="20.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1181.6 234.3Q1189.1 223.1 1202.1 225" stroke="#b6e276" stroke-width="4.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1155.9" cy="295.6" rx="19" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1149.5" cy="294.6" rx="19.3" ry="4.1" fill="rgba(20,30,40,.35)"/><path d="M1140.6 294.6L1142.1 272.3H1149.5L1151 294.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="1134.7" cy="261.9" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1155.5" cy="260.4" r="14.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1145.1" cy="248.5" r="16.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1134.7 247.1Q1140.6 238.1 1151 239.6" stroke="#b6e276" stroke-width="3.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1117.3" cy="309.7" rx="20.7" ry="4.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1110.5" cy="308.7" rx="21" ry="4.4" fill="rgba(20,30,40,.35)"/><path d="M1100.8 308.7L1102.4 284.5H1110.5L1112.1 308.7Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="1094.3" cy="273.2" r="14.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1116.9" cy="271.6" r="15.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1105.6" cy="258.7" r="17.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M1094.3 257Q1100.8 247.4 1112.1 249" stroke="#b6e276" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1245" cy="316.2" rx="25.7" ry="6.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1236.5" cy="315.2" rx="26.1" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M1224.4 315.2L1226.4 285.1H1236.5L1238.5 315.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="1216.4" cy="271" r="18.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1244.5" cy="269" r="19.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1230.5" cy="252.9" r="22.1" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M1216.4 250.9Q1224.4 238.9 1238.5 240.9" stroke="#b6e276" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1193.1" cy="328.3" rx="18.5" ry="4.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1186.9" cy="327.3" rx="18.8" ry="4" fill="rgba(20,30,40,.35)"/><path d="M1178.2 327.3L1179.7 305.7H1186.9L1188.4 327.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="1172.5" cy="295.5" r="13" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1192.7" cy="294.1" r="13.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1182.6" cy="282.5" r="15.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1172.5 281.1Q1178.2 272.4 1188.4 273.8" stroke="#b6e276" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1125.2" cy="339.5" rx="19.3" ry="4.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1118.7" cy="338.5" rx="19.6" ry="4.2" fill="rgba(20,30,40,.35)"/><path d="M1109.7 338.5L1111.2 315.9H1118.7L1120.3 338.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><circle cx="1103.6" cy="305.3" r="13.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1124.8" cy="303.8" r="14.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1114.2" cy="291.7" r="16.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1103.6 290.2Q1109.7 281.1 1120.3 282.6" stroke="#b6e276" stroke-width="3.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1226.8" cy="345.1" rx="24" ry="5.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1218.8" cy="344.1" rx="24.3" ry="5.1" fill="rgba(20,30,40,.35)"/><path d="M1207.6 344.1L1209.4 316.1H1218.8L1220.7 344.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><circle cx="1200.1" cy="303" r="16.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1226.3" cy="301.1" r="17.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1213.2" cy="286.1" r="20.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1200.1 284.3Q1207.6 273 1220.7 274.9" stroke="#b6e276" stroke-width="4.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-109.8" cy="347.4" rx="18.3" ry="4.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-116" cy="346.4" rx="18.6" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M-124.5 346.4L-123.1 324.9H-116L-114.5 346.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="-130.3" cy="314.9" r="12.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-110.2" cy="313.4" r="13.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-120.2" cy="302" r="15.8" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-130.3 300.6Q-124.5 292 -114.5 293.4" stroke="#b6e276" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-162.9" cy="348.9" rx="14.1" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-169.6" cy="347.9" rx="16.8" ry="3.8" fill="rgba(20,30,40,.35)"/><rect x="-177.2" y="334.1" width="6.9" height="13.8" fill="#6b4524" stroke="#2b1a10" stroke-width="1.9"/><path d="M-174.1 302L-157.3 335.6H-190.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-174.1 288.3L-160.4 317.3H-187.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-174.1 279.1L-164.2 302H-184.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-174.1 282.2L-180.3 300.5M-174.1 292.9L-182.5 315.8" stroke="#a6dc6a" stroke-width="2.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-9.8" cy="348.9" rx="20.9" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-16.8" cy="347.9" rx="21.2" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M-26.6 347.9L-24.9 323.5H-16.8L-15.2 347.9Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-33.1" cy="312.1" r="14.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-10.3" cy="310.5" r="15.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-21.7" cy="297.4" r="17.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-33.1 295.8Q-26.6 286 -15.2 287.7" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-212" cy="352.1" rx="13.7" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-218.5" cy="351.1" rx="16.3" ry="3.7" fill="rgba(20,30,40,.35)"/><rect x="-225.9" y="337.7" width="6.7" height="13.4" fill="#6b4524" stroke="#2b1a10" stroke-width="1.9"/><path d="M-222.9 306.5L-206.6 339.2H-239.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-222.9 293.2L-209.5 321.4H-236.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-222.9 284.3L-213.3 306.5H-232.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><path d="M-222.9 287.2L-228.8 305.1M-222.9 297.6L-231.1 319.9" stroke="#a6dc6a" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-314.8" cy="356.3" rx="22.9" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-322.4" cy="355.3" rx="23.2" ry="4.9" fill="rgba(20,30,40,.35)"/><path d="M-333.1 355.3L-331.4 328.5H-322.4L-320.7 355.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="-340.3" cy="316" r="16.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-315.3" cy="314.2" r="17" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-327.8" cy="300" r="19.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-340.3 298.2Q-333.1 287.5 -320.7 289.2" stroke="#b6e276" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-279.7" cy="360" rx="17.9" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-285.6" cy="359" rx="18.2" ry="3.8" fill="rgba(20,30,40,.35)"/><path d="M-294 359L-292.6 338H-285.6L-284.2 359Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="-299.6" cy="328.2" r="12.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-280.1" cy="326.8" r="13.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-289.8" cy="315.7" r="15.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-299.6 314.3Q-294 305.9 -284.2 307.3" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-55.6" cy="366.4" rx="20.8" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-65.4" cy="365.4" rx="24.8" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="-76.7" y="345.1" width="10.1" height="20.3" fill="#6b4524" stroke="#2b1a10" stroke-width="2.8"/><path d="M-72.2 297.8L-47.4 347.3H-96.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-72.2 277.6L-51.9 320.3H-92.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-72.2 264L-57.6 297.8H-86.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M-72.2 268.6L-81.2 295.6M-72.2 284.3L-84.6 318.1" stroke="#a6dc6a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1170.6" cy="368.7" rx="20.7" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1160.8" cy="367.7" rx="24.7" ry="5.6" fill="rgba(20,30,40,.35)"/><rect x="1149.6" y="347.6" width="10.1" height="20.2" fill="#6b4524" stroke="#2b1a10" stroke-width="2.8"/><path d="M1154.1 300.5L1178.8 349.8H1129.4Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M1154.1 280.3L1174.3 322.9H1133.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M1154.1 266.8L1168.7 300.5H1139.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M1154.1 271.3L1145.1 298.2M1154.1 287L1141.8 320.6" stroke="#a6dc6a" stroke-width="3.4" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1120.2" cy="370" rx="22.9" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1112.6" cy="369" rx="23.2" ry="4.9" fill="rgba(20,30,40,.35)"/><path d="M1101.8 369L1103.6 342.2H1112.6L1114.3 369Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1094.7" cy="329.7" r="16.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1119.7" cy="328" r="17" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1107.2" cy="313.7" r="19.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M1094.7 311.9Q1101.8 301.2 1114.3 302.9" stroke="#b6e276" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1247.2" cy="371.1" rx="15.9" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1239.7" cy="370.1" rx="19" ry="4.3" fill="rgba(20,30,40,.35)"/><rect x="1231.1" y="354.6" width="7.8" height="15.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M1234.5 318.4L1253.5 356.3H1215.5Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1234.5 302.8L1250.1 335.6H1219Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1234.5 292.5L1245.7 318.4H1223.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1234.5 295.9L1227.6 316.6M1234.5 308L1225 333.9" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="28.4" cy="383.2" rx="20" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="19" cy="382.2" rx="23.8" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="8.2" y="362.7" width="9.8" height="19.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M12.5 317.2L36.4 364.8H-11.3Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M12.5 297.7L32 338.8H-7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M12.5 284.7L26.6 317.2H-1.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.3" stroke-linejoin="round"/><path d="M12.5 289L3.9 315M12.5 304.2L0.6 336.7" stroke="#a6dc6a" stroke-width="3.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-309.4" cy="383.8" rx="24.8" ry="5.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-317.7" cy="382.8" rx="25.2" ry="5.3" fill="rgba(20,30,40,.35)"/><path d="M-329.3 382.8L-327.4 353.8H-317.7L-315.7 382.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="-337" cy="340.2" r="17.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-309.9" cy="338.3" r="18.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="-323.5" cy="322.8" r="21.3" fill="#58b24e" stroke="#2b1a10" stroke-width="2.9"/><path d="M-337 320.9Q-329.3 309.3 -315.7 311.2" stroke="#b6e276" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1215.3" cy="386.1" rx="25.2" ry="6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1206.9" cy="385.1" rx="25.6" ry="5.4" fill="rgba(20,30,40,.35)"/><path d="M1195.1 385.1L1197 355.5H1206.9L1208.8 385.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="1187.2" cy="341.8" r="17.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1214.8" cy="339.8" r="18.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1201" cy="324" r="21.7" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M1187.2 322.1Q1195.1 310.3 1208.8 312.2" stroke="#b6e276" stroke-width="4.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-135" cy="392.9" rx="20.9" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-142" cy="391.9" rx="21.2" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M-151.7 391.9L-150.1 367.5H-142L-140.3 391.9Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-158.3" cy="356.1" r="14.7" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-135.4" cy="354.4" r="15.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-146.8" cy="341.4" r="17.9" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.4"/><path d="M-158.3 339.8Q-151.7 330 -140.3 331.6" stroke="#ffe3ec" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-218.4" cy="398.1" rx="21.1" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-225.5" cy="397.1" rx="21.4" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M-235.3 397.1L-233.7 372.4H-225.5L-223.8 397.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-241.9" cy="360.9" r="14.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-218.9" cy="359.2" r="15.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-230.4" cy="346" r="18.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-241.9 344.4Q-235.3 334.5 -223.8 336.2" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1137.7" cy="400.3" rx="24.6" ry="5.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1129.5" cy="399.3" rx="25" ry="5.3" fill="rgba(20,30,40,.35)"/><path d="M1117.9 399.3L1119.9 370.4H1129.5L1131.4 399.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><circle cx="1110.2" cy="357" r="17.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="1137.2" cy="355.1" r="18.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.9"/><circle cx="1123.7" cy="339.7" r="21.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.9"/><path d="M1110.2 337.7Q1117.9 326.2 1131.4 328.1" stroke="#b6e276" stroke-width="4.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-285.1" cy="408.3" rx="21" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-292.1" cy="407.3" rx="21.3" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M-301.9 407.3L-300.3 382.8H-292.1L-290.4 407.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-308.5" cy="371.3" r="14.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-285.5" cy="369.7" r="15.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-297" cy="356.6" r="18" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-308.5 354.9Q-301.9 345.1 -290.4 346.7" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1237.4" cy="410.5" rx="19.2" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1228.3" cy="409.5" rx="22.9" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="1217.9" y="390.7" width="9.4" height="18.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.6"/><path d="M1222.1 347L1245 392.8H1199.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1222.1 328.2L1240.8 367.8H1203.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1222.1 315.7L1235.6 347H1208.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1222.1 319.9L1213.8 344.9M1222.1 334.5L1210.6 365.7" stroke="#a6dc6a" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-173.4" cy="411" rx="15.4" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-180.6" cy="410" rx="18.3" ry="4.2" fill="rgba(20,30,40,.35)"/><rect x="-188.9" y="395" width="7.5" height="15" fill="#6b4524" stroke="#2b1a10" stroke-width="2.1"/><path d="M-185.6 360L-167.3 396.7H-203.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-185.6 345.1L-170.6 376.7H-200.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-185.6 335.1L-174.8 360H-196.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M-185.6 338.4L-192.3 358.4M-185.6 350.1L-194.8 375" stroke="#a6dc6a" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-43.5" cy="411.1" rx="18.2" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-49.6" cy="410.1" rx="18.4" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M-58.1 410.1L-56.7 388.8H-49.6L-48.2 410.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="-63.8" cy="378.9" r="12.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-43.9" cy="377.5" r="13.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-53.8" cy="366.1" r="15.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-63.8 364.7Q-58.1 356.2 -48.2 357.6" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-90.4" cy="413.2" rx="22.1" ry="5.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-97.8" cy="412.2" rx="22.4" ry="4.7" fill="rgba(20,30,40,.35)"/><path d="M-108.2 412.2L-106.4 386.3H-97.8L-96.1 412.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><circle cx="-115.1" cy="374.3" r="15.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="-90.9" cy="372.5" r="16.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.6"/><circle cx="-103" cy="358.7" r="19" fill="#58b24e" stroke="#2b1a10" stroke-width="2.6"/><path d="M-115.1 357Q-108.2 346.7 -96.1 348.4" stroke="#b6e276" stroke-width="4.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-6.1" cy="425.6" rx="20.1" ry="4.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-12.8" cy="424.6" rx="20.4" ry="4.3" fill="rgba(20,30,40,.35)"/><path d="M-22.3 424.6L-20.7 401.1H-12.8L-11.3 424.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><circle cx="-28.6" cy="390.1" r="14.1" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-6.6" cy="388.5" r="14.9" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-17.6" cy="375.9" r="17.3" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.4"/><path d="M-28.6 374.4Q-22.3 364.9 -11.3 366.5" stroke="#ffffff" stroke-width="3.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1174.2" cy="431.6" rx="18.2" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1165.7" cy="430.6" rx="21.7" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="1155.8" y="412.9" width="8.9" height="17.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M1159.8 371.5L1181.4 414.8H1138.1Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M1159.8 353.8L1177.5 391.2H1142Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M1159.8 341.9L1172.6 371.5H1147Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M1159.8 345.9L1151.9 369.5M1159.8 359.7L1148.9 389.2" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-229.6" cy="432.8" rx="19" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-235.9" cy="431.8" rx="19.3" ry="4.1" fill="rgba(20,30,40,.35)"/><path d="M-244.8 431.8L-243.3 409.6H-235.9L-234.4 431.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="-250.7" cy="399.2" r="13.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-230" cy="397.7" r="14.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-240.3" cy="385.9" r="16.3" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-250.7 384.4Q-244.8 375.5 -234.4 377" stroke="#b6e276" stroke-width="3.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1115.8" cy="436.1" rx="19.2" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1106.8" cy="435.1" rx="22.9" ry="5.2" fill="rgba(20,30,40,.35)"/><rect x="1096.4" y="416.4" width="9.4" height="18.7" fill="#6b4524" stroke="#2b1a10" stroke-width="2.6"/><path d="M1100.5 372.8L1123.4 418.5H1077.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1100.5 354.1L1119.2 393.6H1081.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1100.5 341.6L1114 372.8H1087Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.1" stroke-linejoin="round"/><path d="M1100.5 345.7L1092.2 370.7M1100.5 360.3L1089.1 391.5" stroke="#a6dc6a" stroke-width="3.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-174.2" cy="438.3" rx="18.6" ry="4.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-183" cy="437.3" rx="22.2" ry="5" fill="rgba(20,30,40,.35)"/><rect x="-193.1" y="419.2" width="9.1" height="18.1" fill="#6b4524" stroke="#2b1a10" stroke-width="2.5"/><path d="M-189 376.9L-166.9 421.2H-211.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-189 358.7L-170.9 397H-207.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-189 346.6L-175.9 376.9H-202.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><path d="M-189 350.7L-197.1 374.9M-189 364.8L-200.1 395" stroke="#a6dc6a" stroke-width="3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-106.4" cy="439.2" rx="21.6" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-113.6" cy="438.2" rx="21.9" ry="4.6" fill="rgba(20,30,40,.35)"/><path d="M-123.7 438.2L-122 412.9H-113.6L-111.9 438.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-130.4" cy="401.1" r="15.2" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-106.8" cy="399.5" r="16" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-118.6" cy="386" r="18.5" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2.5"/><path d="M-130.4 384.3Q-123.7 374.2 -111.9 375.9" stroke="#ffffff" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-67.7" cy="441" rx="21" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-74.7" cy="440" rx="21.4" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M-84.6 440L-82.9 415.4H-74.7L-73.1 440Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-91.1" cy="403.9" r="14.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-68.1" cy="402.3" r="15.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="-79.6" cy="389.1" r="18.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M-91.1 387.5Q-84.6 377.6 -73.1 379.2" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1241.8" cy="453.8" rx="19.9" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1235.2" cy="452.8" rx="20.2" ry="4.3" fill="rgba(20,30,40,.35)"/><path d="M1225.9 452.8L1227.5 429.6H1235.2L1236.8 452.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><circle cx="1219.7" cy="418.7" r="14" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1241.4" cy="417.2" r="14.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1230.6" cy="404.8" r="17.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1219.7 403.2Q1225.9 393.9 1236.8 395.5" stroke="#b6e276" stroke-width="3.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1191.6" cy="456.4" rx="19.1" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1185.2" cy="455.4" rx="19.4" ry="4.1" fill="rgba(20,30,40,.35)"/><path d="M1176.3 455.4L1177.8 433.1H1185.2L1186.7 455.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="1170.3" cy="422.7" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1191.2" cy="421.2" r="14.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1180.8" cy="409.3" r="16.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1170.3 407.8Q1176.3 398.8 1186.7 400.3" stroke="#b6e276" stroke-width="3.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="33.5" cy="456.4" rx="21.1" ry="5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="26.5" cy="455.4" rx="21.4" ry="4.5" fill="rgba(20,30,40,.35)"/><path d="M16.6 455.4L18.2 430.7H26.5L28.1 455.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="10" cy="419.2" r="14.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="33.1" cy="417.5" r="15.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="21.5" cy="404.3" r="18.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M10 402.7Q16.6 392.8 28.1 394.4" stroke="#b6e276" stroke-width="4.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-275.2" cy="460.1" rx="20" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-284.6" cy="459.1" rx="23.8" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="-295.4" y="439.7" width="9.7" height="19.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M-291.1 394.2L-267.3 441.8H-314.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-291.1 374.7L-271.6 415.8H-310.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-291.1 361.7L-277 394.2H-305.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M-291.1 366.1L-299.7 392M-291.1 381.2L-303 413.7" stroke="#a6dc6a" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-7.5" cy="463.7" rx="18" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-16" cy="462.7" rx="21.4" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="-25.7" y="445.1" width="8.8" height="17.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.4"/><path d="M-21.8 404.2L-0.4 447.1H-43.3Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-21.8 386.7L-4.3 423.7H-39.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-21.8 375L-9.2 404.2H-34.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M-21.8 378.9L-29.6 402.3M-21.8 392.5L-32.5 421.7" stroke="#a6dc6a" stroke-width="2.9" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-90.7" cy="464.5" rx="23.5" ry="5.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-98.5" cy="463.5" rx="23.8" ry="5" fill="rgba(20,30,40,.35)"/><path d="M-109.5 463.5L-107.7 436H-98.5L-96.7 463.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="-116.9" cy="423.2" r="16.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-91.2" cy="421.4" r="17.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="-104" cy="406.7" r="20.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M-116.9 404.9Q-109.5 393.9 -96.7 395.7" stroke="#b6e276" stroke-width="4.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-158.3" cy="466.9" rx="15.9" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-165.8" cy="465.9" rx="19" ry="4.3" fill="rgba(20,30,40,.35)"/><rect x="-174.4" y="450.3" width="7.8" height="15.5" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M-171 414.1L-152 452.1H-189.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-171 398.6L-155.4 431.4H-186.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-171 388.2L-159.8 414.1H-182.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M-171 391.7L-177.9 412.4M-171 403.8L-180.5 429.6" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-200.6" cy="467" rx="25.6" ry="6.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-209.2" cy="466" rx="26" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M-221.2 466L-219.2 436H-209.2L-207.2 466Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="-229.2" cy="422" r="18" fill="#dfe9d0" stroke="#2b1a10" stroke-width="3"/><circle cx="-201.2" cy="420" r="19" fill="#dfe9d0" stroke="#2b1a10" stroke-width="3"/><circle cx="-215.2" cy="404" r="22" fill="#f3f7e9" stroke="#2b1a10" stroke-width="3"/><path d="M-229.2 402Q-221.2 390 -207.2 392" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1134" cy="483.2" rx="16.3" ry="4.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1126.3" cy="482.2" rx="19.3" ry="4.4" fill="rgba(20,30,40,.35)"/><rect x="1117.6" y="466.4" width="7.9" height="15.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.2"/><path d="M1121.1 429.5L1140.4 468.2H1101.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1121.1 413.6L1136.9 447H1105.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1121.1 403.1L1132.5 429.5H1109.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/><path d="M1121.1 406.6L1114 427.7M1121.1 418.9L1111.4 445.3" stroke="#a6dc6a" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1240.3" cy="495.6" rx="19.9" ry="5.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1231" cy="494.6" rx="23.7" ry="5.4" fill="rgba(20,30,40,.35)"/><rect x="1220.2" y="475.2" width="9.7" height="19.4" fill="#6b4524" stroke="#2b1a10" stroke-width="2.7"/><path d="M1224.5 430L1248.2 477.4H1200.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1224.5 410.7L1243.9 451.5H1205.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1224.5 397.8L1238.5 430H1210.5Z" fill="#59b254" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round"/><path d="M1224.5 402.1L1215.9 427.9M1224.5 417.1L1212.7 449.4" stroke="#a6dc6a" stroke-width="3.2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1189" cy="503.1" rx="20" ry="4.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1182.4" cy="502.1" rx="20.3" ry="4.3" fill="rgba(20,30,40,.35)"/><path d="M1173 502.1L1174.5 478.6H1182.4L1183.9 502.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><circle cx="1166.7" cy="467.6" r="14.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1188.6" cy="466.1" r="14.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1177.7" cy="453.6" r="17.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1166.7 452Q1173 442.6 1183.9 444.2" stroke="#b6e276" stroke-width="3.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1126.6" cy="527.7" rx="25.7" ry="6.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1118" cy="526.7" rx="26.1" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M1105.9 526.7L1108 496.5H1118L1120 526.7Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="1097.9" cy="482.5" r="18.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1126" cy="480.5" r="19.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1112" cy="464.4" r="22.1" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M1097.9 462.4Q1105.9 450.3 1120 452.3" stroke="#b6e276" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1179.7" cy="535.4" rx="24" ry="5.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1171.7" cy="534.4" rx="24.4" ry="5.2" fill="rgba(20,30,40,.35)"/><path d="M1160.5 534.4L1162.3 506.2H1171.7L1173.6 534.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/><circle cx="1153" cy="493.1" r="16.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1179.2" cy="491.2" r="17.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.8"/><circle cx="1166.1" cy="476.2" r="20.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.8"/><path d="M1153 474.4Q1160.5 463.1 1173.6 465" stroke="#b6e276" stroke-width="4.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1228.9" cy="538.7" rx="18.1" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1220.4" cy="537.7" rx="21.5" ry="4.9" fill="rgba(20,30,40,.35)"/><rect x="1210.6" y="520.1" width="8.8" height="17.6" fill="#6b4524" stroke="#2b1a10" stroke-width="2.4"/><path d="M1214.6 479L1236.1 522.1H1193Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1214.6 461.4L1232.2 498.6H1196.9Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1214.6 449.7L1227.3 479H1201.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.9" stroke-linejoin="round"/><path d="M1214.6 453.6L1206.7 477.1M1214.6 467.3L1203.8 496.6" stroke="#a6dc6a" stroke-width="2.9" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1236.2" cy="574.1" rx="19.9" ry="4.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1229.6" cy="573.1" rx="20.2" ry="4.3" fill="rgba(20,30,40,.35)"/><path d="M1220.2 573.1L1221.8 549.8H1229.6L1231.1 573.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><circle cx="1214" cy="538.9" r="14" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1235.8" cy="537.3" r="14.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1224.9" cy="524.9" r="17.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1214 523.3Q1220.2 514 1231.1 515.6" stroke="#b6e276" stroke-width="3.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1195" cy="577.1" rx="15.2" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1187.9" cy="576.1" rx="18" ry="4.1" fill="rgba(20,30,40,.35)"/><rect x="1179.7" y="561.4" width="7.4" height="14.8" fill="#6b4524" stroke="#2b1a10" stroke-width="2.1"/><path d="M1183 526.9L1201 563H1165Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1183 512.2L1197.8 543.3H1168.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1183 502.3L1193.7 526.9H1172.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><path d="M1183 505.6L1176.4 525.3M1183 517.1L1174 541.7" stroke="#a6dc6a" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1134.2" cy="578" rx="18.1" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1128.2" cy="577" rx="18.4" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M1119.7 577L1121.1 555.8H1128.2L1129.6 577Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="1114.1" cy="545.9" r="12.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1133.9" cy="544.5" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1124" cy="533.2" r="15.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M1114.1 531.8Q1119.7 523.3 1129.6 524.7" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1176.3" cy="604.1" rx="25.2" ry="6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1167.9" cy="603.1" rx="25.6" ry="5.4" fill="rgba(20,30,40,.35)"/><path d="M1156 603.1L1158 573.5H1167.9L1169.8 603.1Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="1148.2" cy="559.7" r="17.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1175.7" cy="557.7" r="18.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="3"/><circle cx="1161.9" cy="541.9" r="21.7" fill="#58b24e" stroke="#2b1a10" stroke-width="3"/><path d="M1148.2 540Q1156 528.1 1169.8 530.1" stroke="#b6e276" stroke-width="4.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1130.5" cy="604.2" rx="22.8" ry="5.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1122.9" cy="603.2" rx="23.2" ry="4.9" fill="rgba(20,30,40,.35)"/><path d="M1112.2 603.2L1114 576.5H1122.9L1124.7 603.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.7" stroke-linejoin="round"/><circle cx="1105.1" cy="564" r="16" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1130" cy="562.2" r="16.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.7"/><circle cx="1117.5" cy="548" r="19.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.7"/><path d="M1105.1 546.2Q1112.2 535.5 1124.7 537.3" stroke="#b6e276" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1244.5" cy="613.5" rx="18.9" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1238.2" cy="612.5" rx="19.2" ry="4.1" fill="rgba(20,30,40,.35)"/><path d="M1229.4 612.5L1230.9 590.3H1238.2L1239.7 612.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="1223.5" cy="580" r="13.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1244.1" cy="578.5" r="14" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1233.8" cy="566.7" r="16.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1223.5 565.2Q1229.4 556.4 1239.7 557.9" stroke="#b6e276" stroke-width="3.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1218.1" cy="636.4" rx="18" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1212.1" cy="635.4" rx="18.3" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M1203.7 635.4L1205.1 614.3H1212.1L1213.5 635.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="1198" cy="604.4" r="12.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1217.7" cy="603" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1207.9" cy="591.7" r="15.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M1198 590.3Q1203.7 581.9 1213.5 583.3" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1144.7" cy="638.8" rx="21.7" ry="5.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1137.5" cy="637.8" rx="22" ry="4.7" fill="rgba(20,30,40,.35)"/><path d="M1127.3 637.8L1129 612.4H1137.5L1139.2 637.8Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/><circle cx="1120.5" cy="600.5" r="15.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1144.2" cy="598.8" r="16.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="1132.4" cy="585.3" r="18.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M1120.5 583.6Q1127.3 573.4 1139.2 575.1" stroke="#b6e276" stroke-width="4.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-192.8" cy="657.3" rx="17.9" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-198.7" cy="656.3" rx="18.1" ry="3.8" fill="rgba(20,30,40,.35)"/><path d="M-207.1 656.3L-205.7 635.4H-198.7L-197.3 656.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="-212.7" cy="625.6" r="12.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-193.1" cy="624.2" r="13.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-202.9" cy="613.1" r="15.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-212.7 611.7Q-207.1 603.3 -197.3 604.7" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="711.7" cy="658.4" rx="17.3" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="705.9" cy="657.4" rx="17.6" ry="3.7" fill="rgba(20,30,40,.35)"/><path d="M697.8 657.4L699.2 637.1H705.9L707.3 657.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><circle cx="692.4" cy="627.6" r="12.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="711.4" cy="626.2" r="12.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="701.9" cy="615.4" r="14.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2"/><path d="M692.4 614Q697.8 605.9 707.3 607.3" stroke="#b6e276" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-159.8" cy="658.7" rx="12.9" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-165.9" cy="657.7" rx="15.4" ry="3.5" fill="rgba(20,30,40,.35)"/><rect x="-172.9" y="645.1" width="6.3" height="12.6" fill="#6b4524" stroke="#2b1a10" stroke-width="1.8"/><path d="M-170.1 615.7L-154.7 646.5H-185.5Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-170.1 603L-157.5 629.7H-182.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-170.1 594.6L-161 615.7H-179.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-170.1 597.4L-175.7 614.3M-170.1 607.3L-177.8 628.3" stroke="#a6dc6a" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="436.3" cy="659.4" rx="15.7" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="431.1" cy="658.4" rx="15.9" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M423.7 658.4L425 640H431.1L432.3 658.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="418.8" cy="631.5" r="11" fill="#dfe9d0" stroke="#2b1a10" stroke-width="1.8"/><circle cx="436" cy="630.2" r="11.6" fill="#dfe9d0" stroke="#2b1a10" stroke-width="1.8"/><circle cx="427.4" cy="620.4" r="13.5" fill="#f3f7e9" stroke="#2b1a10" stroke-width="1.8"/><path d="M418.8 619.2Q423.7 611.9 432.3 613.1" stroke="#ffffff" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="575.6" cy="659.5" rx="17.4" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="569.8" cy="658.5" rx="17.7" ry="3.7" fill="rgba(20,30,40,.35)"/><path d="M561.6 658.5L563 638.1H569.8L571.1 658.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><circle cx="556.2" cy="628.6" r="12.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="575.2" cy="627.2" r="12.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="565.7" cy="616.4" r="15" fill="#58b24e" stroke="#2b1a10" stroke-width="2"/><path d="M556.2 615Q561.6 606.9 571.1 608.2" stroke="#b6e276" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="221.6" cy="659.7" rx="12.5" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="215.7" cy="658.7" rx="14.8" ry="3.4" fill="rgba(20,30,40,.35)"/><rect x="208.9" y="646.6" width="6.1" height="12.1" fill="#6b4524" stroke="#2b1a10" stroke-width="1.7"/><path d="M211.6 618.3L226.5 647.9H196.8Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M211.6 606.1L223.8 631.8H199.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M211.6 598L220.4 618.3H202.9Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M211.6 600.7L206.2 616.9M211.6 610.2L204.2 630.4" stroke="#a6dc6a" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="666.1" cy="660.2" rx="18.1" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="660" cy="659.2" rx="18.4" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M651.6 659.2L653 638H660L661.5 659.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="645.9" cy="628.2" r="12.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="665.7" cy="626.7" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="655.8" cy="615.4" r="15.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M645.9 614Q651.6 605.5 661.5 607" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-324" cy="660.6" rx="12.7" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-330" cy="659.6" rx="15.1" ry="3.4" fill="rgba(20,30,40,.35)"/><rect x="-336.9" y="647.2" width="6.2" height="12.3" fill="#6b4524" stroke="#2b1a10" stroke-width="1.7"/><path d="M-334.1 618.4L-319 648.6H-349.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-334.1 606.1L-321.8 632.1H-346.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-334.1 597.8L-325.2 618.4H-343Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-334.1 600.6L-339.6 617M-334.1 610.2L-341.7 630.8" stroke="#a6dc6a" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="172.9" cy="661" rx="15.8" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="167.6" cy="660" rx="16" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M160.2 660L161.4 641.5H167.6L168.9 660Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="155.3" cy="632.8" r="11.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.9"/><circle cx="172.6" cy="631.6" r="11.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.9"/><circle cx="163.9" cy="621.7" r="13.6" fill="#58b24e" stroke="#2b1a10" stroke-width="1.9"/><path d="M155.3 620.5Q160.2 613.1 168.9 614.3" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-278.1" cy="661.3" rx="15.9" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-283.4" cy="660.3" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M-290.8 660.3L-289.6 641.7H-283.4L-282.1 660.3Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="-295.7" cy="633" r="11.1" fill="#dfe9d0" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-278.4" cy="631.8" r="11.8" fill="#dfe9d0" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-287.1" cy="621.9" r="13.6" fill="#f3f7e9" stroke="#2b1a10" stroke-width="1.9"/><path d="M-295.7 620.7Q-290.8 613.2 -282.1 614.5" stroke="#ffffff" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="488.1" cy="661.4" rx="14.1" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="481.5" cy="660.4" rx="16.7" ry="3.8" fill="rgba(20,30,40,.35)"/><rect x="473.9" y="646.7" width="6.8" height="13.7" fill="#6b4524" stroke="#2b1a10" stroke-width="1.9"/><path d="M476.9 614.7L493.6 648.2H460.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M476.9 601L490.6 629.9H463.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M476.9 591.9L486.8 614.7H467Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M476.9 594.9L470.8 613.2M476.9 605.6L468.5 628.4" stroke="#a6dc6a" stroke-width="2.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1243.6" cy="662.2" rx="15.9" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1238.3" cy="661.2" rx="16.1" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M1230.8 661.2L1232.1 642.5H1238.3L1239.5 661.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="1225.9" cy="633.9" r="11.2" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="1243.2" cy="632.6" r="11.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="1234.5" cy="622.7" r="13.7" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.9"/><path d="M1225.9 621.4Q1230.8 614 1239.5 615.2" stroke="#ffe3ec" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1107.9" cy="662.2" rx="14.9" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1102.9" cy="661.2" rx="15.2" ry="3.2" fill="rgba(20,30,40,.35)"/><path d="M1095.9 661.2L1097.1 643.7H1102.9L1104.1 661.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="1091.3" cy="635.5" r="10.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="1107.6" cy="634.4" r="11.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="1099.4" cy="625" r="12.8" fill="#58b24e" stroke="#2b1a10" stroke-width="1.8"/><path d="M1091.3 623.9Q1095.9 616.9 1104.1 618" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-235.3" cy="662.4" rx="13.2" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-241.5" cy="661.4" rx="15.7" ry="3.6" fill="rgba(20,30,40,.35)"/><rect x="-248.6" y="648.5" width="6.4" height="12.8" fill="#6b4524" stroke="#2b1a10" stroke-width="1.8"/><path d="M-245.8 618.6L-230.1 650H-261.4Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-245.8 605.8L-232.9 632.9H-258.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-245.8 597.3L-236.5 618.6H-255Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M-245.8 600.1L-251.5 617.2M-245.8 610.1L-253.6 631.5" stroke="#a6dc6a" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="754.5" cy="662.5" rx="12.4" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="748.7" cy="661.5" rx="14.8" ry="3.4" fill="rgba(20,30,40,.35)"/><rect x="741.9" y="649.4" width="6" height="12.1" fill="#6b4524" stroke="#2b1a10" stroke-width="1.7"/><path d="M744.6 621.2L759.4 650.7H729.9Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M744.6 609.1L756.7 634.6H732.5Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M744.6 601.1L753.3 621.2H735.9Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M744.6 603.8L739.3 619.9M744.6 613.2L737.2 633.3" stroke="#a6dc6a" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="615.7" cy="663.9" rx="18.1" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="609.7" cy="662.9" rx="18.4" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M601.2 662.9L602.6 641.7H609.7L611.1 662.9Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="595.6" cy="631.8" r="12.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="615.3" cy="630.4" r="13.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="605.4" cy="619.1" r="15.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M595.6 617.7Q601.2 609.2 611.1 610.6" stroke="#b6e276" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1208" cy="665.1" rx="12" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1202.4" cy="664.1" rx="14.3" ry="3.3" fill="rgba(20,30,40,.35)"/><rect x="1195.9" y="652.4" width="5.9" height="11.7" fill="#6b4524" stroke="#2b1a10" stroke-width="1.6"/><path d="M1198.5 625L1212.8 653.7H1184.2Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1198.5 613.3L1210.2 638H1186.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1198.5 605.5L1206.9 625H1190Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1198.5 608.1L1193.3 623.7M1198.5 617.2L1191.3 636.7" stroke="#a6dc6a" stroke-width="2" stroke-linecap="round" opacity=".8"/>
<ellipse cx="357" cy="665.1" rx="13.2" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="350.8" cy="664.1" rx="15.7" ry="3.6" fill="rgba(20,30,40,.35)"/><rect x="343.6" y="651.2" width="6.4" height="12.8" fill="#6b4524" stroke="#2b1a10" stroke-width="1.8"/><path d="M346.5 621.2L362.2 652.6H330.8Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M346.5 608.4L359.3 635.5H333.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M346.5 599.8L355.8 621.2H337.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><path d="M346.5 602.7L340.8 619.8M346.5 612.7L338.6 634.1" stroke="#a6dc6a" stroke-width="2.1" stroke-linecap="round" opacity=".8"/>
<ellipse cx="532.5" cy="665.3" rx="11.5" ry="3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="527.1" cy="664.3" rx="13.6" ry="3.1" fill="rgba(20,30,40,.35)"/><rect x="520.9" y="653.1" width="5.6" height="11.2" fill="#6b4524" stroke="#2b1a10" stroke-width="1.6"/><path d="M523.4 627.1L537.1 654.4H509.8Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M523.4 615.9L534.6 639.5H512.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M523.4 608.5L531.5 627.1H515.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M523.4 611L518.5 625.8M523.4 619.6L516.6 638.2" stroke="#a6dc6a" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>
<ellipse cx="18.7" cy="666.6" rx="15.1" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="13.7" cy="665.6" rx="15.3" ry="3.2" fill="rgba(20,30,40,.35)"/><path d="M6.6 665.6L7.8 648H13.7L14.9 665.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="1.9" cy="639.7" r="10.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="18.4" cy="638.6" r="11.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="10.2" cy="629.2" r="12.9" fill="#58b24e" stroke="#2b1a10" stroke-width="1.8"/><path d="M1.9 628Q6.6 620.9 14.9 622.1" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="123.1" cy="666.9" rx="15.6" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="117.9" cy="665.9" rx="15.9" ry="3.4" fill="rgba(20,30,40,.35)"/><path d="M110.6 665.9L111.8 647.6H117.9L119.1 665.9Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="105.7" cy="639" r="11" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.8"/><circle cx="122.8" cy="637.8" r="11.6" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.8"/><circle cx="114.2" cy="628" r="13.4" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.8"/><path d="M105.7 626.8Q110.6 619.5 119.1 620.7" stroke="#ffe3ec" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="263.4" cy="667.2" rx="16.4" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="258" cy="666.2" rx="16.7" ry="3.5" fill="rgba(20,30,40,.35)"/><path d="M250.3 666.2L251.6 646.9H258L259.3 666.2Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><circle cx="245.1" cy="638" r="11.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.9"/><circle cx="263.1" cy="636.7" r="12.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.9"/><circle cx="254.1" cy="626.4" r="14.1" fill="#58b24e" stroke="#2b1a10" stroke-width="1.9"/><path d="M245.1 625.1Q250.3 617.4 259.3 618.7" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="69.5" cy="667.4" rx="14" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="64.9" cy="666.4" rx="14.3" ry="3" fill="rgba(20,30,40,.35)"/><path d="M58.3 666.4L59.4 649.9H64.9L66 666.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><circle cx="53.9" cy="642.3" r="9.9" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.6"/><circle cx="69.2" cy="641.2" r="10.4" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.6"/><circle cx="61.6" cy="632.4" r="12.1" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.6"/><path d="M53.9 631.3Q58.3 624.7 66 625.8" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="315.2" cy="667.6" rx="15.4" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="310.1" cy="666.6" rx="15.7" ry="3.3" fill="rgba(20,30,40,.35)"/><path d="M302.8 666.6L304 648.5H310.1L311.3 666.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/><circle cx="298" cy="640.1" r="10.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="314.9" cy="638.9" r="11.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.8"/><circle cx="306.4" cy="629.2" r="13.3" fill="#58b24e" stroke="#2b1a10" stroke-width="1.8"/><path d="M298 628Q302.8 620.8 311.3 622" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-65.8" cy="668.3" rx="11.5" ry="3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-71.3" cy="667.3" rx="13.7" ry="3.1" fill="rgba(20,30,40,.35)"/><rect x="-77.5" y="656.1" width="5.6" height="11.2" fill="#6b4524" stroke="#2b1a10" stroke-width="1.6"/><path d="M-75 630L-61.3 657.3H-88.7Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-75 618.8L-63.8 642.4H-86.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-75 611.3L-66.9 630H-83.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="1.9" stroke-linejoin="round"/><path d="M-75 613.8L-80 628.7M-75 622.5L-81.8 641.2" stroke="#a6dc6a" stroke-width="1.9" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-104.5" cy="668.4" rx="16.9" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-110.1" cy="667.4" rx="17.2" ry="3.6" fill="rgba(20,30,40,.35)"/><path d="M-118.1 667.4L-116.7 647.6H-110.1L-108.8 667.4Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><circle cx="-123.3" cy="638.4" r="11.9" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2"/><circle cx="-104.8" cy="637" r="12.6" fill="#dfe9d0" stroke="#2b1a10" stroke-width="2"/><circle cx="-114.1" cy="626.5" r="14.5" fill="#f3f7e9" stroke="#2b1a10" stroke-width="2"/><path d="M-123.3 625.1Q-118.1 617.2 -108.8 618.5" stroke="#ffffff" stroke-width="3.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-25.4" cy="668.5" rx="18.2" ry="4.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-31.5" cy="667.5" rx="18.5" ry="3.9" fill="rgba(20,30,40,.35)"/><path d="M-40 667.5L-38.6 646.2H-31.5L-30.1 667.5Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.1" stroke-linejoin="round"/><circle cx="-45.7" cy="636.2" r="12.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-25.8" cy="634.8" r="13.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-35.7" cy="623.4" r="15.7" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.1"/><path d="M-45.7 622Q-40 613.4 -30.1 614.8" stroke="#ffe3ec" stroke-width="3.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="805.9" cy="668.6" rx="14.8" ry="3.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="800.9" cy="667.6" rx="15" ry="3.2" fill="rgba(20,30,40,.35)"/><path d="M794 667.6L795.1 650.3H800.9L802.1 667.6Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.7" stroke-linejoin="round"/><circle cx="789.4" cy="642.2" r="10.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.7"/><circle cx="805.5" cy="641.1" r="11" fill="#3f9a3f" stroke="#2b1a10" stroke-width="1.7"/><circle cx="797.5" cy="631.8" r="12.7" fill="#58b24e" stroke="#2b1a10" stroke-width="1.7"/><path d="M789.4 630.7Q794 623.7 802.1 624.9" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1162.7" cy="669.7" rx="17" ry="4.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1157" cy="668.7" rx="17.3" ry="3.7" fill="rgba(20,30,40,.35)"/><path d="M1149 668.7L1150.3 648.8H1157L1158.3 668.7Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><circle cx="1143.7" cy="639.5" r="12" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="1162.3" cy="638.2" r="12.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2"/><circle cx="1153" cy="627.5" r="14.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2"/><path d="M1143.7 626.2Q1149 618.2 1158.3 619.6" stroke="#b6e276" stroke-width="3.3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="390" cy="670.4" rx="14.3" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="383.3" cy="669.4" rx="17" ry="3.9" fill="rgba(20,30,40,.35)"/><rect x="375.5" y="655.5" width="7" height="13.9" fill="#6b4524" stroke="#2b1a10" stroke-width="1.9"/><path d="M378.6 623.1L395.6 657.1H361.6Z" fill="#2f7a3d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M378.6 609.1L392.5 638.5H364.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M378.6 599.9L388.7 623.1H368.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M378.6 603L372.4 621.5M378.6 613.8L370.1 637" stroke="#a6dc6a" stroke-width="2.3" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-245.6" cy="-6.5" rx="13.9" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-249.6" cy="-7.5" rx="15.9" ry="2.9" fill="rgba(20,30,40,.35)"/><circle cx="-258.3" cy="-15.4" r="9.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-241" cy="-15.4" r="10.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="-249.6" cy="-20.4" r="10.8" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M-256.9 -22.6Q-252.5 -27.7 -246 -26.9" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="978.7" cy="0.8" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M978.7 0.8Q965.9 -5.6 963.5 -18.4Q973.9 -13.6 978.7 0.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M978.7 0.8Q991.5 -5.6 993.9 -18.4Q983.5 -13.6 978.7 0.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M978.7 0.8Q970.7 -13.6 975.5 -24.8Q983.5 -13.6 978.7 0.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M978.7 -0.8Q977.1 -10.4 977.1 -20M977.1 -2.4Q969.1 -8.8 966.7 -15.2M980.3 -2.4Q988.3 -8.8 990.7 -15.2" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="825.5" cy="6.5" rx="15.8" ry="3.8" fill="rgba(40,86,40,.28)"/>
<ellipse cx="822.5" cy="5.5" rx="13.5" ry="3.2" fill="rgba(30,20,50,.3)"/><path d="M807.2 4.6L809.9 -6.2L818.9 -12.5L829.8 -9.8L834.3 0.1L831.6 5.5Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M810.8 -5.3L818.9 -10.7L820.7 -4.4L811.7 2.8Z" fill="#d6cdb8"/>
<ellipse cx="890.3" cy="7.2" rx="13" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="886.3" cy="6.2" rx="14.9" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="878.2" cy="-1.2" r="8.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="894.4" cy="-1.2" r="9.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="886.3" cy="-6" r="10.2" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M879.5 -8Q883.6 -12.7 889.7 -12.1" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="492" cy="10.9" rx="15.2" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="488" cy="9.9" rx="17.4" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="478.5" cy="1.3" r="10.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="497.5" cy="1.3" r="11.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="488" cy="-4.3" r="11.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M480.1 -6.6Q484.9 -12.2 492 -11.4" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1011.1" cy="15" rx="16.6" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1008.1" cy="14" rx="14.2" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M992 13L994.9 1.6L1004.3 -5L1015.7 -2.2L1020.5 8.3L1017.6 14Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M995.8 2.6L1004.3 -3.1L1006.2 3.5L996.7 11.1Z" fill="#d6cdb8"/>
<ellipse cx="-212.6" cy="16.4" rx="15.9" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-215.6" cy="15.4" rx="13.6" ry="3.2" fill="rgba(30,20,50,.3)"/><path d="M-231 14.5L-228.3 3.6L-219.2 -2.7L-208.3 -0L-203.8 10L-206.5 15.4Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-227.4 4.5L-219.2 -0.9L-217.4 5.4L-226.5 12.7Z" fill="#d6cdb8"/>
<ellipse cx="635.1" cy="19.8" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M635.1 19.8Q622.3 13.4 619.9 0.6Q630.3 5.4 635.1 19.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M635.1 19.8Q647.9 13.4 650.3 0.6Q639.9 5.4 635.1 19.8Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M635.1 19.8Q627.1 5.4 631.9 -5.8Q639.9 5.4 635.1 19.8Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M635.1 18.2Q633.5 8.6 633.5 -1M633.5 16.6Q625.5 10.2 623.1 3.8M636.7 16.6Q644.7 10.2 647.1 3.8" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="243.1" cy="28.7" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M243.1 28.7Q230.3 22.3 227.9 9.5Q238.3 14.3 243.1 28.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M243.1 28.7Q255.9 22.3 258.3 9.5Q247.9 14.3 243.1 28.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M243.1 28.7Q235.1 14.3 239.9 3.1Q247.9 14.3 243.1 28.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M243.1 27.1Q241.5 17.5 241.5 7.9M241.5 25.5Q233.5 19.1 231.1 12.7M244.7 25.5Q252.7 19.1 255.1 12.7" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1055.4" cy="29.9" rx="15" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1051.4" cy="28.9" rx="17.1" ry="3.1" fill="rgba(20,30,40,.35)"/><circle cx="1042" cy="20.3" r="10.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1060.7" cy="20.3" r="10.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1051.4" cy="14.9" r="11.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1043.6 12.5Q1048.2 7.1 1055.2 7.9" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-85.7" cy="30" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M-85.7 30Q-98.5 23.6 -100.9 10.8Q-90.5 15.6 -85.7 30Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-85.7 30Q-72.9 23.6 -70.5 10.8Q-80.9 15.6 -85.7 30Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-85.7 30Q-93.7 15.6 -88.9 4.4Q-80.9 15.6 -85.7 30Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-85.7 28.4Q-87.3 18.8 -87.3 9.2M-87.3 26.8Q-95.3 20.4 -97.7 14M-84.1 26.8Q-76.1 20.4 -73.7 14" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-205.2" cy="32.1" rx="13.2" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-209.2" cy="31.1" rx="15.1" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="-217.4" cy="23.6" r="8.9" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-201" cy="23.6" r="9.6" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-209.2" cy="18.8" r="10.3" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.1"/><path d="M-216 16.7Q-211.9 11.9 -205.7 12.6" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="337" cy="33.3" rx="13.7" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="333" cy="32.3" rx="15.6" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="324.4" cy="24.4" r="9.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="341.5" cy="24.4" r="10" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="333" cy="19.5" r="10.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M325.8 17.3Q330.1 12.4 336.5 13.1" stroke="#b6e276" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1212.9" cy="36" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1212.9 36Q1200.1 29.6 1197.7 16.8Q1208.1 21.6 1212.9 36Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1212.9 36Q1225.7 29.6 1228.1 16.8Q1217.7 21.6 1212.9 36Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1212.9 36Q1204.9 21.6 1209.7 10.4Q1217.7 21.6 1212.9 36Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1212.9 34.4Q1211.3 24.8 1211.3 15.2M1211.3 32.8Q1203.3 26.4 1200.9 20M1214.5 32.8Q1222.5 26.4 1224.9 20" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-213.6" cy="37.4" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M-213.6 37.4Q-226.4 31 -228.8 18.2Q-218.4 23 -213.6 37.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-213.6 37.4Q-200.8 31 -198.4 18.2Q-208.8 23 -213.6 37.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-213.6 37.4Q-221.6 23 -216.8 11.8Q-208.8 23 -213.6 37.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-213.6 35.8Q-215.2 26.2 -215.2 16.6M-215.2 34.2Q-223.2 27.8 -225.6 21.4M-212 34.2Q-204 27.8 -201.6 21.4" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="338.4" cy="40.4" rx="12.1" ry="2.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="334.4" cy="39.4" rx="13.9" ry="2.5" fill="rgba(20,30,40,.35)"/><circle cx="326.9" cy="32.5" r="8.2" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="342" cy="32.5" r="8.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="334.4" cy="28" r="9.5" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.9"/><path d="M328.1 26.1Q331.9 21.7 337.6 22.4" stroke="#ffe3ec" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-184.8" cy="42.7" rx="16.2" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-187.8" cy="41.7" rx="13.9" ry="3.2" fill="rgba(30,20,50,.3)"/><path d="M-203.6 40.8L-200.8 29.6L-191.5 23.1L-180.4 25.9L-175.8 36.1L-178.5 41.7Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-199.9 30.6L-191.5 25L-189.7 31.5L-198.9 38.9Z" fill="#d6cdb8"/>
<ellipse cx="934.4" cy="44.1" rx="16.1" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="930.4" cy="43.1" rx="18.4" ry="3.4" fill="rgba(20,30,40,.35)"/><circle cx="920.3" cy="33.9" r="10.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="940.4" cy="33.9" r="11.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.5"/><circle cx="930.4" cy="28.1" r="12.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.5"/><path d="M922 25.6Q927 19.7 934.6 20.5" stroke="#b6e276" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="839.5" cy="47.2" rx="14.9" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="835.5" cy="46.2" rx="17.1" ry="3.1" fill="rgba(20,30,40,.35)"/><circle cx="826.2" cy="37.6" r="10.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="844.8" cy="37.6" r="10.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="835.5" cy="32.2" r="11.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M827.8 29.9Q832.4 24.4 839.4 25.2" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="468.8" cy="47.2" rx="15" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="464.8" cy="46.2" rx="17.1" ry="3.1" fill="rgba(20,30,40,.35)"/><circle cx="455.5" cy="37.6" r="10.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="474.2" cy="37.6" r="10.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="464.8" cy="32.2" r="11.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M457 29.8Q461.7 24.4 468.7 25.2" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="713.7" cy="46.6" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M713.7 46.6Q700.9 40.2 698.5 27.4Q708.9 32.2 713.7 46.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M713.7 46.6Q726.5 40.2 728.9 27.4Q718.5 32.2 713.7 46.6Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M713.7 46.6Q705.7 32.2 710.5 21Q718.5 32.2 713.7 46.6Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M713.7 45Q712.1 35.4 712.1 25.8M712.1 43.4Q704.1 37 701.7 30.6M715.3 43.4Q723.3 37 725.7 30.6" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-59.8" cy="54.8" rx="13.5" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-63.8" cy="53.8" rx="15.4" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="-72.2" cy="46.1" r="9.1" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-55.4" cy="46.1" r="9.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-63.8" cy="41.2" r="10.5" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.1"/><path d="M-70.8 39.1Q-66.6 34.2 -60.3 34.9" stroke="#ffe3ec" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1161.8" cy="73.8" rx="12.9" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1157.8" cy="72.8" rx="14.8" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="1149.7" cy="65.5" r="8.7" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="1165.8" cy="65.5" r="9.4" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="1157.8" cy="60.8" r="10.1" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M1151.1 58.7Q1155.1 54 1161.1 54.7" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-281" cy="86" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M-281 86Q-293.8 79.6 -296.2 66.8Q-285.8 71.6 -281 86Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-281 86Q-268.2 79.6 -265.8 66.8Q-276.2 71.6 -281 86Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-281 86Q-289 71.6 -284.2 60.4Q-276.2 71.6 -281 86Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-281 84.4Q-282.6 74.8 -282.6 65.2M-282.6 82.8Q-290.6 76.4 -293 70M-279.4 82.8Q-271.4 76.4 -269 70" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1227.5" cy="95.2" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1227.5 95.2Q1214.7 88.8 1212.3 76Q1222.7 80.8 1227.5 95.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1227.5 95.2Q1240.3 88.8 1242.7 76Q1232.3 80.8 1227.5 95.2Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1227.5 95.2Q1219.5 80.8 1224.3 69.6Q1232.3 80.8 1227.5 95.2Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1227.5 93.6Q1225.9 84 1225.9 74.4M1225.9 92Q1217.9 85.6 1215.5 79.2M1229.1 92Q1237.1 85.6 1239.5 79.2" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1133" cy="152.7" rx="16.7" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1130" cy="151.7" rx="14.3" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M1113.8 150.8L1116.7 139.3L1126.2 132.7L1137.7 135.5L1142.4 146L1139.6 151.7Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1117.6 140.3L1126.2 134.6L1128.1 141.2L1118.6 148.9Z" fill="#d6cdb8"/>
<ellipse cx="1217.5" cy="206.7" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1217.5 206.7Q1204.7 200.3 1202.3 187.5Q1212.7 192.3 1217.5 206.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1217.5 206.7Q1230.3 200.3 1232.7 187.5Q1222.3 192.3 1217.5 206.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1217.5 206.7Q1209.5 192.3 1214.3 181.1Q1222.3 192.3 1217.5 206.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1217.5 205.1Q1215.9 195.5 1215.9 185.9M1215.9 203.5Q1207.9 197.1 1205.5 190.7M1219.1 203.5Q1227.1 197.1 1229.5 190.7" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-199.4" cy="211.7" rx="15.2" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-203.4" cy="210.7" rx="17.3" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="-212.8" cy="202" r="10.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-193.9" cy="202" r="11" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-203.4" cy="196.5" r="11.8" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-211.3 194.2Q-206.5 188.6 -199.4 189.4" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1143.1" cy="225.2" rx="13.8" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1139.1" cy="224.2" rx="15.7" ry="2.9" fill="rgba(20,30,40,.35)"/><circle cx="1130.5" cy="216.3" r="9.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1147.7" cy="216.3" r="10" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1139.1" cy="211.3" r="10.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M1131.9 209.2Q1136.2 204.2 1142.6 204.9" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1190" cy="229" rx="16.4" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1187" cy="228" rx="14.1" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M1171 227.1L1173.8 215.8L1183.2 209.3L1194.5 212.1L1199.2 222.4L1196.3 228Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M1174.8 216.8L1183.2 211.1L1185.1 217.7L1175.7 225.2Z" fill="#d6cdb8"/>
<ellipse cx="-66.9" cy="313.4" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M-66.9 313.4Q-79.7 307 -82.1 294.2Q-71.7 299 -66.9 313.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-66.9 313.4Q-54.1 307 -51.7 294.2Q-62.1 299 -66.9 313.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-66.9 313.4Q-74.9 299 -70.1 287.8Q-62.1 299 -66.9 313.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-66.9 311.8Q-68.5 302.2 -68.5 292.6M-68.5 310.2Q-76.5 303.8 -78.9 297.4M-65.3 310.2Q-57.3 303.8 -54.9 297.4" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-70.9" cy="327.7" rx="13.1" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-74.9" cy="326.7" rx="14.9" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="-83.1" cy="319.2" r="8.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-66.8" cy="319.2" r="9.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-74.9" cy="314.5" r="10.2" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M-81.7 312.4Q-77.6 307.7 -71.5 308.4" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-174.7" cy="327.9" rx="13.1" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-178.7" cy="326.9" rx="14.9" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="-186.8" cy="319.4" r="8.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-170.5" cy="319.4" r="9.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-178.7" cy="314.7" r="10.2" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M-185.5 312.6Q-181.4 307.9 -175.3 308.6" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1128.7" cy="329.6" rx="15.5" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1124.7" cy="328.6" rx="17.7" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="1115" cy="319.7" r="10.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1134.4" cy="319.7" r="11.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1124.7" cy="314.1" r="12.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M1116.7 311.7Q1121.5 306 1128.8 306.8" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1130.1" cy="335.3" rx="13.5" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1126.1" cy="334.3" rx="15.5" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="1117.6" cy="326.6" r="9.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1134.5" cy="326.6" r="9.8" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="1126.1" cy="321.7" r="10.6" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M1119.1 319.6Q1123.3 314.6 1129.6 315.3" stroke="#b6e276" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1189.9" cy="347.3" rx="14.4" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1185.9" cy="346.3" rx="16.4" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="1176.9" cy="338.1" r="9.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1194.9" cy="338.1" r="10.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1185.9" cy="332.9" r="11.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1178.4 330.7Q1182.9 325.4 1189.6 326.2" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-37.8" cy="347.6" rx="12.8" ry="3.1" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-41.8" cy="346.6" rx="14.7" ry="2.7" fill="rgba(20,30,40,.35)"/><circle cx="-49.8" cy="339.2" r="8.7" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-33.8" cy="339.2" r="9.4" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="-41.8" cy="334.6" r="10" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M-48.5 332.6Q-44.5 327.9 -38.5 328.5" stroke="#ffe3ec" stroke-width="2.7" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-46" cy="349.1" rx="14.7" ry="3.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-50" cy="348.1" rx="16.9" ry="3.1" fill="rgba(20,30,40,.35)"/><circle cx="-59.2" cy="339.6" r="10" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="-40.8" cy="339.6" r="10.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="-50" cy="334.3" r="11.5" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M-57.7 332Q-53.1 326.6 -46.2 327.4" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="4.1" cy="360.5" rx="12.6" ry="3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="0.1" cy="359.5" rx="14.4" ry="2.6" fill="rgba(20,30,40,.35)"/><circle cx="-7.8" cy="352.3" r="8.5" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="8" cy="352.3" r="9.2" fill="#e88aa8" stroke="#2b1a10" stroke-width="2"/><circle cx="0.1" cy="347.7" r="9.8" fill="#f6aec6" stroke="#2b1a10" stroke-width="2"/><path d="M-6.5 345.7Q-2.5 341.1 3.4 341.8" stroke="#ffe3ec" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-277.5" cy="361.6" rx="14.6" ry="3.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-281.5" cy="360.6" rx="16.7" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="-290.6" cy="352.2" r="9.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="-272.4" cy="352.2" r="10.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="-281.5" cy="346.9" r="11.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M-289.1 344.6Q-284.6 339.3 -277.7 340.1" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-70.2" cy="381.3" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M-70.2 381.3Q-83 374.9 -85.4 362.1Q-75 366.9 -70.2 381.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.2 381.3Q-57.4 374.9 -55 362.1Q-65.4 366.9 -70.2 381.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.2 381.3Q-78.2 366.9 -73.4 355.7Q-65.4 366.9 -70.2 381.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M-70.2 379.7Q-71.8 370.1 -71.8 360.5M-71.8 378.1Q-79.8 371.7 -82.2 365.3M-68.6 378.1Q-60.6 371.7 -58.2 365.3" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1112.3" cy="383.6" rx="16.5" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1109.3" cy="382.6" rx="14.1" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M1093.3 381.7L1096.1 370.4L1105.6 363.8L1116.9 366.6L1121.6 377L1118.8 382.6Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M1097.1 371.3L1105.6 365.7L1107.4 372.3L1098 379.8Z" fill="#d6cdb8"/>
<ellipse cx="-136.5" cy="388.3" rx="13.4" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-140.5" cy="387.3" rx="15.4" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="-148.9" cy="379.6" r="9.1" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-132.1" cy="379.6" r="9.8" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-140.5" cy="374.7" r="10.5" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.1"/><path d="M-147.5 372.6Q-143.3 367.7 -137 368.4" stroke="#ffe3ec" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-92.5" cy="397.8" rx="15.4" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-96.5" cy="396.8" rx="17.6" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="-106.1" cy="388" r="10.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-86.9" cy="388" r="11.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-96.5" cy="382.4" r="12" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-104.5 380Q-99.7 374.4 -92.5 375.2" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1178.6" cy="405.6" rx="15.9" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1175.6" cy="404.6" rx="13.7" ry="3.2" fill="rgba(30,20,50,.3)"/><path d="M1160.2 403.7L1162.9 392.7L1172 386.4L1182.9 389.1L1187.5 399.1L1184.7 404.6Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M1163.8 393.7L1172 388.2L1173.8 394.6L1164.7 401.8Z" fill="#d6cdb8"/>
<ellipse cx="-201.4" cy="417.2" rx="16.1" ry="3.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-204.4" cy="416.2" rx="13.8" ry="3.2" fill="rgba(30,20,50,.3)"/><path d="M-220 415.3L-217.3 404.3L-208.1 397.9L-197.1 400.6L-192.5 410.7L-195.2 416.2Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-216.4 405.2L-208.1 399.7L-206.3 406.1L-215.5 413.5Z" fill="#d6cdb8"/>
<ellipse cx="1120" cy="421.4" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1120 421.4Q1107.2 415 1104.8 402.2Q1115.2 407 1120 421.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1120 421.4Q1132.8 415 1135.2 402.2Q1124.8 407 1120 421.4Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1120 421.4Q1112 407 1116.8 395.8Q1124.8 407 1120 421.4Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1120 419.8Q1118.4 410.2 1118.4 400.6M1118.4 418.2Q1110.4 411.8 1108 405.4M1121.6 418.2Q1129.6 411.8 1132 405.4" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="-115.7" cy="443.3" rx="15.3" ry="3.7" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-119.7" cy="442.3" rx="17.5" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="-129.2" cy="433.5" r="10.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-110.1" cy="433.5" r="11.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="-119.7" cy="427.9" r="11.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M-127.6 425.6Q-122.8 420 -115.7 420.8" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-51.3" cy="443.4" rx="16.3" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-54.3" cy="442.4" rx="14" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M-70.2 441.5L-67.4 430.3L-58.1 423.8L-46.9 426.6L-42.2 436.8L-45 442.4Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.3" stroke-linejoin="round"/><path d="M-66.4 431.2L-58.1 425.6L-56.2 432.2L-65.5 439.6Z" fill="#d6cdb8"/>
<ellipse cx="-260.2" cy="450" rx="16.7" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-263.2" cy="449" rx="14.3" ry="3.3" fill="rgba(30,20,50,.3)"/><path d="M-279.4 448.1L-276.6 436.6L-267.1 430L-255.6 432.8L-250.9 443.3L-253.7 449Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/><path d="M-275.6 437.6L-267.1 431.9L-265.1 438.5L-274.7 446.2Z" fill="#d6cdb8"/>
<ellipse cx="29.4" cy="456.5" rx="14" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="25.4" cy="455.5" rx="16" ry="2.9" fill="rgba(20,30,40,.35)"/><circle cx="16.6" cy="447.5" r="9.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="34.1" cy="447.5" r="10.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="25.4" cy="442.4" r="10.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M18.1 440.2Q22.4 435.2 29 435.9" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-43.7" cy="462.7" rx="12.2" ry="2.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-47.7" cy="461.7" rx="13.9" ry="2.5" fill="rgba(20,30,40,.35)"/><circle cx="-55.3" cy="454.7" r="8.2" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-40.1" cy="454.7" r="8.9" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="-47.7" cy="450.3" r="9.5" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.9"/><path d="M-54 448.4Q-50.2 444 -44.6 444.6" stroke="#ffe3ec" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1151.7" cy="490.9" rx="15" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1147.7" cy="489.9" rx="17.2" ry="3.1" fill="rgba(20,30,40,.35)"/><circle cx="1138.3" cy="481.3" r="10.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1157" cy="481.3" r="10.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="1147.7" cy="475.8" r="11.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M1139.9 473.5Q1144.5 468 1151.6 468.8" stroke="#b6e276" stroke-width="3.1" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1177" cy="574.8" rx="15.2" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1173" cy="573.8" rx="17.4" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="1163.5" cy="565.1" r="10.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1182.5" cy="565.1" r="11.1" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1173" cy="559.6" r="11.9" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M1165.1 557.2Q1169.9 551.7 1177 552.5" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1213.7" cy="633.6" rx="14.4" ry="3.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1209.7" cy="632.6" rx="16.5" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="1200.7" cy="624.4" r="9.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1218.7" cy="624.4" r="10.5" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="1209.7" cy="619.1" r="11.2" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M1202.2 616.9Q1206.7 611.7 1213.5 612.4" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="1219.2" cy="634.1" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1219.2 634.1Q1206.4 627.7 1204 614.9Q1214.4 619.7 1219.2 634.1Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1219.2 634.1Q1232 627.7 1234.4 614.9Q1224 619.7 1219.2 634.1Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1219.2 634.1Q1211.2 619.7 1216 608.5Q1224 619.7 1219.2 634.1Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1219.2 632.5Q1217.6 622.9 1217.6 613.3M1217.6 630.9Q1209.6 624.5 1207.2 618.1M1220.8 630.9Q1228.8 624.5 1231.2 618.1" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="136.9" cy="642.8" rx="12.3" ry="2.9" fill="rgba(40,86,40,.28)"/>
<ellipse cx="132.9" cy="641.8" rx="14.1" ry="2.6" fill="rgba(20,30,40,.35)"/><circle cx="125.2" cy="634.8" r="8.3" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="140.5" cy="634.8" r="8.9" fill="#e88aa8" stroke="#2b1a10" stroke-width="1.9"/><circle cx="132.9" cy="630.3" r="9.6" fill="#f6aec6" stroke="#2b1a10" stroke-width="1.9"/><path d="M126.5 628.4Q130.3 623.9 136.1 624.5" stroke="#ffe3ec" stroke-width="2.6" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="757.2" cy="644.3" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M757.2 644.3Q744.4 637.9 742 625.1Q752.4 629.9 757.2 644.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M757.2 644.3Q770 637.9 772.4 625.1Q762 629.9 757.2 644.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M757.2 644.3Q749.2 629.9 754 618.7Q762 629.9 757.2 644.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M757.2 642.7Q755.6 633.1 755.6 623.5M755.6 641.1Q747.6 634.7 745.2 628.3M758.8 641.1Q766.8 634.7 769.2 628.3" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="372.3" cy="645.9" rx="14.2" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="368.3" cy="644.9" rx="16.2" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="359.5" cy="636.8" r="9.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="377.2" cy="636.8" r="10.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="368.3" cy="631.6" r="11.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M360.9 629.4Q365.4 624.3 372 625" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="688.5" cy="650.5" rx="13.4" ry="3.2" fill="rgba(40,86,40,.28)"/>
<ellipse cx="684.5" cy="649.5" rx="15.3" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="676.2" cy="641.8" r="9" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="692.8" cy="641.8" r="9.7" fill="#e88aa8" stroke="#2b1a10" stroke-width="2.1"/><circle cx="684.5" cy="637" r="10.4" fill="#f6aec6" stroke="#2b1a10" stroke-width="2.1"/><path d="M677.5 634.9Q681.7 630 688 630.7" stroke="#ffe3ec" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="687.2" cy="652.2" rx="13.7" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="683.2" cy="651.2" rx="15.6" ry="2.8" fill="rgba(20,30,40,.35)"/><circle cx="674.6" cy="643.4" r="9.2" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="691.7" cy="643.4" r="10" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="683.2" cy="638.4" r="10.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M676.1 636.2Q680.3 631.3 686.7 632" stroke="#b6e276" stroke-width="2.8" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="553.5" cy="654.7" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M553.5 654.7Q540.7 648.3 538.3 635.5Q548.7 640.3 553.5 654.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M553.5 654.7Q566.3 648.3 568.7 635.5Q558.3 640.3 553.5 654.7Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M553.5 654.7Q545.5 640.3 550.3 629.1Q558.3 640.3 553.5 654.7Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M553.5 653.1Q551.9 643.5 551.9 633.9M551.9 651.5Q543.9 645.1 541.5 638.7M555.1 651.5Q563.1 645.1 565.5 638.7" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1125.2" cy="655.3" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M1125.2 655.3Q1112.4 648.9 1110 636.1Q1120.4 640.9 1125.2 655.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1125.2 655.3Q1138 648.9 1140.4 636.1Q1130 640.9 1125.2 655.3Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1125.2 655.3Q1117.2 640.9 1122 629.7Q1130 640.9 1125.2 655.3Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M1125.2 653.7Q1123.6 644.1 1123.6 634.5M1123.6 652.1Q1115.6 645.7 1113.2 639.3M1126.8 652.1Q1134.8 645.7 1137.2 639.3" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="568.2" cy="657.8" rx="14.3" ry="3.4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="564.2" cy="656.8" rx="16.3" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="555.3" cy="648.7" r="9.6" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="573.1" cy="648.7" r="10.4" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.2"/><circle cx="564.2" cy="643.5" r="11.1" fill="#58b24e" stroke="#2b1a10" stroke-width="2.2"/><path d="M556.8 641.3Q561.2 636.1 567.9 636.8" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="228.8" cy="658.3" rx="14.7" ry="3.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="224.8" cy="657.3" rx="16.8" ry="3" fill="rgba(20,30,40,.35)"/><circle cx="215.6" cy="648.9" r="9.9" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="233.9" cy="648.9" r="10.7" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.3"/><circle cx="224.8" cy="643.6" r="11.4" fill="#58b24e" stroke="#2b1a10" stroke-width="2.3"/><path d="M217.1 641.3Q221.7 636 228.6 636.7" stroke="#b6e276" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="-208.8" cy="658.5" rx="13.8" ry="3.3" fill="rgba(40,86,40,.28)"/>
<ellipse cx="-212.8" cy="657.5" rx="15.8" ry="2.9" fill="rgba(20,30,40,.35)"/><circle cx="-221.3" cy="649.6" r="9.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-204.2" cy="649.6" r="10" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.1"/><circle cx="-212.8" cy="644.6" r="10.7" fill="#58b24e" stroke="#2b1a10" stroke-width="2.1"/><path d="M-219.9 642.4Q-215.6 637.4 -209.2 638.1" stroke="#b6e276" stroke-width="2.9" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="762.3" cy="663" rx="12.8" ry="2.8" fill="rgba(20,30,40,.35)"/><path d="M762.3 663Q749.5 656.6 747.1 643.8Q757.5 648.6 762.3 663Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M762.3 663Q775.1 656.6 777.5 643.8Q767.1 648.6 762.3 663Z" fill="#3d9447" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M762.3 663Q754.3 648.6 759.1 637.4Q767.1 648.6 762.3 663Z" fill="#59b254" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M762.3 661.4Q760.7 651.8 760.7 642.2M760.7 659.8Q752.7 653.4 750.3 647M763.9 659.8Q771.9 653.4 774.3 647" stroke="#a6dc6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/>
<ellipse cx="1122.1" cy="670.3" rx="15.2" ry="3.6" fill="rgba(40,86,40,.28)"/>
<ellipse cx="1118.1" cy="669.3" rx="17.4" ry="3.2" fill="rgba(20,30,40,.35)"/><circle cx="1108.7" cy="660.6" r="10.3" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1127.6" cy="660.6" r="11" fill="#3f9a3f" stroke="#2b1a10" stroke-width="2.4"/><circle cx="1118.1" cy="655.1" r="11.8" fill="#58b24e" stroke="#2b1a10" stroke-width="2.4"/><path d="M1110.2 652.7Q1115 647.2 1122.1 648" stroke="#b6e276" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="110" cy="176" rx="34" ry="4" fill="rgba(40,86,40,.28)"/>
<ellipse cx="80" cy="125" rx="6" ry="4.4" fill="#cbc3b0" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="140" cy="125" rx="6" ry="4.4" fill="#cbc3b0" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="80" cy="175" rx="6" ry="4.4" fill="#cbc3b0" stroke="#2b1a10" stroke-width="1.8"/>
<ellipse cx="140" cy="175" rx="6" ry="4.4" fill="#cbc3b0" stroke="#2b1a10" stroke-width="1.8"/>
<path d="M82 129 Q110 125 138 129 L138 171 Q110 175 82 171 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M90 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M98 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M106 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M114 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M122 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M130 130 V170" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.9"/>
<path d="M86 131 V169" fill="none" stroke="#e0a868" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.6"/>
<path d="M79 126 Q110 123 141 126" fill="none" stroke="#2b1a10" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M79 126 Q110 123 141 126" fill="none" stroke="#c88a4c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M80 129 V119" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M80 129 V119" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="80" cy="119" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M96 129 V119" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96 129 V119" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="96" cy="119" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M124 129 V119" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124 129 V119" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="124" cy="119" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M140 129 V119" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M140 129 V119" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="140" cy="119" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M79 174 Q110 171 141 174" fill="none" stroke="#2b1a10" stroke-width="7.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M79 174 Q110 171 141 174" fill="none" stroke="#c88a4c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M80 177 V167" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M80 177 V167" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="80" cy="167" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M96 177 V167" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96 177 V167" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="96" cy="167" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M124 177 V167" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M124 177 V167" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="124" cy="167" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M140 177 V167" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M140 177 V167" fill="none" stroke="#7a4d27" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="140" cy="167" r="2.4" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="938.4" cy="114" rx="46.4" ry="5" fill="rgba(86,44,12,.30)"/>
<path d="M945 63.7 V43 H955 V63.7 Z" fill="#b9aa94" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M943.6 43 H956.4 V40 H943.6 Z" fill="#8b7c68" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M886 112 L886.6 78 L965.4 78 L966 112 Q926 113.6 886 112 Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M887.5 111 L888 80 L913.2 80 L910 111 Z" fill="#fff3d2" opacity="0.45"/>
<path d="M886 107 H966 L966 112 Q926 113.6 886 112 Z" fill="#8b7c68" opacity="0.7"/>
<path d="M888 89 H964" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M888 79 V107" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M916.1 79 V107" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M935.9 79 V107" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M964 79 V107" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M888 89 L898.8 80 M964 89 L953.2 80" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M896.6 88 H910.6 V102 H896.6 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M896.6 88 L902.6 88 L896.6 95 Z" fill="#fff" opacity="0.6"/>
<path d="M903.6 88 V102 M896.6 95 H910.6" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M891.6 88 H895.6 V102 H891.6 Z M911.6 88 H915.6 V102 H911.6 Z" fill="#4fa647" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M895.6 103 H911.6 V107 H895.6 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="898.6" cy="101" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="902.1" cy="101" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="905.6" cy="101" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="909.1" cy="101" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M941.4 88 H955.4 V102 H941.4 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M941.4 88 L947.4 88 L941.4 95 Z" fill="#fff" opacity="0.6"/>
<path d="M948.4 88 V102 M941.4 95 H955.4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M936.4 88 H940.4 V102 H936.4 Z M956.4 88 H960.4 V102 H956.4 Z" fill="#4fa647" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M940.4 103 H956.4 V107 H940.4 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="943.4" cy="101" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="946.9" cy="101" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="950.4" cy="101" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="953.9" cy="101" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M919 112 V95 Q919 88 926 88 Q933 88 933 95 V112 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M926 88 V112 M919 100 H933" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="929.4" cy="102" r="1" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.8"/>
<path d="M877 82 Q883 65 895 52 L957 52 Q969 65 975 82 Q926 86 877 82 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M881 79 Q885 65 896 54 L910 54 Q902 67.6 898.8 82 Z" fill="#e27a5a" opacity="0.7"/>
<path d="M881 72.7 Q926 75.2 971 72.7" fill="none" stroke="#8e3a2a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M883 64.9 Q926 66.8 969 64.9" fill="none" stroke="#8e3a2a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M890 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M902 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M908 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M920 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M926 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M938 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M944 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M956 80 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="1023" cy="228" rx="49.9" ry="5" fill="rgba(86,44,12,.30)"/>
<path d="M979.2 175.7 V155 H989.2 V175.7 Z" fill="#b9aa94" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M977.8 155 H990.6 V152 H977.8 Z" fill="#8b7c68" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M967 226 L967.6 190 L1052.4 190 L1053 226 Q1010 227.6 967 226 Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M968.5 225 L969 192 L996.2 192 L992.8 225 Z" fill="#fff3d2" opacity="0.45"/>
<path d="M967 221 H1053 L1053 226 Q1010 227.6 967 226 Z" fill="#8b7c68" opacity="0.7"/>
<path d="M969 201 H1051" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M969 191 V221" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M999.3 191 V221" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1020.7 191 V221" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M1051 191 V221" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M969 201 L980.8 192 M1051 201 L1039.2 192" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M977.2 202 H991.2 V216 H977.2 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M977.2 202 L983.2 202 L977.2 209 Z" fill="#fff" opacity="0.6"/>
<path d="M984.2 202 V216 M977.2 209 H991.2" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M972.2 202 H976.2 V216 H972.2 Z M992.2 202 H996.2 V216 H992.2 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M976.2 217 H992.2 V221 H976.2 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="979.2" cy="215" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="982.7" cy="215" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="986.2" cy="215" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="989.7" cy="215" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M1028.8 202 H1042.8 V216 H1028.8 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M1028.8 202 L1034.8 202 L1028.8 209 Z" fill="#fff" opacity="0.6"/>
<path d="M1035.8 202 V216 M1028.8 209 H1042.8" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1023.8 202 H1027.8 V216 H1023.8 Z M1043.8 202 H1047.8 V216 H1043.8 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1027.8 217 H1043.8 V221 H1027.8 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="1030.8" cy="215" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1034.3" cy="215" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1037.8" cy="215" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="1041.3" cy="215" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M1003 226 V209 Q1003 202 1010 202 Q1017 202 1017 209 V226 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M1010 202 V226 M1003 214 H1017" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1013.4" cy="216" r="1" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.8"/>
<path d="M958 194 Q964 177 976 164 L1044 164 Q1056 177 1062 194 Q1010 198 958 194 Z" fill="#5f7fa8" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M962 191 Q966 177 977 166 L992.8 166 Q984.2 179.6 980.8 194 Z" fill="#8fb0d2" opacity="0.7"/>
<path d="M962 184.7 Q1010 187.2 1058 184.7" fill="none" stroke="#3d5878" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M964 176.9 Q1010 178.8 1056 176.9" fill="none" stroke="#3d5878" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M971 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M983 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M989 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1001 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1007 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1019 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1025 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1037 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M1043 192 q0 -5 1 -8" fill="none" stroke="#3d5878" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<ellipse cx="947.9" cy="338" rx="44.1" ry="5" fill="rgba(86,44,12,.30)"/>
<path d="M955.3 287.7 V267 H965.3 V287.7 Z" fill="#b9aa94" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M953.9 267 H966.7 V264 H953.9 Z" fill="#8b7c68" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M898 336 L898.6 302 L973.4 302 L974 336 Q936 337.6 898 336 Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M899.5 335 L900 304 L923.8 304 L920.8 335 Z" fill="#fff3d2" opacity="0.45"/>
<path d="M898 331 H974 L974 336 Q936 337.6 898 336 Z" fill="#8b7c68" opacity="0.7"/>
<path d="M900 313 H972" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M900 303 V331" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M926.6 303 V331" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M945.4 303 V331" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M972 303 V331" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M900 313 L910.2 304 M972 313 L961.8 304" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M907.7 312 H921.7 V326 H907.7 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M907.7 312 L913.7 312 L907.7 319 Z" fill="#fff" opacity="0.6"/>
<path d="M914.7 312 V326 M907.7 319 H921.7" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M902.7 312 H906.7 V326 H902.7 Z M922.7 312 H926.7 V326 H922.7 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M906.7 327 H922.7 V331 H906.7 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="909.7" cy="325" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="913.2" cy="325" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="916.7" cy="325" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="920.2" cy="325" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M950.3 312 H964.3 V326 H950.3 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M950.3 312 L956.3 312 L950.3 319 Z" fill="#fff" opacity="0.6"/>
<path d="M957.3 312 V326 M950.3 319 H964.3" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M945.3 312 H949.3 V326 H945.3 Z M965.3 312 H969.3 V326 H965.3 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M949.3 327 H965.3 V331 H949.3 Z" fill="#a8703a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<circle cx="952.3" cy="325" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<circle cx="955.8" cy="325" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1"/>
<circle cx="959.3" cy="325" r="2.2" fill="#e0803a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="962.8" cy="325" r="2.2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<path d="M929 336 V319 Q929 312 936 312 Q943 312 943 319 V336 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M936 312 V336 M929 324 H943" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="939.4" cy="326" r="1" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.8"/>
<path d="M889 306 Q895 289 907 276 L965 276 Q977 289 983 306 Q936 310 889 306 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M893 303 Q897 289 908 278 L920.8 278 Q913.2 291.6 910.2 306 Z" fill="#e27a5a" opacity="0.7"/>
<path d="M893 296.7 Q936 299.2 979 296.7" fill="none" stroke="#8e3a2a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M895 288.9 Q936 290.8 977 288.9" fill="none" stroke="#8e3a2a" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M902 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M914 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M920 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M932 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M938 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M950 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M956 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M968 304 q0 -5 1 -8" fill="none" stroke="#8e3a2a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M890 164 q-2 -4 -4 -4 M890 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 164 q-2 -4 -4 -4 M890 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 164 q-2 -4 -4 -4 M900 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 164 q-2 -4 -4 -4 M900 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 164 q-2 -4 -4 -4 M910 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 164 q-2 -4 -4 -4 M910 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 164 q-2 -4 -4 -4 M920 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 164 q-2 -4 -4 -4 M920 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 164 q-2 -4 -4 -4 M930 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 164 q-2 -4 -4 -4 M930 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 164 q-2 -4 -4 -4 M940 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 164 q-2 -4 -4 -4 M940 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 164 q-2 -4 -4 -4 M950 164 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 164 q-2 -4 -4 -4 M950 164 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 171 q-2 -4 -4 -4 M890 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 171 q-2 -4 -4 -4 M890 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 171 q-2 -4 -4 -4 M900 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 171 q-2 -4 -4 -4 M900 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 171 q-2 -4 -4 -4 M910 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 171 q-2 -4 -4 -4 M910 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 171 q-2 -4 -4 -4 M920 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 171 q-2 -4 -4 -4 M920 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 171 q-2 -4 -4 -4 M930 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 171 q-2 -4 -4 -4 M930 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 171 q-2 -4 -4 -4 M940 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 171 q-2 -4 -4 -4 M940 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 171 q-2 -4 -4 -4 M950 171 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 171 q-2 -4 -4 -4 M950 171 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 178 q-2 -4 -4 -4 M890 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 178 q-2 -4 -4 -4 M890 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 178 q-2 -4 -4 -4 M900 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 178 q-2 -4 -4 -4 M900 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 178 q-2 -4 -4 -4 M910 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 178 q-2 -4 -4 -4 M910 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 178 q-2 -4 -4 -4 M920 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 178 q-2 -4 -4 -4 M920 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 178 q-2 -4 -4 -4 M930 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 178 q-2 -4 -4 -4 M930 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 178 q-2 -4 -4 -4 M940 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 178 q-2 -4 -4 -4 M940 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 178 q-2 -4 -4 -4 M950 178 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 178 q-2 -4 -4 -4 M950 178 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 185 q-2 -4 -4 -4 M890 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M890 185 q-2 -4 -4 -4 M890 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 185 q-2 -4 -4 -4 M900 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M900 185 q-2 -4 -4 -4 M900 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 185 q-2 -4 -4 -4 M910 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M910 185 q-2 -4 -4 -4 M910 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 185 q-2 -4 -4 -4 M920 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M920 185 q-2 -4 -4 -4 M920 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 185 q-2 -4 -4 -4 M930 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M930 185 q-2 -4 -4 -4 M930 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 185 q-2 -4 -4 -4 M940 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M940 185 q-2 -4 -4 -4 M940 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 185 q-2 -4 -4 -4 M950 185 q2 -5 4 -4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 185 q-2 -4 -4 -4 M950 185 q2 -5 4 -4" fill="none" stroke="#8fd35a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M915 176 V146 M903 156 H927" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M915 176 V146 M903 156 H927" fill="none" stroke="#c88a4c" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="915" cy="142" r="5" fill="#e6c066" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M908 139 H922 L915 131 Z" fill="#6f8a3a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M908 157 Q915 168 922 157 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<ellipse cx="909" cy="603" rx="33.5" ry="5" fill="rgba(40,86,40,.28)"/>
<path d="M875 600 V578 M925 600 V578" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M875 600 V578 M925 600 V578" fill="none" stroke="#c88a4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873 584 H927 V598 H873 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M870 560 h10 l2 14 q-5 5 -12 0 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M880 560 h10 l2 14 q-5 5 -12 0 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M890 560 h10 l2 14 q-5 5 -12 0 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M900 560 h10 l2 14 q-5 5 -12 0 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M910 560 h10 l2 14 q-5 5 -12 0 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M920 560 h10 l2 14 q-5 5 -12 0 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<ellipse cx="886" cy="582" rx="5.6" ry="3.6" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M884 581 h4" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="898" cy="582" rx="5.6" ry="3.6" fill="#d9a35a" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M896 581 h4" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="910" cy="582" rx="5.6" ry="3.6" fill="#e8b872" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M908 581 h4" fill="none" stroke="#a8743f" stroke-width="0.9" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="920" cy="581" r="3" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.2"/>
<ellipse cx="939.6" cy="455.2" rx="42" ry="6" fill="rgba(40,86,40,.28)"/>
<circle cx="908" cy="443" r="9" fill="none" stroke="#2b1a10" stroke-width="4.4"/>
<circle cx="908" cy="443" r="9" fill="none" stroke="#c88a4c" stroke-width="2.4"/>
<path d="M908 443 L916.6 445.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 443 L910 451.8" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 443 L901.4 449.1" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 443 L899.4 440.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 443 L906 434.2" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M908 443 L914.6 436.9" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="908" cy="443" r="2.4" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M894 438 L894 426 L962 426 L962 438 Q928 442 894 438 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M895 433 H961" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M897 426 Q894 402 920 398 Q950 394 960 408 Q964 418 959 426 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M900 422 Q900 404 918 400 Q914 412 916 424 Z" fill="#ffffff" opacity="0.5"/>
<path d="M914 425 Q911 408 916 396" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M930 425 Q927 408 932 396" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M946 425 Q943 408 948 402" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M895 414 Q928 408 962 416" fill="none" stroke="#d6483a" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M959 424 Q966 414 959 406 Z" fill="#6b4a2e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M894 426 h-8 v-8 h8 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="950" cy="442" r="11" fill="none" stroke="#2b1a10" stroke-width="4.4"/>
<circle cx="950" cy="442" r="11" fill="none" stroke="#c88a4c" stroke-width="2.4"/>
<path d="M950 442 L960.5 445.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 442 L952.4 452.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 442 L941.9 449.5" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 442 L939.5 438.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 442 L947.6 431.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M950 442 L958.1 434.5" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="950" cy="442" r="2.4" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M962 440 L986 444" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M962 440 L986 444" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="996" cy="451.8" rx="22" ry="4" fill="rgba(40,86,40,.28)"/>
<path d="M999 450 v-9 M992 450 v-9 M982 450 v-9 M976 450 v-9" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M999 450 v-9 M992 450 v-9 M982 450 v-9 M976 450 v-9" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1008 436 Q1009 420 996 420 L980 420 Q970 420 969 430 Q970 440 982 441 L998 441 Q1007 442 1008 436 Z" fill="#9a6a3c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="988" cy="426" rx="10" ry="4" fill="#b98652" opacity="0.8"/>
<path d="M972 422 Q962 422 960 430 Q961 438 967 438 Q971 434 972 422 Z" fill="#a8744a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M970 422 q2 -7 6 -7 M965 421 q-1 -7 -5 -7" fill="none" stroke="#fff3d2" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="965" cy="429" r="1.2" fill="#2b1a10"/>
<ellipse cx="962" cy="435" rx="2.2" ry="1.6" fill="#d6a98a" stroke="#2b1a10" stroke-width="1"/>
<path d="M1008 426 q6 6 4 14" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1022" cy="453.8" rx="22" ry="4" fill="rgba(40,86,40,.28)"/>
<path d="M1025 452 v-9 M1018 452 v-9 M1008 452 v-9 M1002 452 v-9" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1025 452 v-9 M1018 452 v-9 M1008 452 v-9 M1002 452 v-9" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1034 438 Q1035 422 1022 422 L1006 422 Q996 422 995 432 Q996 442 1008 443 L1024 443 Q1033 444 1034 438 Z" fill="#9a6a3c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<ellipse cx="1014" cy="428" rx="10" ry="4" fill="#b98652" opacity="0.8"/>
<path d="M998 424 Q988 424 986 432 Q987 440 993 440 Q997 436 998 424 Z" fill="#a8744a" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M996 424 q2 -7 6 -7 M991 423 q-1 -7 -5 -7" fill="none" stroke="#fff3d2" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="991" cy="431" r="1.2" fill="#2b1a10"/>
<ellipse cx="988" cy="437" rx="2.2" ry="1.6" fill="#d6a98a" stroke="#2b1a10" stroke-width="1"/>
<path d="M1034 428 q6 6 4 14" fill="none" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1041.6" cy="413.2" rx="42" ry="6" fill="rgba(40,86,40,.28)"/>
<circle cx="1010" cy="401" r="9" fill="none" stroke="#2b1a10" stroke-width="4.4"/>
<circle cx="1010" cy="401" r="9" fill="none" stroke="#c88a4c" stroke-width="2.4"/>
<path d="M1010 401 L1018.6 403.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 401 L1012 409.8" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 401 L1003.4 407.1" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 401 L1001.4 398.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 401 L1008 392.2" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1010 401 L1016.6 394.9" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1010" cy="401" r="2.4" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M996 396 L996 384 L1064 384 L1064 396 Q1030 400 996 396 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M997 391 H1063" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M999 384 Q996 360 1022 356 Q1052 352 1062 366 Q1066 376 1061 384 Z" fill="#e8f0d0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M1002 380 Q1002 362 1020 358 Q1016 370 1018 382 Z" fill="#ffffff" opacity="0.5"/>
<path d="M1016 383 Q1013 366 1018 354" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1032 383 Q1029 366 1034 354" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M1048 383 Q1045 366 1050 360" fill="none" stroke="#8f8872" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M997 372 Q1030 366 1064 374" fill="none" stroke="#4a74d6" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.95"/>
<path d="M1061 382 Q1068 372 1061 364 Z" fill="#6b4a2e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M996 384 h-8 v-8 h8 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<circle cx="1052" cy="400" r="11" fill="none" stroke="#2b1a10" stroke-width="4.4"/>
<circle cx="1052" cy="400" r="11" fill="none" stroke="#c88a4c" stroke-width="2.4"/>
<path d="M1052 400 L1062.5 403.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1052 400 L1054.4 410.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1052 400 L1043.9 407.5" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1052 400 L1041.5 396.7" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1052 400 L1049.6 389.3" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1052 400 L1060.1 392.5" fill="none" stroke="#7a4d27" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1052" cy="400" r="2.4" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.2"/>
<path d="M1064 398 L1088 402" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1064 398 L1088 402" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="1018.6" cy="502.8" rx="20" ry="4" fill="rgba(40,86,40,.28)"/>
<path d="M995 500 Q993 491 996 486 L1028 486 Q1031 491 1029 500 Q1012 504 995 500 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<ellipse cx="1012" cy="486" rx="16" ry="5" fill="#2c88ba" stroke="#2b1a10" stroke-width="2"/>
<ellipse cx="1012" cy="486" rx="11" ry="3" fill="#47b2dc" opacity="0.9"/>
<path d="M996 486 V462 M1028 486 V462" fill="none" stroke="#2b1a10" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M996 486 V462 M1028 486 V462" fill="none" stroke="#c88a4c" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M990 464 L1012 448 L1034 464 Q1012 468 990 464 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M992 463 L1008 451 L1008 464 Z" fill="#e27a5a" opacity="0.7"/>
<path d="M1012 466 V476" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1008 476 h8 l-1 7 h-6 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M903 462 h15 v-12 h-15 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M903 456 h15 M910.5 462 v-12" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M909 474 h13 v-10 h-13 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M909 469 h13 M915.5 474 v-10" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M916 476 Q914 468 916 460 H928 Q930 468 928 476 Q922 478 916 476 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M915 472 Q922 474 929 472 M915 464 Q922 466 929 464" fill="none" stroke="#7a4d27" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1050 436 h14 v-11 h-14 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1050 430.5 h14 M1057 436 v-11" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1060.6 442 Q1058.8 434.8 1060.6 427.6 H1071.4 Q1073.2 434.8 1071.4 442 Q1066 443.8 1060.6 442 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1059.7 438.4 Q1066 440.2 1072.3 438.4 M1059.7 431.2 Q1066 433 1072.3 431.2" fill="none" stroke="#7a4d27" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1028 584 Q1026 576 1028 568 H1040 Q1042 576 1040 584 Q1034 586 1028 584 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1027 580 Q1034 582 1041 580 M1027 572 Q1034 574 1041 572" fill="none" stroke="#7a4d27" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1040.6 588 Q1038.8 580.8 1040.6 573.6 H1051.4 Q1053.2 580.8 1051.4 588 Q1046 589.8 1040.6 588 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1039.7 584.4 Q1046 586.2 1052.3 584.4 M1039.7 577.2 Q1046 579 1052.3 577.2" fill="none" stroke="#7a4d27" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1058 590 h14 v-11 h-14 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1058 584.5 h14 M1065 590 v-11" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="929" cy="604.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M923 595 Q920.5 602 922 604 L934 604 Q935.5 602 933 595 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M923 595 Q922 585 924.4 583 L931.6 583 Q934 585 933 595 Z" fill="#d6483a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M923 593 H933" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="928" cy="578.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="929.8" cy="578.5" r="0.8" fill="#2b1a10"/>
<path d="M922.8 578 Q922.5 571 928 572 Q933.5 571 933.2 578 Q928 575.5 922.8 578 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M923.5 585 L922 593" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M923.5 585 L922 593" fill="none" stroke="#d6483a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="922" cy="593" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M932.5 585 L937 590" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M932.5 585 L937 590" fill="none" stroke="#d6483a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="937" cy="590" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M933 590 Q937 598 943 590 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="936" cy="588.5" r="2.2" fill="#e8782a" stroke="#2b1a10" stroke-width="1"/>
<circle cx="940" cy="588.7" r="2" fill="#c4452f" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="891" cy="456.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M887.8 446 V455.5 M892.2 446 V455.5" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M887.8 446 V455.5 M892.2 446 V455.5" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M885 447 Q884 437 886.4 435 L893.6 435 Q896 437 895 447 Z" fill="#4a74d6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M885 445 H895" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="890" cy="430.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="891.8" cy="430.5" r="0.8" fill="#2b1a10"/>
<ellipse cx="890" cy="427" rx="8.6" ry="2.3" fill="#e6c066" stroke="#2b1a10" stroke-width="1.6"/>
<path d="M885.6 426.5 Q890 419 894.4 426.5 Z" fill="#f4dc8e" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M885.5 437 L892 430" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M885.5 437 L892 430" fill="none" stroke="#4a74d6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="892" cy="430" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M894.5 437 L895 430" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M894.5 437 L895 430" fill="none" stroke="#4a74d6" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="895" cy="430" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="973" cy="486.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M974.2 476 V485.5 M969.8 476 V485.5" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M974.2 476 V485.5 M969.8 476 V485.5" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M977 477 Q978 467 975.6 465 L968.4 465 Q966 467 967 477 Z" fill="#3f9a8a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M977 475 H967" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="972" cy="460.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="970.2" cy="460.5" r="0.8" fill="#2b1a10"/>
<ellipse cx="972" cy="457" rx="6.6" ry="1.8" fill="#6f8a3a" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M976 456.5 L975 450.5 L969 450.5 L968 456.5 Z" fill="#5f7a3a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M976.5 467 L978 475" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M976.5 467 L978 475" fill="none" stroke="#3f9a8a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="978" cy="475" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M967.5 467 L966 475" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M967.5 467 L966 475" fill="none" stroke="#3f9a8a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="966" cy="475" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="1005" cy="560.5" rx="5.5" ry="1.7" fill="rgba(86,44,12,.30)"/>
<path d="M1005.7 552.2 V559.6 M1002.3 552.2 V559.6" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1005.7 552.2 V559.6 M1002.3 552.2 V559.6" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1007.9 553 Q1008.7 545.2 1006.8 543.6 L1001.2 543.6 Q999.3 545.2 1000.1 553 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M1007.9 551.4 H1000.1" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="1004" cy="540.1" r="3.9" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="1002.6" cy="540.1" r="0.6" fill="#2b1a10"/>
<path d="M1007.9 538.9 Q1008.2 534.7 1004 535.5 Q999.8 534.7 1000.6 539.4 Q1004 537.1 1007.9 538.9 Z" fill="#3a2414" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M1007.5 545.2 L1008.7 551.4" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1007.5 545.2 L1008.7 551.4" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="1008.7" cy="551.4" r="1.3" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M1000.5 545.2 L997 536.6" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1000.5 545.2 L997 536.6" fill="none" stroke="#f2c14e" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="997" cy="536.6" r="1.3" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="869" cy="470.5" rx="7" ry="2.2" fill="rgba(86,44,12,.30)"/>
<path d="M870.2 460 V469.5 M865.8 460 V469.5" fill="none" stroke="#2b1a10" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M870.2 460 V469.5 M865.8 460 V469.5" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 472 L860 440" fill="none" stroke="#2b1a10" stroke-width="3.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M862 472 L860 440" fill="none" stroke="#c88a4c" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.6 437 Q863.6 440.5 860 440.5 Q856.4 440.5 856.4 437 M860 440.5 V435" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.6 437 Q863.6 440.5 860 440.5 Q856.4 440.5 856.4 437 M860 440.5 V435" fill="none" stroke="#cfd3d8" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M873 461 Q874 451 871.6 449 L864.4 449 Q862 451 863 461 Z" fill="#6f8a3a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M873 459 H863" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<circle cx="868" cy="444.5" r="5" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1.8"/>
<circle cx="866.2" cy="444.5" r="0.8" fill="#2b1a10"/>
<ellipse cx="868" cy="441" rx="6.6" ry="1.8" fill="#6f8a3a" stroke="#2b1a10" stroke-width="1.5"/>
<path d="M872 440.5 L871 434.5 L865 434.5 L864 440.5 Z" fill="#5f7a3a" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M872.5 451 L861 455" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M872.5 451 L861 455" fill="none" stroke="#6f8a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="861" cy="455" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M863.5 451 L860 448" fill="none" stroke="#2b1a10" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M863.5 451 L860 448" fill="none" stroke="#6f8a3a" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="860" cy="448" r="1.7" fill="#f1c9a0" stroke="#2b1a10" stroke-width="1"/>
<path d="M836 376Q863 391.8 890 396Q909.5 398.9 929 394" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M843.9 381.8 L849.7 381.8 L846.8 389 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M854.7 386.8 L860.5 386.8 L857.6 394 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M865.5 390.8 L871.3 390.8 L868.4 398 Z" fill="#8fd35a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M876.3 393.8 L882.1 393.8 L879.2 401 Z" fill="#94dff2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M896.9 397 L902.6 397 L899.8 404.2 Z" fill="#ee7a68" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M906.6 397 L912.4 397 L909.5 404.2 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M916.4 396 L922.1 396 L919.3 403.2 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1010 160Q1035 165.7 1060 160Q1080 180.7 1100 190" fill="none" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M1019.6 162.1 L1025.4 162.1 L1022.5 169.3 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1032.1 162.9 L1037.9 162.9 L1035 170.1 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1044.6 162.1 L1050.4 162.1 L1047.5 169.3 Z" fill="#8fd35a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1067.1 169.6 L1072.9 169.6 L1070 176.8 Z" fill="#94dff2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1077.1 177.9 L1082.9 177.9 L1080 185.1 Z" fill="#ee7a68" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<path d="M1087.1 184.6 L1092.9 184.6 L1090 191.8 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round"/>
<circle cx="884" cy="114" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="884" cy="114" r="0.8" fill="#f2c14e"/>
<circle cx="889" cy="115" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="889" cy="115" r="0.8" fill="#f2c14e"/>
<circle cx="893" cy="117" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="893" cy="117" r="0.8" fill="#f2c14e"/>
<circle cx="898" cy="118" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="898" cy="118" r="0.8" fill="#f2c14e"/>
<circle cx="968" cy="116" r="2.2" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="968" cy="116" r="0.8" fill="#f2c14e"/>
<circle cx="973" cy="117" r="2.2" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="973" cy="117" r="0.8" fill="#f2c14e"/>
<circle cx="976" cy="114" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="976" cy="114" r="0.8" fill="#f2c14e"/>
<circle cx="981" cy="115" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="981" cy="115" r="0.8" fill="#f2c14e"/>
<circle cx="972" cy="340" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="972" cy="340" r="0.8" fill="#f2c14e"/>
<circle cx="977" cy="341" r="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="977" cy="341" r="0.8" fill="#f2c14e"/>
<circle cx="900" cy="342" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="900" cy="342" r="0.8" fill="#f2c14e"/>
<circle cx="905" cy="343" r="2.2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="905" cy="343" r="0.8" fill="#f2c14e"/>
<ellipse cx="183.9" cy="130.2" rx="44" ry="6" fill="rgba(40,86,40,.28)"/>
<path d="M133 128 Q131 116 133 102 L209 102 Q211 116 209 128 Q171 132 133 128 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M140 110 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M158 118 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M176 109 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M194 117 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M150 123 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M186 124 h10" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M135 126 L136 104 L150 104 L148 126 Z" fill="#fff3d2" opacity="0.35"/>
<path d="M135 102 L137 70 L207 70 L209 102 Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M137 100 L138 73 L152 73 L150 100 Z" fill="#fff" opacity="0.4"/>
<path d="M137 86 H208 M150 71 V102 M172 71 V102 M194 71 V102" fill="none" stroke="#7a4d27" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M137 86 L150 74 M208 86 L194 74" fill="none" stroke="#7a4d27" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M158 78 H168 V92 H158 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M163 78 V92 M158 85 H168" fill="none" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M153 78 H157 V92 H153 Z M169 78 H173 V92 H169 Z" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M180 70 H192 V86 H180 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M186 70 V86" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M181 128 V112 Q181 104 190 104 Q199 104 199 112 V128 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M190 104 V128 M181 116 H199" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="195" cy="118" r="1" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.8"/>
<path d="M126 74 Q131 54 146 36 Q150 30 154 26 L190 26 Q194 30 198 36 Q213 54 218 74 Q172 82 126 74 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M130 72 Q135 54 148 38 L160 30 L158 40 Q150 54 148 72 Z" fill="#e27a5a" opacity="0.7"/>
<path d="M130.8 57.9 Q172 61.9 213.2 57.9" fill="none" stroke="#8e3a2a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M133.3 43.6 Q172 47.6 210.7 43.6" fill="none" stroke="#8e3a2a" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M140 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M152 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M158 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M170 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M176 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M188 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M194 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M206 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M212 72 q0 -5 1 -9" fill="none" stroke="#8e3a2a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" opacity="0.5"/>
<path d="M184 34 V14 H196 V34 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M182 14 H198 V10 H182 Z" fill="#8f8872" stroke="#2b1a10" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M201 126 Q199 117 204 114 L210 114 Q215 117 213 126 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M204 114 q3 -3 6 0" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M208.9 127 Q207.2 119.35 211.45 116.8 L216.55 116.8 Q220.8 119.35 219.1 127 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M211.45 116.8 q3 -3 6 0" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M96 76 H134 V82 H96 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M100 82 V96 M126 82 V96" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M98 119 H136 V124 H98 Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<ellipse cx="120" cy="118" rx="18" ry="4" fill="#ffffff" opacity="0.55"/>
<ellipse cx="112" cy="119" rx="8" ry="2.4" fill="#ffffff" opacity="0.7"/>
<ellipse cx="356" cy="128.9" rx="22" ry="4.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="346" cy="127" rx="20.3" ry="4.7" fill="rgba(30,20,50,.3)"/><path d="M323.1 125.7L327.1 109.5L340.6 100L356.8 104.1L363.6 118.9L359.5 127Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="3.4" stroke-linejoin="round"/><path d="M328.5 110.8L340.6 102.7L343.3 112.2L329.8 123Z" fill="#d6cdb8"/>
<ellipse cx="366" cy="128" rx="12" ry="2.8" fill="rgba(30,20,50,.3)"/><path d="M352.4 127.2L354.8 117.6L362.8 112L372.4 114.4L376.4 123.2L374 128Z" fill="#a9a08d" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/><path d="M355.6 118.4L362.8 113.6L364.4 119.2L356.4 125.6Z" fill="#d6cdb8"/>
<path d="M352 112 L353 78" fill="none" stroke="#2b1a10" stroke-width="6.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M352 112 L353 78" fill="none" stroke="#c88a4c" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M353 86 L378 83 L385 89 L378 95 L353 98 Z" fill="#b98048" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M358 88 H372 M358 92 H368" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M353 74 L329 76 L322 81 L329 86 L353 85 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M334 79 q4 -2 8 0 q4 2 8 0" fill="none" stroke="#7a4d27" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="338" cy="125" rx="7" ry="2.6" fill="#8fd35a" opacity="0.85"/>
<circle cx="330" cy="128" r="1.8" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="330" cy="128" r="0.7" fill="#f2c14e"/>
<circle cx="372" cy="127" r="1.8" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="372" cy="127" r="0.7" fill="#f2c14e"/>
<circle cx="366" cy="130" r="1.8" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="366" cy="130" r="0.7" fill="#f2c14e"/>
<ellipse cx="661" cy="129.5" rx="50" ry="7.5" fill="rgba(40,86,40,.28)"/>
<path d="M630 127 Q639 120 640 106 Q637 84 642 66 L659 66 Q663 86 660 106 Q661 120 672 127 Q650 131 630 127 Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M635 124 Q642 116 643 102 Q641 82 645 68 L649 68 Q646 86 647 104 Q647 118 642 125 Z" fill="#a06a38" opacity="0.8"/>
<path d="M651 120 Q646 118 646 111 Q650 105 655 111 Q655 118 651 120 Z" fill="#3b2210" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M655 88 q4 -3 6 -1 M642 96 q-3 -4 -1 -8" fill="none" stroke="#5a371b" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M644 70 Q624 60 616 50" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M644 70 Q624 60 616 50" fill="none" stroke="#7a4d27" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M656 70 Q674 58 682 46" fill="none" stroke="#2b1a10" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M656 70 Q674 58 682 46" fill="none" stroke="#7a4d27" stroke-width="4.4" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="604" cy="54" r="28.6" fill="#2b1a10"/>
<circle cx="696" cy="52" r="28.6" fill="#2b1a10"/>
<circle cx="650" cy="28" r="34.6" fill="#2b1a10"/>
<circle cx="620" cy="30" r="28.6" fill="#2b1a10"/>
<circle cx="684" cy="28" r="28.6" fill="#2b1a10"/>
<circle cx="592" cy="38" r="22.6" fill="#2b1a10"/>
<circle cx="616" cy="62" r="26.6" fill="#2b1a10"/>
<circle cx="680" cy="58" r="26.6" fill="#2b1a10"/>
<circle cx="650" cy="48" r="32.6" fill="#2b1a10"/>
<circle cx="598" cy="46" r="22.6" fill="#2b1a10"/>
<circle cx="702" cy="40" r="22.6" fill="#2b1a10"/>
<circle cx="636" cy="22" r="26.6" fill="#2b1a10"/>
<circle cx="670" cy="18" r="24.6" fill="#2b1a10"/>
<circle cx="626" cy="38" r="22.6" fill="#2b1a10"/>
<circle cx="668" cy="34" r="22.6" fill="#2b1a10"/>
<circle cx="646" cy="14" r="20.6" fill="#2b1a10"/>
<circle cx="688" cy="42" r="18.6" fill="#2b1a10"/>
<circle cx="606" cy="52" r="17.6" fill="#2b1a10"/>
<circle cx="604" cy="54" r="26" fill="#3d9a45"/>
<circle cx="696" cy="52" r="26" fill="#3d9a45"/>
<circle cx="650" cy="28" r="32" fill="#3d9a45"/>
<circle cx="620" cy="30" r="26" fill="#3d9a45"/>
<circle cx="684" cy="28" r="26" fill="#3d9a45"/>
<circle cx="592" cy="38" r="20" fill="#3d9a45"/>
<circle cx="616" cy="62" r="24" fill="#56b552"/>
<circle cx="680" cy="58" r="24" fill="#56b552"/>
<circle cx="650" cy="48" r="30" fill="#56b552"/>
<circle cx="598" cy="46" r="20" fill="#56b552"/>
<circle cx="702" cy="40" r="20" fill="#56b552"/>
<circle cx="636" cy="22" r="24" fill="#56b552"/>
<circle cx="670" cy="18" r="22" fill="#56b552"/>
<circle cx="626" cy="38" r="20" fill="#8fd35a"/>
<circle cx="668" cy="34" r="20" fill="#8fd35a"/>
<circle cx="646" cy="14" r="18" fill="#8fd35a"/>
<circle cx="688" cy="42" r="16" fill="#8fd35a"/>
<circle cx="606" cy="52" r="15" fill="#8fd35a"/>
<ellipse cx="621" cy="31" rx="10" ry="5.6" fill="#d5f5a0" opacity="0.8"/>
<ellipse cx="663" cy="27" rx="10" ry="5.6" fill="#d5f5a0" opacity="0.8"/>
<ellipse cx="641.5" cy="7.7" rx="9" ry="5" fill="#d5f5a0" opacity="0.8"/>
<ellipse cx="684" cy="36.4" rx="8" ry="4.5" fill="#d5f5a0" opacity="0.8"/>
<ellipse cx="602.3" cy="46.8" rx="7.5" ry="4.2" fill="#d5f5a0" opacity="0.8"/>
<path d="M610 64.8 Q602.8 60 605.9 56.4 Q609.3 54.7 610 58.1 Q610.7 54.7 614.1 56.4 Q617.2 60 610 64.8 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M632 53.6 Q623.6 48 627.2 43.8 Q631.2 41.8 632 45.8 Q632.8 41.8 636.8 43.8 Q640.4 48 632 53.6 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M662 62.4 Q652.4 56 656.6 51.2 Q661 49 662 53.4 Q663 49 667.4 51.2 Q671.6 56 662 62.4 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M688 58.8 Q680.8 54 683.9 50.4 Q687.3 48.7 688 52.1 Q688.7 48.7 692.1 50.4 Q695.2 54 688 58.8 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M642 37.6 Q633.6 32 637.2 27.8 Q641.2 25.8 642 29.8 Q642.8 25.8 646.8 27.8 Q650.4 32 642 37.6 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M676 32.4 Q666.4 26 670.6 21.2 Q675 19 676 23.4 Q677 19 681.4 21.2 Q685.6 26 676 32.4 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M616 32.8 Q608.8 28 611.9 24.4 Q615.3 22.7 616 26.1 Q616.7 22.7 620.1 24.4 Q623.2 28 616 32.8 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M654 19.6 Q645.6 14 649.2 9.8 Q653.2 7.8 654 11.8 Q654.8 7.8 658.8 9.8 Q662.4 14 654 19.6 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M598 48.4 Q588.4 42 592.6 37.2 Q597 35 598 39.4 Q599 35 603.4 37.2 Q607.6 42 598 48.4 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<path d="M700 42.8 Q692.8 38 695.9 34.4 Q699.3 32.7 700 36.1 Q700.7 32.7 704.1 34.4 Q707.2 38 700 42.8 Z" fill="#7ac852" stroke="rgba(43,26,16,.5)" stroke-width="0.9" stroke-linejoin="round"/>
<circle cx="620" cy="66" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="620" cy="66" r="0.6" fill="#f2c14e"/>
<circle cx="644" cy="56" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="644" cy="56" r="0.6" fill="#f2c14e"/>
<circle cx="674" cy="64" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="674" cy="64" r="0.6" fill="#f2c14e"/>
<circle cx="694" cy="48" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="694" cy="48" r="0.6" fill="#f2c14e"/>
<circle cx="628" cy="22" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="628" cy="22" r="0.6" fill="#f2c14e"/>
<circle cx="660" cy="30" r="1.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="660" cy="30" r="0.6" fill="#f2c14e"/>
<path d="M662 76 h12 v10 h-12 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<circle cx="668" cy="81" r="2" fill="#2b1a10"/>
<path d="M660 76 l8 -7 l8 7 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M624 128 H674 V120 H624 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M628 128 V134 M670 128 V134" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M626 120 Q650 115 672 120" fill="none" stroke="#7a4d27" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="614" cy="132" r="2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="614" cy="132" r="0.8" fill="#f2c14e"/>
<circle cx="622" cy="135" r="2" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="622" cy="135" r="0.8" fill="#f2c14e"/>
<circle cx="680" cy="134" r="2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="680" cy="134" r="0.8" fill="#f2c14e"/>
<circle cx="688" cy="131" r="2" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="688" cy="131" r="0.8" fill="#f2c14e"/>
<circle cx="648" cy="135" r="2" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="648" cy="135" r="0.8" fill="#f2c14e"/>
<circle cx="662" cy="136" r="2" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="662" cy="136" r="0.8" fill="#f2c14e"/>
<ellipse cx="796" cy="327.9" rx="22" ry="4.5" fill="rgba(40,86,40,.28)"/>
<path d="M772 312 H812 V318 H772 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M776 318 V327 M808 318 V327" fill="none" stroke="#2b1a10" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M776 318 V327 M808 318 V327" fill="none" stroke="#7a4d27" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M775 312 Q773 300 780 295 Q783 291 786 295 Q793 300 791 312 Z" fill="#e6c066" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M775 306 Q783 308 791 306 M776.5 300 Q783 302 789.5 300" fill="none" stroke="#b8903a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="783" cy="308" rx="2.6" ry="3" fill="#2b1a10"/>
<path d="M777 297 q2 -3 5 -4" fill="none" stroke="#fff3d2" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M794.8 312 Q793 301.2 799.3 296.7 Q802 293.1 804.7 296.7 Q811 301.2 809.2 312 Z" fill="#e6c066" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M794.8 306.6 Q802 308.4 809.2 306.6 M796.15 301.2 Q802 303 807.85 301.2" fill="none" stroke="#b8903a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="802" cy="308.4" rx="2.3" ry="2.7" fill="#2b1a10"/>
<path d="M796.6 298.5 q2 -3 5 -4" fill="none" stroke="#fff3d2" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M788.04 302 Q786.8 294.56 791.14 291.46 Q793 288.98 794.86 291.46 Q799.2 294.56 797.96 302 Z" fill="#e6c066" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M788.04 298.28 Q793 299.52 797.96 298.28 M788.97 294.56 Q793 295.8 797.03 294.56" fill="none" stroke="#b8903a" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="793" cy="299.5" rx="1.6" ry="1.9" fill="#2b1a10"/>
<path d="M789.28 292.7 q2 -3 5 -4" fill="none" stroke="#fff3d2" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" opacity="0.7"/>
<path d="M772 330 v-6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M772 330 v-6" fill="none" stroke="#4fa647" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="772" cy="323" r="2.4" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="772" cy="323" r="0.9" fill="#f2c14e"/>
<path d="M780 332 v-6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M780 332 v-6" fill="none" stroke="#4fa647" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="780" cy="325" r="2.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="780" cy="325" r="0.9" fill="#f2c14e"/>
<path d="M803 332 v-6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M803 332 v-6" fill="none" stroke="#4fa647" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="803" cy="325" r="2.4" fill="#fffaf0" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="803" cy="325" r="0.9" fill="#f2c14e"/>
<path d="M813 329 v-6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M813 329 v-6" fill="none" stroke="#4fa647" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="813" cy="322" r="2.4" fill="#f4a3bd" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="813" cy="322" r="0.9" fill="#f2c14e"/>
<path d="M790 333 v-6" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M790 333 v-6" fill="none" stroke="#4fa647" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="790" cy="326" r="2.4" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.9"/>
<circle cx="790" cy="326" r="0.9" fill="#f2c14e"/>
<ellipse cx="558" cy="567" rx="24" ry="5.5" fill="rgba(40,86,40,.28)"/>
<ellipse cx="550" cy="566" rx="26" ry="5.5" fill="rgba(20,30,40,.35)"/><path d="M538 566L540 536H550L552 566Z" fill="#7a4d27" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round"/><circle cx="530" cy="522" r="18" fill="#e88aa8" stroke="#2b1a10" stroke-width="3"/><circle cx="558" cy="520" r="19" fill="#e88aa8" stroke="#2b1a10" stroke-width="3"/><circle cx="544" cy="504" r="22" fill="#f6aec6" stroke="#2b1a10" stroke-width="3"/><path d="M530 502Q538 490 552 492" stroke="#ffe3ec" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>
<ellipse cx="534" cy="568" rx="7.5" ry="2.8" fill="#f4a3bd" opacity="0.9"/>
<ellipse cx="566" cy="569" rx="6" ry="2.2" fill="#ffd6e2" opacity="0.9"/>
<ellipse cx="552" cy="572" rx="9" ry="3.3" fill="#f4a3bd" opacity="0.9"/>
<ellipse cx="544" cy="574" rx="4.5" ry="1.7" fill="#ffd6e2" opacity="0.9"/>
<ellipse cx="572" cy="574" rx="4.5" ry="1.7" fill="#f4a3bd" opacity="0.9"/>
<ellipse cx="370" cy="572" rx="42" ry="36" fill="#a6dc6a" opacity="0.55"/>
<ellipse cx="354" cy="568" rx="11" ry="3" fill="rgba(40,86,40,.28)"/>
<path d="M348 565 v4 M356 565 v4" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="352" cy="558" r="9" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="346" cy="560" r="6.6" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="358" cy="559" r="6.8" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="350" cy="553" r="6" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="356" cy="554" r="5.6" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="353" cy="557" r="6" fill="#fffaf0"/>
<path d="M347 559 q4 3 9 0" fill="none" stroke="#e2dccb" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="362" cy="558" rx="4.4" ry="3.6" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="363.5" cy="557" r="0.8" fill="#fff"/>
<ellipse cx="359" cy="554" rx="2" ry="1.2" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="388" cy="558" rx="10.1" ry="2.8" fill="rgba(40,86,40,.28)"/>
<path d="M389.68 555 v3.68 M382.32 555 v3.68" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="386" cy="548.6" r="8.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="380.5" cy="550.5" r="6.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="391.5" cy="549.6" r="6.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="384.2" cy="544" r="5.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="389.7" cy="545" r="5.2" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="386.9" cy="547.7" r="5.5" fill="#fffaf0"/>
<path d="M381.4 549.56 q4 3 9 0" fill="none" stroke="#e2dccb" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="376.8" cy="548.6" rx="4" ry="3.3" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="375.4" cy="547.7" r="0.7" fill="#fff"/>
<ellipse cx="379.6" cy="545" rx="1.8" ry="1.1" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="374" cy="594" rx="10.5" ry="2.8" fill="rgba(40,86,40,.28)"/>
<path d="M368.2 591 v3.8 M375.8 591 v3.8" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="372" cy="584.4" r="8.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="366.3" cy="586.3" r="6.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="377.7" cy="585.4" r="6.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="370.1" cy="579.7" r="5.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="375.8" cy="580.6" r="5.3" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="373" cy="583.5" r="5.7" fill="#fffaf0"/>
<path d="M367.25 585.35 q4 3 9 0" fill="none" stroke="#e2dccb" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="381.5" cy="584.4" rx="4.2" ry="3.4" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="382.9" cy="583.5" r="0.8" fill="#fff"/>
<ellipse cx="378.7" cy="580.6" rx="1.9" ry="1.1" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1"/>
<ellipse cx="400" cy="592" rx="6.8" ry="1.9" fill="rgba(40,86,40,.28)"/>
<path d="M400.48 589 v2.48 M395.52 589 v2.48" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="398" cy="585" r="5.6" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="394.3" cy="586.3" r="4.1" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="401.7" cy="585.7" r="4.2" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="396.8" cy="581.9" r="3.7" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="400.5" cy="582.6" r="3.5" fill="#fffaf0" stroke="#2b1a10" stroke-width="1.5"/>
<circle cx="398.6" cy="584.4" r="3.7" fill="#fffaf0"/>
<path d="M394.9 585.66 q4 3 9 0" fill="none" stroke="#e2dccb" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="391.8" cy="585" rx="2.7" ry="2.2" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1.4"/>
<circle cx="390.9" cy="584.4" r="0.5" fill="#fff"/>
<ellipse cx="393.7" cy="582.6" rx="1.2" ry="0.7" fill="#5b4a3a" stroke="#2b1a10" stroke-width="1"/>
<path d="M344 598 q1.5 -6 2.6 -7 M345 598 q3 -4 6 -4.6 M343.4 598 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M392 574 q1.5 -6 2.6 -7 M393 574 q3 -4 6 -4.6 M391.4 574 q-2.4 -3.6 -5 -4" fill="none" stroke="#468a38" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 521 Q370 522.1 408 520" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 521 Q370 522.1 408 520" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 528.5 Q370 529.6 408 527.5" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 528.5 Q370 529.6 408 527.5" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 536 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 536 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="332" cy="516" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M357 535 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M357 535 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="357" cy="515" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M382 536 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M382 536 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="382" cy="516" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M408 535 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 535 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="408" cy="515" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M332 522 Q330 556 332 590" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 522 Q330 556 332 590" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 522 Q406 556 408 590" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 522 Q406 556 408 590" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 570 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 570 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="332" cy="550" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M408 570 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 570 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="408" cy="550" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M332 589 Q344 590.6 356 589" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 589 Q344 590.6 356 589" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 596.5 Q344 598.1 356 596.5" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 596.5 Q344 598.1 356 596.5" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384 589 Q396 590.6 408 589" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384 589 Q396 590.6 408 589" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384 596.5 Q396 598.1 408 596.5" fill="none" stroke="#2b1a10" stroke-width="5.2" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384 596.5 Q396 598.1 408 596.5" fill="none" stroke="#b98048" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 604 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M332 604 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="332" cy="584" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M356 604.6 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M356 604.6 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="356" cy="584.6" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M384 604 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M384 604 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="384" cy="584" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M408 604.6 v-20" fill="none" stroke="#2b1a10" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M408 604.6 v-20" fill="none" stroke="#c88a4c" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="408" cy="584.6" r="2.6" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.4"/>
<path d="M340 600 H358 L356 606 H342 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M342 600 q8 -4 14 0" fill="none" stroke="#e6c066" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="841" cy="571" rx="28" ry="5" fill="rgba(40,86,40,.28)"/>
<path d="M812 568 L813 546 L849 546 L850 568 Q830 572 812 568 Z" fill="#fbf0d6" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M813 566 L814 548 L822 548 L821 566 Z" fill="#fff" opacity="0.45"/>
<path d="M812 556 H850 M826 546 V568 M838 546 V568" fill="none" stroke="#7a4d27" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="butt"/>
<path d="M820 568 V558 Q820 553 825 553 Q830 553 830 558 V568 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M836 551 H846 V560 H836 Z" fill="#bfe3e6" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M841 551 V560 M836 555.5 H846" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M806 548 Q812 540 822 532 L840 532 Q850 540 856 548 Q831 553 806 548 Z" fill="#5f7fa8" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M809 546 Q814 540 823 534 L828 534 Q822 542 820 548 Z" fill="#8fb0d2" opacity="0.7"/>
<path d="M814 543 Q831 546 849 543" fill="none" stroke="#3d5878" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.8"/>
<path d="M818 546 v-4" fill="none" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M811 573 H824 V565 H811 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
<path d="M811 569 H824" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<ellipse cx="841" cy="491" rx="28" ry="5" fill="rgba(40,86,40,.28)"/>
<path d="M811 488 Q809 440 812 402 L850 402 Q853 440 851 488 Q831 493 811 488 Z" fill="#cbc3b0" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M813 486 Q811 440 814 404 L824 404 Q821 440 823 486 Z" fill="#fff" opacity="0.35"/>
<path d="M814 420 h22" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M820 436 h26" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M814 452 h22" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M822 468 h24" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M816 480 h20" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M832 416 h14" fill="none" stroke="#8f8872" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round" opacity="0.75"/>
<path d="M812 488 H850 V482 H812 Z" fill="#8f8872" opacity="0.45"/>
<path d="M806 404 H856 V396 H850 V388 H842 V396 H834 V388 H826 V396 H818 V388 H810 V396 H806 Z" fill="#e8e1cd" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M810 388 H818 M826 388 H834 M842 388 H850" fill="none" stroke="#2b1a10" stroke-width="0.1" stroke-linejoin="round" stroke-linecap="round" opacity="0"/>
<path d="M822 488 V472 Q822 465 831 465 Q840 465 840 472 V488 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="2.2" stroke-linejoin="round"/>
<path d="M831 465 V488 M822 478 H840" fill="none" stroke="#7a4d27" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="836" cy="480" r="1" fill="#f2c14e" stroke="#2b1a10" stroke-width="0.8"/>
<path d="M829 424 q2 -7 4 0 v10 q-2 3 -4 0 Z" fill="#2b1a10" stroke="#2b1a10" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M818 436 H846 V462 L832 456 L818 462 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round"/>
<path d="M832 442 Q841 446 840 452 Q836 458 832 458 Q828 458 824 452 Q823 446 832 442 Z" fill="#4fa647" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M832 444 V457" fill="none" stroke="#34803a" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M818 436 q14 -5 28 0" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
<path d="M802 400 L831 352 L860 400 Q831 408 802 400 Z" fill="#c8553d" stroke="#2b1a10" stroke-width="2.8" stroke-linejoin="round"/>
<path d="M806 398 L828 358 L830 360 L818 402 Z" fill="#e27a5a" opacity="0.7"/>
<path d="M812 390 Q831 394 850 390 M820 376 Q831 379 842 376" fill="none" stroke="#8e3a2a" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>
<path d="M831 352 V332" fill="none" stroke="#2b1a10" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
<circle cx="831" cy="351" r="2.6" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/>
</svg>`;

// Animierte Einzelteile (Ursprung (0,0) = Anker)
export const MEADOW_FIGURES = {
  'biene': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; biene -->
<ellipse cx="0" cy="0" rx="3.2" ry="2.2" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.2"/><path d="M-0.8 -2 V2 M1.2 -2 V2" fill="none" stroke="#2b1a10" stroke-width="1"/><ellipse cx="-1" cy="-3.4" rx="2.2" ry="1.4" fill="#d4f4fb" opacity="0.9" stroke="#2b1a10" stroke-width="0.6"/>
</svg>`,
  'blatt': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; blatt -->
<path d="M0 -5 Q4 -2 0 5 Q-4 -2 0 -5 Z" fill="#ffd6e2" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'ente': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; ente -->
<ellipse cx="0" cy="3" rx="11" ry="2.4" fill="#ffffff" opacity="0.6"/><path d="M-9 0 Q-11 -6 -4 -7 Q4 -7 9 -3 Q9 3 0 4 Q-8 4 -9 0 Z" fill="#c9a46a" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-9 0 Q-13 -4 -10 -8 Q-7 -5 -5 -3 Z" fill="#8a6a3c" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="8" cy="-8" r="4" fill="#2f8a62" stroke="#2b1a10" stroke-width="1.6"/><path d="M7.4 -11 Q8 -12 9 -11.6" fill="none" stroke="#fff3d2" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M11.4 -8.4 L16 -7 L11.6 -5.6 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/><circle cx="8.6" cy="-9" r="0.8" fill="#2b1a10"/><path d="M-5 -3 Q0 -6 4 -3" fill="none" stroke="#e9d3a2" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'fahne-linde': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; fahne-linde -->
<path d="M0 0 L18 1.6 L14 6 L18 10.6 L0 12 Z" fill="#fff3d2" stroke="#2b1a10" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><path d="M5 3 Q11 4 11 7.4 Q8 10.2 5 9.6 Q3.6 6.4 5 3 Z" fill="#4fa647" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'glitzer': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; glitzer -->
<path d="M-6 0H6" fill="none" stroke="#fff0c8" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'libelle': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; libelle -->
<path d="M-10 0 H8" fill="none" stroke="#2b1a10" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-10 0 H8" fill="none" stroke="#3f9a8a" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9" cy="0" r="2.2" fill="#3f9a8a" stroke="#2b1a10" stroke-width="1.2"/><ellipse cx="-1" cy="-4" rx="6" ry="2" fill="#d4f4fb" opacity="0.85" stroke="#2b1a10" stroke-width="0.8"/><ellipse cx="-1" cy="4" rx="6" ry="2" fill="#d4f4fb" opacity="0.85" stroke="#2b1a10" stroke-width="0.8"/>
</svg>`,
  'moewe': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; moewe -->
<path d="M-7 0Q-3.5 -5 0 0Q3.5 -5 7 0" fill="none" stroke="#2b1a10" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'muehlrad': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; muehlrad -->
<circle cx="0" cy="0" r="22" fill="none" stroke="#2b1a10" stroke-width="6"/><circle cx="0" cy="0" r="22" fill="none" stroke="#c88a4c" stroke-width="3.4"/><path d="M2 0.4 L21.6 4.4" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M2 0.4 L21.6 4.4" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M19.6 -1.1 L27.5 0.5 L25.5 10.3 L17.6 8.7 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.1 1.7 L12.2 18.3" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.1 1.7 L12.2 18.3" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M14.7 13.1 L19.1 19.7 L10.8 25.3 L6.3 18.6 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-0.4 2 L-4.4 21.6" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-0.4 2 L-4.4 21.6" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.1 19.6 L-0.5 27.5 L-10.3 25.5 L-8.7 17.6 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1.7 1.1 L-18.3 12.2" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1.7 1.1 L-18.3 12.2" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-13.1 14.7 L-19.7 19.1 L-25.3 10.8 L-18.6 6.3 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-2 -0.4 L-21.6 -4.4" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-2 -0.4 L-21.6 -4.4" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-19.6 1.1 L-27.5 -0.5 L-25.5 -10.3 L-17.6 -8.7 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1.1 -1.7 L-12.2 -18.3" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1.1 -1.7 L-12.2 -18.3" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-14.7 -13.1 L-19.1 -19.7 L-10.8 -25.3 L-6.3 -18.6 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M0.4 -2 L4.4 -21.6" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0.4 -2 L4.4 -21.6" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M-1.1 -19.6 L0.5 -27.5 L10.3 -25.5 L8.7 -17.6 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.7 -1.1 L18.3 -12.2" fill="none" stroke="#2b1a10" stroke-width="5.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M1.7 -1.1 L18.3 -12.2" fill="none" stroke="#7a4d27" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M13.1 -14.7 L19.7 -19.1 L25.3 -10.8 L18.6 -6.3 Z" fill="#b98048" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><circle cx="0" cy="0" r="21" fill="none" stroke="#7a4d27" stroke-width="1.2"/><circle cx="0" cy="0" r="5" fill="#7a4d27" stroke="#2b1a10" stroke-width="2"/><circle cx="0" cy="0" r="1.8" fill="#f2c14e"/>
</svg>`,
  'rauch-faden': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; rauch-faden -->
<circle cx="0" cy="0" r="4" fill="#f6e3d0" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><circle cx="3" cy="-6" r="5" fill="#f6e3d0" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/><circle cx="-1" cy="-13" r="6" fill="#f6e3d0" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round"/>
</svg>`,
  'schaukel': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; schaukel -->
<path d="M-7 0 V28 M7 0 V28" fill="none" stroke="#2b1a10" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M-7 0 V28 M7 0 V28" fill="none" stroke="#d8b878" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M-11 28 H11 V33 H-11 Z" fill="#c88a4c" stroke="#2b1a10" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/><path d="M-11 30.4 H11" fill="none" stroke="#7a4d27" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'schmetterling-gelb': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; schmetterling-gelb -->
<path d="M0 0 Q-9 -10 -10 -3 Q-9 4 0 1 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q9 -10 10 -3 Q9 4 0 1 Z" fill="#f2c14e" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 1 Q-6 8 -3 8 Q0 6 0 1 Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 1 Q6 8 3 8 Q0 6 0 1 Z" fill="#ffe08a" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 -4 V6" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 -4 l-2 -4 M0 -4 l2 -4" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
  'schmetterling-rosa': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -70 140 140" width="140" height="140"><!-- Ursprung (0,0) = Anker; schmetterling-rosa -->
<path d="M0 0 Q-9 -10 -10 -3 Q-9 4 0 1 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 0 Q9 -10 10 -3 Q9 4 0 1 Z" fill="#f4a3bd" stroke="#2b1a10" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 1 Q-6 8 -3 8 Q0 6 0 1 Z" fill="#ffd6e2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 1 Q6 8 3 8 Q0 6 0 1 Z" fill="#ffd6e2" stroke="#2b1a10" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 -4 V6" fill="none" stroke="#2b1a10" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M0 -4 l-2 -4 M0 -4 l2 -4" fill="none" stroke="#2b1a10" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
</svg>`,
};

// [Figur, x, y, Klasse, Phase in s (negativ = voraus), Maßstab, Periode in s (0 = Klassenwert), Deckkraft-Faktor], Rahmen-px
export const MEADOW_POSITIONS = [
  ["rauch-faden",950,39,"rise",-2,1,0,1],
  ["rauch-faden",984.2,151,"rise",-2,1,0,1],
  ["rauch-faden",960.3,263,"rise",0,1,0,1],
  ["rauch-faden",190,9,"rise",-1.5,1,0,1],
  ["muehlrad",118,97,"spin",0,0.88,14,1],
  ["schaukel",616,51,"swing",-0.8,1,0,1],
  ["fahne-linde",833,334,"wave",-0.2,1.3,0,1],
  ["ente",168,516,"drift",0,1,0,1],
  ["ente",186,528,"drift",-3,1,0,1],
  ["ente",150,542,"drift",-6,0.8,0,1],
  ["ente",-210,262,"drift",-2,1,0,1],
  ["ente",-184,268,"drift",-5,0.8,0,1],
  ["schmetterling-rosa",-60,296,"gull",-1,0.7,0,1],
  ["schmetterling-gelb",590,96,"gull",-4,0.7,0,1],
  ["schmetterling-rosa",716,112,"gull",-7,0.7,0,1],
  ["schmetterling-gelb",905,300,"gull",-2.5,0.7,0,1],
  ["schmetterling-rosa",470,14,"gull",-5.5,0.7,0,1],
  ["schmetterling-gelb",-120,520,"gull",-8,0.7,0,1],
  ["schmetterling-rosa",740,560,"gull",-3.4,0.7,0,1],
  ["biene",782,300,"summ",0,1,0,1],
  ["biene",800,292,"summ",-0.4,1,0,1],
  ["biene",790,310,"summ",-0.8,1,0,1],
  ["blatt",540,506,"blatt",0,1,0,1],
  ["blatt",560,514,"blatt",-1.1,1,0,1],
  ["blatt",572,498,"blatt",-2.2,1,0,1],
  ["blatt",534,520,"blatt",-3.3,1,0,1],
  ["blatt",552,528,"blatt",-4.4,1,0,1],
  ["blatt",566,534,"blatt",-5.5,1,0,1],
  ["blatt",-90,330,"blatt",-0.5,1,0,1],
  ["blatt",-50,360,"blatt",-2.5,1,0,1],
  ["blatt",-140,420,"blatt",-4.5,1,0,1],
  ["libelle",112,20,"summ",0,1,0,1],
  ["libelle",64,246,"summ",-0.9,1,0,1],
  ["libelle",-90,266,"summ",-1.8,1,0,1],
  ["moewe",200,16,"gull",-1,1,0,1],
  ["moewe",640,22,"gull",-4,1,0,1],
  ["moewe",1000,60,"gull",-7,1,0,1],
  ["glitzer",107.7,23.2,"glitzer",-0.44,0.876,0,1],
  ["glitzer",107.9,91,"glitzer",-2.17,0.974,0,1],
  ["glitzer",106.2,198.3,"glitzer",-2.88,0.809,0,1],
  ["glitzer",81.1,218.3,"glitzer",-1.33,1.185,0,1],
  ["glitzer",23.8,238.2,"glitzer",-1.94,1.171,0,1],
  ["glitzer",-62,251.7,"glitzer",-1.74,0.954,0,1],
  ["glitzer",-143.5,261.8,"glitzer",-2.7,1.176,0,1],
  ["glitzer",-236.2,256.4,"glitzer",-0.76,0.999,0,1],
  ["glitzer",-307.7,245.1,"glitzer",-2.12,1.22,0,1],
  ["glitzer",100,520,"glitzer",-1,1.389,0,1],
  ["glitzer",130,512,"glitzer",-2.1,1.11,0,1],
  ["glitzer",160,540,"glitzer",-1.19,1.277,0,1],
  ["glitzer",90,540,"glitzer",-2.92,1.266,0,1],
  ["glitzer",190,526,"glitzer",-1.93,0.987,0,1],
  ["glitzer",120,548,"glitzer",-1.39,1.344,0,1],
  ["glitzer",673.7,364.5,"glitzer",-1.75,0.52,0,1],
  ["glitzer",396.9,321.2,"glitzer",-2.73,0.627,0,1],
  ["glitzer",285.3,271.4,"glitzer",-2.73,0.756,0,1],
  ["glitzer",677.6,492.9,"glitzer",-2.01,0.662,0,1],
  ["glitzer",416.4,96.2,"glitzer",-2.03,0.548,0,1],
  ["glitzer",139.9,360.5,"glitzer",-1.16,0.768,0,1],
  ["glitzer",127.9,73.2,"glitzer",-2.93,0.656,0,1],
  ["glitzer",284.5,279.1,"glitzer",-1.64,0.765,0,1],
  ["glitzer",113.9,534.8,"glitzer",-1.82,0.796,0,1],
  ["glitzer",616.6,457.1,"glitzer",-0.36,0.534,0,1],
  ["glitzer",309.2,118.7,"glitzer",-0.15,0.784,0,1],
  ["glitzer",71.5,134,"glitzer",-1.51,0.706,0,1],
  ["glitzer",322,239.7,"glitzer",-0.11,0.691,0,1],
  ["glitzer",168.1,324.7,"glitzer",-0.36,0.598,0,1],
  ["glitzer",668.2,143.4,"glitzer",-2.76,0.714,0,1],
  ["glitzer",346.8,377.4,"glitzer",-2.5,0.782,0,1],
  ["glitzer",351.1,523,"glitzer",-1.42,0.771,0,1],
  ["glitzer",67.8,327.2,"glitzer",-2.61,0.645,0,1],
  ["glitzer",791.6,268.8,"glitzer",-0.77,0.673,0,1],
  ["glitzer",680.6,424.4,"glitzer",-2.32,0.543,0,1],
  ["glitzer",72.4,343.2,"glitzer",-1.28,0.672,0,1],
  ["glitzer",233.8,470,"glitzer",-2.45,0.716,0,1],
  ["glitzer",903,395.9,"glitzer",-2.85,0.749,0,1],
  ["glitzer",-54.3,646.4,"glitzer",-2.05,0.865,0,1],
  ["glitzer",865.4,608.3,"glitzer",-2.6,0.807,0,1],
  ["glitzer",-49.9,60.8,"glitzer",-2,0.785,0,1],
  ["glitzer",917.3,111,"glitzer",-0.34,0.775,0,1],
  ["glitzer",1029.5,550.8,"glitzer",-2.65,0.843,0,1],
  ["glitzer",996.9,250.8,"glitzer",-2.25,0.709,0,1],
  ["glitzer",25.1,613,"glitzer",-1.94,0.879,0,1],
  ["glitzer",933.7,254.5,"glitzer",-2.04,0.781,0,1],
  ["glitzer",1015.7,471.7,"glitzer",-1.34,0.746,0,1],
  ["glitzer",939,326.8,"glitzer",-0.93,0.688,0,1],
  ["glitzer",16.2,406.3,"glitzer",-2.5,0.716,0,1],
  ["glitzer",989.7,383.7,"glitzer",-2.14,0.772,0,1],
  ["glitzer",23.4,239.6,"glitzer",-1.01,0.603,0,1],
  ["glitzer",-106.4,602.5,"glitzer",-0.39,0.892,0,1],
  ["glitzer",920.6,509.9,"glitzer",-2.44,0.667,0,1],
  ["glitzer",-49.5,65.2,"glitzer",-2.98,0.637,0,1],
  ["glitzer",-67.4,327.2,"glitzer",-0.42,0.821,0,1],
];
